const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const text=fs.readFileSync('client/app.js','utf8')
const extract=(a,b)=>{const i=text.indexOf(a),j=text.indexOf(b,i);assert(i>=0&&j>i);return text.slice(i,j)}
const row={id:'EQ-0065',marca:'Marca',modelo:'M1',kind:'Monitor',grupo:'Laboratorio',familia:'Inicial',tipo:'Equipo',notes:'privado'}
const local={...row,familia:'Personal'},other={...local,id:'LOC-a64f6c54f64b'}
const patch={parent:0,revision:1,changes:[{id:row.id,field:'familia',from:'Inicial',to:'Nueva'}]}
const ctx={db:new Map([[row.id,row]]),norm:x=>String(x).toLowerCase(),types:['Equipo'],areas:['Laboratorio'],need:assert.ok}
vm.runInNewContext(extract('const fields80=', '// Fin del núcleo común')+extract('function catalogMap80','return all\n}')+'return all\n}\nconst base80=edition100(db,[change]).source',Object.assign(ctx,{change:patch}))
const base=ctx.edition100(ctx.db),next=ctx.edition100(ctx.db,[patch])
assert.equal(next.entries[0].uid,base.entries[0].uid)
assert(!('notes' in next.entries[0]))
assert.equal(row.familia,'Inicial')
assert.equal(ctx.catalogMap80([local,other]).get(row.id).familia,'Personal')
assert.equal(ctx.catalogMap80([local,other]).get(other.id).modelo,'M1')
assert.equal(ctx.catalogMap80([]).get(row.id).familia,'Nueva')
assert.equal(next.entries.length,1)
assert.throws(()=>ctx.edition100(ctx.db,[patch,patch]))
for(const bad of [{field:'id'},{id:'EQ-9999'},{from:'Otro'}])assert.throws(()=>ctx.edition100(ctx.db,[{...patch,changes:[{...patch.changes[0],...bad}]}]))
assert.equal(ctx.search100([{text:'eq-0065 marca'}],'Marca EQ-0065').length,1)
console.log('PASS: catálogo común, búsqueda, identificadores, correcciones privadas y actualización simulada')
