// The student you play as: one figure for walking and cycling (clothes, glasses and backpack as students wear on campus, not a real person), its walk, jog and run, and the view from behind.
/* ================= STUDENT ================= */
const ST={th:.425,sh:.41,ua:.29,fa:.27,hip:.93,m:null,ad:[Math.sin(34*Math.PI/180),-Math.cos(34*Math.PI/180),0]};
// clothes, hands, shoes and backpack, modelled in Blender (tools: scripts/student-body.py): a line of JSON, then the numbers
let bodyReady=null;
function loadBody(){ return bodyReady||(bodyReady=fetch('data/student.bin?v=efe3ad5c').then(r=>{ if(!r.ok) throw new Error('student.bin '+r.status); return r.arrayBuffer(); }).then(b=>{ const n=new DataView(b).getUint32(0,true), H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))), O=4+n, G={};
  for(const h of H){ const g=new THREE.BufferGeometry(), p=new Int16Array(b,O+h.p,h.v*3), c=new Uint8Array(b,O+h.c,h.v*4), P=new Float32Array(h.v*3), K=new Float32Array(h.v*3); for(let i=0;i<h.v;i++) for(let k=0;k<3;k++){ P[i*3+k]=p[i*3+k]/16000; K[i*3+k]=Math.pow(c[i*4+k]/255,2.2); }
    g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('color',new THREE.BufferAttribute(K,3)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b,O+h.i,h.t),1)); if(h.j!==undefined){ g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(b,O+h.j,h.v*4),4)); g.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(b,O+h.w,h.v*4),4,true)); } g.computeVertexNormals(); G[h.n]=g; }
  return G; })); }
// cloth: a fine weave close up, fading out before it could shimmer
function cloth(spec,shine,weave){ const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:spec,shininess:shine}); if(weave){ m.onBeforeCompile=sh=>{ sh.vertexShader='varying vec3 vRest;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRest=position;');
  sh.fragmentShader='varying vec3 vRest;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      { vec3 q=vRest*${weave[0].toFixed(1)}; float fw=length(fwidth(q)), a=q.x+q.z; diffuseColor.rgb*=1.+${weave[1].toFixed(3)}*(1.-smoothstep(1.,3.,fw))*${weave[2]?'sin(a+q.y)*(.7+.3*sin(a*.5-q.y*.31))':'sin(a)*sin(q.y)'}; }`); }; m.customProgramCacheKey=()=>'cloth'+weave.join(); } return m; }
function student(grip){
  const mat=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o}), m=ST.m||(ST.m={dark:mat(0x17181b),shirt:cloth(0x0c0c0c,6,[2400,.16,false]),jeans:cloth(0x0a0a0a,5,[2600,.22,true]),bag:cloth(0x1c1c1c,18,[1700,.18,false]),skin:cloth(0x1c1512,12),shoe:cloth(0x2a2a2a,22)});
  const g=new THREE.Group(), add=(p,geo,mt,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,mt); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; }, bone=(x,y,z)=>{ const b=new THREE.Bone(); b.position.set(x,y,z); g.add(b); return b; };
  // bones: body, upper arms, forearms, thighs, shins; they start as the model was made, standing with the arms a little out
  const A=ST.ad, sy=ST.hip+.435, hy=ST.hip-.03, B=[bone(0,ST.hip,0)]; for(const s of [-1,1]) B.push(bone(s*.182,sy,0)); for(const s of [-1,1]) B.push(bone(s*(.182+A[0]*ST.ua),sy+A[1]*ST.ua,0)); for(const s of [-1,1]) B.push(bone(s*.088,hy,0)); for(const s of [-1,1]) B.push(bone(s*.088,hy-ST.th,0));
  const sk=new THREE.Skeleton(B,B.map(b=>new THREE.Matrix4().makeTranslation(-b.position.x,-b.position.y,-b.position.z))), rest=B.map(b=>b.position.clone()), tor=B[0], hd=new THREE.Group(); hd.position.set(0,.566,-.015); tor.add(hd); const eyes=buildFace(hd,add,m);
  const down=new THREE.Vector3(0,-1,0), legs=[0,1].map(i=>{ const e=new THREE.Group(); g.add(e); return {b1:B[5+i],b2:B[7+i],d:down,end:e}; }), arms=[0,1].map(i=>({b1:B[1+i],b2:B[3+i],d:new THREE.Vector3((i?1:-1)*A[0],A[1],0),end:null}));
  const f={g,tor,hd,legs,arms,eyes,chest:tor,sk,ready:false};
  loadBody().then(G=>{ for(const [n,mt] of [['shirt',m.shirt],['jeans',m.jeans]]){ const o=new THREE.SkinnedMesh(G[n],mt); o.castShadow=true; o.frustumCulled=false; g.add(o); o.bind(sk,new THREE.Matrix4()); }
    add(tor,G.tee,m.shirt,0,-ST.hip,0); add(tor,G.bag,m.bag,0,-ST.hip,0);
    for(const i of [0,1]){ const s=i?1:-1, h=add(B[3+i],G[grip?'grip':'hand'],m.skin,-rest[3+i].x,-rest[3+i].y,0), o=add(legs[i].end,G.shoe,m.shoe,0,-.067,0); h.scale.x=o.scale.x=s; } f.ready=true; kick(); }).catch(e=>console.error(e));
  g.rotation.order='YXZ'; return f; }
