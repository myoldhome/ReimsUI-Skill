// reims-ui-skill · 页面冒烟测试（零断言截图，只查脚本错误与 behaviors.js 的关键行为）
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const fileUrl = (rel) => {
  const m = rel.match(/^([^?#]+)(.*)$/);
  return pathToFileURL(resolve(ROOT, m[1])).href + (m[2] || '');
};

test('demo.html：无脚本错误，分段滑块生效，方向键可切换', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(fileUrl('demo.html?pane=models&theme=light'));
  await page.waitForTimeout(150);

  expect(await page.evaluate(() => !!(window.ReimsUI && ReimsUI.moveThumb && ReimsUI.syncSegThumbs && ReimsUI.nextRadioIndex))).toBe(true);
  const thumbWidth = await page.evaluate(() => document.querySelector('.pane.is-active .seg .seg-thumb').getBoundingClientRect().width);
  expect(thumbWidth).toBeGreaterThan(0);

  const radios = page.locator('.pane.is-active .seg button[role="radio"]');
  const checkedBefore = await page.evaluate(() => [...document.querySelectorAll('.pane.is-active .seg button[role="radio"]')].findIndex((b) => b.getAttribute('aria-checked') === 'true'));
  await radios.nth(checkedBefore).focus();
  await page.keyboard.press('ArrowRight');
  const checkedAfter = await page.evaluate(() => [...document.querySelectorAll('.pane.is-active .seg button[role="radio"]')].findIndex((b) => b.getAttribute('aria-checked') === 'true'));
  expect(checkedAfter).not.toBe(checkedBefore);

  expect(errors).toEqual([]);
});

test('project-desk.html：无脚本错误，路由切换后分段滑块仍生效', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(fileUrl('examples/project-desk.html?theme=light#/settings'));
  await page.waitForTimeout(150);

  expect(await page.evaluate(() => !!(window.ReimsUI && ReimsUI.moveThumb))).toBe(true);
  const thumbWidth = await page.evaluate(() => {
    const t = document.querySelector('.seg .seg-thumb');
    return t ? t.getBoundingClientRect().width : 0;
  });
  expect(thumbWidth).toBeGreaterThan(0);

  // 切换路由再回来，验证渲染后滑块会重新定位
  await page.evaluate(() => { location.hash = '#/projects'; });
  await page.waitForTimeout(100);
  await page.evaluate(() => { location.hash = '#/settings'; });
  await page.waitForTimeout(150);
  const thumbWidth2 = await page.evaluate(() => document.querySelector('.seg .seg-thumb').getBoundingClientRect().width);
  expect(thumbWidth2).toBeGreaterThan(0);

  expect(errors).toEqual([]);
});
