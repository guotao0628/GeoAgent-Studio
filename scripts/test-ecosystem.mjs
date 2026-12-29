import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
const base='https://guotao0628.github.io/GeoAgent-Studio/';
const external='https://guotao0628.github.io/EonLociDB-website/';
const live=process.env.LIVE_SITE==='1';
const dir='test-results/'+(live?'live':'local');
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined});
try{
  const c=await browser.newContext({reducedMotion:'reduce',hasTouch:true});
  c.setDefaultTimeout(12000);
  if(!live)await c.route('**/*',route=>{
    const url=route.request().url().split('?')[0];
    if(!url.startsWith(base))return route.abort();
    return route.fulfill({path:'dist/'+url.slice(base.length)+(url.endsWith('/')?'index.html':'')});
  });
  const p=await c.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const el=s=>p.locator(s);
  const check=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url()+' overflow');
  for(const lang of ['','en/']){
    const url=base+lang;
    for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[768,1024],[981,720],[1280,720],[1440,900]]){
      const id=(lang?'en':'zh')+width;
      await p.setViewportSize({width,height});
      assert.equal((await p.goto(url)).status(),200);
      await check();
      const hero=el('.portal-hero .eco-direct');
      const box=await hero.boundingBox();
      await p.screenshot({path:dir+'/'+id+'.png'});
      console.log(id,Math.round(box.y+box.height),await p.evaluate(()=>document.documentElement.scrollHeight));
      assert.ok(box.height>=44 && box.y+box.height<=height,id+' hero');
      assert.equal(await hero.getAttribute('href'),external);
      assert.equal(await el('.entry:visible').count(),width<=740?1:3);
      if(width<=980){
        await el('.portal-nav-menu').click();
        assert.ok(await el('#portal-navigation > .eco-direct').isVisible());
      }
      await el('[data-nav="ecosystem"]').click();
      assert.equal(await el('details[open] .eco-direct').getAttribute('href'),external);
      await p.keyboard.press('Escape');
      if(width===390||width===1440){
        await el('#ecosystem').screenshot({path:dir+'/'+id+'-cards.png'});
      }
      if(width===390){
        await el('.shelf nav a').nth(1).click();
        const current=()=>el('.entry:visible').getAttribute('id');
        assert.equal(await current(),'volume-02');
        await el('.shelf-grid').evaluate(grid=>{
          for(const [type,clientX] of [['touchstart',260],['touchend',60]]){
            const t=new Touch({identifier:1,target:grid,clientX,clientY:300});
            grid.dispatchEvent(new TouchEvent(type,{touches:type==='touchstart'?[t]:[],changedTouches:[t]}));
          }
        });
        assert.equal(await current(),'volume-03');
        await p.goBack();assert.equal(await current(),'volume-02');
        await p.goForward();assert.equal(await current(),'volume-03');
        await el('.shelf nav a').nth(2).press('ArrowLeft');
        assert.equal(await current(),'volume-02');
        await p.setViewportSize({width:1024,height:768});
        await el('#volume-01').waitFor({state:'visible'});
        assert.equal(await el('.entry:visible').count(),3);
        await p.setViewportSize({width,height});
        await el('#volume-01').waitFor({state:'hidden'});
        assert.equal(await current(),'volume-02');
      }
      await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
      const footer=await el('.related-site').boundingBox();
      assert.ok(footer.height>=44 && footer.y>=65 && footer.y+footer.height<=height+1,id+' footer '+JSON.stringify(footer));
      await p.goto(url+'ecosystem/');
      await check();
      assert.equal(await el('.partners a').count(),2);
      assert.equal(await el('.partners a').last().getAttribute('href'),external);
      if(live&&width===390&&!lang){
        const [popup]=await Promise.all([c.waitForEvent('page'),el('.partners a').last().click()]);
        await popup.waitForLoadState();
        assert.equal(popup.url(),external);
        assert.match(await popup.title(),/EonLociDB/i);
        await popup.close();
      }
    }
    await p.goto(url+'search/');
    for(const key of ['EonLociDB','EonLoci','时空数据库','智能体数据库','时空智能体数据库','时空数据管理','Spatiotemporal Database']){
      await el('#site-search').fill(key);
      assert.equal(await el('.search-result:visible').first().getAttribute('href'),external,key);
    }
    await p.setViewportSize({width:390,height:844});
    await p.goto(url+'books/');
    assert.equal(await el('.entry:visible').count(),3);
    await p.goto(url+'applications/');
    assert.equal(await el('img[src*="geoagent-scene-"]').count(),6);
  }
  assert.deepEqual(errors,[]);
  console.log('Ecosystem checks passed',dir);
}finally{await browser.close()}
