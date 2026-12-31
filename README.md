# 个人博客

基于 Vue 3 + Vue Router + Vite 的静态单页博客，部署在阿里云 ESA Pages。

## 本地开发

```bash
npm ci
npm run dev      # 本地预览
npm run build    # 构建到 dist/
```

## 写文章

文章数据在 `public/posts.json`，每篇包含 `slug`、`title`、`date`、`tags`、`excerpt` 和 `body`。

## 部署

`esa.jsonc` 已配置构建命令和输出目录 `./dist`，并使用 `singlePageApplication` 回退策略，让 `/posts/xxx`、`/about` 等路径刷新后也能正常打开。推送到 `main` 分支即可触发 ESA 重新构建。
