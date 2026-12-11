# 買咖啡 MyCoffee 官網：SEO 與 AI 搜尋體檢與改版（2026-12）

- 日期：2026-12-11。分支 `feature/seo`。
- 方法：沿用 CLAVE SOCIAL 報告（`~/projects/clavesocial.org/docs/research/seo-ai-search-2026-12.md`）的檢查方式與優先順序，不重做通用研究。各家 AI 爬蟲、Google AI optimization guide、llms.txt 效益等結論都引用該報告。
- 檢查項目：抓正式站 https://mycoffeetaiwan.com 的全部公開頁，解析 title、description、canonical、OG 圖、h1、圖片 alt、JSON-LD、站內連結；用 19 種搜尋／AI 爬蟲 User-Agent 請求；檢查轉址；用本機 Lighthouse 12（行動版）量速度；JSON-LD 送 validator.schema.org 檢查。
- 「改後」數據來自同一份程式碼的正式版建置（`next build && next start`）。Vercel Preview 有 Vercel 登入保護，未登入的請求（包括爬蟲）只會看到 Vercel 登入頁，所以無法在 Preview 上做爬蟲測試，詳見第 6 節。

## 1. 結論

1. **技術基礎原本就不錯。** 所有頁面都回 200，canonical 正確，www 和 http 都 308 轉到 `https://mycoffeetaiwan.com/`，robots.txt 全部允許，19 種爬蟲 UA 都拿到 200 且內容相同；Lighthouse 的 SEO、無障礙都是 100 分，效能 98–100 分（LCP 1.6–2.4 秒），沒有速度問題。
2. **缺的是在地搜尋需要的內容與資料。** 正式站沒有「中壢咖啡廳」「火車站附近」「早餐」「手沖」「咖啡豆」「濾掛」這些詞對應的段落或頁面；結構化資料缺 geo、priceRange、Google 商家連結和外送平台；sitemap 沒有 lastmod。
3. **這次改了：** 新增 `/visit`（交通與來店指南）和 `/coffee`（咖啡豆與濾掛、聖誕禮盒）；每頁 title／description 重寫並加入在地關鍵字；CafeOrCoffeeShop 補齊欄位；品牌故事新增兩章；llms.txt、sitemap 同步。
4. **效益最大的在站外**（第 5 節）：Google 商家檔案的營業時間與名稱要和官網一致、補商品與貼文；Search Console 和 Bing Webmaster 登記與提交 sitemap；Instagram、Facebook、外送平台上的營業時間要更新。這些都要 Mics 登入操作。

## 2. 改前與改後

| 項目 | 改前（正式站） | 改後（feature/seo） |
|---|---|---|
| 公開頁數 | 3（`/`、`/story`、`/links`） | 5（新增 `/visit`、`/coffee`） |
| 首頁 title | 買咖啡 MyCoffee｜中壢咖啡輕食・15 人包廂可聚會開會 | 買咖啡 MyCoffee｜中壢咖啡廳・咖啡輕食、早餐與 15 人包廂 |
| 首頁 description | 以品牌故事為主，沒有車站距離、早餐、手沖 | 中壢火車站步行約 5 分鐘、精品半手沖、平日 49 元起早餐、15 人包廂 |
| `/story` title | 品牌故事｜從迪麥便利商店、法市咖啡到買咖啡 MyCoffee | 加上「中壢」 |
| `/links` title | 買咖啡 MyCoffee｜連結（太短，看不出內容） | 買咖啡 MyCoffee 連結｜LINE、早餐預訂、點餐、訂位與導航 |
| title／description 重複 | 無 | 無（整合測試會擋重複） |
| 在地關鍵字 | 只有「中壢」「中央東路」 | 中壢咖啡廳、中壢火車站步行約 5 分鐘、國光客運中壢總站旁、早餐、手沖、咖啡豆、濾掛、聖誕禮盒、不限時、插座 |
| CafeOrCoffeeShop | 名稱、地址、電話、營業時間、公休日、菜單、訂位、包廂；sameAs 是 IG、FB、Threads、LINE | 另加 geo、priceRange（NT$50–200）、hasMap 改成 Google 商家（CID）、sameAs 加 Google 商家、Uber Eats、foodpanda，拿掉 LINE 加好友連結（不是公開檔案頁）；servesCuisine 加早餐、貝果 |
| FAQ | 首頁 6 題 | 首頁 9 題（加早餐、手沖、咖啡豆／濾掛）；`/visit` 另有 6 題來店問題，兩頁都有 FAQPage |
| 頁面結構化資料 | `/`：WebSite＋Cafe＋FAQPage；`/story`：AboutPage＋Cafe；`/links`：無 | `/visit`：WebPage＋Cafe＋FAQPage；`/coffee`：WebPage＋Cafe；頁面都用 isPartOf／about 連到同一個網站與店家 |
| JSON-LD 檢查 | — | validator.schema.org：4 頁 0 錯誤、0 警告；沒有 Review／AggregateRating（測試會擋） |
| 導覽 | 品牌故事、咖啡與輕食、空間與包廂、來店資訊（後三個是首頁錨點） | 品牌故事、咖啡與輕食、咖啡豆與濾掛、交通與來店；頁尾也加兩個新頁 |
| 「導航到店」 | 用地址搜尋 Google 地圖 | 直接開 Google 商家頁（CID），顧客會看到評論與照片 |
| 圖片 alt | 只有 logo（裝飾用）空白；其他都有 | 同左；改寫首頁兩張 alt，新頁用兩張實景照片（濾掛包、紙盒）並寫描述性 alt |
| sitemap | 3 個網址，沒有 lastmod | 5 個網址，有 lastmod |
| llms.txt | 有 | 補交通、早餐、餐飲、咖啡豆、座位條件、新頁與外送平台連結 |
| 爬蟲 UA 測試 | 19 種都是 200、內容一致 | 本機正式版建置：19 種都是 200、內容一致（6 個網址） |

