// Open Air Theatre (stage, bowl, stage house, wings), SAC tower, Students' Activity Centre and Indoor Sports Complex, OAT/SAC boundary wall, New SAC Road lanterns and gate board.
// ---- SAC tower (from Aman's photos): a stepped dark-brick base with a doorway through it, an eight-sided glass shaft, a louvred band, open columns and a wide flared roof
{ const tx=-493.3, tz=908.7, brk=C('#6f3c2f'), brk2=C('#633428'), tan=C('#cdbb9a'), st=C('#b9c2c2');
  const frust=(x0,z0,a0,b0,y0,x1,z1,a1,b1,y1)=>{ const B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(s=>[x0+s[0]*a0,y0,z0+s[1]*b0]), T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(s=>[x1+s[0]*a1,y1,z1+s[1]*b1]);
    for(let i=0;i<4;i++){ const j=(i+1)%4, c=i%2?brk:brk2; q3(B[j],B[i],T[i],T[j],c); q3(B[i],B[j],T[j],T[i],c); } q3(T[0],T[3],T[2],T[1],brk); };
  frust(tx,tz,4.3,4.3,0,tx,tz,3.1,3.1,6.2);
  for(const [s,t,h] of [[0,1,10],[0,-1,10],[1,0,8.4],[-1,0,8.4]]) frust(tx+s*2.6,tz+t*2.6,s?.75:1.5,s?1.5:.75,6.2,tx+s*2.25,tz+t*2.25,s?.5:1.15,s?1.15:.5,h);
  for(const s of [1,-1]){ box(dg,tx,tz+s*4.05,1.9,.6,0,2.7,0,C('#241a16')); box(dg,tx,tz+s*4.1,2.7,.7,2.7,.22,0,C('#a89a86')); }
  const sh=addMesh(new THREE.CylinderGeometry(1.72,2.05,11.3,8),glassMat,tx,11.95,tz,Math.PI/8); sh.castShadow=false;
  for(let k=0;k<8;k++){ const a=k/8*Math.PI*2, c=Math.cos(a), s=Math.sin(a); tube([tx+c*2.07,6.3,tz+s*2.07],[tx+c*1.74,17.6,tz+s*1.74],.055,st);
    for(let y=8.2;y<17;y+=1.9){ const r=2.07-(y-6.3)*.0292, b=a+Math.PI/4; tube([tx+c*r,y,tz+s*r],[tx+Math.cos(b)*r,y,tz+Math.sin(b)*r],.045,st); } }
  box(dg,tx,tz,.7,.7,6.2,11.4,Math.PI/4,C('#9fb0b0'));
  addMesh(new THREE.CylinderGeometry(1.85,1.85,.5,8),stdMat(0xcdbb9a),tx,17.8,tz,Math.PI/8); for(let k=0;k<8;k++) addMesh(new THREE.CylinderGeometry(1.9,1.9,.13,8),stdMat(k%2?0x8f8674:0xb5aa94),tx,18.15+k*.24,tz,Math.PI/8);
  addMesh(new THREE.CylinderGeometry(1.7,1.7,.15,8),stdMat(0xb5aa94),tx,20.05,tz,Math.PI/8);
  for(let k=0;k<4;k++){ const a=Math.PI/4+k*Math.PI/2; box(dg,tx+Math.cos(a)*1.35,tz+Math.sin(a)*1.35,.5,.5,20.1,2.6,a,tan); }
  box(glowW,tx,tz,1,1,20.15,.3,0,C('#fff0cf'));
  addMesh(new THREE.CylinderGeometry(3.7,1.55,1.5,8),stdMat(0xc9b794),tx,23.3,tz,Math.PI/8); addMesh(new THREE.CylinderGeometry(.6,3.7,.35,8),stdMat(0xb9a988),tx,24.2,tz,Math.PI/8);
  markOcc(tx,tz,7); labels.push({name:'SAC Tower',x:tx,z:tz,y:27,rank:4,tier:3,cat:'civic',alt:['Glass tower','Lift tower SAC'],size:6}); }

// ---- New SAC / Indoor Sports Complex and the SAC block: sandstone walls over a red ground floor, orange pergola beams;
//      the glass entrance fills the recess in the WEST face (towards the SAC lawn and the OAT), with hedged lawns in front
for(const o of decos){ if(o.st!==STY.sac) continue; const red=C('#b8452e');
  for(const e of edges(o.outer)) if(e.L>2.5){ cl(e,0,e.L,0,3.3,red,0.06); band(e,3.3,0.35,0.3,0.6,C('#e2cfae'),0.2); } }

