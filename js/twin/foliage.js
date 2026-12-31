// Twin layer (Aman Kumar Singh): measured trees (data/trees.bin) and fuller tree shapes that get simpler with distance.
// Each measured tree: [x, z, shape, scale, , height m, crown radius m], nearest to the academic area first.
function measuredTrees(max){ if(!TWIN||!TWIN.treeBin||TWIN.treeBin.byteLength<6) return null;
  const v=new DataView(TWIN.treeBin), n=Math.min(max,v.byteLength/6|0), out=[];
  for(let i=0;i<n;i++){ const o=i*6, x=v.getUint16(o,true)/10-EXT, z=v.getUint16(o+2,true)/10-EXT, h=v.getUint8(o+4)/5, cr=v.getUint8(o+5)/20, q=hash2(x*10|0,z*10|0);
    const type=h>7&&cr<2.2&&q<0.5?1:q<0.72?0:2;            // tall and narrow: often an ashoka or eucalyptus shape
    out.push([x,z,type,cr/3.4,0,h,cr]); }
  return out; }
// crown shapes: 0 broad, 1 narrow, 2 round. A crown is a cluster of rounded clumps; the folds between them are darker
const treeGeo=(()=>{ const LOBES=[[],[],[]]; const rnd=rng(4242);
  [13,10,11].forEach((n,t)=>{ for(let i=0;i<n;i++){ const y=t===0?-.35+1.3*(i+.5)/n:-.9+1.85*(i+.5)/n, a=i*2.39996+rnd()*.5, r=Math.sqrt(Math.max(0,1-Math.min(1,y*y))); LOBES[t].push([new THREE.Vector3(Math.cos(a)*r,Math.min(1,y),Math.sin(a)*r).normalize(),.9+rnd()*.22]); } });
  const make=(type,det)=>{ const g=new THREE.IcosahedronGeometry(1,det), p=g.attributes.position, nr=g.attributes.normal, c=new Float32Array(p.count*3), d=new THREE.Vector3(), nn=new THREE.Vector3();
    const amt=det>1?1:det?.8:.45;
    for(let i=0;i<p.count;i++){ d.fromBufferAttribute(p,i).normalize(); let a=-1,b=-1,L=null;
      for(const [q,sz] of LOBES[type]){ const v=d.dot(q)*sz; if(v>a){ b=a; a=v; L=q; } else if(v>b) b=v; }
      const fold=THREE.MathUtils.smoothstep(a-b,0,.16), puff=THREE.MathUtils.smoothstep(a,.55,1);              // 0 in a fold, 1 on top of a clump
      const r=1-amt*(.3-.2*puff-.1*fold), v=d.clone().multiplyScalar(r); if(type===0&&v.y<0) v.y*=.62;          // flat-bottomed spreading crown
      if(type===1){ const t=(v.y+1)/2, w=Math.max(.12,1.12-t*.95); v.x*=w; v.z*=w; }
      p.setXYZ(i,v.x,v.y,v.z); const m=(.5+.5*THREE.MathUtils.smoothstep(d.y,-.75,.6))*(1-amt*.42*(1-fold*.6-puff*.4)); c[i*3]=c[i*3+1]=c[i*3+2]=m*1.06;
      nn.copy(d).addScaledVector(d.clone().sub(L),1.5*amt).normalize(); nr.setXYZ(i,nn.x,nn.y,nn.z); }
    g.setAttribute('color',new THREE.BufferAttribute(c,3)); return g; };
  return [0,1,2].map(t=>[make(t,isCoarse?2:4),make(t,1),make(t,0)]); })();
// trees are split into map squares, so squares out of view are skipped and far squares use the simple shapes
const treeCells=[]; const TREE_CELL=250;
let treeLodT=0; const _tc=new THREE.Vector3();
function stepTrees(now,force){ if(!force&&now-treeLodT<180) return; treeLodT=now; const far=liteLvl>0?.55:1;
  for(const c of treeCells){ const d=Math.max(0,_tc.set(c.x,0,c.z).distanceTo(camera.position)-TREE_CELL*.7), lv=d<200*far&&liteLvl<1?0:d<620*far?1:2;
    if(lv!==c.lv){ c.lv=lv; c.crowns.forEach((m,t)=>{ if(m) m.geometry=treeGeo[t][lv]; }); }
    c.trunk.visible=d<1500*far; } }
