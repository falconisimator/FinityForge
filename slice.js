// Self-contained so the static site and the offline HTML can run it in a worker.
// Input: bed-aligned, non-indexed triangle positions in millimetres.
export function slice({xyz,nozzle,width=nozzle,layer,height,summaryOnly=false},onLayer){
 const count=xyz.length/9, layers=Math.ceil((height-1e-5)/layer)
 const first=Array.from({length:layers},()=>[]),last=Array.from({length:layers+1},()=>[])
 const angles=new Float32Array(count),shifts=new Float32Array(count),weight=new Float32Array(count)
 const base=new Float32Array(count)
 const eps=1e-6
 const plane=l=>(l*layer+Math.min((l+1)*layer,height))/2-eps
 // Classify facets smaller than a layer from their normals. The bed supports
 // the first layer. All angles are measured outward from vertical.
 for(let i=0;i<count;i++){
  const t=i*9,x=xyz[t],y=xyz[t+1],z=xyz[t+2]
  const ux=xyz[t+3]-x,uy=xyz[t+4]-y,uz=xyz[t+5]-z
  const vx=xyz[t+6]-x,vy=xyz[t+7]-y,vz=xyz[t+8]-z
  const nz=ux*vy-uy*vx,lo=Math.min(z,z+uz,z+vz),hi=Math.max(z,z+uz,z+vz)
  if(hi>layer+eps&&nz<0)base[i]=Math.atan2(-nz,Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz))*180/Math.PI
  if(hi===lo)continue
  let a=Math.max(0,Math.min(layers-1,Math.ceil(lo/layer-.5)))
  while(a<layers&&plane(a)<lo)a++
  let b=Math.min(layers,Math.ceil(hi/layer-.5))
  // The actual cut is slightly below nominal mid-height, and the final
  // layer can be shorter. Keep the triangle active while the cut is below hi.
  while(b<layers&&plane(b)<hi)b++
  if(a<b){first[a].push(i);last[b].push(i)}
 }
 const active=new Set()
 const radius=Math.max(nozzle,width,layer*4), cell=radius
 const key=(x,y)=>x*65536+y
 let prev=new Map(),length=0,weak=0
 function distance(x,y){
  let best=radius*radius
  const u=Math.floor(x/cell),v=Math.floor(y/cell)
  for(let a=u-1;a<=u+1;a++)for(let b=v-1;b<=v+1;b++){
   const list=prev.get(key(a,b))
   if(!list)continue
   for(const s of list){
    const dx=x-s.x,dy=y-s.y
    const f=Math.min(1,Math.max(0,(dx*s.dx+dy*s.dy)*s.inv))
    const d=(dx-s.dx*f)**2+(dy-s.dy*f)**2
    if(d<best)best=d
   }
  }
  return best>=radius*radius?Infinity:Math.sqrt(best)
 }
 for(let l=0;l<layers;l++){
  const z=plane(l),next=new Map(),segments=[]
  for(const i of last[l])active.delete(i)
  for(const i of first[l])active.add(i)
  for(const i of active){
   const t=i*9
   let x,y,X,Y,up
   for(let j=0;j<3;j++){
    const a=t+3*j,b=t+3*((j+1)%3)
    const za=xyz[a+2],zb=xyz[b+2]
    if((za<=z)===(zb<=z))continue
    const f=(z-za)/(zb-za)
    const px=xyz[a]+f*(xyz[b]-xyz[a]),py=xyz[a+1]+f*(xyz[b+1]-xyz[a+1])
    if(x===undefined){x=px;y=py;up=zb>za}else{X=px;Y=py}
   }
   if(X===undefined)continue
   const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)
   if(onLayer&&X!==undefined)segments.push(up?[X,Y,x,y]:[x,y,X,Y])
   if(summaryOnly||len<eps)continue
   // Keep only the last two slices. Index segments in a spatial hash.
   const s={x,y,dx,dy,inv:1/(len*len)}
   const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/cell)||1
   let prior
   for(let j=0;j<=steps;j++){
    const k=key(Math.floor((x+dx*j/steps)/cell),Math.floor((y+dy*j/steps)/cell))
    if(k===prior)continue
    prior=k
    const list=next.get(k)
    if(list)list.push(s);else next.set(k,[s])
   }
   if(!l)continue
   length+=len
   if(base[i]<.001)continue
   const n=Math.ceil(len/(nozzle*.5)),dz=z-plane(l-1)
   for(let j=0;j<n;j++){
    const f=(j+.5)/n
    const offset=distance(x+f*dx,y+f*dy)
    const angle=Math.atan2(offset,dz)*180/Math.PI
    angles[i]+=angle*len/n
    // Clamp each sample before averaging. A gap cannot expose more than a full line.
    shifts[i]+=Math.min(1,offset/width)*len/n
    weight[i]+=len/n
    if(offset>width*.5+eps)weak+=len/n
   }
  }
  onLayer?.(l,segments,z)
  prev=next
 }
 for(let i=0;i<count;i++){
  angles[i]=weight[i]?angles[i]/weight[i]:base[i]
  const fraction=weight[i]?shifts[i]/weight[i]:layer*Math.tan(base[i]*Math.PI/180)/width
  shifts[i]=100*Math.min(1,fraction)
 }
 return {angles,shifts,layers,weak:length?100*weak/length:0}
}

export function slicer(){
 const url=URL.createObjectURL(new Blob([SLICE_WORKER],{type:'text/javascript'}))
 try{return new Worker(url)}finally{URL.revokeObjectURL(url)}
}
