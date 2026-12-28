import {test} from 'node:test'
import assert from 'node:assert/strict'
import {build} from '../geometry.js'
import {feature,pillars} from '../structures.js'
import {readFile} from 'node:fs/promises'
import {paintMesh,paletteFromPixels} from '../paint.js'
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
  paintMesh(mesh,paint)
  const state=g.userData.paint
  assert.ok(state.bevels.length>0)
  for(const k of state.bevels)assert.deepEqual([color.getX(k),color.getY(k),color.getZ(k)],[1,0,0])
  assert.ok(state.mask.some((v,i)=>v>0&&color.getZ(i)>0))
  for(let k=0;k<position.count;k++)if(state.mask[k]<0){
   assert.equal(original[k*3],color.getX(k))
   assert.equal(original[k*3+2],color.getZ(k))
  }
  paintMesh(mesh,{...paint,enabled:false})
  assert.deepEqual(color.array,original)
 }
})

test('black filament leaves paint intact and switching filament does not accumulate tint',()=>{
 const mesh=new Mesh(build({type:'flat',back:'flat',width:1,depth:1,seed:1}).center())
 const {color}=mesh.geometry.attributes
 const paint={enabled:true,base:'#ff0000',dry:'#0000ff',coverage:0}
 paintMesh(mesh,paint,'#000000')
 const mask=mesh.geometry.userData.paint.mask
 for(let i=0;i<mask.length;i++)assert.equal(color.getX(i),mask[i]<0?0:1)
 paintMesh(mesh,paint,'#00ff00')
 for(let i=0;i<mask.length;i++)assert.equal(color.getY(i),mask[i]<0?1:0)
 paintMesh(mesh,{enabled:false},'#0000ff')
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
   g.computeBoundingBox()
   paintMesh(new Mesh(g),{enabled:true,base:'#ff0000',dry:'#0000ff',coverage:100},'#00ff00')
   checkInterfaces(g,type,style)
   const base=[]
   for(let i=0;i<p.count;i++)if(p.getZ(i)<2)base.push([p.getX(i),p.getY(i),p.getZ(i)])
   const cells=type==='stairs'?2:1
   assert.equal(new Set(base.map(p=>p.join())).size,12*cells,style)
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

test('reverse paint uses outward peaks, independent bevel colors and unchanged geometry',()=>{
 const g=build({type:'cobble',back:'dungeon',width:1,depth:1,seed:1}).center()
 const mesh=new Mesh(g)
 const {color,position}=g.attributes,original=position.array.slice()
 const front={enabled:true,base:'#ff0000',dry:'#0000ff',coverage:100}
 const back={base:'#00ff00',dry:'#0000ff',coverage:100}
 paintMesh(mesh,front,'#000000',back)
 const {bevels,reverse}=g.userData.paint
 assert.ok(reverse.bevels.length>0)
 for(const i of reverse.bevels)assert.deepEqual([color.getX(i),color.getY(i),color.getZ(i)],[0,1,0])
 for(const i of bevels)assert.deepEqual([color.getX(i),color.getY(i),color.getZ(i)],[1,0,0])
 assert.ok(reverse.mask.some((weight,i)=>weight>0&&color.getZ(i)>0))
 assert.deepEqual(position.array,original)
})

test('all structures catch drybrush on convex edges and preserve the fit and STL',async t=>{
 t.mock.method(globalThis,'fetch',async path=>new Response(await readFile(new URL('../'+path,import.meta.url))))
 const exporter=new STLExporter()
 for(const style of [...Object.keys(pillars),'stairs','ladder','stalagmite']){
  const type=style in pillars?'pillar':style
  const g=await feature({style,type,rise:type==='stalagmite'?36:1.75})
  const mesh=new Mesh(g.center()),color=g.attributes.color
  const stl=()=>new Uint8Array(exporter.parse(mesh,{binary:true}).buffer)
  const before=stl()
  const paint={enabled:true,base:'#ff0000',dry:'#0000ff',coverage:0}
  paintMesh(mesh,paint,'#00ff00')
  const {mask,interfaces}=g.userData.paint
  assert.ok(mask.some(v=>v>0),style)
  for(let k=0;k<color.count;k++){
   assert.equal(color.getZ(k),0)
   if(interfaces[k])assert.equal(color.getY(k),1)
   else assert.equal(color.getX(k),1)
  }
  paintMesh(mesh,{...paint,coverage:100},'#00ff00')
  checkInterfaces(g,type,style)
  assert.ok(mask.some((v,i)=>v>0&&color.getZ(i)>0))
  assert.equal(g.userData.paint.mask,mask)
  assert.deepEqual(stl(),before)
  paintMesh(mesh,{enabled:false},'#00ff00')
  assert.ok(color.array.every(v=>v===1))
  assert.equal(mesh.material.color.getHex(),0x00ff00)
 }
})

// Independent geometric check. Even vertices at the common edge must
// have one uniform color per contact triangle and no bleed into the wall.
function checkInterfaces(g,type,style){
 const {position,color}=g.attributes
 const index=g.index.array
 let feet=0,cap=0
 for(let i=0;i<index.length;i+=3){
  const ids=index.subarray(i,i+3)
  const bottom=ids.every(k=>position.getZ(k)<=g.boundingBox.min.z+1.572)
  const upper=type==='pillar'&&ids.every(k=>position.getZ(k)>=g.boundingBox.max.z-2.001)
  if(bottom)feet++
  if(upper)cap++
  for(const k of ids)assert.equal(color.getY(k),bottom||upper?1:0,style)
 }
 assert.ok(feet>0)
 assert.equal(cap>0,type==='pillar')
}
