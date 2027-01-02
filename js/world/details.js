// Shared night-glow geometry, metro viaduct, raised walkways, bridges, steps, fences, canal, bleachers, point features (gates, towers, fountains, kiosks…).
const nightHooks=[];
const dg=new Geo();                       // misc solids (vertex coloured)
const doorG=new Geo();                    // entrances (glow at night)
const glowW=new Geo(), glowS=new Geo(), glowC=new Geo(), glowF=new Geo();   // lit glass, lamp fittings, lit water (glow at night)
const xLamps=[];                          // extra small lamp posts for plazas
const flatD=new Geo();                    // flat ground markings
function offsets(pts,hw){ const n=pts.length,L=[],Rt=[];
  for(let i=0;i<n;i++){ const p=pts[i], pr=pts[Math.max(0,i-1)], nx=pts[Math.min(n-1,i+1)];
    let d1x=p[0]-pr[0],d1z=p[1]-pr[1],d2x=nx[0]-p[0],d2z=nx[1]-p[1]; const l1=Math.hypot(d1x,d1z)||1,l2=Math.hypot(d2x,d2z)||1;
    d1x/=l1;d1z/=l1;d2x/=l2;d2z/=l2; let dx,dz; if(i===0){dx=d2x;dz=d2z;} else if(i===n-1){dx=d1x;dz=d1z;} else {dx=d1x+d2x;dz=d1z+d2z;}
    const l=Math.hypot(dx,dz)||1; dx/=l;dz/=l; let m=hw; if(i>0&&i<n-1){ m=hw/Math.max(dx*d2x+dz*d2z,0.5); }
    L.push([p[0]-dz*m,p[1]+dx*m]); Rt.push([p[0]+dz*m,p[1]-dx*m]); }
  return [L,Rt]; }
function quad(g,a,b,y0,y1,col){ // vertical quad a->b
  let nx=a[1]-b[1], nz=b[0]-a[0]; const l=Math.hypot(nx,nz)||1; nx/=l; nz/=l;   // matches the corner order below, so the sun lights the right side
  const P=(p,y)=>{ g.p.push(p[0],y,p[1]); g.n.push(nx,0,nz); g.c.push(col.r,col.g,col.b); };
  P(a,y0);P(b,y0);P(b,y1); P(a,y0);P(b,y1);P(a,y1); }
function solidRibbon(g,pts,w,y0,y1,col,top=true,bottom=false){
  if(pts.length<2) return; const [L,Rt]=offsets(pts,w/2); const sc=col.clone().multiplyScalar(0.8);
  for(let i=0;i<pts.length-1;i++){
    if(top){ g.flat(L[i][0],L[i][1],Rt[i][0],Rt[i][1],Rt[i+1][0],Rt[i+1][1],y1,col); g.flat(L[i][0],L[i][1],Rt[i+1][0],Rt[i+1][1],L[i+1][0],L[i+1][1],y1,col); }
    if(bottom){ const bc=col.clone().multiplyScalar(0.55); g.flat(L[i][0],L[i][1],Rt[i][0],Rt[i][1],Rt[i+1][0],Rt[i+1][1],y0,bc); g.flat(L[i][0],L[i][1],Rt[i+1][0],Rt[i+1][1],L[i+1][0],L[i+1][1],y0,bc); }
    quad(g,L[i],L[i+1],y0,y1,sc); quad(g,Rt[i+1],Rt[i],y0,y1,sc); }
}
function prism(g,ring,y0,y1,col){ fillPoly(g,[ring],y1,col); const sc=col.clone().multiplyScalar(0.82);
  for(let i=0;i<ring.length;i++) quad(g,ring[i],ring[(i+1)%ring.length],y0,y1,sc); }
function flatRect(g,cx,cz,w,d,ang,y,col){ const c=Math.cos(ang),s=Math.sin(ang); const P=(x,z)=>[cx+x*c-z*s,cz+x*s+z*c];
  const q=[P(-w/2,-d/2),P(w/2,-d/2),P(w/2,d/2),P(-w/2,d/2)]; g.flat(q[0][0],q[0][1],q[1][0],q[1][1],q[2][0],q[2][1],y,col); g.flat(q[0][0],q[0][1],q[2][0],q[2][1],q[3][0],q[3][1],y,col); }
