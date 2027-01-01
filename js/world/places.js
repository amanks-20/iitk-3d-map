// Places from the map data (points + named areas) and building categories for the filter chips.
// places from the map data (points + named areas)
const placeNames=new Set(data.places.map(p=>p.n));
{ const IF=data.info||[], ex=new Set(labels.map(l=>l.name.toLowerCase()));
  // L8 and L9 sit on the ground floor below L12 and L13
  for(const r of IF) if(/^Lecture Hall (8|9)$/.test(r.n)&&!ex.has(r.sh.toLowerCase())) labels.push({name:r.sh,x:r.x-7,z:r.z+4,y:8,rank:20,tier:3,cat:'academic',alt:[r.n],sub:'Ground floor',size:20});
  // Tutorial Block rooms: found by search, shown when picked
  for(const r of IF) if(/^[12]\d\d$/.test(r.n)&&r.x<-210&&r.x>-260&&r.z>245&&r.z<295) labels.push({name:'TB '+r.n,short:'TB '+r.n,x:r.x,z:r.z,y:+r.lv?9:5,rank:0,tier:4.5,kind:'blk',cat:'academic',alt:['TB'+r.n,'Tutorial Block '+r.n,'Room '+r.n,r.n],sub:(+r.lv?'First floor':'Ground floor')+', Tutorial Block',size:10});
  // tennis courts and Kargil Circle
  for(const r of IF) if(/^C[1-6]$/.test(r.n)&&r.k==='pitch') labels.push({name:'Tennis Court '+r.n,short:'Court '+r.n,x:r.x,z:r.z,y:2,rank:0,tier:3.5,kind:'blk',cat:'sports',alt:[r.n+' tennis court','Tennis '+r.n,r.n],size:20});
  const kg=IF.find(r=>r.n==='Kargil circle'); if(kg&&!ex.has('kargil circle')) labels.push({name:'Kargil Heights',x:kg.x,z:kg.z,y:3,rank:15,tier:3,cat:'civic',alt:['Kargil Chowk','Kargil Circle','Kargil circle'],size:20}); }
for(const [k,g] of hallGroups) if(!placeNames.has(k)) labels.push({name:k,x:g.x/g.n,z:g.z/g.n,y:g.H+3,rank:Math.sqrt(g.area)*1.2,cat:'hostel'});
const have=new Set(labels.map(l=>l.name.toLowerCase()));
for(const p of data.places){
  p.n=cleanName(p.n);
  if(have.has(p.n.toLowerCase())) continue; have.add(p.n.toLowerCase());
  let y=3; for(const b of bInfo){ if(Math.abs(b.cx-p.x)<120&&Math.abs(b.cz-p.z)<120&&pip(p.x,p.z,b.outer)){ y=b.H+2; break; } }
  labels.push({name:p.n,x:p.x,z:p.z,y,rank:p.a?Math.sqrt(p.a)*0.8:6,cat:p.c,...(p.alt?{alt:p.alt}:{})});
}
for(const l of labels) if(l.tier===undefined) l.tier = TIER1.test(l.name) ? 1 : (l.cat==='food'||l.cat==='shop'||/^L\d+$|gate \d|lounge|^c\d$|office|association|motorsports|tailor|salon/i.test(l.name)) ? 3 : 2;

// building categories (for the filter chips)
const CATS=['academic','hostel','food','shop','sports','worship','health','civic'];
for(const bi of bInfo){
  if(bi.name && !/^(house|building) \d+$|^\d+$/i.test(bi.name)) bi.cat=bcat(bi.name,'yes');
  if(/counsel/i.test(bi.name||'')) bi.cat='health';
}
for(const p of data.places){ if(!p.c||p.c==='civic') continue;
  for(const bi of bInfo){ if(Math.abs(bi.cx-p.x)<120&&Math.abs(bi.cz-p.z)<120&&pip(p.x,p.z,bi.outer)){ if(!bi.cat||bi.cat==='academic') bi.cat=p.c; break; } } }
