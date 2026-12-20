import { build } from "esbuild";
import { readFileSync, writeFileSync, copyFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const read = p => readFileSync(p, "utf8");
const json = p => JSON.parse(read(p));
const sha = p => createHash("sha256").update(readFileSync(p)).digest("hex");
const packages = json("package-lock.json").packages;
const sort = a => [...a].sort();
const sdk = "node_modules/@cloudbase/js-sdk";
assert.equal(packages[sdk].version, "2.32.0", "Review embedded notices before changing the SDK");
const files = ["lib/cloudbase.js","lib/html2canvas.min.js","lib/jspdf.umd.min.js"];
const result = await build({
  entryPoints: ["scripts/cloudbase.mjs"], outfile: files[0], platform: "browser",
  target: "es2020", format: "iife", bundle: true, minify: true,
  legalComments: "eof", metafile: true,
  banner: {js: "/*! Kaoyan Desk contributors modified the distribution of @cloudbase/js-sdk 2.32.0: bundled dependencies, minified and exposed window.cloudbase. See THIRD_PARTY_NOTICES.txt and licenses/. */"}
});
copyFileSync("node_modules/html2canvas/dist/html2canvas.min.js", files[1]);
copyFileSync("node_modules/jspdf/dist/jspdf.umd.min.js", files[2]);
const inputs = result.metafile.outputs[files[0]].inputs;
const bundled = new Set();
for (const [path, info] of Object.entries(inputs)) {
  if (!info.bytesInOutput || path === "scripts/cloudbase.mjs") continue;
  const pkg = path.match(/^((?:.*\/)?node_modules\/(?:@[^/]+\/)?[^/]+)\//)?.[1];
  assert(pkg && packages[pkg], "Untracked module: " + path);
  bundled.add(pkg);
}
assert(bundled.has(sdk));
const rows = [], texts = [];
function attach(label, path) {
  const text = read(path);
  assert(text.trim(), path);
  texts.push(label + "\n" + path + "\n\n" + text);
}
for (const p of sort(Object.keys(packages))) {
  const v = packages[p];
  if (!p || v.dev || v.optional) continue;
  const meta = json(p + "/package.json");
  assert.equal(meta.version, v.version);
  const id = meta.name + "@" + v.version;
  const role = bundled.has(p) ? "CloudBase 构建输入" :
    ["html2canvas","jspdf"].includes(meta.name) ? "直接复制浏览器发行文件" :
    meta.name === "lodash" ? "SDK 源码映射可见，锁定版供参考" : "导出库依赖，锁定版供参考";
  const notices = readdirSync(p).filter(x => /^(license|notice|copying)(\.md|\.txt)?$/i.test(x)).sort();
  assert(notices.length && meta.license, "Missing license: " + id);
  for (const name of notices) {
    const path = "licenses/" + id.replaceAll("/", "-") + "-" + name + ".txt";
    copyFileSync(p + "/" + name, path);
    attach(id, path);
    rows.push('| ['+id+']('+v.resolved+') | '+meta.license+' | '+role+' | [原文]('+path+') |');
  }
}
const extra = "index.esm.js.LICENSE.txt";
copyFileSync(sdk+"/dist/"+extra,"licenses/"+extra);
attach("CloudBase / Microsoft", "licenses/"+extra);
const db = json(sdk+"/database/package.json");
assert.equal(db.license,"ISC");
const map = json(sdk+"/dist/index.esm.js.map");
const source = map.sourcesContent[map.sources.findIndex(s=>s.endsWith("/encryptlong/index.js"))];
const notices = new Set(source.match(/\/\/ Copyright \(c\) [^\n]*Lapo Luchini[^\n]*(?:\n *\/\/[^\n]*)*/g));
assert(notices.size >= 2);
const isc = [...notices].map(x=>x.replace(/^ *\/\/ ?/gm,""));
const embedded = [
  ...isc, "Copyright (c) 2005  Tom Wu",
  "@cloudbase/database " + db.version + " — ISC\n" +
  "The SDK lists ISC in database/package.json without a separate copyright line.\n" +
  "SDK distribution: Copyright (c) 2018-present Tencent Ltd. All rights reserved.\n" +
  isc[0].slice(isc[0].indexOf("Permission to use"))
];
writeFileSync("licenses/embedded-isc.txt", embedded.join("\n\n")+"\n");
attach("CloudBase embedded notices", "licenses/embedded-isc.txt");
const refs = ["eventsource-3.0.7", "file-saver-2.0.5", "jsbn-1.1.0", "jsencrypt-3.5.4"];
for (const name of refs) attach("Supplementary upstream license reference: "+name, "licenses/"+name+".txt");
const summary = `# 第三方组件与许可

考研工作台的 MIT 许可仅覆盖项目有权许可的部分。第三方代码沿用各自条款。再分发请保留库内注释、licenses 目录和[合并声明](THIRD_PARTY_NOTICES.txt)。

## 构建与来源

CloudBase 使用 npm 官方 SDK 的 ESM 入口。项目通过 esbuild 打包、压缩并暴露 window.cloudbase，未编辑上游源文件。标为构建输入的包由 esbuild 实际输出统计确定。SDK 内部注册版本字符串与 npm 包版本不同，以锁文件为准。esbuild 仅用于构建。

两个导出库原样复制自 npm。其既有发行文件中的内嵌模块可能早于当前锁文件，表中参考依赖不代表上游打包时的精确版本。未单独分发 npm 可选包。jsPDF 内的 PNG、GIF、JPEG、WebP 等模块保留其文件内声明。

| 包与来源 | 许可 | 使用方式 | 许可文件 |
|---|---|---|---|
${rows.join("\n")}

## 上游内嵌组件

SDK 内含 @cloudbase/database ${db.version}（ISC），另含 @cloudbase/utilities 2.32.0（Apache-2.0）。保留 [Microsoft 声明](licenses/index.esm.js.LICENSE.txt) 和 [ISC 声明](licenses/embedded-isc.txt)。数据库包未单列权利人，附 SDK 版权行与 ISC 文本。SDK 的 encryptlong 模块带有 3.1.4 标记，未将其识别为独立安装的 npm 版本。

以下是内嵌组件的上游授权参考，分别涉及 SDK 的事件解析、jsPDF 的文件保存及 SDK 的登录组件。所列版本仅用于追溯声明来源，未把这些参考包加入构建。

${refs.map(x=>"- ["+x+"](licenses/"+x+".txt) · [npm 原包](https://registry.npmjs.org/"+x.slice(0,x.lastIndexOf("-"))+"/-/"+x+".tgz)").join("\n")}

## 文件校验（SHA-256）

${files.map(f=>"- "+f+"  "+sha(f)).join("\n")}
`;
writeFileSync("THIRD_PARTY_NOTICES.md", summary);
writeFileSync("THIRD_PARTY_NOTICES.txt", [summary, ...texts].join("\n\n"+"=".repeat(68)+"\n\n"));
console.log(bundled.size, "bundled packages,", rows.length, "license entries");