function ringFlat(g,cx,cz,r0,r1,y,col,seg=40){ for(let k=0;k<seg;k++){ const a=k/seg*Math.PI*2,b=(k+1)/seg*Math.PI*2;
  const A0=[cx+Math.cos(a)*r0,cz+Math.sin(a)*r0],A1=[cx+Math.cos(a)*r1,cz+Math.sin(a)*r1],B0=[cx+Math.cos(b)*r0,cz+Math.sin(b)*r0],B1=[cx+Math.cos(b)*r1,cz+Math.sin(b)*r1];
  g.flat(A0[0],A0[1],A1[0],A1[1],B1[0],B1[1],y,col); g.flat(A0[0],A0[1],B1[0],B1[1],B0[0],B0[1],y,col); } }
function markOcc(x,z,r){ oc.fillStyle='#fff'; oc.beginPath(); oc.arc(toPx(x),toPx(z),Math.max(1,r*pxPerM),0,7); oc.fill(); }
function nearestRoad(x,z,maxD=30){ let best=null,bd=maxD;
  for(const v of vehicular) for(let i=0;i<v.pts.length-1;i++){ const a=v.pts[i],b=v.pts[i+1]; const dx=b[0]-a[0],dz=b[1]-a[1],L=dx*dx+dz*dz; if(!L) continue;
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/L)); const d=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
    if(d<bd){ bd=d; best={ang:Math.atan2(dz,dx),w:v.w,d,px:a[0]+t*dx,pz:a[1]+t*dz,n:v.n}; } }
  return best; }
function wayAt(x,z){ let best=null,bd=1e9; for(const r of data.roads){ const p=r.p; for(let i=0;i+3<p.length;i+=2){ const ax=p[i],az=p[i+1],bx=p[i+2],bz=p[i+3]; if(Math.abs(ax-x)>250&&Math.abs(bx-x)>250) continue;
  const dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz; if(!L) continue; const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/L)); const d=Math.hypot(x-ax-t*dx,z-az-t*dz), Ls=Math.sqrt(L); if(d<bd-0.3||(d<bd+0.3&&best&&Ls>best.L)){ bd=Math.min(d,bd); best={ang:Math.atan2(dz,dx),w:(ROAD[r.t]?ROAD[r.t][0]:4),d,t:r.t,L:Ls}; } } } return best; }   // at a bend, follow the longer segment
const stdMat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,...o});
function addMesh(geo,mat,x,y,z,ry=0){ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.rotation.y=ry; m.castShadow=true; m.receiveShadow=true; scene.add(m); return m; }
const DL=data.dlines||[], DP=data.dpts||[];

