# MineNexus
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

我的世界網站導引站，協助玩家依分類尋找 Minecraft 工具、資源與社群網站。

## 網站功能

- 依分類瀏覽與即時搜尋
- 收藏網站，並透過瀏覽器的 localStorage 保存
- 繁體中文與簡體中文切換
- 自動載入網站圖示，載入失敗時顯示文字縮寫
- 支援桌面與行動裝置

網站圖示透過 Google Favicon 服務載入，瀏覽器會將網站網址傳給該服務。

## 本機啟動

安裝 Node.js 後，在專案目錄執行：

```powershell
node server.js
```

開啟 [http://127.0.0.1:8080](http://127.0.0.1:8080)。頁面會透過網頁伺服器載入 resources.json。

## 檔案結構

| 檔案 | 用途 |
| --- | --- |
| index.html | 頁面結構與樣式 |
| app.js | 分類、搜尋、收藏、語言切換與圖示載入 |
| resources.json | 網站清單，每筆資源僅有一個分類 |
| server.js | 本機網頁伺服器 |
| LICENSE.txt | MITNC-1.0 授權文件 |
| Favicon.png | 專案保留的圖片素材 |

## 投稿

請透過 [GitHub Issues](https://github.com/jay1334550/MineNexus/issues/new) 提供網站名稱、網址、分類與簡介。

## 連接方式

[jay13345@protonmail.com](mailto:jay13345@protonmail.com)

## 免責聲明

MineNexus 是非官方 Minecraft 資源導引網站，與 Mojang Studios 或 Microsoft 無隸屬關係。