## 3. 正式站體檢明細（改前）

| 項目 | 現況 | 判定 |
|---|---|---|
| 狀態碼與轉址 | `/`、`/story`、`/links`、`/llms.txt`、`/robots.txt`、`/sitemap.xml` 都是 200；`www` → 308 → 主網域；`http` → 308；`/bean-match` → 308 → `/`；不存在的網址 → 404 | ✅ |
| robots.txt | `User-Agent: * / Allow: /`，有 Sitemap | ✅ 沒有擋任何 AI 爬蟲 |
| AI 爬蟲 | Googlebot、bingbot、GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-SearchBot、Claude-User、PerplexityBot、Perplexity-User、Google-Extended、Applebot、meta-externalagent、meta-webindexer、CCBot、Bytespider、DuckAssistBot、MistralAI-User、一般瀏覽器：都是 200，內容雜湊相同 | ✅ 只測 User-Agent；Vercel Firewall 是否擋真實爬蟲 IP 要看 Vercel 記錄檔 |
| canonical | 都指向自己 | ✅ |
| h1 | 每頁一個 | ✅ 首頁 h1 是口號，地點放在 title 和導言，可以接受 |
| 速度（Lighthouse 12 行動版） | 首頁：效能 100、SEO 100、無障礙 100、LCP 1.6 s、CLS 0、399 KiB；`/story`：效能 98、LCP 2.4 s、317 KiB | ✅ 沒有大問題。`/story` 兩張 AI 情境圖原檔 1.6–1.8 MB，但經 next/image 轉檔後實際下載不大 |
| 結構化資料 | CafeOrCoffeeShop 欄位大致齊全 | ⚠️ 缺 geo、priceRange、Google 商家與外送平台的 sameAs |
| 關鍵字 | 主要是品牌故事 | ⚠️ 沒有回答「在車站附近嗎」「有早餐嗎」「能待多久」「能買豆子嗎」 |
| sitemap | 沒有 lastmod | ⚠️ |
| 生成圖片標示 | 首頁兩張品牌情境圖（`barista-brand-scene`、`table-brand-scene`）沒有畫面上的「AI 生成情境示意，非店內實景」說明，README 規定要標 | ⚠️ 既有問題，這次只把 alt 改清楚，沒有改版面；建議另外處理 |

## 4. 這次沒做的事

- 沒有加 Product／Offer 結構化資料：Google 的商品摘要需要價格與庫存隨時正確，豆單與價格會變；ADR 0002 也規定官網不重複維護品項價格。
- 沒有為每個關鍵字各做一頁（Google 的大量產生內容政策）；只做兩個真的有內容的新頁。
- 首頁外送說明：2026-12-11 Mics 核准改成直接連到 Uber Eats、foodpanda（與 JSON-LD sameAs 同網址）。
- 沒有改 Vercel、DNS、網域設定，沒有登入 Google 或 Bing。

## 5. 站外待辦（依優先順序）

「要登入」＝需要 Mics 用自己的帳號操作。

