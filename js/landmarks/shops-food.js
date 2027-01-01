// Shops and food spots: Mama Mio, MT market stall, Starbucks & Subway, CC canteen, Cafe Coffee Day, Old Shopping Complex, ATM kiosk, Divyam Naturals.
// ---- Mama Mio chowpatty: row of tin sheds across the road from the shops, benches under each
{ const x0=-756.5, x1=-749.5, post=C('#c9a24a'), wood=C('#8a5a3a'), roof=C('#7b8a92'), xc=(x0+x1)/2;
  for(const [z0,z1] of [[815,825],[827,837],[839,849],[851,861]]){ const zc=(z0+z1)/2;
    box(dg,xc,zc,z1-z0,x1-x0+1,3.3,0.18,Math.PI/2,roof);
    for(const z of [z0,zc,z1]) for(const x of [x0,x1]) box(dg,x,z,0.25,0.25,0,3.3,0,post);
    for(const z of [z0+2.5,z1-2.5]){ box(dg,xc,z,3.6,1.1,0.75,0.12,0,wood); for(const sd of [-1,1]) box(dg,xc,z+sd*1.2,3.6,0.35,0.42,0.1,0,wood); }
    markOcc(xc,zc,7); } }

// ---- Mama Mio row: five single-storey shops facing the road (west), each with its own name board above a low tin awning
{ const fx=-728.5, bx=-723.8, T=(x,z,w,d,y,h,c)=>box(dg,x,z,w,d,y,h,0,typeof c==='string'?C(c):c);
  const tex=(lines,bg,fg,font,w=640,h=128)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,w,h);
    g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=6; g.strokeRect(5,5,w-10,h-10); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle';
    lines.forEach((l,i)=>{ g.font=Array.isArray(font)?font[i]:font; g.fillText(l,w/2,h*(i+0.5)/lines.length+(lines.length>1?(i?-6:6):0),w*0.92); }); return c; };
  const sign=(z,w,h,y,cv)=>{ (window.__mtSigns=window.__mtSigns||[]).push({x:fx-0.47,y,z,ry:-Math.PI/2,w,h,cv,glow:0.55}); };
  const H=4.3, z0=814, n=5, L=(862-814)/n, xc=(fx+bx)/2, dk=C('#2b2622');
  const shops=[
    {n:['PETRA CAFE'],bg:'#1f5f4f',fg:'#f6e7c1',wall:'#e7dcc6',aw:'#2e7a62',f:'bold 64px sans-serif'},
    {n:['NEW KATHI ROLLS'],bg:'#c22a24',fg:'#ffd23f',wall:'#efe2c8',aw:'#d9452e',f:'bold 58px sans-serif'},
    {n:['Mama Mio','MILKSHAKES & ICE CREAM'],bg:'#e05a8f',fg:'#ffffff',wall:'#f6e3ea',aw:'#e77ba3',f:['bold italic 60px sans-serif','bold 26px sans-serif']},
    {n:['SWAAD SANGAM'],bg:'#e8862a',fg:'#ffffff',wall:'#efe0c4',aw:'#c96a1f',f:'bold 60px sans-serif'},
    {n:['MERE PAKWAAN'],bg:'#7a2032',fg:'#ffd98a',wall:'#e9dcc4',aw:'#8f2b3d',f:'bold 60px sans-serif'}];
  T(xc,838,bx-fx,862-814,H,0.22,'#bdb6aa');
  shops.forEach((sp,i)=>{ const za=z0+i*L, zb=za+L, zm=(za+zb)/2;
    T(xc,zm,bx-fx,L-0.25,0,H,sp.wall);
    T(fx-0.05,zm,0.12,L-0.9,0.05,0.35,'#8d8579');
    T(fx-0.04,zm,0.08,L-2.2,0.4,2.25,dk);
    T(fx-0.09,zm,0.1,L-2.0,2.62,0.32,'#8e9399');
    T(fx-0.55,zm,0.9,L-3.4,0,1.0,'#efe9dc'); T(fx-0.55,zm,1.0,L-3.3,1.0,0.07,'#6b4a35');
    T(fx-0.3,zm,0.26,L-0.7,2.98,1.24,sp.bg);
    sign(zm,L-0.9,1.08,3.6,tex(sp.n,sp.bg,sp.fg,sp.f));
    const ya=2.92, yb=2.5, xa=fx-0.02, xo=fx-1.6, c=C(sp.aw), q0=za+0.3, q1=zb-0.3;
    dg.tri(xa,ya,q0, xo,yb,q1, xo,yb,q0, c); dg.tri(xa,ya,q0, xa,ya,q1, xo,yb,q1, c); dg.tri(xa,ya,q0, xo,yb,q0, xo,yb,q1, c); dg.tri(xa,ya,q0, xo,yb,q1, xa,ya,q1, c);
    for(const z of [q0+0.15,q1-0.15]) T(xo+0.1,z,0.08,0.08,0,yb,'#6f6a62');
    if(i<n-1) T(fx-0.12,zb,0.3,0.32,0,H,'#cfc6b4'); });
  T(fx-1.05,834.6,0.9,1.4,0,1.0,'#f4f6f8'); T(fx-1.05,834.6,0.92,1.42,1.0,0.05,'#4aa3d8');
  T(fx-0.9,816.3,0.6,0.7,0,1.6,'#d71f2e'); T(fx-0.9,861.0,0.6,0.7,0,1.6,'#1e5fa8');
  markOcc(xc,838,3); for(let z=816;z<=860;z+=5) markOcc(fx-5,z,4.5); }

