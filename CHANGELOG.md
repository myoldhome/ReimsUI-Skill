# CHANGELOG

## 未发布

### 变更

- **项目更名**：项目、介绍与仓库统一更名为 `reims-ui-skill`；GitHub 仓库由 `ReimsUI-Skill` 更名为 `reims-ui-skill`，Gitee 仓库由 `reims-ui-kit` 更名为 `reims-ui-skill`，`SKILL.md` frontmatter 的 `name` 由 `reims-ui-style` 改为 `reims-ui-skill`（技能安装目录名同步调整），README、NOTICE、示例页与样式注释中的名称和克隆地址一并更新。

## 2026-12-31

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
- **project-desk 示例**：导入 JSON 的 `id` / `projectId` 做白名单清洗并转义甘特图日期提示；对话框新增焦点圈闭与关闭后焦点归还；删除项目不再重复渲染；分段控件补 `radiogroup` 角色与方向键切换。

### 变更

- `styles/reims-tokens.css` 新增扩展令牌 `--fs-18: 18px`，`styles/reims-shell.css` 与 `styles/reims-ai.css` 的 18px 标题改用该令牌。
- 新增 `CHANGELOG.md`、`.gitignore`。