// two-bone limb from a towards c, bending towards b; an end out of reach is pulled in
function bend(l,a,c,l1,l2,b){ let u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]], L=Math.hypot(...u)||1; u=u.map(v=>v/L); L=Math.min(L,l1+l2-.003); const e=a.map((v,i)=>v+u[i]*L), k=(l1*l1-l2*l2+L*L)/(2*L), h=Math.sqrt(Math.max(0,l1*l1-k*k)), q=b[0]*u[0]+b[1]*u[1]+b[2]*u[2];
  let n=b.map((v,i)=>v-u[i]*q); const N=Math.hypot(...n)||1, K=a.map((v,i)=>v+u[i]*k+n[i]/N*h); const aim=(b,p,q)=>{ b.position.set(...p); b.quaternion.setFromUnitVectors(l.d,_ca.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize()); }; aim(l.b1,a,K); aim(l.b2,K,e); if(l.end) l.end.position.set(...e); }
// blinking, and the chest rising and falling
function alive(f,t){ f.g.updateWorldMatrix(true,true); f.sk.update(); const b=t%4300<130||(t%11700>7000&&t%11700<7120); for(const e of f.eyes) e.rotation.x=b?e.userData.shut:e.userData.h; f.chest.scale.z=1+(lessMotion?0:.008*Math.sin(t*.0022)); }
const shoulder=(f,s)=>{ const r=f.tor.rotation.x, p=f.tor.position; return [s*.182,p.y+.435*Math.cos(r),p.z+.435*Math.sin(r)]; };
// ---- on foot
const player={f:null,ph:0,v:0,yaw:0,d:0,look:0,y:0,on:true,px:0,pz:0};
try{ player.on=localStorage.getItem('iitk-walkview')!=='eyes'; }catch(e){}
function posePerson(f,ph,v,t){ const mix=THREE.MathUtils.lerp, k=Math.min(1,v/1.2), j=THREE.MathUtils.clamp((v-1.6)/2.9,0,1), r=THREE.MathUtils.clamp((v-5)/6,0,1), S=player.gait(v), st=S.st*k, su=S.su, wob=lessMotion?0:1;
  const bob=k*wob*(j>.5?-.035:-.014)*Math.cos(ph*4*Math.PI), br=(1-k)*wob*Math.sin(t*.0016)*.004; f.tor.position.set(0,ST.hip-.03*j-.05*r+bob+br,0); f.tor.rotation.set(-.03-.09*j*k-.14*r,wob*k*.09*Math.sin(ph*2*Math.PI),0); f.hd.rotation.set(.08*j*k+.1*r,(1-k)*wob*Math.sin(t*.00045)*Math.sin(t*.00021)*.7,0);
  for(const i of [0,1]){ const s=i?1:-1, p=(ph+i*.5)%1; let z,y,pt; if(p<su){ const q=p/su; z=mix(-st,st,q); y=0; pt=k*mix(.18,0,Math.min(1,q*4))-k*.5*Math.max(0,q-.75)*2; } else { const q=(p-su)/(1-su), e=q*q*(3-2*q); z=mix(st,-st,e); y=Math.sin(q*Math.PI)*k*mix(.09,.26,j)*(1+r*.5)+(1-q)*(1-q)*.06*k; pt=-k*mix(.5,1,j)*Math.cos(q*Math.PI/2)**2+.18*k*q; }
    bend(f.legs[i],[s*.088,f.tor.position.y-.03,0],[s*mix(.1,.07,k),.069+y,z],ST.th,ST.sh,[s*.06,0,-1]); f.legs[i].end.rotation.x=pt;
    const w=k*Math.sin((ph+i*.5+.25-su/2)*2*Math.PI), a=shoulder(f,s), hy=mix(.52,.3,j*k); bend(f.arms[i],a,[s*mix(.235,.2,j*k),a[1]-hy+Math.abs(w)*.05+Math.max(0,w)*.13*j,a[2]+mix(-.03,-.17,j*k)-w*mix(.2,.27,j)],ST.ua,ST.fa,[s*.25,-.1,1]); } }
