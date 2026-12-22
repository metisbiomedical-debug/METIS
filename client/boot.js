(async function(){
 const status=document.getElementById('title')
 status.textContent='Abriendo catálogo local…'
 try{
  const [meta,rows]=await window.__TAURI__.core.invoke('catalogo_local')
  const data=rows.map(r=>JSON.parse(r))
  if(data.length!==5484||new Set(data.map(r=>r.id)).size!==5484||data.some(r=>!/^EQ-[0-9]+$/.test(r.id)))throw Error('Identificadores incorrectos')
  window.catalog02={...JSON.parse(meta),data}
  const script=document.createElement('script')
  script.src='app.js'
  script.onerror=()=>{status.textContent='No se ha podido abrir la interfaz local.'}
  document.body.appendChild(script)
 }catch(e){
  status.textContent='Catálogo local no disponible'
  document.getElementById('results').textContent='Cierra la ventana y ejecuta de nuevo el importador de la versión 0.2.0. Detalle: '+String(e)
 }
})()
