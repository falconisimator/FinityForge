import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry} from 'three'
import {layerBuilder,loops,footprint} from '../layers.js'
import {slice} from '../slice.js'
import {classify,sampleLoop} from '../bridges.js'
import {rankSides} from '../orientation.js'
import {build} from '../geometry.js'

test('side comparison penalizes overhangs, long bridges and unanchored loops',()=>{
 const side=(steep,span,loose=0)=>({total:100,steep,weakLength:0,empty:0,runs:[{span,lever:0,loose}]})
 const results={1:side(20,0),2:side(1,6),3:side(0,0,1),4:side(40,0)}
 assert.deepEqual(rankSides(results,5,1).map(s=>s.id),['2','1','4','3'])
 assert.equal(rankSides(results,3,1)[0].id,'1')
})

test('background side checks match the rendered layers',()=>{
 const run=summaryOnly=>{
  const b=layerBuilder({width:.4,nozzle:.4,layer:.12,height:.36,summaryOnly})
  b.add(0,[...rect(3,4),...rect(3,4,5,0)],.06)
  b.add(1,rect(8,4),.18)
  b.add(2,rect(8,4,.3),.30)
  const {runs,empty,total,weakLength,steep}=b.finish()
  return {runs,empty,total,weakLength,steep}
 }
 assert.deepEqual(run(true),run(false))
})

test('single floors have a closed 0.4 mm top chamfer and no internal bevel',()=>{
 for(const type of ['flat','squares']){
  const g=build({type,width:2,depth:1,back:'flat',single:true,seed:1})
  const points=[],edges=new Map()
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++)points.push([pos.getX(i),pos.getY(i),pos.getZ(i)].map(x=>Math.round(x*10000)).join())
  const seam=type==='squares'?65500:70000 // retain the 0.45 mm grout
  for(const p of ['1500,1500,66000','5500,5500,70000','254000,5500,'+seam,'254000,1500,'+(seam-4000)])assert.ok(points.includes(p),p)
  const ids=g.index.array
  for(let i=0;i<ids.length;i++){
   const a=points[ids[i]],b=points[ids[i%3===2?i-2:i+1]]
   const key=a<b?a+'|'+b:b+'|'+a
   edges.set(key,(edges.get(key)||0)+(a<b?1:-1))
  }
  assert.ok([...edges.values()].every(v=>v===0))
 }
})

function rect(w,h,x=0,y=0){
 return [[x,y,x+w,y],[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y]]
}

test('fully unsupported runs score by length, even across the loop seam',()=>{
 const path=rect(20,5).map(([X,Y])=>({X,Y}))
 for(const length of [1,8]){
  const prev={offset:(x,y)=>y<.3&&x>2&&x<2+length?Infinity:0}
  const {points,stats}=sampleLoop(path,1,prev,.4,.4)
  assert.ok(Math.abs(stats.span-length)<1e-5)
  assert.equal(stats.lever,0)
  assert.ok(points.some(p=>Math.abs(p.score-length)<1e-5))
 }
 const samples=[1,2,3,4,0].map(x=>({x,y:0,ds:1,supported:x>1}))
 assert.equal(classify(samples,.4).span,2)
})
test('a projecting corner uses reach, and a loop without anchors is flagged',()=>{
 const corner=rect(3,3).map(([x,y],i)=>({x,y,ds:3,supported:i>=2}))
 assert.deepEqual(classify(corner,.4),{span:0,lever:3,loose:0})
 for(const s of corner)s.supported=false
 assert.equal(classify(corner,.4).loose,1)
 assert.ok(corner.every(s=>s.score< -1000))
})
test('isolated contact shorter than one line width does not break a span',()=>{
 const samples=Array.from({length:20},(_,x)=>({x:x*.2,y:0,ds:.2,supported:x<4||x>=14||x===9}))
 assert.ok(Math.abs(classify(samples,.4).span-2)<1e-5)
})
test('the first layer is supported, a gap between islands is a bridge',()=>{
 const builder=layerBuilder({width:.4,nozzle:.4,height:.4,layer:.2})
 builder.add(0,[...rect(3,4),...rect(3,4,5,0)],.1)
 builder.add(1,rect(8,4),.3)
 const {runs,scores,vertices}=builder.finish()
 assert.equal(runs[0].span,0)
 assert.ok(Math.abs(runs[1].span-2)<.01)
 assert.equal(runs[1].loose,0)
 assert.equal(scores.length,vertices.length/5)
})
test('only outward steps overhang, even when the preview bead is hollow',()=>{
 for(const inset of [.15,1]){
  const builder=layerBuilder({width:.4,nozzle:.4,height:.6,layer:.2})
  const wide=rect(10,10)
  builder.add(0,wide,.1)
  builder.add(1,rect(10-2*inset,10-2*inset,inset,inset),.3)
  builder.add(2,wide,.5)
  const {vertices,indices,ends,runs,scores}=builder.finish()
  const layerValues=(l,k)=>Array.from(indices.subarray(ends[l-1],ends[l]),i=>vertices[i*5+k])
  for(const k of [3,4]){
   assert.ok(layerValues(1,k).every(v=>v===0))
   assert.ok(layerValues(2,k).some(v=>v>0))
  }
  assert.deepEqual(runs[1],{span:0,lever:0,loose:0})
  assert.ok(indices.subarray(ends[0],ends[1]).every(i=>scores[i]===0))
  if(inset===1)assert.equal(runs[2].loose,1)
 }
})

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
