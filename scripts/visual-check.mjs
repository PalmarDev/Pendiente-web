import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const origin = process.env.PREVIEW_ORIGIN ?? 'http://127.0.0.1:3210';
const directory = `artifacts/${process.env.QA_RUN ?? 'final'}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = {
  timestamp: new Date().toISOString(), origin, browser: browser.version(), node: process.version,
  source: execFileSync('git', ['-c', 'safe.directory=B:/Repositories/Pendiente-web', 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  environment: 'Local production marketing site; CSS simulation only; no operational backend or customer data.',
  checks: [], errors: [], requests: [], accessibility: [],
};
async function check(name, run) {
  try { const details = await run(); report.checks.push({ name, status: 'passed', details }); }
  catch (error) { report.checks.push({ name, status: 'failed', error: error.message }); }
}
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
page.on('pageerror', error => report.errors.push(error.message));
page.on('request', request => report.requests.push(request.url()));
try {
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await check('Desktop identity, local fonts and preview metadata', async () => {
    await expect(page.locator('h1')).toHaveText('Tus espacios.Una nueva formade comprenderlos.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('.site-shell')).toHaveAttribute('data-motion', 'running');
    return page.evaluate(() => ({ fonts: document.fonts.size, title: document.title }));
  });
  await page.screenshot({ path: `${directory}/desktop-hero.png` });
  await check('Keyboard skip navigation', async () => {
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });
  await page.locator('.demo-panel').scrollIntoViewIfNeeded();
  await check('Real automatic scenario advance', async () => {
    await expect(page.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'true');
    const initial = await page.locator('.scenario-selector [aria-pressed="true"]').textContent();
    await expect.poll(() => page.locator('.scenario-selector [aria-pressed="true"]').textContent(), { timeout: 11000 }).not.toBe(initial);
    return { timer: 'Real browser time; 8000ms rotation interval' };
  });
  await check('Four manual scenarios and maturity labels', async () => {
    const labels = ['Zonas', 'Permanencia', 'Afluencia', 'Caja'];
    for (let index = 0; index < labels.length; index++) {
      await page.getByRole('button', { name: labels[index], exact: true }).click();
      await expect(page.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'false');
      await expect(page.locator('.scenario-selector button').nth(index)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.scenario-tag')).toHaveText(index === 0 ? 'Base de piloto' : index === 1 ? 'En validación' : 'Propuesta futura');
      await expect(page.locator('.scene')).toHaveAccessibleName(/Demo \/ Simulación/);
      await expect(page.locator('.scenario-selector button').nth(index)).toHaveCSS('background-color', 'rgb(180, 255, 121)');
      await page.locator('.monitor-frame').screenshot({ path: `${directory}/desktop-scenario-${index + 1}.png` });
    }
  });
  await check('Motion moves, pauses without drift and resumes', async () => {
    await page.getByRole('button', { name: 'Zonas', exact: true }).click();
    const figure = page.locator('.tracked-person-one');
    const transform = () => figure.evaluate(element => getComputedStyle(element).transform);
    const paused = await transform();
    await page.waitForTimeout(250);
    expect(await transform()).toBe(paused);
    await page.getByRole('button', { name: 'Reproducir demo', exact: true }).click();
    await expect.poll(transform).not.toBe(paused);
    await page.waitForTimeout(300);
    await page.locator('.demo-panel').screenshot({ path: `${directory}/desktop-motion-intermediate.png` });
    await page.getByRole('button', { name: 'Pausar demo', exact: true }).click();
    const stopped = await transform();
    await page.waitForTimeout(250);
    expect(await transform()).toBe(stopped);
    return { pausedTransform: stopped, intermediateCapture: 'desktop-motion-intermediate.png' };
  });
  await check('Tracking remains attached to the illustrated person', async () => {
    return figureBounds(page);
  });
  await check('Global pause stops hero and demo', async () => {
    await page.getByRole('button', { name: 'Pausar animaciones', exact: true }).click();
    await expect(page.locator('.site-shell')).toHaveAttribute('data-motion', 'paused');
    const states = await page.evaluate(() => document.getAnimations().filter(animation => animation instanceof CSSAnimation).map(animation => animation.playState));
    expect(states.every(state => state === 'paused' || state === 'finished')).toBe(true);
    await page.getByRole('button', { name: 'Reanudar animaciones', exact: true }).click();
    return states;
  });
  await check('Off-screen demo suspension', async () => {
    await page.locator('.demo-panel').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Reproducir demo', exact: true }).click();
    await page.locator('#contacto').scrollIntoViewIfNeeded();
    await expect(page.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'false');
    await page.locator('.demo-panel').scrollIntoViewIfNeeded();
    await expect(page.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'true');
  });
  await check('Visibility subscription (controlled browser event)', async () => {
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect(page.locator('.site-shell')).toHaveAttribute('data-motion', 'paused');
    await expect(page.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'false');
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect(page.locator('.site-shell')).toHaveAttribute('data-motion', 'running');
    return 'Controlled visibility event exercises subscription; not physical OS tab lifecycle evidence.';
  });
  await page.getByRole('button', { name: 'Zonas', exact: true }).click();
  await page.locator('.demo-panel').screenshot({ path: `${directory}/desktop-demo.png` });
  await check('Authorized contact destinations and no fictional addresses', async () => {
    await expect(page.getByRole('link', { name: /Escríbenos sobre Pendiente/ })).toHaveAttribute('href', 'mailto:palmardev.contact@gmail.com?subject=Consulta%20sobre%20Pendiente');
    await expect(page.getByRole('link', { name: '+58 412 640 7010', exact: true })).toHaveAttribute('href', 'tel:+584126407010');
    await expect(page.getByRole('link', { name: /@pendiente.vzla/ })).toHaveAttribute('href', 'https://www.instagram.com/pendiente.vzla/');
    await expect(page.getByRole('link', { name: /Visita La Contra Tech/ })).toHaveAttribute('href', 'https://la-contra-tech.vercel.app');
    expect(await page.locator('a[href*="contacto@lacontratech.com"]').count()).toBe(0);
    await page.locator('#contacto').screenshot({ path: `${directory}/desktop-contact.png` });
    return 'Targets checked without sending mail, dialing or navigating to external accounts.';
  });
  await check('Authorized PNG loads with stable image dimensions', async () => {
    await page.locator('#nosotros').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('.company-logo').evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
    await page.locator('#nosotros').screenshot({ path: `${directory}/desktop-manufacturer.png` });
  });
  await check('Desktop and tablet automated accessibility', async () => {
    for (const width of [1440, 768]) {
      await page.setViewportSize({ width, height: 1000 });
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
      report.accessibility.push({ width, violations: results.violations, incomplete: results.incomplete.map(item => item.id), passes: results.passes.length });
    }
    expect(report.accessibility.flatMap(result => result.violations)).toEqual([]);
  });
  await check('Responsive reflow and unclipped primary controls', async () => {
    const results = [];
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      const result = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth, clipped: [...document.querySelectorAll('.header-inner .brand, .mobile-toggle, .motion-toggle, .scenario-selector button, .demo-pause, .hero h1, .hero-text, .hero-side, .hero-actions a, .hero-trust, .section-heading h2, .network-graphic, .contact-actions a')].filter(element => element.getClientRects().length).filter(element => { const rect = element.getBoundingClientRect(); return rect.left < -1 || rect.right > innerWidth + 1; }).map(element => element.className || element.textContent) }));
      expect(result.scrollWidth).toBeLessThanOrEqual(width);
      expect(result.clipped, `Clipped controls at ${width}px`).toEqual([]);
      results.push(result);
    }
    return results;
  });
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.locator('.demo-panel').scrollIntoViewIfNeeded();
  await page.locator('.demo-panel').screenshot({ path: `${directory}/tablet-demo.png` });

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobile = await mobileContext.newPage();
  mobile.on('pageerror', error => report.errors.push(error.message));
  await mobile.goto(origin, { waitUntil: 'networkidle' });
  await mobile.screenshot({ path: `${directory}/mobile-hero.png` });
  await check('Mobile navigation Escape, focus recovery and anchor close', async () => {
    const toggle = mobile.getByRole('button', { name: 'Abrir menú' });
    await toggle.tap();
    await expect(mobile.locator('#primary-navigation')).toBeVisible();
    await mobile.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await toggle.tap();
    await mobile.locator('#primary-navigation').getByRole('link', { name: 'Capacidades', exact: true }).tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
  await mobile.locator('.demo-panel').scrollIntoViewIfNeeded();
  await mobile.getByRole('button', { name: 'Permanencia', exact: true }).tap();
  await expect(mobile.getByRole('button', { name: 'Permanencia', exact: true })).toHaveCSS('background-color', 'rgb(180, 255, 121)');
  await mobile.locator('.demo-panel').screenshot({ path: `${directory}/mobile-demo.png` });
  await mobile.locator('.demo-controls').screenshot({ path: `${directory}/mobile-demo-controls.png` });
  await mobile.locator('.monitor-frame').screenshot({ path: `${directory}/mobile-demo-scene.png` });
  await check('Mobile touch scenarios and accessible targets', async () => {
    await expect(mobile.locator('.scenario-tag')).toHaveText('En validación');
    for (const name of ['Afluencia', 'Caja', 'Zonas']) {
      const button = mobile.getByRole('button', { name, exact: true });
      await button.tap();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      const rect = await button.boundingBox();
      expect(rect.height).toBeGreaterThanOrEqual(44);
    }
    return figureBounds(mobile);
  });
  await check('Mobile automated accessibility', async () => {
    const result = await new AxeBuilder({ page: mobile }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
    report.accessibility.push({ width: 390, violations: result.violations, incomplete: result.incomplete.map(item => item.id), passes: result.passes.length });
    expect(result.violations).toEqual([]);
  });
  await mobile.locator('#contacto').screenshot({ path: `${directory}/mobile-contact.png` });
  await mobile.setViewportSize({ width: 320, height: 844 });
  await mobile.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await mobile.screenshot({ path: `${directory}/mobile-320-hero.png` });
  await mobileContext.close();

  await check('Reduced motion is static and manually selectable', async () => {
    const reducedContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const reduced = await reducedContext.newPage();
    await reduced.goto(origin, { waitUntil: 'networkidle' });
    await expect(reduced.locator('.site-shell')).toHaveAttribute('data-motion', 'paused');
    await reduced.locator('.demo-panel').scrollIntoViewIfNeeded();
    await expect(reduced.locator('.demo-panel')).toHaveAttribute('data-demo-running', 'false');
    expect(await reduced.evaluate(() => document.getAnimations().length)).toBe(0);
    await reduced.getByRole('button', { name: 'Caja', exact: true }).click();
    await expect(reduced.locator('.scene')).toHaveClass(/scene--register/);
    await reduced.locator('.demo-panel').screenshot({ path: `${directory}/mobile-reduced-motion.png` });
    await reducedContext.close();
  });
  await check('Readable content and contacts without JavaScript', async () => {
    const staticContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, javaScriptEnabled: false });
    const staticPage = await staticContext.newPage();
    await staticPage.goto(origin);
    await expect(staticPage.locator('h1')).toBeVisible();
    await expect(staticPage.getByRole('link', { name: /Escríbenos sobre Pendiente/ })).toHaveAttribute('href', /mailto:palmardev/);
    await staticContext.close();
  });
  await check('No browser errors or third-party background requests', async () => {
    expect(report.errors).toEqual([]);
    expect(report.requests.filter(url => !url.startsWith(origin))).toEqual([]);
    return { requests: report.requests.length, distinctOrigins: [...new Set(report.requests.map(url => new URL(url).origin))] };
  });
} finally {
  report.summary = { passed: report.checks.filter(check => check.status === 'passed').length, failed: report.checks.filter(check => check.status === 'failed').length, skipped: 0 };
  await writeFile(`${directory}/results.json`, JSON.stringify(report, null, 2));
  await context.close();
  await browser.close();
}
console.log(JSON.stringify({ ...report.summary, checks: report.checks.map(({ name, status, error }) => ({ name, status, error })) }, null, 2));
if (report.summary.failed) process.exitCode = 1;

async function figureBounds(targetPage) {
  const bounds = await targetPage.locator('.tracked-person-one').evaluate(element => {
    const figure = element.querySelector('.person').getBoundingClientRect();
    const tracking = element.querySelector('.tracking-box').getBoundingClientRect();
    return { figure: { x: figure.x, y: figure.y, right: figure.right, bottom: figure.bottom }, tracking: { x: tracking.x, y: tracking.y, right: tracking.right, bottom: tracking.bottom } };
  });
  expect(bounds.tracking.x).toBeLessThanOrEqual(bounds.figure.x);
  expect(bounds.tracking.y).toBeLessThanOrEqual(bounds.figure.y);
  expect(bounds.tracking.right).toBeGreaterThanOrEqual(bounds.figure.right);
  expect(bounds.tracking.bottom).toBeGreaterThanOrEqual(bounds.figure.bottom);
  return bounds;
}
