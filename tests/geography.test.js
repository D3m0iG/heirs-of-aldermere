'use strict';
const assert=require('node:assert/strict');
global.window=global;
require('../core.js');
require('../v11-art.js');
require('../world-geography.js');
const H=global.Heirs;
const classic=H.newGame({name:'Test',house:'Legacy'});
const old=JSON.parse(JSON.stringify(classic));
assert.equal(H.PLACES.hollowford.name,'Hollowford');
assert.equal(H.geo.list('XX').length,0);
assert.equal(H.geo.list('__proto__').length,0);
assert.equal(H.geo.normalize({version:2,country:'PT',birthplace:'pt-sacavem'}),null);
for(const c of H.geo.options()){
 const places=H.geo.list(c.id);
 assert.equal(places.length,4);
 for(const p of places){
   const s=H.newGame({name:'Test',house:'Pilot',origin:'serf',geography:{version:1,country:c.id,birthplace:p.id}});
   assert.equal(s.place,p.slot);
   assert.equal(H.PLACES[s.place].name,p.name);
   assert.equal(H.geo.current(s).id,p.id);
   assert.ok(H.listActions(s).length);
   const reloaded=JSON.parse(JSON.stringify(s));
   assert.ok(H.valid(reloaded));
   H.geo.activate(reloaded.geography);
   assert.equal(H.geo.current(reloaded).name,p.name);
   assert.equal(reloaded.p.name,'Test');
   assert.equal(H.ORIGINS.serf.place,'hollowford');
 }
}
H.geo.activate(old.geography);
assert.ok(H.valid(old));
assert.equal(H.PLACES.hollowford.name,'Hollowford');
assert.deepEqual(old,classic);
const daily=H.newGame({daily:'test',geography:{version:1,country:'PT',birthplace:'pt-sacavem'}});
assert.equal(daily.geography,undefined);
assert.equal(H.PLACES.hollowford.name,'Hollowford');
console.log('Geography pilot checks passed');
