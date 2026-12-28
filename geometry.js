import * as T from 'three'

const pitch=25.4, half=12.55, slope=Math.tan(55*Math.PI/180)
const face=half-2/slope, bore=face+.2, crest=12.25
// Flat-seat-0.20: the horizontal shoulder bears on the rail crest.
// The inset foot clears the tapered socket by 0.20 mm on each side.
const seat=(crest-face)*slope, neck=crest-.2, tip=face-.2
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
}
async function loadMap(id){
 if(pixels.has(id))return
 if(!pending.has(id))pending.set(id,(async()=>{
  if(localLoaders.has(id)){
   const bytes=await localLoaders.get(id)()
   if(bytes?.length!==1024*1024)throw Error('Missing local map')
   if(localLoaders.has(id))pixels.set(id,bytes)
   return
  }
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
 for(const id of pixels.keys())if(localLoaders.has(id)&&id!==type&&id!==back)pixels.delete(id)
 return Promise.all([type,back].filter(id=>id in maps).map(loadMap))
}
function patch(id,seed,scale,n,cols=1,rows=1,data=pixels.get(id)){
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

export function build({type,width,depth,back,seed,scale=1,verticalScale=1,straight,single=false,frontPixels}){
 const pos=[],rgb=[],idx=[]
 const faces=[],bevels=[]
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
  // Align grid diagonals with the four mitres of the inset foot.
  const margin=n===1?1:7
  const size=single?n:n===1?3:n
  function axis(t){
   if(single)return mix(-neck,neck,t/n)
   if(t<margin)return mix(-neck,-tip,t/margin)
   if(t>size-margin)return mix(neck,tip,(size-t)/margin)
   return mix(-tip,tip,(t-margin)/(size-2*margin))
  }
  const xs=Array.from({length:size+1},(_,t)=>x+axis(t))
  const ys=Array.from({length:size+1},(_,t)=>y+axis(t))
  const low=[],high=[],bottomSeat=[],topSeat=[]
  for(let k=0;k<4;k++)for(let t=0;t<size;t++){
   const a=[t,size,size-t,0][k],b=[0,t,size,size-t][k]
   const u=x+mix(-bounds[3],bounds[1],a/size),v=y+mix(-bounds[0],bounds[2],b/size)
   low.push(point(u,v,seat))
   bottomSeat.push(point(xs[a],ys[b],seat))
   if(!single){
    high.push(point(u,v,7-seat))
    topSeat.push(point(xs[a],ys[b],7-seat))
   }
  }
  if(single){
   const start=pos.length/3,m=n+1
   faces.push({start,m})
   // Inset only the outside of the assembled floor. Match each textured
   // edge vertex with a wall vertex 0.4 mm lower for a 45 degree chamfer.
   const bevel=.4, inset=bounds.map((b,k)=>outer[k]?b-bevel:b)
   for(let b=0;b<=n;b++)for(let a=0;a<=n;a++){
    const d=Math.min(3,verticalScale*topDepth(i*n+a,j*n+b))
    const id=point(x+mix(-inset[3],inset[1],a/n),y+mix(-inset[0],inset[2],b/n),7-d,Math.max(.32,1-.48*d*d))
    if(a&&b)quad(id-m-1,id-m,id,id-1)
   }
   const ends=[start,start+n,start+m*m-1,start+n*m]
   const rim=[],lip=[]
   for(let k=0;k<4;k++)for(let t=0;t<n;t++){
    const v=3*(ends[k]+t*[1,m,-1,-m][k])
    rim.push(point(pos[v],pos[v+1],pos[v+2]))
    const w=3*low[high.length]
    high.push(point(pos[w],pos[w+1],pos[v+2]-bevel))
    // Keep the wall neutral with separate vertices along the paint boundary.
    lip.push(point(pos[w],pos[w+1],pos[v+2]-bevel))
    bevels.push(rim.at(-1),lip.at(-1))
   }
   for(let t=0;t<rim.length;t++)if(outer[Math.floor(t/n)]){
    const q=(t+1)%rim.length
    quad(lip[t],lip[q],rim[q],rim[t])
   }
  }
  for(let t=0;t<low.length;t++){
   const q=(t+1)%low.length
   quad(low[t],low[q],bottomSeat[q],bottomSeat[t],true)
   if(!single)quad(high[t],high[q],topSeat[q],topSeat[t])
   if(outer[Math.floor(t/size)])quad(low[t],low[q],high[q],high[t])
  }
  for(const flip of single?[true]:[false,true]){
   const kind=flip?back:type
   if(single){
    // Smooth underside of a single-sided floor.
    const start=pos.length/3,m=n+1,rim=bottomSeat
    for(let b=0;b<=n;b++)for(let a=0;a<=n;a++){
     const id=point(x+mix(-tip,tip,a/n),y+mix(-tip,tip,b/n),0)
     if(a&&b)quad(id-m-1,id-m,id,id-1,true)
    }
    const ends=[start,start+n,start+m*m-1,start+n*m]
    const edge=rim.map((_,t)=>ends[Math.floor(t/n)]+t%n*[1,m,-1,-m][Math.floor(t/n)])
    for(let t=0;t<rim.length;t++){
     const q=(t+1)%rim.length
     quad(rim[t],rim[q],edge[q],edge[t],true)
    }
    continue
   }
   const step=2*face/size,m=size+1,start=pos.length/3
   if(!flip)faces.push({start,m})
   const tileSeed=seed+31*i+421*j
   const z=kind in maps?patch(kind,tileSeed,scale,size,1,1,flip?undefined:frontPixels):new Float64Array(m*m)
   if(!(kind in maps))for(let b=0;b<=size;b++)for(let a=0;a<=size;a++)
    z[b*m+a]=relief(kind,a*step,b*step,tileSeed)
   for(let t=m;t<z.length;t++)z[t]=Math.max(z[t],z[t-m]-step*(slope-.01))
   for(let t=z.length-m-1;t>=0;t--)z[t]=Math.max(z[t],z[t+m]-step*(slope-.01))
   // Normalize against surviving peaks so the cut cannot lower the tile.
   let min=Infinity
   for(let b=margin;b<=size-margin;b++)for(let a=margin;a<=size-margin;a++)min=Math.min(min,z[b*m+a])
   // Scale only recesses. Keep at least 1 mm of core between opposing faces.
   if(verticalScale!==1)for(let k=0;k<z.length;k++)z[k]=min+Math.min(3,(z[k]-min)*verticalScale)
   // Deep relief must meet the ledge without opening a slit at the rim.
   for(let t=0;t<=size;t++)for(const k of [t,size*m+t,t*m,t*m+size])
    z[k]=Math.min(z[k],min+seat-.001)
   const delta=new Float64Array(m*m)
   for(let b=0;b<=size;b++)for(let a=0;a<=size;a++){
    const k=b*m+a,d=Math.max(0,z[k]-min)
    const cut=seat*(1-Math.min(a,b,size-a,size-b)/margin)
    delta[k]=d-cut
    if(!flip&&d<=cut)bevels.push(start+k)
    const h=Math.max(cut,d)
    point(xs[a],ys[b],flip?h:7-h,d<=cut?1:Math.max(.32,1-.48*d*d))
   }
   // Split crossing triangles at the actual relief/plane intersection.
   // Shared edges reuse a vertex, including after STL float conversion.
   const crossings=new Map()
   function cross(a,b){
    if(a>b)return cross(b,a)
    const key=a*m*m+b
    if(crossings.has(key))return crossings.get(key)
    const f=delta[a]/(delta[a]-delta[b])
    const A=3*(start+a),B=3*(start+b)
    const u=mix(pos[A],pos[B],f),v=mix(pos[A+1],pos[B+1],f)
    const h=mix(Math.max(0,z[a]-min),Math.max(0,z[b]-min),f)
    const id=f<.0001?start+a:f>.9999?start+b:point(u,v,flip?h:7-h)
    if(!flip)bevels.push(id)
    crossings.set(key,id)
    return id
   }
   function emit(a,b,c){
    if(a!==b&&b!==c&&c!==a)idx.push(a,flip?c:b,flip?b:c)
   }
   function triangle(a,b,c){
    if(Math.min(delta[a],delta[b],delta[c])>=0||Math.max(delta[a],delta[b],delta[c])<=0){
     emit(start+a,start+b,start+c)
     return
    }
    // Rotate the vertex on its own side of the cut into first place.
    if(delta[a]*delta[b]>0)[a,b,c]=[c,a,b]
    else if(delta[a]*delta[c]>0||!delta[a])[a,b,c]=[b,c,a]
    const u=cross(a,b),v=cross(a,c)
    emit(start+a,u,v)
    emit(u,start+b,start+c)
    emit(u,start+c,v)
   }
   for(let b=0;b<size;b++)for(let a=0;a<size;a++){
    const k=b*m+a
    if((a<margin&&b>=size-margin)||(b<margin&&a>=size-margin)){
     triangle(k,k+1,k+m)
     triangle(k+1,k+m+1,k+m)
    }else{
     triangle(k,k+1,k+m+1)
     triangle(k,k+m+1,k+m)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(idx)
 if(!plate)g.userData.paint={faces,bevels}
 return g
}

// The bundled structures have square feet between z=0 and z=2. Keep the
// outer wall at full width and add a separate neck for each tapered foot.
function seatStructure(raw){
 const n=new Uint32Array(raw,0,1)[0]
 const vertices=new Float32Array(raw,4,n*3)
 const index=new Uint16Array(raw,4+n*12).slice()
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
 const faces=new Uint16Array(index.length+lips.length)
 faces.set(index);faces.set(lips,index.length)
 return {points,faces}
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
 const {points,faces}=cache.get(key)
 const p=points.slice()
 // Keep the connection profiles and walking surfaces at their original thickness.
 const bottom=type==='pillar'?4:7, top={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[type]
 const delta=type==='stalagmite'?rise-36:(rise-1.75)*pitch
 for(let i=2;i<p.length;i+=3)p[i]+=delta*Math.max(0,Math.min(1,(p[i]-bottom)/(top-bottom)))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setIndex(new T.BufferAttribute(faces,1))
 return g
}
