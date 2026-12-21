# 表格整理格式規範（會考複習專用）

以後只要整理比較表或重點表，請一律依照本檔案的格式產生，並以 **Artifact HTML 頁面** 輸出，方便直接在右側視窗預覽閱讀。

---

## 1. 核心風格原則

- **純文字、最直接**：不使用表情符號（emoji）、裝飾圖示、花俏徽章、卡片堆疊或分頁（tabs）。
- **右側視窗可預覽**：以 Artifact `.html` 輸出（`UserFacing: true`、`RequestFeedback: false`），檔名使用英文小寫與底線，避免開啟成原始碼或路徑編碼問題。
- **大字體、高對比**：
  - 預設字體 **`17px`**，行高 **`1.6`**。
  - 右上角提供極簡字體切換：**標準（`15px`）／大（`17px`）／特大（`20px`）**。
- **配色跟隨系統主題**：一律使用注入的主題變數（`--background`、`--card`、`--content`、`--secondary`、`--border`、`--foreground`、`--muted-foreground`、`--primary`、`--primary-foreground`），不寫死深色或淺色色碼。

---

## 2. 表格視覺規範

- 外框與格線：`border: 1px solid var(--border)`、`border-collapse: collapse`、`width: 100%`。
- 欄位寬度：使用 `<colgroup>` 分配固定比例，避免窄視窗擠壓或必須大幅左右捲動。
- 內距與對齊：`padding: 12px 10px`、`vertical-align: top`、表頭置中加粗（底色 `--secondary`）、左側項目欄置中加粗（底色 `--secondary`）。
- 隔行換色：奇數列 `--card`、偶數列 `--content`，提升掃讀清晰度。
- 重點標示：表格內只用 **`<strong>` 粗體** 標出會考關鍵字，不亂加彩色標籤。

---

## 3. 三層次內容分級規範（所有科目通用）

往後所有會考科目的重點整理，一律依下列 **三層次（B／A／A++）** 區分內容深度，方便依程度循序複習：

- **B（基礎必讀）**：基本定義、核心概念、課本必背重點與基本題型；目標是穩拿基本分。
- **A（基礎進階）**：在基礎上往外延伸，強調跨概念連結、圖表判讀、常見變形題與易錯陷阱。
- **A++（資優進階）**：相當於資優生程度的挑戰內容，著重綜合推理、實驗設計分析、長題幹素養整合與高鑑別度題型。

---

## 4. 建議內容順序

1. **標題列**：單元名稱＋右上角「字體：標準／大／特大」切換鈕。
2. **主比較表**：核心特徵橫向比較，文字精簡直接；若為重點整理，依 **B／A／A++** 三層次呈現。
3. **例外補充**（選填）：單一框線段落列出常考特例。
4. **口訣**（選填）：單一置中框線區塊，一句話記憶。
5. **易混淆／常考陷阱對照表**（選填）：預設 3 欄（項目／正確分類或答案／關鍵原因，寬度建議 `30% / 22% / 48%`）。

---

## 5. HTML 模板骨架

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>標題名稱</title>
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
    body { font-size: 16px; line-height: 1.6; }
    table { border-collapse: collapse; width: 100%; }
    th, td {
      border: 1px solid var(--border);
      padding: 12px 10px;
      vertical-align: top;
      text-align: left;
      word-break: break-word;
    }
    th {
      background-color: var(--secondary);
      color: var(--foreground);
      font-weight: 700;
      text-align: center;
    }
    tbody tr:nth-child(even) td { background-color: var(--content); }
    tbody tr:nth-child(odd) td { background-color: var(--card); }
    td.row-head {
      background-color: var(--secondary) !important;
      font-weight: 700;
      white-space: nowrap;
      text-align: center;
    }
  </style>
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-4 sm:p-5">
  <div id="content" class="max-w-4xl mx-auto space-y-6" style="font-size: 17px;">

    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
      <h1 class="font-bold m-0" style="font-size: 1.35em;">標題名稱</h1>
      <div class="flex items-center gap-1.5" style="font-size: 14px;">
        <span class="text-[var(--muted-foreground)] mr-1">字體：</span>
        <button type="button" data-size="15px" class="sz-btn px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer">標準</button>
        <button type="button" data-size="17px" class="sz-btn px-2.5 py-1 rounded border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer font-bold">大</button>
        <button type="button" data-size="20px" class="sz-btn px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer">特大</button>
      </div>
    </div>

    <div class="w-full overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>項目</th>
            <th>類別 A</th>
            <th>類別 B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="row-head">特徵一</td>
            <td><strong>關鍵字</strong>說明</td>
            <td><strong>關鍵字</strong>說明</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 選填：例外補充 -->
    <p class="m-0 px-3 py-2.5 border border-[var(--border)] bg-[var(--card)]" style="font-size: 0.92em;">
      <strong>例外補充：</strong>內容說明。
    </p>

    <!-- 選填：口訣 -->
    <div class="px-4 py-3 border border-[var(--border)] bg-[var(--secondary)] text-center font-bold">
      口訣：這裡放一句話記憶口訣。
    </div>

    <!-- 選填：易混淆對照表 -->
    <div class="space-y-2">
      <h2 class="font-bold m-0" style="font-size: 1.15em;">容易搞混的項目</h2>
      <table>
        <colgroup>
          <col style="width: 30%;" />
          <col style="width: 22%;" />
          <col style="width: 48%;" />
        </colgroup>
        <thead>
          <tr>
            <th>項目</th>
            <th>正確分類</th>
            <th>關鍵原因</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>名稱</strong></td>
            <td>分類</td>
            <td>說明原因</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>

  <script>
    const content = document.getElementById('content');
    const btns = document.querySelectorAll('.sz-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        content.style.fontSize = btn.dataset.size;
        btns.forEach(b => {
          b.className = 'sz-btn px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer';
        });
        btn.className = 'sz-btn px-2.5 py-1 rounded border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer font-bold';
      });
    });
  </script>
</body>
</html>
```
