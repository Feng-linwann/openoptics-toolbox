# 发布指南 / Publishing guide

本文件是待发布的源码包，不代表项目已经公开发布。

1. 解压项目。打开 `index.html`，逐个试用计算模块，确认认可 MIT 协议与公开内容。
2. 登录 GitHub，创建名为 `openoptics-toolbox` 的 Public repository（名称可更改）。不要额外生成 README 或 LICENSE，以免冲突。
3. 按新仓库页面提示使用 Upload files，上传解压后的 `index.html`、`README.md`、`LICENSE`、`CONTRIBUTING.md`、`CHANGELOG.md`、`PUBLISH.md` 和 `tests/` 目录。不要只上传 ZIP。建议提交消息：`Initial release candidate: optics calculators and regression tests`。
4. 仓库 Settings → Pages → Build and deployment → Source: Deploy from a branch → main → /(root) → Save。部署后以 Pages 页面显示的地址为准。
5. 可选：在 Releases 中创建 `v0.1.0`，说明当前是教育模型、未完成实际硬件验证；将 ZIP 作为附件上传。
6. 后续持续收集真实使用反馈和维护记录；申请开源支持计划时如实说明项目规模、个人职责、AI 辅助及实际使用情况。

GitHub official documentation:
- https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
