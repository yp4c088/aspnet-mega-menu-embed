<?php // PHP 嵌入：跟純 HTML 一樣兩行，data-src 指向回 JSON 的 menu.php ?>
<!DOCTYPE html>
<html lang="zh-Hant">
<head><meta charset="utf-8"><title>Mega Menu</title></head>
<body>
  <div data-mega-menu data-src="/api/menu.php" data-title="模組"></div>
  <script src="/js/mega-menu.embed.js" defer></script>
</body>
</html>
