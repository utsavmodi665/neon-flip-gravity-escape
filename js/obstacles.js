const Obstacles=(()=>{
const list=[],orbs=[];let spawnIn=0;
const rest=s=>s>0?C.FLOOR-C.R:C.CEIL+C.R,R=(x,y,w,h)=>({k:0,x,y,w,h}),on=(o,t)=>((t+o.ph)%1.6)<.8;
function shapes(o,t){switch(o.t){
case'spike':{const r=[];for(let i=0;i<o.n;i++)r.push(R(o.x+i*44+9,o.s>0?C.FLOOR-42:C.CEIL,26,42));return r}
case'piston':{const h=(50+(Math.sin(t*2.2+o.ph)+1)*50)*C.K;return[R(o.x,o.s>0?C.FLOOR-h:C.CEIL,o.w,h)]}
case'wall':{const h=300*C.K;return[R(o.x,o.s>0?C.FLOOR-h:C.CEIL,o.w,h)]}
case'laser':if(!on(o,t))return[];return[o.s>0?R(o.x+4,C.CEIL,8,C.FLOOR-C.CEIL-110):R(o.x+4,C.CEIL+110,8,C.FLOOR-C.CEIL-110)];
case'rotor':{const cx=o.x+o.w/2,cy=o.s>0?C.FLOOR:C.CEIL,a=t*2.8*o.sp+o.ph,dx=Math.cos(a)*110,dy=Math.sin(a)*110;return[{k:1,x1:cx-dx,y1:cy-dy,x2:cx+dx,y2:cy+dy}]}
case'platform':return[R(o.x,C.MID+Math.sin(t*1.8+o.ph)*140*C.K-9,o.w,18)]}return[]}
function dist(s,px,py){if(!s.k){return Math.hypot(Math.max(s.x-px,0,px-s.x-s.w),Math.max(s.y-py,0,py-s.y-s.h))}
const vx=s.x2-s.x1,vy=s.y2-s.y1,u=Math.max(0,Math.min(1,((px-s.x1)*vx+(py-s.y1)*vy)/(vx*vx+vy*vy)));return Math.hypot(px-s.x1-u*vx,py-s.y1-u*vy)-3}
function make(type,s,x,lv){const o={t:type,x,s,w:36,ph:Math.random()*6.28,sp:Math.random()<.5?1:-1,best:99,done:false};
if(type==='spike'){o.n=1+(Math.random()*Math.min(3,lv+1)|0);o.w=o.n*44}else if(type==='wall')o.w=30;else if(type==='laser')o.w=16;else if(type==='rotor')o.w=120;else if(type==='platform')o.w=170;
list.push(o);return o}
function row(x,w,y,n){for(let i=0;i<n;i++)orbs.push({x:x+w/2+(i-(n-1)/2)*48,y,ph:Math.random()*6})}
const POOL=[['spike','piston'],['spike','piston','wall','laser'],['spike','piston','wall','laser','rotor','platform'],['spike','piston','wall','laser','rotor','platform','double'],['spike','piston','wall','laser','rotor','platform','double','double']];
const pick=a=>a[Math.random()*a.length|0];
function pattern(x,lv,speed){const type=pick(POOL[lv]),s=Math.random()<.5?1:-1;
if(type==='double'){const a=make(pick(['spike','wall','piston']),s,x,lv);row(x,a.w,rest(-s),2);
const x2=x+a.w+speed*.9,bt=pick(['spike','piston','laser']),b=make(bt,bt==='laser'?s:-s,x2,lv);row(x2,b.w,rest(bt==='laser'?s:-s),2);return x2+b.w-x}
const o=make(type,s,x,lv),safe=type==='laser'?s:-s;row(x,o.w,rest(safe),o.w>100?4:3);
if((type==='spike'||type==='piston'||type==='wall')&&Math.random()<.4)orbs.push({x:x+o.w/2,y:C.MID,ph:0});return o.w}
return{list,orbs,
reset(){list.length=0;orbs.length=0;spawnIn=700},
update(dt,speed,t,lv,p,ev){let hit=false;spawnIn-=speed*dt;
if(spawnIn<=0){const w=pattern(C.W+60+spawnIn,lv,speed);spawnIn=w+speed*[1.05,.95,.85,.78,.72][lv]*(.95+Math.random()*.4)}
for(let i=list.length-1;i>=0;i--){const o=list[i];o.x-=speed*dt;if(o.x+o.w<-140){list.splice(i,1);continue}
const m=o.t==='rotor'?60:0,cx=o.x+o.w/2;
if(Math.abs(cx-C.PX)<o.w/2+130){for(const s of shapes(o,t)){const d=dist(s,C.PX,p.y)-C.R;if(d<-1)hit=true;else if(d<o.best)o.best=d}}
if(!o.done&&o.x+o.w+m<C.PX-C.R-4){o.done=true;if(o.best<18&&!hit)ev.near(o)}}
for(let i=orbs.length-1;i>=0;i--){const b=orbs[i];b.x-=speed*dt;let rm=b.x<-30;
if(Math.hypot(b.x-C.PX,b.y-p.y)<C.R+16){rm=true;ev.orb(b)}if(rm){orbs[i]=orbs[orbs.length-1];orbs.pop()}}
return hit},
draw(c,t){c.lineWidth=3;c.lineJoin='round';
for(const o of list){if(o.x>C.W+200)continue;c.shadowBlur=14;
if(o.t==='spike'){c.shadowColor=c.strokeStyle='#ff3b5c';c.fillStyle='#ff3b5c44';const by=o.s>0?C.FLOOR:C.CEIL,ty=by-o.s*50;for(let i=0;i<o.n;i++){const x=o.x+i*44;c.beginPath();c.moveTo(x+2,by);c.lineTo(x+22,ty);c.lineTo(x+42,by);c.closePath();c.fill();c.stroke()}}
else if(o.t==='laser'){const sh=shapes(o,t),act=sh.length>0,wr=!act&&((t+o.ph)%1.6)>1.3,y0=o.s>0?C.CEIL:C.CEIL+110,h=C.FLOOR-C.CEIL-110,x=o.x+8;
c.shadowColor=c.strokeStyle='#ff3b5c';c.globalAlpha=act?1:wr?Math.random()*.7:.18;c.lineWidth=act?8:2;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+h);c.stroke();c.lineWidth=3;c.globalAlpha=1;c.fillStyle='#ff3b5c';c.fillRect(x-10,y0-6,20,10);c.fillRect(x-10,y0+h-4,20,10)}
else if(o.t==='rotor'){const s=shapes(o,t)[0],cx=o.o=o.x+o.w/2;c.shadowColor=c.strokeStyle='#ffb12e';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(s.x1,s.y1);c.lineTo(s.x2,s.y2);c.stroke();c.lineCap='butt';c.lineWidth=3;c.fillStyle='#ffb12e';c.beginPath();c.arc(cx,o.s>0?C.FLOOR:C.CEIL,12,0,6.283);c.fill()}
else{const r=shapes(o,t)[0],col=o.t==='piston'?'#a64dff':o.t==='wall'?'#3a7bff':'#00f0ff';c.shadowColor=c.strokeStyle=col;c.fillStyle=col+'44';c.fillRect(r.x,r.y,r.w,r.h);c.strokeRect(r.x,r.y,r.w,r.h);
if(o.t==='wall'){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();const x=r.x+r.w/2;c.moveTo(x,r.y);for(let y=r.y+20;y<r.y+r.h;y+=20)c.lineTo(x+(Math.random()-.5)*20,y);c.stroke();c.lineWidth=3}}}
c.shadowColor='#ff5cf0';c.fillStyle='#ff5cf0';c.shadowBlur=16;for(const b of orbs){c.beginPath();c.arc(b.x,b.y,8+Math.sin(t*6+b.ph)*2,0,6.283);c.fill()}c.shadowBlur=0}}})();
