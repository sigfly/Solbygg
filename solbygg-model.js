// The southern pair of Schoder wings. The ground-floor polygon is from OSM;
// upper corner and facade articulation are reconstructed from 2009/2014 photos.
const originalWingIds=new Set([148238889,177584529]);
const sbWall=mat(0xf0d8b8,.90,texture('#f5eee3',.065,5)),sbParapet=mat(0xbfc2b8,.86),sbEave=mat(0x716d64,.82),sbSill=mat(0xc0c0b5,.87),sbBase=mat(0x777b77,.92),sbSteel=mat(0x747d7c,.48),sbFrame=mat(0xe6e8df,.75),sbDoor=mat(0x706457,.78),sbWindowBack=mat(0x2f444a,.6);
function glazing(){const c=document.createElement('canvas');c.width=64;c.height=128;let g=c.getContext('2d'),gradient=g.createLinearGradient(0,0,0,128);gradient.addColorStop(0,'#a6c5d4');gradient.addColorStop(.36,'#82a5b5');gradient.addColorStop(.55,'#607e87');gradient.addColorStop(1,'#465b5b');g.fillStyle=gradient;g.fillRect(0,0,64,128);g.fillStyle='#c5c6ba33';g.fillRect(0,0,10,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({color:0xc3d2d2,map:t,roughness:.32,metalness:.12})}
const sbGlass=glazing(),sbShopGlass=mat(0x65848a,.32),sbCurtain=mat(0x8faaa8,.82);
function solbyggWing(id,p){
  const east=id===148238889,dx=p[1][0]-p[0][0],dz=p[1][1]-p[0][1],ll=Math.hypot(dx,dz),sx=dx/ll,sz=dz/ll,ux=sz,uz=-sx;
  const loc=([x,z])=>[x*ux+z*uz,x*sx+z*sz],to=(u,s)=>[u*ux+s*sx,u*uz+s*sz];
  const local=p.map(loc),north=Math.min(local[0][1],local.at(-2)[1]),lo=Math.min(local[0][0],local.at(-2)[0]),hi=Math.max(local[0][0],local.at(-2)[0]),southern=Math.max(...local.map(q=>q[1])),front=southern-4.1,towerFront=southern-2.5,r=1.7;
  const floor=2.85,retail=3.22,upperHeight=8.55,top=11.77,pentHeight=2.72,towerHeight=top+pentHeight,inner=east?lo:hi,outer=east?hi:lo,sgn=east?1:-1,split=outer-sgn*4.9;
  const mkPoly=(pts,h,m,y=0)=>poly(pts.map(q=>to(...q)),h,m,y);
  const b=(u,y,s,w,h,d,m)=>{let[x,z]=to(u,s);box(x,y,z,w,h,d,m,-Math.atan2(uz,ux))};
  function face(u,s,y,w,h,normal,style='window',panes=3){
    const[x,z]=to(u,s),nx=normal[0],nz=normal[1],tx=nz,tz=-nx,rot=-Math.atan2(tz,tx);
    const put=(along,height,offset,width,hh,depth,m)=>box(x+tx*along+nx*offset,height,z+tz*along+nz*offset,width,hh,depth,m,rot);
    const gm=style==='shop'?sbShopGlass:sbGlass,frame=style==='shop'?sbFrame:sbSill;
    put(0,y,.035,w+.19,h+.18,.10,frame);put(0,y,.092,w+.02,h,.065,sbWindowBack);put(0,y,.135,w-.08,h-.08,.052,gm);
    for(let k=0;k<=panes;k++)put(-w/2+w*k/panes,y,.173,.06,h+.035,.058,sbFrame);
    put(0,y+h/2,.174,w+.09,.065,.07,sbFrame);put(0,y-h/2,.176,w+.09,.065,.085,sbFrame);
    if(style==='window')put(0,y-h/2-.06,.16,w+.23,.095,.25,sbSill);
    if(style==='shop')put(0,y-h*.22,.175,w,.047,.06,sbFrame);
  }
  const southNormal=[sx,sz],eastNormal=[ux,uz],westNormal=[-ux,-uz];
  // Rounded courtyard-side corner and the taller, square outer stair/room tower.
  const arc=[];for(let j=0;j<=16;j++){let a=Math.PI-j*Math.PI/32;arc.push([inner+sgn*r+sgn*r*Math.cos(a),front-r+r*Math.sin(a)])}
  // Body and upper levels intentionally have different footprints from the shops.
  const upperPts=[[inner,north],[inner,front-r],...arc.slice(1),[split,front],[split,towerFront],[outer,towerFront],[outer,north],[inner,north]];
  const mainPts=[[inner,north],[inner,front-r],...arc.slice(1),[outer,front],[outer,north],[inner,north]];
  poly(p,retail-.37,sbWall,.37);poly(p,.37,sbBase);
  mkPoly(upperPts,upperHeight,sbWall,retail);mkPoly([[split,front-.48],[split,towerFront],[outer,towerFront],[outer,front-.48],[split,front-.48]],pentHeight,sbWall,top);
  // Recessed fifth floor along the long block, not a flush fifth-storey facade.
  const inset=.92;const pentPts=[[lo+inset,north+.18],[lo+inset,front-1.65],[hi-inset,front-1.65],[hi-inset,north+.18],[lo+inset,north+.18]];
  mkPoly(pentPts,pentHeight,sbWall,top);mkPoly(pentPts,.13,sbEave,towerHeight);mkPoly([[split-.035*sgn,front-.53],[split-.035*sgn,towerFront+.23],[outer+.23*sgn,towerFront+.23],[outer+.23*sgn,front-.53],[split-.035*sgn,front-.53]],.17,sbEave,towerHeight);
  // Fine eaves and balcony terrace band, rather than exaggerated floor stripes.
  function edgeRing(points,y,height,depth,material){for(let i=1;i<points.length;i++){let a=to(...points[i-1]),c=to(...points[i]),vx=c[0]-a[0],vz=c[1]-a[1],l=Math.hypot(vx,vz);if(l>.015)box((a[0]+c[0])/2,y,(a[1]+c[1])/2,l+.02,height,depth,material,-Math.atan2(vz,vx))}}
  edgeRing([[inner,north],...arc,[split,front]],top+.06,.15,.28,sbSill);edgeRing([[outer,north],[outer,front-.53]],top+.06,.15,.28,sbSill);edgeRing([[inner,north],[outer,north]],top+.06,.15,.28,sbSill);edgeRing(pentPts,towerHeight+.10,.12,.36,sbEave);
  // Ground shop canopy is traced on every curved segment of the mapped plinth.
  const shopRing=local.filter(q=>q[1]>southern-6.15);edgeRing(shopRing,retail+.03,.26,.33,sbEave);edgeRing(shopRing,retail-.19,.105,.36,sbSill);
  // A continuous glazed showroom wrapping the ground-level curves. Split the
  // actual perimeter into mullioned panes; preserve the opaque rear wall.
  for(let i=1;i<local.length;i++){const a=local[i-1],c=local[i],du=c[0]-a[0],ds=c[1]-a[1],l=Math.hypot(du,ds);if(l<.06||(a[1]+c[1])/2<southern-6.1)continue;const wh=[du*ux+ds*sx,du*uz+ds*sz];let nx=wh[1]/l,nz=-wh[0]/l;const center=to((a[0]+c[0])/2,(a[1]+c[1])/2),reference=to((lo+hi)/2,southern-3.2);if((center[0]-reference[0])*nx+(center[1]-reference[1])*nz<0){nx=-nx;nz=-nz}const sections=Math.max(1,Math.ceil(l/1.95));for(let j=0;j<sections;j++){let t=(j+.5)/sections;face(a[0]+du*t,a[1]+ds*t,1.68,l/sections-.025,2.42,[nx,nz],'shop',1)}}
  // Ground floor entrances and residential window pattern. Five entrance groups
  // per wing, using the mapped Agder allé 4A–J address spacing as a guide.
  const usable=front-north-1.8,spacing=usable/5;
  for(const side of [-1,1]){const u=side<0?lo:hi,normal=side<0?westNormal:eastNormal;
    for(let j=0;j<5;j++){
      const c=north+1.0+(j+.5)*spacing,doorSide=(east?side>0:side<0),pattern=[-5.35,-1.8,2.1,5.75];
      for(let f=0;f<4;f++){const cy=1.65+f*floor;
        for(let k=0;k<pattern.length;k++){const s=c+pattern[k];if(s>front-1.8||s<north+.8)continue;if(f===0&&doorSide&&k===1){face(u,s,1.24,1.05,2.07,normal,'window',1);let [x,z]=to(u,s);box(x+normal[0]*.22,.17,z+normal[1]*.22,1.52,.27,.76,sbSill,-Math.atan2(normal[0],normal[1]));}else face(u,s,cy,k===0?1.72:2.02,k===0?1.16:1.28,normal,'window',k===0?2:3);
          if(f>0&&k===2){const[x,z]=to(u,s),tx=normal[1],tz=-normal[0],rot=-Math.atan2(tz,tx),bw=2.94,dep=1.22,by=f*floor+.27;const put=(a,y,d,w,h,dd,m)=>box(x+tx*a+normal[0]*d,y,z+tz*a+normal[1]*d,w,h,dd,m,rot);put(0,by,.58,bw,.17,dep,sbSill);put(0,by+.49,dep,bw,.70,.095,sbParapet);put(0,by+.92,dep,bw+.05,.055,.09,sbSteel);for(let k2 of [-1,1]){put(k2*bw/2,by+.49,.60,.095,.70,dep,sbParapet);put(k2*bw/2,by+.92,.60,.065,.055,dep,sbSteel)}}
        }
      }
      for(let k of [-3.6,0,3.6]){let s=c+k;if(s<front-2.1&&s>north+.8)face(u+(side<0?inset:-inset),s,top+1.41,1.85,1.24,normal,'window',3)}
    }
    // Downpipes at section lines and the lower foundation ventilation slots.
    for(let j=1;j<5;j++){let s=north+j*spacing,[x,z]=to(u,s);box(x+normal[0]*.1,5.8,z+normal[1]*.1,.085,11.4,.085,sbSteel)}
  }
  // The characteristic square end tower: four aligned triple-pane windows, no
  // projecting balcony on this half of the southern facade.
  for(let f=0;f<4;f++){
    face((split+outer)/2,towerFront,retail+1.52+f*floor,2.25,1.32,southNormal,'window',3);
    face(outer,front-1.5,retail+1.52+f*floor,1.83,1.22,east?eastNormal:westNormal,'window',2);
  }
  // Curved wraparound window band at the inside corner, divided by slim white
  // mullions, repeated on each of the three main residential tiers.
  for(let f=0;f<3;f++){
    const y=retail+1.51+f*floor;
    for(let j=1;j<arc.length;j+=2){const a=arc[j-1],c=arc[Math.min(j+1,arc.length-1)],u=(a[0]+c[0])/2,s=(a[1]+c[1])/2,du=u-(inner+sgn*r),ds=s-(front-r),l=Math.hypot(du,ds),nx=(du*ux+ds*sx)/l,nz=(du*uz+ds*sz)/l;face(u,s,y,Math.hypot(c[0]-a[0],c[1]-a[1])-.005,1.30,[nx,nz],'window',1)}
    let u=inner+sgn*2.9;face(u,front,y,1.58,1.28,southNormal,'window',2);
    // A single long streamlined balcony on the curved half, with rounded front
    // corners. Solid grey front with a metal handrail above the parapet.
    const a=Math.min(inner+sgn*1.65,split-.16*sgn),c=Math.max(inner+sgn*1.65,split-.16*sgn),s0=front-.10,s1=front+1.58,rr=.36,bal=[[a,s0],[c,s0],[c,s1-rr]];
    for(let j=0;j<=8;j++){let ang=j*Math.PI/16;bal.push([c-rr+rr*Math.cos(ang),s1-rr+rr*Math.sin(ang)])}for(let j=0;j<=8;j++){let ang=Math.PI/2+j*Math.PI/16;bal.push([a+rr+rr*Math.cos(ang),s1-rr+rr*Math.sin(ang)])}bal.push([a,s0]);const by=retail+f*floor;
    mkPoly(bal,.20,sbSill,by-.11);edgeRing(bal.slice(2,-1),by+.42,.72,.12,sbParapet);edgeRing(bal.slice(2,-1),by+.91,.06,.12,sbSteel);edgeRing([[a,s0],[a,s1-rr]],by+.42,.72,.12,sbParapet);edgeRing([[c,s0],[c,s1-rr]],by+.42,.72,.12,sbParapet);
  }
  // Penthouse front terrace railing visible above the rounded tower.
  edgeRing([[inner+sgn*.75,front-.28],[split-.15*sgn,front-.28]],top+.47,.76,.08,sbParapet);
  // North-facing end near the later extension; avoid treating as a southern storefront.
  for(let f=0;f<4;f++)for(let j of [lo+2.7,hi-2.7])face(j,north,1.65+f*floor,1.88,1.24,[-sx,-sz],'window',2);
}
