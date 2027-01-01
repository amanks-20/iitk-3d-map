// The ramp up to the raised Academic Area walkway, just west of the P K Kelkar Library: two flights with brown railings, from photos and the OpenStreetMap footpath.
{ const con=C('#a39c90'), dark=C('#857f75'), rail=C('#5a3f39'), tile=C('#b3aea4'), H=SKY, M=SKY/2+.05, W=1.8;
  // a sloping slab along x: top from y0 to y1, th thick
  const slope=(x0,x1,zc,w,y0,y1,th,col)=>{ const a=zc-w/2, b=zc+w/2, q=(p,r,s,t,c)=>{ dg.tri(...p,...r,...s,c); dg.tri(...p,...s,...t,c); }, lo=y=>Math.max(0,y-th), c2=col.clone().multiplyScalar(.84);
    q([x0,y0,a],[x1,y1,a],[x1,y1,b],[x0,y0,b],col); q([x0,lo(y0),a],[x1,lo(y1),a],[x1,lo(y1),b],[x0,lo(y0),b],c2); for(const z of [a,b]) quadS(x0,x1,z,lo(y0),y0,lo(y1),y1,z===a?-1:1,c2); },
  quadS=(x0,x1,z,l0,h0,l1,h1,n,c)=>{ for(const t of [[[x0,l0],[x1,l1],[x1,h1]],[[x0,l0],[x1,h1],[x0,h0]]]) for(const [x,y] of t){ dg.p.push(x,y,z); dg.n.push(0,0,n); dg.c.push(c.r,c.g,c.b); } },
  railing=(x0,x1,z,y0,y1)=>{ const L=Math.abs(x1-x0), n=Math.max(1,Math.round(L/1.5)); for(const h of [.45,.8,.98]) tube([x0,y0+h,z],[x1,y1+h,z],h<.5?.022:.035,rail); for(let k=0;k<=n;k++){ const t=k/n, x=x0+(x1-x0)*t, y=y0+(y1-y0)*t; tube([x,y,z],[x,y+.98,z],.03,rail); } },
  railZ=(x,z0,z1,y)=>{ for(const h of [.45,.8,.98]) tube([x,y+h,z0],[x,y+h,z1],h<.5?.022:.035,rail); for(const z of [z0,(z0+z1)/2,z1]) tube([x,y,z],[x,y+.98,z],.03,rail); };
  const zl=118.75, zu=116.45, xe=-121.6, xw=-142.4, xt=-124.3, xw2=-144.4, xj=-126.4;
  slope(xe,xw,zl,W,.06,M,.4,tile); slope(xw,xt,zu,W,M,H,.5,tile);
  for(const s of [-1,1]){ slope(xe,xw,zl+s*(W/2+.07),.16,.26,M+.2,.66,con); slope(xw,xt,zu+s*(W/2+.07),.18,M+.22,H+.22,1.05,con); railing(xe,xw,zl+s*(W/2+.07),.26,M+.2); railing(xw,xt-(s<0?2.1:0),zu+s*(W/2+.07),M+.22,H+.22-(s<0?2.1*(H-M)/(xt-xw):0)); }
  // landing at the west end, and the one that joins the walkway at the top
  box(dg,(xw+xw2)/2,(zl+zu)/2,xw-xw2,zl-zu+W+.3,M-.45,.45,0,con); railZ(xw2+.08,zu-W/2,zl+W/2,M); railing(xw2+.08,xw,zl+W/2+.07,M,M); railing(xw2+.08,xw,zu-W/2-.07,M,M);
  box(dg,(xt+xj)/2+.05,114.6,xt-xj+.1,5.6,H-.45,.45,0,con); for(const x of [xt+.05,xj+.05]) railZ(x,113,x<-125?115.5:zu+W/2,H); railing(xj+2,xt+.05,zu+W/2+.07,H,H);
  // pillars
  for(const [x,y] of [[-128.8,H-.5],[-133.6,H-1],[-138.2,H-1.5]]) for(const s of [-1,1]) box(dg,x,zu+s*.72,.42,.42,0,y-.5,0,dark);
  box(dg,xt-.15,zu+.55,.75,.7,0,H-.45,0,dark); box(dg,xt-.15,113.9,.5,.5,0,H-.45,0,dark); box(dg,xj+.4,113.9,.5,.5,0,H-.45,0,dark); for(const z of [zu,zl]) box(dg,(xw+xw2)/2,z,.5,.5,0,M-.45,0,dark);
  // where you can walk, for walk.js: [x0,z0,x1,z1,y0,y1,width]
  (data.decks||(data.decks=[])).push([xe+.6,zl,xw,zl,0,M,W],[xw-.95,zu-.9,xw-.95,zl+.9,M,M,2.1],[xw-.2,zu,xt,zu,M,H,W],[xt-1,zu+.8,xt-1,111.5,H,H,2]); DBG.ramp=[xe,zl]; }
