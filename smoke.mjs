// Exercise the actual built page, worker, local storage and binary download.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'

const target=process.argv[2]||'FinityForge-offline.html'
const url=/^https?:/.test(target)?target:pathToFileURL(target).href
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.on('console',msg=>{if(msg.type()==='error'&&msg.text().includes('THREE.'))errors.push(msg.text())})
 page.setDefaultTimeout(20000)
 // Avoid third-party images and network dependencies during the test.
 await page.route('https://**',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort())
 const ready=()=>page.waitForSelector('#save:enabled')
 await page.goto(url)
 await ready()
 assert.equal(await page.locator('#topTextures button').count(),3)
 for(const type of ['plate','pillar','stairs','ladder','stalagmite','Rock030']){
  await page.click('[data-type="'+type+'"]')
  await ready()
 }
 await page.click('#sides')
 await page.click('[data-key=width][data-step="-1"]')
 await page.click('[data-key=depth][data-step="-1"]')
 await page.click('#paintToggle')
 await page.reload()
 await ready()
 assert.equal(await page.innerText('#name'),'Fractured rock')
 assert.equal(await page.getAttribute('#paintToggle','aria-checked'),'true')
 assert.equal(await page.getAttribute('#sides','aria-checked'),'false')
 await page.click('#save')
 await page.fill('#layer','0.8')
 await page.waitForSelector('#problem:not(:empty)')
 await page.fill('#layer','0.2')
 await page.click('[data-bed="3"]')
 await page.click('[data-bed="F2"]')
 await page.waitForSelector('#analysis:visible')
 await page.click('#modelMode')
 await page.click('#bridge')
 assert.equal(await page.getAttribute('#layersMode','aria-pressed'),'true')
 await page.click('#shift')
 assert.equal(await page.getAttribute('#modelMode','aria-pressed'),'true')
 await page.locator('#cut').press('Home')
 const download=page.waitForEvent('download')
 await page.click('#save')
 const file=await download
 assert.match(file.suggestedFilename(),/Rock030-single-1x1-.*-bedF2\.stl$/)
 const data=await readFile(await file.path())
 assert.equal(data.length,84+50*data.readUInt32LE(80))
 let low=Infinity,high=-Infinity
 for(let i=84;i<data.length;i+=50)for(const d of [20,32,44]){
  const z=data.readFloatLE(i+d)
  low=Math.min(low,z)
  high=Math.max(high,z)
 }
 assert.ok(Math.abs(low)<1e-5&&Math.abs(high-7)<1e-5)
 await page.click('#edit')
 const buffer=await page.locator('#topTextures img').first().screenshot()
 await page.click('#browse')
 await page.setInputFiles('#mapFile',{name:'sample.png',mimeType:'image/png',buffer})
 await page.waitForSelector('#textures',{state:'hidden'})
 await ready()
 await page.reload()
 await ready()
 assert.equal(await page.innerText('#name'),'sample')
 await page.waitForFunction(()=>document.querySelector('#topTextures img').naturalWidth===200)
 await page.setViewportSize({width:390,height:844})
 await page.click('#browse')
 await page.click('#savedOnly')
 page.once('dialog',dialog=>dialog.accept())
 await page.getByText('Remove',{exact:true}).click()
 await page.waitForFunction(()=>document.querySelector('#savedOnly').innerText.includes('(0)'))
 assert.equal(await page.innerText('#name'),'Cobblestone')
 assert.deepEqual(errors,[])
 console.log('PASS library, persistence, print worker, full STL, mobile import and removal')
}finally{await browser.close()}