// ---- Subway & Starbucks: one long single-storey building facing the lane to the west, from Aman's photos (February 2026). The two doors stand where the mapped footpaths end.
{ const ring=[[11.6,268.9],[12.6,297.1],[22.9,296.8],[22.4,268.8]], e=edges(ring).find(q=>q.nx<-.9), L=e.L, T=10.1, g=C('#14733a'), y=C('#e6c832'), w=C('#b9b6ae'), m=C('#4a3f3c'), red=C('#b5503f'), k=C('#1b2024'), G=C('#2b3439'), ry=Math.atan2(e.nx,e.nz);
  ringPrism([[[11.6,268.9],[11.96,279],[22.63,279],[22.4,268.8]]],0,3.5,g); ringPrism([[[11.96,279],[12.6,297.1],[22.9,296.8],[22.63,279]]],0,3.5,w); ringPrism([ring],3.5,4.1,C('#9a958c'));
  const win=(a,b,y0=.55,y1=2.95,bars=[])=>{ quad(paneL,e.at(a,.06),e.at(b,.06),y0,y1,G); for(const t of [a,b,...bars]) bx(e,t,.08,.07,.08,y0,y1-y0,k); for(const h of [y0,y1]) bx(e,(a+b)/2,.08,b-a,.08,h-.03,.06,k); };
  win(.9,4,.55,2.95,[1.9,3]); win(4.5,7.6,.55,2.95,[5.5,6.6]); win(9.05,9.95,.1,2.6); bx(e,8.3,.09,.9,.05,.5,2.45,C('#e9e6dc')); bx(e,8.3,.12,.9,.03,.5,.5,g);   // Subway: two windows, a menu panel, the door
  win(T+1.7,T+2.4); win(T+2.8,T+7.9,.55,2.95,[T+4,T+6.6]); win(T+8.3,T+10.9,.55,2.95,[T+9.5]); win(T+11.2,T+12.8,.1,2.6); win(T+12.9,T+14.3); bx(e,T+11.45,.16,.08,.06,.8,1.3,C('#b07a3e'));   // Starbucks: windows and the door with its wooden handle
  // sign bands, standing forward of the wall
  const O=.45, band2=(a,b,y0,h,c,o=0)=>bx(e,(a+b)/2,O-.05+o/2,b-a,1+o,y0,h,c); band2(-.5,T,3.35,1.1,g); band2(-.5,T,3.35,.16,y,.06); band2(-.5,T,4.33,.16,y,.06); band2(T,L+.6,3.3,1.2,m);
  const P=(t,y,o)=>{ const [x,z]=e.at(t,O+.46+o); return [x,y,z]; };
  plane(...P((T-.5)/2,3.92,.03),ry,T+.5,.82,txt([''],'#14733a','#fff','10px Arial',1400,108,(c,W,H)=>{ c.font='italic 900 104px Outfit,Arial,sans-serif'; c.textBaseline='middle'; const a=c.measureText('SUB').width, b=c.measureText('WAY').width, x=W*.47-(a+b)/2; c.textAlign='left'; c.fillStyle='#ffc81f'; c.fillText('SUB',x,H/2+6); c.fillStyle='#ffffff'; c.fillText('WAY',x+a,H/2+6); }),.35);
  plane(...P((T+L+.6)/2,3.9,.03),ry,L+.6-T,1.2,txt([''],'#5d3230','#fff','10px Arial',2048,132,(c,W,H)=>{ c.textBaseline='middle'; c.textAlign='left'; c.font='900 78px Outfit,Arial,sans-serif'; c.fillStyle='#ffffff'; c.fillText('STARBUCKS',W*.33,H/2+4); const e2=W*.33+c.measureText('STARBUCKS').width+22; c.font='600 38px Outfit,Arial,sans-serif'; c.fillStyle='#1c1513'; c.fillText('A TATA Alliance',e2,H/2+6); }),.35);
  { const c=P(T+1.5,3.92,.06), q=new THREE.CylinderGeometry(.56,.56,.07,28); q.rotateZ(Math.PI/2); put(q,...c,C('#f2f4f0')); const r=new THREE.CylinderGeometry(.51,.51,.07,28); r.rotateZ(Math.PI/2); put(r,c[0]-.02,c[1],c[2],C('#0f6b45')); const s=new THREE.CylinderGeometry(.2,.2,.07,5); s.rotateZ(Math.PI/2); put(s,c[0]-.04,c[1],c[2],C('#f2f4f0')); }   // round green sign with a plain star
  for(let t=1;t<L;t+=2.6) box(glowS,...(([x,z])=>[x,z])(e.at(t,.55)),.16,.16,3.27,.03,0,C('#fff3d6'));
  bx(e,L/2,.5,L+.6,1,0,.16,red);   // red step along the front
  // garden strip: two red paths from the lane to the doors, a border of laid bricks, a few dry shrubs, Subway's standing board
  for(const z of [278,291.5]) box(dg,8.5,z,3.8,2.1,0,.16,0,red);
  for(let z=270;z<303;z+=.62) if(Math.abs(z-278)>1.3&&Math.abs(z-291.5)>1.3) box(dg,7.1,z,.24,.46,0,.2,0,red);
  for(const [x,z,q] of [[8.2,281.4,.5],[8.7,282.1,.42],[8.6,272.4,.45],[8.4,274.8,.4],[8.3,286.5,.3],[8.6,288.6,.3],[8.4,295,.35]]) put(new THREE.IcosahedronGeometry(q,1),x,q*.8,z,C('#7d7a58'));
  box(dg,7.4,275.9,.1,.75,.05,1.9,.15,k); plane(7.33,1.2,275.9,-Math.PI/2,.7,1.3,txt(['HOT &','CHEESY'],'#1b2024','#ffc81f','800 46px Outfit,Arial,sans-serif',256,470),.2);
  markOcc(8.5,273,4); markOcc(8.5,283,4); markOcc(8.5,292,4); DBG.sbx=e.at(L/2,10); }

