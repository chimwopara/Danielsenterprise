import {chromium,webkit} from 'playwright'
import assert from 'node:assert/strict'
const origin='http://localhost:3000'
for(const engine of [chromium,webkit]){
 const browser=await engine.launch()
 try{
 for(const width of [320,390,768,1024,1440]){
 const page=await browser.newPage({viewport:{width,height:820},hasTouch:width<=768,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{
 const req=r.request()
 if(new URL(req.url()).origin!==origin)return r.abort()
 if(req.url().endsWith('/api/events'))return r.fulfill({json:[{title:'Test conference',starts:new Date(Date.now()+86400000).toISOString(),conference:1,id:'test',place:'Test venue'}]})
 if(req.method()!=='GET')return r.fulfill({json:{message:'Test only'}})
 return r.continue()
 })
 async function fits(){
 await page.waitForSelector('.showPage')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow at '+width+' on '+page.url())
 }
 await page.goto(origin)
 await fits()
 await page.locator('#faq summary').first().click()
 await fits()
 await page.locator('footer .footLinks [data-notice=privacy]').click()
 await page.locator('#privacy .exitPolicy').click()
 await page.locator('#toTop').click()
 await page.waitForFunction(()=>scrollY===0)
 await page.locator('.drawer summary').click()
 await page.locator('.drawer nav').waitFor()
 await page.keyboard.press('Escape')
 await page.evaluate(()=>scrollTo(0,500))
 await page.locator(width>1050?'.capsule':'.mobileCta').waitFor()
 for(const [slug,section] of [['empowered','editions'],['programs','trades'],['impact','voices'],['events','archive']]){
 await page.goto(origin+'/'+slug+'.html')
 const nav=page.locator('.showPage .pageRail')
 if(width<=1120)await nav.locator('summary').click()
 await nav.locator('[data-jump="'+section+'"]:visible').click()
 await page.waitForFunction(id=>document.querySelector('.showPage .pageRail').dataset.active===id,section)
 await fits()
 await nav.locator('.railTop').click()
 await page.waitForFunction(()=>window.scrollY===0)
 assert.equal(new URL(page.url()).pathname,'/'+slug+'.html')
 }
 await page.goto(origin+'/programs.html')
 await page.locator('#options button').first().click()
 await page.locator('#options button').first().click()
 await fits()
 await page.locator('#options a').click()
 assert.equal(await page.locator('#compose [name=subject]').inputValue(),'Business Foundations')
 await page.goto(origin+'/empowered.html')
 await page.locator('#conferenceDates [role=timer]').waitFor()
 await fits()
 await page.locator('#conferenceDates a').click()
 assert.equal(await page.locator('#compose [name=kind]').inputValue(),'registration')
 for(const slug of ['about','leadership','events','community','impact','contact']){
 await page.goto(origin+'/'+slug+'.html')
 await fits()
 }
 assert.deepEqual(errors,[])
 console.log(engine.name(),width,'passed')
 await page.close()
 }
 }finally{await browser.close()}
}
