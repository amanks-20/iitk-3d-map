// Cycle ride: a cycle and rider you steer along the campus roads, with the camera following behind.
/* ================= CYCLE RIDE (part of walk mode: wk.on stays true while riding) ================= */
const ride={v:0,steer:0,lean:0,spin:0,crank:0,cy:0,lx:0,ly:0,lookT:-1e9,cam:5,dist:0,g:null,ui:0};
const rideHud=document.getElementById('rideHud'), bRide=document.getElementById('bRide'), rideTxt=document.getElementById('rideTxt');
const CY={R:.34,rear:.54,front:-.54,bb:[0,.3,.1],arm:.16,hip:[.1,.99,.26],th:.46,sh:.47};
const _ca=new THREE.Vector3(), _cb=new THREE.Vector3(), _cq=new THREE.Quaternion(), _cm=new THREE.Matrix4();
function setBar(m,a,b){ _ca.set(...a); _cb.set(...b); const L=_ca.distanceTo(_cb); m.position.copy(_ca).add(_cb).multiplyScalar(.5); m.quaternion.setFromUnitVectors(_U,_cb.sub(_ca).divideScalar(L||1)); m.scale.set(1,L,1); return m; }
function buildCycle(){
  const mat=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o}), frame=mat(0x1f7a6a), dark=mat(0x24272d), steel=mat(0xb9bec6), shirt=mat(0xd64545), pants=mat(0x2b2f3a), skin=mat(0x9a6a4a), bag=mat(0x34568b), hair=mat(0x17130f);
  const g=new THREE.Group(), add=(p,geo,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; };
  const bar=(p,a,b,r,m)=>setBar(add(p,new THREE.CylinderGeometry(r,r,1,8),m),a,b);
  const wheel=(p,y,z)=>{ const w=new THREE.Group(); w.position.set(0,y,z); p.add(w); const ty=new THREE.TorusGeometry(CY.R-.02,.02,8,28); ty.rotateY(Math.PI/2); add(w,ty,dark);
    for(let i=0;i<5;i++){ const a=i/5*Math.PI, s=Math.sin(a)*(CY.R-.03), c=Math.cos(a)*(CY.R-.03); bar(w,[0,-s,-c],[0,s,c],.004,steel); } const hb=new THREE.CylinderGeometry(.025,.025,.1,8); hb.rotateZ(Math.PI/2); add(w,hb,steel); return w; };
  const bb=CY.bb, seat=[0,.84,.29], neck=[0,.84,-.34], hub=[0,CY.R,CY.rear];
  bar(g,bb,seat,.018,frame); bar(g,bb,[0,.74,-.37],.02,frame); bar(g,[0,.76,.26],neck,.018,frame); bar(g,seat,[0,.93,.31],.014,steel);
  for(const s of [-.045,.045]){ bar(g,bb,[s,hub[1],hub[2]],.011,frame); bar(g,[0,.76,.26],[s,hub[1],hub[2]],.01,frame); bar(g,[s*1.6,.72,.4],[s*1.6,.72,.78],.008,steel); bar(g,[s,hub[1],hub[2]],[s*1.6,.72,.7],.007,steel); }
  add(g,new THREE.BoxGeometry(.17,.06,.26),dark,0,.95,.31); add(g,new THREE.BoxGeometry(.05,.06,.02),mat(0xff3b2b,{emissive:0x881008}),0,.66,.8);
  const rear=wheel(g,CY.R,CY.rear);
  // front fork, wheel and handlebar turn together
  const fork=new THREE.Group(); fork.position.set(0,0,-.37); g.add(fork); for(const s of [-.045,.045]) bar(fork,[s,CY.R,CY.front+.37],[s*.7,.7,-.01],.011,frame);
  bar(fork,[0,.7,-.01],[0,1.02,.04],.015,steel); bar(fork,[-.27,1.04,.08],[.27,1.04,.08],.012,steel); for(const s of [-1,1]) bar(fork,[s*.2,1.04,.08],[s*.29,1.04,.09],.018,dark);
  const lamp=add(fork,new THREE.SphereGeometry(.045,10,8),mat(0xfff4dc,{emissive:0x8a7a50}),0,.9,-.05), front=wheel(fork,CY.R,CY.front+.37);
  // crank and pedals
  const ring=new THREE.TorusGeometry(.085,.01,6,20); ring.rotateY(Math.PI/2); add(g,ring,steel,.05,bb[1],bb[2]); const arms=[0,1].map(()=>add(g,new THREE.CylinderGeometry(.012,.012,1,6),steel)), peds=[0,1].map(()=>add(g,new THREE.BoxGeometry(.09,.02,.07),dark));
  // rider
  const up=new THREE.Group(); g.add(up); const T=new THREE.CapsuleGeometry(.155,.34,5,12); T.scale(1.12,1,.78); const tor=add(up,T,shirt,0,1.27,.17); tor.rotation.x=-.3;
  add(up,new THREE.SphereGeometry(.155,12,10),pants,0,.99,.27); const pk=new THREE.CapsuleGeometry(.13,.2,5,14); pk.scale(1.08,1,.72); const pack=add(up,pk,bag,0,1.33,.34); pack.rotation.x=-.3; const pc=new THREE.CapsuleGeometry(.075,.08,4,10); pc.rotateZ(Math.PI/2); pc.scale(1,1,.6); add(up,pc,dark,0,1.25,.44);
  bar(up,[0,1.5,.09],[0,1.62,.05],.05,skin); const hd=add(up,new THREE.SphereGeometry(.115,14,12),skin,0,1.71,.03); hd.scale.set(.9,1.12,1); add(up,new THREE.SphereGeometry(.122,14,10,0,Math.PI*2,0,Math.PI*.55),hair,0,1.735,.045);
  for(const s of [-1,1]){ bar(up,[s*.18,1.45,.1],[s*.25,1.22,-.05],.045,shirt); bar(up,[s*.25,1.22,-.05],[s*.25,1.06,-.27],.033,skin); add(up,new THREE.SphereGeometry(.04,8,6),skin,s*.25,1.06,-.28); }
  const legs=[0,1].map(()=>({th:add(g,new THREE.CylinderGeometry(.055,.072,1,10),pants),sh:add(g,new THREE.CylinderGeometry(.055,.04,1,10),pants),kn:add(g,new THREE.SphereGeometry(.057,8,8),pants),ft:add(g,new THREE.BoxGeometry(.085,.06,.23),dark)}));
  // headlight pool on the road, at night
  const bm=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new THREE.MeshBasicMaterial({map:glowTexture('rgba(255,238,200,.95)'),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); bm.scale.set(4.5,1,9); bm.position.set(0,.14,-.6); bm.renderOrder=13.5; bm.visible=false; g.add(bm);
  g.rotation.order='YXZ'; g.visible=false; scene.add(g); Object.assign(ride,{g,rear,front,fork,arms,peds,legs,beam:bm,lamp}); pose(); }
