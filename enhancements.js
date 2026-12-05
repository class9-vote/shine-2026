(() => {
 const shapes = [
 '<path d="M20 27 Q50 10 80 27 L76 58 Q68 78 50 83 Q32 78 24 58Z"/><path d="M32 43q7-7 14 0M56 43q7-7 14 0M35 57q15 24 30 0Z"/>',
 '<path d="M65 16a32 32 0 1 0 18 56A30 30 0 0 1 65 16Z"/><path d="M73 18v12m-6-6h12M84 38v8m-4-4h8"/>',
 '<path d="M12 72 36 20 62 68Z M41 76 66 23 90 72Z"/><path d="M16 63q21-7 40-3M45 67q19-7 40-4"/><circle cx="34" cy="49" r="3"/><circle cx="65" cy="51" r="3"/>',
 '<path d="M50 10Q54 42 90 50 54 55 50 90 45 55 10 50 45 44 50 10Z"/><ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(-30 50 50)"/>',
 '<circle cx="50" cy="50" r="36"/><path d="M50 25v26l19 10M36 10h28M50 4v10"/>',
 '<circle cx="37" cy="50" r="24"/><circle cx="63" cy="50" r="24"/><path d="m47 50 7-9 8 9-8 9z"/>',
 '<path d="M29 20h42v22q0 23-21 28-21-5-21-28Z M29 28H15q0 24 18 25M71 28h14q0 24-18 25M50 70v14m-19 0h38"/><path d="m50 30 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/>',
 '<path d="M50 12v76M17 31l66 38M17 69l66-38M50 12l-7 10m7-10 7 10M50 88l-7-10m7 10 7-10"/><circle cx="50" cy="50" r="8"/>',
 '<path d="M12 37 28 18h44l16 19-38 47Z M12 37h76M28 18l8 19 14 47 14-47 8-19M36 37l14-19 14 19"/>',
 '<path d="M50 9 90 50 50 91 10 50Z"/><path d="M40 38a11 11 0 1 1 16 10q-6 3-6 11M50 69v2"/>',
 '<path d="M30 83h40l-3-8H33zM34 75l5-9h22l5 9M39 66l3-20-8-7 10-17 8-6 4 9 10 6-4 10-8 1 8 24z"/><circle cx="51" cy="29" r="1.5"/>',
 '<circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="25"/><circle cx="50" cy="50" r="7"/><path d="M50 12v13M50 75v13"/>',
 '<rect x="16" y="30" width="68" height="52" rx="5"/><circle cx="50" cy="56" r="18"/><circle cx="50" cy="56" r="9"/><path d="m25 30 7-10h22l7 10M77 14v10m-5-5h10"/>'
 ];
 function decorate() {
  document.querySelectorAll('#carousel .nomination-card').forEach((card,i) => {
   if(card.querySelector('.nomination-icon') || !shapes[i]) return;
   const icon=document.createElement('span');icon.className='nomination-icon';icon.setAttribute('aria-hidden','true');
   icon.innerHTML='<svg viewBox="0 0 100 100"><defs><linearGradient id="icon-gold-'+i+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe1a1"/><stop offset=".45" stop-color="#ff9b22"/><stop offset="1" stop-color="#803509"/></linearGradient></defs><g fill="none" stroke="url(#icon-gold-'+i+')" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+shapes[i]+'</g></svg>';
   card.prepend(icon);
  });
 }
 const carousel=document.getElementById('carousel');
 new MutationObserver(decorate).observe(carousel,{childList:true});decorate();
 const button=document.getElementById('sound-toggle');
 let enabled=true,ctx,master,filter,voices=[],started=false,lastHover=0;
 try { enabled=localStorage.getItem('shine-sound')!=='off'; } catch {}
 function label(){button.textContent=enabled?'🔊 Звук: ВКЛ':'🔇 Звук: ВЫКЛ';button.setAttribute('aria-pressed',String(enabled))}
 function start(){
  if(!enabled)return;
  try {
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   if(!ctx){
    ctx=new Audio();master=ctx.createGain();master.gain.value=.10;master.connect(ctx.destination);
    filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;filter.connect(master);
    const lfo=ctx.createOscillator(),depth=ctx.createGain();lfo.frequency.value=.035;depth.gain.value=230;lfo.connect(depth);depth.connect(filter.frequency);lfo.start();
    [110,130.81,164.81,220].forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=i%2?'sine':'triangle';osc.frequency.value=hz;gain.gain.value=.025;osc.connect(gain);gain.connect(filter);osc.start();voices.push(osc)});
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});started=true;
  }catch(e){console.warn('Audio unavailable',e)}
 }
 function tone(freqs,duration,volume){
  if(!enabled||!ctx||ctx.state!=='running')return;
  const now=ctx.currentTime;
  freqs.forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.0001,now+i*.035);g.gain.exponentialRampToValueAtTime(volume,now+.025+i*.035);g.gain.exponentialRampToValueAtTime(.0001,now+duration+i*.035);o.connect(g);g.connect(master);o.start(now+i*.035);o.stop(now+duration+.05+i*.035)});
 }
 button.onclick=()=>{enabled=!enabled;try{localStorage.setItem('shine-sound',enabled?'on':'off')}catch{}label();if(enabled)start();else if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})};
 document.addEventListener('click',e=>{if(e.target.closest('#sound-toggle'))return;if(!started)start();else if(enabled&&ctx?.state==='suspended')start();
  if(e.target.closest('.candidate:not(:disabled)'))tone([440,660,880],.55,.11);
  else if(e.target.closest('.nomination-card button'))tone([740,1110],.22,.07);
 });
 document.addEventListener('pointerover',e=>{const card=e.target.closest('.nomination-card');if(!card||card.contains(e.relatedTarget)||Date.now()-lastHover<180)return;lastHover=Date.now();tone([880,1320],.18,.035)});
 const thanks=document.getElementById('thanks');
 let wasHidden=thanks.hidden;
 new MutationObserver(()=>{if(wasHidden&&!thanks.hidden)tone([261.63,329.63,392,523.25],2,.12);wasHidden=thanks.hidden}).observe(thanks,{attributes:true,attributeFilter:['hidden']});
 label();
})();