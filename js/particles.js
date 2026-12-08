const Particles=(()=>{const ps=[],tx=[];
return{reset(){ps.length=0;tx.length=0},
burst(x,y,n,col,sp,life){sp=sp||260;life=life||.7;for(let i=0;i<n&&ps.length<450;i++){const a=Math.random()*6.283,v=sp*(.2+Math.random());ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:life*(.5+Math.random()*.5),m:life,c:col,s:2+Math.random()*3})}},
text(x,y,s,col){tx.push({x,y,s,c:col,l:1})},
update(dt,sc){for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.l-=dt;if(p.l<=0){ps[i]=ps[ps.length-1];ps.pop();continue}p.x+=(p.vx-sc)*dt;p.y+=p.vy*dt;p.vx*=.98;p.vy*=.98}
for(let i=tx.length-1;i>=0;i--){const q=tx[i];q.l-=dt*.9;q.y-=50*dt;q.x-=sc*dt;if(q.l<=0)tx.splice(i,1)}},
draw(c){c.globalCompositeOperation='lighter';for(const p of ps){c.globalAlpha=Math.max(0,p.l/p.m);c.fillStyle=p.c;c.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
c.globalCompositeOperation='source-over';c.textAlign='center';c.font='bold 24px sans-serif';for(const q of tx){c.globalAlpha=Math.min(1,q.l*1.5);c.fillStyle=q.c;c.fillText(q.s,q.x,q.y)}c.globalAlpha=1}}})();
