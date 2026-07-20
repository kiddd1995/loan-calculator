# 貸款規劃計算機

以 React 與 Vite 建立的繁體中文貸款規劃網站。信貸與房貸採單頁雙模式操作，目前提供介面、欄位與模式切換；正式貸款計算公式將於後續階段加入。

## 本機啟動

請先安裝相依套件，再啟動開發伺服器：

```bash
npm install
npm run dev
```

啟動後依終端機顯示的網址開啟網站。

## 建置正式版本

```bash
npm run build
```

建置結果會輸出至 `dist/` 資料夾。若要在本機預覽正式版本：

```bash
npm run preview
```

## GitHub Pages 部署

專案已將 Vite 的 `base` 設定為 `/loan-calculator/`，並在 `.github/workflows/deploy.yml` 提供 GitHub Pages 自動部署流程。

1. 將變更推送至 GitHub 的 `main` 分支。
2. 至 Repository 的 **Settings → Pages**。
3. 在 **Build and deployment** 的 Source 選擇 **GitHub Actions**。
4. GitHub Actions 完成後，即可由 GitHub Pages 網址開啟網站。

也可以在 GitHub Actions 頁面手動執行部署工作流程。

## 路由結構

網站使用 `HashRouter`，避免 GitHub Pages 在重新整理子頁面時發生 404。

| 路由 | 頁面 |
| --- | --- |
| `#/` | 首頁（尚未選擇模式） |
| `#/?type=personal-loan` | 首頁／信貸試算模式 |
| `#/?type=mortgage` | 首頁／房貸試算模式 |
| `#/personal-loan` | 相容舊網址，自動導向信貸模式 |
| `#/mortgage` | 相容舊網址，自動導向房貸模式 |

## 專案資料夾

- `src/pages/`：主要單頁
- `src/components/`：共用介面元件
- `src/calculations/`：未來的貸款計算公式
- `src/data/`：未來的預設方案資料
- `src/utils/`：未來的金額與百分比格式化工具
