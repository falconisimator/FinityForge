import {test} from 'node:test'
import assert from 'node:assert/strict'
import {eventName} from '../analytics.js'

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
