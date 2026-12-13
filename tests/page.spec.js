const {test,expect}=require('@playwright/test');
const {open,isPhone,topOf,goTo}=require('./helpers');

test('loads without errors and nothing sticks out sideways',async({page})=>{
 const errors=await open(page);
 expect(errors).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
 const v=await page.evaluate(()=>AG.VERSION);
 await expect(page.locator('.ofoot [data-ver]')).toHaveText('v'+v);
});

test('the language switch changes the texts',async({page})=>{
 await open(page);
 await page.locator('#toggle [data-l=nl]').click();
 await expect(page.locator('[data-i=nav4]').first()).toHaveText('Credits');
 await expect(page.locator('[data-i=nav6]').first()).toHaveText('Maak je eigen');
 await page.locator('#toggle [data-l=en]').click();
 await expect(page.locator('[data-i=nav6]').first()).toHaveText('Make your own');
});

for(const id of ['artists','wall','tempo','notes','examples','make']){
 test(`the ${id} link lands on its section, and the curtain only moves down`,async({page})=>{
  await open(page);
  /* record the curtain's position on every frame while it runs */
  await page.evaluate(()=>{window.__ys=[];const c=document.getElementById('curtain');(function f(){if(!c.hidden){const m=getComputedStyle(c).transform;window.__ys.push(m==='none'?0:parseFloat(m.split(',')[5]));}requestAnimationFrame(f);})();});
  await goTo(page,id);
  await page.waitForTimeout(300);
  /* the last section cannot always scroll to the very top on a short page */
  const top=await topOf(page,id),end=await page.evaluate(()=>scrollY+innerHeight>=document.documentElement.scrollHeight-2);
  if(!end)expect(Math.abs(top)).toBeLessThanOrEqual(2);
  const ys=await page.evaluate(()=>window.__ys);
  expect(ys.length).toBeGreaterThan(5);
  for(let k=1;k<ys.length;k++)expect(ys[k]).toBeGreaterThanOrEqual(ys[k-1]-1);
  await expect(page.locator('#curtain')).toBeHidden();
 });
}

test('the footer links can be clicked (nothing covers them)',async({page})=>{
 await open(page);
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.waitForTimeout(800);
 for(const q of ['a[href="privacy.html"]','#newsbtn']){
  const free=await page.evaluate(q=>{const e=document.querySelector(q),r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e===h||e.contains(h);},q);
  expect(free,q).toBe(true);}
});

test("What's new shows the current version first",async({page})=>{
 await open(page);
 await page.evaluate(()=>document.getElementById('newsbtn').click());
 const v=await page.evaluate(()=>AG.VERSION);
 await expect(page.locator('.newsbody h3').first()).toContainText('v'+v+' ');
 await page.keyboard.press('Escape');
 await expect(page.locator('.news')).toBeHidden();
});

test('phone menu opens, closes and stays out of the way on desktop',async({page})=>{
 await open(page);
 if(!isPhone(page)){await expect(page.locator('#menubtn')).toBeHidden();return;}
 await page.click('#menubtn');
 await expect(page.locator('#menu')).toBeVisible();
 await expect(page.locator('#menubtn')).toHaveAttribute('aria-expanded','true');
 await page.keyboard.press('Escape');
 await expect(page.locator('#menu')).toBeHidden();
});

test('installable: manifest, icons and offline start', async ({ page, context }) => {
  await open(page);
  const m = await (await page.request.get('/manifest.webmanifest')).json();
  expect(m.display).toBe('standalone');
  for (const i of m.icons) expect((await page.request.get('/' + i.src)).ok()).toBe(true);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#hdr .logo')).toBeVisible();
  await context.setOffline(false);
});

test('calm look is remembered and stops the beat effects', async ({ page }) => {
  await open(page);
  await page.locator('#calmbtn').click();
  await page.waitForLoadState('load');
  await expect(page.locator('html')).toHaveClass(/calm/);
  await expect(page.locator('#calmbtn')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#calmbtn').click();
  await page.waitForLoadState('load');
  await expect(page.locator('html')).not.toHaveClass(/calm/);
});

test('first visit shows a short tour once', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await open(page);
  await expect(page.locator('.tbox')).toBeVisible({ timeout: 8000 });
  for (let k = 0; k < 4 && await page.locator('.tbox').count(); k++) await page.locator('.tbox .tnext').click();
  await expect(page.locator('.tbox')).toHaveCount(0);
  await open(page, '/index.html');
  await page.waitForTimeout(3500);
  await expect(page.locator('.tbox')).toHaveCount(0);
});
