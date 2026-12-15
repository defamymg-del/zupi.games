import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const src=readFileSync(new URL('../zupi.js',import.meta.url),'utf8')
const moduleText=src.slice(src.indexOf('var raceEightSlugs='),src.indexOf('function ui(e){'))
function session(kind) {
  const track=[{name:['Park','Park'],pts:[[0,0],[900,0],[900,600],[0,600]]}]
  const env={ch:track,tS:track,a0e:track,Fse:track,tC:pts=>pts,
    document:{createElement:()=>({style:{},addEventListener(){}})},
    performance:{now:()=>1},setInterval(){},clearInterval(){},kind}
  const source=moduleText.replace(' show();\n return {update()',`
    me=1; phase='race'; people=Array.from({length:8},(_,i)=>driver(i+1));
    reset();prepare();keys=1;people.slice(1).forEach(p=>p.key=1);
    show=()=>{};
    return {step,rank,people,get phase(){return phase},setKeys(v){keys=v},reset};
    return {update()`)
  return runInNewContext(source+';raceEightGame({ctx:{slug:raceEightSlugs[kind],root:{append(){}}}})',env)
}
for(let kind=0;kind<6;kind++){
 test('Assisted race '+kind+' · countdown, inputs, eight finishes and rematch',()=>{
   const r=session(kind)
   const start=r.people.map(p=>p.d)
   for(let i=0;i<179;i++)r.step(1/60)
   assert.deepEqual(r.people.map(p=>p.d),start)
   r.setKeys(1|8|16)
   for(let i=0;i<30;i++)r.step(1/60)
   assert.ok(r.people[0].n<65 && r.people[0].x>-58)
   r.setKeys(1)
   for(let i=0;i<11000&&r.phase==='race';i++)r.step(1/60)
   assert.equal(r.phase,'results')
   const order=r.rank()
   assert.equal(order.length,8)
   assert.ok(order.every((p,i)=>p.finish>0&&(!i||p.finish>=order[i-1].finish)))
   r.reset()
   assert.ok(r.people.every(p=>!p.finish&&!p.v&&p.n===65))
 })
}
