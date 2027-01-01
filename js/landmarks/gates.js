// Main gate (name walls, WELCOME board, cabin, guard hut), Kendriya Vidyalaya gate, Kargil Chowk.
// ---- main gate (from Aman's photos of June 2025, placed by their GPS): a red-brick name wall on each side of the road, Hindi on the north and English on the
//      south, with floodlights in front; a railed planter between the lanes with WELCOME and THANKS boards; the grey-brick cabin with a green roof edge
{ const red=C('#dc7468'), redD=C('#bd5c52'), navy=C('#1d2a3d'), iron=C('#25292e'), pav=C('#a89f95'), lampC=C('#dcdcd8');
  const face=(x0,x1,z,s,cv)=>{ const cx=(x0+x1)/2, L=x1-x0;                                            // s: +1 faces south, -1 faces north
    box(dg,cx,z,L,.45,0,2.5,0,red); box(dg,cx,z,L+.12,.55,2.5,.14,0,redD); box(dg,cx,z+s*.04,L+.04,.46,0,.32,0,redD);
    for(const k of [-1,1]){ const a=-k*s*.38, hx=cx+k*(L/2+1.5*Math.cos(.38)), hz=z-s*1.5*Math.sin(.38); box(dg,hx,hz,3.1,.4,0,2.3,a,red); box(dg,hx,hz,3.2,.5,2.3,.12,a,redD); }   // ends turned back a little
    plane(cx,1.72,z+s*.27,s>0?0:Math.PI,L*.9,.78,cv,.28);
    box(dg,cx,z+s*2.1,L+3,3.4,0,.07,0,pav);                                                            // paved strip, so no tree grows in front of the name
    for(let k=0;k<4;k++){ const x=x0+L*(k+.5)/4, zz=z+s*3.2; for(const d of [-.18,.18]) box(dg,x+d,zz,.06,.06,0,.5,0,lampC); box(dg,x,zz,.46,.2,.5,.05,0,lampC); box(dg,x,zz-s*.03,.36,.24,.55,.2,0,lampC); } };
  face(1112,1124.5,284,1,txt(['भारतीय प्रौद्योगिकी संस्थान कानपुर'],null,'#25272b','bold 82px sans-serif',1024,96));
  face(1119.5,1132.5,305.2,-1,txt(['INDIAN INSTITUTE OF TECHNOLOGY KANPUR'],null,'#25272b','bold 64px sans-serif',1024,96));
  box(dg,1105,306.2,20,.4,0,2.1,0,red); box(dg,1105,306.2,20.1,.5,2.1,.12,0,redD);                     // plain red wall carrying on inside the gate
  for(const [x,w,t] of [[1101.5,1.5,['जन-सुविधाएं','PUBLIC CONVENIENCE']],[1098,2.6,['IIT KANPUR']]]){ for(const d of [-w*.4,w*.4]) box(dg,x+d,303.4,.07,.07,0,1.6,0,lampC); box(dg,x,303.4,w,.06,1.6,t.length>1?.6:1.1,0,C('#1f4d38')); if(t.length>1) plane(x,1.9,303.35,Math.PI,w*.96,.56,txt(t,'#1f4d38','#f2f4ee',['bold 46px sans-serif','bold 34px sans-serif'],256,96),.15); }
  // railed planter between the lanes
  const mz=295.15, x0=1104, x1=1113; box(dg,(x0+x1)/2,mz,x1-x0,.8,0,.45,0,C('#8f8a82')); box(dg,(x0+x1)/2,mz,x1-x0-.2,.6,.45,.05,0,C('#4f4031'));
  for(const s of [-.42,.42]){ for(const y of [.55,1.45]) box(dg,(x0+x1)/2,mz+s,x1-x0,.05,y,.06,0,iron); for(let x=x0;x<=x1+.01;x+=.18) box(dg,x,mz+s,.035,.035,.1,1.55,0,iron); }
  for(let x=x0+.8;x<x1-.5;x+=1.1) bushes.push([x,mz,.34,.45]);
  const board=(x,ry,top,low)=>{ for(const s of [-.5,.5]) box(dg,x,mz+s,.16,.16,0,1.75,0,navy); const o=Math.sin(ry); box(dg,x,mz,.1,1.3,1.5,.62,0,C('#c01f2c')); plane(x+o*.06,1.81,mz,ry,1.26,.58,top,.3); if(low){ box(dg,x,mz,.08,.84,.2,1.26,0,C('#f2f0ea')); plane(x+o*.05,.84,mz,ry,.82,1.22,low,.2); } };
  board(x1+.15,Math.PI/2,txt(['WELCOME','I.I.T.','KANPUR'],'#c01f2c','#ffffff',['bold 30px sans-serif','bold 62px sans-serif','bold 30px sans-serif'],256,124),
    tex((g,W,H)=>{ g.fillStyle='#f2f0ea'; g.fillRect(0,0,W,H); g.strokeStyle=g.fillStyle='#c01f2c'; g.lineWidth=6; g.strokeRect(4,4,W-8,H-8); g.textAlign='center'; g.textBaseline='middle'; for(const [t,y,f] of [['गति सीमा',40,'bold 34px sans-serif'],['किमी प्र.घं.',80,'20px sans-serif'],['30',140,'bold 44px sans-serif'],['KMPH',202,'18px sans-serif'],['Speed Limit',238,'bold 26px sans-serif']]){ g.font=f; g.fillText(t,W/2,y); } g.lineWidth=4; g.beginPath(); g.arc(W/2,139,36,0,7); g.stroke(); },190,272));
  board(x0-.15,-Math.PI/2,txt(['THANKS'],'#c01f2c','#ffffff','bold 60px sans-serif',256,116));
  (data.noWalk||(data.noWalk=[])).push([x0-.3,x1+.3,mz-.55,mz+.55]);
  // the cabin: painted grey brick, green roof edge, a big window on the road side and the red name board on its roof
  const bx0=1095.6, bx1=1104.2, bz0=269.8, bz1=284.4, cx=(bx0+bx1)/2, cz=(bz0+bz1)/2, grey=C('#8393a3'); box(dg,cx,cz,bx1-bx0,bz1-bz0,0,4.1,0,grey); box(dg,cx,cz,bx1-bx0+.8,bz1-bz0+.8,4.05,.45,0,C('#1f8a78'));
  for(const [x,z,w,d] of [[cx,bz1+.03,4.4,.06],[bx1+.03,cz+4,.06,3.6],[bx1+.03,cz-2,.06,3.6]]){ box(dg,x,z,w+(w>1?.3:0.02),d+(d>1?.3:0.02),1.0,.12,0,lampC); box(dg,x,z,w,d,1.1,1.5,0,C('#26313b')); }
  const sx=1102.4, sz=277.5; for(const s of [-4.2,0,4.2]) box(dg,sx-.25,sz+s,.18,.18,4.4,1.9,0,iron); box(dg,sx,sz,.3,10.8,4.7,1.7,0,C('#b4583c'));
  plane(sx+.17,5.55,sz,Math.PI/2,10.4,1.55,txt(['आईआईटी कानपुर'],'#b4583c','#f3efe6','bold 70px sans-serif',512,80),.4,.34);
  for(const [x,z] of [[1115,284],[1121,284],[1123,305.2],[1129,305.2],[1105,306.2],[1099,306.2]]) markOcc(x,z,4);
  const l={name:'Main Gate (SIS)',x:1108,z:295,y:7,rank:12,tier:2,cat:'civic',alt:['Main Gate','IIT Gate','Entrance','SIS hut','Security'],size:12}; labels.push(l); }

