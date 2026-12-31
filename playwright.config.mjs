import { defineConfig } from '@playwright/test';

// 默认用本机已安装的 Edge 跑，无需 `npx playwright install` 下载浏览器。
// 其它机器可用环境变量覆盖：PW_CHANNEL=chrome npm test
const channel = process.env.PW_CHANNEL || 'msedge';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  reporter: [['list']],
  use: {
    channel,
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    locale: 'zh-CN',
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled', caret: 'hide' },
  },
});