{ const b=BN(/^Indoor Sports Complex$/); if(b){ const og=C('#e0782c'), fr=C('#6d6a66');
  const N=[[-464,922],[-460,924],[-465,934],[-470,931]];                      // the recess, from the map outline
  ringPrism([N],0,b.H-0.65,C('#9cc2cf')); for(let i=0;i<N.length;i++) quad(paneL,N[i],N[(i+1)%N.length],0.2,b.H-1.0,C('#9cc2cf'));
  const ox=-467, oz=926.5, ux=-6/10.82, uz=9/10.82, nx=-uz, nz=ux, ang=Math.atan2(uz,ux);   // opening line and its outward normal (west)
  for(let k=0;k<=9;k++){ const t=-5+k*1.1; box(dg,ox+ux*t+nx*0.12,oz+uz*t+nz*0.12,0.12,0.12,0,b.H-0.65,ang,fr); }
  for(const y of [3.4,6.8]) box(dg,ox+nx*0.12,oz+nz*0.12,10.6,0.12,y,0.14,ang,fr);
  for(let k=0;k<12;k++){ const t=-5.2+k*0.95; box(dg,ox+ux*t+nx*2.2,oz+uz*t+nz*2.2,0.28,4.6,4.4,0.42,ang,og); }   // orange pergola beams
  for(const s of [-5,5]) box(dg,ox+ux*s+nx*4.2,oz+uz*s+nz*4.2,0.45,0.45,0,4.4,ang,og);
  box(dg,ox+nx*4.25,oz+nz*4.25,11,0.45,4.85,0.45,ang,og);
  for(let k=0;k<3;k++) box(dg,ox+nx*(5.4+k*0.45),oz+nz*(5.4+k*0.45),8,0.45,0,0.45-k*0.15,ang,C('#d7cfc0'));
  for(const s of [-1,1]) for(let r=0;r<3;r++){ const cx2=ox+ux*s*7.2+nx*(6.5+r*2.4), cz2=oz+uz*s*7.2+nz*(6.5+r*2.4); box(dg,cx2,cz2,5.5,0.9,0,0.9,ang,C('#3f7d35')); }
  markOcc(ox+nx*6,oz+nz*6,7); } }

// SAC block behind the OAT: orange truss beams along the upper floor on its faces
for(const o of decos){ if(o.st!==STY.sac) continue; const [ccx,ccz]=centroid(o.outer); if(Math.hypot(ccx+522,ccz-948)>8) continue; const og=C('#e0782c');
  for(const e of edges(o.outer)) if(e.L>8){ const n=Math.floor(e.L/1.6); for(let k=0;k<n;k++) bx(e,(k+0.5)*e.L/n,0.8,0.2,1.6,7.0,0.3,og); band(e,7.3,0.25,1.6,0.25,og); } }

