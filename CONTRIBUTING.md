# 参与考研工作台

欢迎改正大纲、补充使用说明、改进无障碍和移动端体验。普通问题可以使用 [Bug 模板](.github/ISSUE_TEMPLATE/bug.md) 或 [建议模板](.github/ISSUE_TEMPLATE/feature.md)。安全问题请看 [SECURITY.md](SECURITY.md)。

## 从哪里开始

按[首页](README.md#快速开始)运行本地服务。建议使用独立的浏览器配置文件和虚构记录，不要在装有真实学习数据的站点上调试。普通界面和文档修改不需要 npm。

| 位置 | 内容 |
| --- | --- |
| index.html | 单页应用。按注释查找数据层、KB_TEXT、视图、同步、事件和启动逻辑 |
| sw.js、manifest.json、icon.svg | 缓存范围、安装信息和图标 |
| scripts/cloudbase.mjs、scripts/build.mjs | CloudBase 浏览器入口、依赖构建和许可生成 |
| package.json、package-lock.json | 直接依赖和版本锁 |
| lib/、licenses/ | 已打包的浏览器库与许可附件 |
| docs/ | 面向使用者的操作手册及示例截图 |

## 重新构建第三方库

已用 Node.js 24、npm 11 验证。在仓库根目录运行

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

构建脚本重建 CloudBase，复制 html2canvas 与 jsPDF，并汇总许可和 SHA-256。保留 licenses 目录内手工核对的 eventsource、file-saver、jsbn 和 jsencrypt 补充许可。升级依赖时请重新检查内嵌组件、源码映射与声明，移除已不适用的附件。不要只改压缩后的库。

## 提交改动

1. 在自己的分支上完成单一主题的修改。修订知识点请写明科目、章节与核对依据，只提交有权分享的内容。大纲名称改动可能影响旧进度的关联。
2. 用虚构数据验证改动。涉及离线资源时更新 sw.js 的版本和缓存列表。涉及数据结构时说明旧数据如何兼容和备份。
3. 对照 [PR 检查表](.github/PULL_REQUEST_TEMPLATE.md) 核对差异，附简短操作步骤。截图只允许无私人信息的示例。
4. 贡献的原创代码按仓库 [MIT 许可](LICENSE)提供。新增第三方文件应附来源、版本、适用许可及必要的版权声明。
