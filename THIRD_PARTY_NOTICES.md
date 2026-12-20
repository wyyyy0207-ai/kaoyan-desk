# 第三方组件与许可

考研工作台的 MIT 许可仅覆盖项目有权许可的部分。第三方代码沿用各自条款。再分发请保留库内注释、licenses 目录和[合并声明](THIRD_PARTY_NOTICES.txt)。

## 构建与来源

CloudBase 使用 npm 官方 SDK 的 ESM 入口。项目通过 esbuild 打包、压缩并暴露 window.cloudbase，未编辑上游源文件。标为构建输入的包由 esbuild 实际输出统计确定。SDK 内部注册版本字符串与 npm 包版本不同，以锁文件为准。esbuild 仅用于构建。

两个导出库原样复制自 npm。其既有发行文件中的内嵌模块可能早于当前锁文件，表中参考依赖不代表上游打包时的精确版本。未单独分发 npm 可选包。jsPDF 内的 PNG、GIF、JPEG、WebP 等模块保留其文件内声明。

| 包与来源 | 许可 | 使用方式 | 许可文件 |
|---|---|---|---|
| [@babel/runtime@7.29.20](https://registry.npmjs.org/@babel/runtime/-/runtime-7.29.20.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/@babel-runtime@7.29.20-LICENSE.txt) |
| [@cloudbase/adapter-interface@0.7.2](https://registry.npmjs.org/@cloudbase/adapter-interface/-/adapter-interface-0.7.2.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/@cloudbase-adapter-interface@0.7.2-LICENSE.txt) |
| [@cloudbase/adapter-wx_mp@1.5.1](https://registry.npmjs.org/@cloudbase/adapter-wx_mp/-/adapter-wx_mp-1.5.1.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/@cloudbase-adapter-wx_mp@1.5.1-LICENSE.txt) |
| [@cloudbase/adapter-interface@0.8.0](https://registry.npmjs.org/@cloudbase/adapter-interface/-/adapter-interface-0.8.0.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/@cloudbase-adapter-interface@0.8.0-LICENSE.txt) |
| [@cloudbase/js-sdk@2.32.0](https://registry.npmjs.org/@cloudbase/js-sdk/-/js-sdk-2.32.0.tgz) | Apache-2.0 | CloudBase 构建输入 | [原文](licenses/@cloudbase-js-sdk@2.32.0-LICENSE.txt) |
| [@cloudbase/wx-cloud-client-sdk@1.8.11](https://registry.npmjs.org/@cloudbase/wx-cloud-client-sdk/-/wx-cloud-client-sdk-1.8.11.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/@cloudbase-wx-cloud-client-sdk@1.8.11-LICENSE.txt) |
| [@mattiasbuelens/web-streams-adapter@0.1.0](https://registry.npmjs.org/@mattiasbuelens/web-streams-adapter/-/web-streams-adapter-0.1.0.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/@mattiasbuelens-web-streams-adapter@0.1.0-LICENSE.md.txt) |
| [atob@2.1.2](https://registry.npmjs.org/atob/-/atob-2.1.2.tgz) | (MIT OR Apache-2.0) | 导出库依赖，锁定版供参考 | [原文](licenses/atob@2.1.2-LICENSE.txt) |
| [base64-arraybuffer@1.0.2](https://registry.npmjs.org/base64-arraybuffer/-/base64-arraybuffer-1.0.2.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/base64-arraybuffer@1.0.2-LICENSE.txt) |
| [bson@7.4.0](https://registry.npmjs.org/bson/-/bson-7.4.0.tgz) | Apache-2.0 | CloudBase 构建输入 | [原文](licenses/bson@7.4.0-LICENSE.md.txt) |
| [btoa@1.2.1](https://registry.npmjs.org/btoa/-/btoa-1.2.1.tgz) | (MIT OR Apache-2.0) | 导出库依赖，锁定版供参考 | [原文](licenses/btoa@1.2.1-LICENSE.txt) |
| [core-js-pure@3.52.0](https://registry.npmjs.org/core-js-pure/-/core-js-pure-3.52.0.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/core-js-pure@3.52.0-LICENSE.txt) |
| [css-line-break@2.1.0](https://registry.npmjs.org/css-line-break/-/css-line-break-2.1.0.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/css-line-break@2.1.0-LICENSE.txt) |
| [fflate@0.4.9](https://registry.npmjs.org/fflate/-/fflate-0.4.9.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/fflate@0.4.9-LICENSE.txt) |
| [html2canvas@1.4.1](https://registry.npmjs.org/html2canvas/-/html2canvas-1.4.1.tgz) | MIT | 直接复制浏览器发行文件 | [原文](licenses/html2canvas@1.4.1-LICENSE.txt) |
| [jspdf@2.5.1](https://registry.npmjs.org/jspdf/-/jspdf-2.5.1.tgz) | MIT | 直接复制浏览器发行文件 | [原文](licenses/jspdf@2.5.1-LICENSE.txt) |
| [jwt-decode@3.1.2](https://registry.npmjs.org/jwt-decode/-/jwt-decode-3.1.2.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/jwt-decode@3.1.2-LICENSE.txt) |
| [lodash@4.18.1](https://registry.npmjs.org/lodash/-/lodash-4.18.1.tgz) | MIT | SDK 源码映射可见，锁定版供参考 | [原文](licenses/lodash@4.18.1-LICENSE.txt) |
| [text-encoding-shim@1.0.5](https://registry.npmjs.org/text-encoding-shim/-/text-encoding-shim-1.0.5.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/text-encoding-shim@1.0.5-LICENSE.txt) |
| [text-segmentation@1.0.3](https://registry.npmjs.org/text-segmentation/-/text-segmentation-1.0.3.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/text-segmentation@1.0.3-LICENSE.txt) |
| [utrie@1.0.2](https://registry.npmjs.org/utrie/-/utrie-1.0.2.tgz) | MIT | 导出库依赖，锁定版供参考 | [原文](licenses/utrie@1.0.2-LICENSE.txt) |
| [web-streams-polyfill@4.5.1](https://registry.npmjs.org/web-streams-polyfill/-/web-streams-polyfill-4.5.1.tgz) | MIT | CloudBase 构建输入 | [原文](licenses/web-streams-polyfill@4.5.1-LICENSE.txt) |

## 上游内嵌组件

SDK 内含 @cloudbase/database 0.12.1（ISC），另含 @cloudbase/utilities 2.32.0（Apache-2.0）。保留 [Microsoft 声明](licenses/index.esm.js.LICENSE.txt) 和 [ISC 声明](licenses/embedded-isc.txt)。数据库包未单列权利人，附 SDK 版权行与 ISC 文本。SDK 的 encryptlong 模块带有 3.1.4 标记，未将其识别为独立安装的 npm 版本。

以下是内嵌组件的上游授权参考，分别涉及 SDK 的事件解析、jsPDF 的文件保存及 SDK 的登录组件。所列版本仅用于追溯声明来源，未把这些参考包加入构建。

- [eventsource-3.0.7](licenses/eventsource-3.0.7.txt) · [npm 原包](https://registry.npmjs.org/eventsource/-/eventsource-3.0.7.tgz)
- [file-saver-2.0.5](licenses/file-saver-2.0.5.txt) · [npm 原包](https://registry.npmjs.org/file-saver/-/file-saver-2.0.5.tgz)
- [jsbn-1.1.0](licenses/jsbn-1.1.0.txt) · [npm 原包](https://registry.npmjs.org/jsbn/-/jsbn-1.1.0.tgz)
- [jsencrypt-3.5.4](licenses/jsencrypt-3.5.4.txt) · [npm 原包](https://registry.npmjs.org/jsencrypt/-/jsencrypt-3.5.4.tgz)

## 文件校验（SHA-256）

- lib/cloudbase.js  bab09022c0de82e462f7f7d9dcd17b478a23123a0ef9f16143a58f35ebf5fa08
- lib/html2canvas.min.js  e87e550794322e574a1fda0c1549a3c70dae5a93d9113417a429016838eab8cb
- lib/jspdf.umd.min.js  98ccf17aa10c20bb1301762618fcc9b6ab3a4e7f26b6071d64d0b41154df3875
