// P K Kelkar Library (open ground floor, brick upper floors, crown, bougainvillea), the Crow sculpture, and the library forecourt (pools and jets, bridge, planted beds, pergolas, steps).
// ---- P K Kelkar Library: red brick and concrete, from photos
for(const o of decos){ if(o.cust!=='library') continue; const R0=o.rings;
  // open ground floor on slim pillars, a floor of brick with tall windows set back under it, and separate brick boxes hanging out at the top (from photos)
  const mid=R0.map((r,i)=>offsetRing(r,i?-1.5:1.5)), red=C('#c4523f'), cc=C('#c9c2b4'), ink=C('#232b30'), tan=C('#8f7350');
  ringPrism(mid,5,15.2,red); fillPoly(dg,R0,15.25,C('#b9b3a7'));
  for(const e of edges(R0[0])){ if(e.L<3) continue; const n=Math.max(1,Math.round(e.L/5.46)), p=e.L/n, north=e.nz<-.8;
    bx(e,e.L/2,-2.5,e.L,5,4.85,.4,cc); bx(e,e.L/2,-.8,e.L,1.7,9.75,.3,cc); bx(e,e.L/2,-.95,e.L,.9,10,5.2,cc);
    for(let k=0;k<=n;k++) bx(e,Math.min(e.L-.3,Math.max(.3,p*k)),-.1,.5,.85,0,15.95,cc);
    const win=(t,w,y,h)=>{ bx(e,t,-1.42,w+.3,.3,y-.1,h+.2,cc); const [x,z]=e.at(t,-1.3); box(glowW,x,z,w,.18,y,h,e.ang,ink); };
    for(let k=0;k<n;k++){ const t=p*(k+.5);
      bx(e,t,-.3,p-1.7,1.5,10.3,4.1,red); bx(e,t,-.3,p-1.6,1.6,14.4,.85,cc); bx(e,t,-.3,p-1.6,1.6,9.95,.4,cc);
      for(const s of [-1,1]){ const [x,z]=e.at(t+s*(p/2-.57),-.45); box(glowW,x,z,.45,.16,10.4,4,e.ang,tan); }
      win(p*k+p*.8,1.35,5.4,4.1); win(p*k+p*.4,.55,5.4,4.1);
      if(north){ bx(e,t,-1.65,p,.3,0,4.9,red); const door=k===(n>>1); if(door){ bx(e,t,-1.2,p*.7,.5,0,3.3,C('#3b4044')); bx(e,t,-.7,p*.75,1.6,3.3,.3,C('#efece4')); } else { win(p*k+p*.8,1.35,1.5,3.2); win(p*k+p*.4,.55,1.5,3.2); } } } }
  { const cv=document.createElement('canvas'); cv.width=256; cv.height=128; const g=cv.getContext('2d');
    for(let i=0;i<4;i++){ const cx=(i+0.5)*64, gr=g.createRadialGradient(cx,132,4,cx,132,120); gr.addColorStop(0,'rgba(255,196,120,0.95)'); gr.addColorStop(0.5,'rgba(255,186,110,0.35)'); gr.addColorStop(1,'rgba(255,180,100,0)'); g.fillStyle=gr; g.fillRect(0,0,256,128); }
    const tx=new THREE.CanvasTexture(cv); tx.wrapS=THREE.RepeatWrapping; tx.colorSpace=THREE.SRGBColorSpace;
    const wm=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}); nightHooks.push((n,k)=>{ wm.opacity=k*0.28; });
    const r=R0[0]; for(let i=0;i<r.length;i++){ const a=r[i],b=r[(i+1)%r.length], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz); if(L<8) continue;
      let nx=dz/L,nz=-dx/L; const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2; if(pipO(mx+nx*0.6,mz+nz*0.6,r)){ nx=-nx; nz=-nz; }
      const pg=new THREE.PlaneGeometry(L,11.5); const uv=pg.attributes.uv; for(let k=0;k<uv.count;k++) uv.setX(k,uv.getX(k)*L/21);
      const m=new THREE.Mesh(pg,wm); m.position.set(mx+nx*1.3,4.6+5.75,mz+nz*1.3); m.rotation.y=Math.atan2(nx,nz); m.renderOrder=12; scene.add(m); } } }

