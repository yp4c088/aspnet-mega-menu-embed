# 選單 JSON 契約

所有後端（ASP.NET Core / MVC 5 / Web Forms / JSP / PHP…）只要回傳這個格式，
同一支 `dist/mega-menu.embed.js` 就能嵌入。範例資料見 `data/menu.sample.json`（假節點）。

```json
[
  {
    "name": "人事行政",
    "groups": [
      {
        "title": "員工資料",
        "items": [
          { "name": "員工基本資料", "url": "/Hr/Employee" },
          { "name": "組織與職位", "url": "/Hr/Org", "target": "_blank" }
        ]
      }
    ]
  }
]
```

| 層級 | 欄位 | 說明 |
|---|---|---|
| 模組 | `name` | 左側主選單名稱 |
| 模組 | `groups` | 分類陣列（右側每一欄） |
| 分類 | `title` | 欄位標題 |
| 分類 | `items` | 程式陣列 |
| 程式 | `name` / `url` | 連結文字與網址（相對或絕對皆可） |
| 程式 | `target` | 選填，`"_blank"` 開新分頁（自動加 `rel="noopener"`） |

注意：

- camelCase 與 PascalCase 都接受（ASP.NET Core 預設 camelCase、MVC 5 預設 PascalCase，不用另外轉）。
- 也可以包一層 `{ "modules": [...] }`。
- **權限在後端過濾**：沒權限的程式不要回傳。只靠前端隱藏，使用者看原始碼就找得到網址。
- 左側程式數量由前端自動計算，後端不用提供。
- `url` 只允許 http/https 與相對路徑，`javascript:` 等 scheme 會被前端擋成 `#`。
