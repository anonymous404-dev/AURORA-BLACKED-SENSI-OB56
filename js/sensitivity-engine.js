/* AIMFORGE CORE — transparent selector for the supplied community dataset. */
function recommend(profiles,ram,hz,style='Steady'){
 const ramValue=Number(ram),hzValue=Number(hz);
 const candidates=profiles.filter(p=>Number(p.RAM_GB)===ramValue);
 const pool=candidates.length?candidates:profiles;
 return pool.reduce((best,p)=>{
   const score=Math.abs(Number(p.Refresh_Rate_Hz)-hzValue)+(p.Aim_Style===style?0:100);
   return !best||score<best.score?{p,score}:best;
 },null).p;
}
function sensitivityMarkup(p,device){
 const values=[['General',p.General],['Red Dot',p.Red_Dot],['2X Scope',p['2X_Scope']],['4X Scope',p['4X_Scope']],['Sniper Scope',p.Sniper_Scope],['Free Look',p.Free_Look]];
 return `<div class="result"><div class="pill">AIMFORGE CORE · PROFILE ${p.Profile} · ${p.Aim_Style}</div><h2>Your sensitivity profile</h2><p class="muted">${device} · ${p.RAM_GB} GB RAM · nearest supplied refresh group: ${p.Refresh_Rate_Hz} Hz</p><div class="stats">${values.slice(0,3).map(([n,v])=>`<div class="stat"><small>${n.toUpperCase()}</small><strong>${v}</strong></div>`).join('')}</div><div class="sensilist">${values.slice(3).map(([n,v])=>`<div class="sens"><span>${n}</span><b>${v}</b></div>`).join('')}</div><div class="actions"><button class="btn" id="copyProfile">COPY SETTINGS</button><button class="btn secondary" id="saveProfile">SAVE PROFILE</button></div><div class="notice">Selection method: exact RAM group when available, then nearest refresh-rate record. Values are copied from the supplied CSV; General remains ${p.General}. This is not a device benchmark or a guaranteed in-game result.</div></div>`;
}
