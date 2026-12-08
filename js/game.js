const Game=(()=>{
const cv=document.getElementById('game'),ctx=cv.getContext('2d'),stage=document.getElementById('stage'),F='Orbitron,"Segoe UI",Arial,sans-serif';
const LV=['EASY','NORMAL','HARD','VERY HARD','EXTREME'],HUE=[185,200,270,310,350];
let state='menu',best=0,player=new Player(),t=0,score=0,energy=0,combo=0,comboT=0,speed=380,shake=0,deadT=0,bgx=0,last=0,scale=1,isNew=false,lastLv=0;
try{best=+localStorage.getItem('neonflip.best')||0}catch(e){}
const level=()=>Math.min(4,t/30|0),mult=()=>Math.min(5,1+(combo/4|0));
const ev={orb(b){combo++;comboT=2.2;energy++;const m=mult(),p=50*m;score+=p;Sfx.orb(combo);Particles.burst(b.x,b.y,14,'#ff5cf0',200,.5);Particles.text(b.x,b.y-20,'+'+p+(m>1?' x'+m:''),'#ff9cf6')},
near(o){const p=75*mult();score+=p;Sfx.near();Particles.text(C.PX+40,player.y+(player.dir>0?-40:40),'NEAR MISS +'+p,'#ffe14d')}};
function relayout(p){C.layout(p);stage.classList.toggle('portrait',p);Obstacles.reset();Particles.reset();player.y=player.dir>0?C.FLOOR-C.R:C.CEIL+C.R;player.vy=0;player.trail.length=0;
if(state==='play')pause();else if(state==='dying')deadT=1}
function resize(){const p=innerHeight>innerWidth;if(p!==C.portrait)relayout(p);const w=stage.clientWidth,d=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(w*d);cv.height=Math.round(w*C.H/C.W*d);scale=cv.width/C.W;stage.style.setProperty('--u',w/C.W+'px')}
function start(){Sfx.init();player.reset();Obstacles.reset();Particles.reset();t=0;score=0;energy=0;combo=0;comboT=0;speed=380*C.SP;shake=0;lastLv=0;isNew=false;state='play';UI.show('hud');Sfx.startMusic()}
function pause(){if(state!=='play')return;state='pause';Sfx.stopMusic();UI.show('pause')}
function resume(){if(state!=='pause')return;state='play';last=performance.now();UI.show('hud');Sfx.startMusic()}
function menu(){state='menu';Sfx.stopMusic();Obstacles.reset();Particles.reset();UI.setBest(best);UI.show('menu')}
function flip(){if(state!=='play')return;player.flip();Sfx.flip();Particles.burst(C.PX,player.y,6,'#0ff',160,.3)}
function die(){state='dying';deadT=0;shake=22;Sfx.hit();Sfx.stopMusic();Particles.burst(C.PX,player.y,60,'#00f0ff',460,1);Particles.burst(C.PX,player.y,40,'#ff5cf0',380,1);
score=Math.floor(score);isNew=score>best;if(isNew){best=score;try{localStorage.setItem('neonflip.best',best)}catch(e){}}}
function update(dt){
if(state==='play'){t+=dt;speed=Math.min(740,380+t*2.6)*C.SP;score+=dt*10;comboT-=dt;if(comboT<=0)combo=0;
const lv=level();if(lv>lastLv){lastLv=lv;Sfx.lvl();Particles.text(C.W/2,C.H/2,'LEVEL: '+LV[lv],'#fff')}
player.update(dt,speed);if(player.landed){player.landed=false;Particles.burst(C.PX,player.y+player.dir*C.R,6,'#0ff',120,.3)}
const hit=Obstacles.update(dt,speed,t,lv,player,ev);Particles.update(dt,speed);bgx+=speed*dt*.5;if(hit)die()}
else if(state==='dying'){deadT+=dt;Particles.update(dt,0);if(deadT>.9){state='over';UI.over({score,best,energy,time:t,isNew})}}
else if(state==='menu'){bgx+=140*dt}else if(state==='over'){Particles.update(dt,0)}
shake=Math.max(0,shake-dt*45)}
function bg(){const h=HUE[state==='menu'?0:level()];ctx.fillStyle='#05030d';ctx.fillRect(0,0,C.W,C.H);
ctx.lineWidth=1;ctx.strokeStyle='hsla('+h+',100%,60%,.13)';ctx.beginPath();for(let x=-(bgx%80);x<C.W;x+=80){ctx.moveTo(x,C.CEIL);ctx.lineTo(x,C.FLOOR)}for(let y=C.CEIL;y<=C.FLOOR;y+=80){ctx.moveTo(0,y);ctx.lineTo(C.W,y)}ctx.stroke();
ctx.fillStyle='#0a0620';ctx.fillRect(0,0,C.W,C.CEIL);ctx.fillRect(0,C.FLOOR,C.W,C.H-C.FLOOR);
ctx.strokeStyle='hsl('+h+',100%,60%)';ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=14;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,C.CEIL);ctx.lineTo(C.W,C.CEIL);ctx.moveTo(0,C.FLOOR);ctx.lineTo(C.W,C.FLOOR);ctx.stroke();ctx.shadowBlur=0}
function txt(s,x,y,col,sz,al){ctx.font='bold '+sz+'px '+F;ctx.fillStyle=col;ctx.textAlign=al||'left';ctx.fillText(s,x,y)}
function hud(){ctx.textBaseline='middle';const L='#6bd',p=C.portrait,o=(C.CEIL-70)/2,x=p?[24,190,350,520]:[40,300,480,720],z=p?24:28,yb=C.FLOOR+(C.H-C.FLOOR)/2;
txt('SCORE',x[0],20+o,L,13);txt(score|0,x[0],46+o,'#fff',z);txt('ENERGY',x[1],20+o,L,13);txt(energy,x[1],46+o,'#ff9cf6',z);
txt('COMBO',x[2],20+o,L,13);txt(combo>0?'x'+mult()+' ('+combo+')':'-',x[2],46+o,combo>0?'#ffe14d':'#567',z);txt('TIME',x[3],20+o,L,13);txt(t.toFixed(1)+'s',x[3],46+o,'#fff',z);
txt('BEST '+best,x[0],yb,L,18);const h=HUE[level()];txt('LEVEL '+(level()+1)+': '+LV[level()],C.W-x[0],yb,'hsl('+h+',100%,65%)',18,'right');ctx.textBaseline='alphabetic'}
function render(){ctx.setTransform(scale,0,0,scale,0,0);const sx=shake>0?(Math.random()-.5)*shake:0,sy=shake>0?(Math.random()-.5)*shake:0;ctx.save();ctx.translate(sx,sy);
bg();Obstacles.draw(ctx,t);if(state==='play'||state==='pause')player.draw(ctx);Particles.draw(ctx);ctx.restore();if(state==='play'||state==='pause'||state==='dying')hud()}
function frame(ts){requestAnimationFrame(frame);const dt=Math.min((ts-last)/1000||0,1/30);last=ts;update(dt);render()}
addEventListener('keydown',e=>{Sfx.init();const k=e.code;if(k==='Space'||k==='ArrowUp'||k==='ArrowDown')e.preventDefault();if(e.repeat)return;
if(k==='Space'||k==='ArrowUp')flip();else if(k==='KeyP'||k==='Escape'){state==='play'?pause():resume()}});
addEventListener('keyup',e=>{if(e.code==='Space')e.preventDefault()});
cv.addEventListener('pointerdown',e=>{e.preventDefault();Sfx.init();flip()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,200));
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});document.addEventListener('contextmenu',e=>e.preventDefault());
UI.init();UI.setBest(best);resize();requestAnimationFrame(ts=>{last=ts;frame(ts)});
return{start,pause,resume,menu}})();