// ---- MT Market (from the photos): a row of small shops facing the road to the east across a paved forecourt —
//      ANEXA (white), a general store, Vinod Garments & Footwear (orange Sparx board), the Hanuman temple (green canopy),
//      and the big tea / snack stall under a tarp roof with drink fridges; a tall steel shed rises behind them; railings, cage bins and a 4-arm lamp in front
{ const fx=-416, T=(x,z,w,d,y,h,c)=>box(dg,x,z,w,d,y,h,0,C(c));
  const tex2=(lines,bg,fg,font,w=512,h=128)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,w,h); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle'; lines.forEach((l,i)=>{ g.font=Array.isArray(font)?font[i]:font; g.fillText(l,w/2,h*(i+0.5)/lines.length,w*0.94); }); return c; };
  const sign=(x,y,z,w,h,cv,glow=0.4)=>{ (window.__mtSigns=window.__mtSigns||[]).push({x,y,z,ry:Math.PI/2,w,h,cv,glow}); };
  // steel shed behind (tall, gabled, dark corrugated roof on columns, beige wall under it)
  const sx0=-437, sx1=-421, sz0=116, sz1=142, eave=5.6, ridge=7.4, steel=C('#4a4d51'), sheet=C('#5b5f63');
  T((sx0+sx1)/2,(sz0+sz1)/2,sx1-sx0,sz1-sz0,0,3.4,'#d8cdb6');
  for(const x of [sx0,sx1]) for(let z=sz0;z<=sz1+0.01;z+=6.5) box(dg,x,z,0.25,0.25,3.4,eave-3.4,0,steel);
  const xm=(sx0+sx1)/2; for(const s of [-1,1]){ const x0=s<0?sx0-0.6:sx1+0.6; { const z0=sz0-0.4, z1=sz1+0.4;
      dg.tri(x0,eave,z0, xm,ridge,z1, xm,ridge,z0, sheet); dg.tri(x0,eave,z0, x0,eave,z1, xm,ridge,z1, sheet);
      dg.tri(x0,eave,z0, xm,ridge,z0, xm,ridge,z1, sheet); dg.tri(x0,eave,z0, xm,ridge,z1, x0,eave,z1, sheet); } }
  for(let z=sz0;z<=sz1+0.01;z+=6.5){ dg.tri(sx0,eave,z, xm,ridge,z, sx1,eave,z, steel); box(dg,xm,z,sx1-sx0,0.15,eave-0.15,0.15,0,steel); }
  // shop row (front face at x=fx, facing east)
  const roofT=(z0,z1,col,h=3.0,out=2.2)=>{ const x0=fx-4.6, x1=fx+out; dg.tri(x0,h+0.5,z0, x1,h-0.2,z1, x1,h-0.2,z0, C(col)); dg.tri(x0,h+0.5,z0, x0,h+0.5,z1, x1,h-0.2,z1, C(col));
    dg.tri(x0,h+0.5,z0, x1,h-0.2,z0, x1,h-0.2,z1, C(col)); dg.tri(x0,h+0.5,z0, x1,h-0.2,z1, x0,h+0.5,z1, C(col)); };
  // ANEXA: small white building at the north end
  T(fx-2.5,119.2,6,4.4,0,3.2,'#eeece6'); T(fx-2.5,119.2,6.3,4.7,3.2,0.2,'#d7d3ca'); T(fx+0.03,119.2,0.06,1.2,0,2.2,'#5e6670');
  T(fx+1.2,117.4,0.15,0.15,0,4.6,'#7a7f86'); sign(fx+1.29,4.1,117.4,1.6,1.1,tex2(['ANEXA'],'#f4f6f2','#1f6b4f','bold 70px sans-serif',256,170),0.2);
  // general store
  T(fx-2.3,123,4.6,3.2,0,2.9,'#c9c2b4'); T(fx+0.02,123,0.05,2.8,0.1,2.4,'#3a2c22');
  for(let k=0;k<4;k++) T(fx+0.06,123-1.1+k*0.73,0.06,0.6,0.6+(k%2)*0.5,1.2,['#e2a72e','#3f8ac9','#d9452e','#4fa34a'][k]);
  T(fx+0.5,123,0.9,2.4,0,0.8,'#7a5a3c'); roofT(121.4,124.6,'#6b6f68',2.9,1.6);
  // Vinod Garments & Footwear: red grille front with the orange Sparx board on two posts
  T(fx-2.3,126.5,4.6,3.6,0,2.9,'#b3332b'); for(let k=0;k<8;k++) T(fx+0.04,124.9+k*0.45,0.05,0.05,0.3,2.3,'#7a1f1a');
  for(const z of [124.9,128.1]) T(fx+1.4,z,0.12,0.12,0,4.4,'#5d5a56'); sign(fx+1.47,3.9,126.5,3.4,1.15,tex2(['sparx','VINOD GARMENTS & FOOTWEAR'],'#e8922e','#ffffff',['bold italic 76px sans-serif','bold 30px sans-serif'],512,170),0.5);
  roofT(124.7,128.3,'#5f675e',2.9,1.2);
  // Sankat Mochan Hanuman temple: small red shrine under a green curved canopy, saffron flag
  T(fx-1.4,130,2.8,2.6,0,2.3,'#c8322b'); T(fx+0.03,130,0.05,1.3,0,1.8,'#f2c14e');
  box(dg,fx+0.2,130,1.2,3.2,2.75,0.15,0,C('#1f8a5a')); box(dg,fx+1.05,130,0.7,3.2,2.35,0.12,0,C('#1f8a5a')); box(dg,fx+1.4,130,0.12,3.2,1.95,0.45,0,C('#25a06a'));
  T(fx-1.4,130,0.08,0.08,2.3,2.6,'#6b4a35'); T(fx-1.1,130,0.6,0.05,4.4,0.45,'#f08a24');
  sign(fx+1.05,3.35,130,2.8,0.42,tex2(['श्री संकट मोचन हनुमान मंदिर'],'#c8322b','#fff4c8','bold 40px sans-serif',512,76),0.5);
  // tea / snack stall: open counter, red Coca-Cola fridges, purple Campa fridge, tarp over a corrugated roof
  T(fx-2.4,136,4.8,8.6,0,2.8,'#5a3a2a'); T(fx+0.4,136.2,0.8,6.5,0,1.0,'#d9452e'); T(fx+0.4,136.2,0.9,6.6,1.0,0.06,'#e9e3d6');
  for(const [z,c] of [[132.4,'#d71f2e'],[133.3,'#d71f2e'],[139.6,'#6a2c8f'],[140.4,'#e3e7ea']]) T(fx+0.9,z,0.7,0.8,0,2.0,c);
  roofT(131.6,140.9,'#4e5a4c',3.0,2.6); roofT(131.0,141.6,'#58605a',3.25,3.4);
  // forecourt: low pipe railing with cage dustbins along the road edge, plastic chairs, the 4-arm street light
  const rx=-404.5; for(const z of [120,126.5,133,139.5]){ T(rx,z,1.1,1.1,0,1.4,'#6b4f37'); T(rx,z,0.9,0.9,0.05,0.9,'#2f5fa8'); }
  for(const [z0,z1] of [[120.6,125.9],[127.1,132.4],[133.6,138.9]]){ T(rx,(z0+z1)/2,0.06,z1-z0,0.85,0.06,'#7c7a76'); for(const z of [z0+0.2,z1-0.2]) T(rx,z,0.06,0.06,0,0.88,'#7c7a76'); }
  for(const [x,z] of [[-411,133],[-410,129.5],[-412,136.5]]){ T(x,z,0.8,0.8,0.7,0.06,'#2b2b2b'); T(x+0.8,z,0.5,0.5,0,0.45,'#2b2b2b'); T(x-0.8,z,0.5,0.5,0,0.45,'#2b2b2b'); }
  T(-405.5,116.2,0.8,0.8,0,1.0,'#9a948a'); T(-405.5,116.2,0.22,0.22,1.0,9.5,'#7a4a32');
  for(let k=0;k<4;k++){ const a=k*Math.PI/2+Math.PI/4; box(dg,-405.5+Math.cos(a)*0.7,116.2+Math.sin(a)*0.7,1.5,0.08,10.0+(k%2)*0.4,0.08,a,C('#cfd2d4')); }
  markOcc(-412,129,9); }

