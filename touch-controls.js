// Native pointer/touch controls: simultaneous joystick + look, and pinch orbit.
const touchDevice=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
if(touchDevice){
  document.body.classList.add('touch-device');
  $('mapbox').hidden=true;$('mapcheck').checked=false;$('guide').hidden=true;
  $('notice').textContent='Left thumb to move · drag scene to look';
  $('welcome').querySelector('p.muted').textContent='Touch controls · drag the left joystick to walk · swipe the scene to look';
  $('welcome').querySelector('#enter').textContent='Enter exploration →';
  $('quality').value='Low';$('quality').dispatchEvent(new Event('change'));
  const touchFov=()=>{cam.fov=innerWidth<innerHeight?82:64;cam.updateProjectionMatrix()};touchFov();window.addEventListener('resize',touchFov);
  const control=document.createElement('div');control.id='touch-controls';control.innerHTML='<div id="joystick" role="application" aria-label="Movement joystick"><span id="stick"></span></div><div id="touch-help">DRAG TO LOOK</div><div id="touch-flight" hidden><button data-key="Space" aria-label="Fly up">▲</button><button data-key="ControlLeft" aria-label="Fly down">▼</button></div><div id="touch-orbit" hidden><button id="zoomIn" aria-label="Zoom in">＋</button><button id="zoomOut" aria-label="Zoom out">−</button></div><button id="touch-ui" aria-label="Toggle interface">UI</button>';
  document.body.append(control);
  const joystick=$('joystick'),stick=$('stick'),surface=renderer.domElement;
  const move={x:0,y:0};let joyId=null;const pointers=new Map();let pinchDistance=0;
  window.touchMotion=move;
  function updateStick(x,y){const r=joystick.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2),radius=r.width*.34,scale=Math.min(1,radius/(Math.hypot(dx,dy)||1));move.x=dx*scale/radius;move.y=-dy*scale/radius;stick.style.transform=`translate(${move.x*radius}px,${-move.y*radius}px)`}
  function clearStick(){joyId=null;move.x=move.y=0;stick.style.transform='translate(0,0)'}
  joystick.addEventListener('pointerdown',e=>{if(joyId!==null)return;joyId=e.pointerId;joystick.setPointerCapture(e.pointerId);updateStick(e.clientX,e.clientY);e.preventDefault()});
  joystick.addEventListener('pointermove',e=>{if(e.pointerId===joyId){updateStick(e.clientX,e.clientY);e.preventDefault()}});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])joystick.addEventListener(event,e=>{if(e.pointerId===joyId)clearStick()});
  function pinch(){if(pointers.size<2)return 0;const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
  surface.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;surface.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});pinchDistance=pinch();e.preventDefault()});
  surface.addEventListener('pointermove',e=>{const old=pointers.get(e.pointerId);if(!old)return;const dx=e.clientX-old.x,dy=e.clientY-old.y;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(mode===1){if(pointers.size>=2){const next=pinch();if(pinchDistance>0&&next>0)dist=Math.max(8,Math.min(320,dist*pinchDistance/next));pinchDistance=next}else{orbitYaw-=dx*.006;orbitPitch=Math.max(.05,Math.min(1.48,orbitPitch+dy*.005))}}else{const s=+$('sens').value*.004;yaw+=dx*s;pitch=Math.max(-1.5,Math.min(1.5,pitch-dy*s))}e.preventDefault()});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(event,e=>{pointers.delete(e.pointerId);pinchDistance=pinch()});
  control.querySelectorAll('[data-key]').forEach(b=>{let active=null;b.addEventListener('pointerdown',e=>{active=e.pointerId;b.setPointerCapture(active);keys[b.dataset.key]=true;e.preventDefault()});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>{if(active===e.pointerId){keys[b.dataset.key]=false;active=null}})});
  $('zoomIn').onclick=()=>dist=Math.max(8,dist*.79);$('zoomOut').onclick=()=>dist=Math.min(320,dist*1.26);$('touch-ui').onclick=hide;
  function syncTouch(){joystick.hidden=mode===1;$('touch-flight').hidden=mode!==2;$('touch-orbit').hidden=mode!==1;$('touch-help').textContent=mode===1?'DRAG TO ORBIT · PINCH TO ZOOM':mode===2?'DRAG TO LOOK · ▲ ▼ ALTITUDE':'DRAG TO LOOK';$('notice').hidden=true;clearStick();pointers.clear()}
  const initialChange=changeMode;changeMode=function(){initialChange();syncTouch()};$('mode').onclick=changeMode;
  $('enter').onclick=()=>{$('welcome').hidden=true;control.classList.add('active');syncTouch()};
  window.addEventListener('blur',()=>{clearStick();pointers.clear();keys={}});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearStick();pointers.clear();keys={}}});
  syncTouch();
}