player.gait=v=>{ const j=THREE.MathUtils.clamp((v-1.2)/3.3,0,1), r=THREE.MathUtils.clamp((v-4.5)/6.5,0,1); return {st:.27+.19*j+.14*r,su:.6-.22*j-.08*r}; };   // half the length of a footstep, and the share of time each foot is on the ground
// low surfaces you can stand on (steps, kerbs, the bridge): their flat tops, sorted into 4 m squares the first time they are needed
let tops=null;
function standY(x,z){ if(!tops){ tops=new Map(); const p=dg.p; for(let i=0;i<p.length;i+=9){ const y=p[i+1]; if(y<.16||y>.75||Math.abs(p[i+4]-y)>.12||Math.abs(p[i+7]-y)>.12) continue; const ax=p[i],az=p[i+2],bx=p[i+3],bz=p[i+5],cx=p[i+6],cz=p[i+8]; if(Math.abs((bx-ax)*(cz-az)-(cx-ax)*(bz-az))<.03) continue;
    for(let a=Math.floor(Math.min(ax,bx,cx)/4);a<=Math.floor(Math.max(ax,bx,cx)/4);a++) for(let b=Math.floor(Math.min(az,bz,cz)/4);b<=Math.floor(Math.max(az,bz,cz)/4);b++){ const k=a+','+b; (tops.get(k)||tops.set(k,[]).get(k)).push(i); } } }
  let top=0; const p=dg.p; for(const i of tops.get(Math.floor(x/4)+','+Math.floor(z/4))||[]){ const ax=p[i],az=p[i+2],bx=p[i+3],bz=p[i+5],cx=p[i+6],cz=p[i+8], D=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz), u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/D, v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/D; if(u>=0&&v>=0&&u+v<=1) top=Math.max(top,u*p[i+1]+v*p[i+4]+(1-u-v)*p[i+7]); } return top; }
