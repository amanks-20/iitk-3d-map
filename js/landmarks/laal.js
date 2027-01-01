// Laal Building: orange painted brick below, brown plaster above, small paired windows and the open fire stair at its north-west corner.
// From two photos (November 2024 and June 2025). The June one was taken at dusk, so the brown is an estimate.
{ const o=decos.find(q=>q.st===STY.laal); if(o){ const sg=new Geo(), up=C('#a8775a'), dk=C('#8f6249'), low=C('#d4572f'), glass=C('#26302f'), steel=C('#c5c8c8'), H=o.H, B=7.4, n=Math.max(4,Math.round(H/3.7)), fh=H/n, O=o.outer;
  for(let i=0;i<O.length;i++){ const a=O[i], b=O[(i+1)%O.length], L=Math.hypot(b[0]-a[0],b[1]-a[1]); if(L<2) continue; const ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, g=Math.atan2(uz,ux); let nx=uz, nz=-ux; if(pipO(a[0]+ux*L/2+nx*.6,a[1]+uz*L/2+nz*.6,O)){ nx=-nx; nz=-nz; }
    const p=(t,d)=>[a[0]+ux*t+nx*d,a[1]+uz*t+nz*d], [mx,mz]=p(L/2,.08); box(dg,mx,mz,L+.3,.3,0,B,g,low); box(sg,mx,mz,L+.3,.3,B,H-B+.5,g,up); const m=Math.max(1,Math.floor(L/8.5));
    for(let k=0;k<m;k++) for(let f=0;f<n;f++){ const t=L*(k+.5)/m; for(const s of [-.85,.85]){ const [x,z]=p(t+s,.24); box(sg,x,z,.95,.06,f*fh+1.1,1.6,g,glass); } } }
  // fire stair: landings every half floor, steel railings, brown slabs, flat slab on top
  { const x=-259.3, z0=-447, z1=-441.4, N=n*2, h=H/N; for(const z of [-445.4,-443]) box(sg,-257.4,z,.45,.45,0,H+2.6,0,dk);
    for(let k=1;k<=N;k++){ const north=k%2, z=north?z0:z1, y=k*h; box(sg,x,z,3.6,1.9,y-.18,.18,0,up); for(const yy of [.35,.65,.95]){ box(sg,x-1.8,z,.05,1.9,y+yy,.05,0,steel); box(sg,x,z+(north?-.95:.95),3.6,.05,y+yy,.05,0,steel); } for(const [a,b] of [[-1.8,-.95],[-1.8,.95],[0,north?-.95:.95],[1.75,north?-.95:.95]]) box(sg,x+a,z+b,.06,.06,y,1,0,steel); }
    for(let k=0;k<N;k++){ const s=k%2?-1:1, zc=(z0+z1)/2, za=zc+s*1.85, zb=zc-s*1.85, xa=x+(k%2?-1.7:.1), xb=xa+1.5, y0=k*h, y1=y0+h; for(const d of [0,-.25]){ sg.tri(xa,y0+d,za,xb,y0+d,za,xb,y1+d,zb,up); sg.tri(xa,y0+d,za,xb,y1+d,zb,xa,y1+d,zb,up); } const xr=k%2?xa:xb; for(const d of [[.0,-.25],[.95,.9],[.6,.55]]){ sg.tri(xr,y0+d[0],za,xr,y1+d[0],zb,xr,y1+d[1],zb,d[0]?steel:up); sg.tri(xr,y0+d[0],za,xr,y1+d[1],zb,xr,y0+d[1],za,d[0]?steel:up); } }
    box(sg,x+.1,(z0+z1)/2,4.3,8.2,H+2.5,.25,0,dk); markOcc(x,(z0+z1)/2,5); }
  addMesh(sg.build(),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),0,0,0); DBG.laal=[-259,-444,H]; } }
