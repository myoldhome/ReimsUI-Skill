# CHANGELOG

## 0.2.0 — 2026-12-31

首个带版本号与自动化门禁的版本：样式规范从"文档约定"变为可执行检查，视觉基线纳入仓库。

### 新增

- **版本与分发元数据**：新增 `package.json`（`version: 0.2.0`、`style`、`exports`、`files` 白名单与脚本入口），便于按 tag 固定版本、按包名引用 `reims-ui-skill` 与 `reims-ui-skill/styles/*`。
- **样式规范检查**：新增零依赖脚本 `scripts/lint-css.mjs`（`npm run lint`），检查 `styles/` 下全部 CSS：字号禁止裸 px、字重禁止裸数字、颜色属性禁止字面量、组件禁止 `!important`、`var(--x)` 必须已在令牌文件定义；平台固定值可在行尾用 `/* lint-ok: 原因 */` 豁免。
- **视觉回归基线**：新增 `playwright.config.mjs` 与 `tests/visual.spec.mjs`，覆盖 `demo.html` 五个状态与 `examples/project-desk.html` 五个页面共 10 张截图（`tests/__screenshots__/` 入库）；`npm test` = 规范检查 + 截图比对，`npm run snapshots` 更新基线。测试默认调用本机 Edge（`PW_CHANNEL=chrome` 可换 Chrome），固定脚本时钟为 2026-12-31，避免"距完成还有 N 天"与甘特图今天线随日期漂移。
- **层叠可控**：`styles/reims-ui.css` 的全部 `@import` 改为 `layer(reims)`，套件规则整体进入 `@layer reims`；宿主项目未分层的自有样式天然覆盖套件，无需提高选择器优先级或写 `!important`。
- **公共行为参考层**：新增 `examples/behaviors.js`（挂到 `window.ReimsUI`），提供 `moveThumb(seg)`、`syncSegThumbs(root?)` 与 `nextRadioIndex(key, index, count)`；`demo.html` 与 `examples/project-desk.html` 均改为引用它，不再各维护一份滑块定位与方向键取模逻辑。新增 `tests/smoke.spec.mjs` 2 条冒烟用例（页面无脚本错误、滑块生效、方向键切换、路由切换后重算）。
- **图标尺寸档位类**：`styles/reims-base.css` 新增 `.icon-xs`（12px）/ `.icon-sm`（14px）/ `.icon-lg`（22px）叠加档位，默认 `.icon` 16px 不变。
- **文档补充**：README 新增「浏览器支持与字体策略」（含自托管 `@font-face` 示例）、「开发与校验」、「跟进上游更新 checklist」三节。

### 变更

- **项目更名**：项目、介绍与仓库统一更名为 `reims-ui-skill`；GitHub 仓库由 `ReimsUI-Skill` 更名为 `reims-ui-skill`，Gitee 仓库由 `reims-ui-kit` 更名为 `reims-ui-skill`，`SKILL.md` frontmatter 的 `name` 由 `reims-ui-style` 改为 `reims-ui-skill`（技能安装目录名同步调整），README、NOTICE、示例页与样式注释中的名称和克隆地址一并更新。
- **字号与字重收口到令牌**：组件中残留的裸值全部改用令牌——`13.5px → var(--fs-14)`（`.row-title`、`.srow-title`）、`11.5px → var(--fs-12)`（`.badge`、`.menu-group-label`、`.codeblock-lang`、`.composer-hint`）、`12.5px → var(--fs-12)/var(--fs-13)`（`.msg-role`、`.tool-call`）、`10px/11px → var(--fs-11)`（`.cmd-trigger-kbd`、`.nav-section-heading`、`.nav-count-pill`、`.section-count`、`.cmdk-kbd`、`.cmdk-group-title`、`.conv-sub`）；`font-weight: 600/500/400 → var(--fw-strong)/var(--fw-medium)/var(--fw-regular)`。
- **菜单高亮统一为软底**：`.menu-item[data-highlighted]` / `:hover` 由"实心蓝 + 白字"（约 4.0:1）改为 `--accent-soft` + `--accent-soft-text`，与导航选中态、`.cmdk-row` 一致；`.menu-item.danger` 文字改用 `--danger-text`，高亮改用 `--danger-soft`；`.menu-shortcut` 高亮时改为继承颜色 + 75% 不透明度。
- **计数徽标对比度达标**：新增语义令牌 `--danger-solid: #d70015`（明暗同值，白字约 5.4:1），`.badge-error` 由 `--danger` 白字（约 3.4:1）改为 `--danger-solid` 白字。
- **图标尺寸收口到档位类**：`demo.html`（40 处）与 `examples/project-desk.html`（26 处）的全部内联图标尺寸改用档位类，尺寸从 11/12/13/14/15/16/22 归并为 12/14/16/22 四档，并同步重新生成 10 张视觉基线。
- `SKILL.md` 同步更新：令牌表补 `--danger-solid`，禁止清单注明可用 `npm run lint` 校验与 `lint-ok` 豁免写法，自查清单第 4 条覆盖徽标与菜单高亮，新增第 9 条"改动样式后跑过 `npm run lint` 与 `npm test`"，资产表补 `package.json`、`scripts/`、`tests/`。

