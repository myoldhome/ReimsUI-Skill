---
name: reims-ui-skill
description: 以 Reims-Go 视觉体系设计、改版或审查界面时使用——桌面端工具、AI 对话应用、管理后台、客户端、设置页、数据列表页都适用。提供可直接引用的设计令牌与组件 CSS（浅/深色、标题栏/侧栏/状态栏、按钮/表单/列表/表格/对话框/Toast、AI 对话布局），以及必须遵守的红线、组件配方与交付前验收清单；用来避免渐变 Hero、假 KPI、多色标签、满屏大圆角卡片等"AI 味"界面。
---

# Reims UI 风格规范（给编码助手）

一套"成熟桌面系统工具"的界面语言：平台化外壳、中性灰白画布、单一系统蓝、4px 栅格、克制的圆角与阴影、中文独立字体栈。
来源是 [Nwflower/Reims-Go](https://github.com/Nwflower/Reims-Go) 的 `frontend/src/styles/*`（锚点 `2bc3b2d`，Apache-2.0），本技能把它的令牌和组件整理成了可直接复制的资产。

## 1. 资产在哪

本技能目录即套件仓库根目录（GitHub `myoldhome/reims-ui-skill` / Gitee `oldhome/reims-ui-skill`，安装后的技能目录名建议用 `reims-ui-skill`，与 frontmatter 的 `name` 一致）：

| 文件 | 用途 |
| --- | --- |
| `styles/reims-ui.css` | 入口，`<link>` 或 `import` 这一个即可；全部规则位于 `@layer reims` |
| `styles/reims-tokens.css` | 全部设计令牌（浅/深色）。改风格只改这里 |
| `styles/reims-base.css` | 复位、中文字形规则、滚动条、焦点环、工具类 |
| `styles/reims-shell.css` | `.app-shell` `.titlebar` `.sidebar` `.main` `.scroll` `.page` `.statusbar` |
| `styles/reims-components.css` | `.btn` `.input` `.switch` `.seg` `.badge` `.notice` `.list` `.row` `.sgroup` `.srow` `.dialog` `.menu` `.toast` `.table` … |
| `styles/reims-ai.css` | `.chat` `.msg` `.codeblock` `.tool-call` `.composer` 等 AI 对话扩展件 |
| `demo.html` | 可运行样张（4 个页面 + 深浅色），也是视觉验收的对照基准 |
| `examples/project-desk.html` | 基于本套件的完整示例应用「项目台」（项目管理：列表 / 详情 / 任务 / 甘特排期 / 设置） |
| `examples/behaviors.js` | 示例页共用行为参考（`.seg` 滑块定位、radiogroup 方向键），非套件运行时 |
| `scripts/lint-css.mjs` | 样式规范检查（`npm run lint`），`styles/` 改动的门禁 |
| `tests/visual.spec.mjs`、`tests/smoke.spec.mjs` | 视觉回归（10 张截图基线）与 2 条页面冒烟用例（`npm test`） |
| `package.json` | 版本号（当前 0.2.0）与脚本入口 |

接入步骤：把 `styles/` 拷进项目 → `<link rel="stylesheet" href="…/reims-ui.css">` → `<html lang="zh-CN" data-theme="light">`。
套件规则都在 `@layer reims` 中：项目自有（未分层）样式天然覆盖套件，无需 `!important`，也不要删掉入口里 `@import … layer(reims)`。浏览器基线为 Chromium / Electron ≥ 111、Safari ≥ 16.2、Firefox ≥ 121（依赖 `@layer`、`:has()`、容器查询、`color-mix()`）。
**项目里已有自己的样式体系时**：不要重写令牌值，按第 3 节的令牌表把颜色/字号/圆角映射过去，再按第 5 节搬到对应组件。

## 2. 五条最高优先级规则（冲突时以此为准）

1. **界面围绕真实对象、状态和操作组织**：标题写对象名（"macos-tahoe"、"模型服务"），操作写动词（启动、检测延迟、导出会话），状态写事实（已启用、未连接、412 ms）。不写欢迎语、时令问候、激励文案。
2. **一个强调色**：只有 `--accent`（浅 `#007aff` / 深 `#0a84ff`）。蓝只出现在：主按钮、焦点环、当前选中项、流式光标、链接。其余一律走灰阶 + 语义色。
3. **画布是纯色**：主画布 `#ffffff`（深 `#1d1e24`），侧栏 `#f0f4fa`（深 `#17181d`），卡片/列表 `#f7f8fa`（深 `#23242b`）。不铺渐变、不加纹理、不叠玻璃模糊。
4. **克制几何**：控件圆角 6–8px，卡片/列表 12px，对话框 16px，胶囊 999px。阴影只允许令牌里那三档。不出现 20px+ 的大圆角容器、发光阴影、彩色投影。
5. **默认就是浅色**：一套样式同时吃 `data-theme="light" | "dark"`，深色不是简单反相——表面层级、语义色、阴影都已在令牌里定义好，直接用变量，不要另写 `@media (prefers-color-scheme)` 分支改色。

## 3. 令牌速查（完整值见 `reims-tokens.css`）

| 类别 | 令牌 | 说明 |
| --- | --- | --- |
| 字体 | `--font-sans` `--font-cjk` `--font-mono` | 拉丁 Inter/system，中文 `ReimsCJK-SC` 字重补偿（仅 `:lang(zh-CN)` 挂载） |
| 字号 | `--fs-11/12/13/14/15/16/18/20/24` | 正文 14，辅助 12–13，页标题 18（`--fs-18`，扩展令牌），对话框标题 16 |
| 字重 | `--fw-regular:450` `--fw-medium:540` `--fw-strong:640` | 可变字重；不要用 700 当标题 |
| 行高 | `--body-lh:1.48` | 正文段落（AI 回复正文用 1.62） |
| 间距 | `--sp-1/2/3/4/5/6/8` = 4/8/12/16/20/24/32px | 只用 4 的倍数；没有 `--sp-7` |
| 圆角 | `--r-sm:6px` `--r-md:8px` `--r-lg:12px` `--r-xl:16px` | 控件 6–8，卡片 12，对话框 16 |
| 表面 | `--surface-canvas` `--surface-sidebar` `--surface-1` `--surface-card-elevated` `--surface-2` `--surface-chrome` `--surface-statusbar` `--surface-input` `--surface-hover` `--surface-active` | 不要写死 `#fff`/`#f5f5f5` |
| 描边 | `--border` `--border-strong` | 普通分隔与控件描边 |
| 文本 | `--text` `--text-2` `--text-3` `--text-code` | 正文 / 次要 / 占位与辅助 / 代码 |
| 强调 | `--accent` `--accent-hover` `--accent-soft` `--accent-soft-text` `--focus-ring` | 软底强调（选中导航、徽标）用 `--accent-soft` + `--accent-soft-text` |
| 语义 | `--status-running/busy/error/idle`、`--ok-soft/--ok-text`、`--warn-soft/--warn-text`、`--danger` `--danger-soft` `--danger-border` `--danger-text` `--danger-solid`、`--notice-soft` `--notice-border` | 只用于状态与提示条；`--danger-solid` 是实心危险底（`.badge-error`），白字约 5.4:1，明暗同值 |
| 阴影 | `--shadow-btn` `--shadow-card` `--shadow-overlay` `--highlight-top` | 三档，够用 |
| 动效 | `--ease-out` `--ease-spring` `--dur-press:80ms` `--dur-fast:120ms` `--dur:160ms` `--dur-modal:200ms` | 过渡只写这些组合 |
| 布局 | `--titlebar-h:40px` `--sidebar-w:224px` `--page-max:780px` `--logbar-h:28px` | 扩展：`--fs-18:18px` `--table-row-h:34px` `--table-head-h:32px` `--chat-col:760px` |

## 4. 版式骨架（照抄）

```html
<div class="app-shell">
  <header class="titlebar">
    <div class="titlebar-left-zone">
      <button class="titlebar-icon" aria-label="折叠侧栏">…</button>
      <span class="titlebar-sep"></span>
      <span class="brand"><svg class="brand-mark">…</svg>产品名</span>
    </div>
    <div class="titlebar-center-zone">
      <button class="cmd-trigger"><span class="cmd-trigger-left">…搜索或跳转</span><kbd class="cmd-trigger-kbd">Ctrl K</kbd></button>
    </div>
    <div class="titlebar-right">
      <button class="theme-toggle" aria-label="切换深浅色">…</button>
      <div class="win-controls">…<button class="win-btn close">…</button></div>
    </div>
  </header>

  <div class="workspace">
    <div class="sidebar-wrap"><aside class="sidebar">
      <div class="sidebar-head"><span>工作区</span><button class="icon-btn sm">＋</button></div>
      <nav class="nav">
        <div class="nav-group nav-scroll">
          <div class="nav-section-heading">功能</div>
          <button class="nav-item" aria-current="page"><span class="nav-icon-slot">…</span><span class="nav-label">对话</span></button>
        </div>
        <div class="nav-spacer"></div>
        <div class="nav-group nav-footer-group">
          <button class="nav-item"><span class="nav-icon-slot">…</span><span class="nav-label">设置</span></button>
        </div>
      </nav>
    </aside></div>

    <main class="main">
      <div class="scroll"><div class="page">
        <div class="page-head">
          <div class="page-title"><h1>页面标题</h1></div>
          <div class="actions"><button class="btn">次要</button><button class="btn btn-primary">主要</button></div>
        </div>
        <!-- section / sgroup / list / table-wrap -->
      </div></div>
    </main>
  </div>

  <footer class="statusbar"><div class="statusbar-row">
    <div class="statusbar-metrics">
      <span class="status-metric"><span class="status-label">标签</span><span class="status-value">值</span>
        <span class="status-mini-bar"><span class="status-mini-fill" style="transform:scaleX(.2)"></span></span></span>
      <span class="status-metric"><span class="status-label">延迟</span><span class="status-value">412 ms</span></span>
    </div>
    <span class="spacer"></span>
    <button class="bar-toggle-btn">日志</button>
  </div></footer>
</div>
```

页面内部只用三种容器，按内容选：

- 分节：`.section` > `.section-title` + 内容（页面级的块，间距 16px）
- 设置：`.sgroup` > `.sgroup-title` + `.sgroup-list` > `.srow`（行内左侧 `.srow-text`，右侧 `.srow-ctrl`，分隔线由 `.srow + .srow::before` 自动画，内缩 16px）
- 展示/关于：`.list` > `.row`（`.row-main` + `.row-right`）

## 5. 组件配方

- **按钮**：`.btn`（次要/默认描边）、`.btn.btn-primary`（一屏一个主操作）、`.btn.btn-danger`、`.btn.btn-ghost`、`.btn.btn-soft`、`.btn.btn-danger-outline`、`.btn.btn-sm`；纯图标用 `.icon-btn`（必须带 `aria-label`），小号 `.icon-btn.sm`。
- **徽标**：`.badge` + `.badge-accent/ok/warn/danger/error`；软底徽标均配 `--*-text` 语义色，`.badge-error` 为实心 `--danger-solid` 白字（约 5.4:1）；需要圆点时内嵌 `<span class="badge-dot"></span>`；图标块用 `.tile-badge.is-sky|indigo|amber|slate|violet`。
- **状态形状**：`.status.status-running|stopped|busy|suspended|warn|broken`（形状+颜色双重区分，色弱可辨）。
- **开关**：`<label class="switch"><input type="checkbox"><span class="slider"></span></label>`。
- **分段控件**：`.seg[role=radiogroup][aria-label]` > `.seg-thumb` + `button[role=radio][aria-checked]`；`aria-checked="true"` 为选中；滑块位置用 JS 写 `transform/width`（参考 `examples/behaviors.js` 的 `ReimsUI.moveThumb` / `syncSegThumbs`，切换显示容器后要重新调用一次），没有滑块元素时样式自动降级。键盘左右/上下方向键切换并聚焦下一项（示例里有参考实现）。
- **输入**：`.field` > `.field-label` + `.input`/`.select`/`.textarea` + `.hint`（错误加 `.hint.error`）；等宽输入加 `.mono`。
- **提示条**：`.notice` + `.notice-info|warn|ok|error`，内部 `.notice-main` > `.notice-icon` + `.notice-text`（`.notice-title` + `.notice-sub`）。
- **表格**：`.table-wrap` > `.table-scroll` > `table.table`，末列 `.actions-cell`，数字列 `th.num/td.num`，主标识列 `td.primary`，选中行 `tr[data-selected]`；上方配 `.table-toolbar`（`.search-box` + `.seg`），下方 `.table-foot`。表头 `th` 已设 `position:sticky`，要吸顶需给 `.table-scroll` 设置 `max-height`（它同时是横向滚动容器）。
- **对话框**：`.overlay` + `.dialog`（`sm=420 / md=480 / 默认 720px`）> `.dialog-head`（`.dialog-title` `.dialog-desc` + `.icon-btn.sm` 关闭）> `.dialog-body` > `.dialog-foot`。破坏性确认按钮用 `.btn.btn-danger`（没有额外的 tone 属性；`role="alertdialog"` 用于确认框）。
- **菜单**：`.menu` > `.menu-group-label` / `.menu-item`（可加 `.menu-shortcut`、`data-highlighted`、`.danger`）/ `.menu-sep`；高亮/悬停为软底 `--accent-soft` + `--accent-soft-text`（`.danger` 项为 `--danger-soft` + `--danger-text`），不要改成实心色底白字。
- **Toast**：`.toast-viewport` > `.toast.ok|warning|error` > `.toast-main-row` > `.toast-text`（`.toast-title` + `.toast-desc`），操作按钮 `.toast-action-btn`。
- **命令面板**：`.dialog.cmdk-dialog` > `.cmdk-search-bar` + `.cmdk-list` > `.cmdk-group` > `.cmdk-row`。
- **图标**：lucide 线性图标，描边 1.75（`.icon` 类已内置），颜色继承 `currentColor`；尺寸用档位类叠加：`.icon-xs`（12px，行内/极小关闭）、`.icon-sm`（14px，按钮与菜单）、默认 `.icon`（16px，提示条与空态小图）、`.icon-lg`（22px，空态大图），不要写内联 `style="width:…"`。

## 6. AI 对话应用配方（`reims-ai.css`）

```html
<section class="chat">
  <header class="chat-head">
    <div class="chat-head-title"><h1>会话标题</h1><span class="badge badge-accent">模型名</span></div>
    <div class="chat-head-meta hstack"><span class="badge badge-ok"><span class="badge-dot"></span>在线</span></div>
  </header>
  <div class="chat-scroll"><div class="chat-thread">
    <article class="msg is-user">…<div class="msg-body"><p>…</p></div></article>
    <article class="msg is-assistant">
      <header class="msg-head"><span class="msg-role">助手</span><span class="msg-time">14:20</span>
        <span class="msg-actions"><button class="icon-btn sm">…</button></span></header>
      <div class="msg-body">
        <details class="reasoning"><summary>已思考 3 秒</summary><div class="reasoning-body">…</div></details>
        <p>正文，行内 <code>code</code>…</p>
        <div class="codeblock"><div class="codeblock-head"><span class="codeblock-lang">ts</span><button class="icon-btn sm">…</button></div><pre><code>…</code></pre></div>
        <details class="tool-call" open><summary><span class="status status-running"></span><span class="tool-call-name">运行测试</span><span class="tool-call-args">…</span><span class="tool-call-dur">1.8 s</span></summary><div class="tool-call-body">…</div></details>
        <div class="stream-status">…正在生成 · 42 tok/s</div>
      </div>
    </article>
  </div></div>
  <div class="composer-wrap"><form class="composer">
    <div class="composer-box">
      <div class="composer-attachments"><span class="attachment-chip">…</span></div>
      <textarea class="composer-input" rows="1" placeholder="给助手发消息"></textarea>
      <div class="composer-row">
        <button class="icon-btn sm" aria-label="添加附件">…</button>
        <button class="popup-btn"><span class="popup-value">deepseek-v4</span>…</button>
        <button class="btn btn-primary composer-send" aria-label="发送">…</button>
      </div>
    </div>
    <p class="composer-hint">内容由 AI 生成，请核对重要信息</p>
  </form></div>
</section>
```

约定：用户消息是右对齐浅灰面片（`--surface-1`，不用高饱和蓝气泡）；助手回复直接落在画布上；思考过程用 `<details class="reasoning">`，工具调用用 `<details class="tool-call">` 并带状态形状与耗时；流式时末尾放 `<span class="stream-caret"></span>` 并在下方显示 `.stream-status`；空会话用 `.chat-empty` + `.chat-suggestions`（3 条真实可点的示例指令，不放插画）。

## 7. 禁止清单（出现即判不合格）

- ❌ 渐变 Hero / 紫色蓝紫渐变背景 / 光晕、点阵、网格装饰
- ❌ 假 KPI 卡片、假趋势图、假活动流、"较上周 +12%"之类编造数字
- ❌ 多色装饰标签、彩虹色图标墙、emoji 当图标
- ❌ 满屏 20px+ 大圆角卡片、玻璃拟态 `backdrop-filter`、装饰性彩色/发光阴影（主按钮/危险按钮自带的同色微投影属组件配方，不要扩散到别处）
- ❌ 欢迎语、"早上好，今天想做什么？"、时令问候
- ❌ 一个区域放两个及以上 `.btn-primary`
- ❌ 硬编码颜色（`#fff`、`#333`、`rgb(...)`）或硬编码 13.5px 之类的零散字号、裸数字字重——只能用 `--fs-*` / `--fw-*` / 语义色令牌；`npm run lint` 会拦截这类写法（例外仅限令牌文件本身，以及平台固定值所在行用 `/* lint-ok: 原因 */` 豁免，如 `reims-shell.css` 的 Windows 关闭按钮悬停色）
- ❌ 给中文句子加斜体（`:is(:lang(zh)) em, i` 已改为中等字重，别再覆盖回去）
- ❌ 用原生 `<select>` 做弹出菜单的视觉替代（统一 `.popup-btn` + `.menu`；表单里的 `<select class="select">` 可用）

## 8. 交付前自查清单

1. 空画布上打开，第一眼看到的是"对象 + 状态 + 操作"，不是宣传语。
2. 全页高饱和色只剩系统蓝（主操作/选中/焦点），其余是灰阶 + 语义状态。
3. 圆角最大不超过 16px（胶囊除外）；阴影只有按钮/卡片/浮层三档。
4. 切到深色（`data-theme="dark"`）后没有刺眼白块、没有对比度不足的灰字；浅色徽标的 `--ok-text/--warn-text/--danger-text` 与 `.badge-error`（`--danger-solid` 白字约 5.4:1）已在对应底色上达到 WCAG AA 4.5:1；菜单高亮、导航选中项统一用软底（`--accent-soft`/`--danger-soft`），不要用白字压实色蓝或实色红；`.btn-primary`/`.btn-danger` 白字沿用上游 Apple 系统色（约 3.5–4.0:1，属大号/强调按钮取值，正文小字不要用白字压在这两个底色上）。
5. 键盘 Tab 走一遍：每个可聚焦控件出现 3px 蓝色焦点环（只加环、不改元素圆角）；图标按钮有 `aria-label`。
6. 窄到 1040px 侧栏自动收成 56px 图标栏；768px 以下内容边距收到 16px；`.list` / `.sgroup-list` 容器宽度 ≤ 520px 时行内文字与右侧控件自动换行（容器查询）。
7. 系统开启"减少动态效果"时过渡与动画时长归零（含 spin / shimmer / 光标闪烁等硬编码动画）。
8. 和 `demo.html` 并排看：字体气质、行高、间距节奏一致，没有"更圆、更艳、更空"的漂移；表格数据用 `examples/project-desk.html` 对照。
9. 改过 `styles/`、`demo.html` 或示例页后跑过 `npm run lint`（0 违规）与 `npm test`（12 条用例：10 张视觉基线 + 2 条冒烟全过）；有意改视觉则 `npm run snapshots` 后逐张核对差异。

## 9. 扩展规则

- 新颜色 / 新尺寸先加到 `reims-tokens.css`（浅色与 `[data-theme="dark"]` 两处都加），组件里只引用变量；加完跑 `npm run lint` 确认没有未定义令牌与硬编码。
- 新组件放 `reims-components.css`（通用）或 `reims-ai.css`（AI 专属），命名与现有 `.block-element` / `.is-state` / `[data-state]` 保持一致。
- 改动上游来源的令牌值时，在 `reims-tokens.css` 顶部注释里记录原因与日期，方便日后对照 Reims-Go 升级。