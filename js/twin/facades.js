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
