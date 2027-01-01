// Faculty Building (FB): six storeys in joined wings. Brick and concrete facade with tall brick panels on the top two floors, two floors of window strips under concrete shades, the open spiral stair in the
// east wing, the stair tower beside the passage, and the three-storey block with two gables on the north side.
// From photos of 2024 and 2025 and a satellite view. The plan follows the map; heights, and the look of the north-east block and of the sides no photo shows, are estimates.
for(const o of decos){ if(o.cust!=='faculty') continue;
  const red=C('#93594b'), cc=C('#b3aa97'), old=C('#938b7c'), ink=C('#232b30'), ac=C('#d9d7cf'), steel=C('#7f8b94'), roof=C('#8d8a83'), pv=C('#26324a'), TOP=21.4;
  const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]], slab=(x0,x1,z0,z1,y,h,col)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,col);
  const win=(e,t,off,w,y,h)=>{ const [x,z]=e.at(t,off); box(hash2(Math.round(x*3+y*7),Math.round(z*3+w))<.36?glowW:dg,x,z,w,.12,y,h,e.ang,ink); }, cool=(e,t,off,y)=>{ const [x,z]=e.at(t,off); if(hash2(Math.round(x*3+y*5),Math.round(z*3))<.55) bx(e,t,off+.25,.75,.5,y,.5,ac); };
  const strip=(e,y)=>{ bx(e,e.L/2,.12,e.L,.3,y,.85,cc); const m=Math.max(2,Math.round(e.L/4)), w=e.L/m;   // concrete band, brick, window strip, concrete shade
    for(let k=0;k<m;k++){ win(e,w*(k+.5),.06,w-.35,y+1.75,1.25); cool(e,w*(k+.5),.06,y+1.8); } bx(e,e.L/2,.5,e.L-.2,1,y+3,.6,old); };
  const tall=e=>{ const n=Math.max(1,Math.round(e.L/8.2)), p=e.L/n;
    strip(e,7.4); strip(e,11.1); bx(e,e.L/2,.15,e.L,.4,14.8,.7,old);
    for(let k=0;k<=n;k++){ const t=Math.min(e.L-.25,Math.max(.25,p*k)); bx(e,t,.35,.45,.9,0,7.4,cc); bx(e,t,.35,.45,.9,15.5,6.6,old); }
    for(let k=0;k<n;k++){ const t=p*(k+.5), w=p-2.9;
      bx(e,t,.35,w,.8,15.5,7,red); bx(e,t,.35,w,.8,4,3.4,red); bx(e,t,.4,w,.95,3.2,.8,cc);
      for(const s of [-.25,.25]) win(e,t+s*w,.08,w*.44,1,1.6);
      for(const s of [-1,1]){ const q=t+s*(w/2+.6); win(e,q,.08,.95,.3,2.6); win(e,q,.08,.95,4,3.1); bx(e,q,.12,1.1,.3,3.2,.8,cc);
        for(const y of [15.7,18.8]){ win(e,q,.08,.95,y,2.1); cool(e,q,.06,y+.1); bx(e,q,.4,1,.75,y+2.15,.85,old); } } } };
  const plain=(e,H)=>{ for(let y=3.5;y<H-1;y+=3.7) bx(e,e.L/2,.06,e.L,.16,y,.6,old); };
  const wing=(x0,x1,z0,z1,longX)=>{ const r=rect(x0,x1,z0,z1); ringPrism([r],0,TOP,red); slab(x0+.1,x1-.1,z0+.1,z1-.1,TOP,.05,roof);
    for(const e of edges(r)) if((Math.abs(e.nz)>.5)===longX) tall(e); else plain(e,TOP);
    for(let k=0;k<4;k++){ if(longX) slab(x0+2,x1-2,z0+1.7+k*(z1-z0-3)/4,z0+3.2+k*(z1-z0-3)/4,TOP+.5,.1,pv); else slab(x0+1.5,x1-1.5,z0+1.5+k*(z1-z0-2)/4,z0+3+k*(z1-z0-2)/4,TOP+.5,.1,pv); } };
  // north and east sides of the main wing, the south-west wing, and the two halves of the east wing
  wing(-154.6,-122.8,38,50,true); wing(-198,-165.2,38,50,true); wing(-211,-173,55,70,true); wing(-136,-123.5,67.9,84,false); wing(-136,-123.5,50.5,64.5,false);
  slab(-184.8,-180,50,55,0,20,red);
  // the gap in the east wing: a wall set back, a roof over it, and the grey spiral stair
  slab(-136,-130.5,64.5,67.9,0,TOP,red); slab(-130.5,-123.9,64.5,67.9,TOP-.9,.8,old);
  { const x=-125.4, z=66.2, n=112, h=18.6/n; put(new THREE.CylinderGeometry(.16,.16,20,8),x,10,z,steel); let pr=null;
    for(let k=0;k<n;k++){ const a=k*.35, y=(k+1)*h; box(dg,x+Math.cos(a)*.75,z+Math.sin(a)*.75,1.2,.42,y-.06,.06,a,steel); const q=[x+Math.cos(a)*1.35,y+.9,z+Math.sin(a)*1.35]; if(pr) tube(pr,q,.035,steel); if(k%2===0) tube([q[0],y,q[2]],q,.02,steel); pr=q; } }
  // the passage through the main wing (you can walk it), with open galleries above, and the stair tower beside it
  for(let f=0;f<5;f++){ const y=f<1?3.4:f*3.65+3.7; slab(-165.2,-160.6,39.5,48.5,y,.3,cc); for(const z of [39.6,48.4]) slab(-165.2,-160.6,z-.08,z+.08,y+.3,.9,old); }
  slab(-165.2,-154.6,38.6,49.4,TOP-.7,.5,old);
  for(const x of [-160.4,-155.6]) for(const z of [36.6,51.4]) slab(x-.25,x+.25,z-.3,z+.3,0,z<44?27:24.4,old);
  const ly=k=>k?SKY+(k-1)*1.85:0;   // landings: the first one meets the raised walkway
  for(let k=1;k<=11;k++){ const y=ly(k), z0=k%2?46:36.4; slab(-160.6,-155.4,z0,z0+5.6,y-.25,.25,cc); if(k>1) slab(-160.6,-155.4,k%2?51.4:36.4,k%2?51.6:36.6,y,.9,old); }
  for(let k=0;k<11;k++){ const a=k%2?[46,39]:[39,46], y0=ly(k), r=(ly(k+1)-y0)/8; for(let s=0;s<8;s++){ const z=a[0]+(a[1]-a[0])*(s+.5)/8, x=k%2?-159.2:-156.8; slab(x-1.1,x+1.1,z-.5,z+.5,y0+(s+1)*r-.2,.2,cc); } }
  slab(-160.7,-155.3,36.3,51.7,24.2,.35,old); (data.open=data.open||[]).push([[-165,36],[-160.9,36],[-160.9,53],[-165,53]]);
  // lower blocks: three storeys
  const low=(x0,x1,z0,z1,H,gable)=>{ const r=rect(x0,x1,z0,z1); ringPrism([r],0,H,red);
    for(const e of edges(r)) if(gable?Math.abs(e.nx)>.5:Math.abs(e.nz)>.5){ strip(e,.2); strip(e,3.9); strip(e,7.5); } else { plain(e,H); const m=Math.max(1,Math.round(e.L/8)); for(let k=0;k<m;k++) for(const y of [1,4.7,8.4]){ const t=e.L*(k+.5)/m; win(e,t,.08,1.8,y,2); bx(e,t,.3,2.2,.6,y+2.05,.6,cc); } }
    if(!gable){ slab(x0,x1,z0,z1,H,.4,roof); return; }
    const zm=(z0+z1)/2, R=H+2.3, wh=C('#e3e1da'), a=.5;
    for(const x of [x0,x1]){ dg.tri(x,H,z0,x,H,z1,x,R-.05,zm,red); dg.tri(x,H,z1,x,H,z0,x,R-.05,zm,red); }
    for(const [za,s] of [[z0-.4,1],[z1+.4,-1]]){ q3([x0-a,H-.1,za],[x0-a,R,zm],[x1+a,R,zm],[x1+a,H-.1,za],wh); q3([x1+a,H-.1,za],[x1+a,R,zm],[x0-a,R,zm],[x0-a,H-.1,za],wh); } };
  low(-197.8,-183.4,1.4,15.5,11.3,true); low(-197.8,-183.4,16.5,30.4,11.3,true); slab(-192,-186,15.5,16.5,0,11,red); slab(-192,-186,30.4,38,3.4,7.6,red);
  low(-147,-110,16.6,30.5,11.3,false); slab(-132.4,-129.6,30.5,38,3.4,7.6,red);
  const l=labels.find(q=>/^Faculty Building$/.test(q.name)); if(l) l.y=26; DBG.faculty=[-129,66,TOP]; }
