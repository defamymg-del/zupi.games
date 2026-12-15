import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const src = readFileSync(new URL('../zupi.js',import.meta.url),'utf8')
function setup(){
  const nodes=[]
  class Element extends EventTarget {
    classList={add(){},remove(){}}
    style={}
    setAttribute(){}
    appendChild(el){ nodes.push(el) }
    setPointerCapture(){}
    getBoundingClientRect(){return {width:100,height:100,left:0,top:0}}
    emit(type,data={}){ this.dispatchEvent(Object.assign(new Event(type),data)) }
  }
  const window=new Element(),canvas=new Element()
  const create=runInNewContext(src.slice(src.indexOf('function Xu(){try{return typeof navigator'),src.indexOf('var bm,R2e,Mf='))+';cee',
    {window,document:{createElement:()=>new Element(),hasFocus:()=>true},performance,bm:[],R2e:new Set()})
  let pauses=0
  const pad=create({canvas,root:new Element(),bindings:{fire:['touch:fire']},
    toLogical:(x,y)=>({x,y}),touch:{joystick:'left',buttons:[{id:'fire',label:'Fire'}]},
    isTouch:true,onEscape(){pauses++}})
  return {pad,canvas,window,pauses:()=>pauses,button:nodes.find(n=>n.className==='zg-btn'),stick:nodes.find(n=>n.className?.includes('joy-zone'))}
}
test('Dos dedos sobre disparo mantienen el botón hasta soltar el último',()=>{
  const {pad,button}=setup()
  for(const pointerId of [1,2])button.emit('pointerdown',{pointerId})
  button.emit('pointerup',{pointerId:1})
  button.emit('lostpointercapture',{pointerId:1})
  pad.poll()
  assert.equal(pad.down('fire'),true)
  button.emit('pointercancel',{pointerId:2})
  pad.poll()
  assert.equal(pad.down('fire'),false)
})
test('El segundo dedo no roba el joystick y al perder foco se reinicia',()=>{
  const {pad,stick,window}=setup()
  stick.emit('pointerdown',{pointerId:1,clientX:89,clientY:50})
  stick.emit('pointerdown',{pointerId:2,clientX:10,clientY:50})
  assert.ok(pad.axis().x>0)
  window.emit('blur')
  assert.equal(pad.axis().x,0)
})
test('La última suelta indica la posición real de destino',()=>{
  const {pad,canvas}=setup()
  for(const pointerId of [1,2])canvas.emit('pointerdown',{pointerId,clientX:1,clientY:2})
  canvas.emit('pointerup',{pointerId:1,clientX:6,clientY:7})
  assert.equal(pad.pointer.released,false)
  canvas.emit('pointerup',{pointerId:2,clientX:8,clientY:9})
  assert.equal(pad.pointer.released,true)
  assert.equal(pad.pointer.x,8)
  assert.equal(pad.pointer.y,9)
})
test('Mantener la tecla de pausa no genera solicitudes repetidas',()=>{
  const {window,pauses}=setup()
  for(const repeat of [false,true,true])window.emit('keydown',{code:'KeyP',repeat})
  assert.equal(pauses(),1)
})