// ---- main gate: brick-red guard hut with a tiled hip roof, on the left as you drive in, a little past the cabin, right at the road edge
{ const x=990, z=317.4, w=7, d=4.4, H=2.8, brick=C('#9f4a37'), tile=C('#b4553b');
  box(dg,x,z,w,d,0,H,0,brick); box(dg,x,z,w+0.3,d+0.3,0,0.3,0,C('#cfc7b8'));
  for(const t of [-2.2,0.4]) box(dg,x+t,z-d/2-0.03,1.4,0.06,1.0,1.1,0,C('#2b3640')); box(dg,x+2.3,z-d/2-0.03,1.0,0.06,0,2.1,0,C('#5e4130'));
  const T2=(...a)=>{ const c=a.pop(); dg.tri(...a,c); dg.tri(a[0],a[1],a[2],a[6],a[7],a[8],a[3],a[4],a[5],c); };
  const yE=H+0.05, ov=0.6, rh=1.5, X0=x-w/2-ov, X1=x+w/2+ov, Z0=z-d/2-ov, Z1=z+d/2+ov, rx=(w-d)/2;
  T2(X0,yE,Z0, x+rx,yE+rh,z, X1,yE,Z0, tile); T2(X0,yE,Z0, x-rx,yE+rh,z, x+rx,yE+rh,z, tile);
  T2(X1,yE,Z1, x-rx,yE+rh,z, X0,yE,Z1, tile); T2(X1,yE,Z1, x+rx,yE+rh,z, x-rx,yE+rh,z, tile);
  T2(X0,yE,Z1, x-rx,yE+rh,z, X0,yE,Z0, C('#a24a33')); T2(X1,yE,Z0, x+rx,yE+rh,z, X1,yE,Z1, C('#a24a33'));
  markOcc(x,z,5); }