// ---- "Crow": the angular grey sculpture in front of the library
{ const IF=data.info||[]; const sj=IF.find(r=>/silver jubilee/i.test(r.n))||{x:-123.6,z:195.2}; const x=sj.x, z=sj.z, g=C('#2f2a27'), g2=C('#1f1b19');
  { const dm=addMesh(new THREE.SphereGeometry(3.4,18,6,0,Math.PI*2,0,Math.PI/2),stdMat(0xe4e1da),x,0,z); dm.scale.y=0.28; }
  const K=0.92, T1=(a,b,c,col)=>dg.tri(x+a[0]*K,0.6+a[1]*K,z+a[2]*K,x+b[0]*K,0.6+b[1]*K,z+b[2]*K,x+c[0]*K,0.6+c[1]*K,z+c[2]*K,col), T=(a,b,c,col)=>{ T1(a,b,c,col); T1(a,c,b,col); };
  const P={f1:[-1.6,0.5,0.8],f2:[1.4,0.5,-0.6],k:[0,4.2,0],h:[1.5,7.6,0.6],b:[-0.4,6.1,-1.4],w:[-2.6,5.6,1.6],t:[0.3,3,1.9]};
  T(P.f1,P.k,P.t,g); T(P.f2,P.k,P.t,g2); T(P.f1,P.f2,P.k,g); T(P.k,P.h,P.b,g2); T(P.k,P.h,P.w,g); T(P.k,P.b,P.w,g2); T(P.h,P.b,P.w,g); T(P.k,P.t,P.h,g2);
  markOcc(x,z,4); }

