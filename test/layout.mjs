import {test} from 'node:test'
import assert from 'node:assert/strict'
import {placement,footprint,covers,restoreBoard,inside} from '../layout.js'

const floor={id:'a',design:{type:'cobble',width:2,depth:1},reversible:true}
const stairs={id:'b',design:{type:'stairs'}}
const plate={id:'c',design:{type:'plate',width:4,depth:4}}
const board={width:4,depth:4,items:[]}

test('rotated footprints reserve every cell and must fit the board',()=>{
 assert.deepEqual(footprint(stairs.design,1),[2,1])
 const {item}=placement(board,floor,3,2,1,true)
 assert.equal(covers(item,3,3),true)
 assert.equal(covers(item,2,2),false)
 assert.equal(inside({width:4,depth:3},item),false)
 assert.ok(placement(board,floor,3,2,0,false).error)
 assert.ok(placement({...board,items:[item]},stairs,2,3,1,false).error)
})

test('plates may share space with terrain in either order, never with another plate',()=>{
 for(const [a,b] of [[plate,stairs],[stairs,plate]]){
  const first=placement(board,a,0,0,0,false).item
  const next={...board,items:[first]}
  assert.ok(placement(next,b,0,0,0,false).item)
  assert.ok(placement(next,a,0,0,0,false).error)
 }
})

test('restore derives dimensions and discards invalid, overlapping or missing pieces',()=>{
 const entry={id:'a',turn:1,x:0,y:0,flip:true,w:44,d:0,plate:true}
 const items=[entry,entry,null,{...entry,id:'missing'},{...entry,x:-1},{...entry,id:'b',x:2}]
 const restored=restoreBoard({...board,items},[floor,stairs])
 assert.equal(restored.items.length,2)
 assert.deepEqual(restored.items[0],{...entry,w:1,d:2,plate:false})
 assert.equal(restored.items[1].flip,false)
 assert.deepEqual(restoreBoard({width:88},[]),{width:6,depth:6,items:[]})
})
