# 方塊指南 — Minecraft 資源導引站

純 HTML / CSS / JavaScript 靜態網站，可直接部署到 GitHub Pages。

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可。

## 部署到 GitHub Pages
1. 建立一個 GitHub repository。
2. 將 `index.html` 推送到 repository 根目錄。
3. 開啟 **Settings → Pages**。
4. 在 **Build and deployment** 選擇 **Deploy from a branch**。
5. Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
6. 等待 GitHub Pages 部署完成，即可透過提供的網址瀏覽。

## 新增資源
在 `index.html` 的 `resources` 陣列新增一筆資料，欄位順序如下：

`[名稱, 網址, 分類ID, 繁體中文說明, 簡體中文說明, 卡片縮寫]`

可用分類 ID：`redstone`, `commands`, `packs`, `mods`, `download`, `world`, `build`, `skin`, `server`, `wiki`。

## 注意
- 本站為非官方導引站，與 Mojang Studios / Microsoft 無隸屬關係。
- 外部網站的網址、服務內容及版本支援可能變動，正式公開前建議逐一檢查。
- 部分社群工具可能停止維護或不再支援最新版本；使用前請確認相容性。
