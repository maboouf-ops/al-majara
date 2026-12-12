/* ---------- شكل الشخصية ---------- */
const LOOK_SKINS=[0xf3d0b0,0xe6b78c,0xd19a6a,0xb37b4d,0x8e5a35,0x6d4327];
const LOOK_HAIRS=[0x14100c,0x241a12,0x3d2a1a,0x5c3f22,0x8a6a3f,0x6b6b6b];
const LOOK_TOPS=[0x2f6b8f,0x8f3a4a,0x2f7a55,0x6b4a8f,0xd4a24a,0xdcdcdf,0x33406b,0xb45a3a];
const LOOK_BOTS=[0x28313d,0x3a4a5c,0x5c4a34,0x6b2f3a,0x2f4a3a,0xd8d8da];
const LOOK_SCARVES=[0x2f6b8f,0x8f3a4a,0x6b4a8f,0x2a1f18,0xd4a24a,0xe8e8ea,0x2f7a55,0x8a8f9a];
function lookKey(){return (typeof normUser==="function"&&normUser(STATE.user))||"__guest"}
function defaultLook(){
  const u=(typeof myUser==="function")?myUser():null;
  return {sex:"m",skin:1,hair:1,hs:"short",body:"norm",top:0,bot:0,scarf:0,style:"khimar",acc:"none",name:u?shortName(u.full):"زائر"};
}
function myLook(){
  STATE.looks=STATE.looks||{};
  const k=lookKey();
  if(!STATE.looks[k])STATE.looks[k]=defaultLook();
  const L=STATE.looks[k],d=defaultLook();
  for(const q in d)if(L[q]===undefined)L[q]=d[q];
  return L;
}
function hasLook(){return !!(STATE.looks&&STATE.looks[lookKey()])}
/* ---------- تركيب الشخصية ---------- */
function buildAvatar(L){
  L=L||defaultLook();
  const g=new THREE.Group();
  const skinC=LOOK_SKINS[L.skin|0]||LOOK_SKINS[1];
  const hairC=LOOK_HAIRS[L.hair|0]||LOOK_HAIRS[1];
  const topC=LOOK_TOPS[L.top|0]||LOOK_TOPS[0];
  const botC=LOOK_BOTS[L.bot|0]||LOOK_BOTS[0];
  const scC=LOOK_SCARVES[L.scarf|0]||LOOK_SCARVES[0];
  const fem=L.sex==="f";
  const sx=L.body==="slim"?0.86:(L.body==="wide"?1.16:1);
  const skin=mat(skinC),top=mat(topC),bot=mat(botC),fab=mat(scC);
  const hips=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.32,0.5,10),fem?top:bot);
  hips.position.y=0.5;hips.scale.set(sx,1,sx);g.add(hips);
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.40,0.95,10),top);
  torso.position.y=1.05;torso.scale.set(sx,1,sx);g.add(torso);
  const armX=0.44*sx;
  const armL=new THREE.Mesh(new THREE.CylinderGeometry(0.10,0.09,0.70,8),top);
  armL.position.set(-armX,1.15,0);g.add(armL);
  const armR=armL.clone();armR.position.x=armX;g.add(armR);
  [-1,1].forEach(s=>{const hd=new THREE.Mesh(new THREE.SphereGeometry(0.085,8,6),skin);hd.position.set(s*armX,0.79,0);g.add(hd)});
  const legL=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.12,0.75,8),bot);legL.position.set(-0.16,0.32,0);g.add(legL);
  const legR=legL.clone();legR.position.x=0.16;g.add(legR);
  [-0.16,0.16].forEach(s=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.1,0.3),mat(0x1b1b1f));sh.position.set(s,0.05,0.04);g.add(sh)});
  headOn(g,{r:0.205,y:1.75,z:0.02,skin:skinC,hair:false});
  if(fem){
    /* خمار / طرحة: غطا الراس مفتوح من وشّه + سدلة على الكتفين */
    const hood=new THREE.Mesh(new THREE.SphereGeometry(0.228,16,12,0.68*Math.PI,1.64*Math.PI,0,0.58*Math.PI),fab);
    hood.position.set(0,1.745,-0.012);hood.scale.set(1.04,1.06,0.99);g.add(hood);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(0.216,14,10,0,Math.PI*2,0,0.30*Math.PI),fab);
    crown.position.set(0,1.757,0.005);crown.scale.set(1.02,1.04,1.02);g.add(crown);
    const drape=new THREE.Mesh(new THREE.CylinderGeometry(0.21,L.style==="wrap"?0.44:0.52,L.style==="wrap"?0.44:0.62,12),fab);
    drape.position.set(0,L.style==="wrap"?1.41:1.33,-0.015);drape.scale.set(sx,1,sx);g.add(drape);
    if(L.style==="wrap"){
      const tail=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.78,0.07),fab);
      tail.position.set(0.02,1.16,-0.27);g.add(tail);
    }
    /* جلابية طويلة محتشمة لتحت الركبة */
    const dress=new THREE.Mesh(new THREE.CylinderGeometry(0.40,0.56,1.02,12),top);
    dress.position.set(0,0.60,0);dress.scale.set(sx,1,sx);g.add(dress);
  }else{
    const hair=new THREE.Mesh(new THREE.SphereGeometry(0.212,14,10,0,Math.PI*2,0,0.44*Math.PI),mat(hairC));
    hair.position.set(0,1.762,-0.035);hair.scale.set(1.02,1.04,0.97);g.add(hair);
    if(L.hs==="long"){
      const back=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.44,0.10),mat(hairC));
      back.position.set(0,1.60,-0.17);g.add(back);
    }
  }
  if(L.acc==="cap"&&!fem){
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.215,0.14,12),mat(0x1f2a38));
    cap.position.set(0,1.94,0.01);g.add(cap);
    const brim=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.05,0.20),mat(0x1f2a38));
    brim.position.set(0,1.90,0.20);g.add(brim);
  }
  if(L.acc==="bag"){
    const bag=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.28,0.12),mat(0x6b4a2a));
    bag.position.set(0.40*sx,0.72,0.10);g.add(bag);
    const strap=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.62,0.05),mat(0x4a3320));
    strap.position.set(0.40*sx,1.06,0.08);strap.rotation.z=0.16;g.add(strap);
  }
  if(L.acc==="chain"&&fem){
    const ch=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.022,6,14),mat(0xe0b45c));
    ch.rotation.x=Math.PI/2;ch.position.set(0,1.58,0.06);g.add(ch);
    const pend=new THREE.Mesh(new THREE.SphereGeometry(0.045,8,6),mat(0xe0b45c));
    pend.position.set(0,1.50,0.16);g.add(pend);
  }
  const sh=new THREE.Mesh(new THREE.CircleGeometry(0.52,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));
  sh.rotation.x=-Math.PI/2;sh.position.y=0.03;g.add(sh);
  return {group:g,parts:{legL,legR,armL,armR}};
}
function refreshPlayerLook(){
  if(typeof player==="undefined"||!player||!player.group)return;
  const old=player.group;
  const A=buildAvatar(myLook());
  A.group.position.copy(old.position);
  A.group.rotation.y=old.rotation.y;
  A.group.visible=old.visible;
  scene.remove(old);scene.add(A.group);
  player.group=A.group;player.parts=A.parts;
  const L=myLook();
  const nm=String(L.name||"").trim();
  if(nm){
    const tag=labelSprite(nm,"#eaf2ff","#16263ce0",2.35);
    tag.position.set(0,2.26,0);A.group.add(tag);player.tag=tag;
  }
}
/* ---------- شاشة التخصيص ---------- */
let CUSTOM_ON=false,PV=null,CUR=null;
function pvInit(){
  if(PV)return PV;
  const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1220);
  const cam=new THREE.PerspectiveCamera(30,1,0.1,40);
  cam.position.set(0,1.02,3.15);cam.lookAt(0,0.95,0);
  sc.add(new THREE.HemisphereLight(0xffffff,0x2a3a4a,1.2));
  const d1=new THREE.DirectionalLight(0xfff2dc,1.55);d1.position.set(1.8,3.4,2.6);sc.add(d1);
  const d2=new THREE.DirectionalLight(0x9fc0ff,0.55);d2.position.set(-2.2,1.4,-2.4);sc.add(d2);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.0,26),new THREE.MeshBasicMaterial({color:0x18263d}));
  disc.rotation.x=-Math.PI/2;disc.position.y=0.005;sc.add(disc);
  PV={scene:sc,cam:cam,group:null,spin:0};return PV;
}
function pvSet(){
  const P=pvInit();
  if(P.group){P.scene.remove(P.group)}
  const A=buildAvatar(CUR);
  P.group=A.group;P.scene.add(A.group);
}
function renderCustomPreview(){
  const sheet=document.getElementById("cSheet");
  if(!sheet||!PV||!PV.group)return;
  const top=Math.round(sheet.getBoundingClientRect().top);
  const w=Math.round(innerWidth),h=top;
  if(w<20||h<40)return;
  if(Math.abs(PV.cam.aspect-w/h)>0.001){PV.cam.aspect=w/h;PV.cam.updateProjectionMatrix()}
  PV.spin+=0.011;PV.group.rotation.y=Math.sin(PV.spin)*0.42;
  renderer.setScissorTest(true);
  renderer.setViewport(0,innerHeight-h,w,h);renderer.setScissor(0,innerHeight-h,w,h);
  renderer.render(PV.scene,PV.cam);
  renderer.setScissorTest(false);
  renderer.setViewport(0,0,innerWidth,innerHeight);
}
const LOOK_ROWS=[
  {k:"sex",lb:"الشكل",opts:[["m","شاب"],["f","بنت"]]},
  {k:"skin",lb:"لون البشرة",sw:"skin"},
  {k:"body",lb:"شكل الجسم",opts:[["slim","نحيف"],["norm","عادي"],["wide","عريض"]]},
  {k:"top",lb:"لون الهدوم",sw:"top"},
  {k:"bot",lb:"لون البنطلون",sw:"bot",only:"m"},
  {k:"hair",lb:"لون الشعر",sw:"hair",only:"m"},
  {k:"hs",lb:"التسريحة",opts:[["short","قصير"],["long","طويل"]],only:"m"},
  {k:"scarf",lb:"لون الحجاب",sw:"scarf",only:"f"},
  {k:"style",lb:"نوع الحجاب",opts:[["khimar","خمار"],["wrap","طرحة"]],only:"f"},
  {k:"accs",lb:"أكسسوارات (تقدر تلبس أكتر من واحد)",multi:true,
   opts:[["glasses","نظارة"],["cap","كاب"],["bag","شنطة"],["chain","سلسلة"],["watch","ساعة"]]}
];
function accOpts(fem){return fem?[["none","بدون"],["chain","سلسلة"],["bag","شنطة"]]:[["none","بدون"],["cap","كاب"],["bag","شنطة"]]}
function drawCustom(){
  const sheet=document.getElementById("cSheet");
  if(!sheet)return;
  const sc=sheet.scrollTop;
  const fem=CUR.sex==="f";
  let h=`<div class="cbody"><h2>شكل شخصيتك</h2>
  <div class="csub">${fem?"بنت — الحجاب والخمار واللبس المحتشم جاهزين، واختار اللون والطرحة والأكسسوار.":"شاب — اختار البشرة والشعر والهدوم وشكل الجسم."} الاختيار بيتحفظ على حسابك ويظهر في العالم.</div>`;
  LOOK_ROWS.forEach(row=>{
    if(row.only==="m"&&fem)return;
    if(row.only==="f"&&!fem)return;
    h+=`<div class="crow"><div class="lb">${row.lb}</div><div class="chips">`;
    if(row.sw){
      const pal=row.sw==="skin"?LOOK_SKINS:(row.sw==="hair"?LOOK_HAIRS:(row.sw==="top"?LOOK_TOPS:(row.sw==="bot"?LOOK_BOTS:LOOK_SCARVES)));
      pal.forEach((c,i)=>{h+=`<button class="sw${(CUR[row.k]|0)===i?" on":""}" data-k="${row.k}" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
    }else{
      row.opts.forEach(o=>{
        const on=row.multi?((typeof accList==="function"?accList(CUR):[]).indexOf(o[0])>=0):(String(CUR[row.k])===o[0]);
        h+=`<button class="chip${on?" on":""}" data-k="${row.k}" data-v="${o[0]}" ${row.multi?'data-multi="1"':''}>${o[1]}</button>`});
    }
    h+=`</div></div>`;
  });
  h+=`<div class="crow"><div class="lb">اسم الشخصية في العالم</div><input id="cuName" value="${esc(CUR.name||"")}" maxlength="22" placeholder="اسم الشخصية"></div></div>`;
  h+=`<button class="cgo" id="cDone">خلاص — ادخل العالم</button>`;
  sheet.innerHTML=h;
  sheet.scrollTop=sc;
  sheet.querySelectorAll("button[data-k]").forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.k,v=b.dataset.v;
      if(b.dataset.multi){
        if(typeof accList==="function")CUR.accs=accList(CUR);
        CUR.accs=CUR.accs||[];
        const i=CUR.accs.indexOf(v);
        if(i>=0)CUR.accs.splice(i,1);else CUR.accs.push(v);
        drawCustom();pvSet();return;
      }
      CUR[k]=(k==="skin"||k==="hair"||k==="top"||k==="bot"||k==="scarf")?+v:v;
      if(k==="sex"&&v==="f"&&CUR.acc==="cap")CUR.acc="none";
      if(k==="sex"&&v==="f"&&CUR.scarf===CUR.top)CUR.scarf=(CUR.top+4)%LOOK_SCARVES.length;
      if(k==="sex"&&v==="m"&&CUR.acc==="chain")CUR.acc="none";
      drawCustom();pvSet();
    };
  });
  const nm=document.getElementById("cuName");
  if(nm)nm.oninput=()=>{CUR.name=nm.value};
  document.getElementById("cDone").onclick=()=>closeCustom(true);
}
function openCustom(){
  CUR=JSON.parse(JSON.stringify(myLook()));
  pvInit();pvSet();
  CUSTOM_ON=true;
  const ui=document.getElementById("ui");if(ui)ui.style.display="none";
  const el=document.getElementById("custom");
  el.classList.add("on");
  drawCustom();
  if(typeof toast==="function"&&hasLook())toast("بتعدّل شكل شخصيتك");
}
function closeCustom(save){
  CUSTOM_ON=false;
  const ui=document.getElementById("ui");if(ui)ui.style.display="";
  const el=document.getElementById("custom");
  if(el)el.classList.remove("on");
  if(save){
    STATE.looks=STATE.looks||{};
    STATE.looks[lookKey()]=CUR;
    saveState();
    refreshPlayerLook();
    toast("اتحفظ شكل الشخصية");
  }
}
/* ---------- عربيات الأعضاء ---------- */
const CAR_SEED={owner:"pick",super:"suv",sec:"mini",sec2:"mini",fin:"suv",media:"pick",media2:"mini"};
function memberName(k){
  const list=(typeof allUsers==="function")?allUsers():[];
  for(let i=0;i<list.length;i++)if(normUser(list[i].u)===k)return String(list[i].full||list[i].n||k);
  return k;
}
function initCars(){
  STATE.cars=STATE.cars||{};
  const list=(typeof allUsers==="function")?allUsers():[];
  list.forEach(u=>{
    const k=normUser(u&&u.u);if(!k||STATE.cars[k])return;
    const id=CAR_SEED[k];if(!id)return;
    const m=CAR_MODELS.filter(x=>x.id===id)[0]||CAR_MODELS[0];
    STATE.cars[k]={id:m.id,name:m.name,color:m.color};
  });
  /* العربية اللي اتشرت من المعرض بتتحول لعربية في العالم */
  const accs=STATE.accounts||{};
  Object.keys(accs).forEach(k=>{
    const a=accs[k];
    if(a&&a.car&&!STATE.cars[k])STATE.cars[k]={id:a.car.id,name:a.car.name,color:a.car.color};
  });
}
/* مصدر واحد لملكية العربية: العالم ولوحة التحكم بيقروا من هنا */
function carOfUser(u){
  const k=normUser((u&&typeof u==="object")?u.u:u);
  if(!k)return null;
  STATE.cars=STATE.cars||{};
  if(STATE.cars[k])return STATE.cars[k];
  const acc=(STATE.accounts||{})[k];
  if(acc&&acc.car)return acc.car;
  if(normUser(STATE.user)===k&&STATE.car)return STATE.car;
  return null;
}
function carColorOf(rec){return rec&&typeof rec.color==="number"?rec.color:0xc2453f}
function parkedCar(color,x,z,ry,parent){
  const g=new THREE.Group();parent.add(g);
  const y=groundH(x,z);
  g.position.set(x,y+0.02,z);g.rotation.y=ry;
  const bodyM=mat(color);
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.7,4.2),bodyM);body.position.y=0.82;g.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.78,0.66,2.1),mat(0x1e2a3a));cab.position.set(0,1.4,-0.2);g.add(cab);
  const glass=new THREE.MeshLambertMaterial({color:0x8fc4dd,transparent:true,opacity:.75});
  const ws=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.5,0.08),glass);ws.position.set(0,1.45,0.95);ws.rotation.x=-0.32;g.add(ws);
  [[-0.98,1.4],[0.98,1.4],[-0.98,-1.4],[0.98,-1.4]].forEach(([dx,dz])=>{
    const w=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.3,10),mat(0x1a1a1a));
    w.rotation.z=Math.PI/2;w.position.set(dx,0.42,dz);g.add(w)});
  [[-0.66,2.12],[0.66,2.12]].forEach(([dx,dz])=>{
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.18,0.1),mat(0xfff2c0));l.position.set(dx,0.92,dz);g.add(l)});
  const shd=new THREE.Mesh(new THREE.CircleGeometry(1.55,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.2,depthWrite:false}));
  shd.rotation.x=-Math.PI/2;shd.position.y=0.04;shd.scale.set(1.15,1.7,1);g.add(shd);
  return g;
}
function myHouseDoor(){
  const me=normUser(STATE.user);if(!me)return null;
  for(let i=0;i<houseDoors.length;i++)if(houseDoors[i].u&&normUser(houseDoors[i].u)===me)return houseDoors[i];
  return null;
}
let memberCarsGroup=null;
function buildMemberCars(){
  if(memberCarsGroup){scene.remove(memberCarsGroup);memberCarsGroup=null}
  const g=new THREE.Group();scene.add(g);memberCarsGroup=g;
  const me=normUser(STATE.user);
  let slot=0;
  const owners=(typeof allUsers==="function"?allUsers():[]).map(u=>normUser(u&&u.u)).filter(k=>k&&k!==me);
  Object.keys(STATE.cars||{}).forEach(k=>{if(owners.indexOf(k)<0&&k!==me)owners.push(k)});
  owners.forEach(k=>{
    const rec=carOfUser(k);
    if(!rec)return;
    const hd=(function(){for(let i=0;i<houseDoors.length;i++)if(houseDoors[i].u&&normUser(houseDoors[i].u)===k)return houseDoors[i];return null})();
    let x,z,ry;
    if(hd){x=hd.x+Math.sin(hd.ry)*3.3;z=hd.z+Math.cos(hd.ry)*3.3;ry=hd.ry}
    else{x=9+slot*3.4;z=27.5;ry=Math.PI/2;slot++}
    const cg=parkedCar(carColorOf(rec),x,z,ry,g);
    const tag=labelSprite("عربية "+shortName(memberName(k)),"#e6eefb","#1b2740e0",2.9);
    tag.position.set(0,2.5,0);cg.add(tag);
  });
    }
