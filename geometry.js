import {slottedEdge,minWall} from './connectors.js'
import * as T from 'three'
import {pitch,half,slope,face,bore,crest,seat,neck,tip} from './profile.js'
import {maps,patch,continuousTop,relief,mix} from './surfaces.js'

export function build({type,width,depth,back,seed,scale=1,verticalScale=1,straight,connector,single=false,frontPixels}){
 const pos=[],rgb=[],idx=[]
 const faces=[],bevels=[],reverse={faces:[],bevels:[]}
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
   join(top,lip);join(lip,neck)
   for(let k=0;k<4;k++){
    const l=(k+1)%4
    if(outer[k]&&connector==='clip'&&straight>=minWall){
     slottedEdge({point,quad,idx,x,y,k,bottom,top,hole,neck})
    }else{
     if(outer[k])quad(bottom[k],bottom[l],top[l],top[k])
     quad(neck[k],neck[l],hole[l],hole[k])
     quad(hole[k],hole[l],bottom[l],bottom[k])
    }
   }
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
   const cuts=flip?reverse.bevels:bevels
   const grids=flip?reverse.faces:faces
   grids.push({start,m})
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
    if(d<=cut)cuts.push(start+k)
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
    cuts.push(id)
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
 if(!plate)g.userData.paint={faces,bevels,reverse}
 return g
}