// ---- CC canteen: yellow kiosk under a green roof, yellow benches round it
for(const o of decos){ if(o.cust!=='cck') continue; const R0=o.rings[0], yel=C('#f1c21c'), grn=C('#2f9a4c');
  const inner=offsetRing(R0,0.5); ringPrism([inner],0,3.0,yel); for(const e of edges(inner)) if(e.L>1.4) pane(e,0.25,e.L-0.25,0.95,2.5,0.06,GLb);
  const roof=offsetRing(R0,-1.4); ringPrism([roof],3.0,3.5,grn); fillPoly(dg,[roof],3.52,C('#38ad57')); ringPrism([offsetRing(R0,-1.45)],2.95,3.05,C('#f4f1e8'));
  const r0=Math.sqrt(o.area/Math.PI)+4.6; for(let k=0;k<7;k++){ const a=k/7*Math.PI*2+0.4, x=o.cx+Math.cos(a)*r0, z=o.cz+Math.sin(a)*r0;
    if(bInfo.some(b=>Math.abs(b.cx-x)<90&&Math.abs(b.cz-z)<90&&pip(x,z,b.outer))) continue; const t=a+Math.PI/2;
    box(dg,x,z,2.4,0.75,0.42,0.1,t,yel); for(const s of [-1,1]) box(dg,x+Math.cos(t)*s*1,z+Math.sin(t)*s*1,0.15,0.6,0,0.42,t,yel); markOcc(x,z,1.6); } }