// ---- Open Air Theatre, laid out from a satellite view and Aman's photos. The food stalls on the map all lie 34 m from the same centre, which fixes its place and size.
//      Golden pebbled tiers with grey stone treads, three entrances cut into the seats with stairs either side, the control room in the middle of the rim. Heights are judged from photos.
const OAT={cx:-519.3,cz:947.9,R:36.5,r0:11.5,NT:22,top:8.8,q:1.331*Math.PI,half:.275*Math.PI,V:[1.147,1.331,1.512].map(f=>f*Math.PI)};
{ const {cx,cz,R,r0,NT,top,q:Q,half,V}=OAT, rise=top/NT, dr=(R-1.3-r0)/NT, A0=Q-half, A1=Q+half, seg=76;
  const tread=C('#aeaaa0'), riser=C('#c4ab7c'), lip=C('#c6c5bf'), tan=C('#cdb789'), tan2=C('#b59d70'), step=C('#9da09d'), railC=C('#80868a'), conc=C('#c9c2b5'), dark=C('#2a2723');
  const P=(a,r)=>[cx+Math.cos(a)*r,cz+Math.sin(a)*r], at=(a,r,o)=>{ const [x,z]=P(a,r); return [x-Math.sin(a)*o,z+Math.cos(a)*o]; }, yAt=r=>Math.max(0,Math.min(NT,Math.floor((r-r0)/dr)+1))*rise;
  const v0=9, v1=15, rv0=r0+v0*dr, rv1=r0+v1*dr, inV=(a,r)=>r>rv0&&r<rv1&&V.some(q=>Math.abs(Math.sin(a-q)*r)<1.75);
  for(let k=0;k<NT;k++){ const ra=r0+k*dr, rb=ra+dr, y=(k+1)*rise;
    for(let s=0;s<seg;s++){ const a0=A0+(A1-A0)*s/seg, a1=A0+(A1-A0)*(s+1)/seg, hole=inV((a0+a1)/2,(ra+rb)/2), yy=hole?v0*rise:y, a=P(a0,ra),b=P(a1,ra),c=P(a1,rb),d=P(a0,rb);
      dg.flat(a[0],a[1],b[0],b[1],c[0],c[1],yy,hole?step:tread); dg.flat(a[0],a[1],c[0],c[1],d[0],d[1],yy,hole?step:tread); if(!hole){ quad(dg,b,a,k===v1?v0*rise:y-rise,y-.11,riser); const g=P(a0,ra-.07), h=P(a1,ra-.07); quad(dg,h,g,y-.11,y,lip); dg.flat(g[0],g[1],h[0],h[1],b[0],b[1],y,tread); dg.flat(g[0],g[1],b[0],b[1],a[0],a[1],y,tread); } } }
  // stairs: up the middle to each entrance, then on both sides of it to the rim; you can walk up them
  const decks=data.decks||(data.decks=[]);
  const stair=(q,o,k0,k1,w)=>{ for(let k=k0;k<k1;k++){ const [x,z]=at(q,r0+k*dr-dr*.25,o); box(dg,x,z,w,dr*.5,k*rise,rise*.5,q+Math.PI/2,step); const [x2,z2]=at(q,r0+(k+.5)*dr,o); box(dg,x2,z2,w,dr,(k+1)*rise,.03,q+Math.PI/2,step); } };
  for(const q of V){ stair(q,0,0,v0,2.6); for(const s of [-1,1]) stair(q,s*2.75,v0,NT,1.6);
    for(const s of [-1,1]){ const a=at(q,rv0-.2,s*1.8), b=at(q,rv1+.2,s*1.8), a2=at(q,rv0-.2,s*1.5), b2=at(q,rv1+.2,s*1.5), ya=v0*rise+1.15, yb=v1*rise+.95, yf=v0*rise; q3([a[0],yf,a[1]],[b[0],yf,b[1]],[b[0],yb,b[1]],[a[0],ya,a[1]],tan); q3([b2[0],yf,b2[1]],[a2[0],yf,a2[1]],[a2[0],ya,a2[1]],[b2[0],yb,b2[1]],tan2);
      q3([b[0],yf,b[1]],[a[0],yf,a[1]],[a[0],ya,a[1]],[b[0],yb,b[1]],tan); q3([a2[0],yf,a2[1]],[b2[0],yf,b2[1]],[b2[0],yb,b2[1]],[a2[0],ya,a2[1]],tan2); q3([a[0],ya,a[1]],[b[0],yb,b[1]],[b2[0],yb,b2[1]],[a2[0],ya,a2[1]],conc); q3([a2[0],ya,a2[1]],[b2[0],yb,b2[1]],[b[0],yb,b[1]],[a[0],ya,a[1]],conc); }
    { const [x,z]=at(q,rv1+.1,0); box(dg,x,z,3.6,.35,v0*rise,(v1-v0)*rise+.7,q+Math.PI/2,tan); const [x2,z2]=at(q,rv1-.1,0); box(dg,x2,z2,2.4,.06,v0*rise,1.5,q+Math.PI/2,dark); }
    const e=at(q,r0-.6,0), m=at(q,rv0-.55,0), n=at(q,rv0-.55,2.75), t=at(q,R-.65,2.75), yv=v0*rise; decks.push([...e,...m,0,yv,2.4],[...m,...n,yv,yv,1.6],[...n,...t,yv,top,1.5]); }
  { const n=18; for(let i=0;i<n;i++){ const a=P(A0+(A1-A0)*i/n,R-.65), b=P(A0+(A1-A0)*(i+1)/n,R-.65); decks.push([...a,...b,top,top,1.3]); } }
  // rim walk, grey steel railing, lamp posts, and the outer face, open at the bottom where the food court is
  const F0=1.1*Math.PI, F1=1.45*Math.PI, inF=a=>a>F0&&a<F1, rs=66;
  for(let s=0;s<rs;s++){ const a0=A0+(A1-A0)*s/rs, a1=A0+(A1-A0)*(s+1)/rs, am=(a0+a1)/2, a=P(a0,R-1.3),b=P(a1,R-1.3),c=P(a1,R),d=P(a0,R);
    dg.flat(a[0],a[1],b[0],b[1],c[0],c[1],top,step); dg.flat(a[0],a[1],c[0],c[1],d[0],d[1],top,step); for(const y of [.35,.7,1.05]) { const g=P(a0,R-.08), h=P(a1,R-.08); tube([g[0],top+y,g[1]],[h[0],top+y,h[1]],.025,railC); }
    const [px,pz]=P(a0,R-.08); box(dg,px,pz,.06,.06,top,1.05,a0,railC); quad(dg,d,c,inF(am)?5:0,top,tan); if(s%6===3){ const [x,z]=P(a0,R-.35); box(dg,x,z,.1,.1,top,3.5,a0,C('#55504b')); box(dg,x,z,.45,.45,top+3.4,.6,a0,C('#6a4436')); } }
  // end walls stepping down with the seats, railing on top
  for(const [a,s] of [[A0,-1],[A1,1]]){ for(let k=0;k<NT;k++){ const [x,z]=at(a,r0+(k+.5)*dr,s*.15); box(dg,x,z,dr+.02,.3,0,(k+1)*rise+.3,a,tan2); if(k%2===0) box(dg,x,z,.05,.05,(k+1)*rise+.3,.95,a,railC); }
    for(const y of [.8,1.2]){ const g=at(a,r0,s*.15), h=at(a,R-.1,s*.15); tube([g[0],y+.1,g[1]],[h[0],top+y,h[1]],.03,railC); } }
  // the control room in the middle of the rim, and the two concrete canopy frames over the side stairs
  { const a=Q+Math.PI/2, yb=yAt(30.5); const [x,z]=P(Q,32.9); box(dg,x,z,4.5,4.2,yb-rise,top+3.7-yb+rise,a,tan); for(const o of [-1.1,0,1.1]){ const [gx,gz]=at(Q,30.79,o); box(dg,gx,gz,.03,.02,yb,top+.9-yb,a,C('#8d7a55')); }
    const [wx,wz]=P(Q,30.78); box(dg,wx,wz,2.7,.06,top+1.1,1.4,a,C('#1f2a2e')); const [hx,hz]=P(Q,30.3); box(dg,hx,hz,3.5,1.1,top+2.75,.95,a,tan2); for(const o of [-2,2]){ const [rx,rz]=at(Q,32.9,o); box(dg,rx,rz,.6,4.25,top+3.3,.42,a,C('#a8483d')); } }
  for(const q of [V[0],V[2]]){ const a=q+Math.PI/2; for(const s of [-1.7,1.7]) for(const r of [R-.5,R-2.6]){ const [x,z]=at(q,r,s); box(dg,x,z,.4,.4,top-.9,4,a,tan); } const [x,z]=P(q,R-1.5); box(dg,x,z,4.4,3,top+3.1,.55,a,tan2); }
  // what you cannot walk through: the front of the seats (open at the three stairs), the ends, the shopfronts under the back rows
  const W=data.walls||(data.walls=[]); { let run=[]; const n=60; for(let i=0;i<=n;i++){ const a=A0+(A1-A0)*i/n; if(V.some(q=>Math.abs(a-q)*r0<1.5)){ if(run.length>1) W.push(run); run=[]; } else run.push(P(a,r0)); } if(run.length>1) W.push(run); }
  W.push([P(A0,r0),P(A0,34.4)],[P(A1,r0),P(A1,34.4)]); { const g=[]; for(let i=0;i<=40;i++) g.push(P(A0+(A1-A0)*i/40,34.4)); W.push(g); }
  // the food court: shopfronts under the back rows (each stall where the map has it), columns, a raised platform with stone benches
  const fr=34.4;
  for(let s=0;s<rs;s++){ const a0=A0+(A1-A0)*s/rs, a1=A0+(A1-A0)*(s+1)/rs; if(!inF((a0+a1)/2)) continue; const a=P(a0,fr),b=P(a1,fr),c=P(a1,R+.25),d=P(a0,R+.25);
    dg.flat(a[0],a[1],b[0],b[1],c[0],c[1],5.4,conc); dg.flat(a[0],a[1],c[0],c[1],d[0],d[1],5.4,conc); q3([a[0],5,a[1]],[b[0],5,b[1]],[c[0],5,c[1]],[d[0],5,d[1]],C('#a59d8f')); q3([d[0],5,d[1]],[c[0],5,c[1]],[b[0],5,b[1]],[a[0],5,a[1]],C('#a59d8f')); quad(dg,d,c,5,5.4,conc); quad(dg,a,b,0,5,C('#cfc6b4')); }
  for(const g of [199,206,215.2,221.2,227.5,234.5,240,245.4,253.5,260]){ const a=g*Math.PI/180, [x,z]=P(a,R+.05); box(dg,x,z,.6,.6,0,5,a,conc); }
  const shops=[['CHOCOLATE ROOM','#3b2420','#f3d9a4',212.4],['NAUGHTY BLENDERS','#f5f7fb','#1f4fb8',218],['BURGER SINGH','#1f4fb8','#ffd23f',224.3],["Aladdin's",'#231818','#ff5252',230.6],["Domino's",'#0b5ea8','#ffffff',249.2]];
  for(const [nm,bg,fg,deg] of shops){ const a=deg*Math.PI/180, ha=.046, ry=Math.atan2(Math.cos(a),Math.sin(a)), tg=a+Math.PI/2, f0=P(a-ha,fr+.06), f1=P(a+ha,fr+.06);
    quad(dg,f0,f1,0,3.2,C(bg).multiplyScalar(.8)); quad(paneL,P(a-ha*.85,fr+.1),P(a+ha*.2,fr+.1),.95,2.7,C('#f3dfae')); quad(dg,P(a+ha*.35,fr+.1),P(a+ha*.85,fr+.1),0,2.5,C('#5e4130'));
    const [fx,fz]=P(a,fr+.2); box(dg,fx,fz,3.3,.35,3.2,1.3,tg,C(bg)); const [sx,sz]=P(a,fr+.39); plane(sx,3.85,sz,ry,3.1,1.05,txt([nm],bg,fg,'bold 54px sans-serif',512,170),1); }
  { const b0=F0+.02, b1=F1-.02, n=40; for(let i=0;i<n;i++){ const a0=b0+(b1-b0)*i/n, a1=b0+(b1-b0)*(i+1)/n, a=P(a0,R+1.2),b=P(a1,R+1.2),c=P(a1,R+5.4),d=P(a0,R+5.4);
      dg.flat(a[0],a[1],b[0],b[1],c[0],c[1],.18,C('#bdb6aa')); dg.flat(a[0],a[1],c[0],c[1],d[0],d[1],.18,C('#bdb6aa')); quad(dg,d,c,0,.18,C('#a59e92')); quad(dg,b,a,0,.18,C('#a59e92')); if(i%4===1){ const am=(a0+a1)/2, [x,z]=P(am,R+4.8); box(dg,x,z,2.4,.55,.18,.45,am+Math.PI/2,C('#d3ccc0')); } } }
  for(const [a,r,o] of [[Q,14,12],[Q-.5,24,17],[Q,26,17],[Q+.5,24,17],[Q-.7,33,11],[Q+.7,33,11]]) markOcc(...P(a,r),o);
  labels.push({name:'OAT Food Court',x:P(1.27*Math.PI,R+3)[0],z:P(1.27*Math.PI,R+3)[1],y:7,rank:4,tier:3,cat:'food',alt:['Food court','Food court below OAT','OAT shops'],size:12});
  // tall floodlight masts behind the rim
  for(const f of [1.2,1.57]){ const a=f*Math.PI, [x,z]=P(a,R+7); box(dg,x,z,.4,.4,0,18,0,C('#8d9398')); for(const y of [16.6,17.8]) for(const o of [-1,0,1]){ const [lx,lz]=at(a,R+6.8,o*.9); box(dg,lx,lz,.75,.35,y,.75,a+Math.PI/2,C('#4e5358')); const [gx,gz]=at(a,R+6.6,o*.9); box(glowS,gx,gz,.6,.06,y+.08,.6,a+Math.PI/2,C('#f3efe6')); } markOcc(x,z,1.5); } }

