// Biblioteca local de METIS Desktop
const library06=(()=>{
let view=0,mode='all',group=[],heading='',trail=[],open=new Set(),history=new Set(),recent=[],kind='',life='',status='',versions=false,fields=Array(7).fill(''),by=0,ascending=true,pg=0,menu=false
const quick=[['all','library','Toda la biblioteca'],['fav','star','Favoritos'],['recent','clock-3','Últimos consultados'],['new','calendar-plus','Últimos añadidos'],['pending','circle-dashed','Pendientes de verificar'],['offline','hard-drive','Sin conexión'],['loose','unlink','Sin vincular'],['trash','trash-2','Papelera']]
const icons=['wrench','book-open','boxes','megaphone','files','clipboard-check','files'],colors=['var(--blue)','var(--green)','#bb96fe','var(--gold)','var(--red)','var(--gold)','var(--sub)']
const headers=['Tipo de equipo','Marca','Modelo','Documento','Rev.','Idioma','Vigencia']
const I=n=>'<svg class="i" aria-hidden="true"><use href="#i-'+n+'"/></svg>'
const B=(a,t,c='',tip='')=>'<button type="button" class="'+c+'" data-a="'+a+'" '+(tip?'title="'+esc(tip)+'" aria-label="'+esc(tip)+'"':'')+'>'+t+'</button>'
const count=(n,a,b)=>n+' '+(n===1?a:b)
const eq=d=>[...new Set(d.eq.map(canonical77))].map(id=>db.get(id))
const val=(x,k)=>String(x[k]||'Sin especificar')
const join=(d,k)=>[...new Set(eq(d).map(x=>val(x,k)))].join(' / ')||'Sin vincular'
const rev=d=>d.meta?.rev||'v'+d.revision+' local'
let cached=null
const cmp=new Intl.Collator('es',{numeric:true,sensitivity:'base'}).compare
function build06(docs){
 const active=[],sets=new Map(),index=new Map(),trees=[new Map(),new Map()],terms=new Map(),columns=new Map(),positions=new Map()
 for(const d of docs){
  if(!sets.has(d.series))sets.set(d.series,[])
  sets.get(d.series).push(d)
  const xs=eq(d)
  const values=[...['kind','marca','modelo'].map(k=>[...new Set(xs.map(x=>val(x,k)))].join(' / ')||'Sin vincular'),d.type+' · '+d.title,rev(d),d.meta?.lang||'—',lifeOf05(d)]
  columns.set(d,values)
  terms.set(d,norm([values,meta61(d),d.ref,d.scope,d.status,d.eq,d.eq.map(eqName)]))
  if(d.deletedAt)continue
  positions.set(d,active.length);active.push(d)
  for(const x of xs){
   const kind=val(x,'kind'),brand=val(x,'marca')
   for(const [tree,a,b] of [[trees[0],kind,brand],[trees[1],brand,kind]]){
    if(!tree.has(a))tree.set(a,new Map())
    const m=tree.get(a);if(!m.has(b))m.set(b,new Set());m.get(b).add(x.id)
   }
   if(!index.has(x.id))index.set(x.id,new Set())
   index.get(x.id).add(d.series)
  }
 }
 return {docs,active,sets,index,trees,terms,columns,positions}
}
function invalidate(){cached=null}
const art="<svg class=\"art\" viewBox=\"0 0 360 160\" preserveAspectRatio=\"xMaxYMid meet\"><defs><pattern id=\"gridart\" width=\"18\" height=\"18\" patternUnits=\"userSpaceOnUse\"><path d=\"M18 0H0V18\" fill=\"none\" stroke=\"#bfdcff\" opacity=\".19\"/></pattern><linearGradient id=\"l\"><stop stop-color=\"#418bee\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#84dbff\"/></linearGradient></defs><rect x=\"26\" width=\"334\" height=\"160\" fill=\"url(#gridart)\"/><path d=\"M0 89H56q8-11 16 0h12l6 8 10-44 10 69 8-33h14q13-28 25 0h170\" fill=\"none\" stroke=\"url(#l)\" stroke-width=\"2.5\"/></svg>"
const styles="*{box-sizing:border-box}#lib{--bg:#0e1522;--panel:#182235;--soft:#1d2b42;--line:#2c3a52;--ink:#f3f6fe;--sub:#afbed5;--blue:#94baff;--selected:#203e70;--green:#57e4bf;--gold:#ffcb6e;--red:#ffa0a1;--shadow:#030a1844;color-scheme:dark;margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 \"Segoe UI\",Arial,sans-serif}\n#lib.day{--bg:#eff4fa;--panel:white;--soft:#f4f7fc;--line:#d6e0ed;--ink:#14213a;--sub:#4c607a;--blue:#2157bb;--selected:#e0ebff;--green:#00765c;--gold:#935901;--red:#bd3238;--shadow:#4356700a;color-scheme:light}\nbutton,input,select{font:inherit;color:inherit}button,select{cursor:pointer}button{background:none;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:550;border-radius:8px}button:hover,summary:hover{color:var(--blue)}:focus-visible{outline:2px solid #6faaff;outline-offset:2px}svg.i{width:18px;height:18px;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}\n.wrap{width:min(1360px,94%);margin:auto}header{background:var(--panel);border-bottom:1px solid var(--line)}.row,.top,.heading,.tabs,.bar,.path,.strip,.entry,.file,.rev{display:flex;align-items:center;gap:12px}.top{height:68px}.logo{width:45px;height:42px;object-fit:contain;background:white;border-radius:8px}.word{font:700 23px Georgia}.crumb{margin-left:10px;border-left:1px solid var(--line);padding-left:22px;color:var(--sub)}.grow{flex:1;min-width:0}.demo,.pill,.tiny,.state{font-size:12px;font-weight:550;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.demo,.pill{padding:5px 10px;border-radius:7px;color:var(--blue);background:var(--selected)}.icon{width:35px;height:35px;flex:none;color:var(--sub)}.icon:hover,.side:hover,.tree button:hover{background:var(--soft)}.heading{margin:29px 0 23px;justify-content:space-between}h1,h2,h3,p{margin:0}h1{font-size:clamp(24px,2.4vw,32px);letter-spacing:-1px}h2{font-size:23px;letter-spacing:-.6px}h3{font-size:16px}.sub,small,.tiny{color:var(--sub)}small{font-size:12px}.search{display:flex;align-items:center;border:1px solid #435877;border-radius:11px;background:var(--panel);gap:10px;color:var(--sub);padding:0 12px;width:min(51%,620px);height:48px}.search:focus-within{border-color:var(--blue);box-shadow:0 0 0 3px #548bfe30}.search input{color:var(--ink);min-width:0;width:100%;border:0;background:none;outline:none}.search input::placeholder{color:var(--sub)}kbd{border:1px solid var(--line);padding:2px 7px;border-radius:5px}\n.tabs{gap:26px;border-bottom:1px solid var(--line);margin-bottom:20px}.tabs button{border-radius:0;color:var(--sub);padding:12px 3px 15px;border-bottom:3px solid transparent;white-space:nowrap}.tabs .on{border-color:#639aff;color:var(--blue)}.layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:22px;align-items:start}.panel,dialog{background:var(--panel);border-radius:14px;border:1px solid var(--line);overflow:hidden;box-shadow:0 4px 16px var(--shadow)}\naside{padding:15px 10px}.label{font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:1.3px;color:var(--sub);margin:4px 11px 9px}.side,.tree button{justify-content:flex-start;width:100%;text-align:left;padding:9px 10px;font-size:13px;font-weight:500;gap:9px}.tree button{padding-block:10px}.tree .i:first-child{width:14px}.side span,.tree span{margin-left:auto;font-size:12px;color:var(--sub);font-variant-numeric:tabular-nums}.side.active,.tree button.active{background:var(--selected);color:var(--blue);font-weight:650}.tree .kids{border-left:1px solid var(--line);margin-left:17px;padding-left:7px}.kids .kids button{font-size:12px}.kids .kids button:before{content:'';border-radius:50%;width:5px;height:5px;background:currentColor}.side svg{color:var(--sub)}hr{border:none;border-top:1px solid var(--line);margin:14px 0}\n.hero{border:1px solid #36568b;border-radius:14px;background:linear-gradient(112deg,#183261,#1c4288 65%,#2355ae);color:white;position:relative;overflow:hidden;padding:22px 26px;min-height:152px;display:flex;flex-direction:column;justify-content:center;gap:8px}.hero>*{position:relative}.hero .art{position:absolute;height:100%;right:0;top:0;width:42%;pointer-events:none}.hero h2{font-size:26px;letter-spacing:-.6px}.hero h2,.path{max-width:71%}.path{color:#d1e4ff;gap:6px;font-size:12px;flex-wrap:wrap}.path svg.i{width:14px}.path button:hover{color:white;text-decoration:underline}.strip{color:#daebff;font-size:13px;gap:18px;flex-wrap:wrap}.strip span{display:inline-flex;align-items:center;gap:6px}.strip .i{width:16px}\n.bar{margin:18px 0;gap:9px;flex-wrap:wrap}.bar h3{margin-right:auto}.btn,select{font-size:13px;font-weight:550;background:var(--panel);padding:9px 12px;border:1px solid var(--line);border-radius:8px}.btn:hover,select:hover{border-color:var(--blue)}.primary{background:#2b62db;color:white;border:1px solid #4777e4}.primary:hover{color:white;background:#2355c2}.primary .i{width:16px}.entry{padding:17px 18px;gap:13px}.entry+.entry,.pair+.pair{border-top:1px solid var(--line)}.badge{width:42px;height:48px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,currentColor 12%,transparent);border-radius:10px}.badge svg{width:23px;height:23px}.file{gap:6px;flex-wrap:wrap}.name{font-weight:660;text-align:left;font-size:15px}.meta{color:var(--sub);font-size:12px;margin:4px 0;overflow-wrap:anywhere}.state{padding:3px 8px;border-radius:6px;background:color-mix(in srgb,currentColor 10%,transparent);font-size:11px}.state:before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor}.tiny .i{width:14px;height:14px}.toggle{font-size:12px;color:var(--blue);margin-left:10px}.toggle .i{width:14px}.history{padding:0 18px 12px 73px}.rev{background:var(--soft);border:1px solid var(--line);border-radius:9px;font-size:13px;padding:12px;margin:5px 0;flex-wrap:wrap}.starred,.starred .i{color:var(--gold);fill:currentColor}.foot{padding:16px 0 25px;display:flex;align-items:center;gap:7px;color:var(--sub);font-size:12px}.foot svg{width:15px}.empty{text-align:center;padding:38px 12px}.empty p{margin:9px 0 16px}.tablewrap{overflow:auto}table{border-collapse:collapse;width:100%;font-size:13px;white-space:nowrap}th,td{text-align:left;padding:12px;border-bottom:1px solid var(--line)}th{background:var(--soft);color:var(--sub);font-size:12px}th .i{width:13px}th input{width:100%;min-width:68px;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:7px}td .name{font-size:13px;color:var(--blue)}tr:hover{background:var(--soft)}.wide{display:block}.wide aside{display:none}\ndialog{color:var(--ink);width:min(590px,94vw);padding:23px;max-height:90dvh;overflow:auto}dialog::backdrop{background:#050d1cbb;backdrop-filter:blur(3px)}dialog .row h2{flex:1;font-size:20px}dialog p{margin:12px 0}.spec{display:grid;grid-template-columns:40% 1fr;gap:10px;font-size:13px;margin:18px 0;overflow-wrap:anywhere}.spec div:nth-child(odd){color:var(--sub)}.sheet{background:white;color:#1c3654;border-radius:6px;overflow:hidden;padding:24px;margin-top:18px;min-height:380px}.sheet h2{background:#18335e;color:white;padding:28px 22px;margin:-24px -24px 24px}.sheet p{font-size:13px}.sheet b{color:#a1500d}.mobile{display:none}.split{justify-content:space-between;flex-wrap:wrap}.rev .btn{padding:6px 10px}iframe{width:100%;height:68vh;border:0;margin-top:14px}dialog.reader{width:min(930px,95vw)}\n@media(max-width:1050px){.layout{grid-template-columns:240px minmax(0,1fr);gap:12px}.wide{display:block}.entry{gap:7px;padding:15px 10px}.tree button,.side{font-size:12px;gap:5px}.hero .art{width:35%}.entry .primary .i{display:none}.toggle{margin-left:0}.entry .tiny{margin-right:8px}.hero h2{font-size:22px}.tabs{gap:17px}}\n@media(max-width:820px){.layout{display:block}.mobile{display:inline-flex}aside{display:none;margin-bottom:12px}aside.visible{display:block}.crumb,kbd{display:none}.heading{align-items:stretch;flex-direction:column;margin:17px 0 8px}.search{width:100%}.tabs{overflow:auto;gap:16px;margin-bottom:12px}.tabs button{font-size:13px}.tabs .i{display:none}.top{gap:8px;height:58px}.demo{font-size:10px}.logo{width:37px;height:35px}.word{font-size:19px}.hero{padding:16px;min-height:130px}.hero h2,.path{max-width:100%}.hero .art{opacity:.14;width:60%}.bar{margin:12px 0}.bar h3{font-size:14px}.bar select{max-width:48%}.history{padding-left:12px}.strip{font-size:12px;gap:10px}.heading p{font-size:12px}}\n@media(max-width:540px){.entry{flex-wrap:wrap;padding:14px}.entry .grow{min-width:calc(100% - 60px)}.entry .primary{margin-left:auto}.bar h3{width:100%}.entry .icon{height:32px}.top .demo{padding:4px}.tiny,.toggle{font-size:11px}.hero h2{font-size:20px}.tabs button{font-size:12px}.tabs{gap:11px}.search{font-size:12px}.bar select{padding:8px 5px;font-size:12px}.entry .name{font-size:14px}.rev{gap:7px}.spec{font-size:12px}.foot{align-items:flex-start}.sheet{padding:16px}.sheet h2{margin:-16px -16px 16px}.row{flex-wrap:wrap}.entry .icon.starred{margin:0}.wide .mobile{display:none}}\n\n#lib{font-size:14px}.tabs{gap:14px;flex-wrap:wrap}.tabs button.add{color:white;background:#295dd3;padding:9px 14px;border:0;border-radius:8px}.layout{grid-template-columns:270px minmax(0,1fr);gap:16px}.treeText{font-weight:inherit;overflow-wrap:anywhere;min-width:0}.content{min-width:0}.tree{max-height:520px;overflow:auto}.bar select{max-width:185px}.meta,.name,.hero h2,.path{overflow-wrap:anywhere}.name{text-align:left}.hero{min-height:130px}.hero h2{font-size:23px}.entry .tiny{white-space:normal}.entry{padding:15px 13px}.entry .grow{min-width:0}.file{gap:8px}.entry .primary{white-space:nowrap}td{min-width:115px;max-width:340px;overflow-wrap:anywhere;white-space:normal}.name{white-space:normal}.rev .grow{min-width:145px}.tablewrap input{width:100%}.tabs{padding-bottom:4px}.bar{gap:6px}.btn,select{font-size:13px}.history{padding-left:16px}\n@media(max-width:820px){.layout{display:block}.tabs{gap:10px;justify-content:flex-start}.tabs .grow{display:none}.tabs button{padding:7px 3px}.tree{max-height:none}.hero h2{max-width:100%}.bar select{max-width:46%}}\n@media(max-width:540px){.entry .grow{min-width:calc(100% - 60px)}.tabs button{font-size:12px}.tabs{gap:6px}.bar select{max-width:100%}.hero h2{font-size:19px}}\n"
const symbols="<symbol id=\"i-wrench\" viewBox=\"0 0 24 24\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />\n</symbol><symbol id=\"i-book-open\" viewBox=\"0 0 24 24\"><path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />\n</symbol><symbol id=\"i-clipboard-check\" viewBox=\"0 0 24 24\"><rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" />\n  <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" />\n  <path d=\"m9 14 2 2 4-4\" />\n</symbol><symbol id=\"i-megaphone\" viewBox=\"0 0 24 24\"><path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" />\n  <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" />\n  <path d=\"M8 6v8\" />\n</symbol><symbol id=\"i-boxes\" viewBox=\"0 0 24 24\"><path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\" />\n  <path d=\"m7 16.5-4.74-2.85\" />\n  <path d=\"m7 16.5 5-3\" />\n  <path d=\"M7 16.5v5.17\" />\n  <path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\" />\n  <path d=\"m17 16.5-5-3\" />\n  <path d=\"m17 16.5 4.74-2.85\" />\n  <path d=\"M17 16.5v5.17\" />\n  <path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\" />\n  <path d=\"M12 8 7.26 5.15\" />\n  <path d=\"m12 8 4.74-2.85\" />\n  <path d=\"M12 13.5V8\" />\n</symbol><symbol id=\"i-library\" viewBox=\"0 0 24 24\"><path d=\"m16 6 4 14\" />\n  <path d=\"M12 6v14\" />\n  <path d=\"M8 8v12\" />\n  <path d=\"M4 4v16\" />\n</symbol><symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />\n</symbol><symbol id=\"i-clock-3\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 6v6h4\" />\n</symbol><symbol id=\"i-calendar-plus\" viewBox=\"0 0 24 24\"><path d=\"M16 18h6\" />\n  <path d=\"M16 2v3\" />\n  <path d=\"M19 15v6\" />\n  <path d=\"M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M8 2v3\" />\n</symbol><symbol id=\"i-circle-dashed\" viewBox=\"0 0 24 24\"><path d=\"M10.1 2.182a10 10 0 0 1 3.8 0\" />\n  <path d=\"M13.9 21.818a10 10 0 0 1-3.8 0\" />\n  <path d=\"M17.609 3.721a10 10 0 0 1 2.69 2.7\" />\n  <path d=\"M2.182 13.9a10 10 0 0 1 0-3.8\" />\n  <path d=\"M20.279 17.609a10 10 0 0 1-2.7 2.69\" />\n  <path d=\"M21.818 10.1a10 10 0 0 1 0 3.8\" />\n  <path d=\"M3.721 6.391a10 10 0 0 1 2.7-2.69\" />\n  <path d=\"M6.391 20.279a10 10 0 0 1-2.69-2.7\" />\n</symbol><symbol id=\"i-hard-drive\" viewBox=\"0 0 24 24\"><path d=\"M10 16h.01\" />\n  <path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" />\n  <path d=\"M21.946 12.013H2.054\" />\n  <path d=\"M6 16h.01\" />\n</symbol><symbol id=\"i-unlink\" viewBox=\"0 0 24 24\"><path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" />\n  <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" />\n  <path d=\"M17 20v2\" />\n  <path d=\"M2 7h2\" />\n  <path d=\"M20 17h2\" />\n  <path d=\"M7 2v2\" />\n</symbol><symbol id=\"i-trash-2\" viewBox=\"0 0 24 24\"><path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />\n</symbol><symbol id=\"i-chevron-down\" viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\" />\n</symbol><symbol id=\"i-chevron-right\" viewBox=\"0 0 24 24\"><path d=\"m9 18 6-6-6-6\" />\n</symbol><symbol id=\"i-factory\" viewBox=\"0 0 24 24\"><path d=\"M12 16h.01\" />\n  <path d=\"M16 16h.01\" />\n  <path d=\"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z\" />\n  <path d=\"M8 16h.01\" />\n</symbol><symbol id=\"i-heart-pulse\" viewBox=\"0 0 24 24\"><path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />\n  <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />\n</symbol><symbol id=\"i-monitor\" viewBox=\"0 0 24 24\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n</symbol><symbol id=\"i-droplet\" viewBox=\"0 0 24 24\"><path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />\n</symbol><symbol id=\"i-activity\" viewBox=\"0 0 24 24\"><path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />\n</symbol><symbol id=\"i-syringe\" viewBox=\"0 0 24 24\"><path d=\"m18 2 4 4\" />\n  <path d=\"m17 7 3-3\" />\n  <path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\" />\n  <path d=\"m9 11 4 4\" />\n  <path d=\"m5 19-3 3\" />\n  <path d=\"m14 4 6 6\" />\n</symbol><symbol id=\"i-layers\" viewBox=\"0 0 24 24\"><path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />\n</symbol><symbol id=\"i-table-2\" viewBox=\"0 0 24 24\"><path d=\"M3 9h18\" />\n  <path d=\"M9 3v18\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n</symbol><symbol id=\"i-scan-line\" viewBox=\"0 0 24 24\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\" />\n  <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" />\n  <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" />\n  <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />\n  <path d=\"M7 12h10\" />\n</symbol><symbol id=\"i-files\" viewBox=\"0 0 24 24\"><path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\" />\n  <path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\" />\n  <path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\" />\n</symbol><symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />\n</symbol><symbol id=\"i-history\" viewBox=\"0 0 24 24\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />\n  <path d=\"M12 7v5l4 2\" />\n</symbol><symbol id=\"i-rotate-ccw\" viewBox=\"0 0 24 24\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />\n</symbol><symbol id=\"i-info\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />\n</symbol><symbol id=\"i-moon\" viewBox=\"0 0 24 24\"><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />\n</symbol><symbol id=\"i-sun\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M12 2v2\" />\n  <path d=\"M12 20v2\" />\n  <path d=\"m4.93 4.93 1.41 1.41\" />\n  <path d=\"m17.66 17.66 1.41 1.41\" />\n  <path d=\"M2 12h2\" />\n  <path d=\"M20 12h2\" />\n  <path d=\"m6.34 17.66-1.41 1.41\" />\n  <path d=\"m19.07 4.93-1.41 1.41\" />\n</symbol><symbol id=\"i-circle-help\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" />\n  <path d=\"M12 17h.01\" />\n</symbol><symbol id=\"i-search\" viewBox=\"0 0 24 24\"><path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</symbol><symbol id=\"i-file-text\" viewBox=\"0 0 24 24\"><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />\n</symbol><symbol id=\"i-circle-check\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16 9-5.5 5.5L8 12\" />\n</symbol><symbol id=\"i-chevron-up\" viewBox=\"0 0 24 24\"><path d=\"m18 15-6-6-6 6\" />\n</symbol><symbol id=\"i-arrow-up\" viewBox=\"0 0 24 24\"><path d=\"m5 12 7-7 7 7\" />\n  <path d=\"M12 19V5\" />\n</symbol><symbol id=\"i-arrow-down\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14\" />\n  <path d=\"m19 12-7 7-7-7\" />\n</symbol><symbol id=\"i-arrow-up-down\" viewBox=\"0 0 24 24\"><path d=\"m21 16-4 4-4-4\" />\n  <path d=\"M17 20V4\" />\n  <path d=\"m3 8 4-4 4 4\" />\n  <path d=\"M7 4v16\" />\n</symbol><symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />\n</symbol><symbol id=\"i-arrow-up-right\" viewBox=\"0 0 24 24\"><path d=\"M7 7h10v10\" />\n  <path d=\"M7 17 17 7\" />\n</symbol><symbol id=\"i-arrow-left\" viewBox=\"0 0 24 24\"><path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</symbol>"
function clear(){kind=life=status='';fields.fill('');versions=false;history.clear();pg=0}
function reset(){clear();mode='all';group=[];trail=[];heading='';menu=false}
function search(){reset();show()}
function seen(hash){recent=[hash,...recent.filter(h=>h!==hash)].slice(0,20)}
function show(){
const host=$('results')
host.innerHTML='<div id="library06"></div><div style="margin-top:16px" id="sources06"></div>'
const root=$('library06').attachShadow({mode:'open'})
root.innerHTML='<style>'+styles+'</style><svg style="display:none">'+symbols+'</svg><div id="lib" class="'+(st.dark?'':'day')+'"><nav class="tabs"></nav><div class="layout"><aside class="panel"></aside><section class="content"></section></div></div>'
const el=s=>root.querySelector(s)
if(cached?.docs!==documentsLocal)cached=build06(documentsLocal)
const {active,sets,index,trees,terms,columns,positions}=cached
const tree=trees[view===1?1:0],actions=[],cells=d=>columns.get(d)
const stars=new Set(st.docStars||[]),starSeries=new Set(documentsLocal.filter(d=>stars.has(d.hash)).map(d=>d.series))
const fav=d=>starSeries.has(d.series)
const newIds=new Set(active.slice(-10).map(d=>d.hash))
const groupSet=new Set(group)
function applies(d,k){
 if(k==='trash')return !!d.deletedAt
 if(d.deletedAt)return false
 switch(k){case 'fav':return fav(d);case 'pending':return d.status===docStates[0];case 'loose':return !d.eq.length;case 'recent':return recent.includes(d.hash);case 'new':return newIds.has(d.hash);case 'group':return d.eq.some(x=>groupSet.has(canonical77(x)));default:return true}
}
const total=rows=>new Set(rows.map(d=>d.series)).size

function node(ids,path,child,label,icon){
 const key=JSON.stringify(path),i=actions.push({ids,path,key,child})-1
 const n=new Set(ids.flatMap(x=>[...index.get(x)])).size
 return B('tree:'+i,(child?I(open.has(key)?'chevron-down':'chevron-right'):'')+(icon?I(icon):'')+'<b class="treeText">'+esc(label)+'</b><span>'+n+'</span>',mode==='group'&&JSON.stringify(trail)===key?'active':'',label)
}
function branches(){
 let html=''
 for(const a of [...tree.keys()].sort(cmp)){
 const m=tree.get(a),ids=[...m.values()].flatMap(x=>[...x])
 html+=node(ids,[a],true,a,view?'factory':norm(a).includes('desfi')?'heart-pulse':'layers')
 if(!open.has(JSON.stringify([a])))continue
 html+='<div class="kids">'
 for(const b of [...m.keys()].sort(cmp)){
 const keys=[...m.get(b)].sort((x,y)=>cmp(db.get(x).modelo,db.get(y).modelo))
 html+=node(keys,[a,b],true,b)
 if(open.has(JSON.stringify([a,b])))html+='<div class="kids">'+keys.map(id=>node([id],[a,b,id],false,db.get(id).modelo)).join('')+'</div>'
 }html+='</div>'
 }return html||'<small>Vincula un PDF a un modelo para verlo aquí.</small>'
}
el('nav').innerHTML=['Por equipos','Por fabricante','Todos los documentos'].map((x,i)=>B('view:'+i,I(['layers','factory','table-2'][i])+x,view===i?'on':'')).join('')+'<div class="grow"></div>'+B('backup',I('hard-drive')+'Copias')+B('add','+ Añadir PDF','add')
el('.layout').classList.toggle('wide',view===2)
el('aside').classList.toggle('visible',menu)
el('aside').innerHTML='<div class="label">Accesos rápidos</div>'+quick.map(([k,ic,t])=>B('quick:'+k,I(ic)+t+'<span>'+total(documentsLocal.filter(d=>applies(d,k)))+'</span>',mode===k?'side active':'side')).join('')+'<hr><div class="label">'+(view?'Fabricantes':'Tipos de equipo')+'</div><div class="tree">'+branches()+'</div>'
const title=mode==='group'?heading:q.value.trim()?'Resultados de búsqueda':quick.find(x=>x[0]===mode)[2]
const opt=(k,a,label,v)=>'<select id="'+k+'" aria-label="'+label+'"><option value="">'+label+'</option>'+a.map(t=>'<option '+(t===v?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'
const tokens=q.value.trim().split(/\s+/).map(norm).filter(Boolean)
const dataSet=documentsLocal.filter(d=>applies(d,mode)&&tokens.every(token=>terms.get(d).includes(token)))
const path=mode==='group'?trail.slice(0,-1).map(esc).join(I('chevron-right')):''
el('.content').innerHTML='<div class="hero">'+art+'<div class="path">'+B('quick:all','Biblioteca')+(path?I('chevron-right')+path:'')+'</div><h2>'+esc(title)+'</h2><div class="strip">'+(trail.length===3&&mode==='group'?esc(group[0]):'')+'<span>'+I('files')+count(total(dataSet),'documento','documentos')+'</span><span>'+I('hard-drive')+dataSet.length+' PDF privados locales</span></div></div><div class="bar">'+B('menu',I('menu')+'Explorar','btn mobile')+opt('kind',docTypes,'Todos los tipos',kind)+opt('life',life05,'Vigencia',life)+opt('status',docStates,'Verificación',status)+B('versions',I('history')+(versions?'Agrupar':'Ver revisiones'),'btn')+B('reset',I('rotate-ccw'),'icon','Limpiar filtros')+'</div><div id="items"></div>'
const badge=d=>'<span class="state" style="color:var(--'+['sub','green','blue','gold'][life05.indexOf(lifeOf05(d))]+')">'+esc(lifeOf05(d))+'</span>'
const read=d=>B('read:'+d.hash,I('file-text')+'Abrir PDF','btn primary')
const info=d=>B('info:'+d.hash,I('chevron-right'),'icon','Ver ficha y gestionar')
function entry(d){
 const g=sets.get(d.series).slice().sort((x,y)=>y.revision-x.revision),i=docTypes.indexOf(d.type),expanded=history.has(d.hash)
 const name=d.title===d.type?d.title:d.type+' · '+d.title
 return '<div class="pair"><div class="entry"><div class="badge" style="color:'+colors[i]+'">'+I(icons[i])+'</div><div class="grow"><div class="file">'+B('info:'+d.hash,esc(name),'name')+badge(d)+'</div><div class="meta">'+esc([join(d,'modelo'),d.ref,'Rev. '+rev(d),d.meta?.date,d.meta?.lang,bytes(d.size)].filter(Boolean).join(' · '))+'</div><span class="tiny" style="color:'+(d.status===docStates[0]?'var(--gold)':'var(--sub)')+'">'+I(d.status===docStates[0]?'circle-dashed':'circle-check')+esc(d.status)+'</span>'+(g.length>1?B('history:'+d.hash,I('history')+g.length+' revisiones '+I(expanded?'chevron-up':'chevron-down'),'toggle'):'')+'</div>'+B('star:'+d.hash,I('star'),'icon '+(fav(d)?'starred':''),fav(d)?'Quitar de favoritos':'Añadir a favoritos')+read(d)+info(d)+'</div>'+(expanded?'<div class="history">'+g.map(x=>'<div class="rev"><div class="grow"><b>Rev. '+esc(rev(x))+'</b><div class="meta">'+esc([x.meta?.date,x.meta?.serial&&'Series '+x.meta.serial,x.meta?.firmware&&'Firmware '+x.meta.firmware,join(x,'modelo')].filter(Boolean).join(' · '))+'</div></div>'+(x.deletedAt?'Papelera':badge(x))+read(x)+info(x)+'</div>').join('')+'</div>':'')+'</div>'
}
function list(){
 let rows=dataSet.filter(d=>(!kind||kind===d.type)&&(!life||life===lifeOf05(d))&&(!status||status===d.status)&&(view!==2||fields.every((v,i)=>!v||matches(norm(cells(d)[i]),v))))
 rows.sort((a,b)=>mode==='recent'?recent.indexOf(a.hash)-recent.indexOf(b.hash):mode==='new'?positions.get(b)-positions.get(a):sort05(a,b))
 if(!versions&&mode!=='trash'){const seen=new Set();rows=rows.filter(d=>!seen.has(d.series)&&seen.add(d.series))}
 if(view===2)rows.sort((a,b)=>cmp(cells(a)[by],cells(b)[by])*(ascending?1:-1))
 const pages=Math.max(1,Math.ceil(rows.length/25));pg=Math.min(pg,pages-1)
 const chunk=rows.slice(pg*25,pg*25+25)
 let html=view===2?'<div class="tablewrap"><table><thead><tr>'+headers.map((t,i)=>'<th>'+B('sort:'+i,t+I(by===i?(ascending?'arrow-up':'arrow-down'):'arrow-up-down'))+'</th>').join('')+'</tr><tr>'+headers.map((t,i)=>'<th><input data-col="'+i+'" placeholder="Filtrar" aria-label="'+t+'" value="'+esc(fields[i])+'"></th>').join('')+'</tr></thead><tbody>'+chunk.map(d=>'<tr>'+cells(d).map((v,i)=>'<td>'+(i===3?B('info:'+d.hash,esc(v),'name')+'<div class="meta">'+esc(d.ref)+'</div>':i===6?badge(d):esc(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':chunk.map(entry).join('')
 if(!rows.length)html+='<div class="empty"><h3>Sin documentos en esta vista</h3><p class="sub">Prueba otra búsqueda o añade un PDF.</p>'+B('reset','Ver toda la biblioteca','btn')+'</div>'
 el('#items').innerHTML='<div class="panel">'+html+'</div><div class="foot">'+count(rows.length,'resultado','resultados')+'<div class="grow"></div>'+(pg?B('prev','Anterior','btn'):'')+(pages>1?(pg+1)+' / '+pages:'')+(pg+1<pages?B('next','Siguiente','btn'):'')+'</div>'
}
list()
$('sources06').innerHTML=mode==='all'&&!kind&&!life&&!status&&view!==2?pilot76():''
root.addEventListener("change",e=>{if(e.target.tagName!=='SELECT')return;let v=e.target.value;if(e.target.id==='kind')kind=v;else if(e.target.id==='life')life=v;else status=v;pg=0;show()})
root.addEventListener("input",e=>{const i=e.target.dataset.col;if(i===undefined)return;const pos=e.target.selectionStart,x=el('.tablewrap').scrollLeft;fields[i]=e.target.value;pg=0;list();const input=el('[data-col="'+i+'"]');input.focus({preventScroll:true});input.setSelectionRange(pos,pos);el('.tablewrap').scrollLeft=x})
root.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b)return
 const [cmd,v]=b.dataset.a.split(':'),d=documentsLocal.find(x=>x.hash===v)
 switch(cmd){
 case 'view':view=+v;open.clear();clear();if(mode==='group'||view===2)mode='all';break
 case 'tree':{const a=actions[+v];clear();q.value='';if(open.has(a.key)&&JSON.stringify(trail)===a.key&&mode==='group')open.delete(a.key);else open.add(a.key);mode='group';group=a.ids;trail=a.path;heading=a.child?trail.at(-1):db.get(group[0]).modelo;menu=a.child;break}
 case 'quick':reset();q.value='';mode=v;break
 case 'reset':reset();q.value='';break
 case 'versions':versions=!versions;pg=0;break
 case 'sort':ascending=by===+v?!ascending:true;by=+v;return list()
 case 'history':history.has(v)?history.delete(v):history.add(v);return list()
 case 'star':{let ids=sets.get(d.series).map(x=>x.hash);st.docStars=fav(d)?(st.docStars||[]).filter(h=>!ids.includes(h)):[...new Set([...(st.docStars||[]),...ids])];save();break}
 case 'menu':menu=!menu;break
 case 'info':return pop('Ficha documental',book63(d))
 case 'read':{const a=document.createElement('a');a.href=d.url;document.body.appendChild(a);a.click();a.remove();return}
 case 'add':return editDoc('',mode==='group'&&trail.length===3?group[0]:'')
 case 'backup':return go(5)
 case 'prev':pg--;return list()
 case 'next':pg++;return list()
 }show()
})
}
return {show,reset,seen,search,invalidate}
})()


/*ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
