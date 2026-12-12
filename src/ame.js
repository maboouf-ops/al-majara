/* ---------- الكاميرا ---------- */
let view="fp",camLerp=0,ovS=1;function clampOv(){ovS=Math.max(0.4,Math.min(2.8,ovS))}
let camYaw=0,camPitch=0,camInit=false;
function snapCam(){camYaw=yaw;camPitch=pitch;camInit=true}
function angDiff(a,b){let d=a-b;return Math.atan2(Math.sin(d),Math.cos(d))}
function updateCamera(dt){
  if(carState.driving){
    const fx=Math.sin(CAR.a),fz=Math.cos(CAR.a);
    const tx=CAR.x-fx*10.5, tz=CAR.z-fz*10.5;
    const th=groundH(CAR.x,CAR.z)+5.4;
    camera.position.lerp(new THREE.Vector3(tx,th,tz),Math.min(1,dt*6));
    camera.lookAt(CAR.x+fx*3,groundH(CAR.x,CAR.z)+1.4,CAR.z+fz*3);
    player.group.visible=false;return;
  }
  const h=(inHouse?ROOM_Y:groundH(player.x,player.z));
  if(view==="fp"){
    player.group.visible=false;
    if(!camInit)snapCam();
    const k=Math.min(1,(dt||0.016)*11);
    camYaw+=angDiff(yaw,camYaw)*k;camPitch+=(pitch-camPitch)*k;
    camera.position.set(player.x,h+1.62,player.z);
    camera.rotation.order="YXZ";camera.rotation.y=camYaw;camera.rotation.x=camPitch;
  }else if(view==="tp"){
    /* منظور الشخصية: كاميرا ورا اللاعب على 4.2 متر وبترتفع فوق الأرض */
    player.group.visible=true;
    const ang=yaw, base=4.2*ovS, eye=h+1.62, camH=1.95;
    /* اختبار عوائق حقيقي: شعاع من رأس اللاعب للخلف ضد مجسمات العالم */
    if(!window.__tpRay){window.__tpRay=new THREE.Raycaster();window.__tpRay.far=14;}
    if(!window.__tpBlockers){
      const bl=[];
      scene.traverse(o=>{
        if(!o.isMesh)return;
        let q=o,skip=false;
        while(q){ if(q===player.group||q===scene){skip=(q===player.group);break;} q=q.parent; }
        if(skip)return;
        if(o.material&&o.material.transparent&&o.material.opacity<0.4)return;
        try{const bb=new THREE.Box3().setFromObject(o);const sx=bb.max.x-bb.min.x,sz=bb.max.z-bb.min.z;
          if(Math.max(sx,sz)<0.9)return;            /* أعمدة ولمبات وصناديق صغيرة متوقفش الكاميرا */
          if(Math.min(sx,sz)<0.45&&Math.max(sx,sz)<2.2)return;}catch(e){}
        bl.push(o);
      });
      window.__tpBlockers=bl;
    }
    let dist=base;
    window.__tpN=(window.__tpN||0)+1;
    if(window.__tpD!==undefined&&window.__tpN%5!==0){ dist=Math.min(base,window.__tpD); }
    else try{
      const oy=h+1.62;
      const dir=new THREE.Vector3(Math.sin(ang),0.28,Math.cos(ang)).normalize();
      const org=new THREE.Vector3(player.x,oy,player.z);
      window.__tpRay.set(org,dir); window.__tpRay.far=base+0.5;
      const hits=window.__tpRay.intersectObjects(window.__tpBlockers,false);
      if(hits.length&&hits[0].distance<base){ dist=Math.max(1.05,hits[0].distance-0.3);
        window.__tpHit=(hits[0].object.name||hits[0].object.type)+' d='+hits[0].distance.toFixed(2)+' y='+(hits[0].object.position?hits[0].object.position.y.toFixed(1):'?'); }
      window.__tpD=dist;
    }catch(e){}
    if(dist>=base){
    /* احتياط: أرض ومباني لو الشعاع مالقيش حاجة */
    for(let sm=0.35;sm<=base;sm+=0.2){
      const sx=player.x+Math.sin(ang)*sm, sz=player.z+Math.cos(ang)*sm;
      let blocked=false;
      const gy=groundH(sx,sz);
      const lineY=eye+(camH-0.6)*(sm/base);
      if(gy>lineY)blocked=true;
      if(!blocked){
        for(let ci=0;ci<colliders.length;ci++){
          const c=colliders[ci];
          if(c.off)continue;
          if(sx>c.x1-0.3&&sx<c.x2+0.3&&sz>c.z1-0.3&&sz<c.z2+0.3){blocked=true;break}
        }
      }
      if(blocked){ dist=Math.max(1.1,sm-0.3); break; }
    }}
    const cx=player.x+Math.sin(ang)*dist, cz=player.z+Math.cos(ang)*dist;
    let cy=h+camH;
    if(dist<2.3) cy+=(2.3-dist)*1.15;   /* قريبة أوي؟ نرفعها تشوف فوق اللاعب */
    const gc=groundH(cx,cz);
    if(cy<gc+0.85)cy=gc+0.85;
    if(!camInit)snapCam();
    camera.position.lerp(new THREE.Vector3(cx,cy,cz),Math.min(1,(dt||0.016)*8));
    camera.lookAt(player.x,h+1.22,player.z);
  }else{
    player.group.visible=true;
    const d=34*ovS,ht=64*ovS;
    const tx=player.x+Math.sin(yaw)*d, tz=player.z+Math.cos(yaw)*d;
    camera.position.lerp(new THREE.Vector3(tx,h+ht,tz),Math.min(1,dt*7));
    camera.lookAt(player.x,h+1.2,player.z);
  }
}
/* ---------- واجهة ---------- */
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.k);toast.k=setTimeout(()=>e.classList.remove("on"),2200)}
function setBal(){$("#bal").textContent=STATE.coins.toLocaleString("en-US")}
function saveState(){if(typeof saveWallet==="function")saveWallet();STATE.pos={x:Math.round(player.x*10)/10,z:Math.round(player.z*10)/10};STATE.view=view;
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(STATE))}catch(e){}}
function loadState(){try{const j=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");if(j&&typeof j.coins==="number"){Object.assign(STATE,j)}}catch(e){}}
let runMode=false,promptTxt="",lastDistrict=null;
function nearDoor(){
  let best=null,bd=1e9;
  for(let i=0;i<houseDoors.length;i++){
    const q=houseDoors[i],d=Math.hypot(player.x-q.x,player.z-q.z);
    if(d<4.2&&d<bd){bd=d;best=q}
  }
  return best;
}
function shortName(n){const p=String(n||"").trim().split(/\s+/);return p.length>1?(p[0]+" "+p[1]):(p[0]||"حد")}
function doorPrompt(hd){
  const me=(typeof normUser==="function")?normUser(STATE.user):"";
  if(!hd.u)return {label:"البيت فاضي — محدش ساكنه",icon:"🚪",act:()=>toast("البيت ده لسه محدش ساكنه")};
  if(hd.own)return {label:"ادخل بيتك",icon:"🏠",act:()=>enterHouse(hd)};
  if(me&&typeof coOwnerWith==="function"&&coOwnerWith(hd.u))return {label:"ادخل بيت "+shortName(hd.name)+" — انت شريك",icon:"🏠",act:()=>enterHouse(hd)};
  const inv=(STATE.invites||{})[(typeof normUser==="function")?normUser(hd.u):hd.u]||[];
  if(me&&inv.indexOf(me)>=0)return {label:"ادخل بيت "+shortName(hd.name)+" — معاك دعوة",icon:"🎟️",act:()=>enterHouse(hd)};
  return {label:"بيت "+shortName(hd.name)+" — محتاج دعوة",icon:"🔒",act:()=>toast("محتاج دعوة من "+shortName(hd.name)+" عشان تدخل بيته")};
}
function carPrompt(){
  if(STATE.car)return {label:"اركب عربيتك",icon:"🚙",act:()=>enterCar()};
  return {label:"اركب عربية الساحة",icon:"🚙",act:()=>enterCar()};
}
function updatePrompt(){
  let n=null;
  if(typeof guestBlock==="function"&&guestBlock()){
    near=null;
    if(promptTxt!=="__guest"){promptTxt="__guest";$("#prompt").innerHTML='<div class="p">سجّل حساب عشان تتفاعل مع العالم</div>';$("#btnAct").textContent="🔒"}
    return;
  }
  if(typeof updateGates==="function")updateGates();
  if(typeof updateDoorPanels==="function")updateDoorPanels();
  if(typeof checkPassExit==="function")checkPassExit();
  if(inHouse){n={label:"اخرج من البيت",icon:"🚪",act:()=>exitHouse()}}
  else if(carState.driving){n={label:"انزل من العربية",icon:"🚪",act:()=>exitCar()}}
  else if(typeof cabinetPrompt==="function"&&cabinetPrompt()){n=cabinetPrompt()}
  else if(typeof foodPrompt==="function"&&foodPrompt()){n=foodPrompt()}
  else if(typeof officeTalkPrompt==="function"&&officeTalkPrompt()){n=officeTalkPrompt()}
  else if(typeof officePrompt==="function"&&officePrompt()){n=officePrompt()}
  else if(placeNear()){n=placeNear()}
  else{
    const dc=Math.hypot(player.x-CAR.x,player.z-CAR.z);
    const hd=nearDoor();
    if(hd)n=doorPrompt(hd);
    else if(dc<3.6)n=carPrompt();
    else{
      let best=null,bd=1e9;
      plots.forEach(p=>{const d=Math.hypot(player.x-p.x,player.z-p.z);if(d<7.5&&d<bd){bd=d;best=p}});
      if(best){
        if(!best.owned){const pr=Number(best.price)||PLOT_PRICE;n={label:"اشتري الأرض بـ"+pr+" ك.م",icon:"💰",act:()=>((typeof buyAnyPlot==="function")?buyAnyPlot(best):buyPlot(best))}}
        else{
          const b=plotBuild(best.i);
          if(!b)n={label:"ابني بيتك",icon:"🏗️",act:()=>openBuildPanel(best)};
          else{
            const st=buildStage(b);
            if(st<2)n={label:"البيت بيتبني… "+["الأساس","الجدران","السقف"][st],icon:"⏳",act:()=>toast("البناء ماشي لوحده — استنى ثانية")};
            else n={label:"بيتك جاهز",icon:"🏡",act:()=>toast("ده بيتك في عالم المجرة")};
          }
        }
      }
    }
  }
  near=n;
  const p=$("#prompt"),txt=n?n.label:"";
  if(txt!==promptTxt){promptTxt=txt;p.innerHTML=n?`<div class="p">${n.label}</div>`:""}
  $("#btnAct").textContent=n?n.icon:"✋";
  const jb=$("#btnJob");
  if(jb){
    if(inHouse&&inHouse.own){jb.style.display="grid";jb.textContent="🎟️";jb.dataset.mode="invite"}
    else{
      const js=(typeof jobSpot==="function")?jobSpot():null;
      jb.style.display=js?"grid":"none";jb.textContent="💼";jb.dataset.mode="job";
    }
  }
}
function openBuildPanel(p){
  const box=$("#panelBox");
  box.innerHTML=`<h2>🏗️ ابني بيتك</h2><p>اختار حجم البيت، والسعر بيتخصم من كوين مجراوي. البناء بيمشي لوحده: الأساس، وبعده الجدران، وبعده السقف.</p>`+
    BUILD_SIZES.map((s,i)=>`<button data-sz="${i}">${s.name} — ${s.price.toLocaleString("en-US")} ك.م</button>`).join("")+
    `<button id="bClose">إلغاء</button>`;
  $("#panel").classList.add("on");
  box.querySelectorAll("button[data-sz]").forEach(btn=>btn.onclick=()=>{
    const i=+btn.dataset.sz,S=BUILD_SIZES[i];
    if(STATE.coins<S.price){toast("الكوين مش كفاية — محتاج "+S.price+" ك.م");return}
    STATE.coins-=S.price;setBal();
    STATE.builds=STATE.builds||{};STATE.builds[p.i]={size:i,t0:Date.now()};
    saveState();$("#panel").classList.remove("on");
    plots.forEach(x=>scene.remove(x.group));plots.length=0;buildPlots();
    toast("بدأ البناء — الأساس دلوقتي 🏗️");
  });
  $("#bClose").onclick=()=>$("#panel").classList.remove("on");
}
function buyPlot(p){
  if(STATE.coins<PLOT_PRICE){toast("الكوين مش كفاية — محتاج "+PLOT_PRICE+" ك.م");return}
  STATE.coins-=PLOT_PRICE;STATE.owned.push(p.i);setBal();saveState();
  plots.forEach(x=>{scene.remove(x.group)});plots.length=0;buildPlots();
  toast("مبروك! الأرض بقت بتاعتك 🌱");
}
function enterCar(){carState.driving=true;player.group.visible=false;CAR.sp=0;toast("اركب وسوق بالجويستيك 🚙")}
function exitCar(){carState.driving=false;CAR.sp=0;
  const nx=CAR.x-Math.sin(CAR.a)*2.4, nz=CAR.z-Math.cos(CAR.a)*2.4;
  player.x=nx;player.z=nz;toast("نزلت من العربية")}
function toggleView(){view=view==="fp"?"tp":(view==="tp"?"over":"fp");$("#btnView").classList.toggle("on",view==="over");
  camera.fov=view==="fp"?84:(view==="tp"?70:64);camera.updateProjectionMatrix();snapCam();
  const z=$("#zoom");if(z)z.style.display=view==="over"?"flex":"none";
  const h=(inHouse?ROOM_Y:groundH(player.x,player.z));
  if(view==="over"){camera.position.set(player.x+Math.sin(yaw)*34*ovS,h+64*ovS,player.z+Math.cos(yaw)*34*ovS);camera.lookAt(player.x,h+1.2,player.z)}
  toast(view==="fp"?"منظور الشخصية":"منظور عام");saveState()}
/* ---------- دوس على حد يطلعلك بياناته ---------- */
const _ray=new THREE.Raycaster(),_ndc=new THREE.Vector2(),_pv=new THREE.Vector3();
function personTargets(){
  const out=[];
  for(let i=0;i<walkers.length;i++){const w=walkers[i];if(w.userData&&w.userData.person&&w.visible)out.push(w)}
  for(let i=0;i<figures.length;i++){const f=figures[i];if(f.userData&&f.userData.person)out.push(f)}
  return out;
}
function tapAt(px,py){
  const list=personTargets();if(!list.length)return false;
  _ndc.set((px/innerWidth)*2-1,-(py/innerHeight)*2+1);
  _ray.setFromCamera(_ndc,camera);
  let hit=null;
  const hits=_ray.intersectObjects(list,true);
  for(let i=0;i<hits.length;i++){
    let o=hits[i].object;
    while(o&&!(o.userData&&o.userData.person))o=o.parent;
    if(o&&o.userData.person){hit=o;break}
  }
  if(!hit){
    let bd=1e9;
    for(let i=0;i<list.length;i++){
      const w=list[i];w.getWorldPosition(_pv);_pv.y+=1.15;_pv.project(camera);
      if(_pv.z>1)continue;
      const sx=(_pv.x*0.5+0.5)*innerWidth,sy=(-_pv.y*0.5+0.5)*innerHeight;
      const d=Math.hypot(sx-px,sy-py);
      if(d<52&&d<bd){bd=d;hit=w}
    }
  }
  if(!hit)return false;
  openPersonCard(hit.userData.person);
  return true;
}
function openPersonCard(p){
  if(!p)return;
  const box=$("#panelBox"),t=p.t||"mem";
  const pages=ADMIN_PAGES.filter(x=>x[1].indexOf(t)>=0).map(x=>x[0]);
  const world=[];
  for(const k in WPERM)if(WPERM[k].t.indexOf(t)>=0)world.push(WPERM[k].label);
  const isAdm=(t==="owner"||t==="adm");
  const row=(l,v)=>`<div style="display:flex;gap:.6em;justify-content:space-between;align-items:baseline;border-bottom:1px solid #ffffff14;padding:.42em 0;font-size:.8rem;text-align:start"><span style="color:#9fb3cc;flex:0 0 auto">${l}</span><b style="text-align:end;word-break:break-word">${esc(v||"—")}</b></div>`;
  const perms=isAdm?"<b>كل الصلاحيات</b> — إدارة المتجر (إضافة وحذف منتجات)، نشر الإعلانات، لوحة الصلاحيات والإعدادات.":
    (world.length?world.join(" • "):"مفيش صلاحيات إدارية — بيشتري ويتفرج ويدخل بيته.");
  box.innerHTML=`<h2>${esc(p.n||"عضو")}</h2>`+
    row("المرحلة",p.g)+row("الدور",p.r||roleName(t))+row("نوع الحساب",roleName(t))+
    row("الموبايل",p.ph)+
    `<div style="margin-top:.7em;font-size:.82rem;font-weight:800;color:#f4d79a;text-align:start">الصلاحيات</div>
     <div style="font-size:.76rem;line-height:1.7;color:#cfe0f2;margin-top:.25em;text-align:start">${perms}</div>
     <div style="font-size:.7rem;color:#8fa6c0;margin-top:.55em;line-height:1.6;text-align:start">في موقع الإدارة بيدخل: ${pages.length?esc(pages.join("، ")):"مفيش صفحات"}</div>`+
    (p.demo?`<div style="font-size:.7rem;color:#f4d79a;margin-top:.5em;text-align:start">بيانات تجريبية — استورد ملف الأعضاء عشان تظهر بياناتك الحقيقية.</div>`:"")+
    `<button class="pri" id="pClose2">اقفل الكارت</button>`;
  $("#panel").classList.add("on");
  $("#pClose2").onclick=()=>$("#panel").classList.remove("on");
}
/* ---------- الإدخال ---------- */
function bindInput(){
  const cv=renderer.domElement;
  let drag=null;
  cv.addEventListener("pointerdown",e=>{if(e.target!==cv)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0,t0:performance.now()};try{cv.setPointerCapture(e.pointerId)}catch(err){}});
  cv.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    drag.x=e.clientX;drag.y=e.clientY;drag.moved=(drag.moved||0)+Math.abs(dx)+Math.abs(dy);
    yaw-=dx*0.006;pitch=Math.max(-1.2,Math.min(0.9,pitch-dy*0.005));
  });
  cv.addEventListener("pointerup",e=>{
    if(drag&&e.pointerId===drag.id){
      const moved=drag.moved||0,held=performance.now()-drag.t0;
      if(moved<12&&held<800&&!inHouse)tapAt(e.clientX,e.clientY);
    }
    drag=null;
  });
  cv.addEventListener("pointercancel",()=>{drag=null});
  /* جويستيك */
  const joyEl=$("#joy"),knob=joyEl.querySelector("i");
  let jid=null;
  function setJoy(e){
    const r=joyEl.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height/2;
    let dx=(e.clientX-cx)/(r.width/2), dy=(e.clientY-cy)/(r.height/2);
    const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
    joy.x=dx;joy.y=-dy;
    knob.style.transform=`translate(calc(-50% + ${dx*34}px),calc(-50% + ${dy*34}px))`;
  }
  joyEl.addEventListener("pointerdown",e=>{jid=e.pointerId;joyEl.setPointerCapture(e.pointerId);setJoy(e)});
  joyEl.addEventListener("pointermove",e=>{if(e.pointerId===jid)setJoy(e)});
  const rel=e=>{if(e.pointerId===jid){jid=null;joy.x=0;joy.y=0;knob.style.transform="translate(-50%,-50%)"}};
  joyEl.addEventListener("pointerup",rel);joyEl.addEventListener("pointercancel",rel);
  /* تقريب المنظور العام: سحب بإصبعين + أزرار */
  const pts=new Map();let pinch0=0,pinchS=1;
  cv.addEventListener("pointerdown",e=>{
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const a=[...pts.values()];pinch0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);pinchS=ovS}
  });
  cv.addEventListener("pointermove",e=>{
    if(!pts.has(e.pointerId))return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinch0>8){
      const a=[...pts.values()];
      const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
      if(d>8){ovS=pinchS*pinch0/d;clampOv()}
    }
  });
  const clr=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=0};
  cv.addEventListener("pointerup",clr);cv.addEventListener("pointercancel",clr);
  cv.addEventListener("wheel",e=>{if(view!=="over")return;ovS*=(e.deltaY>0?1.1:0.9);clampOv();e.preventDefault()},{passive:false});
  const zi=$("#btnZin"),zo=$("#btnZout");
  if(zi)zi.addEventListener("click",()=>{ovS/=1.25;clampOv()});
  if(zo)zo.addEventListener("click",()=>{ovS*=1.25;clampOv()});
  /* أزرار */
  $("#btnView").addEventListener("click",toggleView);
  $("#btnAct").addEventListener("click",()=>{if(near)near.act()});
  $("#btnRun").addEventListener("click",()=>{runMode=!runMode;$("#btnRun").classList.toggle("on",runMode)});
  const jbtn=$("#btnJob");
  if(jbtn)jbtn.addEventListener("click",()=>{
    if(jbtn.dataset.mode==="invite"){if(typeof openInvitePanel==="function")openInvitePanel();return}
    const s=(typeof jobSpot==="function")?jobSpot():null;if(s)openInterview(s.job);
  });
  const bmap=$("#btnMap");
  if(bmap)bmap.addEventListener("click",()=>{if(typeof openMap==="function")openMap()});
  if(typeof bindMapTap==="function")bindMapTap();
  $("#btnMenu").addEventListener("click",showMenu);
  addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;
    if(e.key==="v"||e.key==="V")toggleView();
    if(e.key==="e"||e.key==="E"){if(near)near.act()}
    if(e.key==="Escape"){$("#panel").classList.remove("on")}
  });
  addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false});
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
  addEventListener("visibilitychange",()=>{if(document.hidden)saveState()});
}
function showMenu(){
  const box=$("#panelBox");
  box.innerHTML=`<h2>🌌 عالم المجرة</h2>
  <p>عالم مفتوح صغير تمشي فيه كشخصية، تدخل مكاتب الإدارة والسكرتارية والمالية والميديا وتقعد على مكتب دورك، وتدخل البيت، وتركب العربية وتسوقها، وتشتري أرض بـ<b>كوين مجراوي (ك.م)</b>.</p>
  <p><b>التحكم:</b> الجويستيك للمشي • اسحب بإصبعك عشان تبص حوالين نفسك • دوس على أي حد تشوف بياناته وصلاحياته 👆 • 🎥 تبديل بين منظور الشخصية والمنظور العام • ✋ للركوب والشراء • 🏃 للجري.</p>
  <p><b>وظيفتك:</b> ${STATE.job?(STATE.job.title+" في "+STATE.job.place+" — "+STATE.job.wage+" ك.م كل دقيقة"):"من غير وظيفة — قرّب من أي مكان واسأل على شغل 💼"}</p>
  <p><b>المكان:</b> ${(typeof districtAt==="function"&&districtAt(player.x,player.z))?("حارة "+districtAt(player.x,player.z).n+" — "+districtCount(districtAt(player.x,player.z))+" عضو"):"ساحة المجرة"}</p>
  <p><b>الأعضاء:</b> ${(Array.isArray(STATE.members)&&STATE.members.length)?(STATE.members.length+" عضو "+(STATE.dataSrc==="import"?"من الملف اللي استوردته"+(STATE.memberAt?" ("+STATE.memberAt+")":""):"من النسخة المدمجة في الملف ("+BAKED_AT+")")):"مفيش أعضاء"}</p>
  <p><b>عربيتك:</b> ${STATE.car?esc(STATE.car.name)+" — واقفة قدام بيتك":"معندكش عربية — اشتريها من معرض السيارات"} • عربيات الأعضاء في العالم: <b>${Object.keys(STATE.cars||{}).length}</b></p>
  <p>رصيدك: <b>${STATE.coins.toLocaleString("en-US")} ك.م</b> • أراضي مملوكة: <b>${STATE.owned.length}</b></p>
  <p><b>شنطتك (${invCount()}):</b> ${(Object.keys(STATE.inv||{}).length?Object.keys(STATE.inv).map(k=>{const it=shopList().find(x=>x.id===k);return (it?it.name:k)+" ×"+STATE.inv[k]}).join(" • "):"فاضية — اشتري من المتجر 🛒")}</p>
  <button id="mLook">🧑 شكل شخصيتك${(typeof myLook==="function"&&myLook().name)?" — "+esc(myLook().name):""}${(typeof myLook==="function")?(myLook().sex==="f"?" (بنت بحجاب)":" (شاب)"):""}</button>
  <button id="mMap">🗺️ خريطة العالم — حط علامة وروح ليها</button>
  ${(typeof iAmAdmin==="function"&&iAmAdmin())?`<button id="mReq">✋ طلبات دخول المقرات (${pendingReqCount()})</button><button id="mAdd">➕ إضافة عضو أو ولي أمر أو قائد</button><button id="mCloset">👕 خزانتك — هدومك وحاجتك</button>
  <button id="mCity">🏙️ موقع مدينة المجرة — كل التبويبات والأزرار</button><button id="mSite">🏛️ الموقع القديم (نسخة تانية)</button>${(typeof canManage==="function"&&canManage())?`<button id="mReg">📝 طلبات التسجيل (${pendingRegCount()})</button><button id="mUsers">👥 لوحة التحكم — كل الحسابات (${(STATE.users||[]).length})</button><button id="mMove">نقل الأعضاء والقادة — مرحلة أو دور أو مكان</button><button id="mDual">الدور المزدوج — مرحلة ومسؤولية مع بعض</button><button id="mLand">أراضي جديدة للبيع — ضيف أرض على الخريطة</button><button id="mJobs">طلبات الشغل — المقابلة (${(STATE.jobReqs||[]).filter(r=>r.st==="pend").length})</button>`:""}`:""}
  <button id="mBasket">🛒 سلتك — اشتري بيت أو عربية أو حاجة</button>
  <button id="mNotif">🔔 الإشعارات (${(typeof myNotifs==="function")?myNotifs().length:0})</button>
  <button id="mMeet">📅 الاجتماعات</button>
  <button id="mAnns">📌 ساحة الإعلانات</button>
  <button id="mTeams">🤝 الفرق</button>
  <button id="mHouse">🏠 بيتك — المساحات والأثاث والإذن</button>
  <button id="mWho">انت داخل كـ: ${(myUser()?esc(myUser().full):"زائر")} — ${(typeof myTitle==="function"?myTitle():roleName(myRole()))}${canDo("store")?" (عندك صلاحيات الإدارة)":""} — اضغط عشان تخرج وتسجل بحساب تاني</button>
  <button id="mTime">⏱️ الوقت: ${STATE.dayMode==="fast"?"سريع (للتجربة)":"حقيقي — زي ساعة الموبايل"} — اضغط للتبديل</button>
  <button id="mImport">⬆️ استورد ملف الأعضاء (JSON)</button>
  <input id="fMem" type="file" accept=".json,application/json" style="display:none">
  <div class="row"><button class="pri" id="mClose">يلا نكمل</button><button id="mReset">إعادة ضبط العالم</button></div>`;
  $("#panel").classList.add("on");
  const mm=$("#mMap");if(mm)mm.onclick=()=>{ $("#panel").classList.remove("on"); openMap(); };
  const mr=$("#mReq");if(mr)mr.onclick=()=>openReqPanel();
  const ma=$("#mAdd");if(ma)ma.onclick=()=>openAddMember();
  const mr2=$("#mReg");if(mr2)mr2.onclick=()=>openRegPanel();
  const mu=$("#mUsers");if(mu)mu.onclick=()=>openUsersPanel();
  const mmv=$("#mMove");if(mmv)mmv.onclick=()=>{ if(typeof openTransfersPanel==="function")openTransfersPanel(); };
  const mdu=$("#mDual");if(mdu)mdu.onclick=()=>{ if(typeof openDualPanel==="function")openDualPanel(); };
  const mld=$("#mLand");if(mld)mld.onclick=()=>{ if(typeof openSalePanel==="function")openSalePanel(); };
  const mj=$("#mJobs");if(mj)mj.onclick=()=>{ if(typeof openJobsAdmin==="function")openJobsAdmin(); };
  const mb=$("#mBasket");if(mb)mb.onclick=()=>{ if(typeof openBasket==="function")openBasket(); };
  const mn=$("#mNotif");if(mn)mn.onclick=()=>{ if(typeof openNotifs==="function")openNotifs(); };
  const mmt=$("#mMeet");if(mmt)mmt.onclick=()=>{ if(typeof openMeetings==="function")openMeetings(); };
  const man=$("#mAnns");if(man)man.onclick=()=>{ if(typeof openAnns==="function")openAnns(); };
  const mte=$("#mTeams");if(mte)mte.onclick=()=>{ if(typeof openTeams==="function")openTeams(); };
  const mho=$("#mHouse");if(mho)mho.onclick=()=>{ if(typeof openHousePanel==="function")openHousePanel(); };
  const mc=$("#mCloset");if(mc)mc.onclick=()=>{ if(typeof openCloset==="function")openCloset(); };
  const ms=$("#mSite");if(ms)ms.onclick=()=>{ $("#panel").classList.remove("on"); if(typeof openAdminSite==="function")openAdminSite(); };
  const mct=$("#mCity");if(mct)mct.onclick=()=>{ $("#panel").classList.remove("on"); if(typeof openCitySite==="function")openCitySite(); };
  $("#mLook").onclick=()=>{ $("#panel").classList.remove("on"); if(typeof openCustom==="function")openCustom(); };
  $("#mWho").onclick=()=>{ $("#panel").classList.remove("on"); logout(); };
  $("#mTime").onclick=()=>{STATE.dayMode=(STATE.dayMode==="fast")?"real":"fast";saveState();showMenu();toast(STATE.dayMode==="fast"?"الوقت بقى سريع للتجربة ⏩":"رجعنا للوقت الحقيقي ⏱️")};
  $("#mImport").onclick=()=>$("#fMem").click();
  $("#fMem").onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)importMembers(f)};
  $("#mClose").onclick=()=>$("#panel").classList.remove("on");
  $("#mReset").onclick=()=>{try{localStorage.removeItem(SAVE_KEY)}catch(e){}
    STATE.coins=5200;STATE.owned=[];STATE.builds={};player.x=0;player.z=26;
    plots.forEach(x=>scene.remove(x.group));plots.length=0;buildPlots();setBal();$("#panel").classList.remove("on");toast("تم إعادة الضبط")};
}
/* ---------- الحلقة ---------- */
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(0.05,clock.getDelta());
  if(typeof updateEat==="function")updateEat(dt);
  if(!CUSTOM_ON){movePlayer(dt);moveCar(dt)}
  const tt=clock.elapsedTime;
  figures.forEach(f=>{f.rotation.y=f.userData.base+Math.sin(tt*0.8+f.userData.sway)*0.05});
  walkers.forEach(w=>{const u=w.userData;
    if(u.hold>0){u.hold-=dt;
      u.legs[0].rotation.x*=0.85;u.legs[1].rotation.x*=0.85;
      u.arms[0].rotation.x*=0.85;u.arms[1].rotation.x*=0.85;
      w.rotation.y+=Math.sin(tt*0.7+u.phase)*0.0015;return}
    if(u.path&&u.path.length>1){
      const a=u.path[u.loop],b=u.path[(u.loop+1)%u.path.length];
      const dx=b.x-w.position.x,dz=b.z-w.position.z,dist=Math.hypot(dx,dz);
      if(dist<0.10){if(b.wait)u.hold=b.wait;u.loop=(u.loop+1)%u.path.length}
      else{
        const step=Math.min(dist,u.speed*dt);
        w.position.x+=dx/dist*step;w.position.z+=dz/dist*step;
        const want=Math.atan2(dx,dz);let dd=want-w.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));
        w.rotation.y+=dd*Math.min(1,dt*4);
      }
      u.phase+=dt*6.2;const sw=Math.sin(u.phase);
      u.legs[0].rotation.x=sw*0.5;u.legs[1].rotation.x=-sw*0.5;
      u.arms[0].rotation.x=-sw*0.42;u.arms[1].rotation.x=sw*0.42;
    }
  });
  if(typeof payWage==="function")payWage(dt);
  const _dd=(typeof districtAt==="function")?districtAt(player.x,player.z):null;
  if(_dd!==lastDistrict){lastDistrict=_dd;if(_dd)toast("وصلت حارة "+_dd.n+" — "+districtCount(_dd)+" عضو")}
  /* تنافر: الواقفين ميعدوش في بعض ولا في النافورة */
  for(let i=0;i<walkers.length;i++){
    const a=walkers[i];
    for(let j=i+1;j<walkers.length;j++){
      const b=walkers[j];
      let dx=b.position.x-a.position.x,dz=b.position.z-a.position.z;
      const d=Math.hypot(dx,dz);
      if(d>0.001&&d<0.95){
        const push=(0.95-d)*0.5;dx/=d;dz/=d;
        a.position.x-=dx*push;a.position.z-=dz*push;
        b.position.x+=dx*push;b.position.z+=dz*push;
      }
    }
  }
  /* اللاعب عنده جسم: الماشيين ميعدوش فيه ولا يخترقوه */
  walkers.forEach(w=>{
    const dx=w.position.x-player.x, dz=w.position.z-player.z;
    const dd=Math.hypot(dx,dz);
    if(dd>0.001&&dd<0.95){const k=(0.95-dd)/dd;w.position.x+=dx*k;w.position.z+=dz*k}
  });
  walkers.forEach(w=>{
    const d=Math.hypot(w.position.x,w.position.z);
    if(d<4.4&&d>0.01){const k=(4.4-d)*0.5/d;w.position.x+=w.position.x*k;w.position.z+=w.position.z*k}
  });
  doors.forEach(d=>{const nd=!carState.driving&&Math.hypot(player.x-d.x,player.z-d.z)<d.r;
    d.open+=((nd?1:0)-d.open)*Math.min(1,dt*4);d.pivot.rotation.y=d.base+d.open*1.45});
  updateBuilds();
  const fast=(typeof STATE!=="undefined"&&STATE.dayMode==="fast");
  const hour=fast?((clock.elapsedTime/DAY_PERIOD)*24)%24:nowHour();
  if(typeof updateDay==="function")updateDay(hour);
  if(typeof updateLamps==="function")updateLamps();
  if(typeof updateHud==="function")updateHud(hour);
  if(typeof updateBills==="function")updateBills();
  if(typeof updateHintBar==="function")updateHintBar();
  if(typeof updateNav==="function")updateNav();
  updateCamera(dt);updatePrompt();
  renderer.render(scene,camera);
  if(CUSTOM_ON&&typeof renderCustomPreview==="function")renderCustomPreview();
}
/* ---------- تشغيل ---------- */
(function start(){
  loadState();
  if(typeof initPeople==="function")initPeople();
  initScene();
  player.x=STATE.pos.x;player.z=STATE.pos.z;
  {const [sx,sz]=collide(player.x,player.z,0.6);player.x=sx;player.z=sz}
  const inside=(x,z)=>footprints.some(f=>x>f.x1&&x<f.x2&&z>f.z1&&z<f.z2);
  if(inside(player.x,player.z)||Math.hypot(player.x,player.z)>120){player.x=0;player.z=16}
  view=STATE.view||"fp";
  camera.fov=view==="fp"?84:64;camera.updateProjectionMatrix();
  if(typeof buildOfficeGates==="function")buildOfficeGates();
  if(typeof buildCabinets==="function")buildCabinets();
  if(typeof buildFoodProps==="function")buildFoodProps();
  if(typeof buildPinBeacon==="function")buildPinBeacon();
  snapCam();
  $("#btnView").classList.toggle("on",view==="over");
  setBal();
  if(typeof startWeather==="function")startWeather();
  if(typeof updateHud==="function")updateHud(nowHour());
  bindInput();
  updateCamera(1);
  animate();
  setTimeout(()=>{const l=$("#loading");l.style.transition="opacity .5s";l.style.opacity=0;setTimeout(()=>l.remove(),600)},450);
  if(typeof initLogin==="function")initLogin();
  addEventListener("beforeunload",saveState);
})();
/* ---------- الساعة والحرارة ---------- */
var hudT=0;
function updateHud(hour){
  const now=(typeof performance!=="undefined")?performance.now():Date.now();
  if(now-hudT<400)return;hudT=now;
  const h24=((hour%24)+24)%24;
  const hh=Math.floor(h24),mm=Math.floor((h24-hh)*60);
  const c=document.getElementById("hudClock");
  if(c){const t=(hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm;
    if(c.textContent!=="🕐 "+t)c.textContent="🕐 "+t}
  const tp=document.getElementById("hudTemp");
  if(tp){
    const fresh=(WX.t!=null&&WX.at>0&&(Date.now()-WX.at)<7200000);
    const v=fresh?WX.t:tempEstimate(hour);
    const s="🌡️ "+Math.round(v)+"°";
    if(tp.textContent!==s)tp.textContent=s;
  }
}
/* ---------- شريط تحت: اسم الحي وعدد أعضائه ---------- */
function updateHintBar(){
  const el=document.getElementById("hint");if(!el)return;
  let best=null,bd=1e9;
  const list=(typeof STAGE_DISTRICTS!=="undefined"&&STAGE_DISTRICTS)?STAGE_DISTRICTS:[];
  for(let i=0;i<list.length;i++){
    const d=list[i],dx=player.x-d.x,dz=player.z-d.z,dd=Math.sqrt(dx*dx+dz*dz);
    if(dd<bd){bd=dd;best=d}
  }
  let txt="اسحب على الشاشة للف والدوران • الجويستيك للمشي";
  if(typeof inHouse!=="undefined"&&inHouse){
    txt="جوّه بيت "+(inHouse.name||"الأسرة")+(inHouse.own?" (بيتك ⭐)":"")+" — اخروج من الباب";
  }else if(best&&bd<=22){
    const n=(typeof districtCount==="function")?districtCount(best):best.m;
    txt="حي "+best.n+" — "+n+" عضو";
  }
  if(el.textContent!==txt)el.textContent=txt;
}
