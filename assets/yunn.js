/* ==========================================================================
   Yunn UI · yunn.js
   Zero-dependency progressive behaviours driven by data-* attributes.
   --------------------------------------------------------------------------
   Dropdown / popover  [data-dropdown] > [data-dropdown-trigger] + .dropdown-menu | .popover-panel
   Dialogs & drawers   [data-dialog-open="id"] / [data-dialog-close] on native <dialog>
   Tabs                [data-tabs] with role=tab / role=tabpanel
   Toasts              [data-toast] buttons · window.YunnUI.showToast(opts)
   Copy                [data-copy="#selector" | data-copy="self" data-copy-text="..."]
   Command palette     dialog[data-command] · [data-command-global] · Ctrl/⌘ K
   Calendar            [data-calendar] · [data-calendar-prev|next] · .calendar-day
   Combobox            [data-dropdown] > [data-combobox-input] + .combobox-option
   File upload         [data-dropzone] > input[type=file] + [data-file-list]
   Table               table[data-sortable] .th-sort · [data-check-all] + [data-row-check]
   Sortable list       [data-sort-list] > .sort-item[draggable]
   Carousel            [data-carousel] > [data-carousel-track] + [data-carousel-prev|next]
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Dropdowns, popovers & comboboxes ---------- */
  function closeDropdowns(except) {
    $$("[data-dropdown][data-open]").forEach(function (root) {
      if (root === except) return;
      root.removeAttribute("data-open");
      var trigger = $("[data-dropdown-trigger]", root);
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function dropdownItems(root) {
    return $$(".dropdown-item, .popover-panel a, .popover-panel button, .combobox-option, .combobox-list a", root).filter(function (el) {
      return el.offsetParent !== null && !el.disabled && !el.hidden;
    });
  }

  function openDropdown(root) {
    closeDropdowns(root);
    var menu = root.querySelector(":scope > .dropdown-menu, :scope > .popover-panel, :scope > .combobox-list");
    if (root.hasAttribute("data-dropdown-up")) {
      root.classList.add("dropdown-up");
    } else {
      root.classList.remove("dropdown-up");
      if (!root.hasAttribute("data-dropdown-fixed") && menu && menu.offsetHeight) {
        var rect = root.getBoundingClientRect();
        var spaceBelow = window.innerHeight - rect.bottom;
        var spaceAbove = rect.top;
        if (spaceBelow < menu.offsetHeight + 16 && spaceAbove > spaceBelow) root.classList.add("dropdown-up");
      }
    }
    root.setAttribute("data-open", "");
    var trigger = $("[data-dropdown-trigger]", root);
    if (trigger) trigger.setAttribute("aria-expanded", "true");
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;

    var comboInput = target.closest("[data-combobox-input]");
    if (comboInput) {
      var comboRoot = comboInput.closest("[data-dropdown]");
      if (comboRoot && !comboRoot.hasAttribute("data-open")) openDropdown(comboRoot);
      return;
    }

    var trigger = target.closest("[data-dropdown-trigger]");
    if (trigger) {
      var root = trigger.closest("[data-dropdown]");
      if (!root) return;
      e.preventDefault();
      if (root.hasAttribute("data-open")) closeDropdowns();
      else openDropdown(root);
      return;
    }

    var inside = target.closest("[data-dropdown]");
    if (inside) {
      if (target.closest("[data-close-dropdown]")) { closeDropdowns(); return; }
      var picked = target.closest(".dropdown-menu .dropdown-item");
      if (picked && picked.getAttribute("role") === "menuitemcheckbox") {
        picked.setAttribute("aria-checked", picked.getAttribute("aria-checked") === "true" ? "false" : "true");
      }
      if (picked && !picked.hasAttribute("data-keep-open") && picked.getAttribute("role") !== "menuitemcheckbox") closeDropdowns();
      return;
    }

    closeDropdowns();
  });

  document.addEventListener("keydown", function (e) {
    var open = $$("[data-dropdown][data-open]");
    if (!open.length) return;
    var root = open[open.length - 1];
    if (e.key === "Escape") {
      var trigger = $("[data-dropdown-trigger]", root);
      closeDropdowns();
      if (trigger) trigger.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (e.target.matches && e.target.matches("[data-combobox-input]")) return;
    var items = dropdownItems(root);
    if (!items.length) return;
    e.preventDefault();
    var index = items.indexOf(document.activeElement);
    var next = e.key === "ArrowDown" ? index + 1 : index - 1;
    if (next < 0) next = items.length - 1;
    if (next >= items.length) next = 0;
    items[next].focus();
  });

  /* ---------- Tabs ---------- */
  $$("[data-tabs]").forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    if (!tabs.length) return;
    function select(tab, focus) {
      tabs.forEach(function (item) {
        var on = item === tab;
        item.setAttribute("aria-selected", on ? "true" : "false");
        item.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      if (tab.getAttribute("aria-selected") !== "true") tab.tabIndex = -1;
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  /* ---------- Native dialogs & drawers ---------- */
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var opener = target.closest("[data-dialog-open]");
    if (opener) {
      var dlg = document.getElementById(opener.getAttribute("data-dialog-open"));
      if (dlg && typeof dlg.showModal === "function") {
        e.preventDefault();
        if (dlg.hasAttribute("data-command")) { openCommand(dlg); return; }
        if (!dlg.open) dlg.showModal();
        var auto = dlg.querySelector("[data-autofocus]");
        if (auto) setTimeout(function () { auto.focus(); }, 30);
      }
      return;
    }
    var closer = target.closest("[data-dialog-close]");
    if (closer) {
      var host = closer.closest("dialog");
      if (host) host.close();
    }
  });

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof HTMLDialogElement) || !target.hasAttribute("data-backdrop-close")) return;
    var rect = target.getBoundingClientRect();
    var outside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (outside) target.close();
  });

  /* ---------- Toasts ---------- */
  var TOAST_ICONS = { info: "i-info", success: "i-check-circle", warning: "i-alert-triangle", danger: "i-alert-circle" };

  function toastRegion() {
    var region = $(".toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "toast-region";
      region.setAttribute("role", "region");
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-label", "Notifications");
      document.body.appendChild(region);
    }
    return region;
  }

  function dismissToast(el) {
    if (!el || el.classList.contains("is-leaving")) return;
    el.classList.add("is-leaving");
    setTimeout(function () { el.remove(); }, 200);
  }

  function showToast(opts) {
    opts = opts || {};
    var tone = opts.tone || "info";
    var el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML =
      '<span class="toast-icon"><svg class="icon" aria-hidden="true"><use href="#' + (TOAST_ICONS[tone] || TOAST_ICONS.info) + '"/></svg></span>' +
      '<div class="toast-body"><div class="toast-title"></div>' +
      (opts.desc ? '<div class="toast-desc"></div>' : "") +
      "</div>" +
      '<button type="button" class="toast-close" aria-label="Dismiss notification" data-toast-close><svg class="icon icon-sm" aria-hidden="true"><use href="#i-x"/></svg></button>';
    $(".toast-title", el).textContent = opts.title || "Notification";
    if (opts.desc) $(".toast-desc", el).textContent = opts.desc;
    toastRegion().appendChild(el);
    var timer = setTimeout(function () { dismissToast(el); }, Number(opts.duration || 4200));
    el.addEventListener("mouseenter", function () { clearTimeout(timer); });
    el.addEventListener("mouseleave", function () { timer = setTimeout(function () { dismissToast(el); }, 2200); });
    $("[data-toast-close]", el).addEventListener("click", function () { clearTimeout(timer); dismissToast(el); });
    return el;
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var btn = target.closest("[data-toast]");
    if (!btn) return;
    showToast({
      title: btn.getAttribute("data-toast"),
      desc: btn.getAttribute("data-toast-desc") || "",
      tone: btn.getAttribute("data-toast-tone") || "info",
      duration: btn.getAttribute("data-toast-duration") || 4200
    });
  });

  /* ---------- Copy to clipboard ---------- */
  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); resolve(); } catch (err) { reject(err); }
      ta.remove();
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return fallbackCopy(text);
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var btn = target.closest("[data-copy]");
    if (!btn) return;
    var selector = btn.getAttribute("data-copy");
    var text = btn.getAttribute("data-copy-text") || "";
    if (selector && selector !== "self") {
      var src = null;
      try { src = document.querySelector(selector); } catch (err) { src = null; }
      if (src) {
        text = (src.tagName === "INPUT" || src.tagName === "TEXTAREA") ? src.value : src.textContent;
      }
    } else if (selector === "self") {
      text = btn.getAttribute("data-copy-text") || btn.textContent;
    }
    copyText(String(text || "").trim()).then(function () {
      btn.classList.add("is-copied");
      var label = $("[data-copy-label]", btn);
      var original = label ? label.textContent : null;
      if (label) label.textContent = "Copied";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        btn.classList.remove("is-copied");
        if (label && original !== null) label.textContent = original;
      }, 1600);
    }).catch(function () {});
  });

  /* ---------- Range, textarea counter, password toggle, stepper ---------- */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.matches('input[type="range"][data-range]')) {
      var out = document.querySelector('[data-range-output="' + t.id + '"]');
      if (out) out.textContent = t.value;
    }
    if (t.matches("[data-textarea-count]")) {
      var counter = document.getElementById(t.getAttribute("data-textarea-count"));
      if (counter) counter.textContent = t.value.length + " / " + (t.getAttribute("maxlength") || "∞");
    }
    if (t.matches("[data-combobox-input]")) {
      var comboRoot = t.closest("[data-dropdown]");
      if (comboRoot && !comboRoot.hasAttribute("data-open")) openDropdown(comboRoot);
      filterCombobox(t);
    }
    if (t.matches("[data-command-input]")) filterCommand(t.closest("[data-command]"));
  });

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;

    var toggle = target.closest("[data-password-toggle]");
    if (toggle) {
      var input = document.getElementById(toggle.getAttribute("data-password-toggle"));
      if (input) {
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        toggle.setAttribute("aria-pressed", show ? "true" : "false");
        toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
      }
      return;
    }

    var stepBtn = target.closest("[data-step]");
    if (stepBtn) {
      var wrap = stepBtn.closest(".number-input");
      var num = wrap && wrap.querySelector("input");
      if (!num) return;
      var step = Number(stepBtn.getAttribute("data-step")) || 1;
      var min = num.min !== "" ? Number(num.min) : -Infinity;
      var max = num.max !== "" ? Number(num.max) : Infinity;
      var value = Number(num.value) || 0;
      value = Math.min(max, Math.max(min, value + step));
      num.value = String(value);
      num.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });

  /* ---------- OTP input ---------- */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t.matches || !t.matches(".otp-input")) return;
    t.value = t.value.replace(/\D/g, "").slice(-1);
    if (t.value) {
      var next = t.nextElementSibling;
      if (next && next.matches(".otp-input")) next.focus();
    }
  });
  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (!t.matches || !t.matches(".otp-input")) return;
    if (e.key === "Backspace" && !t.value) {
      var prev = t.previousElementSibling;
      if (prev && prev.matches(".otp-input")) { prev.focus(); prev.value = ""; e.preventDefault(); }
    }
  });
  document.addEventListener("paste", function (e) {
    var t = e.target;
    if (!t.matches || !t.matches(".otp-input")) return;
    var text = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/\D/g, "");
    if (!text) return;
    e.preventDefault();
    var inputs = $$(".otp-input", t.closest(".otp"));
    var start = inputs.indexOf(t);
    inputs.forEach(function (inp, i) { if (i >= start) inp.value = text[i - start] || ""; });
    inputs[Math.min(start + text.length, inputs.length - 1)].focus();
  });

  /* ---------- File upload / dropzone ---------- */
  function formatBytes(bytes) {
    if (!bytes) return "0 B";
    var k = 1024, sizes = ["B", "KB", "MB", "GB"];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(i ? 1 : 0) + " " + sizes[i];
  }

  function renderFiles(host, files) {
    var list = $("[data-file-list]", host);
    if (!list) return;
    list.innerHTML = "";
    Array.prototype.forEach.call(files, function (file) {
      var li = document.createElement("li");
      li.className = "file-item";
      li.innerHTML = '<svg class="icon file-icon" aria-hidden="true"><use href="#i-file-text"/></svg><span class="file-name"></span><span class="file-meta"></span>';
      $(".file-name", li).textContent = file.name;
      $(".file-meta", li).textContent = formatBytes(file.size);
      list.appendChild(li);
    });
  }

  document.addEventListener("change", function (e) {
    var input = e.target;
    if (!input.matches || !input.matches('[data-dropzone] input[type="file"]')) return;
    renderFiles(input.closest("[data-dropzone]"), input.files);
  });
  ["dragenter", "dragover"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var dz = e.target instanceof Element && e.target.closest("[data-dropzone]");
      if (!dz) return;
      e.preventDefault();
      dz.classList.add("is-dragover");
    });
  });
  document.addEventListener("dragleave", function (e) {
    var dz = e.target instanceof Element && e.target.closest("[data-dropzone]");
    if (dz && !(e.relatedTarget instanceof Node && dz.contains(e.relatedTarget))) dz.classList.remove("is-dragover");
  });
  document.addEventListener("drop", function (e) {
    var dz = e.target instanceof Element && e.target.closest("[data-dropzone]");
    if (!dz) return;
    e.preventDefault();
    dz.classList.remove("is-dragover");
    var input = $('input[type="file"]', dz);
    if (input && e.dataTransfer && e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      renderFiles(dz, input.files);
    }
  });

  /* ---------- Combobox ---------- */
  function setActiveOption(root, index) {
    var options = $$(".combobox-option", root).filter(function (o) { return !o.hidden; });
    options.forEach(function (o, i) { o.setAttribute("data-active", i === index ? "true" : "false"); });
    if (options[index] && options[index].scrollIntoView) options[index].scrollIntoView({ block: "nearest" });
  }

  function filterCombobox(input) {
    var root = input.closest("[data-dropdown]");
    if (!root) return;
    var q = input.value.trim().toLowerCase();
    var visible = 0;
    $$(".combobox-option", root).forEach(function (o) {
      var hay = (o.textContent + " " + (o.getAttribute("data-keywords") || "")).toLowerCase();
      var match = !q || q.split(/\s+/).every(function (part) { return hay.indexOf(part) !== -1; });
      o.hidden = !match;
      if (match) visible++;
    });
    var empty = $(".combobox-empty", root);
    if (empty) empty.hidden = visible > 0;
    setActiveOption(root, 0);
  }

  function selectComboboxOption(opt) {
    var root = opt.closest("[data-dropdown]");
    var input = $("[data-combobox-input]", root);
    if (input) {
      input.value = opt.getAttribute("data-value") || opt.textContent.trim().replace(/\s+/g, " ");
      root._justSelected = true;
    }
    $$(".combobox-option", root).forEach(function (o) { o.setAttribute("aria-selected", o === opt ? "true" : "false"); });
    closeDropdowns();
    if (input) input.focus();
  }

  document.addEventListener("focusin", function (e) {
    var t = e.target;
    if (!t.matches || !t.matches("[data-combobox-input]")) return;
    var root = t.closest("[data-dropdown]");
    if (!root) return;
    if (root._justSelected) { root._justSelected = false; return; }
    if (!root.hasAttribute("data-open")) openDropdown(root);
    filterCombobox(t);
  });

  document.addEventListener("click", function (e) {
    var opt = e.target instanceof Element && e.target.closest(".combobox-option");
    if (!opt) return;
    e.preventDefault();
    selectComboboxOption(opt);
  });

  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (!t.closest || !t.matches("[data-combobox-input]")) return;
    var root = t.closest("[data-dropdown]");
    if (!root.hasAttribute("data-open")) return;
    var options = $$(".combobox-option", root).filter(function (o) { return !o.hidden; });
    if (!options.length) return;
    var idx = options.findIndex(function (o) { return o.getAttribute("data-active") === "true"; });
    if (idx < 0) idx = 0;
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveOption(root, (idx + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActiveOption(root, (idx - 1 + options.length) % options.length); }
    else if (e.key === "Enter") { e.preventDefault(); selectComboboxOption(options[idx]); }
    else if (e.key === "Escape") { closeDropdowns(); }
  });

  /* ---------- Sortable tables & select-all ---------- */
  function syncCheckAll(scope) {
    if (!scope) return;
    var all = $("[data-check-all]", scope);
    if (!all) return;
    var boxes = $$("input[data-row-check]", scope);
    var checked = boxes.filter(function (b) { return b.checked; }).length;
    all.checked = checked === boxes.length && boxes.length > 0;
    all.indeterminate = checked > 0 && checked < boxes.length;
  }

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches && t.matches("[data-check-all]")) {
      var scope = t.closest("table") || t.closest("[data-check-scope]") || document;
      $$("input[data-row-check]", scope).forEach(function (b) { b.checked = t.checked; });
      syncCheckAll(scope);
    } else if (t.matches && t.matches("input[data-row-check]")) {
      var s = t.closest("table") || t.closest("[data-check-scope]");
      syncCheckAll(s);
    }
  });

  document.addEventListener("click", function (e) {
    var btn = e.target instanceof Element && e.target.closest("table[data-sortable] .th-sort");
    if (!btn) return;
    var th = btn.closest("th");
    var table = btn.closest("table");
    var tbody = table.tBodies[0];
    if (!tbody) return;
    var col = th.cellIndex;
    var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    $$("th", table).forEach(function (h) { h.setAttribute("aria-sort", "none"); });
    th.setAttribute("aria-sort", dir);
    var rows = $$("tr", tbody);
    rows.sort(function (a, b) {
      var av = a.cells[col].getAttribute("data-sort-value") || a.cells[col].textContent.trim();
      var bv = b.cells[col].getAttribute("data-sort-value") || b.cells[col].textContent.trim();
      var an = parseFloat(av.replace(/[^0-9.-]/g, ""));
      var bn = parseFloat(bv.replace(/[^0-9.-]/g, ""));
      var numeric = /^[^A-Za-z]*$/.test(av) && /^[^A-Za-z]*$/.test(bv) && !isNaN(an) && !isNaN(bn);
      var cmp = numeric ? an - bn : String(av).localeCompare(String(bv));
      return dir === "ascending" ? cmp : -cmp;
    });
    rows.forEach(function (r) { tbody.appendChild(r); });
  });

  /* ---------- Calendar ---------- */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  var DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function isoDate(y, m, d) {
    return y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  function renderCalendar(cal) {
    var grid = $("[data-calendar-grid]", cal);
    if (!grid) return;
    var y = Number(cal.dataset.year);
    var m = Number(cal.dataset.month);
    var selected = cal.dataset.selected || "";
    var titleM = $("[data-calendar-month]", cal);
    var titleY = $("[data-calendar-year]", cal);
    if (titleM) titleM.textContent = MONTHS[m];
    if (titleY) titleY.textContent = String(y);

    var firstDay = new Date(y, m, 1).getDay();
    var offset = (firstDay + 6) % 7;
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var daysInPrev = new Date(y, m, 0).getDate();
    var cells = [];
    for (var i = offset - 1; i >= 0; i--) cells.push({ d: daysInPrev - i, y: m === 0 ? y - 1 : y, m: m === 0 ? 11 : m - 1, outside: true });
    for (var d = 1; d <= daysInMonth; d++) cells.push({ d: d, y: y, m: m, outside: false });
    var nextDay = 1;
    while (cells.length % 7 !== 0) cells.push({ d: nextDay++, y: m === 11 ? y + 1 : y, m: m === 11 ? 0 : m + 1, outside: true });

    var now = new Date();
    var todayIso = isoDate(now.getFullYear(), now.getMonth(), now.getDate());
    var html = WEEKDAYS.map(function (w) { return '<span class="calendar-weekday" aria-hidden="true">' + w + "</span>"; }).join("");
    cells.forEach(function (c) {
      var iso = isoDate(c.y, c.m, c.d);
      var cls = "calendar-day" + (c.outside ? " is-outside" : "") + (iso === todayIso ? " is-today" : "");
      html += '<button class="' + cls + '" type="button" data-date="' + iso + '" aria-pressed="' + (iso === selected ? "true" : "false") + '" aria-label="' + MONTHS[c.m] + " " + c.d + ", " + c.y + '">' + c.d + "</button>";
    });
    grid.innerHTML = html;

    var selEl = $("[data-calendar-selected]", cal);
    if (selEl) {
      if (selected) {
        var p = selected.split("-").map(Number);
        var dt = new Date(p[0], p[1] - 1, p[2]);
        selEl.textContent = DAY_NAMES[dt.getDay()] + ", " + MONTHS[p[1] - 1].slice(0, 3) + " " + p[2];
      } else {
        selEl.textContent = "No date selected";
      }
    }
  }

  $$("[data-calendar]").forEach(renderCalendar);

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var nav = target.closest("[data-calendar-prev], [data-calendar-next]");
    if (nav) {
      var cal = nav.closest("[data-calendar]");
      var y = Number(cal.dataset.year), m = Number(cal.dataset.month);
      if (nav.hasAttribute("data-calendar-next")) { m++; if (m > 11) { m = 0; y++; } }
      else { m--; if (m < 0) { m = 11; y--; } }
      cal.dataset.year = String(y);
      cal.dataset.month = String(m);
      renderCalendar(cal);
      return;
    }
    var day = target.closest(".calendar-day");
    if (day) {
      var host = day.closest("[data-calendar]");
      if (!host) return;
      e.preventDefault();
      host.dataset.selected = day.getAttribute("data-date");
      renderCalendar(host);
      var bound = host.getAttribute("data-calendar-target");
      if (bound) {
        var field = document.getElementById(bound);
        if (field) field.value = host.dataset.selected;
      }
    }
  });

  /* ---------- Sortable list ---------- */
  function getDragAfterElement(list, y) {
    var els = $$(".sort-item:not(.is-dragging)", list);
    return els.reduce(function (closest, child) {
      var box = child.getBoundingClientRect();
      var offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) return { offset: offset, element: child };
      return closest;
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
  }

  $$("[data-sort-list]").forEach(function (list) {
    var dragging = null;
    list.addEventListener("dragstart", function (e) {
      var item = e.target instanceof Element && e.target.closest(".sort-item");
      if (!item) return;
      dragging = item;
      item.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", item.textContent.trim()); } catch (err) {}
      }
    });
    list.addEventListener("dragend", function () {
      if (dragging) dragging.classList.remove("is-dragging");
      dragging = null;
      $$(".sort-index", list).forEach(function (el, i) { el.textContent = String(i + 1).padStart(2, "0"); });
    });
    list.addEventListener("dragover", function (e) {
      if (!dragging) return;
      e.preventDefault();
      var after = getDragAfterElement(list, e.clientY);
      if (after == null) list.appendChild(dragging);
      else if (after !== dragging) list.insertBefore(dragging, after);
    });
    list.addEventListener("drop", function (e) { e.preventDefault(); });
  });

  /* ---------- Carousel ---------- */
  $$("[data-carousel]").forEach(function (car) {
    var track = $("[data-carousel-track]", car);
    if (!track) return;
    var prev = $("[data-carousel-prev]", car);
    var next = $("[data-carousel-next]", car);
    var dots = $$(".carousel-dot", car);
    function stepSize() {
      var slide = $(".carousel-slide", track);
      return slide ? slide.getBoundingClientRect().width + 16 : 340;
    }
    var raf = null;
    function update() {
      raf = null;
      var max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
      var idx = Math.min(dots.length - 1, Math.round(track.scrollLeft / stepSize()));
      dots.forEach(function (d, i) { d.classList.toggle("is-active", i === idx); });
    }
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -stepSize(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: stepSize(), behavior: "smooth" }); });
    track.addEventListener("scroll", function () { if (!raf) raf = window.requestAnimationFrame(update); }, { passive: true });
    update();
  });

  /* ---------- Command palette ---------- */
  function visibleCommandItems(dlg) {
    return $$("[data-command-item]", dlg).filter(function (item) { return !item.hidden && item.offsetParent !== null; });
  }

  function setCommandActive(dlg, index) {
    var items = visibleCommandItems(dlg);
    items.forEach(function (it, i) { it.setAttribute("data-active", i === index ? "true" : "false"); });
    if (items[index] && items[index].scrollIntoView) items[index].scrollIntoView({ block: "nearest" });
  }

  function filterCommand(dlg) {
    if (!dlg) return;
    var input = $("[data-command-input]", dlg);
    var q = ((input && input.value) || "").trim().toLowerCase();
    var items = $$("[data-command-item]", dlg);
    var count = 0;
    items.forEach(function (item) {
      var hay = ((item.getAttribute("data-keywords") || "") + " " + item.textContent).toLowerCase();
      var match = !q || q.split(/\s+/).every(function (part) { return hay.indexOf(part) !== -1; });
      item.hidden = !match;
      if (match) count++;
    });
    $$("[data-command-group]", dlg).forEach(function (group) {
      var any = $$("[data-command-item]", group).some(function (i) { return !i.hidden; });
      group.hidden = !any;
    });
    var empty = $("[data-command-empty]", dlg);
    if (empty) empty.hidden = count > 0;
    setCommandActive(dlg, 0);
    var counter = $("[data-command-count]", dlg);
    if (counter) counter.textContent = count + " result" + (count === 1 ? "" : "s");
  }

  function openCommand(dlg) {
    if (!dlg) return;
    if (!dlg.open) dlg.showModal();
    var input = $("[data-command-input]", dlg);
    if (input) { input.value = ""; filterCommand(dlg); setTimeout(function () { input.focus(); input.select(); }, 30); }
  }

  function resolveDialog(ref) {
    if (!ref) return $("[data-command-global]");
    if (ref.charAt(0) === "#" || ref.charAt(0) === ".") {
      try { return document.querySelector(ref); } catch (err) { return null; }
    }
    return document.getElementById(ref) || $("[data-command-global]");
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var opener = target.closest("[data-command-open]");
    if (opener) {
      e.preventDefault();
      var dlg = resolveDialog(opener.getAttribute("data-command-open"));
      if (dlg) openCommand(dlg);
      return;
    }
    var item = target.closest("[data-command-item]");
    if (item) {
      var host = item.closest("[data-command]");
      if (host) setTimeout(function () { if (host.open) host.close(); }, 0);
    }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.matches && t.matches("[data-command-input]")) filterCommand(t.closest("[data-command]"));
  });

  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (!t.closest || !t.matches("[data-command-input]")) return;
    var dlg = t.closest("[data-command]");
    var items = visibleCommandItems(dlg);
    if (!items.length) return;
    var idx = items.findIndex(function (i) { return i.getAttribute("data-active") === "true"; });
    if (idx < 0) idx = 0;
    if (e.key === "ArrowDown") { e.preventDefault(); setCommandActive(dlg, (idx + 1) % items.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setCommandActive(dlg, (idx - 1 + items.length) % items.length); }
    else if (e.key === "Enter") { e.preventDefault(); items[idx].click(); }
  });

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && String(e.key).toLowerCase() === "k") {
      var dlg = $("[data-command-global]");
      if (!dlg) return;
      e.preventDefault();
      if (dlg.open) dlg.close();
      else openCommand(dlg);
    }
  });

  /* ---------- Dismissible banners ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target instanceof Element && e.target.closest("[data-banner-close]");
    if (!btn) return;
    var banner = btn.closest(".banner");
    if (banner) banner.remove();
  });

  /* ---------- Generic toggle buttons (single-select inside [data-toggle-group]) ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target instanceof Element && e.target.closest("button[data-toggle]");
    if (!btn) return;
    var group = btn.closest("[data-toggle-group]");
    if (group) {
      $$("button[data-toggle]", group).forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.classList.toggle("is-active", on);
      });
    } else {
      var next = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", next ? "true" : "false");
      btn.classList.toggle("is-active", next);
    }
  });

  /* ---------- Initial indeterminate checkboxes ---------- */
  $$("[data-indeterminate]").forEach(function (el) { el.indeterminate = true; });

  window.YunnUI = {
    showToast: showToast,
    openCommand: openCommand,
    closeDropdowns: closeDropdowns,
    copyText: copyText
  };
})();
