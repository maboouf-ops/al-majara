/* ---------- أماكن عامة: هيكل مشترك ---------- */
const PLACES=[
  {id:"store",name:"المتجر",x:26,z:-26,w:10,d:9,wall:0x4a7a5c,accent:0x2f5a42},
  {id:"cafe",name:"كافيه المجرة",x:-26,z:-26,w:10,d:9,wall:0x8a6a4a,accent:0x5e4530},
  {id:"rest",name:"مطعم المجرة",x:-30,z:6,w:10,d:9,wall:0x9a5a4a,accent:0x6b3a2e},
  {id:"club",name:"نادي المجرة",x:30,z:6,w:10,d:9,wall:0x4a5a8a,accent:0x33406b},
  {id:"cars",name:"معرض السيارات",x:18,z:20,w:12,d:9,wall:0x8a7a5a,accent:0x5e5238}
];
const placeById=id=>PLACES.find(p=>p.id===id);
function placeShell(o){
  const W=o.w||13,D=o.d||11,H=o.h||5.0,th=0.35,dw=3.0;
  const g=new THREE.Group();scene.add(g);
  const x0=o.x,z0=o.z;
  const x1=x0-W/2,x2=x0+W/2,z1=z0-D/2,z2=z0+D/2;
  const dir=Math.abs(o.z)>=Math.abs(o.x)?(o.z>0?"-z":"+z"):(o.x>0?"-x":"+x");
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xdcd3bf));
  floor.position.set(x0,PLATEAU+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.2,0.5,D+1.2),mat(o.accent));
  roof.position.set(x0,PLATEAU+H+0.25,z0);g.add(roof);
  const seg=(ax,az,bx,bz)=>{const w=Math.abs(bx-ax)||th,d=Math.abs(bz-az)||th;
    box(w,H,d,o.wall,(ax+bx)/2,PLATEAU+H/2,(az+bz)/2,g)};
  let door;
  if(dir==="+z"){seg(x1,z2,x0-dw/2,z2);seg(x0+dw/2,z2,x2,z2);box(dw,H-2.5,th,o.wall,x0,PLATEAU+2.5+(H-2.5)/2,z2,g,true);door={x:x0,z:z2,ox:0,oz:1}}
  else if(dir==="-z"){seg(x1,z1,x0-dw/2,z1);seg(x0+dw/2,z1,x2,z1);box(dw,H-2.5,th,o.wall,x0,PLATEAU+2.5+(H-2.5)/2,z1,g,true);door={x:x0,z:z1,ox:0,oz:-1}}
  else if(dir==="+x"){seg(x2,z1,x2,z0-dw/2);seg(x2,z0+dw/2,x2,z2);box(th,H-2.5,dw,o.wall,x2,PLATEAU+2.5+(H-2.5)/2,z0,g,true);door={x:x2,z:z0,ox:1,oz:0}}
  else{seg(x1,z1,x1,z0-dw/2);seg(x1,z0+dw/2,x1,z2);box(th,H-2.5,dw,o.wall,x1,PLATEAU+2.5+(H-2.5)/2,z0,g,true);door={x:x1,z:z0,ox:-1,oz:0}}
  if(dir!=="+z")seg(x1,z2,x2,z2);
  if(dir!=="-z")seg(x1,z1,x2,z1);
  if(dir!=="+x")seg(x2,z1,x2,z2);
  if(dir!=="-x")seg(x1,z1,x1,z2);
  {const pw=door.oz!==0?dw:th,pd=door.oz!==0?th:dw;
   const pn=box(pw,2.5,pd,0x2f3c4e,door.x+door.ox*0.04,PLATEAU+1.25,door.z+door.oz*0.04,g,true);
   if(typeof doorMat==="function")pn.material=doorMat();
   const base=new THREE.Group(),hinge=new THREE.Group(),ry=Math.atan2(door.ox,door.oz);base.position.set(door.x,PLATEAU,door.z);base.rotation.y=ry;g.add(base);hinge.position.set(-dw/2,0,.03);base.add(hinge);pn.removeFromParent();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,2.5,.12),pn.material);leaf.position.set(dw/2,1.25,0);hinge.add(leaf);doorPanels.push({m:hinge,door});}
  const IH=H-0.1,cream=0xf4eddc;
  innerWall(g,x0,z1+th/2+0.05,W-th,IH,0,cream);
  innerWall(g,x1+th/2+0.05,z0,D-th,IH,Math.PI/2,cream);
  innerWall(g,x2-th/2-0.05,z0,D-th,IH,-Math.PI/2,cream);
  if(dir==="+z"){innerWall(g,(x1+door.x-dw/2)/2,z2-th/2-0.05,(door.x-dw/2)-x1,IH,Math.PI,cream);innerWall(g,(door.x+dw/2+x2)/2,z2-th/2-0.05,x2-(door.x+dw/2),IH,Math.PI,cream)}
  else if(dir==="-z"){innerWall(g,(x1+door.x-dw/2)/2,z1+th/2+0.05,(door.x-dw/2)-x1,IH,0,cream);innerWall(g,(door.x+dw/2+x2)/2,z1+th/2+0.05,x2-(door.x+dw/2),IH,0,cream)}
  else if(dir==="+x"){innerWall(g,x2-th/2-0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,-Math.PI/2,cream);innerWall(g,x2-th/2-0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,-Math.PI/2,cream)}
  else{innerWall(g,x1+th/2+0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,Math.PI/2,cream);innerWall(g,x1+th/2+0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,Math.PI/2,cream)}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.32,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,PLATEAU+H-0.75,z0);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.5,34,0);pl.position.set(x0,PLATEAU+H-1.1,z0);g.add(pl);
  const s2=labelSprite(o.name,"#ffffff","#1b2c46",3.1);
  s2.position.set(door.x+door.ox*1.6,PLATEAU+H+1.35,door.z+door.oz*1.6);g.add(s2);
  footprints.push({x1:x1-0.4,x2:x2+0.4,z1:z1-0.4,z2:z2+0.4});
  return {g,x0,z0,x1,x2,z1,z2,W,D,H,dir,door,
    horiz:dir==="+z"||dir==="-z",
    inX:-door.ox,inZ:-door.oz};
}
/* ---------- المتجر ---------- */
const SHOP_ITEMS=[
  {id:"coffee",name:"كوب قهوة",price:40},
  {id:"mango",name:"عصير مانجو",price:35},
  {id:"sand",name:"ساندويتش",price:60},
  {id:"tee",name:"تيشيرت المجرة",price:250},
  {id:"cap",name:"كاب المجرة",price:180},
  {id:"bag",name:"شنطة كشفية",price:400},
  {id:"flag",name:"علم المجرة",price:300},
  {id:"lamp",name:"مصباح مخيم",price:220}
];
function shopList(){
  if(!Array.isArray(STATE.shop)||!STATE.shop.length)
    STATE.shop=SHOP_ITEMS.map(x=>({id:x.id,name:x.name,price:x.price}));
  return STATE.shop;
}
const JOBS={
  store:{title:"بائع",wage:30,q:"عميل سأل عن حاجة مش موجودة في المتجر — تعمل إيه؟",
    a:[{t:"أقوله مش موجودة وأقترحله بديل",ok:true},{t:"أسيبه وأمشي",ok:false}],
    why:"الإدارة عايزة حد بيحل مشكلة العميل، مش بيسيبها ويمشي."},
  cafe:{title:"باريستا",wage:28,q:"عميل قال إن القهوة باردة — تعمل إيه؟",
    a:[{t:"أعتذر وأعمل واحدة جديدة على حساب المحل",ok:true},{t:"أقوله دي سخنة ومش بعمل حاجة",ok:false}],
    why:"المقابلة محتاجة حد بيصلّح الغلط بهدوء مش بيكابره."},
  rest:{title:"ويتر",wage:26,q:"جبت طلب غلط للترابيزة — تعمل إيه؟",
    a:[{t:"أعتذر وأصلّح الطلب بسرعة",ok:true},{t:"أقولهم المطبخ هو اللي غلط",ok:false}],
    why:"الإدارة مش بتحب اللي يرمي الغلط على زمايله."},
  club:{title:"مشرف نادي",wage:32,q:"فريق خسر ماتش — تعمل إيه؟",
    a:[{t:"أشجعهم وأجهز تدريب تاني",ok:true},{t:"أزعق فيهم قدام الكل",ok:false}],
    why:"المشرف بيبني الفريق مش بيكسره."}
};
function placeName(pid){const p=(typeof PLACES!=="undefined")?PLACES.find(x=>x.id===pid):null;return p?p.name:"المكان"}
function jobSpot(){
  const all=placeSpots.concat(shopSpots);
  for(const s of all){
    if(!s.job)continue;
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.2)return s;
  }
  return null;
}
function openInterview(pid){
  const J=JOBS[pid];if(!J)return;
  const box=$("#panelBox");
  box.innerHTML=`<h2>تقدّم للوظيفة — ${placeName(pid)}</h2>
    <p>الوظيفة: <b>${J.title}</b> • المرتب: <b>${J.wage} ك.م</b> كل دقيقة وانت في العالم.</p>
    <p style="color:#f4d79a">سؤال المقابلة: ${J.q}</p>`+
    J.a.map((a,i)=>`<button data-a="${i}">${a.t}</button>`).join("")+
    `<button id="jClose">بعدين</button>`;
  box.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>hireAnswer(pid,+b.dataset.a));
  $("#jClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function hireAnswer(pid,i){
  const J=JOBS[pid],box=$("#panelBox");
  if(J.a[i]&&J.a[i].ok){
    STATE.job={id:pid,title:J.title,place:placeName(pid),wage:J.wage,t:0};
    saveState();
    box.innerHTML=`<h2>اتوظفت ✅</h2><p>بقيت <b>${J.title}</b> في ${placeName(pid)}. المرتب <b>${J.wage} ك.م</b> كل دقيقة وانت في العالم، وبيتحسب لوحده.</p><button class="pri" id="jOk">تمام</button>`;
    $("#jOk").onclick=()=>$("#panel").classList.remove("on");
    toast("اتوظفت: "+J.title+" في "+placeName(pid)+" ✅");
  }else{
    box.innerHTML=`<h2>المقابلة مش ناجحة</h2><p>${J.why}</p><p style="font-size:.75rem">جرّب مكان تاني — كل مكان بيسأل سؤال مختلف.</p><button id="jClose2">تمام</button>`;
    $("#jClose2").onclick=()=>$("#panel").classList.remove("on");
  }
}
function payWage(dt){
  const j=STATE.job;if(!j)return;
  j.t=(j.t||0)+dt;
  if(j.t>=60){j.t-=60;STATE.coins+=(j.wage||25);setBal();saveState();toast("مرتب: +"+(j.wage||25)+" ك.م ("+j.title+")");}
}
function counterFigure(color,x,z,ry){  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xd6a479;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.82,0.34),mat(color));torso.position.set(0,1.17,0);p.add(torso);
  const collar=new THREE.Mesh(new THREE.BoxGeometry(0.64,0.12,0.36),mat(0xf2f2ee));collar.position.set(0,1.52,0);p.add(collar);
  headOn(p,{r:0.125,y:1.72,z:0.01,skin:skin});
  [-0.42,0.42].forEach(sx=>{
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.16,0.62),mat(color));a.position.set(sx,1.2,0.42);p.add(a);
    const h=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.13,0.18),mat(skin));h.position.set(sx,1.2,0.76);p.add(h);});
  p.userData.base=ry;p.userData.sway=Math.random()*6.28;
  scene.add(p);figures.push(p);counterFigs.push(p);return p;
}
const counterFigs=[];
function assignCounterPeople(){
  const staff=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n);
  if(!staff.length)return;
  counterFigs.forEach((f,i)=>{if(!f.userData.person)f.userData.person=staff[i%staff.length]});
}
let shopSpots=[];
function invCount(){const v=STATE.inv||{};return Object.keys(v).reduce((a,k)=>a+v[k],0)}
function buyItem(i){
  const it=shopList()[i];if(!it)return;
  if(STATE.coins<it.price){toast("الكوين مش كفاية — ناقص "+(it.price-STATE.coins)+" ك.م");return}
  STATE.coins-=it.price;STATE.inv=STATE.inv||{};
  STATE.inv[it.id]=(STATE.inv[it.id]||0)+1;
  setBal();saveState();toast("اشتريت "+it.name+" ✅");
}
function openStore(){
  const box=$("#panelBox"),admin=canDo("store");
  const inp='width:100%;font:inherit;font-size:.82rem;padding:.55em .7em;border-radius:10px;border:1px solid #ffffff22;background:#16263c;color:#eef5ff;margin-top:.4em';
  const draw=()=>{
    const inv=STATE.inv||{},list=shopList();
    let h=`<h2>متجر المجرة</h2><p>رصيدك: <b>${STATE.coins.toLocaleString("en-US")} ك.م</b> • في شنطتك: <b>${invCount()}</b></p>`;
    if(admin)h+=`<div style="border:1px solid #e0b45c66;border-radius:14px;padding:.6em .7em .8em;margin:.2em 0 .8em;background:#16263c">
      <div style="font-size:.8rem;font-weight:800;color:#f4d79a">إدارة المتجر — عندك صلاحية</div>
      <input id="pN" maxlength="24" placeholder="اسم المنتج" style="${inp}">
      <input id="pP" type="number" inputmode="numeric" min="1" placeholder="السعر بـ ك.م" style="${inp}">
      <button class="pri" id="pAdd">أضف المنتج للمتجر</button>
      <button id="pNotes">إعلانات الساحة</button>
    </div>`;
    else h+=permWallHTML("store");
    h+=list.map((it,i)=>`<button data-buy="${i}">${it.name} — ${it.price} ك.م${inv[it.id]?" (معاك "+inv[it.id]+")":""}</button>`).join("");
    if(admin)h+=list.map((it,i)=>`<button data-del="${i}" style="background:#3a1f24;border-color:#a04a4a66;font-size:.78rem">احذف: ${it.name}</button>`).join("");
    h+=`<button id="sClose">اقفل المتجر</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-buy]").forEach(b=>b.onclick=()=>{buyItem(+b.dataset.buy);draw()});
    box.querySelectorAll("button[data-del]").forEach(b=>b.onclick=()=>{
      const l=shopList(),it=l[+b.dataset.del];if(!it)return;
      l.splice(+b.dataset.del,1);saveState();toast("اتشال من المتجر: "+it.name);draw()});
    if(admin){
      $("#pAdd").onclick=()=>{
        const n=($("#pN").value||"").trim(),p=parseInt($("#pP").value,10);
        if(!n||!(p>0)){toast("اكتب اسم المنتج وسعره");return}
        const l=shopList();l.push({id:"p"+Date.now().toString(36),name:n,price:p});
        saveState();toast("اتضاف للمتجر: "+n+" — "+p+" ك.م");draw();
      };
      $("#pNotes").onclick=()=>openBoard();
    }else bindWall(box,"store");
    $("#sClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}
function buildStore(o){
  const S=placeShell(o),g=S.g,{x0,z0,horiz,inX,inZ}=S;
  const put=(w,h,d,c,px,py,pz,noCol)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);g.add(m);
    if(!noCol)colliders.push({x1:px-w/2,x2:px+w/2,z1:pz-d/2,z2:pz+d/2});return m};
  const cx=x0+inX*2.2, cz=z0+inZ*2.2;
  /* كونتر */
  const cw=horiz?3.6:0.9, cd=horiz?0.9:3.6;
  put(cw,0.95,cd,0x7a5232,cx,PLATEAU+0.55,cz);
  put(cw+0.2,0.12,cd+0.2,0x9a6a44,cx,PLATEAU+1.08,cz,true);
  /* رفوف مفتوحة على الحيطة المقابلة */
  const sx=x0+inX*4.05, sz=z0+inZ*4.05;
  const sw=horiz?4.2:0.55, sd=horiz?0.55:4.2;
  put(sw,0.18,sd,0x8a6a45,sx,PLATEAU+0.1,sz);
  [0.75,1.35,1.95].forEach(hy=>put(sw,0.1,sd,0x8a6a45,sx,PLATEAU+hy,sz,true));
  [-1,1].forEach(e=>{const ex=horiz?sx+e*sw/2:sx, ez=horiz?sz:sz+e*sd/2;
    put(horiz?0.12:sd,2.05,horiz?sd:0.12,0x8a6a45,ex,PLATEAU+1.02,ez,true)});
  for(let r=0;r<3;r++)for(let k=0;k<4;k++){
    const off=(k-1.5)*0.95;
    const bx=horiz?sx+off:sx-inX*0.28, bz=horiz?sz-inZ*0.28:sz+off;
    const col=[0xd9534f,0x5bc0de,0xf0ad4e,0x5cb85c][k];
    put(0.38,0.4,0.38,col,bx,PLATEAU+0.42+r*0.6,bz,true);
  }
  /* حاجز قدام الكونتر */
  {const bx=x0+inX*1.2,bz=z0+inZ*1.2;colliders.push({x1:bx-(horiz?2.3:0.25),x2:bx+(horiz?2.3:0.25),z1:bz-(horiz?0.25:2.3),z2:bz+(horiz?0.25:2.3)})}
  /* البايع ورا الكونتر */
  counterFigure(0x245a4a,x0+inX*3.1,z0+inZ*3.1,Math.atan2(-inX,-inZ));
  /* سجادة */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(horiz?3.2:2.4,horiz?2.4:3.2),mat(0x8fbf9c));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0+inX*0.2,PLATEAU+0.32,z0+inZ*0.2);g.add(rug);
  /* لوحة على الحيطة فوق الرفوف */
  shopSpots.push({x:cx,z:cz,id:o.id,box:S,job:"store"});
  o.center={x:x0,z:z0};
}
/* ---------- كافيه / مطعم / نادي ---------- */
function orderItem(name,price,id){
  if(STATE.coins<price){toast("الكوين مش كفاية — ناقص "+(price-STATE.coins)+" ك.م");return}
  STATE.coins-=price;STATE.inv=STATE.inv||{};
  STATE.inv[id]=(STATE.inv[id]||0)+1;setBal();saveState();toast(name+" جاهز ✅");
}
function furnish(o,S){
  const g=S.g,{x0,z0,horiz,inX,inZ}=S;
  const latX=-inZ, latZ=inX;
  const at=(u,v)=>({x:x0+inX*u+latX*v,z:z0+inZ*u+latZ*v});
  const buffer=(u,w)=>{const p=at(u,0);colliders.push({x1:p.x-(horiz?w/2:0.25),x2:p.x+(horiz?w/2:0.25),z1:p.z-(horiz?0.25:w/2),z2:p.z+(horiz?0.25:w/2)})};
  const fbox=(bw,bh,bd,c,u,v,hh,noCol)=>{const p=at(u,v);
    const w=horiz?bw:bd, d=horiz?bd:bw;
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,bh,d),mat(c));m.position.set(p.x,PLATEAU+hh,p.z);g.add(m);
    if(!noCol)colliders.push({x1:p.x-w/2,x2:p.x+w/2,z1:p.z-d/2,z2:p.z+d/2});return m};
  const table=(u,v,rad,c)=>{
    const p=at(u,v);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,0.1,14),mat(c));top.position.set(p.x,PLATEAU+0.76,p.z);g.add(top);
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.11,0.74,8),mat(0x6b4f2c));leg.position.set(p.x,PLATEAU+0.37,p.z);g.add(leg);
    colliders.push({x1:p.x-rad,x2:p.x+rad,z1:p.z-rad,z2:p.z+rad});
    for(let k=0;k<3;k++){
      const a=k/3*Math.PI*2+0.6, cx=p.x+Math.cos(a)*(rad+0.55), cz=p.z+Math.sin(a)*(rad+0.55);
      const st=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.44,0.44),mat(0x8a6a45));st.position.set(cx,PLATEAU+0.22,cz);g.add(st);
      const bk=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.5,0.08),mat(0x8a6a45));bk.position.set(cx+Math.cos(a)*0.2,PLATEAU+0.56,cz+Math.sin(a)*0.2);bk.rotation.y=-a;g.add(bk);
    }
  };
  if(o.id==="cafe"){
    fbox(4.2,0.9,0.85,0x6b4a30,3.1,0,0.47);
    fbox(4.4,0.12,1.0,0x9a6a44,3.1,0,0.98,true);
    fbox(0.9,0.5,0.6,0xb8b2a6,3.1,-1.2,1.28,true);
    fbox(0.6,0.85,0.55,0x8f9296,3.1,1.3,1.46,true);
    counterFigure(0x1f6f6b,x0+inX*3.55,z0+inZ*3.55,Math.atan2(-inX,-inZ));
    buffer(2.1,4.6);
    table(0.3,-2.4,0.55,0xa87a4a);table(0.3,2.4,0.55,0xa87a4a);
    table(1.9,-2.4,0.55,0xa87a4a);
    fbox(1.4,1.0,0.5,0x4a3a2a,-2.2,-3.6,0.5,true);
    placeSpots.push({x:x0+inX*3.1,z:z0+inZ*3.1,box:S,label:"اطلب قهوة — 40 ك.م",icon:"☕",job:"cafe",act:()=>orderItem("القهوة",40,"coffee")});
  }
  if(o.id==="rest"){
    fbox(4.6,0.9,0.85,0x7a4a3a,3.2,0,0.47);
    fbox(4.8,0.12,1.0,0x9a5a4a,3.2,0,0.98,true);
    fbox(1.1,0.45,0.7,0x9aa3ad,3.2,-1.5,1.26,true);
    counterFigure(0x8a2f2f,x0+inX*3.65,z0+inZ*3.65,Math.atan2(-inX,-inZ));
    buffer(2.2,4.8);
    table(0.2,-2.5,0.7,0x8a5a44);table(0.2,2.5,0.7,0x8a5a44);table(1.9,0,0.7,0x8a5a44);
    placeSpots.push({x:x0+inX*3.2,z:z0+inZ*3.2,box:S,label:"اطلب وجبة — 60 ك.م",icon:"🍽️",job:"rest",act:()=>orderItem("الوجبة",60,"sand")});
  }
  if(o.id==="cars"){
    const a1=at(2.4,-2.3),a2=at(2.4,2.3);
    displayCar(a1.x,a1.z,ryOf(S),0xc2453f,g);
    displayCar(a2.x,a2.z,ryOf(S),0x2f6b8f,g);
    fbox(3.2,0.9,0.8,0x5e5238,3.6,0,0.47);
    fbox(3.4,0.12,0.95,0x8a7a5a,3.6,0,0.98,true);
    counterFigure(0x6b5c3a,x0+inX*3.7,z0+inZ*3.7,Math.atan2(-inX,-inZ));
    placeSpots.push({x:x0+inX*3.5,z:z0+inZ*3.5,box:S,label:"اشتري عربية",icon:"🚙",act:()=>openDealership()});
  }
  if(o.id==="club"){
    buffer(2.4,3.8);
    table(-1.5,-1.7,0.55,0x8a8f9a);
    table(-1.5,2.7,0.55,0x8a8f9a);
    fbox(2.4,0.34,1.6,0x4a5a8a,3.6,-2.9,0.17);
    fbox(0.09,1.05,0.09,0x22252b,3.6,-2.9,0.85,true);
    fbox(0.34,0.34,0.2,0x22252b,3.6,-2.9,1.5,true);
    {const p=at(1.4,4.32);
     const db=new THREE.Mesh(new THREE.CircleGeometry(0.46,20),mat(0xdcdcdc));
     db.position.set(p.x,PLATEAU+1.85,p.z);db.rotation.y=Math.PI;g.add(db);
     const db2=new THREE.Mesh(new THREE.CircleGeometry(0.19,14),mat(0xc0392b));
     db2.position.set(p.x,PLATEAU+1.85,p.z-0.02);db2.rotation.y=Math.PI;g.add(db2);
     const ring=new THREE.Mesh(new THREE.TorusGeometry(0.48,0.04,6,18),mat(0x3a2a1a));
     ring.position.set(p.x,PLATEAU+1.85,p.z);ring.rotation.y=Math.PI;g.add(ring)}
    {const p=at(2.6,4.3);
     const f=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.95,0.06),mat(0x6b4f2c));
     f.position.set(p.x,PLATEAU+2.3,p.z);g.add(f);
     const pic=new THREE.Mesh(new THREE.PlaneGeometry(1.06,0.72),mat(0x9ec4dc));
     pic.position.set(p.x,PLATEAU+2.3,p.z-0.05);pic.rotation.y=Math.PI;g.add(pic)}
    {const p=at(0.9,-4.3);
     const f=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.8,0.06),mat(0x6b4f2c));
     f.position.set(p.x,PLATEAU+2.15,p.z);g.add(f);
     const pic=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.6),mat(0xd8b26a));
     pic.position.set(p.x,PLATEAU+2.15,p.z+0.05);g.add(pic)}
    fbox(3.0,0.14,1.6,0x2f6b8f,0.6,0,0.78);
    fbox(0.16,0.78,0.16,0x33406b,0.6,-0.6,0.39,true);
    fbox(0.16,0.78,0.16,0x33406b,0.6,0.6,0.39,true);
    fbox(0.1,0.5,1.6,0x1d3550,0.6,0,1.1,true);
    table(-2.4,-3.2,0.55,0x8a8f9a);
    fbox(3.4,0.9,0.8,0x33406b,3.4,0,0.47);
    fbox(3.6,0.1,0.95,0x4a5a8a,3.4,0,0.97,true);
    counterFigure(0xc79a3a,x0+inX*3.85,z0+inZ*3.85,Math.atan2(-inX,-inZ));
    placeSpots.push({x:x0+inX*3.4,z:z0+inZ*3.4,box:S,label:"شوف جدول النادي",icon:"🎯",job:"club",act:()=>toast("النادي: تدريب كشفي كل جمعة ٥ م")});
  }
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(horiz?4.2:3.2,horiz?3.2:4.2),mat(o.accent));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0+inX*0.2,PLATEAU+0.32,z0+inZ*0.2);g.add(rug);
}
let placeSpots=[];
function ryOf(S){return Math.atan2(S.inX,S.inZ)}
function displayCar(px,pz,ry,color,g){
  const c=new THREE.Group();c.position.set(px,PLATEAU+0.05,pz);c.rotation.y=ry;g.add(c);
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.66,3.9),mat(color));body.position.y=0.7;c.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.58,1.9),mat(0x22303f));cab.position.set(0,1.26,-0.2);c.add(cab);
  [[-0.95,1.25],[0.95,1.25],[-0.95,-1.25],[0.95,-1.25]].forEach(([dx,dz])=>{
    const w=new THREE.Mesh(new THREE.CylinderGeometry(0.37,0.37,0.24,10),mat(0x1a1a1a));
    w.rotation.z=Math.PI/2;w.position.set(dx,0.37,dz);c.add(w)});
  return c;
}
const CAR_MODELS=[
  {id:"mini",name:"مجرة ميني",price:2500,color:0xc2453f,note:"صغيرة واقتصادية"},
  {id:"suv",name:"مجرة SUV",price:6000,color:0x2f6b8f,note:"واسعة للرحلات"},
  {id:"pick",name:"مجرة بيك أب",price:9000,color:0x4a7a5c,note:"للنقل والمخيمات"}
];
function openDealership(){
  const box=$("#panelBox");
  const draw=()=>{
    const car=STATE.car;
    let h=`<h2>معرض سيارات المجرة</h2>
    <p>رصيدك: <b>${STATE.coins.toLocaleString("en-US")} ك.م</b>${car?` • عربيتك: <b>${esc(car.name)}</b>`:" • معندكش عربية لسه"}</p>
    <p style="font-size:.72rem">السعر بالكوين المجراوي، والعربية اللي بتشتريها بتبقى بتاعتك وبتفضل معاك.</p>`;
    h+=CAR_MODELS.map((m,i)=>`<button data-car="${i}">${m.name} — ${m.price.toLocaleString("en-US")} ك.م <span style="opacity:.7;font-size:.76em">(${m.note})</span></button>`).join("");
    h+=`<button id="dClose">اقفل المعرض</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-car]").forEach(b=>b.onclick=()=>buyCar(CAR_MODELS[+b.dataset.car],draw));
    $("#dClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}
function buyCar(m,redraw){
  if(STATE.coins<m.price){
    toast("محتاج "+m.price.toLocaleString("en-US")+" ك.م ورصيدك "+STATE.coins.toLocaleString("en-US")+" ك.م");
    return;
  }
  STATE.coins-=m.price;setBal();
  STATE.car={id:m.id,name:m.name,price:m.price,color:m.color};
  STATE.cars=STATE.cars||{};
  const meKey=(typeof normUser==="function")?normUser(STATE.user):"";
  if(meKey)STATE.cars[meKey]={id:m.id,name:m.name,color:m.color};
  if(typeof saveWallet==="function")saveWallet();
  saveState();
  if(typeof applyCar==="function")applyCar("dealer");
  if(typeof buildMemberCars==="function")buildMemberCars();
  toast("بقيت عربية ليك: "+m.name);
  if(redraw)redraw();
}
function buildPlaces(){
  if(typeof buildBoard==="function")buildBoard();
  PLACES.forEach(o=>{
    if(o.id==="store"){buildStore(o);return}
    const S=placeShell(o);furnish(o,S);o.center={x:o.x,z:o.z};
  });
  const ao=OFFICES[0];
  placeSpots.push({x:ao.x,z:ao.z+2.4,box:{x1:ao.x-6.4,x2:ao.x+6.4,z1:ao.z-5.2,z2:ao.z+5.2},
    label:"إدارة المتجر",icon:"🗄️",act:()=>openStore()});
  if(typeof assignCounterPeople==="function")assignCounterPeople();
}
function insideBox(b,m){return player.x>b.x1-m&&player.x<b.x2+m&&player.z>b.z1-m&&player.z<b.z2+m}
function placeNear(){
  for(const s of shopSpots){
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.5)return {label:"افتح المتجر",icon:"🛒",act:()=>openStore()};
  }
  for(const s of placeSpots){
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.0)return {label:s.label,icon:s.icon,act:s.act};
  }
  return null;
      }
