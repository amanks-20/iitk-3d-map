// IIT Kanpur in 3D: start-up.
// Loads three.js, the map data and every code file listed in index.html (<link ... data-part>), all at the same time,
// then runs the code files in that order as one program (so functions in any file can call functions in any other file).
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

window.__t={main:performance.now()};   // load timings, for checking speed (open the console and type __t)
// If loading fails, try once more with a fresh copy of the page. Right after an update, a phone can briefly hold the old
// page together with some new files (GitHub keeps copies for up to 10 minutes); a fresh copy fixes that mix.
const fail=e=>{ console.error(e); const m=document.getElementById('lmsg');
  let tried=!!(e&&e.noWebGL); if(!tried) try{ const last=+sessionStorage.getItem('iitk3d.retry')||0; tried=Date.now()-last<30000; sessionStorage.setItem('iitk3d.retry',String(Date.now())); }catch(_){ tried=true; }
  if(!tried){ if(m) m.textContent='Updating to the latest version…'; const u=new URL(location.href); u.searchParams.set('r',Date.now().toString(36)); location.replace(u); return; }
  const L=document.getElementById('loader'), noGL=e&&e.noWebGL; if(!m||!L) return; L.classList.add('fail');
  if(noGL) m.innerHTML='This browser or device can’t show the 3D map. Try another browser, or turn on hardware acceleration.<br>Meanwhile, here is <a href="https://www.openstreetmap.org/?mlat=26.5134&amp;mlon=80.2347#map=16/26.5134/80.2347" target="_blank" rel="noopener">IIT Kanpur on OpenStreetMap</a>.';
  else m.textContent='The map couldn’t load. Check your connection and try again.';
  if(!noGL&&!L.querySelector('button')){ const b=document.createElement('button'); b.textContent='Try again'; b.onclick=()=>{ try{ sessionStorage.removeItem('iitk3d.retry'); }catch(_){} location.reload(); }; L.appendChild(b); b.focus(); } };
const get=(url,json)=>fetch(url,{credentials:'same-origin'}).then(r=>{ if(!r.ok) throw new Error(url+' '+r.status); return json?r.json():r.text(); });
const files=[...document.querySelectorAll('link[data-part]')].map(l=>l.getAttribute('href'));
let CAMPUS,STYLES,codes;
// measured storeys and trees (scripts/build_twin_data.py). Optional: without them the map falls back to its own guesses
const twin=Promise.all([get('data/twin.json?v=cb2395ed',1),fetch('data/trees.bin?v=9194d4a4').then(r=>{ if(!r.ok) throw new Error('trees.bin '+r.status); return r.arrayBuffer(); })]).then(([t,b])=>({...t,treeBin:b})).catch(e=>{ console.warn('Measured data not loaded, using estimates:',e.message); return null; });
try{ [CAMPUS,STYLES,...codes]=await Promise.all([get('campus.json?v=b4c45c01',1),get('data/styles.json?v=c909b52e',1),...files.map(f=>get(f))]); }catch(e){ fail(e); throw e; }
const TWIN=await twin;
__t.fetched=performance.now();
const src=files.map((f,i)=>'// ===== '+f.replace(/\?.*/,'')+' =====\n__t['+JSON.stringify(f.replace(/\?.*/,''))+']=performance.now();\n'+codes[i]).join('\n');
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
const app=new AsyncFunction('THREE','MapControls','EffectComposer','RenderPass','UnrealBloomPass','OutputPass','CAMPUS','STYLES','TWIN',"'use strict';\n"+src+'\n//# sourceURL=iitk3d-app.js');
app(THREE,MapControls,EffectComposer,RenderPass,UnrealBloomPass,OutputPass,CAMPUS,STYLES,TWIN).then(()=>{ try{ sessionStorage.removeItem('iitk3d.retry'); const u=new URL(location.href); if(u.searchParams.has('r')){ u.searchParams.delete('r'); history.replaceState(null,'',u); } }catch(_){} }).catch(fail);
