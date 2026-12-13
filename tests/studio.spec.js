const {test,expect}=require('@playwright/test');
const {open}=require('./helpers');

async function studio(page){
 await open(page);
 await page.evaluate(()=>document.querySelector('#make [data-studio]').click());
 await page.locator('[data-act=startempty]').click();}

test('several Spotify links pasted at once are all added',async({page})=>{
 await studio(page);
 const ids=['0VjIjW4GlUZAMYd2vXMi3b','69kOkLUCkxIZYexIgSG8rq','2cGxRwrMyEAp8dEbuZaVv6'];
 /* text fields drop line breaks, so links arrive glued together */
 await page.fill('[data-a="0"] .stadd input',ids.map(i=>'https://open.spotify.com/track/'+i+'?si=x').join(''));
 await page.locator('[data-a="0"] .stadd button:not([data-act])').click();
 await expect(page.locator('[data-a="0"] .stt')).toHaveCount(3);
 await expect(page.locator('[data-a="0"] .stt').first()).toHaveValue('Song 0VjI');
 await expect(page.locator('#stmsg')).toContainText('3');
});

test('a new song starts at a suggested best part, and the chips change it',async({page})=>{
 await studio(page);
 await page.fill('[data-a="0"] .stadd input','https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b');
 await page.locator('[data-a="0"] .stadd button:not([data-act])').click();
 const row=page.locator('[data-a="0"] [data-s="0"]');
 await expect(row.locator('[data-f=start]')).toHaveValue('0:50');
 await expect(row.locator('.stextra')).not.toHaveAttribute('open','');
 await row.locator('.stchip').nth(2).click();
 await expect(row.locator('[data-f=start]')).toHaveValue('1:35');
});

test('a page made in the studio survives the trip through its link',async({page})=>{
 await studio(page);
 await page.fill('[data-f=owner]','Sam');
 await page.fill('[data-a="0"] .stname','Test Artist');
 await page.fill('[data-a="0"] .stadd input','https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b');
 await page.locator('[data-a="0"] .stadd button:not([data-act])').click();
 await page.waitForTimeout(600);
 const link=await page.evaluate(()=>AG.link(AG.validate(JSON.parse(localStorage.getItem('afterglow-mine')))));
 await page.goto(link);await page.reload();
 await page.waitForFunction(()=>window.AGAPP&&AGAPP.SHARED,null,{timeout:15000});
 expect(await page.evaluate(()=>[AGAPP.OWNER,AGAPP.A[0].name])).toEqual(['Sam','Test Artist']);
});

test('broken or hostile links are refused safely',async({page})=>{
 await open(page);
 expect(await page.evaluate(()=>AG.validate([1,2,3]))).toBe(null);
 const v=await page.evaluate(()=>AG.validate(['<img src=x onerror=alert(1)>',[['<b>A</b>','m',[['0VjIjW4GlUZAMYd2vXMi3b','<script>',500,9,99999,99,'zzz',[],'','']]]]]));
 expect(v[1][0][2][0][2]).toBe(0);/* tempo out of range dropped */
 expect(v[1][0][2][0][5]).toBe(0);/* unknown style dropped */
 expect(v[1][0][2][0][6]).toMatch(/^[0-9a-f]{6}$/);/* bad colour replaced */
 expect(v[1][0][2][0][4]).toBe(0);/* start time out of range dropped */
 await page.goto('/#p=2.garbage');await page.reload();
 await page.waitForFunction(()=>window.AGAPP,null,{timeout:15000});
 expect(await page.evaluate(()=>AGAPP.SHARED)).toBeFalsy();
});

test('example pages open as shared pages',async({page})=>{
 await open(page);
 await expect(page.locator('.excard')).toHaveCount(await page.evaluate(()=>AGEX.length));
 expect(await page.evaluate(()=>AGEX.length)).toBe(6);
 await page.locator('[data-ex="0"]').evaluate(b=>b.click());
 await page.waitForFunction(()=>window.AGAPP&&AGAPP.SHARED,null,{timeout:15000});
 expect(await page.evaluate(()=>AGAPP.OWNER)).toBe('Mila');
});

test('story image downloads as a 1080x1920 PNG', async ({ page }) => {
  await open(page);
  const size = await page.evaluate(async () => { const cv = await AGSTORY.draw(AGSTORY.current()); return [cv.width, cv.height]; });
  expect(size).toEqual([1080, 1920]);
  const dl = page.waitForEvent('download');
  await page.evaluate(() => AGSTORY.save(AGSTORY.current(), null));
  expect((await dl).suggestedFilename()).toMatch(/^afterglow-.*\.png$/);
});

