# 小說閱讀室設計決策與內容契約

## Theme Name: 夜航書頁

## Very Brief Intro
以深夜閱讀室為情緒核心，讓作品像一盞桌燈下慢慢展開的紙本小說；低彩度的墨色、暖白紙張與琥珀色標記，強調沉浸、節奏與章節之間的呼吸。

## Probability
0.07

## Theme Name: 書脊檔案館

## Very Brief Intro
以現代文學出版社與編輯檔案室為靈感，採用骨白、鉛灰與磚紅，讓作品目錄像一組被細心整理的書目卡片，適合多部作品與長期連載管理。

## Probability
0.04

## Theme Name: 霧中手稿

## Very Brief Intro
以透明紙張、柔霧與不對稱留白打造安靜的數位手稿空間，讓閱讀介面偏向展覽式的瀏覽，重點放在章節文字與作品世界觀的層次。

## Probability
0.02

## Chosen Direction: 夜航書頁

### Design Movement
Neo-editorial／新編輯風格，混合深色書房、紙本閱讀物與現代數位閱讀器的排版語彙。介面不模仿古典書店，而是讓「閱讀進度」成為一條溫暖、可被看見的航線。

### Core Principles
1. **閱讀優先。** 所有裝飾都不能搶過章節標題、正文與前後章導覽。
2. **暗室中的紙光。** 以墨藍背景襯托暖白內容面，讓長時間閱讀更像在桌燈下翻頁。
3. **節奏可視化。** 用章節編號、閱讀百分比、細線與微小標記表達進度，不用大型卡片堆疊資訊。
4. **內容有版本感。** 作品首頁像編輯桌上的目錄；章節頁保留清楚的 metadata 與穩定的閱讀位置。

### Color Philosophy
底色使用近黑的午夜墨藍 `#101821`，避免純黑造成壓迫；正文紙張使用暖霧白 `#F4EFE5`，讓大段文字具有紙張的柔和反射。品牌識別色為「航燈琥珀」`#D69A53`，只用於閱讀進度、焦點、目前章節與關鍵操作，像遠方唯一可辨識的燈。輔助色使用灰藍 `#71808B` 與松綠 `#547568`，承擔次要資訊，不使用紫色漸層。

### Layout Paradigm
採用「左側作品索引／右側閱讀舞台」的編輯桌構圖。首頁不做置中的 hero，而是以左上品牌、左側書目索引、中央大幅作品介紹與右下最近閱讀動線形成不對稱平衡。章節頁在桌面版保留窄幅左欄顯示作品與章節位置，正文在右側形成安靜的閱讀長頁；手機版則把左欄折疊成章節抽屜，維持正文寬度與清楚的返回路徑。

### Signature Elements
1. **航線進度尺。** 細長琥珀線沿著作品卡或閱讀頁側邊前進，對應章節與最後閱讀位置。
2. **書脊索引。** 作品與章節列表以書脊般的窄標、序號與細分隔線構成，不用大量圓角卡片。
3. **夜航標記。** 以小型圓點、日期、頁碼式章節 metadata 表現更新與進度，像編輯在紙邊留下的標記。

### Interaction Philosophy
互動應該像翻頁與移動書籤：有回饋但不打斷閱讀。主操作使用短促的顏色與位移回應；章節切換使用 180–240ms 的淡入與輕微水平位移；閱讀設定在側邊面板開啟，不把讀者帶離文章。任何需要登入的功能先以訪客狀態完成閱讀，再在保存進度時溫和提示，不阻擋正文。

### Animation
只對 `transform` 與 `opacity` 做動畫，動畫時長以 160–260ms 為主。首頁書目項目依序以 40ms 間隔淡入；閱讀頁章節標題先出現，正文延遲一小段後淡入。進度尺採用 500ms 的 ease-out，但不在捲動過程中持續動畫。支援 `prefers-reduced-motion`，降低所有非必要轉場。

### Typography System
標題使用 **DM Serif Display**，建立有文學感但不過度古典的書名層級；正文使用 **Source Sans 3**，在繁體中文 fallback 到 `Noto Sans TC`，以保持手機小尺寸的清晰度。英文與數字 metadata 使用 `IBM Plex Mono`，形成編輯檔案感。

