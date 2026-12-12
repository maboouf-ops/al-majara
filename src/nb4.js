/* ============ جولة 17: إنشاء حساب + مراجعة الإدارة + لوحة التحكم ============ */
(function(){
  const css=`
#signup{position:fixed;inset:0;display:none;place-items:center;background:radial-gradient(120% 80% at 50% 0%,#123,#050d18 70%);z-index:23;padding:1em;overflow:auto}
#signup.on{display:grid}
#signup .lb{background:#0f1d31;border:1px solid #ffffff22;border-radius:20px;padding:1.1em 1em;width:100%;max-width:400px;box-shadow:0 30px 60px -20px #000;margin:auto}
#signup h1{margin:0 0 .15em;font-size:1.1rem}
#signup .sub{font-size:.72rem;color:#9fb3cc;margin-bottom:.8em;line-height:1.6}
#signup input,#signup select{width:100%;font:inherit;font-size:.88rem;padding:.66em .75em;border-radius:12px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.45em}
#signup input:focus,#signup select:focus{outline:none;border-color:#d4a24a}
#signup .lbl{font-size:.66rem;font-weight:800;color:#9fb3cc;margin-top:.7em}
#signup .seg{display:flex;gap:.4em;margin-top:.3em}
#signup .seg button{flex:1;font:inherit;font-weight:800;font-size:.78rem;padding:.55em .3em;border-radius:11px;border:1px solid #ffffff22;background:#16263c;color:#eef5ff}
#signup .seg button.on{background:#d4a24a;color:#1b1405;border-color:#f4d79a}
#signup .go{width:100%;font:inherit;font-weight:800;font-size:.92rem;padding:.75em;border-radius:12px;border:1px solid #f4d79a;background:linear-gradient(140deg,#d4a24a,#b9871f);color:#1b1405;margin-top:.8em}
#signup .gh{width:100%;font:inherit;font-weight:700;font-size:.8rem;padding:.6em;border-radius:12px;border:1px solid #ffffff22;background:#16263c;color:#cfe0f2;margin-top:.45em}
#signup .msg{font-size:.76rem;font-weight:700;margin-top:.5em;min-height:1.1em;line-height:1.6}
#signup .msg.err{color:#ff9b9b}
#signup .msg.warn{color:#f4d79a}
#login .newbtn{width:100%;font:inherit;font-weight:800;font-size:.84rem;padding:.62em;border-radius:12px;border:1px solid #ffffff22;background:#1b3350;color:#d9e8f7;margin-top:.5em}
.panel .urow{display:block;text-align:right;font-size:.78rem;line-height:1.65;padding:.55em .7em;border-radius:12px;border:1px solid #ffffff1f;background:#101c2e;margin-top:.4em;width:100%}
.panel .urow b{color:#f4d79a}
.panel .chip2{display:inline-block;font-size:.68rem;font-weight:800;padding:.1em .5em;border-radius:999px;margin-inline-start:.35em}
.panel .ok2{background:#1d4a2f;color:#9fe3b4}
.panel .pend2{background:#4a3d1d;color:#f4d79a}
.panel .rej2{background:#4a1d1d;color:#ffb0b0}
.panel .ban2{background:#4a241d;color:#ffc0a8}
.panel .fl{font-size:.68rem;font-weight:800;color:#9fb3cc;margin-top:.55em}
.panel input,.panel select{width:100%;font:inherit;font-size:.84rem;padding:.55em .65em;border-radius:10px;border:1px solid #ffffff26;background:#16263c;color:#eef5ff;margin-top:.25em}
`;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
})();
const TYPES={mem:"عضو",par:"ولي أمر",lead:"قائد",owner:"مالك",adm:"مشرف عام",sec:"سكرتير",fin:"مالي",med:"ميديا"};
function typeName(t){return TYPES[t]||t||"عضو"}
function canManage(){const r=myRole();return r==="owner"||r==="adm"}
function userList(){return Array.isArray(STATE.users)?STATE.users:(STATE.users=allUsers().slice())}
function rowOfUser(u){const k=normUser(u);const l=userList();for(let i=0;i<l.length;i++)if(normUser(l[i].u)===k)return l[i];return null}
function userKey(u){return normUser((u&&typeof u==="object")?u.u:u)}
function balOf(u){
  const k=userKey(u),a=(STATE.accounts||{})[k];
  if(a&&typeof a.coins==="number")return a.coins;
  return (normUser(STATE.user)===k)?STATE.coins:5200;
}
function hasCarOf(u){
  return !!(typeof carOfUser==="function"?carOfUser(u):null);
}
function carNameOf(u){
  const c=(typeof carOfUser==="function")?carOfUser(u):null;
  return c?String(c.name||""):"";
}
function arNum(n,one,two,many,single){
  if(n===1)return one;
  if(n===2)return two;
  if(n>=3&&n<=10)return n+" "+many;
  return n+" "+single;
}
function banLeftText(ms){
  if(ms<=0)return "خلص";
  const m=Math.ceil(ms/60000);
  if(m<60)return arNum(m,"دقيقة","دقيقتين","دقائق","دقيقة");
  const h=Math.floor(m/60),mm=m%60;
  if(h<24)return arNum(h,"ساعة","ساعتين","ساعات","ساعة")+(mm?" و"+arNum(mm,"دقيقة","دقيقتين","دقائق","دقيقة"):"");
  const d=Math.floor(h/24),hh=h%24;
  return arNum(d,"يوم","يومين","أيام","يوم")+(hh?" و"+arNum(hh,"ساعة","ساعتين","ساعات","ساعة"):"");
}
function statusOf(u){
  const s=String(u.st||"ok");
  if(s==="pend")return {t:"بانتظار الموافقة",c:"pend2"};
  if(s==="rej")return {t:"مرفوض",c:"rej2"};
  if(s==="ban"){
    const left=Number(u.banTo||0)-Date.now();
    if(left>0)return {t:"محظور — باقي "+banLeftText(left),c:"ban2"};
    return {t:"مفعّل",c:"ok2"};
  }
  return {t:"مفعّل",c:"ok2"};
}
function clearExpiredBans(){
  let ch=false;
  userList().forEach(u=>{
    if(u&&u.st==="ban"&&Number(u.banTo||0)<=Date.now()){u.st="ok";u.banTo=0;ch=true}
  });
  if(ch)saveState();
  return ch;
}
function refreshWorldAfterUsers(){
  if(typeof applyUsers==="function")applyUsers(STATE.users);
  if(typeof initCars==="function")initCars();
  if(typeof buildDistricts==="function")buildDistricts();
  if(typeof buildStaff==="function")buildStaff();
  if(typeof refreshPlazaNames==="function")refreshPlazaNames();
  if(typeof markOwn==="function")markOwn();
  if(typeof buildPinBeacon==="function")buildPinBeacon();
  saveState();
}
/* ---------- الجنس = شكل الشخصية من غير اختيار ---------- */
function applySexLook(){
  const u=(typeof myUser==="function")?myUser():null;
  if(!u||typeof myLook!=="function")return;
  STATE.looks=STATE.looks||{};
  const k=lookKey();
  if(STATE.looks[k])return;
  const L=defaultLook();
  L.sex=(String(u.sex||"m")==="f")?"f":"m";
  L.name=(typeof shortName==="function")?shortName(u.full||u.u||""):(u.full||u.u||"");
  if(L.sex==="f"){L.style="khimar";L.acc="bag";L.top=1;L.scarf=0}
  STATE.looks[k]=L;
  saveState();
  if(typeof refreshPlayerLook==="function")refreshPlayerLook();
}
/* ---------- فورم إنشاء حساب ---------- */
function stageOptions(){
  const out=STAGE_DISTRICTS.map(d=>d.n);
  out.push("أولياء الأمور");
  return out;
}
function buildSignup(){
  if(document.getElementById("signup"))return;
  const d=document.createElement("div");d.id="signup";
  let opts=stageOptions().map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join("");
  d.innerHTML=`<div class="lb">
    <h1>حساب جديد</h1>
    <div class="sub">املا البيانات وابعت الطلب. الإدارة بتراجعه، والحساب بيفتح بعد الموافقة.</div>
    <input id="sgFull" placeholder="الاسم الكامل" autocomplete="name">
    <input id="sgUser" placeholder="اسم الدخول (حروف إنجليزي وأرقام)" autocapitalize="none" spellcheck="false">
    <input id="sgPw" type="password" placeholder="كلمة المرور (٤ حروف على الأقل)" autocomplete="new-password">
    <div class="lbl">النوع</div>
    <div class="seg" id="sgType"><button data-t="mem" class="on">عضو</button><button data-t="par">ولي أمر</button><button data-t="lead">قائد</button></div>
    <div class="lbl">المرحلة</div>
    <select id="sgStage">${opts}</select>
    <div class="lbl">الجنس</div>
    <div class="seg" id="sgSex"><button data-s="m" class="on">ذكر</button><button data-s="f">أنثى</button></div>
    <div class="msg" id="sgMsg"></div>
    <button class="go" id="sgGo">ابعت الطلب للإدارة</button>
    <button class="gh" id="sgBack">رجوع للدخول</button>
  </div>`;
  document.body.appendChild(d);
  const T=d.querySelector("#sgType"),S=d.querySelector("#sgSex"),stage=d.querySelector("#sgStage");
  T.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    T.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
    if(b.dataset.t==="par")stage.value="أولياء الأمور";
    stage.disabled=(b.dataset.t==="par");
  });
  S.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    S.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
  });
  d.querySelector("#sgBack").onclick=()=>closeSignup();
  d.querySelector("#sgGo").onclick=()=>submitSignup();
}
function sgMsg(t,cls){const m=document.getElementById("sgMsg");if(m){m.textContent=t||"";m.className="msg "+(cls||"")}}
function openSignup(){
  buildSignup();
  const el=document.getElementById("signup");if(!el)return;
  const l=document.getElementById("login");if(l)l.classList.add("off");
  el.classList.add("on");
  sgMsg("");
  const u=document.getElementById("sgUser");if(u)u.value="";
  const f=document.getElementById("sgFull");if(f)f.value="";
  const p=document.getElementById("sgPw");if(p)p.value="";
}
function closeSignup(){
  const el=document.getElementById("signup");if(el)el.classList.remove("on");
  const l=document.getElementById("login");if(l)l.classList.remove("off");
}
function submitSignup(){
  const full=(document.getElementById("sgFull").value||"").trim();
  const un=normUser(document.getElementById("sgUser").value);
  const pw=String(document.getElementById("sgPw").value||"");
  const tEl=document.querySelector("#sgType button.on");
  const sEl=document.querySelector("#sgSex button.on");
  const t=tEl?tEl.dataset.t:"mem";
  const sex=sEl?sEl.dataset.s:"m";
  let g=document.getElementById("sgStage").value||"";
  if(t==="par")g="أولياء الأمور";
  if(full.length<3){sgMsg("اكتب الاسم الكامل (٣ حروف على الأقل)","err");return}
  if(!/^[a-z0-9_.]{3,20}$/.test(un)){sgMsg("اسم الدخول: حروف إنجليزي وأرقام بس، من ٣ لـ ٢٠","err");return}
  if(pw.length<4){sgMsg("كلمة المرور ٤ حروف على الأقل","err");return}
  if(t!=="par"&&stageOptions().indexOf(g)<0){sgMsg("اختار المرحلة","err");return}
  const list=userList();
  for(let i=0;i<list.length;i++){
    if(normUser(list[i].u)===un){
      const s=String(list[i].st||"ok");
      sgMsg(s==="rej"?"الاسم ده مستخدم في حساب مرفوض — كلّم الإدارة":"اسم الدخول محجوز — جرّب اسم تاني","err");return;
    }
  }
  const row={id:"u"+String(Date.now()).slice(-9),u:un,pw:pw,full:full,t:t,r:typeName(t),g:g,sex:sex,
    em:"",cc:0,ph:"",nid:"",bd:"",ad:"",ed:"",sc:"",tl:"",pic:"",st:"pend",rj:"",reg:Date.now(),by:"self",vis:""};
  list.push(row);
  STATE.users=list;
  saveState();
  closeSignup();
  const lg=document.getElementById("login");if(lg)lg.classList.remove("off");
  loginMsg("طلبك اتبعت للإدارة — تقدر تدخل بعد الموافقة عليه","warn");
  if(typeof toast==="function")toast("طلب التسجيل اتبعت — استنى موافقة الإدارة");
}
function pendingRegCount(){
  return userList().filter(u=>u&&String(u.st||"")==="pend").length;
}
/* ---------- مراجعة طلبات التسجيل ---------- */
function openRegPanel(){
  if(!canManage()){toast("اللوحة دي للإدارة بس");return}
  const box=$("#panelBox");
  const draw=()=>{
    const pend=userList().filter(u=>u&&String(u.st||"")==="pend");
    let h=`<h2>طلبات التسجيل (${pend.length})</h2>`;
    h+=pend.length?`<p>راجع الطلب ووافق أو ارفض. الموافقة بتفعّل الحساب فورًا.</p>`:`<p>مفيش طلبات جديدة دلوقتي.</p>`;
    pend.forEach((u,i)=>{
      h+=`<div class="urow"><b>${esc(u.full||"")}</b> <span style="opacity:.7">@${esc(u.u||"")}</span><br>
        ${typeName(u.t)} • ${esc(u.g||"")} • ${u.sex==="f"?"أنثى":"ذكر"}<br>
        <span style="opacity:.6;font-size:.92em">طلب في ${new Date(Number(u.reg||Date.now())).toLocaleDateString("ar-EG")}</span>
        <div class="row" style="margin-top:.35em"><button class="pri" data-ok="${i}">✔ موافقة</button><button data-no="${i}">✖ رفض</button></div></div>`;
    });
    h+=`<button id="rgClose">اقفل</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-ok]").forEach(b=>b.onclick=()=>{
      const u=pend[+b.dataset.ok];if(!u)return;
      u.st="ok";u.rj="";u.okAt=Date.now();
      refreshWorldAfterUsers();
      toast("تم تفعيل حساب "+shortName(u.full||u.u));
      draw();
    });
    box.querySelectorAll("button[data-no]").forEach(b=>b.onclick=()=>{
      const u=pend[+b.dataset.no];if(!u)return;
      u.st="rej";u.rj="مرفوض من الإدارة";u.rjAt=Date.now();
      saveState();
      toast("تم رفض الطلب");
      draw();
    });
    $("#rgClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}
/* ---------- لوحة التحكم ---------- */
function openUsersPanel(){
  if(!canManage()){toast("اللوحة دي للإدارة بس");return}
  clearExpiredBans();
  const box=$("#panelBox");
  const list=userList();
  const rows=list.map((u,i)=>({u:u,i:i}));
  rows.sort((a,b)=>{
    const w=x=>(String(x.u.st||"ok")==="pend"?0:(String(x.u.st||"ok")==="ban"?1:2));
    const d=w(a)-w(b);
    return d||String(a.u.full||"").localeCompare(String(b.u.full||""),"ar");
  });
  let h=`<h2>لوحة التحكم — ${list.length} حساب</h2><p>اضغط على أي حد تعدّل بياناته، تحظره بمدة، أو تحذفه.</p>`;
  rows.forEach(r=>{
    const u=r.u,stt=statusOf(u);
    h+=`<button class="urow" data-u="${r.i}">
      <b>${esc(u.full||u.u||"")}</b><span class="chip2 ${stt.c}">${stt.t}</span><br>
      <span style="opacity:.75">@${esc(u.u||"")} • ${typeName(u.t)} • ${esc(u.g||"")}</span><br>
      <span style="opacity:.75">${balOf(u).toLocaleString("en-US")} ك.م • عربية: ${hasCarOf(u)?("✔ "+esc(carNameOf(u))):"—"}</span>
    </button>`;
  });
  h+=`<button id="usClose">اقفل</button>`;
  box.innerHTML=h;
  box.querySelectorAll("button[data-u]").forEach(b=>b.onclick=()=>openUserDetail(+b.dataset.u));
  $("#usClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function openUserDetail(idx){
  const list=userList(),u=list[idx];
  if(!u){openUsersPanel();return}
  const box=$("#panelBox");
  const me=normUser(STATE.user)===normUser(u.u);
  const stt=statusOf(u);
  const stageSel=stageOptions().map(n=>`<option value="${esc(n)}" ${String(u.g||"")===n?"selected":""}>${esc(n)}</option>`).join("");
  const typeSel=Object.keys(TYPES).filter(k=>["mem","par","lead","owner","adm","sec","fin","med"].indexOf(k)>=0)
    .map(k=>`<option value="${k}" ${String(u.t||"mem")===k?"selected":""}>${TYPES[k]}</option>`).join("");
  let h=`<h2>${esc(u.full||u.u||"")}<span class="chip2 ${stt.c}">${stt.t}</span></h2>
  <p style="font-size:.76rem;line-height:1.8;opacity:.85">@${esc(u.u||"")} • ${typeName(u.t)} • ${esc(u.g||"")} • ${u.sex==="f"?"أنثى":"ذكر"}<br>
  الرصيد: <b>${balOf(u).toLocaleString("en-US")} ك.م</b> • عربية: <b>${hasCarOf(u)?("✔ "+esc(carNameOf(u))):"—"}</b><br>
  ${u.reg?("مسجل في "+new Date(Number(u.reg)).toLocaleDateString("ar-EG")):""}</p>
  <div class="fl">الاسم</div><input id="edFull" value="${esc(u.full||"")}">
  <div class="fl">اسم الدخول</div><input id="edUser" value="${esc(u.u||"")}" autocapitalize="none">
  <div class="fl">كلمة مرور جديدة (سيبها فاضية لو مش عايز تغيّرها)</div><input id="edPw" placeholder="••••">
  <div class="fl">النوع</div><select id="edType">${typeSel}</select>
  <div class="fl">المرحلة</div><select id="edStage">${stageSel}</select>
  <div class="fl">الرصيد (ك.م)</div><input id="edBal" type="number" inputmode="numeric" value="${balOf(u)}">
  <button class="pri" id="edSave">حفظ التعديل</button>
  <div class="fl">الحظر بمدة (بيتلغي لوحده)</div>
  <div class="row"><button data-ban="3600000">ساعة</button><button data-ban="86400000">يوم</button><button data-ban="604800000">أسبوع</button></div>
  <div class="row"><input id="edDays" type="number" inputmode="numeric" placeholder="مدة مخصصة بالأيام" style="flex:1"><button id="edBanCustom" style="width:auto">احظر</button></div>
  ${String(u.st||"")==="ban"?`<button id="edUnban">فك الحظر دلوقتي</button>`:""}
  <button id="edDel" style="border-color:#ff9b9b55;color:#ffb0b0">حذف الحساب نهائيًا</button>
  <button id="edBack">رجوع للقايمة</button>`;
  box.innerHTML=h;
  $("#edSave").onclick=()=>{
    const nf=(document.getElementById("edFull").value||"").trim();
    const nu=normUser(document.getElementById("edUser").value);
    const np=String(document.getElementById("edPw").value||"");
    const nt=document.getElementById("edType").value;
    const ng=document.getElementById("edStage").value;
    const nb=parseInt(document.getElementById("edBal").value,10);
    if(nf.length<2){toast("الاسم قصير");return}
    if(!/^[a-z0-9_.]{3,20}$/.test(nu)){toast("اسم الدخول مش صالح");return}
    for(let i=0;i<list.length;i++){
      if(i!==idx&&normUser(list[i].u)===nu){toast("اسم الدخول مستخدم بالفعل");return}
    }
    const oldKey=normUser(u.u);
    u.full=nf;u.u=nu;u.t=nt;u.r=typeName(nt);u.g=ng;
    if(np.length>=4)u.pw=np;
    if(!isNaN(nb)&&nb>=0){
      STATE.accounts=STATE.accounts||{};
      const acc=STATE.accounts[oldKey]||{coins:5200,owned:[],builds:{},inv:{},job:null,car:null};
      acc.coins=nb;
      if(oldKey!==nu){STATE.accounts[nu]=acc;delete STATE.accounts[oldKey]}
      else STATE.accounts[oldKey]=acc;
      if(me)STATE.coins=nb;
    }
    refreshWorldAfterUsers();
    if(typeof setBal==="function")setBal();
    toast("اتحفظت بيانات "+shortName(nf));
    openUsersPanel();
  };
  box.querySelectorAll("button[data-ban]").forEach(b=>b.onclick=()=>doBan(idx,parseInt(b.dataset.ban,10)));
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
    const k=normUser(u.u);
    list.splice(idx,1);
    if(STATE.accounts&&STATE.accounts[k])delete STATE.accounts[k];
    if(STATE.looks&&STATE.looks[k])delete STATE.looks[k];
    refreshWorldAfterUsers();
    toast("اتحذف الحساب");
    openUsersPanel();
  };
  $("#edBack").onclick=()=>openUsersPanel();
  $("#panel").classList.add("on");
}
function doBan(idx,ms){
  const list=userList(),u=list[idx];
  if(!u)return;
  if(normUser(STATE.user)===normUser(u.u)){toast("مش هتحظر حسابك وانت داخل بيه");return}
  if(!(ms>0)){toast("مدة غير صالحة");return}
  u.st="ban";u.banTo=Date.now()+ms;
  refreshWorldAfterUsers();
  toast("اتحظر "+shortName(u.full||u.u)+" — "+banLeftText(ms));
  openUserDetail(idx);
}
/* ---------- زرار حساب جديد في شاشة الدخول ---------- */
(function(){
  const go=document.getElementById("lgo");
  if(!go||document.getElementById("lnew"))return;
  const b=document.createElement("button");
  b.id="lnew";b.className="newbtn";b.textContent="حساب جديد — سجّل وابعت طلب للإدارة";
  b.onclick=()=>openSignup();
  go.parentNode.insertBefore(b,go.nextSibling);
})();
