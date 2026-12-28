import {saved,remember} from './settings.js'
import {maps} from './surfaces.js'
import {paintFloor} from './paint.js'

const $=id=>document.getElementById(id)
export function appearancePanel(textures,redrawMesh){
 let activeType
 const paint={enabled:saved.paint?.enabled===true}
 const validColor=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
 if(validColor(saved.filament))$('defaultFilament').value=saved.filament
 function syncFilament(){
  const override=saved['filament-'+activeType]
  $('tileFilament').value=validColor(override)?override:$('defaultFilament').value
  $('inheritFilament').hidden=!validColor(override)
 }
 function setFilament(key,color){
  remember(key,color)
  syncFilament()
  updatePaint()
 }
 $('defaultFilament').oninput=()=>setFilament('filament',$('defaultFilament').value)
 $('tileFilament').oninput=()=>setFilament('filament-'+activeType,$('tileFilament').value)
 $('inheritFilament').onclick=()=>setFilament('filament-'+activeType,undefined)
 const lastFloor=saved.floor?.type
 if(typeof lastFloor==='string'&&validColor(saved.paint?.base)){
  remember('paint-'+lastFloor,saved.paint)
  remember('paint',{enabled:paint.enabled})
 }
 let paletteRequest
 async function suggestColors(){
  paletteRequest?.abort()
  const key=activeType
  const visible=paint.enabled&&key in maps&&textures.hasSource(key)
  $('palette').hidden=!visible
  $('applyPalette').hidden=true
  if(!visible)return
  paletteRequest=new AbortController()
  const {signal}=paletteRequest
  $('paletteStatus').textContent='Sampling texture colors…'
  try{
   const cacheKey='palette-'+key
   const pair=saved[cacheKey]||await textures.suggest(key,signal)
   if(signal.aborted)return
   if(!validColor(pair?.base)||!validColor(pair?.dry))throw Error()
   if(!saved[cacheKey])remember(cacheKey,pair)
   $('paletteStatus').textContent=''
   $('baseSwatch').style.backgroundColor=pair.base
   $('drySwatch').style.backgroundColor=pair.dry
   $('applyPalette').hidden=false
   $('applyPalette').onclick=()=>{
    $('base').value=pair.base
    $('dry').value=pair.dry
    savePaint()
   }
  }catch{
   if(!signal.aborted)$('paletteStatus').textContent='Texture colors unavailable. Choose colors below.'
  }
 }
 function restore(type,snapshot){
  if(snapshot){
   paint.enabled=snapshot.paint.enabled
   remember('paint',{enabled:paint.enabled})
   remember('paint-'+type,snapshot.paint)
   remember('filament-'+type,snapshot.filament===$('defaultFilament').value?undefined:snapshot.filament)
  }
  activeType=type
  syncFilament()
  const preset=saved['paint-'+activeType]
  for(const id of ['base','dry'])$(id).value=validColor(preset?.[id])?preset[id]:$(id).defaultValue
  const coverage=preset?.coverage
  $('amount').value=Number.isInteger(coverage)&&coverage>=0&&coverage<=100?coverage:$('amount').defaultValue
  updatePaint(false)
  suggestColors()
 }
 function updatePaint(redraw=true){
  paint.base=$('base').value
  paint.dry=$('dry').value
  paint.coverage=$('amount').valueAsNumber
  $('coverage').textContent=paint.coverage+'%'
  $('paintToggle').setAttribute('aria-checked',String(paint.enabled))
  $('paintControls').hidden=!paint.enabled
  if(redraw)redrawMesh()
 }
 function savePaint(){
  updatePaint()
  remember('paint-'+activeType,{base:paint.base,dry:paint.dry,coverage:paint.coverage})
 }
 $('paintToggle').onclick=()=>{
  paint.enabled=!paint.enabled
  remember('paint',{enabled:paint.enabled})
  updatePaint()
  suggestColors()
 }
 for(const id of ['base','dry','amount'])$(id).oninput=savePaint
 const snapshot=()=>({paint:{...paint},filament:$('tileFilament').value})
 return {restore,snapshot,apply:mesh=>paintFloor(mesh,paint,$('tileFilament').value)}
}
