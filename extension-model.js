// Separately modeled 1950s north-side buildings. OSM ways and address nodes
// distinguish Solborg (west/north) and Kirkeveien 5 (east) from Solbygg.
const solborgIds=new Set([177584545,686482470]);
const kirkeIds=new Set([177584546]);
const laterIds=new Set([...solborgIds,...kirkeIds]);
const laterWall=mat(0xdedfd7,.91),kirkeWall=mat(0xe4e3d8,.9),tileRoof=mat(0x934d38,.84,texture('#b4846c',.14,5)),baseStone=mat(0x555751),enclosedGlass=mat(0x829a9e,.30),balconyFrame=mat(0x67787a,.55),railPale=mat(0xd8dace,.65);
function extensionBuilding(id,p){
  const north=id===686482470,solborg=solborgIds.has(id),floor=2.78,h=floor*4+.48,base=.22;
  poly(p,h-.43,solborg?laterWall:kirkeWall,.43);poly(p,.43,baseStone);
  // Long-axis frame, from the mapped longest wall. Orient its normal toward
  // the documented balcony side: south for north block, west for east block.
  let longest=0,ux=1,uz=0;
  for(let i=1;i<p.length;i++){let dx=p[i][0]-p[i-1][0],dz=p[i][1]-p[i-1][1],l=Math.hypot(dx,dz);if(l>longest){longest=l;ux=dx/l;uz=dz/l}}
  let nx=-uz,nz=ux;const desired=north?[0,1]:[-1,0];if(nx*desired[0]+nz*desired[1]<0){nx=-nx;nz=-nz}
  const us=p.map(q=>q[0]*ux+q[1]*uz),ns=p.map(q=>q[0]*nx+q[1]*nz),umin=Math.min(...us),umax=Math.max(...us),nmin=Math.min(...ns),nmax=Math.max(...ns),length=umax-umin,width=nmax-nmin;
  const at=(u,n)=>[ux*u+nx*n,uz*u+nz*n],rot=-Math.atan2(uz,ux),put=(u,y,n,w,hh,d,m)=>{const [x,z]=at(u,n);box(x,y,z,w,hh,d,m,rot)};
  // Gable geometry, a long red tile roof with a ridge, eaves and end gables.
  const a=umin-.18,b=umax+.18,c=nmin-.17,d=nmax+.17,mid=(c+d)/2,peak=h+2.15;
  const xyz=(u,y,n)=>{const [x,z]=at(u,n);return[x,y,z]};
  const v=[xyz(a,h,c),xyz(b,h,c),xyz(a,h,d),xyz(b,h,d),xyz(a,peak,mid),xyz(b,peak,mid)];
  function triangles(indices,material){let verts=[];for(const i of indices)verts.push(...v[i]);let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals();let m=material.clone();m.side=T.DoubleSide;mesh(g,m)}
  triangles([0,1,5,0,5,4,2,4,5,2,5,3],tileRoof);triangles([0,4,2,1,3,5],solborg?laterWall:kirkeWall);
  put((a+b)/2,h+.02,c,length+.5,.18,.22,railPale);put((a+b)/2,h+.02,d,length+.5,.18,.22,railPale);
  for(let j=1;j<=4;j++)put(umin+length*j/5,peak+.42,mid,.45,1.0,.65,baseStone);
  // Existing window detailing applied only to these later blocks, with a
  // regular shorter rhythm, rather than the Solbygg rounded corner modules.
  facade(p,4,base,false);
  const count=north?3:(solborg?4:3),pitch=length/count,balconyWidth=north?Math.min(7,pitch*.73):Math.min(7.1,pitch*.62),dep=1.65;
  for(let i=0;i<count;i++){
    const u=umin+(i+.5)*pitch;
    // Solborg's enclosed balcony towers contrast with Kirkeveien 5's open rails.
    for(let f=0;f<4;f++){
      const y=.49+f*floor,front=nmax+dep*.75;
      put(u,y,front-dep*.48,balconyWidth,.20,dep,baseStone);
      const rail=solborg?enclosedGlass:railPale;
      put(u,y+.58,front,balconyWidth,.78,.13,rail);
      put(u,y+1.02,front,balconyWidth+.1,.10,.16,balconyFrame);
      for(const k of [-1,1])put(u+k*balconyWidth/2,y+.57,front-dep*.48,.12,.78,dep,rail);
      if(solborg){
        // Segmented glazing above a pale steel/parapet band, as in the listing facade.
        put(u,y+1.79,front,balconyWidth,1.45,.10,enclosedGlass);
        for(let k=0;k<=4;k++)put(u-balconyWidth/2+k*balconyWidth/4,y+1.40,front+.045,.063,2.6,.09,balconyFrame);
        for(let k of [-1,1])put(u+k*balconyWidth/2,y+1.75,front-dep*.48,.10,1.45,dep,enclosedGlass);
        put(u,y+2.62,front-dep*.48,balconyWidth+.13,.14,dep+.12,railPale);
      }
    }
  }
}
