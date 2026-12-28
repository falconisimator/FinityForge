import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {orient} from '../preview.js'
import {limits,tileSettings} from '../settings.js'
import {mapFromZip} from '../archive.js'
import {registerMap,forgetMap,prepareMaps,patch} from '../surfaces.js'

const choices={floors:{flat:'Smooth'},pillars:{pillar:'Raw stone'}}

test('stored numbers respect editor ranges and deleted texture references fall back',()=>{
 for(const type of ['plate','flat','pillar','stalagmite']){
  for(const [key,{min,max,step,initial}] of Object.entries(limits(type))){
   const restore=v=>tileSettings(type,choices, {[key]:v})[key]
   for(const v of [min,max,min+step])assert.equal(restore(v),v)
   for(const v of [min-step,max+step,min+step/2,null,'1',NaN])assert.equal(restore(v),initial)
  }
 }
 assert.equal(tileSettings('flat',choices,{back:'local-missing'}).back,'flat')
 assert.equal(tileSettings('pillar',choices,null).style,'pillar')
})

test('the labeled face normal points down in each print orientation',()=>{
 const obj=new Object3D()
 const faces={'1':[0,-1,0],'2':[1,0,0],'3':[0,1,0],'4':[-1,0,0],F1:[0,0,1],F2:[0,0,-1]}
 for(const [side,normal] of Object.entries(faces)){
  orient(obj,side)
  assert.ok(new Vector3(...normal).applyQuaternion(obj.quaternion).z<-.999999,side)
 }
})

test('late pixel reads cannot replace a reimported map and hidden faces skip loading',async t=>{
 const type='local-test'
 t.after(()=>forgetMap(type))
 let finish
 registerMap(type,'Old',()=>new Promise(resolve=>{finish=resolve}))
 await prepareMaps({type:'flat',single:true,back:type})
 assert.equal(finish,undefined)
 const stale=prepareMaps({type})
 forgetMap(type)
 const pixels=new Uint8Array(1024*1024).map((_,i)=>i%256)
 registerMap(type,'New',async()=>pixels)
 await prepareMaps({type})
 finish(new Uint8Array(pixels.length))
 await stale
 const sample=patch(type,1,1,116)
 assert.ok(sample.some(value=>value>0))
 assert.deepEqual(sample,patch(type,1,1,116))
})

test('missing ZIP directory and inconsistent stored entry sizes are rejected',async()=>{
 await assert.rejects(mapFromZip(new Blob(['bad'])),/Invalid ZIP/)
 const name=Buffer.from('Height.png'),local=Buffer.alloc(30),directory=Buffer.alloc(46),end=Buffer.alloc(22)
 local.writeUInt32LE(0x04034b50)
 directory.writeUInt32LE(0x02014b50)
 directory.writeUInt32LE(1,20)
 directory.writeUInt32LE(2,24)
 directory.writeUInt16LE(name.length,28)
 end.writeUInt32LE(0x06054b50)
 end.writeUInt32LE(46+name.length,12)
 end.writeUInt32LE(31,16)
 const file=new Blob([local,'x',directory,name,end])
 await assert.rejects(mapFromZip(file),/Incomplete image/)
})