// ---- old shopping complex: shop name boards over the shutters, SBI's blue fascia
{ const names=[['SUPARSH PROVISION STORE','#fbe7a1','#b3261e'],['RETAIL HOUSE','#2b2b2b','#ffffff'],['BOOK STALL','#ffe14d','#1d3d8f'],['Union Bank','#e8f1fb','#c8102e'],['AMUL','#ffffff','#1d4fa0'],['BAKERY','#3b2a20','#f6d7a7'],['LADINA','#1c1c1c','#f2d27a'],['CASIO','#1f2a44','#ffffff'],['XEROX & PRINTS','#ffffff','#127a3f'],['STATIONERY','#c8102e','#ffffff']];
  let k=0; for(const re of [/^Old Shopping Complex$/]){ const b=BN(re); if(!b) continue;
    for(const ob of bInfo.filter(q=>q===b||(Math.hypot(q.cx-b.cx,q.cz-b.cz)<40&&q.H<9&&q.area>300&&!q.name))) for(const e of edges(ob.outer)){ if(e.L<6) continue; const n=Math.floor(e.L/6);
      for(let i=0;i<n;i++){ const [nm,bg,fg]=names[k++%names.length]; signOn(e,(i+0.5)*e.L/n,3.6,e.L/n-0.6,0.62,txt([nm],bg,fg,'bold 52px sans-serif',512,80),2.12,0.5); } } }
  const sb=BN(/^SBI$/); if(sb){ const e=frontEdge(sb.outer,6); if(e) signOn(e,e.L/2,sb.H-1.2,Math.min(6,e.L-1),1.0,txt(['SBI'],'#1f5aa8','#ffffff','bold 80px sans-serif',256,64),0.3,0.7); } }

