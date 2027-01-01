// Visitors' Hostel 1 (VH-1): two-storey room wings round lawn courtyards, covered walkways on black posts, the red staircase and the brick entrance wall with the IITK seal.
// From Aman's photos of February 2026; outlines are traced from the satellite view. Heights are judged from photos. The backs of the wings and the buildings to the south are not in the photos, so they are kept plain.
if(data.buildings.some(b=>b.cust==='vh')){ const cream=C('#ecdcab'), pale=C('#f3ead0'), grey=C('#c6ced8'), cap=C('#f4ebc9'), flr=C('#b9b8b2'), roof=C('#8b8983'), dark=C('#33383c'), lawn=C('#7f9a4c'), path=C('#c9c5b8'), R=rng(41), sg=new Geo();
  const sb=(x,z,w,d,y,h,col)=>box(sg,x,z,w,d,y,h,0,col), door=C('#b9783f'), dfr=C('#3b2f28'), red=C('#b23f38');   // own mesh: no brick pattern on doors and painted red walls
  const W=(...p)=>(data.walls||(data.walls=[])).push(p);
  const potp=(x,z,s=1)=>{ put(new THREE.CylinderGeometry(.19*s,.13*s,.32*s,8),x,.2+.16*s,z,C('#b8402d')); const g=C(['#4d7d3a','#6f8f3f','#3c6a36','#8a5a4a'][R()*4|0]); for(let i=0;i<4;i++){ const q=i*1.7+R(), k=.1*s; put(new THREE.IcosahedronGeometry((.11+R()*.07)*s,0),x+Math.cos(q)*k,.2+(.42+R()*.25)*s,z+Math.sin(q)*k,g); } if(R()<.3) put(new THREE.IcosahedronGeometry(.07*s,0),x,.2+.8*s,z,C('#cf4a78')); };
  // --- a wing: rooms behind a two-storey gallery. line from (x0,z0) to (x1,z1), (nx,nz) points to the courtyard, D = depth of the rooms
  const wing=(x0,z0,x1,z1,nx,nz,D,open0,open1)=>{ const L=Math.hypot(x1-x0,z1-z0), ux=(x1-x0)/L, uz=(z1-z0)/L, along=Math.abs(ux)>.5, n=Math.round(L/3.6), s=L/n, G=2.3;
    const B=(f,t,o,w,d,y,h,c)=>f(x0+ux*t+nx*o,z0+uz*t+nz*o,along?w:d,along?d:w,y,h,c), b=(...a)=>B((x,z,w,d,y,h,c)=>box(dg,x,z,w,d,y,h,0,c),...a), r=(...a)=>B(sb,...a);
    const a0=open0*s, a1=L-open1*s, M=(a0+a1)/2, LR=a1-a0;
    b(M,-G-D/2,LR,D,0,6.5,cream); b(L/2,-(G+D)/2,L,G+D,-.05,.2,flr); b(L/2,-G/2,L,G,3.05,.3,pale); b(L/2,-(G+D)/2,L-.1,G+D-.1,6.45,.34,roof); if(open0||open1) for(const [p,q] of [[0,a0],[a1,L]]) if(q>p){ b((p+q)/2,-G-D/2,q-p,D,3.05,.3,pale); for(const o of [-G,-G-D+.3]) for(const t of [p+.2,q-.2]) b(t,o,.4,.4,0,6.5,grey); }
    b(L/2,0,L+.4,.3,2.98,.46,grey); b(L/2,0,L+.4,.3,6.35,.55,grey); b(L/2,-G-D,L+.4,.3,6.35,.55,grey); for(const t of [0,L]) b(t,-(G+D)/2,.3,G+D,6.35,.55,grey);   // pale blue-grey frame
    b(L/2,.2,L,.16,2.15,.26,pale); b(L/2,.2,L,.16,4.2,.24,pale); b(L/2,-.25,L,.12,5.45,.34,pale); r(L/2,-.05,L,.1,3.68,.32,red);                                    // cream beams, red band
    for(let k=0;k<=n;k++){ const t=k*s; b(t,0,.42,.46,0,6.9,grey); for(const y of [3.04,6.43]) b(t,.19,.34,.14,y,.34,cap); if(k<n) for(const q of [.33,.67]) b(t+s*q,0,.16,.2,3.44,.78,grey); }
    for(let f=0;f<2;f++) for(let k=0;k<n;k++){ const y=f*3.35+(f?0:.15), c=(k+.5)*s; if(c<a0||c>a1) continue; const q=k%2?-1:1, dt=c-q*(s/2-.72), wt=c+q*(s/2-1.05);   // doors in pairs, high windows between them
      r(dt,-G+.03,1.06,.06,y,2.12,dfr); r(dt,-G+.06,.88,.06,y,2.03,door); b(dt+.3,-G+.11,.05,.05,y+1,.16,dark); b(wt,-G+.03,1.3,.06,y+1.62,.56,C('#8d9298')); pz(x0+ux*wt+nx*(-G+.08),z0+uz*wt+nz*(-G+.08),along,y+1.68); }
    for(let t=4;t<LR-2;t+=3.6){ b(a0+t,-G-D-.03,1.5,.06,1.1,1.3,C('#8d9298')); b(a0+t,-G-D-.05,1.3,.06,1.2,1.1,GLs); b(a0+t,-G-D-.03,1.5,.06,4.4,1.3,C('#8d9298')); b(a0+t,-G-D-.05,1.3,.06,4.5,1.1,GLs); }
    for(let t=s;t<L-1;t+=s*2) for(const y of [2.94,6.34]) B((x,z,w,d,yy,h,c)=>box(glowS,x,z,w,d,yy,h,0,c),t,-G/2,1.1,.12,y,.06,C('#fff3d8'));   // tube lights under the galleries
    const P=(t,o)=>[x0+ux*t+nx*o,z0+uz*t+nz*o]; W(P(a0,-G),P(a1,-G),P(a1,-G-D),P(a0,-G-D),P(a0,-G)); for(let t=1.8;t<L-1;t+=3.6) if(R()<.8) potp(...P(t,.75),.9+R()*.3); };
  const pz=(x,z,along,y)=>{ const h=.58; quad(hash2(Math.round(x*3+y*7),Math.round(z*3))<.38?paneL:paneD,along?[x-h,z]:[x,z-h],along?[x+h,z]:[x,z+h],y,y+.44,GLs); };
  wing(-58.5,644.3,22.6,644.3,0,1,10.6,2.9,0);        // north wing: open bays in the north-west corner
  wing(-46.9,644.3,-46.9,674,1,0,9.3,0,0);            // west wing
  wing(6.9,644.3,6.9,692.6,-1,0,8.1,0,0);             // east wing
  // --- covered walkways: thin cream roof on round black posts, polished grey floor with dark strips
  const walk=(x0,z0,x1,z1,skip=[])=>{ const ns=z1-z0>x1-x0, cx=(x0+x1)/2, cz=(z0+z1)/2, w=x1-x0, d=z1-z0; box(dg,cx,cz,w,d,-.05,.2,0,flr); box(dg,cx,cz,w+.5,d+.5,2.75,.32,0,pale); box(dg,cx,cz,w+.3,d+.3,3.07,.05,0,roof);
    const L=ns?d:w, n=Math.round(L/3.3); for(let k=0;k<=n;k++){ const t=(ns?z0:x0)+.15+(L-.3)*k/n; for(const o of ns?[x0+.12,x1-.12]:[z0+.12,z1-.12]){ const x=ns?o:t, z=ns?t:o; if(skip.some(q=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])) continue; put(new THREE.CylinderGeometry(.085,.085,2.65,10),x,1.45,z,C('#17181a')); } if(k<n) if(k%2) box(glowS,ns?cx:t+1.6,ns?t+1.6:cz,.3,.3,2.7,.05,0,C('#fff3d8')); box(dg,ns?cx:t+1.6,ns?t+1.6:cz,ns?w:.22,ns?.22:d,.152,.01,0,C('#77797c')); } };
  walk(-26.1,644.6,-22.8,675.6,[[-26.3,-25.8,656.3,659.3],[-23,-22.6,671.8,675.3]]); walk(-46.9,656.2,-26.1,659.4); walk(-22.8,671.7,6.9,675.6);
  // --- lawns, paving, clipped round trees
  const flat=(x0,z0,x1,z1,y,c)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,-.1,.1+y,0,c);
  flat(-46,645.4,-26.9,655.6,.05,lawn); flat(-22,645.4,6.1,671,.05,lawn); flat(-22,651,-4.6,651.7,.07,path); flat(-4.6,645.4,-3.9,671,.07,path); flat(-1.4,645.4,-.7,671,.07,path); flat(-3.9,655.6,6.1,656.3,.07,path); flat(-21.6,665.6,-12.6,671,.08,C('#a9a69c'));
  const topi=(x,z)=>{ put(new THREE.CylinderGeometry(.11,.17,1.5,7),x,.8,z,C('#6d6355')); for(let i=0;i<4;i++){ const a=i*1.57+.4; tube([x,1.45,z],[x+Math.cos(a)*.6,1.95,z+Math.sin(a)*.6],.05,C('#6d6355')); } for(let i=0;i<70;i++){ const a=i*2.4, r=.155*Math.sqrt(i), g=new THREE.IcosahedronGeometry(.17+R()*.07,0); put(g,x+Math.cos(a)*r,2.05+(i%4)*.1,z+Math.sin(a)*r,C(['#3f6b33','#4b7a3a','#375f2f','#5a8a42'][i%4])); } for(const [dx,dz,w,d] of [[0,-.8,1.7,.12],[0,.8,1.7,.12],[-.8,0,.12,1.7],[.8,0,.12,1.7]]) sb(x+dx,z+dz,w,d,0,.16,red); };
  topi(-28.6,652.6); for(const z of [648,655.6,661.6,669]) topi(-20.7,z);
  for(const [x,z] of [[-36,650],[-35.3,650.5],[-35.6,649.3],[-31.6,646.9],[-31,647.3],[-31.3,647.8],[-25.8+6,646.6],[-10,653],[-9.4,653.5],[-9.9,653.9],[1.5,660],[2.1,660.4]]) potp(x,z,1.1);
  for(let i=bushes.length-1;i>=0;i--){ const q=bushes[i]; if(q[0]>-48&&q[0]<8&&q[1]>643&&q[1]<677) bushes.splice(i,1); }   // the lawns are open
  // --- the red staircase with its folded grey roof, on the north side of the west courtyard
  const stair=(x,z,dir)=>{ const Z=o=>z+dir*o, st=C('#dcdad2'), steel=C('#b9bec3'); sb(x,Z(2.1),.8,3.6,0,6.1,red); const up=dir>0?Math.PI/2:-Math.PI/2;
    flight(x+1.15,Z(.5),up,.1,1.7,1.4,st,false); flight(x-1.15,Z(3.2),up+Math.PI,1.7,3.35,1.4,st,false); box(dg,x,Z(3.9),3.8,1.4,1.42,.28,0,st); box(dg,x-1.15,Z(.2),1.4,.9,3.07,.28,0,st);
    for(const [a,b] of [[[x+1.85,1.1,Z(.5)],[x+1.85,2.7,Z(3.2)]],[[x+1.85,2.7,Z(3.2)],[x+1.85,2.7,Z(4.6)]],[[x+1.85,2.7,Z(4.6)],[x-1.85,2.7,Z(4.6)]],[[x-1.85,2.7,Z(4.6)],[x-1.85,2.7,Z(3.2)]],[[x-1.85,2.7,Z(3.2)],[x-1.85,4.35,Z(.5)]]]){ tube(a,b,.03,steel); for(const q of [0,.5,1]){ const p=a.map((v,i)=>v+(b[i]-v)*q); tube([p[0],p[1]-1,p[2]],p,.02,steel); } }
    const Y=[[2.3,6.5],[-1.3,6.5],[-2,5.7],[-2.7,6.75]]; for(let i=0;i<3;i++){ const [a,ya]=Y[i],[b,yb]=Y[i+1], p=(u,y,o)=>[x+u,y,Z(o)]; for(const k of [0,.28]) q3(p(a,ya-k,-.1),p(b,yb-k,-.1),p(b,yb-k,4.8),p(a,ya-k,4.8),grey); for(const o of [-.1,4.8]) q3(p(a,ya-.28,o),p(a,ya,o),p(b,yb,o),p(b,yb-.28,o),grey); } q3([x+2.3,6.22,Z(-.1)],[x+2.3,6.5,Z(-.1)],[x+2.3,6.5,Z(4.8)],[x+2.3,6.22,Z(4.8)],grey);
    W([x-.4,Z(.3)],[x+.4,Z(.3)],[x+.4,Z(3.9)],[x-.4,Z(3.9)],[x-.4,Z(.3)]); };
  stair(-30.6,644.6,1);
  // --- entrance block beside the car park: painted brick end wall with the seal, plants in front
  box(dg,29.2,637.4,13,11.6,0,3.5,0,cream); box(dg,29.2,637.4,13.5,12.1,3.5,.4,0,grey); W([22.7,631.6],[35.7,631.6],[35.7,643.2],[22.7,643.2],[22.7,631.6]);
  plane(35.76,1.75,637.4,Math.PI/2,11.6,3.5,tex((g,w,h)=>{ g.fillStyle='#9a9ca1'; g.fillRect(0,0,w,h); const bh=h/28, bw=w/46; for(let r=0;r<28;r++) for(let k=-1;k<47;k++){ const v=196+((r*37+k*53)%23); g.fillStyle=`rgb(${v},${v+1},${v+5})`; g.fillRect((k+(r%2)*.5)*bw+1,r*bh+1,bw-2,bh-2); }
    const cx=w/2, cy=h*.4, R0=h*.2; g.fillStyle='#8e8a84'; g.beginPath(); g.arc(cx,cy,R0,0,7); g.fill(); g.strokeStyle='#3c3a38'; g.lineWidth=3; for(const q of [1,.74,.5]){ g.beginPath(); g.arc(cx,cy,R0*q,0,7); g.stroke(); }
    g.setLineDash([5,5]); g.lineWidth=7; g.beginPath(); g.arc(cx,cy,R0*.62,0,7); g.stroke(); g.setLineDash([]); g.fillStyle='#2b2a29'; g.font=`700 ${R0*.17}px Arial`; g.textAlign='center'; const s='INDIAN INSTITUTE OF TECHNOLOGY KANPUR'; [...s].forEach((ch,i)=>{ const a=Math.PI*(1.12-i/(s.length-1)*1.24)+0; g.save(); g.translate(cx+Math.cos(a)*R0*.87,cy+Math.sin(a)*R0*.87); g.rotate(a-Math.PI/2); g.fillText(ch,0,R0*.06); g.restore(); });
    g.lineWidth=4; for(const q of [-1,0,1]){ g.beginPath(); g.moveTo(cx+q*R0*.1,cy+R0*.3); g.quadraticCurveTo(cx+q*R0*.42,cy,cx+q*R0*.16,cy-R0*.32); g.stroke(); } },1380,416));
  for(let z=632.4;z<643;z+=.55) for(const o of [.4,.8,1.2]){ const g=new THREE.IcosahedronGeometry(.3+R()*.16,1); g.scale(1,.9+R()*.6,1); put(g,35.9+o,.35,z+R()*.3,C(['#5f8a3c','#8fa348','#477a38','#6f9a45'][R()*4|0])); }
  // --- buildings to the south, plain: dining hall with a pyramid roof, offices, conference hall
  const slab=(x0,z0,x1,z1,h,c=pale)=>{ const cx=(x0+x1)/2, cz=(z0+z1)/2, w=x1-x0, d=z1-z0; box(dg,cx,cz,w,d,0,h,0,cream); box(dg,cx,cz,w+.5,d+.5,h,.35,0,c); for(let t=2;t<w-1;t+=3.4) for(const z of [z0-.03,z1+.03]) box(dg,x0+t,z,1.5,.07,1.1,1.3,0,GLs); for(let t=2;t<d-1;t+=3.4) for(const x of [x0-.03,x1+.03]) box(dg,x,z0+t,.07,1.5,1.1,1.3,0,GLs); W([x0,z0],[x1,z0],[x1,z1],[x0,z1],[x0,z0]); };
  slab(-64.9,674.8,-53.6,715,6.6,roof); slab(-45.5,677.4,-32.5,690,3.9); { const a=[-45.7,677.2],b=[-32.3,690.2], t=[-39,6.2,683.7], k=C('#d9dad8'); const p=[[a[0],4.25,a[1]],[b[0],4.25,a[1]],[b[0],4.25,b[1]],[a[0],4.25,b[1]]]; for(let i=0;i<4;i++) dg.tri(...p[i],...p[(i+1)%4],...t,k); }
  slab(-46.8,691.8,-18,701.8,3.6); slab(-9.6,695.5,-.9,716,3.6); slab(.2,700.2,21.2,729.8,5); box(dg,13.9,718,9.6,9.1,5,2.2,0,pale); box(dg,12.2,696.4,8.6,7.4,2.9,.3,0,roof); for(const x of [8.3,16.1]) for(const z of [693.2,699.6]) box(dg,x,z,.3,.3,0,2.9,0,grey);
  // --- solar panels on the roofs (satellite view)
  for(const [x0,z0,x1,z1] of [[-37.5,637.1,-31.4,641.6],[-29.5,637.1,-23.8,641.6],[-21,637.1,-15.1,641.6],[-28,631.9,-13,633.9],[-10.6,633.3,-1.9,638],[6.9+.9,654,16.4,657],[7.8,671.8,15,675.4],[7.8,678.2,15.5,682.3],[8,685.2,16.2,689]]) for(let x=x0;x<x1-.9;x+=1.06) for(let z=z0;z<z1-1.6;z+=2.1) box(dg,x+.5,z+1,1,1.96,6.98,.06,0,C('#27466e'));
  addMesh(sg.build(),new THREE.MeshLambertMaterial({vertexColors:true}),0,0,0); DBG.vh=[-25,657]; }
