// Nescafé kiosk at NCL's south-east corner (from photos): wood-panelled walls, a dark hipped roof with a deep white soffit, a glass snack counter facing
// the road, the serving hatch and menu boards round the corner, white floor tiles and the red seating area under a tree.
{ const b=BN(/^Nescaf/); if(b){
  const x0=-342.7, x1=-338.5, z0=-247.6, z1=-243.6, W=x1-x0, D=z1-z0, cx=(x0+x1)/2, cz=(z0+z1)/2, Hw=2.7, fl=.12;
  b.outer.splice(0,b.outer.length,[x1,z0],[x1,z1],[x0,z1],[x0,z0]); b.cx=cx; b.cz=cz;
  const l=labels.find(q=>q.name===b.name); if(l){ l.x=cx; l.z=cz; l.y=5.2; }
  // ---- painted walls: one picture per wall, drawn here (no photos), 220 px to the metre
  const S=220, rnd=rng(77), cvs=(w,h)=>{ const c=document.createElement('canvas'); c.width=Math.round(w*S); c.height=Math.round(h*S); const g=c.getContext('2d'); g.scale(S,S); return [c,g]; };
  const wood=(g,w)=>{ g.fillStyle='#8a5b3c'; g.fillRect(0,0,w,Hw); for(let x=0;x<w;x+=.012+rnd()*.03){ g.fillStyle=rnd()<.5?`rgba(58,32,18,${.08+rnd()*.24})`:`rgba(196,142,100,${.06+rnd()*.2})`; g.fillRect(x,0,.006+rnd()*.016,Hw); }
    g.fillStyle='rgba(40,22,12,.75)'; for(let x=1.2;x<w-.3;x+=1.2) g.fillRect(x,0,.008,Hw); g.fillStyle='#2b2d30'; g.fillRect(0,0,.06,Hw); g.fillRect(w-.06,0,.06,Hw); g.fillRect(0,0,w,.05); g.fillRect(0,Hw-.07,w,.07); };
  const R=(g,x,y,w,h,c)=>{ g.fillStyle=c; g.fillRect(x,y,w,h); };                                                      // y from the top of the wall, metres
  const T=(g,s,x,y,px,c,f='600',al='center',mw)=>{ g.save(); g.fillStyle=c; g.font=`${f} 100px Outfit,Arial,sans-serif`; g.textAlign=al; g.textBaseline='middle'; g.translate(x,y); g.scale(px/100,px/100); g.fillText(s,0,0,mw?mw/px*100:undefined); g.restore(); };
  const disc=(g,x,y,r)=>{ g.fillStyle='#8d9196'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.fillStyle='#24262a'; g.beginPath(); g.arc(x,y,r-.015,0,7); g.fill(); T(g,'NESCAFÉ',x,y-r*.3,r*.36,'#ffffff','800'); T(g,'Freshly brewed',x,y+r*.12,r*.22,'#e9e6df','500'); T(g,'coffee',x,y+r*.4,r*.22,'#e9e6df','500'); };
  const menu=(g,x,y,w,h,heads)=>{ R(g,x-.02,y-.02,w+.04,h+.04,'#4b4e52'); R(g,x,y,w,h,'#1b1d20'); let yy=y+.09; heads.forEach((t,i)=>{ T(g,t,x+w/2,yy,.06,i?'#f2c35d':'#ffffff','700'); yy+=.07; for(let k=0;k<4;k++){ R(g,x+.06,yy,w*(.42+rnd()*.2),.014,'rgba(235,232,222,.75)'); R(g,x+w-.13,yy,.07,.014,'rgba(235,232,222,.75)'); yy+=.045; } yy+=.05; }); };
  const pack=(g,x,y,w,h,c)=>{ R(g,x,y,w,h,c); R(g,x+w*.15,y+h*.3,w*.7,h*.25,'rgba(255,255,255,.55)'); };
  const PK=['#f2c530','#e5b322','#d9402f','#f4d35a','#2f7d3a','#e88b2c'];
  // the road side: a big window over a glass snack counter
  const counter=(g,lit)=>{ const a=.95,w=2.55; if(!lit){ R(g,a-.07,.3,w+.14,1.98,'#1d1f22'); }
    R(g,a,.37,w,.42,lit?'#a98a5c':'#4a4238'); for(let x=a+.05;x<a+w-.12;x+=.145) pack(g,x,.48+rnd()*.03,.12,.28,PK[(rnd()*6)|0]);
    R(g,a,.84,w,.5,lit?'#6d665a':'#2d3236'); for(let x=a+.1;x<a+w-.3;x+=.5){ R(g,x,1.02,.24,.3,lit?'#8d8778':'#4f565b'); R(g,x+.28,1.1,.1,.22,lit?'#a8763f':'#6b4a2c'); }
    R(g,a,1.4,w,.82,lit?'#ffe9bd':'#cdbf9f'); for(const [y,n] of [[1.62,11],[1.88,9],[2.14,10]]){ R(g,a,y,w,.02,'#8d8f90'); for(let i=0;i<n;i++){ g.fillStyle=['#a9622c','#c98a44','#7d4323','#e0b06a','#b5452f'][(rnd()*5)|0]; g.beginPath(); g.ellipse(a+.12+i*(w-.24)/(n-1),y-.05,.085,.05,0,0,7); g.fill(); } }
    if(!lit){ for(const x of [a+w/3,a+w*2/3]) R(g,x-.018,.37,.036,.97,'#1d1f22'); R(g,a+w/2-.012,1.4,.024,.82,'#55585b'); g.fillStyle='rgba(215,235,245,.16)'; g.beginPath(); g.moveTo(a+.3,2.2); g.lineTo(a+1.1,.4); g.lineTo(a+1.45,.4); g.lineTo(a+.65,2.2); g.fill();
      R(g,a+.5,2.34,1.1,.2,'#d8d6d0'); for(let y=2.36;y<2.53;y+=.035) R(g,a+.52,y,1.06,.012,'#8f8f8b'); } };
  // the serving side: menu board, hatch, slate, food poster, banner
  const hatch=(g,lit)=>{ if(!lit) R(g,1.02,.33,1.14,1.1,'#17191b'); R(g,1.09,.4,1.0,.17,lit?'#3a3530':'#24272a'); R(g,1.09,.57,1.0,.8,lit?'#d9b982':'#3a3c3c'); for(const y of [.74,.95]){ R(g,1.5,y,.59,.02,'#77736a'); for(let x=1.52;x<2.05;x+=.085) R(g,x,y-.13,.055,.13,['#d9402f','#e9e6df','#f2c530','#3f6b8c'][(rnd()*4)|0]); } R(g,1.62,1.08,.34,.29,lit?'#6b5a44':'#1f2224'); if(!lit){ R(g,1.14,.68,.3,.56,'#efece4'); T(g,'Nescafé',1.29,.74,.06,'#7d3a22','800'); for(let y=.82;y<1.2;y+=.045) R(g,1.18,y,.22,.012,'#9a8f84'); } };
  const wall=(w,draw,lightDraw)=>{ const [c,g]=cvs(w,Hw); wood(g,w); draw(g); const [e,k]=cvs(w,Hw); k.fillStyle='#000'; k.fillRect(0,0,w,Hw); k.globalAlpha=.3; k.setTransform(1,0,0,1,0,0); k.drawImage(c,0,0); k.globalAlpha=1; k.scale(S,S); if(lightDraw) lightDraw(k);
    const tx=q=>{ const t=new THREE.CanvasTexture(q); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; }; const m=new THREE.MeshLambertMaterial({map:tx(c),emissive:0xffffff,emissiveMap:tx(e),emissiveIntensity:.3}); nightHooks.push(n=>{ m.emissiveIntensity=.3+n*.3; }); return m; };
  const east=wall(D,g=>{ counter(g,0); disc(g,.5,.75,.3); R(g,3.58,.42,.3,.42,'#16181a'); ['Please ring','the bell if','you are happy'].forEach((s,i)=>T(g,s,3.73,.52+i*.11,.055,'#f4f1ea','600','center',.27)); g.fillStyle='#d9a63a'; g.beginPath(); g.arc(3.62,.33,.06,Math.PI,0); g.lineTo(3.7,.37); g.lineTo(3.54,.37); g.fill(); },g=>counter(g,1));
  const north=wall(W,g=>{ menu(g,.22,.3,.62,1.75,['Maggi & Snacks','MAGGI','PASTA','COFFEE','COLD COFFEE','SHAKES']); hatch(g,0); R(g,2.28,.42,.28,.52,'#a8784c'); R(g,2.32,.48,.2,.38,'#202326');
    R(g,2.68,.36,.98,1.12,'#2f6b34'); R(g,2.71,.39,.92,1.06,'#4c8a3c'); g.fillStyle='#f4c62e'; g.beginPath(); g.arc(3.17,.88,.25,0,7); g.fill(); g.fillStyle='#d98e2b'; g.beginPath(); g.arc(3.17,.93,.15,0,7); g.fill(); T(g,'Maggi',3.17,.72,.1,'#c5281f','800'); for(const [x,y,c] of [[2.75,.66,'#7a2c22'],[2.75,.9,'#3b2a20'],[3.43,.66,'#7a2c22'],[3.43,.9,'#a8452c'],[2.75,1.18,'#c98a44'],[3.09,1.18,'#e9e6df'],[3.4,1.18,'#2d5f8c'],[2.75,.44,'#20402a'],[3.3,.44,'#b5452f']]) R(g,x,y,.17,.19,c);
    disc(g,1.6,1.98,.32); },g=>hatch(g,1));
  const plain=wall(W,()=>{}), pl=(m,w,x,z,ry)=>{ const q=new THREE.Mesh(new THREE.PlaneGeometry(w,Hw),m); q.position.set(x,fl+Hw/2,z); q.rotation.y=ry; q.receiveShadow=q.castShadow=true; scene.add(q); };
  pl(east,D,x1,cz,Math.PI/2); pl(north,W,cx,z0,Math.PI); pl(plain,W,cx,z1,0); pl(plain,D,x0,cz,-Math.PI/2);
  // things that stick out: frames, counters, grille, slates
  const blk=C('#26282c'), wht=C('#eeece6'), red=C('#b8352c'), stl=C('#8d9196');
  { const z=cz+D/2-.95-2.55/2; for(const [o,y] of [[.1,.33],[.18,1.4],[.1,2.3]]) box(dg,x1+o/2,z,o,2.75,fl+Hw-y,.07,0,blk); }
  box(dg,x1-1.59,z0-.14,1.3,.34,fl+Hw-1.48,.05,0,C('#8a5b3c')); box(dg,x1-1.59,z0-.05,1.2,.1,fl+Hw-.36,.07,0,blk);
  // ---- roof: white soffit with small lights, dark ribbed hipped roof
  const ex0=x0-.3, ex1=x1+.95, ez0=z0-1.45, ez1=z1+.6, ye=fl+Hw, rm=(ez0+ez1)/2, yr=ye+1.28;
  const sof=new THREE.Mesh(new THREE.PlaneGeometry(ex1-ex0,ez1-ez0),new THREE.MeshLambertMaterial({color:0xf2f0ea,emissive:0xf2f0ea,emissiveIntensity:.35})); sof.rotation.x=Math.PI/2; sof.position.set((ex0+ex1)/2,ye+.01,rm); scene.add(sof); nightHooks.push(n=>{ sof.material.emissiveIntensity=.35+n*.2; });
  for(const [a,bb,c,d] of [[(ex0+ex1)/2,ez0,ex1-ex0,.07],[(ex0+ex1)/2,ez1,ex1-ex0,.07],[ex0,rm,.07,ez1-ez0],[ex1,rm,.07,ez1-ez0]]) box(dg,a,bb,c+.05,d+.05,ye-.02,.17,0,C('#dcdad4'));
  { const [c,g]=cvs(1,1); g.fillStyle='#45494f'; g.fillRect(0,0,1,1); for(let i=0;i<5;i++){ const q=g.createLinearGradient(i*.2,0,i*.2+.2,0); q.addColorStop(0,'#2e3136'); q.addColorStop(.35,'#5b6067'); q.addColorStop(.7,'#454a50'); q.addColorStop(1,'#2e3136'); g.fillStyle=q; g.fillRect(i*.2,0,.2,1); }
    const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8;
    const P=[],U=[], y=ye+.13, h=(ez1-ez0)/2, A=[ex0,y,ez0],B=[ex1,y,ez0],E=[ex1,y,ez1],F=[ex0,y,ez1],r0=[ex0+h*.8,yr,rm],r1=[ex1-h*.8,yr,rm];
    const tri=(al,...v)=>{ for(const p of v){ P.push(...p); U.push(al?p[0]:p[2],p[1]); } }; tri(1,A,r0,r1); tri(1,A,r1,B); tri(1,F,E,r1); tri(1,F,r1,r0); tri(0,B,r1,E); tri(0,A,F,r0);
    const g3=new THREE.BufferGeometry(); g3.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g3.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); g3.computeVertexNormals(); const m=new THREE.Mesh(g3,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide})); m.castShadow=m.receiveShadow=true; scene.add(m);
    for(const [p,q] of [[A,r0],[B,r1],[E,r1],[F,r0],[r0,r1]]) tube([p[0],p[1]+.02,p[2]],[q[0],q[1]+.02,q[2]],.06,C('#33363b')); }
  const bulb=new THREE.MeshBasicMaterial({color:0xfff3d6}); for(const [x,z] of [[x1-3.2,z0-.75],[x1-1.6,z0-.75],[x1-.2,z0-.75],[x1+.5,cz-.6],[x1+.5,cz+1]]){ const q=new THREE.Mesh(new THREE.CircleGeometry(.08,14),bulb); q.rotation.x=Math.PI/2; q.position.set(x,ye-.005,z); scene.add(q); }
  // name board standing on the eave, over the counter
  { const [c,g]=cvs(2.7,.72); R(g,0,0,2.7,.72,'#15171a'); R(g,.03,.03,2.64,.66,'#1d1f23'); T(g,'NESCAFÉ',1.35,.39,.56,'#ffffff','800','center',2.4); g.fillStyle='#e02b20'; g.beginPath(); g.moveTo(2.35,.17); g.lineTo(2.58,.04); g.lineTo(2.6,.11); g.lineTo(2.38,.21); g.fill();
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; const m=new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.2}); nightHooks.push(n=>{ m.emissiveIntensity=.2+n*.3; });
    const s=new THREE.Mesh(new THREE.PlaneGeometry(2.7,.72),m); s.position.set(ex1+.1,ye+.62,cz+.3); s.rotation.y=Math.PI/2; scene.add(s); box(dg,ex1+.04,cz+.3,.1,2.74,ye+.24,.76,0,blk); for(const q of [-.9,.9]) tube([ex1,ye+.5,cz+.3+q],[ex1-.9,ye+.45,cz+.3+q],.025,stl); }
  // ---- floor: white tiles round the kiosk, red-painted seating area, rough paving beyond
  const tile=(a,c,w,d,y)=>{ const g=new THREE.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<4;i++) uv.setXY(i,uv.getX(i)*w/1.2,uv.getY(i)*d/1.2); const [k,q]=cvs(1,1); q.fillStyle='#d9d6ce'; q.fillRect(0,0,1,1); for(let i=0;i<60;i++) R(q,rnd(),rnd(),.1*rnd(),.02,'rgba(160,155,145,.16)'); R(q,0,0,1,.012,'#8f8b82'); R(q,0,0,.012,1,'#8f8b82'); const t=new THREE.CanvasTexture(k); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:t})); m.position.set(a,y,c); m.receiveShadow=true; scene.add(m); };
  const fx0=x0-.2, fx1=x1+.75, fz0=z0-2.5, fz1=z1+.35; box(dg,(fx0+fx1)/2,(fz0+fz1)/2,fx1-fx0,fz1-fz0,0,fl-.01,0,C('#c9c6be')); tile((fx0+fx1)/2,(fz0+fz1)/2,fx1-fx0,fz1-fz0,fl);
  const blob=(pts,y,col)=>{ const s=new THREE.Shape(new THREE.SplineCurve(pts.concat([pts[0]]).map(p=>new THREE.Vector2(p[0],-p[1]))).getPoints(48)); const g=new THREE.ShapeGeometry(s); g.rotateX(-Math.PI/2); put(g,0,y,0,col); };
  blob([[-343,-249.1],[-338,-249.2],[-337.9,-254.1],[-338.3,-258.8],[-340.6,-259.8],[-342.7,-258.6],[-343.1,-253.6]],.075,C('#8f7f70')); blob([[-342.9,-249.6],[-338.1,-249.6],[-338,-251.9],[-339,-253.2],[-341,-252.8],[-342.3,-254],[-343,-252.2]],.1,C('#b03a30'));
  // standing tables, stools, and stone benches with red tops under the tree
  for(const [x,z] of [[-338.5,-251.2],[-342.2,-251]]){ put(new THREE.CylinderGeometry(.035,.035,1.05,8),x,.62,z,red); put(new THREE.CylinderGeometry(.32,.32,.05,18),x,1.16,z,red); put(new THREE.CylinderGeometry(.2,.22,.04,14),x,.12,z,red); }
  for(const [x,z] of [[-339.5,-249.2],[-340.6,-249.3],[-341.7,-249.2]]){ put(new THREE.CylinderGeometry(.025,.025,.62,8),x,.43,z,red); put(new THREE.CylinderGeometry(.19,.17,.08,16),x,.78,z,blk); put(new THREE.TorusGeometry(.16,.015,5,14).rotateX(Math.PI/2),x,.32,z,red); put(new THREE.CylinderGeometry(.18,.2,.03,14),x,fl+.02,z,red); }
  const stone=C('#a99c8a'); for(const [x,z,w,d,h] of [[-341.9,-256.8,.5,1.7,.42],[-339.1,-256.8,.5,1.7,.42],[-340.5,-256.8,.8,1.4,.68]]){ box(dg,x,z,w,d,.07,h,0,stone); box(dg,x,z,w+.12,d+.12,.07+h,.07,0,red); }
  const tx=-340.6,tz=-253.9; put(new THREE.CylinderGeometry(.17,.26,3.6,9),tx,1.8,tz,C('#54402f')); put(new THREE.CylinderGeometry(.27,.34,.75,10),tx,.42,tz,red); for(const [a,c,h] of [[1,.5,4.6],[-.9,-.6,4.8],[.2,-1.1,4.4]]) tube([tx,2.9,tz],[tx+a,h,tz+c],.08,C('#54402f'));
  for(const [a,c,s,h] of [[0,0,1.9,4.3],[1.3,.7,1.3,4.0],[-1.2,-.5,1.4,4.2],[.1,-1.5,1.3,3.9]]) bushes.push([tx+a,tz+c,s,h]);
  // green and yellow drinks banner, and a dustbin
  { const [c,g]=cvs(.75,1.75); const q=g.createLinearGradient(0,0,0,1.75); q.addColorStop(0,'#5d9a2c'); q.addColorStop(.45,'#c9d437'); q.addColorStop(1,'#e8dc4a'); g.fillStyle=q; g.fillRect(0,0,.75,1.75); T(g,'SHIKANJI',.375,.35,.15,'#ffffff','800','center',.68); T(g,'Coolest sip!',.375,.56,.09,'#20401c','600'); g.fillStyle='#f4e98a'; g.beginPath(); g.arc(.375,1.1,.22,0,7); g.fill(); g.fillStyle='#7fae2f'; g.beginPath(); g.arc(.375,1.1,.17,0,7); g.fill();
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; const s=new THREE.Mesh(new THREE.PlaneGeometry(.75,1.75),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide})); s.position.set(x0+.15,fl+.88,z0-.75); s.rotation.set(-.08,Math.PI-.5,0,'YXZ'); s.castShadow=true; scene.add(s); }
  put(new THREE.CylinderGeometry(.24,.2,.75,12),-342.6,.48,-255.2,C('#2f8a45'));
  // warm light from the soffit on the floor at night
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(9,9).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:glowTexture('rgba(255,222,170,.9)'),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); pool.position.set(cx+1,fl+.03,z0-.9); pool.renderOrder=13.5; scene.add(pool); nightHooks.push((n,k)=>{ pool.material.opacity=k*.55; pool.visible=k>.01; });
  markOcc(cx,cz,4); markOcc(cx,z0-4,4); markOcc(cx,z0-9,4); } }

