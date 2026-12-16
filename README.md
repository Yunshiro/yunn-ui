# Yunn UI

**Precision Monochrome Grid · Vercel Geist Light · Design Collection #11**

一套为 AI Agent 设计的纯 HTML / CSS UI 组件设计库。零构建、零运行时依赖、零框架约束——**72 个组件、12 个 HTML 页面、98 个线性图标、0 个依赖**。设计语言完全来自 [`DESIGN.md`](./DESIGN.md)：纯白画布、6 级校准中性灰、1px 十字准星发丝网格、紧致负字距排印与墨色实心主操作。

- **入口：** [`index.html`](./index.html)（直接用浏览器打开即可，无需服务器）
- **机器可读目录：** [`manifest.json`](./manifest.json)（页面、组件锚点、Token、data-* 行为与设计约束）
- **设计规范原文：** [`DESIGN.md`](./DESIGN.md)
- **核心资产：** `assets/yunn.css` · `assets/yunn.js` · `assets/sprite.js` · `assets/sprite.svg` · `assets/fonts/`

---

## 1. 目录结构

```text
yunn-ui/
├── DESIGN.md                    # 原始设计规范（唯一设计真理来源）
├── README.md
├── manifest.json                # 机器可读的页面 / 组件 / Token / API 清单
├── index.html                   # 总览：设计宣言、组件地图、Agent 使用说明
├── foundations.html             # 基础：Color / Typography / Spacing / Radius & Border / Elevation / Motion / Icons / Grid & Rails
├── components/
│   ├── actions.html             # 6 个：Button, Icon Button, Button Group, Split Button, Copy Button, Link
│   ├── forms.html               # 15 个：Input … Form Layout
│   ├── data-display.html        # 15 个：Avatar … Chart
│   ├── navigation.html          # 11 个：Navbar … Footer
│   ├── feedback.html            # 10 个：Alert … Result
│   ├── composites.html          # 7 个：Accordion, Command Palette, Calendar, Combobox, Transfer, Sortable List, Tree
│   └── layout.html              # 8 个：Rails, Section Header, Grid & Bento, Stack & Cluster, Card, Divider, App Shell, Page Header
├── patterns/
│   ├── marketing.html           # 7 个营销区块：Hero, Logo Cloud, Features, Metrics, Pricing, FAQ, CTA
│   ├── dashboard.html           # 完整仪表盘组合：App Shell + KPI + Chart + Table + Timeline
│   └── templates.html           # 4 个页面模板：Sign In, Settings, Docs Article, Error 404
└── assets/
    ├── yunn.css                 # 设计 Token + 全部组件样式（产品页面只需这一份 CSS）
    ├── yunn.js                  # data-* 渐进增强交互（原生 JS，无依赖）
    ├── sprite.js / sprite.svg   # 98 个 SVG symbol 图标（片段与独立文件）
    ├── fonts/                   # Geist / Geist Mono / Noto Sans SC 子集（本地 woff2）
    ├── docs.css                 # 仅文档站外壳使用（产品页面不需要）
    └── docs.js                  # 仅文档站外壳使用（侧栏、源码复制、全局面板）
```

---

## 2. 快速开始

产品页面只需要三份资产（都在 `assets/`）：

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="assets/yunn.css">
</head>
<body>
  <main class="rails">
    <section class="rail-section">
      <p class="eyebrow">Design Collection · #11</p>
      <h1>Precision, distilled.</h1>
      <p class="lede">纯白画布、1px 发丝线与负字距无衬线排印。</p>
      <div class="cluster" style="margin-top: 24px">
        <button class="btn btn-primary" type="button">Deploy</button>
        <button class="btn btn-secondary" type="button">Documentation</button>
      </div>
    </section>
  </main>

  <!-- 需要图标与交互组件（对话框、下拉、Toast、日历…）时再加上 -->
  <script src="assets/sprite.js"></script>
  <script src="assets/yunn.js"></script>
