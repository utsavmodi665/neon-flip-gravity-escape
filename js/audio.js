const Sfx=(()=>{let ctx,master,on=true,timer=null,step=0,next=0;
try{on=localStorage.getItem('neonflip.sound')!=='0'}catch(e){}
const BASS=[55,0,55,0,65.4,0,55,0,82.4,0,73.4,0,65.4,0,49,0],ARP=[220,262,330,392,330,262,220,196];
function init(){if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination)}
if(ctx.state==='suspended')ctx.resume()}
function tone(f,d,type,v,to,at){if(!ctx||!on)return;const t=ctx.currentTime+(at||0),o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.03)}
function noise(d,v){if(!ctx||!on)return;const n=ctx.sampleRate*d|0,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(master);s.start()}
function sched(){if(!ctx||ctx.state!=='running')return;if(next<ctx.currentTime)next=ctx.currentTime;
while(next<ctx.currentTime+.25){const i=step%16,at=next-ctx.currentTime;if(BASS[i])tone(BASS[i],.22,'sawtooth',.06,null,at);if(i%4===0)tone(110,.15,'sine',.22,40,at);tone(ARP[step%8]*2,.1,'square',.02,null,at);step++;next+=60/124/2}}
return{init,click(){tone(520,.06,'triangle',.15)},flip(){tone(300,.12,'square',.07,700)},orb(c){const f=660*(1+Math.min(c,12)*.06);tone(f,.1,'sine',.2);tone(f*1.5,.14,'sine',.15,null,.06)},
near(){tone(1000,.12,'sine',.1,1700)},hit(){noise(.6,.5);tone(140,.5,'sawtooth',.3,30)},lvl(){tone(440,.15,'square',.08);tone(660,.2,'square',.08,null,.12)},
toggle(){on=!on;try{localStorage.setItem('neonflip.sound',on?'1':'0')}catch(e){}if(on)tone(520,.06,'triangle',.15)},isOn:()=>on,
startMusic(){init();if(timer)return;step=0;next=ctx?ctx.currentTime+.05:0;timer=setInterval(sched,80)},stopMusic(){clearInterval(timer);timer=null}}})();
