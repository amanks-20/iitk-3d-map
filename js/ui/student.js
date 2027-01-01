// The student you play as: one figure for walking and cycling (clothes, glasses and backpack as students wear on campus, not a real person), its walk, jog and run, and the view from behind.
/* ================= STUDENT ================= */
const ST={th:.45,sh:.44,ua:.29,fa:.27,hip:.93,m:null};
function student(){
  const mat=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o}), m=ST.m||(ST.m={shirt:mat(0x5f8fb8),tee:mat(0xf0efe9),jean:mat(0x34496b),skin:mat(0xa8734d),hair:mat(0x1a1512),bag:mat(0x2c3138),bag2:mat(0x434a54),dark:mat(0x17181b),shoe:mat(0x3c424b),sole:mat(0xf2f0ea),lip:mat(0x8a5040),eye:mat(0xfaf8f4)});
  const g=new THREE.Group(), add=(p,geo,mt,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,mt); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; }, grp=(p,x,y,z)=>{ const o=new THREE.Group(); o.position.set(x,y,z); p.add(o); return o; };
  const ball=(p,r,mt,x,y,z,a=1,b=1,c=1)=>{ const o=add(p,new THREE.SphereGeometry(r,16,12),mt,x,y,z); o.scale.set(a,b,c); return o; }, bar=(p,a,b,r,mt)=>setBar(add(p,new THREE.CylinderGeometry(r,r,1,8),mt),a,b);
  // upper body: an open-collar shirt over a light T-shirt
  const tor=grp(g,0,ST.hip,0), sh=[[0,-.07],[.168,-.07],[.16,.06],[.164,.2],[.184,.35],[.186,.42],[.15,.49],[.075,.53],[0,.54]], body=(k,mt,...w)=>{ const o=add(tor,new THREE.LatheGeometry(sh.map(q=>new THREE.Vector2(q[0]*k,q[1]*(w.length?1.004:1))),w.length?6:22,...w),mt); o.scale.z=.64; return o; };
  const eyes=[], chest=body(1,m.shirt); body(1.02,m.tee,Math.PI-.26,.52); ball(tor,.155,m.jean,0,-.05,0,1,.75,.68);
  for(const s of [-1,1]){ bar(tor,[s*.035,.535,-.045],[s*.075,.47,-.095],.016,m.shirt); let q=null; for(const r of [[.11,.4,.12],[.115,.515,.02],[.12,.45,-.105],[.125,.22,-.11],[.165,.1,.02]]){ const n=[s*r[0],r[1],r[2]]; if(q) bar(tor,q,n,.017,m.bag2); q=n; } }
  const cap=(r,l,x,y,z,d,mt)=>{ const c=new THREE.CapsuleGeometry(r,l,6,16); c.scale(1,1,d); return add(tor,c,mt,x,y,z); }; cap(.15,.17,0,.27,.185,.62,m.bag); cap(.105,.05,0,.19,.262,.5,m.bag2); bar(tor,[-.03,.47,.17],[.03,.47,.17],.01,m.dark);
  // head: short hair, glasses
  bar(tor,[0,.5,0],[0,.62,-.012],.05,m.skin); const hd=grp(tor,0,.6,-.015); { const o=new THREE.SphereGeometry(.105,28,22), v=o.attributes.position; for(let i=0;i<v.count;i++){ let x=v.getX(i), y=v.getY(i), z=v.getZ(i); const t=Math.max(0,-y/.105), k=1-.3*t*t; x*=.87*k; z=z*(z<0?1-.12*t*t:1-.3*t)-.012*t; v.setXYZ(i,x,y*(y<0?1.24:1.1),z); } o.computeVertexNormals(); add(hd,o,m.skin,0,.115,0); }
  ball(hd,.02,m.lip,0,.034,-.092,1.15,.2,.45); ball(hd,.02,m.lip,0,.027,-.09,.95,.26,.45);
  const rect=(o,w,h,r)=>{ o.moveTo(-w+r,-h); o.lineTo(w-r,-h); o.quadraticCurveTo(w,-h,w,-h+r); o.lineTo(w,h-r); o.quadraticCurveTo(w,h,w-r,h); o.lineTo(-w+r,h); o.quadraticCurveTo(-w,h,-w,h-r); o.lineTo(-w,-h+r); o.quadraticCurveTo(-w,-h,-w+r,-h); return o; }, fr=rect(new THREE.Shape(),.0305,.0205,.006); fr.holes.push(rect(new THREE.Path(),.0255,.0155,.004)); const frameG=new THREE.ExtrudeGeometry(fr,{depth:.006,bevelEnabled:false,curveSegments:4});
  const hair=add(hd,new THREE.SphereGeometry(.116,20,12,0,Math.PI*2,0,Math.PI*.5),m.hair,0,.122,.008); hair.scale.set(.9,1.1,1); hair.rotation.x=.62; ball(hd,.1,m.hair,0,.105,.026,.9,1.02,.9); for(const q of [[-.05,.196,-.062,.5],[-.018,.207,-.07,.35],[.02,.209,-.068,.1],[.053,.2,-.056,-.2]]){ const b=ball(hd,.036,m.hair,q[0],q[1],q[2],1.1,.7,1); b.rotation.z=q[3]; } for(const s of [-1,1]) ball(hd,.03,m.hair,s*.08,.15,-.02,.45,1.3,1);
  ball(hd,.016,m.skin,0,.092,-.108,.9,1.3,1); for(const s of [-1,1]){ ball(hd,.022,m.skin,s*.092,.1,.005,.5,1.2,.9); for(const e of [ball(hd,.013,m.eye,s*.036,.116,-.091,1.25,.8,.6),ball(hd,.007,m.dark,s*.036,.116,-.099)]){ e.userData.h=e.scale.y; eyes.push(e); } bar(hd,[s*.018,.146,-.099],[s*.056,.145,-.09],.005,m.hair);
    const rim=add(hd,frameG,m.dark,s*.0365,.114,-.109); rim.rotation.y=-s*.1; bar(hd,[s*.066,.125,-.1],[s*.093,.117,.005],.0042,m.dark); } bar(hd,[-.011,.121,-.108],[.011,.121,-.108],.0042,m.dark);   // black rectangular glasses
  const limb=(a,b,c,d,u,l,k)=>({up:add(g,new THREE.CylinderGeometry(a,b,1,12),u),lo:add(g,new THREE.CylinderGeometry(c,d,1,12),l),jt:ball(g,b*1.01,k,0,0,0)});
  const legs=[0,1].map(()=>{ const l=limb(.082,.06,.06,.05,m.jean,m.jean,m.jean), f=l.end=grp(g,0,0,0); add(f,new THREE.BoxGeometry(.088,.028,.25),m.sole,0,-.066,-.045); const s=new THREE.CapsuleGeometry(.041,.15,5,10); s.rotateX(Math.PI/2); add(f,s,m.shoe,0,-.027,-.048); return l; });
  const arms=[0,1].map(i=>{ const l=limb(.056,.045,.036,.028,m.shirt,m.skin,m.shirt); l.end=ball(g,.037,m.skin,0,0,0,.8,1.25,1); ball(g,.06,m.shirt,0,0,0); l.sl=g.children[g.children.length-1]; return l; });
  g.rotation.order='YXZ'; return {g,tor,hd,legs,arms,eyes,chest}; }