// ---- OAT stage: half-round platform with a painted front, the big screen on a tan wall, red brick walls either side, and over it the round concrete drum with beams carrying a curved steel truss
{ const {cx,cz,q:Q}=OAT, T=[-Math.sin(Q),Math.cos(Q)], A=[Math.cos(Q),Math.sin(Q)], L=(u,v)=>[cx+T[0]*u+A[0]*v,cz+T[1]*u+A[1]*v], an=Q+Math.PI/2, P=(a,r)=>[cx+Math.cos(a)*r,cz+Math.sin(a)*r];
  const tan=C('#c9b085'), tan2=C('#b59d72'), red=C('#a8483d'), og=C('#a5632f'), ry=Math.atan2(A[0],A[1]), b2=(u,v,w,d,y,h,c,g=dg)=>{ const [x,z]=L(u,v); box(g,x,z,w,d,y,h,an,c); };
  { const n=36, rr=[8.8,6.6,5.9,3.4,2.8,0], cs=['#98a3a5','#7d5a5a','#98a3a5','#7d5a5a','#98a3a5']; for(let i=0;i<n;i++){ const a0=Q-1.72+3.44*i/n, a1=Q-1.72+3.44*(i+1)/n; for(let j=0;j<5;j++){ const a=P(a0,rr[j+1]),b=P(a1,rr[j+1]),c=P(a1,rr[j]),d=P(a0,rr[j]); dg.flat(a[0],a[1],b[0],b[1],c[0],c[1],1.05,C(cs[j])); dg.flat(a[0],a[1],c[0],c[1],d[0],d[1],1.05,C(cs[j])); }
      quad(dg,P(a0,8.8),P(a1,8.8),0,1.05,C(['#2f74a8','#d9a63a','#35606b','#b5533f','#4b9a86','#274a66'][(i*5)%6])); quad(dg,P(a0,8.83),P(a1,8.83),.93,1.05,C('#cfc9ba')); } }
  b2(0,-1.9,16.5,3.9,0,1.05,C('#98a3a5')); b2(0,-4.1,17.4,.6,0,10.2,tan); for(let u=-8;u<=8;u+=2) b2(u,-3.79,.03,.02,1,9,tan2);
  b2(0,-3.72,11.4,.1,2,5.6,C('#1a1a1c')); b2(0,-3.64,10.8,.06,2.25,5.1,C('#efeeea'),glowW); for(const s of [-7.1,7.1]) b2(s,-3.75,1.3,.08,1.05,2.2,C('#3a312a'));
  // roof drum, its radial beams with rust-coloured tips, and the curved truss
  addMesh(new THREE.CylinderGeometry(9.4,8.7,2.3,48),stdMat(0xc4b192),cx,11.4,cz); addMesh(new THREE.CylinderGeometry(9.45,9.45,.25,48),stdMat(0xd3c4a8),cx,12.6,cz);
  for(let k=-3;k<=3;k++){ const a=Q+k*.44; const [x,z]=P(a,10.6); box(dg,x,z,5,.6,9.9,.85,a,tan2); const [tx,tz]=P(a,12.95); box(dg,tx,tz,.5,.64,9.88,.9,a,og); }
  for(let i=0,n=46;i<n;i++){ const a0=Q-1.45+2.9*i/n, a1=Q-1.45+2.9*(i+1)/n, a=P(a0,12.4), b=P(a1,12.4); for(const y of [9.05,9.8]) tube([a[0],y,a[1]],[b[0],y,b[1]],.06,og); tube([a[0],i%2?9.05:9.8,a[1]],[b[0],i%2?9.8:9.05,b[1]],.045,og); }
  for(let k=-2;k<=2;k++){ const [x,z]=P(Q+k*.5,6.5); box(glowS,x,z,.5,.5,10.2,.05,0,C('#fff1d6')); } b2(1.5,10.6,.08,1.1,8.6,1.2,C('#1f8a5a'));
  // the two arms of the building beside the seats: a red brick wall in a tan frame first, then the open frames
  const arm=(a,o)=>{ const e=[Math.cos(a),Math.sin(a)], D=(t,v)=>[cx+e[0]*t+o[0]*v,cz+e[1]*t+o[1]*v], w=(t0,t1,v,y,h,c,d=.4,g=dg)=>{ const [x,z]=D((t0+t1)/2,v); box(g,x,z,t1-t0,d,y,h,a,c); };
    w(7,13.4,1.2,0,9.6,red); w(7,13.4,1,3.5,.5,tan,.3); w(6.9,13.5,1,9.5,.8,tan,.9); for(const t of [7,13.3]) w(t-.35,t+.35,1,0,9.6,tan,.9); w(9,11,.97,4.2,.9,C('#6d2f28'),.06); w(11.4,12.5,.97,6.4,1.3,C('#6d2f28'),.06); return D; };
  const ne=arm(1.664*Math.PI,[.870,.492]); arm(Math.PI,[0,1]);
  // the painted blue wall on the north-east side: a head under a yellow crown
  const mural=tex((g,W,H)=>{ g.fillStyle='#1d86b8'; g.fillRect(0,0,W,H); g.fillStyle='#63bfe2'; for(let i=0;i<7;i++){ g.save(); g.translate(W*(.1+i*.14),H*(.3+(i%3)*.15)); g.rotate(.25); g.fillRect(-14,-H*.5,28,H*.8); g.restore(); }
    g.fillStyle='#2b3140'; g.beginPath(); g.ellipse(W*.42,H*.62,W*.13,H*.34,0,0,7); g.fill(); g.fillStyle='#cfd3d6'; g.beginPath(); g.ellipse(W*.49,H*.7,W*.075,H*.26,0,0,7); g.fill(); g.fillStyle='#39404f'; g.fillRect(W*.2,H*.88,W*.36,H*.12);
    g.fillStyle='#f0b71f'; g.beginPath(); g.moveTo(W*.31,H*.44); [[.29,.08],[.36,.24],[.42,.03],[.48,.24],[.56,.1],[.54,.44]].forEach(p=>g.lineTo(W*p[0],H*p[1])); g.fill(); },1024,256);
  { const [x,z]=ne(20.5,.02); plane(x,1.75,z,Math.atan2(-.870,-.492),12,3.1,mural,0); }
  // the building behind, on its mapped outline
  for(const o of decos){ if(o.cust!=='oatsac') continue; const B=[[-491,968],[-490.8,954.6],[-487.4,947.4],[-497.9,941.4],[-500.8,947.2],[-508.4,943.3],[-510,947.1],[-524.7,955.6],[-528.7,955.6],[-528.7,952.1],[-554.6,952.1],[-554.6,954.6],[-557.9,954.6],[-557.8,965.7],[-552.1,965.7],[-552.1,968]];
    ringPrism([B],0,10.4,tan); ringPrism([B],10.4,10.9,tan2); edges(B).forEach(e=>{ if(Math.abs(e.mx+517.4)<2&&Math.abs(e.mz-951.3)<2) return; band(e,3.4,.35,.14,.2,tan2); band(e,6.9,.35,.14,.2,tan2); if(e.L>3) for(let t=1;t+1.9<e.L;t+=3.1) for(const y of [.9,4.5,8]) pane(e,t,t+1.7,y,y+1.5,.06); });
    { const py=addMesh(new THREE.ConeGeometry(3.4,2,4),new THREE.MeshLambertMaterial({color:0x9fd3d8,transparent:true,opacity:.75}),-496.5,11.9,961.5,Math.PI/4); py.castShadow=false; } }
  markOcc(cx,cz,13); }