</body>
</html>
```

| 资产 | 何时需要 |
| :--- | :--- |
| `assets/yunn.css` | 永远需要。内含 `@font-face`，字体相对路径为 `./fonts/…` |
| `assets/sprite.js` | 使用 `<svg class="icon"><use href="#i-name"/></svg>` 时需要（自动注入 98 个 symbol；也可把 `assets/sprite.svg` 内联到页面） |
| `assets/yunn.js` | 使用任意 `data-*` 交互组件时需要；纯展示组件不需要 |

> 直接双击任意 HTML 文件即可浏览；也可以 `python -m http.server 8080` 或 `npx serve .` 启动本地静态服务。

---

## 3. 给 Agent 的使用方式

1. **定位组件**：读取 `manifest.json`，找到 `pages[].components[]` 中的 `id` / `anchor`（例如 `forms` → `#input`），或直接看 `index.html` 的组件地图。
2. **读取源码**：每个页面中的 `<article class="specimen" id="…" data-component="…">` 里，`.specimen-demo` 内部的 HTML 就是该组件的**实时源码**。也可以点击组件右上角的 `HTML` 查看格式化后的源码，点击 `Copy` 复制。
3. **组合页面**：只使用 `assets/yunn.css` 中的类与 `:root` Token。页面骨架优先用 `.rails > .rail-section`（营销 / 落地页）或 `.app-shell`（后台 / 控制台）。
4. **不要发明样式**：不要引入新颜色、新阴影、新字体或新圆角；需要变体时优先组合已有类（`.badge`、`.stack.gap-4`、`.grid-lines`…）。
5. **交互即属性**：所有行为通过 `data-*` 属性声明（见下表），不要为同一行为另写脚本。
6. **保留可访问性**：图标按钮必须有 `aria-label`，弹层用原生 `<dialog>` + `data-dialog-open`，当前页用 `aria-current="page"`，表单控件必须有 `<label for>`。

每个组件的 `When / Avoid` 提示直接写在页面里（`.specimen-notes`），是复制粘贴时最短的使用守则。

---

## 4. 组件目录（72 个）

| 集合 | 页面 | 数量 | 组件 |
| :--- | :--- | ---: | :--- |
| Actions | `components/actions.html` | 6 | Button · Icon Button · Button Group · Split Button · Copy Button · Link |
| Forms | `components/forms.html` | 15 | Input · Input Group · Textarea · Select · Checkbox · Radio · Switch · Slider · Number Input · Search Input · Password Input · OTP Input · File Upload · Date Input · Form Layout |
| Data Display | `components/data-display.html` | 15 | Avatar · Badge · Tag · Status · Kbd · Table · Description List · Stat · Progress · Skeleton · Empty State · Timeline · Code Block · Carousel · Chart |
| Navigation | `components/navigation.html` | 11 | Navbar · Sidebar Nav · Tabs · Segmented Control · Breadcrumb · Pagination · Steps · Dropdown Menu · Toolbar · Table of Contents · Footer |
| Feedback | `components/feedback.html` | 10 | Alert · Banner · Toast · Dialog · Confirm Dialog · Drawer · Popover · Tooltip · Loading · Result |
| Composites | `components/composites.html` | 7 | Accordion · Command Palette · Calendar · Combobox · Transfer · Sortable List · Tree |
| Layout | `components/layout.html` | 8 | Rails · Section Header · Grid & Bento · Stack & Cluster · Card · Divider · App Shell · Page Header |

另有：

- **Foundations**（`foundations.html`）：Color、Typography、Spacing、Radius & Border、Elevation、Motion、Icons、Grid & Rails
- **Patterns**：Marketing（7 区块）、Dashboard（完整组合）、Templates（Sign In / Settings / Docs Article / Error 404）

---

## 5. 交互速查（`assets/yunn.js`）

