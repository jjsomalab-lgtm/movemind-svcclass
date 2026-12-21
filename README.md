# 心動力 AI × 高齡科技與創新服務｜課堂互動網頁

報告時，投影幕放「主持人畫面」，全班用手機掃 QR code 加入，一起**猜謎**、**玩遊戲**，答案即時出現在投影幕上。

| 檔案 | 用途 |
|---|---|
| `index.html` | 入口：同學輸入房號／報告者開主持人畫面 |
| `host.html` | 主持人投影畫面（接投影機的電腦開） |
| `play.html` | 同學手機畫面（掃 QR code 自動開） |
| `js/content.js` | 猜謎題目、簡報重點、矩陣、運動籤（要改題目改這裡） |
| `js/config.js` | **貼 Firebase 設定的地方** |
| `database.rules.json` | Firebase 安全規則 |
| `video/film.mp4` | 開場影片《爸爸的五點鐘約會》V8（已壓縮到 25MB 以下，可用 GitHub 網頁上傳） |

---

## 一、放上 GitHub Pages（約 5 分鐘）

1. 到 GitHub 建一個新的 repository，例如 `movemind-class`，設成 **Public**。
2. 按 **Add file → Upload files**，把這個資料夾裡**全部的檔案和資料夾**拖進去（`index.html` 要在最外層），按 **Commit changes**。
3. 到 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，按 **Save**。
4. 等 1～2 分鐘，網址會是：`https://你的帳號.github.io/movemind-class/`

> 還沒設定 Firebase 前，網頁是「示範模式」：只有同一台電腦的分頁之間會同步，可以先自己練習流程。

## 二、設定 Firebase 即時同步（約 10 分鐘，免費）

1. 用 Google 帳號開啟 <https://console.firebase.google.com>，按 **建立專案**，名稱例如 `movemind-class`（Google Analytics 可以關掉）。
2. 左側 **建構 → Authentication → 開始使用 → 登入方式**，啟用 **匿名（Anonymous）**。
   *同學不用登入，系統只會給每支手機一個隨機代號。*
3. 左側 **建構 → Realtime Database → 建立資料庫**，位置選 **Singapore (asia-southeast1)**，先選「鎖定模式」。
4. 在 Realtime Database 的 **規則** 分頁，把 `database.rules.json` 的內容整個貼上，按 **發布**。
5. 回到 **專案總覽 → 加入應用程式 → 網頁（</>）**，取個名字後，會看到一段 `firebaseConfig = { ... }`。
6. 打開 `js/config.js`，把 `window.FIREBASE_CONFIG = null;` 改成那段設定，例如：

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza....",
  authDomain: "movemind-class.firebaseapp.com",
  databaseURL: "https://movemind-class-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "movemind-class",
  appId: "1:...:web:..."
};
```

   **一定要有 `databaseURL` 這一行**（在 Realtime Database 頁面最上方可以複製）。
7. 在 GitHub 上編輯 `js/config.js`（點檔案 → 鉛筆圖示 → 貼上 → Commit），等 1 分鐘。
8. 開主持人畫面，右下角顯示 **「● 即時模式（Firebase）」** 就成功了。

> Firebase 網頁設定裡的 `apiKey` 是公開識別碼，本來就會出現在網頁上，安全靠第 4 步的規則把關：只有開房的人能換頁，每支手機只能寫自己的答案。這和 OpenAI 等**付費 API 金鑰不同**，那些仍然不能放在前端。

## 三、上課當天怎麼用

1. 接投影機的電腦開 `https://你的帳號.github.io/movemind-class/host.html`，按 **全螢幕**。
2. 同學掃右邊的 QR code（或輸入 4 位數房號）加入。
3. 用 **→ / ←** 鍵或按鈕切換；猜謎和矩陣按 **R** 或「揭曉答案」。
4. 擲筊頁按「台上擲筊」，擲出聖筊後，全班手機會同時出現同一支運動籤並倒數 20 秒。
5. 下拉選單可以直接跳到任何一關。

### 流程（照簡報順序，可跳）

大廳 → **開場影片（60 秒）** → 重點：超高齡社會 → 猜謎 1、2 → 重點：服務缺口 → 猜謎 3 → **遊戲 1 高齡科技矩陣** → 重點：服務模式 → 猜謎 7 → **遊戲 2 長輩視角** → 重點：六個設計原則 → 猜謎 4 → **遊戲 3 全班擲筊** → 重點：AI 技術＋安全 → 猜謎 5、6 → 重點：負責任與成果 → **遊戲 4 柑仔店** → 結語（全班答對率）

## 四、建議

- 上台前用兩支手機實際走一次流程。
- 會場 Wi-Fi 不穩時，請同學改用行動網路。
- 要換一批同學時按「開新房間」，舊房間的作答不會混進來。
- 免費方案（Spark）同時連線上限 100 人，一班綽綽有餘。

---

內容說明：籤詩與動作取自心動力 App；擲筊是民俗小遊戲，不是算命，也不判斷身體狀況。長輩視角挑戰是課堂小實驗，僅供討論。QR code 產生器：qrcode-generator（Kazuhiko Arase，MIT 授權）。
