import assert from 'node:assert/strict'
import {viewport,follow} from '../viewport.js'
import {chapters} from '../chapters.js'
const classic=viewport(1200,650,false)
assert.equal(follow(classic,3300,100),0)
assert.equal(follow(classic,3300,3200),2100)
for(const [w,h,portrait] of [[844,371,false],[568,320,false],[1536,674,false],[390,690,true],[320,434,true],[768,850,true]]){
 const v=viewport(w,h,true,portrait)
 assert(Math.abs(w/v.width-h/v.height)<1e-6)
 assert(v.top<300&&v.top+v.height>540)
 for(const {length} of chapters){
  for(let x=45;x<=length-45;x+=10){
   const ratio=(x-follow(v,length,x))/v.width
   assert(ratio>=.18&&ratio<.82)
  }
 }
}
