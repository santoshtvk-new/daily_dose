// Run from the game root with ImageMagick. Source poses from the supplied Dhruv sheets.
import {execFileSync as run} from 'node:child_process'
const poses=[[1,432,94,164,365],[1,775,541,142,206],[1,924,539,143,160],[2,250,488,282,252],[2,675,482,210,270],[3,743,489,184,192]]
const atlas=Buffer.alloc(900*800*4)
for(const [n,[sheet,x,y,w,h]] of poses.entries()){
 const d=run('convert',['assets/model'+sheet+'.png','-crop',w+'x'+h+'+'+x+'+'+y,'+repage','-depth','8','rgba:-'])
 for(let i=0;i<d.length;i+=4){
  const lo=Math.min(d[i],d[i+1],d[i+2]),range=Math.max(d[i],d[i+1],d[i+2])-lo
  if(lo>219&&range<24)d[i+3]=0
  else if(lo>185&&range<16)d[i+3]=Math.round(255*(219-lo)/34)
 }
 for(let j=0;j<h;j++)d.copy(atlas,4*((400*Math.floor(n/3)+j)*900+n%3*300),4*j*w,4*(j+1)*w)
}
run('convert',['-size','900x800','-depth','8','rgba:-','-quality','92','assets/poses.webp'],{input:atlas})