| 能力 | 标记方式 |
| :--- | :--- |
| 下拉菜单 / 浮层 / 组合框 | `[data-dropdown]` 包裹 `[data-dropdown-trigger]`（`aria-expanded`）与 `.dropdown-menu` / `.popover-panel` / `.combobox-list`；`.dropdown-menu-end` 右对齐；`data-dropdown-up` 强制向上；`data-dropdown-fixed` 禁止自动翻转。点击外部、Esc 关闭，`↑` `↓` 移动焦点 |
| 对话框 / 抽屉 | 任意元素 `[data-dialog-open="id"]` 打开 `<dialog id="id">`；内部 `[data-dialog-close]` 关闭；`<dialog data-backdrop-close>` 支持点击遮罩关闭；`[data-autofocus]` 指定打开后的焦点 |
| 标签页 | `[data-tabs]` 容器 + `[role="tab"][aria-controls="panel-id"]` + `[role="tabpanel"][id="panel-id"]`；支持方向键 / Home / End |
| Toast | `[data-toast="标题"]` + `[data-toast-desc="说明"]` + `[data-toast-tone="info\|success\|warning\|danger"]`；或 `YunnUI.showToast({ title, desc, tone, duration })` |
| 复制 | `[data-copy="#target-id"]` 或 `[data-copy="self"][data-copy-text="…"]`；按钮内 `[data-copy-label]` 会临时变成 “Copied”；图标用 `.icon-copy` / `.icon-check` 自动切换 |
| 命令面板 | `<dialog class="command-dialog" data-command>` 内含 `[data-command-input]`、`[data-command-item]`（`data-keywords` 补充搜索词）、`[data-command-group]`、`[data-command-empty]`、`[data-command-count]`；带 `data-command-global` 的面板响应 `Ctrl/⌘ + K`；`[data-command-open="#id"]` 或空值打开 |
| 日历 | `[data-calendar][data-year][data-month="0-11"][data-selected="YYYY-MM-DD"]`，内含 `[data-calendar-grid]`、`[data-calendar-prev]` / `[data-calendar-next]`、`[data-calendar-month]`、`[data-calendar-year]`、`[data-calendar-selected]`；`data-calendar-target="input-id"` 可把选中日期写回输入框 |
| 组合框 | `[data-dropdown]` 内 `[data-combobox-input]` + `.combobox-option[data-value][data-keywords]` + `.combobox-empty`；输入即过滤，`↑` `↓` `Enter` 选择 |
| 文件上传 | `[data-dropzone]` 内放 `input[type="file"]` 与 `[data-file-list]`；支持拖拽与文件大小格式化 |
| 可排序表格 | `table[data-sortable]`，表头内 `button.th-sort`，`th[aria-sort]`；单元格可用 `data-sort-value` 提供排序值 |
| 全选 | 表头 `input[data-check-all]`，行内 `input[data-row-check]`；自动维护选中 / 半选状态 |
| 可拖拽列表 | `[data-sort-list]` 内放 `draggable="true"` 的 `.sort-item` 与 `.sort-index` |
| 轮播 | `[data-carousel]` 内 `[data-carousel-track]`、`[data-carousel-prev]`、`[data-carousel-next]`、`.carousel-dot` |
| 单选切换按钮 / 筛选 Chip | `button[data-toggle]`（`aria-pressed` 自动切换）；父级加 `[data-toggle-group]` 变为单选组 |
| 密码显隐 | `[data-password-toggle="input-id"]`，按钮内放 `.icon-eye` 与 `.icon-eye-off`；自动同步 `aria-pressed` 与 `aria-label` |
| 数字步进 | `.number-input` 内 `button[data-step="-1\|1"]` + `input[type="number"]`；自动按 `min` / `max` 夹紧 |
| 滑块数值 | `input[type="range"][data-range][id]` + `[data-range-output="id"]` |
| 字数统计 | `textarea[maxlength][data-textarea-count="counter-id"]` |
| OTP 输入 | `.otp[data-otp]` 内多个 `.otp-input`；自动跳格、退格回退、粘贴分配 |
| 可关闭 Banner | 按钮加 `[data-banner-close]`，点击移除最近的 `.banner` |
| Tooltip | 纯 CSS：`[data-tooltip="文案"]`，可选 `data-tooltip-pos="top\|bottom\|left\|right"` |
| 全局 API | `window.YunnUI.showToast(opts)` · `openCommand(dialogOrId)` · `closeDropdowns()` · `copyText(text)` |

---

## 6. 核心类名速查

**布局与结构**

| 类名 | 作用 |
| :--- | :--- |
| `.rails` / `.rails-wide` | 1120px / 1280px 发丝线框架（含底角十字准星），移动端自动去侧轨 |
| `.rail-section` | 框架内分区：`padding: 56px 48px`，相邻分区自动加 1px 顶部分隔线与顶部准星；修饰 `.is-flush`（无内边距）、`.is-subtle`（`#FAFAFA` 底）、`.is-dark`（墨色底） |
| `.grid-lines.cols-2/3/4` | 1px 共享边框网格，子元素自动成为单元格 |
| `.bento` + `.span-4/6/8/12` + `.is-subtle` | 12 列便当格（1px 间隔） |
| `.grid.grid-2/3/4` · `.split` · `.split-even` | 响应式栅格；`.split` 为 1.15fr / 0.85fr 非对称分栏 |
| `.stack` · `.cluster` · `.between` · `.gap-1…10` | 纵向 / 横向换行 / 两端对齐排布原语 |
| `.container` / `.container-wide` | 1120px / 1280px 居中容器（带 24px 横向内边距） |
| `.divider` / `.divider-v` / `.divider-labeled` | 水平 / 垂直 / 带文字发丝分隔线 |
| `.card` + `-header` `-title` `-desc` `-body` `-footer` | 静默卡片（白底、发丝边框、12px 圆角、零阴影）；`.card-interactive`、`.card-dark` |
| `.frame` + `.frame-chrome` `-dots` `-dot` `-title` `-body` | 产品 / 浏览器外框 |
| `.app-shell` + `.app-sidebar` `-brand` `-nav` `-user` `-main` `-topbar` `-content` | 应用外壳（232px 侧栏 + 顶栏 + 内容区）；`.app-content.is-subtle` 切换 Ghost Neutral 底 |
| `.page-head` + `-main` `-actions` `-meta` | 产品内页标题区（面包屑 + h1 + lede + 元信息 + 操作） |
| `.kpi-band` · `.dash-grid` | KPI 数据带（4 格共享边框）· 仪表盘 1.55fr / 1fr 网格 |