層級規則：作品書名 64/1.0、章節標題 48/1.12、區段標題 20/1.3、正文 19/1.95、metadata 11/1.4。正文最大寬度不超過 720px，段落間距以行高的 0.8–1.1 倍呼吸，不使用過多粗體。

### Brand Essence
為喜歡慢讀、追更與回看章節的讀者打造一個安靜、有進度感的小說閱讀室；它不同於內容平台之處，是把作者的作品版本與讀者的閱讀節奏都保留在清楚的書目結構裡。

Personality: **沉浸、克制、溫暖**。

### Brand Voice
標題短而有畫面，CTA 像編輯桌上的動作，不使用空泛的「立即開始」或「歡迎來到網站」。

Example lines:

> 從上次停下的地方，繼續航行。

> 下一頁還亮著，故事沒有熄燈。

### Wordmark & Logo
標誌使用「半月書頁＋航行圓點」的抽象符號：兩條不完全閉合的紙頁曲線包住一顆偏右上方的琥珀圓點，象徵翻開的書與讀者目前所在的位置。文字標誌以 DM Serif Display 的自訂字距搭配單獨的琥珀圓點，不使用預設純文字作為唯一品牌標記。

### Signature Brand Color
**航燈琥珀 `#D69A53`**：只出現在品牌符號、目前進度、焦點狀態、章節序號與主要行動，讓它成為讀者在深色介面中能辨認的唯一方向感。

## Repository Architecture

採用兩個 GitHub Repository，兩者都可設為 private。

| Repository | 職責 | 是否由 Vercel 直接連結 |
|---|---|---|
| `novel-reader-site` | React + Vite 網站程式碼、元件、樣式、路由、測試與部署設定 | **是**，Vercel 只連結這個網站倉庫 |
| `novel-reader-content` | 小說 Markdown、frontmatter、作品 metadata、章節排序與內容版本 | **否（第一版）**，由內容同步流程把內容帶進網站建置 |

### Content Repository Contract

內容倉庫的建議結構：

```text
novel-reader-content/
├─ novels/
│  └─ dawn-chronicle/
│     ├─ novel.yaml
│     └─ chapters/
│        ├─ 001-rainy-letter.md
│        ├─ 002-the-arrival.md
│        └─ 003-night-platform.md
├─ shared/
│  ├─ glossary.yaml
│  └─ content-rules.md
└─ README.md
```

每章 frontmatter 契約：

```md
---
novelSlug: dawn-chronicle
chapter: 1
slug: chapter-001-rainy-letter
title: 雨夜的信
status: published
publishedAt: 2026-08-13
summary: 一封未署名的信，在雨夜揭開了序幕。
---
```

### Content Integration Decision

第一版先不把第二個 Repository 暴露給瀏覽器，也不在前端直接呼叫 GitHub API。推薦由網站 Repository 在 build 時，以一個明確的內容來源方式取得內容：最穩定的作法是使用 **Git submodule 或同步腳本**，將 `novel-reader-content` 的指定 commit 拉入 `src/content/`；後續若需要無需同步 commit 的更新，再改成 Vercel build step 以 GitHub App／Deploy Key 讀取私有內容倉庫。

網站端只產出 `status: published` 的章節，`draft` 與 `private` 不得進入公開 build。網站程式碼與內容版本可分開回退；內容版本則以 commit SHA 記錄在網站 build metadata，方便追溯某次正式發布使用的章節版本。

## Style Reminder for Implementation Files

所有新增或修改的 CSS、component、page 檔案，檔案最上方都要保留與該檔案對應的設計提醒。例如：

```ts
/**
 * Style direction: 夜航書頁 — dark editorial reading room.
 * Keep content-first hierarchy, midnight ink background, warm paper text,
 * and航燈琥珀 only for active progress and primary actions.
 */
```

`index.css` 則記錄完整 token、字體、紙光色彩與 reduced-motion 規則；頁面與元件只使用這套 tokens，不自行產生新的品牌色。
