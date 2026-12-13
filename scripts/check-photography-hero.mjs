import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
const out='photography-hero-visual'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true})
const results=[]
try {
 for(const [name,width,height] of [['reference',1536,864],['desktop',1440,900],['tablet',1024,1366],['mobile',390,844]]) {
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'})
  await page.goto('http://127.0.0.1:4173/service/photography',{waitUntil:'networkidle'})
  const hero=page.locator('.cw-ph-hero')
  await hero.waitFor({state:'visible'})
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('.cw-ph-hero img')].map(i=>i.decode().catch(()=>{})))})
  const result=await hero.evaluate(el=>{
    const r=el.getBoundingClientRect(), cta=el.querySelector('.cw-ph-primary'), c=cta.getBoundingClientRect()
    return {ratio:r.width/r.height,width:r.width,height:r.height,ctaInside:c.top>=r.top&&c.bottom<=r.bottom+1,ctaTarget:cta.href.startsWith('https://')&&!!document.querySelector('#photography-portfolio'),portraitSource:el.querySelector('.cw-ph-portrait img').getAttribute('src'),portraitMask:getComputedStyle(el.querySelector('.cw-ph-portrait img')).maskImage,portrait:el.querySelector('.cw-ph-portrait img').naturalWidth,images:[...el.querySelectorAll('.cw-ph-face img')].map(i=>({src:i.getAttribute('src'),loaded:i.naturalWidth>0,fit:getComputedStyle(i).objectFit})),overflow:document.documentElement.scrollWidth>innerWidth+1}
  })
  const expected=width<=600?.8:1536/794
  const pass=Math.abs(result.ratio-expected)<.03&&result.ctaInside&&result.ctaTarget&&result.portrait===1024&&result.portraitSource.endsWith('cameraman_in_charcoal_suit_with_rig.png')&&result.portraitMask==='none'&&result.images.length===6&&result.images.every(i=>i.loaded&&i.fit==='contain')&&!result.overflow
  await page.screenshot({path:out+'/'+name+'-viewport.png',animations:'disabled'})
  await hero.screenshot({path:out+'/'+name+'-hero.png',animations:'disabled'})
  results.push({name,pass,...result})
  await page.close()
 }
} finally {await browser.close();await writeFile(out+'/geometry.json',JSON.stringify(results,null,2))}
if(results.some(r=>!r.pass))process.exitCode=1
