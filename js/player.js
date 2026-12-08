const C={layout(p){this.portrait=p;if(p){this.W=720;this.H=1280;this.CEIL=110;this.FLOOR=1170;this.PX=140;this.R=17;this.SP=.75}
else{this.W=1280;this.H=720;this.CEIL=70;this.FLOOR=650;this.PX=260;this.R=14;this.SP=1}
this.MID=(this.CEIL+this.FLOOR)/2;this.K=(this.FLOOR-this.CEIL)/580}};C.layout(false);
class Player{constructor(){this.reset()}
reset(){this.y=C.FLOOR-C.R;this.vy=0;this.dir=1;this.trail=[];this.sq=0;this.landed=false}
flip(){this.dir*=-1}
update(dt,speed){const K=C.K;this.vy=Math.max(-1700*K,Math.min(1700*K,this.vy+this.dir*6500*K*dt));this.y+=this.vy*dt;const top=C.CEIL+C.R,bot=C.FLOOR-C.R;
if(this.y>=bot){if(this.vy>400){this.sq=.3;this.landed=true}this.y=bot;this.vy=0}else if(this.y<=top){if(this.vy<-400){this.sq=.3;this.landed=true}this.y=top;this.vy=0}
this.sq=Math.max(0,this.sq-dt*1.5);for(const p of this.trail)p.x-=speed*dt;this.trail.push({x:C.PX,y:this.y});if(this.trail.length>24)this.trail.shift()}
draw(c){const n=this.trail.length;c.fillStyle='#00f0ff';for(let i=0;i<n;i++){const a=i/n;c.globalAlpha=a*.5;c.beginPath();c.arc(this.trail[i].x,this.trail[i].y,C.R*a,0,6.283);c.fill()}c.globalAlpha=1;
c.save();c.translate(C.PX,this.y+this.dir*C.R*this.sq);c.scale(1+this.sq,1-this.sq);c.shadowColor='#0ff';c.shadowBlur=26;
const g=c.createRadialGradient(-4,-4,1,0,0,C.R);g.addColorStop(0,'#fff');g.addColorStop(.5,'#00f0ff');g.addColorStop(1,'#2a4cff');c.fillStyle=g;c.beginPath();c.arc(0,0,C.R,0,6.283);c.fill();c.restore()}}