// ---- the two wings beside the seats
const oatWing=(A,B,nv,corr,W)=>{ const ux=(B[0]-A[0]), uz=(B[1]-A[1]), L=Math.hypot(ux,uz), u=[ux/L,uz/L], n=nv, ang=Math.atan2(uz,ux);
  const at=(t,o)=>[A[0]+u[0]*t+n[0]*o, A[1]+u[1]*t+n[1]*o], fr=C('#d6bf98'), fr2=C('#cbbd9f'), og=C('#d4672a'), red=C('#b5432f'), gry=C('#8f9296'), y1=3.9, y2=7.8, top=11.4;
  const nb=Math.max(2,Math.round(L/4.4)), bay=L/nb, wl=(t0,t1,o,y0,y1_,col,th=0.3)=>{ const [x,z]=at((t0+t1)/2,o); box(dg,x,z,t1-t0,th,y0,y1_-y0,ang,col); };
  const ew=(t,o0,o1,y0,y1_,col,th=0.3)=>{ const [x,z]=at(t,(o0+o1)/2); box(dg,x,z,th,o1-o0,y0,y1_-y0,ang,col); };
  // columns on both long faces, beams at each level all round, slabs
  for(let k=0;k<=nb;k++) for(const o of [0.35,W-0.35]){ const [x,z]=at(Math.min(L-0.35,Math.max(0.35,bay*k)),o); box(dg,x,z,0.7,0.7,0,top,ang,fr); }
  for(const y of [y1,y2,top]){ for(const o of [0.35,W-0.35]) wl(0,L,o,y-0.55,y,fr,0.7); for(let k=0;k<=nb;k++) ew(Math.min(L-0.35,Math.max(0.35,bay*k)),0,W,y-0.55,y,fr,0.6); }
  for(const y of [y1,y2]){ const [x,z]=at(L/2,W/2); box(dg,x,z,L,W,y-0.55,0.3,ang,fr2); } { const [x,z]=at(L/2,W/2); box(dg,x,z,L+0.4,W+0.4,top-0.1,0.35,ang,fr); }
  // ground level: closed rooms, a concrete wall along the seats, doors and small windows on the outside
  wl(0,L,0.12,0,y1-0.55,C('#c9c2b5'),0.24);
  for(let k=0;k<nb;k++){ const t0=bay*k+0.35, t1=bay*(k+1)-0.35; wl(t0,t1,W-0.2,0,y1-0.55,k%2?red:fr2,0.25); const [dx,dz]=at((t0+t1)/2,W-0.02); box(glowW,dx,dz,1.0,0.05,0.05,2.3,ang,C('#3a2f28')); }
  ew(L-0.1,0,W,0,top,fr,0.2);
  if(corr){
    // corridors on both upper levels facing the seats, rooms behind
    for(const [y0,yt] of [[y1,y2-0.55],[y2,top-0.1]]){ wl(0,L,0.25,y0+0.95,y0+1.05,C('#5d5a56'),0.08); for(let t=0.6;t<L;t+=1.1){ const [px,pz]=at(t,0.25); box(dg,px,pz,0.06,0.06,y0-0.25,1.25,ang,C('#5d5a56')); }
      for(let k=0;k<nb;k++){ const t0=bay*k+0.35, t1=bay*(k+1)-0.35, col=(k+(y0>6?1:0))%3===0?red:gry; wl(t0,t1,2.4,y0-0.25,yt,col,0.25); const [dx,dz]=at((t0+t1)/2,2.26); box(glowW,dx,dz,1.0,0.05,y0-0.25,2.3,ang,C('#2d3238')); } }
    ew(0.1,0,W,0,top,red,0.25); }
  else {
    for(let k=0;k<nb;k++){ const t=bay*(k+0.5), [vx,vz]=at(t,0.45);
      if(k%2===0) for(let j=0;j<5;j++) box(dg,vx+(j-2)*u[0]*0.7,vz+(j-2)*u[1]*0.7,0.6,0.5,y2-1.6-(j%3)*0.9,1.2+(j%3)*0.9,ang,C(j%2?'#4f8a3a':'#3f7a34'));
      for(let j=0;j<4;j++){ const [gx,gz]=at(t+(j-1.5)*0.9,W/2); box(dg,gx,gz,0.8,0.8,top+0.25,0.55,ang,C(j%2?'#5d9a45':'#467f38')); } }
  }
  markOcc(...at(L/2,W/2),Math.min(12,L/2+2)); };

