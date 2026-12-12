/* ---------- حارات المراحل العشر ---------- */
function tintColor(hex,amt){const c=new THREE.Color(hex);c.lerp(new THREE.Color(0xffffff),amt);return c.getHex()}
/* أدوات: عشوائية ثابتة + كاش مواد وهندسة مشتركة */
function hrand(seed){let s=(seed*2654435761+12345)>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const _mc={};function matC(c){return _mc[c]||(_mc[c]=new THREE.MeshLambertMaterial({color:c}))}
const UBOX=new THREE.BoxGeometry(1,1,1),UCONE=new THREE.ConeGeometry(1,1,4);
function boxAt(w,h,d,c,x,y,z,g){const m=new THREE.Mesh(UBOX,matC(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m}
/* بيت واحد: مقاس وسقف ولون ومكان باب مختلفين حسب البذرة */
function houseMesh(seed,accent,wallBase,parent,x,z,ry,gh,prev){
  const r=hrand(seed*2654435761+17);
  const bw=2.3+r()*1.0,bd=2.7+r()*0.9,bh=2.2+r()*1.0;
  const WPAL=[0xefe6d2,0xd9b79a,0xc9d8e2,0xe4c8c8,0xd6d9bd,0xcbb99a,0xf2efe6,0xe3d3b6,
              0xbfa27e,0xa9c3cf,0xd8a9a0,0xc2b48f,tintColor(accent,0.55),tintColor(accent,0.78),wallBase];
  const RPAL=[accent,tintColor(accent,0.3),0x8a5a3a,0x71717a,0x9c6a45,0x6d3f34,0x4f5a66];
  const KINDS=['hip','gable','flat'];
  /* اختيار حر بالقرعة، مع منع إن الجار يطلع زي اللي قبله في نفس الحاجة */
  let ki=Math.floor(r()*3);if(prev&&ki===prev.k)ki=(ki+1+Math.floor(r()*2))%3;
  let wi=Math.floor(r()*WPAL.length);if(prev&&wi===prev.w)wi=(wi+1+Math.floor(r()*(WPAL.length-1)))%WPAL.length;
  let ri=Math.floor(r()*RPAL.length);if(prev&&ri===prev.r)ri=(ri+1+Math.floor(r()*(RPAL.length-1)))%RPAL.length;
  const kind=KINDS[ki],wall=WPAL[wi],roofC=RPAL[ri];
  const doorOff=[0,-0.28,0.28,-0.15,0.15][Math.floor(r()*5)]*bw;
  const doorC=[0x4a3a2a,0x5c4630,0x3f4a55,0x6b4a33][Math.floor(r()*4)];
  const g=new THREE.Group();g.position.set(x,gh,z);g.rotation.y=ry;parent.add(g);
  boxAt(bw+0.34,1.2,bd+0.34,0xb3aa9a,0,-0.55,0,g);          /* قاعدة مدفونة */
  boxAt(bw,bh,bd,wall,0,bh/2,0,g);                            /* الجسم */
  if(kind==='hip'){
    const H=1.05+r()*0.45,c=new THREE.Mesh(UCONE,matC(roofC));
    c.scale.set(bw*0.8,H,bd*0.8);c.rotation.y=Math.PI/4;c.position.y=bh+H/2-0.04;g.add(c);
  }else if(kind==='gable'){
    const hR=0.55+r()*0.35,ang=Math.atan2(hR,bd/2),len=Math.hypot(bd/2,hR)+0.1;
    [1,-1].forEach(sg=>{const sl=boxAt(bw+0.34,0.13,len,roofC,0,bh+hR/2,sg*bd/4,g);sl.rotation.x=sg*ang});
  }else{
    boxAt(bw+0.28,0.2,bd+0.28,roofC,0,bh+0.1,0,g);
    boxAt(bw+0.3,0.42,0.12,wall,0,bh+0.3,bd/2,g);
    boxAt(bw+0.3,0.42,0.12,wall,0,bh+0.3,-bd/2,g);
  }
  const hinge=new THREE.Group();hinge.position.set(doorOff-.44,0,bd/2+.08);g.add(hinge);boxAt(.88,1.72,.10,doorC,.44,.86,0,hinge);boxAt(.085,.09,.10,0xd8ab58,.76,.87,.06,hinge);        /* الباب */
  boxAt(1.15,0.14,0.55,0xb9b0a0,doorOff,0.07,bd/2+0.28,g);     /* درجة الباب */
  const winSide=doorOff>0?-1:1;
  boxAt(0.66,0.58,0.1,0x9fd6ef,winSide*bw*0.27,bh-0.7,bd/2+0.03,g);
  if(r()>0.45)boxAt(0.56,0.52,0.1,0x9fd6ef,doorOff*0.2,bh-0.7,bd/2+0.03,g);
  boxAt(0.1,0.58,0.62,0x9fd6ef,bw/2+0.03,bh-0.78,-bd*0.1,g);   /* شباك على الجنب */
  if(r()>0.6&&kind!=='flat')boxAt(0.3,0.9,0.3,0x8d8478,bw*0.28,bh+0.45,-bd*0.2,g); /* مدخنة */
  g.userData={bw:bw,bd:bd,bh:bh,doorOff:doorOff,kind:kind,w:wi,r:ri,hinge:hinge};
  return g;
}
const houseDoors=[];
let inHouse=null,outsidePos=null;
const ROOM_POS={x:-150,z:190},ROOM_Y=80,ROOM_W=7.4,ROOM_D=6.2,ROOM_H=3.1;
let ROOM=null;const roomCols=[];
function ownPlateMesh(){
  const c=document.createElement('canvas');c.width=512;c.height=150;
  const g=c.getContext('2d');
  g.fillStyle="#d4a24a";g.fillRect(0,0,512,150);
  g.strokeStyle="#8a5f14";g.lineWidth=9;g.strokeRect(5,5,502,140);
  g.fillStyle="#241a05";g.textAlign="center";g.textBaseline="middle";
  g.font="700 62px 'Noto Kufi Arabic',Tahoma,sans-serif";
  g.fillText("⭐ بيتك",256,78);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.34),new THREE.MeshBasicMaterial({map:tex}));
}
function buildRoom(){
  if(ROOM)return ROOM;
  const g=new THREE.Group();g.position.set(ROOM_POS.x,ROOM_Y,ROOM_POS.z);g.visible=false;scene.add(g);
  const W=ROOM_W,D=ROOM_D,H=ROOM_H;
  boxAt(W+0.6,0.24,D+0.6,0xb9a888,0,-0.12,0,g);            /* أرضية */
  boxAt(W-0.8,0.03,D-0.9,0x9c4b46,0,0.02,0.2,g);            /* سجادة */
  boxAt(W,H,0.2,0xf0e6d2,0,H/2,-D/2,g);                     /* حيطة ورا */
  boxAt(0.2,H,D,0xf0e6d2,-W/2,H/2,0,g);
  boxAt(0.2,H,D,0xf0e6d2,W/2,H/2,0,g);
  boxAt(W,H,0.2,0xf0e6d2,0,H/2,D/2,g);
  boxAt(W+0.3,0.18,D+0.3,0xe6dac2,0,H+0.09,0,g);            /* سقف */
  boxAt(1.25,2.1,0.16,0x6b4a33,0,1.05,D/2-0.06,g);          /* باب */
  boxAt(0.12,0.12,0.12,0xd4a24a,0.36,1.05,D/2-0.16,g);      /* أكرة */
  boxAt(0.95,0.9,0.1,0x9fd6ef,-W/2+0.14,1.85,-0.9,g);       /* شباك */
  boxAt(0.95,0.9,0.1,0x9fd6ef,-W/2+0.14,1.85,1.3,g);
  boxAt(1.40,0.35,2.24,0x586674,-1.6,.28,-1.59,g);boxAt(1.36,.18,2.20,0xe5ded5,-1.6,.545,-1.59,g);boxAt(1.36,.055,1.48,0x547f83,-1.6,.65,-1.27,g);boxAt(1.48,.97,.12,0x755541,-1.6,.49,-2.70,g);           /* سرير */
  boxAt(.80,.115,.42,0xf5ebd9,-1.6,.68,-2.35,g);
  boxAt(0.9,1.5,1.5,0x8a6a45,2.2,0.75,-1.9,g);              /* دولاب */
  boxAt(1.5,0.1,0.8,0x8a6a45,1.2,0.78,-2.3,g);              /* مكتب */
  boxAt(0.08,0.72,0.08,0x6b5233,0.55,0.38,-2.3,g);
  boxAt(0.08,0.72,0.08,0x6b5233,1.85,0.38,-2.3,g);
  boxAt(0.5,0.5,0.5,0x2c3540,1.2,1.25,-2.35,g);             /* شاشة */
  boxAt(.66,.12,.65,0x557d83,.9,.46,-1.2,g);boxAt(.66,.5,.11,0x557d83,.9,.74,-.90,g);for(const ax of [-.26,.26])for(const az of [-.24,.24])boxAt(.07,.40,.07,0x574335,.9+ax,.20,-1.2+az,g);           /* كرسي */
  const lounge=new THREE.Group();g.add(lounge);boxAt(1.94,.3,.66,0x5c656e,-2.27,.18,1.57,lounge);boxAt(1.70,.15,.64,0x76909a,-2.27,.40,1.57,lounge);boxAt(1.93,.56,.17,0x5c656e,-2.27,.59,1.94,lounge);for(const x of [-3.17,-1.37])boxAt(.16,.35,.72,0x5c656e,x,.46,1.57,lounge);const lamp=new THREE.PointLight(0xffe0b0,2.4,18);lamp.position.set(0,H-0.55,-0.6);g.add(lamp);
  const lamp2=new THREE.PointLight(0xfff0d0,1.5,14);lamp2.position.set(0,H-0.6,2.2);g.add(lamp2);
  ROOM=g;return g;
}
function roomNamePlate(name){
  const old=ROOM.getObjectByName("roomplate");
  if(old)ROOM.remove(old);
  if(!name)return;
  const pl=doorPlateMesh(name);pl.name="roomplate";
  pl.position.set(0,1.95,-ROOM_D/2+0.12);ROOM.add(pl);
}
function enterHouse(door){
  buildRoom();
  outsidePos={x:player.x,z:player.z,yaw:yaw,pitch:pitch};
  inHouse=door||{name:"",own:false};
  roomNamePlate(inHouse.name);
  ROOM.visible=true;
  const W=ROOM_W,D=ROOM_D;
  const half=[
    {x1:ROOM_POS.x-W/2-0.2,x2:ROOM_POS.x-W/2+0.2,z1:ROOM_POS.z-D/2,z2:ROOM_POS.z+D/2},
    {x1:ROOM_POS.x+W/2-0.2,x2:ROOM_POS.x+W/2+0.2,z1:ROOM_POS.z-D/2,z2:ROOM_POS.z+D/2},
    {x1:ROOM_POS.x-W/2,x2:ROOM_POS.x+W/2,z1:ROOM_POS.z-D/2-0.2,z2:ROOM_POS.z-D/2+0.2},
    {x1:ROOM_POS.x-W/2,x2:ROOM_POS.x+W/2,z1:ROOM_POS.z+D/2-0.2,z2:ROOM_POS.z+D/2+0.2},
    {x1:ROOM_POS.x-2.3,x2:ROOM_POS.x-0.9,z1:ROOM_POS.z-2.72,z2:ROOM_POS.z-0.47},
    {x1:ROOM_POS.x+1.4,x2:ROOM_POS.x+3.0,z1:ROOM_POS.z-2.7,z2:ROOM_POS.z-1.1}
  ];
  half.forEach(c=>{c.room=true;colliders.push(c);roomCols.push(c)});
  player.x=ROOM_POS.x;player.z=ROOM_POS.z+D/2-1.15;
  yaw=0;pitch=-0.04;
  if(typeof snapCam==="function")snapCam();
  toast(inHouse.own?"ده بيتك في عالم المجرة ⭐":("بيت "+inHouse.name));
}
function exitHouse(){
  if(!inHouse)return;
  for(let i=colliders.length-1;i>=0;i--)if(colliders[i].room)colliders.splice(i,1);
  roomCols.length=0;
  if(ROOM){ROOM.visible=false;const items=ROOM.getObjectByName("ownedFurniture");if(items)ROOM.remove(items);}
  inHouse=null;
  if(outsidePos){
    const d=outsidePos;
    const nx=d.x+Math.sin(yaw)*0.6,nz=d.z+Math.cos(yaw)*0.6;
    const c=collide(nx,nz,0.45);
    player.x=c[0];player.z=c[1];
    yaw=d.yaw;pitch=d.pitch;
  }
  if(typeof snapCam==="function")snapCam();
  toast("خرجت من البيت");
}
function districtSignMesh(text,accent){
  const c=document.createElement('canvas');c.width=512;c.height=158;
  const g=c.getContext('2d');
  g.fillStyle='#'+new THREE.Color(accent).getHexString();g.fillRect(0,0,512,158);
  g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,0,512,12);g.fillRect(0,146,512,12);
  let fs=86;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(text).width>470&&fs>34){fs-=4;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle="#141008";g.textAlign="center";g.textBaseline="middle";g.fillText(text,256,80);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const mt=new THREE.MeshBasicMaterial({map:tex});
  const grp=new THREE.Group();
  const back=new THREE.Mesh(new THREE.BoxGeometry(1.34,0.44,0.03),mat(0x3a3128));
  grp.add(back);
  const a=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.4),mt);
  a.position.z=0.018;grp.add(a);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.4),mt);
  b.position.z=-0.018;b.rotation.y=Math.PI;grp.add(b);
  return grp;
}
function doorPlateMesh(name){
  const W=768,H=280;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d');
  g.fillStyle="#f2e7c8";g.fillRect(0,0,W,H);
  g.strokeStyle="#8a7a52";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
  g.fillStyle="#2a2113";g.textAlign="center";g.textBaseline="middle";
  const txt=String(name||"").trim();
  const parts=txt.split(/\s+/).filter(Boolean);
  const MAX=W-64;
  let fs=64;
  const setF=()=>{g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"};
  setF();
  let lines=[txt];
  if(parts.length>2&&(txt.length>15||g.measureText(txt).width>MAX*0.75)){
    let best=null;
    for(let i=1;i<parts.length;i++){
      const a=parts.slice(0,i).join(" "),b=parts.slice(i).join(" ");
      const w=Math.max(g.measureText(a).width,g.measureText(b).width);
      if(!best||w<best.w)best={a:a,b:b,w:w};
    }
    if(best)lines=[best.a,best.b];
  }
  for(let k=0;k<14;k++){
    const wide=Math.max.apply(null,lines.map(l=>g.measureText(l).width));
    const chars=Math.max.apply(null,lines.map(l=>l.length));
    if(wide<=MAX&&chars<=19)break;
    fs-=4;setF();
    if(fs<=40)break;
  }
  if(lines.length===1)g.fillText(lines[0],W/2,H/2);
  else{g.fillText(lines[0],W/2,92);g.fillText(lines[1],W/2,190)}
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.62,0.59),new THREE.MeshBasicMaterial({map:tex}));
}
function membersOf(stage){
  const list=Array.isArray(STATE.members)?STATE.members:[];
  return list.filter(m=>m&&(m.hs||m.g)===stage).map(m=>({n:m.n,g:m.g,own:!!m.own,t:m.t||"mem",r:m.r||"",ph:m.ph||"",u:m.u||""}));
}
function districtCount(d){
  const list=Array.isArray(STATE.members)?STATE.members:null;
  if(list&&list.length)return membersOf(d.n).length;
  return d.m;
}
function importMembers(file){
  const rd=new FileReader();
  rd.onload=()=>{
    let j=null;
    try{j=JSON.parse(String(rd.result))}catch(e){toast("الملف مش JSON صالح — نزّل نسخة جديدة من موقع الإدارة واستوردها");return}
    const arr=Array.isArray(j)?j:(j&&Array.isArray(j.users)?j.users:null);
    if(!arr){toast("الملف مش نسخة من موقع الإدارة — مفيش فيه قائمة أعضاء، والبيانات الحالية زي ما هي");return}
    const okRows=arr.filter(u=>u&&typeof u==="object"&&String(u.st||"ok")==="ok");
    if(!okRows.length){toast("الملف مفيش فيه أعضاء معتمدين — البيانات الحالية زي ما هي");return}
    STATE.users=arr;STATE.dataSrc="import";
    applyUsers(arr);
    STATE.memberAt=new Date().toLocaleDateString("ar-EG");
    saveState();buildDistricts();buildStaff();
    const dn=STAGE_DISTRICTS.filter(d=>(STATE.members||[]).some(m=>(m.hs||m.g)===d.n)).length;
    toast("تم الاستيراد: "+(STATE.members||[]).length+" عضو في "+dn+" حارة"+(STATE.staff.length?" + "+STATE.staff.length+" من الإدارة":""));
  };
  rd.onerror=()=>toast("مش قادر أقرأ الملف — البيانات الحالية زي ما هي");
  rd.readAsText(file);
}
function buildDistricts(){
  /* شيل أي حارات قديمة (إعادة بناء بعد استيراد) */
  STAGE_DISTRICTS.forEach(d=>{
    if(d.group){scene.remove(d.group);d.group=null}
    if(d.walkers){d.walkers.forEach(w=>{const i=walkers.indexOf(w);if(i>=0)walkers.splice(i,1);scene.remove(w)});d.walkers=null}
  });
  for(let i=colliders.length-1;i>=0;i--)if(colliders[i].dist)colliders.splice(i,1);
  distLabels.length=0;
  houseDoors.length=0;
  const hasData=Array.isArray(STATE.members)&&STATE.members.length>0;
  STAGE_DISTRICTS.forEach(d=>{
    const g=new THREE.Group();scene.add(g);d.group=g;
    const ux=-d.x/DISTRICT_R,uz=-d.z/DISTRICT_R;
    const lx=-uz,lz=ux;
    const P=(f,l)=>({x:d.x+ux*f+lx*l,z:d.z+uz*f+lz*l});
    const ry=Math.atan2(ux,uz);
    const accent=d.c,wall=tintColor(d.c,0.72),dark=tintColor(d.c,0.28);
    const addCol=(x,z,w,dep)=>{colliders.push({x1:x-w/2,x2:x+w/2,z1:z-dep/2,z2:z+dep/2,dist:true})};
    /* أرض الأعضاء */
    const sc=P(2,0);
    const edge=new THREE.Mesh(new THREE.PlaneGeometry(21.5,14.5),mat(dark));
    edge.rotation.x=-Math.PI/2;edge.rotation.z=ry;edge.position.set(sc.x,d.h+0.05,sc.z);g.add(edge);
    const strip=new THREE.Mesh(new THREE.PlaneGeometry(20,13),mat(0xcabf9f));
    strip.rotation.x=-Math.PI/2;strip.rotation.z=ry;strip.position.set(sc.x,d.h+0.09,sc.z);g.add(strip);
    /* البيوت: بيت لكل عضو، صفوف ورا بعض لما العدد يكبر */
    const mem=hasData?membersOf(d.n):[];
    const total=Math.max(mem.length,7);
    const perRow=9,step=3.6;
    let prev=null;
    for(let i=0;i<total;i++){
      const row=Math.floor(i/perRow),k=i%perRow;
      const cnt=Math.min(perRow,total-row*perRow);
      const l=(k-(cnt-1)/2)*step,f=-6-row*6.2;
      const p=P(f,l),gh=groundH(p.x,p.z);
      const h=houseMesh(i*7919+row*131+13,accent,wall,g,p.x,p.z,ry,gh,prev);
      const u=h.userData;prev=u;
      if(mem[i]){
        const plate=doorPlateMesh(mem[i].n);
        plate.position.set(u.doorOff,2.12,u.bd/2+0.11);h.add(plate);
      }
      const mine=!!(mem[i]&&mem[i].own);
      if(mine){
        const op=ownPlateMesh();
        op.position.set(u.doorOff,2.9,u.bd/2+0.12);h.add(op);
        boxAt(0.1,2.0,0.1,0xd4a24a,u.doorOff-0.62,1.03,u.bd/2+0.09,h);
        boxAt(0.1,2.0,0.1,0xd4a24a,u.doorOff+0.62,1.03,u.bd/2+0.09,h);
        boxAt(0.5,0.16,0.4,0xffe9a8,u.doorOff,2.52,u.bd/2+0.18,h);
      }
      const dwx=p.x+u.doorOff*Math.cos(ry)+(u.bd/2+0.5)*Math.sin(ry);
      const dwz=p.z-u.doorOff*Math.sin(ry)+(u.bd/2+0.5)*Math.cos(ry);
      houseDoors.push({x:dwx,z:dwz,ry:ry,name:mem[i]?mem[i].n:"",own:mine,u:(mem[i]?String(mem[i].u||""):""),dn:d.n,hinge:u.hinge});
      const ca=Math.abs(Math.cos(ry)),sa=Math.abs(Math.sin(ry));
      addCol(p.x,p.z,(u.bw*ca+u.bd*sa)/2*2+0.3,(u.bw*sa+u.bd*ca)/2*2+0.3);
    }
    /* اللافتة: أصغر، ومقروءة من 6 متر، ورا كرسي منخفض */
    const sp=P(9.5,0),sh=groundH(sp.x,sp.z);
    [-0.75,0.75].forEach(l=>{
      const q=P(9.5,l),qh=groundH(q.x,q.z);
      const post=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.6,0.14),mat(0x6b5233));
      post.position.set(q.x,qh+1.3,q.z);g.add(post);
    });
    const sign=districtSignMesh(d.n,accent);
    sign.position.set(sp.x,sh+2.35,sp.z);sign.rotation.y=ry;g.add(sign);
    addCol(sp.x,sp.z,2.1,0.5);
    const kc=P(6.9,0);
    const kerb=new THREE.Mesh(new THREE.BoxGeometry(5.6,0.3,0.42),mat(dark));
    kerb.position.set(kc.x,d.h+0.15,kc.z);kerb.rotation.y=ry;g.add(kerb);
    addCol(kc.x,kc.z,5.6,0.55);
    /* علم صغير */
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3.4,6),mat(0x8a8a8a));
    const pc=P(2,-9.2),pch=groundH(pc.x,pc.z);
    pole.position.set(pc.x,pch+1.7,pc.z);g.add(pole);
    const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.8),mat(accent));
    flag.position.set(pc.x+lx*0.65,pch+3.0,pc.z+lz*0.65);flag.rotation.y=ry;g.add(flag);
    /* عمودين نور في الحارة */
    [-8.2,8.2].forEach(l=>{
      const lp=P(2.6,l),lh=groundH(lp.x,lp.z);
      addLamp(lp.x,lp.z,lh);
    });
    /* اتنين بيمشوا في الحارة */
    d.walkers=[];
    [[5.5,-4.5,5.5,4.5],[1.5,4.5,-1.5,-4.5]].forEach((q,k)=>{
      const a=P(q[0],q[1]),b=P(q[2],q[3]);
      const w=walkerFigure(k?accent:tintColor(accent,0.35),a.x,a.z,0);
      w.position.y=groundH(a.x,a.z);
      w.userData.path=[{x:a.x,z:a.z,wait:0},{x:b.x,z:b.z,wait:k?2.2:0}];
      w.userData.speed=0.95+k*0.15;w.userData.hold=0;w.userData.loop=0;
      d.walkers.push(w);
    });
    if(mem.length){
      d.walkers.forEach((w,k)=>{
        const per=mem[(k+1)%mem.length]||null;
        if(per)w.userData.person=per;
        const lb=nameLabelMesh((per&&per.n)||"");
        lb.position.set(0,2.02+(k%2)*0.17,0);lb.userData.walker=w;
        w.add(lb);distLabels.push(lb);
      });
    }
  });
  refreshPlazaNames();buildStaff();
  if(typeof buildMemberCars==="function")buildMemberCars();
}
/* ---------- أسامي حقيقية على ناس الساحة ---------- */
const plazaLabels=[],distLabels=[];
function nameLabelMesh(text){
  const c=document.createElement('canvas');c.width=320;c.height=80;
  const g=c.getContext('2d');
  g.fillStyle='rgba(18,24,38,0.86)';g.fillRect(0,0,320,80);
  g.strokeStyle='rgba(244,215,154,0.9)';g.lineWidth=5;g.strokeRect(3,3,314,74);
  let fs=34;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(text).width>292&&fs>13){fs-=2;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle="#f4d79a";g.textAlign="center";g.textBaseline="middle";g.fillText(text,160,42);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(0.82,0.205),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  m.userData.w=0.82;
  return m;
}
function refreshPlazaNames(){
  plazaLabels.forEach(l=>{if(l.parent)l.parent.remove(l)});plazaLabels.length=0;
  const list=(Array.isArray(STATE.members)?STATE.members:[]).filter(m=>m&&m.n);
  if(typeof plazaWalkers==="undefined"||!plazaWalkers.length)return;
  if(!list.length){
    const st=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n);
    if(!st.length)return;
    plazaWalkers.forEach((w,i)=>{const per=st[i%st.length];w.userData.person=per;
      const lb=nameLabelMesh(per.n);lb.position.set(0,2.02+(i%3)*0.14,0);lb.userData.walker=w;w.add(lb);plazaLabels.push(lb)});
    return;
  }
  plazaWalkers.forEach((w,i)=>{
    const per=list[i%list.length];
    if(per)w.userData.person=per;
    const lb=nameLabelMesh(per.n);
    lb.position.set(0,2.02+(i%3)*0.14,0);
    lb.userData.walker=w;
    w.add(lb);plazaLabels.push(lb);
  });
}
function updateBills(){
  const all=plazaLabels.concat(distLabels);
  const tmp=new THREE.Vector3();
  for(let i=0;i<all.length;i++){
    const lb=all[i],w=lb.userData.walker;
    if(!w||!w.parent){lb.visible=false;continue}
    lb.visible=true;
    lb.rotation.y=Math.atan2(camera.position.x-w.position.x,camera.position.z-w.position.z)-w.rotation.y;
    lb.getWorldPosition(tmp);
    lb.userData._x=tmp.x;lb.userData._z=tmp.z;
    lb.userData._d=camera.position.distanceTo(tmp);
  }
  for(let i=0;i<all.length;i++){
    const a=all[i];if(!a.visible)continue;
    for(let j=0;j<all.length;j++){
      if(i===j)continue;
      const b=all[j];if(!b.visible||!b.userData.walker)continue;
      const dx=a.userData._x-b.userData._x,dz=a.userData._z-b.userData._z;
      if(dx*dx+dz*dz>4)continue;
      const da=a.userData._d,db=b.userData._d;
      if(db<da-0.01||(Math.abs(db-da)<=0.01&&j<i)){a.visible=false;break}
    }
  }
}
/* ---------- مباني ولوحات الإدارة ---------- */
const STAFF_MAP={"قيادة عامة":"adm","السكرتارية":"sec","المالية":"fin","الميديا":"med"};
const staffMeshes=[];
function rolePlaqueMesh(role,names){
  const c=document.createElement('canvas');c.width=640;c.height=200;
  const g=c.getContext('2d');
  g.fillStyle='#2a2118';g.fillRect(0,0,640,200);
  g.strokeStyle='#c8a86a';g.lineWidth=9;g.strokeRect(9,9,622,182);
  g.textAlign='center';g.textBaseline='middle';
  let fs=60;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(role).width>580&&fs>28){fs-=3;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle='#f4d79a';g.fillText(role,320,70);
  const sub=names.join(" • ");
  let fs2=30;g.font="600 "+fs2+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(sub).width>585&&fs2>12){fs2-=2;g.font="600 "+fs2+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle='#e8e0cf';g.fillText(sub,320,146);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const mt=new THREE.MeshBasicMaterial({map:tex});
  const grp=new THREE.Group();
  const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.76),mt);b.position.z=-0.02;b.rotation.y=Math.PI;grp.add(b);
  const a=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.76),mt);a.position.z=0.02;grp.add(a);
  return grp;
}
function staffSpot(k){
  const angs=[30,60,120,150,210,240,300,330,15,75,105,165,195,255,285,345];
  for(let i=0;i<angs.length;i++){
    const a=angs[(k+i)%angs.length]*Math.PI/180,r=44;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(typeof nearDistrict==="function"&&nearDistrict(x,z,26))continue;
    const h=groundH(x,z);
    if(h<1.0)continue;
    return {x:x,z:z,h:h};
  }
  return null;
}
function buildStaff(){
  staffMeshes.forEach(m=>{if(m.parent)m.parent.remove(m)});staffMeshes.length=0;
  const staff=Array.isArray(STATE.staff)?STATE.staff:[];
  if(!staff.length)return;
  const groups={};
  staff.forEach(s=>{const k=(s&&s.g)||"إدارة";(groups[k]=groups[k]||[]).push(s.n)});
  let extra=0;
  Object.keys(groups).forEach(gname=>{
    const names=groups[gname].filter(Boolean);
    const pl=rolePlaqueMesh(gname,names);
    const off=OFFICES.filter(o=>o.id===STAFF_MAP[gname])[0];
    if(off){
      const W=13,D=11;
      const dir=Math.abs(off.z)>=Math.abs(off.x)?(off.z>0?"-z":"+z"):(off.x>0?"-x":"+x");
      let x,z,ry;
      if(dir==="+z"){x=off.x+3.1;z=off.z+D/2+0.24;ry=0}
      else if(dir==="-z"){x=off.x-3.1;z=off.z-D/2-0.24;ry=Math.PI}
      else if(dir==="+x"){x=off.x+W/2+0.24;z=off.z-3.1;ry=Math.PI/2}
      else{x=off.x-W/2-0.24;z=off.z+3.1;ry=-Math.PI/2}
      pl.position.set(x,PLATEAU+3.55,z);pl.rotation.y=ry;scene.add(pl);staffMeshes.push(pl);
      return;
    }
    const sp=staffSpot(extra++);
    if(!sp)return;
    const b=new THREE.Group();
    const BW=8,BD=6.4,BH=4.6;
    boxAt(BW,BH,BD,0xe3d3b6,0,BH/2,0,b);
    boxAt(BW+0.7,0.45,BD+0.7,0x8a5a3a,0,BH+0.22,0,b);
    boxAt(1.5,2.4,0.16,0x4a3a2a,0,1.2,BD/2+0.02,b);
    boxAt(1.9,0.16,0.7,0xb9b0a0,0,0.08,BD/2+0.36,b);
    [-2.7,2.7].forEach(wx=>{
      boxAt(1.0,0.85,0.12,0x9fd6ef,wx,BH-1.35,BD/2+0.03,b);
      boxAt(1.0,0.85,0.12,0x9fd6ef,wx,1.75,BD/2+0.03,b);
    });
    [-1.4,1.4].forEach(wz=>{boxAt(0.12,0.85,1.0,0x9fd6ef,BW/2+0.03,1.75,wz,b)});
    boxAt(BW+0.3,0.24,0.16,0x8a5a3a,0,BH-1.35,BD/2+0.06,b);
    b.position.set(sp.x,sp.h,sp.z);
    b.rotation.y=Math.atan2(-sp.x,-sp.z);
    pl.position.set(0,BH-0.55,BD/2+0.18);pl.rotation.y=0;b.add(pl);
    scene.add(b);staffMeshes.push(b);
    const ca=Math.abs(Math.cos(b.rotation.y)),sa=Math.abs(Math.sin(b.rotation.y));
    colliders.push({x1:sp.x-(BW*ca+BD*sa)/2,x2:sp.x+(BW*ca+BD*sa)/2,
                    z1:sp.z-(BW*sa+BD*ca)/2,z2:sp.z+(BW*sa+BD*ca)/2,dist:true});
  });
  if(typeof assignCounterPeople==="function")assignCounterPeople();
    }
