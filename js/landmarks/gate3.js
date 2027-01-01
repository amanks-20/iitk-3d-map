// Academic Area Gate 3, the brick wall beside it and the outside of BSBE, from Aman's photos. The wall is only where photos or the satellite view show it: along the main road, the south part of
// 6th Avenue and the first 45 m of 4th Avenue. Its line follows the mapped footpath, and heights are judged from photos, not measured.
{ const red=C('#bd5544'), foot=C('#9c8f80'), plaster=C('#d8d0bd'), iron=C('#2a2422'), blue=C('#1f4f86'), white=C('#eef0f0'), kerb=C('#cfcabf'), slab=C('#b0604f'), W=(...p)=>(data.walls||(data.walls=[])).push(p);
  // --- wall: full brick panels, every third one low with iron bars on top; plastered on the inside; open where a path crosses
  const crossing=(a,b)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L; return data.roads.some(r=>{ const sp=ROAD[r.t]; if(!sp||r.lv) return false; const p=r.p; for(let i=0;i+3<p.length;i+=2){ const dx=p[i+2]-p[i], dz=p[i+3]-p[i+1], l=Math.hypot(dx,dz), cr=ux*dz-uz*dx; if(!l||Math.abs(cr)/l<.4) continue;
    const wx=p[i]-a[0], wz=p[i+1]-a[1], t=(wx*dz-wz*dx)/cr, s=(wx*uz-wz*ux)/cr, m=(r.w||sp[0])/2+.6; if(t>-m&&t<L+m&&s>-.02&&s<1.02) return true; } return false; }); };
  const wall=(pts,side)=>{ let k=0, run=[]; const end=()=>{ if(run.length>1) W(...run); run=[]; };
    for(let i=0;i+1<pts.length;i++){ const A=pts[i],B=pts[i+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(L/4.6)),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,ang=Math.atan2(uz,ux),s=L/n,nx=-uz*side,nz=ux*side;
      for(let j=0;j<n;j++,k++){ const a=[A[0]+ux*s*j,A[1]+uz*s*j], b=[a[0]+ux*s,a[1]+uz*s], x=(a[0]+b[0])/2, z=(a[1]+b[1])/2; if(crossing(a,b)||bInfo.some(q=>Math.abs(q.cx-x)<90&&Math.abs(q.cz-z)<90&&pip(x,z,q.outer))){ end(); continue; }
        const low=k%3===2, h=low?1.3:1.95, w=s-.34; box(dg,x,z,s,.42,0,.3,ang,foot); box(dg,x,z,w,.24,.3,h-.3,ang,red); box(dg,x+nx*.14,z+nz*.14,w,.05,.3,h-.3,ang,plaster); box(dg,x,z,w,.3,h,.07,ang,kerb);
        for(const q of [-1,1]) box(dg,x+ux*q*(w/2+.06),z+uz*q*(w/2+.06),.07,.07,0,1.95,ang,foot);
        if(low){ for(const y of [1.5,1.9]) box(dg,x,z,w,.04,y,.04,ang,iron); for(let c=0;c<=w;c+=.3) box(dg,x+ux*(c-w/2),z+uz*(c-w/2),.03,.03,h,.66,ang,iron); }
        if(!run.length) run.push(a); run.push(b); for(let c=0;c<s;c+=1.5) markOcc(a[0]+ux*c,a[1]+uz*c,1.2); } } end(); };
  const gx=-273.1, gz=304.3;
  wall([[-387.5,152],[-387.5,307.2],[-366.4,306.6],[gx-4.9,gz]],-1);
  wall([[gx+4.9,gz],[-158,300.5],[-143,314.2],[-56,314.6],[-36,312.3],[-2,311.6]],-1);
  wall([[19.5,312.6],[30,310],[35,306],[42.4,301],[46.2,296.8],[50.2,288],[51.3,277.8],[51.3,247]],-1);   // past the Starbucks entrance and round the corner into 4th Avenue: photos, and its line in a satellite view
  // --- gate: brick pillars with lamps, two wide blue leaves standing open, a small side gate on the east
  const pillar=(x,lamp)=>{ box(dg,x,gz,.55,.55,0,2.3,0,red); W([x-.28,gz],[x+.28,gz]); markOcc(x,gz,1.6); if(lamp){ box(dg,x,gz,.06,.06,2.3,.3,0,white); put(new THREE.CylinderGeometry(.24,.1,.2,10),x,2.7,gz,white); } };
  const leaf=(x,z,len,ang,sheet)=>{ const c=Math.cos(ang), s=Math.sin(ang), X=x+c*len/2, Z=z+s*len/2; for(const y of [.12,.5,2.05]) box(dg,X,Z,len,.06,y,.08,ang,blue); for(const t of [0,len]) box(dg,x+c*t,z+s*t,.08,.08,.05,2.1,ang,blue); box(dg,X,Z,len-.1,.04,.2,.3,ang,blue);
    if(sheet) box(dg,X,Z,len-.12,.025,.58,1.47,ang,white); else for(let t=.14;t<len;t+=.14) box(dg,x+c*t,z+s*t,.03,.03,.58,1.47,ang,white); };
  pillar(gx+3.1,true); pillar(gx+4.9); pillar(gx-3.1,true); pillar(gx-4.9);
  leaf(gx+2.8,gz-.3,2.8,-Math.PI/2+.12,false); leaf(gx-2.8,gz-.3,2.8,-Math.PI/2-.12,true); leaf(gx+3.4,gz,1.2,0,false); W([gx+3.1,gz],[gx+4.9,gz]);
  // --- guard room inside the gate, on the west side
  { const x=gx-6.6, z=gz-5.2, glass=C('#26333a'), n=.03; box(dg,x,z,3,3.4,0,2.65,0,red); box(dg,x,z,4.4,4.8,2.65,.14,0,kerb); box(dg,x,z,4.5,4.9,2.79,.4,0,slab); box(dg,x,z,4.2,4.6,3.19,.03,0,C('#8d867c'));
    box(dg,x+1.5+n,z-.05,.05,1.1,1,1.2,0,glass); box(dg,x+1.62,z-.05,.3,1.5,.92,.08,0,iron); box(dg,x+1.5+n,z-1.15,.05,.75,.05,2.1,0,glass); box(dg,x+.2,z-1.7-n,1.1,.05,1,1.2,0,glass);
    W([x-1.5,z-1.7],[x+1.5,z-1.7],[x+1.5,z+1.7],[x-1.5,z+1.7],[x-1.5,z-1.7]); markOcc(x,z,3.4); DBG.gate3=[gx,gz]; }
  // --- raised red side paths along the road inside the gate
  for(const [s,z0,z1] of [[1,272,302.4],[-1,284,302.4]]){ const x=gx+s*4.9; box(dg,x,(z0+z1)/2,1.5,z1-z0,0,.2,0,slab); box(dg,x-s*.85,(z0+z1)/2,.2,z1-z0,0,.24,0,kerb); }
  // --- signs outside: the gate board and No Horn
  { const x=gx+9, z=gz+5.6, g=C('#1d6b52'); for(const s of [-.5,.5]) box(dg,x+s,z,.06,.06,0,1,0,iron); box(dg,x,z,1.5,.06,.8,.62,0,g); plane(x,1.11,z+.04,0,1.46,.58,txt(['ACADEMIC AREA','GATE-3'],'#1d6b52','#f4f6f2','700 60px Outfit,Arial,sans-serif',512,204),.2); markOcc(x,z,1.5);
    const p=gx+13; box(dg,p,z+1.4,.1,.1,0,4.6,0,C('#a9adaf')); plane(p,2.75,z+1.47,0,.6,.75,txt(['NO','HORN'],'#c4262e','#ffffff','800 90px Outfit,Arial,sans-serif',256,320),.2); }
  // --- BSBE: grey stone panels, thin red bands, round stair towers on the north side, and a red-brick east wing
  const B=BN(/BSBE/); if(B){ const r=C('#a8483d'), grey=C('#b4afa7'), H=B.H, F=Math.max(1,B.floors||3), f=H/F;
    for(const e of edges(B.outer)){ if(e.mx>-303){ for(let y=0;y<F;y++){ cl(e,0,e.L,y*f,(y+1)*f,red,.08); if(e.L>5) for(let t=2.2;t<e.L-2.6;t+=5.2) pane(e,t,t+1.5,y*f+1,y*f+2.2,.12); } } else for(let y=1;y<F;y++) band(e,y*f-.16,.24,.1,.16,r); band(e,H-.1,.3,.12,.3,r); }
    for(const x of [-339.5,-324.6]){ const z=272.4; put(new THREE.CylinderGeometry(2.5,2.5,H+.9-f,20),x,f+(H+.9-f)/2,z,grey); put(new THREE.CylinderGeometry(2.56,2.56,.28,20),x,H+1,z,r); box(dg,x,z-.5,3.6,1,0,f,0,red); box(dg,x+.6,z-2.5,.9,.12,f*1.9,1.1,0,C('#26333a')); markOcc(x,z-1,3.5); } }
}
