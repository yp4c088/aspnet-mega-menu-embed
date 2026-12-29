/*!
 * Mega Menu Embed v1.1.0
 * 左側模組固定顯示、hover 才浮出右側分類程式（mode:"flyout"，預設；無圖示），
 * 也可 mode:"inline" 左右固定並排。可嵌入任何 Web 程式：
 * ASP.NET Razor / MVC / Web Forms、JSP、PHP、React、Vue、純 HTML。
 *
 * 最簡單用法（資料從後端 API 來，權限由後端過濾）：
 *   <div data-mega-menu data-src="/api/menu" data-title="模組"></div>
 *   <script src="/lib/mega-menu/mega-menu.embed.js" defer></script>
 *
 * 或用 JS API：
 *   var menu = MegaMenu.mount('#menu', { src: '/api/menu' });
 *   menu.refresh(); menu.destroy();
 *
 * 預設用 Shadow DOM 隔離樣式，宿主系統的 CSS 不會污染選單、選單也不會污染宿主。
 * 資料一律用 textContent 建立 DOM，不用 innerHTML 拼資料，避免 XSS。
 */
(function (global) {
  "use strict";

  var VERSION = "1.1.0";
  var instanceSeq = 0;
  var currentScript = document.currentScript;

  var CSS = [
    ":host{display:block}",
    ".mm-wrap{container-type:inline-size;font-family:'Microsoft JhengHei','Noto Sans TC',system-ui,sans-serif}",
    ".mm{display:flex;background:var(--mm-bg,#fff);border:1px solid var(--mm-border,#e6e6ee);",
    "border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(20,18,60,.08);",
    "min-height:430px;color:var(--mm-text,#1c1b2e)}",
    ".mm *{box-sizing:border-box}",
    ".mm-left{width:300px;flex:0 0 300px;border-right:1px solid var(--mm-border,#ececf3);padding:18px 14px}",
    ".mm-left h2{font-size:17px;margin:2px 10px 14px}",
    ".mm-mod{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;",
    "border:0;background:none;padding:12px;border-radius:9px;font-size:15px;cursor:pointer;color:inherit;font-family:inherit;white-space:nowrap}",
    ".mm-count{color:var(--mm-muted,#9a99ad);font-size:13px}",
    ".mm-mod:hover,.mm-mod.mm-active{background:var(--mm-hover,#f1f0f7);font-weight:700}",
    ".mm-mod:focus-visible,.mm a:focus-visible{outline:2px solid var(--mm-accent,#6c5ce7);outline-offset:2px}",
    ".mm-all{margin:18px 10px 0;font-size:12px;letter-spacing:.08em;font-weight:700}",
    ".mm-all a{color:inherit;text-decoration:none}",
    ".mm-right{flex:1;padding:24px 28px;min-width:0}",
    ".mm-panel[hidden]{display:none}",
    ".mm-panel h3{margin:0 0 18px;font-size:18px}",
    ".mm-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:26px 32px}",
    ".mm-cat h4{margin:0 0 10px;font-size:13px;letter-spacing:.06em;color:var(--mm-accent,#6c5ce7)}",
    ".mm-cat a{display:block;padding:6px 8px;margin:0 -8px;border-radius:7px;color:inherit;text-decoration:none;font-size:15px}",
    ".mm-cat a:hover{background:var(--mm-hover,#f1f0f7)}",
    ".mm-msg{padding:24px 28px;color:var(--mm-muted,#666)}",
    ".mm-retry{margin-left:10px;padding:5px 12px;border:1px solid var(--mm-border,#ccc);",
    "border-radius:7px;background:none;cursor:pointer;color:inherit;font-family:inherit}",
    /* flyout：左側固定，右側 hover/聚焦才浮出，不佔版面 */
    ".mm-flyout{display:block;position:relative;width:300px;min-height:0;overflow:visible}",
    ".mm-flyout .mm-left{width:auto;border-right:0}",
    ".mm-flyout .mm-right{position:absolute;top:0;left:calc(100% + 8px);z-index:50;",
    "width:max-content;max-width:min(760px,calc(100vw - 350px));max-height:85vh;overflow:auto;",
    "background:var(--mm-bg,#fff);border:1px solid var(--mm-border,#e6e6ee);border-radius:14px;",
    "box-shadow:0 18px 44px rgba(20,18,60,.16);opacity:0;visibility:hidden;",
    "transform:translateX(-6px);transition:opacity .16s ease,transform .16s ease,visibility .16s}",
    /* 滑鼠從左欄移到右欄的 8px 空隙也算在選單內，不會閃爍關閉 */
    ".mm-flyout .mm-right::before{content:'';position:absolute;top:0;bottom:0;left:-9px;width:9px}",
    ".mm-flyout.mm-open .mm-right{opacity:1;visibility:visible;transform:none}",
    /* flyout 彈出層不顯示模組標題與次分類標題，直接列程式 */
    ".mm-flyout .mm-panel h3,.mm-flyout .mm-cat h4{display:none}",
    ".mm-flyout .mm-cols{display:flex;gap:8px 36px}",
    ".mm-flycol{min-width:200px}",
    ".mm-flycol a{display:block;padding:6px 8px;margin:0 -8px;border-radius:7px;color:inherit;text-decoration:none;font-size:15px;white-space:nowrap}",
    ".mm-flycol a:hover{background:var(--mm-hover,#f1f0f7)}",
    "@media (prefers-reduced-motion:reduce){.mm-flyout .mm-right{transition:none}}",
    /* 依「容器寬度」切換版型：選單被塞進窄欄位時也會自動變上方橫向列 */
    "@container (max-width:720px){",
    ".mm{flex-direction:column}",
    ".mm-left{width:auto;flex:none;border-right:0;border-bottom:1px solid var(--mm-border,#ececf3);padding:12px}",
    ".mm-left h2,.mm-all{display:none}",
    ".mm-mods{display:flex;overflow-x:auto;gap:6px}",
    ".mm-mod{width:auto;white-space:nowrap}",
    ".mm-count{display:none}",
    ".mm-right{padding:18px}",
    /* 窄容器沒有空間浮出，flyout 退回上下並排、右側固定顯示 */
    ".mm-flyout{width:auto}",
    ".mm-flyout .mm-right{position:static;width:auto;min-width:0;max-height:none;overflow:visible;",
    "border:0;border-radius:0;box-shadow:none;opacity:1;visibility:visible;transform:none}}"
  ].join("\n");

  /* ---------- 資料正規化：接受 camelCase（ASP.NET Core）與 PascalCase（MVC 5） ---------- */
  function pick(obj, key) {
    if (!obj) return undefined;
    if (obj[key] !== undefined) return obj[key];
    var pascal = key.charAt(0).toUpperCase() + key.slice(1);
    return obj[pascal];
  }
  function normalize(raw) {
    var modules = Array.isArray(raw) ? raw : (pick(raw, "modules") || []);
    return modules.map(function (m) {
      return {
        name: String(pick(m, "name") || ""),
        groups: (pick(m, "groups") || []).map(function (g) {
          return {
            title: String(pick(g, "title") || ""),
            items: (pick(g, "items") || []).map(function (it) {
              if (typeof it === "string") return { name: it, url: "#" };
              return {
                name: String(pick(it, "name") || ""),
                url: String(pick(it, "url") || "#"),
                target: pick(it, "target") || ""
              };
            })
          };
        })
      };
    });
  }

  /* 只允許 http/https/相對路徑，擋 javascript:、data: 等危險 scheme */
  function safeUrl(url) {
    try {
      var u = new URL(url, global.location.href);
      if (u.protocol === "http:" || u.protocol === "https:") return url;
      return "#";
    } catch (e) { return "#"; }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function mount(target, options) {
    var host = typeof target === "string" ? document.querySelector(target) : target;
    if (!host) throw new Error("MegaMenu: 找不到掛載元素 " + target);
    options = options || {};

    var opts = {
      src: options.src || host.getAttribute("data-src") || "",
      data: options.data || null,
      title: options.title || host.getAttribute("data-title") || "模組",
      allLabel: options.allLabel || host.getAttribute("data-all-label") || "全部程式 →",
      allUrl: options.allUrl || host.getAttribute("data-all-url") || "",
      hoverDelay: options.hoverDelay != null ? options.hoverDelay
        : parseInt(host.getAttribute("data-hover-delay") || "150", 10),
      defaultIndex: options.defaultIndex || 0,
      /* flyout（預設）：左固定、hover 浮出右側；inline：左右固定並排（v1.0 版型） */
      mode: (options.mode || host.getAttribute("data-mode") || "flyout") === "inline"
        ? "inline" : "flyout",
      shadow: options.shadow !== false && host.getAttribute("data-shadow") !== "false",
      credentials: options.credentials || "same-origin",
      headers: options.headers || {},
      theme: options.theme || {},
      onSelect: options.onSelect || null,
      nonce: options.nonce || (currentScript && currentScript.nonce) || ""
    };

    /* 內嵌 JSON：<script type="application/json" data-menu-data>[...]</script> */
    if (!opts.data && !opts.src) {
      var inline = host.querySelector('script[type="application/json"]');
      if (inline) {
        try { opts.data = JSON.parse(inline.textContent); }
        catch (e) { /* 解析失敗走錯誤訊息 */ opts.data = null; }
      }
    }

    var idPrefix = "mm" + (++instanceSeq) + "-";
    var root;
    if (opts.shadow && host.attachShadow) {
      root = host.shadowRoot || host.attachShadow({ mode: "open" });
      root.innerHTML = "";
    } else {
      root = host;
      root.innerHTML = "";
      if (!document.getElementById("mega-menu-embed-style")) {
        var shared = el("style");
        shared.id = "mega-menu-embed-style";
        if (opts.nonce) shared.nonce = opts.nonce;
        shared.textContent = CSS;
        document.head.appendChild(shared);
      }
    }
    if (opts.shadow && host.attachShadow) {
      var style = el("style");
      if (opts.nonce) style.nonce = opts.nonce;
      style.textContent = CSS;
      root.appendChild(style);
    }
    host.setAttribute("data-mm-initialized", "true");

    var wrap = el("div", "mm-wrap");
    Object.keys(opts.theme).forEach(function (key) {
      wrap.style.setProperty("--mm-" + key, opts.theme[key]);
    });
    root.appendChild(wrap);

    var modules = [];
    var active = opts.defaultIndex;
    var tabs = [], panels = [], timer = null, closeTimer = null, destroyed = false;
    var navEl = null;

    function setOpen(open) {
      if (opts.mode !== "flyout" || !navEl) return;
      clearTimeout(closeTimer);
      navEl.classList.toggle("mm-open", open);
      tabs.forEach(function (tab) { tab.setAttribute("aria-expanded", open ? "true" : "false"); });
    }
    function scheduleClose() {
      if (opts.mode !== "flyout") return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { setOpen(false); }, 220);
    }

    function activate(index, focusTab) {
      if (!tabs.length) return;
      active = Math.max(0, Math.min(index, tabs.length - 1));
      tabs.forEach(function (tab, i) {
        var on = i === active;
        tab.classList.toggle("mm-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel, i) { panel.hidden = i !== active; });
      if (focusTab) tabs[active].focus();
    }

    function renderMessage(text, withRetry) {
      wrap.innerHTML = "";
      var nav = el("nav", "mm");
      var msg = el("div", "mm-msg", text);
      if (withRetry) {
        var btn = el("button", "mm-retry", "重新載入");
        btn.type = "button";
        btn.addEventListener("click", function () { load(); });
        msg.appendChild(btn);
      }
      nav.appendChild(msg);
      wrap.appendChild(nav);
    }

    function render() {
      wrap.innerHTML = "";
      tabs = []; panels = [];
      if (!modules.length) { renderMessage("目前沒有可用的程式。", false); return; }

      var nav = el("nav", "mm" + (opts.mode === "flyout" ? " mm-flyout" : ""));
      navEl = nav;
      nav.setAttribute("aria-label", "主選單");
      if (opts.mode === "flyout") {
        /* 滑鼠在左欄或浮出右欄內都保持開啟，離開整個選單才收起 */
        nav.addEventListener("mouseenter", function () { clearTimeout(closeTimer); });
        nav.addEventListener("mouseleave", scheduleClose);
        nav.addEventListener("focusin", function () { setOpen(true); });
        nav.addEventListener("focusout", function (e) {
          if (!nav.contains(e.relatedTarget)) setOpen(false);
        });
        nav.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { setOpen(false); tabs[active] && tabs[active].focus(); }
        });
      }

      var left = el("div", "mm-left");
      left.appendChild(el("h2", "", opts.title));
      var mods = el("div", "mm-mods");
      mods.setAttribute("role", "tablist");
      mods.setAttribute("aria-orientation", "vertical");

      modules.forEach(function (m, i) {
        var count = m.groups.reduce(function (n, g) { return n + g.items.length; }, 0);
        var tab = el("button", "mm-mod");
        tab.type = "button";
        tab.id = idPrefix + "tab-" + i;
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", idPrefix + "panel-" + i);
        tab.appendChild(el("span", "", m.name));
        tab.appendChild(el("span", "mm-count", String(count)));

        if (opts.mode === "flyout") tab.setAttribute("aria-expanded", "false");
        tab.addEventListener("mouseenter", function () {
          clearTimeout(timer); clearTimeout(closeTimer);
          timer = setTimeout(function () { activate(i, false); setOpen(true); }, opts.hoverDelay);
        });
        tab.addEventListener("mouseleave", function () { clearTimeout(timer); });
        /* 觸控沒有 hover：點模組開啟右側，再點同一個收起 */
        tab.addEventListener("click", function () {
          var wasOpen = navEl && navEl.classList.contains("mm-open") && active === i;
          activate(i, false);
          setOpen(!wasOpen);
        });
        tab.addEventListener("focus", function () { activate(i, false); });
        tab.addEventListener("keydown", function (e) {
          var next = null;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tabs.length;
          else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = tabs.length - 1;
          if (next !== null) { e.preventDefault(); activate(next, true); }
        });

        tabs.push(tab);
        mods.appendChild(tab);
      });
      left.appendChild(mods);

      if (opts.allUrl) {
        var all = el("div", "mm-all");
        var allLink = el("a", "", opts.allLabel);
        allLink.href = safeUrl(opts.allUrl);
        all.appendChild(allLink);
        left.appendChild(all);
      }
      nav.appendChild(left);

      var right = el("div", "mm-right");
      modules.forEach(function (m, i) {
        var panel = el("section", "mm-panel");
        panel.id = idPrefix + "panel-" + i;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", idPrefix + "tab-" + i);
        panel.appendChild(el("h3", "", m.name));
        var cols = el("div", "mm-cols");
        /* flyout：不分次分類，依自然順序攤平，每欄滿 8 項再換下一欄 */
        var flat = [];
        m.groups.forEach(function (g) {
          g.items.forEach(function (item) { flat.push({ group: g.title, item: item }); });
        });
        var renderGroups = opts.mode === "flyout"
          ? Array.from({ length: Math.ceil(flat.length / 8) }, function (_, c) {
              return { title: "", flycol: true,
                       items: flat.slice(c * 8, c * 8 + 8).map(function (x) {
                         return Object.assign({ _group: x.group }, x.item);
                       }) };
            })
          : m.groups;
        renderGroups.forEach(function (g) {
          var cat = el("div", g.flycol ? "mm-flycol" : "mm-cat");
          if (!g.flycol) cat.appendChild(el("h4", "", g.title));
          g.items.forEach(function (item) {
            var a = el("a", "", item.name);
            a.href = safeUrl(item.url);
            if (item.target === "_blank") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            a.addEventListener("click", function (e) {
              var detail = { module: m.name, group: item._group || g.title, item: item };
              var evt = new CustomEvent("mega-menu:select", {
                detail: detail, bubbles: true, composed: true, cancelable: true
              });
              var notPrevented = host.dispatchEvent(evt);
              if (!notPrevented) e.preventDefault();
              if (opts.onSelect && opts.onSelect(detail, e) === false) e.preventDefault();
            });
            cat.appendChild(a);
          });
          cols.appendChild(cat);
        });
        panel.appendChild(cols);
        panels.push(panel);
        right.appendChild(panel);
      });
      nav.appendChild(right);
      wrap.appendChild(nav);
      activate(active, false);
    }

    function load() {
      if (opts.data) {
        modules = normalize(opts.data);
        render();
        return Promise.resolve(modules);
      }
      if (!opts.src) {
        renderMessage("選單尚未設定資料來源（data-src 或內嵌 JSON）。", false);
        return Promise.resolve([]);
      }
      renderMessage("選單載入中…", false);
      return fetch(opts.src, {
        credentials: opts.credentials,
        headers: Object.assign({ "Accept": "application/json" }, opts.headers)
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).then(function (json) {
        if (destroyed) return [];
        modules = normalize(json);
        render();
        return modules;
      }).catch(function () {
        if (!destroyed) renderMessage("選單載入失敗，請稍後再試。", true);
        return [];
      });
    }

    load();

    return {
      el: host,
      version: VERSION,
      activate: function (i) { activate(i, false); setOpen(true); },
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      setData: function (data) { opts.data = data; opts.src = ""; return load(); },
      refresh: function () { return load(); },
      destroy: function () {
        destroyed = true;
        clearTimeout(timer); clearTimeout(closeTimer);
        wrap.remove();
        host.removeAttribute("data-mm-initialized");
      }
    };
  }

  function autoInit(scope) {
    var nodes = (scope || document).querySelectorAll("[data-mega-menu]:not([data-mm-initialized])");
    return Array.prototype.map.call(nodes, function (node) { return mount(node); });
  }

  global.MegaMenu = { mount: mount, autoInit: autoInit, version: VERSION };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { autoInit(); });
  } else {
    autoInit();
  }
})(window);
