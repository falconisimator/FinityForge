import {build} from 'esbuild'
import {readFile,readdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

const options={bundle:true,minify:true,write:false}
async function bundle(entry,define={}){
 const result=await build({...options,entryPoints:[entry],define})
 return result.outputFiles[0].text
}
const worker=await bundle('worker.js')
const script=await bundle('app.js',{SLICE_WORKER:JSON.stringify(worker)})
const read=async file=>(await readFile(file,'utf8')).replaceAll('\r\n','\n')
const css=await read('style.css')
let html=await read('index.html')
for(const [file,source] of [['site.js',script],['style.css',css]]){
 const version=createHash('sha256').update(source).digest('hex').slice(0,12)
 const link=new RegExp(file.replace('.','\\.')+'(?:\\?v=[\\w-]+)?(?=")','g')
 if(html.match(link)?.length!==1)throw Error('Expected one reference to '+file)
 html=html.replace(link,file+'?v='+version)
}
if(process.argv.includes('--check')){
 for(const [file,expected] of [['site.js',script],['index.html',html]]){
  if(await read(file)!==expected)throw Error(file+' is stale. Run npm run build.')
 }
}else{
 await writeFile('site.js',script)
 await writeFile('index.html',html)
}

if(process.argv.includes('--offline')){
 const url=async(file,mime='application/octet-stream')=>'data:'+mime+';base64,'+(await readFile(file)).toString('base64')
 const assets={'./catalog.bin':await url('catalog.bin')}
 for(const folder of ['models','textures']){
  for(const name of await readdir(folder)){
   const path='./'+folder+'/'+name
   if(name.endsWith('.bin'))assets[path]=await url(path)
  }
 }
 // Only bare fetch() calls load bundled data. Remote requests use window.fetch().
 const inline='{const assets='+JSON.stringify(assets)+';const fetch=path=>window.fetch(assets[path]);\n'+script+'\n}'
 const styles=css.replace('inter.woff2',await url('inter.woff2','font/woff2'))
 const page=html.replace(/<meta name="goatcounter-site"[^>]*>/,'').replace(/<link rel="stylesheet" href="style\.css\?v=\w+">/,()=>'<style>'+styles+'</style>')
  .replace('logo.svg',await url('logo.svg','image/svg+xml'))
  .replace(/<script src="site\.js\?v=\w+" defer><\/script>/,()=>'<script>'+inline+'</script>')
 if(!page.includes(inline)||!page.includes(styles))throw Error('Offline template mismatch')
 await writeFile('FinityForge-offline.html',page)
}