**组件**

| 领域 | 类名 |
| :--- | :--- |
| 按钮 | `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-ghost` / `.btn-inverse` / `.btn-inverse-ghost`；尺寸 `.btn-lg` `.btn-sm` `.btn-xs` `.btn-icon` `.btn-block`；状态 `.is-loading` `[disabled]` `[aria-pressed="true"]`；`.btn-group`、`.split-btn` |
| 表单 | `.field` `.label` `.optional` `.hint` `.control` `.control-sm/-lg` `.control-wrap.has-icon-left/.has-icon-right` `.control-icon` `.is-action` `.control-kbd` `.input-group` `.input-addon` `.select-wrap` `.field.is-error` `.field.is-success` `.field-message`；`.choice` `.choice-title` `.choice-desc`；`input.checkbox` `input.radio` `input.switch` `.radio-card`；`.range-row` `.range` `.range-value`；`.number-input`；`.otp` `.otp-input`；`.uploader` `.dropzone` `.file-list` `.file-item`；`.calendar*` |
| 数据展示 | `.avatar` `.avatar-xs/sm/lg/xl` `.avatar-group` `.is-square`；`.badge` `.badge-solid` `.badge-outline` `.badge-pill` `.badge-lg` `.badge-count`；`.tag` `.tag-remove` `.tag-sm` `.is-active`；`.status` `.status-dot.is-live/.is-success/.is-warning/.is-danger/.is-pulse`；`.kbd` `.kbd-lg` `.kbd-group`；`.pill`；`.table-wrap` `.table` `.table-toolbar` `.table-footer` `.th-sort` `.num` `.col-check` `.col-actions` `.cell-mono`；`.desc-list` `.desc-row`；`.stat` `.stat-label` `.stat-value` `.stat-meta` `.stat-row` `.sparkline`；`.progress*` `.progress-ring`；`.skeleton*`；`.empty*`；`.timeline*`；`.code-block` `.code-head` `.code-inline`；`.carousel*`；`.chart*` |
| 导航 | `.nav` `.nav-inner` `.nav-brand` `.nav-mark` `.nav-links` `.nav-link` `.nav-actions`；`.side-nav` `.side-nav-label` `.side-link`；`.tabs` `.tab-list` `.tab` `.tab-panel` `.tabs-pills`；`.segmented` `.segmented-sm` `.segmented-block`；`.breadcrumb`；`.pagination` `.page-btn` `.page-ellipsis`；`.steps` `.step` `.is-done` `.is-current` `.step-line` `.steps-vertical`；`.dropdown*`；`.toolbar` `.toolbar-group`；`.toc`；`.footer*` |
| 反馈 | `.alert` `.alert-subtle` `.alert.is-solid` `.alert-icon` `.alert-title` `.alert-desc` `.alert-actions`；`.banner` `.banner-light` `.banner-link` `.banner-close`；`.toast-region` `.toast*`；`dialog.dialog` `.dialog-sm/-lg` `.dialog-header` `.dialog-title` `.dialog-desc` `.dialog-close` `.dialog-body` `.dialog-footer` `.dialog-icon`；`dialog.drawer`（`.drawer-left`）`.drawer-header/-body/-footer`；`.popover-panel` `.popover-title` `.popover-desc`；`.spinner` `.spinner-sm/-lg` `.top-progress` `.loading-host` `.loading-overlay` `.loading-label`；`.result*` |
| 复合 | `.accordion` `.accordion-item` `.accordion-icon` `.accordion-body`；`.command-dialog` `.command-input-wrap` `.command-input` `.command-list` `.command-group-label` `.command-item` `.command-empty` `.command-foot`；`.combobox-list` `.combobox-option` `.combobox-empty`；`.transfer*`；`.sort-list` `.sort-item` `.sort-handle` `.sort-index` `.sort-meta`；`.tree` `.tree-row` `.tree-chevron` `.tree-meta` |
| 营销模式 | `.hero` `.hero-main` `.hero-side` `.hero-title` `.hero-sub` `.hero-actions` `.hero-meta`；`.logo-row` `.logo-cell`；`.metrics-band` `.metric`；`.pricing-grid` `.price-col` `.is-featured` `.price-head` `.price-name` `.price-value` `.price-desc` `.price-list`；`.section-heading` `.feature-item` `.feature-icon`；`.cta-band` `.cta-band-actions` |
| 模板 | `.auth-split` `.auth-panel` `.auth-form` `.auth-aside` `.auth-quote`；`.article-layout` `.article-nav` `.article-main` `.article-toc` |

