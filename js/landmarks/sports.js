// Swimming pool, football and hockey ground fences and floodlights.
// ---- Institute Swimming Pool (from photos and a satellite view): turquoise 50 m pool with eight dark lane lines, white numbered starting blocks at both ends, cream tiled edge with steps,
//      a blue drain channel, steel rails, lifeguard chairs, curved lamps, palms on the lawn by the road, red painted brick walls, the diving pool, and the blue waterfall fountain
{ const red=C('#b23a2b'), fen=C('#2c2f31'), deck=C('#c9b6a0'), tile=C('#d8c6a2'), tile2=C('#c2a688'), stl=C('#c4c9cc'), wht=C('#f1f0eb'), W=(...p)=>(data.walls||(data.walls=[])).push(p), no=(...r)=>(data.noWalk||(data.noWalk=[])).push(r);
  fillPoly(dg,[[[-374.5,856],[-374.5,954],[-334,954],[-334,889],[-340,889],[-340,869],[-362,869],[-362,856]]],0.07,deck); fillPoly(dg,[[[-387,856],[-374.5,856],[-374.5,889],[-387,889]]],0.07,deck); fillPoly(dg,[[[-340,889],[-327,889],[-327,901],[-334,901],[-334,895],[-340,895]]],0.07,C('#aaa496'));
  oc.fillStyle='#fff'; oc.fillRect(toPx(-388),toPx(855),62*pxPerM,100*pxPerM);
  const wall=(x0,z0,x1,z1,gap)=>{ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(z1-z0,x1-x0), ux=(x1-x0)/L, uz=(z1-z0)/L;
    for(const [s0,s1] of gap?[[0,gap[0]],[gap[1],L]]:[[0,L]]){ const m=(s0+s1)/2, w=s1-s0; if(w<.3) continue; const mx=x0+ux*m, mz=z0+uz*m; box(dg,mx,mz,w,.35,0,2.1,a,red); W([x0+ux*s0,z0+uz*s0],[x0+ux*s1,z0+uz*s1]);
      for(const y of [2.2,3.05]) box(dg,mx,mz,w,.04,y,.05,a,fen); for(let t=s0+.1;t<s1;t+=.22) box(dg,x0+ux*t,z0+uz*t,.03,.03,2.1,1.1,0,fen); } };
  wall(-362,869,-362,856); wall(-362,856,-387,856); wall(-387,856,-387,954,[40,45]); wall(-387,954,-334,954); wall(-334,954,-334,901); wall(-334,901,-326.6,901); wall(-326.6,901,-326.6,889);
  // gate on the road side, with the gabled red sign header "SWIMMING POOL"
  for(const z of [896,901]) box(dg,-387,z,0.7,0.7,0,2.9,0,red);
  for(const z of [880,926]){ box(dg,-387,z,0.4,4.2,2.0,0.7,0,red); dg.tri(-387.2,2.7,z-2.1,-387.2,2.7,z+2.1,-387.2,3.7,z,red); dg.tri(-386.8,2.7,z-2.1,-386.8,3.7,z,-386.8,2.7,z+2.1,red);
    plane(-387.25,2.6,z,-Math.PI/2,3.0,0.75,txt(['तरण ताल','SWIMMING POOL'],'#b23a2b','#ffffff','bold 44px sans-serif',512,128),0); }
  const X0=-363.7,X1=-343.3,Z0=896,Z1=945.6,X=(X0+X1)/2,Z=(Z0+Z1)/2,w=X1-X0,l=Z1-Z0, lane=w/8, E=.42;
  // water: one picture with the lane lines on the pool floor and light ripples
  const water=tex((g,Wd,H)=>{ g.fillStyle='#2fb4cd'; g.fillRect(0,0,Wd,H); let s=7; const r=()=>(s=(s*16807)%2147483647)/2147483647;
    g.fillStyle='#1c3f52'; for(let k=0;k<8;k++){ const x=(k+.5)*Wd/8; g.fillRect(x-4,H*.04,8,H*.92); for(const y of [.04,.96]) g.fillRect(x-15,H*y-4,30,8); }
    for(let i=0;i<2600;i++){ g.strokeStyle=r()>.5?'rgba(170,238,246,.20)':'rgba(12,110,140,.16)'; g.lineWidth=1+r()*2; const x=r()*Wd,y=r()*H,q=8+r()*26; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+q/2,y+(r()-.5)*12,x+q,y+(r()-.5)*5); g.stroke(); } },512,1244);
  const pond=(cv,cx,cz,a,b,y)=>{ const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; const m=new THREE.Mesh(new THREE.PlaneGeometry(a,b).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:t})); m.position.set(cx,y,cz); m.receiveShadow=true; scene.add(m); };
  pond(water,X,Z,w,l,.3); no(X0-.1,X1+.1,Z0-.1,Z1+.1);
  // raised tiled edge, wider and with two steps where the swimmers start, and the blue drain channel
  const edge=(cx,cz,a,b,y,c)=>box(dg,cx,cz,a,b,0,y,0,c);
  edge(X0-.45,Z,.9,l,E,tile); edge(X1+.45,Z,.9,l,E,tile); for(const s of [-1,1]){ const z0=s<0?Z0:Z1; edge(X,z0+s*1.1,w+1.8,2.2,E,tile); edge(X,z0+s*2.4,w+2.6,.45,E*.66,tile2); edge(X,z0+s*2.85,w+3.4,.45,E*.33,tile2); }
  for(const s of [-1,1]) edge(s<0?X0-1.15:X1+1.15,Z,.4,l,.1,C('#1d7fc4'));
  // starting blocks: white, leaning top, red numbers on the back and side (lane 1 is by the lawn)
  for(let k=0;k<8;k++) for(const s of [-1,1]){ const x=X0+(k+.5)*lane, z=(s<0?Z0:Z1)+s*.62; box(dg,x,z,.56,.6,E,.55,0,wht); box(dg,x,z-s*.08,.66,.82,E+.55,.07,0,wht); box(dg,x,z+s*.3,.6,.1,E+.6,.24,0,wht);
    const n=String(k+1), num=txt([n],'#ffffff','#d3281f','bold 100px Outfit,Arial,sans-serif',128,110); plane(x,E+.28,z+s*.31,s<0?Math.PI:0,.46,.4,num,.3); plane(x,E+.73,z+s*.36,s<0?Math.PI:0,.3,.2,num,.3); plane(x+.285,E+.28,z,Math.PI/2,.46,.4,num,.3);
    for(const o of [-.2,.2]) tube([x+o,E+.5,z-s*.45],[x+o,E+.18,z-s*.45],.02,stl); tube([x-.2,E+.5,z-s*.45],[x+.2,E+.5,z-s*.45],.02,stl); }
  // four lane ropes down the middle, red for the last 5 m, and the string of flags across
  for(const [k,c] of [[3,'#2f9a63'],[4,'#2f9a63'],[5,'#2a55c0'],[6,'#e0a32c']]) for(let z=Z0+.3;z<Z1-.3;z+=.5) box(dg,X0+k*lane,z+.22,.1,.42,.27,.08,0,C((z-Z0<5||Z1-z<5)?'#cf2f27':c));
  for(const z of [Z0+5,Z1-5]){ for(const x of [X0-1.6,X1+1.6]) box(dg,x,z,.06,.06,0,2.1,0,stl); tube([X0-1.6,2.05,z],[X1+1.6,2.05,z],.012,wht); const cs=['#e8453c','#f2c230','#2f74c0','#3fa060','#f1f0eb'].map(c=>C(c)); for(let x=X0-1,i=0;x<X1+1;x+=.55,i++){ const c=cs[i%5]; dg.tri(x,2.05,z,x+.3,2.05,z,x+.15,1.75,z,c); dg.tri(x+.3,2.05,z,x,2.05,z,x+.15,1.75,z,c); } }
  // curved steel ladders, rails round the deck, lifeguard chairs, benches with clipped bushes, the blue net at the far end
  for(const x of [X0,X1]) for(const z of [Z0+1.6,Z,Z1-1.6]){ const s=x===X0?-1:1; for(const o of [-.28,.28]){ tube([x-s*.25,.1,z+o],[x-s*.2,1.1,z+o],.03,stl); tube([x-s*.2,1.1,z+o],[x+s*.35,1.2,z+o],.03,stl); tube([x+s*.35,1.2,z+o],[x+s*.75,E,z+o],.03,stl); } }
  const rail=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(z1-z0,x1-x0); for(const y of [.35,.65,1]) box(dg,(x0+x1)/2,(z0+z1)/2,L,.045,y,.045,a,stl); for(let t=0;t<=L+.01;t+=2) box(dg,x0+(x1-x0)*t/L,z0+(z1-z0)*t/L,.05,.05,0,1.05,0,stl); W([x0,z0],[x1,z1]); };
  rail(-367.4,899,-367.4,949); rail(-339.4,899,-339.4,949); rail(-367.4,949.4,-339.4,949.4);
  for(const [x,z] of [[-366.2,Z],[-340.7,Z]]){ for(const o of [-.45,.45]) for(const q of [-.45,.45]) tube([x+o*1.3,0,z+q*1.3],[x+o*.8,2,z+q*.8],.035,wht); box(dg,x,z,.8,.8,2,.08,0,wht); box(dg,x,z,1.7,1.7,3.3,.1,0,C('#3f8f86')); for(const o of [-.7,.7]) box(dg,x,z+o,.05,.05,2,1.3,0,wht); }
  for(const z of [906,914,922,930,938]){ box(dg,-336,z,.5,1.7,.4,.08,0,C('#a8402f')); box(dg,-335.75,z,.07,1.7,.55,.4,0,C('#a8402f')); for(const o of [-.6,.6]) box(dg,-336,z+o,.4,.1,0,.4,0,wht); put(new THREE.IcosahedronGeometry(.85,1),-335.6,.8,z+4,C('#3f7a34')); }
  { const net=new THREE.Mesh(new THREE.PlaneGeometry(12,2.8),new THREE.MeshBasicMaterial({color:0x1f7fa8,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false})); net.position.set(X,1.9,952); scene.add(net); for(const o of [-6,0,6]) box(dg,X+o,952,.07,.07,0,3.4,0,stl); }
  for(const [x,z] of [[-341,941],[-369.5,904]]){ put(new THREE.ConeGeometry(1.5,.55,8),x,2.5,z,C('#2468c9')); box(dg,x,z,.05,.05,0,2.3,0,stl); }
  // tall lamps with curved arms, and royal palms on the lawn beside the road
  for(const [x,s] of [[-337.6,-1],[-369.6,1]]) for(const z of [900,912.5,925,937.5]){ box(dg,x,z,.13,.13,0,6.2,0,stl); let p=[x,6.2,z]; for(const [dx,dy] of [[.3,.7],[.8,.55],[1,.2]]){ const q=[p[0]+s*dx,p[1]+dy,z]; tube(p,q,.05,stl); p=q; } box(dg,p[0]+s*.3,z,.8,.28,p[1]-.05,.1,0,C('#70777b')); box(glowS,p[0]+s*.3,z,.7,.22,p[1]-.08,.03,0,C('#f3efe6')); }
  const g1=C('#3c7a35'), g2=C('#4f8f40');
  for(const [x,z] of [[-377,903],[-380,911],[-377,918],[-380.5,927],[-377,935],[-380,943]]){ const h=6.4+((z*7)%10)/8; put(new THREE.CylinderGeometry(.2,.34,h,8),x,h/2,z,C('#b3aa98')); put(new THREE.CylinderGeometry(.17,.2,1.1,8),x,h+.5,z,C('#6f9a4c'));
    for(let k=0;k<11;k++){ const a=k/11*Math.PI*2+z, c=Math.cos(a), s=Math.sin(a), q=[[0,1],[1.1,1.75],[2.2,1.35],[2.9,.35]], f=C(k%2?'#3c7a35':'#4f8f40'); for(let i=0;i<3;i++){ const [r0,y0]=q[i],[r1,y1]=q[i+1], w0=[.1,.42,.36][i], w1=[.42,.36,.04][i]; const a1=[x+c*r0-s*w0,h+y0,z+s*r0+c*w0],b1=[x+c*r1-s*w1,h+y1,z+s*r1+c*w1],c1=[x+c*r1+s*w1,h+y1,z+s*r1-c*w1],d1=[x+c*r0+s*w0,h+y0,z+s*r0-c*w0]; q3(a1,b1,c1,d1,f); q3(d1,c1,b1,a1,f); } } }
  // the fountain: a fan-shaped pond in pale blue tiles with a scalloped bowl and a tall blue slab that pours a sheet of water
  { const fx=-333.6, fz=892.2, b1=C('#86c9e2'), b2=C('#6fb9d8'), b3=C('#9fd6ea'), R=3.9, rim=[]; for(let k=0;k<28;k++){ const a=k/28*Math.PI*2; rim.push([fx+Math.cos(a)*R*(1+.18*Math.max(0,-Math.cos(a))),fz+Math.sin(a)*R*.82]); }
    const inn=rim.map(p=>[fx+(p[0]-fx)*.9,fz+(p[1]-fz)*.9]); for(let k=0;k<28;k++){ const j=(k+1)%28; quad(dg,rim[j],rim[k],0,.55,k%2?b1:b2); quad(dg,rim[k],rim[j],0,.55,k%2?b1:b2); dg.flat(rim[k][0],rim[k][1],rim[j][0],rim[j][1],inn[j][0],inn[j][1],.55,b3); dg.flat(rim[k][0],rim[k][1],inn[j][0],inn[j][1],inn[k][0],inn[k][1],.55,b3); }
    fillPoly(dg,[inn],.42,C('#58bfd2')); const bx0=fx+1.2; put(new THREE.CylinderGeometry(2.1,1.5,.75,20),bx0,.85,fz,b1); put(new THREE.CylinderGeometry(1.9,1.9,.04,20),bx0,1.25,fz,C('#8fdcea'));
    for(let k=0;k<10;k++){ const a=Math.PI*.5+k/9*Math.PI, x=bx0+Math.cos(a)*2.1, z=fz+Math.sin(a)*2.1; put(new THREE.CylinderGeometry(.26,.2,.3,8),x,1.15,z,b3); tube([x+Math.cos(a)*.25,1.2,z+Math.sin(a)*.25],[x+Math.cos(a)*.62,.45,z+Math.sin(a)*.62],.05,C('#e9f8fb')); }
    box(dg,bx0+1.55,fz,.5,2.6,.4,4.1,0,b2); for(const s of [-1.45,1.45]) box(dg,bx0+1.45,fz+s,.8,.55,.4,s<0?4.5:4,0,b1); box(dg,bx0+1.1,fz,.5,1.7,3.3,.3,0,b3);
    const fall=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.3),new THREE.MeshBasicMaterial({color:0xeafaff,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false})); fall.position.set(bx0+.62,2.35,fz); fall.rotation.set(0,Math.PI/2,0); scene.add(fall); put(new THREE.IcosahedronGeometry(.42,1),bx0+.5,1.25,fz,C('#f2fcff'));
    spouts.push({x:bx0+.84,z:fz,y:3.45,w:1.28,h:.03,r:.22,lz:.72,out:-1,n:420},{x:bx0,z:fz,y:1.3,w:1.28,h:.45,r:.7,n:120}); for(let k=0;k<10;k++){ const a=Math.PI*.5+k/9*Math.PI; spouts.push({x:bx0+Math.cos(a)*2.3,z:fz+Math.sin(a)*2.3,y:1.18,w:.46,h:.03,r:.15,n:36}); } no(fx-4.7,fx+4,fz-3.3,fz+3.3); markOcc(fx,fz,6); labels.push({name:'Swimming Pool Fountain',x:fx,z:fz,y:6,rank:2,tier:4,cat:'sports',alt:['Fountain','Pool fountain'],size:6}); }
  // diving pool, its edge, and the board at the far end
  { const x0=-382.4,x1=-369.9,z0=861.3,z1=885.9, bxx=(x0+x1)/2; pond(tex((g,a,b)=>{ g.fillStyle='#2a8fc4'; g.fillRect(0,0,a,b); g.fillStyle='rgba(180,232,246,.2)'; for(let i=0;i<260;i++) g.fillRect((i*73)%a,(i*131)%b,16+(i*7)%22,2); },256,512),bxx,(z0+z1)/2,x1-x0,z1-z0,.22); no(x0,x1,z0,z1);
    for(const [cx,cz,a,b] of [[bxx,z0-.3,x1-x0+1.2,.6],[bxx,z1+.3,x1-x0+1.2,.6],[x0-.3,(z0+z1)/2,.6,z1-z0],[x1+.3,(z0+z1)/2,.6,z1-z0]]) box(dg,cx,cz,a,b,0,.3,0,tile);
    box(dg,bxx,z0-1.9,2.2,2.2,0,3.0,0,C('#2f8f6b')); box(dg,bxx,z0+.7,0.55,4.6,3.0,0.12,0,wht); for(const s of [-1,1]) box(dg,bxx+s*1.0,z0-1.9,0.06,2.2,3.0,1.0,0,stl); }
  for(const [x,z,r] of [[X,Z0,13],[X,Z,16],[X,Z1,13],[-376,873,11],[-378,925,6],[-378,908,6],[-378,941,6]]) markOcc(x,z,r);
  box(dg,-345,889.2,1.8,0.2,0,2.4,0,C('#5a4334')); }

