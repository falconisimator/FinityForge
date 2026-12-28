import {build} from 'esbuild'
const options={bundle:true,minify:true}
const worker=await build({...options,entryPoints:['worker.js'],write:false})
await build({...options,entryPoints:['app.js'],outfile:'site.js',
 define:{SLICE_WORKER:JSON.stringify(worker.outputFiles[0].text)}})
