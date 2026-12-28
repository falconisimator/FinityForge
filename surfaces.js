import {face} from './profile.js'

export const floors={cobble:'Cobblestone',dungeon:'Dungeon stone',cave:'Rough stone',grass:'Grass',squares:'Square tiles',flat:'Smooth'}
function hash(x,y,s){
 let a=Math.imul(x,1597334677)^Math.imul(y,3812015801)^Math.imul(s,95828257)
 a=Math.imul(a^(a>>>16),0x7feb352d)
 a=Math.imul(a^(a>>>15),0x846ca68b)
 return ((a^(a>>>16))>>>0)/4294967296
}
export const mix=(a,b,t)=>a+(b-a)*t
const smooth=x=>x*x*(3-2*x)
function noise(x,y,s){
 const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
 return mix(mix(hash(i,j,s),hash(i+1,j,s),u),mix(hash(i,j+1,s),hash(i+1,j+1,s),u),v)
}
// Return recess below the nominal face. Never add material outside the seat.
export function relief(type,x,y,s){
 if(type==='flat')return 0
 if(type==='squares')return Math.max(0,.45-1.42*Math.min(Math.abs(x-face),Math.abs(y-face)))
 const grain=noise(x*2.7,y*2.7,s),wear=noise(x*.73,y*.73,s+1),swirl=noise(x*.23,y*.23,s+3)
 if(type==='grass')return .58*noise(x*2.4+y*.8,y*1.12,s+2)+grain*.29+swirl*.34
 if(type==='cave')return .8*swirl+.37*wear+.15*grain+.36*Math.abs(2*noise(x*.36,y*.31,s+7)-1)
 const big=type==='dungeon', rows=big?3:6, cols=big?3:4
 const u=x+(.4*wear+.48*swirl-.44),v=y+.32*noise(x*.6,y*.6,s+6)+.48*swirl-.4
 const h=2*face/rows,w=2*face/cols
 const row=Math.min(rows-1,Math.max(0,Math.floor(v/h)))
 let left=0,right=2*face,i=0
 for(;i<cols;i++){
  const cut=(i+1-(row%2)*.5+(hash(i,row,s)-.5)*.49)*w
  if(cut>u){right=Math.min(right,cut);break}
  left=cut
 }
 const dx=Math.max(0,Math.min(u-left,right-u)),dy=Math.max(0,Math.min(v-row*h,(row+1)*h-v))
 const r=big?.45:.92
 const d=Math.min(dx,dy)>=r?Math.min(dx,dy):r-Math.hypot(Math.max(0,r-dx),Math.max(0,r-dy))
 return .27*hash(i,row,s+2)+.18*wear+.12*grain+.15*swirl+.92*Math.exp(-Math.max(0,d)*(big?3.7:2.55))
}

export const maps={PavingStones049:'Fan cobbles',Rock030:'Fractured rock',Grass004:'Meadow grass',WoodFloor041:'Wood planks'}
// Compressed 1024 x 1024 unsigned 8-bit height maps, loaded on first use.
// Parameters are the reference crop (x, y, width in pixels) and relief in mm.
const crops={
 "PavingStones049": [
  98,
  50,
  428,
  1.15
 ],
 "Rock030": [
  60,
  60,
  890,
  1.6
 ],
 "Grass004": [
  340,
  520,
  206,
  1.1
 ],
 "WoodFloor041": [
  313,
  195,
  434,
  1.2
 ]
}
const pixels=new Map()
const pending=new Map()
const localLoaders=new Map()
export function registerMap(id,title,load){
 maps[id]=title
 crops[id]=[128,128,768,1.35]
 localLoaders.set(id,load)
}
export function forgetMap(id){
 if(!localLoaders.delete(id))return
 delete maps[id]
 delete crops[id]
 pixels.delete(id)
 pending.delete(id)
}
async function loadMap(id){
 if(pixels.has(id))return
 if(pending.has(id))return pending.get(id)
 const task=(async()=>{
  const load=localLoaders.get(id)
  if(load){
   const bytes=await load()
   if(bytes?.length!==1024*1024)throw Error('Missing local map')
   if(localLoaders.get(id)===load)pixels.set(id,bytes)
   return
  }
  const response=await fetch('./textures/'+id+'.bin')
  if(!response.ok)throw Error('Missing height map '+id)
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
  if(bytes.length!==1024*1024)throw Error('Invalid height map '+id)
  pixels.set(id,bytes)
 })()
 pending.set(id,task)
 try{await task}finally{if(pending.get(id)===task)pending.delete(id)}
}
export function prepareMaps({type,back,single}){
 if(single)back=undefined
 for(const id of pixels.keys())if(localLoaders.has(id)&&id!==type&&id!==back)pixels.delete(id)
 return Promise.all([type,back].filter(id=>id in maps).map(loadMap))
}
export function patch(id,seed,scale,n,cols=1,rows=1,data=pixels.get(id)){
 const [x,y,width,height]=crops[id]
 const u=x+width/2+(seed===1?0:1024*hash(seed,33,12))
 const v=y+width/2+(seed===1?0:1024*hash(seed,14,9))
 const read=(x,y)=>data[(x&1023)+((y&1023)<<10)]
 const step=width/(scale*n)
 const m=n*cols+1, count=n*rows+1, z=new Float64Array(m*count), samples=Math.ceil(step)
 for(let j=0;j<count;j++)for(let i=0;i<m;i++){
  const a=u+(i-n/2)*step,b=v+(n/2-j)*step
  let sum=0
  for(let l=0;l<samples;l++)for(let k=0;k<samples;k++){
   const X=a+((k+.5)/samples-.5)*step,Y=b+((l+.5)/samples-.5)*step
   const ix=Math.floor(X),iy=Math.floor(Y)
   sum+=mix(mix(read(ix,iy),read(ix+1,iy),X-ix),mix(read(ix,iy+1),read(ix+1,iy+1),X-ix),Y-iy)
  }
  z[j*m+i]=sum/(samples*samples)
 }
 const sorted=z.slice().sort(),tail=80*cols*rows,low=sorted[tail],high=sorted[z.length-tail-1]
 return z.map(val=>height*Math.min(1,Math.max(0,(high-val)/Math.max(1,high-low))))
}

// One height field across the full footprint keeps adjacent cells watertight.
export function continuousTop(type,width,depth,n,seed,scale){
 const stride=width*n+1
 const z=type in maps?patch(type,seed,scale,n,width,depth):new Float64Array(stride*(depth*n+1))
 if(!(type in maps))for(let j=0;j<=depth*n;j++)for(let i=0;i<=width*n;i++){
  const x=i*2*face/n,y=j*2*face/n
  let d
  if(type==='squares'){
   const line=(t,size)=>t===0||t===n*size?Infinity:Math.abs(t-Math.round(2*t/n)*n/2)
   const dist=Math.min(line(i,width),line(j,depth))
   d=Math.max(0,.45-1.42*dist*2*face/n)
  }else if(type==='cobble'||type==='dungeon'){
   const col=Math.min(width-1,Math.floor(i/n)),row=Math.min(depth-1,Math.floor(j/n))
   d=relief(type,x-col*2*face,y-row*2*face,seed+31*col+421*row)
  }else d=relief(type,x,y,seed)
  z[j*stride+i]=d
 }
 const min=z.reduce((a,b)=>Math.min(a,b))
 return (i,j)=>z[j*stride+i]-min
}
