import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry} from 'three'
import {layerBuilder,loops,footprint} from '../layers.js'
import {slice} from '../slice.js'

function rect(w,h,x=0,y=0){
 return [[x,y,x+w,y],[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y]]
}
test('outside corners lose detail with increasing line width',()=>{
 for(const width of [.2,.4,.8]){
  const tree=footprint(loops(rect(10,8),.002),width)
  const poly=tree.GetFirst().Contour()
  const setback=Math.min(...poly.map(p=>Math.hypot(p.X,p.Y)/10000))
  assert.ok(Math.abs(setback-width/2*(Math.SQRT2-1))<.01)
  assert.equal(Math.max(...poly.map(p=>p.X)),100000)
 }
})
test('thin features drop out and internal cutouts do not add loops',()=>{
 const strip=loops(rect(5,.3),.002)
 assert.ok(footprint(strip,.2).GetFirst())
 assert.ok(!footprint(strip,.4).GetFirst())
 const cutout=rect(2,2,2,2).map(([x,y,a,b])=>[a,b,x,y])
 const shape=footprint(loops([...rect(8,8),...cutout],.002),.4)
 assert.equal(shape.GetFirst().Childs().length,1)
 assert.equal(shape.GetFirst().Childs()[0].Childs().length,0)
 assert.equal(Math.min(...shape.GetFirst().Childs()[0].Contour().map(p=>p.X)),4000)
})
test('two islands get one hollow bead apiece at the selected width',()=>{
 for(const w of [.2,.4,.8]){
  const tree=footprint(loops([...rect(8,8),...rect(6,6,12,0)],.002),w)
  assert.equal(tree.Childs().length,2)
  for(const node of tree.Childs()){
   assert.equal(node.Childs().length,1)
   assert.equal(Math.min(...node.Childs()[0].Contour().map(p=>p.Y)),w*10000)
  }
 }
})
test('a box has hollow layers and a flat partial final layer',()=>{
 const xyz=new BoxGeometry(10,8,1).translate(0,0,.5).toNonIndexed().attributes.position.array
 const input={xyz,nozzle:.4,width:.4,layer:.3,height:1}
 const builder=layerBuilder(input)
 slice(input,builder.add)
 const {ends,vertices,indices,empty,weak}=builder.finish()
 assert.equal(ends.length,4)
 assert.equal(ends[3],indices.length)
 assert.equal(empty,0)
 assert.equal(weak,0)
 for(let i=0;i<4;i++){
  const z=new Set()
  let caps=0,area=0
  for(let j=ends[i-1]||0;j<ends[i];j+=3){
   const [a,b,c]=Array.from(indices.subarray(j,j+3),v=>5*v)
   z.add(Math.round(vertices[a+2]*100))
   if(vertices[a+2]===vertices[b+2]&&vertices[a+2]===vertices[c+2]){
    caps++
    area+=Math.abs((vertices[b]-vertices[a])*(vertices[c+1]-vertices[a+1])-(vertices[c]-vertices[a])*(vertices[b+1]-vertices[a+1]))/2
   }
  }
  assert.ok(caps>0)
  assert.ok(Math.abs(area/2-(80-9.2*7.2))<.06)
  assert.deepEqual([...z].sort((a,b)=>a-b),[30*i,Math.min(100,30*i+30)])
 }
})
