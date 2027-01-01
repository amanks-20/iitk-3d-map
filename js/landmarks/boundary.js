// The red-brick wall around the campus. It follows the campus outline in OpenStreetMap (data.bound), steps aside where that line runs along a road,
// and opens wherever a road or path crosses. The line is real; the height and the pillar spacing are typical values, not measured.
{ const P=toPts(data.bound||[]), red=C('#bd5544'), base=C('#a0463a'), cap=C('#cdc6b9'), H=2.1, STEP=2;
  const near=bInfo.map(b=>({b,r:Math.max(...b.outer.map(p=>Math.hypot(p[0]-b.cx,p[1]-b.cz)))+3}));
  const gates=DP.filter(g=>g.t==='gate'||g.t==='lift_gate');
  const free=(x,z)=>!gates.some(g=>Math.hypot(g.x-x,g.z-z)<8.5)&&!roadAt(x,z)&&!roadAt(x+1,z)&&!roadAt(x-1,z)&&!roadAt(x,z+1)&&!roadAt(x,z-1)&&!near.some(({b,r})=>Math.hypot(b.cx-x,b.cz-z)<r&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>pip(x+a,z+c,b.outer)));
  const Q=[]; for(let i=0;i+1<P.length;i++){ const [a,b]=[P[i],P[i+1]], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/STEP)), nx=-(b[1]-a[1])/L, nz=(b[0]-a[0])/L; for(let k=0;k<n;k++){ const t=k/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; Q.push({x,z,nx,nz,o:free(x,z)?0:null}); } }
  const N=Q.length, start=Math.max(0,Q.findIndex(q=>q.o===0)), at=i=>Q[(start+i)%N];
  for(let i=0;i<N;){ if(at(i).o===0){ i++; continue; } let j=i; while(j<N&&at(j).o===null) j++;              // i..j: the line is on a road or a building
    if((j-i)*STEP>24){ let best=null; for(const s of [1,-1]) for(let d=1;d<=16;d++){ let hit=0; for(let k=i;k<j;k++){ const q=at(k); if(free(q.x+q.nx*s*d,q.z+q.nz*s*d)) hit++; } const sc=hit/(j-i)-d*.02; if(!best||sc>best.sc) best={sc,hit,s,d}; }   // a long run: move the wall to the kerb
      if(best.hit>(j-i)*.3) for(let k=i;k<j;k++){ const q=at(k), x=q.x+q.nx*best.s*best.d, z=q.z+q.nz*best.s*best.d; if(free(x,z)){ q.x=x; q.z=z; q.o=1; } } }
    i=j; }
  const runs=[]; let cur=null; for(let i=0;i<=N;i++){ const q=at(i), ok=i<N&&q.o!==null, last=cur&&cur[cur.length-1], mid=last&&(Math.hypot(last[0]-q.x,last[1]-q.z)>22||!free((last[0]+q.x)/2,(last[1]+q.z)/2));
    if(cur&&(!ok||mid)){ if(cur.length>3) runs.push(cur); cur=null; } if(ok) (cur||(cur=[])).push([q.x,q.z]); }
  const thin=r=>{ const out=[r[0]]; for(let i=1;i<r.length-1;i++){ const a=out[out.length-1], b=r[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1])||1; if(Math.abs((r[i][0]-a[0])*(b[1]-a[1])-(r[i][1]-a[1])*(b[0]-a[0]))/L>.06||Math.hypot(r[i][0]-a[0],r[i][1]-a[1])>60) out.push(r[i]); } out.push(r[r.length-1]); return out; };
  let len=0; data.walls=data.walls||[]; for(const r of runs){ const t=thin(r); data.walls.push(t); solidRibbon(dg,t,.42,0,.4,base); solidRibbon(dg,t,.3,.4,H,red,false); solidRibbon(dg,t,.46,H,H+.12,cap);
    let d=6; for(let i=0;i<r.length;i++){ const a=r[i], b=r[Math.min(i+1,r.length-1)], e=i===0||i===r.length-1; if(i<r.length-1){ const s=Math.hypot(b[0]-a[0],b[1]-a[1]); len+=s; d+=s; } markOcc(a[0],a[1],1.3);
      if(e||d>=8){ d=0; const c=r[Math.max(0,i-1)], ang=Math.atan2(b[1]-c[1],b[0]-c[0]), w=e?.8:.5; box(dg,a[0],a[1],w,w,0,H+(e?.55:.22),ang,red); box(dg,a[0],a[1],w+.16,w+.16,H+(e?.55:.22),.12,ang,cap); } } }
  DBG.wall={runs:runs.length,len:Math.round(len),outline:Math.round(N*STEP),ends:runs.map(r=>[r[0],r[r.length-1]].map(p=>p.map(Math.round)))}; }
