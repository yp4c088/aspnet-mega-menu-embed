# Mega Menu Embed

左側主模組固定顯示、hover 才浮出右側程式（依分類分欄）、無圖示的 Mega Menu。
右側預設不佔版面（`mode: "flyout"`）；想要左右固定並排可設 `mode: "inline"`（或 `data-mode="inline"`）。
**一支 JS 嵌入任何 Web 程式**：ASP.NET Razor（Core / MVC 5）、Web Forms、JSP、PHP、React、Vue、純 HTML。
選單資料由各系統自己的後端 API 提供（權限在後端過濾），前端元件共用同一份、集中更新。

![版型](https://img.shields.io/badge/layout-left%20modules%20%2B%20grouped%20programs-6c5ce7)
![依賴](https://img.shields.io/badge/dependencies-none-brightgreen)

## 線上範例

`index.html` 是可直接開啟的範例頁（假節點資料）。
推上 GitHub 後到 Settings → Pages 選 `main` 分支根目錄，即可產生線上 Demo 網址。

## 快速開始（任何 Web 程式）

```html
<div data-mega-menu data-src="/api/menu" data-title="模組"></div>
<script src="/lib/mega-menu/mega-menu.embed.js" defer></script>
```

就這樣。`/api/menu` 回傳的 JSON 格式見 [docs/json-contract.md](docs/json-contract.md)，
範例資料見 [data/menu.sample.json](data/menu.sample.json)。

## ASP.NET Razor 嵌入

### ASP.NET Core（TagHelper）

1. `dist/mega-menu.embed.js` 放到 `wwwroot/lib/mega-menu/`
2. 複製 `examples/aspnet-core/` 的 TagHelper、Controller、Models、Services（`YourApp` 改成專案 namespace）
3. `_ViewImports.cshtml` 加一行：

```cshtml
@addTagHelper *, YourApp
```

4. `_Layout.cshtml` 放選單：

```cshtml
<mega-menu src="/api/menu" title="模組"></mega-menu>
```

### ASP.NET MVC 5（HtmlHelper）

複製 `examples/aspnet-mvc5/`，`_Layout.cshtml` 寫：

```cshtml
@using YourApp.Helpers
@Html.MegaMenu("/Menu/GetMenu")
```

### Web Forms

`examples/webforms/` 是伺服器端 render 的 UserControl 版（不走 API），
或直接用上面的兩行 HTML 嵌入法指向你們的 JSON API 也可以。

## 其他框架

| 框架 | 範例 |
|---|---|
| JSP | [examples/jsp/index.jsp](examples/jsp/index.jsp) |
| PHP | [examples/php/index.php](examples/php/index.php) |
| React | [examples/react/MegaMenu.jsx](examples/react/MegaMenu.jsx) |
| Vue 3 | [examples/vue/MegaMenu.vue](examples/vue/MegaMenu.vue) |

## JS API

```js
const menu = MegaMenu.mount('#menu', {
  src: '/api/menu',          // 或 data: [...] 直接給資料
  title: '模組',
  allUrl: '/programs',       // 左下「全部程式」連結（選填）
  mode: 'flyout',            // flyout=左固定、hover 浮出右側（預設）；inline=左右並排
  hoverDelay: 150,           // hover 意圖延遲 ms
  defaultIndex: 0,
  theme: { accent: '#6c5ce7', hover: '#f1f0f7' },  // CSS 變數換色
  onSelect: (detail) => {    // detail = { module, group, item }
    // 回傳 false 攔截導航（SPA 路由在這裡接）
  }
});
menu.refresh();   // 重新抓 API（權限變更後）
menu.activate(2); // 切到第 3 個模組（flyout 會一併展開）
menu.open(); menu.close(); // flyout 手動展開/收起
menu.destroy();   // 移除（SPA 換頁時）
```

也可以監聽事件：`document.addEventListener('mega-menu:select', e => ...)`，
`e.preventDefault()` 同樣可攔截導航。

宣告式屬性：`data-src`、`data-title`、`data-all-url`、`data-all-label`、`data-hover-delay`、`data-mode="flyout|inline"`、`data-shadow="false"`。
資料也能內嵌在頁面裡（不打 API）：

```html
<div data-mega-menu>
  <script type="application/json">[ ...選單 JSON... ]</script>
</div>
```

## 為什麼這樣設計（多系統共用）

- **Shadow DOM 隔離樣式**：宿主系統的 CSS 不會污染選單、選單也不會污染宿主，塞進任何舊系統都不打架。
  不想要隔離可設 `data-shadow="false"`，並自行引用 `dist/mega-menu.css`。
- **資料與畫面分離**：每個系統提供自己的 `/api/menu`（各自做權限過濾），元件只認 JSON 契約。
- **集中更新**：把 `mega-menu.embed.js` 放在內部靜態站台並帶版號
  （例如 `https://intranet.example.com/mega-menu/1.0.0/mega-menu.embed.js`），
  各系統引用同一支，改版只改一處；引用時建議加 SRI `integrity` 雜湊。
  注意：JS 可以跨網域引用，但**選單 API 建議同網域**，避免 CORS 與登入 Cookie（SameSite）問題。
- **安全**：資料一律以 `textContent` 建 DOM（不用 innerHTML 拼資料），
  `url` 只允許 http/https 與相對路徑；權限在後端過濾，沒權限的程式不回傳。
- **無障礙與裝置**：鍵盤 ↑↓/Home/End、aria tab 語意、觸控點選；
  依容器寬度自動切換版型（≤720px 改上方橫向模組列），塞進窄欄位也正常。

## 專案結構

```
├─ index.html                  GitHub Pages 範例頁
├─ dist/
│  ├─ mega-menu.embed.js       嵌入元件本體（單檔，含 CSS）
│  └─ mega-menu.css            不用 Shadow DOM 時的外掛樣式
├─ data/menu.sample.json       假節點範例資料
├─ docs/json-contract.md       選單 JSON 契約
└─ examples/
   ├─ aspnet-core/             TagHelper + API Controller
   ├─ aspnet-mvc5/             HtmlHelper + Json Controller
   ├─ webforms/                UserControl 版
   ├─ jsp/ php/ react/ vue/    其他框架嵌入範例
```

## 授權

尚未決定。公開發佈前請先選定授權（例如 MIT）並加入 LICENSE 檔；
若為公司內部使用，建議建 private repository。
