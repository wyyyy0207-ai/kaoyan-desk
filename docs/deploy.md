[返回首页](../README.md) · [云同步](cloudbase.md) · [数据迁移](faq.md)

# 在手机、平板和电脑上打开

只在本机用时，直接按[首页快速开始](../README.md#快速开始)运行。手机上的 127.0.0.1 指手机自己，无法用它访问电脑。想从多个设备打开，最简单的办法是托管一份自己的静态网页。

## 使用 GitHub Pages

需要一个 GitHub 账号和自己有管理权限的仓库。无需租用服务器。以下步骤会发布网页，请先确认你愿意公开部署内容。

1. 在 GitHub 上 Fork 项目到自己的账号。已有自己的完整副本可跳过。检查选定分支的顶层直接包含 `index.html`，并确认没有私人文件。
2. 打开**自己仓库**的 Settings → Pages。在 Build and deployment 下将 Source 选为 **Deploy from a branch**。
3. 在 Branch 选择包含项目的分支（通常为 main），目录选 **/ (root)**，点 Save。请勿选 /docs，该目录是使用手册。
4. 等待部署完成，从 Pages 页面打开实际生成的 HTTPS 地址。项目站点通常形如 `https://你的用户名.github.io/仓库名/`，保留末尾斜杠。
5. 在手机和电脑上分别打开同一网址。先不要输入任何凭据。添加一条测试待办，刷新并确认保留。若想迁移之前的本地记录，请[先导出再导入](faq.md)。

**注意站点隔离。** 同一 GitHub 用户名下的不同项目站点往往共用域名。浏览器存储按协议、主机和端口隔离，路径本身不能隔离站点数据。若同一域名还托管其他人能修改的脚本，建议给学习台配独立域名后再使用私人数据或同步。不要直接在陌生人的演示站点输入账号。

详情见 [GitHub Pages 发布源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 和 [浏览器同源策略](https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy)。

## 已有静态托管空间

将下面这些文件和目录放在同一站点目录，保持大小写、相对路径和内容不变。不要把个人备份放在这个目录里。

```text
index.html       manifest.json       sw.js       icon.svg
lib/             licenses/           LICENSE
THIRD_PARTY_NOTICES.md               THIRD_PARTY_NOTICES.txt
```

使用 HTTPS，确保访问 sw.js 能获得 JavaScript 文件而非登录页或 404 页面。无需服务器端程序、npm 构建或数据库。网站部署和腾讯云同步彼此独立。

## 加到主屏幕与检查离线功能

- iPhone / iPad 用 Safari 打开自己的网站，点分享按钮，选择「添加到主屏幕」。
- Android 用 Chrome 打开网站，在菜单中找「添加到主屏幕」或「安装应用」。名称随浏览器和设备而变，找不到时可以使用书签。
- 首次联网打开，等待页面加载，刷新一次。暂时断开网络，重新打开原网址并检查「今日」能否显示。云同步需要联网。
- 从主屏幕启动后若记录为空，先回到原浏览器检查。不同模式的存储可能不同，迁移前保留原数据。

更新前导出备份。更新网页时同步替换静态资源，关闭旧标签页并联网重新打开。若仍显示旧内容，请先参阅[排错指南](faq.md)，避免直接清除站点数据。
