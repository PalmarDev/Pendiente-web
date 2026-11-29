import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const origin = process.env.PREVIEW_ORIGIN ?? 'http://127.0.0.1:3211';
const directory = `artifacts/${process.env.CONTACT_QA_RUN ?? 'contact-final'}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { timestamp: new Date().toISOString(), origin, browser: browser.version(), checks: [], errors: [], views: [] };
async function check(name, run) {
  try { const details = await run(); report.checks.push({ name, status: 'passed', details }); }
  catch (error) { report.checks.push({ name, status: 'failed', error: error.message }); }
}

function contrast(foreground, background) {
  const luminance = rgb => rgb.map(value => value / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (lighter + .05) / (darker + .05);
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', error => report.errors.push(error.message));
  await page.goto(origin, { waitUntil: 'networkidle' });
  const section = page.locator('#contacto');
  const primary = section.getByRole('link', { name: 'Solicitar demostración', exact: true });
  const secondary = section.getByRole('link', { name: 'Hablar con nuestro equipo', exact: true });
  await check('Requested copy, verified contact targets and retained copyright', async () => {
    await expect(section.getByRole('heading')).toHaveText('¿Qué te gustaría supervisar mejor en tu negocio?');
    await expect(section).toContainText('Cuéntanos qué espacio deseas supervisar. Te ayudaremos a explorar cómo Pendiente podría adaptarse a tus necesidades.');
    await expect(section).toContainText('Tu información se tratará con cuidado. No necesitas enviar grabaciones ni datos sensibles para solicitar información.');
    await expect(section).toContainText('Las demostraciones son ilustrativas y el alcance de cada piloto se define según las necesidades del cliente.');
    await expect(primary).toHaveAttribute('href', 'mailto:palmardev.contact@gmail.com?subject=Demostraci%C3%B3n%20de%20Pendiente');
    await expect(secondary).toHaveAttribute('href', 'tel:+584126407010');
    await expect(section.getByRole('link', { name: 'palmardev.contact@gmail.com', exact: true })).toHaveAttribute('href', 'mailto:palmardev.contact@gmail.com');
    await expect(section.getByRole('link', { name: '+58 412 640 7010', exact: true })).toHaveAttribute('href', 'tel:+584126407010');
    await expect(section.getByRole('link', { name: /@pendiente.vzla/ })).toHaveAttribute('href', 'https://www.instagram.com/pendiente.vzla/');
    await expect(page.locator('footer')).toContainText('La Contra Tech, C.A.');
    return 'Destinations checked without sending mail, dialing or opening external accounts.';
  });
  await check('Scoped palette and conservative WCAG AA text contrast', async () => {
    await expect(section).toHaveCSS('background-color', 'rgb(12, 28, 25)');
    await expect(section.getByRole('heading')).toHaveCSS('color', 'rgb(255, 255, 255)');
    const ratios = {
      whiteOnBrightestDecoratedSurface: contrast([255, 255, 255], [31, 54, 37]),
      paragraphOnBrightestDecoratedSurface: contrast([184, 202, 196], [31, 54, 37]),
      primary: contrast([12, 28, 25], [169, 245, 120]),
      primaryHover: contrast([12, 28, 25], [188, 255, 145]),
      secondary: contrast([255, 255, 255], [16, 31, 27]),
      secondaryHover: contrast([255, 255, 255], [25, 52, 43]),
    };
    for (const [name, ratio] of Object.entries(ratios)) expect(ratio, name).toBeGreaterThanOrEqual(4.5);
    return { ratios, method: 'sRGB luminance; conservative surface includes the 5% radial accent and 7% circle compositing.' };
  });
  await check('Desktop tablet and mobile layout, targets, reduced motion and accessibility', async () => {
    for (const [name, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844], ['small-mobile', 320, 844]]) {
      await page.setViewportSize({ width, height });
      await section.scrollIntoViewIfNeeded();
      await page.evaluate(() => document.fonts.ready);
      const layout = await section.evaluate(element => ({ viewport: innerWidth, pageWidth: document.documentElement.scrollWidth, sectionWidth: element.getBoundingClientRect().width, clipped: [...element.querySelectorAll('h2,p,small,a')].filter(child => { const rect = child.getBoundingClientRect(); return rect.left < -1 || rect.right > innerWidth + 1; }).map(child => child.textContent) }));
      expect(layout.pageWidth).toBeLessThanOrEqual(width);
      expect(layout.clipped).toEqual([]);
      const first = await primary.boundingBox();
      const second = await secondary.boundingBox();
      expect(first.height).toBeGreaterThanOrEqual(44);
      expect(second.height).toBeGreaterThanOrEqual(44);
      if (width <= 570) expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
      expect(await section.evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0);
      const axe = await new AxeBuilder({ page }).include('#contacto').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      report.views.push({ name, width, height, layout, violations: axe.violations, incomplete: axe.incomplete.map(item => item.id), passes: axe.passes.length });
      expect(axe.violations).toEqual([]);
      await section.screenshot({ path: `${directory}/${name}-after.png`, animations: 'disabled' });
    }
  });
  await check('Keyboard focus and restrained hover', async () => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await primary.focus();
    await expect(primary).toBeFocused();
    await expect(primary).toHaveCSS('outline-style', 'solid');
    await expect(primary).toHaveCSS('outline-color', 'rgb(169, 245, 120)');
    await page.keyboard.press('Tab');
    await expect(secondary).toBeFocused();
    await expect(secondary).toHaveCSS('outline-style', 'solid');
    await secondary.hover();
    await expect(secondary).toHaveCSS('background-color', 'rgb(25, 52, 43)');
    await expect(secondary).toHaveCSS('box-shadow', 'none');
    await expect(secondary).toHaveCSS('transform', 'none');
    await section.screenshot({ path: `${directory}/desktop-focus.png`, animations: 'disabled' });
  });
  await context.close();
  await check('Progressive entry stays legible, completes and respects global pause', async () => {
    const motionContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
    try {
      const motion = await motionContext.newPage();
      await motion.goto(origin, { waitUntil: 'networkidle' });
      await motion.evaluate(() => document.fonts.ready);
      const heading = motion.locator('#contact-title');
      const target = await motion.locator('#contacto').boundingBox();
      await motion.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), target.y - 1000 + target.height * .13);
      await expect(motion.locator('#contacto')).toHaveAttribute('data-contact-visible', 'true');
      await expect.poll(() => heading.evaluate(element => element.getAnimations().length)).toBe(1);
      const firstTime = await heading.evaluate(element => Number(element.getAnimations()[0].currentTime));
      await expect.poll(() => heading.evaluate(element => Number(element.getAnimations()[0].currentTime))).toBeGreaterThan(firstTime);
      const intermediate = await heading.evaluate(element => {
        const animation = element.getAnimations()[0];
        animation.pause();
        animation.currentTime = 200;
        return { opacity: Number(getComputedStyle(element).opacity), transform: getComputedStyle(element).transform };
      });
      expect(intermediate.opacity).toBeGreaterThanOrEqual(.85);
      expect(intermediate.opacity).toBeLessThan(1);
      await motion.locator('#contacto').screenshot({ path: `${directory}/entry-intermediate.png` });
      await heading.evaluate(element => element.getAnimations()[0].play());
      await motion.locator('#contacto').scrollIntoViewIfNeeded();
      await expect(heading).toHaveCSS('opacity', '1');
      await expect(heading).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
      await motion.getByRole('button', { name: 'Pausar animaciones', exact: true }).click();
      await expect(motion.locator('.site-shell')).toHaveAttribute('data-motion', 'paused');
      return { intermediate, observation: 'Observed real clock progression, then controlled seek to inspect an intermediate frame. Shared IntersectionObserver preserves existing clipping ancestors.' };
    } finally { await motionContext.close(); }
  });
  await check('No runtime errors', async () => { expect(report.errors).toEqual([]); });
} finally {
  report.summary = { passed: report.checks.filter(item => item.status === 'passed').length, failed: report.checks.filter(item => item.status === 'failed').length, skipped: 0 };
  await writeFile(`${directory}/results.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(JSON.stringify({ ...report.summary, checks: report.checks }, null, 2));
if (report.summary.failed) process.exitCode = 1;
