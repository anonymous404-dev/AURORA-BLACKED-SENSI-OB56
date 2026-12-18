/* AURORA SENSI OB56 — player-side application shell */
const AURORA_CHANNEL='https://whatsapp.com/channel/0029VbC3YN5vKAEvtoKsC2r';
const AURORA_UNLOCK_KEY='aurora_ob56_access_v4';
function auroraGate(){
  if(localStorage.getItem(AURORA_UNLOCK_KEY)==='1') return false;
  document.body.innerHTML=`<main class="gate-screen"><section class="gate-card glass-panel">
    <div class="brand-lockup"><span class="ff-mark"><img src="assets/ff-logo-supplied.png" alt="Free Fire FF logo"></span><span class="brand-words">AURORA <b>SENSI</b><small>OB56 WORKING SENSITIVITY</small></span></div>
    <div class="gate-orbit" aria-hidden="true"><span class="orbit-core">FF</span><i></i><b></b></div>
    <p class="eyebrow">PLAYER ACCESS PORTAL · OB56</p><h1>ENTER THE <span class="red-text">RED VOID</span></h1>
    <p class="gate-copy">Follow the official project channel to continue to the sensitivity toolkit.</p>
    <a class="btn channel-btn" id="channelOpen" href="${AURORA_CHANNEL}" target="_blank" rel="noopener">OPEN WHATSAPP CHANNEL <span>↗</span></a>
    <button class="btn secondary continue-btn" id="channelContinue" disabled>CONTINUE TO AURORA</button>
    <small class="gate-note" id="channelHint">Open the channel link, return here, then continue. This site cannot verify channel membership.</small>
    <div class="gate-foot">COMMUNITY PROJECT <span>•</span> FREE TO USE <span>•</span> NOT AFFILIATED WITH GARENA</div>
  </section></main>`;
  const open=document.getElementById('channelOpen'), next=document.getElementById('channelContinue'), hint=document.getElementById('channelHint');
  open.addEventListener('click',()=>{next.disabled=false;hint.textContent='Channel link opened. Return to this tab and continue.';});
  next.addEventListener('click',()=>{localStorage.setItem(AURORA_UNLOCK_KEY,'1');location.reload();});
  return true;
}
const AURORA_GATED=auroraGate();
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const pages=[['HOME','index.html'],['GENERATOR','generator.html'],['DEVICES','devices.html'],['COMPARE','compare.html'],['HUD LAB','hud-builder.html'],['DPI TOOL','dpi-calculator.html'],['CROSSHAIR','crosshair-guide.html'],['PROFILES','profiles.html'],['SAVED','saved-profiles.html']];
function shell(title,body){
 if(AURORA_GATED)return;
 document.title=title+' | AURORA SENSI OB56';
 document.body.innerHTML=`<header class="top"><div class="wrap nav"><a class="brand-lockup nav-brand" href="index.html"><span class="ff-mark mini"><img src="assets/ff-logo-supplied.png" alt="Free Fire FF logo"></span><span class="brand-words">AURORA <b>SENSI</b><small>OB56 WORKING SENSITIVITY</small></span></a><button class="menu" id="menu" aria-expanded="false">MENU ☰</button><nav class="links" id="links">${pages.map(([n,u])=>`<a href="${u}" class="${location.pathname.endsWith(u)?'active':''}">${n}</a>`).join('')}</nav><button class="music-toggle" id="siteMusic" aria-label="Play theme music">♫</button><audio id="siteTheme" src="assets/theme-song.mp3" loop preload="none"></audio></div></header><main class="wrap page-content">${body}</main><footer class="footer"><div class="wrap footer-inner"><span>AURORA SENSI OB56 · AIMFORGE CORE</span><span>Community-made recommendations · Not affiliated with Garena</span><button class="text-button" id="resetGate">RESET ACCESS GATE</button></div></footer>`;
 const menu=$('#menu'),links=$('#links');menu.onclick=()=>{const opened=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));};
 const music=$('#siteMusic'),audio=$('#siteTheme');music.onclick=async()=>{if(audio.paused){try{await audio.play();music.classList.add('playing');music.textContent='Ⅱ';}catch(e){music.textContent='TAP ♫';}}else{audio.pause();music.classList.remove('playing');music.textContent='♫';}};
 $('#resetGate').onclick=()=>{localStorage.removeItem(AURORA_UNLOCK_KEY);location.href='index.html';};
 initInteractions();
}
async function loadData(){const [d,r,c]=await Promise.all([fetch('data/devices.json').then(x=>{if(!x.ok)throw Error('Device database unavailable');return x.json()}),fetch('data/refresh-rates.json').then(x=>{if(!x.ok)throw Error('Refresh-rate data unavailable');return x.json()}),fetch('data/sensitivity-profiles.csv').then(x=>{if(!x.ok)throw Error('Sensitivity profiles unavailable');return x.text()})]);return {devices:d,refresh:r,profiles:parseCSV(c)}}
function parseCSV(s){const lines=s.trim().split(/\r?\n/);const keys=lines.shift().split(',');return lines.map(line=>{const vals=line.split(',');return Object.fromEntries(keys.map((k,i)=>[k,isNaN(Number(vals[i]))||vals[i]===''?vals[i]:Number(vals[i])]));});}
function allDevices(data){return data.devices.brands.flatMap(b=>b.models.map(m=>({...m,brand:b.brand})));}
function deviceOptions(devices){return devices.map(d=>`<option value="${d.id}">${d.brand} ${d.model}</option>`).join('')}
async function safeCopy(value){try{await navigator.clipboard.writeText(value);toast('Copied to clipboard');}catch(e){toast('Clipboard unavailable — select and copy the text');}}
function toast(message){let el=$('#auroraToast');if(!el){el=document.createElement('div');el.id='auroraToast';el.className='toast';document.body.append(el);}el.textContent=message;el.classList.add('show');clearTimeout(window.__auroraToastTimer);window.__auroraToastTimer=setTimeout(()=>el.classList.remove('show'),2200);}
function initInteractions(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){document.documentElement.style.setProperty('--pointer-x',(e.clientX/innerWidth*100)+'%');document.documentElement.style.setProperty('--pointer-y',(e.clientY/innerHeight*100)+'%');}} ,{passive:true});
 document.addEventListener('click',e=>{const target=e.target.closest('.btn,.card,.tool-card');if(!target||reduced)return;const r=target.getBoundingClientRect(),dot=document.createElement('span');dot.className='tap-wave';dot.style.left=(e.clientX-r.left)+'px';dot.style.top=(e.clientY-r.top)+'px';target.append(dot);setTimeout(()=>dot.remove(),650);});
 if(!reduced){$$('.card,.tool-card,.hud-reference').forEach(el=>{el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();el.style.setProperty('--rx',(((e.clientY-r.top)/r.height)-.5)*-3+'deg');el.style.setProperty('--ry',(((e.clientX-r.left)/r.width)-.5)*3+'deg');});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');});});}
}