function pose(){ // pedals and legs for the current crank angle
  const [,by,bz]=CY.bb; for(const i of [0,1]){ const s=i?1:-1, a=ride.crank+(i?Math.PI:0), px=s*.1, py=by+Math.cos(a)*CY.arm, pz=bz-Math.sin(a)*CY.arm;
    setBar(ride.arms[i],[s*.06,by,bz],[s*.06,py,pz]); ride.peds[i].position.set(px,py,pz);
    const hx=s*CY.hip[0], hy=CY.hip[1], hz=CY.hip[2], ay=py+.08, az=pz+.05, dy=ay-hy, dz=az-hz, d=Math.min(CY.th+CY.sh-.004,Math.hypot(dy,dz)), k=(CY.th*CY.th-CY.sh*CY.sh+d*d)/(2*d), h=Math.sqrt(Math.max(0,CY.th*CY.th-k*k)), L=Math.hypot(dy,dz), uy=dy/L, uz=dz/L;
    const K=[hy+uy*k-uz*h,hz+uz*k+uy*h], l=ride.legs[i];   // the knee bends forward
    setBar(l.th,[hx,K[0],K[1]],[hx,hy,hz]); setBar(l.sh,[px,ay,az],[hx,K[0],K[1]]); l.kn.position.set(hx,K[0],K[1]); l.ft.position.set(px,py+.045,pz-.03); } }
function rideUI(){ const r=!!wk.ride; document.body.classList.toggle('riding',r); bRide.classList.toggle('on',r); bRide.setAttribute('aria-pressed',r); rideTxt.textContent=r?'Exit':'Cycle';
  const w=wk.on&&!r; document.getElementById('bWalk').classList.toggle('on',w); document.getElementById('walkTxt').textContent=w?'Exit':'Walk'; }
