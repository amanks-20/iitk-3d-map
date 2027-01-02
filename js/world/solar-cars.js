// Ground solar farm and parked cars.
// solar farm on the ground
for(const rings of solarAreas) gridInPoly(rings,5.2,5.5,3,(x,z,ang)=>panels.push([x,z,1.3,ang,5,2.6]));
// parked cars
// one car shape: body, windows, wheels and lights in one piece; the paint colour is set per car
const carShape=city=>{ const g=new Geo(), W=C('#ffffff'), K=C('#20262c'), T=C('#17181a'), H=C('#9a9da1'), q=(a,b,c,d,col)=>{ g.tri(...a,...b,...c,col); g.tri(...a,...c,...d,col); };
  const loft=(P,w0,w1,col,ends)=>{ const n=P.length, v=(i,s)=>{ const p=P[i%n]; return [s*p[2],p[1],p[0]]; }; for(let i=0;i<n;i++) q(v(i,-1),v(i,1),v(i+1,1),v(i+1,-1),ends?ends(i):col); for(const s of [-1,1]) for(let i=1;i<n-1;i++) s>0?g.tri(...v(0,s),...v(i,s),...v(i+1,s),col):g.tri(...v(0,s),...v(i+1,s),...v(i,s),col); };
  if(city){ // a four-door saloon with a separate boot, 4.5 m long (a Honda City's proportions; no badge, blank plates)
    loft([[-2.17,.3,.82],[-2.27,.56,.86],[-2.15,.77,.84],[-1.08,.95,.83],[1.25,.99,.83],[2.12,1,.81],[2.27,.9,.83],[2.25,.5,.86],[2.17,.3,.82]],0,0,W); loft([[-1.2,.93,.8],[-.32,1.42,.63],[.72,1.45,.63],[1.62,.98,.77]],0,0,K,i=>i===1?W:K);
    for(const s of [-1,1]){ for(const [a,b] of [[.18,.18],[.66,1.12]]) q([s*.645,1.43,a-.05],[s*.645,1.43,a+.05],[s*.81,.95,b+.06],[s*.81,.95,b-.06],W); q([s*.868,.36,-.95],[s*.868,.36,.95],[s*.868,.3,.95],[s*.868,.3,-.95],K); for(const z of [-.28,.62]) q([s*.853,.84,z],[s*.853,.84,z+.16],[s*.855,.81,z+.16],[s*.855,.81,z],H);
      for(const z of [-1.4,1.25]){ const c=new THREE.CylinderGeometry(.32,.32,.2,14).rotateZ(Math.PI/2).toNonIndexed().attributes.position.array; for(let i=0;i<c.length;i+=9) g.tri(c[i]+s*.78,c[i+1]+.32,c[i+2]+z,c[i+3]+s*.78,c[i+4]+.32,c[i+5]+z,c[i+6]+s*.78,c[i+7]+.32,c[i+8]+z,T); const h=s*.885; q([h,.52,z],[h,.32,z-.2],[h,.12,z],[h,.32,z+.2],H); }
      q([s*.46,.77,-2.17],[s*.84,.79,-2.1],[s*.85,.63,-2.26],[s*.46,.65,-2.26],C('#f6f4ea')); q([s*.5,.93,2.25],[s*.83,.94,2.23],[s*.84,.74,2.275],[s*.5,.74,2.275],C('#b3241f')); }
    q([-.46,.75,-2.19],[.46,.75,-2.19],[.46,.7,-2.24],[-.46,.7,-2.24],H); q([-.46,.69,-2.25],[.46,.69,-2.25],[.5,.4,-2.25],[-.5,.4,-2.25],K); for(const [y,z] of [[.55,-2.285],[.82,2.285]]) q([-.25,y,z],[.25,y,z],[.25,y-.12,z],[-.25,y-.12,z],C('#f2f1ec')); return g.build(); }
  loft([[-1.95,.3,.8],[-2,.55,.84],[-1.9,.74,.82],[-1,.92,.8],[1.8,.96,.8],[1.98,.72,.84],[1.95,.3,.8]],0,0,W);
  loft([[-1.12,.9,.78],[-.38,1.42,.62],[1.25,1.44,.62],[1.78,.94,.76]],0,0,K,i=>i===1?W:K);
  for(const s of [-1,1]){ for(const z of [-.34,.55]) q([s*.69,1.43,z-.04],[s*.69,1.43,z+.04],[s*.805,.92,z+.04],[s*.805,.92,z-.04],W); for(const z of [-1.24,1.22]){ const c=new THREE.CylinderGeometry(.31,.31,.2,10).rotateZ(Math.PI/2).toNonIndexed().attributes.position.array; for(let i=0;i<c.length;i+=9) g.tri(c[i]+s*.76,c[i+1]+.31,c[i+2]+z,c[i+3]+s*.76,c[i+4]+.31,c[i+5]+z,c[i+6]+s*.76,c[i+7]+.31,c[i+8]+z,T); const h=s*.868; q([h,.47,z],[h,.31,z-.16],[h,.15,z],[h,.31,z+.16],H); }
    q([s*.5,.72,-1.95],[s*.78,.72,-1.93],[s*.78,.58,-2.01],[s*.5,.58,-2.01],C('#f6f4ea')); q([s*.56,.86,1.9],[s*.8,.86,1.89],[s*.8,.68,2.0],[s*.56,.68,2.0],C('#b3241f')); }
  q([-.24,.52,2.0],[.24,.52,2.0],[.24,.4,1.985],[-.24,.4,1.985],C('#e9e6da'));
  return g.build(); };
