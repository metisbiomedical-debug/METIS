
document.addEventListener('click',async event=>{
const a=event.target.closest('a[href]');
if(!a)return;
if(!a.getAttribute('href').startsWith('#pdf-') && (a.protocol==='https:'||a.protocol==='http:')){event.preventDefault();alert('Enlace externo desactivado en la prueba local.');return}
if(a.getAttribute('href')?.startsWith('#pdf-')){
 event.preventDefault()
 const d=documentsLocal.find(x=>x.hash===a.getAttribute('href').slice(5))
 if(!d)return
 let url,source71
 try{source71=await read04(d);url=URL.createObjectURL(source71)}catch(e){alert('No se puede abrir el PDF. '+e.message);return}
 if(a.hasAttribute('download')){
  const link=document.createElement('a');link.download=a.download;link.href=url;link.click()
  setTimeout(()=>URL.revokeObjectURL(url),60000);return
 }
library06.seen(d.hash);event.preventDefault();const box=document.createElement('dialog');box.className='pdf021';
box.setAttribute('aria-label','Visor de PDF');
const toolbar=document.createElement('div');toolbar.className='controls021';
const back=document.createElement('button');back.type='button';back.textContent='← Volver a METIS';
const cross=document.createElement('button');cross.type='button';cross.className='close021';
cross.textContent='×';cross.title='Cerrar PDF';cross.setAttribute('aria-label','Cerrar PDF');
back.onclick=cross.onclick=()=>box.close();
toolbar.append(back,cross);box.append(toolbar);document.body.appendChild(box);
box.onclose=()=>{URL.revokeObjectURL(url);box.remove();if(a.isConnected)a.focus({preventScroll:true})};
box.showModal();
if(/^[1-9][0-9]{0,5}$/.test(a.dataset.page||''))page71(box,toolbar,cross,url,source71,Number(a.dataset.page))
else{const view=document.createElement('iframe');view.title='Documento PDF';view.src=url;box.append(view)}
}
},true);
async function page71(box,toolbar,cross,url,source,target){
 const controls=document.createElement('div'),pane=document.createElement('div')
 controls.className='nav71';pane.className='sheet71'
 controls.innerHTML='<button title="Anterior">‹</button><input aria-label="Página" type="number" min="1"><span></span><button title="Siguiente">›</button><button title="Alejar">−</button><button title="Ampliar">+</button><button title="Abrir el visor habitual desde el inicio">PDF completo</button>'
 toolbar.insertBefore(controls,cross);box.append(pane)
 const [prev,next,minus,plus,full]=controls.querySelectorAll('button'),field=controls.querySelector('input'),total=controls.querySelector('span')
 field.value=target
 let book,job,paint,zoom=1,seq=0,current=target,disposed=false
 function stop(){
  clearTimeout(redraw);disposed=true;seq++;paint?.cancel();job?.destroy().catch(()=>{})
 }
 box.addEventListener('close',()=>{if(!disposed)stop()},{once:true})
 full.onclick=()=>{
  stop();controls.remove();const view=document.createElement('iframe')
  view.title='Documento PDF completo';view.src=url;pane.replaceWith(view)
 }
 function notice(message){
  const p=document.createElement('p');p.textContent=message;pane.replaceChildren(p)
 }
 async function show(n,prior=null){
  clearTimeout(redraw)
  if(!book||disposed)return
  const serial=++seq
  paint?.cancel()
  if(!prior)prev.disabled=next.disabled=true
  if(!Number.isInteger(n)||n<1||n>book.numPages){
   notice('La página solicitada no existe. El PDF tiene '+book.numPages+(book.numPages===1?' página':' páginas')+'. Introduce una página válida o pulsa PDF completo.')
   return
  }
  current=n;field.value=n
  if(!prior)notice('Abriendo página '+n+'…')
  try{
   const page=await book.getPage(n)
   if(serial!==seq)return
   const base=page.getViewport({scale:1}),width=prior?parseFloat(prior.style.width):Math.max(280,Math.min(pane.clientWidth-34,1100))*zoom
   const scale=Math.min(width/base.width*Math.max(1,devicePixelRatio),Math.sqrt(12000000/(base.width*base.height)),8192/Math.max(base.width,base.height))
   const viewport=page.getViewport({scale}),canvas=document.createElement('canvas')
   canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height)
   canvas.style.width=width+'px';canvas.setAttribute('aria-label','Página '+n+' de '+book.numPages)
   paint=page.render({canvasContext:canvas.getContext('2d'),viewport})
   await paint.promise
   if(serial!==seq)return
   canvas.style.aspectRatio=base.width+' / '+base.height
   const left=pane.scrollLeft,top=pane.scrollTop
   pane.replaceChildren(canvas);pane.scrollTo(prior?left:0,prior?top:0);page.cleanup()
   prev.disabled=n===1;next.disabled=n===book.numPages
  }catch(e){if(serial===seq&&!prior)notice('No se pudo mostrar la página '+n+'. Usa PDF completo y localízala manualmente.')}
 }
 prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1)
 field.onchange=()=>show(Number(field.value))
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();field.blur()}}
 let wheelZoom=true,redraw,drag
 const mode=document.createElement('button'),percent=document.createElement('button')
 controls.insertBefore(percent,plus);controls.insertBefore(mode,full)
 pane.style.overflowAnchor='none'
 pane.style.overscrollBehavior='contain'
 pane.style.cursor='grab'
 percent.title='Restablecer al 100 %'
 mode.title='Cambia la función de la rueda. Arrastra la página para desplazarte. Ctrl + rueda siempre amplía o reduce.'
 function labels(){
  percent.textContent=Math.round(zoom*100)+' %'
  mode.textContent=wheelZoom?'Rueda · Zoom':'Rueda · Desplazar'
  mode.setAttribute('aria-pressed',String(wheelZoom))
  minus.disabled=zoom<=.5;plus.disabled=zoom>=3
 }
 labels()
 mode.onclick=()=>{wheelZoom=!wheelZoom;labels()}
 function resizePage(value,event){
  const paper=pane.querySelector('canvas')
  if(!paper||disposed)return
  const factor=Math.min(3,Math.max(.5,Math.round(value*100)/100))
  if(factor===zoom)return
  const r=paper.getBoundingClientRect(),frame=pane.getBoundingClientRect()
  const x=event?.clientX??frame.left+pane.clientWidth/2,y=event?.clientY??frame.top+pane.clientHeight/2
  const u=(x-r.left)/r.width,v=(y-r.top)/r.height
  clearTimeout(redraw);seq++;paint?.cancel()
  paper.style.width=(parseFloat(paper.style.width)*factor/zoom)+'px'
  zoom=factor;labels()
  const a=paper.getBoundingClientRect()
  pane.scrollLeft+=a.left+a.width*u-x
  pane.scrollTop+=a.top+a.height*v-y
  redraw=setTimeout(()=>show(current,paper),160)
 }
 minus.onclick=()=>resizePage(zoom-.25);plus.onclick=()=>resizePage(zoom+.25)
 percent.onclick=()=>resizePage(1)
 pane.addEventListener('wheel',e=>{
  if((!wheelZoom&&!e.ctrlKey)||!e.deltaY||e.shiftKey)return
  e.preventDefault()
  const delta=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?100:1)
  resizePage(zoom*Math.exp(-Math.max(-120,Math.min(120,delta))*.0018),e)
 },{passive:false})
 pane.onpointerdown=e=>{
  if(e.target.tagName!=='CANVAS'||e.button!==0||e.pointerType!=='mouse')return
  e.preventDefault();pane.setPointerCapture(e.pointerId)
  drag={x:e.clientX+pane.scrollLeft,y:e.clientY+pane.scrollTop};pane.style.cursor='grabbing'
 }
 pane.onpointermove=e=>{if(drag){pane.scrollLeft=drag.x-e.clientX;pane.scrollTop=drag.y-e.clientY}}
 pane.onlostpointercapture=()=>{drag=null;pane.style.cursor='grab'}
 notice('Preparando el visor local…')
 try{
  const path=new URL('pdfjs/',document.baseURI).href
  const pdf=await import('./pdfjs/pdf.js')
  pdf.GlobalWorkerOptions.workerSrc=path+'worker.js'
  const data=await source.arrayBuffer()
  if(disposed)return
  job=pdf.getDocument({data,cMapUrl:path+'cmaps/',standardFontDataUrl:path+'standard_fonts/',wasmUrl:path+'wasm/',iccUrl:path+'iccs/',isEvalSupported:false})
  book=await job.promise
  if(disposed)return
  field.max=book.numPages;total.textContent='de '+book.numPages
  await show(target)
 }catch(e){if(!disposed)notice('Vista de página no disponible. Abre PDF completo y busca la página '+target+'.')}
}