// the highest the camera may go here: under a raised walkway it stays below the ceiling
function roofAt(x,z){ let top=1e9; for(const [a,b] of [[x,z],[(x+wk.x)/2,(z+wk.z)/2],[wk.x,wk.z]]){ const q=deckAt(a,b,1.2,.5); if(q!==null&&q>2.3) top=q-.75; } return top; }
function readyPlayer(){ if(!player.f){ player.f=student(); player.f.g.visible=false; scene.add(player.f.g); standY(0,0); } }
setTimeout(()=>(window.requestIdleCallback||setTimeout)(readyPlayer),6000);   // made while nothing else is happening, so a walk starts without a pause
const meView=()=>wk.on&&!wk.ride&&player.on;
function stepMe(dt,now){ // place and animate the student, then put the camera behind
  const show=meView(); if(!show){ if(player.f) player.f.g.visible=false; player.d=0; player.px=wk.x; player.pz=wk.z; LEAFCUT.value=0; return; }
  readyPlayer(); const f=player.f, mx=wk.x-player.px, mz=wk.z-player.pz, m=Math.hypot(mx,mz), jump=m>3; player.px=wk.x; player.pz=wk.z;
  const v=jump||dt<=0?0:Math.min(12,m/dt); player.v+=(v-player.v)*Math.min(1,dt*9); if(player.v<.03) player.v=0;
  if(jump||!f.g.visible) player.yaw=wk.yaw; else if(m>.002) player.yaw+=angDiff(player.yaw,Math.atan2(-mx,-mz))*Math.min(1,dt*10);
  const S=player.gait(player.v); player.ph=(player.ph+player.v*dt/(2*S.st/S.su))%1;
  const gy=Math.max(wk.h>.05?wk.h:roadAt(wk.x,wk.z)?.2:.15,wk.h<.7?standY(wk.x,wk.z):0); player.y=jump||!f.g.visible?gy:player.y+(gy-player.y)*Math.min(1,dt*12); f.g.position.set(wk.x,player.y,wk.z); f.g.rotation.y=player.yaw; posePerson(f,player.ph,player.v,now); alive(f,now); player.look+=(THREE.MathUtils.clamp(angDiff(player.yaw,wk.yaw),-1.1,1.1)-player.look)*Math.min(1,dt*6); f.hd.rotation.y+=player.look; f.hd.rotation.x+=THREE.MathUtils.clamp(wk.pitch*.6,-.4,.4);
  if(wk.trans){ player.d=0; f.g.visible=f.ready; return; }
  // never inside a building; low enough to stay under a walkway
  const c=THREE.MathUtils.clamp, pt=c(wk.pitch-.13,-1.1,.5), sx=Math.sin(wk.yaw), sz=Math.cos(wk.yaw), cp=Math.cos(pt), want=innerWidth<innerHeight?5.4:4.3; let far=want; for(let q=.4;q<=want+.3;q+=.3) if(blocked(wk.x+sx*q*cp,wk.z+sz*q*cp)){ far=Math.max(.3,q-.6); break; }
  player.d+=(far-player.d)*Math.min(1,dt*(far<player.d?14:4)); const d=player.d, x=wk.x+sx*d*cp, z=wk.z+sz*d*cp; const y=wk.h+1.6-d*Math.sin(pt), top=wk.h<.5?roofAt(x,z):1e9; camera.position.set(x,Math.max(wk.h+.4,Math.min(y,top)),z); camera.rotation.set(pt,wk.yaw,0,'YXZ'); f.g.visible=f.ready&&d>.9; LEAFCUT.value=d+.4; }
// ---- button and V key: from behind, or through your own eyes
const bView=document.getElementById('bView');
function viewUI(){ document.body.classList.toggle('behind',player.on); bView.setAttribute('aria-pressed',player.on); const t=player.on?'See through your own eyes':'See yourself walking'; bView.title=t+' (V)'; bView.setAttribute('aria-label',t); }
function flipView(){ player.on=!player.on; try{ localStorage.setItem('iitk-walkview',player.on?'behind':'eyes'); }catch(e){} viewUI(); kick(); }
bView.onclick=flipView; addEventListener('keydown',e=>{ if(e.code==='KeyV'&&wk.on&&!wk.ride&&e.target.tagName!=='INPUT'&&!e.metaKey&&!e.ctrlKey) flipView(); }); viewUI();