test('artists can be reordered by dragging and with the up arrow', async ({ page }) => {
  await studio(page);
  for (const n of ['One', 'Two', 'Three']) {
    if (n !== 'One') await page.locator('[data-act=addart]').click();
    await page.locator('.sta').last().locator('.stname').fill(n);
  }
  const names = () => page.locator('.stname').evaluateAll(els => els.map(e => e.value));
  await expect.poll(names).toEqual(['One', 'Two', 'Three']);
  await page.locator('.sta[data-a="2"] [data-act=artup]').click();
  await expect.poll(names).toEqual(['One', 'Three', 'Two']);
  const grip = page.locator('.sta[data-a="0"] [data-grip]'), last = page.locator('.sta[data-a="2"]');
  await grip.scrollIntoViewIfNeeded();
  const g = await grip.boundingBox(), l = await last.boundingBox();
  await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
  await page.mouse.down();
  for (let k = 1; k <= 12; k++) await page.mouse.move(g.x + g.width / 2, g.y + (l.y + l.height - 10 - g.y) * k / 12);
  await page.mouse.up();
  await expect.poll(names).toEqual(['Three', 'Two', 'One']);
});

test('songs can be reordered by dragging their handle', async ({ page }) => {
  await studio(page);
  const ids = ['0VjIjW4GlUZAMYd2vXMi3b', '69kOkLUCkxIZYexIgSG8rq', '2cGxRwrMyEAp8dEbuZaVv6'];
  await page.fill('.sta[data-a="0"] .stadd input', ids.map(i => 'https://open.spotify.com/track/' + i).join(''));
  await page.locator('.sta[data-a="0"] .stadd button:not([data-act])').click();
  const titles = () => page.locator('.sta[data-a="0"] .stt').evaluateAll(e => e.map(x => x.value));
  await expect.poll(titles).toEqual(['Song 0VjI', 'Song 69kO', 'Song 2cGx']);
  const g = await page.locator('.sts[data-s="0"] [data-grip]').boundingBox(), l = await page.locator('.sts[data-s="2"]').boundingBox();
  await page.mouse.move(g.x + 10, g.y + 10); await page.mouse.down();
  for (let k = 1; k <= 12; k++) await page.mouse.move(g.x + 10, g.y + 10 + (l.y + l.height - 6 - g.y - 10) * k / 12);
  await page.mouse.up();
  await expect.poll(titles).toEqual(['Song 69kO', 'Song 2cGx', 'Song 0VjI']);
});

test('story image offers three looks', async ({ page }) => {
  await open(page);
  await page.evaluate(() => AGSTORY.pick(AGSTORY.current(), null));
  await expect(page.locator('#stpick [data-look]')).toHaveCount(3);
  await expect(page.locator('#stpick img')).toHaveCount(3, { timeout: 15000 });
  const dl = page.waitForEvent('download');
  await page.locator('#stpick [data-look=record]').click();
  expect((await dl).suggestedFilename()).toMatch(/\.png$/);
});

test('compare with a friend shows a match score and what is shared', async ({ page }) => {
  await open(page);
  const link = await page.evaluate(async () => { const p = JSON.parse(JSON.stringify(AGSTORY.current())); p[0] = 'Friend'; p[1] = p[1].slice(0, 2); return AG.link(p); });
  const r = await page.evaluate(() => AGMATCH.compare(AGSTORY.current(), AGEX[0]));
  expect(r.score).toBeGreaterThanOrEqual(0);
  await page.evaluate(() => AGMATCH.open());
  await page.fill('#matchbox input', 'not a link');
  await page.locator('#matchbox .btn').click();
  await page.fill('#matchbox input', link);
  await page.locator('#matchbox .btn').click();
  await expect(page.locator('.matchscore b')).toHaveText('100%');
  await expect(page.locator('.matchchips span')).toHaveCount(2);
});

test('find on Spotify opens Spotify search with the typed name', async ({ page, context }) => {
  await studio(page);
  await page.locator('.sta[data-a="0"] .stname').fill('Low Roar');
  const popup = context.waitForEvent('page');
  await page.locator('.sta[data-a="0"] [data-act=find]').click();
  expect((await popup).url()).toContain('open.spotify.com/search/Low%20Roar');
});
