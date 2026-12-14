import test from 'node:test';
import assert from 'node:assert/strict';
import {createCar,step,DT,cars} from '../src/physics.js';
import {height,roads,surface,gps} from '../src/world.js';
import {defaults,load,save} from '../src/save.js';
test('conducción finita, frenado y recuperación de energía',()=>{
 const c=createCar(cars[0],-100,420);c.yaw=-Math.PI/2;
 for(let i=0;i<720;i++)step(c,{gas:1,brake:0,steer:0},DT);
 assert.ok(c.speed>5);assert.ok(c.rpm>=800);const v=c.speed;
 for(let i=0;i<400;i++)step(c,{gas:0,brake:1,steer:0},DT);
 assert.ok(c.speed<v);assert.ok(Number.isFinite(c.x)&&Number.isFinite(c.y));
});
test('carreteras sobre terreno, navegación conectada',()=>{
 for(const r of roads)for(const p of r.pts){assert.ok(Number.isFinite(height(...p)));assert.ok(['asphalt','dirt'].includes(surface(...p)))}
 assert.ok(gps({x:-100,z:420},{x:310,z:-540}).length>10)
});
test('guardado independiente y respaldo no destructivo',()=>{
 const mem=new Map([['zupi:g:forest-survival:save','UNCHANGED']]),store={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)};
 const d=defaults();d.credits=700;assert.equal(save(d,store),true);assert.equal(load(store).credits,700);
 d.credits=900;save(d,store);assert.equal(JSON.parse(mem.get('zupi:g:zupi-horizon:local-driver:v1:backup')).credits,700);
 assert.equal(mem.get('zupi:g:forest-survival:save'),'UNCHANGED')
});
test('no sobrescribe versiones futuras',()=>{
 const key='zupi:g:zupi-horizon:local-driver:v1',mem=new Map([[key,'{"v":99,"credits":555}']]),store={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)};
 assert.equal(save(defaults(),store),false);assert.equal(mem.get(key),'{"v":99,"credits":555}')
});
