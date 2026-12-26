import assert from 'node:assert/strict'
import {actions,padKeys,setup} from '../input.js'
const keys=new Set(),pressed=new Set(),a=actions(keys,pressed)
a.down('finger','f');pressed.clear();a.down('pad','f');assert(!pressed.size)
a.up('finger');assert(keys.has('f'));a.clear();assert(!keys.size)
const pad={mapping:'standard',axes:[.1,0],buttons:Array.from({length:16},()=>({pressed:false}))}
assert(!padKeys(pad,.2).some(Boolean))
const listeners={},buttons=['ArrowRight',' ','f'].map(key=>({dataset:{key},classList:{add(){},remove(){}},setPointerCapture(){}}))
globalThis.document={querySelectorAll:()=>buttons}
globalThis.window={addEventListener:(k,f)=>listeners[k]=f}
let pads=[pad],paused=false
Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>pads}})
const nodes={},$=id=>nodes[id]??={style:{}}
const input=setup({keys,pressed,modal:()=>paused,command:k=>paused=k==='pause',$,save(){}})
buttons.forEach((b,i)=>b.onpointerdown({pointerId:i,preventDefault(){}}))
assert.equal(keys.size,3);buttons[1].onpointercancel({pointerId:1});assert(keys.has('ArrowRight')&&!keys.has(' '))
listeners.blur();assert.equal(keys.size,0)
pad.axes[0]=.6;pad.buttons[0].pressed=true;input.poll();assert(keys.has('ArrowRight')&&pressed.has(' '))
pressed.clear();input.poll();assert(!pressed.size);pads=[];input.poll();assert(paused&&!keys.size)
buttons[0].onpointerdown({pointerId:0});assert.equal(keys.size,0)
