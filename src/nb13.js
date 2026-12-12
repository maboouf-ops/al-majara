/* ============ جولة 16: بوابة المقرات + الإذن + الخريطة + إضافة أعضاء ============ */
function isOwnerType(t){return t==="owner"||t==="adm"}
function iAmAdmin(){const r=myRole();return r==="owner"||r==="adm"}
function officeBy(id){for(let i=0;i<OFFICES.length;i++)if(OFFICES[i].id===id)return OFFICES[i];return null}
function officeInside(o){
  if(!o)return false;
  return Math.abs(player.x-o.x)<6.5&&Math.abs(player.z-o.z)<5.5;
}
/* ---------- بوابة كل مقر ---------- */
const officeGates=[];
function buildOfficeGates(){
  officeGates.length=0;
  OFFICES.forEach(o=>{
    const d=o.door;if(!d)return;
    let col;
    if(d.ox!==0)col={x1:d.x-0.35,x2:d.x+0.35,z1:d.z-1.9,z2:d.z+1.9};
    else col={x1:d.x-1.9,x2:d.x+1.9,z1:d.z-0.35,z2:d.z+0.35};
    col.gate=true;col.off=false;
    colliders.push(col);
    officeGates.push({o:o,col:col});
  });
}
function officeAllowed(o){
  if(!o)return false;
  if(iAmAdmin())return true;
  const p=STATE.officePass;
  return !!(p&&p.id===o.id&&normUser(p.u)===normUser(STATE.user)&&STATE.user);
}
function updateGates(){
  for(let i=0;i<officeGates.length;i++){
    const g=officeGates[i];
    g.col.off=officeAllowed(g.o);
  }
}
function officeAtDoor(){
  let best=null,bd=1e9;
  for(let i=0;i<OFFICES.length;i++){
    const o=OFFICES[i];if(!o.door)continue;
    const d=Math.hypot(player.x-o.door.x,player.z-o.door.z);
    if(d<5.0&&d<bd){bd=d;best=o}
  }
  return best;
}
function requestPass(o){
  const me=normUser(STATE.user);
  if(!me){toast("لازم تدخل بحساب عشان تطلب إذن");return}
  STATE.officeReqs=STATE.officeReqs||{};
  const arr=STATE.officeReqs[o.id]=STATE.officeReqs[o.id]||[];
  if(!arr.filter(r=>normUser(r.u)===me).length){
    const u=myUser();
    arr.push({u:STATE.user,n:(u?u.full:"عضو"),at:new Date().toISOString()});
  }
  saveState();
  toast("طلب إذن دخول "+o.name+" اتبعت — الإدارة لما توافق تقدر تدخل");
}
function approvePass(o,req){
  STATE.officeApproved=STATE.officeApproved||{};
  const arr=STATE.officeApproved[o.id]=STATE.officeApproved[o.id]||[];
  const k=normUser(req.u);
  if(arr.indexOf(k)<0)arr.push(k);
  STATE.officeReqs=STATE.officeReqs||{};
  STATE.officeReqs[o.id]=(STATE.officeReqs[o.id]||[]).filter(r=>normUser(r.u)!==k);
  saveState();
  toast("اتوافق لـ "+shortName(req.n)+" — يقدر يدخل "+o.name);
}
function grantPass(o){
  const me=normUser(STATE.user);
  if(!me)return;
  STATE.officePass={id:o.id,u:STATE.user};
  saveState();
  toast("ادخل "+o.name+" — الإذن شغال لحد ما تخرج");
}
function checkPassExit(){
  const p=STATE.officePass;
  if(!p)return;
  const o=officeBy(p.id);if(!o)return;
  if(officeInside(o))return;
  if(Math.hypot(player.x-o.door.x,player.z-o.door.z)<7)return;
  STATE.officePass=null;
  const arr=(STATE.officeApproved||{})[o.id]||[];
  const k=normUser(p.u),i=arr.indexOf(k);
  if(i>=0)arr.splice(i,1);
  saveState();
  toast("خرجت من "+o.name+" — الإذن اتلغى، لو رجعت محتاج إذن جديد");
}
function officePrompt(){
  const o=officeAtDoor();
  if(!o)return null;
  if(iAmAdmin())return {label:"ادخل "+o.name+" — انت من الإدارة",icon:"🏛️",act:()=>toast(o.name+" مفتوح ليك من غير إذن")};
  if(officeAllowed(o))return {label:"ادخل "+o.name+" — الإذن معاك",icon:"✅",act:()=>toast("انت جوه "+o.name+" — الإذن شغال")};
  const appr=((STATE.officeApproved||{})[o.id]||[]).indexOf(normUser(STATE.user))>=0;
  if(appr)return {label:"ادخل "+o.name+" — الإدارة وافقت",icon:"✅",act:()=>grantPass(o)};
  const reqs=(STATE.officeReqs||{})[o.id]||[];
  if(reqs.filter(r=>normUser(r.u)===normUser(STATE.user)).length)
    return {label:"طلبك مستني موافقة الإدارة ("+o.name+")",icon:"⏳",act:()=>toast("طلبك لسه مستني — الإدارة لما توافق تقدر تدخل")};
  return {label:"اطلب إذن دخول "+o.name,icon:"✋",act:()=>requestPass(o)};
}
function officeInsideAt(){
  for(let i=0;i<OFFICES.length;i++)if(officeInside(OFFICES[i]))return OFFICES[i];
  return null;
}
function officeTalkPrompt(){
  const o=officeInsideAt();
  if(!o)return null;
  if(!iAmAdmin()&&!officeAllowed(o))return null;
  return {label:"اتكلم مع "+o.name,icon:"💬",act:()=>openOfficeTalk(o)};
}
/* ---------- الكلام جوه المقر ---------- */
function openOfficeTalk(o){
  const box=$("#panelBox");
  const msgs=(STATE.officeTalk||{})[o.id]||[];
  const staff=(STATE.staff||[]).filter(s=>s&&s.n).slice(0,6).map(s=>shortName(s.n)).join(" • ");
  box.innerHTML=`<h2>كلام مع ${esc(o.name)}</h2>
  <p>الموجودين: ${esc(staff||"—")}</p>
  <div style="max-height:34vh;overflow:auto;background:#0b1524;border-radius:12px;padding:.6em;margin:.4em 0">
    ${msgs.length?msgs.map(m=>`<div style="font-size:.76rem;line-height:1.7;border-bottom:1px solid #ffffff12;padding:.3em 0"><b style="color:#f4d79a">${esc(m.n)}</b>: ${esc(m.t)}</div>`).join(""):`<div style="font-size:.74rem;color:#8fa6c0">مفيش رسايل لسه — اكتب أول رسالة.</div>`}
  </div>
  <textarea id="oTxt" rows="2" style="width:100%;font:inherit;font-size:.8rem;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;padding:.5em"></textarea>
  <div class="row"><button class="pri" id="oSend">ابعت</button><button id="oClose">اقفل</button></div>`;
  $("#panel").classList.add("on");
  $("#oClose").onclick=()=>$("#panel").classList.remove("on");
  $("#oSend").onclick=()=>{
    const t=String($("#oTxt").value||"").trim();
    if(!t)return;
    const u=myUser();
    STATE.officeTalk=STATE.officeTalk||{};
    const arr=STATE.officeTalk[o.id]=STATE.officeTalk[o.id]||[];
    arr.push({n:(u?shortName(u.full):"عضو"),t:t,at:new Date().toISOString()});
    saveState();toast("رسالتك وصلت للإدارة");openOfficeTalk(o);
  };
}
/* ---------- لوحة طلبات الدخول (للإدارة) ---------- */
function pendingReqCount(){
  let n=0;
  const r=STATE.officeReqs||{};
  for(const k in r)n+=(r[k]||[]).length;
  return n;
}
function openReqPanel(){
  const box=$("#panelBox");
  const r=STATE.officeReqs||{};
  let h=`<h2>طلبات دخول المقرات</h2>`;
  let any=false;
  OFFICES.forEach(o=>{
    const arr=r[o.id]||[];
    if(!arr.length)return;any=true;
    h+=`<div style="margin:.5em 0"><div style="font-size:.74rem;font-weight:800;color:#f4d79a;margin-bottom:.3em">${esc(o.name)}</div>`;
    arr.forEach((q,i)=>{h+=`<button data-ap="${o.id}|${i}">✔ موافقة: ${esc(q.n)}</button>`});
    h+=`</div>`;
  });
  if(!any)h+=`<p>مفيش طلبات مستنية دلوقتي.</p>`;
  const talk=STATE.officeTalk||{};
  const tkeys=Object.keys(talk).filter(k=>(talk[k]||[]).length);
  if(tkeys.length){
    h+=`<div style="margin-top:.6em"><div style="font-size:.74rem;font-weight:800;color:#f4d79a">رسايل من جوه المقرات</div>`;
    tkeys.forEach(k=>{const o=officeBy(k);h+=`<div style="font-size:.7rem;color:#cfe0f2;margin-top:.3em">${esc(o?o.name:k)}: `+talk[k].slice(-3).map(m=>esc(m.n)+": "+esc(m.t)).join(" | ")+`</div>`});
    h+=`</div>`;
  }
  h+=`<button id="rqClose">اقفل</button>`;
  box.innerHTML=h;$("#panel").classList.add("on");
  box.querySelectorAll("button[data-ap]").forEach(b=>b.onclick=()=>{
    const [id,i]=b.dataset.ap.split("|");
    const o=officeBy(id),q=((STATE.officeReqs||{})[id]||[])[+i];
    if(o&&q)approvePass(o,q);
    openReqPanel();
  });
  $("#rqClose").onclick=()=>$("#panel").classList.remove("on");
}
/* ---------- الإدارة تضيف أعضاء / أولياء أمور / قادة ---------- */
function openAddMember(){
  if(!iAmAdmin()){toast("الإضافة للإدارة بس");return}
  const box=$("#panelBox");
  const stages=STAGE_DISTRICTS.map(d=>d.n);
  box.innerHTML=`<h2>إضافة عضو</h2>
  <p>الحساب بيتضاف بالصلاحيات والمرحلة، ويقدر يدخل العالم بنفس اسم المستخدم وكلمة المرور.</p>
  <input id="amName" placeholder="الاسم الكامل" style="width:100%;font:inherit;font-size:.84rem;padding:.6em;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.4em">
  <input id="amUser" placeholder="اسم المستخدم (إنجليزي)" style="width:100%;font:inherit;font-size:.84rem;padding:.6em;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.4em">
  <input id="amPw" placeholder="كلمة المرور" value="1234" style="width:100%;font:inherit;font-size:.84rem;padding:.6em;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.4em">
  <div style="font-size:.7rem;color:#9fb3cc;margin-top:.6em">النوع</div>
  <div style="display:flex;gap:.4em;margin-top:.3em" id="amType">
    <button class="pri" data-t="mem" style="flex:1">عضو</button>
    <button data-t="par" style="flex:1">ولي أمر</button>
    <button data-t="lead" style="flex:1">قائد مرحلة</button>
  </div>
  <div style="font-size:.7rem;color:#9fb3cc;margin-top:.6em">المرحلة</div>
  <select id="amStage" style="width:100%;font:inherit;font-size:.84rem;padding:.55em;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.3em">
    ${stages.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join("")}
  </select>
  <div class="row"><button class="pri" id="amSave">أضف</button><button id="amClose">إلغاء</button></div>`;
  $("#panel").classList.add("on");
  let t="mem";
  box.querySelectorAll("#amType button").forEach(b=>b.onclick=()=>{
    t=b.dataset.t;
    box.querySelectorAll("#amType button").forEach(x=>{x.className=x.dataset.t===t?"pri":""});
  });
  $("#amClose").onclick=()=>$("#panel").classList.remove("on");
  $("#amSave").onclick=()=>{
    const nm=String($("#amName").value||"").trim();
    const un=String($("#amUser").value||"").trim().toLowerCase();
    const pw=String($("#amPw").value||"1234");
    const st=String($("#amStage").value||"");
    if(!nm||!un){toast("اكتب الاسم واسم المستخدم");return}
    if((allUsers()||[]).filter(u=>normUser(u.u)===un).length){toast("اسم المستخدم موجود بالفعل");return}
    const row={id:"u"+Date.now(),u:un,pw:pw,full:nm,t:t,r:(t==="lead"?"قائد مرحلة":(t==="par"?"ولي أمر":"عضو")),
      g:(t==="par"?"أولياء الأمور":st),st:"ok",by:"إضافة من العالم"};
    STATE.users=(Array.isArray(STATE.users)&&STATE.users.length?STATE.users.slice():BAKED_USERS.slice());
    STATE.users.push(row);
    STATE.dataSrc=STATE.dataSrc||"baked";
    applyUsers(STATE.users);
    saveState();buildDistricts();buildStaff();
    $("#panel").classList.remove("on");
    toast("اتضاف "+shortName(nm)+" — يقدر يدخل بـ "+un);
  };
}
/* ---------- خريطة العالم ---------- */
const MAP_R=215;
function worldToMap(x,z,w,h,s){return {x:w/2+x*s,y:h/2+z*s}}
function openMap(){
  const el=document.getElementById("map");
  if(!el)return;
  el.classList.add("on");
  const cv=document.getElementById("mapCv");
  const size=Math.min(innerWidth-34,392);
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.width=size+"px";cv.style.height=size+"px";
  cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);
  drawMap();
  const go=document.getElementById("mapGo");
  if(go)go.onclick=()=>{
    if(!STATE.pin){toast("دوس على الخريطة تحط علامة الأول");return}
    STATE.nav={x:STATE.pin.x,z:STATE.pin.z};
    saveState();buildPinBeacon();
    el.classList.remove("on");
    toast("العلمة اتحددت — امشي ناحية السهم");
  };
  const cl=document.getElementById("mapClose");
  if(cl)cl.onclick=()=>el.classList.remove("on");
  const clr=document.getElementById("mapClear");
  if(clr)clr.onclick=()=>{STATE.pin=null;STATE.nav=null;saveState();buildPinBeacon();drawMap();toast("العلمة اتشالت")};
}
function drawMap(){
  const cv=document.getElementById("mapCv");if(!cv)return;
  const g=cv.getContext("2d");
  const W=cv.width,H=cv.height;
  const s=Math.min(W,H)/(MAP_R*2.05);
  const P=(x,z)=>({x:W/2+x*s,y:H/2+z*s});
  g.clearRect(0,0,W,H);
  g.fillStyle="#0d1a2b";g.fillRect(0,0,W,H);
  /* الأرض */
  g.beginPath();g.arc(W/2,H/2,60*s,0,Math.PI*2);g.fillStyle="#3c5a3a";g.fill();
  g.beginPath();g.arc(W/2,H/2,52*s,0,Math.PI*2);g.fillStyle="#4b6b44";g.fill();
  /* الساحة */
  g.beginPath();g.arc(W/2,H/2,19*s,0,Math.PI*2);g.fillStyle="#8d8264";g.fill();
  /* الحارات */
  STAGE_DISTRICTS.forEach(d=>{
    const p=P(d.x,d.z);
    g.beginPath();g.arc(p.x,p.y,11*s,0,Math.PI*2);
    g.fillStyle="#"+new THREE.Color(d.c).getHexString();g.globalAlpha=.85;g.fill();g.globalAlpha=1;
    g.fillStyle="#eef5ff";g.font="700 "+Math.round(9*s*1.6)+"px Tahoma";g.textAlign="center";g.textBaseline="middle";
    g.fillText(d.n,p.x,p.y+11*s+Math.round(9*s*1.2));
  });
  /* المقرات */
  OFFICES.forEach(o=>{
    const p=P(o.x,o.z);
    g.fillStyle="#1b2c46";g.strokeStyle="#9fc0ff";g.lineWidth=Math.max(1,2*s);
    const w=13*s,h=11*s;g.fillRect(p.x-w/2,p.y-h/2,w,h);g.strokeRect(p.x-w/2,p.y-h/2,w,h);
    g.fillStyle="#cfe0f2";g.font="700 "+Math.round(9*s*1.5)+"px Tahoma";g.textAlign="center";
    g.fillText(o.name,p.x,p.y);
  });
  /* المتاجر */
  PLACES.forEach(o=>{
    if(!o.x&&!o.z)return;
    const p=P(o.x,o.z);
    g.fillStyle="#d4a24a";g.fillRect(p.x-4*s,p.y-4*s,8*s,8*s);
  });
  /* العلامة */
  if(STATE.pin){
    const p=P(STATE.pin.x,STATE.pin.z);
    g.fillStyle="#e8553f";g.beginPath();g.arc(p.x,p.y,5*s,0,Math.PI*2);g.fill();
    g.strokeStyle="#fff";g.lineWidth=Math.max(1,1.5*s);g.stroke();
    const fs=Math.round(10*s*1.5);
    g.font="700 "+fs+"px Tahoma";g.textAlign="center";g.textBaseline="middle";
    const tw=g.measureText("علامتك").width;
    g.fillStyle="#c0392b";g.fillRect(p.x-tw/2-4,p.y-16*s-fs/2,tw+8,fs+6);
    g.fillStyle="#fff";g.fillText("علامتك",p.x,p.y-16*s);
  }
  /* انت */
  const pp=P(player.x,player.z);
  g.save();g.translate(pp.x,pp.y);g.rotate(-player.yaw+Math.PI);
  g.beginPath();g.moveTo(0,-8*s);g.lineTo(6*s,7*s);g.lineTo(0,3.5*s);g.lineTo(-6*s,7*s);g.closePath();
  g.fillStyle="#ffe9a8";g.fill();g.strokeStyle="#1b2c46";g.lineWidth=Math.max(1,1.5*s);g.stroke();
  g.restore();
  /* خط للمكان المحدد */
  if(STATE.pin){
    const p=P(STATE.pin.x,STATE.pin.z);
    g.setLineDash([6*s,5*s]);g.strokeStyle="#e8553f";g.lineWidth=Math.max(1,1.6*s);
    g.beginPath();g.moveTo(pp.x,pp.y);g.lineTo(p.x,p.y);g.stroke();g.setLineDash([]);
  }
}
function bindMapTap(){
  const cv=document.getElementById("mapCv");if(!cv)return;
  const pick=e=>{
    const r=cv.getBoundingClientRect();
    const s=Math.min(cv.width,cv.height)/(MAP_R*2.05);
    const px=(e.clientX-r.left)*(cv.width/r.width), py=(e.clientY-r.top)*(cv.height/r.height);
    const x=(px-cv.width/2)/s, z=(py-cv.height/2)/s;
    STATE.pin={x:Math.round(x),z:Math.round(z)};
    saveState();drawMap();
    const info=document.getElementById("mapInfo");
    if(info)info.textContent="العلامة: "+Math.round(x)+" ، "+Math.round(z)+" — دوس روح ليها";
  };
  cv.addEventListener("click",pick);
}
let pinBeacon=null;
function buildPinBeacon(){
  if(pinBeacon){scene.remove(pinBeacon);pinBeacon=null}
  const p=STATE.pin;if(!p)return;
  const g=new THREE.Group();scene.add(g);pinBeacon=g;
  const y=groundH(p.x,p.z);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,4.2,6),mat(0xe8553f));
  pole.position.set(p.x,y+2.1,p.z);g.add(pole);
  const top=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,8),new THREE.MeshBasicMaterial({color:0xffe9a8}));
  top.position.set(p.x,y+4.3,p.z);g.add(top);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,20),new THREE.MeshBasicMaterial({color:0xe8553f,side:THREE.DoubleSide,transparent:true,opacity:.8}));
  ring.rotation.x=-Math.PI/2;ring.position.set(p.x,y+0.06,p.z);g.add(ring);
  const lb=labelSprite("علامتك","#fff","#c0392b",2.6);
  lb.position.set(p.x,y+5.0,p.z);g.add(lb);
}
function updateNav(){
  const el=document.getElementById("nav");
  if(!el)return;
  const n=STATE.nav;
  if(!n){if(el.style.display!=="none")el.style.display="none";return}
  const dx=n.x-player.x,dz=n.z-player.z,d=Math.hypot(dx,dz);
  if(d<4){
    STATE.nav=null;saveState();
    el.style.display="none";
    toast("وصلت للعلامة");
    return;
  }
  el.style.display="flex";
  const rel=Math.atan2(dx,dz)-yaw;
  const deg=rel*180/Math.PI;
  const ar=document.getElementById("navArrow");
  if(ar)ar.style.transform="rotate("+deg.toFixed(0)+"deg)";
  const tx=document.getElementById("navTxt");
  const t="🎯 "+Math.round(d)+" م";
  if(tx&&tx.textContent!==t)tx.textContent=t;
}