### 修复

- **技能路径对齐**：`SKILL.md` 资产表改为仓库实际路径（`styles/`、`demo.html`、`examples/project-desk.html`），移除对 `reference/` 与作者本地目录 `reims-ui-kit/` 的引用；README 新增「作为 AI 编码技能（Skill）安装」步骤。
- **容器查询生效**：`styles/reims-components.css` 的 `@container (max-width: 520px)` 补齐查询容器（`.list`、`.sgroup-list { container-type: inline-size }`），窄容器下设置行/列表行文字与控件恢复换行。
- **焦点环不再改圆角**：`styles/reims-base.css` 的 `:focus-visible` 只加 `box-shadow`，不再用 `border-radius: var(--r-md)` 覆盖胶囊徽标、分段按钮等元素自身圆角。
- **demo.html 分段控件滑块**：切到模型服务/设置/组件页后重新计算 `.seg-thumb` 位置，首次进入不再出现滑块宽度为 0 的不可见状态；`?pane=` 与 `?theme=` 参数改为白名单校验。
- **减少动效覆盖完整**：`prefers-reduced-motion: reduce` 下除 `--dur-*` 归零外，统一压制硬编码时长与无限动画（spin、shimmer、流式光标等）。
- **对比度**：浅色 `--warn-text` `#a86200 → #965600`、`--ok-text` `#188c2c → #147426`，在 `--warn-soft` / `--ok-soft` 软底上达到 WCAG AA 4.5:1。
- **许可与归属**：`NOTICE.md` 补上游版权声明 `Copyright 2026 Reims-Go contributors`（Apache-2.0 §4(c)）；各衍生 CSS 文件头补充许可与来源注释；README 顶部增加非官方衍生与命名说明。
- **文档与实现一致**：`SKILL.md` 移除不存在的 `tone="danger"` 属性、修正 `--sp-*`/`--r-*` 令牌表、明确 `.seg` 的 `radiogroup` 角色与方向键约定、补充 `.table-scroll` 吸顶表头前提、修正禁令中关于硬编码与彩色阴影的例外说明；新增 `--fs-18` 令牌替代页标题裸值 18px。
- **表格吸顶与触屏操作**：`.table-scroll` 使用 `overflow: auto` 并注明吸顶需设置 `max-height`；`reims-ai.css` 在无 hover 设备上常显 `.msg-actions`。
- **按钮阴影随主题**：`.btn-primary` / `.btn-danger` 投影改用 `color-mix` 跟随 `--accent` / `--danger`，深色模式不再残留浅色光晕；开关旋钮、徽标文字等改用令牌。
- **project-desk 示例**：导入 JSON 的 `id` / `projectId` 做白名单清洗并转义甘特图日期提示；对话框新增焦点圈闭与关闭后焦点归还；删除项目不再重复渲染；分段控件补 `radiogroup` 角色与方向键切换；页头注释修正为实际引入方式。
- 新增 `CHANGELOG.md`、`.gitignore`。
