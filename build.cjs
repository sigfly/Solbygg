const fs=require('fs');
const html=fs.readFileSync('app.html','utf8')
  .replace('<head>','<head><!-- Three.js license\n'+fs.readFileSync('THREE-LICENSE.txt','utf8')+'\n-->')
  .replace('new T.Vector3(12,1.7,101)','new T.Vector3(63,1.7,97)')
  .replace('yaw=.1;pitch=.035','yaw=-.64;pitch=.12')
  .replace('id="labels" type="checkbox" checked','id="labels" type="checkbox"')
  .replace('scene.add(sp);labelSprites.push(sp)','scene.add(sp);sp.visible=false;labelSprites.push(sp)')
  .replace('for(let f=1;f<5;f++){let y=f*2.85+1.65;','for(let f=1;f<4;f++){let y=f*2.85+1.65;')
  .replace('LOCAL PLAN · N ↑ · 100 M SCALE','LOCAL PLAN · N ↑ · © OpenStreetMap')
  .replace('asphalt.map.repeat.set(3,3);asphalt.color.setHex(0x929492);','asphalt.map=null;paving.map=null;asphalt.color.setHex(0x797d7c);paving.color.setHex(0xa9a69e);')
  .replace('poly(p,h,m);poly(p,.24,main?stone:dark,h);if(main){poly(p,.45,stone);facade(p,lev,0,true,com);','if(main&&!com&&lev===5){const midx=(Math.min(...p.map(q=>q[0]))+Math.max(...p.map(q=>q[0])))/2;const midz=(Math.min(...p.map(q=>q[1]))+Math.max(...p.map(q=>q[1])))/2;const upper=p.map(([x,z])=>[midx+(x-midx)*.84,midz+(z-midz)*.98]);poly(p,h-2.85,m);poly(p,.18,stone,h-2.85);poly(upper,2.85,m,h-2.85);facade(p,4,0,true,false);facade(upper,1,11.4,true,false);p=upper;}else{poly(p,h,m);if(main)facade(p,lev,0,true,com)}poly(p,.24,main?stone:dark,h);if(main){poly(p,.45,stone);')
  .replace('/*LIBRARY*/',()=>fs.readFileSync('three.min.js','utf8'))
  .replace('/*DATA*/[]',()=>fs.readFileSync('site-data.json','utf8'));
fs.writeFileSync('Solbygg_Kristiansand_3D.html',html);
