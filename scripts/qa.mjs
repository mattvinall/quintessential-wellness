import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = (process.argv[2] || 'http://localhost:3107').replace(/\/$/, '');
const concepts = ['windowlight', 'common-ground', 'stillwater'];
const interiors = ['', 'practitioners/', 'services/', 'services/naturopathic-care/', 'services/skin-treatments/', 'services/massage-reflexology/', 'massage-therapy/', 'services/deep-tissue-massage/', 'visit/'];
const paths = ['/', ...concepts.flatMap(c => interiors.map(p => `/${c}/${p}`))];
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser = await chromium.launch({ headless: true, ...(existsSync(chrome) ? { executablePath: chrome } : {}) });
const failures = [];
const visitedLinks = new Map();
let views = 0;
try {
  const context = await browser.newContext();
  assert.equal((await context.request.get(`${base}/`)).status(), 200, 'Serve a successful build before running QA');
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  for (const width of [320, 390, 768, 1440]) {
    console.log(`Checking ${width}px`);
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      try {
        const response = await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
        assert.equal(response.status(), 200, `${path}: HTTP status`);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('h1').count(), 1, `${path}: one h1`);
        assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/);
        assert.ok(await page.locator('meta[name="description"]').getAttribute('content'));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${path}: overflow at ${width}`);
        const links = await page.locator('a[href]').evaluateAll(anchors => anchors.map(a => a.href));
        assert.equal(links.some(h => h.includes('quintessentialwellnesscentre.com')), false, 'Old clinic links must be absent');
        for (const url of links) if (url.startsWith(`${base}/`) && !visitedLinks.has(url.split('#')[0])) visitedLinks.set(url.split('#')[0], null);
        if (width === 390 || width === 1440) {
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
          const violations = result.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`);
          assert.deepEqual(violations, [], `${path} axe at ${width}`);
        }
        if (path.endsWith('/practitioners/')) {
          assert.equal(await page.locator('.profile a[href="https://doctorhaileynd.janeapp.com/locations/hd-health/book"]').count(), 1);
          assert.equal(await page.locator('.profile a[href="https://skinhealthclub.janeapp.com/locations/skin-health-club/book"]').count(), 1);
          assert.ok(await page.locator('main a[href="tel:+19059328236"]').count());
        }
        if (path.endsWith('/massage-therapy/')) {
          if(path.startsWith('/stillwater/')) { assert.equal(await page.locator('.rate-ticket').count(),7); } else {
          assert.equal(await page.locator('.session-option').count(), 7);
          await page.locator('.session-option:has(input[value="90"])').click();
          assert.match(await page.locator('.session-price').innerText(), /180/);
          await page.locator('.session-option:has(input[value="15"])').click();
          assert.match(await page.locator('.session-price').innerText(), /60/);
          await page.locator('.session-option:has(input[value="60"])').click();
          assert.match(await page.locator('.session-price').innerText(), /115/);
          }
          assert.match(await page.locator('.rates-section').innerText(), /Other practitioners set their own hours/);
          const summary = page.locator('.faq-list summary').first();
          await summary.focus();
          await page.keyboard.press('Enter');
          assert.equal(await summary.evaluate(e => e.parentElement.open), true);
          await page.keyboard.press('Enter');
          assert.equal(await summary.evaluate(e => e.parentElement.open), false);
        }
        if (path.endsWith('/visit/')) {
          const overlay = page.locator('.arrival-overlay');
          assert.match(await overlay.textContent(), /Thirteenth Street/);
          assert.match(await overlay.textContent(), /King Street/);
          assert.equal(await overlay.locator('.route-arrow').getAttribute('d'), 'M278 744 L276 300 Q276 246 328 238 L427 222 M398 204 L427 222 L405 250');
          assert.equal(await page.locator('a[href="https://www.ontario.ca/page/open-government-licence-ontario"]').count(), 1);
          assert.ok(await page.locator('a[href="https://www.google.com/maps?cid=2109995780958146152"]').count());
        }
        // Load and validate offscreen imagery without capturing an evidence archive.
        await page.locator('footer').scrollIntoViewIfNeeded().catch(() => {});
        await page.evaluate(async () => {
          const lazy = [...document.images];
          for (const img of lazy) img.loading = 'eager';
          await Promise.all(lazy.map(i => i.decode().catch(() => {})));
        });
        assert.deepEqual(await page.locator('img').evaluateAll(imgs => imgs.filter(i => !i.naturalWidth).map(i => i.src)), [], 'Broken images');
        views++;
      } catch (error) { failures.push(`${width}px ${path}: ${error.message}`); }
    }
  }
  for (const [url] of visitedLinks) {
    const response = await context.request.get(url);
    if (response.status() !== 200) failures.push(`Internal link ${url}: HTTP ${response.status()}`);
  }
  for (const concept of concepts) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${base}/${concept}/`, { waitUntil: 'networkidle' });
    const menu = page.locator('.menu-toggle');
    await menu.focus();
    await page.keyboard.press('Enter');
    assert.equal(await menu.getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.equal(await menu.evaluate(e => e === document.activeElement), true);
    await menu.click();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Practitioners', exact: true }).click();
    await page.waitForURL(`**/${concept}/practitioners/`);
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${base}/${concept}/`);
    const durations = await page.locator('.button').first().evaluate(e => ({ t: getComputedStyle(e).transitionDuration, a: getComputedStyle(e).animationName }));
    assert.match(durations.t, /^(0s|1e-05s|0\.00001s)/);
    assert.equal(durations.a, 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto(`${base}/windowlight/`,{waitUntil:'networkidle'});
  const tabs=page.getByRole('tab');
  assert.equal(await tabs.first().getAttribute('aria-selected'),'true');
  await tabs.first().focus();await page.keyboard.press('ArrowDown');
  assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true');
  assert.match(await page.locator('[role="tabpanel"]:not([hidden])').innerText(),/Skin Health Club/);
  await page.goto(`${base}/stillwater/`,{waitUntil:'networkidle'});
  await page.locator('.room-practice').nth(1).locator('summary').click();
  assert.equal(await page.locator('.room-practice').nth(1).getAttribute('open'),'');
  assert.equal(await page.locator('.room-practice').first().getAttribute('open'),null);
  for(const concept of concepts){
    await page.goto(`${base}/${concept}/`,{waitUntil:'networkidle'});
    const serviceMenu=page.locator('.services-menu');
    await serviceMenu.locator('summary').focus();await page.keyboard.press('Enter');
    assert.equal(await serviceMenu.getAttribute('open'),'');
    await serviceMenu.getByRole('link',{name:'Naturopathic care HD Health',exact:true}).click();
    await page.waitForURL(`**/${concept}/services/naturopathic-care/`);
    assert.ok(await page.locator('main a[href="https://doctorhaileynd.janeapp.com/locations/hd-health/book"]').count());
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await noJS.newPage();
  for (const concept of concepts) {
    await staticPage.goto(`${base}/${concept}/massage-therapy/`);
    assert.match(await staticPage.locator('main').innerText(), /Massage/);
    await staticPage.locator('.faq-list summary').first().click();
    assert.equal(await staticPage.locator('.faq-list details').first().getAttribute('open'), '');
  }
  console.log(JSON.stringify({ views, widths: [320, 390, 768, 1440], internalLinks: visitedLinks.size, axe: 'all 28 pages at 390px and 1440px', interactions: 'services navigation; practice tabs and disclosures; mobile menu keyboard/Escape; rates; native FAQ; reduced motion; static content without JS', failures }, null, 2));
  if (failures.length) process.exitCode = 1;
} finally { await browser.close(); }
