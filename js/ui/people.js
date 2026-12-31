// Professors directory (people.json).
// ---- professors (IIT Kanpur faculty directory)
const PEOPLE_AT=new Map(); let peopleMeta=null, peopleReady=false, peopleFailed=false;
function lblByName(n){ if(!n) return null; const k=nrm(n); return cardLabels.find(l=>nrm(l.name)===k)||cardLabels.find(l=>(l.alt||[]).some(a=>nrm(a)===k))||null; }
// two people can share a name, so links to a person also carry their profile id
const pslug=p=>((p.u||'').match(/([^\/?#]+)\/?$/)||[])[1]||'', personURL=p=>setURL({place:p.n,pid:pslug(p)});
fetch('people.json?v=c0278893').then(r=>{ if(!r.ok) throw new Error('people.json '+r.status); return r.json(); }).then(js=>{ peopleMeta=js;
  for(const p of js.items){ const bl=lblByName(p.b); p.bl=bl;
    if(bl){ if(!PEOPLE_AT.has(bl)) PEOPLE_AT.set(bl,[]); PEOPLE_AT.get(bl).push(p); }
    const nm=p.n.replace(/^(Prof\.?|Dr\.?)\s+/i,'');
    searchItems.push({person:p,l:{name:p.n,kind:'person',tier:5,rank:0,col:'#7c5cff',x:bl?bl.x:0,z:bl?bl.z:0},keys:[nrm(nm),nrm(nm.split(' ').slice(-1)[0])].filter(Boolean),acr:'',type:(p.d||'Faculty').replace(/^Department of /,'').slice(0,26)}); }
  for(const arr of PEOPLE_AT.values()) arr.sort((a,b)=>a.n.localeCompare(b.n));
  peopleReady=true; applyURL(true); if(document.activeElement===sq&&sq.value.trim()) renderResults(); }).catch(e=>{ console.error(e); peopleFailed=true; showHint('Professor search is unavailable right now. Places still work.',6000); });
function pickPerson(it){ const p=it.person; sq.value=p.n; closeResults(); sq.blur(); sclear.style.display='block';
  if(wk.on) exitWalk(true); if(p.bl){ setFocus(p.bl); flyToPl(p.bl); } showPersonCard(p); personURL(p); }
