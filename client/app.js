
document.addEventListener('click',async event=>{
const a=event.target.closest('a[href]');
if(!a)return;
if(!a.getAttribute('href').startsWith('#pdf-') && (a.protocol==='https:'||a.protocol==='http:')){event.preventDefault();alert('Enlace externo desactivado en la prueba local.');return}
if(a.getAttribute('href')?.startsWith('#pdf-')){
 event.preventDefault()
 const d=documentsLocal.find(x=>x.hash===a.getAttribute('href').slice(5))
 if(!d)return
 let url
 try{url=URL.createObjectURL(await read04(d))}catch(e){alert('No se puede abrir el PDF. '+e.message);return}
 if(a.hasAttribute('download')){
  const link=document.createElement('a');link.download=a.download;link.href=url;link.click()
  setTimeout(()=>URL.revokeObjectURL(url),60000);return
 }
event.preventDefault();const box=document.createElement('dialog');box.className='pdf021';
box.setAttribute('aria-label','Visor de PDF');
const toolbar=document.createElement('div');toolbar.className='controls021';
const back=document.createElement('button');back.type='button';back.textContent='← Volver a METIS';
const cross=document.createElement('button');cross.type='button';cross.className='close021';
cross.textContent='×';cross.title='Cerrar PDF';cross.setAttribute('aria-label','Cerrar PDF');
back.onclick=cross.onclick=()=>box.close();
const view=document.createElement('iframe');view.title='Documento PDF';view.src=url;
toolbar.append(back,cross);box.append(toolbar,view);document.body.appendChild(box);
box.onclose=()=>{URL.revokeObjectURL(url);box.remove();if(a.isConnected)a.focus({preventScroll:true})};
box.showModal();
}
},true);

const {data,office,exclusions,sets,rank}=window.catalog02,icons={"Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","Files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>","Wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","HeartPulse":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/><path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>","MonitorDot":"<path d=\"M12 17v4\"/><path d=\"M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693\"/><path d=\"M8 21h8\"/><circle cx=\"19\" cy=\"6\" r=\"3\"/>","ScanLine":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>","Microscope":"<path d=\"M6 18h8\"/><path d=\"M3 22h18\"/><path d=\"M14 22a7 7 0 1 0 0-14h-1\"/><path d=\"M9 14h2\"/><path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\"/><path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","Box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","House":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","SlidersHorizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","LayoutGrid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","List":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","User":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","ArrowDownAZ":"<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"M20 8h-5\"/><path d=\"M15 10V6.5a2.5 2.5 0 0 1 5 0V10\"/><path d=\"M15 14h5l-5 6h5\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","CirclePlus":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/>","PanelsTopLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","Sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>"},$=id=>document.getElementById(id),ico=(n,s=19)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>',esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,''),fmt=n=>n.toLocaleString('de-DE'),db=new Map(data.map(x=>[x.id,x])),modal=$('modal'),q=$('q')
const areas=["Electromedicina","Laboratorio","Comprobación y simulación","Taller","Accesorios y fungibles"],retired=new Set(window.catalog02.retired)
let scope=0;let st={archive:{},links:[],fav:[],cases:[],notes:{},dark:false,cards:false,order:0,recent:[]},localOK=true,page=0,section=0,shown=[],timer

function msg(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500)}
function menu(){document.body.classList.toggle('open')}
function theme(change=true){if(change)st.dark=!st.dark;document.body.classList.toggle('dark',st.dark);$('theme').innerHTML=ico(st.dark?'Sun':'Moon');if(change)save(false)}
const sections=['Catálogo','Favoritos','Documentación','Averías','Revisión','Mis datos','Inicio'],symbols=['Library','Star','Files','Wrench','ClipboardCheck','Database','House']
const rootId=new Map(Object.entries(sets).flatMap(([k,arr])=>arr.map(i=>[i,k])))
const rootOf=i=>rootId.get(i)||i, members=i=>sets[rootOf(i)]||[i], primary=data.filter(x=>rootOf(x.id)===x.id)
const baseName=x=>window.catalog02.modelNames[rootOf(x.id)]||(db.get(rootOf(x.id)).displayModel||db.get(rootOf(x.id)).modelo)
function variants(id){
 const list=members(id)
 if(list.length===1)return ''
 return `<div class="variants"><b>Registros de ${esc(baseName(db.get(id)))}</b><p>Elige la referencia para consultar sus notas, averías y vínculos. La agrupación no confirma compatibilidad.</p>${list.map(k=>`<button ${id===k?'disabled':''} onclick="detail('${k}')"><strong>${k}</strong> ${esc(window.catalog02.variants[k]||db.get(k).modelo)}${stats[k]?' · Averías ('+stats[k]+')':''}${st.notes[k]?' · Nota':''}</button>`).join('')}</div>`
}
const labels={'CENTRIFUGA':'Centrífuga','MONITOR MULTIPARAMETRICO':'Monitor multiparamétrico','DESFIBRILADOR':'Desfibrilador','MONITOR CARDIOTOCOGRAFO':'Monitor cardiotocógrafo'}
data.forEach(x=>{x.originalMarca=x.marca;x.marca=x.marcaVisible;x.kind=x.articulo||(x.ambiguo?'Por identificar · '+x.denominaciones[0].split(',')[0]:x.denominaciones.map(v=>labels[v]||v).join(' / '));x.kind=x.ambiguo?'Por identificar · '+x.nombreVisible.split(',')[0]:x.nombreVisible;x.str=norm([x.kind,x.originalMarca,x.id,x.marca,x.modelo,exclusions[x.id]||'',x.grupo,x.familia,x.tipo,x.kind,...(x.nombres||[]),x.id===window.catalog02.special?'P10/1 PRO enfermería sondaje inyecciones':'',...x.denominaciones,...x.otras_grafias||[],x.ficha_relacionada_propuesta||''].join(' '))})
data.sort((a,b)=>(rank.indexOf(a.id)+1||99)-(rank.indexOf(b.id)+1||99)||a.marca.localeCompare(b.marca,'es')||a.modelo.localeCompare(b.modelo,'es'))
const brands=[...new Set(data.map(x=>x.marca))].sort(),families=[...new Set(data.map(x=>x.familia))].sort(),types=[...new Set(data.map(x=>x.tipo))].sort()
function opts(a){return a.map(t=>'<option>'+esc(t)+'</option>').join('')}
const orderNames=['Marca A–Z','Marca Z–A','Modelo A–Z','Modelo Z–A','Familia A–Z','Familia Z–A','Categoría A–Z','Categoría Z–A','Código ascendente','Código descendente','Últimos consultados','Más averías','Tipo de equipo A–Z','Tipo de equipo Z–A'],coll=new Intl.Collator('es',{numeric:true,sensitivity:'base'})
let filters={},stats={},terms={},sorted=[],recent={},favOnly=false
function prepare(){
stats={};terms={};recent={}
st.recent.forEach((v,i)=>{recent[v]=i});if(section!==4)st.recent.forEach((v,i)=>{let k=rootOf(v);recent[k]=Math.min(i,recent[k]??999)})
for(let c of caseList72()){stats[c.eq]=(stats[c.eq]||0)+1;terms[c.eq]=(terms[c.eq]||'')+' '+norm([c.sym,c.tests,c.id])}
const count=i=>section===4?(stats[i]||0):members(i).reduce((n,j)=>n+(stats[j]||0),0);let a=st.order,k=['marca','modelo','familia','tipo','id'][a>>1]
sorted=data.slice().sort((x,y)=>(a>=12?(Number(!x.kind)-Number(!y.kind)||coll.compare(x.kind,y.kind)*(a===12?1:-1)):a===10?(recent[x.id]??999)-(recent[y.id]??999):a===11?count(y.id)-count(x.id):coll.compare(x[k],y[k])*(a%2?-1:1))||coll.compare(x.marca,y.marca)||coll.compare(x.modelo,y.modelo)||coll.compare(x.id,y.id))
}
function seq73(state){
 return state.cases.reduce((v,c)=>Math.max(v,Number(c.id.split('-')[2])),state.lastCase||0)
}
function newID73(now){
 const num=seq73(st)+1
 if(!Number.isSafeInteger(num))throw Error('Numeración no válida')
 return 'INC-'+now.getFullYear()+'-'+String(num).padStart(4,'0')+'-'+crypto.randomUUID().replaceAll('-','').slice(0,12)
}
async function purge73(id){
 let c=st.cases.find(x=>x.id===id)
 if(!c?.deletedAt||!bin72||section!==3)return
 if(!docReady||!localOK)return alert('Comprueba el almacenamiento local antes de eliminar la avería.')
 if(!confirm('¿Eliminar definitivamente '+id+'?\n'+eqName(c.eq)+'\n'+c.sym.slice(0,120)+'\n\nNo podrás recuperarla desde la papelera. Si tienes la sincronización activa, también se borrará en los demás dispositivos cuando se sincronicen. Las copias anteriores se conservan.'))return
 let next={...st,lastCase:seq73(st),cases:st.cases.filter(x=>x.id!==id)},info={...vaultInfo,changed:Date.now()}
 document.body.inert=true
 try{
 await writeVault(next,info)
 st=next;vaultInfo=info;prepare();render()
 msg('Avería eliminada definitivamente')
 }catch{alert('No se pudo eliminar la avería. Comprueba el almacenamiento local.')}
 finally{document.body.inert=false}
}
let bin72=false
function caseList72(bin=false){return st.cases.filter(c=>Boolean(c.deletedAt)===bin)}
function caseTab72(bin){bin72=bin;q.value='';resetPage()}
async function move72(id,restore=false){
 const c=st.cases.find(x=>x.id===id)
 if(!c||Boolean(c.deletedAt)!==restore)return
 if(!restore&&!confirm('¿Mover '+id+' a la papelera? Podrás recuperarla con todo su historial. Si has editado el formulario, se conservará la última versión guardada.'))return
 if(!docReady||!localOK)return alert('Comprueba el almacenamiento local antes de modificar el historial.')
 const next={...st,cases:st.cases.map(item=>{if(item.id!==id)return item;let copy={...item};if(restore)delete copy.deletedAt;else copy.deletedAt=Date.now();return copy})}
 const info={...vaultInfo,changed:Date.now()}
 document.body.inert=true
 try{
 await writeVault(next,info);st=next;vaultInfo=info
 if(modal.open)modal.close()
 if(section!==3)go(3);else{prepare();render()}
 msg(restore?'Avería recuperada':'Avería en la papelera')
 }catch{alert('No se pudo completar el cambio. Comprueba el espacio disponible.')}finally{document.body.inert=false}
}
function slice75(items){
 const pages=Math.ceil(items.length/20)
 page=Math.max(0,Math.min(page,pages-1))
 const bar=pages<2?'':`<div class="line foot"><small>Página ${page+1} de ${pages} · ${items.length} resultados</small><button class="push" onclick="flip(-1)" ${page?'':'disabled'}>Anterior</button><button onclick="flip(1)" ${page+1>=pages?'disabled':''}>Siguiente</button></div>`
 return [items.slice(page*20,page*20+20),bar]
}
function incidents72(){
 let rows=caseList72(bin72).filter(c=>!q.value.trim()||matches(db.get(c.eq).str+norm(Object.values(c)),q.value))
 if(bin72)rows.sort((a,b)=>b.deletedAt-a.deletedAt)
 let [visible,bar]=slice75(rows)
 let content=visible.map(c=>`<section class="card inc72"><small>${esc(c.id+' · '+c.date+' · '+c.state)}</small><h3>${esc(eqName(c.eq))}</h3><p>${esc(c.sym)}</p>${bin72?`<p class="sub">En la papelera desde ${stamp(c.deletedAt)}</p><div class="line"><button class="primary" onclick="move72('${c.id}',true)">Restaurar avería</button><button class="trash72" onclick="purge73('${c.id}')">Eliminar definitivamente</button></div>`:`<div class="line"><button onclick="formCase('${c.eq}','${c.id}')">Ver y editar</button><button class="trash72" onclick="move72('${c.id}')">Mover a la papelera</button></div>`}</section>`).join('')+bar
 return `<div class="line bar tabs72"><button class="${!bin72?'primary':''}" aria-pressed="${!bin72}" onclick="caseTab72(false)">Historial · ${caseList72().length}</button><button class="${bin72?'primary':''}" aria-pressed="${bin72}" onclick="caseTab72(true)">Papelera · ${caseList72(true).length}</button></div>${bin72?'<p class="sub">Puedes restaurar cada avería o eliminarla definitivamente. No hay borrado automático. La papelera se incluye en las copias y se sincroniza si has activado esa opción.</p>':''}${content||`<div class="empty">${q.value?'Sin coincidencias para esta búsqueda.':bin72?'La papelera está vacía.':'Aún no hay averías registradas.<p><button onclick="formCase()">Registrar la primera avería</button></p>'}</div>`}`
}
const current72='0.7.7'
let latest72='',checking72=false,updateText72=''
function updatePanel72(){
 return `<section class="card update72"><div class="line"><strong>Actualizaciones · v${current72}</strong><button onclick="check72()">Buscar actualizaciones</button></div><p role="status" id="status72">${esc(updateText72)}</p><details><summary>Historial de novedades</summary><p><b>0.7.7</b> · Efficia CM12, vinculación múltiple, papelera documental y retirada de la ficha de prueba.</p><p><b>0.7.6</b> · Manuales del fabricante con fichas precargadas.</p><p><b>0.7.5</b> · Historial y documentos en páginas de 20, apertura de PDF bajo demanda y validación de revisiones optimizada.</p><p><b>0.7.4</b> · Restauración con pausa, protección entre ventanas, PDF pendientes y combinación de altas independientes.</p><p><b>0.7.3</b> · Eliminación definitiva individual desde la papelera con confirmación y conservación de la numeración.</p><p><b>0.7.2</b> · Papelera recuperable, nombre estable de METIS y comprobación de actualizaciones.</p><p><b>0.7.1</b> · Corrección de la instalación en el sitio privado.</p><p><b>0.7.0</b> · Instalación, caché local y sincronización privada opcional.</p></details></section>`
}
function updateNotice72(){
 if($('status72'))$('status72').textContent=updateText72
 let node=$('notice72')
 node.hidden=!latest72
 if(latest72)$('release72').textContent='METIS v'+latest72+' disponible'
}
async function check72(silent=false){
 if(checking72)return
 checking72=true
 if(!silent){updateText72='Comprobando…';updateNotice72()}
 try{
 throw Error('Conexión desactivada en Desktop');let r=await fetch('/version.json',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 let {version}=await r.json()
 if(!/^\d+\.\d+\.\d+$/.test(version))throw Error()
 let compare=version.split('.').map((v,i)=>Number(v)-Number(current72.split('.')[i])).find(x=>x!==0)
 latest72=compare>0?version:''
 updateText72=latest72?'Hay una actualización disponible. Guarda los formularios antes de recargar.':'METIS está al día.'
 if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})
 }catch{if(!silent)updateText72='No se pudo comprobar la versión. Revisa la conexión y la sesión.'}
 finally{checking72=false;updateNotice72()}
}
async function apply72(){
 if(!confirm('Se recargará METIS. Confirma que has guardado tus cambios antes de continuar.'))return
 try{
 const reg=await navigator.serviceWorker?.getRegistration()
 if(reg){await reg.update();reg.waiting?.postMessage('activate-metis')}
 location.reload()
 }catch{updateText72='No se pudo actualizar. Comprueba tu conexión.';updateNotice72()}
}