// ---- Kendriya Vidyalaya gate: white pillars and the red name boards on the kerb (lined up with the lane it sits on)
{ const g=DP.find(p=>(p.t==='gate'||p.t==='lift_gate')&&Math.hypot(p.x-79,p.z-558)<6); if(g){ const wy=wayAt(g.x,g.z); const ang=wy?wy.ang:0, w=wy?Math.max(5,wy.w+2):6, cx=Math.cos(ang+Math.PI/2), cz=Math.sin(ang+Math.PI/2);
  const m=txt(['KENDRIYA VIDYALAYA'],'#c4283a','#ffffff','bold 58px sans-serif',512,80), m2=txt(['केन्द्रीय विद्यालय'],'#c4283a','#ffffff','bold 58px sans-serif',512,80);
  for(const s of [-1,1]){ const px=g.x+cx*s*(w/2+0.7), pz=g.z+cz*s*(w/2+0.7); box(dg,px,pz,1.2,1.2,0,3.4,ang,C('#f1eee8')); box(dg,px,pz,0.8,1.25,1.2,1.3,ang,C('#7a1f2b'));
    const bxp=g.x+cx*s*(w/2+5.2), bzp=g.z+cz*s*(w/2+5.2), ba=ang+Math.PI/2; box(dg,bxp,bzp,7.6,0.3,0,1.6,ba,C('#c4283a')); box(dg,bxp,bzp,7.9,0.45,0,0.3,ba,C('#e8e3d8'));
    plane(bxp+Math.cos(ang)*0.17,0.95,bzp+Math.sin(ang)*0.17,Math.atan2(Math.cos(ang),Math.sin(ang)),7.4,0.95,s<0?m:m2,0,0.34); } } }

// ---- Kargil Chowk: soldier statue on a black stepped pedestal
{ const kg=(data.info||[]).find(r=>r.n==='Kargil circle'); if(kg){ const x=kg.x, z=kg.z, blk=C('#2a2a2c'), ol=C('#5a5640'), S=1.5;
  addMesh(new THREE.CylinderGeometry(2.9,3.1,0.6,24),stdMat(0x2c2c2e),x,0.3,z); addMesh(new THREE.CylinderGeometry(1.9,2.1,0.7,20),stdMat(0x353537),x,0.95,z);
  box(dg,x,z,1.5,1.5,1.3,2.3,0,blk); box(dg,x,z,1.9,1.9,3.6,0.25,0,blk);
  const y=3.85; for(const s of [-1,1]) box(dg,x+s*0.17*S,z,0.24*S,0.3*S,y,0.95*S,0,ol); box(dg,x,z,0.7*S,0.4*S,y+0.95*S,0.9*S,0,ol);
  box(dg,x-0.45*S,z,0.18*S,0.22*S,y+1.05*S,0.8*S,0,ol); box(dg,x+0.45*S,z-0.12*S,0.18*S,0.22*S,y+1.3*S,0.6*S,0,ol); box(dg,x+0.52*S,z-0.25*S,0.08*S,0.08*S,y+0.7*S,1.75*S,0,blk);
  addMesh(new THREE.SphereGeometry(0.19*S,10,8),stdMat(0x5a5640),x,y+2.05*S,z); addMesh(new THREE.CylinderGeometry(0.22*S,0.24*S,0.14*S,10),stdMat(0x45432f),x,y+2.22*S,z);
  for(let k=0;k<20;k++){ const a=k/20*Math.PI*2; box(dg,x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,1.3,0.35,0,0.3,a+Math.PI/2,C(k%2?'#f3f1ec':'#c8372d')); }
  markOcc(x,z,4.5); const l=labels.find(q=>q.name==='Kargil Circle'); if(l) l.y=9; } }
