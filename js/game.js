const Game=(()=>{
const cv=document.getElementById('game'),ctx=cv.getContext('2d'),stage=document.getElementById('stage'),F='Orbitron,"Segoe UI",Arial,sans-serif';
const LV=['EASY','NORMAL','HARD','VERY HARD','EXTREME'],HUE=[185,200,270,310,350];
let state='menu',best=0,player=new Player(),t=0,score=0,energy=0,combo=0,comboT=0,speed=380,shake=0,deadT=0,bgx=0,last=0,scale=1,isNew=false,lastLv=0;
try{best=+localStorage.getItem('neonflip.best')||0}catch(e){}
const level=()=>Math.min(4,t/30|0),mult=()=>Math.min(5,1+(combo/4|0));
const ev={orb(b){combo++;comboT=2.2;energy++;const m=mult(),p=50*m;score+=p;Sfx.orb(combo);Particles.burst(b.x,b.y,14,'#ff5cf0',200,.5);Particles.text(b.x,b.y-20,'+'+p+(m>1?' x'+m:''),'#ff9cf6')},
near(o){const p=75*mult();score+=p;Sfx.near();Particles.text(C.PX+40,player.y+(player.dir>0?-40:40),'NEAR MISS +'+p,'#ffe14d')}};
function resize(){const w=stage.clientWidth,d=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(w*d);cv.height=Math.round(w*9/16*d);scale=cv.width/C.W;stage.style.setProperty('--u',w/C.W+'px')}
function start(){Sfx.init();player.reset();Obstacles.reset();Particles.reset();t=0;score=0;energy=0;combo=0;comboT=0;speed=380;shake=0;lastLv=0;isNew=false;state='play';UI.show('hud');Sfx.startMusic()}
function pause(){if(state!=='play')return;state='pause';Sfx.stopMusic();UI.show('pause')}
function resume(){if(state!=='pause')return;state='play';last=performance.now();UI.show('hud');Sfx.startMusic()}
function menu(){state='menu';Sfx.stopMusic();Obstacles.reset();Particles.reset();UI.setBest(best);UI.show('menu')}
function flip(){if(state!=='play')return;player.flip();Sfx.flip();Particles.burst(C.PX,player.y,6,'#0ff',160,.3)}
function die(){state='dying';deadT=0;shake=22;Sfx.hit();Sfx.stopMusic();Particles.burst(C.PX,player.y,60,'#00f0ff',460,1);Particles.burst(C.PX,player.y,40,'#ff5cf0',380,1);
score=Math.floor(score);isNew=score>best;if(isNew){best=score;try{localStorage.setItem('neonflip.best',best)}catch(e){}}}
function update(dt){
if(state==='play'){t+=dt;speed=Math.min(740,380+t*2.6);score+=dt*10;comboT-=dt;if(comboT<=0)combo=0;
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
function hud(){ctx.textBaseline='middle';const L='#6bd';
txt('SCORE',40,20,L,13);txt(score|0,40,46,'#fff',28);txt('ENERGY',300,20,L,13);txt(energy,300,46,'#ff9cf6',28);
txt('COMBO',480,20,L,13);txt(combo>0?combo+'  x'+mult():'-',480,46,combo>0?'#ffe14d':'#567',28);txt('TIME',720,20,L,13);txt(t.toFixed(1)+'s',720,46,'#fff',28);
txt('BEST '+best,40,C.FLOOR+36,L,18);const h=HUE[level()];txt('LEVEL '+(level()+1)+': '+LV[level()],C.W-40,C.FLOOR+36,'hsl('+h+',100%,65%)',18,'right');ctx.textBaseline='alphabetic'}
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