// ---- football and hockey grounds (from the video): green steel railing fences with curved rails round both pitches, and floodlight masts at the hockey ground
{ const gr=C('#2f7d4a'), gr2=C('#3d9a5c');
  const fence=(x0,x1,z0,z1,gap)=>{ const sides=[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]];
    for(const [ax,az,bx_,bz] of sides){ const L=Math.hypot(bx_-ax,bz-az), a=Math.atan2(bz-az,bx_-ax), ux=(bx_-ax)/L, uz=(bz-az)/L;
      for(let t=0;t<L;t+=2.5){ const m=Math.min(2.5,L-t), cx=ax+ux*(t+m/2), cz=az+uz*(t+m/2); if(gap&&Math.hypot(cx-gap[0],cz-gap[1])<3) continue;
        box(dg,ax+ux*t,az+uz*t,0.1,0.1,0,1.5,0,gr); box(dg,cx,cz,m,0.06,1.42,0.08,a,gr); box(dg,cx,cz,m,0.06,0.25,0.06,a,gr);
        for(let q=0.25;q<m;q+=0.5) box(dg,ax+ux*(t+q),az+uz*(t+q),0.03,0.03,0.25,1.1+0.12*Math.sin(q/m*Math.PI),0,gr2); } } };
  fence(-475,-411,776,875,[-443,875]); fence(-562,-479,749,866,[-520,866]);
  for(const [x,z] of [[-476,780],[-410,780],[-476,871],[-410,871]]){ box(dg,x,z,0.5,0.5,0,20,0,C('#8d9398')); box(dg,x,z,2.6,0.4,20,1.8,0,C('#4e5358')); box(glowS,x+(x>-443?-0.22:0.22),z,0.06,2.4,20.1,1.5,0,C('#f3efe6')); } }
