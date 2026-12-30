const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const text=fs.readFileSync('client/app.js','utf8')
const rows=JSON.parse(text.split('const rows130=')[1].split('\nconst ref130')[0])
const data=rows.map(([id])=>({id,marca:'Marca',modelo:'Modelo',marcaVisible:'Marca',nombreVisible:'Prueba',tipo:'Equipo',familia:'Inicial',denominaciones:[],revision:[],grupo:'Electromedicina'}))
const catalog02={data,rank:[],office:{},sets:{},exclusions:{},modelNames:{},retired:[],official:[],manuals:[],efficia:[],sources:[],variants:{}}
const nodes={},get=id=>nodes[id]??={value:'',classList:{toggle(){},add(){},remove(){}},style:{},dataset:{},children:Array.from({length:5},()=>({firstChild:{}})),querySelectorAll:()=>[],addEventListener(){},showModal(){},insertAdjacentHTML(){}}
const env={assert,console,window:{catalog02,scrollTo(){},addEventListener(){}},document:{body:get('body'),getElementById:get,addEventListener(){},querySelectorAll:()=>[]},library06:{invalidate(){}},structuredClone}
vm.runInNewContext(text.slice(0,text.indexOf("draw();$('glass')"))+`
assert.equal(met120.size,5484)
for(const [i,[id]] of rows130.entries())assert.equal(met120.get(id),'MET-'+String(i+1).padStart(5,'0'))
for(const [p,n] of [['MET',2731],['COM',156],['PZA',1302]])for(let i=1;i<=n;i++)assert(groups130.has(p+'-'+String(i).padStart(5,'0')))
assert.equal(primary.filter(x=>live(x.id)).length,4189)
assert.equal(primary.filter(x=>inScope(x,4)).length,385)
assert.equal(code120('EQ-0142'),'MET-00083')
assert.equal(code120('EQ-3495'),'MET-01652')
assert.equal(code120('EQ-3217'),'MET-01530')
const p={formato:'METIS-A08-1',codigo:'MET-00083',referencia:1,campo:'modelo',anterior:base80.get(groups130.get('MET-00083')[0]).modelo,nuevo:'Test',motivo:'Simulación'}
assert.equal(proposal130(p),groups130.get(p.codigo)[0])
for(const change of [{campo:'notes'},{notas:'x'},{referencia:-1},{anterior:'desactualizado'},{codigo:'EQ-0142'},{nuevo:' '}])assert.throws(()=>proposal130({...p,...change}))
section=0;scope=6;prepare()
for(const [query,n] of [['EQ-0142',0],['MET-00083',1],['COM-00030',1],['PZA-00001',1],['',4189]]){
 q.value=query;render();assert.equal(shown.length,n,query)
}
install80([{id:'LOC-a64f6c54f64b',kind:'Monitor',marca:'METIS',modelo:'TEST-801',familia:'Monitorización',tipo:'Equipo',grupo:areas[0]}])
assert(live('LOC-a64f6c54f64b'));assert.equal(primary.filter(x=>live(x.id)).length,4190)
`,env,{filename:'prueba-a08'})
console.log('PASS: catálogo A08, equivalencias, búsqueda pública, altas privadas y revisión de propuestas')
