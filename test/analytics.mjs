import {test} from 'node:test'
import assert from 'node:assert/strict'
import {eventName,exportGroups} from '../analytics.js'

test('analytics sends only approved categories, orientations and piece counts',()=>{
 assert.equal(eventName('tile','cobble'),'tile-cobble')
 assert.equal(eventName('tile','local-private-uuid'),'tile-imported')
 assert.equal(eventName('tile','cg-PaintedBricks001'),'tile-ambientcg')
 assert.equal(eventName('scene-save','private name'),'scene-save')
 assert.equal(eventName('orientation','F2'),'bed-F2')
 assert.equal(eventName('download',12),'stl-pieces-12')
 for(const action of ['tile','orientation','download','unknown']){
  for(const value of ['sensitive file.jpg','/path?private=true','0',0,-1,null,{},'localStorage']){
   assert.equal(eventName(action,value),undefined)
  }
 }
})

test('export groups preserve the number of copies per plate',()=>{
 for(const n of [0,1,2,3,4,9,10,16,37,999,4096,15000]){
  assert.equal(exportGroups(n).reduce((a,b)=>a+b,0),n)
 }
 for(const n of [-1,1.5,Infinity,'10'])assert.deepEqual(exportGroups(n),[])
})