const {data,office,exclusions,sets,rank}=window.catalog02,icons={"Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","Files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>","Wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","HeartPulse":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/><path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>","MonitorDot":"<path d=\"M12 17v4\"/><path d=\"M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693\"/><path d=\"M8 21h8\"/><circle cx=\"19\" cy=\"6\" r=\"3\"/>","ScanLine":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>","Microscope":"<path d=\"M6 18h8\"/><path d=\"M3 22h18\"/><path d=\"M14 22a7 7 0 1 0 0-14h-1\"/><path d=\"M9 14h2\"/><path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\"/><path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","Box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","House":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","SlidersHorizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","LayoutGrid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","List":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","User":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","ArrowDownAZ":"<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"M20 8h-5\"/><path d=\"M15 10V6.5a2.5 2.5 0 0 1 5 0V10\"/><path d=\"M15 14h5l-5 6h5\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","CirclePlus":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/>","PanelsTopLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","Sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>"},$=id=>document.getElementById(id),ico=(n,s=19)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>',esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,''),fmt=n=>n.toLocaleString('de-DE'),db=new Map(data.map(x=>[x.id,x])),modal=$('modal'),q=$('q')
const areas=["Electromedicina","Laboratorio","Comprobación y simulación","Taller","Accesorios y fungibles"],retired=new Set(window.catalog02.retired)
let scope=0;let st={archive:{},links:[],fav:[],cases:[],notes:{},dark:false,cards:false,order:0,recent:[]},localOK=true,page=0,section=0,shown=[],timer

function msg(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500)}
function menu(){document.body.classList.toggle('open')}
function theme(change=true){if(change)st.dark=!st.dark;document.body.classList.toggle('dark',st.dark);$('theme').innerHTML=ico(st.dark?'Sun':'Moon');if(change){save(false);if(section===2)render()}}
const sections=['Catálogo','Favoritos','Biblioteca documental','Averías','Revisión','Mis datos','Inicio'],symbols=['Library','Star','Files','Wrench','ClipboardCheck','Database','House']
const rootId=new Map(Object.entries(sets).flatMap(([k,arr])=>arr.map(i=>[i,k])))
const rootOf=i=>rootId.get(i)||i, members=i=>sets[rootOf(i)]||[i], primary=data.filter(x=>rootOf(x.id)===x.id)
const baseName=x=>db.get(rootOf(x.id)).local80?db.get(rootOf(x.id)).modelo:window.catalog02.modelNames[rootOf(x.id)]||(db.get(rootOf(x.id)).displayModel||db.get(rootOf(x.id)).modelo)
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
for(let c of caseList72()){stats[c.eq]=(stats[c.eq]||0)+1;terms[c.eq]=(terms[c.eq]||'')+' '+norm(Object.values(c))}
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
 let content=visible.map(c=>`<section class="card inc72"><div class="head71"><small>${esc(c.id+' · '+c.date)}</small>${badge71(c.state)}</div><h3>${esc(eqName(c.eq))}</h3><p>${c.errorCode?'<strong>'+esc(c.errorCode)+'</strong> · ':''}${esc(c.sym)}</p>${c.action?'<p class="sub">'+esc(c.action)+'</p>':''}${bin72?`<p class="sub">En la papelera desde ${stamp(c.deletedAt)}</p><div class="line"><button class="primary" onclick="move72('${c.id}',true)">Restaurar avería</button><button class="trash72" onclick="purge73('${c.id}')">Eliminar definitivamente</button></div>`:`<div class="line"><button onclick="formCase('${c.eq}','${c.id}')">Ver y editar</button><button class="trash72" onclick="move72('${c.id}')">Mover a la papelera</button></div>`}</section>`).join('')+bar
 return `<div class="line bar tabs72"><button class="${!bin72?'primary':''}" aria-pressed="${!bin72}" onclick="caseTab72(false)">Historial · ${caseList72().length}</button><button class="${bin72?'primary':''}" aria-pressed="${bin72}" onclick="caseTab72(true)">Papelera · ${caseList72(true).length}</button></div>${bin72?'<p class="sub">Puedes restaurar cada avería o eliminarla definitivamente. No hay borrado automático. La papelera se incluye en las copias y se sincroniza si has activado esa opción.</p>':''}${content||`<div class="empty">${q.value?'Sin coincidencias para esta búsqueda.':bin72?'La papelera está vacía.':'Aún no hay averías registradas.<p><button onclick="formCase()">Registrar la primera avería</button></p>'}</div>`}`
}
function go(i,keep=false){if(i===2)library06.reset();bin72=false;bin77=false;clearCols();
reasonFilter="";scope=i===0?0:6;section=i;page=0;filters={};if(!keep)q.value=''
$('hero').classList.toggle('inner',i!==6);$('title').textContent=['Catálogo de equipos','Favoritos','Biblioteca documental','Averías','Revisión del catálogo','Mis datos','METIS Desktop'][i]
$('search').style.display=i===5?'none':'flex';q.placeholder=i===3?'Buscar avería, modelo o síntoma…':i===2?'Buscar equipo, marca, manual o referencia…':i===6?'Buscar equipo, marca o avería…':'Buscar modelo, tipo, marca o código…'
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
function total(i){if(i===8)return fmt(data.length);return fmt(primary.filter(x=>inScope(x,i)).length)}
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
let labels=['Principal',...areas,'Todo activo','Archivo','Todas las referencias']
return '<div class="line bar"><button class="primary" onclick="edit80()">+ Añadir equipo</button><button onclick="own80()">Mis cambios · '+(st.catalog80||[]).length+'</button></div><div class="areas">'+[0,1,2,3,5,6,7,8].map(i=>`<button aria-pressed="${i===scope}" onclick="chooseScope(${i})">${i===5?'Accesorios y auxiliares':labels[i]} <small>${total(i)}</small></button>`).join('')+'</div>'+(scope===7?'<p class="advice">Fuera del catálogo activo. Abre una ficha para ver el motivo y restaurarla. Las notas y averías se conservan.</p>'+archiveFilter():'')
}
function inScope(x,i){if(i===8)return true;if(i===7)return hiddenRef(x);if(hiddenRef(x))return false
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
if(section===2)return library06.show()
else if(section===3)html=incidents72()
else if(section===5)html=dashboard()
else{
let keys=q.value.split(/\s+/).map(norm).filter(Boolean),f=filters
cols.hidden=false
ci.forEach((v,i)=>cols.children[i].firstChild.textContent=cn[i]+(st.order===v?' ↑':st.order===v+1?' ↓':''))
const searches=inputs.flatMap((e,i)=>e.value.split(/\s+/).map(norm).filter(Boolean).map(k=>[i,k]))
shown=sorted.filter(x=>searches.every(([i,k])=>indexCols.get(x.id)[i].includes(k))&&(scope!==7||!reasonFilter||(reasonFilter==="pc"?office[x.id]:office[x.id]===reasonFilter))&&(section===0||!hiddenRef(x))&&(section===6||section===0&&inScope(x,scope)||section===1&&st.fav.includes(x.id)||section===4&&x.revision.length)&&fits(x,f.audit)&&(!f.uncertain||x.ambiguo)&&(!f.b||x.marca===f.b)&&(!f.f||x.familia===f.f)&&(!f.t||x.tipo===f.t)&&(!f.d||linked(x.id).length)&&keys.every(k=>x.str.includes(k)||(x.local80&&base80.get(x.id)?.str.includes(k))||terms[x.id]?.includes(k)))
if(section!==4&&scope!==8){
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
if(section===0&&scope!==8&&(keys.length||searches.length)&&!shown.length)$('tools').insertAdjacentHTML('beforeend','<button style="margin-bottom:14px" onclick="chooseScope(8)">Buscar también en variantes y archivo</button>')
let size=20;page=Math.max(0,Math.min(page,Math.ceil(shown.length/size)-1))
$('results').innerHTML=shown.length?'<div class="'+(st.cards?'grid':'panel')+'">'+''+shown.slice(page*size,(page+1)*size).map((x,i)=>row(x,st.cards,page*size+i+1)).join('')+'</div>'+ (shown.length>size?`<div class="line foot"><small>Página ${page+1} de ${Math.ceil(shown.length/size)}</small><button class="push" onclick="flip(-1)" ${page?'':'disabled'}>Anterior</button><button onclick="flip(1)" ${(page+1)*size>=shown.length?'disabled':''}>Siguiente</button></div>`:''):'<div class="panel">'+(section===1&&!st.fav.length?'<div class="empty">Guarda tus equipos con la estrella del catálogo.</div>':empty)+'</div>'
return}
$('results').innerHTML='<div class="panel">'+html+'</div>'}
function row(x,cards,pos){
const kind=(pos&&section===0?'<small class="sub">N.º '+pos+(hiddenRef(x)?' · Archivo':'')+(!base80.has(x.id)?' · Personal':x.local80?' · Personalizada':'')+'</small>':'')+(x.kind?esc(x.kind):'Pendiente de identificar')+(section===0&&scope===7?'<small class="vcount">'+esc(exclusions[rootOf(x.id)]||'Apartado manualmente')+'</small>':'')
const col='<span class="kind'+(x.kind?'':' pending')+'">'+tile(x)+'<span>'+kind+'</span></span>'
const grouped=section!==4&&scope!==8&&members(x.id).length>1
const display=grouped?baseName(x):(x.displayModel||x.modelo)
let fav=grouped?members(x.id).some(i=>st.fav.includes(i)):st.fav.includes(x.id),meta=section===4?x.revision.join(' · '):x.familia
let starBtn=`<button aria-pressed="${fav}" aria-label="Favorito ${x.id}" onclick="event.stopPropagation();star('${x.id}')" class="plain star ${fav?'on':''}">${ico('Star')}</button>`
return `<div class="${cards?'':'row '}item" onclick="detail('${x.selected||x.id}')">${cards?'':col}<button class="plain model">${tile(x)}${cards?'<small>'+esc(x.marca)+'</small>':''}<span>${cards?esc(display)+'<small class="desc">'+kind+'</small>':'<small class="desc">'+kind+'</small>'+esc(display)}${grouped?'<small class="vcount">'+members(x.id).length+' registros</small>':''}${section===4&&!cards?'<small>'+esc(meta)+'</small>':''}<small class="sub">${esc(cards?meta:[x.marca,x.familia,x.id].join(' · '))}</small></span></button>${cards?'<div class="bottom">'+x.id+(linked(x.id).length?' · '+ico('FileText',15)+' Manual':'')+(stats[x.id]?' · '+stats[x.id]+' averías':'')+'</div>':'<span>'+esc(x.marca)+'</span><span>'+esc(x.familia)+'</span><span title="'+x.id+'">'+(x.id.startsWith('LOC-')?'LOC…'+x.id.slice(-4):x.id)+'</span>'}${starBtn}</div>`}
function flip(n){page+=n;render();window.scrollTo(0,0)}
function tile(x){
if(Object.hasOwn(Object.prototype,x.familia))x={...x,familia:""}
let [ic,c,t]=({'Desfibrilación':['HeartPulse','#ffe7e6','#bc3f4b'],'Monitorización':['MonitorDot','#e2edff','#3764b7'],'Obstetricia':['Activity','#efe7fc','#7748ba'],'Ecografía':['ScanLine','#dbf3ee','#007567'],'Microscopía':['Microscope','#fff0d6','#a06410'],'Laboratorio':['FlaskConical','#e4effa','#3764b7']})[x.familia]||['Box','#e2f2ef','#107569']
return '<i class="tile" style="--c:'+c+';--t:'+t+'">'+ico(ic,22)+'</i>'}
function star(id){if(section!==4&&scope!==8&&members(id).some(i=>st.fav.includes(i))){st.fav=st.fav.filter(i=>rootOf(i)!==rootOf(id));save();render();return}st.fav=st.fav.includes(id)?st.fav.filter(x=>x!==id):[...st.fav,id];save();render()}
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
 el.innerHTML=items.slice(p*20,p*20+20).map(c=>isDoc?docCard(c,id):`<button class="entry" onclick="formCase('${id}','${c.id}')">${badge71(c.state)} ${esc(c.id)}<span>${esc(c.sym)}</span><small>${esc(c.date)} · ${esc(c.fw||'Versión sin indicar')}</small></button>`).join('')+bar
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
<div class="switcher">${['Resumen','Documentos','Averías','Vínculos','Mi espacio'].map((t,i)=>`<button onclick="pane(${i})">${t}</button>`).join('')}</div>
<div data-pane="0">
<div class="quick"><button onclick="pane(1)"><b>${n}</b>Documentos</button><button onclick="pane(2)"><b>${cases.length}</b>Averías</button><button onclick="pane(3)"><b>${o+l}</b>Vínculos</button></div>
${add} <button onclick="edit80('${id}')">Editar ficha</button> ${x.local80?'<small>Ficha personal</small>':''}
${o?`<p><button onclick="pane(3)">Ver vínculos documentados por Mindray · ${o}</button></p>`:''}
${checks(x)}
${origin100(id)}<details><summary>Identificación, variantes y revisión</summary>${variants(id)}${hiddenRef(x)?archiveInfo(x):''}<div class="panel"><b>${esc(x.grupo)} · ${esc(x.familia)}</b>${x.fuente_nombre?'<small>'+esc(x.fuente_nombre)+'</small>':''}<p><strong>${esc(x.kind)}</strong></p><small>Marca y modelo originales · ${esc(x.originalMarca+' · '+(base80.get(id)?.modelo||x.modelo))}</small>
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
<div data-pane="4"><div class="vaultHero"><small>Privado · Incluido en tus copias personales</small><h3>Mi espacio</h3>
  <div class="line"><button onclick="pane(2)">Mis intervenciones · ${cases.length}</button><button onclick="pane(1)">Mis PDF · ${linked(id).length}</button>
  <button aria-pressed="${st.fav.includes(id)}" onclick="fav110(this,'${id}')">${st.fav.includes(id)?'★ En favoritos':'☆ Añadir a favoritos'}</button></div></div>
  <label>Nota técnica personal<textarea id="note" maxlength="3000" placeholder="Sin datos de pacientes ni identificadores internos">${esc(st.notes[id])}</textarea></label><button onclick="noteSave('${id}')">Guardar nota</button></div></div>`)
pane(tab)}
async function fav110(btn,id){
 btn.disabled=true
 st.fav=st.fav.includes(id)?st.fav.filter(v=>v!==id):[...st.fav,id]
 if(await save()){
  btn.textContent=st.fav.includes(id)?'★ En favoritos':'☆ Añadir a favoritos'
  btn.setAttribute('aria-pressed',String(st.fav.includes(id)));render();btn.disabled=false
 }
}
function noteSave(id){if($('note').value.trim())st.notes[id]=$('note').value.trim();else delete st.notes[id];const pending=save();modal.close();if(pending)pending.then(ok=>{if(ok)msg('Nota actualizada')});else msg('Guardado sin confirmar')}
function decodePDF(b){return new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:'application/pdf'})}

const docStates=['Pendiente de verificar','Aplicabilidad parcial','Verificado por mí','Verificado documentalmente'],docTypes=['Servicio','Usuario','Instalación','Boletín técnico','Despiece','Mantenimiento','Otro']
let documentsLocal=[],docError='',docReady=false,selectedEQ=[],docFilter=''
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
 if(!canDoc()||!localOK||pending03||document.body.inert)return alert('Comprueba el almacenamiento y espera a que termine el guardado.')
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
  const updated=transition05(items,hash,action,whole)
  const keep=new Set(updated.map(x=>x.hash))
  const next={...st,docStars:(st.docStars||[]).filter(h=>keep.has(h))}
  await writeVault(next,info,updated,true)
  st=next
  vaultInfo=info;await loadDocs();if(modal.open)modal.close();render()
  msg(purge?'Documento eliminado de la biblioteca':action==='restore'?'Documento restaurado':'Documento en papelera')
 }catch(e){alert('No se pudo completar la operación. '+e.message)}
 finally{document.body.inert=false}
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
function check04(rows,known=db){
 need(Array.isArray(rows))
 const ids=new Set(),versions=new Set(),roots=new Map(),active05=new Set()
 for(const d of rows){
  need(/^[a-f0-9]{64}$/.test(d.hash)&&!ids.has(d.hash)&&Number.isSafeInteger(d.size)&&d.size>0)
  need(Array.isArray(d.eq)&&d.eq.every(k=>known.has(k))&&new Set(d.eq).size===d.eq.length)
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
async function prepare04(rows,replace,known=db){
 const table=new Map((replace?[]:index04).map(d=>[d.hash,d]))
 for(const {file,...d} of rows){
   if(file instanceof Blob)d.size=file.size
   else need(index04.some(old=>old.hash===d.hash&&old.size===d.size))
   table.set(d.hash,d)
 }
 const out=check04([...table.values()],known)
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
async function readVault(){
 const raw=await invoke04('recuperar_perfil',{})
 if(raw===null)return null
 const profile=JSON.parse(raw)
 need(typeof profile?.revision==='string'&&profile.revision.length>0&&typeof profile.info?.id==='string'&&Array.isArray(profile.docs04))
 return profile
}
// Solo en el primer inicio tras 0.6.1. Nunca borrar los originales.
async function previous062(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open('metis-library')
  let fresh=false
  req.onupgradeneeded=()=>{fresh=true;req.transaction.abort()}
  req.onblocked=()=>fail(Error('Cierra otras ventanas de METIS antes de migrar.'))
  req.onerror=()=>fresh?ok(null):fail(req.error)
  req.onsuccess=()=>{
   const base=req.result
   try{
    if(!base.objectStoreNames.contains('profile'))throw Error('Perfil anterior no reconocido.')
    const tx=base.transaction(['profile','docs'],'readonly')
    const p=tx.objectStore('profile').get('main'),n=tx.objectStore('docs').count()
    tx.onabort=()=>fail(tx.error||Error('Error de lectura del perfil anterior.'))
    tx.oncomplete=()=>{
     if(!p.result&&n.result)return fail(Error('Existen PDF antiguos sin perfil. Conserva los archivos.'))
     ok(p.result||null)
    }
   }catch(e){fail(e)}finally{base.close()}
  }
 })
}
function choose062(sql,legacy){
 if(!legacy)return sql
 if(!sql)throw Error('Falta la base personal de la 0.6.1. No se usará una copia antigua automáticamente.')
 if(legacy.revision===sql.revision){
  if(JSON.stringify(legacy)!==JSON.stringify(sql))throw Error('Perfiles distintos con la misma revisión. Se conservan ambos.')
  return sql
 }
 if(legacy.previous03!==sql.revision||!legacy.revision||!Array.isArray(legacy.docs04))throw Error('Conflicto de revisiones. No se ha sustituido el perfil.')
 return legacy
}
async function initDocs(){
 try{
  const sql=await readVault()
  if(sql?.storageVersion!==undefined&&sql.storageVersion!==2)throw Error('Versión de perfil no compatible.')
  const record=sql?.storageVersion===2?sql:choose062(sql,await previous062())
  revision74=sql?.revision||''
  if(record){
   need(typeof record.info?.id==='string')
   validateState({...structuredClone(record.state),version:'0.4',catalogo:'1.1'})
   install80(record.state.catalog80)
   index04=check04(record.docs04)
   st=cleanCases74(record.state)
   vaultInfo=record.info
   if(record===sql)await syncPersonal03(sql)
   else{
    // Una escritura de 0.6.1 pudo interrumpirse entre los dos almacenes.
    for(const d of index04)await invoke04('revisar_pdf',{hash:d.hash,total:d.size})
    if(!confirm('Hay un guardado pendiente de la 0.6.1. Se han comprobado sus PDF. ¿Aplicar este guardado a SQLite?'))throw Error('Migración aplazada. No se han aplicado los cambios pendientes.')
   }
  }else vaultInfo.id=crypto.randomUUID()
  if(sql?.storageVersion!==2)await writeVault(st,vaultInfo)
  await loadDocs()
  docReady=true
 }catch(err){
  localOK=false;docError='Inicio detenido para proteger la biblioteca. '+String(err?.message||err);throw err
 }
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
const fields80=['kind','marca','modelo','familia','tipo','grupo']
// Ediciones distribuidas con la aplicación. Nunca se leen del perfil ni de Drive.
function edition100(base, releases=[]){
 const source=new Map(base)
 let revision=0
 for(const patch of releases){
  if(patch.parent!==revision||patch.revision!==revision+1||!Array.isArray(patch.changes))throw Error('Secuencia de catálogo incompatible')
  const seen=new Set()
  for(const {id,field,from,to} of patch.changes){
   const old=source.get(id),key=id+'/'+field
   if(!old||seen.has(key)||!['kind','familia'].includes(field)||from!==old[field]||
      typeof to!=='string'||!to.trim()||to.length>200||/[\x00-\x1f]/.test(to))throw Error('Corrección incompatible en '+id)
   seen.add(key)
   const next={...old,[field]:to}
   if(field==='kind')next.nombreVisible=to
   next.str=norm([old.str,to])
   source.set(id,next)
  }
  revision=patch.revision
 }
 const entries=[...source.values()].map(x=>{
  if(!/^EQ-\d+$/.test(x.id))throw Error('Identificador de base incorrecto')
  return Object.freeze({uid:'metis:equipo:'+x.id,id:x.id,...Object.fromEntries(fields80.map(k=>[k,x[k]]))})
 })
 return {source,edition:'1.1.'+revision,entries:Object.freeze(entries)}
}
function search100(rows,query){
 const words=String(query).split(/\s+/).map(norm).filter(Boolean)
 return rows.filter(x=>words.every(w=>x.text.includes(w)))
}
// Fin del núcleo común
const common100=edition100(db)
const base80=common100.source
function origin100(id){
 if(!base80.has(id))return '<p class="sub">Ficha personal · Solo en tu biblioteca</p>'
 const custom=db.get(id).local80
 return '<details><summary>Catálogo común'+(custom?' · Con cambios personales':'')+'</summary><p>metis:equipo:'+id+' · Edición '+common100.edition+'</p>'+compare100(base80.get(id))+'</details>'
}
function compare100(row){
 const local=db.get(row.id),labels=['Tipo de equipo','Marca','Modelo','Familia','Categoría','Área']
 return fields80.map((k,i)=>'<div class="panel"><small>'+labels[i]+'</small>'+esc(row[k]||'—')+(local.local80&&local[k]!==row[k]?'<small>Tu versión · '+esc(local[k])+'</small>':'')+'</div>').join('')
}
function install80(rows){
 const all=catalogMap80(rows)
 db.clear();data.length=primary.length=0
 indexCols.clear();index62.clear()
 for(const x of all.values()){
  db.set(x.id,x);data.push(x)
  if(rootOf(x.id)===x.id)primary.push(x)
 }
 for(const x of data){
  indexCols.set(x.id,[x.kind||'Pendiente de identificar',[x.modelo,x.displayModel||'',baseName(x)],x.marca,x.familia,x.id].map(norm))
  for(const b of [x.marca,x.originalMarca])for(const m of [x.modelo,x.displayModel]){
   if(!b||!m)continue
   const key=norm(b)+'|'+norm(m)
   if(!index62.has(key))index62.set(key,new Set())
   index62.get(key).add(x.id)
  }
 }
 for(const [list,key] of [[brands,'marca'],[families,'familia']]){
  list.length=0
  for(const val of new Set(data.map(x=>x[key])))list.push(val)
  list.sort(coll.compare)
 }
 library06.invalidate()
}
function similar80(x,y){
 return x.id!==y.id&&norm(x.marca)===norm(y.marca)&&norm(x.modelo)===norm(y.modelo)
}
function own80(){
 const rows=st.catalog80||[]
 pop('Mis cambios en el catálogo',`<p class="sub">Las correcciones se guardan en este PC y en las copias .metis. El catálogo base permanece intacto.</p><button class="primary" onclick="edit80()">+ Añadir equipo</button>
 <h3>${rows.length} fichas personales</h3>`+(rows.length?rows.slice().reverse().map(x=>`<button class="entry" onclick="detail('${x.id}')"><small>${hiddenRef(db.get(x.id))?'Archivada · ':''}${base80.has(x.id)?'Corrección':'Alta'} · ${x.id}</small><span>${esc(x.marca+' · '+x.modelo)}</span>${esc(x.kind)}</button>`).join(''):'<p>Tus altas y correcciones aparecerán aquí.</p>'))
}
function edit80(id=''){
 const x=db.get(id),original=base80.get(id),group=id&&members(id).length>1
 if(id&&$('note')&&$('note').value!==(st.notes[id]||''))return alert('Guarda la nota antes de editar la ficha.')
 const input=(key,title,extra='')=>`<label>${title}<input id="cat_${key}" required maxlength="200" value="${esc(x?.[key])}" ${extra}></label>`
 pop(id?'Editar ficha · '+id:'Añadir equipo',`<form id="catalog80">
 <p class="sub">Una ficha por modelo. Omite números de serie, inventario, ubicaciones y datos personales.</p>
 ${group?'<p class="notice">Esta ficha pertenece a un grupo de variantes. La corrección solo afecta a esta referencia. Se conserva el nombre del grupo.</p>':''}
 <div class="grid80">${input('marca','Marca','list="brands80"')}${input('modelo','Modelo')}${input('kind','Tipo de equipo')}${input('familia','Familia','list="families80"')}
 <label>Categoría<select id="cat_tipo">${opts(types)}</select></label>
 <label>Área<select id="cat_grupo" ${id?'disabled':''}>${opts(areas)}</select></label></div>
 <datalist id="brands80">${opts(brands)}</datalist><datalist id="families80">${opts(families)}</datalist>
 ${id?'<p class="sub">Se mantienen el código, el área y los vínculos. Verifica la aplicabilidad de los documentos tras corregir una identificación.</p>':''}
 ${original?'<details><summary>Ficha original</summary><p>'+esc(fields80.map(k=>original[k]).join(' · '))+'</p></details>':''}
 <div id="matches80" aria-live="polite"></div>
 <div class="line bar"><button class="primary">Guardar ficha</button><button type="button" id="cancel80">Cancelar</button>
 ${original&&x.local80?'<button type="button" id="reset80">Restaurar original</button>':''}</div></form>`)
 $('cat_tipo').value=x?.tipo||'Equipo';$('cat_grupo').value=x?.grupo||areas[0]
 const read=()=>({id,...Object.fromEntries(fields80.map(k=>[k,$('cat_'+k).value.trim()]))})
 function compare(){
  const item=read(),key=norm(item.modelo)
  const near=key.length>0?data.filter(y=>y.id!==id&&norm(y.marca)===norm(item.marca)&&(norm(y.modelo).includes(key)||norm(y.modelo)&&key.includes(norm(y.modelo)))).sort((a,b)=>Number(similar80(item,b))-Number(similar80(item,a))):[]
  $('matches80').innerHTML=near.length?`<div class="notice"><b>${near.length} ${near.length===1?'posible coincidencia':'posibles coincidencias'}</b><p>Compara las referencias. No se combinarán historiales.</p>${near.slice(0,8).map(y=>`<div class="event90"><div><strong>${esc(y.marca+' · '+y.modelo)}</strong><small>${esc(y.kind+' · '+y.familia+' · '+y.tipo)}</small><small>${esc(y.id)} · ${hiddenRef(y)?'Archivo':'Activo'} · Averías ${stats[y.id]||0} · PDF ${linked(y.id).length}</small></div><button type="button" data-open80="${y.id}">Ver ficha</button></div>`).join('')}</div>`:''
 }
 $('matches80').onclick=e=>{const key=e.target.dataset.open80;if(key&&confirm('¿Abrir la ficha y descartar esta edición?'))detail(key)}
 $('cat_marca').oninput=$('cat_modelo').oninput=compare
 $('cancel80').onclick=()=>id?detail(id):modal.close()
 if($('reset80'))$('reset80').onclick=()=>{if(confirm('¿Recuperar los campos originales sin cambiar notas, vínculos ni averías?'))commit80(id,null)}
 $('catalog80').onsubmit=e=>{
  e.preventDefault()
  const item=read()
  if(fields80.some(k=>!item[k])||!norm(item.modelo)||!norm(item.marca))return alert('Completa todos los campos. Indica una marca y modelo identificables.')
  const matches=data.filter(y=>similar80(item,y))
  if(matches.length&&(!x||!similar80({...item,id:''},x))){
   compare()
   if(matches.some(y=>norm(y.kind)===norm(item.kind)&&item.grupo===y.grupo&&item.tipo===y.tipo))return alert('Ya existe esa combinación de marca, modelo, tipo y área. Revisa las coincidencias, incluido el archivo.')
   if(!confirm('Coinciden marca y modelo con otra ficha. ¿Has comprobado que es una referencia distinta?'))return
  }
  item.id=id
  if(!id)do{item.id='LOC-'+crypto.randomUUID().replaceAll('-','').slice(0,12)}while(db.has(item.id))
  commit80(item.id,item)
 }
 compare()
}
async function commit80(id,item){
 if(!docReady||blocked03||!localOK)return alert('Revisa el almacenamiento antes de guardar.')
 const rows=(st.catalog80||[]).filter(x=>x.id!==id)
 if(item)rows.push(item)
 const next={...st,catalog80:rows},info={...vaultInfo,changed:Date.now()}
 modal.inert=true;modal.oncancel=e=>e.preventDefault()
 try{
  catalogMap80(rows)
  await writeVault(next,info)
  st=next;vaultInfo=info;install80(rows);go(0)
  chooseScope(hiddenRef(db.get(id))?7:6);q.value=id;resetPage();detail(id)
  msg(item?'Ficha guardada en SQLite':'Ficha original restaurada')
 }catch(e){alert('Revisa el catálogo. '+e.message)}
 finally{modal.inert=false;modal.oncancel=null}
}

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
const edits=changes05(rawDocs(),{...(hash&&d.peak?{peak:d.peak}:{}),meta:readMeta61(),hash:key,file,size:hash?d.size:file.size,title,ref,scope,type,status,eq,series,revision,updated:Date.now()});if(!edits)return
const next=revisionOf&&documentsLocal.some(x=>x.series===series&&st.docStars?.includes(x.hash))?{...st,docStars:[...new Set([...st.docStars,key])]}:st
await writeVault(next,info,edits);st=next;vaultInfo=info;await loadDocs();render()
if(form.isConnected){if(from)detail(from,1);else modal.close()}
bin77=false;if(section===2){library06.reset();q.value=''}render();msg('Documento guardado')
}catch(err){alert('No se pudo guardar. Comprueba el PDF y el espacio disponible. '+err.message)}finally{btn.disabled=false}
}
}

function draft70(c){
 const sentence=t=>t.trim().replace(/([^.!?])$/,'$1.')
 const lines=[/^((El|La|Los|Las) )/.test(c.sym)?'Se informa de que '+c.sym[0].toLowerCase()+c.sym.slice(1):c.sym]
 if(c.errorCode)lines.push('Se registra el código '+c.errorCode)
 if(c.tests)lines.push(c.tests)
 const phrase=v=>/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(v)?v[0].toLowerCase()+v.slice(1):v
 if(c.cause){
  const reason=phrase(c.cause)
  const part=reason.match(/^(batería|fuente de alimentación|placa|pantalla|sonda|cable|sensor|conector|fusible|motor) con (.+)$/i)
  if(part)lines.push('Se confirma que '+(/^(batería|fuente de alimentación|placa|pantalla|sonda)$/i.test(part[1])?'la ':'el ')+part[1]+' presenta '+part[2])
  else lines.push('Se confirma la causa de la avería ('+reason.replace(/[.]$/,'')+')')
 }
 else if(c.hypothesis)lines.push('Se plantea como hipótesis '+phrase(c.hypothesis))
 if(c.legacyChecks)lines.push(c.legacyChecks)
 if(c.action)lines.push(c.action.replace(/[.]$/,'')+(c.parts&&!c.action.includes(c.parts)?' ('+(/^[A-Z0-9._/-]+$/i.test(c.parts)?'ref. ':'')+c.parts+')':''))
 else if(c.parts)lines.push('Se utiliza como repuesto '+c.parts)
 if(c.checks)lines.push(c.checks.replace(/\. Pruebas de funcionamiento satisfactorias\.?$/i,' y se realizan pruebas de funcionamiento con resultado satisfactorio.'))
 lines.push(({'Abierta':'La incidencia queda abierta','Derivada':'Se deriva la incidencia','Pendiente de reconstruir':'La incidencia queda pendiente de reconstruir','Resuelta técnicamente':'La incidencia queda resuelta técnicamente','Cerrada según protocolo local':'Se cierra la incidencia según el protocolo local'})[c.state])
 return [...new Set(lines.filter(Boolean).map(sentence))].join(' ')
}
function badge71(state){
 const [style,icon]=({'Abierta':['amber','◷'],'Pendiente de reconstruir':['slate','…'],'Derivada':['violet','↗'],'Resuelta técnicamente':['green','✓'],'Cerrada según protocolo local':['blue','✓✓']})[state]||['slate','·']
 return `<span class="badge71 ${style}"><b aria-hidden="true">${icon}</b>${esc(state)}</span>`
}
function formCase(id='',cid=''){
 modal.dataset.original=cid?id:''
 const c=st.cases.find(a=>a.id===cid)||{},old=c.case70?c.legacyChecks:c.checks
 const input=(key,title,val=c[key])=>`<label>${title}<input id="${key}" maxlength="300" value="${esc(val)}"></label>`
 const area=(key,title,val=c[key])=>`<label>${title}<textarea id="${key}" maxlength="6000" rows="2">${esc(val)}</textarea></label>`
 pop(cid||'Nueva avería',`<form id="caseform">
 <p class="sub">Solo datos técnicos. Omite pacientes, ubicaciones, credenciales y números de inventario.</p>
 <div class="grid70"><label>Buscar equipo<input id="find" placeholder="Modelo, marca o código" value="${esc(id)}"></label><label>Ficha del catálogo<select required id="eq"></select></label></div>
 ${area('sym','Síntoma comunicado *')}
 <div class="grid70">${input('errorCode','Código de error')}${input('fw','Variante o firmware')}</div>
 <details ${cid?'open':''}><summary>1 · Diagnóstico</summary>
 ${area('tests',cid&&!c.case70?'Pruebas, resultados e hipótesis anteriores':'Pruebas y resultados')}
 <div class="grid70">${area('hypothesis','Hipótesis por comprobar')}${area('cause','Causa confirmada')}</div></details>
 <details id="work70" ${old||c.action||c.checks?'open':''}><summary>2 · Intervención y verificación</summary>
 ${old?'<p class="sub">Intervención y comprobaciones anteriores</p><p style="white-space:pre-wrap">'+esc(old)+'</p>':''}
 <div class="grid70">${area('action','Trabajo realizado')}${area('parts','Repuestos y referencias')}</div>
 ${area('checks','Comprobaciones posteriores y resultados',c.case70?c.checks:'')}</details>
 <details ${c.manualHash?'open':''}><summary>3 · Manual y página</summary>
 <label>Revisión vinculada al equipo<select id="manual70"></select></label>
 <div class="line"><label>Página del PDF<input type="number" min="1" max="999999" id="page70" value="${esc(c.pdfPage)}"></label>
 <a id="open70" hidden>Abrir PDF</a></div><p class="sub" id="ref70"></p></details>
 <label>Estado<select id="state">${opts(['Abierta','Pendiente de reconstruir','Derivada','Resuelta técnicamente','Cerrada según protocolo local'])}</select></label>
 <label id="confirmLine" hidden><input style="display:inline;width:auto" type="checkbox" id="confirm"> Confirmo el estado según la evidencia registrada y el protocolo aplicable.</label>
 <p class="sub">El registro no acredita aptitud clínica.</p>
 <details><summary>Parte breve · Revisar y copiar</summary>
 <p class="sub">Borrador local. Los ajustes del texto solo se aplican al copiar. Guarda la ficha por separado.</p>
 <textarea id="draft70" aria-label="Borrador del parte" rows="7"></textarea>
 <div class="line"><button type="button" id="generate70">Generar borrador</button><button type="button" id="copy70">Copiar texto</button></div></details>
 <div class="line foot70"><button class="primary" id="save70">Guardar avería</button>${cid?`<button class="trash72" type="button" onclick="move72('${cid}')">Mover a la papelera</button>`:''}</div></form>`)
 const eq=$('eq'),manual=$('manual70'),pg=$('page70'),link=$('open70'),form=$('caseform')
 choices();if(db.has(id))eq.value=id
 $('sym').required=true
 let selected=c.manualHash||'',label=c.manualLabel||''
 function preview(){
  const d=documentsLocal.find(x=>x.hash===manual.value&&!x.deletedAt)
  link.hidden=!d
  pg.disabled=!manual.value
  link.href=d?'#pdf-'+d.hash:'#'
  link.dataset.page=pg.value?String(Number(pg.value)):''
  $('ref70').textContent=d?[lifeOf05(d),d.status,'Comprueba la aplicabilidad al equipo y la versión.'].join(' · '):manual.value?'Revisión no disponible. Se conserva la referencia original.':'Selecciona un equipo con documentos vinculados.'
 }
 function refresh(){
  const docs=eq.value?linked(eq.value).sort(sort05):[]
  const title=d=>[d.title,d.ref,'Rev. '+(d.meta?.rev||'local '+d.revision),lifeOf05(d)].filter(Boolean).join(' · ')
  manual.replaceChildren(new Option('Sin manual',''))
  for(const d of docs)manual.add(new Option(title(d),d.hash))
  if(selected&&!docs.some(d=>d.hash===selected))manual.add(new Option(label+' · Fuera de la selección',selected))
  manual.value=selected;preview()
 }
 manual.onchange=()=>{selected=manual.value;label=selected?manual.selectedOptions[0].text:'';pg.value='';preview()}
 pg.oninput=preview
 eq.onchange=refresh
 $('find').oninput=()=>{choices();refresh()}
 refresh()
 $('state').value=c.state||'Abierta'
 function update(){
  const done=$('state').selectedIndex>=3
  $('confirmLine').hidden=!done;$('confirm').required=done;$('confirm').checked=false
  if(done)$('work70').open=true
 }
 $('state').onchange=update;update()
 function fields(){
  const rec={case70:true,legacyChecks:old||'',manualHash:manual.value,manualLabel:label,pdfPage:manual.value&&pg.value?String(Number(pg.value)):''}
  for(const k of ['eq','sym','fw','tests','checks','state','errorCode','hypothesis','cause','action','parts'])rec[k]=$(k).value.trim()
  return rec
 }
 const draft=$('draft70')
 form.oninput=e=>{if(e.target!==draft){draft.value='';if(e.target!==$('confirm'))$('confirm').checked=false}}
 $('generate70').onclick=()=>{
  if(!$('sym').value.trim())return alert('Indica el síntoma.')
  if($('confirm').required&&!$('confirm').checked)return alert('Confirma el estado antes de generar el parte.')
  if($('confirm').required&&!$('checks').value.trim())return alert('Registra las comprobaciones posteriores.')
  draft.value=draft70(fields());draft.style.height='auto';draft.style.height=Math.min(440,draft.scrollHeight+6)+'px'
 }
 $('copy70').onclick=async()=>{
  if(!draft.value.trim())return alert('Genera o escribe el borrador primero.')
  try{await navigator.clipboard.writeText(draft.value);$('copy70').textContent='Copiado';setTimeout(()=>{if(form.isConnected)$('copy70').textContent='Copiar texto'},1600)}
  catch{draft.focus();draft.select();alert('Texto seleccionado. Pulsa Ctrl+C para copiarlo.')}
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  const rec=fields()
  if(!rec.sym||!db.has(rec.eq))return alert('Selecciona el equipo e indica el síntoma.')
  if(rec.manualHash&&!linked(rec.eq).some(d=>d.hash===rec.manualHash)&&!(rec.eq===c.eq&&rec.manualHash===c.manualHash))return alert('Revisa el manual del equipo seleccionado.')
  if($('confirm').required&&(!rec.checks||!$('confirm').checked))return alert('Registra las comprobaciones posteriores y confirma el estado.')
  if(!docReady||!localOK||blocked03)return alert('Revisa el almacenamiento antes de guardar.')
  const now=new Date(),date=now.toLocaleDateString('es-ES')
  Object.assign(rec,{id:cid||newID73(now),date:c.date||date,updated:date})
  const next={...st,cases:cid?st.cases.map(v=>v.id===cid?{...v,...rec}:v):[rec,...st.cases]}
  const info={...vaultInfo,changed:Date.now()}
  modal.inert=true;modal.oncancel=ev=>ev.preventDefault()
  try{await writeVault(next,info);st=next;vaultInfo=info;modal.close();go(3);msg('Avería guardada en SQLite')}
  catch(err){alert(err.message)}
  finally{modal.inert=false;modal.oncancel=null}
 }
}
function choices(){let list=data.filter(x=>!hiddenRef(x)&&matches(x.str,$('find').value));if(live($('find').value)||modal.dataset.original===$('find').value&&db.has($('find').value))list=[db.get($('find').value)];$('eq').innerHTML=(list.length===1?'':'<option value="">'+(list.length?'Selecciona una ficha · '+fmt(list.length)+' resultados':'Sin resultados')+'</option>')+list.slice(0,100).map(x=>'<option value="'+x.id+'">'+esc(x.kind+' · '+x.marca+' · '+x.modelo+' · '+x.id)+'</option>').join('')}
let vaultInfo={id:'',changed:0,backup:0}, vaultReady=false
const stamp=t=>t?new Date(t).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}):'Sin registrar'
const bytes=n=>n<1048576?(n/1024).toFixed(1)+' KB':n<1073741824?(n/1048576).toFixed(1)+' MB':(n/1073741824).toFixed(2)+' GB'
const rawDocs=()=>documentsLocal.map(d=>({...d}))
let revision74='',queue03=Promise.resolve(),blocked03=false,pending03=0
let snapshot90=null
// Las preferencias de pantalla y el historial de navegación son exclusivos de este PC.
function index90(profile){
 const result=new Map(),s=profile.state
 const add=(kind,key,value)=>result.set(JSON.stringify([kind,key]),JSON.stringify(value))
 for(const item of s.cases||[])add('Avería',item.id,item)
 for(const item of s.catalog80||[])add('Catálogo',item.id,item)
 for(const item of profile.docs04||[])add('Documento',item.hash,item)
 for(const key of s.fav||[])add('Favorito',key,true)
 for(const key of s.docStars||[])add('PDF favorito',key,true)
 for(const [field,kind] of [['notes','Nota'],['archive','Archivo'],['refs','Referencias']]){
  for(const [key,value] of Object.entries(s[field]||{}))add(kind,key,value)
 }
 const links=new Map()
 for(const item of s.links||[]){
  const k=item.a+' / '+item.b
  if(!links.has(k))links.set(k,[])
  links.get(k).push(item.ref)
 }
 for(const [key,refs] of links)add('Vínculo',key,refs.sort())
 return result
}
function changes90(before,after){
 if(!before)return []
 const changes=[]
 for(const id of new Set([...before.keys(),...after.keys()])){
  const a=before.get(id),b=after.get(id)
  if(a===b)continue
  const [kind,key]=JSON.parse(id),value=b===undefined?null:JSON.parse(b)
  let op=a===undefined?'alta':b===undefined?'baja':'edición'
  if(a!==undefined&&b!==undefined){
   const old=JSON.parse(a)
   if(!old?.deletedAt&&value?.deletedAt)op='papelera'
   if(old?.deletedAt&&!value?.deletedAt)op='restauración'
  }
  changes.push({kind,key,op,value})
 }
 return changes
}
async function syncPersonal03(profile){
 const next90=index90(profile),cambios=JSON.stringify(changes90(snapshot90,next90))
 const {cases,fav,notes}=profile.state
 const datos=JSON.stringify({cases,fav,notes})
 const indice=profile.docs04===undefined?null:JSON.stringify(profile.docs04)
 const [result,leido]=await invoke04('perfil_sql',{cambios,revision:profile.revision,anterior:profile.previous03||'',datos,indice,perfil:JSON.stringify(profile)})
 if(indice!==null){
   if(indice!==leido)throw Error('Índice de documentos incoherente.')
   index04=check04(JSON.parse(leido),profile.state.catalog80===undefined?db:catalogMap80(profile.state.catalog80))
 }
 if(result!==datos)throw Error('No coincide la relectura de SQLite.')
 snapshot90=next90
 return JSON.parse(result)
}
function writeVault(state,info,rows=null,replace=false){
 const record={storageVersion:2,state:structuredClone(state),info:{...info},revision:crypto.randomUUID()}

 pending03++;storageLine()
 const task=queue03.then(async()=>{
 if(blocked03)throw Error('Guardado bloqueado. Cierra y vuelve a abrir la aplicación.')
 record.previous03=revision74
 record.docs04=rows?await prepare04(rows,replace,catalogMap80(record.state.catalog80)):index04
 try{
  await syncPersonal03(record)
  revision74=record.revision
 }catch(err){
  blocked03=true;localOK=false
  throw Error('Guardado sin confirmar. Cierra y vuelve a abrir METIS antes de editar. '+String(err))
 }
 }).finally(()=>{pending03--;storageLine()})
 queue03=task.catch(()=>{})
 return task
}
function storageLine(){
$('storage').textContent=blocked03?'Guardado sin confirmar · Reinicia METIS':pending03?'Guardando cambios…':localOK?'METIS Desktop 0.11.0 · Perfil SQLite · Datos locales':'Error de guardado · Conserva una copia'
}
function save(change=true){
if(!vaultReady)return
if(change)vaultInfo.changed=Date.now()
if(!docReady){localOK=false;storageLine();return}
return writeVault(st,vaultInfo).then(()=>{localOK=true;storageLine();return true}).catch(e=>{localOK=false;storageLine();alert(e.message||'No se pudo guardar. Conserva una copia antes de salir.')})
}
function reminder(){
if(!vaultInfo.changed||vaultInfo.changed<=vaultInfo.backup||Date.now()-vaultInfo.backup<7*86400000)return ''
return '<div class="notice">Hay cambios pendientes de copia. '+(vaultInfo.backup?'Han pasado al menos 7 días desde la última.':'Aún no has generado una copia completa.')+' <button onclick="go(5)">Mis datos</button></div>'
}
function checkRevision74(profile){
 if((profile?.revision||'')!==revision74)throw Error('Otra ventana guardó cambios. Conserva una copia de tus ediciones y vuelve a abrir METIS.')
}
function cleanCases74(state){
 return {...state,cases:state.cases.map(c=>['Resuelta técnicamente','Cerrada según protocolo local'].includes(c.state)&&!c.checks.trim()?{...c,state:'Pendiente de reconstruir'}:c)}
}
function dashboard(){

return `<div class="vault">${docError?'<p class="notice">'+esc(docError)+'</p>':''}<div class="vaultHero"><small>METIS Desktop · v0.11.0</small><h2>Tu biblioteca personal</h2><p>${caseList72().length} ${caseList72().length===1?'avería':'averías'} · ${caseList72(true).length} en papelera · ${st.fav.length} ${st.fav.length===1?'favorito':'favoritos'} · ${Object.keys(st.notes).length} ${Object.keys(st.notes).length===1?'nota':'notas'} · ${documentsLocal.length} PDF ${documentsLocal.length===1?'personal':'personales'}</p><div class="line"><button onclick="backup()">Crear copia completa</button><button onclick="preview041()">Comprobar copia</button><button onclick="restore()">Restaurar copia</button><button onclick="cloudMenu110()">Google Drive</button></div></div>
<div class="card"><h3>METIS Desktop · 0.11.0</h3><p>SQLite local · ${data.length} registros de catálogo</p><p>${st.cases.length} ${st.cases.length===1?'avería':'averías'} (incluida la papelera) · ${st.fav.length} ${st.fav.length===1?'favorito':'favoritos'} · ${Object.keys(st.notes).length} ${Object.keys(st.notes).length===1?'nota':'notas'}</p><p>SQLite conserva el perfil y las fichas. Sin sincronización.</p><button class="primary" onclick="activity90()">Actividad local</button> <small>Dispositivo, cambios y conflictos</small></div><div class="vaultCols"><div class="card"><h3>Copia de seguridad</h3><p>${vaultInfo.receipt031?'Última copia verificada al guardar':'Última copia registrada'}<br><b>${stamp(vaultInfo.backup)}</b></p><p>${vaultInfo.changed>vaultInfo.backup?'Hay cambios pendientes de copia.':vaultInfo.backup?'Sin cambios de contenido pendientes.':'Aún no has generado una copia.'}</p>${vaultInfo.receipt031?'<p style="overflow-wrap:anywhere">'+esc(vaultInfo.receipt031.name)+' · '+esc(bytes(vaultInfo.receipt031.size))+'<br>'+esc(vaultInfo.receipt031.folder)+'</p>':''}<p><button onclick="abrirCopias031()">Abrir carpeta de copias</button></p><small>El archivo .metis contiene tus datos, preferencias, vínculos y todas las revisiones de tus PDF. Las fichas personales están incluidas. El catálogo base se conserva aparte. Guarda el archivo en privado porque está sin cifrar. Puedes comprobarlo sin modificar tu biblioteca.</small></div>
<div class="card"><h3>Documentos en este PC</h3>
<p>Biblioteca · <b>${bytes(documentsLocal.filter(d=>!d.deletedAt).reduce((n,d)=>n+d.size,0))}</b></p>
<p>Papelera · <b>${bytes(documentsLocal.filter(d=>d.deletedAt).reduce((n,d)=>n+d.size,0))}</b></p>
<p class="sub">Tamaño de los PDF registrados. No incluye copias ni datos heredados.</p>
<button onclick="checkFiles04()">Verificar PDF</button></div></div>
<div class="card"><h3>Almacenamiento local</h3><p>Los nuevos PDF se guardan en la carpeta de datos de METIS. El perfil anterior de WebView2 se conserva sin actualizar como precaución de migración. Guarda aparte tu copia .metis y el respaldo del catálogo. Ambos están sin cifrar.</p></div>
<div class="card"><h3>Catálogo v1.1</h3><p>${total(0)} modelos principales · ${total(5)} fichas auxiliares · ${total(7)} en archivo</p><button onclick="go(4)">Revisar catálogo</button> <button onclick="openArchive()">Archivo de referencias</button></div></div>`
}
function need(test){if(!test)throw Error('Copia incompatible, incompleta o dañada.')}
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')
async function busy(task,label){
let box=document.createElement('dialog');box.textContent=label||'Comprobando datos y documentos…';document.body.append(box);box.oncancel=e=>e.preventDefault();box.showModal()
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
  const manifest={format:'METIS',schema:1,version:'0.11.0',catalogo:'1.1',created:time,info:{id:vaultInfo.id,backup:time,changed:vaultInfo.changed},state:snapshot,docs:check04(rows)}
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
  '<p>La copia contiene el perfil, las altas y correcciones y los PDF personales. El catálogo base se conserva por separado.</p>'+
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
async function verifiedRows(docs,legacy,known=db){
let rows=[],seen=new Set()
for(let d of docs){
let {title,ref,scope,type,status,eq,hash}=d
need(docTypes.includes(type)&&docStates.includes(status)&&[title,ref,scope].every(v=>typeof v==='string')&&Array.isArray(eq)&&eq.every(k=>known.has(k)))
let file=legacy?decodePDF(d.b):d.file
need(!seen.has(hash)&&await fingerprint(file)===hash);seen.add(hash)
let series=legacy?hash:d.series,revision=legacy?1:d.revision
need(/^[a-f0-9]{64}$/.test(series)&&Number.isSafeInteger(revision)&&revision>0)
need(d.deletedAt===undefined||Number.isSafeInteger(d.deletedAt)&&d.deletedAt>0&&d.deletedAt<8640000000000000)
rows.push({...(d.peak===undefined?{}:{peak:d.peak}),meta:getMeta61(d.meta),file,title,ref,scope,type,status,eq,hash,series,revision,updated:Number.isFinite(d.updated)?d.updated:0,...(d.deletedAt?{deletedAt:d.deletedAt}:{})})
}
check04(rows.map(({file,...d})=>({...d,size:file.size})),known)
return rows
}
async function inspect041(file){
 const a=await unpack(file)
 const profile=validateState({...a.state,version:'0.4',catalogo:'1.1'})
 need(new Set(profile.fav).size===profile.fav.length)
 const known=catalogMap80(profile.catalog80)
 const rows=await verifiedRows(a.docs,false,known)
 check04(rows.map(({file,...d})=>({...d,size:file.size})),known)
 return {version:String(a.version||'Sin identificar'),created:a.created,changes:profile.catalog80.length,cases:profile.cases.length,
 fav:profile.fav.length,notes:Object.keys(profile.notes).length,pdfs:rows.length,
 trash:rows.filter(r=>r.deletedAt).length}
}
function date90(v){return stamp(Date.parse(v.replace(' ','T')+'Z'))}
async function activity90(){
 try{
  await queue03
  const data=JSON.parse(await invoke04('historial_local',{}))
  pop('Actividad local',`<div class="vaultHero"><small>Este PC · Actividad privada</small><h3>METIS · ${esc(data.device.slice(0,8).toUpperCase())}</h3>
   <p>${fmt(data.count)} cambios desde el ${esc(date90(data.start))}</p>
   <details><summary>Identificador de la instalación</summary><code>${esc(data.device)}</code></details></div>
   <h3>Borradores en conflicto · ${data.drafts.length}</h3>
   ${data.drafts.map((d,i)=>`<button class="entry" data-draft90="${i}">${esc(date90(d.time))} · ${d.size} cambios pendientes de revisión</button>`).join('')||'<p class="sub">No hay borradores pendientes.</p>'}
   <h3>Últimos cambios</h3><p class="sub">Hasta 50 movimientos. El registro comienza con la instalación de esta versión. Los cambios de pantalla y las consultas no se cuentan.</p>
   ${data.entries.map(d=>`<div class="event90"><div><strong>${esc(d.kind)}</strong> · ${esc(d.op)}<small title="${esc(d.key)}">${esc(db.has(d.key)?db.get(d.key).modelo+' · '+d.key:d.key.length>40?d.key.slice(0,16)+'…':d.key)}</small></div><small>${esc(date90(d.time))}</small></div>`).join('')||'<p>Todavía no hay cambios registrados.</p>'}
   <p class="sub">El identificador, la actividad y los borradores permanecen en esta instalación y no forman parte de la copia .metis.</p>`)
  for(const btn of modal.querySelectorAll('[data-draft90]'))btn.onclick=()=>draft90(data.drafts[Number(btn.dataset.draft90)].id)
 }catch(e){alert('No se pudo consultar la actividad. '+e.message)}
}
async function draft90(propuesta){
 try{
  const rows=JSON.parse(await invoke04('leer_conflicto',{propuesta}))
  const active=index90(await readVault())
  const show=v=>v==null?'Sin registro':typeof v==='string'?v:JSON.stringify(v,null,2)
  pop('Revisar borrador',`<p>Otra ventana guardó antes. La versión guardada se conserva. Copia el texto que quieras recuperar y edita la ficha al volver a abrir METIS. Los PDF no se incluyen en el borrador.</p>
  ${rows.map((r,i)=>`<details ${i===0?'open':''}><summary>${esc(r.kind+' · '+r.op+' · '+r.key)}</summary>
  <label>Guardado en SQLite<textarea readonly>${esc(show(JSON.parse(active.get(JSON.stringify([r.kind,r.key]))||'null')))}</textarea></label>
  <label>Propuesta sin aplicar<textarea readonly>${esc(show(r.value))}</textarea></label>
  <button data-copy90="${i}">Copiar propuesta</button></details>`).join('')}
  <div class="line bar"><button onclick="activity90()">Volver</button><button class="trash72" id="discard90">Descartar borrador</button></div>`)
  for(const btn of modal.querySelectorAll('[data-copy90]'))btn.onclick=async()=>{
   const area=btn.closest('details').querySelectorAll('textarea')[1]
   try{await navigator.clipboard.writeText(area.value);btn.textContent='Copiado'}catch{area.focus();area.select();alert('Pulsa Ctrl+C para copiar la selección.')}
  }
  $('discard90').onclick=async()=>{
   if(!confirm('¿Eliminar este borrador definitivamente? Las fichas guardadas se conservarán.'))return
   try{await invoke04('descartar_conflicto',{propuesta});await activity90()}catch(e){alert(e.message)}
  }
 }catch(e){alert('No se pudo abrir el borrador. '+e.message)}
}
const cloud110=(action,key='',hash='')=>invoke04('drive110',{action,key,hash})
async function local110(nombre,total){
 if(total>134217728)throw Error('Esta prueba admite copias de hasta 128 MiB.')
 const parts=[]
 for(let offset=0;offset<total;offset+=1048576){
  const chunk=new Uint8Array(await invoke04('leer_copia_local',{nombre,total,offset}))
  need(chunk.length===Math.min(1048576,total-offset));parts.push(chunk)
 }
 return new Blob(parts)
}
async function cloudMenu110(action='status'){
 await busy(async()=>{
  const email=await cloud110(action)
  if(!email){
   pop('Google Drive',`<div class="vaultHero"><h3>Copias personales</h3><p>Conexión opcional mediante el navegador. La sesión termina al cerrar METIS o al caducar el acceso.</p></div>
   <p>Solo se gestionan copias creadas con METIS. La conexión no sube archivos ni sincroniza tu perfil.</p>
   <button class="primary" onclick="cloudMenu110('login')">Conectar con Google</button>`)
   return
  }
  pop('Google Drive',`<div class="vaultHero"><small>Sesión temporal · Copias manuales</small><h3>${esc(email)}</h3>
  <div class="line"><button onclick="cloudMenu110()">Actualizar</button><button onclick="cloudMenu110('disconnect')">Desconectar</button></div></div>
  <p>Las copias .metis se guardan sin cifrado propio en Mi unidad. Incluyen notas, averías y PDF personales. Sube solo contenido autorizado.</p>
  <details><summary>Subir una copia local</summary><div id="local110"></div></details>
  <h3>Copias en Drive</h3><div id="remote110">Consultando…</div>
  <p class="sub">Límite de esta prueba · 128 MiB por copia. Descargar crea un archivo nuevo en METIS-Copias y comprueba su contenido. Restaurar requiere una acción aparte.</p>`)
  const local=await invoke04('listar_copias',{})
  function show(el,items,verb,handler){
   el.innerHTML=items.map(([name,total,when],i)=>`<button class="entry" style="display:block;width:100%;text-align:left;overflow-wrap:anywhere" data-file110="${i}" ${total>134217728?'disabled':''}><b>${total>134217728?'Excede el límite':verb} · ${esc(bytes(total))}</b> · ${esc(stamp(when))}<small>${esc(name)}</small></button>`).join('')||'<p>Sin copias disponibles.</p>'
   for(const b of el.querySelectorAll('[data-file110]'))b.onclick=()=>handler(+b.dataset.file110)
  }
  show($('local110'),local.map(([n,s,t])=>[n,s,t*1000]),'Subir',async i=>{
   const [name,size]=local[i]
   let ok=false
   await busy(async()=>{
    const file=await local110(name,size)
    const r=await inspect041(file)
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')
    if(!confirm('¿Subir '+name+' a Mi unidad de '+email+'?\nIncluye '+r.cases+' averías, '+r.notes+' notas y '+r.pdfs+' PDF. Archivo sin cifrado propio. Confirma que tienes autorización.'))return
    await cloud110('upload',name,hash);ok=true
   })
   if(ok){alert('Subida verificada por SHA-256.');await cloudMenu110()}
  })
  const box=$('remote110')
  let remote
  try{remote=await cloud110('list')}catch(e){box.textContent=e.message;return}
  show(box,remote.map(x=>[x.name,Number(x.size),Date.parse(x.createdTime)]),'Descargar',async i=>{
   const x=remote[i];let name
   await busy(async()=>{name=await cloud110('download',x.id,x.sha256Checksum)})
   if(name)await verify90(name,()=>local110(name,Number(x.size)))
  })
 },action==='login'?'Autoriza METIS en el navegador. Tiempo máximo de espera para volver · 2 min.':'Consultando Google Drive…')
}

async function preview041(){
 try{
  const list=await invoke04('listar_copias',{})
  pop('Comprobar copia',`<h3>METIS-Copias</h3><p class="sub">Ordenadas por última modificación. La comprobación no modifica tu biblioteca.</p>
  <div class="line bar"><button onclick="modal.close();external90()">Otra carpeta</button><button onclick="abrirCopias031()">Abrir carpeta</button></div>
  ${list.map(([name,total,time],i)=>`<button class="entry" style="display:block;width:100%;text-align:left;overflow-wrap:anywhere" data-back90="${i}"><strong>${esc(stamp(time*1000))} · ${esc(bytes(total))}</strong><small>${esc(name)}</small></button>`).join('')||'<p>No se encontraron copias en esta carpeta.</p>'}`)
  for(const btn of modal.querySelectorAll('[data-back90]'))btn.onclick=()=>{
   const [nombre,total]=list[Number(btn.dataset.back90)]
   verify90(nombre,async()=>{
    const parts=[]
    for(let offset=0;offset<total;offset+=1048576){
     const chunk=new Uint8Array(await invoke04('leer_copia_local',{nombre,total,offset}))
     need(chunk.length===Math.min(1048576,total-offset));parts.push(chunk)
    }
    return new Blob(parts)
   })
  }
 }catch(e){alert('No se pudo listar METIS-Copias. Selecciona la copia manualmente.');external90()}
}
function external90(){
 const input=document.createElement('input')
 input.type='file';input.accept='.metis'
 input.onchange=()=>{const f=input.files[0];if(f)verify90(f.name,()=>f)}
 input.click()
}
async function verify90(name,get){
 let r
 await busy(async()=>{r=await inspect041(await get())})
 if(!r)return
 pop('Copia comprobada',`<p style="overflow-wrap:anywhere"><b>${esc(name)}</b></p>
  <p>Versión ${esc(r.version)} · ${esc(stamp(r.created))}</p>
  <p>Averías (incluida la papelera) · ${r.cases}<br>Favoritos · ${r.fav}<br>Notas · ${r.notes}<br>Cambios de catálogo · ${r.changes}<br>PDF verificados · ${r.pdfs} (en papelera · ${r.trash})</p>
  <p>El perfil y los PDF han pasado la comprobación de lectura. Tu biblioteca sigue intacta.</p>`)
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
if(profile&&!full&&(st.catalog80?.length||next.catalog80?.length))throw Error('Con cambios de catálogo, utiliza una copia completa .metis para restaurar el perfil.')
let rows=docs?await verifiedRows(docs,!full,catalogMap80(next.catalog80)):[]
const existing=new Set(documentsLocal.map(d=>d.hash))
let incoming=full?rows:rows.filter(d=>!existing.has(d.hash))
let summary=full?'Se sustituirán todos los datos y PDF personales de este equipo.':(profile?'Se sustituirán los datos personales. ':'Se mantienen los datos personales. ')+'Se conservan los PDF locales y se omiten '+(rows.length-incoming.length)+' duplicados.'
await queue03;checkRevision74(await readVault())
summary+='\nEsta operación solo afecta a los datos locales de METIS Desktop. El catálogo base se conserva. Al restaurar el perfil se sustituyen también las altas y correcciones personales.'+(incomplete?'\n'+incomplete+' cierres sin comprobaciones pasarán a pendientes.':'')
if(!confirm(summary+'\n'+next.cases.filter(c=>!c.deletedAt).length+' averías · '+next.cases.filter(c=>c.deletedAt).length+' en papelera · '+next.fav.length+' favoritos · '+Object.keys(next.notes).length+' notas · '+incoming.length+' PDF en la copia para importar.\nGuarda antes una copia de lo actual. ¿Continuar?'))return
let info=full?{id:full.info.id,backup:full.created,changed:full.created}:{...vaultInfo,changed:Date.now()}

await writeVault(next,info,incoming,!!full)
st=next;vaultInfo=info;localOK=true;install80(next.catalog80);await loadDocs();theme(false);storageLine();go(5);msg('Biblioteca restaurada')
});input.click()
}

function catalogMap80(rows=[]){
 need(Array.isArray(rows))
 const all=new Map(typeof base80==='undefined'?db:base80),ids=new Set()
 for(const r of rows){
  need(r&&typeof r.id==='string'&&!ids.has(r.id));ids.add(r.id)
  const origin=all.get(r.id)
  need(origin||/^LOC-[a-f0-9]{12}$/.test(r.id))
  need(fields80.every(k=>typeof r[k]==='string'&&r[k].trim().length>0&&r[k].length<=200&&!/[\x00-\x1f]/.test(r[k])))
  need(norm(r.marca)&&norm(r.modelo)&&areas.includes(r.grupo)&&types.includes(r.tipo)&&(!origin||origin.grupo===r.grupo))
  const fields=Object.fromEntries(fields80.map(k=>[k,r[k]]))
  all.set(r.id,{...(origin||{id:r.id,denominaciones:[r.kind],originalMarca:r.marca,revision:[],origen_v01:[]}),...fields,displayModel:r.modelo,marcaVisible:r.marca,nombreVisible:r.kind,local80:true,str:norm([r.id,...Object.values(fields)])})
 }
 return all
}
function validateState(a){
const db=catalogMap80(a.catalog80)
if(!Array.isArray(a.fav)||new Set(a.fav).size!==a.fav.length)throw Error('Lista de favoritos inválida o duplicada. No se puede importar.')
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
for(const c of a.cases)if(c.case70!==undefined){
 need(c.case70===true&&['errorCode','hypothesis','cause','parts','action','manualLabel','manualHash','pdfPage','legacyChecks'].every(k=>typeof c[k]==='string'))
 need(!c.manualHash||/^[a-f0-9]{64}$/.test(c.manualHash))
 need(!c.pdfPage||c.manualHash&&/^[1-9][0-9]{0,5}$/.test(c.pdfPage))
}
a=cleanCases74(a)
let {archive,links,fav,cases,notes,dark,cards,order,recent,refs}=a
need(a.lastCase===undefined||Number.isSafeInteger(a.lastCase)&&a.lastCase>=0)
let t=a.tecInfo
if(t)need(docTypes.includes(t.type)&&docStates.includes(t.status)&&[t.title,t.scope,t.ref].every(v=>typeof v==='string'))
const docStars=a.docStars??[]
need(Array.isArray(docStars)&&docStars.every(h=>typeof h==='string'&&/^[a-f0-9]{64}$/.test(h)))
return {catalog80:a.catalog80||[],docStars,archive,links,fav,cases,notes,dark,cards,order,recent,refs,lastCase:a.lastCase||0,tecInfo:t?{title:t.title,ref:t.ref,scope:t.scope,type:t.type,status:t.status,meta:getMeta61(t.meta)}:null}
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
draw();$('glass').innerHTML=ico('Search',21);$('newcase').innerHTML=ico('Plus')+'Nueva avería';q.oninput=()=>section===2?library06.search():resetPage();document.body.inert=true;initDocs().then(()=>{vaultReady=true;document.body.inert=false;theme(false);storageLine();go(6)}).catch(()=>{
 document.body.inert=false
 const main=document.createElement('main'),h=document.createElement('h2'),p=document.createElement('p')
 h.textContent='METIS Desktop · Revisión local necesaria'
 p.textContent=docError+' Cierra las demás ventanas y reinicia. Si persiste, conserva los archivos y comunica el error.'
 main.append(h,p);document.body.replaceChildren(main)
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&!e.composedPath()[0].matches("input,textarea,select")&&section!==5){e.preventDefault();q.focus()}})