// two-bone limb from a towards c, bending towards b; an end out of reach is pulled in
function bend(l,a,c,l1,l2,b){ let u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]], L=Math.hypot(...u)||1; u=u.map(v=>v/L); L=Math.min(L,l1+l2-.003); const e=a.map((v,i)=>v+u[i]*L), k=(l1*l1-l2*l2+L*L)/(2*L), h=Math.sqrt(Math.max(0,l1*l1-k*k)), q=b[0]*u[0]+b[1]*u[1]+b[2]*u[2];
  let n=b.map((v,i)=>v-u[i]*q); const N=Math.hypot(...n)||1, K=a.map((v,i)=>v+u[i]*k+n[i]/N*h); setBar(l.up,K,a); setBar(l.lo,e,K); l.jt.position.set(...K); l.end.position.set(...e); if(l.sl) l.sl.position.set(...a); }
// blinking, and the chest rising and falling
function alive(f,t){ const b=t%4300<130||(t%11700>7000&&t%11700<7120); for(const e of f.eyes) e.scale.y=b?.08:e.userData.h; f.chest.scale.x=1+(lessMotion?0:.012*Math.sin(t*.0022)); }
const shoulder=(f,s)=>{ const r=f.tor.rotation.x, p=f.tor.position; return [s*.182,p.y+.435*Math.cos(r),p.z+.435*Math.sin(r)]; };
// ---- on foot
const player={f:null,ph:0,v:0,yaw:0,d:0,look:0,on:true,px:0,pz:0};
try{ player.on=localStorage.getItem('iitk-walkview')!=='eyes'; }catch(e){}
function posePerson(f,ph,v,t){ const mix=THREE.MathUtils.lerp, k=Math.min(1,v/1.2), j=THREE.MathUtils.clamp((v-1.6)/2.9,0,1), r=THREE.MathUtils.clamp((v-5)/6,0,1), S=player.gait(v), st=S.st*k, su=S.su, wob=lessMotion?0:1;
  const bob=k*wob*(j>.5?-.035:-.014)*Math.cos(ph*4*Math.PI), br=(1-k)*wob*Math.sin(t*.0016)*.004; f.tor.position.set(0,ST.hip-.03*j-.05*r+bob+br,0); f.tor.rotation.set(-.03-.09*j*k-.14*r,wob*k*.09*Math.sin(ph*2*Math.PI),0); f.hd.rotation.set(.08*j*k+.1*r,(1-k)*wob*Math.sin(t*.00045)*Math.sin(t*.00021)*.7,0);
  for(const i of [0,1]){ const s=i?1:-1, p=(ph+i*.5)%1; let z,y,pt; if(p<su){ const q=p/su; z=mix(-st,st,q); y=0; pt=k*mix(.18,0,Math.min(1,q*4))-k*.5*Math.max(0,q-.75)*2; } else { const q=(p-su)/(1-su), e=q*q*(3-2*q); z=mix(st,-st,e); y=Math.sin(q*Math.PI)*k*mix(.09,.26,j)*(1+r*.5)+(1-q)*(1-q)*.06*k; pt=-k*mix(.5,1,j)*Math.cos(q*Math.PI/2)**2+.18*k*q; }
    bend(f.legs[i],[s*.088,f.tor.position.y-.03,0],[s*mix(.1,.07,k),.08+y,z],ST.th,ST.sh,[s*.06,0,-1]); f.legs[i].end.rotation.x=pt;
    const w=k*Math.sin((ph+i*.5+.25-su/2)*2*Math.PI), a=shoulder(f,s), hy=mix(.52,.3,j*k); bend(f.arms[i],a,[s*mix(.235,.2,j*k),a[1]-hy+Math.abs(w)*.05+Math.max(0,w)*.13*j,a[2]+mix(-.03,-.17,j*k)-w*mix(.2,.27,j)],ST.ua,ST.fa,[s*.25,-.1,1]); } }
