// Twin layer (Aman Kumar Singh): concrete detail for ordinary buildings, following reference photos of the campus:
// a plinth, a slab edge at every floor, sunshades (chajjas) over the windows and a coping on the parapet.
// Buildings that already have a hand-matched style or model are left alone. Phones skip it (too small to see there).
if(!isCoarse){ const T0=performance.now(), slab=C('#e4ddcf'), cop=C('#d8d2c6'), pl=C('#a59d90'); let n=0;
  bInfo.forEach(b=>{ if(b.cust||b.styled||b.area<45||b.H<3.5) return; const hip=b.hip;
    for(const e of edges(b.outer)){ if(e.L<2.2) continue; n++;
      band(e,0,0.45,0.05,0.12,pl,0.1);
      const fl=Math.round((b.H-0.7)/3.3);
      for(let k=1;k<fl;k++) band(e,k*3.3-0.12,0.26,0.06,0.16,slab,0.12);
      if(!hip) band(e,b.H-0.02,0.16,-0.02,0.42,cop,0.3);
      if(e.L>5&&b.area>120) for(let k=0;k<fl;k++) band(e,k*3.3+2.78,0.09,0.32,0.62,slab,-1.2); } });
  window.__t.facades=Math.round(performance.now()-T0); window.__t.facadeWalls=n; }
// Library roof: the photos show a second concrete crown across the roof from the first, and rows of small light turrets along the edges
for(const o of decos){ if(o.cust!=='library') continue; const cc=C('#ddd7cb'), E=edges(o.rings[0]).filter(e=>e.L>20).sort((p,q)=>q.L-p.L); if(E.length<2) break;
  const e=E.find((q,i)=>i&&Math.abs(Math.cos(q.ang-E[0].ang))>.9); if(e){ const [x,z]=e.at(e.L/2,-4), c=Math.cos(e.ang), s=Math.sin(e.ang); box(dg,x,z,8.4,3.2,15.6,.8,e.ang,cc); for(const k of [-2.7,0,2.7]) for(let j=0;j<5;j++) box(dg,x+c*k,z+s*k,2.3-j*.34,3-j*.2,16.4+j*.95,.95,e.ang,cc); }
  for(const q of E){ const n=Math.floor(q.L/7); for(let k=0;k<n;k++){ const t=q.L*(k+.5)/n; if(Math.abs(t-q.L/2)<6) continue; const [x,z]=q.at(t,-2.4); box(dg,x,z,2.1,2.1,15.6,1.5,q.ang,cc); box(dg,x,z,2.5,2.5,17.1,.18,q.ang,cc); } } }
