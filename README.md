# sonk's BLOG

[打开博客](https://sonk717.github.io/sonk/) · [海岸版画](https://sonk717.github.io/sonk/?style=coast) · [星夜观测](https://sonk717.github.io/sonk/?style=night) · [极简纸刊](https://sonk717.github.io/sonk/?style=print)

基于 MkDocs 和 Material for MkDocs。读者可以在右上角切换风格，浏览器会记住选择。按 `/` 搜索栏目和文章。

## 新增文章

在仓库里选择 **Add file → Create new file**，文件名填入 `docs/posts/英文短名.md`，将下面的模板放在文件开头。改好日期、标题和正文后再提交。

```markdown
---
title: 文章标题
date: 2026-12-14
section: study
---

在这里写正文。页面会自动显示标题。
```

| section | 栏目 |
| --- | --- |
| study | 学习笔记 |
| notes | 随手记 |
| life | 闲言碎语 |

提交到 main 后，工作流会构建网站，按日期更新栏目、归档和搜索。仓库及文章均公开，请勿提交个人隐私或未准备公开的草稿。

## 网站设置

- 在 `mkdocs.yml` 中修改站名、首页文字、栏目描述和 `default_style`。默认风格可以设为 `coast`、`night` 或 `print`。
- 页面模板在 `overrides/main.html`，图像、样式和交互在 `docs/assets/`。
- 本地使用 Python 3.12。在虚拟环境内执行 `python -m pip install -r requirements.txt`，再运行 `python -m mkdocs serve`。打开终端显示的本地地址。
- 构建命令为 `python -m mkdocs build --strict`。生成的 `site/` 目录可以直接预览，无需提交。
- 发布源使用 **Settings → Pages → GitHub Actions**。在 Actions 的 Publish sonk's BLOG 中查看发布结果。

建站参考 [dixi 的网站搭建与发布教程](https://dixilog.github.io/build_your_web/access%20your%20github.io/) 和 [GitHub Pages 自定义工作流文档](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
