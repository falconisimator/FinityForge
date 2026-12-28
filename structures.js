import * as T from 'three'
import {pitch,half,seat,neck,tip} from './profile.js'

export const pillars={pillar:'Raw stone',slim:'Slim',curved:'Curved',limestone:'Limestone',weathered:'Weathered'}

// The bundled structures have square feet between z=0 and z=2. Keep the
// outer wall at full width and add a separate neck for each tapered foot.
function seatStructure(raw,pillar){
 const n=new Uint32Array(raw,0,1)[0]
 const vertices=new Float32Array(raw,4,n*3)
 const index=new Uint32Array(new Uint16Array(raw,4+n*12))
 const shoulders=[],inner=new Map(),lips=[]
 const positions=vertices.slice()
 for(let i=0;i<n;i++){
  const x=vertices[3*i],y=vertices[3*i+1],z=vertices[3*i+2]
  if(z!==0&&z!==2)continue
  // Model coordinates start at the outer wall, with a second stair foot
  // one pitch farther along Y.
  const cy=half+pitch*Math.round((y-half)/pitch)
  const sx=Math.sign(x-half),sy=Math.sign(y-cy)
  if(z===0){
   positions[3*i]=half+sx*tip
   positions[3*i+1]=cy+sy*tip
  }else{
   positions[3*i+2]=seat
   inner.set(i,n+shoulders.length/3)
   shoulders.push(half+sx*neck,cy+sy*neck,seat)
  }
 }
 for(let i=0;i<index.length;i+=3){
  if(vertices[index[i]*3+2]!==0&&vertices[index[i+1]*3+2]!==0&&vertices[index[i+2]*3+2]!==0)continue
  const tri=index.slice(i,i+3)
  for(let k=0;k<3;k++){
   const a=tri[k],b=tri[(k+1)%3]
   if(!inner.has(a))continue
   index[i+k]=inner.get(a)
   // Follow each top edge of the old taper once, preserving its winding.
   if(inner.has(b))lips.push(a,b,inner.get(b),a,inner.get(b),inner.get(a))
  }
 }
 const points=new Float32Array(positions.length+shoulders.length)
 points.set(positions);points.set(shoulders,positions.length)
 const faces=new Uint32Array(index.length+lips.length)
 faces.set(index);faces.set(lips,index.length)
 return separateInterfaces(points,faces,pillar)
}

// Split only shared color boundaries, keeping triangle positions and winding.
// Classify in source coordinates before the height adjustment or centering.
// The upper socket and its flat bearing surface occupy the last 2 mm.
function separateInterfaces(points,faces,pillar){
 const n=points.length/3,flags=new Uint8Array(n)
 const contact=new Uint8Array(faces.length/3)
 const top=pillar?1.75*pitch-2:Infinity
 for(let i=0;i<faces.length;i+=3){
  const a=points[3*faces[i]+2],b=points[3*faces[i+1]+2],c=points[3*faces[i+2]+2]
  const fit=Math.max(a,b,c)<=seat+.0001||Math.min(a,b,c)>=top-.0001
  contact[i/3]=Number(fit)
  for(let j=i;j<i+3;j++)flags[faces[j]]|=fit?1:2
 }
 const extra=[],split=new Map()
 for(let i=0;i<faces.length;i++){
  const k=faces[i]
  if(!contact[Math.floor(i/3)]||flags[k]!==3)continue
  if(!split.has(k)){
   split.set(k,n+extra.length/3)
   extra.push(points[3*k],points[3*k+1],points[3*k+2])
  }
  faces[i]=split.get(k)
 }
 const vertices=new Float32Array(points.length+extra.length)
 vertices.set(points);vertices.set(extra,points.length)
 const interfaces=new Uint8Array(vertices.length/3)
 for(let i=0;i<interfaces.length;i++)interfaces[i]=Number(i>=n||flags[i]===1)
 return {points:vertices,faces:interfaces.length>65535?faces:new Uint16Array(faces),interfaces}
}

const cache=new Map()
export async function feature({type,style,rise}){
 const key=type==='pillar'?style:type
 if(!cache.has(key)){
  const r=await fetch('./models/'+key+'.bin')
  if(!r.ok)throw Error('Missing model')
  const raw=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  cache.set(key,seatStructure(raw,type==='pillar'))
 }
 const {points,faces,interfaces}=cache.get(key)
 const p=points.slice()
 // Keep the connection profiles and walking surfaces at their original thickness.
 const bottom=type==='pillar'?4:7, top={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[type]
 const delta=type==='stalagmite'?rise-36:(rise-1.75)*pitch
 for(let i=2;i<p.length;i+=3)p[i]+=delta*Math.max(0,Math.min(1,(p[i]-bottom)/(top-bottom)))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setIndex(new T.BufferAttribute(faces,1))
 g.setAttribute('color',new T.BufferAttribute(new Float32Array(p.length).fill(1),3))
 g.userData.paint={structure:true,interfaces}
 return g
}
