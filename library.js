import {track} from './analytics.js'
import {prepareBatch} from './batch.js'
import {sceneLibrary} from './scenes.js'
import {thumbnail} from './sample.js'
import {sceneView} from './scene-view.js'
import {footprint,inside,covers,placement,restoreBoard,validSize} from './layout.js'
import {pitch} from './profile.js'
import {tileSettings} from './settings.js'

const $=id=>document.getElementById(id)
const tileKey='finityforge.tiles.v1',boardKey='finityforge.scene.v1'
function read(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function write(key,value){
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function element(tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 return el
}

export function library({floors,pillars,names,current,open,exitPrint}){
 const workspace=$('builder'),save=$('saveDialog')
 const raw=read(tileKey)
 let tiles=[]
 for(const t of Array.isArray(raw)?raw:[]){
  const p=t?.design
  if(typeof t?.name!=='string'||typeof t.id!=='string'||typeof p?.type!=='string'||!t.paint)continue
  const single=p.single===true
  const missing=!Object.hasOwn(names,p.type)||(!single&&Object.hasOwn(floors,p.type)&&!Object.hasOwn(floors,p.back))
  const design={...tileSettings(p.type,{floors,pillars},p),single}
  if(missing)design.back=p.back
  // Legacy saves captured the global switch even while structure paint was hidden.
  const legacy=!Object.hasOwn(floors,p.type)&&!missing&&!t.structurePaint
  tiles.push({...t,design,missing,paint:legacy?{...t.paint,enabled:false}:t.paint})
 }
 let board=restoreBoard(read(boardKey),tiles)
 let selected=tiles.find(t=>!t.missing),turn=0,flip=false,erase=false,view
 const history=[]
 let mode='generator'
 const hint=text=>{$('sceneHint').textContent=text}
 const status=text=>{$('sceneSaved').textContent=text}
 const scenes=sceneLibrary({read,write,status,snapshot:()=>view?.snapshot(),tiles:()=>tiles,board:()=>board,
  load:next=>{
   show('openScene')
   commit(next)
   erase=false;tools()
  },
  print:(data,name)=>prepareBatch(tiles,{board:data,name})
 })
 $('printScene').onclick=()=>prepareBatch(tiles,{board,name:'Current scene'})
 $('printTiles').onclick=()=>prepareBatch(tiles,{selected})
 function choose(tile){
  selected=tile
  turn=0;flip=false;erase=false
  tools()
 }
 function tools(){
  for(const button of $('savedTiles').children)button.setAttribute('aria-pressed',String(button.dataset.id===selected?.id))
  $('emptyLibrary').hidden=tiles.length>0
  $('tileActions').hidden=!selected
  $('libraryStatus').textContent=''
  $('useInScene').disabled=$('loadDesign').disabled=!!selected?.missing
  $('turnPiece').disabled=!selected||erase
  $('flipPiece').disabled=!selected?.reversible||erase
  $('flipPiece').setAttribute('aria-pressed',String(flip))
  $('erasePiece').setAttribute('aria-pressed',String(erase))
  $('undoScene').disabled=!history.length
  $('printTiles').disabled=!tiles.length
  $('printScene').disabled=$('clearScene').disabled=!board.items.length
  $('activePiece').textContent=erase?'Eraser':selected?selected.name+' · '+footprint(selected.design,turn).join(' × ')+' · '+turn*90+'°'+(flip?' · Reverse':''):'No tile selected'
  hint(erase?'Click a piece to remove it':selected?.missing?'Missing texture. Restore it in the generator.':selected?'Click a grid cell to place':'Save a tile in the generator to get started')
 }
 function list(){
  $('savedTiles').replaceChildren()
  for(const tile of tiles){
   const b=element('button',''),label=element('span',tile.name)
   b.dataset.id=tile.id
   if(typeof tile.image==='string'&&tile.image.startsWith('data:image/')){
    const img=new Image()
    img.alt='';img.src=tile.image;b.append(img)
   }
   label.append(element('small',tile.missing?'Missing texture':footprint(tile.design).join(' × ')+' · '+names[tile.design.type]))
   b.append(label)
   b.onclick=()=>choose(tile)
   $('savedTiles').append(b)
  }
  tools()
 }
 function refresh(){
  $('boardWidth').value=board.width
  $('boardDepth').value=board.depth
  $('boardDimensions').textContent=[board.width,board.depth].map(n=>Number((n*pitch).toFixed(1))).join(' × ')+' mm'
  $('pieceCount').textContent='Pieces ('+board.items.length+')'
  $('parts').replaceChildren()
  for(const tile of tiles){
   const count=board.items.filter(b=>b.id===tile.id).length
   if(!count)continue
   const row=element('div','')
   row.className='row'
   row.append(element('span',tile.name),element('b','× '+count))
   $('parts').append(row)
  }
  tools()
  view?.update(board,tiles)
 }
 function commit(next,undo=false){
  if(!undo){
   history.push(board)
   if(history.length>50)history.shift()
  }
  board=next
  status(write(boardKey,board)?'Draft autosaved':'Storage unavailable · Session only')
  refresh()
 }
 function hit(x,y){
  const found=board.items.filter(b=>covers(b,x,y))
  return found.find(b=>!b.plate)||found[0]
 }
 function inspect({x,y}){
  if(erase)return hit(x,y)
  if(!selected||selected.missing)return
  const [w,d]=footprint(selected.design,turn)
  return {x,y,w,d,invalid:!!placement(board,selected,x,y,turn,flip).error}
 }
 function click({x,y}){
  if(erase){
   const target=hit(x,y)
   if(target)commit({...board,items:board.items.filter(b=>b!==target)})
   return
  }
  if(!selected||selected.missing)return
  const {item,error}=placement(board,selected,x,y,turn,flip)
  if(error)return hint(error)
  commit({...board,items:[...board.items,item]})
 }
 function show(next){
  exitPrint()
  if(mode===next)return
  if(mode==='openScene')view?.close()
  mode=next
  if(next==='myTiles')track('library-open')
  if(next==='openScene')track('scene-open')
  for(const button of $('workspaces').children)button.setAttribute('aria-pressed',String(button.id===mode))
  workspace.hidden=mode==='generator'
  document.body.classList.toggle('browsing',!workspace.hidden)
  workspace.classList.toggle('libraryOnly',mode==='myTiles')
  window.scrollTo(0,0)
  if(workspace.hidden)return
  list()
  if(mode==='myTiles'){scenes.list();return}
  if(selected)$('savedTiles').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
  try{
   view??=sceneView($('boardView'),{inspect,click,error:hint,erasing:()=>erase})
   refresh()
  }catch{hint('Enable WebGL to view the grid.')}
 }
 for(const field of [$('boardWidth'),$('boardDepth')]){
  for(let i=1;i<=12;i++)field.add(new Option(i,i))
  field.onchange=()=>{
   const width=Number($('boardWidth').value),depth=Number($('boardDepth').value)
   if(!validSize(width)||!validSize(depth))return
   if(board.items.some(b=>!inside({width,depth},b))){
    field.value=field.id==='boardWidth'?board.width:board.depth
    return hint('Remove pieces outside the new grid first.')
   }
   commit({...board,width,depth})
  }
 }
 $('turnPiece').onclick=()=>{turn=(turn+1)%4;tools()}
 $('flipPiece').onclick=()=>{flip=!flip;tools()}
 $('erasePiece').onclick=()=>{erase=!erase;tools()}
 $('undoScene').onclick=()=>{if(history.length)commit(history.pop(),true)}
 $('clearScene').onclick=()=>{if(confirm('Clear the scene? Saved tiles will stay in your library.'))commit({...board,items:[]})}
 $('topView').onclick=()=>view?.home(true)
 $('resetSceneView').onclick=()=>view?.home()
 for(const button of $('workspaces').children)button.onclick=()=>show(button.id)
 $('addDesign').onclick=()=>show('generator')
 $('useInScene').onclick=()=>{choose(selected);show('openScene')}
 $('loadDesign').onclick=()=>{show('generator');open(selected)}
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!workspace.hidden&&!document.querySelector('dialog[open]'))show('generator')
 })
 const warn=text=>{
  if(mode==='myTiles')$('libraryStatus').textContent=text
  else hint(text)
 }
 $('deleteDesign').onclick=()=>{
  const used=scenes.using(selected.id)
  if(used)return warn('This tile is used in the saved scene “'+used.name+'”. Remove it there first.')
  if(board.items.some(b=>b.id===selected.id))return warn('Erase this tile from the scene before deleting it.')
  if(!confirm('Delete “'+selected.name+'” from My tiles?'))return
  const next=tiles.filter(t=>t!==selected)
  if(!write(tileKey,next))return warn('Could not update browser storage.')
  tiles=next
  history.length=0
  selected=tiles[0]
  list();choose(selected)
  if(mode==='myTiles')scenes.list()
 }
 $('saveTile').onclick=()=>{
  const {design}=current()
  const name=names[design.type]+' '+footprint(design).join('×')
  let n=1,value=name
  while(tiles.some(t=>t.name===value))value=name+' ('+(++n)+')'
  $('tileName').value=value
  $('saveMessage').textContent=''
  save.showModal()
  $('tileName').select()
 }
 $('cancelTile').onclick=()=>save.close()
 $('tileForm').onsubmit=e=>{
  e.preventDefault()
  const name=$('tileName').value.trim()
  const message=$('saveMessage')
  if(!name||tiles.some(t=>t.name.toLowerCase()===name.toLowerCase())){
   message.textContent='Choose a unique tile name.'
   return
  }
  const {design,mesh,paint,reversePaint,filament}=current()
  const reversible=Object.hasOwn(floors,design.type)&&!design.single
  const tile={id:crypto.randomUUID?.()||Date.now().toString(36),name,design:{...design},paint,reversePaint,filament,reversible,
   structurePaint:!Object.hasOwn(floors,design.type)&&design.type!=='plate'}
  try{tile.image=thumbnail(mesh)}catch{}
  const next=[tile,...tiles]
  if(!write(tileKey,next)){
   message.textContent='Could not save. Check browser storage and available space.'
   return
  }
  track('tile-save')
  tiles=next
  selected=tile
  turn=0;flip=false;erase=false
  save.close()
  $('saveTile').lastChild.textContent='Saved to library ✓'
  setTimeout(()=>{$('saveTile').lastChild.textContent='Save to library'},1800)
 }
 $('myTiles').disabled=$('openScene').disabled=false
 return {inUse:key=>tiles.some(({design:p,reversible})=>p.type===key||(reversible&&p.back===key))}
}
