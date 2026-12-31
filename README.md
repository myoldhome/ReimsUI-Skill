# reims-ui-skill

reims-ui-skill 是一套面向桌面端与 Web 应用的纯 CSS 界面套件与 AI 编码技能。其样式体系与设计令牌源自 [Nwflower/Reims-Go](https://github.com/Nwflower/Reims-Go)，将上游的界面风格整理为可直接引用的样式文件与设计规范：在不同项目、不同 AI 编码助手中引入同一份 `styles/reims-ui.css` 并遵循同一份 `SKILL.md`，即可得到一致、克制的系统工具风格界面。

> 命名说明：项目、GitHub 仓库与 Gitee 镜像统一命名为 **reims-ui-skill**（[GitHub](https://github.com/myoldhome/reims-ui-skill) / [Gitee](https://gitee.com/oldhome/reims-ui-skill)），作为 AI 技能安装时的目录名同样为 `reims-ui-skill`（与 `SKILL.md` frontmatter 的 `name` 一致）。本项目是独立维护的非官方衍生套件，与 Reims-Go 作者及维护者无隶属关系。

- 上游基线：`2bc3b2da7cd07a9e2d3b025af9b89fb8ad6940c3`（2026-12-26，Apache-2.0）
- 纯 CSS 实现，无构建步骤、无框架绑定，适用于原生 HTML、React、Vue、Wails、Electron、Tauri 等
- 全部规则位于 `@layer reims`：宿主项目未分层的自有样式天然覆盖套件，无需提高优先级或写 `!important`
- 内置浅色与深色主题（`data-theme`）、简体中文字形栈，并适配减弱动效与高对比度模式
- 带样式规范检查（`npm run lint`）与 10 张视觉回归基线（`npm test`），改样式有据可查
- 附带 AI 对话应用扩展样式：消息流、代码块、工具调用、输入区
- 仓库根目录即 AI 技能目录：`SKILL.md` 里的 `styles/`、`demo.html`、`examples/` 路径均可直接使用

## 效果预览

### 示例应用：项目台

`examples/project-desk.html` 是基于本套件实现的项目管理页面，使用原生 JavaScript 单文件编写，仅额外引入 `../styles/reims-ui.css`，无框架与构建依赖；数据保存在浏览器 `localStorage` 中，刷新后不丢失。该示例展示了外壳、表格、设置行、对话框、菜单、Toast 与命令面板的组合方式。

- **项目**：项目清单（客户、状态、阶段、进度、负责人、计划完成时间），支持搜索、状态筛选以及新建、编辑、删除
- **项目详情**：项目信息、里程碑（可勾选完成）与任务表；阻塞和逾期项自动汇总至顶部提示条
- **任务**：跨项目任务清单，支持按项目与状态筛选，点击状态徽标可在「待办 / 进行中 / 阻塞 / 已完成」间切换
- **排期**：按任务起止日期自动生成甘特图，以竖线标记当天日期，可切换「未完成项目 / 全部项目」
- **其他**：`Ctrl+K` 命令面板、浅色 / 深色 / 跟随系统主题、JSON 导出与导入、窄屏下侧栏自动收起为图标栏

<table>
  <tr>
    <td><img src="preview/project-projects-light.png" width="440" alt="项目列表（浅色）"><br><sub>项目：状态、阶段、进度与风险提示（浅色）</sub></td>
    <td><img src="preview/project-detail-light.png" width="440" alt="项目详情（浅色）"><br><sub>项目详情：信息、里程碑与任务（浅色）</sub></td>
  </tr>
  <tr>
    <td><img src="preview/project-timeline-light.png" width="440" alt="排期甘特图（浅色）"><br><sub>排期：按任务起止日期生成的甘特图（浅色）</sub></td>
    <td><img src="preview/project-tasks-dark.png" width="440" alt="任务列表（深色）"><br><sub>任务：状态徽标、逾期标记与行操作（深色）</sub></td>
  </tr>
</table>

### 组件样张（demo.html）

`demo.html` 提供对话、模型服务、设置、组件与状态四个页面，可直接在浏览器中打开，并支持切换浅色与深色主题。

<table>
  <tr>
    <td><img src="preview/chat-light.png" width="440" alt="AI 对话页（浅色）"><br><sub>AI 对话页：消息流、代码块、工具调用、输入区（浅色）</sub></td>
    <td><img src="preview/models-light.png" width="440" alt="模型服务页（浅色）"><br><sub>模型服务：卡片、提示条、数据表格（浅色）</sub></td>
  </tr>
  <tr>
    <td><img src="preview/chat-dark.png" width="440" alt="AI 对话页（深色）"><br><sub>AI 对话页（深色）</sub></td>
    <td><img src="preview/settings-dark.png" width="440" alt="设置页（深色）"><br><sub>设置页：sgroup / srow、开关、分段控件、下拉（深色）</sub></td>
  </tr>
</table>

### 设计体系对比：Reims Design / Ant Design / Arco Design

同一份「项目工作台」页面分别使用 Arco Design、Ant Design 与 reims-ui-skill 实现，可在相同功能与示例数据下对比三套设计体系的视觉语言与交付差异，详见对比仓库 **[Reims-Ant-Arco-Design-PK](https://github.com/myoldhome/Reims-Ant-Arco-Design-PK)**。

| 版本 | 实现方式 | 单文件体积 |
| --- | --- | --- |
| Arco Design 版（V1） | Vue 3.4.38 + Arco Design Vue，运行时与样式内联 | 约 1.76 MB |
| Ant Design 版（V2） | React + Ant Design 5（`cssVar` 模式）+ dayjs + htm，运行时与样式内联 | 约 1.73 MB |
| Reims Design 版（V2） | 原生 JavaScript + reims-ui-skill 样式，无框架运行时 | 约 126 KB |

三个版本覆盖同一套业务流程（任务看板、任务列表、里程碑、成员、设置），均为可离线打开的单文件。Arco 与 Ant 版体现了通用企业级组件库的默认视觉语言与开箱即用的组件能力；Reims Design 版不依赖第三方运行时，单文件体积约为前两者的 7%，界面保持桌面系统工具风格。

## 1. 目录结构

| 路径 | 说明 |
| --- | --- |
| `styles/reims-ui.css` | 样式入口，按顺序 `@import` 其余 5 个文件，并统一放入 `layer(reims)` |
| `styles/reims-tokens.css` | 设计令牌（颜色、字号、间距、圆角、阴影、动效、布局），调整整体风格只需修改此文件；含扩展令牌 `--fs-18`、`--table-row-h`、`--table-head-h`、`--chat-col` |
| `styles/reims-base.css` | 样式复位、中文字体栈规则、滚动条、焦点环及通用工具类（`.hstack`、`.mono`、`.tnum` 等） |
| `styles/reims-shell.css` | 应用外壳：`.titlebar`、`.sidebar`、`.main`、`.statusbar` 与导航 |
| `styles/reims-components.css` | 按钮、输入框、开关、分段控件、徽标、提示条、列表与设置行、对话框、菜单、Toast、命令面板、数据表格 |
| `styles/reims-ai.css` | AI 应用扩展：`.chat` 会话流、`.codeblock`、`.tool-call`、`.composer` 输入区、空会话 |
| `demo.html` | 组件样张，包含对话、模型服务、设置、组件与状态四个页面，支持深浅色切换 |
| `examples/project-desk.html` | 示例应用「项目台」，单文件项目管理页面，仅引入 `../styles/reims-ui.css` 与原生 JavaScript |
| `examples/behaviors.js` | 两份示例页共用的参考交互（挂到 `window.ReimsUI`）：`.seg` 滑块定位 `moveThumb` / `syncSegThumbs`、radiogroup 方向键下标 `nextRadioIndex`；属示例代码，不是套件运行时 |
| `preview/` | 预览截图：`demo.html` 样张 4 张、项目台 4 张 |
| `SKILL.md` | 设计规范文档（AI 技能入口，frontmatter `name: reims-ui-skill`），供 AI 编码助手或开发者参考 |
| `package.json` | 版本号（`version`）、入口导出（`style` / `exports` / `files`）与脚本（`lint` / `test` / `snapshots`） |
| `scripts/lint-css.mjs` | 样式规范检查（零依赖）：禁止裸字号、裸字重、颜色字面量、`!important`、未定义令牌 |
| `tests/` + `playwright.config.mjs` | Playwright 视觉回归用例（10 张截图基线入库，`tests/__screenshots__/`）与 2 条页面冒烟用例 |
| `LICENSE` / `NOTICE.md` | Apache-2.0 许可证全文及上游 Reims-Go 的版权与署名说明 |
| `CHANGELOG.md` | 版本修复与变更记录 |

## 2. 快速开始

### 2.1 获取与引入样式

```powershell
# Gitee：https://gitee.com/oldhome/reims-ui-skill.git
# GitHub：https://github.com/myoldhome/reims-ui-skill.git

# 按版本获取（推荐，当前 v0.2.0；版本记录见 CHANGELOG.md）
git clone --branch v0.2.0 --depth 1 https://gitee.com/oldhome/reims-ui-skill.git

# 或从 GitHub 作为前端工程依赖安装（包入口即 styles/reims-ui.css）
npm install github:myoldhome/reims-ui-skill#v0.2.0

# 手动拷贝样式目录
Copy-Item -Recurse .\reims-ui-skill\styles  <你的项目>\src\styles\reims
```

```html
<!-- 在入口 HTML 或 main.tsx 中引入；lang 决定中文字形栈 -->
<link rel="stylesheet" href="./styles/reims-ui.css">
```
```html
<html lang="zh-CN" data-theme="light">
```

> **层叠说明**：套件的全部规则都在 `@layer reims` 里。项目里未分层的自有样式（普通 `<style>`、其它 CSS 文件）会自然覆盖套件，不需要提高选择器优先级或写 `!important`；请勿删掉 `@import` 末尾的 `layer(reims)`，否则套件会退回普通级联、与宿主样式按选择器优先级硬碰硬。npm 引入时在入口脚本里写 `import 'reims-ui-skill';` 即可（`exports["."]` 指向 `styles/reims-ui.css`），也可按路径引用 `reims-ui-skill/styles/reims-ui.css`。

### 2.2 最小外壳结构

```html
<div class="app-shell">
  <header class="titlebar">…</header>
  <div class="workspace">
    <div class="sidebar-wrap"><aside class="sidebar">…</aside></div>
    <main class="main">
      <div class="scroll">
        <div class="page">
          <div class="page-head"><div class="page-title"><h1>页面标题</h1></div>
            <div class="actions"><button class="btn btn-primary">主要操作</button></div></div>
          <!-- .section / .sgroup / .list / .table-wrap … -->
        </div>
      </div>
    </main>
  </div>
  <footer class="statusbar"><div class="statusbar-row">…</div></footer>
</div>
```

### 2.3 作为 AI 编码技能（Skill）安装

`SKILL.md` 位于仓库根目录，路径全部相对技能目录书写，把整个仓库克隆或复制到助手的技能目录即可直接使用：

```powershell
# 目录名与 SKILL.md 的 name 保持一致：reims-ui-skill
git clone https://github.com/myoldhome/reims-ui-skill.git "$env:USERPROFILE\.agents\skills\reims-ui-skill"
# 目录结构（无需额外裁剪）：
#   reims-ui-skill\SKILL.md
#   reims-ui-skill\styles\reims-ui.css ...
#   reims-ui-skill\demo.html
#   reims-ui-skill\examples\project-desk.html
```

安装后无需改动任何路径：`SKILL.md` 引用的 `styles/`、`demo.html`、`examples/project-desk.html` 都在技能目录内。

### 2.4 主题切换

通过根节点属性切换主题及窗口状态：

```js
document.documentElement.dataset.theme = 'dark'         // 'light' | 'dark'
document.documentElement.dataset.inactive = 'true'      // 窗口失焦时暂停动画（可选）
```

> 如项目需要整页滚动（例如文档页、营销页），在自有样式里写 `body { overflow: auto }` 即可覆盖（套件在 `@layer reims` 内，未分层的宿主样式天然优先）。

## 3. 预览与截图

使用 Edge 或 Chrome 打开 `demo.html`：

- 左侧栏可在四个页面间切换：对话、模型服务、设置、组件与状态
- 右上角月亮/太阳按钮用于切换深浅色；设置页中的「主题」分段控件同样可切换
- 支持通过 URL 参数直达指定页面：`demo.html?pane=models`、`demo.html?pane=settings&theme=dark`、`demo.html?pane=components`

示例应用 `examples/project-desk.html` 可直接打开，其样式引用路径为 `../styles/reims-ui.css`，修改套件样式后即时生效。

## 4. 设计规范概览

完整规则见 `SKILL.md`，以下为要点：

- **布局骨架**：标题栏 40px → 侧栏 224px（中性灰蓝 `#f0f4fa`）→ 主列画布纯白 `#ffffff`、内容列最大宽度 780px → 状态栏 28px
- **强调色**：仅使用系统蓝 `#007aff`（深色模式下为 `#0a84ff`），用于主按钮、聚焦环、选中态与流式光标
- **语义色**：绿、橙、红仅用于表达状态，不作装饰；状态点同时以形状区分（实心圆、空心圆、半环、菱形）
- **字号**：11 / 12 / 13 / 14 / 15 / 16 / 20 / 24，正文 14px、行高 1.48；中文使用 `ReimsCJK-SC` 进行字重补偿
- **圆角**：控件 6–8px，卡片 12px，对话框 16px，胶囊 999px；不使用 20px 以上的大圆角容器
- **阴影**：按钮与卡片 `0 1px 2px`，浮层 `0 18px 42px`；不使用彩色阴影、发光或玻璃模糊（默认不使用 `backdrop-filter`）
- **动效**：时长 120–240ms、缓动 `cubic-bezier(0.2, 0, 0, 1)`；按压效果 `scale(0.97)`；遵循 `prefers-reduced-motion`
- **密度**：导航项 32px、列表行 40–44px、设置行上下内边距 12px、表格行 34px

## 5. 与上游 Reims-Go 的对应关系

| 套件文件 | 上游来源（`frontend/src/`） | 说明 |
| --- | --- | --- |
| `reims-tokens.css` | `styles/tokens.css` | 保留全部取值；移除 VM 显示器边框与支架相关令牌；拉丁字体优先使用本机 Inter；追加 4 个扩展令牌（`--fs-18`、`--table-row-h`、`--table-head-h`、`--chat-col`）与 1 个补充语义令牌 `--danger-solid`（实心危险底，白字约 5.4:1） |
| `reims-base.css` | `styles/app-shell.css` 顶部 | 保留样式复位、滚动条、焦点环与工具类；拆出关键帧 |
| `reims-shell.css` | `styles/app-shell.css`、`app-panels.css` 状态栏部分 | 移除 VM 屏幕、更新胶囊与关于页相关样式；`.logs`→`.statusbar`、`.logbar`→`.statusbar-row`、`.nav-new-vm-ghost`→`.nav-item.is-ghost` |
| `reims-components.css` | `app-controls.css`、`app-panels.css`、`app-settings.css`、`app-dialogs.css` | 迁移通用组件；末尾新增「数据表格」扩展（上游无表格样式） |
| `reims-ai.css` | — | 本套件原创，全部基于上游令牌实现 |
| `demo.html` | 参照 `Titlebar.tsx`、`Sidebar.tsx` 与上游 README 截图 | 本套件新编写的样张页面，非上游代码 |

## 6. 许可与归属

上游 Reims-Go 采用 **Apache-2.0** 许可证（版权声明：`Copyright 2026 Reims-Go contributors`）。本套件是基于其样式表与设计令牌的衍生素材，分发或用于对外产品时请保留：

- 注明「UI 风格源自 Reims-Go（https://github.com/Nwflower/Reims-Go，Apache-2.0，Copyright 2026 Reims-Go contributors）」
- 随项目保留上游 `LICENSE` 与 `NOTICE.md` 中与前端样式相关的声明（本仓库的 `LICENSE` / `NOTICE.md` 已包含上游版权声明，衍生 CSS 文件头也带有许可与来源注释）

reims-ui-skill 为独立维护的非官方衍生 UI 套件，与 Reims-Go 作者及维护者无隶属关系，也不代表其背书。

## 7. 浏览器支持与字体策略

### 7.1 浏览器基线

| 特性 | 用途 | 最低版本 |
| --- | --- | --- |
| `@layer` + `@import … layer()` | 整包进入 `reims` 层 | Chromium / Electron 99+、Safari 15.4+、Firefox 97+ |
| `:has()` | Toast 图标对齐、分段控件降级判断 | Chromium 105+、Safari 15.4+、Firefox 121+ |
| 容器查询 `@container` | `.list` / `.sgroup-list` 窄容器换行 | Chromium 105+、Safari 16+、Firefox 110+ |
| `color-mix()` | 按钮投影随主题变色 | Chromium 111+、Safari 16.2+、Firefox 113+ |

结论基线：**Chromium / Electron ≥ 111、Safari ≥ 16.2、Firefox ≥ 121**（即 2023 年后的现代内核）。低于该基线时 `@import … layer()` 会被整体忽略，页面将完全无样式，请勿在旧内核（如老旧 WebView2）中使用；`text-autospace` 为渐进增强，不支持的内核仅字间距略紧，不影响布局。

### 7.2 字体策略

套件默认**不内嵌字体**，由 `--font-sans` / `--font-cjk` / `--font-mono` 按 `local()` 顺序选用本机已安装字体：

- 拉丁：Inter → 系统 UI 字体（macOS 为 SF Pro / `-apple-system`，Windows 回退到 Segoe UI）
- 中文：`ReimsCJK-SC`（PingFang SC → HarmonyOS Sans SC → MiSans → Noto Sans SC）→ 微软雅黑等系统默认
- 等宽：JetBrains Mono → SF Mono → Cascadia Code → Consolas

因此**同一套样式在装有 Inter + PingFang 的 macOS 与标准 Windows 上观感会有差异**：Windows 缺少 Inter 与 PingFang，`ReimsCJK-SC` 的字重补偿规则不生效，中文回退到微软雅黑。若需要对内产品跨机一致，可自托管字体，把下面这段写在引入 `reims-ui.css` 之前（或之后的未分层样式里），并确保字体文件已随站点分发（注意 Inter 为 OFL、思源黑体/Noto Sans SC 为 OFL，可商用；PingFang / MiSans 等系统字体不可自行分发）：

```css
@font-face {
  font-family: "Inter";
  src: url("./fonts/InterVariable.woff2") format("woff2");
  font-weight: 100 900; font-display: swap;
}
@font-face {
  font-family: "ReimsCJK-SC";
  src: url("./fonts/NotoSansSC-VF.woff2") format("woff2");
  font-weight: 100 900; font-display: swap;
}
```

## 8. 开发与校验

需要 Node 18+（仅开发校验用，套件本身运行时零依赖）。

```powershell
npm install            # 安装唯一开发依赖 @playwright/test
npm run lint           # 样式规范检查（零依赖脚本，直接 node scripts/lint-css.mjs）
npm test               # 规范检查 + 10 张视觉基线 + 2 条冒烟用例（默认调用本机 Edge）
npm run snapshots      # 有意修改视觉后重新生成基线，逐张核对差异再提交
```

- **规范检查范围**（`scripts/lint-css.mjs`，只读 `styles/*.css`，`reims-tokens.css` 免检字号/字重/颜色/`!important`）：
  1. `font-size` 不允许裸 px，必须用 `--fs-*`；
  2. `font-weight` 不允许裸数字，必须用 `--fw-regular` / `--fw-medium` / `--fw-strong`；
  3. 颜色属性（`color`、`background*`、`border*-color`、`outline-color`、`fill`、`stroke` 等）不允许 `#hex` / `rgb()` / `hsl()` 字面量；
  4. 组件里不允许 `!important`；
  5. 所有 `var(--x)` 必须在 `reims-tokens.css` 有定义。
  确有平台固定值的行，在行尾加注释 `/* lint-ok: 原因 */` 豁免（现存唯一豁免：`.win-btn.close:hover` 的 Windows 关闭按钮红）。
- **视觉回归范围**（`tests/visual.spec.mjs`）：`demo.html` 的 chat 明/暗、models 明、settings 暗、components 明，以及 `examples/project-desk.html` 的项目/详情/任务（暗）/排期/设置（暗）。测试用 `file://` 直接打开页面，并把页面内 `Date` 固定为 2026-12-31，保证"距完成还有 N 天"与甘特图今天线不随真实日期漂移。
- **冒烟用例**（`tests/smoke.spec.mjs`）：`demo.html` 与 `examples/project-desk.html` 加载无脚本错误、`window.ReimsUI` 行为可用、分段控件滑块在初始与路由切换后有宽度、方向键能切换选中项。
- **换机器 / 换浏览器**：`PW_CHANNEL=chrome npm test` 可改用本机 Chrome；基线截图与操作系统、浏览器版本、字体栅格化相关，跨平台时请在目标平台执行 `npm run snapshots` 生成对应基线，或在 CI 中固定同一运行镜像。
- **改了样式之后**：`npm run lint` 必须 0 违规；`npm test` 失败时查看 `test-results/` 里的 `-actual` / `-diff` 图，确认属于预期视觉变化后再 `npm run snapshots`，并同步更新 `CHANGELOG.md` 与受影响的文档。

## 9. 跟进上游 Reims-Go 更新（checklist）

1. 拉取上游 `https://github.com/Nwflower/Reims-Go`，记录新的 anchor commit，与旧 anchor（见文首与 `NOTICE.md`）做 diff：
   `git diff <旧anchor>..<新anchor> -- frontend/src/styles`
2. 按第 5 节映射表把改动分派到 `reims-tokens.css` / `reims-base.css` / `reims-shell.css` / `reims-components.css`；`reims-ai.css` 为原创，无需对照。
3. 令牌取值有变更时，在 `reims-tokens.css` 顶部注释写明"改了什么、为什么、日期"；若涉及对比度，确认仍满足 WCAG AA。
4. 跑 `npm run lint`，再跑 `npm run snapshots` 逐张核对视觉差异，确认无意外回归后 `npm test`。
5. 更新 `README.md` 文首的上游基线 commit、`NOTICE.md` 的 anchor 与日期、`CHANGELOG.md` 的对应条目，一起提交。