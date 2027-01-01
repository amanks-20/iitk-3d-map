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
//      the stacked-stone pillar in front, and the bougainvillea and creeper at the north-east corner
for(const o of decos){ if(o.cust!=='library') continue; const r=o.rings[0], cx=r.reduce((s,p)=>s+p[0],0)/r.length, cz=r.reduce((s,p)=>s+p[1],0)/r.length, cc=C('#8d887d'), c2=C('#a39d90');
  const fin=(x,z,an,w0,w1,d0,d1,y,h,lean,col)=>{ const ux=Math.cos(an),uz=Math.sin(an), P=(s,t,top)=>{ const w=(top?w1:w0)/2*s, d=(top?d1:d0)/2*t-(top?lean:0); return [x+ux*d-uz*w,y+(top?h:0),z+uz*d+ux*w]; };
    const A=[P(-1,-1,0),P(1,-1,0),P(1,1,0),P(-1,1,0)], B=[P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)]; const q=(a,b,c,d)=>{ dg.tri(...a,...b,...c,col); dg.tri(...a,...c,...d,col); dg.tri(...a,...c,...b,col); dg.tri(...a,...d,...c,col); }; for(let i=0;i<4;i++) q(A[i],A[(i+1)%4],B[(i+1)%4],B[i]); q(B[0],B[1],B[2],B[3]); };
  for(const [x,z,h] of [[-74.5,131,7.6],[-81.3,95.4,6.2]]){ for(let k=0;k<8;k++){ const a=Math.PI/8+k*Math.PI/4; fin(x+Math.cos(a)*4.1,z+Math.sin(a)*4.1,a,2.9,1.5,2.5,1.4,15.2,h-(k===3?1.2:0),.95,k%2?cc:C('#827d73')); } box(dg,x,z,5,5,15.2,h*.35,0,C('#5d5a54')); if(z<100) put(new THREE.CylinderGeometry(2.5,2.5,3.2,18),x,15.2+h*.35+1.6,z,C('#2f8fd0')); }   // the blue water tank inside the north crown (DSLR photo)
  box(dg,-81.3,87.4,5.2,4.4,15.25,1.5,0,C('#cfcabd')); box(dg,-81.3,87.4,5.5,4.7,16.75,.16,0,C('#dcd8cc'));                               // pale box on the roof next to the north crown (seen from above)
  for(const u of [-17,-12.6,12.6,17]) for(const v of [-23,-17.5,17.5,23]) for(const s of [-1,1]) fin(cx+u+s*.75,cz+v,s>0?0:Math.PI,1.3,.9,.7,.35,15.25,1.9,.15,c2);
  // under the library (from photos): stone-slab floor, rows of concrete pillars, ceiling beams, cycle stands, the garden in the open courtyard and the wide stairs up to the first floor.
  // The brick ground floor is at the north end only; how far back it goes is an estimate.
  { const no=data.noWalk||(data.noWalk=[]), slab=(x0,x1,z0,z1,y,h,col)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,col), con=C('#c4b397'), con2=C('#b09e82'), ceil=C('#9a9a8c'), stone=C('#c0b39d'), jn=C('#8b8273'), rail=C('#e6e4de'), R=rng(23);
    const X0=-101, X1=-57.9, ZN=102.6, ZS=143, hx0=-85.2, hx1=-67.9, hz0=103.4, hz1=117.3, hole=(x,z,m=0)=>x>hx0-m&&x<hx1+m&&z>hz0-m&&z<hz1+m;
    data.open=(data.open||[]).concat([[[-103,ZN+.3],[-56,ZN+.3],[-56,145],[-103,145]]]);                                                       // walk.js: you can walk and ride here
    slab(X0+1.7,X1-1.7,82.6,ZN,0,4.95,C('#b4513a'));
    for(const [a,b,c,d] of [[X0,X1,ZN,hz0],[X0,hx0,hz0,hz1],[hx1,X1,hz0,hz1],[X0,X1,hz1,ZS]]){ slab(a,b,c,d,0,.05,stone); for(const [u,v] of d===hz0?[[a+.3,-73.2],[-68.7,b-.3]]:[[a+.3,b-.3]]) slab(u,v,c,d,4.95,.3,ceil); }
    slab(hx0,hx1,hz0,hz1,0,.03,C('#6d7a45')); for(const [a,b,c,d] of [[hx0,hx1,hz0-.1,hz0+.1],[hx0,hx1,hz1-.1,hz1+.1],[hx0-.1,hx0+.1,hz0,hz1],[hx1-.1,hx1+.1,hz0,hz1]]) slab(a,b,c,d,0,.18,con);
    for(let z=ZN+2.3;z<ZS;z+=2.3) for(const [a,b] of hole(-76,z)?[[X0,hx0],[hx1,X1]]:[[X0,X1]]) slab(a,b,z,z+.05,.05,.006,jn);
    const nx=8, nz=7, px=k=>Math.max(X0+.6,Math.min(X1-.6,X0+5.46*k)), pz=k=>ZN+.4+(ZS-ZN-.9)*k/nz;
    for(let i=0;i<=nx;i++) for(let j=0;j<=nz;j++){ const x=px(i), z=pz(j); if(hole(x,z,.5)||(x>-74&&x<-67.9&&z<118)) continue; slab(x-.28,x+.28,z-.36,z+.36,0,4.95,con); no.push([x-.5,x+.5,z-.55,z+.55]); }
    for(let j=0;j<=nz;j++){ const z=pz(j); for(const [a,b] of hole(-76,z)?[[X0,hx0],[hx1,X1]]:j?[[X0,X1]]:[[X0,-73.2],[-68.7,X1]]) slab(a,b,z-.2,z+.2,4.4,.56,con2); }
    for(let i=0;i<=nx*2;i++){ const x=X0+.6+(X1-X0-1.2)*i/(nx*2); for(const [a,b] of hole(x,110)?[[ZN,hz0],[hz1,ZS]]:[[ZN,110.8],[114,ZS]]) slab(x-.11,x+.11,a,b,4.6,.36,con2); }
    for(const z of [pz(4)+2.9,pz(6)+2.9]) for(let x=X0+6;x<X1-4;x+=10.9) box(glowS,x,z,2.4,.12,4.86,.07,0,C('#fff6e0'));
    // the main entrance (from photos): two flights of dark steps in line with the stone pillar, white bar railings, a lit concrete roof, and the grey marble doorway at the top. The ground here is higher in real life; this map is flat, so the lower flight has more steps than the photos show, to reach the level walkway
    { data.decks=data.decks||[]; const cx=-70.95, a=cx-2.4, b=cx+2.4, M=SKY, T=M+.9, T0=1.95, NS=16, rs=M/NS, zs=114.76+NS*.32, zf=104.6, zd=103, mar=C('#dddbd3'), mar2=C('#cbc9c1'), stp=C('#3c4143'), nose=C('#8d938f'), alu=C('#cfd3d6'), fl=C('#7d837f');
      for(let k=0;k<NS;k++){ const z=zs-k*.32; slab(a,b,Math.max(114.7,z-.66),z,k*rs,rs,stp); slab(a,b,z-.05,z+.03,(k+1)*rs-.03,.034,nose); } slab(a,b,110.9,114.77,M-.35,.33,stp); slab(a,b,110.9,114.77,M-.02,.025,fl);
      slab(a,b,zd,111,0,M-.02,stp); for(let k=0;k<6;k++){ const z=110.9-k*.32; slab(a,b,zd,z,M+k*.15,.15,stp); slab(a,b,z-.05,z+.03,M+(k+1)*.15-.03,.034,nose); } slab(a,b,zd,109.3,T-.02,.025,fl);
      for(const x of [a-.05,b+.05]){ const Y=z=>z>114.8?Math.max(0,(zs+.1-z)/(zs+.1-114.8)*M):z>110.9?M:z>109?M+(110.9-z)/1.9*(T-M):T; for(const [u,v] of [[zs+.1,114.8],[114.8,113.95],[110.9,109],[109,zf+.1]]) tube([x,Y(u)+.98,u],[x,Y(v)+.98,v],.032,C('#8f9498')); for(let z=zs+.05,k=0;z>zf+.1;z-=.17,k++) if(z>113.9||z<110.9) slab(x-.014,x+.014,z-.014,z+.014,Y(z)+(k%3?.14:.02),k%3?.82:.95,rail); }
      for(const x of [cx-2.73,cx+2.73]){ for(const z of [114.3,108.6]) slab(x-.25,x+.25,z-.4,z+.4,0,T+3.15,con); slab(x-.16,x+.16,hz0,hz1,T+2.9,.6,con2); } for(const z of [117,114.3,111.45,108.6,105.8]) slab(cx-2.7,cx+2.7,z-.14,z+.14,T+3.05,.45,con2); slab(cx-2.9,cx+2.9,hz0,hz1,T+3.47,.16,ceil);
      for(const z of [112.9,107.2]) for(const q of [-1,1]) box(glowS,cx+q*.95,z,1.3,.09,T+3.38,.07,0,C('#fff6e0'));
      // the raised walkway meets the stairs at the middle landing (from photos and the OpenStreetMap footpath), on one level all the way
      { const wc=C('#aaa496'), cope=C('#bdb7a9'), dk=C('#aaa59b'), zc=112.42, solid=(A,B,ya,yb,o0,o1,lo,hi,col)=>{ const L=Math.hypot(B[0]-A[0],B[1]-A[1]), nx=-(B[1]-A[1])/L, nz=(B[0]-A[0])/L, P=(Q,y,o,h)=>[Q[0]+nx*o,Math.max(0,y+h),Q[1]+nz*o], v=[P(A,ya,o0,lo),P(B,yb,o0,lo),P(B,yb,o1,lo),P(A,ya,o1,lo),P(A,ya,o0,hi),P(B,yb,o0,hi),P(B,yb,o1,hi),P(A,ya,o1,hi)], m=v.reduce((s,p)=>s.map((q,i)=>q+p[i]/8),[0,0,0]);
          for(const f of [[4,5,6,7],[0,1,2,3],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]]){ const [p,q,r,t]=f.map(i=>v[i]), e=[0,1,2].map(i=>q[i]-p[i]), g=[0,1,2].map(i=>r[i]-p[i]), n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]], out=n.reduce((s,c,i)=>s+c*(p[i]+r[i]-2*m[i]),0)>0; if(out) q3(p,q,r,t,col); else q3(p,t,r,q,col); } };
        for(const [A,B,ya,yb] of [[[-118,111.3],[-101.4,zc],M,M],[[-40,110.3],[-57.5,zc],M,M],[[-205.34,178.4],[-205.3,182.4],M,4.2]]){ const up=yb>ya; solid(A,B,ya,yb,-1.5,1.5,-.35,up?-.14:0,dk); if(up) for(let k=0;k<10;k++) box(dg,A[0],A[1]+.2+k*.4,2.9,.4,ya+k*.16-.05,.21,0,dk);   // steps up to the lecture halls: their place is an estimate
          for(const o of [-1.45,1.45]){ solid(A,B,ya,yb,o-.09,o+.09,-.35,.95,wc); solid(A,B,ya,yb,o-.17,o+.17,.95,1.05,cope); } data.decks.push([...A,...B,ya,yb,2.3]); if(!up) walkUnder([A,B],M); }
        for(const [u,v] of [[-101.4,a],[b,-57.5]]){ slab(u,v,zc-1.5,zc+1.5,M-.35,.34,dk); walkUnder([[u,zc],[v,zc]],M,false); slab(u,v,zc-1.5,zc+1.5,M-.02,.025,fl); for(const [z,u1,v1] of u<-90?[[zc-1.47,u,v],[zc+1.47,u,-83.9],[zc+1.47,-82.7,-75.3],[zc+1.47,-74.1,v]]:[[zc-1.47,u,v],[zc+1.47,u,v]]){ tube([u1,M+.98,z],[v1,M+.98,z],.032,C('#8f9498')); let k=0; for(let x=u1+.1;x<v1;x+=.2) slab(x-.014,x+.014,z-.014,z+.014,M+(k%3?.14:.02),k++%3?.82:.95,rail); } data.decks.push([u-.2,zc,v+.2,zc,M,M,2.3]); } }
      // the two open staircases in the courtyard (from photos): half flights that turn back on themselves between thin concrete columns, with white bar railings, from the raised walkway up to both upper floors.
      // One stands beside the main steps and one against the west wing. The flights are sized to fit this map's courtyard, which is a little smaller than the real one
      for(const xe of [-74.05,-82.65]){ const W=1.15, zn=113.92, zs=116.3, N=8, up=[M,3.95,5.3,6.55,7.8,9.05,10.3], lane=k=>xe-W/2-(k%2?W+.1:0), tr=C('#a8a398'), bar=C('#dedbd2'), x1=xe+.02, x0=xe-2*W-.12;
        const fence=(A,B,ya,yb)=>{ const L=Math.hypot(B[0]-A[0],B[1]-A[1]), n=Math.max(2,Math.round(L/.17)); tube([A[0],ya+.98,A[1]],[B[0],yb+.98,B[1]],.028,bar); for(let i=0;i<=n;i++){ const t=i/n, x=A[0]+(B[0]-A[0])*t, z=A[1]+(B[1]-A[1])*t, y=ya+(yb-ya)*t; slab(x-.013,x+.013,z-.013,z+.013,y+(i%3?.16:-.1),i%3?.8:1.06,bar); } };
        for(let k=0;k<6;k++){ const x=lane(k), y0=up[k], y1=up[k+1], S=k%2===0, za=S?zn:zs, zb=S?zs:zn, d=(zb-za)/N, h=(y1-y0)/N; for(let i=0;i<N;i++){ const a=za+d*i, b=za+d*(i+1); slab(x-W/2,x+W/2,Math.min(a,b)-.03,Math.max(a,b)+.03,y0+h*(i+1)-.1,.1,tr); slab(x-.16,x+.16,Math.min(a,b),Math.max(a,b),y0+h*(i+1)-.34,.25,con2); }
          for(const s of [-1,1]) fence([x+s*(W/2-.03),za],[x+s*(W/2-.03),zb],y0,y1); data.decks.push([x,za,x,zb,y0,y1,W]); if(!k) data.decks.push([x,112.42,x,zn+.2,M,M,W]);
          const e0=S?zs:zn-1.05, e1=S?117.3:zn; slab(x0,x1,e0,e1,y1-.24,.24,con2); data.decks.push([x0+.1,(e0+e1)/2,x1-.1,(e0+e1)/2,y1,y1,e1-e0]); const ez=S?e1-.04:e0+.04; fence([x0+.04,ez],[x1-.04,ez],y1,y1); for(const q of [x0+.04,x1-.04]) fence([q,e0],[q,e1],y1,y1); if(k===5) fence([lane(0)-W/2,zn],[lane(0)+W/2,zn],y1,y1); }
        for(const x of [x0-.12,x1+.12]) for(const z of [zn+.25,117.1]) slab(x-.11,x+.11,z-.15,z+.15,0,11.6,con); for(const z of [zn+.25,117.1]) slab(x0-.2,x1+.2,z-.12,z+.12,11.35,.3,con2); no.push([x0-.2,x1+.2,zn+.1,117.3]); (DBG.libStairs||(DBG.libStairs=[])).push([xe,zn]); }
      // north wall of the courtyard: concrete base, brick, and tall windows each side of the doorway
      slab(hx0,hx1+7,ZN,ZN+.22,0,T0+.9,con2); for(const x of [-82,-78.6,-75.2,-66.7,-63.3]){ slab(x-.6,x-.5,ZN,ZN+.35,T0+.9,2.1,con); slab(x+.5,x+.6,ZN,ZN+.35,T0+.9,2.1,con); box(glowW,x,ZN+.12,1,.12,T0+.95,1.95,0,C('#232b30')); for(const q of [-.02]) slab(x+q,x+q+.04,ZN+.18,ZN+.22,T0+.95,1.95,C('#1d2225')); slab(x-.5,x+.5,ZN+.18,ZN+.22,T0+2.3,.04,C('#1d2225')); }
      // the marble frame: straight outside, inside it narrows towards the doors
      const H=3.05, W=1.98, wi=1.7, wb=1.46, hi=2.7, hb=2.32; for(const q of [-1,1]){ slab(Math.min(cx+q*W,cx+q*wi),Math.max(cx+q*W,cx+q*wi),zd-.1,zf,T,H,mar); const A=[cx+q*wi,T,zf],B=[cx+q*wb,T,zd],D=[cx+q*wb,T+hb,zd],E=[cx+q*wi,T+hi,zf]; if(q<0) q3(A,B,D,E,mar2); else q3(B,A,E,D,mar2); }
      slab(cx-W,cx+W,zd-.1,zf,T+hi,H-hi,mar); q3([cx-wi,T+hi,zf],[cx-wb,T+hb,zd],[cx+wb,T+hb,zd],[cx+wi,T+hi,zf],C('#f0eff6'));
      plane(cx,T+(hi+H)/2,zf+.03,0,3.9,.33,txt(['PK KELKAR LIBRARY'],'#bdbbb4','#26231f','800 88px Outfit,Arial,sans-serif',1180,100),1);
      // aluminium doors and glass, the book-return machine on the right, little flags on the side glass
      box(glowW,cx,zd+.02,wb*2,.06,T,hb,0,C('#2a3538')); const X=[-wb,-.86,-.01,.01,.84,wb]; for(const t of X) slab(cx+t-.04,cx+t+.04,zd,zd+.12,T,hb,alu); for(const y of [0,1.05,hb-.07]) slab(cx-wb,cx+wb,zd,zd+.11,T+y,.075,alu);
      for(const t of [-.1,.1]) slab(cx+t-.03,cx+t+.03,zd+.12,zd+.19,T+.98,.24,alu); slab(cx+.88,cx+wb-.04,zd+.04,zd+.1,T+.72,.68,C('#15171a')); plane(cx+1.06,T+1.1,zd+.115,0,.26,.2,txt([' '],'#c9574a','#fff','10px Arial',64,48));
      const flg=tex((g,w,h)=>{ g.clearRect(0,0,w,h); for(const q of [-1,1]){ g.save(); g.translate(w/2,h*.92); g.rotate(q*.5); g.fillStyle='#d8d8d8'; g.fillRect(-2,-h*.86,4,h*.86); ['#f08a2c','#f6f4ee','#2f8a44'].forEach((c,i)=>{ g.fillStyle=c; g.fillRect(q<0?-w*.34:0,-h*.86+i*h*.13,w*.34,h*.13+1); }); g.strokeStyle='#27418f'; g.lineWidth=2; g.beginPath(); g.arc(q*w*.17,-h*.665,h*.045,0,7); g.stroke(); g.restore(); } },160,128);
      for(const t of [-1.16,1.16]) plane(cx+t,T+1.75,zd+.1,0,.46,.37,flg);
      const sg=(l,bg,fg,f,w,h)=>txt(l,bg,fg,f,w,h), cam=sg(['CCTV'],'#e9b41c','#2a2410','800 52px Arial',160,200), bd=sg(['RAGGING IS A','CRIMINAL','OFFENCE'],'#24346f','#f4efe4','800 34px Arial',300,420), sl=Math.atan2(wi-wb,zf-zd);
      for(const q of [-1,1]) plane(cx+q*(W+wi)/2,T+2.3,zf+.03,0,.2,.26,cam); plane(cx-(wi+wb)/2+.03,T+1.35,(zf+zd)/2+.1,Math.PI/2-sl,.55,.8,bd);
      // green mat and the white lines in the floor
      slab(cx-1.75,cx+1.75,zf-.7,107,T+.005,.02,C('#2f7f4d')); for(let t=-1.3;t<=1.31;t+=.29) slab(cx+t-.02,cx+t+.02,zd+.1,zf-.7,T+.005,.006,C('#d9d8d2'));
      slab(-75.2,-65.6,117.25,126,.05,.07,stone); for(let z=119.4;z<126;z+=2.3) slab(-75.2,-65.6,z,z+.05,.12,.004,jn);
      no.push([a-.6,b+.6,ZN,zs+.2]); (data.decks||(data.decks=[])).push([cx,zs+.15,cx,114.8,0,M,4.4],[cx,114.8,cx,110.9,M,M,5],[cx,110.9,cx,109,M,T,4.4],[cx,109,cx,104.8,T,T,4.4],[cx,104.8,cx,103.7,T,T,2.6]); DBG.libDoor=[cx,T,zd]; }
    // cycle stands: one shape drawn many times in the colours seen in the photos
    const m0=[dg.p.length,dg.n.length,dg.c.length,dg.uv.length]; parkedCycle(0,0,0,C('#ffffff')); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(dg.p.slice(m0[0]),3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(dg.n.slice(m0[1]),3)); g.setAttribute('color',new THREE.Float32BufferAttribute(dg.c.slice(m0[2]),3)); [dg.p.length,dg.n.length,dg.c.length,dg.uv.length]=m0;
    const spots=[], full=[]; for(const z of [121.9,123.8,127.5,129.4,133.2,135.1]){ for(const [a,b] of [[X0+2.5,-74.6],[-67.3,X1-2.5]]){ for(let x=a;x<b;x+=.7) if(R()>.14) spots.push([x+R()*.1,z+R()*.2,Math.PI/2+(R()-.5)*.24+(R()<.3?Math.PI:0)]); slab(a,b,z-.66,z-.62,.05,.28,C('#4b3a33')); const q=[a-.3,b+.3,z-.95,z+1.05]; full.push([q,...q]); no.push(q); } }
    for(const z of [105]) { slab(X0+2.4,X0+2.44,z-3,z+3.2,.05,.28,C('#4b3a33')); for(let q=z-3;q<z+3;q+=.62) spots.push([X0+2.9,q,(R()-.5)*.2]); no.push([X0+1.6,X0+4.1,z-3.3,z+3.3]); }
    for(let i=spots.length-1;i>0;i--){ const j=R()*(i+1)|0; [spots[i],spots[j]]=[spots[j],spots[i]]; }
    const pal=['#c9352b','#22262b','#2f6fb5','#d9a521','#3f8f5a','#6b6f75','#1f8a93','#b8452f'], im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),spots.length), o3=new THREE.Object3D(); spots.forEach((q,k)=>{ o3.position.set(q[0],.05,q[1]); o3.rotation.y=q[2]; o3.updateMatrix(); im.setMatrixAt(k,o3.matrix); im.setColorAt(k,C(pal[R()*pal.length|0])); }); im.castShadow=im.receiveShadow=true; im.computeBoundingSphere(); scene.add(im); DBG.libCycles=im;
    // the stands fill from 8 in the morning, stay full till 5 or 6, then thin out to about half, and are empty after midnight (as the students know it; the exact numbers are a guess)
    byClock(im,[[0,0],[7.5,0],[8,.15],[9,.75],[10,1],[17,1],[18.5,.7],[20,.5],[22.5,.4],[24,0]],f=>{ for(const [q,a,b,c,d] of full){ q[2]=f>.08?c:c+.28; q[3]=f>.08?d:c+.34; } }); }
  // the stacked sandstone pillar (from photos): rough blocks in uneven layers with deep joints, and a wide jagged top. It stands on the pier, in line with the bridge; its height is worked out from photos
  { const x=-71.05, z=145.9, R=rng(7), P=[], K=[], col=['#b0916f','#a08263','#bb9f7d','#927558','#b39776'].map(C);
    const stone=(cx,cz,w,d,y,h,an,f=1,j=.07)=>{ const c=Math.cos(an), s=Math.sin(an), v=[]; for(const t of [0,1]) for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ const q=t?f:1, u=a*w/2*q+(R()-.5)*j*2, o=b*d/2*q+(R()-.5)*j*2; v.push([cx+u*c-o*s,y+t*h+(R()-.5)*j,cz+u*s+o*c]); }
      const k=col[R()*col.length|0].clone().multiplyScalar(.86+R()*.28); for(const [a,b,m,n] of [[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0],[4,7,6,5],[0,1,2,3]]) for(const g of [a,b,m,a,m,n]){ P.push(...v[g]); K.push(k.r,k.g,k.b); } };
    let y=.6; const layer=(h,r)=>{ for(const a of [-1,0,1]) for(const b of [-1,0,1]){ if(!a&&!b) continue; const e=r*.64+(R()-.5)*.14; stone(x+a*e,z+b*e,r*.7,r*.7,y+R()*.04,h*(.84+R()*.16),(R()-.5)*.16); } y+=h; }, neck=(h,r)=>{ stone(x,z,r*2,r*2,y-.06,h+.12,R()*.3,1,.05); y+=h; };
    stone(x,z,1,1,.6,3.6,.05,1,.04);
    layer(.42,.78); neck(.1,.58); layer(.5,.72); neck(.12,.56); layer(.38,.78); neck(.1,.58); layer(.46,.72); neck(.06,.6); layer(.36,.7); neck(.06,.58); layer(.36,.7); neck(.16,.52); layer(.4,.74); neck(.1,.56);
    for(let k=0;k<12;k++){ const a=k*Math.PI/6, e=.62+R()*.08; stone(x+Math.cos(a)*e*.82,z+Math.sin(a)*e*.82,.5,.42,y-.02,.3,a,1.15,.05); stone(x+Math.cos(a)*(e+.08),z+Math.sin(a)*(e+.08),.62,.46,y+.22+R()*.06,.42+R()*.14,a,1.16); } stone(x,z,1.3,1.3,y,.66,.2);
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(K,3)); g.computeVertexNormals(); const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})); m.castShadow=m.receiveShadow=true; scene.add(m);
    box(dg,x,z,2.3,2.3,.6,.04,0,C('#5d4632')); DBG.pillar=[x,z,y+.7]; }
  { const R=rng(11), L=[], blob=(x,y,z,s,col)=>L.push([x,y,z,s,col]), pk=['#c8327a','#b02565','#d65596'], gr=['#3f6b34','#4c7a3b','#35592d'];
    for(let k=0;k<110;k++) blob(-56.9+R()*1.7,.5+k*.105,79.6+R()*4.2,.45+R()*.4,gr[k%3]);                                // creeper up the corner
    const bush=(x,z,rx,rz,y0,h,n)=>{ for(let k=0;k<n;k++){ const a=R()*6.28, d=Math.sqrt(R()), v=R(), f=1.1-v*.55; blob(x+Math.cos(a)*d*rx*f,y0+v*h,z+Math.sin(a)*d*rz*f,k%3?.14+R()*.17:.3+R()*.25,k%3?pk[k%3-1+(k%7?0:1)]:gr[k%3]); } };
    for(const [x,z,h] of [[-82,107,5],[-79.5,115.9,6.5],[-78.4,105.4,4]]){ tube([x,0,z],[x,h,z],.1,C('#5b4533')); for(let k=0;k<26;k++) blob(x+(R()-.5)*3,h-.6+R()*2,z+(R()-.5)*3,.5+R()*.5,gr[k%3]); } for(let k=0;k<50;k++) blob(-84.4+R()*10.5,.2+R()*.5,104.2+R()*12.3,.25+R()*.3,gr[k%3]);   // courtyard garden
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
  slab(-73.7,-68.8,140.4,148.7,0,.5,blue); slab(-73.8,-68.7,140.4,148.8,.5,.1,C('#a39b98')); for(let z=142;z<148.6;z+=1.6) slab(-73.8,-68.7,z,z+.03,.6,.004,C('#857d7a')); for(let x=-72.6;x<-69;x+=1.3) slab(x,x+.03,140.4,148.8,.6,.004,C('#857d7a'));
  slab(-73.4,-69.5,139.6,140.4,0,.2,cop); slab(-73.4,-69.5,140,140.4,.2,.2,cop); (data.decks||(data.decks=[])).push([-71.45,139.5,-71.45,140.6,0,.6,3.6],[-71.5,140.6,-71.5,144.2,.6,.6,3.7],[-72.95,144,-72.95,148.3,.6,.6,.9],[-69.3,143.8,-69.3,148.3,.6,.6,.7],[-71.25,147.6,-71.25,148.2,.6,.6,4.3]);   // two steps up from the library floor; you can walk round the pillar
  for(const x of [-95.5,-90.1,-84.6,-79.2,-73.8,-68.4,-63]) if(x>-89.6) slab(x-.45,x+.45,143,144.5,0,.58,blue);                                                                            // blue tiled feet of the library's front pillars for(const x of [-73.7,-68.8]) for(const y of [.85,1.15,1.45]) slab(x-.02,x+.02,143.6,148.7,y,.045,stl); for(const y of [.85,1.15,1.45]) slab(-73.7,-68.8,148.66,148.7,y,.045,stl); for(const x of [-73.7,-71.25,-68.8]) for(const z of [144,146.3,148.68]) box(dg,x,z,.05,.05,.6,.9,0,stl);
  slab(-74,-68.1,159.6,162.3,.42,.2,pav); for(const s of [-1,1]){ const x=-71.05+s*3.3; box(dg,x,160.95,.7,2.7,0,.4,0,pav2); box(dg,x+s*.6,160.95,.6,2.7,0,.2,0,pav2); }
  for(const z of [159.68,162.22]){ slab(-74,-68.1,z-.06,z+.06,.15,.27,blue); for(let k=0;k<8;k++){ const u=k/8, v=(k+1)/8, X=t=>-74+5.9*t, Y=t=>1.15+Math.sin(t*Math.PI)*.45; tube([X(u),Y(u),z],[X(v),Y(v),z],.035,C('#7a4a30')); tube([X(u),.62,z],[X(u),Y(u),z],.022,C('#7a4a30')); } tube([-68.1,.62,z],[-68.1,1.15,z],.022,C('#7a4a30')); }
  // jets
  { for(let i=0;i<420*6;i++) R(); const J=[]; for(let x=-87;x<-75;x+=2.9) J.push([x,149.9,2.5]); for(const x of [-66.6,-63.4]) J.push([x,149.9,2.5]); for(let x=-92.4;x<-63;x+=3.2) J.push([x,172.2,2.9]); for(const x of [-108.6,-105.7,-102.8]) J.push([x,172.2,2.3]); for(const z of [154.5,157.2,165,167.6]) J.push([-71.05,z,1.5]); J.push([-56.2,149.5,2.2]);
    for(const [x,z,h] of J) spouts.push({x,z,y:.33,w:.3,h,r:h*.3}); }   // the water itself: landmarks/fountains.js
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
