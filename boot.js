// GitHub Pages hosts just the player shell and the two local decoders.
// The release file is published last, after object and range checks.
;(async()=>{
 const base='https://intelfox348-1531058915.cos.ap-nanjing.myqcloud.com/nlgs/8148704c5c1b/'
 const integrity='sha256-0V20pDxQJfyc+staChTto/4BBIU9jD9m9YMy4ROOpao='
 const status=document.getElementById('status'),label=status.querySelector('span')
 const meter=status.querySelector('meter')
 const retry=document.getElementById('retry')
 retry.onclick=()=>location.reload()
 try{
  label.textContent='正在连接 NLGS 三维场景…'
  const res=await fetch(base+'ready.json',{cache:'no-store',signal:AbortSignal.timeout(15000)})
  if(!res.ok)throw Error('场景数据暂不可用')
  const manifest=await res.json()
  if(manifest.version!==1||!manifest.files?.['scene.idx']||!manifest.files?.['map/level19.pak'])throw Error('场景数据尚未就绪')
  meter.value=.15
  label.textContent='正在加载三维查看器…'
  const js=await fetch(base+'view.bin',{integrity,signal:AbortSignal.timeout(60000)})
  if(!js.ok)throw Error('查看器暂不可用')
  meter.value=.65
  const bytes=await new Response(js.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const src=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}))
  window.nlgsCloud=base
  try{
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=src
    script.onload=resolve
    script.onerror=reject
    document.body.appendChild(script)
   })
  }finally{URL.revokeObjectURL(src)}
  document.body.classList.remove('connecting')
 }catch(e){
  console.warn('NLGS',e.message)
  label.textContent='暂时无法读取云端场景。请稍后重试。'
  meter.hidden=true
  retry.hidden=false
 }
})()