player.gait=v=>{ const j=THREE.MathUtils.clamp((v-1.2)/3.3,0,1), r=THREE.MathUtils.clamp((v-4.5)/6.5,0,1); return {st:.27+.19*j+.14*r,su:.6-.22*j-.08*r}; };   // half the length of a footstep, and the share of time each foot is on the ground
// the highest the camera may go here: under a raised walkway it stays below the ceiling
function roofAt(x,z){ let top=1e9; for(const [a,b] of [[x,z],[(x+wk.x)/2,(z+wk.z)/2],[wk.x,wk.z]]){ const q=deckAt(a,b,1.2,.5); if(q!==null&&q>2.3) top=q-.75; } return top; }
const meView=()=>wk.on&&!wk.ride&&player.on;
function stepMe(dt,now){ // place and animate the student, then put the camera behind
  const show=meView(); if(!show){ if(player.f) player.f.g.visible=false; player.d=0; player.px=wk.x; player.pz=wk.z; LEAFCUT.value=0; return; }
  if(!player.f){ player.f=student(); scene.add(player.f.g); } const f=player.f, mx=wk.x-player.px, mz=wk.z-player.pz, m=Math.hypot(mx,mz), jump=m>3; player.px=wk.x; player.pz=wk.z;
  const v=jump||dt<=0?0:Math.min(12,m/dt); player.v+=(v-player.v)*Math.min(1,dt*9); if(player.v<.03) player.v=0;
  if(jump||!f.g.visible) player.yaw=wk.yaw; else if(m>.002) player.yaw+=angDiff(player.yaw,Math.atan2(-mx,-mz))*Math.min(1,dt*10);
  const S=player.gait(player.v); player.ph=(player.ph+player.v*dt/(2*S.st/S.su))%1;
  f.g.position.set(wk.x,wk.h>.05?wk.h:roadAt(wk.x,wk.z)?.2:.15,wk.z); f.g.rotation.y=player.yaw; posePerson(f,player.ph,player.v,now); alive(f,now); player.look+=(THREE.MathUtils.clamp(angDiff(player.yaw,wk.yaw),-1.1,1.1)-player.look)*Math.min(1,dt*6); f.hd.rotation.y+=player.look; f.hd.rotation.x+=THREE.MathUtils.clamp(wk.pitch*.6,-.4,.4);
  if(wk.trans){ player.d=0; f.g.visible=true; return; }
  // never inside a building; low enough to stay under a walkway
  const c=THREE.MathUtils.clamp, pt=c(wk.pitch-.13,-1.1,.5), sx=Math.sin(wk.yaw), sz=Math.cos(wk.yaw), cp=Math.cos(pt), want=innerWidth<innerHeight?5.4:4.3; let far=want; for(let q=.4;q<=want+.3;q+=.3) if(blocked(wk.x+sx*q*cp,wk.z+sz*q*cp)){ far=Math.max(.3,q-.6); break; }
  player.d+=(far-player.d)*Math.min(1,dt*(far<player.d?14:4)); const d=player.d, x=wk.x+sx*d*cp, z=wk.z+sz*d*cp; const y=wk.h+1.6-d*Math.sin(pt), top=wk.h<.5?roofAt(x,z):1e9; camera.position.set(x,Math.max(wk.h+.4,Math.min(y,top)),z); camera.rotation.set(pt,wk.yaw,0,'YXZ'); f.g.visible=d>.9; LEAFCUT.value=d+.4; }
// ---- button and V key: from behind, or through your own eyes
const bView=document.getElementById('bView');
function viewUI(){ document.body.classList.toggle('behind',player.on); bView.setAttribute('aria-pressed',player.on); const t=player.on?'See through your own eyes':'See yourself walking'; bView.title=t+' (V)'; bView.setAttribute('aria-label',t); }
function flipView(){ player.on=!player.on; try{ localStorage.setItem('iitk-walkview',player.on?'behind':'eyes'); }catch(e){} viewUI(); kick(); }
bView.onclick=flipView; addEventListener('keydown',e=>{ if(e.code==='KeyV'&&wk.on&&!wk.ride&&e.target.tagName!=='INPUT'&&!e.metaKey&&!e.ctrlKey) flipView(); }); viewUI();