---

## 7. 设计约束（硬规则）

- **主操作** 永远是实心 `#171717` + 白字，悬停 `#383838`，按下 `translateY(1px)`；永不把主按钮改成蓝色或紫色。
- **彩色** 只允许出现在 6px 语义微点：live `#0070F3`、success `#17A34A`、warning `#D97706`、danger `#DC2626`，表面积 < 1%。
- **结构与层级** 先用 1px 发丝线（`#EAEAEA` / `#D4D4D4`）和共享边框网格；只有浮层（`.dropdown-menu`、`.toast`、`.dialog`）可以用 `--shadow-pop` / `--shadow-dialog`。
- **排印**：展示标题 `Geist + Noto Sans SC`，600–700 字重，字距 -0.03em 至 -0.045em，行高 1.04–1.12；正文 15–16px、行高 1.7、最大 64ch、颜色 `#666666`；数字与标签用 `Geist Mono` + `tabular-nums`。
- **禁止**：Inter、衬线标题、圆润展示字体、纯 `#000000`、表情符号、彩色渐变 / 光晕 / 玻璃团块、重投影、大标题正字距、浮动三等宽阴影卡片、24px 气泡圆角。
- **几何**：小控件 6px、按钮 8px（默认高 44px，尺寸 48/44/36/30）、产品框架 12px；输入框 6px。
- **动效**：120ms 悬停、180ms 状态、260ms 弹层入场；只对 `transform` / `opacity` 做动画；列表 40ms 级联；尊重 `prefers-reduced-motion`。
- **响应式**：`min-height: 100dvh`（永不 `100vh`）；<768px 单列、隐藏准星；移动端点击目标 ≥ 44px；任何宽度下都不得出现页面级横向滚动。

完整条款见 `DESIGN.md`；机器可读版本见 `manifest.json` 的 `rules` 数组。

---

## 8. 自定义主题

在引入 `assets/yunn.css` 之后覆盖 `:root` 变量即可，不要直接改组件样式或新增颜色体系：

```css
:root {
  --ink-primary: #141414;      /* 标题、主按钮、图标 */
  --btn-bg: #141414;
  --btn-bg-hover: #333333;
  --accent-dot: #0070F3;       /* 仅用于 live 微点 */
  --container: 1200px;
  --font-display: "Geist", "Noto Sans SC", sans-serif;
}
```

---

## 9. 字体与图标

- **Geist / Geist Mono**：`assets/fonts/geist-latin-var.woff2`、`geist-mono-latin-var.woff2`（可变字重，覆盖 Latin 字符）。
- **Noto Sans SC**：`assets/fonts/noto-sans-sc-subset.woff2` 是按本库页面与脚本实际用到的约 880 个非 ASCII 字符裁剪的子集（约 230 KB）。如果页面出现子集之外的汉字，会自动回退到 `PingFang SC` / `Hiragino Sans GB` / `Microsoft YaHei`；若想保持完全一致，可用完整 `NotoSansSC[wght].ttf` 重新生成子集。
- **图标**：98 个 24×24、`stroke-width: 1.75` 的线性 symbol，全部列在 `foundations.html#icons` 并支持点击复制：
  ```html
  <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>
  ```
  尺寸：`.icon-sm` 14px / `.icon` 16px / `.icon-lg` 20px / `.icon-xl` 24px。`assets/sprite.js` 在页面加载时把 symbol 集注入 `body` 顶部，因此 `file://` 下也可用；在 HTTP 环境也可以直接引用 `assets/sprite.svg#i-check`。

---

## 10. 浏览器与验证

- 面向现代浏览器：Chrome / Edge / Safari / Firefox 近两年版本（依赖原生 `<dialog>`、`:has()`、`:focus-visible`、CSS 自定义属性、`dvh`）。
- 全部 12 个页面已在 Chromium 无头模式下验证：控制台零报错、1440px 桌面与 390px 移动端均无页面级横向溢出；交互（下拉、对话框、抽屉、Toast、标签页、命令面板、日历翻月与选择、组合框过滤、表格排序与全选、轮播、表单控件）均有脚本化冒烟测试。

---

## License

MIT © 2026 Jeong Un-Seo — see [LICENSE](./LICENSE).