function go(i,keep=false){bin72=false;bin77=false;clearCols();
reasonFilter="";scope=i===0?0:6;section=i;page=0;filters={};if(!keep)q.value=''
$('hero').classList.toggle('inner',i!==6);$('title').textContent=['Catálogo de equipos','Favoritos','Documentación','Averías','Revisión del catálogo','Mis datos','METIS Desktop'][i]
$('search').style.display=i===5?'none':'flex';q.placeholder=i===3?'Buscar avería, modelo o síntoma…':i===2?'Buscar manual o referencia…':i===6?'Buscar equipo, marca o avería…':'Buscar modelo, tipo, marca o código…'
$('nav').innerHTML=[6,0,2,3,1].map(j=>'<button class="'+(j===i?'active':'')+'" onclick="go('+j+')">'+ico(symbols[j])+(j===2?'Manuales':sections[j])+'</button>').join('')
prepare();render();window.scrollTo(0,0)}
function resetPage(){page=0;render()}
function matches(a,b){return b.toLowerCase().split(/\s+/).every(t=>a.includes(norm(t)))}
function sortBy(n){st.order=n;save();prepare();resetPage()}
function mode(cards){st.cards=cards;save();render()}
const auditOptions={'pending':'Posibles duplicados','family':'Sin familia','type':'Sin categoría','manual':'Vínculos documentados','changed':'Reclasificados','merged':'Agrupados en v0.3.8'}
function fits(x,k){if(!k)return true;return ({pending:x.posibles,family:x.familia==='Por clasificar',type:x.tipo==='Por determinar',manual:hasSource.has(x.id),changed:x.antes,merged:x.agrupado})[k]}
function auditView(k){go(0);scope=6;filters={audit:k};resetPage()}
function filterPanel(){
pop('Filtros','<label>Revisión y fuentes<select id="audit"><option value="">Todas las fichas</option>'+Object.entries(auditOptions).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label><label><input id="uncertain" style="display:inline;width:auto" type="checkbox"> Solo artículos por identificar</label><label>Buscar marca<input type="search" placeholder="Escribe parte de la marca" oninput="filterBrands(this.value)"></label><label>Marca<select id="b"><option value="">Todas las marcas</option>'+opts(brands)+'</select></label><label>Familia<select id="f"><option value="">Todas las familias</option>'+opts(families)+'</select></label><label>Categoría<select id="t"><option value="">Todos los tipos</option>'+opts(types)+'</select></label><label><input id="d" style="display:inline;width:auto" type="checkbox"> Con manual vinculado</label><div class="line"><button onclick="filters={};modal.close();resetPage()">Restablecer</button><button class="primary push" id="applyBtn" onclick="apply()">Aplicar filtros</button></div>')
for(let k of ['b','f','t','audit'])$(k).value=filters[k]||'';$('uncertain').checked=!!filters.uncertain;$('d').checked=!!filters.d}
function filterBrands(v){let el=$('b'),prev=el.value,items=brands.filter(t=>norm(t).includes(norm(v)));el.innerHTML='<option value="">Todas las marcas</option>'+opts(items);if(items.includes(prev))el.value=prev;else if(items.length===1)el.value=items[0];el.options[0].textContent=items.length?'Todas las marcas':'Sin coincidencias';$('applyBtn').disabled=!items.length}
function apply(){filters={audit:$('audit').value,uncertain:$('uncertain').checked,b:$('b').value,f:$('f').value,t:$('t').value,d:$('d').checked};modal.close();resetPage()}
function home(){
let open=caseList72().filter(c=>!['Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state))
let act=(i,ic,label,count,c,t)=>`<button onclick="go(${i})"><i class="tile" style="--c:${c};--t:${t}">${ico(ic,22)}</i><span>${label}<small>${count}</small></span></button>`
let latest=st.recent.filter(live);let list=latest.length?[...new Set(latest.map(rootOf))].slice(0,4):rank.filter(live).slice(0,4)
return '<div class="line bar"><button id="home7" onclick="go(5)">Datos locales y copias</button></div>'+reminder()+'<div class="actions">'+act(0,'Library','Catálogo',total(0)+' modelos','#e6eeff','#315dcc')+act(2,'BookOpen','Manuales',fmt(documentsLocal.filter(d=>!d.deletedAt).length)+' en biblioteca','#daf4ef','#00796a')+act(3,'Wrench','Averías',open.length+(open.length===1?' pendiente':' pendientes'),'#fff0d9','#aa5c11')+act(4,'ClipboardCheck','Revisión',fmt(data.filter(x=>!hiddenRef(x)&&x.revision.length).length)+' registros','#efe8ff','#7645bd')+'</div><div class="line block"><h2>'+(latest.length?'Últimos consultados':'Equipos destacados')+'</h2><button class="plain push" onclick="go(0)">Ver catálogo</button></div><div class="'+(st.cards?'grid':'panel')+'">'+list.map(id=>row(db.get(id),st.cards)).join('')+'</div><div class="sheet block"><div class="panel"><div class="line"><h2>Favoritos</h2><button style="width:auto;padding:0 0 14px" class="plain push" onclick="go(1)">Ver todos</button></div>'+(st.fav.filter(live).slice(0,4).map(id=>`<button class="plain" onclick="detail('${id}')">${ico('Star')} ${esc(db.get(id).marca+' · '+db.get(id).modelo)}</button>`).join('')||'<p>Usa la estrella de una ficha para tenerla a mano aquí.</p>')+'</div><div class="panel"><h2>Averías pendientes</h2>'+(open.slice(0,4).map(c=>`<button class="plain" onclick="formCase('${c.eq}','${c.id}')">${esc(db.get(c.eq).modelo+' · '+c.sym.slice(0,65))}</button>`).join('')||'<p>No tienes averías pendientes.</p><button class="plain warn" onclick="formCase()">Registrar una avería</button>')+'</div></div>'
}
let reasonFilter=""
function chooseScope(i){reasonFilter="";scope=i;filters={};page=0;render()}
function hiddenRef(x){const k=rootOf(x.id);return st.archive[k]??Boolean(exclusions[k])}
const live=id=>db.has(id)&&!hiddenRef(db.get(id))
function total(i){return fmt(primary.filter(x=>inScope(x,i)).length)}
function archiveInfo(x){
const off=hiddenRef(x),count=members(x.id).length
return `<div class="archiveCard"><b>${off?'En el archivo':'En el catálogo activo'}</b><p>${off?esc(exclusions[rootOf(x.id)]||'Apartado manualmente'): 'Puedes apartar esta ficha y recuperarla después.'} · ${count} ${count===1?'registro':'registros vinculados'}</p><button onclick="toggleArchive('${x.id}')">${off?'Restaurar en catálogo':'Archivar ficha'}</button></div>`
}
function toggleArchive(id){
let x=db.get(id),off=hiddenRef(x)
if($('note')&&$('note').value!==(st.notes[id]||'')){alert('Guarda la nota antes de cambiar la ficha de sección.');return}
if(!confirm((off?'¿Restaurar ':'¿Archivar ')+baseName(x)+'? Se conservarán notas, averías y vínculos de sus '+members(id).length+' registros.'))return
st.archive[rootOf(id)]=!off
save();modal.close();prepare();render();msg((off?'Ficha restaurada':'Ficha archivada')+(localOK?'':' · Solo en memoria, exporta la copia'))
}
function openArchive(){go(0);chooseScope(7)}
function archiveFilter(){
 const items=primary.filter(x=>hiddenRef(x)&&office[x.id])
 const opts=[['','Todo el archivo'],['pc','Informática general · '+items.length],...[...new Set(Object.values(office))].map(k=>[k,k+' · '+items.filter(x=>office[x.id]===k).length])]
 return `<label class="archiveSelect">Mostrar<select id="reasonFilter" onchange="reasonFilter=this.value;resetPage()">${opts.map(([k,label])=>`<option value="${esc(k)}" ${reasonFilter===k?'selected':''}>${esc(label)}</option>`).join('')}</select></label>`
}
function tabs(){
$('title').textContent=scope===7?'Archivo de referencias':'Catálogo de equipos'
let labels=['Principal',...areas,'Todo activo','Archivo']
return '<div class="areas">'+[0,1,2,3,5,6,7].map(i=>`<button aria-pressed="${i===scope}" onclick="chooseScope(${i})">${i===5?'Accesorios y auxiliares':labels[i]} <small>${total(i)}</small></button>`).join('')+'</div>'+(scope===7?'<p class="advice">Fuera del catálogo activo. Abre una ficha para ver el motivo y restaurarla. Las notas y averías se conservan.</p>'+archiveFilter():'')
}
function inScope(x,i){if(i===7)return hiddenRef(x);if(hiddenRef(x))return false
return i===6||(i===0?areas.slice(0,3).includes(x.grupo):i===5?areas.slice(3).includes(x.grupo):x.grupo===areas[i-1])}

const cn=['Tipo de equipo','Modelo','Marca','Familia','Código'],cols=$('columns'),ci=[12,2,0,4,8]
cols.innerHTML=cn.map((name,i)=>`<div><button class="plain" onclick="sortBy(st.order===ci[${i}]?ci[${i}]+1:ci[${i}])"></button><input type="search" aria-label="Buscar por ${name}" placeholder="${['Monitor','VS-900','Mindray','Monitorización','EQ-…'][i]}" autocomplete="off"></div>`).join('')+'<button class="clearCols" aria-label="Limpiar columnas" title="Limpiar columnas" onclick="clearCols();resetPage()">'+ico('X')+'</button>'
const inputs=[...cols.querySelectorAll('input')]
function clearCols(){inputs.forEach(e=>e.value='')}
cols.oninput=resetPage
const indexCols=new Map(data.map(x=>[x.id,[x.kind||'Pendiente de identificar',[x.modelo,x.displayModel||'',baseName(x)],x.marca,x.familia,x.id].map(norm)]))
function render(){
cols.hidden=true

$('tools').innerHTML=''
if(section===6&&!q.value.trim()){$('results').innerHTML=home();return}
let html='',empty='<div class="empty">No hay coincidencias. Prueba otra búsqueda.</div>'
if(section===2)html=libraryView()
else if(section===3)html=incidents72()
else if(section===5)html=dashboard()
else{
let keys=q.value.split(/\s+/).map(norm).filter(Boolean),f=filters
cols.hidden=false
ci.forEach((v,i)=>cols.children[i].firstChild.textContent=cn[i]+(st.order===v?' ↑':st.order===v+1?' ↓':''))
const searches=inputs.flatMap((e,i)=>e.value.split(/\s+/).map(norm).filter(Boolean).map(k=>[i,k]))
shown=sorted.filter(x=>searches.every(([i,k])=>indexCols.get(x.id)[i].includes(k))&&(scope!==7||!reasonFilter||(reasonFilter==="pc"?office[x.id]:office[x.id]===reasonFilter))&&(section===0||!hiddenRef(x))&&(section===6||section===0&&inScope(x,scope)||section===1&&st.fav.includes(x.id)||section===4&&x.revision.length)&&fits(x,f.audit)&&(!f.uncertain||x.ambiguo)&&(!f.b||x.marca===f.b)&&(!f.f||x.familia===f.f)&&(!f.t||x.tipo===f.t)&&(!f.d||linked(x.id).length)&&keys.every(k=>x.str.includes(k)||terms[x.id]?.includes(k)))
if(section!==4){
const selected=new Map()
for(const x of shown){
 const k=rootOf(x.id)
 if(!selected.has(k)||x.id===k)selected.set(k,x.id)
}
shown=sorted.filter(x=>(scope!==7||!reasonFilter||(reasonFilter==="pc"?office[x.id]:office[x.id]===reasonFilter))&&selected.has(x.id)).map(x=>({...x,selected:selected.get(x.id)}))
}
if(keys.length&&section===6&&st.order===0){let k=keys.join('');const score=x=>x.id.toLowerCase().replace('-','')===k||norm(x.modelo)===k?0:norm(x.modelo).startsWith(k)?1:2;if(shown.some(x=>score(x)===0))shown=shown.filter(x=>!score(x)).concat(shown.filter(x=>score(x)))}
let nf=Object.values(f).filter(Boolean).length
$('tools').innerHTML=(section===0?tabs():'')+`<div class="line bar"><button onclick="filterPanel()">${ico('SlidersHorizontal')} Filtros${nf?' ('+nf+')':''}</button><select aria-label="Ordenar por" id="order" onchange="sortBy(this.selectedIndex)">${opts(orderNames)}</select><div class="switch">${[true,false].map((v,i)=>'<button aria-label="'+(i?'Lista':'Tarjetas')+'" onclick="mode('+v+')" class="plain '+(st.cards===v?'selected':'')+'">'+ico(i?'List':'LayoutGrid')+'</button>').join('')}</div><small class="push">${fmt(shown.length)} ${shown.length===1?'referencia':'referencias'}</small></div>`+(nf?'<div class="line bar">'+esc([auditOptions[f.audit],f.b,f.f,f.t,f.uncertain?'Por identificar':'',f.d?'Con manual':''].filter(Boolean).join(' · '))+'<button onclick="filters={};resetPage()">Quitar filtros</button></div>':'')
$('order').selectedIndex=st.order
if(section===4)$('tools').insertAdjacentHTML('afterbegin','<div class="areas">'+Object.entries(auditOptions).map(([k,v])=>`<button onclick="auditView(\'${k}\')">${v} · ${fmt(data.filter(x=>!hiddenRef(x)&&fits(x,k)).length)}</button>`).join('')+'</div><p class="advice">Los accesos muestran el catálogo activo filtrado. Las cifras cuentan registros antes de agrupar.</p>')
if(section===0&&scope===5)$('tools').insertAdjacentHTML('beforeend','<p class="advice">Accesorios, fungibles y material auxiliar. Verifica cada asociación. Abre una ficha para documentar su relación con un equipo.</p>')
if(section===0&&scope!==7&&scope!==6&&(keys.length||searches.length)&&!shown.length)$('tools').insertAdjacentHTML('beforeend','<button style="margin-bottom:14px" onclick="chooseScope(6)">Buscar en todo el catálogo activo</button>')
let size=20;page=Math.max(0,Math.min(page,Math.ceil(shown.length/size)-1))
$('results').innerHTML=shown.length?'<div class="'+(st.cards?'grid':'panel')+'">'+''+shown.slice(page*size,(page+1)*size).map(x=>row(x,st.cards)).join('')+'</div>'+ (shown.length>size?`<div class="line foot"><small>Página ${page+1} de ${Math.ceil(shown.length/size)}</small><button class="push" onclick="flip(-1)" ${page?'':'disabled'}>Anterior</button><button onclick="flip(1)" ${(page+1)*size>=shown.length?'disabled':''}>Siguiente</button></div>`:''):'<div class="panel">'+(section===1&&!st.fav.length?'<div class="empty">Guarda tus equipos con la estrella del catálogo.</div>':empty)+'</div>'
return}
$('results').innerHTML='<div class="panel">'+html+'</div>'}
function row(x,cards){
const kind=(x.kind?esc(x.kind):'Pendiente de identificar')+(section===0&&scope===7?'<small class="vcount">'+esc(exclusions[rootOf(x.id)]||'Apartado manualmente')+'</small>':'')
const col='<span class="kind'+(x.kind?'':' pending')+'">'+tile(x)+'<span>'+kind+'</span></span>'
const grouped=section!==4&&members(x.id).length>1
const display=grouped?baseName(x):(x.displayModel||x.modelo)
let fav=grouped?members(x.id).some(i=>st.fav.includes(i)):st.fav.includes(x.id),meta=section===4?x.revision.join(' · '):x.familia
let starBtn=`<button aria-pressed="${fav}" aria-label="Favorito ${x.id}" onclick="event.stopPropagation();star('${x.id}')" class="plain star ${fav?'on':''}">${ico('Star')}</button>`
return `<div class="${cards?'':'row '}item" onclick="detail('${x.selected||x.id}')">${cards?'':col}<button class="plain model">${tile(x)}${cards?'<small>'+esc(x.marca)+'</small>':''}<span>${cards?esc(display)+'<small class="desc">'+kind+'</small>':'<small class="desc">'+kind+'</small>'+esc(display)}${grouped?'<small class="vcount">'+members(x.id).length+' registros</small>':''}${section===4&&!cards?'<small>'+esc(meta)+'</small>':''}<small class="sub">${esc(cards?meta:[x.marca,x.familia,x.id].join(' · '))}</small></span></button>${cards?'<div class="bottom">'+x.id+(linked(x.id).length?' · '+ico('FileText',15)+' Manual':'')+(stats[x.id]?' · '+stats[x.id]+' averías':'')+'</div>':'<span>'+esc(x.marca)+'</span><span>'+esc(x.familia)+'</span><span>'+x.id+'</span>'}${starBtn}</div>`}
function flip(n){page+=n;render();window.scrollTo(0,0)}
function tile(x){
let [ic,c,t]=({'Desfibrilación':['HeartPulse','#ffe7e6','#bc3f4b'],'Monitorización':['MonitorDot','#e2edff','#3764b7'],'Obstetricia':['Activity','#efe7fc','#7748ba'],'Ecografía':['ScanLine','#dbf3ee','#007567'],'Microscopía':['Microscope','#fff0d6','#a06410'],'Laboratorio':['FlaskConical','#e4effa','#3764b7']})[x.familia]||['Box','#e2f2ef','#107569']
return '<i class="tile" style="--c:'+c+';--t:'+t+'">'+ico(ic,22)+'</i>'}
function star(id){if(section!==4&&members(id).some(i=>st.fav.includes(i))){st.fav=st.fav.filter(i=>rootOf(i)!==rootOf(id));save();render();return}st.fav=st.fav.includes(id)?st.fav.filter(x=>x!==id):[...st.fav,id];save();render()}
function pop(name,body){modal.innerHTML='<div class="line"><h2 style="flex:1;overflow-wrap:anywhere">'+esc(name)+'</h2><button class="plain" aria-label="Cerrar" onclick="modal.close()">'+ico('X')+'</button></div>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
const teSource='https://www.mindray.com/content/dam/xpace/en_us/products-solutions/products/ultrasound/point-of-care/te7/resources/Mindray_TE7_transducer_family_40352B.pdf'
const zSource='https://www.mindray.com/en/products/ultrasound/primary-care/z50'
const official=window.catalog02.official
const hasSource=new Set(official.flatMap(v=>v.slice(0,2)))
function manufacturer(x){
let list=official.filter(([a,b])=>x.id===a||x.id===b)
if(!list.length)return ''
return `<div class="proof"><b>Vínculos documentados por Mindray · ${list.length}</b><p>Listado por modelo. Verifica la versión y configuración de la unidad antes de usarlo.</p>${list.map(([a,b,p])=>{
let y=db.get(x.id===a?b:a)
return `<div><button onclick="detail('${y.id}')">${esc(y.displayModel||y.modelo)} · ${esc(y.kind)} ${hiddenRef(y)?'(archivo)':''}</button><a target="_blank" rel="noopener noreferrer" href="${p?teSource+'#page='+p:zSource}">${p?'TE7 · Transducer Family · 0002-08-40352 Rev. B · pág. '+p:'Z50 · Ficha oficial · Transductores'} ↗</a></div>`}).join('')}</div>`
}
function checks(x){
let str=''
if(x.antes)str+='<p>Clasificación anterior · '+esc(x.antes.join(' / '))+'. Cambio editorial pendiente de validación técnica.</p>'
if(x.agrupado)str+='<p>Grafías agrupadas en v0.3.8. Se conservan las fichas y sus historiales por separado.</p>'
if(x.posibles)str+='<b>Posible duplicado · Sin agrupar</b><p>Compara los códigos y las descripciones originales antes de decidir.</p>'+x.posibles.map(k=>{const y=db.get(k);return `<button onclick="detail('${k}')">${esc(k+' · '+y.modelo+' · '+y.kind)}</button>`}).join('')
return str?'<div class="proof">'+str+'</div>':''
}
function relations(x){
const aux=x.grupo===areas[4],rows=st.links.filter(l=>l.a===x.id||l.b===x.id)
return `<details class="rel" ${rows.length?'open':''}><summary>${aux?'Equipos asociados personalmente':'Accesorios vinculados personalmente'} · ${rows.length}</summary><p>Asociaciones personales. Verifica modelo, versión y fuente antes de asumir compatibilidad.</p>${rows.map(l=>{let y=db.get(l.a===x.id?l.b:l.a);return `<div class="panel"><button onclick="detail('${y.id}')">${esc(y.marca+' · '+y.modelo)}</button><p>${esc(l.ref)}</p><button onclick="unlinkItem(${st.links.indexOf(l)},'${x.id}')">Quitar vínculo</button></div>`}).join('')}<button onclick="addLink('${x.id}')">${aux?'Vincular equipo':'Vincular accesorio o fungible'}</button></details>`
}
function unlinkItem(i,id){if(confirm('¿Quitar solo esta asociación?')){st.links.splice(i,1);save();detail(id)}}
function linkOptions(id){
let aux=db.get(id).grupo===areas[4],v=$('targetSearch').value.trim()
let options=v?data.filter(x=>!hiddenRef(x)&&(x.grupo===areas[4])!==aux&&matches(x.str,v)):[]
$('target').innerHTML='<option value="">'+(v?options.length?'Selecciona una referencia ('+options.length+')':'Sin resultados':'Introduce una búsqueda')+'</option>'+options.slice(0,100).map(x=>`<option value="${x.id}">${esc(x.id+' · '+x.marca+' '+x.modelo+' · '+x.kind)}</option>`).join('')
}
function addLink(id){
pop('Vincular a '+db.get(id).modelo,`<form onsubmit="event.preventDefault();saveLink('${id}')"><label>Buscar por marca, modelo o código<input type="search" id="targetSearch" oninput="linkOptions('${id}')"></label><label>Referencia<select id="target" required></select></label><label>Fuente de la asociación<textarea maxlength="500" required id="sourceLink" placeholder="Documento, revisión y página o experiencia verificada. Sin datos personales."></textarea></label><button type="button" onclick="detail('${id}')">Volver</button> <button class="primary">Guardar vínculo</button></form>`);linkOptions(id)
}
function saveLink(id){
let ref=$('sourceLink').value.trim(),other=$('target').value
if(!ref||!db.has(other))return
let [a,b]=db.get(id).grupo===areas[4]?[other,id]:[id,other]
if(st.links.some(l=>l.a===a&&l.b===b)){alert('Esta asociación ya existe.');return}
st.links.push({a,b,ref});save();detail(id)
}
function detailList75(el,p=0){
 const id=el.dataset.equipment,isDoc=el.dataset.list75==='docs'
 let items=isDoc?linked(id).sort(sort05):caseList72().filter(c=>c.eq===id).reverse()

 const pages=Math.ceil(items.length/20)
 p=Math.max(0,Math.min(p,pages-1))
 const bar=pages<2?'':`<div class="line foot"><small>Página ${p+1} de ${pages}</small><button onclick="detailList75(this.closest('[data-list75]'),${p-1})" ${p?'':'disabled'}>Anterior</button><button onclick="detailList75(this.closest('[data-list75]'),${p+1})" ${p+1<pages?'':'disabled'}>Siguiente</button></div>`
 el.innerHTML=items.slice(p*20,p*20+20).map(c=>isDoc?docCard(c,id):`<button class="entry" onclick="formCase('${id}','${c.id}')">${esc(c.state)} · ${esc(c.id)}<span>${esc(c.sym)}</span><small>${esc(c.date)} · ${esc(c.fw||'Versión sin indicar')}</small></button>`).join('')+bar
 if(!isDoc&&!items.length)el.innerHTML='<p>Sin averías registradas para este código.</p>'
 el.dataset.ready='1';modal.scrollTop=0
}
function pane(n){
const el=modal.querySelector('[data-pane="'+n+'"] [data-list75]')
if(el&&!el.dataset.ready)detailList75(el)
modal.querySelectorAll('[data-pane]').forEach(e=>e.hidden=Number(e.dataset.pane)!==n)
modal.querySelectorAll('.switcher button').forEach((e,i)=>e.setAttribute('aria-pressed',i===n))
modal.scrollTop=0
}
function addDoc(id){
const fields=['dt','dr','dp','dv'].map(k=>$(k).value.trim())
if(!fields[0]||!fields[1])return alert('Indica el título y la fuente o referencia.')
;(st.refs??={})[id]??=[]
st.refs[id].push(fields);save();detail(id,1);msg(localOK?'Referencia guardada':'Solo en memoria. Exporta tus datos.')
}
function delDoc(id,i){if(confirm('¿Quitar esta referencia personal?')){st.refs[id].splice(i,1);save();detail(id,1)}}
function detail(id,tab=0){st.recent=[id,...st.recent.filter(a=>a!==id)].slice(0,40);save(false);prepare();render();const x=db.get(id),cases=caseList72().filter(c=>c.eq===id)

const refs=st.refs?.[id]||[],n=refs.length+linked(id).length,o=official.filter(([a,b])=>[a,b].includes(id)).length,l=st.links.filter(r=>[r.a,r.b].includes(id)).length
const openCases=cases.filter(c=>!['Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state))
const add=hiddenRef(x)?'':`<button class="primary" onclick="formCase('${id}')">Registrar avería</button>`
pop(baseName(x),`<div class="sheet"><div class="identity">${ico('Library')}<div>${esc(x.marca)} · ${id}<strong>${esc(x.kind)}</strong>${esc(x.familia)} · ${esc(x.tipo)}</div></div>
<div class="switcher">${['Resumen','Documentos','Averías','Vínculos','Notas'].map((t,i)=>`<button onclick="pane(${i})">${t}</button>`).join('')}</div>
<div data-pane="0">
<div class="quick"><button onclick="pane(1)"><b>${n}</b>Documentos</button><button onclick="pane(2)"><b>${cases.length}</b>Averías</button><button onclick="pane(3)"><b>${o+l}</b>Vínculos</button></div>
${add}
${openCases.length?`<p><button class="entry" onclick="pane(2)">En seguimiento · ${openCases.length}<span>${esc(openCases.at(-1).sym.slice(0,125))}</span></button></p>`:''}
${o?`<p><button onclick="pane(3)">Ver vínculos documentados por Mindray · ${o}</button></p>`:''}
${st.notes[id]?`<p><button class="entry" onclick="pane(4)">Nota personal<span>${esc(st.notes[id].slice(0,150))}</span></button></p>`:''}
${checks(x)}
<details><summary>Identificación, variantes y revisión</summary>${variants(id)}${hiddenRef(x)?archiveInfo(x):''}<div class="panel"><b>${esc(x.grupo)} · ${esc(x.familia)}</b>${x.fuente_nombre?'<small>'+esc(x.fuente_nombre)+'</small>':''}<p><strong>${esc(x.kind)}</strong></p><small>Marca y modelo originales · ${esc(x.originalMarca+' · '+x.modelo)}</small>
${x.id===window.catalog02.special?'<p>Simulación de cuidados de adultos a tamaño natural. Permite practicar inyecciones, sondaje vesical y cuidados de estomas.</p><small>3B Scientific · Manual de enfermería P10/1, P11/1 · apartados 9 y 10. Ficha PRO, sección Description.</small>':''}
${x.nombres?'<p>'+(x.ambiguo?'Identificación pendiente. Hay descripciones distintas.':'Nombre orientativo según el inventario. Verificar antes de asociar equipos.')+'</p><details><summary>Nombres de origen</summary><ul>'+x.nombres.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></details>':''}
<p>Categoría · ${esc(x.tipo)}</p><p>Denominación original · ${esc(x.denominaciones.join(' / ')||'Pendiente')}</p>${x.ficha_relacionada_propuesta?'<small>Índice BTE v0.1 · Identificador histórico propuesto (distinto del catálogo) · '+esc(x.ficha_relacionada_propuesta)+'</small>':''}</div>
<b>Revisión de la ficha</b><p>${esc(x.revision.join(' · ')||'Sin alertas automáticas. Pendiente de validación técnica.')}</p>
${x.comparar_con?'<p>Comparar con '+esc(x.comparar_con.join(', '))+'</p>':''}
</details>
${hiddenRef(x)?"":archiveInfo(x)}</div>
<div data-pane="1"><div class="toolbar63"><strong>${linked(id).length} PDF</strong><button class="primary" onclick="editDoc('', '${id}')">+ Añadir PDF</button><button onclick="attachDoc('${id}')">Vincular existente</button></div>${manuals76.filter(d=>rootOf(d.id)===rootOf(id)).map(d=>sourceCard76(d,id)).join('')}<div data-list75="docs" data-equipment="${id}"></div><h3>Referencias personales · ${refs.length}</h3>
${refs.map(([t,r,p,v],i)=>`<div class="panel"><b>${esc(t)}</b><p>${esc(r)}</p><p>${esc(p||'Sección pendiente')}</p><small>Aplicabilidad por confirmar · ${esc(v||'Versión sin indicar')}</small><button onclick="delDoc('${id}',${i})">Quitar</button></div>`).join('')}
<details><summary>Añadir referencia</summary><p>Se guardará la cita bibliográfica. Omite datos internos y credenciales.</p>
<label>Título<input id="dt" maxlength="160"></label><label>Fuente, código y revisión<input id="dr" maxlength="240"></label><label>Sección y página<input id="dp" maxlength="140"></label><label>Variante o firmware<input id="dv" maxlength="100"></label><button onclick="addDoc('${id}')">Guardar referencia</button></details></div>
<div data-pane="2">${add}<h3>Historial de esta referencia · ${cases.length}</h3>
<div data-list75="cases" data-equipment="${id}"></div></div>
<div data-pane="3">${manufacturer(x)||'<p>Sin vínculos documentados por el fabricante en esta ficha.</p>'}${relations(x)}</div>
<div data-pane="4"><label>Nota técnica personal<textarea id="note" maxlength="3000" placeholder="Sin datos de pacientes ni identificadores internos">${esc(st.notes[id])}</textarea></label><button onclick="noteSave('${id}')">Guardar nota</button></div></div>`)
pane(tab)}
function noteSave(id){if($('note').value.trim())st.notes[id]=$('note').value.trim();else delete st.notes[id];save();modal.close();msg(localOK?'Nota actualizada':'Solo en memoria. Exporta tus datos.')}
function decodePDF(b){return new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:'application/pdf'})}

const docStates=['Pendiente de verificar','Aplicabilidad parcial','Verificado por mí','Verificado documentalmente'],docTypes=['Servicio','Usuario','Instalación','Boletín técnico','Despiece','Mantenimiento','Otro']
let docDB,documentsLocal=[],docError='',docReady=false,selectedEQ=[],docFilter=''
const linked=id=>documentsLocal.filter(d=>!d.deletedAt&&d.eq.some(k=>canonical77(k)===canonical77(id)))
const eqName=id=>{let x=db.get(id);return x.marca+' · '+x.modelo+' · '+id}
function book63(d,from=''){
const m=d.meta||{},status=d.status||docStates[0],file='METIS_'+d.hash.slice(0,10)+'.pdf'
let facts=[['Modelos',m.models],['Revisión',m.rev],['Edición',m.date],['Fuente',m.source],['Series',m.serial],['Firmware',m.firmware],['Alcance',d.scope]].filter(v=>v[1])
return `<section class="book63 manualCard">
<div class="cover63"><div class="paper63">${ico('FileText',30)}<b>PDF</b></div><div class="heading63"><div class="stamp63">${esc(m.brand||'Marca pendiente')} · ${esc(d.type)}</div><h3>${esc(d.title)}</h3><div class="meta63">${esc([d.ref,m.lang,'v'+d.revision+' local · '+bytes(d.size)].filter(Boolean).join(' · '))}</div></div><span class="flag63 f${docStates.indexOf(status)}">${esc(status)}</span></div>
<div class="line" style="margin:10px 0;flex-wrap:wrap"><strong style="color:${lifeOf05(d)==='Obsoleta'?'#d97706':'inherit'}">${esc(lifeOf05(d))}</strong><small>${esc([m.rev&&'Rev. '+m.rev,m.date,m.serial&&'Series '+m.serial,m.firmware&&'Firmware '+m.firmware].filter(Boolean).join(' · '))}</small></div>
<div class="actions63"><a class="read63" href="${d.url}"  target="_blank" rel="noopener">Abrir PDF ↗</a><a href="${d.url}" download="${file}">Descargar</a> ${d.deletedAt?`<button onclick="move77('${d.hash}','restore')">Restaurar</button><button class="trash72" onclick="move77('${d.hash}','purge')">Eliminar esta revisión</button>`:`<button onclick="editDoc('${d.hash}','${from}')">Editar ficha</button><button onclick="editDoc('','${from}',false,'${d.hash}')">Nueva revisión</button><button onclick="move77('${d.hash}','trash')">Retirar esta revisión</button>`}</div>
<small>${d.deletedAt?'En papelera · '+stamp(d.deletedAt):location77(d)}</small>
<details class="facts63"><summary>Datos del documento</summary><dl>${facts.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details>
${historyDoc(d)}
${!from||d.eq.length>1?`<div class="related63">${d.eq.filter(k=>k!==from).map(k=>`<button onclick="detail('${k}',1)">${esc(db.get(k).modelo)} ↗</button>`).join('')||'Sin equipo vinculado'}</div>`:''}
</section>`
}
function historyDoc(d){
let group=documentsLocal.filter(r=>r.series===d.series).sort((a,b)=>b.revision-a.revision)
if(group.length<2)return ''
const allTrash=group.every(x=>x.deletedAt)
return `<details class="facts63"><summary>Historial · ${group.length} revisiones</summary>
${group.map(r=>`<div style="padding:10px 0;border-bottom:1px solid #8794ab55"><a href="${r.url}">v${r.revision} · ${esc(r.meta?.rev||r.title)} ↗</a> · ${r.deletedAt?'Papelera':esc(lifeOf05(r))}${r.hash===d.hash?' · Esta ficha':''}<br><small>${esc([r.meta?.date,r.meta?.serial&&'Series '+r.meta.serial,r.meta?.firmware&&'Firmware '+r.meta.firmware,r.status].filter(Boolean).join(' · '))}</small></div>`).join('')}
<div class="actions63">${d.deletedAt?(allTrash?`<button onclick="move77('${d.hash}','restore',true)">Restaurar historial completo</button><button onclick="move77('${d.hash}','purge',true)">Eliminar historial completo</button>`:''):`<button onclick="move77('${d.hash}','trash',true)">Enviar todo el historial a la papelera</button>`}</div></details>`
}
function docCard(d,from=''){return book63(d,from)}
const sources76=window.catalog02.sources
const manuals76=window.catalog02.manuals.map(([id,brand,name,models,ref,rev,date,lang,scope],i)=>({id,brand,name,models,ref,rev,date,lang,scope,source:sources76[i],i}))
function sourceCard76(d,from=''){
 const saved=documentsLocal.find(x=>!x.deletedAt&&x.meta?.source===d.source&&x.ref===d.ref&&x.meta?.rev===d.rev)
 return `<section class="card source76"><small>${d.brand} · ${d.lang} · ${d.date}</small><h3>${d.name}</h3><p>Manual de usuario · ${d.ref} · Rev. ${d.rev}</p><small>${d.scope}</small>
 <div class="line"><a class="read63" href="${esc(d.source)}" target="_blank" rel="noopener noreferrer">Abrir en fabricante ↗</a>
 ${saved?`<a href="${saved.url}" target="_blank" rel="noopener">Abrir mi copia ↗</a><button onclick="editDoc('${saved.hash}','${from}')">Editar ficha</button>`:`<button onclick="prefill76(${d.i},'${from}')">Adjuntar PDF</button>`}
 ${from?'':`<button onclick="detail('${d.id}',1)">Ver equipo</button>`}</div></section>`
}
function pilot76(){
 if(docFilter||lifeFilter05)return ''
 const list=manuals76.filter(d=>!q.value.trim()||matches(norm([d.brand,d.name,d.models,d.ref,d.id,d.lang,d.scope,'manual usuario']),q.value))
 if(!list.length)return ''
 return `<details class="pilot76" ${q.value.trim()?'open':''}><summary>Manuales del fabricante · ${list.length}</summary><p>Abre el original en línea. Para guardarlo, descarga el PDF autorizado, pulsa «Adjuntar PDF» y comprueba la referencia, la edición y el modelo antes de confirmar. Los enlaces por sí solos no se sincronizan como archivos.</p><div class="grid76">${list.map(d=>sourceCard76(d)).join('')}</div></details>`
}
function prefill76(i,from=''){
 if(!canDoc())return
 const d=manuals76[i]
 if(!d)return
 editDoc('',from)
 const fields={dtit:'Manual de usuario · '+d.brand+' '+d.name,dbrand:d.brand,dtype:'Usuario',dmodels:d.models,dref:d.ref,drev:d.rev,ddate:d.date,dlang:d.lang,dsource:d.source,dscope:d.scope,ds:docStates[0]}
 for(const [key,value] of Object.entries(fields))$(key).value=value
 selectedEQ=[canonical77(from||d.id)]
 pickDocs()
 $('df').insertAdjacentHTML('beforebegin','<small>Comprueba que el PDF corresponde a '+esc(d.name+' · '+d.ref+' · Rev. '+d.rev)+'. Corrige los datos si tu edición es distinta.</small>')
}
let bin77=false,lifeFilter05=''
function switch77(value){
 bin77=value;lifeFilter05='';docFilter='';q.value='';resetPage()
}
function sort05(a,b){
 const rank=d=>({'Vigente':0,'Por determinar':1,'Histórica':2,'Obsoleta':3})[lifeOf05(d)]
 return rank(a)-rank(b)||b.revision-a.revision
}
function location77(){return 'PDF local · Disponible sin conexión'}
async function move77(hash,action,whole=false){
 if(!canDoc()||!localOK||active7||document.body.inert)return alert('Comprueba el almacenamiento y espera a que termine la sincronización.')
 const d=documentsLocal.find(x=>x.hash===hash)
 if(!d||!['trash','restore','purge'].includes(action)||!!d.deletedAt!==(action!=='trash'))return
 const items=rawDocs(),group=items.filter(x=>x.series===d.series)
 const purge=action==='purge'
 const scope=whole?'Todo el historial ('+group.length+' revisiones)':'Solo la revisión local v'+d.revision
 const verb=purge?'Eliminar definitivamente':action==='restore'?'Restaurar':'Mover a la papelera'
 const message=verb+' · '+d.title+'\n'+scope+'. Afecta a todos los equipos vinculados. Se conservan las notas y averías.'+(purge?'\nSe borrarán los PDF seleccionados del almacenamiento local. Las copias anteriores se conservan. Esta acción es irreversible.':action==='restore'?'\nLas ediciones restauradas antes vigentes quedarán por determinar.':'')
 if(!confirm(message))return
 const info={...vaultInfo,changed:Date.now()}
 document.body.inert=true
 try{
  await writeVault(st,info,transition05(items,hash,action,whole),true)
  vaultInfo=info;await loadDocs();if(modal.open)modal.close();render()
  msg(purge?'Documento eliminado de la biblioteca':action==='restore'?'Documento restaurado':'Documento en papelera')
 }catch(e){alert('No se pudo completar la operación. '+e.message)}
 finally{document.body.inert=false}
}
function libraryView(){
let list=documentsLocal.filter(d=>!!d.deletedAt===bin77&&(!lifeFilter05||lifeOf05(d)===lifeFilter05)&&(!docFilter||docFilter===d.status)&&(!q.value.trim()||matches(norm([d.title,meta61(d),d.ref,d.scope,d.type,...d.eq.map(eqName)]),q.value)))
list.sort(sort05)
let [visible,bar]=slice75(list)
return `<div class="line bar"><button class="primary" onclick="editDoc()">Añadir PDF</button><button onclick="go(5)">Copias y almacenamiento</button></div><div class="line bar tabs72"><button class="${!bin77?'primary':''}" onclick="switch77(false)">Biblioteca</button><button class="${bin77?'primary':''}" onclick="switch77(true)">Papelera · ${documentsLocal.filter(d=>d.deletedAt).length} PDF</button></div>${bin77?'<p>La papelera conserva las revisiones retiradas y se incluye en las copias de seguridad. No hay borrado automático.</p>':pilot76()}${docError?'<p class="docError">'+esc(docError)+'</p>':''}<div class="line bar"><select aria-label="Estado documental" onchange="docFilter=this.value;resetPage()"><option value="">Todos los estados</option>${docStates.map(v=>`<option ${v===docFilter?'selected':''}>${v}</option>`).join('')}</select><select aria-label="Vigencia" onchange="lifeFilter05=this.value;resetPage()"><option value="">Todas las revisiones</option>${life05.map(v=>`<option ${v===lifeFilter05?'selected':''}>${v}</option>`).join('')}</select><small>${list.length} resultados · ${documentsLocal.length} PDF ${documentsLocal.length===1?'personal':'personales'} guardados</small></div>${visible.map(d=>docCard(d)).join('')||(bin77?'<p>Sin documentos en esta vista de la papelera.</p>':'<p>Sin PDF personales en esta vista.</p>')}${bar}`
}
function transactionDocs(items){
return new Promise((ok,fail)=>{
let tx=docDB.transaction('docs',items?'readwrite':'readonly'),store=tx.objectStore('docs'),req
tx.oncomplete=()=>ok(req?.result);tx.onabort=()=>fail(tx.error)
if(items)items.forEach(d=>store.put(d));else req=store.getAll()
})
}
let index04=[]
const life05=['Por determinar','Vigente','Histórica','Obsoleta']
function lifeOf05(d){return d.meta?.life||life05[0]}
function next05(rows,id){
 return 1+Math.max(0,...rows.filter(x=>x.series===id).map(x=>x.peak||x.revision))
}
function changes05(rows,item){
 const old=rows.find(x=>x.series===item.series&&x.hash!==item.hash&&!x.deletedAt&&lifeOf05(x)==='Vigente')
 if(lifeOf05(item)!=='Vigente'||!old)return [item]
 if(!confirm('La revisión local v'+old.revision+' pasará a Histórica para todos sus equipos vinculados. Se conservará su PDF. ¿Continuar?'))return null
 return [item,{...old,meta:{...old.meta,life:'Histórica'},updated:Date.now()}]
}
function transition05(rows,hash,action,whole){
 const d=rows.find(x=>x.hash===hash)
 need(d&&['trash','restore','purge'].includes(action))
 const group=rows.filter(x=>x.series===d.series)
 need(!!d.deletedAt===(action!=='trash'))
 if(whole&&action==='purge')need(group.every(x=>x.deletedAt))
 const now=Date.now(),peak=next05(rows,d.series)-1
 let result=rows.flatMap(x=>{
  if(x.series!==d.series||(!whole&&x.hash!==hash))return [x]
  if(action==='purge')return []
  const y={...x}
  if(action==='trash')y.deletedAt=x.deletedAt||now
  else if(x.deletedAt){delete y.deletedAt;if(lifeOf05(y)==='Vigente')y.meta={...y.meta,life:'Por determinar'}}
  return [y]
 })
 if(action==='purge'){
  const rest=result.filter(x=>x.series===d.series).sort((a,b)=>a.revision-b.revision)
  if(rest.length)result=result.map(x=>x.series===d.series?{...x,series:rest[0].hash,peak}:x)
 }
 return check04(result)
}
const chunk04=1048576
async function invoke04(cmd,args){
 try{return await window.__TAURI__.core.invoke(cmd,args)}
 catch(err){throw Error(String(err))}
}
function check04(rows){
 need(Array.isArray(rows))
 const ids=new Set(),versions=new Set(),roots=new Map(),active05=new Set()
 for(const d of rows){
  need(/^[a-f0-9]{64}$/.test(d.hash)&&!ids.has(d.hash)&&Number.isSafeInteger(d.size)&&d.size>0)
  need(Array.isArray(d.eq)&&d.eq.every(k=>db.has(k))&&new Set(d.eq).size===d.eq.length)
  need(typeof d.title==='string'&&docTypes.includes(d.type)&&docStates.includes(d.status))
  need(/^[a-f0-9]{64}$/.test(d.series)&&Number.isSafeInteger(d.revision)&&d.revision>0)
  let v=d.series+'-'+d.revision;need(!versions.has(v));versions.add(v);ids.add(d.hash)
  need(life05.includes(lifeOf05(d)))
  if(d.peak!==undefined)need(Number.isSafeInteger(d.peak)&&d.peak>=d.revision)
  if(!d.deletedAt&&lifeOf05(d)==='Vigente'){need(!active05.has(d.series));active05.add(d.series)}
  if(d.series===d.hash)roots.set(d.series,d.revision)
 }
 for(const d of rows)need(roots.has(d.series)&&roots.get(d.series)<=d.revision)
 return rows
}
async function store04(file,hash){
 need(file.size>0&&await fingerprint(file)===hash)
 if(!await invoke04('iniciar_pdf',{hash,total:file.size}))return
 try{
  for(let i=0;i<file.size;i+=chunk04)await invoke04('bloque_pdf',new Uint8Array(await file.slice(i,i+chunk04).arrayBuffer()))
  await invoke04('fin_pdf')
 }catch(e){await invoke04('cancelar_pdf').catch(()=>{});throw e}
}
async function prepare04(rows,replace){
 const table=new Map((replace?[]:index04).map(d=>[d.hash,d]))
 for(const {file,...d} of rows){
   if(file instanceof Blob)d.size=file.size
   else need(index04.some(old=>old.hash===d.hash&&old.size===d.size))
   table.set(d.hash,d)
 }
 const out=check04([...table.values()])
 for(const d of rows)if(d.file instanceof Blob)await store04(d.file,d.hash)
 return out
}
async function read04(d){
 const parts=[]
 for(let offset=0;offset<d.size;offset+=chunk04){
  const block=new Uint8Array(await invoke04('leer_pdf',{hash:d.hash,offset,total:d.size}))
  need(block.length===Math.min(chunk04,d.size-offset))
  parts.push(block)
 }
 const f=new Blob(parts,{type:'application/pdf'})
 need(await fingerprint(f)===d.hash)
 return f
}
async function checkFiles04(){
 const bad=[]
 await busy(async()=>{
  for(const d of documentsLocal){
   try{await invoke04('revisar_pdf',{hash:d.hash,total:d.size})}
   catch(e){bad.push(d.title+' · '+e.message)}
  }
 })
 pop('Verificación de documentos','<p>'+fmt(documentsLocal.length-bad.length)+' de '+fmt(documentsLocal.length)+' PDF verificados, incluida la papelera.</p>'+bad.map(v=>'<p class="notice">'+esc(v)+'</p>').join('')+'<button onclick="modal.close()">Cerrar</button>')
}
async function loadDocs(){
 documentsLocal=index04.map(d=>Object.defineProperty({...d},'url',{value:'#pdf-'+d.hash}))
}
async function initDocs(){
vaultInfo.id=crypto.randomUUID?.()||String(Date.now())
try{docDB=await new Promise((ok,fail)=>{let r=indexedDB.open('metis-library',1);r.onupgradeneeded=()=>{r.result.createObjectStore('docs',{keyPath:'hash'});r.result.createObjectStore('profile')};r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)})
let profile=await readVault()
if(profile){
 revision74=profile.revision||''
 validateState({...structuredClone(profile.state),version:'0.4',catalogo:'1.1'})
 if(!revision74)throw Error('Perfil antiguo sin revisión. Conserva la copia original.')
 if(profile.docs04!==undefined)index04=check04(profile.docs04)
 const personal=await syncPersonal03(profile)
 st=cleanCases74({...profile.state,...personal});vaultInfo=profile.info
}else{
 // Primera inicialización y migración comparten la ruta de escritura.
}
if(profile?.docs04===undefined){
 const legacy=await transactionDocs()
 $('title').textContent='Preparando documentos locales…'
 await writeVault(st,vaultInfo,legacy,false)
}
await loadDocs();docReady=true
}catch(err){localOK=false;docError='Inicio detenido para proteger la biblioteca. '+String(err?.message||err);throw err}
}
function canDoc(){if(!docReady)alert(docError||'Cargando documentos. Vuelve a intentarlo en unos segundos.');return docReady}
function attachDoc(id){
if(!canDoc())return
let list=documentsLocal.filter(d=>!d.deletedAt&&!d.eq.some(k=>canonical77(k)===canonical77(id)))
pop('Vincular a '+db.get(id).modelo,`<p>Selecciona un documento y revisa la asociación antes de guardar.</p>${list.map(d=>`<button class="entry" onclick="editDoc('${d.hash}','${id}',true)">${esc(d.title+' · '+d.ref)}</button>`).join('')||'<p>No hay otros PDF personales disponibles.</p>'}<button onclick="editDoc('','${id}')">Añadir PDF</button> <button onclick="detail('${id}',1)">Volver</button>`)
}
const fields61={Marca:'dbrand',Modelos:'dmodels','Título':'dtit',Tipo:'dtype',Referencia:'dref','Revisión':'drev',Fecha:'ddate',Idioma:'dlang',Fuente:'dsource',Alcance:'dscope'}
const prompt61='Prepara la ficha METIS del PDF adjunto. Devuelve únicamente estas líneas, con un valor por línea. Deja vacío lo que no conste. Conserva los códigos exactos. Separa modelos con comas. Tipo debe ser uno de '+docTypes.join(', ')+'. En Alcance cita secciones y páginas que confirmen los modelos, variantes, límites de firmware y cualquier duda. Distingue la revisión del documento de la versión de software. No inventes datos.\n'+Object.keys(fields61).map(k=>k+':').join('\n')
function getMeta61(m={}){
return Object.fromEntries(['brand','models','rev','date','lang','source','serial','firmware','life'].map(k=>[k,typeof m?.[k]==='string'?m[k]:'']))
}
function readMeta61(){return Object.fromEntries(Object.keys(getMeta61()).map(k=>[k,$('d'+k).value.trim()]))}
function meta61(d){let m=getMeta61(d.meta);return [m.brand,m.models,m.rev&&'Rev. '+m.rev,m.date,m.lang,m.source,m.serial,m.firmware,lifeOf05(d)].filter(Boolean).join(' · ')}
function apply61(){
let pairs=[],bad=[],seen=new Set()
for(let line of $('answer61').value.split(/\r?\n/)){
 if(!line.trim()||line.trim().startsWith('```'))continue
 let i=line.indexOf(':'),key=Object.keys(fields61).find(k=>norm(k)===norm(line.slice(0,i))),v=line.slice(i+1).trim()
 if(i<1||!key||seen.has(key)){bad.push(line.slice(0,30));continue}
 seen.add(key)
 if(!v)continue
 let el=$(fields61[key])
 if(key==='Tipo'){v=docTypes.find(t=>norm(t)===norm(v));if(!v){bad.push(key);continue}}
 else if(v.length>el.maxLength){bad.push(key+' demasiado largo');continue}
 pairs.push([el,v])
}
if(bad.length||!pairs.length){$('feedback61').textContent='Revisa el formato de la plantilla. '+bad.join(' · ');return}
if(pairs.some(([el,v])=>el.value&&el.value!==v)&&!confirm('¿Sustituir los campos que coinciden con la respuesta? Los vínculos se mantienen para que puedas revisarlos.'))return
pairs.forEach(([el,v])=>el.value=v)
$('ds').value=docStates[0];$('feedback61').textContent='Campos rellenados. Revisa el PDF y selecciona las fichas del catálogo antes de guardar.'
$('dq').value='';pickDocs()
}
async function copy61(){
try{await navigator.clipboard.writeText(prompt61);$('feedback61').textContent='Petición copiada. Pégala en el chat junto con el PDF autorizado.'}
catch{$('ask61').focus();$('ask61').select();$('feedback61').textContent='Copia el texto seleccionado y pégalo en el chat.'}
}
function guide61(){
return `<div class="info61"><b>Para guardar · PDF, título, tipo, marca y modelos</b><p>Copia los modelos de la portada o del apartado de aplicabilidad. Si faltan en el catálogo, puedes dejar el PDF pendiente y vincularlo más adelante.</p>
<details><summary>Cómo identificar el manual</summary><p>Busca la referencia y la revisión en la portada, el pie de página o el historial de cambios. Conserva los sufijos. Si un dato no figura, déjalo en blanco.</p><p>Usa Nueva revisión para otro PDF del mismo documento. La versión local es el orden en que lo añadiste.</p></details>
<details><summary>Rellenar con ayuda de ChatGPT</summary><p>1. Copia la petición y adjunta el PDF autorizado en el chat. METIS no envía archivos automáticamente.</p><textarea id="ask61" aria-label="Petición para ChatGPT" readonly>${esc(prompt61)}</textarea><button type="button" onclick="copy61()">Copiar petición</button>
<label>2. Pega la respuesta aquí<textarea id="answer61" placeholder="Marca: …&#10;Modelos: …&#10;Título: …"></textarea></label><button type="button" onclick="apply61()">Rellenar campos</button><p id="feedback61" role="status"></p></details></div>`
}

const index62=new Map()
for(const x of data){
for(const b of [x.marca,x.originalMarca])for(const m of [x.modelo,x.displayModel]){
if(!b||!m)continue
let key=norm(b)+'|'+norm(m)
if(!index62.has(key))index62.set(key,new Set())
index62.get(key).add(x.id)
}}
const efficia77=new Map(window.catalog02.efficia)
const canonical77=k=>[...efficia77.values()].includes(rootOf(k))?rootOf(k):k
function matches77(){
 const brand=norm($('dbrand').value),models=$('dmodels').value.split(/[,;\n]+/).map(x=>x.trim()).filter(x=>norm(x))
 let hits=new Set(),miss=[]
 for(const m of new Set(models)){
  const key=norm(m),cm=brand==='philips'&&efficia77.get(key.replace(/^efficia/,''))
  const group=cm?[cm]:index62.get(brand+'|'+key)
  if(!group)miss.push(m)
  else group.forEach(k=>hits.add(canonical77(k)))
 }
 return {brand,models,hits,miss}
}
function select77(){
 const {hits}=matches77(),keys=[...hits].filter(k=>!selectedEQ.includes(k)&&!hiddenRef(db.get(k)))
 if(!keys.length||!confirm('¿Añadir estos vínculos al formulario?\n\n'+keys.map(eqName).join('\n')+'\n\nComprueba que el PDF cita cada modelo. Los vínculos se aplican al guardar.'))return
 selectedEQ.push(...keys);$('ds').value=docStates[0];pickDocs()
}
function suggest62(){
 const target=$('suggest62'),{brand,models,hits,miss}=matches77()
 if(!brand||!models.length){target.innerHTML='Completa marca y modelos para ver coincidencias.';return}
 const rows=[...hits].filter(k=>!selectedEQ.includes(k)),count=rows.filter(k=>!hiddenRef(db.get(k))).length
 target.innerHTML=`<b>Coincidencias de catálogo · ${hits.size}</b><p>Comprueba el modelo, la referencia y la versión en el documento antes de guardar.</p>${count?`<button class="primary" type="button" onclick="select77()">Vincular todas las sugerencias (+${count})</button>`:''}${rows.map(k=>`<button type="button" onclick="pickDocs('${k}')">+ Vincular ${esc(eqName(k))}${hiddenRef(db.get(k))?' (archivo)':''}</button>`).join('')}${miss.length?'<p>Sin coincidencia exacta · '+esc(miss.join(', '))+'</p>':''}${selectedEQ.some(k=>!hits.has(k))?'<p class="notice">Revisa los vínculos que no coinciden con la marca y los modelos actuales.</p>':''}`
}
function pickDocs(id=''){
if(id)id=canonical77(id)
if(id){selectedEQ=selectedEQ.includes(id)?selectedEQ.filter(k=>k!==id):[...selectedEQ,id];$('ds').value='Pendiente de verificar'}
$('dlinks').innerHTML=selectedEQ.map(k=>`<button type="button" onclick="pickDocs('${k}')">${esc(eqName(k))} ×</button>`).join('')
suggest62();let v=$('dq').value.trim()
$('dpick').innerHTML=v?data.filter(x=>canonical77(x.id)===x.id&&!selectedEQ.includes(x.id)&&matches(x.str,v)).slice(0,18).map(x=>`<button type="button" onclick="pickDocs('${x.id}')">+ ${esc(eqName(x.id))}</button>`).join('')||'Sin más coincidencias':''
}
async function fingerprint(file){
if(!file.size||!(await file.slice(0,1024).text()).includes('%PDF-'))throw Error('Selecciona un archivo PDF válido.')
return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')
}
function editDoc(hash='',from='',attach=false,revisionOf=''){
if(!canDoc())return
const d=documentsLocal.find(x=>x.hash===(revisionOf||hash))||{}
if(d.deletedAt||((hash||revisionOf)&&!d.hash))return alert('Revisa la biblioteca y la papelera antes de editar.')
selectedEQ=[...new Set((d.eq||[]).map(canonical77))]
if(from&&(!hash||attach)&&!selectedEQ.includes(canonical77(from)))selectedEQ.push(canonical77(from))
let m=getMeta61(d.meta),suggested=selectedEQ.map(k=>db.get(k))
if(!hash&&!revisionOf&&from){m.brand=db.get(from).marca;m.models=db.get(from).modelo}
if(revisionOf){m.rev=m.date=m.source=m.serial=m.firmware=m.life=''}
pop(revisionOf?'Nueva revisión · se conserva la anterior':hash?'Editar documento':'Añadir PDF',`<form id="dform">${guide61()}<h3>1 · Identificación</h3><p>Solo documentación autorizada sin datos personales ni credenciales.</p>${hash?'':'<label>Archivo PDF<input type="file" id="df" required accept=".pdf,application/pdf"></label>'}
<label>Título *<input id="dtit" required maxlength="200" value="${esc(d.title)}" placeholder="Título del manual…"></label>
<div class="pair61"><label>Marca *<input id="dbrand" required maxlength="160" value="${esc(m.brand)}" placeholder="Fabricante"></label><label>Tipo *<select required id="dtype"><option value="">Selecciona el tipo</option>${opts(docTypes)}</select></label></div>
<label>Modelos incluidos en el PDF *<textarea id="dmodels" required maxlength="1500" placeholder="Separa los modelos con comas">${esc(m.models)}</textarea></label>
<h3>2 · Datos del documento</h3>
<div class="pair61"><label>Referencia<input id="dref" maxlength="400" value="${revisionOf?'':esc(d.ref)}" placeholder="Referencia del fabricante"></label><label>Revisión del fabricante<input id="drev" maxlength="100" value="${esc(m.rev)}"></label><label>Fecha de edición<input id="ddate" maxlength="80" value="${esc(m.date)}"></label><label>Idioma<input id="dlang" maxlength="80" value="${esc(m.lang)}"></label></div>
<label>Fuente o enlace público<input id="dsource" maxlength="1000" value="${esc(m.source)}" placeholder="Fabricante o procedencia autorizada"></label>
<div class="pair61"><label>Intervalo de números de serie<input id="dserial" maxlength="300" value="${esc(m.serial)}" placeholder="Según el fabricante"></label><label>Firmware compatible<input id="dfirmware" maxlength="300" value="${esc(m.firmware)}" placeholder="Versión o intervalo"></label></div>
<label>Vigencia de esta revisión<select id="dlife">${opts(life05)}</select></label>
<p class="sub">Puedes designar una edición vigente por historial. Comprueba por separado la compatibilidad con cada modelo, serie y firmware. Si desconoces los límites, deja los campos vacíos.</p>
<label>Alcance, versiones y páginas<textarea id="dscope" maxlength="1500" placeholder="Sección, página, opciones, firmware y limitaciones">${revisionOf?'':esc(d.scope)}</textarea></label>
<h3>3 · Vincular al catálogo</h3><div id="suggest62" class="info61" aria-live="polite"></div><p class="sub">Selecciona cada ficha compatible. Comprueba los modelos sugeridos. Pulsa × para quitar una asociación.</p><div id="dlinks"></div><b>Buscar manualmente</b><input id="dq" type="search" aria-label="Buscar ficha" placeholder="Buscar marca, modelo o EQ…" oninput="pickDocs()"><div id="dpick"></div>
<label>Estado común a los modelos vinculados<select id="ds">${opts(docStates)}</select></label><p class="sub">Deja pendiente lo que no hayas comprobado. Para marcar aplicabilidad parcial o verificado, vincula una ficha e indica la fuente o referencia y las páginas de apoyo. Verificado documentalmente indica que el fabricante cita el modelo. Verificado por mí registra tu revisión personal. Si hay límites por versión o variante, usa aplicabilidad parcial.</p><button class="primary" id="dsubmit">Guardar documento</button> <button type="button" onclick="${from?"detail('"+from+"',1)":"modal.close()"}">Cancelar</button></form>`)
$('dlife').value=m.life||life05[0];$('dtype').value=d.type||'';$('ds').value=attach||revisionOf?docStates[0]:d.status||docStates[0];pickDocs()
$('dform').oninput=e=>{if(['dmodels','dbrand'].includes(e.target.id))suggest62();if(!['ds','dq','answer61','dlife'].includes(e.target.id))$('ds').value=docStates[0]}
if(!hash)$('df').onchange=()=>{if(!revisionOf&&!$('dtit').value)$('dtit').value=$('df').files[0]?.name.replace(/\.pdf$/i,'')||''}
$('dform').onsubmit=async e=>{
e.preventDefault()
let form=e.target,btn=$('dsubmit'),title=$('dtit').value.trim(),ref=$('dref').value.trim(),scope=$('dscope').value.trim(),type=$('dtype').value,status=$('ds').value,eq=[...selectedEQ]
if(!title||!readMeta61().brand||!readMeta61().models||!type)return alert('Completa título, marca, modelos y tipo.')
if(status!==docStates[0]&&(!(ref||readMeta61().source)||!scope||!eq.length))return alert('Para validar, añade fuente o referencia, alcance con páginas y al menos un equipo.')
btn.disabled=true
try{
let file=hash?null:$('df').files[0].slice(0,undefined,'application/pdf'),key=hash||await fingerprint(file)
const duplicate=documentsLocal.find(r=>r.hash===key)
if(!hash&&duplicate){
 if(duplicate.deletedAt)return alert('Este PDF ya está en la papelera. Restaura el documento desde Documentación.')
 if(confirm('Este PDF ya existe. ¿Editar sus vínculos?'))editDoc(key,from,!!from)
 return
}
let series=d.series||key,revision=revisionOf?next05(documentsLocal,series):d.revision||1
let info={...vaultInfo,changed:Date.now()}
const edits=changes05(rawDocs(),{...(hash&&d.peak?{peak:d.peak}:{}),meta:readMeta61(),hash:key,file,size:hash?d.size:file.size,title,ref,scope,type,status,eq,series,revision,updated:Date.now()});if(!edits)return;await writeVault(st,info,edits);vaultInfo=info;await loadDocs();render()
if(form.isConnected){if(from)detail(from,1);else modal.close()}
bin77=false;render();msg('Documento guardado')
}catch(err){alert('No se pudo guardar. Comprueba el PDF y el espacio disponible. '+err.message)}finally{btn.disabled=false}
}
}

function formCase(id='',cid=''){
modal.dataset.original=cid?id:'';let c=st.cases.find(a=>a.id===cid)||{},x=db.get(id)
pop(cid||'Nueva avería',`<form id="caseform"><p class="sub">Solo información técnica. Omite pacientes, ubicaciones, credenciales y números de inventario.</p>
<label>Buscar equipo<input id="find" placeholder="Modelo, marca o código" value="${id}" oninput="choices()"></label><label>Ficha del catálogo<select required id="eq"></select></label>
<label>Síntoma o código de error<textarea id="sym" required maxlength="2000">${esc(c.sym)}</textarea></label>
<details ${cid?'open':''}><summary>Pruebas, intervención y seguimiento</summary>
<label>Variante o firmware<input id="fw" value="${esc(c.fw)}"></label><label>Pruebas, resultados e hipótesis<textarea id="tests">${esc(c.tests)}</textarea></label><label>Intervención y comprobaciones posteriores<textarea id="checks">${esc(c.checks)}</textarea></label>
<label>Estado<select id="state">${opts(['Abierta','Pendiente de reconstruir','Derivada','Resuelta técnicamente','Cerrada según protocolo local'])}</select></label><label id="confirmLine" hidden><input style="display:inline;width:auto" type="checkbox" id="confirm"> Confirmo el estado según la evidencia registrada y el protocolo aplicable.</label></details>
<p class="sub">El registro no acredita aptitud clínica.</p><button class="primary">Guardar avería</button> ${cid?`<button class="trash72" type="button" onclick="move72('${cid}')">Mover a la papelera</button>`:''}</form>`)
choices();if(x)$('eq').value=id
$('state').value=c.state||'Abierta'
function update(){let done=$('state').selectedIndex>=3;$('confirmLine').hidden=!done;$('confirm').required=done;$('confirm').checked=false;$('checks').required=done}
$('state').onchange=update;update()
$('caseform').onsubmit=e=>{e.preventDefault();if(!$('sym').value.trim()||($('confirm').required&&!$('checks').value.trim()))return alert('Completa los campos obligatorios con texto.')
let now=new Date(),date=now.toLocaleDateString('es-ES')
let rec={id:cid||newID73(now),date:c.date||date,updated:date}
for(let k of ['eq','sym','fw','tests','checks','state'])rec[k]=$(k).value.trim()
if(cid)Object.assign(c,rec);else st.cases.unshift(rec);save();modal.close();go(3);msg(localOK?'Guardando avería en este PC':'Solo en memoria. Exporta tus datos.')}}
function choices(){let list=data.filter(x=>!hiddenRef(x)&&matches(x.str,$('find').value));if(live($('find').value)||modal.dataset.original===$('find').value&&db.has($('find').value))list=[db.get($('find').value)];$('eq').innerHTML=(list.length===1?'':'<option value="">'+(list.length?'Selecciona una ficha · '+fmt(list.length)+' resultados':'Sin resultados')+'</option>')+list.slice(0,100).map(x=>'<option value="'+x.id+'">'+esc(x.kind+' · '+x.marca+' · '+x.modelo+' · '+x.id)+'</option>').join('')}
let vaultInfo={id:'',changed:0,backup:0}, vaultReady=false
const stamp=t=>t?new Date(t).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}):'Sin registrar'
const bytes=n=>n<1048576?(n/1024).toFixed(1)+' KB':n<1073741824?(n/1048576).toFixed(1)+' MB':(n/1073741824).toFixed(2)+' GB'
const rawDocs=()=>documentsLocal.map(d=>({...d}))
let revision74='',queue03=Promise.resolve(),blocked03=false,pending03=0
async function syncPersonal03(profile){
 const {cases,fav,notes}=profile.state
 const datos=JSON.stringify({cases,fav,notes})
 const indice=profile.docs04===undefined?null:JSON.stringify(profile.docs04)
 const [result,leido]=await invoke04('perfil_sql',{revision:profile.revision,anterior:profile.previous03||'',datos,indice})
 if(indice!==null){
   if(indice!==leido)throw Error('Índice de documentos incoherente.')
   index04=check04(JSON.parse(leido))
 }
 if(result!==datos)throw Error('No coincide la relectura de SQLite.')
 return JSON.parse(result)
}
function writeVault(state,info,rows=null,replace=false){
 const record={state:structuredClone(state),info:{...info},revision:crypto.randomUUID()}
 change7++
 pending03++;storageLine()
 const task=queue03.then(async()=>{
 if(blocked03)throw Error('Guardado bloqueado. Cierra y vuelve a abrir la aplicación.')
 record.previous03=revision74
 record.docs04=rows?await prepare04(rows,replace):index04
 await new Promise((ok,fail)=>{
 const tx=docDB.transaction(rows?['profile','docs']:['profile'],'readwrite')
 let error
 tx.oncomplete=()=>{revision74=record.revision;ok()}
 tx.onabort=()=>fail(error||tx.error)
 const store=tx.objectStore('profile'),req=store.get('main')
 req.onsuccess=()=>{
  try{
   checkRevision74(req.result)
   store.put(record,'main')
   if(rows&&replace){
    const legacy=tx.objectStore('docs'),kept=new Set(record.docs04.map(d=>d.hash))
    for(const d of index04)if(!kept.has(d.hash))legacy.delete(d.hash)
   }
  }catch(err){error=err;tx.abort()}
 }
})
 try{await syncPersonal03(record)}catch(err){
  blocked03=true;localOK=false
  throw Error('SQLite pendiente. Reinicia METIS antes de editar. '+String(err))
 }
 schedule7()
 }).finally(()=>{pending03--;storageLine()})
 queue03=task.catch(()=>{})
 return task
}
function readVault(){return new Promise((ok,fail)=>{let r=docDB.transaction('profile').objectStore('profile').get('main');r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)})}
function storageLine(){
$('storage').textContent=blocked03?'SQLite pendiente · Reinicia METIS':pending03?'Guardando cambios…':localOK?'METIS Desktop 0.5.0 · SQLite verificado · Datos locales':'Error de guardado · Conserva una copia'
}
function save(change=true){
if(!vaultReady)return
if(change)vaultInfo.changed=Date.now()
if(!docReady){localOK=false;storageLine();return}
writeVault(st,vaultInfo).then(()=>{localOK=true;storageLine()}).catch(e=>{localOK=false;storageLine();alert(e.message||'No se pudo guardar. Conserva una copia antes de salir.')})
}
function reminder(){
if(!vaultInfo.changed||vaultInfo.changed<=vaultInfo.backup||Date.now()-vaultInfo.backup<7*86400000)return ''
return '<div class="notice">Hay cambios pendientes de copia. '+(vaultInfo.backup?'Han pasado al menos 7 días desde la última.':'Aún no has generado una copia completa.')+' <button onclick="go(5)">Mis datos</button></div>'
}
let askInstall,offlineStatus='Preparando el acceso sin conexión…'
function redrawInstall(){if($('off7'))$('off7').textContent=offlineStatus}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();askInstall=e})
window.addEventListener('appinstalled',()=>{askInstall=null;msg('METIS instalada')})
let cloud7={},active7=false,delay7,change7=0,conflict7=false,label7='Sincronización desactivada'
function status7(s){
 label7=s
 if($('state7'))$('state7').textContent=s
 if($('resolve7'))$('resolve7').hidden=!conflict7
 if($('syncBtn7'))$('syncBtn7').textContent=cloud7.on?'Pausar':'Activar sincronización'
 if($('run7'))$('run7').hidden=!cloud7.on
 if($('home7'))$('home7').textContent=cloud7.on?s:'Datos locales y copias'
}
function syncView7(){return `<div class="card"><h3>Sincronización privada</h3><p id="state7" role="status">${esc(label7)}</p><p>Al activarla, compartes entre tus dispositivos las averías, notas, favoritos, referencias, vínculos, selección de archivo y PDF personales autorizados. Las preferencias de pantalla son locales.</p><div class="line"><button class="primary" id="syncBtn7" onclick="toggle7()">${cloud7.on?'Pausar':'Activar sincronización'}</button><button id="run7" ${cloud7.on?'':'hidden'} onclick="run7()">Sincronizar ahora</button></div><div id="resolve7" ${conflict7?'':'hidden'}><p>Hay dos versiones. Antes de elegir una, crea una copia completa en cada dispositivo. Esta opción sustituye el contenido de una de las versiones.</p><button onclick="run7('down')">Usar la del sitio</button> <button onclick="run7('up')">Usar la local</button></div><small>Solo mientras METIS está abierta. Pausar conserva los datos ya enviados. Límite por PDF de 90 MiB. No subas información clínica identificable ni documentos restringidos.</small></div>`}
function remember7(){localStorage.setItem('metis-sync-v1',JSON.stringify(cloud7))}
function toggle7(){
 if(!canDoc())return
 if(active7)return msg('Espera a que termine la operación en curso.')
 if((localStorage.getItem('metis-sync-v1')||'{}')!==JSON.stringify(cloud7))return alert('Vuelve a abrir METIS. La sincronización cambió en otra ventana.')
 if(!cloud7.on&&!confirm('¿Activar en este dispositivo? Se subirán los datos y PDF personales al espacio privado de tu cuenta. Confirma que tienes permiso para almacenarlos allí.'))return
 cloud7.on=!cloud7.on;conflict7=false;remember7();status7(cloud7.on?'Conectando…':'Sincronización pausada');if(cloud7.on)run7()
}
function start7(){
 try{cloud7=JSON.parse(localStorage.getItem('metis-sync-v1')||'{}')}catch{}
 if(cloud7.on)run7();else if(cloud7.restored)status7('Copia local · sincronización pausada')
 window.addEventListener('online',()=>run7())
 window.addEventListener('offline',()=>{if(cloud7.on)status7('Sin conexión · cambios locales')})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)run7()})
 setInterval(()=>{if(!document.hidden&&cloud7.on&&!conflict7)run7()},60000)
}
function schedule7(){
 change7++;clearTimeout(delay7)
 if(cloud7.on&&!conflict7)delay7=setTimeout(()=>run7(),3000)
}
async function request7(path,method='GET',body,base=''){
 throw Error('Conexión desactivada en Desktop');let r=await fetch('/api/'+path,{method,headers:{'X-Metis':'7','X-Metis-Base':base},body,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(120000)})
 let tag=r.headers.get('X-Metis-Version')
 if(r.status===404&&tag==='empty'&&method==='HEAD')return {tag}
 if(!r.ok||!tag)throw Object.assign(Error(r.status===412?'Cambios simultáneos. Vuelve a sincronizar.':r.status===413?'Se supera el límite de tamaño. Conserva una copia local.':'No se pudo sincronizar. Revisa la sesión y la conexión.'),{pdf74:r.status===413})
 return {tag,r}
}
function snapshot7(state,rows){
 let {links,fav,cases,notes,refs,archive,tecInfo}=state
 return JSON.stringify({schema:1,state:{links,fav,cases,notes,refs:refs||{},archive,tecInfo:tecInfo||null,...(state.lastCase?{lastCase:state.lastCase}:{})},docs:rows.map(({file,url,...d})=>d).sort((a,b)=>a.hash.localeCompare(b.hash))})
}
const max74=90*1048576
function pauseRestore74(){
 clearTimeout(delay7)
 cloud7={on:false,restored:true};conflict7=false;remember7()
 status7('Copia local · sincronización pausada. Al activarla podrás elegir la versión que se conserva.')
}
function checkRevision74(profile){
 if((profile?.revision||'')!==revision74)throw Error('Otra ventana guardó cambios. Conserva una copia de tus ediciones y vuelve a abrir METIS.')
}
function cleanCases74(state){
 return {...state,cases:state.cases.map(c=>['Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state)&&!c.checks.trim()?{...c,state:'Pendiente de reconstruir'}:c)}
}
async function additions74(state,rows,other){
 if(!cloud7.ids||cloud7.restored)return
 const ids=new Set(cloud7.ids)
 const base=(s,docs)=>digest(new Blob([snapshot7({...s,cases:s.cases.filter(c=>ids.has(c.id))},docs)]))
 if(await base(state,rows)!==cloud7.hash||await base(other.state,other.docs)!==cloud7.hash)return
 const incoming=other.state.cases.filter(c=>!ids.has(c.id)),local=state.cases.filter(c=>!ids.has(c.id))
 if(!incoming.length||!local.length||incoming.some(c=>local.some(x=>x.id===c.id)))return
 return validateState({...state,cases:[...incoming,...state.cases],version:'0.4',catalogo:'1.1'})
}
async function run7(force=''){return;
 if(!cloud7.on||active7||!docReady||modal.open||!vaultReady||!localOK||document.body.inert)return
 if(!navigator.onLine)return status7('Sin conexión · cambios locales')
 if(force&&!confirm(force==='up'?'¿Sustituir la biblioteca del sitio por la de este dispositivo?':'¿Sustituir la biblioteca local por la del sitio?'))return
 active7=true;status7('Comprobando cambios…')
 try{
 if(navigator.locks)await navigator.locks.request('metis-sync74',()=>sync74(force))
 else await sync74(force)
 }catch(err){status7('Pendiente · '+(err.name==='TypeError'?'Comprueba tu conexión y sesión.':err.message))}
 finally{active7=false}
}
async function sync74(force){
 const saved=localStorage.getItem?.('metis-sync-v1')
 if(saved&&saved!==JSON.stringify(cloud7))throw Error('La sincronización cambió en otra ventana. Vuelve a abrir METIS.')
 let seq=change7
 let profile=await readVault();checkRevision74(profile)
 let state=profile?.state||st,rows=await transactionDocs()
 const current=async()=>{
  checkRevision74(await readVault())
  if(change7!==seq||modal.open||document.body.inert||saved!==localStorage.getItem?.('metis-sync-v1'))throw Error('Cambios en curso. Reintenta al terminar la edición.')
 }
 const {tag}=await request7('profile','HEAD')
 await current()
 if(force&&tag!==cloud7.pending)throw Error('La versión remota ha cambiado. Sincroniza antes de decidir.')
 if(tag==='empty'&&cloud7.tag)throw Error('No se encuentra la biblioteca vinculada. Comprueba tu cuenta.')
 const known=new Set(tag==='empty'?[]:cloud7.files||[])
 const deferred=new Set(tag!==cloud7.tag?cloud7.pendingPDF:[])
 let pending=[],docs=[]
 for(const d of rows)(d.file.size>max74||deferred.has(d.hash)?pending:docs).push(d)
 function partition(){
  let roots=new Set(docs.filter(d=>d.revision===1).map(d=>d.hash))
  pending.push(...docs.filter(d=>d.revision>1&&!roots.has(d.series)))
  docs=docs.filter(d=>d.revision===1||roots.has(d.series))
 }
 partition()
 const encode=()=>new Blob([snapshot7(state,docs)])
 let body=encode(),hash=await digest(body),remote=tag!==cloud7.tag&&tag!=='empty'
 let personal=docs.length||state.cases.length||state.links.length||state.fav.length||state.tecInfo||Object.keys(state.notes).length||Object.keys(state.refs||{}).length||Object.keys(state.archive).length
 let local=cloud7.hash?cloud7.hash!==hash:!!personal,down=force==='down'||(!force&&remote),up=force==='up'||(!force&&!remote&&(local||tag==='empty'||pending.length))
 let nextTag=tag
 if(remote&&!force&&(local||cloud7.restored)){
  const read=await request7('profile')
  if(read.tag!==tag)throw Error('Versión nueva. Reintenta.')
  let blob=await read.r.blob()
  if(await digest(blob)===hash)down=false
  else{
   let pack=JSON.parse(await blob.text());need(pack.schema===1&&Array.isArray(pack.docs))
   const merged=await additions74(state,docs,pack)
   if(!merged){
    await current();conflict7=true;cloud7.pending=tag;remember7();status7('Dos versiones · revisa Mis datos');return
   }
   state=merged;body=encode();hash=await digest(body);down=false;up=true
   await current()
   const info={...vaultInfo,changed:Date.now()}
   document.body.inert=true
   try{await writeVault(state,info);st=state;vaultInfo=info;prepare();render()}finally{document.body.inert=false}
   seq=change7;status7('Averías combinadas · envío pendiente')
  }
 }
 if(down){
  let read=await request7('profile');if(read.tag!==tag)throw Error('Hay cambios nuevos. Sincroniza otra vez.')
  let pack=await read.r.json();need(pack.schema===1&&Array.isArray(pack.docs))
  let next=validateState({...pack.state,dark:st.dark,cards:st.cards,order:st.order,recent:st.recent,version:'0.4',catalogo:'1.1'})
  const localFiles=new Map(rows.map(d=>[d.hash,d.file]))
  for(let d of pack.docs){
   need(/^[a-f0-9]{64}$/.test(d.hash))
   d.file=localFiles.get(d.hash)||new Blob([await (await request7('pdf/'+d.hash)).r.blob()],{type:'application/pdf'})
  }
  docs=await verifiedRows(pack.docs,false)
  const present=new Set(docs.map(d=>d.hash)),versions=new Set(docs.map(d=>d.series+'-'+d.revision))
  pending=pending.filter(p=>!present.has(p.hash))
  let items=[...docs,...pending]
  for(const p of pending)need(!versions.has(p.series+'-'+p.revision))
  state=next;hash=await digest(encode())
  await current()
  let info={...vaultInfo,changed:Date.now()}
  document.body.inert=true
  try{await writeVault(next,info,items,true);st=next;vaultInfo=info;await loadDocs();prepare();render()}finally{document.body.inert=false}
 }else if(up){
  if(body.size>8*1048576)throw Error('La ficha de sincronización supera 8 MiB sin contar los PDF. Guarda una copia completa. Los cambios siguen en este dispositivo.')
  const rejected=new Set()
  for(const d of docs){
   if(known.has(d.hash))continue
   try{
    if((await request7('pdf/'+d.hash,'HEAD')).tag==='empty')await request7('pdf/'+d.hash,'PUT',d.file)
    known.add(d.hash)
   }catch(e){if(force||!e.pdf74)throw e;pending.push(d);rejected.add(d.hash)}
  }
  if(rejected.size){docs=docs.filter(d=>!rejected.has(d.hash));partition();body=encode();hash=await digest(body)}
  await current()
  if(force||hash!==cloud7.hash||tag==='empty')nextTag=(await request7('profile','PUT',body,tag)).tag
 }
 cloud7={on:true,tag:nextTag,hash,pendingPDF:pending.map(d=>d.hash),files:docs.map(d=>d.hash),ids:state.cases.map(c=>c.id),when:Date.now()};remember7();conflict7=false
 status7(pending.length?'Datos sincronizados · '+pending.length+' PDF solo locales o pendientes. Límite de 90 MiB.':'Sincronizado · '+stamp(cloud7.when))
}
function dashboard(){

return `<div class="vault">${docError?'<p class="notice">'+esc(docError)+'</p>':''}<div class="vaultHero"><small>METIS Desktop · v0.5.0</small><h2>Tu biblioteca personal</h2><p>${caseList72().length} ${caseList72().length===1?'avería':'averías'} · ${caseList72(true).length} en papelera · ${st.fav.length} ${st.fav.length===1?'favorito':'favoritos'} · ${Object.keys(st.notes).length} ${Object.keys(st.notes).length===1?'nota':'notas'} · ${documentsLocal.length} PDF ${documentsLocal.length===1?'personal':'personales'}</p><div class="line"><button onclick="backup()">Crear copia completa</button><button onclick="preview041()">Comprobar copia</button><button onclick="restore()">Restaurar copia</button></div></div>
<div class="card"><h3>METIS Desktop · 0.5.0</h3><p>SQLite local · ${data.length} registros de catálogo</p><p>${st.cases.length} ${st.cases.length===1?'avería':'averías'} (incluida la papelera) · ${st.fav.length} ${st.fav.length===1?'favorito':'favoritos'} · ${Object.keys(st.notes).length} ${Object.keys(st.notes).length===1?'nota':'notas'}</p><p>El perfil y las fichas documentales se registran en SQLite. IndexedDB conserva datos de compatibilidad. Sin sincronización.</p></div><div class="vaultCols"><div class="card"><h3>Copia de seguridad</h3><p>${vaultInfo.receipt031?'Última copia verificada al guardar':'Última copia registrada'}<br><b>${stamp(vaultInfo.backup)}</b></p><p>${vaultInfo.changed>vaultInfo.backup?'Hay cambios pendientes de copia.':vaultInfo.backup?'Sin cambios de contenido pendientes.':'Aún no has generado una copia.'}</p>${vaultInfo.receipt031?'<p style="overflow-wrap:anywhere">'+esc(vaultInfo.receipt031.name)+' · '+esc(bytes(vaultInfo.receipt031.size))+'<br>'+esc(vaultInfo.receipt031.folder)+'</p>':''}<p><button onclick="abrirCopias031()">Abrir carpeta de copias</button></p><small>El archivo .metis contiene tus datos, preferencias, vínculos y todas las revisiones de tus PDF. El catálogo se conserva aparte. Guarda el archivo en privado porque está sin cifrar. Puedes comprobarlo sin modificar tu biblioteca.</small></div>
<div class="card"><h3>Documentos en este PC</h3>
<p>Biblioteca · <b>${bytes(documentsLocal.filter(d=>!d.deletedAt).reduce((n,d)=>n+d.size,0))}</b></p>
<p>Papelera · <b>${bytes(documentsLocal.filter(d=>d.deletedAt).reduce((n,d)=>n+d.size,0))}</b></p>
<p class="sub">Tamaño de los PDF registrados. No incluye copias ni datos heredados.</p>
<button onclick="checkFiles04()">Verificar PDF</button></div></div>
<div class="card"><h3>Almacenamiento local</h3><p>Los nuevos PDF se guardan en la carpeta de datos de METIS. Los originales migrados se conservan también en IndexedDB durante la transición. Mantén una copia .metis aparte.</p></div>
<div class="card"><h3>Catálogo v1.1</h3><p>${total(0)} modelos principales · ${total(5)} fichas auxiliares · ${total(7)} en archivo</p><button onclick="go(4)">Revisar catálogo</button> <button onclick="openArchive()">Archivo de referencias</button></div></div>`
}
function need(test){if(!test)throw Error('Copia incompatible, incompleta o dañada.')}
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')
async function busy(task){
let box=document.createElement('dialog');box.textContent='Comprobando datos y documentos…';document.body.append(box);box.oncancel=e=>e.preventDefault();box.showModal()
try{await task()}catch(err){alert('Operación interrumpida. '+(err?.message||'Comprueba el archivo y la cuota disponible.'))}finally{box.remove()}
}
async function abrirCopias031(){
 try{await window.__TAURI__.core.invoke('abrir_copias')}
 catch(e){alert('No se pudo abrir la carpeta. '+String(e))}
}
async function backup(){
 const box=document.createElement('dialog')
 box.textContent='Comprobando datos y documentos…'
 box.oncancel=e=>e.preventDefault()
 document.body.append(box);box.showModal()
 const api=window.__TAURI__.core
 let started=false,receipt=null,warning=''
 try{
  await queue03
  if(!docReady||!localOK||blocked03)throw Error('Revisa el almacenamiento antes de crear una copia completa.')
  checkRevision74(await readVault())
  const time=Date.now(),rows=rawDocs(),snapshot=structuredClone(st)
  const manifest={format:'METIS',schema:1,version:'0.5.0',catalogo:'1.1',created:time,info:{id:vaultInfo.id,backup:time,changed:vaultInfo.changed},state:snapshot,docs:check04(rows)}
  validateState({...snapshot,version:'0.4',catalogo:'1.1'})
  const json=new Blob([JSON.stringify(manifest)])
  const head='METIS061'+String(json.size).padStart(12,'0')+await digest(json)
  const meta=new Blob([head,json])
  const total=meta.size+rows.reduce((n,d)=>n+d.size,0)
  const fecha=new Date(time-new Date(time).getTimezoneOffset()*60000).toISOString().slice(0,23).replace(/[:.]/g,'-')
  await api.invoke('iniciar_copia',{total,fecha})
  started=true
  let sent=0
  async function send(file){
   for(let offset=0;offset<file.size;offset+=chunk04){
    const b=new Uint8Array(await file.slice(offset,offset+chunk04).arrayBuffer())
    await api.invoke('bloque_copia',b);sent+=b.length
    box.textContent='Guardando copia · '+Math.floor(100*sent/total)+' %'
   }
  }
  await send(meta)
  for(const d of rows)await send(await read04(d))
  box.textContent='Verificando el archivo guardado…'
  const [name,folder,size]=await api.invoke('finalizar_copia')
  started=false
  need(size===total)
  receipt={name,folder,size}
  const info={...vaultInfo,backup:time,receipt031:receipt}
  await writeVault(st,info)
  vaultInfo=info
  render()
 }catch(err){
  if(started)await api.invoke('cancelar_copia').catch(()=>{})
  warning=String(err?.message||err)
 }finally{box.remove()}
 if(!receipt){
  pop('Copia sin confirmar','<p>'+esc(warning)+'</p><p>No se ha registrado una nueva copia verificada.</p>')
  return
 }
 pop('Copia guardada y verificada',
  '<p style="overflow-wrap:anywhere"><b>'+esc(receipt.name)+'</b><br>'+esc(bytes(receipt.size))+' · '+fmt(receipt.size)+' bytes</p>'+
  '<p style="overflow-wrap:anywhere">'+esc(receipt.folder)+'</p>'+
  (warning?'<p class="notice">Archivo válido. No se pudo confirmar la actualización del historial. '+esc(warning)+'</p>':'')+
  '<p>La copia contiene el perfil y los PDF personales. El catálogo se conserva por separado.</p>'+
  '<div class="line"><button class="primary" onclick="abrirCopias031()">Abrir carpeta</button><button onclick="modal.close()">Cerrar</button></div>')
}
async function unpack(file){
let head=await file.slice(0,84).text();need(/^METIS061[0-9]{12}[a-f0-9]{64}$/.test(head))
let pos=84+Number(head.slice(8,20)),json=file.slice(84,pos)
need(pos<=file.size&&await digest(json)===head.slice(20))
let a=JSON.parse(await json.text());need(a.format==='METIS'&&a.schema===1&&a.catalogo==='1.1'&&Array.isArray(a.docs)&&a.state&&typeof a.info.id==='string'&&Number.isFinite(a.created))
for(let d of a.docs){need(Number.isSafeInteger(d.size)&&d.size>0&&pos+d.size<=file.size);d.file=file.slice(pos,pos+d.size,'application/pdf');pos+=d.size}
need(pos===file.size);return a
}
async function verifiedRows(docs,legacy){
let rows=[],seen=new Set()
for(let d of docs){
let {title,ref,scope,type,status,eq,hash}=d
need(docTypes.includes(type)&&docStates.includes(status)&&[title,ref,scope].every(v=>typeof v==='string')&&Array.isArray(eq)&&eq.every(k=>db.has(k)))
let file=legacy?decodePDF(d.b):d.file
need(!seen.has(hash)&&await fingerprint(file)===hash);seen.add(hash)
let series=legacy?hash:d.series,revision=legacy?1:d.revision
need(/^[a-f0-9]{64}$/.test(series)&&Number.isSafeInteger(revision)&&revision>0)
need(d.deletedAt===undefined||Number.isSafeInteger(d.deletedAt)&&d.deletedAt>0&&d.deletedAt<8640000000000000)
rows.push({...(d.peak===undefined?{}:{peak:d.peak}),meta:getMeta61(d.meta),file,title,ref,scope,type,status,eq,hash,series,revision,updated:Number.isFinite(d.updated)?d.updated:0,...(d.deletedAt?{deletedAt:d.deletedAt}:{})})
}
check04(rows.map(({file,...d})=>({...d,size:file.size})))
return rows
}
async function inspect041(file){
 const a=await unpack(file)
 const profile=validateState({...a.state,version:'0.4',catalogo:'1.1'})
 need(new Set(profile.fav).size===profile.fav.length)
 const rows=await verifiedRows(a.docs,false)
 check04(rows.map(({file,...d})=>({...d,size:file.size})))
 return {version:String(a.version||'Sin identificar'),created:a.created,cases:profile.cases.length,
 fav:profile.fav.length,notes:Object.keys(profile.notes).length,pdfs:rows.length,
 trash:rows.filter(r=>r.deletedAt).length}
}
function preview041(){
 const input=document.createElement('input')
 input.type='file'
 input.accept='.metis'
 input.onchange=async()=>{
  const f=input.files[0]
  if(!f)return
  let r
  await busy(async()=>{r=await inspect041(f)})
  if(!r)return
  pop('Copia comprobada',`<p style="overflow-wrap:anywhere"><b>${esc(f.name)}</b></p>
  <p>Versión ${esc(r.version)} · ${esc(stamp(r.created))}</p>
  <p>Averías (incluida la papelera) · ${r.cases}<br>Favoritos · ${r.fav}<br>Notas · ${r.notes}<br>PDF verificados · ${r.pdfs} (en papelera · ${r.trash})</p>
  <p>El perfil y los PDF han pasado la comprobación de lectura. Tu biblioteca sigue intacta.</p>`)
 }
 input.click()
}
function restore(){
if(!canDoc())return
let input=document.createElement('input');input.type='file';input.multiple=true
input.onchange=()=>busy(async()=>{
let full,profile,docs,files=[...input.files];need(files.length>0&&files.length<=2)
for(let f of files){
if(await f.slice(0,8).text()==='METIS061'){need(files.length===1);full=await unpack(f);profile={...full.state,version:'0.4',catalogo:'1.1'};docs=full.docs}
else{let a=JSON.parse(await f.text());if(a.metisPDF===1){need(!docs&&Array.isArray(a.docs));docs=a.docs}else{need(!profile);profile=a}}
}
let incomplete=profile?.cases?.filter?.(c=>['Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state)&&!c.checks?.trim()).length
let next=profile?validateState(profile):st
let rows=docs?await verifiedRows(docs,!full):[]
const existing=new Set(documentsLocal.map(d=>d.hash))
let incoming=full?rows:rows.filter(d=>!existing.has(d.hash))
let summary=full?'Se sustituirán todos los datos y PDF personales de este equipo.':(profile?'Se sustituirán los datos personales. ':'Se mantienen los datos personales. ')+'Se conservan los PDF locales y se omiten '+(rows.length-incoming.length)+' duplicados.'
if(active7)return alert('Espera a que termine la sincronización antes de restaurar.')
summary+='\nEsta operación solo afecta a los datos locales de METIS Desktop. El catálogo se conserva.'+(incomplete?'\n'+incomplete+' cierres sin comprobaciones pasarán a pendientes.':'')
if(!confirm(summary+'\n'+next.cases.filter(c=>!c.deletedAt).length+' averías · '+next.cases.filter(c=>c.deletedAt).length+' en papelera · '+next.fav.length+' favoritos · '+Object.keys(next.notes).length+' notas · '+incoming.length+' PDF en la copia para importar.\nGuarda antes una copia de lo actual. ¿Continuar?'))return
let info=full?{id:full.info.id,backup:full.created,changed:full.created}:{...vaultInfo,changed:Date.now()}
pauseRestore74()
await writeVault(next,info,incoming,!!full)
st=next;vaultInfo=info;localOK=true;await loadDocs();theme(false);storageLine();go(5);msg('Biblioteca restaurada')
});input.click()
}

function validateState(a){
need(Array.isArray(a.cases)&&Array.isArray(a.fav)&&a.notes&&typeof a.notes==='object'&&!Array.isArray(a.notes))
a.refs??={}
if(Array.isArray(a.refs)||typeof a.refs!=='object'||!Object.entries(a.refs).every(([k,v])=>db.has(k)&&Array.isArray(v)&&v.every(r=>Array.isArray(r)&&r.length===4&&r.every(t=>typeof t==='string'))))throw Error()
a.links??=[]
a.archive??={}
if(typeof a.archive!=='object'||Array.isArray(a.archive)||!Object.entries(a.archive).every(([k,v])=>db.has(k)&&rootOf(k)===k&&typeof v==='boolean'))throw Error()
if(!Array.isArray(a.links)||!a.links.every(l=>db.has(l.a)&&db.get(l.a).grupo!==areas[4]&&db.get(l.b)?.grupo===areas[4]&&typeof l.ref==='string'))throw Error()
if(!['0.1','0.2','0.3','0.4'].includes(a.version)||!['1.0','1.1'].includes(a.catalogo)||!a.fav.every(k=>db.has(k))||!Object.entries(a.notes).every(([k,v])=>db.has(k)&&typeof v==='string')||!a.cases.every(c=>(c.deletedAt===undefined||Number.isSafeInteger(c.deletedAt)&&c.deletedAt>0&&c.deletedAt<8640000000000000)&&db.has(c.eq)&&/^INC-\d{4}-\d{4,}(?:-[a-f0-9]{12})?$/.test(c.id)&&['date','state','sym','fw','tests','checks'].every(k=>typeof c[k]==='string'))||new Set(a.cases.map(c=>c.id)).size!==a.cases.length)throw Error()

need(Array.isArray(a.recent)&&a.recent.every(k=>db.has(k))&&typeof a.dark==='boolean'&&typeof a.cards==='boolean'&&Number.isInteger(a.order)&&a.order>=0&&a.order<orderNames.length)
need(a.cases.every(c=>['Abierta','Pendiente de reconstruir','Derivada','Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state)))
a=cleanCases74(a)
let {archive,links,fav,cases,notes,dark,cards,order,recent,refs}=a
need(a.lastCase===undefined||Number.isSafeInteger(a.lastCase)&&a.lastCase>=0)
let t=a.tecInfo
if(t)need(docTypes.includes(t.type)&&docStates.includes(t.status)&&[t.title,t.scope,t.ref].every(v=>typeof v==='string'))
return {archive,links,fav,cases,notes,dark,cards,order,recent,refs,lastCase:a.lastCase||0,tecInfo:t?{title:t.title,ref:t.ref,scope:t.scope,type:t.type,status:t.status,meta:getMeta61(t.meta)}:null}
}

function draw(){
const c=$('wave'),ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,1260,0)
g.addColorStop(0,'#83deff00');g.addColorStop(.24,'#78ddff99');g.addColorStop(.51,'#a0faffee');g.addColorStop(.81,'#7ad9ffbb');g.addColorStop(1,'#968aff55')
ctx.strokeStyle=g;ctx.lineWidth=1.05;ctx.globalAlpha=.72
for(let j=-14;j<=14;j++){
const t=j/14;ctx.beginPath()
for(let x=0;x<=1260;x+=2){
const bell=(a,w)=>Math.exp(-(((x-a)/w)**2))
const y=321+8*Math.sin(x/110)+t*(19+22*bell(265,85)+30*bell(965,100))-54*bell(265,78)+48*bell(515+t*8,23)-265*bell(580+t*11,34)+145*bell(651+t*8,31)-101*bell(965,121)
ctx.lineTo(x,y)}
ctx.stroke()}}
draw();$('glass').innerHTML=ico('Search',21);$('newcase').innerHTML=ico('Plus')+'Nueva avería';q.oninput=resetPage;document.body.inert=true;initDocs().then(()=>{vaultReady=true;document.body.inert=false;theme(false);storageLine();go(6)}).catch(()=>{
 document.body.inert=false
 const main=document.createElement('main'),h=document.createElement('h2'),p=document.createElement('p')
 h.textContent='METIS Desktop · Revisión local necesaria'
 p.textContent=docError+' Cierra las demás ventanas y reinicia. Si persiste, conserva los archivos y comunica el error.'
 main.append(h,p);document.body.replaceChildren(main)
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&!document.activeElement.matches("input,textarea,select")&&section!==5){e.preventDefault();q.focus()}})
