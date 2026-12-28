import * as T from 'three'

const pitch=25.4, half=12.55, slope=Math.tan(55*Math.PI/180)
const face=half-2/slope, bore=face+.2, crest=12.25
export const floors={cobble:'Cobblestone',dungeon:'Dungeon stone',cave:'Rough stone',grass:'Grass',squares:'Square tiles',flat:'Smooth'}
export const pillars={pillar:'Raw stone',slim:'Slim',curved:'Curved',limestone:'Limestone',weathered:'Weathered'}

function hash(x,y,s){
 let a=Math.imul(x,1597334677)^Math.imul(y,3812015801)^Math.imul(s,95828257)
 a=Math.imul(a^(a>>>16),0x7feb352d)
 a=Math.imul(a^(a>>>15),0x846ca68b)
 return ((a^(a>>>16))>>>0)/4294967296
}
const mix=(a,b,t)=>a+(b-a)*t
const smooth=x=>x*x*(3-2*x)
function noise(x,y,s){
 const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
 return mix(mix(hash(i,j,s),hash(i+1,j,s),u),mix(hash(i,j+1,s),hash(i+1,j+1,s),u),v)
}
// Return recess below the nominal face. Never add material outside the seat.
function relief(type,x,y,s){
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
async function loadMap(id){
 if(pixels.has(id))return
 if(!pending.has(id))pending.set(id,(async()=>{
  const response=await fetch('./textures/'+id+'.bin')
  if(!response.ok)throw Error('Missing height map '+id)
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
  if(bytes.length!==1024*1024)throw Error('Invalid height map '+id)
  pixels.set(id,bytes)
 })().finally(()=>pending.delete(id)))
 return pending.get(id)
}
export function prepareMaps({type,back}){
 return Promise.all([type,back].filter(id=>id in maps).map(loadMap))
}
function patch(id,seed,scale,n,cols=1,rows=1){
 const [x,y,width,height]=crops[id]
 const data=pixels.get(id)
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
function continuousTop(type,width,depth,n,seed,scale){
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

export function build({type,width,depth,back,seed,scale=1,straight,single=false}){
 const pos=[],rgb=[],idx=[]
 function point(x,y,z,c=1){
  pos.push(x,y,z);rgb.push(c,c,c)
  return pos.length/3-1
 }
 function quad(a,b,c,d,reverse=false){
  if(reverse) idx.push(a,c,b,a,d,c)
  else idx.push(a,b,c,a,c,d)
 }
 const plate=type==='plate'
 if(single)back='flat'
 const n=type==='flat'&&back==='flat'?1:116
 const topDepth=single&&!plate?continuousTop(type,width,depth,n,seed,scale):null
 for(let j=0;j<depth;j++)for(let i=0;i<width;i++){
  const x=(i+.5)*pitch,y=(j+.5)*pitch
  const outer=[j===0,i===width-1,j===depth-1,i===0]
  function ring(radius,z,rect=false){
   const b=outer.map(o=>rect&&!o?pitch/2:radius)
   return [[-b[3],-b[0]],[b[1],-b[0]],[b[1],b[2]],[-b[3],b[2]]].map(([u,v])=>point(x+u,y+v,z))
  }
  function join(a,b,outside=false){
   for(let k=0;k<4;k++){
    const l=(k+1)%4
    if(!outside||outer[k])quad(a[k],a[l],b[l],b[k])
   }
  }
  if(plate){
   const h=straight+(crest-bore)*slope
   const bottom=ring(pitch/2,0),top=ring(pitch/2,h),lip=ring(crest,h),neck=ring(bore,straight),hole=ring(bore,0)
   join(bottom,top,true);join(top,lip);join(lip,neck);join(neck,hole);join(hole,bottom)
   continue
  }
  const bounds=outer.map(o=>o?half:pitch/2)
  const corners=[[-bounds[3],-bounds[0]],[bounds[1],-bounds[0]],[bounds[1],bounds[2]],[-bounds[3],bounds[2]]]
  const low=[],high=[]
  for(let k=0;k<4;k++){
   const a=corners[k],b=corners[(k+1)%4]
   for(let t=0;t<n;t++){
    const u=x+mix(a[0],b[0],t/n),v=y+mix(a[1],b[1],t/n)
    low.push(point(u,v,2))
    if(!single)high.push(point(u,v,5))
   }
  }
  if(single){
   const start=pos.length/3,m=n+1
   // Inset only the outside of the assembled floor. Match each textured
   // edge vertex with a wall vertex 0.4 mm lower for a 45 degree chamfer.
   const bevel=.4, inset=bounds.map((b,k)=>outer[k]?b-bevel:b)
   for(let b=0;b<=n;b++)for(let a=0;a<=n;a++){
    const d=topDepth(i*n+a,j*n+b)
    const id=point(x+mix(-inset[3],inset[1],a/n),y+mix(-inset[0],inset[2],b/n),7-d,Math.max(.32,1-.48*d*d))
    if(a&&b)quad(id-m-1,id-m,id,id-1)
   }
   const ends=[start,start+n,start+m*m-1,start+n*m]
   const rim=[]
   for(let k=0;k<4;k++)for(let t=0;t<n;t++){
    const v=3*(ends[k]+t*[1,m,-1,-m][k])
    rim.push(point(pos[v],pos[v+1],pos[v+2]))
    const w=3*low[high.length]
    high.push(point(pos[w],pos[w+1],pos[v+2]-bevel))
   }
   for(let t=0;t<rim.length;t++)if(outer[Math.floor(t/n)]){
    const q=(t+1)%rim.length
    quad(high[t],high[q],rim[q],rim[t])
   }
  }
  for(let t=0;t<low.length;t++)if(outer[Math.floor(t/n)]){
   const q=(t+1)%low.length
   quad(low[t],low[q],high[q],high[t])
  }
  for(const flip of single?[true]:[false,true]){
   const kind=flip?back:type, rim=flip?low:high
   const step=2*face/n,m=n+1,start=pos.length/3
   const tileSeed=seed+31*i+421*j
   const z=kind in maps?patch(kind,tileSeed,scale,n):new Float64Array(m*m)
   if(!(kind in maps))for(let b=0;b<=n;b++)for(let a=0;a<=n;a++)
    z[b*m+a]=relief(kind,a*step,b*step,tileSeed)
   // Limit changes along the vertical axis when the print rests on its edge.
   for(let t=m;t<z.length;t++)z[t]=Math.max(z[t],z[t-m]-step*(slope-.01))
   for(let t=z.length-m-1;t>=0;t--)z[t]=Math.max(z[t],z[t+m]-step*(slope-.01))
   const min=z.reduce((a,b)=>Math.min(a,b))
   for(let b=0;b<=n;b++)for(let a=0;a<=n;a++){
    const d=z[b*m+a]-min
    const id=point(x-face+a*step,y-face+b*step,flip?d:7-d,Math.max(.32,1-.48*d*d))
    if(a&&b)quad(id-m-1,id-m,id,id-1,flip)
   }
   const ends=[start,start+n,start+m*m-1,start+n*m]
   const edge=[]
   for(let k=0;k<4;k++){
    const inc=[1,m,-1,-m][k]
    for(let t=0;t<n;t++){
     edge.push(ends[k]+t*inc)
    }
   }
   // Extend the texture to meet the seat, retaining the nominal outer bevel.
   let previous=edge
   const steps=kind==='flat'?1:8
   for(let r=1;r<=steps;r++){
    const f=r/steps
    const next=r===steps?rim:edge.map((v,t)=>{
     const a=3*v,b=3*rim[t],d=Math.max(2*f,z[v-start]-min)
     return point(mix(pos[a],pos[b],f),mix(pos[a+1],pos[b+1],f),flip?d:7-d,mix(rgb[a],1,f))
    })
    for(let t=0;t<edge.length;t++){
     const q=(t+1)%edge.length
     quad(next[t],next[q],previous[q],previous[t],flip)
    }
    previous=next
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(idx)
 return g
}

const cache=new Map()
export async function feature({type,style,rise}){
 const key=type==='pillar'?style:type
 if(!cache.has(key)){
  const r=await fetch('./models/'+key+'.bin')
  if(!r.ok)throw Error('Missing model')
  const raw=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  cache.set(key,raw)
 }
 const raw=cache.get(key),n=new Uint32Array(raw,0,1)[0]
 const p=new Float32Array(raw,4,n*3).slice()
 // Keep the connection profiles and walking surfaces at their original thickness.
 const bottom=type==='pillar'?4:7, top={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[type]
 const delta=type==='stalagmite'?rise-36:(rise-1.75)*pitch
 for(let i=2;i<p.length;i+=3)p[i]+=delta*Math.max(0,Math.min(1,(p[i]-bottom)/(top-bottom)))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setIndex(new T.BufferAttribute(new Uint16Array(raw,4+n*12),1))
 return g
}
