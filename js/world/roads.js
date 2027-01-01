// Roads: asphalt, kerbs, footpaths, markings, rails; road-occupancy map used to keep things off roads.
// --- roads
const ROAD={primary:[11,1],primary_link:[8,1],secondary_link:[8,1],tertiary_link:[7,1],trunk:[12,1],trunk_link:[9,1],secondary:[10,1],tertiary:[9,1],unclassified:[7,1],residential:[7,1],living_street:[5.5,1],service:[4.6,1],
  runway:[30,1],taxiway:[14,1],track:[3.2,2],footway:[2.4,3],path:[2.0,3],cycleway:[2.6,3],pedestrian:[3,3],crossing:[3,3],steps:[2,3]};
const rg={foot:new Geo(),curb:new Geo(),asph:new Geo(),mark:new Geo(),edge:new Geo(),rail:new Geo(),railTop:new Geo()};
const asphaltCol=C('#6c6f73'), curbCol=C('#d7d2c6'), footCol=C('#cbbdb3'), brickCol=C('#b4937c'), trackCol=C('#c7ad80'), markCol=C('#f3efe3'), yellow=C('#e8c34d');
const vehicular=[], footways=[], sideLined=[];
// Photos: every path in the Academic Area, and the cycle tracks, are old reddish-brown brick with dust on it; the footpath along the main road is pale pink-grey tiles
const brickPath=(t,p)=>{ const [x,z]=p[p.length>>1]; return t==='cycleway'||(x>-420&&x<110&&z>-330&&z<300); };
oc.lineCap='round'; oc.lineJoin='round'; oc.strokeStyle='#fff';
for(const r of data.roads){
  const spec=ROAD[r.t]; if(!spec) continue;
  const pts=toPts(r.p); if(pts.length<2) continue;
  const main=r.n==='IIT Kanpur Main Road'&&r.p[0]<900, [w0,kind]=spec, w=r.w||(main?8.4:w0); if(main||(r.t==='residential'&&Math.hypot(r.p[2]-961.3,r.p[3]-290.7)<.5)) sideLined.push({r,pts,w});  // r.w: a lane narrowed to fit between houses
  oc.lineWidth=(w+(kind===1?4:2))*pxPerM; ctxLine(oc,pts); oc.stroke();
  if(kind===3 && r.lv && r.b) continue;
  if(kind===3 || kind===2) footways.push({pts,w,t:r.t});
  if(kind===3)ribbon(rg.foot,pts,w,0.14,brickPath(r.t,pts)?brickCol:footCol);   // no painted line in any photo
  else if(kind===2){ ribbon(rg.foot,pts,w,0.13,trackCol); }
  else {
    ribbon(rg.curb,pts,w+2.6,0.16,curbCol);
    for(let i=1;i<pts.length-1;i++) disc(rg.curb,pts[i][0],pts[i][1],(w+2.6)/2,0.16,curbCol,10);
    ribbon(rg.asph,pts,w,0.2,asphaltCol);
    for(let i=1;i<pts.length-1;i++) disc(rg.asph,pts[i][0],pts[i][1],w/2,0.2,asphaltCol,10);
    if(r.t==='runway'){ dashes(rg.mark,pts,22,14,0.9,0.26,markCol); ribbon(rg.mark,pts,0.5,0.25,markCol,false);
      const off=(w/2-1.5); const sh=(s)=>pts.map((p,i)=>{ const q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)]; let dx=q[0]-o[0],dz=q[1]-o[1]; const l=Math.hypot(dx,dz)||1; return [p[0]-dz/l*off*s,p[1]+dx/l*off*s]; });
      ribbon(rg.mark,sh(1),0.6,0.25,markCol,false); ribbon(rg.mark,sh(-1),0.6,0.25,markCol,false); }
    else if(w>=6.5) dashes(rg.mark,pts,3,4,0.22,0.26,markCol);
    vehicular.push({pts,w,t:r.t,n:r.n});
  }
}
{ const X=64.1, Z=324.5; for(const sx of [-1,1]) for(const sz of [-1,1]){ const arc=r=>Array.from({length:13},(_,i)=>{ const a=i/12*Math.PI/2; return [X+sx*(12.8-Math.cos(a)*r),Z+sz*(12.8-Math.sin(a)*r)]; }), A=arc(9), B=arc(7.7); oc.fillStyle='#fff'; oc.beginPath(); oc.moveTo(toPx(X),toPx(Z));
  for(const p of B) oc.lineTo(toPx(p[0]),toPx(p[1])); oc.closePath(); oc.fill(); for(let i=0;i<12;i++){ rg.asph.flat(X,Z,...A[i],...A[i+1],.2,asphaltCol); rg.curb.flat(...A[i],...A[i+1],...B[i],.16,curbCol); rg.curb.flat(...A[i+1],...B[i+1],...B[i],.16,curbCol); } } }   // Kargil Chowk: the wide open middle with rounded corners (satellite view)