let carG=null; const carMesh=(list,geo)=>{ const m=new THREE.InstancedMesh(geo||carG||(carG=carShape()),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),list.length), o=new THREE.Object3D(); list.forEach(([x,z,h,col,k=1],i)=>{ o.position.set(x,0,z); o.rotation.y=h; o.scale.set(1,k,1); o.updateMatrix(); m.setMatrixAt(i,o.matrix); m.setColorAt(i,col); }); m.castShadow=m.receiveShadow=true; m.computeBoundingSphere(); scene.add(m); return m; };
const CARCOL=['#d64545','#f1f1ef','#2b2d33','#3d6fd6','#c9ccd1','#e0a32f','#1f7a6a','#9aa3ad','#f1f1ef','#7a1f2b'].map(C);
for(const rings of parkingAreas) if(!rings[0].some(p=>Math.hypot(p[0]+120.7,p[1]-55.9)<3)) gridInPoly(rings,2.9,5.6,2,(x,z,ang,i,j)=>{ if(j%3===2||R()>0.68) return; cars.push([x,z,ang+(R()<0.5?0:Math.PI),CARCOL[(R()*CARCOL.length)|0]]); });
{
  const M=new THREE.Matrix4(), Q=new THREE.Quaternion(), E=new THREE.Euler(0,0,0,'YXZ'), S=new THREE.Vector3(), P=new THREE.Vector3();
  if(panels.length){
    const pc=document.createElement('canvas'); pc.width=128; pc.height=64; const x=pc.getContext('2d');
    x.fillStyle='#d9dde2'; x.fillRect(0,0,128,64); x.fillStyle='#22406f';
    for(let i=0;i<8;i++) for(let j=0;j<3;j++) x.fillRect(2+i*15.7,2+j*20.5,14,18.5);
    const tex=new THREE.CanvasTexture(pc); tex.colorSpace=THREE.SRGBColorSpace;
    const pm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({map:tex}),panels.length);
    panels.forEach((p,i)=>{ E.set(-0.32,-p[3],0); Q.setFromEuler(E); P.set(p[0],p[2],p[1]); S.set(p[4],0.12,p[5]); M.compose(P,Q,S); pm.setMatrixAt(i,M); });
    pm.castShadow=true; pm.receiveShadow=true; pm.computeBoundingSphere(); scene.add(pm);
  }
  if(cars.length) carMesh(cars.map(c=>[c[0],c[1],-c[2],c[3],1+.1*hash2(c[0]|0,c[1]|0)]));   // side by side in their bays
}

/* ================= DETAILS: metro, walkways, towers, power, helipads, fountains, gates, entrances … ================= */
lmsg.textContent='Adding the little details…'; await tick();
