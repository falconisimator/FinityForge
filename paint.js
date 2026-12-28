import {Color} from 'three'

// Sample local peaks at three brush sizes once per mesh. Negative values
// leave walls and the reverse untouched. Zero receives only the base coat.
function brushMask(g){
 const {faces,bevels}=g.userData.paint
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
   const ridge=Math.max(0,z-sum/count)
   const top=Math.max(0,1-(g.boundingBox.max.z-z)/.9)
   mask[k]=Math.min(1,ridge*3.1+top*top*.36)*(.87+.12*Math.sin(k*48.633))
  }
 }
 for(const k of bevels)mask[k]=0
 return mask
}

export function paintFloor(mesh,{enabled,base,dry,coverage}){
 const g=mesh.geometry,state=g.userData.paint
 if(!state)return
 const rgb=g.attributes.color
 if(!enabled){
  if(state.original){rgb.array.set(state.original);rgb.needsUpdate=true}
  return
 }
 state.original??=rgb.array.slice()
 state.mask??=brushMask(g)
 const a=new Color(base),b=new Color(dry),c=new Color(),neutral=mesh.material.color
 for(let k=0;k<state.mask.length;k++){
  const weight=state.mask[k]
  if(weight<0)continue
  c.copy(a).lerp(b,Math.min(1,weight*coverage*.0135))
  rgb.setXYZ(k,c.r/neutral.r,c.g/neutral.g,c.b/neutral.b)
 }
 rgb.needsUpdate=true
}
