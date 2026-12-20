// GitHub Pages hosts the shell and decoders. The same verified viewer
// reads the published COS files or a directory selected for local preview.
;(async()=>{
 const base='https://intelfox348-1531058915.cos.ap-nanjing.myqcloud.com/nlgs/8148704c5c1b/'
 const integrity='sha256-RrV1rETIAprjePgFJ9gR5o6997Y6yc0CWB17Q6syw4s='
 const status=document.getElementById('status'),label=status.querySelector('span')
 const meter=status.querySelector('meter')
 const retry=document.getElementById('retry'),preview=document.getElementById('preview')
 retry.onclick=()=>location.reload()
 function unavailable(message){
  label.textContent=message
  meter.hidden=true
  retry.hidden=false
  preview.hidden=!window.showDirectoryPicker
 }
 async function loadViewer(read,local=false){
  retry.hidden=preview.hidden=true
  meter.hidden=false
  label.textContent=local?'正在读取本机发布包…':'正在连接 NLGS 三维场景…'
  const res=await read(base+'ready.json',{cache:'no-store',signal:AbortSignal.timeout(15000)})
  if(!res.ok)throw Error('场景数据暂不可用')
  const manifest=await res.json()
  if(manifest.version!==1||!manifest.files?.['scene.idx']||!manifest.files?.['map/level19.pak'])throw Error('场景数据尚未就绪')
  meter.value=.15
  label.textContent='正在加载三维查看器…'
  const js=await read(base+'view.bin',{integrity,signal:AbortSignal.timeout(60000)})
  if(!js.ok)throw Error('查看器暂不可用')
  const data=await js.arrayBuffer()
  const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
  if('sha256-'+btoa(String.fromCharCode(...sum))!==integrity)throw Error('查看器版本不匹配')
  meter.value=.65
  const bytes=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  // Scope the directory adapter to this player. No global fetch override
  // or persistent service worker, and no upload of the selected files.
  const code=local?['(function(fetch){\n',bytes,'\n})(window.nlgsLocalRead)']:[bytes]
  const src=URL.createObjectURL(new Blob(code,{type:'text/javascript'}))
  window.nlgsCloud=base
  if(local)window.nlgsLocalRead=read
  try{
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=src
    script.onload=resolve
    script.onerror=reject
    document.body.appendChild(script)
   })
  }finally{URL.revokeObjectURL(src);delete window.nlgsLocalRead}
  if(local){
   document.title+=' · 本机预览'
   document.querySelector('aside').prepend('本机预览　')
  }
  document.body.classList.remove('connecting')
 }
 function directoryReader(dir){
  return async (input,options={})=>{
   const req=new Request(input,options)
   if(!req.url.startsWith(base))return fetch(req)
   const name=req.url.slice(base.length)
   if(req.method!=='GET'||!/^(?:ready\.json|(?:view|site|part\d+|tone|tiles)\.bin|scene\.idx|scene-0[0-6]\.pak|map\/(?:s[0-7]\.jpg|level1[789]\.pak))$/.test(name))throw Error('发布包路径无效')
   const steps=name.split('/')
   const folder=steps.length===2?await dir.getDirectoryHandle('map'):dir
   const file=await (await folder.getFileHandle(steps.at(-1))).getFile()
   const range=req.headers.get('Range')?.match(/^bytes=(\d+)-(\d+)$/)
   if(!range){
    if(name.endsWith('.pak')||file.size>64000000)throw Error('文件大小异常')
    return new Response(file,{headers:{'Content-Length':String(file.size)}})
   }
   const a=Number(range[1]),b=Number(range[2])
   if(b<a||b>=file.size)return new Response(null,{status:416})
   return new Response(file.slice(a,b+1),{status:206,headers:{
    'Content-Range':'bytes '+a+'-'+b+'/'+file.size,'Content-Length':String(b-a+1)
   }})
  }
 }
 preview.onclick=async()=>{
  try{
   const directory=await window.showDirectoryPicker({mode:'read'})
   await loadViewer(directoryReader(directory),true)
  }catch(e){
   if(e.name!=='AbortError')unavailable('请选择含 ready.json 的同版本发布目录 8148704c5c1b。')
  }
 }
 try{await loadViewer(fetch)}
 catch(e){unavailable('暂时无法读取云端场景。请稍后重试。')}
})()
