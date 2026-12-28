import * as T from 'three'
import {pitch,half,seat,neck,tip} from './profile.js'

export const pillars={pillar:'Raw stone',slim:'Slim',curved:'Curved',limestone:'Limestone',weathered:'Weathered'}

// The bundled structures have square feet between z=0 and z=2. Keep the
// outer wall at full width and add a separate neck for each tapered foot.
function seatStructure(raw){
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
 const Index=points.length/3>65535?Uint32Array:Uint16Array
 const faces=new Index(index.length+lips.length)
 faces.set(index);faces.set(lips,index.length)
 return {points,faces,neckStart:n}
}

const cache=new Map()
export async function feature({type,style,rise}){
 const key=type==='pillar'?style:type
 if(!cache.has(key)){
  const r=await fetch('./models/'+key+'.bin')
  if(!r.ok)throw Error('Missing model')
  const raw=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  cache.set(key,seatStructure(raw))
 }
 const {points,faces,neckStart}=cache.get(key)
 const p=points.slice()
 // Keep the connection profiles and walking surfaces at their original thickness.
 const bottom=type==='pillar'?4:7, top={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[type]
 const delta=type==='stalagmite'?rise-36:(rise-1.75)*pitch
 for(let i=2;i<p.length;i+=3)p[i]+=delta*Math.max(0,Math.min(1,(p[i]-bottom)/(top-bottom)))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setIndex(new T.BufferAttribute(faces,1))
 g.setAttribute('color',new T.BufferAttribute(new Float32Array(p.length).fill(1),3))
 g.userData.paint={structure:true,neckStart}
 return g
}
