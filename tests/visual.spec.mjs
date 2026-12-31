// reims-ui-skill · 视觉回归基线
// 首次运行：npm run snapshots（生成 tests/__screenshots__ 下的基线，需入库）
// 日常运行：npm test（先跑样式规范检查，再比对截图）
//
// 说明：
// - 不启动服务，直接用 file:// 打开 demo.html 与 examples/project-desk.html。
// - 固定脚本内时钟为 2026-12-31，避免「距完成还有 N 天」「甘特图今天线」随日期漂移。
// - 基线在 Windows + 本机 Edge 字体环境下生成；换平台会因字体栅格化不同而产生差异，
//   跨平台对比请在目标平台用 --update-snapshots 重新生成各自基线。
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const fileUrl = (rel) => {
  // pathToFileURL 会把 ? 与 # 转义成 %3F/%23，这里把查询串和 hash 拆出来原样拼回
  const m = rel.match(/^([^?#]+)(.*)$/);
  return pathToFileURL(resolve(ROOT, m[1])).href + (m[2] || '');
};

const CASES = [
  // 设计体系演示页：四个面板 × 明暗
  ['demo-chat-light', 'demo.html?pane=chat&theme=light'],
  ['demo-chat-dark', 'demo.html?pane=chat&theme=dark'],
  ['demo-models-light', 'demo.html?pane=models&theme=light'],
  ['demo-settings-dark', 'demo.html?pane=settings&theme=dark'],
  ['demo-components-light', 'demo.html?pane=components&theme=light'],
  // 参考应用：项目 / 详情 / 任务 / 排期 / 设置
  ['desk-projects-light', 'examples/project-desk.html?theme=light#/projects'],
  ['desk-detail-light', 'examples/project-desk.html?theme=light#/project/p1'],
  ['desk-tasks-dark', 'examples/project-desk.html?theme=dark#/tasks'],
  ['desk-timeline-light', 'examples/project-desk.html?theme=light#/timeline'],
  ['desk-settings-dark', 'examples/project-desk.html?theme=dark#/settings'],
];

for (const [name, rel] of CASES) {
  test(`视觉基线 · ${name}`, async ({ page }) => {
    await page.addInitScript(() => {
      const FIXED = new Date('2026-12-31T09:00:00+08:00').getTime();
      const RealDate = Date;
      class FixedDate extends RealDate {
        constructor(...args) {
          if (args.length === 0) super(FIXED);
          else super(...args);
        }
        static now() { return FIXED; }
      }
      window.Date = FixedDate;
    });
    await page.goto(fileUrl(rel));
    await page.evaluate(() => (document.fonts ? document.fonts.ready : null));
    // 等两帧，让分段滑块定位、主题应用等首帧脚本完成
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await expect(page).toHaveScreenshot(`${name}.png`);
  });
}
