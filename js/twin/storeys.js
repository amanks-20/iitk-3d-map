// Twin layer (Aman Kumar Singh): storeys for buildings that have none in the map data, measured from satellite data.
// data/twin.json is made by scripts/build_twin_data.py and is optional: without it every building keeps the guess it had.
// A mapped or hand-set storey count always wins. Hand-styled buildings keep the look they were matched to, unless the
// satellite says they are at least two storeys taller than the guess (for example ESB2 and the Faculty Building Annexe).
const STOREY_SRC={map:['Mapped','#1f8a74'],sat:['Satellite estimate','#3d6fd6'],type:['Guessed from building type','#e0782f'],model:['Hand-made model','#9aa3ad']};
{ const M=new Map(((TWIN&&TWIN.buildings)||[]).map(r=>[r.slice(0,4).join(),r]));
  const guess=b=>{ const ar=Math.abs(signedArea(toPts(b.r[0]))), known={university:3,dormitory:4,residential:3,house:2,school:2,kindergarten:1,construction:2}, f=known[b.t]??(ar>900?3:ar>250?2:1); return b.t==='university'&&ar>2500?4:f; };
  for(const b of data.buildings){ if(b.ph){ b.l=b.ph; b.hs='model'; continue; } if(b.cust){ b.hs='model'; continue; } if(b.l||b.h){ b.hs='map'; continue; }
    const r=M.get(b.r[0].slice(0,4).join()); if(!r||(b.sty&&r[4]<guess(b)+2)){ b.hs='type'; continue; }
    b.l=r[4]; b.hs='sat'; b.hm=r[5]; } }
