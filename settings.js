import {minWall} from './connectors.js'
// Keep only small design parameters, never meshes or preview buffers.
const storageKey='finityforge.settings.v1'
export let saved={}
try{
 const data=JSON.parse(localStorage.getItem(storageKey))
 if(data&&typeof data==='object'&&!Array.isArray(data))saved=data
}catch{}
export function remember(key,value){
 saved[key]=value
 try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}
}

// The editor and restore path must use the same bounds and increments.
function range(min,max,step,initial){return {min,max,step,initial}}
export function limits(type){
 const size=type==='plate'?range(1,10,1,4):range(1,4,1,2)
 return {
  width:size,depth:size,seed:range(1,99,1,1),
  scale:range(.5,3,.25,1),verticalScale:range(.25,2,.25,1),
  straight:range(2,8,.5,4),
  rise:type==='stalagmite'?range(24,52,2,36):range(1,2.5,.25,1.75)
 }
}

export function tileSettings(type,{floors,pillars},stored={}){
 const result={type}
 for(const [key,{min,max,step,initial}] of Object.entries(limits(type))){
  const v=stored?.[key]
  result[key]=Number.isFinite(v)&&v>=min&&v<=max&&Number.isInteger((v-min)/step)?v:initial
 }
 if(type==='plate')result.connector=stored?.connector==='clip'&&result.straight>=minWall?'clip':'plain'
 const back=stored?.back,style=stored?.style
 result.back=typeof back==='string'&&Object.hasOwn(floors,back)?back:'flat'
 result.style=typeof style==='string'&&Object.hasOwn(pillars,style)?style:'pillar'
 return result
}