// ---- Orange Line metro viaduct
{
  const deck=C('#d4cfc6'), orange=C('#ec7a2a'), pier=C('#c9c3b8'), railC=C('#55585e');
  const metro=DL.filter(l=>l.t==='metro').map(l=>toPts(l.p));
  for(const pts of metro){
    solidRibbon(dg,pts,9,9.4,11.2,deck,true,true);
    solidRibbon(dg,pts,9.25,10.2,10.8,orange,false);
    for(const s of [-1.75,1.75]){ const [L]=offsets(pts,s); solidRibbon(dg,L,0.22,11.2,11.42,railC); }
    for(const s of [-4.3,4.3]){ const [L]=offsets(pts,s); solidRibbon(dg,L,0.3,11.2,12.3,deck); }
    walk(pts,30,10,(x,z,dx,dz)=>{ const ang=Math.atan2(dz,dx); box(dg,x,z,2.2,2.4,0,8.4,ang,pier); box(dg,x,z,2.6,7.5,8.4,1.0,ang,pier); markOcc(x,z,3); });
  }
  const st=data.places.find(p=>/metro station/i.test(p.n));
  if(st && metro.length){ let best=null,bd=1e9; for(const pts of metro) for(let i=0;i<pts.length-1;i++){ const a=pts[i],b=pts[i+1]; const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2; const d=Math.hypot(mx-st.x,mz-st.z); if(d<bd){bd=d;best=Math.atan2(b[1]-a[1],b[0]-a[0]);} }
    if(bd<300){ box(dg,st.x,st.z,135,24,7.2,9.6,best,C('#ebe6dc')); box(dg,st.x,st.z,135.5,24.4,15.2,0.9,best,orange); box(dg,st.x,st.z,140,27,16.8,0.6,best,C('#9fa6ad'));
      for(const s of [-1,1]) box(dg,st.x+Math.cos(best+Math.PI/2)*s*22,st.z+Math.sin(best+Math.PI/2)*s*22,10,7,0,7.2,best,C('#e1dbd0')); st.y=19; } }
}
// ---- raised academic-area walkways & covered corridors
const SKY=2.6;   // the raised walkway is level all the way, and the library landing and the ramp join it at this height (an estimate from photos: people walk under it with a little room to spare)
let walkUnder;   // builds the underside of a walkway; also used by landmarks/library.js
{
  const deck=C('#aaa59b'), roof=C('#9e9a91'), post=C('#8f8b83'); // raw grey concrete, as on campus
  const items=[];
  for(const r of data.roads) if(r.lv && r.b){ const pts=toPts(r.p), open=/Academic Area Corridors/.test(r.n||''), y=open?SKY:Math.max(1,r.lv)*4.2, k=pts.findIndex(p=>Math.hypot(p[0]+71.5,p[1]-110.2)<1);
    if(open) for(const p of pts) { if(Math.hypot(p[0]+205.3,p[1]-182.4)<1) p[1]=178.4; if(p[0]<-330&&Math.abs(p[1]-113.7)<1){ p[0]=-221; p[1]=111.49; } }   // the last 4 m are steps up to the lecture halls: landmarks/library.js
    if(k<0) items.push({pts,y,open}); else if(open) items.push({pts:[...pts.slice(0,k),[-40,110.3]],y,open},{pts:[[-118,111.3],...pts.slice(k+1)],y,open}); }   // the stretch at the P K Kelkar Library, which meets the landing of its stairs, is built in landmarks/library.js
  const insideB=(x,z)=>bInfo.some(b=>Math.abs(b.cx-x)<150&&Math.abs(b.cz-z)<150&&pip(x,z,b.outer));
  for(const l of DL) if(l.t==='corridor'){ const pts=toPts(l.p); let n=0,inn=0; walk(pts,3,0,(x,z)=>{ n++; if(insideB(x,z)) inn++; }); if(n && inn/n>0.4) continue; items.push({pts,y:(l.lv||0)*4.2}); }
  // the main walkway is open to the sky, with concrete walls about 1 m high (from photos); walls stop where another walkway or the ramp joins
  const segD=(x,z,P)=>{ let m=1e9; for(let i=0;i<P.length-1;i++){ const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))); m=Math.min(m,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)); } return m; };
  const wallC=C('#aaa496'), cope=C('#bdb7a9'), decks=data.decks||(data.decks=[]), sl=['#c9c2b2','#bdb6a7','#8f897e','#837d73'].map(c=>C(c)), stain=C('#4a463f'), cream=C('#d3c8ae'), capC=C('#6f6a60');
  // one straight piece of the paving: four square slabs across, light and dark by turns; and one of the walls: cream plaster, black with damp at the foot and under the dark cap (from photos)
  const paveRun=(a,b,y,k0)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/.7)), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, P=(t,o)=>[a[0]+ux*t-uz*o,a[1]+uz*t+ux*o];
    for(let k=0;k<n;k++) for(let j=0;j<4;j++){ const t0=L*k/n+.012, t1=L*(k+1)/n-.012, o=-1.4+j*.7, h=hash2(Math.round(a[0]*3)+k,j+Math.round(a[1])), c=sl[((k+k0+j)%2?2:0)+(h<.5?0:1)], q=[P(t0,o+.012),P(t1,o+.012),P(t1,o+.688),P(t0,o+.688)]; dg.flat(...q[0],...q[1],...q[2],y,c); dg.flat(...q[0],...q[2],...q[3],y,c); } return n; };
  const shade=(a,b,ya,yb,ca,cb)=>{ let nx=a[1]-b[1], nz=b[0]-a[0]; const l=Math.hypot(nx,nz)||1; nx/=l; nz/=l; const P=(p,y,c)=>{ dg.p.push(p[0],y,p[1]); dg.n.push(nx,0,nz); dg.c.push(c.r,c.g,c.b); }; P(a,ya,ca); P(b,ya,ca); P(b,yb,cb); P(a,ya,ca); P(b,yb,cb); P(a,yb,cb); };
  const plaster=(a,b,y)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/1.2)), nx=-(b[1]-a[1])/L*.1, nz=(b[0]-a[0])/L*.1, P=(t,s)=>[a[0]+(b[0]-a[0])*t+nx*s,a[1]+(b[1]-a[1])*t+nz*s];
    for(let k=0;k<n;k++) for(const s of [-1,1]){ const r=hash2(Math.round(a[0]*7+k*3),Math.round(a[1]*7)+s), h=.24+r*.34, p=P(k/n,s), q=P((k+1)/n,s), A=s>0?p:q, B=s>0?q:p, c=r>.86?stain.clone().lerp(cream,.7):cream; shade(A,B,y,y+h,stain,c); shade(A,B,y+h,y+.82,c,c); shade(A,B,y+.82,y+.95,c,stain); } };
  // below the walkway (photo of 20 February 2025, taken under the junction by the Western Block): warm brown concrete overhead with a beam at each pair of pillars, and pale stone slabs on the ground
  // these faces never see the sun, so their normals lean upwards to catch the light of the sky; otherwise they turn black
  const beamC=C('#665c4f'), ceilC=C('#776c5d'), pilC=C('#8f846f'), joint=C('#8a8376'), slabs=['#bdb09a','#c7baa3','#b1a691'].map(c=>C(c));
  const cars=data.roads.filter(r=>!r.lv&&ROAD[r.t]&&ROAD[r.t][0]>=4.5).map(r=>[toPts(r.p),ROAD[r.t][0]/2+.3]), onRoad=(x,z)=>cars.some(([P,w])=>segD(x,z,P)<w);
  // q: four corners, o: the side it is seen from, n: the normal used for light
  const face=(q,o,n,c)=>{ const e=[0,1,2].map(i=>q[1][i]-q[0][i]), f=[0,1,2].map(i=>q[2][i]-q[0][i]), d=(e[1]*f[2]-e[2]*f[1])*o[0]+(e[2]*f[0]-e[0]*f[2])*o[1]+(e[0]*f[1]-e[1]*f[0])*o[2]; for(const k of d>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]){ dg.p.push(...q[k]); dg.n.push(...n); dg.c.push(c.r,c.g,c.b); } };
  const under=walkUnder=(pts,y,floor=true)=>{ const yb=y-.37;
    for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]); if(L<.5) continue; const ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, P=(t,o,h)=>[a[0]+ux*t-uz*o,h,a[1]+uz*t+ux*o];
      face([P(0,-1.5,yb),P(L,-1.5,yb),P(L,1.5,yb),P(0,1.5,yb)],[0,-1,0],[0,.95,.3],ceilC); for(const o of [-1.38,1.38]) face([P(0,o-.12,yb-.1),P(L,o-.12,yb-.1),P(L,o+.12,yb-.1),P(0,o+.12,yb-.1)],[0,-1,0],[0,.9,.4],beamC), face([0,1].flatMap(i=>{ const v=o-.12*Math.sign(o); return i?[P(L,v,yb),P(L,v,yb-.1)]:[P(0,v,yb-.1),P(0,v,yb)]; }),[uz*Math.sign(o),0,-ux*Math.sign(o)],[0,.9,.4],beamC);
      const n=floor?Math.max(1,Math.round(L/.9)):0; for(let k=0;k<n;k++) for(let j=0;j<3;j++){ const t0=L*k/n+.012, t1=L*(k+1)/n-.012, o=-1.62+j*1.08, c=slabs[Math.floor(hash2(Math.round(a[0])+k,j+Math.round(a[1]))*3)%3], x=a[0]+ux*(t0+t1)/2, z=a[1]+uz*(t0+t1)/2; if(onRoad(x,z)) continue; const q=[P(t0,o+.012,0),P(t1,o+.012,0),P(t1,o+1.068,0),P(t0,o+1.068,0)].map(p=>[p[0],p[2]]), g=[P(t0-.012,o,0),P(t1+.012,o,0),P(t1+.012,o+1.08,0),P(t0-.012,o+1.08,0)]; dg.flat(g[0][0],g[0][2],g[1][0],g[1][2],g[2][0],g[2][2],.15,joint); dg.flat(g[0][0],g[0][2],g[2][0],g[2][2],g[3][0],g[3][2],.15,joint); dg.flat(...q[0],...q[1],...q[2],.17,c); dg.flat(...q[0],...q[2],...q[3],.17,c); } }
    walk(pts,5.5,1.5,(x,z,dx,dz)=>{ const P=(u,v,h)=>[x+dx*u-dz*v,h,z+dz*u+dx*v], w=.17; for(const s of [-1.3,1.3]) for(const [u0,v0,u1,v1] of [[-w,-w,-w,w],[w,w,w,-w],[w,-w,-w,-w],[-w,w,w,w]]){ const nx=(u0+u1)/2/w, nv=(v0+v1)/2/w; face([P(u0,s+v0,0),P(u1,s+v1,0),P(u1,s+v1,yb),P(u0,s+v0,yb)],[dx*nx-dz*nv,0,dz*nx+dx*nv],[(dx*nx-dz*nv)*.6,.8,(dz*nx+dx*nv)*.6],pilC); }
      face([P(-.15,-1.3,yb-.16),P(.15,-1.3,yb-.16),P(.15,1.3,yb-.16),P(-.15,1.3,yb-.16)],[0,-1,0],[0,.9,.4],beamC); for(const d of [-1,1]) face((d>0?[[.15,1.3],[.15,-1.3]]:[[-.15,-1.3],[-.15,1.3]]).flatMap(([u,v],i)=>i?[P(u,v,yb),P(u,v,yb-.16)]:[P(u,v,yb-.16),P(u,v,yb)]),[dx*d,0,dz*d],[dx*d*.5,.85,dz*d*.5],beamC); }); };
  for(const it of items){ if(!it.open) continue; const {pts,y}=it; solidRibbon(dg,pts,3.0,y-.35,y-.06,deck,true,true); for(let i=0,k=0;i<pts.length-1;i++){ decks.push([...pts[i],...pts[i+1],y,y,2.3]); k+=paveRun(pts[i],pts[i+1],y,k); }
    for(const s of [-1.45,1.45]){ const [L]=offsets(pts,s); let run=[]; const flush=()=>{ if(run.length>1){ const q=run.filter((p,i)=>i===0||i===run.length-1||p[2]); solidRibbon(dg,q,.18,y-.35,y+.95,wallC); solidRibbon(dg,q,.34,y+.95,y+1.07,capC,true,true); for(let i=0;i<q.length-1;i++) plaster(q[i],q[i+1],y); } run=[]; };
      for(let i=0;i<L.length-1;i++){ const a=L[i],b=L[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.5)); for(let k=i?1:0;k<=n;k++){ const x=a[0]+(b[0]-a[0])*k/n, z=a[1]+(b[1]-a[1])*k/n; if((x>-126.3&&x<-124.4&&z>112&&z<114)||(x>-206.1&&x<-204&&z<110.5&&z>108.5)||items.some(o=>o!==it&&o.open&&segD(x,z,o.pts)<1.35)) flush(); else run.push([x,z,k===n]); } } flush(); }
    under(pts,y); }
  for(const it of items){ const {pts,y}=it; if(pts.length<2||it.open) continue;
    if(y>0) solidRibbon(dg,pts,3.0,y-0.4,y,deck,true,true);
    solidRibbon(dg,pts,4.0,y+2.6,y+3.3,roof,true,true); if(y>0) for(const s of [-1.45,1.45]){ const [L]=offsets(pts,s); solidRibbon(dg,L,0.18,y,y+1.0,deck); }
    walk(pts,7,1.5,(x,z,dx,dz)=>{ for(const s of [-1.35,1.35]) box(dg,x-dz*s,z+dx*s,0.3,0.3,0,y+3,Math.atan2(dz,dx),post); });
  }
}
// ---- bridges: parapet walls
{
  const par=C('#cfc8bb');
  for(const r of data.roads){ if(!r.b || r.lv) continue; const sp=ROAD[r.t]; if(!sp) continue; const pts=toPts(r.p); if(pts.length<2) continue;
    const hw=sp[0]/2+(sp[1]===1?1.5:0.25);
    for(const s of [-hw,hw]){ const [L]=offsets(pts,s); solidRibbon(dg,L,0.35,0.15,1.25,par); } }
}
// ---- steps: tread stripes
{
  const tread=C('#a9977a');
  for(const r of data.roads){ if(r.t!=='steps') continue; const pts=toPts(r.p); const w=ROAD.steps[0];
    walk(pts,0.7,0.3,(x,z,dx,dz)=>{ flatRect(flatD,x,z,0.16,w,Math.atan2(dz,dx),0.24,tread); }); }
}
// ---- fences, walls, hedges
for(const l of DL){ const pts=toPts(l.p);
  if(l.t==='fence'&&Math.hypot(pts[0][0]+274.9,pts[0][1]+910.2)<3) continue;   // the geodesy station's chain-link fence: labs-north.js draws it
  if(l.t==='fence') solidRibbon(dg,pts,0.12,0,1.8,C('#7d8579'));
  else if(l.t==='wall'||l.t==='retaining_wall') solidRibbon(dg,pts,0.35,0,2.1,C('#ddd2bf'));
  else if(l.t==='hedge') solidRibbon(dg,pts,1.3,0,1.3,C('#4f8a3c'));
}
// ---- canal & ditch
{
  const bank=new Geo(), wat=new Geo();
  for(const l of DL){ if(l.t!=='canal'&&l.t!=='ditch'&&l.t!=='drain'&&l.t!=='stream') continue; const pts=toPts(l.p); const w=l.w||(l.t==='canal'?15:2.6);
    ribbon(bank,pts,w+(l.t==='canal'?5:1.4),0.06,C('#bba97e'),false); ribbon(wat,pts,w,0.11,null,false);
    oc.lineWidth=(w+6)*pxPerM; ctxLine(oc,pts); oc.stroke(); }
  addOverlay(bank,null,4.2);
  if(wat.p.length){ const m=new THREE.Mesh(wat.build(),makeWater(0x3a7f8f)); m.renderOrder=6.2; m.receiveShadow=true; scene.add(m); }
}
// ---- bleachers (stepped)
for(const a of data.areas){ if(a.t!=='bleachers') continue; const r=toPts(a.r[0]); const foy=r[0][0]>-115&&r[0][0]<-90&&r[0][1]>268&&r[0][1]<290; if(foy) continue;   // the theatre beside L20 has its own model (lecture-halls.js)
 
  for(let k=0;k<4;k++){ const ring=k?offsetRing(r,k*1.3):r; prism(dg,ring,0,(k+1)*0.75,foy?(k%2?C('#b39a7a'):C('#d6c6a8')):(k%2?C('#3d6fd6'):C('#d6d2ca'))); } oc.fillStyle='#fff'; ctxPoly(oc,[r]); oc.fill(); }
