import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const out = 'hero-visual-check'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = []
try {
  for (const [name, width, height] of [['reference',1536,864],['desktop',1440,900],['tablet',1024,1366],['mobile',390,844]]) {
    const page = await browser.newPage({ viewport: { width,height }, deviceScaleFactor:1, reducedMotion:'reduce' })
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:4173/service/graphic-design', {waitUntil:'networkidle'})
    await page.locator('.cw-gd-hero').waitFor({state:'visible'})
    await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.querySelectorAll('.cw-gd-hero img')].map(i=>i.decode().catch(()=>{})))})
    const result = await page.evaluate(()=>{
      const hero=document.querySelector('.cw-gd-hero'), rect=hero.getBoundingClientRect()
      const bounds=(selector)=>{const r=hero.querySelector(selector).getBoundingClientRect();return {x:r.x-rect.x,y:r.y-rect.y,w:r.width,h:r.height}}
      const cards=[...hero.querySelectorAll('.cw-gd-panel-face img')]
      return {hero:{width:rect.width,height:rect.height,ratio:rect.width/rect.height},headline:bounds('h1'),portrait:bounds('.cw-gd-center'),cta:bounds('.cw-gd-primary'),images:cards.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,fit:getComputedStyle(i).objectFit})),portraitSource:hero.querySelector('.cw-gd-center img')?.getAttribute('src'),portraitLoaded:hero.querySelector('.cw-gd-center img')?.naturalWidth>0,horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1,ctaTarget:!!document.querySelector(hero.querySelector('.cw-gd-primary').getAttribute('href'))}
    })
    const intended=width<=600?4/5:1536/794
    const expected=['jadas-black-friday.png','culture-over-scheme.png','circle-city-classic.png','bull-city-prince-to-kings.png','dns-convocation.png','nccu-morgan-state.png']
    const failures=[]
    if(Math.abs(result.hero.ratio-intended)>.025)failures.push('Hero artboard ratio changed')
    if(result.images.length!==6||result.images.some((i,n)=>!i.loaded||i.fit!=='contain'||!i.src.endsWith(expected[n])))failures.push('Artwork integrity / order / aspect fit')
    if(!result.portraitLoaded||!result.portraitSource?.endsWith('20261205_161911.jpg'))failures.push('Original portrait not loaded')
    if(result.cta.y+result.cta.h>result.hero.height+1||result.cta.y<result.hero.height*.7)failures.push('CTA outside lower artboard')
    if(result.horizontalOverflow||!result.ctaTarget)failures.push('Horizontal overflow or broken CTA target')
    await page.screenshot({path:out+'/'+name+'-viewport.png',animations:'disabled'})
    await page.locator('.cw-gd-hero').screenshot({path:out+'/'+name+'-hero.png',animations:'disabled'})
    results.push({name,width,height,...result,errors,failures})
    await page.close()
  }
} finally {await browser.close();await writeFile(out+'/geometry.json',JSON.stringify(results,null,2))}
if(results.some(r=>r.failures.length||r.errors.length))process.exitCode=1
