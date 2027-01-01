// Western Block Laboratories: white concrete frame, brick below the ground floor windows, louvred windows set back at the top, rows of solar panels, and the covered entrance where the raised walkway comes in.
// Also the stairs on the north side of the walkway junction, the green signs on the walkway, and the bougainvillea beside it. From photos of 2022, 2024 and 2025 and a satellite view.
// Only the east front is in the photos. Heights are estimates; the block behind is kept plain.
for(const o of decos){ if(o.cust!=='westlab') continue;
  const X=-231, W=-249, H=11.1, white=C('#dedcd5'), wh2=C('#cfccc3'), brick=C('#a9553f'), redP=C('#8f4638'), dark=C('#2b3136'), win=C('#7d8c94'), conc=C('#8f8a80'), stone=C('#7b766c'), cap=C('#6f6a60'), rail=C('#4d4a47'), roof=C('#8c877d'), R=rng(97);
  const slab=(x0,x1,z0,z1,y,h,c)=>box(dg,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,0,c), lit=(z,y)=>hash2(Math.round(y*7),Math.round(z*3))<.36?paneL:paneD;
  // the front block in two halves, joined over the entrance
  const P0=109.3, P1=113.9, FL=4.2; for(const [a,b] of [[88.2,P0],[P1,162.5]]) slab(W,X-.5,a,b,0,H-.1,white); slab(W,X-.5,P0,P1,0,FL,white); slab(W,X-.5,P0,P1,7.7,H-7.8,white); slab(W,W+2,P0,P1,FL,3.5,redP); slab(W+2,W+2.1,110.4,112.8,FL,2.5,dark); slab(W-.2,X+.2,88,162.7,H-.1,.1,roof);
  for(const [a,b] of [[88.2,P0],[P1,162.5]]){ const n=Math.round((b-a)/4.1), s=(b-a)/n; for(let k=0;k<=n;k++) slab(X-.5,X+.1,a+k*s-.2,a+k*s+.2,0,H-1.2,white);
    for(let k=0;k<n;k++){ const z0=a+k*s+.2, z1=z0+s-.4, m=(z0+z1)/2; slab(X-.5,X-.3,z0,z1,0,1.1,brick); slab(X-.5,X-.3,z0,z1,3.4,4.4,white); slab(X-.5,X-.42,z0,z1,9.2,.5,redP);
      for(const [y,h] of [[1.15,1.9],[7.85,1.35]]){ slab(X-.5,X-.44,z0,z1,y,h,dark); for(let j=0;j<4;j++){ const q=z0+(z1-z0)*j/4; quad(lit(q,y),[X-.41,q+.9],[X-.41,q+.06],y+.08,y+h-.08,win); } }
      if(hash2(k,a|0)<.5){ slab(X-.45,X+.15,m-.4,m+.4,1.25,.5,C('#d4d2c9')); } if(hash2(k+9,a|0)<.4) slab(X-.3,X-.27,m-.5,m+.5,4.9,1.7,win); } }
  slab(X-.5,X+.35,88,162.7,H-1.4,1.35,wh2); slab(X-.5,X+.1,88,162.7,3.1,.35,wh2);
  plane(X+.0-.27,6.1,105.5,Math.PI/2,3.9,1.1,txt(['WESTERN BLOCK','LABORATORIES'],'#dedcd5','#62778c',['bold 58px sans-serif','bold 58px sans-serif'],512,150));
  for(const z of [88,94,100,104.2,107.6,124,130,136.5,143,149,157]) for(const [a,b] of z<110?[[-248.3,-241],[-239.8,-232.6]]:[[-247,-232]]){ hexa([[a,H+.55,z+1.5],[b,H+.55,z+1.5],[b,H+1.75,z-1.4],[a,H+1.75,z-1.4],[a,H+.62,z+1.5],[b,H+.62,z+1.5],[b,H+1.82,z-1.4],[a,H+1.82,z-1.4]],C('#5d6672')); for(let x=a+.3;x<b;x+=2.3) slab(x-.04,x+.04,z-1.3,z-1.22,H,1.7,rail); }
  { const r=[[-365.2,89.2],[-365,120.9],[-350.2,127],[-350.2,147],[-333.1,147],[-291.6,145.7],[-262.8,146.8],[-262.8,89]]; ringPrism([r],0,7.6,white); for(const e of edges(r)){ const n=Math.max(1,Math.round(e.L/4.2)), s=e.L/n; bx(e,e.L/2,.1,e.L,.2,6.8,1,wh2); for(let k=0;k<n;k++){ bx(e,s*(k+.5),.03,s-.5,.06,.1,1,brick); for(const y of [1.2,4.9]) pane(e,s*k+.5,s*(k+1)-.5,y,y+1.4,.08,win); } } }
  // the last part of the walkway: a ramp on the left and steps on the right up to the entrance, with a rail between them
  const zc=x=>111.49+(x+221)*-.0195, M=SKY, xr=-231.6, D=data.decks; slopeX(-221,xr,111.55,113.1,M,FL,.4,stone); slab(-227.4,-221,110.05,111.55,M-.35,.35,stone); for(let k=0;k<9;k++) slab(xr,-227.4-k*.36,110.05,111.55,M+k*.178-.1,.278,stone); slab(W+2,X-.4,P0,P1,FL-.02,.05,conc);
  D.push([-221,112.3,xr,112.3,M,FL,1.3],[-220.5,110.8,-227.4,110.8,M,M,1.3],[-227.4,110.8,-230.6,110.8,M,FL,1.3],[-230.4,111.6,-246.4,111.6,FL,FL,3.8]); (data.open||(data.open=[])).push([[-230.4,109.6],[-246.6,109.6],[-246.6,113.6],[-230.4,113.6]]);
  for(const z of [110,113.1]){ slopeX(-221,-231,z-.09,z+.09,M+.95,FL+.95,1.5,C('#c5baa1')); slopeX(-221,-231,z-.17,z+.17,M+1.07,FL+1.07,.12,cap); } for(const x of [-223,-227.5]) for(const z of [110.3,112.8]) slab(x-.16,x+.16,z-.16,z+.16,0,M-.1,stone);
  for(const [p,q,u,v] of [[-222,-227.4,M,M],[-227.4,-230.6,M,FL]]) for(const h of [.5,.95]) tube([p,u+h+(221-Math.abs(p))*-.0,111.55],[q,v+h,111.55],.03,rail); for(const x of [-222,-224.7,-227.4,-229,-230.6]){ const y=x<-227.4?M+(-227.4-x)/3.2*(FL-M):M; tube([x,y,111.55],[x,y+.95,111.55],.03,rail); }
  for(const x of [-234,-239,-244]) box(glowS,x,111.6,.25,1.1,7.6,.08,0,C('#fff3d8'));
  // stairs on the north side of the junction, walls sloping down with them
  { const a=-205.95, b=-204.15, z1=109.75, n=14, run=.31, z0=z1-n*run; slab(a,b,z1,110,M-.35,.35,stone); for(let k=0;k<n;k++) slab(a,b,z1-(k+1)*run,z1-k*run,Math.max(0,M-(k+1)*M/n-.25),M/n+(M-(k+1)*M/n>.25?.25-M/n+M/n:0)+.0,conc);
    for(const x of [a,b]){ slopeZ(z0,z1,x-.1,x+.1,.95,M+.95,1.25,C('#a79f8e')); slopeZ(z0,z1,x-.17,x+.17,1.07,M+1.07,.12,cap); slab(x-.1,x+.1,z1,110.0,M-.35,1.3,C('#a79f8e')); slab(x-.17,x+.17,z1,110.1,M+.95,.12,cap); }
    D.push([-205.05,111.3,-205.05,z1,M,M,1.6],[-205.05,z1,-205.05,z0,M,0,1.6]); markOcc(-205,107,3.4); DBG.nstairs=[-205,z0]; }
  // green signs on both sides of the walkway where the brick path goes under it
  { const g=txt(['कॉरीडोर में वाहन','वर्जित है।'],'#1f8a5b','#ffffff',['bold 46px sans-serif','bold 46px sans-serif'],256,160), e=txt(['Vehicles in Corridors','Prohibited'],'#1f8a5b','#ffffff',['bold 30px sans-serif','bold 34px sans-serif'],256,160); for(const [dz,ry,s] of [[-1.68,Math.PI,1],[1.68,0,-1]]) for(const [c,q] of [[g,1],[e,-1]]) plane(-212+q*s*.62,M+.1,111.33+dz,ry,1.15,.74,c); }
  // bougainvillea: bare twisted stems with a wide pink crown, and petals on the ground
  const boug=(x,z,s,h,c0,w=1)=>{ const st=C('#5a4a40'), c=[c0,'#c93bb0','#e255c0','#a82f8f','#5f7f3c'].map(q=>C(q)); for(let i=0;i<7;i++){ const a=i*.9+R(), r=.35+R()*.3; tube([x,0,z],[x+Math.cos(a)*r,h*.3,z+Math.sin(a)*r],.07*s,st); tube([x+Math.cos(a)*r,h*.3,z+Math.sin(a)*r],[x+Math.cos(a)*s*.9,h*.72,z+Math.sin(a)*s*.9*w],.045*s,st); }
    for(let i=0;i<260;i++){ const a=i*2.4, r=Math.sqrt(i/260), g=new THREE.IcosahedronGeometry((.13+R()*.15)*Math.sqrt(s),0); put(g,x+Math.cos(a)*r*s*1.7,h*.68+(1-r*r)*h*.34+(R()-.5)*.5-r*.3,z+Math.sin(a)*r*s*1.7*w,c[R()*5|0]); }
    for(let i=0;i<60;i++){ const a=R()*6.3, r=Math.sqrt(R())*s*1.9, u=.08+R()*.1; slab(x+Math.cos(a)*r-u,x+Math.cos(a)*r+u,z+Math.sin(a)*r*w-u,z+Math.sin(a)*r*w+u,.07,.012,c[1+(R()*3|0)]); } markOcc(x,z,2); };
  boug(-218.5,133.2,2,3.9,'#d63fb8'); boug(-201.2,120.9,1.5,3.6,'#d8359c'); boug(-208.6,146.5,1.3,3.6,'#d12a62',1.5); boug(-202.3,151,1,3.5,'#c9306e',1.6);
  const l=labels.find(q=>/Western Labs/.test(q.name)); if(l){ l.y=H+5; l.x=-240; l.z=112; } DBG.westlab=[X,111,H]; }