const TWU={uTwin:{value:0}};   // 1 while a data view (js/twin/panel.js) is colouring the buildings
const CATU={uCat:{value:-1},uCatAmt:{value:0},uCatCol:{value:C('#1f8a74')},uSelf:{value:0},uDim:{value:0}};
// surface detail from the position in metres: brick courses on red walls, faint weathering on the rest. It fades out with
// distance before it could shimmer, so far views look exactly as before.
const SURF=`float sH=0.; float sh1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
  float sn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(sh1(i),sh1(i+vec2(1,0)),f.x),mix(sh1(i+vec2(0,1)),sh1(i+vec2(1,1)),f.x),f.y); }
  float surf(vec3 p,vec3 n,vec3 c){ bool wall=abs(n.y)<.5; vec2 q=wall?vec2(dot(p.xz,normalize(vec2(-n.z,n.x)+1e-5)),p.y):p.xz; float px=max(length(fwidth(q)),1e-4), k=1.;
    if(px<1.6){ float wear=sn(q*vec2(wall?.9:.35,wall?.16:.35))*.6+sn(q*vec2(3.1,wall?.7:3.1))*.4; k*=mix(1.,.86+.26*wear,1.-smoothstep(.25,1.6,px)); sH=wear*.02*(1.-smoothstep(.02,.1,px)); }
    if(wall) k*=mix(.8,1.,smoothstep(0.,1.1,p.y));
    float red=smoothstep(1.35,1.9,c.r/max(c.g,.001));
    if(wall&&red>0.&&px<.12){ vec2 b=q/vec2(.46,.15); float row=floor(b.y); b.x+=mod(row,2.)*.5; vec2 f=fract(b), id=vec2(floor(b.x),row); float a=1.-smoothstep(.03,.12,px);
      float mortar=max(step(f.x,.045),step(f.y,.13)); k*=mix(1.,mix(.84+.3*sh1(id),1.32,mortar),a*red); sH-=mortar*.014*red*(1.-smoothstep(.012,.05,px)); }
    return k; }
  // small bumps worked out from the same pattern, so low sun and lamps catch the bricks and the rough plaster
  vec3 bumpN(vec3 v,vec3 n){ vec3 a=dFdx(v), b=dFdy(v), r1=cross(b,n), r2=cross(n,a); float d=dot(a,r1); vec3 g=sign(d)*(dFdx(sH)*r1+dFdy(sH)*r2); return normalize(abs(d)*n-g+n*1e-9); }\n`;
const BUMP='#include <normal_fragment_maps>\n normal=bumpN(-vViewPosition,normal);';
function twAttr(geo){ return new THREE.Float32BufferAttribute(new Float32Array(geo.p.length).fill(.6),3); }
function catAttr(geo,key0,key1){ const n=geo.p.length/3, a=new Float32Array(n).fill(-5);
  for(const bi of bInfo){ const c=bi.cat?CATS.indexOf(bi.cat):-5; for(let i=bi[key0];i<bi[key1];i++) a[i]=c; } return new THREE.Float32BufferAttribute(a,1); }
function catPatch(mat){ mat.onBeforeCompile=sh=>{ Object.assign(sh.uniforms,CATU,TWU);
  sh.vertexShader='attribute float aCat; attribute vec3 aTw; varying float vCat; varying vec3 vTw,vDP,vDN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vCat=aCat; vTw=aTw; vDP=position; vDN=normal;');
  sh.fragmentShader='uniform float uCat,uCatAmt,uSelf,uDim,uTwin; uniform vec3 uCatCol; varying float vCat; varying vec3 vTw,vDP,vDN;\n'+SURF+sh.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.rgb*=surf(vDP,vDN,diffuseColor.rgb);
    float nl=max(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),.001);
    diffuseColor.rgb*=mix(1.,clamp(.2/nl,.32,1.),uDim);
    float cm=1.-step(.5,abs(vCat-uCat));
    if(uCatAmt>0.){ vec3 gg=vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)));
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(gg,vec3(.85),.45),mix(diffuseColor.rgb,uCatCol,.5),cm),uCatAmt); }
    diffuseColor.rgb=mix(diffuseColor.rgb,vTw*(.72+.28*clamp(dot(diffuseColor.rgb,vec3(.3,.59,.11))*2.2,0.,1.)),uTwin);`)
   .replace('#include <normal_fragment_maps>',BUMP)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=mix(1.,mix(.12,1.,cm),uCatAmt);\n totalEmissiveRadiance+=diffuseColor.rgb*min(1.,.16/max(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),.001))*uSelf;')
   .replace('#include <opaque_fragment>',mat.userData.soft?'outgoingLight=outgoingLight/(1.+max(outgoingLight-vec3(.26),vec3(0.))*1.7);\n#include <opaque_fragment>':'#include <opaque_fragment>'); }; return mat; }
const wallMat=catPatch(new THREE.MeshLambertMaterial({vertexColors:true,map:winMap,emissiveMap:winEmi,emissive:0x000000}));
const wallGeo=wallG.build(); wallGeo.setAttribute('aCat',catAttr(wallG,'w0','w1')); wallGeo.setAttribute('aTw',twAttr(wallG));
const walls=new THREE.Mesh(wallGeo,wallMat); walls.castShadow=walls.receiveShadow=true; scene.add(walls);
const roofMat=(()=>{ const m=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide}); m.userData.soft=1; return catPatch(m); })();  // soft highlight roll-off: flat roofs never glare at noon
const roofGeo=roofG.build(); roofGeo.setAttribute('aCat',catAttr(roofG,'r0','r1')); roofGeo.setAttribute('aTw',twAttr(roofG));
const roofs=new THREE.Mesh(roofGeo,roofMat); roofs.castShadow=roofs.receiveShadow=true; scene.add(roofs);
