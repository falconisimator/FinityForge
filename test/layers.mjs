import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry} from 'three'
import {layerBuilder,loops,footprint} from '../layers.js'
import {slice} from '../slice.js'
import {classify,sampleLoop} from '../bridges.js'
import {build,feature,pillars} from '../geometry.js'
import {readFile} from 'node:fs/promises'
import {paintFloor,paletteFromPixels} from '../paint.js'
import {Mesh} from 'three'
import {STLExporter} from 'three/examples/jsm/exporters/STLExporter.js'

test('suggested paint uses shadow and highlight colors and ignores transparency',()=>{
 const pair=paletteFromPixels([100,120,80,255,255,0,0,0,180,200,160,255])
 assert.deepEqual(pair,{base:'#526242',dry:'#c2d2b1'})
 assert.equal(paletteFromPixels([255,0,0,0]),null)
})

test('vertical scale changes grout depth without moving the peaks or underside',()=>{
 for(const single of [true,false])for(const verticalScale of [.25,1,2]){
  const g=build({type:'squares',back:'squares',width:1,depth:1,seed:1,single,verticalScale})
  const {start,m}=g.userData.paint.faces[0]
  const pos=g.attributes.position
  assert.ok(Math.abs(pos.getZ(start+(m*m-1)/2)-(7-.45*verticalScale))<.00001)
  g.computeBoundingBox()
  assert.equal(g.boundingBox.min.z,0)
  assert.equal(g.boundingBox.max.z,7)
 }
})

test('paint coats the primary bevel, leaves walls and reverse neutral and toggles off cleanly',()=>{
 for(const single of [true,false]){
  const g=build({type:'cobble',back:'dungeon',width:1,depth:1,seed:1,single})
  const mesh=new Mesh(g.center())
  const {color,position}=g.attributes,original=color.array.slice()
  const paint={enabled:true,base:'#ff0000',dry:'#0000ff',coverage:100}
  paintFloor(mesh,paint)
  const state=g.userData.paint
  assert.ok(state.bevels.length>0)
  for(const k of state.bevels)assert.deepEqual([color.getX(k),color.getY(k),color.getZ(k)],[1,0,0])
  assert.ok(state.mask.some((v,i)=>v>0&&color.getZ(i)>0))
  for(let k=0;k<position.count;k++)if(state.mask[k]<0){
   assert.equal(original[k*3],color.getX(k))
   assert.equal(original[k*3+2],color.getZ(k))
  }
  paintFloor(mesh,{...paint,enabled:false})
  assert.deepEqual(color.array,original)
 }
})

test('black filament leaves paint intact and switching filament does not accumulate tint',()=>{
 const mesh=new Mesh(build({type:'flat',back:'flat',width:1,depth:1,seed:1}).center())
 const {color}=mesh.geometry.attributes
 const paint={enabled:true,base:'#ff0000',dry:'#0000ff',coverage:0}
 paintFloor(mesh,paint,'#000000')
 const mask=mesh.geometry.userData.paint.mask
 for(let i=0;i<mask.length;i++)assert.equal(color.getX(i),mask[i]<0?0:1)
 paintFloor(mesh,paint,'#00ff00')
 for(let i=0;i<mask.length;i++)assert.equal(color.getY(i),mask[i]<0?1:0)
 paintFloor(mesh,{enabled:false},'#0000ff')
 assert.equal(mesh.material.color.getHex(),0x0000ff)
 assert.ok(color.array.every(v=>v===1))
})

test('all structure feet match the flat seat at minimum and maximum rise',async t=>{
 t.mock.method(globalThis,'fetch',async path=>new Response(await readFile(new URL('../'+path,import.meta.url))))
 for(const style of [...Object.keys(pillars),'stairs','ladder','stalagmite']){
  const type=style in pillars?'pillar':style
  for(const rise of type==='stalagmite'?[24,52]:[1,2.5]){
   const g=await feature({type,style,rise})
   const p=g.attributes.position
   const base=[]
   for(let i=0;i<p.count;i++)if(p.getZ(i)<2)base.push([p.getX(i),p.getY(i),p.getZ(i)])
   const cells=type==='stairs'?2:1
   assert.equal(base.length,12*cells,style)
   for(let cell=0;cell<cells;cell++)for(const [inset,h] of [[0,1.57156],[.5,1.57156],[1.60042,0]]){
    for(const x of [inset,25.1-inset])for(const y of [inset,25.1-inset]){
     assert.ok(base.some(([u,v,z])=>Math.hypot(u-x,v-y-cell*25.4,z-h)<.00001),style)
    }
   }
  }
 }
})

test('flat seat matches the 0.20 mm trial on every fitting face',()=>{
 for(const single of [false,true]){
  const g=build({type:'flat',back:'flat',width:1,depth:1,seed:1,single})
  const pos=g.attributes.position
  for(const flip of single?[false]:[false,true]){
   for(const [inset,depth] of [[0,1.57156],[.5,1.57156],[1.60042,0]]){
    for(const x of [.15+inset,25.25-inset])for(const y of [.15+inset,25.25-inset]){
     const z=flip?7-depth:depth
     assert.ok(Array.from({length:pos.count},(_,i)=>i).some(i=>
      Math.hypot(pos.getX(i)-x,pos.getY(i)-y,pos.getZ(i)-z)<.00001))
    }
   }
  }
 }
})

test('reversible stone STL has planar cuts on both faces and closed cell seams',()=>{
 const g=build({type:'cobble',back:'dungeon',width:2,depth:1,seed:1})
 const file=new STLExporter().parse(new Mesh(g),{binary:true})
 const points=new Map(),edges=new Map()
 let top=0,bottom=0
 for(let t=84;t<file.byteLength;t+=50){
  const ids=[]
  let onPlane=true,upper=true,lower=true
  for(let j=0;j<3;j++){
   const offset=t+12+j*12
   const [x,y,z]=[0,4,8].map(k=>file.getFloat32(offset+k,true))
   const key=[x,y,z].join()
   if(!points.has(key))points.set(key,points.size)
   ids.push(points.get(key))
   const edge=Math.max(Math.abs(x%25.4-12.7),Math.abs(y-12.7))
   const limit=1.57156-Math.max(0,12.05-edge)*Math.tan(55*Math.PI/180)
   const d=Math.min(z,7-z)
   assert.ok(d>=limit-.00005)
   onPlane&&=edge<=12.05001&&Math.abs(d-limit)<.00005
   upper&&=z>=5
   lower&&=z<=2
  }
  if(onPlane&&upper)top++
  if(onPlane&&lower)bottom++
  for(let i=0;i<3;i++){
   const a=ids[i],b=ids[(i+1)%3]
   assert.notEqual(a,b)
   const key=Math.min(a,b)*1e6+Math.max(a,b)
   const state=edges.get(key)||0,bit=a<b?1:2
   assert.equal(state&bit,0)
   edges.set(key,state|bit)
  }
 }
 assert.ok(top>1000&&bottom>1000)
 assert.ok([...edges.values()].every(s=>s===3))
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