// ---- P K Kelkar Library: the two concrete crowns on the roof, north and south of the open courtyard (fins leaning in to each other; places from a satellite view, height worked out from photos), the small fins round it,
//      the stacked-stone pillar in the front pool, and the bougainvillea and creeper at the north-east corner
for(const o of decos){ if(o.cust!=='library') continue; const r=o.rings[0], cx=r.reduce((s,p)=>s+p[0],0)/r.length, cz=r.reduce((s,p)=>s+p[1],0)/r.length, cc=C('#8d887d'), c2=C('#a39d90');
  const fin=(x,z,an,w0,w1,d0,d1,y,h,lean,col)=>{ const ux=Math.cos(an),uz=Math.sin(an), P=(s,t,top)=>{ const w=(top?w1:w0)/2*s, d=(top?d1:d0)/2*t-(top?lean:0); return [x+ux*d-uz*w,y+(top?h:0),z+uz*d+ux*w]; };
    const A=[P(-1,-1,0),P(1,-1,0),P(1,1,0),P(-1,1,0)], B=[P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)]; const q=(a,b,c,d)=>{ dg.tri(...a,...b,...c,col); dg.tri(...a,...c,...d,col); dg.tri(...a,...c,...b,col); dg.tri(...a,...d,...c,col); }; for(let i=0;i<4;i++) q(A[i],A[(i+1)%4],B[(i+1)%4],B[i]); q(B[0],B[1],B[2],B[3]); };
  for(const [x,z,h] of [[-74.5,131,7.6],[-81.3,95.4,6.2]]){ for(let k=0;k<8;k++){ const a=Math.PI/8+k*Math.PI/4; fin(x+Math.cos(a)*4.1,z+Math.sin(a)*4.1,a,2.9,1.5,2.5,1.4,15.2,h-(k===3?1.2:0),.95,k%2?cc:C('#827d73')); } box(dg,x,z,5,5,15.2,h*.35,0,C('#5d5a54')); if(z<100) put(new THREE.CylinderGeometry(2.5,2.5,3.2,18),x,15.2+h*.35+1.6,z,C('#2f8fd0')); }   // the blue water tank inside the north crown (DSLR photo)
  box(dg,-81.3,87.4,5.2,4.4,15.25,1.5,0,C('#cfcabd')); box(dg,-81.3,87.4,5.5,4.7,16.75,.16,0,C('#dcd8cc'));                               // pale box on the roof next to the north crown (seen from above)
  for(const u of [-17,-12.6,12.6,17]) for(const v of [-23,-17.5,17.5,23]) for(const s of [-1,1]) fin(cx+u+s*.75,cz+v,s>0?0:Math.PI,1.3,.9,.7,.35,15.25,1.9,.15,c2);
  // under the library (from photos): stone-slab floor, rows of concrete pillars, ceiling beams, cycle stands, the garden in the open courtyard and the wide stairs up to the first floor.
  // The brick ground floor is at the north end only; how far back it goes is an estimate.
  { const no=data.noWalk||(data.noWalk=[]), slab=(x0,x1,z0,z1,y,h,col)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,col), con=C('#b3aa9a'), con2=C('#9c9384'), ceil=C('#8f9188'), stone=C('#a9a59c'), jn=C('#8b877f'), rail=C('#e6e4de'), R=rng(23);
    const X0=-101, X1=-57.9, ZN=97, ZS=143, hx0=-85.2, hx1=-67.9, hz0=103.4, hz1=117.3, hole=(x,z,m=0)=>x>hx0-m&&x<hx1+m&&z>hz0-m&&z<hz1+m;
    data.open=(data.open||[]).concat([[[-103,ZN+.3],[-56,ZN+.3],[-56,145],[-103,145]]]);                                                       // walk.js: you can walk and ride here
    slab(X0+1.7,X1-1.7,82.6,ZN,0,4.95,C('#b4513a'));
    for(const [a,b,c,d] of [[X0,X1,ZN,hz0],[X0,hx0,hz0,hz1],[hx1,X1,hz0,hz1],[X0,X1,hz1,ZS]]){ slab(a,b,c,d,0,.05,stone); slab(a+.3,b-.3,c,d,4.95,.3,ceil); }
    slab(hx0,hx1,hz0,hz1,0,.03,C('#6d7a45')); for(const [a,b,c,d] of [[hx0,hx1,hz0-.1,hz0+.1],[hx0,hx1,hz1-.1,hz1+.1],[hx0-.1,hx0+.1,hz0,hz1],[hx1-.1,hx1+.1,hz0,hz1]]) slab(a,b,c,d,0,.18,con);
    for(let z=ZN+2.3;z<ZS;z+=2.3) for(const [a,b] of hole(-76,z)?[[X0,hx0],[hx1,X1]]:[[X0,X1]]) slab(a,b,z,z+.05,.05,.006,jn);
    const nx=8, nz=8, px=k=>X0+.6+(X1-X0-1.2)*k/nx, pz=k=>ZN+.4+(ZS-ZN-.9)*k/nz;
    for(let i=0;i<=nx;i++) for(let j=0;j<=nz;j++){ const x=px(i), z=pz(j); if(hole(x,z,-.8)||(x>-73.6&&x<-66.2&&z<109)) continue; slab(x-.28,x+.28,z-.36,z+.36,0,4.95,con); no.push([x-.5,x+.5,z-.55,z+.55]); }
    for(let j=0;j<=nz;j++){ const z=pz(j); for(const [a,b] of hole(-76,z)?[[X0,hx0],[hx1,X1]]:[[X0,X1]]) slab(a,b,z-.2,z+.2,4.4,.56,con2); }
    for(let i=0;i<=nx*2;i++){ const x=X0+.6+(X1-X0-1.2)*i/(nx*2); for(const [a,b] of hole(x,110)?[[ZN,hz0],[hz1,ZS]]:[[ZN,ZS]]) slab(x-.11,x+.11,a,b,4.6,.36,con2); }
    for(const z of [pz(5)+2.9,pz(7)+2.9]) for(let x=X0+6;x<X1-4;x+=10.9) box(glowS,x,z,2.4,.12,4.86,.07,0,C('#fff6e0'));
    // stairs going up north to the first floor, white railings each side
    { const sx0=-72.6, sx1=-67.4, n=26, z0=109.6; for(let k=0;k<n;k++){ const z=z0-k*.46, y=(k+1)*5/n; slab(sx0,sx1,z-.5,z,y-.1,.1,C('#5f6160')); } for(const x of [sx0+.5,sx1-.5]) { const a=[x,0,z0], b=[x,4.9,z0-n*.46]; for(const o of [0,.18]) tube([a[0]+o,a[1]+.05,a[2]],[b[0]+o,b[1]-.05,b[2]],.13,con2); }
      for(const x of [sx0,sx1]){ for(const q of [.5,.95]) tube([x,q,z0],[x,5+q-.1,z0-n*.46],.035,rail); for(let k=0;k<=n;k+=2) tube([x,k*5/n,z0-k*.46],[x,k*5/n+.95,z0-k*.46],.022,rail); }
      no.push([sx0-.3,sx1+.3,ZN,z0+.3]); }
    // cycle stands: one shape drawn many times in the colours seen in the photos
    const m0=[dg.p.length,dg.n.length,dg.c.length,dg.uv.length]; parkedCycle(0,0,0,C('#ffffff')); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(dg.p.slice(m0[0]),3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(dg.n.slice(m0[1]),3)); g.setAttribute('color',new THREE.Float32BufferAttribute(dg.c.slice(m0[2]),3)); [dg.p.length,dg.n.length,dg.c.length,dg.uv.length]=m0;
    const spots=[]; for(const z of [126.2,131.4]){ for(const [a,b] of [[X0+2.5,-82],[-77.5,X1-2.5]]){ for(let x=a;x<b;x+=.62) if(R()>.16) spots.push([x+R()*.1,z+R()*.2,Math.PI/2+(R()-.5)*.24+(R()<.3?Math.PI:0)]); slab(a,b,z-.66,z-.62,.05,.28,C('#4b3a33')); no.push([a-.3,b+.3,z-.95,z+1.05]); } }
    for(const z of [105,112]) { slab(X0+2.4,X0+2.44,z-3,z+3.2,.05,.28,C('#4b3a33')); for(let q=z-3;q<z+3;q+=.62) spots.push([X0+2.9,q,(R()-.5)*.2]); no.push([X0+1.6,X0+4.1,z-3.3,z+3.3]); }
    const pal=['#c9352b','#22262b','#2f6fb5','#d9a521','#3f8f5a','#6b6f75','#1f8a93','#b8452f'], im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),spots.length), o3=new THREE.Object3D(); spots.forEach((q,k)=>{ o3.position.set(q[0],.05,q[1]); o3.rotation.y=q[2]; o3.updateMatrix(); im.setMatrixAt(k,o3.matrix); im.setColorAt(k,C(pal[R()*pal.length|0])); }); im.castShadow=im.receiveShadow=true; im.computeBoundingSphere(); scene.add(im); DBG.libCycles=spots.length; }
  { const x=-75.2, z=147.4, R=rng(7), st=['#b08f6c','#9d7d5e','#c0a07c']; box(dg,x,z,2.6,2.6,.2,.55,0,C('#6fb4d6')); box(dg,x,z,1.9,1.9,.75,.35,0,C('#6fb4d6')); for(let k=0;k<9;k++) box(dg,x,z,(k===8?1.75:k%2?1.35:1.05)+R()*.12,(k===8?1.75:k%2?1.35:1.05)+R()*.12,1.1+k*.37,.37,R()*.5,C(st[k%3])); DBG.pillar=[x,z]; }
  { const R=rng(11), L=[], blob=(x,y,z,s,col)=>L.push([x,y,z,s,col]), pk=['#c8327a','#b02565','#d65596'], gr=['#3f6b34','#4c7a3b','#35592d'];
    for(let k=0;k<110;k++) blob(-56.9+R()*1.7,.5+k*.105,79.6+R()*4.2,.45+R()*.4,gr[k%3]);                                // creeper up the corner
    const bush=(x,z,rx,rz,y0,h,n)=>{ for(let k=0;k<n;k++){ const a=R()*6.28, d=Math.sqrt(R()), v=R(), f=1.1-v*.55; blob(x+Math.cos(a)*d*rx*f,y0+v*h,z+Math.sin(a)*d*rz*f,k%3?.14+R()*.17:.3+R()*.25,k%3?pk[k%3-1+(k%7?0:1)]:gr[k%3]); } };
    for(const [x,z,h] of [[-82,107,5],[-77,113.5,6.5],[-82.5,114.5,4]]){ tube([x,0,z],[x,h,z],.1,C('#5b4533')); for(let k=0;k<26;k++) blob(x+(R()-.5)*3,h-.6+R()*2,z+(R()-.5)*3,.5+R()*.5,gr[k%3]); } for(let k=0;k<50;k++) blob(-84.4+R()*10.5,.2+R()*.5,104.2+R()*12.3,.25+R()*.3,gr[k%3]);   // courtyard garden
    bush(-55.8,79.2,1.9,3.2,.4,4.2,330); bush(-45.5,84,2.7,2.7,2.2,2.6,300);
    const im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({flatShading:true}),L.length), M=new THREE.Matrix4(), Q=new THREE.Quaternion(), V=new THREE.Vector3(), W=new THREE.Vector3(); L.forEach((b,k)=>{ Q.setFromEuler(new THREE.Euler(R()*6,R()*6,0)); im.setMatrixAt(k,M.compose(V.set(b[0],b[1],b[2]),Q,W.set(b[3],b[3]*.8,b[3]))); im.setColorAt(k,C(b[4])); }); im.castShadow=im.receiveShadow=true; im.computeBoundingSphere(); scene.add(im);
    for(const s of [-.5,.3]) tube([-45.5+s,0,84],[-45.5+s*3,2.8,84+s],.1,C('#5b4533')); markOcc(-45.5,84,3); markOcc(-56,80,3); } }

