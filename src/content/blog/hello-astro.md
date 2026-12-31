---
title: 专注内容，其余交给框架
description: 用 Astro 内容集合（Content Collections）打理你的个人站点。
date: 2026-09-28
---

## 内容即代码

每篇文章就是一个 Markdown 文件。把标题、简介和日期写在 frontmatter 里，然后专心写正文就好。

```yaml
title: 我的第一篇文章
description: 一个值得分享的想法
date: 2026-09-28
```

## 内置功能

Astro 会生成纯静态页面。主题自带文章索引、项目列表、浅色/深色模式和页面过渡动画。设置站点地址后，还会自动生成 RSS 和 sitemap。

## 部署到 ESA

执行 `npm ci` 和 `npm run build`，然后把 `dist` 目录作为静态资源发布即可。站点地址默认为空，在 `astro.config.mjs` 中填入固定域名后会启用 RSS、sitemap 和 canonical 链接，无需配置任何环境变量。
