// SIS security guards on duty at the main gate, the four Academic Area gates and the west gate. Uniform from photos: dark grey-green shirt and
// trousers, dark red shoulder cord, red SIS badge, wide belt; either a black beret with long sleeves or a wide-brim hat with a tricolour band. Where they stand is illustrative, except at Gate 3.
{ const shirt=C('#4a5456'), fold=C('#414a4c'), trou=C('#363e41'), blk=C('#16171a'), web=C('#2a2f30'), skin=C('#8f6244'), cord=C('#a3203a'), red=C('#b3262d'), silver=C('#c3c8cc'), brass=C('#c9a552'), cane=C('#a9763f'), hair=C('#211a17');
  const no=data.noWalk||(data.noWalk=[]), badge=txt(['SIS','SECURITY'],'#b3262d','#ffffff',['bold 44px sans-serif','bold 21px sans-serif'],112,96);
  // x, z: feet · ry: way he faces (0 = +z) · pose: 'stand' (arms down), 'stop' (palm out to traffic), 'radio' (walkie-talkie to the ear)
  const guard=(x,z,ry,pose='stand',beret=true)=>{ const c=Math.cos(ry), s=Math.sin(ry), P=(u,y,v)=>[x+u*c+v*s,y,z-u*s+v*c];
    const B=(u,y,v,w,h,d,col)=>put(new THREE.BoxGeometry(w,h,d),...P(u,y,v),col,ry), limb=(a,b,r,col)=>tube(P(...a),P(...b),r,col), cyl=(r1,r2,h,n,u,y,v,col)=>put(new THREE.CylinderGeometry(r1,r2,h,n),...P(u,y,v),col,ry);
    const ball=(u,y,v,r,col,sy=1)=>{ const g=new THREE.IcosahedronGeometry(r,1); g.scale(1,sy,1); put(g,...P(u,y,v),col,ry); };
    for(const k of [-1,1]){ B(k*.1,.05,.05,.11,.1,.28,blk); cyl(.092,.072,.8,7,k*.1,.48,0,trou); }
    B(0,.9,0,.36,.14,.22,trou); B(0,.985,0,.385,.075,.245,web); B(0,.985,.126,.085,.065,.02,beret?brass:silver);                                       // hips, wide belt, buckle
    { const g=new THREE.CylinderGeometry(.22,.185,.47,10); g.scale(1,1,.6); put(g,...P(0,1.245,0),shirt,ry); } B(0,1.455,0,.4,.07,.19,shirt);
    for(const k of [-1,1]){ B(k*.1,1.29,.13,.11,.11,.015,fold); B(k*.17,1.495,0,.12,.02,.11,fold); } B(0,1.25,.137,.02,.4,.008,fold); B(-.1,1.375,.14,.1,.026,.01,red);   // pockets, shoulder flaps, buttons, name plate
    const arm=(k,el,ha)=>{ const sh=[k*.235,1.43,0]; limb(sh,el,.06,shirt); limb(el,ha,beret?.05:.042,beret?shirt:skin); ball(...ha,.05,skin); ball(...sh,.07,shirt); };
    if(pose==='stop') arm(-1,[-.27,1.33,.27],[-.25,1.5,.5]); else if(pose==='radio'){ arm(-1,[-.34,1.18,.12],[-.17,1.56,.13]); B(-.17,1.63,.12,.05,.14,.04,blk); limb([-.17,1.7,.12],[-.17,1.82,.12],.008,blk); }
    else arm(-1,[-.28,1.16,0],[-.27,.93,.08]);
    arm(1,[.28,1.16,0],[.27,.93,.09]); limb([.27,1.0,.08],[.3,.04,.22],.014,cane); B(.272,.975,.085,.065,.02,.065,blk);                    // cane, watch
    for(const [a,b] of [[[.2,1.5,.03],[.27,1.3,.1]],[[.27,1.3,.1],[.2,1.2,.16]],[[.2,1.2,.16],[.1,1.34,.15]],[[.2,1.5,.05],[.1,1.34,.15]]]) limb(a,b,.011,cord);   // cord from the shoulder, under the arm, to the pocket
    { const q=P(.325,1.31,0); plane(...q,ry+Math.PI/2,.11,.095,badge,.08); }
    cyl(.052,.058,.1,7,0,1.53,0,skin); ball(0,1.68,0,.108,skin,1.2); B(0,1.642,.104,.085,.018,.02,hair); B(0,1.7,-.03,.212,.1,.16,hair);
    if(beret){ cyl(.117,.115,.035,12,0,1.765,0,web); const g=new THREE.SphereGeometry(.14,10,5,0,Math.PI*2,0,Math.PI/2); g.scale(1,.5,1); put(g,...P(-.02,1.78,-.01),blk,ry,.16); B(.06,1.8,.118,.03,.035,.012,brass); }   // beret, pulled to one side, with a badge
    else { cyl(.215,.225,.018,16,0,1.765,0,blk); cyl(.105,.122,.11,12,0,1.825,0,blk); cyl(.124,.126,.03,12,0,1.787,0,web);                         // hat: wide brim, crown, band
    for(const [i,col] of ['#e8862e','#f2f0ea','#2c7d46'].entries()) B(0,1.838-i*.014,.121,.05,.014,.012,C(col)); }
    no.push([x-.3,x+.3,z-.3,z+.3]); markOcc(x,z,1.3); (DBG.guards||(DBG.guards=[])).push([x,z,ry]); };
  const clear=(x,z)=>[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([a,b])=>!roadAt(x+a,z+b))&&!bInfo.some(b=>Math.abs(b.cx-x)<90&&Math.abs(b.cz-z)<90&&pip(x,z,b.outer));
  // a guard on the kerb beside each gate, clear of the open gate leaf and the guard room, looking across the lane
  const SEEN={'Academic Area Gate 3':[-276.95,306.4,-.25,'stand',false]};   // where photos of June 2025 show the guard: in a hat, outside the gate between the two west pillars, facing the road
  let n=0; for(const g of DP){ const acad=g.t==='gate'&&/Academic Area Gate/.test(g.n||''), west=g.t==='lift_gate'&&g.x<-1000; if(!acad&&!west) continue; if(SEEN[g.n]){ guard(...SEEN[g.n]); n++; continue; }
    const wy=acad?wayAt(g.x,g.z):null, r=wy&&wy.d<6?{ang:wy.ang,w:Math.max(3,wy.w)}:nearestRoad(g.x,g.z,25); if(!r) continue;
    const ax=Math.cos(r.ang), az=Math.sin(r.ang), cx=-az, cz=ax, h=(r.w+2.6)/2; let at=null;
    for(const out of [.3,.9,1.6,2.4,3.4,4.6]) for(const back of [2.2,3.2,4.5,6]) for(const k of [1,-1]){ if(at) continue; const x=g.x+cx*k*(h+out)-ax*back, z=g.z+cz*k*(h+out)-az*back; if(clear(x,z)) at=[x,z,Math.atan2(-cx*k-ax*.35,-cz*k-az*.35)]; }
    if(at) guard(...at,['stand','radio'][n++%2]); else console.warn('no room for a guard at',g.n||'west gate'); }
  // main gate: one at each barrier, one at the door of the brick hut, one by the cabin at the entrance
  guard(1002.6,296.2,Math.PI/2,'stop',false); guard(975.2,301.6,Math.PI/2,'radio'); guard(1108.6,289.2,Math.PI*.3,'stand'); guard(990.9,314.2,Math.PI,'stand',false); }
