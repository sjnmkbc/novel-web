# `novel-reader-content` Repository Contract

這個目錄是網站 Repository 對獨立小說內容 Repository 的契約說明，不是正式小說正文的存放處。

正式的第二個 GitHub Repository 建議命名為 `novel-reader-content`，並採用以下結構：

```text
novel-reader-content/
├─ novels/
│  └─ dawn-chronicle/
│     ├─ novel.yaml
│     └─ chapters/
│        ├─ 001-rainy-letter.md
│        ├─ 002-the-arrival.md
│        └─ ...
├─ shared/
│  ├─ glossary.yaml
│  └─ content-rules.md
└─ README.md
```

每一章的 frontmatter 必須至少包含：

```md
---
novelSlug: dawn-chronicle
chapter: 1
slug: chapter-001-rainy-letter
title: 雨夜的信
status: published
publishedAt: 2026-08-13
summary: 一封沒有寄件人的信，在打烊前抵達巷口的舊書店。
---
```

`status` 只允許 `draft`、`published`、`archived`。公開網站只建置 `published`。`slug` 一旦發布就不應任意更改，以免讀者書籤與閱讀進度失效。

網站 Repository `novel-reader-site` 只連結 Vercel。第一版可使用同步腳本或 Git submodule 將本 Repository 指向內容 Repository 的固定 commit；瀏覽器永遠不直接讀取 GitHub API，也不暴露內容 Repository 的存取權杖。
