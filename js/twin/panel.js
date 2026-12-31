// Twin layer (Aman Kumar Singh): the "Campus data" panel. Colours buildings by storeys or by where that number came from,
// shows campus totals, measures distances and areas, and downloads the building data.
const twinChip=document.createElement('button'); twinChip.className='chip lay'; twinChip.id='twinChip'; twinChip.textContent='Campus data'; twinChip.setAttribute('aria-expanded','false'); chipsEl.appendChild(twinChip);
const twinPop=document.getElementById('twinPop');
const STO_RAMP=['#d6e6f5','#aecfeb','#7fb0de','#4f8ccb','#2c67ae','#1b4684','#102c59'].map(C);
let twinMode='off', twinAnim=0;
function twinColour(b){ if(b.src==='model') return C(STOREY_SRC.model[1]); return twinMode==='storeys'?STO_RAMP[Math.min(6,Math.max(1,b.floors)-1)]:C((STOREY_SRC[b.src]||STOREY_SRC.type)[1]); }
function setTwin(m){ twinMode=m; if(m!=='off'){ if(catFilter) setCat('all',false);
    const wa=wallGeo.attributes.aTw, ra=roofGeo.attributes.aTw; for(const b of bInfo){ const c=twinColour(b); for(let i=b.w0;i<b.w1;i++) wa.setXYZ(i,c.r,c.g,c.b); for(let i=b.r0;i<b.r1;i++) ra.setXYZ(i,c.r,c.g,c.b); } wa.needsUpdate=ra.needsUpdate=true; }
  TWU.uTwin.value=m==='off'?0:1; twinChip.classList.toggle('on',m!=='off'); renderTwin(); kick(); }
const nf=n=>Math.round(n).toLocaleString('en-IN');
const twinStats=(()=>{ const s={n:bInfo.length,src:{map:0,sat:0,type:0,model:0},foot:0,floor:0,trees:trees.length}; for(const b of bInfo){ s.src[b.src]=(s.src[b.src]||0)+1; s.foot+=b.area; s.floor+=b.src==='model'?b.area:b.area*b.floors; } return s; })();
function renderTwin(){ const s=twinStats, q=TWIN&&TWIN.check, sw=(c,t,n)=>`<div class="tw-l"><i style="background:${c}"></i>${t}${n===undefined?'':`<small>${n}</small>`}</div>`;
  const legend=twinMode==='storeys'?`<div class="tw-r">${STO_RAMP.map((c,i)=>`<span><i style="background:#${c.getHexString()}"></i>${i<6?i+1:'7+'}</span>`).join('')}</div>${sw(STOREY_SRC.model[1],'Hand-made model')}`
    :twinMode==='source'?Object.entries(STOREY_SRC).filter(([k])=>s.src[k]).map(([k,v])=>sw(v[1],v[0],s.src[k])).join('')+(q?`<p>Satellite estimates were checked on ${q.checked_on} buildings with mapped storeys: ${Math.round(q.satellite.exact*100)}% exact and ${Math.round(q.satellite.within_1*100)}% within one storey. The old guess was exact for ${Math.round(q.type_guess.exact*100)}%.</p>`:''):'';
  twinPop.innerHTML=`<div class="lp-h"><span>Campus data</span><button data-t="close" aria-label="Close">×</button></div>
    <div class="sp-h">Colour buildings by</div><div class="seg">${[['off','Nothing'],['storeys','Storeys'],['source','Data source']].map(([k,n])=>`<button data-v="${k}" aria-pressed="${k===twinMode}" class="${k===twinMode?'on':''}">${n}</button>`).join('')}</div>
    <div class="tw-g">${legend}</div>
    <div class="sp-h">On this map</div><div class="tw-s"><div><b>${nf(s.n)}</b>buildings</div><div><b>${nf(s.trees)}</b>${MEAS?'measured trees':'trees'}</div><div><b>${nf(s.foot/1000)}k m²</b>built footprint</div><div><b>~${nf(s.floor/1000)}k m²</b>floor area</div></div>
    <p>Includes buildings just outside the campus wall. Floor area is footprint times storeys, so treat it as rough.</p>
    <div class="sp-h">Tools</div><div class="seg"><button data-t="tour">Tour</button><button data-t="measure">Measure</button><button data-t="geojson">GeoJSON</button></div>`; }
function closeTwin(){ twinPop.classList.remove('open'); twinChip.setAttribute('aria-expanded','false'); }
twinChip.onclick=()=>{ const on=!twinPop.classList.contains('open'); closeLay(); closeCard(); twinPop.classList.toggle('open',on); twinChip.setAttribute('aria-expanded',on); if(on) renderTwin(); };
layChip.addEventListener('click',closeTwin);
twinPop.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.v){ setTwin(b.dataset.v); return; }
  if(b.dataset.t==='close') closeTwin(); else if(b.dataset.t==='tour'){ closeTwin(); startTour(); } else if(b.dataset.t==='measure'){ closeTwin(); startMeasure(); } else if(b.dataset.t==='geojson') downloadBuildings(); });
