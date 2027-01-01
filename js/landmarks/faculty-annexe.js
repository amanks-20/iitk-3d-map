// Faculty Building Annexe (FBA): four floors of windows over two open levels, terracotta screens in a staggered pattern, and two open stair towers between tall sloping fins on the north side.
// From photos of 4 February 2026, taken on the north side, and a satellite view. Heights are estimates; the east and south sides are in no photo and are kept plain.
for(const o of decos){ if(o.cust!=='fba') continue;
  const X0=10.9, X1=50.7, Z0=101.3, Z1=153, F=3.6, H=21.6, grey=C('#b7b0a3'), fin=C('#a9a295'), blue=C('#525b6b'), blueD=C('#3d4552'), red=C('#b4523a'), redD=C('#7d2f22'), maroon=C('#8e3a3a'), white=C('#eceae4'), pan=C('#4b505a'), glass=C('#8fa9c4'), dark=C('#20262d'), steel=C('#cfd3d6'), roof=C('#c8c0ae'), R=rng(83);
  const slab=(x0,x1,z0,z1,y,h,c)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,c), lit=(x,z,y)=>hash2(Math.round(x*3+y*7),Math.round(z*3))<.36?paneL:paneD;
  // body: the four upper floors stand over the front of two open levels, with columns and dark glass set back
  slab(X0,X1,Z0+4.2,Z1,0,7.2,blueD); slab(X0,X1,Z0,Z1,7.2,H-7.2,grey); slab(X0,X1,Z0,Z1,H,.05,roof); for(const [a,b,c,d] of [[X0,X1,Z0,Z0+.3],[X0,X1,Z1-.3,Z1],[X0,X0+.3,Z0,Z1],[X1-.3,X1,Z0,Z1]]) slab(a,b,c,d,H,1,grey);
  slab(21,40.4,Z0,Z0+4.2,3.5,.3,blue); slab(21,40.4,Z0+.9,Z0+1.1,3.7,1,blue); slab(X0,X1,Z0-.4,Z0+4.2,0,.25,C('#8f8b83'));
  for(let k=0;k<5;k++){ const x=22+k*4.3; slab(x-.35,x+.35,Z0+.2,Z0+.9,0,7.2,blue); } for(let x=21.6;x<40;x+=1.55) for(const y of [.6,4.3]){ quad(lit(x,Z0,y),[x+1.4,Z0+4.15],[x,Z0+4.15],y,y+2.3,glass); }
  for(const x of [26.5,35]){ slab(x-1.1,x+1.1,Z0-1,Z0+.9,3.3,.35,white); for(const [a,b,c,d] of [[x-1.1,x+1.1,Z0-1,Z0-.95],[x-1.1,x-1.05,Z0-1,Z0+.8],[x+1.05,x+1.1,Z0-1,Z0+.8]]) slab(a,b,c,d,3.65,.95,C('#8d99a5')); }
  // north face: window, dark panel and terracotta screen in turn, each floor shifted half a step
  for(let f=0;f<4;f++){ const y=7.2+f*F+.75, n=5, s=19.2/n; for(let k=0;k<n;k++){ const u0=21.2+((k+(f%2)*.5)%n)*s, P=(u,w,d,yy,h,c,g=dg)=>{ const a=Math.max(21.1,u0+u), b=Math.min(40.3,u0+u+w); if(b-a>.15) box(g,(a+b)/2,Z0-d/2,b-a,d,yy,h,0,c); };
      P(0,.95,.1,y-.25,2.6,red); for(let j=0;j<4;j++) for(const i of [0,1]) P(.14+i*.38,.26,.13,y-.1+j*.6+(i?.18:0),.2,redD);                       // perforated screen
      P(.95,1,.05,y,2.1,pan); P(2,s-2.05,.09,y-.05,2.2,white); const a=u0+2.08, b=Math.min(40.3,u0+s-.13); if(b-a>.4){ quad(lit(a,Z0,y),[b,Z0-.1],[a,Z0-.1],y+.05,y+2.05,glass); slab((a+b)/2-.03,(a+b)/2+.03,Z0-.14,Z0-.09,y,2.1,white); } } }
  // stair towers: a grey back wall, two sloping fins, and flights with steel rails and glass
  const tower=(x0,x1)=>{ const top=H+1.3, zf=y=>Z0-3.6-1.9*(1-y/top); slab(x0,x1,Z0-.1,Z0+.2,0,H+.6,fin); slab(x0-.3,x1+.3,Z0-3.8,Z0+.2,top-.35,.35,fin);
    for(const x of [x0,x1]) hexa([[x-.28,0,zf(0)],[x+.28,0,zf(0)],[x+.28,0,Z0+.2],[x-.28,0,Z0+.2],[x-.28,top,zf(top)],[x+.28,top,zf(top)],[x+.28,top,Z0+.2],[x-.28,top,Z0+.2]],fin);
    const a=x0+.3, b=x1-.3, m0=a+1.7, m1=b-1.7, rail=(p,q,z,y0,y1)=>{ tube([p,y0+1,z],[q,y1+1,z],.03,steel); tube([p,y0+.5,z],[q,y1+.5,z],.018,steel); const n=Math.max(1,Math.round(Math.abs(q-p)/1.1)); for(let k=0;k<=n;k++){ const t=k/n, x=p+(q-p)*t, y=y0+(y1-y0)*t; tube([x,y,z],[x,y+1,z],.025,steel); } };
    for(let f=1;f<=6;f++){ const y=f*F, lo=y-F/2, z0=zf(y)+.15, z1=z0+1.5, z2=z1+.15, z3=Z0-.15;
      slab(m1,b,z0,z3,y-.3,.3,blue); slab(a,m0,z0,z3,lo-.3,.3,blue); slopeX(m0,m1,z0,z1,lo,y,.42,blue); slopeX(m0,m1,z2,Math.min(z2+1.5,z3),lo,y-F,.42,blue);     // landings every half floor; the front flight climbs to the east
      for(const [p,q,u,v] of [[a,m0,lo,lo],[m0,m1,lo,y],[m1,b,y,y]]){ hexa([[p,u-.75,z0-.12],[q,v-.75,z0-.12],[q,v-.75,z0],[p,u-.75,z0],[p,u+.12,z0-.12],[q,v+.12,z0-.12],[q,v+.12,z0],[p,u+.12,z0]],blue); rail(p,q,z0-.05,u,v); hexa([[p,u+.15,z0-.07],[q,v+.15,z0-.07],[q,v+.15,z0-.05],[p,u+.15,z0-.05],[p,u+.88,z0-.07],[q,v+.88,z0-.07],[q,v+.88,z0-.05],[p,u+.88,z0-.05]],C('#a9bccd')); } rail(m0,m1,z2,lo,y-F);
      box(glowS,(m1+b)/2,Z0-1.6,.5,.5,y-.34,.05,0,C('#fff3d8')); } };
  tower(13.4,20.8); tower(40.7,48.1);
  for(const x of [21,40.4]) for(let f=0;f<5;f++) slab(x-.16,x+.16,Z0-.6,Z0-.5,2.5+f*3.9,2.8,pan);        // narrow slots beside the towers
  // west side: maroon wall with white windows in front, then grey with window bays; east and south plain
  slab(X0-.12,X0,Z0,Z0+13,7.2,H-6.4,maroon); slab(X0-.12,X0,Z0,Z0+5,0,7.2,maroon);
  const side=(x,s,z0,z1,y0)=>{ for(let f=y0;f<6;f++) for(let z=z0;z<z1;z+=4.4){ const y=f*F+1, w=1.9; box(dg,x+s*.05,z,.1,w+.24,y-.12,1.74,0,white); const q=[[x+s*.13,z-w/2],[x+s*.13,z+w/2]]; if(s>0) q.reverse(); quad(lit(x,z,y),q[0],q[1],y,y+1.5,glass); box(dg,x+s*.14,z,.04,.06,y,1.5,0,white); } };
  side(X0-.12,-1,Z0+3,Z0+13,2); side(X0,-1,Z0+16,Z1-2,0); side(X1,1,Z0+4,Z1-2,1); for(let f=1;f<6;f++) for(const [a,b] of [[X0-.3,X0],[X1,X1+.3]]) slab(a,b,Z0+14,Z1,f*F-.1,.5,fin);
  for(let f=1;f<6;f++) for(let x=14;x<49;x+=4.4){ if(f>1&&x>24&&x<38) continue; slab(x-.95,x+.95,Z1,Z1+.08,f*F+1,1.5,white); quad(lit(x,Z1,f),[x-.83,Z1+.1],[x+.83,Z1+.1],f*F+1.1,f*F+2.4,glass); }
  // roof, from the satellite view: white pyramid, lift and plant rooms, and the red strip at the south end
  { const a=[24,111], b=[38.3,124.4], t=[31.1,H+6.4,117.7], w=C('#e6e4ea'), y=H+3.2, p=[[a[0],y,a[1]],[b[0],y,a[1]],[b[0],y,b[1]],[a[0],y,b[1]]]; slab(a[0]+.5,b[0]-.5,a[1]+.5,b[1]-.5,H,3.2,grey); for(let i=0;i<4;i++) dg.tri(...p[i],...p[(i+1)%4],...t,w); }
  slab(24.5,37,124.5,128.6,H,1.6,grey); slab(21.2,27.6,131.5,137,H,2.2,roof); slab(37.3,41.6,131.5,136.5,H,2,roof); slab(21,41,142.5,Z1-.4,H+.05,.9,red); slab(27.5,34.5,144.5,148.6,H+.96,.02,dark);
  // in front: concrete road with black and white kerbs, palms and agaves, small lamps, hydrant and the sign
  slab(6.4,60.4,86.6,91.6,.02,.16,C('#c9c3b6')); slab(12,50,92.2,94.6,.02,.1,C('#7f9058')); slab(X0,X1,94.6,Z0-.4,.02,.12,C('#a59f95'));
  for(const z of [91.9,94.5]) for(let x=12,k=0;x<50;x+=.6,k++){ if(x>37&&x<40.2) continue; slab(x,x+.6,z-.14,z+.14,0,.34,k%2?C('#1f2022'):C('#efeee9')); }
  const agave=(x,z,s)=>{ for(let i=0;i<13;i++){ const a=i*2.4, r=s*(.55+R()*.35), h=s*(.45+.5*(i/13)); hexa([[x-.05,.12,z-.05],[x+.05,.12,z-.05],[x+.05,.12,z+.05],[x-.05,.12,z+.05],...[0,1,2,3].map(j=>[x+Math.cos(a)*r+(j%3?.012:-.012),.12+h,z+Math.sin(a)*r+(j>1?.012:-.012)])],C(['#5f7d45','#7c9455','#8ea25e'][i%3])); } };
  for(const [x,s] of [[14,1.1],[18.5,.9],[23,1.2],[27.4,1.4],[31.5,1],[35,1.3],[42,.9],[46.5,1.1]]) agave(x,93.4,s);
  for(const x of [16.2,20.9,25.3,33.3,41,48]){ slab(x-.07,x+.07,94.9,95.04,.1,.75,C('#8e9398')); box(glowS,x,94.97,.17,.17,.85,.13,0,C('#fff3d8')); }
  { const x=11.6, z=92.7, r=C('#c8282b'); slab(x-.05,x+.05,z-.05,z+.05,0,.5,r); slab(x-.65,x+.65,z-.16,z+.16,.5,.9,r); for(const q of [-.32,.32]) slab(x+q-.22,x+q+.22,z-.18,z-.16,.68,.55,dark); put(new THREE.CylinderGeometry(.07,.09,1.1,8),x+1.2,.55,z,r); put(new THREE.SphereGeometry(.13,8,6),x+1.2,1.12,z,r); }
  { const x=33, z=90.9; for(let k=0;k<4;k++) slab(x-.035,x+.035,z-.035,z+.035,.18+k*.42,.42,k%2?C('#f1efe9'):C('#b8232a')); plane(x,2.02,z-.05,Math.PI,1.3,.34,txt(['NO PARKING'],'#f4f2ec','#b8232a','bold 74px sans-serif',512,134),0,-.06); }
  for(let i=bushes.length-1;i>=0;i--){ const q=bushes[i]; if(q[0]>6&&q[0]<61&&q[1]>86&&q[1]<Z0) bushes.splice(i,1); }
  for(let x=8;x<60;x+=5) markOcc(x,88,5); markOcc(17,97,5); markOcc(31,97,5); markOcc(44,97,5);
  const l=labels.find(q=>/Faculty Building Annexe/.test(q.name)); if(l) l.y=H+8; DBG.fba=[17,92,H]; }
