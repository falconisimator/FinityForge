// Simulate the canonical origin in Chrome. All requests are intercepted.
// No network traffic or test events reach the real site or GoatCounter.
import {chromium} from 'playwright-core'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const root='https://finityforge.eu'
const html=(await readFile('index.html','utf8')).replace(/name="goatcounter-site" content="[^"]*"/,'name="goatcounter-site" content="fixture"')
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',args:['--host-resolver-rules=MAP *.goatcounter.com ~NOTFOUND','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const events=[],errors=[],counters=[]
 page.setDefaultTimeout(10000)
 page.on('pageerror',err=>errors.push(err.message))
 await page.context().route('**/*',async route=>{
  const request=route.request()
  const u=new URL(request.url())
  if(u.origin===root){
   if(u.pathname==='/')return route.fulfill({contentType:'text/html',body:html})
   if(['/logo.svg','/style.css','/site.js','/inter.woff2'].includes(u.pathname))return route.fulfill({path:u.pathname.slice(1)})
  }
  if(u.href==='https://fixture.goatcounter.com/counter/%2F.json?start=week'){
   counters.push(request.headers())
   return route.fulfill({headers:{'Access-Control-Allow-Origin':root},...(counters.length===1?{json:{count:'1,234'}}:{status:404,json:{count:'0'}})})
  }
  if(u.origin==='https://fixture.goatcounter.com'&&/^\/counter\/tiles-exported-(1|4|16|64|256|1024|4096)\.json$/.test(u.pathname)&&!u.search){
   counters.push(request.headers())
   const count=u.pathname.endsWith('-1.json')?'3':u.pathname.endsWith('-4.json')?'2':'0'
   return route.fulfill({headers:{'Access-Control-Allow-Origin':root},json:{count}})
  }
  events.push({url:u,headers:request.headers()})
  await route.abort()
 })
 await page.goto(root+'/?secret=never-send')
 await page.waitForSelector('#save:enabled')
 await page.waitForSelector('#tilesExported:has-text("11 tiles")')
 assert.equal(await page.textContent('#tilesExported'),'11 tiles exported')
 await page.click('#declineAnalytics')
 await page.click('[data-type=flat]')
 await page.reload()
 await page.waitForSelector('#save:enabled')
 assert.equal(await page.isVisible('#analyticsChoice'),false)
 assert.equal(events.length,0)
 await page.waitForSelector('#tilesExported:has-text("11 tiles")')
 await page.waitForSelector('#weeklyViews:has-text("0 views")')
 assert.equal(await page.textContent('#weeklyViews'),'0 views / 7 days')
 await page.click('#privacy')
 await page.click('#allowAnalytics')
 await page.waitForSelector('#weeklyViews:has-text("0 views")')
 assert.equal(await page.textContent('#weeklyViews'),'0 views / 7 days')
 await page.click('[data-type=flat]')
 await page.click('#myTiles')
 await page.click('#generator')
 await page.reload()
 await page.waitForSelector('#save:enabled')
 await page.waitForSelector('#weeklyViews:has-text("0 views")')
 assert.equal(await page.textContent('#weeklyViews'),'0 views / 7 days')
 await page.click('#privacy')
 await page.waitForSelector('#tilesExported:has-text("11 tiles")')
 assert.equal(await page.textContent('#tilesExported'),'11 tiles exported')
 await page.click('#declineAnalytics')
 assert.equal(await page.isVisible('#weeklyViews'),true)
 await page.click('[data-type=grass]')
 await page.reload()
 await page.waitForSelector('#save:enabled')
 assert.deepEqual(events.map(e=>e.url.searchParams.get('p')),['/','tile-flat','library-open','/'])
 for(const {url,headers} of events){
  assert.equal(url.origin+url.pathname,'https://fixture.goatcounter.com/count')
  assert.equal(headers.referer,undefined)
  assert.equal(headers.cookie,undefined)
  assert.ok(!url.href.includes('secret'))
  const event=url.searchParams.get('p')!=='/'
  assert.deepEqual([...url.searchParams.keys()],event?['p','rnd','e','ns']:['p','rnd'])
 }
 await page.waitForSelector('#tilesExported:has-text("11 tiles")')
 assert.equal(counters.length,32)
 for(const headers of counters){
  assert.equal(headers.cookie,undefined)
  assert.equal(headers.referer,undefined)
 }
 await page.context().route('https://fixture.goatcounter.com/counter/**',route=>route.abort())
 await page.reload()
 await page.waitForSelector('#weeklyViews:has-text("— views")')
 await page.waitForSelector('#tilesExported:has-text("— tiles")')
 assert.equal(events.length,4)
 assert.deepEqual(errors,[])
 console.log('PASS simulated production consent, withdrawal, reload, payload and blocked requests')
}finally{await browser.close()}