// along the two ends of the seats: open vine-covered frames to the north-east, corridors to the west
{ const P=(a,r)=>[OAT.cx+Math.cos(a)*r,OAT.cz+Math.sin(a)*r]; oatWing(P(1.664*Math.PI,13.6),P(1.664*Math.PI,38),[.870,.492],false,4.2); oatWing(P(Math.PI,13.6),P(Math.PI,36),[0,1],true,4.1); }

// ---- OAT / SAC compound boundary: brick pillars with alternating solid sandstone panels and white grilles
{ const inBox=p=>p[0]>-575&&p[0]<-392&&p[1]>893&&p[1]<976, brick=C('#9c4a36'), sand=C('#d9c6a0'), white=C('#ecebe6');
  for(const l of DL){ if(l.t!=='wall') continue; const pts=toPts(l.p); if(!pts.every(inBox)) continue;
    const dense=[]; for(let i=0;i<pts.length-1;i++){ const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]); for(let t=0;t<L;t+=0.5) dense.push([a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L]); }
    dense.push(pts[pts.length-1]); let k=0, last=dense[0], acc=0;
    const panel=(a,b,kind)=>{ const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz); if(L<0.3) return; const ang=Math.atan2(dz,dx), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2;
      if(kind){ box(dg,mx,mz,L,0.3,0,2.0,ang,sand); box(dg,mx,mz,L,0.36,2.0,0.12,ang,C('#c9b48d')); }
      else { box(dg,mx,mz,L,0.3,0,0.5,ang,brick); for(const y of [0.55,1.9]) box(dg,mx,mz,L,0.06,y,0.06,ang,white); const nb=Math.max(2,Math.round(L/0.22)); for(let j=1;j<nb;j++){ const t=j/nb-0.5; box(dg,mx+Math.cos(ang)*L*t,mz+Math.sin(ang)*L*t,0.04,0.04,0.5,1.45,ang,white); } } };
    box(dg,last[0],last[1],0.5,0.5,0,2.3,0,brick);
    for(let i=1;i<dense.length;i++){ acc+=Math.hypot(dense[i][0]-dense[i-1][0],dense[i][1]-dense[i-1][1]); if(acc<3&&i<dense.length-1) continue;
      panel(last,dense[i],k%2===0); box(dg,dense[i][0],dense[i][1],0.5,0.5,0,2.3,Math.atan2(dense[i][1]-last[1],dense[i][0]-last[0]),brick); last=dense[i]; acc=0; k++; } } }