| # | 做什麼 | 為什麼 | 要登入 |
|---|---|---|---|
| 1 | **Google 商家檔案核對基本資料**：營業時間改成週二～五 08–18、週六日 10–18、週一公休；特殊營業時間設定 12/20、1/1 公休；確認公開名稱是「買咖啡 MyCoffee \| 咖啡輕食」（Maps 短網址裡還是舊名「CreativeHome Café 選物x咖啡館」，可能只是舊網址，但要看一下）；網站、菜單（iCHEF ordering）、訂位連結（iCHEF reserve） | Google 地圖與 AI 回答直接引用商家檔案；和官網不一致時會讓人跑空 | 是（或用 iCHEF 的 Google 整合頁） |
| 2 | **Google 商家檔案補內容**：類別主「咖啡廳」，可加「早餐餐廳」；屬性：內用、外帶、外送、可預約、適合團體、有插座／適合筆電（有選項就勾）；商家說明寫入「中壢火車站步行約 5 分鐘、國光客運中壢總站旁、精品半手沖、平日早餐、15 人包廂」；「產品」加咖啡豆、濾掛、聖誕禮盒（附實拍照）；上傳店內實景照片 | 在地搜尋與 AI 回答會讀類別、屬性和說明 | 是 |
| 3 | **Google 商家貼文**：本週發「聖誕濾掛禮盒」優惠貼文（到 12/20）、「12/20、1/1 公休」最新消息；CLAVE SOCIAL 社交夜用活動貼文並連到 clavesocial.org | 貼文會出現在商家檔案，也讓 CLAVE 和 MyCoffee 互相加分 | 是 |
| 4 | **Search Console**：確認 mycoffeetaiwan.com 已驗證；提交 `https://mycoffeetaiwan.com/sitemap.xml`；上線後對 `/visit`、`/coffee`、`/story` 要求建立索引；確認「Search generative AI」是 Include；加入 Instagram 平台資源 | 新頁要被收錄才會被 Google 和 AI Overviews 使用 | 是 |
| 5 | **Bing Webmaster Tools**：從 Search Console 匯入網站、提交 sitemap、看 AI Performance 報表 | Copilot 用 Bing；ChatGPT 也可能用到 Bing 的資料 | 是 |
| 6 | **Instagram、Facebook、Threads 更新營業時間**：IG bio 在 8 月時寫的是舊時段（平日 09–18、假日 12–18）；Facebook 專頁名稱仍是舊名「買咖啡 MyCoffee 選物x咖啡館」 | AI 會交叉比對各平台；時段不一致會被引用錯 | 是 |
| 7 | **Uber Eats、foodpanda 店家營業時間**：foodpanda 8 月顯示平日 09:00–17:30、週末 12:00–17:30，地址前面有「(△)」 | 同上 | 是（外送平台商家後台） |
| 8 | **Apple Business Connect** 認領 Apple 地圖地點；**Bing Places** 可從 Google 商家檔案匯入 | iPhone 的 Siri／地圖、Copilot 的在地結果 | 是 |
| 9 | **請顧客自然留下 Google 評論**：桌卡放評論 QR；不能用折扣或贈品換評論 | 評論數和內容會出現在地圖與 AI 回答；Google 禁止用好處換評論 | 是（產生評論連結） |
| 10 | **在地外部提及**：請 CLAVE SOCIAL 官網的場地資訊連到 mycoffeetaiwan.com；邀請中壢美食部落客或 IG 帳號來店（合作要依公平會規定揭露「合作／業配」）；認領 Tripadvisor 與 Foursquare 店家頁；鼓勵顧客用 Instagram 地點標記「買咖啡 MyCoffee」；在中壢在地臉書社團用店家身分發真實消息（聖誕禮盒、公休） | Google 說 AI 會參考網路上對品牌的討論，但刻意製造的提及沒有用 | 部分（Tripadvisor、Foursquare 要登入；CLAVE 由該站維護者處理） |

## 6. Preview 與驗證限制

- `feature/seo` 推到 GitHub `ollie-dev-ops/mycoffee-simple-site` 被拒（mics8128 沒有這個 repo 的寫入權限）。Preview 改用 Vercel CLI 的 `vercel deploy`（Preview 環境，不是正式站）。
- Preview 有 Vercel 登入保護：未登入的請求都拿到 Vercel 登入頁，所以爬蟲 UA 測試、JSON-LD 和 title 檢查改在同一份程式碼的本機正式版建置上執行。上線後要對正式站再跑一次爬蟲 UA 測試。
- Google Rich Results Test 沒有公開 API，用 validator.schema.org 代替（0 錯誤、0 警告）。

## 7. 需要 Mics 確認的事實

| 事實 | 出處 | 用在哪裡 |
|---|---|---|
| 不限時、無低消 | 8 月 IG bio 與 IG 研究 | `/visit`、FAQ、llms.txt |
| 有插座座位、大桌面 | 8 月 IG bio | `/visit`、FAQ、llms.txt |
| 中壢火車站步行約 5 分鐘、國光客運中壢總站旁 | IG bio、包裝盒標籤 | 首頁、`/visit`、頁尾、description |
| 座標 24.95641, 121.22529 | OpenStreetMap 的「中央東路 52 號」 | JSON-LD geo |
| 價位 NT$50–200 | 菜單資料中心（飲料 50–150、早餐 49 起、套餐 79–129） | JSON-LD priceRange |
| Google 商家 CID 8784052327471450092 是現在的店 | 店家資料登錄表（8/9 驗證） | 「導航到店」按鈕、sameAs |
| 公開列出豆單（不含價格）與聖誕禮盒價格與預訂條件 | coffee-beans、xmas-giftbox JSON | `/coffee`；禮盒段落 12/20 後要改或刪 |
| 品牌故事新增的兩章（見主管回報） | 美化內容 | `/story` |
| 榛果句（原「把榛果風味咖啡豆帶進台灣」） | CONTEXT.md | 2026-12-11 Mics 核准改成「賣起當年風靡一時的榛果咖啡」，已改 |
