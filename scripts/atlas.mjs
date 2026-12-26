// Run from the game root with ImageMagick. Source poses from the supplied Dhruv sheets.
import {execFileSync as run} from 'node:child_process'
const poses=[[1,432,94,164,365],[1,775,541,142,206],[1,924,526,143,173],[2,250,488,282,252],[2,675,482,210,266],[3,743,489,184,192]]
const atlas=Buffer.alloc(900*800*4)
for(const [n,[sheet,x,y,w,h]] of poses.entries()){
 const d=run('convert',['assets/model'+sheet+'.png','-crop',w+'x'+h+'+'+x+'+'+y,'+repage','-depth','8','rgba:-'])
 for(let i=0;i<d.length;i+=4){
  // Mask adjacent figures and captions outside the silhouette on each source sheet.
  const col=i/4%w,row=Math.floor(i/4/w)
  if((n===1&&((col<36&&row<57-col*.55)||(row>172&&col>47)))||
     (n===2&&col>117&&row>119)||(n===3&&col>220&&row>68)||
     (n===4&&col<10&&row<135)||(n===5&&(col<5||col<10&&row>143||col>145&&row>132&&col+row>320))){
   d[i+3]=0;continue
  }
  const lo=Math.min(d[i],d[i+1],d[i+2]),range=Math.max(d[i],d[i+1],d[i+2])-lo
  if(lo>219&&range<24)d[i+3]=0
  else if(lo>185&&range<16)d[i+3]=Math.round(255*(219-lo)/34)
 }
 for(let j=0;j<h;j++)d.copy(atlas,4*((400*Math.floor(n/3)+j)*900+n%3*300),4*j*w,4*(j+1)*w)
}
run('convert',['-size','900x800','-depth','8','rgba:-','-quality','92','assets/poses.webp'],{input:atlas})
