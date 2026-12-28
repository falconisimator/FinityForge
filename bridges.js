// Classify a closed perimeter sampled in order. Each sample starts at x,y
// and covers ds mm. Positive scores are bridge lengths, negative scores are
// distances along an unsupported bend to its nearest anchor.
export function classify(samples,width){
 const n=samples.length
 const stats={span:0,lever:0,loose:0}
 for(const s of samples){s.anchor=s.supported;s.score=0}
 const gap=samples.findIndex(s=>!s.anchor)
 if(gap<0)return stats
 // A single short point of contact is not a dependable anchoring region.
 for(let k=1;k<n;){
  const start=k
  let length=0
  while(k<n&&samples[(gap+k)%n].anchor){
   length+=samples[(gap+k)%n].ds
   k++
  }
  if(length<width-1e-6)for(let j=start;j<k;j++)samples[(gap+j)%n].anchor=false
  k++
 }
 const first=samples.findIndex(s=>s.anchor)
 if(first<0){
  for(const s of samples)s.score=-1e6
  stats.loose=1
  return stats
 }
 // Start inside an anchor so a run crossing the array seam is counted once.
 const at=i=>samples[(first+i)%n]
 for(let i=1;i<n;){
  if(at(i).anchor){i++;continue}
  const start=i,a=at(i)
  let length=0
  while(i<n&&!at(i).anchor)length+=at(i++).ds
  const b=at(i),dx=b.x-a.x,dy=b.y-a.y,chord=Math.hypot(dx,dy)
  // A strand pulled between supports can only follow a nearly straight path.
  let straight=chord>1e-6&&length-chord<=width*.5
  for(let j=start;straight&&j<i;j++){
   const p=at(j)
   if(Math.abs((p.x-a.x)*dy-(p.y-a.y)*dx)>chord*width*.5)straight=false
  }
  if(straight){
   stats.span=Math.max(stats.span,length)
   for(let j=start;j<i;j++)at(j).score=length
  }else{
   let walked=0
   stats.lever=Math.max(stats.lever,length/2)
   for(let j=start;j<i;j++){
    const s=at(j)
    s.score=-Math.min(walked+s.ds,length-walked,length/2)
    walked+=s.ds
   }
  }
 }
 return stats
}

export function sampleLoop(path,unit,previous,width,nozzle){
 const samples=[]
 for(let i=0;i<path.length;i++){
  const p=path[i],q=path[(i+1)%path.length]
  const x=p.X/unit,y=p.Y/unit,dx=(q.X-p.X)/unit,dy=(q.Y-p.Y)/unit
  const len=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(len/(Math.min(width,nozzle)*.5)))
  // Sample the bead centre, half a width inward from the CCW exterior.
  // This avoids counting nearby walls across a gap as support.
  const nx=-dy*width/(2*len),ny=dx*width/(2*len)
  for(let j=0;j<n;j++){
   const f=(j+.5)/n
   samples.push({x:x+j*dx/n,y:y+j*dy/n,ds:len/n,
    supported:previous.offset(x+f*dx+nx,y+f*dy+ny)<=1e-6,corner:j===0})
  }
 }
 const stats=classify(samples,width)
 // Retain original corners and colour transitions without tessellating
 // featureless straight walls at the sampling resolution.
 const points=[]
 for(let i=0;i<samples.length;i++){
  const s=samples[i],before=samples[(i+samples.length-1)%samples.length]
  if(s.corner||s.score!==before.score)points.push({X:s.x*unit,Y:s.y*unit,score:s.score})
 }
 return {points,stats}
}
