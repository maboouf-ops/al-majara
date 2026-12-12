/* ============ جولة 19: نقل الأعضاء + الدور المزدوج + أراضي جديدة للبيع ============ */
const OFFICE_GROUP={adm:"قيادة عامة",sec:"السكرتارية",fin:"المالية",med:"الميديا"};
const DUTY_ROLES=[["mem","عضو"],["lead","قائد مرحلة"],["sec","سكرتير"],["fin","مالي"],["med","ميديا"],["adm","مشرف عام"],["owner","مالك"],["par","ولي أمر"]];
function trMap(){return STATE.tr||(STATE.tr={})}
function trOf(k){const m=trMap();k=normUser(k);return m[k]||(m[k]={})}
function stageNames(){return (typeof STAGE_DISTRICTS!=="undefined"?STAGE_DISTRICTS:[]).map(d=>d.n)}
function isScoutStage(g){return stageNames().indexOf(String(g||""))>=0}
function placeOptions(){
  const out=[];
  stageNames().forEach(n=>out.push({v:"d:"+n,lb:"حارة "+n}));
  Object.keys(OFFICE_GROUP).forEach(k=>out.push({v:"o:"+k,lb:"مقر "+OFFICE_GROUP[k]}));
  return out;
}
function placeLabel(v){
  if(!v)return "مكانه الأصلي";
  if(v.indexOf("d:")===0)return "حارة "+v.slice(2);
  if(v.indexOf("o:")===0)return "مقر "+(OFFICE_GROUP[v.slice(2)]||"");
  return v;
}
function distNameOf(x,z){
  const d=(typeof districtAt==="function")?districtAt(x,z):null;
  return d?("حارة "+d.n):"ساحة المجرة";
}
/* ---------- النقل بيتطبق على كل بناء للعالم ---------- */
var _applyUsers0=(typeof applyUsers==="function")?applyUsers:null;
if(_applyUsers0){
  applyUsers=function(rows){
    const list=Array.isArray(rows)?rows:[];
    const m=trMap();
    list.forEach(u=>{
      if(!u)return;
      const t=m[normUser(u.u)];
      if(!t)return;
      if(t.g)u.g=t.g;
      if(t.t)u.t=t.t;
      if(t.r)u.r=t.r;
    });
    _applyUsers0(rows);
    const mem=Array.isArray(STATE.members)?STATE.members:[];
    mem.forEach(mm=>{
      const t=m[normUser(mm.u)];
      if(!t||!t.place)return;
      if(t.place.indexOf("d:")===0)mm.hs=t.place.slice(2);
    });
    const extra=[];
    mem.forEach(mm=>{
      const t=m[normUser(mm.u)];
      if(!t||!t.place||t.place.indexOf("o:")!==0)return;
      const gname=OFFICE_GROUP[t.place.slice(2)];
      if(gname)extra.push({n:mm.n,g:gname,r:mm.r||"",t:mm.t||"mem",ph:mm.ph||"",u:mm.u||""});
    });
    if(extra.length)STATE.staff=(Array.isArray(STATE.staff)?STATE.staff:[]).concat(extra);
  };
}
/* ---------- مكان الشخص دلوقتي في العالم ---------- */
function liveWhereOf(key){
  key=normUser(key);
  if(!key)return null;
  if(normUser(STATE.user)===key&&typeof player!=="undefined"&&player){
    return {x:player.x,z:player.z,how:"معاك دلوقتي",place:distNameOf(player.x,player.z)};
  }
  const ds=(typeof STAGE_DISTRICTS!=="undefined")?STAGE_DISTRICTS:[];
  for(let i=0;i<ds.length;i++){
    const ws=ds[i].walkers||[];
    for(let j=0;j<ws.length;j++){
      const w=ws[j],p=w&&w.userData&&w.userData.person;
      if(p&&normUser(p.u)===key)return {x:w.position.x,z:w.position.z,how:"بيمشي في الحارة",place:"حارة "+ds[i].n};
    }
  }
  for(let i=0;i<houseDoors.length;i++){
    const hd=houseDoors[i];
    if(hd&&hd.u&&normUser(hd.u)===key)return {x:hd.x,z:hd.z,how:"قدام بيته",place:"حارة "+(hd.dn||"")};
  }
  const st=Array.isArray(STATE.staff)?STATE.staff:[];
  for(let i=0;i<st.length;i++){
    if(st[i]&&normUser(st[i].u)===key)return {x:null,z:null,how:"في مقر "+String(st[i].g||""),place:String(st[i].g||"")};
  }
  return null;
}
function liveText(key){
  const w=liveWhereOf(key);
  if(!w)return "مش لاقي مكانه في العالم";
  if(w.x==null)return w.how;
  const d=Math.round(Math.hypot(player.x-w.x,player.z-w.z));
  return w.place+" — "+w.how+" • يبعد عنك "+d+" متر";
}
function goToPerson(key){
  const w=liveWhereOf(key);
  if(!w||w.x==null){toast("مكانه مش على الأرض — شوف بياناته");return}
  STATE.pin={x:w.x,z:w.z};saveState();
  if(typeof buildPinBeacon==="function")buildPinBeacon();
  $("#panel").classList.remove("on");
  if(typeof openMap==="function")openMap();
  toast("علّمت مكانه على الخريطة — دوس «روح ليها»");
}
/* ---------- الدور المزدوج: الصلاحيات ---------- */
var _myRole0=(typeof myRole==="function")?myRole:null;
if(_myRole0){
  myRole=function(){
    const r=_myRole0();
    const t=trMap()[normUser(STATE.user)];
    if(t&&Array.isArray(t.duties)&&t.duties.length&&(r==="mem"||r==="par"||r==="guest")){
      for(let i=0;i<t.duties.length;i++)if(ROLE_NAMES[t.duties[i]])return t.duties[i];
    }
    return r;
  };
}
var _myTitle0=(typeof myTitle==="function")?myTitle:null;
if(_myTitle0){
  myTitle=function(){
    const u=(typeof myUser==="function")?myUser():null;
    if(!u)return "زائر";
    const t=trMap()[normUser(u.u)];
    const base=String(u.r||"")||((typeof roleName==="function")?roleName(myRole()):"");
    const parts=[];
    if(isScoutStage(u.g))parts.push("مرحلة "+String(u.g));
    parts.push(base);
    if(t&&Array.isArray(t.duties)&&t.duties.length){
      const dn=t.duties.map(k=>{const r=DUTY_ROLES.filter(x=>x[0]===k)[0];return r?r[1]:k});
      parts.push("مسؤول: "+dn.join(" و "));
    }
    return parts.filter(Boolean).join(" • ");
  };
}
function syncAdminUser(key){
  key=normUser(key);
  const u=(typeof rowOfUser==="function")?rowOfUser(key):null;
  if(!u)return;
  if(typeof ADMIN_STORE==="object"&&ADMIN_STORE&&Array.isArray(ADMIN_STORE.users)){
    ADMIN_STORE.users.forEach(r=>{
      if(!r||normUser(r.u)!==key)return;
      r.g=u.g;r.t=u.t;r.r=u.r;
      const t=trMap()[key];
      if(t&&Array.isArray(t.duties)&&t.duties.length)r.rs=t.duties.slice();else delete r.rs;
    });
    STATE.adminStore=ADMIN_STORE;
  }
  try{
    if(typeof admFrameEl!=="undefined"&&admFrameEl&&typeof admOpen!=="undefined"&&admOpen){
      const seed=document.getElementById("admSeed");
      if(seed&&typeof admSeedJson==="function")seed.textContent=admSeedJson();
      if(typeof admHtml==="function")admFrameEl.srcdoc=admHtml();
    }
  }catch(e){}
}
/* ---------- كارت العضو: كل حاجة مرة واحدة ---------- */
function openUserDetail(idx){
  const list=(typeof userList==="function")?userList():[];
  const u=list[idx];
  if(!u){(typeof openUsersPanel==="function")&&openUsersPanel();return}
  const box=$("#panelBox");
  const k=normUser(u.u),tr=trOf(k),me=normUser(STATE.user)===k;
  const stt=(typeof statusOf==="function")?statusOf(u):{t:"",c:""};
  const duties=Array.isArray(tr.duties)?tr.duties:[];
  const stageSel=stageNames().map(n=>`<option value="${esc(n)}" ${String(u.g||"")===n?"selected":""}>${esc(n)}</option>`).join("");
  const typeSel=DUTY_ROLES.map(o=>`<option value="${o[0]}" ${String(u.t||"mem")===o[0]?"selected":""}>${o[1]}</option>`).join("");
  const placeSel=placeOptions().map(o=>`<option value="${o.v}" ${String(tr.place||"")===o.v?"selected":""}>${esc(o.lb)}</option>`).join("");
  let h=`<h2>${esc(u.full||u.u||"")}<span class="chip2 ${stt.c}">${stt.t}</span></h2>
  <div class="urow" style="text-align:right">
    <b>المرحلة:</b> ${esc(String(u.g||"—"))} &nbsp;•&nbsp; <b>الدور:</b> ${esc(typeName(u.t))}<br>
    <b>المسؤوليات:</b> ${duties.length?esc(duties.map(x=>{const r=DUTY_ROLES.filter(y=>y[0]===x)[0];return r?r[1]:x}).join(" و ")):"مفيش"}<br>
    <b>مكانه دلوقتي:</b> ${esc(liveText(k))}
  </div>
  <p style="font-size:.74rem;line-height:1.85;opacity:.85">@${esc(u.u||"")} • ${u.sex==="f"?"أنثى":"ذكر"} • ${esc(String(u.ph||"—"))}<br>
  ${esc(String(u.em||"—"))} • ${esc(String(u.cc||""))}<br>
  الرقم القومي: ${esc(String(u.nid||"—"))} • الميلاد: ${esc(String(u.bd||"—"))}<br>
  العنوان: ${esc(String(u.ad||"—"))}<br>
  التعليم: ${esc(String(u.ed||"—"))} • الموهبة: ${esc(String(u.tl||"—"))}<br>
  التسجيل: ${esc(String(u.reg||"—"))} • الرصيد: <b>${(typeof balOf==="function"?balOf(u):0).toLocaleString("en-US")} ك.م</b><br>
  العربية: <b>${(typeof hasCarOf==="function"&&hasCarOf(u))?("✔ "+esc(carNameOf(u))):"—"}</b></p>
  <div class="fl">الاسم</div><input id="edFull" value="${esc(u.full||"")}">
  <div class="fl">اسم الدخول</div><input id="edUser" value="${esc(u.u||"")}" autocapitalize="none">
  <div class="fl">كلمة مرور جديدة (فاضية = مش هتتغير)</div><input id="edPw" placeholder="••••">
  <div class="fl">المرحلة</div><select id="edStage">${stageSel}</select>
  <div class="fl">الدور الأساسي (الصلاحيات)</div><select id="edType">${typeSel}</select>
  <div class="fl">مكانه في العالم</div><select id="edPlace"><option value="">مكانه الأصلي</option>${placeSel}</select>
  <div class="fl">الرصيد (ك.م)</div><input id="edBal" type="number" inputmode="numeric" value="${typeof balOf==="function"?balOf(u):0}">
  <button class="pri" id="edSave">حفظ التعديل</button>
  <div class="fl">مسؤوليات زيادة (يقدر يبقى في مرحلة ومسؤول في نفس الوقت)</div>
  <div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">`;
  DUTY_ROLES.filter(o=>["sec","fin","med","lead","adm"].indexOf(o[0])>=0).forEach(o=>{
    h+=`<button class="chip${duties.indexOf(o[0])>=0?" on":""}" data-duty="${o[0]}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${duties.indexOf(o[0])>=0?"#d4a24a":"#16263c"};color:${duties.indexOf(o[0])>=0?"#1b1405":"#eef5ff"}">${o[1]}</button>`;
  });
  h+=`</div>
  <button id="edDropDuty">شيل كل المسؤوليات (يرجع عضو في مرحلته)</button>
  <button id="edGo">روح لمكانه على الخريطة</button>
  <div class="fl">الحظر بمدة (بيتلغي لوحده)</div>
  <div class="row"><button data-ban="3600000">ساعة</button><button data-ban="86400000">يوم</button><button data-ban="604800000">أسبوع</button></div>
  <div class="row"><input id="edDays" type="number" inputmode="numeric" placeholder="مدة مخصصة بالأيام" style="flex:1"><button id="edBanCustom" style="width:auto">احظر</button></div>
  ${String(u.st||"")==="ban"?`<button id="edUnban">فك الحظر دلوقتي</button>`:""}
  <button id="edDel" style="border-color:#ff9b9b55;color:#ffb0b0">حذف الحساب نهائيًا</button>
  <button id="edBack">رجوع للقايمة</button>`;
  box.innerHTML=h;
  box.querySelectorAll("button[data-duty]").forEach(b=>b.onclick=()=>{
    const d=b.dataset.duty;
    let arr=Array.isArray(tr.duties)?tr.duties.slice():[];
    const i=arr.indexOf(d);
    if(i>=0)arr.splice(i,1);else arr.push(d);
    tr.duties=arr;
    if(arr.length&&!isScoutStage(u.g)){u.t=arr[0];u.r=typeName(arr[0])}
    saveState();syncAdminUser(k);
    if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
    toast(arr.length?("بقى مسؤول: "+arr.map(x=>{const r=DUTY_ROLES.filter(y=>y[0]===x)[0];return r?r[1]:x}).join(" و ")):"اتشالت المسؤولية");
    openUserDetail(idx);
  });
  $("#edSave").onclick=()=>{
    const nf=(document.getElementById("edFull").value||"").trim();
    const nu=normUser(document.getElementById("edUser").value);
    const np=String(document.getElementById("edPw").value||"");
    const nt=document.getElementById("edType").value;
    const ng=document.getElementById("edStage").value;
    const npl=document.getElementById("edPlace").value;
    const nb=parseInt(document.getElementById("edBal").value,10);
    if(nf.length<2){toast("الاسم قصير");return}
    if(!/^[a-z0-9_.]{3,20}$/.test(nu)){toast("اسم الدخول مش صالح");return}
    for(let i=0;i<list.length;i++)if(i!==idx&&normUser(list[i].u)===nu){toast("اسم الدخول مستخدم بالفعل");return}
    const oldKey=k;
    u.full=nf;u.u=nu;u.t=nt;u.r=typeName(nt);u.g=ng;
    if(np.length>=4)u.pw=np;
    const t2=trOf(nu);
    if(npl)t2.place=npl;else delete t2.place;
    if(ng)t2.g=ng;
    if(nt)t2.t=nt;
    if(!isNaN(nb)&&nb>=0){
      STATE.accounts=STATE.accounts||{};
      const acc=STATE.accounts[oldKey]||{coins:5200,owned:[],builds:{},inv:{},job:null,car:null};
      acc.coins=nb;
      if(oldKey!==nu){STATE.accounts[nu]=acc;delete STATE.accounts[oldKey]}
      else STATE.accounts[oldKey]=acc;
      if(me){STATE.coins=nb}
    }
    if(oldKey!==nu&&trMap()[oldKey]){trMap()[nu]=trMap()[oldKey];delete trMap()[oldKey]}
    saveState();
    if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
    if(typeof setBal==="function")setBal();
    syncAdminUser(nu);
    toast("اتحفظت بيانات "+shortName(nf));
    (typeof openUsersPanel==="function")&&openUsersPanel();
  };
  $("#edDropDuty").onclick=()=>{
    tr.duties=[];
    if(!isScoutStage(u.g)){u.t="mem";u.r="عضو"}
    saveState();syncAdminUser(k);
    if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
    toast("اتشالت المسؤوليات — رجع عضو في مرحلته");
    openUserDetail(idx);
  };
  $("#edGo").onclick=()=>goToPerson(k);
  box.querySelectorAll("button[data-ban]").forEach(b=>b.onclick=()=>{doBan(idx,parseInt(b.dataset.ban,10));});
  const bc=$("#edBanCustom");
  if(bc)bc.onclick=()=>{
    const d=parseFloat(document.getElementById("edDays").value||"0");
    if(!(d>0)){toast("اكتب عدد أيام صحيح");return}
    doBan(idx,Math.round(d*86400000));
  };
  const ub=$("#edUnban");
  if(ub)ub.onclick=()=>{u.st="ok";u.banTo=0;refreshWorldAfterUsers();toast("اتفك الحظر");openUserDetail(idx)};
  $("#edDel").onclick=()=>{
    if(me){toast("مش هتحذف حسابك وانت داخل بيه");return}
    if(!window.confirm("حذف "+String(u.full||u.u||"")+" نهائيًا؟ مش هيرجع تاني."))return;
    list.splice(idx,1);
    if(STATE.accounts&&STATE.accounts[k])delete STATE.accounts[k];
    if(STATE.looks&&STATE.looks[k])delete STATE.looks[k];
    if(trMap()[k])delete trMap()[k];
    if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
    toast("اتحذف الحساب");
    (typeof openUsersPanel==="function")&&openUsersPanel();
  };
  $("#edBack").onclick=()=>{(typeof openUsersPanel==="function")?openUsersPanel():$("#panel").classList.remove("on")};
  $("#panel").classList.add("on");
}
/* ---------- لوحة النقل ---------- */
function openTransfersPanel(){
  if(typeof canManage==="function"&&!canManage()){toast("اللوحة دي للإدارة بس");return}
  const box=$("#panelBox");
  const list=userList();
  let h=`<h2>نقل الأعضاء والقادة</h2><p style="font-size:.76rem;opacity:.85">اختار أي حد وانقله من مرحلة لمرحلة، من دور لدور، أو من مكان لمكان — التغيير بيظهر في العالم وفي الموقع القديم.</p>`;
  list.forEach((u,i)=>{
    const tr=trOf(u.u);
    h+=`<button class="urow" data-tr="${i}"><b>${esc(u.full||u.u||"")}</b><br>
      <span style="opacity:.78">${esc(String(u.g||"—"))} • ${typeName(u.t)} • ${esc(placeLabel(tr.place))}</span><br>
      <span style="opacity:.6">${esc(liveText(u.u))}</span></button>`;
  });
  if(!list.length)h+=`<p>مفيش حسابات.</p>`;
  h+=`<button id="trClose">اقفل</button>`;
  box.innerHTML=h;
  box.querySelectorAll("button[data-tr]").forEach(b=>b.onclick=()=>openTransferSheet(+b.dataset.tr));
  $("#trClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function openTransferSheet(idx){
  const list=userList(),u=list[idx];
  if(!u)return openTransfersPanel();
  const k=normUser(u.u),tr=trOf(k);
  const box=$("#panelBox");
  const cur={g:tr.g||u.g||"",t:tr.t||u.t||"mem",place:tr.place||""};
  const draw=()=>{
    let h=`<h2>نقل ${esc(u.full||u.u||"")}</h2>
    <div class="urow" style="text-align:right"><b>دلوقتي:</b> ${esc(String(u.g||"—"))} • ${typeName(u.t)} • ${esc(placeLabel(tr.place))}<br>
    <b>مكانه:</b> ${esc(liveText(k))}</div>
    <div class="fl">١) المرحلة</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">`;
    stageNames().forEach(n=>{
      h+=`<button data-tg="${esc(n)}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${cur.g===n?"#d4a24a":"#16263c"};color:${cur.g===n?"#1b1405":"#eef5ff"}">${esc(n)}</button>`;
    });
    h+=`</div>
    <div class="fl">٢) الدور / المسؤولية</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">`;
    DUTY_ROLES.forEach(o=>{
      h+=`<button data-tt="${o[0]}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${cur.t===o[0]?"#d4a24a":"#16263c"};color:${cur.t===o[0]?"#1b1405":"#eef5ff"}">${o[1]}</button>`;
    });
    h+=`</div>
    <div class="fl">٣) المكان (بيته أو مقره في العالم)</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">
    <button data-tp="" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${!cur.place?"#d4a24a":"#16263c"};color:${!cur.place?"#1b1405":"#eef5ff"}">مكانه الأصلي</button>`;
    placeOptions().forEach(o=>{
      h+=`<button data-tp="${o.v}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${cur.place===o.v?"#d4a24a":"#16263c"};color:${cur.place===o.v?"#1b1405":"#eef5ff"}">${esc(o.lb)}</button>`;
    });
    h+=`</div>
    <div class="urow" style="text-align:right;border-color:#d4a24a66"><b>هيتنقل لـ:</b> مرحلة ${esc(cur.g||"—")} • ${typeName(cur.t)} • ${esc(placeLabel(cur.place))}</div>
    <button class="pri" id="trDo">نفّذ النقل</button>
    <button id="trBack">رجوع للقايمة</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-tg]").forEach(b=>b.onclick=()=>{cur.g=b.dataset.tg;draw()});
    box.querySelectorAll("button[data-tt]").forEach(b=>b.onclick=()=>{cur.t=b.dataset.tt;draw()});
    box.querySelectorAll("button[data-tp]").forEach(b=>b.onclick=()=>{cur.place=b.dataset.tp;draw()});
    $("#trDo").onclick=()=>{
      const t2=trOf(k);
      t2.g=cur.g;t2.t=cur.t;t2.r=typeName(cur.t);
      if(cur.place)t2.place=cur.place;else delete t2.place;
      u.g=cur.g;u.t=cur.t;u.r=typeName(cur.t);
      saveState();syncAdminUser(k);
      if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
      toast("اتنقل: "+String(u.g||"")+" • "+placeLabel(cur.place));
      openTransfersPanel();
    };
    $("#trBack").onclick=()=>openTransfersPanel();
  };
  draw();
  $("#panel").classList.add("on");
}
/* ---------- لوحة الدور المزدوج ---------- */
function openDualPanel(){
  if(typeof canManage==="function"&&!canManage()){toast("اللوحة دي للإدارة بس");return}
  const box=$("#panelBox");
  const list=userList();
  const rows=[];
  list.forEach((u,i)=>{
    const tr=trOf(u.u);
    const duties=Array.isArray(tr.duties)?tr.duties:[];
    const stage=isScoutStage(u.g);
    const resp=(String(u.t||"mem")!=="mem")||duties.length>0;
    if(stage&&resp)rows.push({u,i,duties});
  });
  let h=`<h2>الدور المزدوج — مرحلة ومسؤولية</h2><p style="font-size:.76rem;opacity:.85">ناس في مرحلة ومسؤولين في نفس الوقت. المرحلة والمسؤولية ومكانهم في العالم كلهم قدامك مرة واحدة — تقدر تعدّل، تشيل المسؤولية، أو تغيّر الصلاحيات.</p>`;
  if(!rows.length)h+=`<p>مفيش حد عنده دور مزدوج دلوقتي. روّح للوحة النقل وحدّد مسؤولية لحد في مرحلة.</p>`;
  rows.forEach(r=>{
    const u=r.u,k=normUser(u.u);
    h+=`<div class="urow" style="text-align:right">
      <b>${esc(u.full||u.u||"")}</b><br>
      <span style="opacity:.8">مرحلة: <b>${esc(String(u.g||""))}</b> • مسؤولية: <b>${esc(typeName(u.t))}</b>${r.duties.length?(" + "+esc(r.duties.map(x=>{const q=DUTY_ROLES.filter(y=>y[0]===x)[0];return q?q[1]:x}).join(" و "))):""}</span><br>
      <span style="opacity:.8">${esc(String(u.ph||"—"))} • ${esc(String(u.ad||"—"))}</span><br>
      <span style="opacity:.62">مكانه: ${esc(liveText(k))}</span>
      <div class="row" style="margin-top:.35em">
        <button data-du="${r.i}">تعديل</button>
        <button data-dd="${r.i}">شيل المسؤولية</button>
        <button data-dg="${r.i}">روح له</button>
      </div></div>`;
  });
  h+=`<button id="duClose">اقفل</button>`;
  box.innerHTML=h;
  box.querySelectorAll("button[data-du]").forEach(b=>b.onclick=()=>openUserDetail(+b.dataset.du));
  box.querySelectorAll("button[data-dg]").forEach(b=>b.onclick=()=>goToPerson(userList()[+b.dataset.dg].u));
  box.querySelectorAll("button[data-dd]").forEach(b=>b.onclick=()=>{
    const u=userList()[+b.dataset.dd];if(!u)return;
    const tr=trOf(u.u);
    tr.duties=[];
    if(isScoutStage(u.g)){u.t="mem";u.r="عضو"}
    saveState();syncAdminUser(u.u);
    if(typeof refreshWorldAfterUsers==="function")refreshWorldAfterUsers();
    toast("اتشالت مسؤولية "+shortName(u.full||u.u));
    openDualPanel();
  });
  $("#duClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- أراضي جديدة للبيع ---------- */
const SALE_GROUPS=[];
const SALE_SIZE=[{n:"صغيرة",side:9,price:1200},{n:"متوسطة",side:12,price:1800},{n:"كبيرة",side:15,price:2600}];
const SALE_SPOTS=[[48.2,19.5],[20.3,47.9],[-19.5,48.2],[-47.9,20.3],[-48.2,-19.5],[-20.3,-47.9],[19.5,-48.2],[47.9,-20.3]];
function salePlots(){return STATE.salePlots||(STATE.salePlots=[])}
function saleLabel(text,fg,bg,w){
  const c=document.createElement('canvas');c.width=512;c.height=150;
  const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(8,22,496,106,28);g.fill()}
  let fs=62;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  while(g.measureText(text).width>460&&fs>26){fs-=3;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle=fg||"#fff";g.fillText(text,256,76);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  sp.scale.set(w||3.6,(w||3.6)*(150/512),1);return sp;
}
function buildSalePlots(){
  while(SALE_GROUPS.length){const g=SALE_GROUPS.pop();if(g&&g.parent)g.parent.remove(g)}
  const arr=salePlots();
  arr.forEach(sp=>{
    const S={...(SALE_SIZE[sp.size]||SALE_SIZE[0]),side:sp.side||SALE_SIZE[sp.size]?.side||9};
    const g=new THREE.Group();scene.add(g);SALE_GROUPS.push(g);
    const owned=STATE.owned.indexOf(sp.id)>=0;const sold=owned||Object.values(STATE.accounts||{}).some(a=>a.owned?.includes(sp.id));
    const y=groundH(sp.x,sp.z);
    const pad=new THREE.Mesh(new THREE.BoxGeometry(S.side,0.18,S.side),mat(owned?0x6fae7a:0xd7c9a6));
    pad.position.set(sp.x,y+0.09,sp.z);g.add(pad);
    const border=new THREE.Mesh(new THREE.BoxGeometry(S.side+0.4,0.1,S.side+0.4),mat(owned?0x3f7d5b:0xb3a486));
    border.position.set(sp.x,y+0.04,sp.z);g.add(border);
    const hf=S.side/2-0.4;
    [[-hf,-hf],[hf,-hf],[-hf,hf],[hf,hf]].forEach(([dx,dz])=>{
      const p=new THREE.Mesh(new THREE.BoxGeometry(0.3,1.5,0.3),mat(owned?0x3f7d5b:0x8a7a5c));
      p.position.set(sp.x+dx,y+0.75,sp.z+dz);g.add(p);
    });
    if(owned&&plotBuild(sp.id))makeBuild(g,sp.id,sp.x,sp.z);
    const lb=owned?"أرضك ✅":sold?"أرض مباعة":("أرض للبيع "+Number(sp.price||S.price)+" ك.م");
    const s=saleLabel(lb,owned?"#d9f5e0":"#f4d79a",owned?"#1d4a2f":"#2a1f08",3.6);
    s.position.set(sp.x,y+2.6,sp.z);g.add(s);
    plots.push({i:sp.id,x:sp.x,z:sp.z,owned,sprite:s,group:g,price:Number(sp.price||S.price),sold,sale:true,side:S.side});
  });
}
function buyAnyPlot(p){
  const price=Number(p&&p.price)||PLOT_PRICE;
  if(STATE.coins<price){toast("الكوين مش كفاية — محتاج "+price+" ك.م");return}
  STATE.coins-=price;STATE.owned.push(p.i);setBal();saveState();
  plots.forEach(x=>{if(x.group&&x.group.parent)x.group.parent.remove(x.group)});plots.length=0;buildPlots();
  toast("مبروك! الأرض بقت بتاعتك 🌱");
}
function openSalePanel(){
  if(typeof canManage==="function"&&!canManage()){toast("اللوحة دي للإدارة بس");return}
  const box=$("#panelBox");
  let pick=0,size=0,price=null;
  const draw=()=>{
    const arr=salePlots();
    let h=`<h2>أراضي جديدة للبيع</h2><p style="font-size:.76rem;opacity:.85">ضيف أرض على الخريطة وفي العالم، حدّد مكانها وحجمها وسعرها — أي حد يقدر يشتريها وتبقى بيته.</p>
    <div class="fl">١) المكان</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">
      <button data-sp="-1" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${pick===-1?"#d4a24a":"#16263c"};color:${pick===-1?"#1b1405":"#eef5ff"}">قدامك دلوقتي</button>`;
    SALE_SPOTS.forEach((s,i)=>{
      h+=`<button data-sp="${i}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${pick===i?"#d4a24a":"#16263c"};color:${pick===i?"#1b1405":"#eef5ff"}">مكان ${i+1}</button>`;
    });
    h+=`</div>
    <div class="fl">٢) الحجم</div><div class="chips" style="display:flex;flex-wrap:wrap;gap:.3em">`;
    SALE_SIZE.forEach((s,i)=>{
      h+=`<button data-ss="${i}" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:${size===i?"#d4a24a":"#16263c"};color:${size===i?"#1b1405":"#eef5ff"}">${s.n} (${s.side}م)</button>`;
    });
    h+=`</div>
    <div class="fl">٣) السعر (ك.م)</div><input id="spPrice" type="number" inputmode="numeric" value="${price==null?SALE_SIZE[size].price:price}">
    <button class="pri" id="spAdd">أضف الأرض للسوق</button>
    <div class="fl">الأراضي المضافة (${arr.length})</div>`;
    arr.forEach((sp,i)=>{
      const owned=STATE.owned.indexOf(sp.id)>=0;
      h+=`<div class="urow" style="text-align:right"><b>أرض ${i+1}</b> — ${SALE_SIZE[Math.max(0,Math.min(2,sp.size|0))].n} • ${Number(sp.price)} ك.م<br>
      <span style="opacity:.7">مكان ${Math.round(sp.x)} , ${Math.round(sp.z)} • ${owned?"اتشترت ✅":"متاحة"}</span>
      <div class="row" style="margin-top:.3em"><button data-sdel="${i}">شيلها من السوق</button></div></div>`;
    });
    h+=`<button id="spClose">اقفل</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-sp]").forEach(b=>b.onclick=()=>{pick=+b.dataset.sp;price=null;draw()});
    box.querySelectorAll("button[data-ss]").forEach(b=>b.onclick=()=>{size=+b.dataset.ss;price=null;draw()});
    $("#spAdd").onclick=()=>{
      const pv=parseInt(document.getElementById("spPrice").value,10);
      const pr=(!isNaN(pv)&&pv>0)?pv:SALE_SIZE[size].price;
      let x,z;
      if(pick<0){x=player.x;z=player.z}
      else{const s=SALE_SPOTS[pick];x=s[0];z=s[1]}
      const arr2=salePlots();
      arr2.push({id:900+arr2.length+((Date.now()%97)|0),x:x,z:z,size:size,price:pr});
      saveState();
      plots.forEach(q=>{if(q.group&&q.group.parent)q.group.parent.remove(q.group)});plots.length=0;buildPlots();
      toast("اتضافت أرض للبيع بـ"+pr+" ك.م");
      price=null;draw();
    };
    box.querySelectorAll("button[data-sdel]").forEach(b=>b.onclick=()=>{
      const i=+b.dataset.sdel;
      const arr2=salePlots();
      if(!arr2[i])return;
      if(STATE.owned.indexOf(arr2[i].id)>=0){toast("الأرض دي اتشترت — مش هتتشال");return}
      arr2.splice(i,1);saveState();
      plots.forEach(q=>{if(q.group&&q.group.parent)q.group.parent.remove(q.group)});plots.length=0;buildPlots();
      toast("اتشالت من السوق");draw();
    });
    $("#spClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();
  $("#panel").classList.add("on");
}

(function(){
  const st=document.createElement("style");
  st.textContent=".panel .chips{display:flex;flex-wrap:wrap;gap:.32em;margin-top:.15em}"
   +".panel .chips button{width:auto;flex:0 0 auto;font-size:.72rem;font-weight:800;padding:.42em .72em;border-radius:999px;margin-top:0}";
  document.head.appendChild(st);
})();

/* أراضي الإدارة على الخريطة */
function drawExtraMap(g,P,s){
  const arr=salePlots();
  if(!arr.length)return;
  const FS=Math.max(9,Math.round(390*0.019));
  arr.forEach(sp=>{
    const p=P(sp.x,sp.z);
    const S=SALE_SIZE[Math.max(0,Math.min(2,sp.size|0))]||SALE_SIZE[0];
    const w=Math.max(3,S.side*s);
    const owned=STATE.owned.indexOf(sp.id)>=0;
    g.fillStyle=owned?"rgba(111,174,122,.92)":"rgba(232,193,100,.92)";
    g.fillRect(p.x-w/2,p.y-w/2,w,w);
    g.strokeStyle=owned?"#2f7d5b":"#a37c1e";g.lineWidth=Math.max(1,1.3*s);
    g.strokeRect(p.x-w/2,p.y-w/2,w,w);
    if(typeof mapView!=="undefined"&&mapView&&mapView.zoom>=1.5){
      g.font="700 "+FS+"px Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
      g.lineWidth=Math.max(2.4,FS*0.34);g.strokeStyle="rgba(5,12,22,.9)";
      const txt=owned?"أرضك":"أرض للبيع";
      g.strokeText(txt,p.x,p.y-w/2-FS*0.85);
      g.fillStyle=owned?"#d9f5e0":"#ffe9a8";g.fillText(txt,p.x,p.y-w/2-FS*0.85);
    }
  });
}
