const UI=(()=>{const $=id=>document.getElementById(id);
function show(n){['menu','howto','pause','over'].forEach(k=>$(k).classList.toggle('hidden',k!==n));$('pbtn').classList.toggle('hidden',n!=='hud')}
function btn(id,fn){$(id).addEventListener('click',e=>{Sfx.init();Sfx.click();e.currentTarget.blur();fn()})}
function snd(){$('b-sound').textContent='SOUND: '+(Sfx.isOn()?'ON':'OFF')}
return{show,snd,setBest(n){$('m-best').textContent=n},
over(r){$('o-score').textContent=r.score;$('o-best').textContent=r.best;$('o-energy').textContent=r.energy;$('o-time').textContent=r.time.toFixed(1)+'s';$('newbest').classList.toggle('hidden',!r.isNew);show('over')},
init(){btn('b-play',()=>Game.start());btn('b-how',()=>show('howto'));btn('b-back',()=>show('menu'));btn('b-sound',()=>{Sfx.toggle();snd()});btn('b-resume',()=>Game.resume());btn('b-pmenu',()=>Game.menu());btn('b-again',()=>Game.start());btn('b-omenu',()=>Game.menu());btn('pbtn',()=>Game.pause());snd()}}})();
