import {track} from './analytics.js'
import {restoreBoard} from './layout.js'

const $=id=>document.getElementById(id)
const key='finityforge.scenes.v1'
function action(label,fn){
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=fn
 return b
}

function preview(entry){
 const image=new Image()
 image.alt=''
 if(typeof entry.image==='string'&&entry.image.startsWith('data:image/'))image.src=entry.image
 return image
}

export function sceneLibrary({read,write,status,snapshot,tiles,board,load,print}){
 const raw=read(key)
 let scenes=Array.isArray(raw)?raw.filter(s=>typeof s?.name==='string'&&Array.isArray(s.board?.items)):[]
 let current=''
 function setName(name){
  current=name
  $('currentScene').hidden=!name
  $('currentScene').textContent=name
 }
 const dialog=$('sceneDialog')
 function list(){
  $('sceneCards').replaceChildren()
  $('emptyScenes').hidden=!!scenes.length
  for(const entry of scenes){
   const data=restoreBoard(entry.board,tiles())
   const card=document.createElement('article')
   const title=document.createElement('b'),info=document.createElement('small')
   title.textContent=entry.name
   info.textContent=data.width+' × '+data.depth+' · '+data.items.length+' pieces'
   const actions=document.createElement('div')
   const open=action('Load',()=>{setName(entry.name);load(data);track('scene-load')})
   const prepare=action('Prepare print',()=>print(data,entry.name))
   prepare.disabled=!data.items.length
   if(data.items.length!==entry.board.items.length){
    open.disabled=prepare.disabled=true
    info.textContent='Missing or invalid pieces'
   }
   actions.append(open,prepare,action('Delete',()=>{
    if(!confirm('Delete the saved scene “'+entry.name+'”?'))return
    const next=scenes.filter(s=>s!==entry)
    if(!write(key,next))return alert('Could not update browser storage.')
    scenes=next
    if(current===entry.name)setName('')
    list()
   }))
   card.append(preview(entry),title,info,actions)
   $('sceneCards').append(card)
  }
 }
 $('newScene').onclick=()=>{
  setName('')
  load({width:6,depth:6,items:[]})
 }
 $('saveScene').onclick=()=>{
  $('sceneName').value=current
  $('sceneMessage').textContent=''
  dialog.showModal()
  $('sceneName').select()
 }
 $('cancelScene').onclick=()=>dialog.close()
 $('sceneForm').onsubmit=async e=>{
  e.preventDefault()
  const name=$('sceneName').value.trim()
  if(!name){$('sceneMessage').textContent='Enter a scene name.';return}
  const prior=scenes.find(s=>s.name.toLowerCase()===name.toLowerCase())
  if(prior&&!confirm('Replace the saved scene “'+prior.name+'”?'))return
  const saved={name,board:structuredClone(board())}
  const submit=dialog.querySelector('.primary')
  submit.disabled=true
  try{saved.image=await snapshot()}catch{}finally{submit.disabled=false}
  if(!dialog.open)return
  const next=[saved,...scenes.filter(s=>s!==prior)]
  if(!write(key,next)){$('sceneMessage').textContent='Could not save. Check browser storage.';return}
  scenes=next
  track('scene-save')
  setName(name)
  dialog.close()
  status('Saved “'+name+'” to Library')
 }
 return {list,using:id=>scenes.find(s=>s.board.items.some(item=>item?.id===id))}
}
