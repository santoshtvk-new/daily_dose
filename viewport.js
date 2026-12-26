// World coordinates never change. Only the visible rectangle and camera do.
export const phoneQuery='(max-width: 920px), (max-height: 540px) and (orientation: landscape), (any-pointer: coarse) and (max-height: 800px), (any-pointer: coarse) and (max-width: 1100px)'
export function viewport(width,height,mobile,portrait=false){
 if(!mobile)return {mobile:false,width:1200,height:650,top:0,portrait:false}
 const h=portrait?Math.max(680,Math.min(860,height/width*490)):620
 return {mobile:true,width:h*width/height,height:h,top:540-h*(portrait?.82:.73),portrait}
}
export function follow(view,length,x){
 const w=view.width
 if(!view.mobile)return Math.max(0,Math.min(length-w,x-w*.44))
 // At the level edges keep the hero above the gap between both thumbs.
 const margin=w*(view.portrait?.19:.34)
 return Math.max(-margin,Math.min(length-w+margin,x-w*.44))
}
