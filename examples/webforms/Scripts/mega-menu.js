/* Mega Menu 切換邏輯（原生 JS，不依賴 jQuery）
   - hover：150ms 意圖延遲，滑鼠路過左列或往右斜移時不亂跳
   - click / focus：觸控與鍵盤可用
   - 方向鍵 ↑ ↓、Home、End：在左側模組間移動
   頁面上有幾個 [data-mm] 就各自獨立運作。 */
(function () {
  "use strict";
  var HOVER_DELAY = 150;

  document.querySelectorAll("[data-mm]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-mm-tab]"));
    var panels = Array.prototype.slice.call(root.querySelectorAll("[data-mm-panel]"));
    var timer = null;

    function activate(index, focusTab) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.classList.toggle("mm-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel, i) { panel.hidden = i !== index; });
      if (focusTab) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { activate(i, false); }, HOVER_DELAY);
      });
      tab.addEventListener("mouseleave", function () { clearTimeout(timer); });
      tab.addEventListener("click", function () { activate(i, false); });
      tab.addEventListener("focus", function () { activate(i, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); activate(next, true); }
      });
    });
  });
})();
