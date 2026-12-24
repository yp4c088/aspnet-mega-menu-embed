<%-- JSP 嵌入：跟純 HTML 一樣兩行，data-src 指向你們的選單 API（Servlet 回 JSON） --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<!DOCTYPE html>
<html lang="zh-Hant">
<head><meta charset="utf-8"><title>Mega Menu</title></head>
<body>
  <div data-mega-menu data-src="${pageContext.request.contextPath}/api/menu" data-title="模組"></div>
  <script src="${pageContext.request.contextPath}/js/mega-menu.embed.js" defer></script>
</body>
</html>
