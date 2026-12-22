import assert from 'node:assert/strict';
import {seed,valid,load,save,metrics,recommend,csv,restore} from '../public/intelligence/comercial/model.mjs';
const rows=seed();assert.ok(rows.every(valid));assert.deepEqual(metrics(rows),{open:29400,won:6500,conversion:100,priority:3});
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
assert.equal(save(storage,rows),true);assert.deepEqual(load(storage).rows,rows);
assert.equal(save(storage,[]),true);assert.deepEqual(load(storage).rows,[]);
assert.equal(save(null,rows),false);assert.ok(load(null).warning);
assert.equal(valid({...rows[0],value:-1}),false);assert.equal(valid({...rows[0],date:'2026-02-30'}),false);
assert.match(recommend(rows[0]),/8 dias/);assert.match(csv([{...rows[0],name:'=1+1'}]),/"'=1\+1"/);
assert.equal(metrics([]).conversion,null);
console.log('PASS: commercial model, persistence, validation, recommendations and CSV');

assert.deepEqual(restore(JSON.stringify(rows)),rows);assert.deepEqual(restore('[]'),[]);assert.throws(()=>restore('{}'));assert.throws(()=>restore(JSON.stringify([rows[0],rows[0]])));assert.throws(()=>restore(JSON.stringify([{...rows[0],value:-1}])));assert.equal(save(storage,restore(JSON.stringify(rows))),true);assert.deepEqual(load(storage).rows,rows);console.log('PASS: backup restoration');