// ---- Cafe Coffee Day (from photos): an open porch of rough stone beams on round columns with fan palms growing up through it, brick café behind. The entrance and the
// red hanging sign face north, the long blue sign faces the library path, and the tables stand under a canopy at the north-east corner, clear of every path.
{ const b=BN(/^Cafe Coffee Day$/); if(b&&decos.some(o=>o.cust==='ccd')){
  const X0=-47.7, X1=-31.6, Z0=146.5, Zh=153.2, Z1=168.9, Xp=-35.6, Hc=3.15, brick=C('#a04e3a'), mort=C('#8a4231'), agg=C('#9a8d7b'), agg2=C('#857a6b'), blk=C('#1e2327'), cop=C('#b3aa9c'), wood=C('#b0713c'), dark=C('#3a2c25');
  const S=(x0,x1,z0,z1,y,h,c,g=dg)=>box(g,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,c);
  b.outer.splice(0,b.outer.length,[X0+1,Zh],[X1,Zh],[X1,Z1],[X0+1,Z1]);                          // only the brick hall is solid: the porch can be walked into
  // brick hall with a flat roof, a parapet and its small white skylight
  S(X0+1,X1,Zh,Z1,0,3.5,brick); for(let y=.45;y<3.4;y+=.45){ S(X0+.985,X1+.015,Zh-.015,Z1+.015,y,.02,mort); } S(X0+.8,X1+.2,Zh-.2,Z1+.2,3.5,.45,agg2); S(X0+1.1,X1-.1,Zh+.1,Z1-.1,3.9,.08,C('#b9b3a8')); put(new THREE.ConeGeometry(1.3,1.5,4),-41,4.7,157,C('#e4e6e6'),Math.PI/4);
  // dark glass front with the counter glowing behind it, double door in the middle
  { const cv=tex((g,W,H)=>{ g.fillStyle='#20282c'; g.fillRect(0,0,W,H); g.fillStyle='#6b5137'; g.fillRect(0,H*.16,W,H*.2); g.fillStyle='#d9a860'; for(let x=30;x<W;x+=92){ g.beginPath(); g.arc(x,H*.2,9,0,7); g.fill(); } g.fillStyle='#8c6a46'; for(let x=20;x<W;x+=120) g.fillRect(x,H*.42,84,H*.12); g.fillStyle='#3b2c22'; g.fillRect(0,H*.66,W,H*.34);
      g.fillStyle='rgba(190,215,220,.13)'; for(const x of [60,330,720]){ g.beginPath(); g.moveTo(x,H); g.lineTo(x+120,0); g.lineTo(x+190,0); g.lineTo(x+70,H); g.fill(); } },1024,300);
    plane(-41.2,1.65,Zh-.06,Math.PI,8.4,2.7,cv,.9); for(const x of [-45.4,-43.3,-42.2,-41.2,-40.2,-39.1,-37]) S(x-.05,x+.05,Zh-.14,Zh-.04,.25,2.8,blk); for(const y of [.25,2.35,3]) S(-45.4,-37,Zh-.14,Zh-.04,y,.09,blk); for(const x of [-41.35,-41.05]) S(x-.02,x+.02,Zh-.2,Zh-.14,1,.5,C('#b9bec2'));
    plane(X0+.94,1.75,156.2,-Math.PI/2,4,2.2,cv,.9); for(const z of [154.2,155.5,156.9,158.2]) S(X0+.86,X0+.96,z-.05,z+.05,.65,2.25,blk); for(const y of [.6,2.85]) S(X0+.86,X0+.96,154.2,158.2,y,.09,blk); }
  for(const z of [160.6,163.4,166.2]) S(X0+.75,X0+1,z-.3,z+.3,0,3.5,brick);                      // brick piers down the path side
  // porch floor, two steps at the entrance, grey apron and block paving in front
  S(X0+.3,Xp,Z0+.3,Zh,0,.3,C('#a9a69e')); S(-44,-41.3,Z0-.1,Z0+.3,0,.2,C('#a9a69e')); S(-44,-41.3,Z0-.5,Z0-.1,0,.1,C('#a9a69e')); S(-44.2,-29.6,141.9,Z0-.45,0,.05,C('#b4b5b2')); S(-49.8,-29.6,139.6,141.9,0,.055,C('#b59c90')); for(let x=-49.6;x<-29.8;x+=.6) S(x,x+.03,139.6,141.9,.055,.003,C('#94796d')); for(let z=140;z<141.8;z+=.45) S(-49.8,-29.6,z,z+.03,.055,.003,C('#94796d'));
  // columns and the open grid of beams
  for(const [x,z] of [[X0+1.5,Z0+1.1],[Xp-2.3,Z0+1.1],[X0+1.5,Zh-1.2],[Xp-.6,Zh-1.2]]) put(new THREE.CylinderGeometry(.27,.27,Hc,12),x,Hc/2,z,agg);
  for(const z of [Z0-.25,Z0+1.1,Z0+3.2,Zh-1.2]) S(X0-.5,Xp+.5,z-.16,z+.16,Hc,z<Z0?.62:.45,z<Z0?agg:agg2); for(let x=X0+1.5;x<Xp+.3;x+=2.1) S(x-.11,x+.11,Z0-.1,Zh,Hc+.06,.4,agg2); S(X0-.5,X0-.2,Z0-.41,Zh+1,Hc,.62,agg); S(Xp+.2,Xp+.5,Z0-.41,Zh,Hc,.62,agg);
  // red hanging sign on the north face, blue name board on the path side
  { const x=-42.1, z=Z0-.5, red=C('#c9382c'); S(x-.62,x+.62,z-.06,z+.06,2.95,1.1,red); const s=new THREE.Shape(); s.moveTo(.62,2.96); s.lineTo(-.25,2.96); s.quadraticCurveTo(-.2,2.5,-.62,2.45); s.lineTo(-.62,2.28); s.quadraticCurveTo(.1,2.3,.25,2.75); s.lineTo(.62,2.75); put(new THREE.ShapeGeometry(s),x,0,z,red); plane(x,3.5,z-.07,Math.PI,1.16,1.02,txt(['Café','Coffee','Day'],'#c9382c','#ffffff','800 62px Outfit,Arial,sans-serif',232,204),.7); }
  S(X0-.66,X0-.5,Z0-.3,Z0+7.6,Hc-.06,.86,C('#8b8986')); plane(X0-.68,Hc+.37,Z0+3.65,-Math.PI/2,7.7,.8,txt(['café coffee Day'],'#8b8986','#fff6dc','900 88px Outfit,Arial,sans-serif',1024,106),.7);
  // low brick planters with green edging plants, either side of the entrance
  const no=data.noWalk||(data.noWalk=[]), planter=(x0,x1,z0,z1)=>{ S(x0,x1,z0,z1,0,.48,brick); S(x0-.05,x1+.05,z0-.05,z1+.05,.48,.06,cop); S(x0+.15,x1-.15,z0+.15,z1-.15,.5,.1,C('#5b4634')); const n=Math.max(2,Math.round(Math.max(x1-x0,z1-z0)/.5)); for(let k=0;k<n;k++){ const t=(k+.5)/n, x=x1-x0>z1-z0?x0+(x1-x0)*t:(x0+x1)/2, z=x1-x0>z1-z0?(z0+z1)/2:z0+(z1-z0)*t; put(new THREE.IcosahedronGeometry(.3+.08*(k%3),0),x,.68,z+(k%2-.5)*.2,C(['#4d8a3a','#3f7a33','#67a048'][k%3]),k); } no.push([x0-.3,x1+.3,z0-.3,z1+.3]); };
  planter(X0+.1,-44.3,Z0-.7,Z0+.5); planter(X0+.1,X0+1.1,Z0+.9,Zh-.3); planter(-40.9,-36.2,Z0-.7,Z0+.4);
  // fan palms standing in the planters, heads above the beams
  const fan=(x,z,h,a0)=>{ const tr=C('#7c6549'); tube([x,.4,z],[x+.1,h,z],.16,tr); for(let y=2.2;y<h;y+=.35) put(new THREE.CylinderGeometry(.27,.17,.3,7),x+.05,y,z,C(y%.7<.35?'#8a7152':'#6d573e')); for(let k=0;k<13;k++){ const a=a0+k*2.4, up=k<5?.95:k<9?.45:-.05, r=1.15, c=Math.cos(a), s=Math.sin(a), q=[x+.1+c*r*Math.cos(up),h+.1+r*Math.sin(up),z+s*r*Math.cos(up)]; tube([x+.1,h,z],q,.025,C('#6f8f45')); const col=C(['#5f9a44','#4b8539','#77ac52'][k%3]);
      for(let m=0;m<9;m++){ const t=(m-4)*.3, L=1.05-Math.abs(m-4)*.06, d=(u,l)=>{ const f=Math.cos(u)*l, w=Math.sin(u)*l; return [q[0]+c*f*Math.cos(up)-s*w, q[1]+f*Math.sin(up)-l*l*.12, q[2]+s*f*Math.cos(up)+c*w]; }, A=d(t-.13,L*.6), B=d(t+.13,L*.6), E=d(t,L*1.1); dg.tri(...q,...A,...B,col); dg.tri(...A,...E,...B,col); } } };
  fan(-46.9,Z0-.1,5.6,.3); fan(-45,Z0-.1,5.1,1.2); fan(-40,Z0-.15,5.5,2); fan(-37.1,Z0-.15,4.9,.8); fan(X0+.6,Z0+4.2,5.3,2.6); fan(X0+.6,Z0+6.2,6.1,1.7);
  // brick bench with a stone top, and the canopy with its table and chairs at the north-east corner
  S(-46.3,-44.5,143.2,144.1,0,.5,brick); S(-46.5,-44.3,143.05,144.25,.5,.12,cop); no.push([-46.7,-44.1,142.8,144.5]);
  for(const z of [143.1,145.6]){ S(-32.6,-32.35,z-.12,z+.12,0,3.1,dark); S(-34,-31,z-.1,z+.1,0,.12,dark); tube([-33.9,.1,z],[-32.5,1.2,z],.06,dark); } { const t=(x0,y0,x1,y1,c)=>{ dg.tri(x0,y0,142.4,x1,y1,142.4,x1,y1,146.3,c); dg.tri(x0,y0,142.4,x1,y1,146.3,x0,y0,146.3,c); tube([x0,y0-.05,142.4],[x0,y0-.05,146.3],.05,dark); }; t(-35.3,2.45,-32.5,3.25,C('#8d6a50')); t(-30.6,2.6,-32.5,3.25,C('#7c5b44')); }
  S(-34.6,-33.2,142.9,145.8,.72,.07,C('#5d4535')); for(const z of [143.2,145.5]) S(-33.95,-33.85,z-.05,z+.05,0,.72,blk); for(const z of [143.3,144.35,145.4]) for(const d of [-1,1]){ const x=-33.9+d*1.1; S(x-.22,x+.22,z-.22,z+.22,.44,.04,wood); S(x+d*.2-.02,x+d*.2+.02,z-.22,z+.22,.55,.38,wood); for(const [u,v] of [[-.19,-.19],[.19,-.19],[.19,.19],[-.19,.19]]) S(x+u-.018,x+u+.018,z+v-.018,z+v+.018,0,.44,blk); } no.push([-35.5,-30.8,142.4,146.3]);
  for(const [x,z] of [[-43.4,149.5],[-39.6,149.5],[-43.4,151.8],[-39.6,151.8]]) S(x-.12,x+.12,z-.12,z+.12,Hc+.02,.05,C('#fff3d6'),glowS);
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(13,10).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:glowTexture('rgba(255,214,150,.9)'),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); pool.position.set(-41.5,.33,149); pool.renderOrder=13.5; scene.add(pool); nightHooks.push((n,k)=>{ pool.material.opacity=k*.5; pool.visible=k>.01; });
  const l=labels.find(q=>q.name==='Cafe Coffee Day'); if(l){ l.y=7.6; l.alt=['CCD','Cafe Coffee Day',...(l.alt||[])]; } markOcc(-39.6,161,10); markOcc(-42,149,7); markOcc(-34,145,6); markOcc(-46,142,4); markOcc(-41,139,5); } }