// The blue cycle track with white edges, beside the brick wall from the New Lecture Hall Complex to 4th Avenue (photos of 2023, 2024 and 2025; its line is from a satellite view)
{ const blue=C('#66809c'), W=2.3; for(const P of [[[-59.5,317.3],[-50,316.9],[-34,315.3],[-1,314.6]],[[19.5,315.2],[27,314.2],[31.5,312.3],[36.8,308.4],[44,303.3],[48,299],[52.6,292]]]){
  oc.lineWidth=(W+1.6)*pxPerM; ctxLine(oc,P); oc.stroke(); ribbon(rg.mark,P,W,.24,blue,false);
  for(const s of [-1,1]) ribbon(rg.mark,P.map((p,i)=>{ const q=P[Math.min(i+1,P.length-1)],o=P[Math.max(i-1,0)], dx=q[0]-o[0], dz=q[1]-o[1], l=Math.hypot(dx,dz)||1; return [p[0]-dz/l*s*(W/2-.1),p[1]+dx/l*s*(W/2-.1)]; }),.1,.25,markCol,false); } }
// The main road, and the loop by the main gate: a solid white line down each side with a strip for cycles beside it, and black and white kerbs (photos of June 2024 and June 2025, satellite view). They stop where other roads join.
for(const {r,pts,w} of sideLined){ const segs=[]; for(const o of data.roads){ const q=ROAD[o.t]; if(o===r||!q||q[1]!==1) continue; for(let i=0;i+3<o.p.length;i+=2) segs.push([o.p[i],o.p[i+1],o.p[i+2],o.p[i+3],(o.w||q[0])/2+1.4]); }
  const blocked=(x,z)=>{ for(const [ax,az,bx,bz,d] of segs){ if(x<Math.min(ax,bx)-d||x>Math.max(ax,bx)+d||z<Math.min(az,bz)-d||z>Math.max(az,bz)+d) continue; const dx=bx-ax, dz=bz-az, t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1))); if(Math.hypot(ax+dx*t-x,az+dz*t-z)<d) return true; } return false; };
  const blk=C('#2b2c2e'), wht=C('#ece9e0'), strip=(P,o0,o1,y,col)=>{ const [ax,az,bx,bz,nx,nz]=P, a=[ax+nx*o0,az+nz*o0], b=[bx+nx*o0,bz+nz*o0], c=[bx+nx*o1,bz+nz*o1], d=[ax+nx*o1,az+nz*o1]; rg.mark.flat(...a,...b,...c,y,col); rg.mark.flat(...a,...c,...d,y,col); }; let k=0;
  for(let i=1;i<pts.length;i++){ const [ax,az]=pts[i-1],[bx,bz]=pts[i], L=Math.hypot(bx-ax,bz-az); if(L<.1) continue; const n=Math.max(1,Math.round(L/.9)), ux=(bx-ax)/L, uz=(bz-az)/L;
    for(let j=0;j<n;j++,k++) for(const s of [1,-1]){ const t0=j/n*L, t1=(j+1)/n*L, m=(t0+t1)/2, nx=-uz*s, nz=ux*s; if(blocked(ax+ux*m+nx*w/2,az+uz*m+nz*w/2)) continue; const P=[ax+ux*t0,az+uz*t0,ax+ux*t1,az+uz*t1,nx,nz]; strip(P,w/2-1.02,w/2-.87,.26,markCol); strip(P,w/2,w/2+.26,.27,k%2?blk:wht); } } }
for(const rl of data.rails){ const pts=toPts(rl); ribbon(rg.rail,pts,4.2,0.1,C('#9b8f7f'),false);
  oc.lineWidth=8*pxPerM; ctxLine(oc,pts); oc.stroke();
  for(const s of [-0.75,0.75]){ const sh=pts.map((p,i)=>{ const q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)]; let dx=q[0]-o[0],dz=q[1]-o[1]; const l=Math.hypot(dx,dz)||1; return [p[0]-dz/l*s,p[1]+dx/l*s]; });
    ribbon(rg.railTop,sh,0.18,0.18,C('#4a4a4e'),false); } }
