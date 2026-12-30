import {test} from 'node:test'
import assert from 'node:assert/strict'
import {build} from '../geometry.js'
import {tileSettings} from '../settings.js'
import {slotHeight,slotWidth,clipHeight,clipWidth,minWall,clipGeometry} from '../connectors.js'
import {pitch,bore,crest,slope,seat} from '../profile.js'

// Weld by exact float coordinates just as an STL reader would.
function checkSolid(g){
 const edges=new Set(),pos=g.attributes.position
 const id=i=>{
  const j=g.index?g.index.getX(i):i
  return [pos.getX(j),pos.getY(j),pos.getZ(j)].join()
 }
 for(let i=0;i<(g.index?.count??pos.count);i+=3){
  for(let k=0;k<3;k++){
   const a=id(i+k),b=id(i+(k+1)%3)
   assert.notEqual(a,b)
   assert.ok(!edges.has(a+'|'+b))
   edges.add(a+'|'+b)
  }
 }
 for(const edge of edges)assert.ok(edges.has(edge.split('|').reverse().join('|')),edge)
}

test('clip fits within slot, below seated tile, and prints as a flat U',()=>{
 const g=clipGeometry()
 checkSolid(g)
 g.computeBoundingBox()
 assert.ok(Math.abs(g.boundingBox.max.z-clipWidth)<1e-5)
 assert.ok(clipWidth<slotWidth)
 assert.ok(clipHeight<minWall+(crest-bore)*slope-seat)
})

test('one slot per exterior cell edge without disturbing sockets or internal rails',()=>{
 for(const [width,depth,straight] of [[1,1,minWall],[1,2,4],[4,4,4],[10,10,8]]){
  const design={type:'plate',width,depth,straight}
  const plain=build(design),g=build({...design,connector:'clip'})
  checkSolid(g)
  const p=g.attributes.position
  let roofs=0
  for(let i=0;i<g.index.count;i+=3){
   const ids=[0,1,2].map(j=>g.index.getX(i+j))
   if(ids.every(j=>Math.abs(p.getZ(j)-slotHeight)<1e-5))roofs++
  }
  assert.equal(roofs,4*(width+depth))
  const upper=mesh=>{
   const a=mesh.attributes.position
   return Array.from({length:a.count},(_,i)=>[a.getX(i),a.getY(i),a.getZ(i)]).filter(v=>v[2]>=straight)
  }
  assert.deepEqual(upper(g),upper(plain))
  g.computeBoundingBox()
  assert.ok(Math.abs(g.boundingBox.max.x-width*pitch)<1e-5)
 }
})

test('retain saved clip slots and leave old and short grids plain',()=>{
 const load=data=>tileSettings('plate',{floors:{},pillars:{}},data).connector
 assert.equal(load({}),'plain')
 assert.equal(load({connector:'clip',straight:2}),'plain')
 assert.equal(load({connector:'clip',straight:4}),'clip')
})
