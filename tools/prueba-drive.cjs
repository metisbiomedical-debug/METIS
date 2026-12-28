const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('client/app.js','utf8')
const ctx={Blob,invoke04:async(cmd,{offset,total})=>{
 assert.equal(cmd,'leer_copia_local')
 return new Uint8Array(Math.min(1048576,total-offset))
},need:assert.ok}
vm.runInNewContext(src.slice(src.indexOf('async function local110('),src.indexOf('async function cloudMenu110(')),ctx)
;(async()=>{
 assert.equal((await ctx.local110('prueba.metis',1048577)).size,1048577)
 await assert.rejects(ctx.local110('prueba.metis',134217729))
 ctx.invoke04=async()=>new Uint8Array(0)
 await assert.rejects(ctx.local110('prueba.metis',10))
 assert(!src.includes('community100()'))
 assert(src.includes('page*size+i+1'))
 console.log('PASS: lectura local por bloques, límites de Drive y catálogo unificado')
})().catch(err=>{console.error(err);process.exitCode=1})
