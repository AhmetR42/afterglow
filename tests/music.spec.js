const {test,expect}=require('@playwright/test');
const {open,goTo}=require('./helpers');
const path=require('path');

test('the page moves with the beat while a song plays, and holds still when it stops',async({page})=>{
 await open(page);
 const bt=()=>page.evaluate(()=>+document.querySelector('.name').style.getPropertyValue('--bt')||0);
 expect(await bt()).toBe(0);
 await page.click('#sound');
 /* the beat fades in over three seconds */
 await page.waitForTimeout(3600);
 let peak=0;for(let k=0;k<15;k++){peak=Math.max(peak,await bt());await page.waitForTimeout(60);}
 expect(peak).toBeGreaterThan(.2);
 await page.click('#sound');
 await page.waitForTimeout(500);
 expect(await bt()).toBe(0);
});

test('when Spotify stops by itself (a preview runs out), the page stops too',async({page})=>{
 await open(page);
 await page.click('#sound');
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','true');
 await page.waitForTimeout(1500);
 await page.evaluate(()=>window.__sp.stopSilently());
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','false',{timeout:5000});
});

test('tempo labels stay inside the tempo map',async({page})=>{
 await open(page);
 await goTo(page,'tempo');
 const n=await page.locator('.dot').count();
 for(let i=0;i<n;i++){
  await page.locator('.dot').nth(i).evaluate(d=>d.click());await page.waitForTimeout(120);
  const out=await page.evaluate(()=>{const m=document.getElementById('map').getBoundingClientRect();return [...document.querySelectorAll('.dot .t')].filter(t=>t.offsetWidth).some(t=>{const b=t.getBoundingClientRect();return b.left<m.left||b.right>m.right;});});
  expect(out).toBe(false);}
});

test('song buttons in the open artist card are all inside the card',async({page})=>{
 await open(page);
 const bad=await page.evaluate(()=>{const c=document.querySelector('.col.on'),r=c.getBoundingClientRect();return [...c.querySelectorAll('.chip')].filter(b=>{const x=b.getBoundingClientRect();return x.right>r.right+1||x.left<r.left-1;}).map(b=>b.textContent);});
 expect(bad).toEqual([]);
});

test('your own file plays, drives the page and pauses Spotify',async({page})=>{
 await open(page);
 await page.click('#sound');await page.waitForTimeout(1200);
 const chooser=page.waitForEvent('filechooser');
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await (await chooser).setFiles(path.join(__dirname,'fixtures','beat.wav'));
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on),{timeout:5000}).toBe(true);
 expect(await page.evaluate(()=>AGAPP.sp.paused)).toBe(true);
 let peak=0;for(let k=0;k<30;k++){peak=Math.max(peak,await page.evaluate(()=>AGLOCAL.bt));await page.waitForTimeout(60);}
 expect(peak).toBeGreaterThan(.3);
 /* playing Spotify again stops the file */
 await page.click('#sound');
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on)).toBe(false);
});

test('keyboard: ? shows the shortcuts and the arrow plays a song', async ({ page }) => {
  await open(page);
  await page.locator('body').click({ position: { x: 5, y: 300 } }).catch(() => {});
  await page.keyboard.press('?');
  await expect(page.locator('#keyhelp')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#keyhelp')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => page.evaluate(() => !!AGAPP.sp.cur)).toBe(true);
});
