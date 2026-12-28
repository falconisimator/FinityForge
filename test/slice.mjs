// Run with node --test test/slice.mjs. The slicer has no browser dependencies.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {slice} from '../slice.js'

// Two triangles representing a wall that grows outward in +X as Z increases.
function wall(degrees,nozzle=.4,layer=.2){
 const height=4,w=height*Math.tan(degrees*Math.PI/180)
 const xyz=new Float32Array([0,0,0,0,8,0,w,8,height,0,0,0,w,8,height,w,0,height])
 return slice({xyz,nozzle,layer,height})
}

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
})
