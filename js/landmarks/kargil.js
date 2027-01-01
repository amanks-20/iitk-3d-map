// Kargil Chowk: the soldier on his rock, the round black base with the "Kargil Heights" plates, green barricades with rows of flower pots across all four roads, and the corner gardens.
// From Aman's photos (the newest from May 2025) and a satellite view; sizes are judged from them. Festival lights and flags are left out, as they are not always there.
{ const kg=(data.info||[]).find(r=>r.n==='Kargil circle'); if(kg){ const X=kg.x, Z=kg.z, R=rng(99), blk=C('#26282c'), blk2=C('#34373c'), cop=C('#4a4d52'), gold=C('#b79a5b'), rock=C('#3b3d40');
  // --- base: low ring, drum, square plinth with a name plate on each side, yellow ring painted on the road
  put(new THREE.CylinderGeometry(1.5,1.54,.3,28),X,.15,Z,blk); put(new THREE.CylinderGeometry(1.22,1.22,.68,28),X,.64,Z,blk2); put(new THREE.CylinderGeometry(1.3,1.3,.05,28),X,1,Z,cop);
  box(dg,X,Z,1.5,1.5,1.02,.5,0,blk); box(dg,X,Z,1.58,1.58,1.52,.04,0,cop);
  { const n=40; for(let i=0;i<n;i++){ const a=i/n*6.2832, b=(i+1)/n*6.2832, P=(t,r)=>[X+Math.cos(t)*r,.24,Z+Math.sin(t)*r]; q3(P(a,1.8),P(a,1.98),P(b,1.98),P(b,1.8),C('#dcb93a')); } }
  const plate=t=>txt([t],'#1d1c1b','#ecd9ac','700 64px Outfit,"Noto Sans Devanagari","Kohinoor Devanagari",Arial,sans-serif',600,200,(g,w,h)=>{ g.strokeStyle='#c9a765'; g.lineWidth=6; g.strokeRect(16,16,w-32,h-32); g.lineWidth=3; g.strokeRect(30,30,w-60,h-60); });
  const en=plate('KARGIL HEIGHTS'), hi=plate('कारगिल हाइट्स');
  plane(X,1.27,Z+.765,0,1.36,.44,en); plane(X,1.27,Z-.765,Math.PI,1.36,.44,en); plane(X+.765,1.27,Z,Math.PI/2,1.36,.44,en); plane(X-.765,1.27,Z,-Math.PI/2,1.36,.44,hi);
  // --- the soldier, climbing north: f is forward, r is to his right, y is height above the plinth
  const F=[.17,-.985], Rt=[.985,.17], y0=1.56, P=(f,r,y)=>[X+F[0]*f+Rt[0]*r,y0+y,Z+F[1]*f+Rt[1]*r], br=C('#3a3b3d'), br2=C('#4c4740'), br3=C('#2c2d30');
  const ball=(p,r,col,sy=1)=>{ const g=new THREE.SphereGeometry(r,10,7); g.scale(1,sy,1); put(g,p[0],p[1],p[2],col); };
  const limb=(a,b,ra,rb,col)=>{ const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]), g=new THREE.CylinderGeometry(rb,ra,v.length(),9,1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize())); put(g,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,col); ball(b,rb,col); };
  const ang=Math.atan2(Rt[1],Rt[0]), bx3=(f,r,y,w,d,h,col)=>{ const p=P(f,r,y); box(dg,p[0],p[2],w,d,p[1],h,ang,col); };
  { const a=[[-.62,0],[.62,.34],[.7,0]]; for(const s of [-1,1]) q3(P(-.62,s*.34,0),P(.62,s*.3,.32),P(.72,s*.3,0),P(.1,s*.36,0),rock); q3(P(-.62,-.34,0),P(-.62,.34,0),P(.62,.3,.32),P(.62,-.3,.32),rock); q3(P(.62,-.3,.32),P(.62,.3,.32),P(.72,.3,0),P(.72,-.3,0),rock); }
  limb(P(.02,-.11,1.12),P(.34,-.13,.78),.115,.085,br); limb(P(.34,-.13,.78),P(.3,-.13,.4),.085,.07,br); bx3(.36,-.13,.27,.13,.32,.13,br3);      // left leg up on the rock
  limb(P(-.02,.11,1.12),P(-.12,.13,.62),.12,.09,br); limb(P(-.12,.13,.62),P(-.36,.14,.2),.09,.07,br); bx3(-.33,.14,.05,.13,.32,.14,br3);           // right leg behind
  limb(P(0,0,1.06),P(.1,0,1.5),.19,.2,br); ball(P(.1,0,1.52),.21,br,.75); limb(P(0,0,1.1),P(.01,0,1.16),.205,.2,br3); for(const s of [-1,1]) bx3(-.06,s*.2,1.0,.13,.16,.18,br2);
  bx3(-.2,0,1.22,.4,.22,.42,br2); bx3(-.34,0,1.28,.28,.1,.22,br); bx3(-.2,0,1.62,.42,.24,.05,br3);                                                 // pack
  limb(P(.12,0,1.6),P(.14,0,1.72),.075,.07,br); ball(P(.16,0,1.82),.115,br2,1.1); { const p=P(.15,0,1.86); const g=new THREE.SphereGeometry(.165,12,6,0,6.2832,0,1.6); put(g,p[0],p[1],p[2],br3); put(new THREE.CylinderGeometry(.19,.195,.025,14),p[0],p[1],p[2],br3); }
  limb(P(.1,-.23,1.5),P(.2,-.34,1.22),.08,.065,br); limb(P(.2,-.34,1.22),P(.42,-.16,1.34),.062,.05,br); limb(P(.1,.23,1.5),P(.02,.36,1.18),.08,.065,br); limb(P(.02,.36,1.18),P(.24,.16,1.08),.062,.05,br);
  tube(P(.12,.34,.94),P(.3,.06,1.16),.045,C('#4a3a28')); tube(P(.3,.06,1.16),P(.56,-.34,1.72),.028,br3); tube(P(.56,-.34,1.72),P(.66,-.5,1.95),.014,C('#8d8f92'));          // rifle and bayonet
  // --- barricades: green steel stands, red pots in two rows, all kinds of plants
  const grn=C('#1f5a3f'), pot=C('#b8402f'), rim=C('#c94f3c'), leafs=['#3f7a3a','#5a9440','#2f6636','#7c9a45','#6d7f36'].map(C), flo=['#d23f93','#f2f0ea','#e7756a','#d9489c','#c8b048'].map(C);
  const plant=(x,y,z,big)=>{ const k=R()*5|0, col=leafs[R()*5|0]; if(k===0){ for(let i=0;i<9;i++){ const a=i*2.4, l=.3+R()*.2, e=.5+R()*.8; tube([x,y,z],[x+Math.cos(a)*l*Math.cos(e),y+l*Math.sin(e)+.05,z+Math.sin(a)*l*Math.cos(e)],.018,k<1&&R()<.3?C('#6b3a5c'):col); } return; }
    const h=big?.26+R()*.24:.18+R()*.14, n=big?8:6; tube([x,y,z],[x,y+h,z],.014,C('#6a5238')); for(let i=0;i<n;i++){ const q=i*2.4, t=(i+.5)/n, w=.13*(1.15-t*.5), g=new THREE.IcosahedronGeometry(.05+R()*.045,0); g.scale(1,.8+R()*.7,1); put(g,x+Math.cos(q)*w,y+.03+t*h*1.15,z+Math.sin(q)*w,i%3?col:leafs[R()*5|0]); }
    if(k>1){ const f=flo[R()*5|0]; for(let i=0;i<6;i++){ const q=i*2.1, t=.45+i*.11; put(new THREE.IcosahedronGeometry(.022+R()*.016,0),x+Math.cos(q)*.17*(1.15-t*.5),y+.05+t*h*1.15,z+Math.sin(q)*.17*(1.15-t*.5),f); } } };
  const no=data.noWalk||(data.noWalk=[]), W=(...p)=>(data.walls||(data.walls=[])).push(p);
  const bar=(dx,dz)=>{ const ns=Math.abs(dz)>Math.abs(dx), o=Math.sign(ns?dz:dx), at=(t,d)=>ns?[X+dx+t,Z+dz+o*d]:[X+dx+d*o,Z+dz+t], B=(t,d,w,e,y,h,c)=>{ const [x,z]=at(t,d); box(dg,x,z,ns?w:e,ns?e:w,y,h,0,c); };
    for(let s=-1;s<=1;s++){ const c=s*2.36; for(const d of [-.3,.42]) B(c,d,2.26,.06,.06,.06,grn); for(const t of [-1.1,1.1]){ B(c+t,.06,.05,.76,.06,.05,grn); for(const d of [-.3,.42]) B(c+t,d,.05,.05,0,.08,grn); B(c+t,-.1,.055,.055,.06,.98,grn); } B(c,-.1,2.26,.05,1,.05,grn); B(c,-.1,2.26,.04,.24,.04,grn); for(const t of [-.37,.37]) B(c+t,-.1,.045,.045,.1,.92,grn);
      for(let row=0;row<2;row++) for(let i=0;i<4;i++){ const t=c-.84+i*.56+(row?.12:-.06), [x,z]=at(t,row?-.08:.16), y=row?.76:.36; put(new THREE.CylinderGeometry(.15,.105,.26,8,1,true),x,y+.13,z,pot); put(new THREE.CylinderGeometry(.168,.16,.055,8),x,y+.27,z,rim); tube([x,.06,z],[x,y,z],.01,grn); plant(x,y+.29,z,row); } }
    const [x0,z0]=at(-3.62,-.5), [x1,z1]=at(3.62,.6); no.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1)]); const [mx,mz]=at(0,0); for(const t of [-3,0,3]) markOcc(...at(t,0),2); };
  const armR={W:18.2,E:18,S:16.6,N:17.2}; bar(-armR.W,-.2); bar(armR.E,-.9); bar(.3,armR.S); bar(-.7,-armR.N);
  // --- kerbs painted red and white round the open middle, black and white outside the barricades
  const rd=C('#b9463c'), wh=C('#e9e6de'), bk=C('#2a2a2a');
  for(const sx of [-1,1]) for(const sz of [-1,1]){ const cx=X+sx*12.8, cz=Z+sz*12.8; for(let i=0;i<14;i++){ const a=(i+.5)/14*Math.PI/2, x=cx-sx*Math.cos(a)*9, z=cz-sz*Math.sin(a)*9; box(dg,x,z,.98,.2,0,.28,Math.atan2(-sz*Math.cos(a),sx*Math.sin(a)),i%2?rd:wh); }
    // corner gardens: a low black wall with steel posts and a chain along the slip road, spiky plants and bushes behind it
    const e=data.roads.find(r=>r.p.length===4&&r.t==='residential'&&Math.hypot((r.p[0]+r.p[2])/2-X-sx*15.5,(r.p[1]+r.p[3])/2-Z-sz*12.5)<5); if(!e) continue;
    const [ax,az,bx2,bz2]=e.p, L=Math.hypot(bx2-ax,bz2-az), ux=(bx2-ax)/L, uz=(bz2-az)/L; let nx=-uz, nz=ux; if((X-ax)*nx+(Z-az)*nz<0){ nx=-nx; nz=-nz; }
    const run=[]; for(let t=0;t<=L;t+=.3){ const x=ax+ux*t+nx*5.6, z=az+uz*t+nz*5.6; if((x-X)*sx>5.2&&(z-Z)*sz>5.2) run.push([x,z]); } if(run.length<6) continue;
    const a=run[0], b=run[run.length-1], l=Math.hypot(b[0]-a[0],b[1]-a[1]), an=Math.atan2(uz,ux); box(dg,(a[0]+b[0])/2,(a[1]+b[1])/2,l,.3,0,.42,an,C('#222326')); box(dg,(a[0]+b[0])/2,(a[1]+b[1])/2,l+.06,.36,.42,.05,an,cop); W(a,b);
    const n=Math.max(2,Math.round(l/1.9)), pt=k=>[a[0]+(b[0]-a[0])*k/n+nx*.45,a[1]+(b[1]-a[1])*k/n+nz*.45]; for(let k=0;k<=n;k++){ const [x,z]=pt(k); box(dg,x,z,.06,.06,0,1.25,0,C('#9a9ea2')); ball([x,1.28,z],.055,C('#b4b8bb')); if(k<n){ const [x2,z2]=pt(k+1), m=[(x+x2)/2,.92,(z+z2)/2]; tube([x,1.16,z],m,.012,C('#8d9195')); tube(m,[x2,1.16,z2],.012,C('#8d9195')); } }
    for(let k=0;k<9;k++){ const t=(k+.5)/9, x=a[0]+(b[0]-a[0])*t+nx*(1.1+R()*1.1), z=a[1]+(b[1]-a[1])*t+nz*(1.1+R()*1.1); if(k%3===2) bushes.push([x,z,.5+R()*.3,.1]); else for(let i=0;i<8;i++){ const q=i*2.4+R(), g=.45+R()*.35; tube([x,.05,z],[x+Math.cos(q)*g*.55,.05+g,z+Math.sin(q)*g*.55],.025,leafs[(k+i)%3]); } } }
  markOcc(X,Z,4.5); const l=labels.find(q=>q.name==='Kargil Heights'); if(l) l.y=5; DBG.kargil=[X,Z]; } }
