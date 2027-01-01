// Exploring the normal 3D view like a game: the Rotate button, hold-to-turn arrows, and keys to fly, turn, tilt and zoom.
/* ================= EXPLORE ================= */
const ex3={keys:{},turn:0,mx:0,mz:0,ry:0,rt:0,zm:0,rot:false}, bRot=document.getElementById('bRot');
const exOk=()=>!wk.on&&!guide&&!flat2D;
// Rotate on: a plain drag (or one finger) turns the view. Off: it moves the map, as before. Right-drag and two fingers always turn it.
function setRotate(on,quiet){ on=on&&!flat2D; if(on&&angleLock) setAngleLock(false); ex3.rot=on; bRot.classList.toggle('on',on); bRot.setAttribute('aria-pressed',on);
  controls.mouseButtons.LEFT=on?THREE.MOUSE.ROTATE:THREE.MOUSE.PAN; controls.mouseButtons.RIGHT=on?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE; controls.touches.ONE=on?THREE.TOUCH.ROTATE:THREE.TOUCH.PAN;
  if(!quiet) showHint(on?'Drag to turn and tilt · tap Rotate again to move':'Drag to move the map',3500); kick(); }
controls.mouseButtons.MIDDLE=THREE.MOUSE.ROTATE;   // pressing the wheel turns too
bRot.onclick=()=>setRotate(!ex3.rot);
for(const [id,s] of [['bTurnL',1],['bTurnR',-1]]){ const b=document.getElementById(id), stop=()=>{ ex3.turn=0; };
  b.addEventListener('pointerdown',e=>{ ex3.turn=s; try{ b.setPointerCapture(e.pointerId); }catch(_){} }); for(const ev of ['pointerup','pointercancel','lostpointercapture','blur']) b.addEventListener(ev,stop);
  b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ ex3.turn=s; e.preventDefault(); } }); b.addEventListener('keyup',stop); b.addEventListener('contextmenu',e=>e.preventDefault()); }
const EXK=/^(Key[WASDQERF]|Arrow(Up|Down|Left|Right)|Equal|Minus|NumpadAdd|NumpadSubtract|Shift(Left|Right))$/;
addEventListener('keydown',e=>{ if(!exOk()||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||!EXK.test(e.code)) return; ex3.keys[e.code]=true; if(/^Arrow/.test(e.code)) e.preventDefault(); });
addEventListener('keyup',e=>{ delete ex3.keys[e.code]; if(e.key==='Meta') ex3.keys={}; }); addEventListener('blur',()=>{ ex3.keys={}; ex3.turn=0; });
const _eo=new THREE.Vector3(), _es=new THREE.Spherical();
function stepExplore(dt){
  if(!exOk()){ ex3.keys={}; ex3.turn=ex3.mx=ex3.mz=ex3.ry=ex3.rt=ex3.zm=0; return; }
  const k=ex3.keys, on=(...c)=>c.some(q=>k[q])?1:0, lock=angleLock?0:1, a=1-Math.exp(-dt*9);
  const go={mx:on('KeyD','ArrowRight')-on('KeyA','ArrowLeft'),mz:on('KeyW','ArrowUp')-on('KeyS','ArrowDown'),ry:((on('KeyQ')-on('KeyE'))+ex3.turn)*lock,rt:(on('KeyF')-on('KeyR'))*lock,zm:on('Minus','NumpadSubtract')-on('Equal','NumpadAdd')};
  let busy=0; for(const q in go){ ex3[q]+=(go[q]-ex3[q])*a; if(Math.abs(ex3[q])<.004&&!go[q]) ex3[q]=0; if(ex3[q]) busy=1; }   // ease in and out
  if(!busy) return; if(go.mx||go.mz||go.ry||go.rt||go.zm){ fly=null; hideHint(); } controls.autoRotate=false; idleT=performance.now();
  _eo.copy(camera.position).sub(controls.target); _es.setFromVector3(_eo); const v=Math.max(30,_es.radius*.75)*(on('ShiftLeft','ShiftRight')?2.4:1)*dt, s=Math.sin(_es.theta), c=Math.cos(_es.theta);
  controls.target.x+=(-s*ex3.mz+c*ex3.mx)*v; controls.target.z+=(-c*ex3.mz-s*ex3.mx)*v;
  _es.theta+=ex3.ry*1.25*dt; _es.phi=THREE.MathUtils.clamp(_es.phi+ex3.rt*.8*dt,controls.minPolarAngle,controls.maxPolarAngle); _es.radius=THREE.MathUtils.clamp(_es.radius*(1+ex3.zm*1.3*dt),controls.minDistance,controls.maxDistance);
  camera.position.copy(controls.target).add(_eo.setFromSpherical(_es)); kick(); }
if(!isTouch) document.getElementById('hint').textContent='Drag to move · right-drag to rotate · scroll to zoom · W A S D and Q E to fly';
