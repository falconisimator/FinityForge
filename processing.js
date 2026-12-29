import {track} from './analytics.js'
import {saved,remember} from './settings.js'

const $=id=>document.getElementById(id)

// The app owns preview creation and disposal. This panel owns its debounce,
// validation, metrics and layer slider. Bridge always requires layer geometry.
export function processingPanel({current,render,hasRenderer}){
 let timer
 let stats
 function showLayers(on){
  $('modelMode').setAttribute('aria-pressed',String(!on))
  $('layersMode').setAttribute('aria-pressed',String(on))
  current().setLayers(on)
  $('weak').textContent=(on?stats.layerWeak:stats.weak).toFixed(1)+'%'
  $('radius').textContent=on?'Outer loop only · Corner radius ≈ '+Number((stats.width/2).toFixed(4))+' mm.':'Original STL geometry.'
  $('notice').textContent=!hasRenderer?'WebGL is required for the heatmap.':on&&stats.empty?
   'No outer loop in '+stats.empty+' preview layer'+(stats.empty===1?'':'s')+' at this width.':''
  render()
 }
 $('modelMode').onclick=()=>{remember('model',true);showLayers(false)}
 $('layersMode').onclick=()=>{remember('model',false);showLayers(true)}
 function analyze(newOrientation=false){
  if(!current())return
  const fraction=newOrientation===true?1:Number($('cut').value)/Number($('cut').max)
  clearTimeout(timer)
  current().stop()
  const nozzle=$('nozzle').valueAsNumber,layer=$('layer').valueAsNumber
  const line=$('lineWidth'),width=line.value?line.valueAsNumber:nozzle
  line.placeholder=nozzle?'Auto '+nozzle:'Auto'
  const error=!$('nozzle').validity.valid||!nozzle?'Enter a nozzle size from 0.1 to 2 mm.':
   !line.validity.valid?'Enter an extrusion width from 0.05 to 4 mm or leave blank for Auto.':
   !$('layer').validity.valid||!layer||layer>nozzle?'Enter a layer height from 0.04 to '+Math.min(nozzle,1)+' mm.':''
  $('problem').textContent=error
  $('analysis').hidden=true
  $('worst').hidden=true
  $('notice').textContent=error?'Check print settings':'Analyzing layers…'
  current().object.visible=false
  render()
  if(error)return
  remember('print',{nozzle,layer,lineWidth:line.value?width:null})
  const fail=()=>{track('error-analysis');$('notice').textContent='Preview unavailable. Try changing the print settings.'}
  timer=setTimeout(()=>{
   try{
    current().analyze(nozzle,layer,width,({layers,weak,printed})=>{
     stats={weak,width,layerWeak:printed.weak,empty:printed.empty,runs:printed.runs}
     $('analysis').hidden=false
     $('cut').max=layers
     $('cut').value=Math.max(1,Math.round(layers*fraction))
     showLayers($('layersMode').getAttribute('aria-pressed')==='true')
     bridgeSummary()
     current().object.visible=true
     $('cut').oninput()
    },fail,percent=>{$('notice').textContent='Building layers… '+percent+'%'})
   }catch(e){console.error(e);fail()}
  },100)
 }
 $('nozzle').oninput=$('layer').oninput=$('lineWidth').oninput=analyze
 let metric=['angle','shift','bridge'].includes(saved.metric)?saved.metric:'angle'
 function limit(id){return $(id).validity.valid?$(id).valueAsNumber:Number($(id).defaultValue)}
 function applyMetric(){
  current().setShift(metric==='shift')
  current().setBridge(metric==='bridge',limit('spanLimit'),limit('leverLimit'))
 }
 function bridgeSummary(){
  if(metric!=='bridge'||$('analysis').hidden)return
  const spanLimit=limit('spanLimit'),leverLimit=limit('leverLimit')
  let longest=0,reach=0,loose=0,peak=0,at=0
  stats.runs.forEach(({span,lever,loose:count},i)=>{
   longest=Math.max(longest,span)
   reach=Math.max(reach,lever)
   loose+=count
   const score=count?Infinity:Math.max(span/spanLimit,lever/leverLimit)
   if(score>peak){peak=score;at=i+1}
  })
  $('longest').textContent=longest.toFixed(2)+' mm'
  $('reach').textContent=reach.toFixed(2)+' mm'
  $('loose').textContent=loose
  $('worst').hidden=!at
  $('worst').textContent='Inspect layer '+at
  $('worst').onclick=()=>{$('cut').value=at;$('cut').oninput()}
 }
 for(const btn of $('metrics').children)btn.onclick=()=>{
  metric=btn.id
  remember('metric',metric)
  for(const b of $('metrics').children){
   b.setAttribute('aria-pressed',String(b===btn))
   $(b.id+'Key').hidden=b!==btn
  }
  const bridge=metric==='bridge'
  $('overlapInfo').hidden=bridge
  $('bridgeInfo').hidden=!bridge
  $('viewMode').hidden=bridge
  applyMetric()
  const layers=bridge||saved.model!==true
  if($('analysis').hidden){
   $('layersMode').setAttribute('aria-pressed',String(layers))
   $('modelMode').setAttribute('aria-pressed',String(!layers))
  }else showLayers(layers)
  if(bridge)bridgeSummary()
  render()
 }
 for(const field of [$('spanLimit'),$('leverLimit')]){
  field.oninput=()=>{
   if(field.validity.valid)remember(field.id,field.valueAsNumber)
   applyMetric();bridgeSummary();render()
  }
  field.onchange=()=>{if(!field.validity.valid){field.value=field.defaultValue;field.oninput()}}
 }
 $('cut').oninput=()=>{
  const l=Number($('cut').value),max=Number($('cut').max)
  $('layerCount').textContent=l+' / '+max
  current().clip(l,l===max);render()
 }
 for(const id of ['nozzle','layer','lineWidth','spanLimit','leverLimit']){
  const field=$(id),value=id.endsWith('Limit')?saved[id]:saved.print?.[id]
  if(Number.isFinite(value)&&value>=Number(field.min)&&value<=Number(field.max))field.value=value
 }
 if($('layer').valueAsNumber>$('nozzle').valueAsNumber){
  for(const id of ['layer','nozzle'])$(id).value=$(id).defaultValue
 }
 return {
  cancel:()=>clearTimeout(timer),
  start(){
   analyze(true)
   $(metric).click()
  }
 }
}
