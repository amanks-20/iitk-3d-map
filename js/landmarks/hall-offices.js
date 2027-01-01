// Halls 8 and 9: the two-storey office blocks with their name boards, porches and pot gardens, and the Hall 9 mess with its red tiled roof.
// From Aman's photos of June 2025, with sizes from the satellite view. Backs and sides were not photographed, so they are kept plain.
{ const brick=C('#d08f7b'), glass=C('#1f2a30'), fr=C('#4a4f50'), leaf=['#8fc23f','#a3cf4d','#7fb238'].map(C), hedge=['#7c9a3a','#8dab44','#6c8932'].map(C), pot=C('#b23a2c'), R=rng(89);
  const ico=(x,y,z,r,c,sy=1,d=0)=>{ const g=new THREE.IcosahedronGeometry(r,d); g.scale(1,sy,1); g.rotateY(R()*3); put(g,x,y,z,c); }, pots=(x,y,z,tall)=>{ put(new THREE.CylinderGeometry(.19,.13,.32,8),x,y+.16,z,pot); if(tall) ico(x,y+.7,z,.25,leaf[R()*3|0],1.7,1); else ico(x,y+.42,z,.23,leaf[R()*3|0],.8); };
  const office=(x0,xf,z0,z1,wallC,name,porch)=>{ const wall=C(wallC), W=z1-z0, k=W/26, H=7.5, zc=(z0+z1)/2, Z=u=>z1-u*k;   // u runs along the front from its south end (left in the photos)
    box(dg,(x0+xf-.5)/2,zc,xf-.5-x0,W,0,H,0,wall); box(dg,(x0+xf)/2,zc,xf-x0+.1,W+.1,H,1.15,0,brick); box(dg,(x0+xf)/2,zc,xf-x0-.6,W-.6,H+1.15,.04,0,C('#b9b4aa'));
    const on=(a,b,y,h,d,c)=>box(dg,xf-.5+d/2,(Z(a)+Z(b))/2,d,(b-a)*k,y,h,0,c);
    const win=(a,b,y,h,nx,ny)=>{ on(a,b,y,h,.05,glass); for(let i=0;i<=nx;i++){ const u=a+(b-a)*i/nx; on(u-.035,u+.035,y,h,.1,fr); } for(let i=0;i<=ny;i++) on(a,b,y+h*i/ny-.03,.06,.1,fr); };
    for(const [a,b] of [[0,3.2],[7,10.4],[23.2,26]]) on(a,b,0,H,.5,wall); for(const u of [5.1,14.2,18.4]) on(u-.2,u+.2,0,H,.5,wall); for(const [a,b] of [[3.2,7],[10.4,23.2]]){ on(a,b,3.45,.35,.42,wall); on(a,b,7.1,.4,.5,wall); }
    for(const [a,b] of [[3.2,4.9],[5.3,7]]) for(const y of [0,3.8]){ on(a,b,y,.8,.08,brick); win(a+.35,b-.35,y+.95,1.9,1,2); }
    on(10.4,14,3.8,.45,.08,brick); win(10.7,13.8,4.3,1.8,4,2); win(10.7,13.8,.95,1.8,4,2); on(10.4,14,0,.75,.08,brick);
    win(14.6,18,4.15,2.75,5,4); on(14.6,18,0,2.9,.06,C('#14191b')); for(const u of [15.4,16.3,17.2]) on(u-.04,u+.04,0,2.6,.12,fr);
    on(18.6,23.2,3.8,.75,.08,brick); win(18.8,23,4.65,1.75,5,2); on(18.6,23.2,0,.95,.08,brick); win(18.8,23,1.05,1.85,5,2);
    box(dg,xf+.9,(Z(13.2)+Z(18.6))/2,2.8,5.4*k,3.05,.6,0,wall); box(dg,xf+.5,(Z(14.6)+Z(18))/2,2.2,3.6*k,0,.16,0,C('#c9c5bb')); if(porch) plane(xf+2.32,3.35,(Z(13.2)+Z(18.6))/2,Math.PI/2,2,.4,txt([porch],wallC,'#2c2a29','700 74px Arial,sans-serif',512,102),0);
    name(xf,Z); // plain windows on the other three sides
    for(let z=z0+3;z<z1-1;z+=4) for(const y of [1,4.3]) box(dg,x0-.02,z,.08,1.8,y,1.7,0,glass); for(let x=x0+2.6;x<xf-1.5;x+=4) for(const y of [1,4.3]) for(const z of [z0,z1]) box(dg,x,z,1.8,.08,y,1.7,0,glass); };
  // Hall 8: brown board with cream letters, and three steps of pots in front
  office(-619.7,-601,926.8,953,'#ece5df',(xf,Z)=>plane(xf+.12,8.05,Z(15),Math.PI/2,8.6,1.05,txt(['HALL OF RESIDENCE VIII'],'#4a2f2b','#f6e7b4','700 74px Arial,sans-serif',1024,125),.25),'HALL VIII');
  // Hall 9: white letters straight on the brick
  office(-785.4,-768.4,580.9,606.5,'#f1e7d0',(xf,Z)=>plane(xf+.12,8.08,Z(16),Math.PI/2,7.4,1.08,txt(['छात्रावास IX','HALL OF RESIDENCE IX'],'#9a6555','#ffffff','700 56px Arial,sans-serif',1024,150),0),'');
  const oval=(cx,cz,a,b,n,f)=>{ for(let i=0;i<n;i++){ const t=i/n*Math.PI*2, c=Math.cos(t), s=Math.sin(t); f(cx+a*Math.sign(c)*Math.abs(c)**.7,cz+b*Math.sign(s)*Math.abs(s)**.7,i); } };
  const garden=(cx,cz,a,b,steps)=>{ oval(cx,cz,a,b,70,(x,z)=>{ for(const y of [.18,.36]) ico(x+(R()-.5)*.12,y,z+(R()-.5)*.12,.23,hedge[R()*3|0]); });
    const tier=steps?C('#c98a76'):C('#bdb8ac'); for(let i=0;i<(steps||1);i++){ const g=new THREE.CylinderGeometry(1,1,.34,28); g.scale(a-.45-i*.5,1,b-.45-i*.75); put(g,cx,.17+i*.34,cz,tier); oval(cx,cz,a-.68-i*.5,b-.7-i*.75,Math.round(20-i*4),(x,z,j)=>pots(x,.34+i*.34,z,steps?i===0||j%3===0:1)); }
    if(!steps){ for(let i=0;i<60;i++) ico(cx+(R()-.5)*1.3,.5+R()*1.1,cz-.9+(R()-.5)*3.6,.24,R()<.28?C('#d5382f'):C(['#4f7d33','#5f8f3b'][R()*2|0])); for(let i=0;i<26;i++) ico(cx+(R()-.5)*.9,.5+R()*.9,cz+2+(R()-.5)*1.2,.2,leaf[R()*3|0]); }
    const w=[]; oval(cx,cz,a,b,16,(x,z)=>w.push([x,z])); w.push(w[0]); (data.walls||(data.walls=[])).push(w); markOcc(cx,cz,b+2); };
  garden(-595.6,940.2,2.3,5.4,3); garden(-762.9,591.6,2.1,4.7,0); DBG.ho=[-762,590];
  // Hall 9 mess: one floor, big red tiled roof with a small raised lantern on top
  { const wall=C('#eee3dc'), x0=-880.5, x1=-829.5, z0=583, z1=604.8, cx=-850.5, cz=593, tile=new THREE.MeshLambertMaterial({color:0xb0584a,flatShading:true}); box(dg,(x0-836)/2,(z0+z1)/2,-836-x0,z1-z0,0,3.7,0,wall); box(dg,-832.8,593.8,6.6,15.2,0,3.7,0,wall); box(dg,(x0-836)/2,(z0+z1)/2,-836-x0+.2,z1-z0+.2,3.7,.5,0,C('#c98a78')); box(dg,-832.8,593.8,6.8,15.4,3.7,.5,0,C('#c98a78'));
    const roof=(r0,r1,h,y)=>{ const m=addMesh(new THREE.CylinderGeometry(r1,r0,h,8),tile,cx,y+h/2,cz); m.rotation.y=Math.PI/8; }; roof(11.8,3,4,4.1); { const g=new THREE.CylinderGeometry(2.2,2.2,1,8); g.rotateY(Math.PI/8); put(g,cx,8.6,cz,glass); } roof(3.3,.1,1.2,9.1);
    for(const z of [588,599.6]) box(dg,x1+.02,z,.1,1.5,0,2.7,0,C('#3a2f2c')); box(dg,x1+.02,593.8,.1,5.6,0,2.9,0,glass); for(const d of [-1.4,0,1.4]) box(dg,x1+.08,593.8+d,.08,.08,0,2.9,0,fr);
    for(let x=x0+3;x<-838;x+=4.6) for(const z of [z0,z1]) box(dg,x,z,2.4,.1,1,1.7,0,glass); { const f=['#d1246c','#e0357d','#4f7d33'].map(C); for(let i=0;i<80;i++) ico(-833+(R()-.5)*5.5,4.3+R()*1,599+(R()-.5)*4,.32,f[R()*3|0]); } } }   // bougainvillea over the entrance roof