let trunkMap=null;
function trunkAt(x,z){ // is there a tree trunk here? Trees are sorted into 4 m squares on the first ride
  if(!trunkMap){ trunkMap=new Map(); for(const t of trees){ const k=(t[0]>>2)+','+(t[1]>>2); (trunkMap.get(k)||trunkMap.set(k,[]).get(k)).push(t); } }
  const i=x>>2, j=z>>2; for(let a=i-1;a<=i+1;a++) for(let b=j-1;b<=j+1;b++) for(const t of trunkMap.get(a+','+b)||[]) if((t[0]-x)**2+(t[1]-z)**2<.3) return true; return false; }
function roadStart(x,z,yaw){ // the nearest proper road with room ahead: where to stand (keeping left) and which way to face
  const fx=-Math.sin(yaw), fz=-Math.cos(yaw); let best=null,bd=260;
  for(const p of carNet.polys){ if(p.w<5) continue; for(let i=1;i<p.pts.length;i++){ const A=p.pts[i-1],B=p.pts[i], L=Math.hypot(B[0]-A[0],B[1]-A[1]); if(L<1) continue;
    const t=THREE.MathUtils.clamp(((x-A[0])*(B[0]-A[0])+(z-A[1])*(B[1]-A[1]))/(L*L),0,1), px=A[0]+(B[0]-A[0])*t, pz=A[1]+(B[1]-A[1])*t, d=Math.hypot(px-x,pz-z); if(d>=bd) continue;
    let dx=(B[0]-A[0])/L, dz=(B[1]-A[1])/L; if(dx*fx+dz*fz<0){ dx=-dx; dz=-dz; }
    for(const s of [1,-1]){ const ux=dx*s, uz=dz*s, sx=px+uz*p.w*.22, sz=pz-ux*p.w*.22; let ok=freeAt(sx,sz); for(let q=-6;ok&&q<=16;q+=2) ok=freeAt(sx+ux*q,sz+uz*q)&&(q<0||roadAt(px+ux*q,pz+uz*q)); if(ok){ bd=d; best={x:sx,z:sz,yaw:Math.atan2(-ux,-uz)}; break; } } } }
  return best; }
function enterRide(at){ if(wk.ride) return; const fresh=!wk.on; const pl=fresh&&!at?cardPl:null; enterWalk(at,pl); if(cardEl.classList.contains('open')) closeCard();
  if(fresh){ let s=roadStart(wk.x,wk.z,wk.yaw); if(pl&&(!s||Math.hypot(s.x-wk.x,s.z-wk.z)>45)){ const c=findSpot(wk.x,wk.z), [x,z]=Math.hypot(c[0]-wk.x,c[1]-wk.z)>45?[wk.x,wk.z]:c, w=wayAt(x,z); s={x,z,yaw:w?Math.atan2(-Math.cos(w.ang),-Math.sin(w.ang)):wk.yaw}; } if(s) Object.assign(wk,s); }   // beside the selected place: the nearest road, or a path if no road is close
  if(!ride.g) buildCycle();
  if(!wk.trans) wk.trans={t0:performance.now(),dur:900,p0:camera.position.clone(),q0:camera.quaternion.clone()};
  if(wk.h>.05||!freeAt(wk.x,wk.z)){ [wk.x,wk.z]=findSpot(wk.x,wk.z); wk.h=0; }   // no cycling on the walkway: start from the nearest path
  wk.ride=true; wk.look=null; Object.assign(ride,{v:0,steer:0,lean:0,cy:wk.yaw,lx:0,ly:0,cam:5,dist:0,ui:0}); ride.g.visible=true; rideUI();
  showHint(isTouch?'Stick up to pedal, sideways to steer':'W or ↑ to pedal · A D to steer · S to brake · Shift to go faster · Esc to exit',8000); kick(); }
function endRide(){ if(!wk.ride) return; wk.ride=false; ride.g.visible=false; rideUI(); }
function rideToWalk(){ endRide(); wk.pitch=-.04; wk.trans={t0:performance.now(),dur:900,p0:camera.position.clone(),q0:camera.quaternion.clone(),p1:new THREE.Vector3(wk.x,EYE,wk.z),q1:new THREE.Quaternion().setFromEuler(new THREE.Euler(wk.pitch,wk.yaw,0,'YXZ'))};
  showHint(isTouch?'Left stick to walk · drag to look around':'W A S D to walk · drag to look · Shift to run · Esc to exit',5000); kick(); }
