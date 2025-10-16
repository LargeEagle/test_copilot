
# 專案總覽 — React Shop

本文件記錄本倉庫中 React Shop 範例專案的開發目的、開發過程、架構、目標與維護註記，供日後貢獻者快速理解設計決策、執行與擴充或升級系統時參考。

## 1. 專案目的

React Shop 是一個以 React 和 Vite 建置的最小單頁商店範例。用途包括：

- 展示小型元件化 React 應用的結構。
- 作為前端初學者練習路由、狀態管理與簡單持久化的入門範本。
- 當作原型實驗場，用以快速試作購物車管理、商品列表與簡易結帳流程等功能。

## 2. 範疇與目標

短期目標：
- ✅ 提供可運作的商品列表、商品頁與購物車（包含新增/移除/數量調整）。
- ✅ 僅使用前端技術（無後端），並以 `localStorage` 暫存購物車資料以簡化流程。
- ✅ 使用 styled-components 實作響應式介面與深淺色主題切換功能（已從 Chakra UI 遷移）。
- ✅ 將程式碼轉換為 TypeScript 以提供更好的型別安全性與開發體驗。
- ✅ 實現跨平台相容的元件系統，支持 Web 和移動端。

長期目標（可選擴充）：
- 將 `localStorage` 替換為全域狀態管理（React Context、Redux 或 Zustand）。
- 新增後端 API（例如 Express、Fastify 或 serverless functions）來提供商品資料與處理訂單。
- 實作使用者驗證與訂單歷史功能。
- 加入測試（單元測試 + 整合測試）與 CI 流程檢查。

## 3. 專案結構

主要檔案與目錄：

- `index.html` — Vite 入口 HTML。
- `package.json` — npm 腳本與相依（typescript、vite、react、styled-components 等）。
- `tsconfig.json` — TypeScript 配置。
- `tsconfig.node.json` — Vite 使用的 TypeScript 配置。
- `src/types.ts` — TypeScript 型別定義。
- `src/main.tsx` — 應用啟動與路由、styled-components ThemeProvider。
- `src/App.tsx` — 全域路由、頁面版面與主題切換。
- `src/pages/Home.tsx` — 使用 styled-components 的響應式商品列表。
- `src/pages/Product.tsx` — 使用 styled-components 的商品詳情頁。
- `src/pages/Cart.tsx` — 使用 styled-components 的購物車介面。
- `src/components/ui/` — 跨平台基礎元件庫。
- `src/components/Carousel.tsx` — 跨平台輪播元件。
- `src/components/ProductCard.tsx` — 跨平台商品卡片元件。
- `src/utils/platform.ts` — 平台相容性工具。
- `src/seed/products.ts` — 包含型別的範例商品資料。
- `src/styles.css` — 最小化自訂樣式（主要使用 Chakra UI 樣式）。
- `docs/PROJECT_OVERVIEW.md` — 本文件。

## 4. 架構與資料流程

- 單頁應用（SPA），使用 `react-router-dom` 提供三個路由：`/`、`/product/:id`、`/cart`。
- 商品資料由本地模組 `src/seed/products.js` 提供。
- 購物車持久化：
  - 當在商品頁執行「加入購物車」時，`Product.jsx` 會更新 `localStorage`，儲存陣列格式的 `{ id, qty }`。
  - 在購物車頁載入時，`Cart.jsx` 會讀取 `localStorage` 並將 id 對應為商品詳情以顯示。
- 本範例不包含 API 或伺服器端程式碼：設計上為純前端示範以降低複雜度。
- 使用者介面與主題：
  - 使用 Chakra UI v2.8.1 提供一致性且無障礙的元件。
  - 透過 Chakra 的 `useColorMode` 實作深淺色主題切換與自動保存。
  - 使用 Chakra 的響應式屬性與 Grid/Stack 元件實作響應式版面。

## 5. 開發工作流程

本機開發快速啟動：

```bash
# 安裝相依套件（包含 Chakra UI）
npm install

# 啟動開發伺服器
npm run dev
```

主要功能：
- 頁首提供深淺色主題切換（月亮/太陽圖示）
- 自適應於手機、平板與桌面的響應式版面
- 透過 Chakra UI 原生元件提供無障礙支援
- 透過 Chakra 主題系統實現一致的間距與排版

生產建置與預覽：

```bash
npm run build
npm run preview
```

測試與 CI：
- 預設未包含測試。建議新增：
  - 使用 `jest` 與 `@testing-library/react` 做單元測試。
  - 建置 GitHub Actions 工作流程，在 Pull Request 時執行 lint 與測試。

## 6. 重要實作說明

- 圖片：
  - 範例圖片使用 `picsum.photos`，元件也加入 `onError` 處理器，當外部圖片載入失敗時會以內嵌的 SVG 佔位圖替代，確保介面不會破圖。

- 簡化取捨（Simplicity tradeoffs）：
  - 使用 `localStorage` 與同步讀寫簡單易懂，但不適合多分頁一致性或並發更新情境。
  - 目前對購物車數量未做輸入驗證或消毒（sanitization），投入生產前請補上檢查邏輯。

## 7. 程式風格與使用的模式

- 使用 TypeScript 提供型別安全性與更好的開發體驗。
- 使用具有 TypeScript 介面與型別的函式型 React 元件。
- 實作嚴格的型別檢查，為 props 和 state 提供完整的介面定義。
- 使用 `react-router-dom` v6 提供 client-side routing。
- 採用 Chakra UI 的樣式系統，透過元件屬性控制樣式。
- 最小化自訂 CSS，主要樣式透過 Chakra UI 的主題系統管理。

## 8. 維護與升級檢查表

在升級或維護此專案時，建議檢查或執行：

- 相依套件更新：
  - 檢查 `vite`、`react`、`react-dom`、`react-router-dom`、`@chakra-ui/react` 是否有破壞性變更。
  - 特別注意 Chakra UI 的主要版本更新，可能需要調整主題設定或元件用法。
  - 定期執行 `npm audit`。

- 狀態管理遷移：
  - 將購物車邏輯抽至 `CartContext` 中以集中管理、減少重複程式碼。

- 新增後端：
  - 加入 `/api/products` 等 API 端點，回傳分頁商品資料。
  - 使用資料庫（Postgres、MongoDB）儲存商品與訂單資料。

- 測試與 CI：
  - 為購物車新增 add/update/remove 的單元測試。
  - 加入 E2E 測試（Cypress / Playwright）覆蓋使用者流程。

## 9. 疑難排解

- 若開發伺服器無法啟動：確認 Node.js 與 npm 已正確安裝且版本正常。Linux 下可執行：

```bash
node -v
npm -v
```

- 若圖片無法載入，系統會使用內嵌 SVG 佔位圖。若要改用本地圖片，請將圖檔放在 `public/images`，並更新 `src/seed/products.js` 的路徑。

## 10. 下一步與建議

- 短期：將購物車狀態移至 React Context，並加入基本的數量驗證。
- 中期：新增一個 Express mock API，並將訂單儲存為簡單的 JSON 檔或臨時記憶體存放，以便示範後端流程。
- 長期：朝生產硬化方向：身份驗證、付款整合、訂單歷史、測試、日誌與監控等。

---

如果你要，我可以把本文件拆成多個檔案（例如 `CONTRIBUTING.md`、`MAINTENANCE.md`、`API_SPEC.md`），或針對文件內容做更詳盡的中文本地化調整。要我接下來做哪一項？