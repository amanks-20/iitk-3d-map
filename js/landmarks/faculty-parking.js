// The car park between the library and the Faculty Building: cars in rows that fill and empty with the clock, hedges round the island, and the tall lamps.
// From photos of 2024 and 2025: two rows nose to nose, a row against the library's brick wall, a few along the trees on the east side and by the Faculty Building. The ground itself is drawn in js/world/roads.js (LOT).
{ const R=rng(77), L=[], [xa,xb,zc]=LOT.rows, paint=['#f4f3ef','#f4f3ef','#f4f3ef','#c9ccce','#c9ccce','#b9bdc0','#8d9196','#5b6066','#2c2f34','#23324a','#3f5f86','#8a1f2c','#b3262b','#9fc0cf','#e0672a'].map(C);
  const park=(x,z,h)=>L.push([x+(R()-.5)*.22,z+(R()-.5)*.4,h+(R()-.5)*.05+(R()<.25?Math.PI:0),paint[R()*paint.length|0],1+R()*.13]);
  for(let x=xa+1.28;x<xb;x+=2.57){ park(x,zc-2.5,Math.PI); park(x,zc+2.5,0); }                                        // two rows, nose to nose
  for(let x=-98.65;x<-71;x+=2.7) if(Math.abs(x+79.4)>2.6) park(x,LOT.wall-.5,Math.PI);                                // nose to the library wall, leaving its doorway free
  for(let z=45.4;z<71;z+=2.8) if(R()>.25) park(LOT.edge,z,-Math.PI/2);                                                // nose to the trees
  for(const z of [58.5,73.6,79]) park(LOT.x0+.4,z,0); park(-82,50,0); park(-90.2,47.5,Math.PI);                 // beside the Faculty Building, and by the hedge
  for(let i=L.length-1;i>0;i--){ const j=R()*(i+1)|0; [L[i],L[j]]=[L[j],L[i]]; }
  const m=carMesh(L); DBG.lotCars=m;
  // cars come from 8 in the morning, stay till 5 or 6, drop to about half in the evening, and almost none is left after midnight (from someone who studied here; the exact numbers are a guess)
  byClock(m,[[0,.04],[7.5,.04],[8,.15],[9,.75],[10,1],[17,1],[18.5,.65],[20,.5],[22,.35],[24,.04]]);
  // a white saloon by the Faculty Building, there while the senior professor in front of the library is (see js/world/campus-life.js)
  byClock(carMesh([[LOT.x0+.4,64.6,0,C('#f6f6f3')]],carShape(true)),[[0,0],[8.4,0],[8.6,1],[18.4,1],[18.6,0],[24,0]]);
  // clipped hedges and round shrubs
  const B=[], gr=['#4f6b34','#5d7a3c','#465f2f','#6b8743'], blob=(x,z,s,y=.3,h=.8)=>B.push([x,y,z,s,h,gr[R()*4|0]]), ring=(x0,x1,z0,z1,r)=>{ const P=[]; for(const [cx,cz,a] of [[x1-r,z1-r,0],[x0+r,z1-r,1],[x0+r,z0+r,2],[x1-r,z0+r,3]]) for(let k=0;k<=5;k++){ const t=(a+k/5)*Math.PI/2; P.push([cx+Math.cos(t)*r,cz+Math.sin(t)*r]); } for(let i=0;i<P.length;i++){ const a=P[i], b=P[(i+1)%P.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(l/.75)); for(let k=0;k<n;k++) blob(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,.48+R()*.08); } };
  const [ix,ia,ib,ir]=LOT.isl; ring(ix-ir+.4,ix+ir-.4,ia-ir+.4,ib+ir-.4,ir-.5); ring(-113.4,-95,46.6,54.6,2);
  for(const [x,z,s] of [[ix,46,1.5],[ix+.3,51.5,1.1],[ix-.2,58,1.5],[ix,63.5,.9],[-97.6,52.2,1.6],[-98.4,49.4,1.2],[-110,49.6,1]]) for(let k=0;k<7;k++) blob(x+(R()-.5)*s,z+(R()-.5)*s,s*(.5+R()*.3),.5+R()*s*.9,1);
  const im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({flatShading:true}),B.length), o=new THREE.Object3D(); B.forEach((b,i)=>{ o.position.set(b[0],b[1],b[2]); o.rotation.set(R()*6,R()*6,0); o.scale.setScalar(b[3]); o.scale.y*=b[4]; o.updateMatrix(); im.setMatrixAt(i,o.matrix); im.setColorAt(i,C(b[5])); }); im.castShadow=im.receiveShadow=true; im.computeBoundingSphere(); scene.add(im);
  // lamps with three arms on a concrete foot
  for(const [x,z] of [[(xa+xb)/2,zc],[ix,ib-.4]]){ const w=C('#d9dcdd'); box(dg,x,z,.55,.55,0,.6,0,C('#a9a497')); tube([x,.5,z],[x,8.2,z],.09,w); box(dg,x,z,.3,.34,6.9,.7,0,w); for(let k=0;k<3;k++){ const a=.5+k*2.094, c=Math.cos(a), s=Math.sin(a); tube([x,7.9,z],[x+c*2.4,8.9,z+s*2.4],.05,w); box(glowS,x+c*2.5,z+s*2.5,.6,.2,8.87,.07,a,C('#fff6e0')); } markOcc(x,z,.6); } }