function buildingsGeoJSON(){ const ring=r=>{ const o=toPts(r).map(([x,z])=>{ const [la,lo]=toLL(x,z); return [+lo.toFixed(6),+la.toFixed(6)]; }); o.push(o[0]); return o; };
  return {type:'FeatureCollection',attribution:'Outlines © OpenStreetMap contributors (ODbL 1.0), corrected by hand. Satellite storeys derived from Google Open Buildings 2.5D Temporal (CC BY 4.0).',
    features:bInfo.map(b=>({type:'Feature',properties:{name:b.name,type:b.type,storeys:b.src==='model'?null:b.floors,storeys_source:b.src,height_m:b.src==='model'?null:+b.H.toFixed(1),footprint_m2:Math.round(b.area)},geometry:{type:'Polygon',coordinates:b.b.r.map(ring)}}))}; }
function downloadBuildings(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(buildingsGeoJSON())],{type:'application/geo+json'})); a.download='iitk-buildings.geojson'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }
// ---- measure: tap points on the map
const MEASURE={on:false,pts:[]}, msBar=document.getElementById('msBar');
const msMesh=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0xe0262f,depthTest:false,transparent:true,side:THREE.DoubleSide})); msMesh.renderOrder=18; msMesh.frustumCulled=false; msMesh.visible=false; scene.add(msMesh);
function startMeasure(){ if(TOUR.i>=0) endTour(); if(wk.on) exitWalk(true); closeCard(); MEASURE.on=true; MEASURE.pts=[]; document.body.classList.add('measuring'); drawMeasure(); }
function stopMeasure(){ MEASURE.on=false; MEASURE.pts=[]; msMesh.visible=false; document.body.classList.remove('measuring'); kick(); }
function drawMeasure(){ const P=MEASURE.pts, g=new Geo(), w=THREE.MathUtils.clamp(camDist*.004,.5,8), col=C('#ffffff'); let L=0; for(let i=1;i<P.length;i++) L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  if(P.length>1) ribbon(g,P,w,.9,col,false); for(const p of P) disc(g,p[0],p[1],w*1.6,.95,col,16);
  if(g.p.length){ msMesh.geometry.dispose(); msMesh.geometry=g.build(); } msMesh.visible=P.length>0;
  const ar=P.length>2?Math.abs(signedArea(P)):0, m=v=>v<1000?v.toFixed(v<100?1:0)+' m':(v/1000).toFixed(2)+' km';
  document.getElementById('msTxt').innerHTML=!P.length?'Tap the first point on the map':P.length===1?'Tap the next point':`<b>${m(L)}</b>${ar?` · area ${ar<10000?nf(ar)+' m²':(ar/10000).toFixed(2)+' ha'}`:''}`; kick(); }
function measureTap(e){ if(!MEASURE.on) return false; _ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1); ray.setFromCamera(_ndc,camera); const p=ray.ray.intersectPlane(_gp,_gv); if(p){ MEASURE.pts.push([p.x,p.z]); drawMeasure(); } return true; }
msBar.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.id==='msUndo'){ MEASURE.pts.pop(); drawMeasure(); } else stopMeasure(); });
addEventListener('keydown',e=>{ if(e.key!=='Escape') return; if(MEASURE.on) stopMeasure(); else if(TOUR.i>=0) endTour(); else closeTwin(); });
// ---- a short guided tour of well-known places; the visitor moves on when they are ready
const TOUR={i:-1,stops:['PK Kelkar Library','Faculty Building','Old Lecture Hall Complex','New Lecture Hall Complex','Main Auditorium','Hall 1','Hall 12','Indoor Sports Complex'].map(findPl).filter(Boolean)}, tourBar=document.getElementById('tourBar');
function tourStop(i){ TOUR.i=i; const pl=TOUR.stops[i]; if(wk.on) exitWalk(true); if(catFilter) setCat('all',false); setFocus(pl.y!==undefined?pl:null); flyToPl(pl); document.body.classList.add('touring');
  document.getElementById('tourTxt').innerHTML=`<b>${esc(pl.name)}</b> ${i+1} of ${TOUR.stops.length}`; tourBar.querySelector('[data-k="prev"]').disabled=i===0; tourBar.querySelector('[data-k="next"]').textContent=i===TOUR.stops.length-1?'Finish':'Next'; }
function startTour(){ closeCard(); if(MEASURE.on) stopMeasure(); if(TOUR.stops.length) tourStop(0); }
function endTour(){ TOUR.i=-1; document.body.classList.remove('touring'); setFocus(null); }
tourBar.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.k; if(k==='end'||(k==='next'&&TOUR.i===TOUR.stops.length-1)) endTour(); else tourStop(TOUR.i+(k==='next'?1:-1)); });
