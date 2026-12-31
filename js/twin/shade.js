// Twin layer (Aman Kumar Singh): how much of a path is in shade at the time shown on the map, for "Shadiest" routes.
// A 2 m grid holds building and tree heights. From points along a path a ray goes towards the sun; if something taller is
// in the way, the point is in shade. Trees count as 80% shade, because sun gets through the leaves.
const navOpt={shade:false,nosteps:false};
const SH={b:null,t:null,key:'',dx:0,dz:0,tan:0,up:false,memo:new Map()};
function shadeGrid(){ if(SH.b) return; const n=OCC, cv=document.createElement('canvas'); cv.width=cv.height=n; const x=cv.getContext('2d',{willReadFrequently:true}); x.fillStyle='#000'; x.fillRect(0,0,n,n);
  for(const b of [...bInfo].sort((p,q)=>p.H-q.H)){ const v=Math.min(255,Math.round(b.H*4)); x.fillStyle=`rgb(${v},${v},${v})`; ctxPoly(x,b.b.r.map(toPts)); x.fill('evenodd'); }
  const d=x.getImageData(0,0,n,n).data; SH.b=new Uint8Array(n*n); SH.t=new Uint8Array(n*n); for(let i=0;i<n*n;i++) SH.b[i]=d[i*4];
  for(const t of trees){ const h=t[5]||(t[2]===1?10*t[3]:6.5*t[3]), r=t[6]||(t[2]===1?1.6:3.2)*t[3], i0=toPx(t[0])|0, j0=toPx(t[1])|0, k=Math.max(0,Math.round(r*pxPerM-.3)), v=Math.min(255,Math.round(h*4));
    for(let j=-k;j<=k;j++) for(let i=-k;i<=k;i++){ if(i*i+j*j>k*k+.5) continue; const a=i0+i,c=j0+j; if(a<0||c<0||a>=n||c>=n) continue; const q=c*n+a; if(SH.t[q]<v) SH.t[q]=v; } } }
function shadeSun(){ const s=sunPos(simMs), key=Math.round(simMs/600000)+''; if(key!==SH.key){ SH.key=key; SH.memo.clear(); }
  SH.up=s.alt>4; const d=dirFrom(s.alt,s.az); const l=Math.hypot(d.x,d.z)||1; SH.dx=d.x/l; SH.dz=d.z/l; SH.tan=Math.tan(s.alt*RAD); if(SH.up) shadeGrid(); return SH.up; }
// 0 = full sun, 1 = full shade, for someone standing at x,z
function shadeAt(x,z){ let best=0; const n=OCC, max=Math.min(120,45/SH.tan);
  for(let s=1;s<=max;s+=1.6){ const y=1.5+s*SH.tan, i=toPx(x+SH.dx*s)|0, j=toPx(z+SH.dz*s)|0; if(i<0||j<0||i>=n||j>=n) break; const q=j*n+i;
    if(SH.b[q]*.25>y) return 1; const th=SH.t[q]*.25; if(th>y&&y>th*.3) best=.8; }
  return best; }
function shadeLine(a,b,ty){ if(ty==='corridor') return 1; const L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/6)); let s=0; for(let k=0;k<n;k++){ const t=(k+.5)/n; s+=shadeAt(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t); } return s/n; }
function edgeShade(e,from){ const i=from===undefined?e.a:from, j=from===undefined?e.b:e.to, k=i<j?i*65536+j:j*65536+i; let v=SH.memo.get(k); if(v===undefined){ v=shadeLine(NAV.nodes[i],NAV.nodes[j],e.ty); SH.memo.set(k,v); } return v; }
function pathShade(P){ let s=0,L=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); s+=shadeLine(P[i-1],P[i])*d; L+=d; } return L?s/L:0; }
