# 巧婦織家｜蝦皮營運診斷

繁體中文的 GitHub Pages 商品報表工作台，支援手機。

網站：https://ericchang715.github.io/qiaofu-shop-insights/

## 使用方式

1. 從蝦皮賣家中心匯出商品表現 Excel。
2. 按「匯入報表」，選擇工作表與標題列，確認欄位對應。
3. 填寫實際起訖日。週報需 7 天，最近30天需 30 天。
4. 檢查排除列與商品總計，確認後儲存。
5. 查看商品排名與診斷，在「改善行動」記錄調整。
6. 至「匯入紀錄」下載完整 JSON 備份。換裝置後，用「還原備份」合併還原。

Excel 與報表不會上傳到 GitHub。歷史報表、原始 Excel 和改善行動保存在目前瀏覽器的 IndexedDB，不會自動跨裝置同步。網頁與程式碼公開，請不要將營運報表或備份提交到此儲存庫。清除網站資料會刪除紀錄，無痕模式不適合長期保存，請定期下載備份。

備份包含原始 Excel（若當次有提供）和診斷門檻。還原前先檢查格式，確認後合併，相同期間與內容的報表略過，既有同 ID 行動保留。

原私人雲端版維持獨立：https://qiaofu-shop-insights.ericcwc.chatgpt.site

可讀取私人雲端版的 version 1 JSON 備份，該格式沒有原始 Excel。既有雲端資料不會自動搬移。

## 資料口徑

- 商品 ID 作去重主鍵，缺少時使用商品名稱。
- 優先保留一致的商品總計，排除規格明細與重複總計。
- 只有規格明細或總計衝突時排除該商品並列出原因，不加總規格曝光。
- 缺漏保留 null，整體指標資料不完整時顯示「—」。
- 點擊率＝點擊次數／曝光次數。成交轉換率＝成交訂單數／商品頁瀏覽。
- 前期須為相鄰同長度期間，找不到時不計算增減。
- 資料檢查日期為匯入檢查時間，未連線蝦皮驗證內容。
- 診斷為可調整門檻的規則建議，不代表已確認成因，也不保證成效。

## 開發與更新

Node.js 22.13 以上。

```sh
npm ci
npm test
npm run dev
npm run build
```

修改 `src/` 後執行測試與建置，將原始碼及最新 `docs/` 一起提交到 `main`。GitHub Pages 來源設為 Deploy from a branch，`main` 的 `/docs`。建置資源使用相對路徑，`docs/.nojekyll` 保留。

## 官方參考

- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
