# reims-ui-skill

reims-ui-skill 是一套面向桌面端与 Web 应用的纯 CSS 界面套件与 AI 编码技能。其样式体系与设计令牌源自 [Nwflower/Reims-Go](https://github.com/Nwflower/Reims-Go)，将上游的界面风格整理为可直接引用的样式文件与设计规范：在不同项目、不同 AI 编码助手中引入同一份 `styles/reims-ui.css` 并遵循同一份 `SKILL.md`，即可得到一致、克制的系统工具风格界面。

> 命名说明：项目、GitHub 仓库与 Gitee 镜像统一命名为 **reims-ui-skill**（[GitHub](https://github.com/myoldhome/reims-ui-skill) / [Gitee](https://gitee.com/oldhome/reims-ui-skill)），作为 AI 技能安装时的目录名同样为 `reims-ui-skill`（与 `SKILL.md` frontmatter 的 `name` 一致）。本项目是独立维护的非官方衍生套件，与 Reims-Go 作者及维护者无隶属关系。

- 上游基线：`2bc3b2da7cd07a9e2d3b025af9b89fb8ad6940c3`（2026-12-26，Apache-2.0）
- 纯 CSS 实现，无构建步骤、无框架绑定，适用于原生 HTML、React、Vue、Wails、Electron、Tauri 等
- 内置浅色与深色主题（`data-theme`）、简体中文字形栈，并适配减弱动效与高对比度模式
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
| `styles/reims-ui.css` | 样式入口，按顺序 `@import` 其余 5 个文件 |
| `styles/reims-tokens.css` | 设计令牌（颜色、字号、间距、圆角、阴影、动效、布局），调整整体风格只需修改此文件；含扩展令牌 `--fs-18`、`--table-row-h`、`--table-head-h`、`--chat-col` |
| `styles/reims-base.css` | 样式复位、中文字体栈规则、滚动条、焦点环及通用工具类（`.hstack`、`.mono`、`.tnum` 等） |
| `styles/reims-shell.css` | 应用外壳：`.titlebar`、`.sidebar`、`.main`、`.statusbar` 与导航 |
| `styles/reims-components.css` | 按钮、输入框、开关、分段控件、徽标、提示条、列表与设置行、对话框、菜单、Toast、命令面板、数据表格 |
| `styles/reims-ai.css` | AI 应用扩展：`.chat` 会话流、`.codeblock`、`.tool-call`、`.composer` 输入区、空会话 |
| `demo.html` | 组件样张，包含对话、模型服务、设置、组件与状态四个页面，支持深浅色切换 |
| `examples/project-desk.html` | 示例应用「项目台」，单文件项目管理页面，仅引入 `../styles/reims-ui.css` 与原生 JavaScript |
| `preview/` | 预览截图：`demo.html` 样张 4 张、项目台 4 张 |
| `SKILL.md` | 设计规范文档（AI 技能入口，frontmatter `name: reims-ui-skill`），供 AI 编码助手或开发者参考 |
| `LICENSE` / `NOTICE.md` | Apache-2.0 许可证全文及上游 Reims-Go 的版权与署名说明 |
| `CHANGELOG.md` | 版本修复与变更记录 |

## 2. 快速开始

### 2.1 获取与引入样式

```powershell
# Gitee：https://gitee.com/oldhome/reims-ui-skill.git
# GitHub：https://github.com/myoldhome/reims-ui-skill.git
git clone https://gitee.com/oldhome/reims-ui-skill.git
Copy-Item -Recurse .\reims-ui-skill\styles  <你的项目>\src\styles\reims
```

```html
<!-- 在入口 HTML 或 main.tsx 中引入；lang 决定中文字形栈 -->
<!-- <link rel="stylesheet" href="./styles/reims-ui.css"> -->
<html lang="zh-CN" data-theme="light">
```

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

> 如项目需要整页滚动（例如文档页、营销页），将 `reims-base.css` 中的 `body { overflow: hidden }` 覆盖为 `auto` 即可。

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
| `reims-tokens.css` | `styles/tokens.css` | 保留全部取值；移除 VM 显示器边框与支架相关令牌；拉丁字体优先使用本机 Inter；末尾追加 3 个扩展令牌 |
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