// ---- point features
const towerMat=stdMat(0xd9d5cc), tankMat=stdMat(0xcfd8dc), steelMat=stdMat(0xa3a9af), redMat=stdMat(0xc8453a), whiteMat=stdMat(0xf1efe9),
      stoneMat=stdMat(0xd8cfbd), waterMat=new THREE.MeshStandardMaterial({color:0x4aa0c8,roughness:0.1,metalness:0.2}),
      sprayMat=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:0.55,depthWrite:false});
  { const wc0=new THREE.Color(0x4aa0c8), wc1=new THREE.Color(0x1d3a52); nightHooks.push(n=>{ waterMat.color.copy(wc0).lerp(wc1,n*0.85); waterMat.roughness=0.1+0.55*n; waterMat.metalness=0.2-0.2*n; waterMat.envMapIntensity=1-0.7*n; sprayMat.opacity=0.55-0.3*n; }); }
const powerTowers=[];
const poiIcons=[];
for(const d of DP){
  const {x,z}=d;
  if(d.t==='water_tower'){ const r=Math.min(9,Math.max(4,d.r||5));
    addMesh(new THREE.CylinderGeometry(r*0.3,r*0.4,18,10),towerMat,x,9,z);
    addMesh(new THREE.CylinderGeometry(r,r*0.82,7,16),tankMat,x,21.5,z);
    addMesh(new THREE.ConeGeometry(r*1.04,2.6,16),towerMat,x,26.3,z); markOcc(x,z,r); }
  else if(d.t==='comm_tower'){ const H=44, n=6; for(let i=0;i<n;i++){ const r0=1.9*(1-i/n)+0.35, r1=1.9*(1-(i+1)/n)+0.35;
      addMesh(new THREE.CylinderGeometry(r1,r0,H/n,4),i%2?whiteMat:redMat,x,H/n*(i+0.5),z,Math.PI/4); }
    addMesh(new THREE.CylinderGeometry(1.6,1.6,0.4,8),steelMat,x,H*0.72,z); markOcc(x,z,3); }
  else if(d.t==='power_tower') powerTowers.push([x,z,null]);
  else if(d.t==='helipad'){ const pad=C('#cbc9c2'), yl=C('#e8c34d'), wh=C('#f6f4ee');
    disc(flatD,x,z,10.5,0.2,pad,40); ringFlat(flatD,x,z,8.4,9.2,0.23,yl);
    flatRect(flatD,x-2.1,z,0.95,6.2,0,0.25,wh); flatRect(flatD,x+2.1,z,0.95,6.2,0,0.25,wh); flatRect(flatD,x,z,3.3,0.95,0,0.25,wh); markOcc(x,z,11); }
  else if(d.t==='fountain'){ const s=Math.min(2.2,Math.max(1,(d.r||3.6)/3.6));
    addMesh(new THREE.CylinderGeometry(3.6*s,3.9*s,0.8,24),stoneMat,x,0.4,z);
    addMesh(new THREE.CylinderGeometry(3.25*s,3.25*s,0.12,24),waterMat,x,0.78,z);
    addMesh(new THREE.CylinderGeometry(0.35,0.55,1.9,10),stoneMat,x,1.2,z);
    spouts.push({x,z,y:2.1,w:.86,h:1.5*s,r:1.9*s}); markOcc(x,z,4*s); }
  else if(d.t==='planter'){ box(dg,x,z,2.6,1.3,0,0.7,0,C('#b9a894')); bushes.push([x,z,0.9,0.7]); }
  else if(d.t==='bus'){ const nr=nearestRoad(x,z,25); const ang=nr?nr.ang:0; const c=C('#3c6e8f');
    box(dg,x,z,4.6,2.0,2.6,0.18,ang,c); box(dg,x-Math.cos(ang+Math.PI/2)*0.9,z-Math.sin(ang+Math.PI/2)*0.9,4.4,0.1,0,2.6,ang,C('#bfd5df'));
    for(const s of [-2.1,2.1]) box(dg,x+Math.cos(ang)*s,z+Math.sin(ang)*s,0.15,0.15,0,2.6,ang,c);
    poiIcons.push({t:'bus',x,z}); }
  else if(d.t==='gate'&&/Academic Area Gate 3/.test(d.n||'')) ;   // modelled in js/landmarks/gate3.js
  else if(d.t==='gate'||d.t==='lift_gate'){ const wy=d.t==='gate'?wayAt(x,z):null; const nr=wy&&wy.d<6?{ang:wy.ang,w:Math.max(3,wy.w)}:nearestRoad(x,z,25); const ang=nr?nr.ang:0, w=nr?nr.w+2.6:6;
    const cx=Math.cos(ang+Math.PI/2), cz=Math.sin(ang+Math.PI/2);
    if(d.t==='gate'&&d.n&&/Academic Area Gate/.test(d.n)){ // red-brick pillars, open iron gates and a small tiled guard room
      const br=C('#a24e39'), cap=C('#ddd6c8'), iron=C('#26292d');
      for(const s of [-1,1]){ const px=x+cx*s*(w/2+0.7), pz=z+cz*s*(w/2+0.7); box(dg,px,pz,1.3,1.3,0,3.0,ang,br); box(dg,px,pz,1.6,1.6,3.0,0.3,ang,cap); box(dg,px,pz,0.5,0.5,3.3,0.35,ang,cap);
        const L=w/2*0.95, c0=Math.cos(ang), s0=Math.sin(ang); // leaf swung open, lying along the kerb
        for(const yy of [0.2,1.1,2.0]) box(dg,px+c0*(L/2+0.7),pz+s0*(L/2+0.7),L,0.07,yy,0.09,ang,iron);
        for(let k=0;k<=Math.round(L/0.35);k++){ const t=0.7+k*0.35; box(dg,px+c0*t,pz+s0*t,0.05,0.05,0.1,2.05,ang,iron); } }
      let sd=0; for(const s of [1,-1]){ const gx=x+cx*s*(w/2+3.4), gz=z+cz*s*(w/2+3.4); if(!roadAt(gx,gz)&&!roadAt(gx+cx*s*1.4,gz+cz*s*1.4)&&!bInfo.some(b=>Math.abs(b.cx-gx)<90&&Math.abs(b.cz-gz)<90&&pip(gx,gz,b.outer))){ sd=s; break; } }
      if(sd){ const gx=x+cx*sd*(w/2+3.4), gz=z+cz*sd*(w/2+3.4); box(dg,gx,gz,2.6,2.6,0,2.6,ang,br); box(dg,gx-cx*sd*1.31,gz-cz*sd*1.31,1.2,0.06,1.1,0.9,ang,C('#2b3640'));
        box(dg,gx,gz,3.0,3.0,2.6,0.2,ang,C('#cfc8bb')); box(dg,gx,gz,2.2,2.2,2.8,0.45,ang,C('#b4553a')); markOcc(gx,gz,2.5); } }
    else if(d.t==='gate'&&x>1100&&x<1120) ;   // the main gate itself is modelled in js/landmarks/gates.js
    else if(d.t==='gate'){ const pc=C('#d9cdb4'); for(const s of [-1,1]) box(dg,x+cx*s*(w/2+0.6),z+cz*s*(w/2+0.6),1.1,1.1,0,d.n?4.6:2.6,ang,pc);
      if(d.n){ box(dg,x,z,1.0,w+2.4,4.6,1.0,ang,pc); } }
    else { box(dg,x+cx*(-w/2-0.5),z+cz*(-w/2-0.5),0.45,0.45,0,1.2,ang,C('#3b4048'));
      const n=Math.max(2,Math.round(w)); for(let i=0;i<n;i++){ const t=-w/2+(i+0.5)*w/n; box(dg,x+cx*t,z+cz*t,0.14,w/n,1.0,0.14,ang,i%2?C('#f1efe9'):C('#d0372b')); }
      if(x>900&&Math.abs(z-297)<40){ const gx=x+cx*(-w/2-3.0), gz=z+cz*(-w/2-3.0); box(dg,gx,gz,3.6,3.6,0,0.5,ang,C('#d9d4ca')); box(dg,gx,gz,3.4,3.4,0.5,2.5,ang,C('#7f93a6'));
        for(const [ox,oz] of [[1.72,0],[-1.72,0],[0,1.72],[0,-1.72]]) box(dg,gx+Math.cos(ang)*ox-Math.sin(ang)*oz,gz+Math.sin(ang)*ox+Math.cos(ang)*oz,oz?2.2:0.08,oz?0.08:2.2,1.25,1.25,ang,C('#2b3640'));
        box(dg,gx,gz,3.9,3.9,3.0,0.18,ang,C('#e9e6df')); box(dg,gx,gz,3.9,3.9,3.18,0.42,ang,C('#2f8f6b')); markOcc(gx,gz,2.5); }
      else { const gx=x+cx*(-w/2-2.6), gz=z+cz*(-w/2-2.6); box(dg,gx,gz,2.2,2.2,0,2.6,ang,C('#e8e0d0')); box(dg,gx,gz,2.8,2.8,2.6,0.25,ang,C('#a95a3e')); } } }
  else if(['toilets','water','bike','ev','post','atm','hydrant'].includes(d.t)) poiIcons.push({t:d.t,x,z});
}

// ================= hand-made models (from photos) =================