function stepRide(dt,now){
  const k=wk.keys, c=THREE.MathUtils.clamp, moving=!wk.trans;
  const th=moving?c((k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)-wk.jy,-1,1):0, st=moving?c((k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0)+wk.jx,-1,1):0;
  const onRoad=roadAt(wk.x,wk.z), top=(k.ShiftLeft||k.ShiftRight||Math.hypot(wk.jx,wk.jy)>.95?13:9)*(onRoad?1:.5);
  // pedal, brake, then roll slowly to a stop
  const want=th>.08?th*top:th<-.08?(ride.v>.15?0:th*1.3):0, rate=th>.08?3.6:th<-.08?(ride.v>.15?9:2):(Math.abs(ride.v)>top?4:1.1);
  ride.v+=c(want-ride.v,-rate*dt,rate*dt);
  ride.steer+=(st-ride.steer)*Math.min(1,dt*6);
  wk.yaw-=ride.steer*1.55*c(ride.v/2.2,-1,1)/(1+Math.abs(ride.v)/11)*dt;
  const fx=-Math.sin(wk.yaw), fz=-Math.cos(wk.yaw), ds=ride.v*dt, nose=ride.v>=0?.7:-.7;
  if(Math.abs(ds)>1e-5){ const nx=wk.x+fx*ds, nz=wk.z+fz*ds, ok=(x,z)=>freeAt(x,z)&&!blocked(x+fx*nose,z+fz*nose)&&!trunkAt(x+fx*nose,z+fz*nose);
    let mx=0,mz=0; if(ok(nx,nz)){ mx=nx-wk.x; mz=nz-wk.z; } else { if(ok(nx,wk.z)) mx=nx-wk.x; else if(ok(wk.x,nz)) mz=nz-wk.z; ride.v*=Math.max(0,1-dt*(mx||mz?2.5:14)); }   // slide along a wall, or stop at it
    wk.x+=mx; wk.z+=mz; const m=Math.hypot(mx,mz); ride.dist+=m; ride.spin-=Math.sign(ds)*m/CY.R; if(th>.08) ride.crank+=m/CY.R/2.4; }
  ride.lean+=((lessMotion?0:ride.steer*c(ride.v*.045,-.05,.32))-ride.lean)*Math.min(1,dt*7);
  const g=ride.g; g.position.set(wk.x,onRoad?.2:.13,wk.z); g.rotation.set(0,wk.yaw,-ride.lean); ride.rear.rotation.x=ride.front.rotation.x=ride.spin; ride.fork.rotation.y=-ride.steer*.45/(1+Math.abs(ride.v)*.18); pose();
  ride.beam.visible=nightK>.02; ride.beam.material.opacity=nightK*.5;
  // camera: behind the cycle, swinging round after it; dragging looks around and eases back once you are moving
  ride.cy+=angDiff(ride.cy,wk.yaw)*(1-Math.exp(-dt*3.4));
  if(!wk.look&&now-ride.lookT>1200&&ride.v>1){ const e=Math.exp(-dt*2); ride.lx*=e; ride.ly*=e; }
  const a=ride.cy+ride.lx, bx=Math.sin(a), bz=Math.cos(a); let d=(innerWidth<innerHeight?7.4:5.8)+Math.max(0,ride.v)*.1, far=d; for(let q=1;q<=d+.5;q+=.5) if(blocked(wk.x+bx*q,wk.z+bz*q)){ far=Math.max(1.5,q-1); break; }   // never inside a building
  ride.cam+=(far-ride.cam)*Math.min(1,dt*(far<ride.cam?12:2.5));
  const el=c(.3+ride.ly,.06,1.2), p=_ca.set(wk.x+bx*ride.cam*Math.cos(el),1.35+ride.cam*Math.sin(el),wk.z+bz*ride.cam*Math.cos(el)).clone(), look=_cb.set(wk.x-bx*2,1.05,wk.z-bz*2);
  _cm.lookAt(p,look,_U); _cq.setFromRotationMatrix(_cm);
  if(wk.trans){ const tr=wk.trans, t=Math.min(1,(now-tr.t0)/tr.dur); camera.position.lerpVectors(tr.p0,p,ease(t)); camera.quaternion.slerpQuaternions(tr.q0,_cq,THREE.MathUtils.smoothstep(t,.2,1)); if(t>=1) wk.trans=null; }
  else { camera.position.copy(p); camera.quaternion.copy(_cq); }
  controls.target.set(wk.x+fx*12,0,wk.z+fz*12);
  if(now-ride.ui>150){ ride.ui=now; rideHud.textContent=`${Math.round(Math.abs(ride.v)*3.6)} km/h · ${ride.dist<1000?Math.round(ride.dist)+' m':(ride.dist/1000).toFixed(2)+' km'}`; }
}
bRide.onclick=()=>wk.ride?exitWalk():enterRide();