addOverlay(rg.rail,null,7); addOverlay(rg.railTop,null,8);
const footM=addOverlay(rg.foot,null,8);
if(footM) footM.material.onBeforeCompile=sh=>{ sh.vertexShader='varying vec2 vPv;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPv=position.xz;');   // paving joints up close; dirt tracks stay plain
  sh.fragmentShader='varying vec2 vPv;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  { vec3 d=diffuseColor.rgb; float pave=step((d.r-d.b)/max(d.r,1e-3),.58), br=step(d.r,.45), px=max(length(fwidth(vPv)),1e-4);
    vec2 sz=mix(vec2(.3),vec2(.25,.12),br), q=vPv/sz; q.x+=.5*mod(floor(q.y),2.); vec2 c=floor(q), f=fract(q); vec2 j=smoothstep(vec2(0.),vec2(.1),min(f,1.-f));
    float tone=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453), near=(1.-smoothstep(.03,.14,px))*pave;
    vec3 pv=mix(d,d*(.82+.34*tone)*mix(.66,1.,j.x*j.y),near);
    vec2 g=vPv*.55, gi=floor(g), gf=fract(g); gf=gf*gf*(3.-2.*gf); vec4 h=fract(sin(vec4(dot(gi,vec2(27.2,91.7)),dot(gi+vec2(1,0),vec2(27.2,91.7)),dot(gi+vec2(0,1),vec2(27.2,91.7)),dot(gi+vec2(1,1),vec2(27.2,91.7))))*43758.5);
    float dust=mix(mix(h.x,h.y,gf.x),mix(h.z,h.w,gf.x),gf.y); diffuseColor.rgb=mix(pv,vec3(.56,.44,.31),br*pave*.6*smoothstep(.45,.95,dust)); }`); };
// the lot between the library and the Faculty Building is one asphalt surface round a hedged island with round ends, with faded yellow bay lines (photos of 2024 and 2025 from the Faculty Building's upper floors)
const LOT={x0:-119.6,x1:-69.6,z0:56,z1:82.2,isl:[-86,41.6,68.4,2.5],rows:[-112.6,-94.6,64.2],wall:80,edge:-72.2};
{ const q=(g,a,b,c,d,y,col)=>{ g.flat(a,c,b,c,b,d,y,col); g.flat(a,c,b,d,a,d,y,col); }, [ix,ia,ib,ir]=LOT.isl, Y=.2; q(rg.asph,LOT.x0,ix-ir,LOT.z0,LOT.z1,Y,asphaltCol); q(rg.asph,ix-ir,ix+ir,ib,LOT.z1,Y,asphaltCol); q(rg.asph,ix+ir,LOT.x1,39.4,LOT.z1,Y,asphaltCol); q(rg.asph,-94,ix-ir,37,LOT.z0,Y,asphaltCol);
  const lawn=C('#8fa35f'), L=(a,b,c,d)=>q(rg.mark,a,b,c,d,.26,C('#b8a24a')); q(rg.mark,ix-ir,ix+ir,ia,ib,.25,lawn); disc(rg.mark,ix,ib,ir,.25,lawn,20); disc(rg.mark,ix,ia,ir,.25,lawn,20);
  const [a,b,z]=LOT.rows; L(a,b,z-.05,z+.05); for(let x=a;x<=b+.1;x+=2.57) L(x-.04,x+.04,z-4.9,z+4.9); for(let x=-100;x<-70;x+=2.7) L(x-.04,x+.04,77.6,82); for(let y=44;y<72;y+=2.8) L(-74.6,-70,y-.04,y+.04); }
addOverlay(rg.curb,null,10); const asphM=addOverlay(rg.asph,null,11); addOverlay(rg.mark,null,12);
if(asphM){ asphM.material=new THREE.MeshStandardMaterial({vertexColors:true,depthWrite:false,roughness:0.95,metalness:0}); asphM.material.userData.wet=1; }

const occNoB=oc.getImageData(0,0,OCC,OCC).data;
const roadAt=(x,z)=>{ const i=(toPx(z)|0)*OCC+(toPx(x)|0); if(i<0||i>=OCC*OCC) return 1; return occNoB[i*4]>40; };
lmsg.textContent='Raising the buildings…'; await tick();

