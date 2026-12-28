// Run with node --test test/slice.mjs. The slicer has no browser dependencies.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {slice} from '../slice.js'

// Two triangles representing a wall that grows outward in +X as Z increases.
function wall(degrees,nozzle=.4,layer=.2,width=nozzle){
 const height=4,w=height*Math.tan(degrees*Math.PI/180)
 const xyz=new Float32Array([0,0,0,0,8,0,w,8,height,0,0,0,w,8,height,w,0,height])
 return slice({xyz,nozzle,layer,height,width})
}

test('layer 92 includes triangles ending just above its sampling plane',()=>{
 // Fractured rock, side 1, scale 1.75, seed 6. The peak rounds below
 // 10.98 mm in Float32, but the sampling plane is at 10.979999 mm.
 const xyz=new Float32Array([0,0,10.96,1,1,10.98,1,0,10.78])
 const hits=[]
 slice({xyz,nozzle:.4,layer:.12,height:50.5},(l,segments)=>{
  if(segments.length)hits.push(l+1)
 })
 assert.deepEqual(hits,[91,92])
})

test('layer shift measures the unsupported fraction of the extrusion width',()=>{
 for(const [a,h,w,expected] of [[0,.2,.4,0],[45,.2,.4,50],[45,.1,.4,25],[45,.2,.5,40],[75,.2,.4,100]]){
  for(const shift of wall(a,.4,h,w).shifts)assert.ok(Math.abs(shift-expected)<.01)
 }
 assert.equal(wall(50,.4,.2,.6).weak,0)
})

test('wall angles use vertical as zero',()=>{
 for(const a of [0,20,35,45,60,75]){
  const result=wall(a)
  assert.equal(result.layers,20)
  for(const angle of result.angles)assert.ok(Math.abs(angle-a)<.01,angle+' vs '+a)
 }
})
test('overlap follows layer height and nozzle diameter',()=>{
 assert.ok(wall(50).weak>99)
 assert.equal(wall(50,.6).weak,0)
 assert.equal(wall(50,.4,.1).weak,0)
 assert.equal(wall(45).weak,0)
 assert.equal(wall(45,.4,.15).layers,27)
})
test('bed contact, unsupported horizontal underside and upward face',()=>{
 const xyz=new Float32Array([0,0,0,0,2,0,2,0,0, 0,0,2,0,2,2,2,0,2, 0,0,3,2,0,3,0,2,3])
 const result=slice({xyz,nozzle:.4,layer:.2,height:3})
 assert.deepEqual([...result.angles],[0,90,0])
 assert.deepEqual([...result.shifts],[0,100,0])
})
