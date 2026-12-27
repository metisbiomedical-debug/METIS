(async function(){
 const status=document.getElementById('title')
 status.textContent='Abriendo catálogo local…'
 try{
  const [meta,rows]=await window.__TAURI__.core.invoke('catalogo_local')
  const bytes=new TextEncoder().encode(JSON.stringify([meta,rows]))
  const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
  if(sha!=='58a4594ae58f2cdc8a6165e9784d53962d50318ba3ebbe56ce486e2636049ffb')throw Error('El contenido no coincide con la edición admitida del catálogo.')
  const data=rows.map(r=>JSON.parse(r))
  if(!data.length||new Set(data.map(r=>r.id)).size!==data.length||data.some(r=>!/^EQ-[0-9]+$/.test(r.id)))throw Error('Identificadores incorrectos')
  window.catalog02={...JSON.parse(meta),data}
  const script=document.createElement('script')
  script.src='app.js'
  script.onerror=()=>{status.textContent='No se ha podido abrir la interfaz local.'}
  document.body.appendChild(script)
 }catch(e){
  status.textContent='Catálogo local no disponible'
  document.getElementById('results').textContent='Cierra METIS y ejecuta node tools/catalogo.mjs verificar desde la carpeta del proyecto. Conserva los archivos. Detalle: '+String(e)
 }
})()