// ---- ATM kiosk by the road near the Old Sports Complex (SBI and Union Bank ATMs, OSM points), facing the road to the west
{ const x=-380.5, z=568.7, wh=C('#ebe8e1'); box(dg,x,z,3.6,7.2,0,3.0,0,wh); box(dg,x,z,4.0,7.6,3.0,0.25,0,C('#9a9a96'));
  box(dg,x-1.82,z-1.8,0.06,3.2,0.6,0.5,0,C('#1f5aa8')); box(dg,x-1.82,z+1.8,0.06,3.2,0.6,0.5,0,C('#e2231a'));
  for(const s of [-1.8,1.8]) box(dg,x-1.82,z+s,0.06,1.4,0.05,2.3,0,C('#9fc3d1'));
  plane(x-1.86,2.75,z,-Math.PI/2,6.6,0.62,txt(['ATM'],'#1f5aa8','#ffffff','bold 72px sans-serif',512,80),0.9);
  for(const s of [-1,1]) box(dg,x-2.6,z+s*3.0,0.5,0.5,0,0.6,0,C('#d0c9bb')); markOcc(x,z,5); }

// ---- Divyam Naturals: small shop on the lawn by Shopping Centre Road (no photo yet, so a plain shop with a green awning)
{ const x=159.5, z=154.5; box(dg,x,z,6.4,5.0,0,3.1,0,C('#e9e2d2')); box(dg,x,z,6.8,5.4,3.1,0.25,0,C('#c9c0ae'));
  box(dg,x,z+2.52,3.2,0.06,0.1,2.3,0,C('#3b4a52')); box(dg,x-2.2,z+2.52,1.2,0.06,0.9,1.2,0,C('#9fc3d1'));
  box(dg,x,z+3.2,6.6,1.6,2.45,0.12,0,C('#3f8a3a')); plane(x,2.85,z+2.58,0,5.4,0.48,txt(['Divyam Naturals'],'#2f6f3a','#ffffff','bold 56px sans-serif',512,64),0.5);
  markOcc(x,z+2,5); }

