import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const directory = 'artifacts/baseline';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = { timestamp: new Date().toISOString(), browser: browser.version(), views: [] };
try {
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:3210', { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${directory}/${name}-hero.png` });
    await page.locator('#plataforma').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${directory}/${name}-demo.png` });
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    results.views.push({ name, width, height, errors, violations: axe.violations });
    await context.close();
  }
} finally {
  await writeFile(`${directory}/results.json`, JSON.stringify(results, null, 2));
  await browser.close();
}
console.log(JSON.stringify(results.views.map(({ name, errors, violations }) => ({ name, errors, violations: violations.map(v => ({ id: v.id, nodes: v.nodes.length })) })), null, 2));
