// This bridge is included only in the installed application.
const invokeDesk = window.__TAURI__.core.invoke;
const DB = (() => {
  const cols = ["progress","customKp","mistakes","exams","sessions","materials","schools","todos","meta","mentor"];
  const mem = Object.fromEntries(cols.map(c => [c,Object.create(null)]));
  let persistent = true;
  function failure() {
    persistent = false;
    if (document.getElementById("storage-warning")) return;
    const node = document.createElement("div");
    node.id="storage-warning";
    node.style.cssText="position:fixed;inset:0 0 auto;z-index:999999;padding:16px;background:#941212;color:white";
    node.textContent="本机数据库读写失败。请先导出备份，检查剩余磁盘空间，暂勿退出或同步。";
    document.body.append(node);
  }
  async function call(cmd,args) {
    try { return await invokeDesk(cmd,args); }
    catch(err) { failure(); throw err; }
  }
  function putRecord(col,obj) {
    if (!Object.hasOwn(mem,col) || !obj.id) throw Error("无效记录");
    mem[col][obj.id] = obj;
    call("write_item",{bucket:"docs",id:col+"/"+obj.id,item:JSON.stringify({col,data:obj})}).catch(()=>{});
    return obj;
  }
  return {
    cols,
    async init() {
      for (const row of await call("list_items",{bucket:"docs"})) {
        const {col,data} = JSON.parse(row);
        if (Object.hasOwn(mem,col)) mem[col][data.id]=data;
      }
    },
    get persistent() {return persistent},
    all(col) {return Object.values(mem[col]).filter(x=>!x.deleted)},
    raw(col) {return Object.values(mem[col])},
    get(col,id) {const x=mem[col][id];return x && !x.deleted ? x:null},
    put(col,obj) {obj.id ||= uid(); obj.createdAt ||= Date.now(); obj.updatedAt=Date.now(); return putRecord(col,obj)},
    del(col,id) {const x=mem[col][id]; if (x) {x.deleted=true;x.updatedAt=Date.now();putRecord(col,x)}},
    merge(col,obj) {const x=mem[col][obj.id];if (!x || (obj.updatedAt||0)>(x.updatedAt||0)) putRecord(col,obj)},
    photoPut(id,data) {return call("write_item",{bucket:"photos",id,item:JSON.stringify({id,data})})},
    async photoGet(id) {const row=await call("read_photo",{id});return row ? JSON.parse(row).data:null},
    async photoAll() {return (await call("list_items",{bucket:"photos"})).map(x=>JSON.parse(x))},
    photoClear() {return call("clear_photos",{})}
  };
})();
async function saveBlob(name,blob) {
  try {
    const data=await new Promise((resolve,reject)=>{
      const r=new FileReader();r.onload=()=>resolve(r.result.split(",")[1]);r.onerror=reject;r.readAsDataURL(blob);
    });
    return (await invokeDesk("export_file",{name,content:data}))?"ok":"declined";
  } catch {toast("导出失败，请保留原扩展名并检查存储空间");return ""}
}
