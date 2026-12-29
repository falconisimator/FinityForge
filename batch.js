import {track,trackTiles} from './analytics.js'
import {arrange,measure,plateSTL,countPieces} from './plates.js'
import {saved,remember} from './settings.js'
import {orientations,bedFor} from './preview.js'
import {floors,maps} from './surfaces.js'

const $=id=>document.getElementById(id)
const colors=['#b84b21','#147a69','#3866a5','#795386','#945e15','#456b34']
const fields=['bedWidth','bedDepth','bedGap']
export function prepareBatch(tiles,{board,name,selected}){
 track(board?'scene-print':'batch-open')
 const dialog=$('batchDialog'),form=$('batchForm'),plan=$('platePlan')
 const rows=$('batchRows'),selector=$('plateIndex'),status=$('batchStatus')
 const counts=countPieces(board?.items||[])
 const entries=[]
 let plates=[],busy=false
 rows.replaceChildren()
 $('batchSource').textContent=board?name+' · Counts include baseplates. Adjust copies and bed orientation.':'Set copies and bed orientation for each tile. Zero skips a design.'
 for(const id of fields){
  const field=$(id)
  field.value=saved.bedSize?.[id]??field.defaultValue
  if(!field.validity.valid)field.value=field.defaultValue
 }
 for(const tile of tiles){
  if(board&&!counts.has(tile.id))continue
  const row=document.createElement('div')
  row.className='batchRow'
  const img=new Image(),label=document.createElement('b'),count=document.createElement('input'),side=document.createElement('select')
  img.alt=''
  if(typeof tile.image==='string'&&tile.image.startsWith('data:image/'))img.src=tile.image
  label.textContent=tile.name+(tile.missing?' · Missing texture':'')
  count.type='number';count.min=0;count.max=999;count.required=true
  count.value=board?counts.get(tile.id):Number(tile===selected)
  count.setAttribute('aria-label','Copies of '+tile.name)
  side.setAttribute('aria-label','Bed orientation for '+tile.name)
  for(const [id,title] of Object.entries(orientations))side.add(new Option((id.length===1?'Side '+id:id)+' · '+title,id))
  const type=tile.design.type
  const group=Object.hasOwn(floors,type)||Object.hasOwn(maps,type)?'floor':type
  side.value=bedFor(group,saved['bed-'+group])
  row.append(img,label,count,side)
  rows.append(row)
  entries.push({tile,count,side})
 }
 function total(){
  const n=entries.reduce((sum,e)=>sum+(e.count.valueAsNumber||0),0)
  $('batchTotal').textContent=n+' '+(n===1?'piece':'pieces')
  $('arrange').disabled=!n||busy
 }
 function lock(on){
  busy=on
  for(const input of dialog.querySelectorAll('button,input,select'))input.disabled=on
  total()
 }
 function edit(){
  form.hidden=false;plan.hidden=true
  status.textContent=''
  total()
 }
 function draw(){
  const plate=plates[selector.selectedIndex],canvas=$('plateMap'),ctx=canvas.getContext('2d')
  const width=$('bedWidth').valueAsNumber,depth=$('bedDepth').valueAsNumber
  const scale=630/Math.max(width,depth)
  canvas.width=Math.ceil(width*scale)+10
  canvas.height=Math.ceil(depth*scale)+10
  ctx.font='bold 18px sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  const legend=$('plateLegend')
  legend.replaceChildren()
  const ids=[...new Set(plate.map(p=>p.id))]
  for(const part of plate){
   const i=ids.indexOf(part.id)
   const x=5+part.x*scale,y=5+(depth-part.y-part.d)*scale,w=part.w*scale,h=part.d*scale
   ctx.fillStyle=colors[i%colors.length]
   ctx.fillRect(x,y,w,h)
   if(Math.min(w,h)>19){ctx.fillStyle='white';ctx.fillText(String(i+1),x+w/2,y+h/2)}
  }
  ids.forEach((id,i)=>{
   const copies=plate.filter(p=>p.id===id)
   const line=document.createElement('p')
   line.style.borderColor=colors[i%colors.length]
   line.textContent=(i+1)+'. '+copies[0].name+' × '+copies.length
   legend.append(line)
  })
  $('downloadPlate').textContent='Download plate '+(selector.selectedIndex+1)+' STL'
  status.textContent=''
 }
 form.oninput=total
 form.onsubmit=async e=>{
  e.preventDefault()
  const parts=[]
  lock(true)
  try{
   for(const {tile,side,count} of entries){
    if(!count.valueAsNumber)continue
    if(tile.missing)throw Error('Missing texture for '+tile.name)
    status.textContent='Preparing '+tile.name+'…'
    await new Promise(resolve=>requestAnimationFrame(resolve))
    parts.push(await measure(tile,side.value,count.valueAsNumber))
   }
   const dimensions=Object.fromEntries(fields.map(id=>[id,$(id).valueAsNumber]))
   plates=arrange(parts,dimensions.bedWidth,dimensions.bedDepth,dimensions.bedGap)
   remember('bedSize',dimensions)
   selector.replaceChildren(...plates.map((p,i)=>new Option('Plate '+(i+1)+' of '+plates.length+' · '+p.length+(p.length===1?' piece':' pieces'),i)))
   form.hidden=true;plan.hidden=false
   draw()
  }catch(err){track('error-batch');status.textContent=err.message||'Unable to prepare plates.'}
  finally{lock(false)}
 }
 selector.onchange=draw
 $('adjustBatch').onclick=edit
 $('closeBatch').onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(busy)e.preventDefault()}
 $('downloadPlate').onclick=async()=>{
  lock(true)
  try{
   status.textContent='Generating STL…'
   await new Promise(resolve=>requestAnimationFrame(resolve))
   const data=await plateSTL(plates[selector.selectedIndex],tiles)
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([data],{type:'model/stl'}))
   link.download='FinityForge-plate-'+(selector.selectedIndex+1)+'-of-'+plates.length+'.stl'
   link.click()
   const exported=plates[selector.selectedIndex]
   track('download',exported.length)
   for(const side of new Set(exported.map(p=>p.side)))track('orientation',side)
   const floorTiles=tiles.filter(({design:p})=>Object.hasOwn(floors,p.type)||Object.hasOwn(maps,p.type))
   const floorIds=new Set(floorTiles.map(t=>t.id))
   trackTiles(exported.filter(p=>floorIds.has(p.id)).length)
   for(const single of new Set(floorTiles.filter(t=>exported.some(p=>p.id===t.id)).map(t=>t.design.single))){
    track(single?'single-sided':'double-sided')
   }
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   status.textContent='Plate '+(selector.selectedIndex+1)+' prepared.'
  }catch{track('error-export');status.textContent='Could not export. Try fewer copies or a smaller plate.'}
  finally{lock(false)}
 }
 edit()
 dialog.showModal()
}
