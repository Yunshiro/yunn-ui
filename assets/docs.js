/* ==========================================================================
   Yunn UI · docs.js
   Documentation shell: catalog, header/sidebar injection, command palette,
   specimen source toggle & copy, pager, scrollspy, icon/swatch copy.
   ========================================================================== */
(function () {
  "use strict";

  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "index";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------------------
     CATALOG — single source of truth for navigation, search and manifest.
     ------------------------------------------------------------------------ */
  var CATALOG = [
    {
      group: "Start",
      section: "start",
      pages: [
        { id: "index", href: "index.html", title: "Overview", section: "index", icon: "home", desc: "设计语言、组件地图与 Agent 使用方式" },
        {
          id: "foundations", href: "foundations.html", title: "Foundations", section: "foundations", icon: "book-open",
          desc: "色彩、字体、间距、圆角、图标与网格", components: [
            { id: "color", name: "Color", desc: "中性色阶与语义微点" },
            { id: "typography", name: "Typography", desc: "展示字、正文与等宽字体" },
            { id: "spacing", name: "Spacing", desc: "4px 基准间距刻度" },
            { id: "radius-border", name: "Radius & Border", desc: "圆角与 1px 发丝线" },
            { id: "elevation", name: "Elevation", desc: "耳语阴影与层级" },
            { id: "motion", name: "Motion", desc: "时长与缓动曲线" },
            { id: "icons", name: "Icons", desc: "线性 SVG 图标库" },
            { id: "grid", name: "Grid & Rails", desc: "十字准星发丝网格" }
          ]
        }
      ]
    },
    {
      group: "Components",
      section: "components",
      pages: [
        {
          id: "actions", href: "components/actions.html", title: "Actions", section: "components", icon: "zap",
          desc: "按钮、图标按钮与组合操作", components: [
            { id: "button", name: "Button", desc: "主、次、幽灵按钮与加载/禁用状态" },
            { id: "icon-button", name: "Icon Button", desc: "纯图标操作与按下态" },
            { id: "button-group", name: "Button Group", desc: "拼接的分段操作组" },
            { id: "split-button", name: "Split Button", desc: "主操作与下拉菜单组合" },
            { id: "copy-button", name: "Copy Button", desc: "复制到剪贴板与反馈" },
            { id: "link", name: "Link", desc: "行内链接与箭头链接" }
          ]
        },
        {
          id: "forms", href: "components/forms.html", title: "Forms", section: "components", icon: "sliders",
          desc: "输入、选择、校验与表单布局", components: [
            { id: "input", name: "Input", desc: "文本输入与图标、尺寸变体" },
            { id: "input-group", name: "Input Group", desc: "前后缀与嵌入按钮" },
            { id: "textarea", name: "Textarea", desc: "多行文本与字数统计" },
            { id: "select", name: "Select", desc: "原生下拉选择" },
            { id: "checkbox", name: "Checkbox", desc: "多选、半选与描述" },
            { id: "radio", name: "Radio", desc: "单选组与卡片式选择" },
            { id: "switch", name: "Switch", desc: "开关与即时设置" },
            { id: "slider", name: "Slider", desc: "滑块与实时数值" },
            { id: "number-input", name: "Number Input", desc: "数字步进器" },
            { id: "search-input", name: "Search Input", desc: "搜索框与快捷键提示" },
            { id: "password-input", name: "Password Input", desc: "密码可见性切换" },
            { id: "otp-input", name: "OTP Input", desc: "验证码输入" },
            { id: "file-upload", name: "File Upload", desc: "拖拽上传与文件列表" },
            { id: "date-input", name: "Date Input", desc: "日期与时间输入" },
            { id: "form-layout", name: "Form Layout", desc: "字段结构、校验与表单栅格" }
          ]
        },
        {
          id: "data-display", href: "components/data-display.html", title: "Data Display", section: "components", icon: "table",
          desc: "表格、指标、进度与数据展示", components: [
            { id: "avatar", name: "Avatar", desc: "头像、头像组与在线状态" },
            { id: "badge", name: "Badge", desc: "徽标、计数与状态" },
            { id: "tag", name: "Tag", desc: "标签与可移除筛选项" },
            { id: "status", name: "Status", desc: "状态微点与状态标签" },
            { id: "kbd", name: "Kbd", desc: "键盘快捷键提示" },
            { id: "table", name: "Table", desc: "数据表格、排序与工具栏" },
            { id: "description-list", name: "Description List", desc: "键值对描述列表" },
            { id: "stat", name: "Stat", desc: "指标、趋势与迷你图" },
            { id: "progress", name: "Progress", desc: "进度条、环形与分段" },
            { id: "skeleton", name: "Skeleton", desc: "骨架屏加载占位" },
            { id: "empty-state", name: "Empty State", desc: "空状态" },
            { id: "timeline", name: "Timeline", desc: "时间线与活动流" },
            { id: "code-block", name: "Code Block", desc: "代码块与行内代码" },
            { id: "carousel", name: "Carousel", desc: "滚动吸附轮播" },
            { id: "chart", name: "Chart", desc: "纯 CSS 柱状图与图例" }
          ]
        },
        {
          id: "navigation", href: "components/navigation.html", title: "Navigation", section: "components", icon: "layers",
          desc: "导航、标签页、分页与菜单", components: [
            { id: "navbar", name: "Navbar", desc: "顶部导航栏" },
            { id: "sidebar-nav", name: "Sidebar Nav", desc: "侧边栏导航" },
            { id: "tabs", name: "Tabs", desc: "下划线标签页与面板" },
            { id: "segmented", name: "Segmented Control", desc: "分段控制器" },
            { id: "breadcrumb", name: "Breadcrumb", desc: "面包屑" },
            { id: "pagination", name: "Pagination", desc: "分页器" },
            { id: "steps", name: "Steps", desc: "水平与垂直步骤条" },
            { id: "dropdown", name: "Dropdown Menu", desc: "下拉菜单" },
            { id: "toolbar", name: "Toolbar", desc: "工具栏" },
            { id: "toc", name: "Table of Contents", desc: "页内锚点目录" },
            { id: "footer", name: "Footer", desc: "页脚" }
          ]
        },
        {
          id: "feedback", href: "components/feedback.html", title: "Feedback", section: "components", icon: "message-square",
          desc: "提示、弹层、抽屉与结果页", components: [
            { id: "alert", name: "Alert", desc: "提示与标注" },
            { id: "banner", name: "Banner", desc: "顶部公告条" },
            { id: "toast", name: "Toast", desc: "轻提示" },
            { id: "dialog", name: "Dialog", desc: "模态对话框" },
            { id: "confirm-dialog", name: "Confirm Dialog", desc: "确认与危险操作" },
            { id: "drawer", name: "Drawer", desc: "侧滑抽屉" },
            { id: "popover", name: "Popover", desc: "富内容浮层" },
            { id: "tooltip", name: "Tooltip", desc: "文字提示" },
            { id: "loading", name: "Loading", desc: "加载指示器与遮罩" },
            { id: "result", name: "Result", desc: "结果页与状态页" }
          ]
        },
        {
          id: "composites", href: "components/composites.html", title: "Composites", section: "components", icon: "command",
          desc: "命令面板、日历、组合框与树", components: [
            { id: "accordion", name: "Accordion", desc: "折叠面板与 FAQ" },
            { id: "command-palette", name: "Command Palette", desc: "命令面板（⌘K）" },
            { id: "calendar", name: "Calendar", desc: "月历与日期弹层" },
            { id: "combobox", name: "Combobox", desc: "可搜索下拉选择" },
            { id: "transfer", name: "Transfer", desc: "穿梭框" },
            { id: "sortable-list", name: "Sortable List", desc: "可拖拽排序列表" },
            { id: "tree", name: "Tree", desc: "树形结构" }
          ]
        },
        {
          id: "layout", href: "components/layout.html", title: "Layout", section: "components", icon: "layout-grid",
          desc: "发丝网格、卡片与应用外壳", components: [
            { id: "rails", name: "Rails", desc: "发丝线框架与十字准星网格" },
            { id: "section-header", name: "Section Header", desc: "区块标题" },
            { id: "grid", name: "Grid & Bento", desc: "响应式栅格与便当格" },
            { id: "stack", name: "Stack & Cluster", desc: "纵向与横向排布" },
            { id: "card", name: "Card", desc: "卡片与共享边框" },
            { id: "divider", name: "Divider", desc: "分割线" },
            { id: "app-shell", name: "App Shell", desc: "侧栏 + 顶栏 + 内容" },
            { id: "page-header", name: "Page Header", desc: "页面标题区" }
          ]
        }
      ]
    },
    {
      group: "Patterns",
      section: "patterns",
      pages: [
        {
          id: "marketing", href: "patterns/marketing.html", title: "Marketing", section: "patterns", icon: "layout-dashboard",
          desc: "Hero、Bento、定价、FAQ 等营销区块", components: [
            { id: "hero", name: "Hero", desc: "发丝网格框架首屏" },
            { id: "logo-cloud", name: "Logo Cloud", desc: "客户标志墙" },
            { id: "features", name: "Feature Bento", desc: "便当格特性区" },
            { id: "metrics", name: "Metrics Band", desc: "指标数据带" },
            { id: "pricing", name: "Pricing", desc: "共享边框定价表" },
            { id: "faq", name: "FAQ", desc: "常见问题折叠面板" },
            { id: "cta", name: "CTA Band", desc: "深色行动号召区" }
          ]
        },
        {
          id: "dashboard", href: "patterns/dashboard.html", title: "Dashboard", section: "patterns", icon: "gauge",
          desc: "完整应用仪表盘组合", components: [
            { id: "dashboard-overview", name: "Dashboard Overview", desc: "应用外壳、KPI、图表与数据表" }
          ]
        },
        {
          id: "templates", href: "patterns/templates.html", title: "Templates", section: "patterns", icon: "file-text",
          desc: "登录、设置、文档与 404 模板", components: [
            { id: "sign-in", name: "Sign In", desc: "分栏登录页" },
            { id: "settings", name: "Settings", desc: "设置页布局" },
            { id: "docs-article", name: "Docs Article", desc: "文档文章页" },
            { id: "error-404", name: "Error 404", desc: "错误状态页" }
          ]
        }
      ]
    }
  ];

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pad(n) { return String(n).padStart(2, "0"); }

  var CURRENT = null;
  CATALOG.forEach(function (g) { g.pages.forEach(function (p) { if (p.id === PAGE) CURRENT = p; }); });
  var SECTION = CURRENT ? CURRENT.section : "index";

  /* ------------------------------------------------------------------------
     Header
     ------------------------------------------------------------------------ */
  function headerHTML() {
    function nav(section, href, label) {
      return '<a href="' + ROOT + href + '"' + (SECTION === section ? ' aria-current="page"' : "") + ">" + label + "</a>";
    }
    return '<div class="doc-header-inner">' +
      '<button class="btn btn-ghost btn-icon btn-sm doc-menu-btn" type="button" data-sidebar-toggle aria-label="Open navigation" aria-controls="docs-sidebar" aria-expanded="false"><svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg></button>' +
      '<a class="doc-brand" href="' + ROOT + 'index.html" aria-label="Yunn UI home">' +
        '<span class="doc-logo" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 0v14M0 7h14" stroke="currentColor" stroke-width="1.2"/><rect x="4.6" y="4.6" width="4.8" height="4.8" fill="#171717" stroke="currentColor" stroke-width="1.2"/></svg></span>' +
        '<span>Yunn UI</span><span class="badge badge-outline">v1.0</span>' +
      "</a>" +
      '<nav class="doc-nav" aria-label="Primary">' +
        nav("index", "index.html", "Overview") +
        nav("foundations", "foundations.html", "Foundations") +
        nav("components", "components/actions.html", "Components") +
        nav("patterns", "patterns/marketing.html", "Patterns") +
      "</nav>" +
      '<div class="doc-header-actions">' +
        '<button class="doc-search" type="button" data-command-open="#docs-command" aria-label="Search components"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg><span class="doc-search-label">Search components…</span><span class="doc-search-kbd"><kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd></span></button>' +
        '<a class="btn btn-secondary btn-sm doc-design-link" href="' + ROOT + 'DESIGN.md" target="_blank" rel="noopener">DESIGN.md</a>' +
      "</div>" +
    "</div>";
  }

  /* ------------------------------------------------------------------------
     Sidebar
     ------------------------------------------------------------------------ */
  function sidebarHTML() {
    return CATALOG.map(function (group) {
      var links = group.pages.map(function (page) {
        var cur = page.id === PAGE;
        var html = '<a class="doc-side-link' + (cur ? " is-current" : "") + '" href="' + ROOT + page.href + '"' + (cur ? ' aria-current="page"' : "") + ">" +
          "<span>" + page.title + "</span>" +
          (page.components ? '<span class="doc-side-count">' + pad(page.components.length) + "</span>" : "") +
          "</a>";
        if (cur && page.components) {
          html += '<div class="doc-side-sub">' + page.components.map(function (c) {
            return '<a class="doc-side-sublink" href="#' + c.id + '" data-spy="' + c.id + '">' + c.name + "</a>";
          }).join("") + "</div>";
        }
        return html;
      }).join("");
      return '<div class="doc-side-group"><p class="doc-side-label">' + group.group + "</p>" + links + "</div>";
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Command palette
     ------------------------------------------------------------------------ */
  function commandHTML() {
    var groups = CATALOG.map(function (group) {
      var items = [];
      group.pages.forEach(function (page) {
        var icon = page.icon || "file";
        items.push(
          '<a class="command-item" href="' + ROOT + page.href + '" data-command-item data-keywords="' + esc(group.group + " " + page.title + " " + page.desc) + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-' + icon + '"/></svg><span>' + page.title + "</span>" +
            '<span class="command-hint">' + group.group + "</span></a>"
        );
        (page.components || []).forEach(function (c) {
          items.push(
            '<a class="command-item" href="' + ROOT + page.href + "#" + c.id + '" data-command-item data-keywords="' + esc(c.name + " " + c.id + " " + c.desc + " " + page.title) + '">' +
              '<svg class="icon" aria-hidden="true"><use href="#i-' + icon + '"/></svg><span>' + c.name + "</span>" +
              '<span class="command-hint">' + page.title + "</span></a>"
          );
        });
      });
      return '<li data-command-group><div class="command-group-label">' + group.group + "</div>" + items.join("") + "</li>";
    }).join("");

    return '<dialog class="command-dialog" id="docs-command" data-command data-command-global data-backdrop-close aria-label="Search components and pages">' +
      '<div class="command-input-wrap">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>' +
        '<input class="command-input" type="text" placeholder="搜索组件、模式或页面…" aria-label="Search" autocomplete="off" spellcheck="false" data-command-input>' +
        '<span class="kbd-group"><kbd class="kbd">ESC</kbd></span>' +
      "</div>" +
      '<ul class="command-list">' + groups +
        '<li><div class="command-empty" data-command-empty hidden><strong>没有找到匹配结果</strong><span class="mono">Try “table”, “dialog” or “pricing”</span></div></li>' +
      "</ul>" +
      '<div class="command-foot">' +
        '<span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> navigate</span>' +
        '<span><kbd class="kbd">↵</kbd> open</span>' +
        '<span><kbd class="kbd">esc</kbd> close</span>' +
        '<span style="margin-left:auto" data-command-count></span>' +
      "</div>" +
    "</dialog>";
  }

  /* ------------------------------------------------------------------------
     Specimens — HTML source toggle + copy
     ------------------------------------------------------------------------ */
  function formatHTML(html) {
    var lines = String(html).replace(/\t/g, "  ").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var indents = lines.filter(function (l) { return l.trim(); }).map(function (l) { return l.match(/^ */)[0].length; });
    var min = indents.length ? Math.min.apply(null, indents) : 0;
    return lines.map(function (l) { return l.slice(min).replace(/\s+$/, ""); }).join("\n");
  }

  function captureSource(demo) {
    var clone = demo.cloneNode(true);
    $$("dialog[open]", clone).forEach(function (d) { d.removeAttribute("open"); });
    $$("[data-dropdown][data-open]", clone).forEach(function (d) { d.removeAttribute("data-open"); });
    $$("[data-active]", clone).forEach(function (d) { d.removeAttribute("data-active"); });
    $$(".toast-region", clone).forEach(function (d) { d.remove(); });
    $$("[data-specimen-tools]", clone).forEach(function (d) { d.remove(); });
    return formatHTML(clone.innerHTML);
  }

  function enhanceSpecimens() {
    $$(".specimen").forEach(function (spec) {
      var head = $(".specimen-head", spec);
      var demo = $("[data-specimen-demo]", spec) || $(".specimen-demo", spec);
      if (!head || !demo) return;
      var stage = demo.parentElement;
      if (!stage) return;

      var code = document.createElement("pre");
      code.className = "specimen-code";
      code.hidden = true;
      var codeEl = document.createElement("code");
      code.appendChild(codeEl);
      stage.appendChild(code);

      var tools = document.createElement("div");
      tools.className = "specimen-tools";
      tools.setAttribute("data-specimen-tools", "");
      tools.innerHTML =
        '<button class="spec-tool" type="button" data-specimen-toggle aria-pressed="false"><svg class="icon icon-sm" aria-hidden="true"><use href="#i-code"/></svg><span>HTML</span></button>' +
        '<button class="spec-tool" type="button" data-specimen-copy><svg class="icon icon-sm icon-copy" aria-hidden="true"><use href="#i-copy"/></svg><svg class="icon icon-sm icon-check" aria-hidden="true"><use href="#i-check"/></svg><span data-copy-label>Copy</span></button>';
      head.appendChild(tools);

      var toggle = $("[data-specimen-toggle]", tools);
      toggle.addEventListener("click", function () {
        var showCode = toggle.getAttribute("aria-pressed") !== "true";
        toggle.setAttribute("aria-pressed", showCode ? "true" : "false");
        if (showCode) {
          codeEl.textContent = captureSource(demo);
          code.hidden = false;
          demo.hidden = true;
        } else {
          demo.hidden = false;
          code.hidden = true;
        }
      });

      var copyBtn = $("[data-specimen-copy]", tools);
      copyBtn.addEventListener("click", function () {
        var text = captureSource(demo);
        var finish = function () {
          copyBtn.classList.add("is-copied");
          $("[data-copy-label]", copyBtn).textContent = "Copied";
          clearTimeout(copyBtn._copyTimer);
          copyBtn._copyTimer = setTimeout(function () {
            copyBtn.classList.remove("is-copied");
            $("[data-copy-label]", copyBtn).textContent = "Copy";
          }, 1500);
        };
        if (window.YunnUI && YunnUI.copyText) YunnUI.copyText(text).then(finish).catch(function () {});
      });
    });
  }

  /* ------------------------------------------------------------------------
     Pager + footer
     ------------------------------------------------------------------------ */
  function buildPager() {
    var main = $(".doc-main");
    if (!main) return;
    var flat = [];
    CATALOG.forEach(function (g) { g.pages.forEach(function (p) { flat.push(p); }); });
    var idx = flat.findIndex(function (p) { return p.id === PAGE; });
    var prev = idx > 0 ? flat[idx - 1] : null;
    var next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

    var pager = document.createElement("nav");
    pager.className = "doc-pager";
    pager.setAttribute("aria-label", "Page navigation");
    pager.innerHTML =
      (prev ? '<a class="doc-pager-link" href="' + ROOT + prev.href + '"><span class="eyebrow">← Previous</span><span class="doc-pager-title">' + prev.title + "</span></a>" : '<span class="doc-pager-link is-empty"></span>') +
      (next ? '<a class="doc-pager-link is-next" href="' + ROOT + next.href + '"><span class="eyebrow">Next →</span><span class="doc-pager-title">' + next.title + "</span></a>" : '<span class="doc-pager-link is-empty"></span>');
    main.appendChild(pager);

    var footer = document.createElement("footer");
    footer.className = "doc-footer";
    footer.innerHTML = "<span>Yunn UI · Vercel Geist Light · Design Collection #11</span><span>Zero build · Zero dependencies · 1px precision</span>";
    main.appendChild(footer);
  }

  /* ------------------------------------------------------------------------
     Mobile sidebar
     ------------------------------------------------------------------------ */
  function initSidebarToggle() {
    var btn = $("[data-sidebar-toggle]");
    var scrim = $(".doc-scrim");
    function setOpen(open) {
      document.body.classList.toggle("sidebar-open", open);
      if (btn) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      }
    }
    if (btn) btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("sidebar-open")); });
    if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", function (e) {
      if (e.target instanceof Element && e.target.closest(".doc-sidebar a")) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scrollspy for in-page sidebar links
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = $$("[data-spy]");
    if (!links.length) return;
    var pairs = links.map(function (link) {
      return { link: link, target: document.getElementById(link.getAttribute("data-spy")) };
    }).filter(function (p) { return !!p.target; });
    if (!pairs.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var probe = 132;
      var current = pairs[0].target;
      pairs.forEach(function (p) {
        if (p.target.getBoundingClientRect().top <= probe) current = p.target;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = pairs[pairs.length - 1].target;
      }
      pairs.forEach(function (p) { p.link.classList.toggle("is-active", p.target === current); });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ------------------------------------------------------------------------
     Copy interactions — icon cells & color swatches
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    if (!(e.target instanceof Element)) return;

    var cell = e.target.closest(".icon-cell[data-icon]");
    if (cell) {
      var name = cell.getAttribute("data-icon");
      var snippet = '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
      var label = $(".icon-cell-name", cell);
      var original = label ? label.textContent : "";
      if (window.YunnUI && YunnUI.copyText) {
        YunnUI.copyText(snippet).then(function () {
          cell.classList.add("is-copied");
          if (label) label.textContent = "Copied";
          setTimeout(function () {
            cell.classList.remove("is-copied");
            if (label) label.textContent = original;
          }, 1300);
        }).catch(function () {});
      }
      return;
    }

    var swatch = e.target.closest(".swatch-card[data-hex]");
    if (swatch && window.YunnUI && YunnUI.copyText) {
      var hex = swatch.getAttribute("data-hex");
      YunnUI.copyText(hex).then(function () {
        YunnUI.showToast({ title: "Copied " + hex, duration: 1500 });
      }).catch(function () {});
    }
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  var header = document.getElementById("doc-header");
  if (header) header.innerHTML = headerHTML();
  var sidebar = document.getElementById("docs-sidebar");
  if (sidebar) sidebar.innerHTML = sidebarHTML();
  document.body.insertAdjacentHTML("beforeend", commandHTML());

  enhanceSpecimens();
  buildPager();
  initSidebarToggle();
  initScrollSpy();

  /* Expose catalog for tooling / manifest generation */
  window.YUNN_CATALOG = CATALOG;
})();
