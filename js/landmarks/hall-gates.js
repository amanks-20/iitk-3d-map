// Hall gates, guard cabins, entrance blocks and name boards, from Aman's photos (placed by each photo's GPS position and direction, then lined up with the mapped
// road or building). Only what a clear photo shows is here: gates of Halls 3, 9, 10 and 11, the Hall 5 cabin, the fronts of Halls 10 and 11, the boards of Halls 4 and 6.
// Sizes are judged from the photos, not measured.
{ const iron=C('#4a3430'), cream=C('#e6dcc0'), lampW=C('#f4f2ea'), E=Math.PI/2, solid=(...p)=>(data.walls||(data.walls=[])).push(p);
  const post=(x,z,col,h=2,cap=cream)=>{ box(dg,x,z,.7,.7,0,h,0,col); box(dg,x,z,.84,.84,h,.1,0,cap); box(dg,x,z,.08,.08,h+.1,.4,0,iron); put(new THREE.CylinderGeometry(.27,.1,.22,8),x,h+.6,z,lampW); solid([x-.3,z],[x+.3,z]); markOcc(x,z,1.5); };
  const bars=(x0,z0,x1,z1,y,h)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/.2), a=Math.atan2(z1-z0,x1-x0); for(const yy of [y+.12,y+h-.25]) box(dg,(x0+x1)/2,(z0+z1)/2,L,.05,yy,.06,a,iron); for(let k=0;k<=n;k++) box(dg,x0+(x1-x0)*k/n,z0+(z1-z0)*k/n,.035,.035,y,h,0,iron); };
  const fence=(x,z0,z1,base)=>{ box(dg,x,(z0+z1)/2,.3,Math.abs(z1-z0),0,.5,0,base); bars(x,z0,x,z1,.5,1.3); solid([x,z0],[x,z1]); for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z+=2) markOcc(x,z,1.3); };
  const span=(x,z)=>{ let a=z, b=z; while(roadAt(x,a)&&z-a<6) a-=.25; while(roadAt(x,b)&&b-z<6) b+=.25; return [a-.5,b+.5]; };        // the road's edges where the gate stands
  // a gate facing east across a west-going road: a post on each side, both leaves standing open, a railing running on
  const gate=(x,z,col,base,north=3,south=6)=>{ const [a,b]=span(x,z); post(x,a,col); post(x,b,col); for(const q of [a+.4,b-.4]) bars(x-.3,q,x-.3-(b-a)/2+.5,q,.1,1.75); if(south) fence(x,b+.4,b+.4+south,base); if(north) fence(x,a-.4,a-.4-north,base); return [a,b]; };
  const cabin=(x,z,w,d,wall,foot=wall)=>{ box(dg,x,z,w,d,0,2.6,0,wall); box(dg,x,z,w+.06,d+.06,0,.45,0,foot); solid([x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2],[x-w/2,z-d/2]); markOcc(x,z,Math.max(w,d)/2+1.5); };
  const win=(x,z,w,d,y=1,h=1.2)=>{ box(dg,x,z,w,d,y,h,0,C('#2b3a42')); box(dg,x,z,w+(w>.2?.3:.1),d+(d>.2?.3:.1),y-.12,.12,0,cream); };

  // Hall 3: blue-grey painted brick posts
  gate(-402,556,C('#8d9db5'),C('#8d9db5'),4,7);
  // Hall 9: brick cabin with a white band and a brick parapet, cream posts, brown gate
  { const br=C('#c98474'), [a]=gate(-753,580,cream,cream,0,6), z=a-2.6; cabin(-753.6,z,3.4,3.6,br); box(dg,-753.4,z,4.4,4.4,2.6,.5,0,C('#efe9da')); box(dg,-753.4,z,4.4,4.4,3.1,.6,0,br);
    win(-751.87,z-.5,.06,1.5); box(dg,-753.2,z+1.83,1,.06,0,2.1,0,C('#2a2422')); DBG.h9=[-753,580]; }
  // Halls 10 and 11: rough tan concrete cabin under a thick slab, yellow-brick wall beside it
  const tanCabin=(x,z,s)=>{ const t=C('#b39b7b'), y=C('#dcc27a'); cabin(x,z,3.4,4,t,C('#9c8568')); box(dg,x+.3,z,5,5.4,2.6,.75,0,C('#a78f70')); win(x+1.73,z+s*.5,.06,2.1,.95,1.35); box(dg,x+1.73,z-s*1.3,.06,.9,0,2.1,0,C('#22323a')); box(dg,x-.6,z+s*4,.3,4,0,1.7,0,y); solid([x-.6,z+s*2],[x-.6,z+s*6]); markOcc(x-.6,z+s*4,2.5); };
  { const [a]=gate(-753,797.4,C('#ddcb95'),C('#dcc27a'),0,5); tanCabin(-753.6,a-2.9,-1); DBG.h10=[-753,797]; }
  { const [,b]=gate(-753,899.4,C('#ddcb95'),C('#dcc27a'),5,0); tanCabin(-753.6,b+2.9,1); DBG.h11=[-753,899]; }

  // Hall 5: red-brick cabin with a white foot, a dark board around its roof and a serving window on the corner
  { const x=-567, z=391, br=C('#d0625a'), bd=C('#4c463f'); cabin(x,z,3.4,4.8,br,C('#eeebe2')); box(dg,x,z,4.2,5.6,2.6,.8,0,bd); box(dg,x,z,4.3,5.7,3.4,.06,0,C('#c9c4b8'));
    win(x+1.73,z-.9,.06,1,1,1.3); box(dg,x+1.2,z+1.9,1.1,1.1,1,1.5,0,C('#33434a')); box(dg,x+1.35,z+2.05,1.5,1.5,.88,.12,0,C('#2b2826'));
    plane(x+2.13,3,z,E,5.3,.66,txt(['HALL OF RESIDENCE - V'],null,'#f08a3c','bold 58px serif',640,80),.35); plane(x,3,z+2.83,0,3.9,.66,txt(['छात्रावास - 5'],null,'#f08a3c','bold 54px sans-serif',470,80),.35);
    box(dg,x-3.8,z+2.2,4.2,.35,0,2.3,0,br); solid([x-5.9,z+2.2],[x-1.7,z+2.2]); markOcc(x-3.8,z+2.2,2.5); parkedCycle(x+2.6,z-1.2,E,C('#2c3440')); parkedCycle(x+2.6,z-2.2,E,C('#5a2a2a')); DBG.h5=[x,z]; }

  // Hall 4: blue board on the cream porch against the red-brick wall
  { const b=bInfo.find(q=>Math.abs(q.cx+326)<3&&Math.abs(q.cz-701)<4); if(b){ const x=Math.min(...b.outer.map(p=>p[0])), z=696.5, c=C('#eadfae'); box(dg,x-1.7,z,3.6,12,2.9,.42,0,c); box(dg,x-.5,z,1,12.6,3.32,.95,0,c); for(const k of [-5,0,5]){ box(dg,x-3.1,z+k,.55,.5,0,2.9,0,c); solid([x-3.3,z+k],[x-2.9,z+k]); }
      box(dg,x-2.7,z,.14,6.4,3.34,1.06,0,C('#1f3468')); plane(x-2.79,3.87,z,-E,6.2,1,txt(['HALL OF RESIDENCE-IV'],'#1f3468','#ffffff','bold 62px sans-serif',620,100),.35); markOcc(x-2,z,6); DBG.h4=[x,z]; } }
  // Hall 6 (GH Tower): pale board with teal letters, above the second storey
  { const b=BN(/^GH Tower$/); if(b){ const e=edges(b.outer).filter(q=>q.nx<-.9).sort((p,q)=>q.L-p.L).sort((p,q)=>p.mx-q.mx)[0]; const t=e.uz>0?836-e.a[1]:e.a[1]-836; bx(e,t,.75,6.6,.16,6.75,.95,C('#e4e8e2')); signOn(e,t,7.22,6.4,.85,txt(['HALL OF RESIDENCE-VI'],'#e4e8e2','#1f8c86','bold 60px sans-serif',640,90),.86,.35); DBG.h6=e.at(t,0); } }

  // entrance blocks of Halls 10 and 11: two storeys, a wing on each side of a glass lobby, a high canopy and a lower porch. u runs from the south end (0) to the north end (1)
  const front=(cx,cz,wall,rough,sign)=>{ const b=bInfo.find(q=>Math.hypot(q.cx-cx,q.cz-cz)<12&&q.b.ph); if(!b) return; const e=edges(b.outer).filter(q=>q.nx>.8).sort((p,q)=>q.L-p.L)[0], L=e.L, T=u=>(e.uz<0?u:1-u)*L, H=b.H, dk=C('#26363d'), rail=C('#3f6b68');
    const wing=(u0,u1)=>{ const m=T((u0+u1)/2), w=(u1-u0)*L; bx(e,m,.8,w,1.6,0,H+.1,wall); bx(e,m,1.25,w*.56,2.5,3.3,H-2.6,wall); bx(e,m,.8,w+.3,1.8,H+.1,.18,rough); for(const k of [-.38,.38]) bx(e,m+w*k,1.64,w*.17,.1,4.1,1.9,dk); bx(e,m,1.64,w*.46,.1,.9,1.8,dk); for(const y of [H+.6,H+1]) bx(e,m,1.5,w,.05,y,.05,rail); for(let k=0;k<=5;k++) bx(e,m+w*(k/5-.5),1.5,.05,.05,H+.28,.78,rail); };
    wing(.02,.34); wing(.64,.98); const m=T(.49), w=.3*L; bx(e,m,.3,w,.6,0,H-1,C('#2d5560')); for(let k=0;k<=4;k++) bx(e,m+w*(k/4-.5),.64,.09,.1,0,H-1,C('#1b2b30')); bx(e,m,.5,w,1,H-1,1.2,rough);
    let D=5; while(D>2.4&&[-1,1].some(s=>{ const [x,z]=e.at(m+s*w*.42,D); return roadAt(x,z); })) D-=.4;
    bx(e,m,D/2,w+.4,D+.6,5.1,.65,rough); for(const s of [-1,1]){ bx(e,m+s*w*.42,D-.1,.75,.75,0,5.1,rough); const q=e.at(m+s*w*.42,D-.1); solid([q[0]-.3,q[1]],[q[0]+.3,q[1]]); }
    const pm=T(.36), pd=Math.min(D+1.2,5.6); bx(e,pm,pd/2+.8,4.4,pd,2.9,.45,rough); bx(e,pm,pd-.3,1.3,.7,0,2.9,rough);
    sign(e,T,D,m,w); for(let k=0;k<9;k++){ const [x,z]=e.at(T(.66+k*.036),2.6); if(!roadAt(x,z)) pot(x,z); } markOcc(...e.at(L/2,2),L/2); };
  front(-805,810,C('#e6c39c'),C('#b39c7e'),(e,T,D,m,w)=>{ bx(e,m,D+.2,7,.14,5.72,.95,C('#1d2b33')); signOn(e,m,6.2,6.8,.85,txt(['HALL OF RESIDENCE-X'],'#1d2b33','#f4f4ee','bold 62px sans-serif',680,90),D+.3,.35); });
  front(-806,890,C('#b3a28c'),C('#a39079'),(e,T)=>{ signOn(e,T(.18),6.3,5.2,1.2,txt(['छात्रावास-XI','HALL OF RESIDENCE-XI'],null,'#e9e4d8',['bold 40px sans-serif','bold 44px sans-serif'],520,120),2.56,.25); });
}
