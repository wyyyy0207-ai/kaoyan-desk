// Run from the repository root with Node 22+, Rust stable, and Tauri's platform prerequisites.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, appendFileSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../",import.meta.url)));
const run=(cmd,args)=>execFileSync(cmd,args,{stdio:"inherit"});
const mac=process.platform==="darwin";
if (!mac && process.platform!=="win32") throw Error("Use macOS or Windows.");
const cli=realpathSync(process.argv[2]);
const tauri=(...args)=>run(process.execPath,[cli,...args]);
tauri("icon","icon.svg");
run(process.execPath,["src-tauri/prepare.mjs"]);
const triple=mac?(process.arch==="arm64"?"aarch64-apple-darwin":"x86_64-apple-darwin"):"x86_64-pc-windows-msvc";
const metadata=JSON.parse(execFileSync("cargo",["metadata","--format-version","1","--locked","--manifest-path","src-tauri/Cargo.toml","--filter-platform",triple],{maxBuffer:32*1024*1024}));
const notices="src-tauri/web/THIRD_PARTY_NOTICES.txt";
for(const pkg of metadata.packages.filter(p=>p.source).sort((a,b)=>a.id.localeCompare(b.id))) {
  const dir=join(pkg.manifest_path,"..");
  const files=readdirSync(dir,{withFileTypes:true}).filter(f=>f.isFile() && /^(license|licence|copyright|notice|copying|unlicense)([._-].*)?$/i.test(f.name));
  appendFileSync(notices,"\n\n"+pkg.name+" "+pkg.version+" — "+(pkg.license||"see package")+"\nhttps://crates.io/crates/"+pkg.name+"/"+pkg.version+"\n");
  for(const f of files) appendFileSync(notices,readFileSync(join(dir,f.name),"utf8")+"\n");
}
run("cargo",["test","--target",triple,"--release","--locked","--features","custom-protocol","--manifest-path","src-tauri/Cargo.toml"]);
process.env.KAOYAN_PREPARED="1";
tauri("build","--ci","--bundles",mac?"app":"nsis","--target",mac?"universal-apple-darwin":triple,"--","--locked");
