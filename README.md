# Reims UI Kit

把 [Nwflower/Reims-Go](https://github.com/Nwflower/Reims-Go) 的界面风格沉淀成一套**可直接引用的 CSS + 硬规则**：换一个项目、换一个 AI 编码助手，只要引同一份 `styles/reims-ui.css` 并遵守同一份 `SKILL.md`，出来的界面就是同一个味道——克制的桌面系统工具，而不是"AI 生成的仪表盘"。

- 上游锚点：`2bc3b2da7cd07a9e2d3b025af9b89fb8ad6940c3`（2026-12-26，Apache-2.0）
- 纯 CSS，无构建依赖、无框架绑定：vanilla / React / Vue / Wails / Electron / Tauri 都能直接用
- 自带浅色 + 深色（`data-theme`）、简体中文专用字形栈、减弱动效 / 高对比度适配
- 附带一套 AI 对话应用扩展件（消息流、代码块、工具调用、输入区）

## 效果预览

### 实战示例：项目台（项目管理网页）

`examples/project-desk.html` 是用本套件搭的一个能直接用的项目管理小应用：原生 JS 单文件（只额外引了一份 `../styles/reims-ui.css`），无框架无构建，数据存在浏览器 `localStorage` 里，刷新不丢。适合对照看外壳、表格、设置行、对话框、菜单、Toast、命令面板怎么组合。

- **项目**：项目清单（客户 / 状态 / 阶段 / 进度 / 负责人 / 计划完成），搜索、状态筛选，新建、编辑、删除
- **项目详情**：项目信息、里程碑（可勾完成）、任务表；阻塞与逾期自动汇总成顶部提示条
- **任务**：跨项目任务清单，按项目与状态筛选，点状态徽标直接切「待办 / 进行中 / 阻塞 / 已完成」
- **排期**：按任务起止日期自动生成甘特图，竖线标记今天，可切「未完成项目 / 全部项目」
- **其他**：`Ctrl+K` 命令面板、浅色 / 深色 / 跟随系统、导出与导入 JSON、窄屏侧栏自动收成图标栏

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

### 套件样张（demo.html）

四个页面都能直接打开看：对话、模型服务、设置、组件与状态。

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

## 1. 目录

| 路径 | 作用 |
| --- | --- |
| `styles/reims-ui.css` | 入口，按顺序 `@import` 其余 5 个文件 |
| `styles/reims-tokens.css` | 设计令牌（颜色 / 字号 / 间距 / 圆角 / 阴影 / 动效 / 布局）。**改风格只改这里** |
| `styles/reims-base.css` | 复位、中文字体栈规则、滚动条、焦点环、通用工具类（`.hstack` `.mono` `.tnum`…） |
| `styles/reims-shell.css` | 应用外壳：`.titlebar` `.sidebar` `.main` `.statusbar` 与导航 |
| `styles/reims-components.css` | 按钮、输入、开关、分段控件、徽标、提示条、列表/设置行、对话框、菜单、Toast、命令面板、数据表格 |
| `styles/reims-ai.css` | AI 应用扩展：`.chat` 会话流、`.codeblock`、`.tool-call`、`.composer` 输入区、空会话 |
| `demo.html` | 可视化样张（对话 / 模型服务 / 设置 / 组件四个页面，可切深浅色） |
| `examples/project-desk.html` | 实战示例「项目台」项目管理网页：单文件应用，只引 `../styles/reims-ui.css` 与原生 JS |
| `preview/` | 截图：`demo.html` 样张 4 张 + 项目台 4 张 |
| `SKILL.md` | 给 AI 编码助手读的设计规范（本机可作为 `reims-ui-style` 技能安装） |
| `LICENSE` / `NOTICE.md` | Apache-2.0 全文与上游 Reims-Go 的署名说明 |

## 2. 三步接入

```powershell
git clone https://gitee.com/oldhome/reims-ui-kit.git   # 或解压 reims-ui-kit.zip
Copy-Item -Recurse .\reims-ui-kit\styles  <你的项目>\src\styles\reims   # 1. 拷样式
```

```html
<!-- 2. 在入口 HTML 或 main.tsx 引入；lang 决定中文字形栈 -->
<!-- <link rel="stylesheet" href="./styles/reims-ui.css"> -->
<html lang="zh-CN" data-theme="light">
```

```html
<!-- 3. 最小外壳骨架 -->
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

切换深浅色只需改根节点属性：

```js
document.documentElement.dataset.theme = 'dark'         // 'light' | 'dark'
document.documentElement.dataset.inactive = 'true'      // 窗口失焦时暂停动画（可选）
```

> 如果项目要整页滚动（文档、营销页），把 `reims-base.css` 里 `body { overflow: hidden }` 覆盖成 `auto` 即可。

## 3. 直接看效果

用 Edge / Chrome 打开 `demo.html`：

- 左侧栏切换四个页面：对话、模型服务、设置、组件与状态
- 右上角月亮/太阳按钮切换深浅色；设置页里的「主题」分段控件也能切
- 支持 URL 直达：`demo.html?pane=models`、`demo.html?pane=settings&theme=dark`、`demo.html?pane=components`

实战示例用同样方式打开 `examples/project-desk.html`（它引用的是 `../styles/reims-ui.css`，改套件样式即刻生效）。

命令行批量截样张（Edge 无头模式，Windows 自带）：

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu `
  --window-size=1440,900 --screenshot="$PWD\preview\chat-light.png" `
  "file:///$($PWD.Path.Replace('\','/'))/demo.html?pane=chat"
```

## 4. 风格速览（完整规则见 `SKILL.md`）

- **骨架**：标题栏 40px → 侧栏 224px（中性灰蓝 `#f0f4fa`）→ 主列画布纯白 `#ffffff`、内容列最大 780px → 状态栏 28px
- **唯一强调色**：系统蓝 `#007aff`（深色 `#0a84ff`）。蓝色只给主按钮、聚焦环、选中态、流式光标
- **语义色**：绿 / 橙 / 红只用于状态，不做装饰；状态点同时用形状区分（实心圆 / 空心 / 半环 / 菱形）
- **字号**：11 / 12 / 13 / 14 / 15 / 16 / 20 / 24，正文 14px 行高 1.48；中文用 `ReimsCJK-SC` 做字重补偿
- **圆角**：控件 6–8px，卡片 12px，对话框 16px，胶囊 999px；不出现 20px+ 的大圆角容器
- **阴影**：按钮/卡片 `0 1px 2px`，浮层 `0 18px 42px`；没有彩色阴影、发光、玻璃模糊（`backdrop-filter` 默认不用）
- **动效**：120–240ms、`cubic-bezier(0.2, 0, 0, 1)`；按压 `scale(0.97)`；遵守 `prefers-reduced-motion`
- **密度**：导航项 32px、列表行 40–44px、设置行 12px 上下内边距、表格行 34px

## 5. 上游对照与改动说明

| 套件文件 | 上游来源（`frontend/src/`） | 处理 |
| --- | --- | --- |
| `reims-tokens.css` | `styles/tokens.css` | 取值全保留；删掉 VM 显示器边框/支架 token；拉丁字体改为优先本机 Inter；末尾追加 3 个扩展令牌 |
| `reims-base.css` | `styles/app-shell.css` 顶部 | 原样保留复位、滚动条、焦点环、工具类；拆出关键帧 |
| `reims-shell.css` | `styles/app-shell.css` + `app-panels.css` 状态栏段 | 去掉 VM 屏幕、更新胶囊、关于页；`.logs`→`.statusbar`、`.logbar`→`.statusbar-row`、`.nav-new-vm-ghost`→`.nav-item.is-ghost` |
| `reims-components.css` | `app-controls.css`、`app-panels.css`、`app-settings.css`、`app-dialogs.css` | 原样搬运通用组件；末尾新增「数据表格」扩展（上游没有表格） |
| `reims-ai.css` | — | 本套件原创，全部使用上游令牌 |
| `demo.html` | 参照 `Titlebar.tsx`、`Sidebar.tsx` 与 README 截图 | 新写的样张，非上游代码 |

几处小修正（不影响观感，只为可复用）：

- `.btn-soft:hover` 改用 `filter: brightness(0.97)`，避免 hover 与默认态同色
- `.seg` 增加无滑块元素时的降级样式（`:has(.seg-thumb)` 缺失时选中项自身加底）
- Electron / Tauri 场景同时写 `-webkit-app-region` 与 `app-region`

## 6. 许可与归属

上游 Reims-Go 采用 **Apache-2.0**。本套件是对其样式表与设计令牌的衍生素材，分发或用于对外产品时请保留：

- 注明「UI 风格源自 Reims-Go（https://github.com/Nwflower/Reims-Go，Apache-2.0）」
- 随项目保留上游 `LICENSE` 与 `NOTICE.md` 中与前端样式相关的声明

`Reims UI Kit` 是社区风格的整理产物，与 Reims-Go 作者无隶属关系。