import {Color,Vector3} from 'three'
import {seat} from './profile.js'

// Average shadow and highlight bands, ignoring extreme pixels and transparency.
export function paletteFromPixels(rgba){
 const samples=[]
 for(let i=0;i<rgba.length;i+=4){
  if(rgba[i+3]<128)continue
  samples.push([rgba[i],rgba[i+1],rgba[i+2],.2126*rgba[i]+.7152*rgba[i+1]+.0722*rgba[i+2]])
 }
 if(!samples.length)return null
 samples.sort((a,b)=>a[3]-b[3])
 function band(lo,hi,shade){
  const subset=samples.slice(Math.floor(lo*samples.length),Math.ceil(hi*samples.length))
  return '#'+[0,1,2].map(channel=>{
   const mean=subset.reduce((s,p)=>s+p[channel],0)/subset.length
   const value=shade<0?mean*(1+shade):mean+(255-mean)*shade
   return Math.round(value).toString(16).padStart(2,'0')
  }).join('')
 }
 return {base:band(.08,.28,-.18),dry:band(.75,.95,.18)}
}

// Sample local peaks at three brush sizes once per mesh. Negative values
// leave vertices outside this face untouched. Zero receives only the base coat.
function brushMask(g,{faces,bevels},direction){
 const peak=direction===1?g.boundingBox.max.z:g.boundingBox.min.z
 const pos=g.attributes.position
 const mask=new Float32Array(pos.count).fill(-1)
 for(const {start,m} of faces){
  for(let j=0;j<m;j++)for(let i=0;i<m;i++){
   const k=start+j*m+i,z=pos.getZ(k)
   let sum=0,count=0
   for(const r of [1,3,6]){
    if(i>=r){sum+=pos.getZ(k-r);count++}
    if(i+r<m){sum+=pos.getZ(k+r);count++}
    if(j>=r){sum+=pos.getZ(k-r*m);count++}
    if(j+r<m){sum+=pos.getZ(k+r*m);count++}
   }
   const ridge=Math.max(0,direction*(z-sum/count))
   const top=Math.max(0,1-direction*(peak-z)/.9)
   mask[k]=Math.min(1,ridge*3.1+top*top*.36)*(.87+.12*Math.sin(k*48.633))
  }
 }
 for(const k of bevels)mask[k]=0
 return mask
}

// Structures can face any direction. Measure the signed bend between
// neighboring triangles so raised corners catch paint and grooves stay dark.
function structureMask(g){
 const pos=g.attributes.position,index=g.index.array
 const edges=new Map(),mask=new Float32Array(pos.count),degree=new Uint16Array(pos.count)
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),edge=new Vector3(),cross=new Vector3()
 function join(i,j,normal){
  const key=Math.min(i,j)*pos.count+Math.max(i,j)
  const other=edges.get(key)
  if(!other){edges.set(key,normal);return}
  edges.delete(key)
  edge.fromBufferAttribute(pos,j).sub(a.fromBufferAttribute(pos,i)).normalize()
  const angle=Math.atan2(cross.crossVectors(normal,other).dot(edge),normal.dot(other))
  for(const k of [i,j]){
   mask[k]+=angle
   degree[k]++
  }
 }
 for(let i=0;i<index.length;i+=3){
  const u=index[i],v=index[i+1],w=index[i+2]
  a.fromBufferAttribute(pos,u)
  b.fromBufferAttribute(pos,v).sub(a)
  c.fromBufferAttribute(pos,w).sub(a)
  const normal=new Vector3().crossVectors(b,c).normalize()
  join(u,v,normal);join(v,w,normal);join(w,u,normal)
 }
 const bottom=g.boundingBox.min.z
 for(let k=0;k<mask.length;k++){
  const z=pos.getZ(k)-bottom
  if(z<seat-.001||k>=g.userData.paint.neckStart)mask[k]=-1
  else if(z<seat+.001)mask[k]=0
  else mask[k]=Math.min(1,Math.max(0,mask[k]/(degree[k]||1)*1.5))
 }
 return mask
}

export function paintMesh(mesh,paint,filament=0xffffff,reversePaint){
 const g=mesh.geometry,state=g.userData.paint
 mesh.material.color.set(filament)
 if(!state)return
 const rgb=g.attributes.color
 if(!paint.enabled){
  if(state.original){rgb.array.set(state.original);rgb.needsUpdate=true}
  return
 }
 state.original??=rgb.array.slice()
 state.mask??=state.structure?structureMask(g):brushMask(g,state,1)
 const back=reversePaint&&state.reverse?.faces.length?state.reverse:null
 if(back)back.mask??=brushMask(g,back,-1)
 // Keep plastic tint separate from both painted faces.
 const c=new Color(),plastic=mesh.material.color.clone()
 mesh.material.color.set(0xffffff)
 function brush({base,dry,coverage}){
  const a=new Color(base),b=new Color(dry)
  return weight=>c.copy(a).lerp(b,Math.min(1,weight*coverage*.0135))
 }
 const front=brush(paint),reverse=back&&brush(reversePaint)
 for(let k=0;k<state.mask.length;k++){
  if(state.mask[k]>=0)front(state.mask[k])
  else if(back&&back.mask[k]>=0)reverse(back.mask[k])
  else c.fromArray(state.original,3*k).multiply(plastic)
  rgb.setXYZ(k,c.r,c.g,c.b)
 }
 rgb.needsUpdate=true
}
