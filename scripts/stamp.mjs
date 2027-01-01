// Sets every ?v= in index.html and js/main.js from the file's own content, so a changed file always gets a new address and
// an unchanged one stays cached. Run before publishing:  node scripts/stamp.mjs   (--check only reports)
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'), check=process.argv.includes('--check'); let stale=0;
const hash=f=>createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
for(const f of ['js/ui/people.js','js/ui/student.js','js/world/campus-life.js','js/main.js','index.html']){ const p=path.join(root,f), s=fs.readFileSync(p,'utf8');   // main.js before index.html: its own address depends on its content
  const o=s.replace(/((?:js|css|data)\/[\w\/.-]+\.(?:js|css|json|bin)|(?<![\w\/])(?:campus|people)\.json)\?v=[\w]+/g,(m,u)=>{ const n=`${u}?v=${hash(u)}`; if(n!==m) stale++; return n; });
  if(!check&&o!==s) fs.writeFileSync(p,o); }
console.log(check?`${stale} address(es) out of date`:`${stale} address(es) updated`); process.exit(check&&stale?1:0);
