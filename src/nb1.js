/* ---------- أدوات بناء ---------- */
function mat(c,extra){return new THREE.MeshLambertMaterial(Object.assign({color:c},extra||{}))}
function box(w,h,d,color,x,y,z,parent,noCol){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));
  m.position.set(x,y,z);(parent||scene).add(m);
  if(!noCol)colliders.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2});
  return m;
}
function wallSeg(x1,z1,x2,z2,h,color,parent,thick){
  const w=Math.abs(x2-x1)||(thick||0.4), d=Math.abs(z2-z1)||(thick||0.4);
  return box(w,h,d,color,(x1+x2)/2,PLATEAU+h/2,(z1+z2)/2,parent);
}
function labelSprite(text,color,bg,w){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(6,18,500,92,26);g.fill()}
  g.font="700 60px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.fillStyle=color||"#fff";g.fillText(text,256,66);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  const W=(w||6); const WS=(W>=2.5)?W*0.42:W;
  s.scale.set(WS,WS/4,1);
  s.userData.lbl=1; s.userData.baseW=WS;
  (window.__lbls=window.__lbls||[]).push(s);
  return s;
}

function labelPlane(text,color,bg,w){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(6,18,500,92,26);g.fill()}
  g.font="700 60px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.fillStyle=color||"#fff";g.fillText(text,256,66);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w||2,(w||2)/4),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  return m;
}
function deskPlaque(text,w){
  const c=document.createElement('canvas');c.width=512;c.height=224;
  const g=c.getContext('2d');
  g.fillStyle="#f4d79a";g.beginPath();g.roundRect(4,4,504,216,16);g.fill();
  g.strokeStyle="#8a6a45";g.lineWidth=6;g.beginPath();g.roundRect(8,8,496,208,14);g.stroke();
  const words=String(text).trim().split(/\s+/);
  let lines;
  if(words.length<=1)lines=[words[0]||""];
  else{const h=Math.ceil(words.length/2);lines=[words.slice(0,h).join(" "),words.slice(h).join(" ")]}
  let fs=lines.length>1?86:100;
  const setF=()=>{g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"};
  setF();
  let mw=0;lines.forEach(l=>{mw=Math.max(mw,g.measureText(l).width)});
  if(mw>462){fs=Math.floor(fs*462/mw);setF()}
  g.fillStyle="#0e1a2f";g.textAlign="center";g.textBaseline="middle";
  const lh=fs*1.16,y0=112-(lines.length-1)*lh/2;
  lines.forEach((l,i)=>g.fillText(l,256,y0+i*lh));
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,w*224/512),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
}
function headOn(p,o){
  const r=o.r,y=o.y,z=o.z||0,sk=o.skin||0xc99a6b;
  const head=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),mat(sk));
  head.position.set(0,y,z);head.scale.set(0.94,1.12,0.96);p.add(head);
  if(o.hair!==false){
    const hair=new THREE.Mesh(new THREE.SphereGeometry(r*1.02,12,8,0,Math.PI*2,0,Math.PI*0.38),mat(o.hair||0x2a1f18));
    hair.position.set(0,y+r*0.05,z-r*0.03);hair.scale.set(0.96,1.12,0.98);p.add(hair);
  }
  const eyeM=new THREE.MeshBasicMaterial({color:0x14100d});
  [-1,1].forEach(s=>{
    const e=new THREE.Mesh(new THREE.SphereGeometry(r*0.145,8,6),eyeM);
    e.position.set(s*r*0.30,y+r*0.15,z+r*0.86);p.add(e);
  });
  const nose=new THREE.Mesh(new THREE.SphereGeometry(r*0.14,6,6),mat(sk));
  nose.position.set(0,y-r*0.06,z+r*0.92);p.add(nose);
  const mouth=new THREE.Mesh(new THREE.SphereGeometry(r*0.22,8,6),new THREE.MeshBasicMaterial({color:0x7c3f34}));
  mouth.position.set(0,y-r*0.36,z+r*0.84);mouth.scale.set(1,0.28,0.5);p.add(mouth);
  return head;
}
function seatedFigure(color,x,z,ry){
  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xc99a6b;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.66,0.3),mat(color));torso.position.set(0,0.98,0);p.add(torso);
  headOn(p,{r:0.125,y:1.44,z:0.02,skin:skin});
  [-0.34,0.34].forEach(sx=>{
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.52,0.14),mat(color));a.position.set(sx,1.0,0.02);p.add(a);
    const h=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.34,0.13),mat(skin));h.position.set(sx,0.72,0.2);p.add(h)});
  [-0.15,0.15].forEach(sx=>{
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.16,0.46),mat(0x2b3242));l.position.set(sx,0.55,0.16);p.add(l);
    const sh2=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.5,0.16),mat(0x2b3242));sh2.position.set(sx,0.28,0.3);p.add(sh2)});
  p.userData.base=ry;p.userData.sway=Math.random()*6.28;
  scene.add(p);figures.push(p);return p;
}
function walkerFigure(color,x,z,ry){
  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xc99a6b;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.62,0.28),mat(color));torso.position.set(0,1.12,0);p.add(torso);
  headOn(p,{r:0.125,y:1.555,z:0.01,skin:skin});
  const arms=[],legs=[];
  [-0.32,0.32].forEach(sx=>{
    const ag=new THREE.Group();ag.position.set(sx,1.34,0);
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.54,0.13),mat(color));a.position.set(0,-0.27,0);ag.add(a);
    const hd=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,0.12),mat(skin));hd.position.set(0,-0.56,0);ag.add(hd);
    p.add(ag);arms.push(ag)});
  [-0.14,0.14].forEach(sx=>{
    const lg=new THREE.Group();lg.position.set(sx,0.8,0);
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.78,0.17),mat(0x2b3242));l.position.set(0,-0.4,0);lg.add(l);
    p.add(lg);legs.push(lg)});
  p.userData={arms:arms,legs:legs,path:null,loop:0,speed:0.6,phase:Math.random()*6.28};
  scene.add(p);walkers.push(p);return p;
}
function addDoor(x,z,w,h,ry,color,parent){
  const pivot=new THREE.Group();pivot.position.set(x,PLATEAU,z);pivot.rotation.y=ry;
  const panel=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.1),mat(color));
  panel.position.set(w/2,h/2,0);pivot.add(panel);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),mat(0xd4a24a));
  knob.position.set(w-0.18,h/2,0.09);pivot.add(knob);
  (parent||scene).add(pivot);
  doors.push({pivot,x,z,r:4.6,base:ry,open:0});
  return pivot;
}
function shadowBlob(r,x,z,parent){
  const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.22,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(x,PLATEAU+0.02,z);(parent||scene).add(m);return m;
}
/* ---------- مكاتب الإدارة ---------- */
function innerWall(g,cx,cz,w,h,ry,color){
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat(color||0xf2ead8));
  p.position.set(cx,PLATEAU+h/2,cz);p.rotation.y=ry;g.add(p);return p;
}
const OFFICES=[
  {id:"adm",name:"الإدارة",role:"قائد عام المجموعة",color:0x3f6f9e,accent:0x2c5175,x:0,z:-30,rot:0,icon:"🏛️"},
  {id:"sec",name:"السكرتارية",role:"السكرتير العام",color:0x5b7fa8,accent:0x3d5f85,x:-28,z:-6,rot:Math.PI/2,icon:"📝"},
  {id:"fin",name:"المالية",role:"المسؤول المالي",color:0x8a6a3f,accent:0x6b4f2c,x:28,z:-6,rot:-Math.PI/2,icon:"💰"},
  {id:"med",name:"الميديا",role:"مسؤول الميديا",color:0x6a5b8a,accent:0x4c4066,x:0,z:34,rot:Math.PI,icon:"📸"}
];
function buildCity(){
  /* أرضية الساحة */
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(19,32),mat(0xcdc4ae));
  plaza.rotation.x=-Math.PI/2;plaza.position.y=PLATEAU+0.03;scene.add(plaza);
  const ring=new THREE.Mesh(new THREE.RingGeometry(19,20.4,40),mat(0xa89c80));
  ring.rotation.x=-Math.PI/2;ring.position.y=PLATEAU+0.04;scene.add(ring);
  /* نافورة */
  const f=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.8,0.9,16),mat(0xbfb59b));
  f.position.set(0,PLATEAU+0.45,0);scene.add(f);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(2.9,2.9,0.2,16),new THREE.MeshLambertMaterial({color:0x4aa3c9,transparent:true,opacity:.85}));
  w.position.set(0,PLATEAU+0.86,0);scene.add(w);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.42,1.3,10),mat(0xd6cdb4));
  col.position.set(0,PLATEAU+1.5,0);scene.add(col);
  colliders.push({x1:-3.6,x2:3.6,z1:-3.6,z2:3.6});
  /* ممرات */
  const pathMat=mat(0xbdb298);
  [[0,-1,4,44],[0,1,44,4]].forEach(()=>{});
  const p1=new THREE.Mesh(new THREE.PlaneGeometry(6,64),pathMat);p1.rotation.x=-Math.PI/2;p1.position.set(0,PLATEAU+0.02,-16);scene.add(p1);
  const p2=new THREE.Mesh(new THREE.PlaneGeometry(64,6),pathMat);p2.rotation.x=-Math.PI/2;p2.position.set(0,PLATEAU+0.02,-6);scene.add(p2);
  OFFICES.forEach(o=>office(o));
  /* لوحة عالم المجرة */
  const sign=labelSprite("عالم المجرة","#f4d79a","#0e1a2f",5.4);sign.position.set(0,PLATEAU+11.6,-27);scene.add(sign);
  /* نخيل حول الساحة */
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2, r=24;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.34,4.4,6),mat(0x7a5a37));
    tr.position.set(x,PLATEAU+2.2,z);scene.add(tr);
    for(let j=0;j<5;j++){const lf=new THREE.Mesh(new THREE.ConeGeometry(1.5,0.5,4),mat(0x2f6b3f));
      const ang=j/5*Math.PI*2;lf.position.set(x+Math.cos(ang)*0.9,PLATEAU+4.3,z+Math.sin(ang)*0.9);
      lf.rotation.z=0.6;lf.rotation.y=ang;scene.add(lf)}
    colliders.push({x1:x-.4,x2:x+.4,z1:z-.4,z2:z+.4});
  }
}
function office(o){
  const W=13,D=11,H=5.4,th=0.35,dw=3.2;
  const g=new THREE.Group();scene.add(g);
  const x0=o.x,z0=o.z;
  const x1=x0-W/2,x2=x0+W/2,z1=z0-D/2,z2=z0+D/2;
  /* اتجاه الباب ناحية الساحة */
  const dir=Math.abs(o.z)>=Math.abs(o.x)?(o.z>0?"-z":"+z"):(o.x>0?"-x":"+x");
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xd8cfba));
  floor.position.set(x0,PLATEAU+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.2,0.5,D+1.2),mat(o.accent));
  roof.position.set(x0,PLATEAU+H+0.25,z0);g.add(roof);
  const seg=(ax,az,bx,bz)=>{const w=Math.abs(bx-ax)||th,d=Math.abs(bz-az)||th;
    box(w,H,d,o.color,(ax+bx)/2,PLATEAU+H/2,(az+bz)/2,g)};
  /* جدار فيه باب: جزئين + عتبة */
  function doorWall(ax,az,bx,bz,horizontal){
    const len=horizontal?Math.abs(bx-ax):Math.abs(bz-az);
    const a=horizontal?Math.min(ax,bx):Math.min(az,bz);
    const mid=a+len/2, g1=mid-dw/2, g2=mid+dw/2;
    if(horizontal){seg(a,az,g1,bz);seg(g2,az,a+len,bz);
      box(dw,H-2.5,th,o.color,mid,PLATEAU+2.5+(H-2.5)/2,az,g,true)}
    else{seg(ax,a,bx,g1);seg(ax,g2,bx,a+len);
      box(th,H-2.5,dw,o.color,ax,PLATEAU+2.5+(H-2.5)/2,mid,g,true)}
    return {x:horizontal?mid:ax,z:horizontal?az:mid};
  }
  let door;
  if(dir==="+z"){seg(x1,z2,x0-dw/2,z2);seg(x0+dw/2,z2,x2,z2);box(dw,H-2.5,th,o.color,x0,PLATEAU+2.5+(H-2.5)/2,z2,g,true);
    door={x:x0,z:z2,ox:0,oz:1}}
  else if(dir==="-z"){seg(x1,z1,x0-dw/2,z1);seg(x0+dw/2,z1,x2,z1);box(dw,H-2.5,th,o.color,x0,PLATEAU+2.5+(H-2.5)/2,z1,g,true);
    door={x:x0,z:z1,ox:0,oz:-1}}
  else if(dir==="+x"){seg(x2,z1,x2,z0-dw/2);seg(x2,z0+dw/2,x2,z2);box(th,H-2.5,dw,o.color,x2,PLATEAU+2.5+(H-2.5)/2,z0,g,true);
    door={x:x2,z:z0,ox:1,oz:0}}
  else {seg(x1,z1,x1,z0-dw/2);seg(x1,z0+dw/2,x1,z2);box(th,H-2.5,dw,o.color,x1,PLATEAU+2.5+(H-2.5)/2,z0,g,true);
    door={x:x1,z:z0,ox:-1,oz:0}}
  /* باقي الجدران */
  if(dir!=="+z")seg(x1,z2,x2,z2);
  if(dir!=="-z")seg(x1,z1,x2,z1);
  if(dir!=="+x")seg(x2,z1,x2,z2);
  if(dir!=="-x")seg(x1,z1,x1,z2);
  /* شبابيك على الجدار المقابل */
  const bx0=door.ox!==0?x0+(door.ox>0?-1:1)*0: x0, bz0=0;
  /* بطانة داخلية فاتحة */
  const IH=H-0.1,cream=0xf3ecdb;
  innerWall(g,x0,z1+th/2+0.05,W-th,IH,0,cream);
  innerWall(g,x1+th/2+0.05,z0,D-th,IH,Math.PI/2,cream);
  innerWall(g,x2-th/2-0.05,z0,D-th,IH,-Math.PI/2,cream);
  if(dir==="+z"){innerWall(g,(x1+door.x-dw/2)/2,z2-th/2-0.05,(door.x-dw/2)-x1,IH,Math.PI,cream);innerWall(g,(door.x+dw/2+x2)/2,z2-th/2-0.05,x2-(door.x+dw/2),IH,Math.PI,cream)}
  else if(dir==="-z"){innerWall(g,(x1+door.x-dw/2)/2,z1+th/2+0.05,(door.x-dw/2)-x1,IH,0,cream);innerWall(g,(door.x+dw/2+x2)/2,z1+th/2+0.05,x2-(door.x+dw/2),IH,0,cream)}
  else if(dir==="+x"){innerWall(g,x2-th/2-0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,-Math.PI/2,cream);innerWall(g,x2-th/2-0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,-Math.PI/2,cream)}
  else{innerWall(g,x1+th/2+0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,Math.PI/2,cream);innerWall(g,x1+th/2+0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,Math.PI/2,cream)}
  /* سجادة */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(6,4.4),mat(o.accent));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0-door.ox*1.2,PLATEAU+0.32,z0-door.oz*1.2);g.add(rug);
  /* مكتب في مواجهة الباب */
  const dxk=x0-door.ox*3.4, dzk=z0-door.oz*3.4;
  const desk=box(door.oz?3.8:1.5,0.18,door.oz?1.5:3.8,0x8a6a3f,dxk,PLATEAU+1.12,dzk,g,true);
  colliders.push({x1:dxk-(door.oz?1.95:0.85),x2:dxk+(door.oz?1.95:0.85),z1:dzk-(door.oz?0.85:1.95),z2:dzk+(door.oz?0.85:1.95)});
  {const bw=door.oz!==0?1.9:0.3,bd=door.oz!==0?0.3:1.9;
   const bcx=dxk+door.ox*1.15,bcz=dzk+door.oz*1.15;
   colliders.push({x1:bcx-bw,x2:bcx+bw,z1:bcz-bd,z2:bcz+bd});}
  /* نجفة وإضاءة داخلية */
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,PLATEAU+H-0.75,z0);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.5,34,0);pl.position.set(x0,PLATEAU+H-1.1,z0);g.add(pl);
  [[-1.8,-0.7],[1.8,-0.7],[-1.8,0.7],[1.8,0.7]].forEach(([ax,az])=>{
    const leg=new THREE.Mesh(new THREE.BoxGeometry(0.16,1.05,0.16),mat(0x6b4f2c));
    leg.position.set(dxk+(door.oz?ax:az),PLATEAU+0.6,dzk+(door.oz?az:ax));g.add(leg)});
  /* رفوف ولوحة */
  box(3.2,2.2,0.5,0x6b4f2c,x0+W/2-1.5,PLATEAU+1.1,z0,g);
  box(0.12,1.4,3.2,0x1d3550,x0-W/2+0.35,PLATEAU+2.8,z0,g,true);
  /* لوحة صغيرة على سطح المكتب مائلة ناحية القاعد */
  const np=deskPlaque(o.role,0.30);
  np.position.set(dxk-door.ox*0.55,PLATEAU+1.36,dzk-door.oz*0.55);
  np.rotation.order="YXZ";np.rotation.y=Math.atan2(door.ox,door.oz);np.rotation.x=-0.349;g.add(np);
  /* لافتة على الحيطة فوق المكتب بتتقري من الباب */
  const ws=labelPlane(o.role,"#ffffff","#1b2c46",2.3);
  ws.position.set(dxk-door.ox*1.85,PLATEAU+3.9,dzk-door.oz*1.85);
  ws.rotation.y=Math.atan2(door.ox,door.oz);g.add(ws);
  /* الكراسي: لأصحاب المقر بس — مفيش حد غريب قاعد جوا */

  const s2=labelSprite(o.name,"#ffffff","#1b2c46",3.6);
  s2.position.set(door.x+door.ox*1.6,PLATEAU+H+1.45,door.z+door.oz*1.6);g.add(s2);
  o.door=door;o.center={x:x0,z:z0};
  /* باب مقفول بيسد الفتحة — مفيش حد يشوف اللي جوه من برّه */
  {const pw=door.oz!==0?dw:th,pd=door.oz!==0?th:dw;
   const pn=box(pw,2.5,pd,0x2f3c4e,door.x+door.ox*0.04,PLATEAU+1.25,door.z+door.oz*0.04,g,true);
   if(typeof doorMat==="function")pn.material=doorMat();
   const base=new THREE.Group(),hinge=new THREE.Group(),ry=Math.atan2(door.ox,door.oz);base.position.set(door.x,PLATEAU,door.z);base.rotation.y=ry;g.add(base);hinge.position.set(-dw/2,0,.03);base.add(hinge);pn.removeFromParent();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,2.5,.12),pn.material);leaf.position.set(dw/2,1.25,0);hinge.add(leaf);doorPanels.push({m:hinge,door});}
  footprints.push({x1:x1-0.4,x2:x2+0.4,z1:z1-0.4,z2:z2+0.4});
}
function seatOfficeStaff(o,dxk,dzk,door){
  const types=(o.id==="adm")?["owner","adm"]:(o.id==="sec"?["sec"]:(o.id==="fin"?["fin"]:["med"]));
  const list=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n&&types.indexOf(s.t)>=0);
  if(!list.length)return;
  const ry=Math.atan2(door.ox,door.oz);
  const px=door.oz,pz=door.ox;
  list.slice(0,2).forEach((s,i)=>{
    const off=1.62,i2=(i===0?2.25:-2.25);
    const fx=dxk-door.ox*off+px*i2, fz=dzk-door.oz*off+pz*i2;
    const fg=seatedFigure(i===0?o.accent:0x8a6a3f,fx,fz,ry);fg.userData.person=s;fg.userData.desk=o.id;
    if(true){
      const ch=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.1,0.7),mat(0x2c5175));
      ch.position.set(fx,PLATEAU+0.6,fz);scene.add(ch);
    }
    const nm=String(s.n).trim().split(/\s+/).slice(0,2).join(" ");
    const lb=labelSprite(nm,"#eaf2ff","#16263ce0",2.2);
    lb.position.set(fx,PLATEAU+2.15,fz);scene.add(lb);
  });
}
/* ---------- البيت ---------- */
const HOUSE={x:34,z:26,w:18,d:15,rooms:[]};
function buildHouse(){
  const {x:x0,z:z0,w:W,d:D}=HOUSE,H=4.3,th=0.3;
  const g=new THREE.Group();scene.add(g);
  const y=PLATEAU;
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xd9c9a8));floor.position.set(x0,y+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.4,0.45,D+1.4),mat(0x8c5a3c));roof.position.set(x0,y+H+0.2,z0);g.add(roof);
  const xL=x0-W/2,xR=x0+W/2,zF=z0+D/2,zB=z0-D/2;
  const wallC=0xe4d7bd;
  /* الجدران الخارجية + باب أمامي */
  const dw=2.8;
  wallSeg(xL,zF,x0-dw/2,zF,H,wallC,g,th);
  wallSeg(x0+dw/2,zF,xR,zF,H,wallC,g,th);
  wallSeg(xL,zB,xR,zB,H,0xdcd0b4,g,th);
  wallSeg(xL,zB,xL,zF,H,0xe8ddc4,g,th);
  wallSeg(xR,zB,xR,zF,H,0xe8ddc4,g,th);
  box(dw,H-2.4,th,wallC,x0,y+2.4+(H-2.4)/2,zF,g,true);
  /* صالة في المقدمة + غرفتين + مطبخ وحمام */
  const zSplit=z0+2, dwo=1.15;
  const dxl=x0-2.6, dxr=x0+2.6;
  const wC1=0xf0e6d0,wC2=0xe8dcc2,wC3=0xf5eddb;
  wallSeg(xL,zSplit,dxl-dwo/2,zSplit,H,wC1,g,th);
  wallSeg(dxl+dwo/2,zSplit,dxr-dwo/2,zSplit,H,wC1,g,th);
  wallSeg(dxr+dwo/2,zSplit,xR,zSplit,H,wC1,g,th);
  box(dwo,H-2.4,th,wC1,dxl,y+2.4+(H-2.4)/2,zSplit,g,true);
  box(dwo,H-2.4,th,wC1,dxr,y+2.4+(H-2.4)/2,zSplit,g,true);
  wallSeg(x0,zB,x0,zSplit,H,wC2,g,th);
  const zMid=z0-4;
  wallSeg(xL,zMid,dxl-dwo/2,zMid,H,wC2,g,th);
  wallSeg(dxl+dwo/2,zMid,dxr-dwo/2,zMid,H,wC2,g,th);
  wallSeg(dxr+dwo/2,zMid,xR,zMid,H,wC2,g,th);
  box(dwo,H-2.4,th,wC2,dxl,y+2.4+(H-2.4)/2,zMid,g,true);
  box(dwo,H-2.4,th,wC2,dxr,y+2.4+(H-2.4)/2,zMid,g,true);
  /* أبواب الغرف والمطبخ والحمام */
  addDoor(dxl-dwo/2+0.04,zSplit,dwo-0.12,2.3,0,0xc08a52,g);
  addDoor(dxr-dwo/2+0.04,zSplit,dwo-0.12,2.3,0,0xc08a52,g);
  addDoor(dxl-dwo/2+0.04,zMid,dwo-0.12,2.3,0,0xb8905c,g);
  addDoor(dxr-dwo/2+0.04,zMid,dwo-0.12,2.3,0,0xb8905c,g);
  addDoor(x0-dw/2,zF,dw-0.14,2.35,0,0x7a5a37,g);
  /* شبابيك بإطارات وستائر */
  function windowAt(cx,cz,vert){
    const fw=vert?0.16:1.9, fd=vert?1.9:0.16;
    box(fw+0.16,1.5,fd+0.16,0x8a6a45,cx,y+2.5,cz,g,true);
    box(vert?0.24:1.55,1.2,vert?1.55:0.24,0xa8cfe8,cx,y+2.5,cz,g,true);
    if(vert){[-1.12,1.12].forEach(dz=>box(0.1,2.0,0.3,0x9e5a4a,cx+(cx>x0?0.16:-0.16),y+2.6,cz+dz,g,true))}
    else{[-1.12,1.12].forEach(dxx=>box(0.3,2.0,0.1,0x9e5a4a,cx+dxx,y+2.6,cz+(cz>z0?0.16:-0.16),g,true))}
  }
  windowAt(x0-5.6,zF,false);windowAt(x0+5.6,zF,false);
  windowAt(xL,z0+4.0,true);windowAt(xR,z0+4.0,true);
  windowAt(xL,z0-2.6,true);windowAt(xR,z0-2.6,true);
  windowAt(x0-4.6,zB,false);windowAt(x0+4.6,zB,false);
  /* سجاد */
  const rug=(cx,cz,rw,rd,col)=>{const r=new THREE.Mesh(new THREE.PlaneGeometry(rw,rd),mat(col));
    r.rotation.x=-Math.PI/2;r.position.set(cx,y+0.33,cz);g.add(r)};
  rug(x0-2.2,z0+4.7,4.2,3.0,0x8a4a4a);
  rug(x0-5.0,z0-0.6,3.4,2.4,0x4f6a8a);
  rug(x0+5.0,z0-0.6,3.4,2.4,0x6a4f7a);
  /* أثاث الصالة */
  box(4.4,0.7,1.6,0x7a4a3a,x0-3.6,y+0.5,z0+4.4,g);
  box(1.6,0.45,3.4,0x8a5a44,x0-6.4,y+0.42,z0+4.6,g);
  box(2.2,0.55,1.4,0x6b4f2c,x0+1.6,y+0.42,z0+4.2,g);
  /* مطبخ (شمال غرب) */
  box(5.2,0.9,1.2,0xb9b2a4,x0-4.6,y+0.75,zB+1,g);
  box(1.2,0.9,4.2,0xb9b2a4,xL+1,y+0.75,z0-6.4,g);
  box(0.9,0.35,0.7,0x9aa3ad,x0-4.6,y+1.35,zB+1,g,true);
  /* حمام (شمال شرق) */
  box(0.8,0.6,1.1,0xffffff,x0+5.6,y+0.5,zB+1.4,g,true);
  box(1.0,0.25,0.8,0xffffff,x0+3.2,y+0.9,zB+1,g,true);
  box(1.6,0.55,0.9,0xdff0f5,x0+5.4,y+0.5,z0-1.4,g,true);
  /* سرير في الغرفة اليمين */
  box(2.4,0.55,3.6,0x8a6a9a,xR-2.2,y+0.45,z0-0.4,g);
  box(2.4,0.35,1.2,0xdfe6f0,xR-2.2,y+0.9,z0-1.6,g,true);
  box(2.4,0.12,0.9,0x7a4a5a,xR-2.2,y+0.98,z0+0.6,g,true);
  /* سرير في الغرفة الشمال */
  box(2.4,0.55,3.6,0x7a8a9a,xL+2.4,y+0.45,z0-0.4,g);
  box(2.4,0.35,1.2,0xdfe6f0,xL+2.4,y+0.9,z0-1.6,g,true);
  box(2.4,0.12,0.9,0x4a5a7a,xL+2.4,y+0.98,z0+0.6,g,true);
  /* طاولة وكراسي في الصالة */
  box(2.2,0.14,1.2,0x8a5a44,x0-3.4,y+0.72,z0+2.9,g);
  [[-1.2,0],[1.2,0],[0,-0.9],[0,0.9]].forEach(([ax,az])=>{
    box(0.46,0.1,0.46,0x6b4f2c,x0-3.4+ax,y+0.48,z0+2.9+az,g,true);
    box(0.46,0.5,0.1,0x6b4f2c,x0-3.4+ax,y+0.72,z0+2.9+az+(az>0?-0.18:0.18),g,true)});
  /* تليفزيون على الحيطة */
  box(1.9,1.1,0.12,0x1d3550,x0+6.4,y+1.7,z0+2.6,g,true);
  /* ثلاجة ودواليب المطبخ */
  box(0.95,1.9,0.9,0xe8e8ea,x0-7.6,y+0.95,zB+1.6,g);
  box(4.6,0.72,0.5,0xb9b2a4,x0-4.6,y+2.05,zB+0.55,g,true);
  box(0.5,0.72,3.6,0xb9b2a4,xL+0.55,y+2.05,z0-6.4,g,true);
  /* كومودينات ودولاب */
  box(0.9,0.55,0.6,0x6b4f2c,xR-4.0,y+0.28,z0+0.9,g,true);
  box(0.9,0.55,0.6,0x6b4f2c,xL+4.2,y+0.28,z0+0.9,g,true);
  box(1.7,2.0,0.6,0x8a6a45,xL+0.55,y+1.0,z0-0.9,g);
  /* لافتة البيت */
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,y+H-0.7,z0+4);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.7,36,0);pl.position.set(x0,y+H-1,z0+3);g.add(pl);
  const s=labelSprite("بيت المجرة","#fff","#8c5a3c",5);
  s.position.set(x0,y+H+1.3,zF+0.8);g.add(s);
  HOUSE.door={x:x0,z:zF+0.4};
  footprints.push({x1:xL-0.4,x2:xR+0.4,z1:zB-0.4,z2:zF+0.4});
}