// ---- Library forecourt (layout measured from a satellite view, details from photos): a dark pool right up against the library's pillars, a narrow
//      channel south from it under a small bridge into a long second pool, a court with four square beds to the east, and steps down to a lawn in the west
{ const pav=C('#c4ab9b'), pav2=C('#b39a8b'), brk=C('#b4513a'), cop=C('#c9c5bc'), blue=C('#6fb4d6'), stl=C('#d5d8dc'), grs=C('#5f8f3d'), soil=C('#5d4632'), R=rng(41);
  oc.fillStyle='#fff'; oc.fillRect(toPx(-131),toPx(143),79*pxPerM,38*pxPerM);
  const slab=(x0,x1,z0,z1,y,h,col)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,col);
  slab(-112.5,-52.6,143.6,169.7,0,.05,pav); slab(-131,-52.6,174.6,179.6,0,.05,pav2); slab(-61.7,-52.6,169.7,174.6,0,.05,pav); slab(-99.9,-94.9,169.7,174.6,0,.05,pav); for(let x=-112;x<-53;x+=3.2) slab(x,x+.05,143.6,169.7,.05,.004,pav2); for(let z=146;z<169;z+=3.2) slab(-112.5,-52.6,z,z+.05,.05,.004,pav2);
  // ---- pools: brick outside, blue tiles inside, granite on top, steel railing; water stops a little below the rim
  const wm=makeWater(0x3f6259); wm.depthWrite=true; nightHooks.push(n=>wm.color.set(0x3f6259).multiplyScalar(1-.6*n));
  const wet=new Geo(), no=data.noWalk||(data.noWalk=[]), Hr=.55;
  const pool=(ring,open=[],rail=1)=>{ fillPoly(wet,[ring],.33,C('#ffffff')); const inside=(x,z)=>pipO(x,z,ring);
    for(let i=0;i<ring.length;i++){ if(open.includes(i)) continue; const a=ring[i], b=ring[(i+1)%ring.length], L=Math.hypot(b[0]-a[0],b[1]-a[1]), an=Math.atan2(b[1]-a[1],b[0]-a[0]), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2; let nx=(b[1]-a[1])/L, nz=-(b[0]-a[0])/L; if(inside(mx+nx*.3,mz+nz*.3)){ nx=-nx; nz=-nz; }
      box(dg,mx+nx*.2,mz+nz*.2,L+.4,.2,0,Hr,an,brk); box(dg,mx+nx*.05,mz+nz*.05,L+.1,.12,0,Hr,an,blue); box(dg,mx+nx*.16,mz+nz*.16,L+.55,.5,Hr,.07,an,cop);
      if(rail){ const P=t=>[a[0]+(b[0]-a[0])*t+nx*.2,a[1]+(b[1]-a[1])*t+nz*.2], n=Math.max(1,Math.round(L/1.9)); for(let k=0;k<=n;k++){ const [x,z]=P(k/n); box(dg,x,z,.05,.05,Hr,.85,0,stl); } const [x,z]=P(.5); for(const y of [.22,.5,.83]) box(dg,x,z,L,.045,Hr+y,.045,an,stl); }
      for(let t=1.5;t<L;t+=4){ const f=t/L; box(glowS,a[0]+(b[0]-a[0])*f-nx*.04,a[1]+(b[1]-a[1])*f-nz*.04,.16,.16,.4,.08,an,C('#f3ead8')); } } };
  pool([[-89.6,140.8],[-61,140.8],[-61,152],[-68.8,152],[-68.8,159.7],[-73.3,159.7],[-73.3,152],[-89.6,152]],[0,4]); pool([[-73.3,162.2],[-68.8,162.2],[-68.8,169.7],[-61.7,169.7],[-61.7,174.6],[-94.9,174.6],[-94.9,169.7],[-73.3,169.7]],[0]);
  pool([[-59.2,140.8],[-53.3,140.8],[-53.3,152],[-59.2,152]],[0]); pool([[-111.5,169.7],[-99.9,169.7],[-99.9,174.6],[-111.5,174.6]]);
  const wat=new THREE.Mesh(wet.build(),wm); wat.receiveShadow=true; scene.add(wat);
  for(const r of [[-90,-60.6,140,152.4],[-73.7,-68.4,152,159.7],[-73.7,-68.4,162.2,170],[-95.3,-61.3,169.3,175],[-59.6,-52.9,140,152.4],[-111.9,-99.5,169.3,175]]) no.push(r);
  // pier from the library into the pool, and the bridge over the channel
  slab(-73.7,-68.8,140.4,148.7,0,.5,brk); slab(-73.85,-68.65,140.4,148.85,.5,.12,cop); for(const x of [-73.7,-68.8]) for(const y of [.85,1.15,1.45]) slab(x-.02,x+.02,143.6,148.7,y,.045,stl); for(const y of [.85,1.15,1.45]) slab(-73.7,-68.8,148.66,148.7,y,.045,stl); for(const x of [-73.7,-71.25,-68.8]) for(const z of [144,146.3,148.68]) box(dg,x,z,.05,.05,.6,.9,0,stl);
  slab(-74,-68.1,159.6,162.3,.42,.2,pav); for(const s of [-1,1]){ const x=-71.05+s*3.3; box(dg,x,160.95,.7,2.7,0,.4,0,pav2); box(dg,x+s*.6,160.95,.6,2.7,0,.2,0,pav2); }
  for(const z of [159.68,162.22]){ slab(-74,-68.1,z-.06,z+.06,.15,.27,blue); for(let k=0;k<8;k++){ const u=k/8, v=(k+1)/8, X=t=>-74+5.9*t, Y=t=>1.15+Math.sin(t*Math.PI)*.45; tube([X(u),Y(u),z],[X(v),Y(v),z],.035,C('#7a4a30')); tube([X(u),.62,z],[X(u),Y(u),z],.022,C('#7a4a30')); } tube([-68.1,.62,z],[-68.1,1.15,z],.022,C('#7a4a30')); }
  // jets
  { const cv=document.createElement('canvas'); cv.width=64; cv.height=256; const g=cv.getContext('2d'); for(let i=0;i<420;i++){ const y=Math.pow(R(),.8)*256, w=3+y/256*24, x=32+(R()-.5)*2*w*(.35+R()*.65); g.fillStyle=`rgba(255,255,255,${.18+R()*.4})`; g.fillRect(x,y,1+R()*2,5+R()*20); } const q=g.createLinearGradient(0,0,0,256); q.addColorStop(0,'rgba(255,255,255,.95)'); q.addColorStop(1,'rgba(255,255,255,.3)'); g.fillStyle=q; g.fillRect(29,4,6,252);
    const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; const P=[],U=[], J=[]; for(let x=-87;x<-75;x+=2.9) J.push([x,149.9,2.5]); for(const x of [-66.6,-63.4]) J.push([x,149.9,2.5]); for(let x=-92.4;x<-63;x+=3.2) J.push([x,172.2,2.9]); for(const x of [-108.6,-105.7,-102.8]) J.push([x,172.2,2.3]); for(const z of [154.5,157.2,165,167.6]) J.push([-71.05,z,1.5]); J.push([-56.2,149.5,2.2]);
    for(const [x,z,h] of J) for(const a of [0,Math.PI/3,2*Math.PI/3]){ const c=Math.cos(a)*h*.16, s=Math.sin(a)*h*.16, A=[x-c,.33,z-s],B=[x+c,.33,z+s],D=[x+c,.33+h,z+s],E=[x-c,.33+h,z-s]; P.push(...A,...B,...D,...A,...D,...E); U.push(0,0,1,0,1,1,0,0,1,1,0,1); }
    const g3=new THREE.BufferGeometry(); g3.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g3.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); const m=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}); const j=new THREE.Mesh(g3,m); j.renderOrder=13; scene.add(j);
    nightHooks.push(n=>{ m.color.setScalar(1-.45*n); }); if(!lessMotion) j.onBeforeRender=()=>{ t.repeat.x=(performance.now()/110|0)%2?-1:1; t.offset.x=t.repeat.x<0?1:0; }; }
  // ---- planted beds: low brick walls with a granite top
  const bed=(x0,x1,z0,z1,n,sz=.7,h=.5)=>{ slab(x0,x1,z0,z1,0,h,brk); slab(x0-.06,x1+.06,z0-.06,z1+.06,h,.08,cop); slab(x0+.3,x1-.3,z0+.3,z1-.3,h+.03,.07,grs); for(let i=0;i<n;i++) bushes.push([x0+.9+R()*(x1-x0-1.8),z0+.9+R()*(z1-z0-1.8),sz+R()*.35,h+.1]); };
  for(const x of [-64.7,-56.2]) for(const z of [156.4,164.6]){ bed(x-1.9,x+1.9,z-1.9,z+1.9,0); tube([x,.5,z],[x,2.9,z],.11,C('#5b4533')); bushes.push([x,z,1.5,3.1]); }
  bed(-80,-76.3,154.4,166.3,6,.8); bed(-89.2,-85.4,153.4,158.6,4,.8); bed(-96,-90.2,146.6,152.4,5,.7); slab(-106.3,-101.4,146,152.6,.05,.03,grs); slab(-112.4,-107.1,162,169,.05,.03,soil); slab(-101.8,-90.4,162.1,169,.05,.03,soil);
  for(let i=0;i<7;i++) bushes.push([-101+R()*10,i%2?163:168.2,.55+R()*.3,.08]); for(let i=0;i<4;i++) bushes.push([-111.6+R()*3.8,i%2?163:168.2,.55+R()*.3,.08]);
  for(let k=0;k<4;k++){ const a=-89.4+k*.45, c=162.1+k*.95, d=168.7-k*.35; slab(a,-84.6,c,d,0,.16*(k+1)-.03,brk); slab(a-.03,-84.6,c-.03,d+.03,.16*(k+1)-.03,.03,cop); }                  // the steps in the middle of the plaza
  // ---- library entrance: wide landing, steps and the path to the plaza
  slab(-106.2,-91.2,143.7,145.4,0,.45,cop); slab(-106.2,-91.2,145.4,145.9,0,.3,cop); slab(-106.2,-91.2,145.9,146.4,0,.15,cop); slab(-101,-96.5,146.4,153.2,.05,.03,cop);
  // ---- steel pergolas with slatted roofs over the sitting areas
  const perg=(cx,cz,w,d)=>{ const H=3.1, g=C('#7b8187'); for(const a of [-w/2,0,w/2]) for(const b of [-d/2,d/2]) box(dg,cx+a,cz+b,.13,.13,0,H,0,g); for(const b of [-d/2,d/2]) box(dg,cx,cz+b,w+.6,.12,H,.18,0,g); for(const a of [-w/2,0,w/2]) box(dg,cx+a,cz,.12,d+.6,H,.16,0,g); for(let b=-d/2-.3;b<=d/2+.3;b+=.32) box(dg,cx,cz+b,w+.8,.1,H+.2,.06,0,g); for(const b of [-d/2,d/2]) box(glowS,cx,cz+b,w,.05,H-.05,.05,0,C('#fff1d6')); for(let i=0;i<5;i++) bushes.push([cx+(R()-.5)*w*.9,cz+(i%2?-1:1)*d/2,.6+R()*.3,H+.25]); };
  perg(-96.1,165.5,10.6,5.6); perg(-109.7,165.5,4.6,5.6);
  // ---- west: broad steps going down from the south and west edges to a small square lawn, with grass pavers on the treads
  { const X0=-130.2,X1=-112.6,Z0=156.8,Z1=174.9,W=1.55, tr=C('#a3a98a'); slab(X0,X1,Z0,Z1,0,.24,C('#8d9a63'));
    for(let j=0;j<4;j++){ const h=.24+.27*(4-j), xa=X0+W*j, zb=Z1-W*j; slab(X0+W*j,X0+W*(j+1),Z0+.5,zb,0,h,brk); slab(xa,X1,zb-W,zb,0,h,brk); slab(xa+.35,xa+W-.3,Z0+.5,zb-.3,h,.03,tr); slab(xa+.35,X1,zb-W+.3,zb-.3,h,.03,tr); slab(xa+W-.3,xa+W,Z0+.5,zb-W+.3,h,.06,cop); slab(xa+W-.3,X1,zb-W,zb-W+.3,h,.06,cop); }
    slab(X0,X1+5.2,Z0-.3,Z0+.5,0,1.25,brk); slab(X0-.1,X1+5.3,Z0-.4,Z0+.6,1.25,.1,cop); slab(X0-.3,X0,Z0,Z1+.3,0,1.5,brk); slab(X0-.4,X0+.1,Z0,Z1+.4,1.5,.1,cop); slab(X0,X1,Z1,Z1+.3,0,1.5,brk); slab(X0,X1,Z1-.1,Z1+.4,1.5,.1,cop);
    slab(-122.6,-114.2,160.7,168.4,.24,.04,cop); slab(-121.4,-114.6,161.3,167.8,.28,.03,grs); }
  for(const [x,z] of [[-104,189],[-74,189],[-132.4,166],[-54,180],[-112,148],[-60,154.5],[-82.5,160.5],[-92.4,160],[-92,214],[-70,223],[-104,240],[-64,246]]) xLamps.push([x,z,0,1,1]);
  markOcc(-87,167,0); for(let x=-129;x<=-54;x+=5) for(let z=147;z<=178;z+=5) markOcc(x,z,3.2); }