// ---- Old Shopping Complex (from the videos): a single-storey row of shops under one long fascia crowded with colourful signboards,
//      shutters and open shopfronts below, thin columns along a canopy, facing the brick-paved plaza
{ const b0=BN(/^Old Shopping Complex$/); if(b0){ const fas=C('#efe9dc'), pal=['#f2c230','#1f5fbf','#d9372b','#f6f3ea','#2f8f4e','#e8762d','#7a3fa0','#1d9bd1'];
  const near=bInfo.filter(q=>Math.abs(q.cx-b0.cx)<70&&Math.abs(q.cz-b0.cz)<70), inB=(x,z)=>near.some(q=>pip(x,z,q.outer));
  for(const b of bInfo.filter(q=>q===b0||(Math.hypot(q.cx-b0.cx,q.cz-b0.cz)<40&&q.H<9&&q.area>300&&!q.name)))
  for(const e of edges(b.outer)){ if(e.L<5) continue; const [px,pz]=e.at(e.L/2,4); if(!(px>176&&px<211&&pz>176&&pz<231)||inB(px,pz)) continue;
    bx(e,e.L/2,1.0,e.L,2.0,3.0,0.18,fas); cols(e,0,3.0,4,1.9,0.18,C('#d6d0c3'));
    let t=0.2, k=0; while(t<e.L-1.2){ const w=Math.min(e.L-0.2-t,2.6+hash2(Math.round(t*7),Math.round(e.mx))*2.4); const col=pal[(k+Math.round(e.mz))%pal.length];
      bx(e,t+w/2,2.02,w-0.08,0.1,3.18,0.85,C(col)); bx(e,t+w/2,2.08,w*0.7,0.03,3.4,0.35,C(col==='#f6f3ea'?'#d9372b':'#f6f3ea'));
      const open=hash2(k,Math.round(e.mx))<0.6; if(open) quad(glowW,e.at(t+0.15,0.06),e.at(t+w-0.15,0.06),0,2.9,C('#5a4c40')); else cl(e,t+0.15,t+w-0.15,0,2.9,C('#9ea2a5'),0.06);
      if(!open) for(let y=0.3;y<2.8;y+=0.25) bx(e,t+w/2,0.09,w-0.35,0.02,y,0.03,C('#7f8488'));
      t+=w; k++; } } } }
