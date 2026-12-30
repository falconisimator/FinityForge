import * as T from 'three'
import {pitch,bore} from './profile.js'

// One centered recess per outside cell edge. No changes to the socket taper.
export const slotWidth=3.6,slotHeight=1.4,minWall=3.5
export const clipWidth=slotWidth-.4,clipHeight=3
const rail=pitch/2-bore

// Replace the underside and both walls along one edge. The two profiles
// run in the same direction. Only the inner profile stops below the taper.
export function slottedEdge({point,quad,idx,x,y,k,bottom,top,hole,neck}){
 const l=(k+1)%4,dx=[1,0,-1,0][k],dy=[0,1,0,-1][k]
 function panel(radius,low,high,inside){
  const at=(u,z)=>point(x+dx*u+dy*radius,y+dy*u-dx*radius,z)
  const a=slotWidth/2
  const p=[low[k],at(-a,0),at(-a,slotHeight),at(a,slotHeight),at(a,0),low[l],high[l],high[k]]
  for(const [i,j,t] of [[0,1,2],[0,2,7],[7,2,3],[7,3,6],[3,4,5],[3,5,6]]){
   idx.push(p[i],p[inside?t:j],p[inside?j:t])
  }
  return p
 }
 const outer=panel(pitch/2,bottom,top,false)
 const inner=panel(bore,hole,neck,true)
 for(let i=0;i<5;i++)quad(outer[i],inner[i],inner[i+1],outer[i+1])
}

// Print with the U lying on the bed. The short lead-ins guide both rails
// into the jaws. The crossbar sits 0.2 mm below the roof of the slot.
export function clipGeometry(){
 const base=slotHeight-.2,out=rail+1.05
 const shape=new T.Shape()
 shape.moveTo(-out,0)
 for(const [x,y] of [[out,0],[out,clipHeight],[rail+.3,clipHeight],
  [rail,clipHeight-.35],[rail+.05,base],[-rail-.05,base],
  [-rail,clipHeight-.35],[-rail-.3,clipHeight],[-out,clipHeight]])shape.lineTo(x,y)
 shape.closePath()
 return new T.ExtrudeGeometry(shape,{depth:clipWidth,bevelEnabled:false})
}
