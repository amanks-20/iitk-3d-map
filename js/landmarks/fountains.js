// Fountain water: every jet in `spouts` is made of drops that are thrown up, fall back under gravity and splash on the pool, with rings spreading where they land.
// A jet is {x,z, y: nozzle height, w: water level, h: how high it goes, r: how far from the nozzle it lands}; optional n: drops, lz: half width of a sheet of water, out: -1 to throw it west only.
if(spouts.length){ const R=rng(77), G=9.81, A=[],V=[],K=[], ring=[],RK=[], col=[], colU=[];
  for(const s of spouts){ const n=Math.round((s.n||620)*(isCoarse?.45:1)), v0=Math.sqrt(2*G*s.h);
    for(let i=0;i<n;i++){ const a=R()*6.2832, splash=i%5===4, x0=s.x+(s.lz?0:(R()-.5)*.05), z0=s.z+(s.lz?(R()*2-1)*s.lz:(R()-.5)*.05);
      if(splash){ const q=s.r*(.55+R()*.55), v=.7+R()*1.1, T=2*v/G, o=.25+R()*.5; A.push(x0+(s.out?-q:Math.cos(a)*q),s.w,z0+(s.out?0:Math.sin(a)*q)); V.push(Math.cos(a)*o,v,Math.sin(a)*o,T); K.push(R(),.008+R()*.01,1); }   // small hops where the water lands
      else { const mist=!s.lz&&i%9===0, v=v0*(.8+.2*Math.sqrt(R())), T=(v+Math.sqrt(v*v+2*G*Math.max(.02,s.y-s.w)))/G, o=s.r*(mist?.5:.12+.88*R()*R())/T; A.push(x0,s.y,z0); V.push(s.out?s.out*o:Math.cos(a)*o,v,s.out?0:Math.sin(a)*o,T); K.push(R(),mist?.2+R()*.16:.011+R()*.016,mist?2:0); } }
    if(!s.lz) for(let k=0;k<3;k++){ const b=ring.length/3; for(const [u,w] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){ ring.push(s.x,s.w+.025,s.z); RK.push(u,w,s.r*1.7,k/3+s.x*.37%1); } }
    if(!s.lz&&s.h>.6) for(let k=0;k<6;k++){ const a=k*1.0472, b=a+1.0472, r0=.035, r1=.1, H=s.h*.72; for(const [q,t] of [[a,0],[b,0],[b,1],[a,0],[b,1],[a,1]]){ const r=t?r1:r0; col.push(s.x+Math.cos(q)*r,s.y+t*H,s.z+Math.sin(q)*r); colU.push(t); } } }   // the solid core of the jet
  const U={uT:lessMotion?{value:3}:TIME,uL:{value:1},uH:{value:800},uF:scene.fog?{value:scene.fog.color}:{value:C('#dbe9f2')}}, f32=(a,n)=>new THREE.Float32BufferAttribute(a,n), opt={transparent:true,depthWrite:false,uniforms:U};
  const g=new THREE.BufferGeometry(); g.setAttribute('position',f32(A,3)); g.setAttribute('v',f32(V,4)); g.setAttribute('k',f32(K,3));
  const drops=new THREE.Points(g,new THREE.ShaderMaterial({...opt,vertexShader:`attribute vec4 v; attribute vec3 k; uniform float uT,uH; varying float vA,vS,vM;
    void main(){ float t=fract(uT/v.w+k.x)*v.w, f=t/v.w; vec3 p=position+vec3(v.x*t,v.y*t-4.905*t*t,v.z*t); vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float d=max(.1,-m.z);
      float sp=abs(v.y-9.81*t), s=k.y*(k.z>1.5?1.+f*1.6:1.+sp*.5)*uH*projectionMatrix[1][1]*.5/d; vS=k.z>1.5?0.:min(.86,sp*.3); vM=k.z; gl_PointSize=clamp(s,1.3,46.);
      vA=(k.z>1.5?.16*(1.-f):k.z>.5?.5*(1.-f):.62)*min(1.,s/1.3)*(1.-smoothstep(160.,420.,d)); }`,
    fragmentShader:`uniform float uL; varying float vA,vS,vM; void main(){ vec2 q=gl_PointCoord*2.-1.; q.x/=max(.13,1.-vS); float r=dot(q,q); if(r>1.) discard; float e=1.-r; vec3 c=mix(vec3(.72,.84,.9),vec3(1.),smoothstep(.2,.9,e+q.y*-.35));
      gl_FragColor=vec4(c*uL,vA*(vM>1.5?e*e:smoothstep(0.,.55,e))); #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`.replace('; #include',';\n#include')}));
  const g2=new THREE.BufferGeometry(); g2.setAttribute('position',f32(ring,3)); g2.setAttribute('k',f32(RK,4));
  const rings=new THREE.Mesh(g2,new THREE.ShaderMaterial({...opt,side:THREE.DoubleSide,vertexShader:`attribute vec4 k; uniform float uT; varying vec2 q; varying float f; void main(){ f=fract(uT*.42+k.w); q=k.xy; vec3 p=position; p.xz+=k.xy*k.z*(.35+.65*f); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader:`uniform float uL; varying vec2 q; varying float f; void main(){ float r=length(q), a=smoothstep(.8,.9,r)*(1.-smoothstep(.9,1.,r))+.35*smoothstep(.55,.62,r)*(1.-smoothstep(.62,.7,r)); gl_FragColor=vec4(vec3(.86,.93,.96)*uL,a*.34*(1.-f));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));
  const g3=new THREE.BufferGeometry(); g3.setAttribute('position',f32(col,3)); g3.setAttribute('u',f32(colU,1));
  const core=new THREE.Mesh(g3,new THREE.ShaderMaterial({...opt,side:THREE.DoubleSide,vertexShader:`attribute float u; varying float t; varying vec3 p; void main(){ t=u; p=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader:`uniform float uT,uL; varying float t; varying vec3 p; void main(){ float n=sin(p.y*21.-uT*24.+p.x*40.)*.5+sin(p.y*47.-uT*37.+p.z*55.)*.5; gl_FragColor=vec4(vec3(.9,.96,.98)*uL,(.5+.18*n)*(1.-t*t));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));
  let o=12; for(const m of [rings,core,drops]){ m.renderOrder=++o; m.frustumCulled=false; scene.add(m); }
  drops.onBeforeRender=()=>{ U.uH.value=renderer.domElement.height; };
  nightHooks.push(n=>{ U.uL.value=1-.42*n; }); DBG.jets=spouts.length; }