// ---- New SAC Road (from the video): thin steel pole frames over the road every 12 m, strung with hanging lanterns (white hexagonal
//      paper lanterns with a few red and orange box lanterns) up to the SAC gate, and the navy "STUDENTS ACTIVITY CENTER" board over the gate
{ const pl=C('#5b6068'), zc=892.7, hw=4.8, lw=[C('#f1eee6'),C('#ece6d6'),C('#e8853a'),C('#c8402c')];
  const lantern=(x,y,z,k)=>{ const col=lw[k%7===3?2:k%9===5?3:k%2]; box(dg,x,z,0.02,0.02,y,0.35,0,pl); if(col===lw[0]||col===lw[1]){ box(glowW,x,z,0.42,0.42,y-0.45,0.45,Math.PI/4,col); box(dg,x,z,0.5,0.5,y-0.08,0.06,Math.PI/4,col); box(dg,x,z,0.5,0.5,y-0.5,0.06,Math.PI/4,col); }
    else { box(glowW,x,z,0.36,0.36,y-0.6,0.6,0,col); } };
  let k=0; for(let x=-396;x>=-506;x-=12){ for(const s of [-1,1]) box(dg,x,zc+s*hw,0.12,0.12,0,5.4,0,pl); box(dg,x,zc,0.08,hw*2,5.3,0.08,0,pl);
    for(let j=-3;j<=3;j++) lantern(x,5.3,zc+j*1.3,k++);
    if(x>-506) for(const s of [-1,1]){ box(dg,x-6,zc+s*hw,12,0.04,5.25,0.04,0,pl); for(let t=1.5;t<12;t+=2.2) lantern(x-t,5.25,zc+s*hw,k++); } }
  // the SAC gate board
  { const gx=-478.9, gz=899.3; for(const s of [-1,1]) box(dg,gx+s*3.6,gz,0.18,0.18,0,4.6,0,pl);
    box(dg,gx,gz,6.4,0.25,3.8,1.25,0,C('#151d33')); box(dg,gx,gz,6.6,0.35,3.75,0.08,0,C('#c9ccd0'));
    plane(gx,4.42,gz-0.14,Math.PI,6.1,1.12,txt(['STUDENTS','ACTIVITY CENTER'],'#151d33','#ffffff','bold 52px sans-serif',512,128),1); } }
