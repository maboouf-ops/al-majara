/* ============ عالم المجرة: البداية من جديد ============ */
/* ---------- أماكن جديدة ---------- */
PLACES.push({id:"ware",name:"مخزن الأدوات",x:38,z:-18,w:11,d:9,wall:0x6a7280,accent:0x454c58});
PLACES.push({id:"fun",name:"ملاهي المجرة",x:-40,z:-18,w:12,d:10,wall:0x8a4a6a,accent:0x5e2f48});
PLACES.push({id:"camp",name:"معسكر المجرة",x:-40,z:20,w:11,d:9,wall:0x5a6a3a,accent:0x3c4a26});
const EXTRA_ACT={x:40,z:20};
/* ---------- أدوات مساعدة ---------- */
function isGuest(){return !normUser(STATE.user)}
function guestBlock(){return isGuest()}
function meKey(){return normUser(STATE.user)}
function nowMs(){return Date.now()}
function notifMap(){return STATE.notifs||(STATE.notifs={})}
function notify(key,obj){
  key=normUser(key);if(!key)return;
  const m=notifMap();const a=m[key]||(m[key]=[]);
  a.unshift({t:obj.title||"تنبيه",b:obj.body||"",link:obj.link||"",kind:obj.kind||"info",at:nowMs()});
  if(a.length>40)a.length=40;
  saveState();
  if(key===meKey()&&typeof toast==="function")toast("🔔 "+String(obj.title||"تنبيه"));
}
function myNotifs(){const m=notifMap();return m[meKey()]||[]}
function openNotifs(){
  const box=$("#panelBox");const list=myNotifs();
  let h='<h2>الإشعارات ('+list.length+')</h2>';
  if(!list.length)h+='<p>مفيش إشعارات جديدة.</p>';
  list.forEach((n,i)=>{
    h+='<div class="urow" style="text-align:right"><b>'+esc(n.t)+'</b> <span style="opacity:.55;font-size:.9em">'+new Date(n.at).toLocaleString("ar-EG")+'</span><br>'
      +esc(n.b||"")+(n.link?('<br><span style="opacity:.8;word-break:break-all">'+esc(n.link)+'</span>'):'')+'</div>';
  });
  h+='<button id="ntClose">اقفل</button>';
  box.innerHTML=h;
  $("#ntClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function notifBadge(){
  const b=document.getElementById("ntBadge");if(!b)return;
  const n=myNotifs().length;
  b.textContent=n>9?"9+":String(n);
  b.style.display=n?"flex":"none";
}
/* ---------- المنتجات والسلة ---------- */
const DEF_PRODUCTS=[
  {id:"h_s",name:"بيت جاهز صغير",price:2600,section:"house",size:0},
  {id:"h_m",name:"بيت جاهز متوسط",price:4200,section:"house",size:1},
  {id:"h_l",name:"بيت جاهز كبير",price:6000,section:"house",size:2},
  {id:"c_pick",name:"عربية بيك أب",price:3200,section:"car",car:"pick"},
  {id:"c_suv",name:"عربية SUV",price:5200,section:"car",car:"suv"},
  {id:"c_mini",name:"عربية ميني",price:2400,section:"car",car:"mini"},
  {id:"i_tee",name:"تيشيرت المجرة",price:250,section:"item"},
  {id:"i_cap",name:"كاب المجرة",price:180,section:"item"},
  {id:"i_bag",name:"شنطة كشفية",price:400,section:"item"},
  {id:"i_flag",name:"علم المجرة",price:300,section:"item"},
  {id:"i_lamp",name:"مصباح مخيم",price:220,section:"item"},
  {id:"i_tent",name:"خيمة كشفية",price:900,section:"item"},
  {id:"i_rope",name:"حبل كشفي",price:120,section:"item"},
  {id:"i_staff",name:"عصا كشفية",price:90,section:"item"}
];
function products(){return STATE.products||(STATE.products=DEF_PRODUCTS.map(p=>Object.assign({},p)))}
function sectionName(s){return s==="house"?"بيوت":(s==="car"?"عربيات":"أدوات ومعدات")}
function openBasket(){
  if(isGuest()){toast("سجّل حساب الأول عشان السلة");return}
  const box=$("#panelBox");const P=products();
  let h='<h2>سلتك — اشتري بكوين مجراوي</h2><p style="font-size:.75rem;opacity:.85">رصيدك: <b>'+STATE.coins.toLocaleString("en-US")+' ك.م</b>. السلة فيها أقسام: بيوت، عربيات، وأدوات. أي حاجة تشتريها بتظهر في العالم على طول.</p>';
  ["house","car","item"].forEach(sec=>{
    const list=P.filter(p=>p.section===sec);
    if(!list.length)return;
    h+='<div class="fl">'+sectionName(sec)+'</div>';
    list.forEach(p=>{
      h+='<div class="urow" style="text-align:right"><b>'+esc(p.name)+'</b> — '+Number(p.price).toLocaleString("en-US")+' ك.م'
        +'<div class="row" style="margin-top:.3em"><button class="pri" data-buy="'+esc(p.id)+'">اشتري</button></div></div>';
    });
  });
  h+='<button id="bkClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-buy]").forEach(b=>b.onclick=()=>buyProduct(b.dataset.buy));
  $("#bkClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function freeSpotNear(x,z){
  for(let k=0;k<24;k++){
    const a=(k*137.5)*Math.PI/180,r=26+k*3.2;
    const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
    if(Math.hypot(px,pz)>54)continue;
    return {x:Math.round(px),z:Math.round(pz)};
  }
  return {x:Math.round(x),z:Math.round(z)};
}
function buyProduct(id){
  const p=products().filter(x=>x.id===id)[0];
  if(!p)return;
  const price=Number(p.price)||0;
  if(STATE.coins<price){toast("الكوين مش كفاية — محتاج "+price+" ك.م");return}
  STATE.coins-=price;setBal();
  if(p.section==="car"){
    const m=(typeof CAR_MODELS!=="undefined")?CAR_MODELS.filter(c=>c.id===p.car)[0]:null;
    STATE.car={id:p.car,name:(m?m.name:p.name),color:(m?m.color:0xc2453f)};
    STATE.cars=STATE.cars||{};STATE.cars[meKey()]=STATE.car;
    if(typeof applyCar==="function")applyCar("house");
    if(typeof buildMemberCars==="function")buildMemberCars();
    toast("اشتريت "+p.name+" — واقفة قدام بيتك");
  }else if(p.section==="house"){
    deliverHouse(p.size|0,p.name);
    toast("اشتريت "+p.name+" — بنيناها في حارتك");
  }else{
    STATE.inv=STATE.inv||{};STATE.inv[p.id]=(STATE.inv[p.id]||0)+1;
    toast("اشتريت "+p.name+" — في خزانتك");
  }
  saveState();openBasket();
}
function myDistrict(){
  const u=myUser();if(!u)return STAGE_DISTRICTS[0];
  const g=String(u.g||"");
  for(let i=0;i<STAGE_DISTRICTS.length;i++)if(STAGE_DISTRICTS[i].n===g)return STAGE_DISTRICTS[i];
  return STAGE_DISTRICTS[0];
}
function deliverHouse(sizeIdx,name){
  const d=myDistrict();
  const sp=freeSpotNear(d.x,d.z);
  const arr=salePlots();
  const id=700+arr.length+((nowMs()%53)|0);
  arr.push({id:id,x:sp.x,z:sp.z,size:sizeIdx|0,price:0,mine:true,auto:true});
  if(STATE.owned.indexOf(id)<0)STATE.owned.push(id);
  STATE.builds=STATE.builds||{};STATE.builds[id]={size:sizeIdx|0,t0:nowMs()-20000};
  STATE.house=STATE.house||{};
  const h=STATE.house[meKey()]||(STATE.house[meKey()]={});
  h.plot=id;h.mode="ready";h.size=sizeIdx|0;h.name=name||h.name||"بيتي";
  STATE.housePlot=STATE.housePlot||{};STATE.housePlot[meKey()]=id;
  plots.forEach(q=>{if(q.group&&q.group.parent)q.group.parent.remove(q.group)});plots.length=0;buildPlots();
  saveState();
}
/* ---------- المخزن ومسؤول المخزن ---------- */
function isStorekeeper(){
  const u=myUser();if(!u)return false;
  if(String(u.t||"")==="wh")return true;
  return (typeof canManage==="function")&&canManage();
}
function openWarehouse(){
  if(!isStorekeeper()){toast("المخزن لمسؤول المخزن والإدارة بس");return}
  const box=$("#panelBox");const P=products();
  let h='<h2>مخزن الأدوات</h2><p style="font-size:.75rem;opacity:.85">أي حاجة تضيفها هنا بتظهر في سلة كل الأعضاء على طول. وتقدر تحذف أي حاجة.</p>';
  ["house","car","item"].forEach(sec=>{
    const list=P.filter(p=>p.section===sec);
    h+='<div class="fl">'+sectionName(sec)+' ('+list.length+')</div>';
    list.forEach(p=>{
      h+='<div class="urow" style="text-align:right"><b>'+esc(p.name)+'</b> — '+Number(p.price).toLocaleString("en-US")+' ك.م'
        +'<div class="row" style="margin-top:.3em"><button data-del="'+esc(p.id)+'">احذف</button></div></div>';
    });
  });
  h+='<div class="fl">إضافة حاجة جديدة</div>'
   +'<input id="wpName" placeholder="اسم الحاجة">'
   +'<select id="wpSec"><option value="item">أدوات ومعدات</option><option value="house">بيت جاهز</option><option value="car">عربية</option></select>'
   +'<input id="wpPrice" type="number" inputmode="numeric" placeholder="السعر بالكوين">'
   +'<button class="pri" id="wpAdd">ضيف للمخزن والسلة</button>'
   +'<button id="whClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-del]").forEach(b=>b.onclick=()=>{
    const arr=products();const i=arr.findIndex(x=>x.id===b.dataset.del);
    if(i>=0){arr.splice(i,1);saveState();toast("اتشالت من المخزن");openWarehouse()}
  });
  $("#wpAdd").onclick=()=>{
    const nm=(document.getElementById("wpName").value||"").trim();
    const pr=parseInt(document.getElementById("wpPrice").value,10);
    const sec=document.getElementById("wpSec").value;
    if(nm.length<2){toast("اكتب اسم الحاجة");return}
    if(!(pr>0)){toast("اكتب سعر صحيح");return}
    products().push({id:"x_"+nowMs().toString(36),name:nm,price:pr,section:sec,size:sec==="house"?1:undefined,car:sec==="car"?"suv":undefined});
    saveState();toast("اتضافت: "+nm);openWarehouse();
  };
  $("#whClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- الشغل: تقديم ومراجعة ---------- */
function jobReqs(){return STATE.jobReqs||(STATE.jobReqs=[])}
function applyJob(placeName){
  if(isGuest()){toast("سجّل حساب الأول");return}
  const k=meKey();
  if((STATE.jobs||{})[k]){toast("انت شغال بالفعل في "+STATE.jobs[k].place);return}
  if(jobReqs().some(r=>r.key===k&&r.st==="pend")){toast("طلبك تحت المراجعة");return}
  jobReqs().push({key:k,name:String((myUser()||{}).full||k),place:placeName,at:nowMs(),st:"pend"});
  saveState();
  userList().forEach(u=>{if(isAdminType(u.t))notify(u.u,{title:"طلب شغل جديد",body:String((myUser()||{}).full||k)+" قدّم على شغل في "+placeName+" — راجعه من لوحة الشغل.",kind:"job"})});
  toast("طلبك اتبعت للإدارة — استنى المقابلة");
}
function openJobsAdmin(){
  if(typeof canManage==="function"&&!canManage()){toast("اللوحة دي للإدارة بس");return}
  const box=$("#panelBox");const R=jobReqs();
  let h='<h2>طلبات الشغل — المقابلة</h2>';
  if(!R.length)h+='<p>مفيش طلبات شغل جديدة.</p>';
  R.forEach((r,i)=>{
    h+='<div class="urow" style="text-align:right"><b>'+esc(r.name)+'</b> — '+esc(r.place)+' <span style="opacity:.6">'+new Date(r.at).toLocaleString("ar-EG")+'</span><br>'
      +'<span style="opacity:.7">'+(r.st==="pend"?"بانتظار المقابلة":(r.st==="ok"?"اتقبل":"اترفض"))+'</span>'
      +(r.st==="pend"?('<div class="row" style="margin-top:.3em"><button class="pri" data-ok="'+i+'">قبله</button><button data-no="'+i+'">ارفضه</button></div>'):'')+'</div>';
  });
  h+='<button id="jaClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-ok]").forEach(b=>b.onclick=()=>{
    const r=R[+b.dataset.ok];if(!r)return;
    r.st="ok";
    STATE.jobs=STATE.jobs||{};
    STATE.jobs[r.key]={place:r.place,title:"موظف "+r.place,wage:30,t:0};
    if(r.key===meKey())STATE.job={id:"custom",title:"موظف "+r.place,place:r.place,wage:30,t:0};
    notify(r.key,{title:"اتقبلت في الشغل",body:"بقيت موظف في "+r.place+" — مرتبك 30 ك.م كل دقيقة.",kind:"job"});
    saveState();toast("اتقبل "+shortName(r.name));openJobsAdmin();
  });
  box.querySelectorAll("button[data-no]").forEach(b=>b.onclick=()=>{
    const r=R[+b.dataset.no];if(!r)return;
    r.st="rej";
    notify(r.key,{title:"طلب الشغل اترفض",body:"مقابلة "+r.place+" مش ناجحة — جرّب مكان تاني.",kind:"job"});
    saveState();openJobsAdmin();
  });
  $("#jaClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- الاجتماعات ---------- */
function meetings(){return STATE.meetings||(STATE.meetings=[])}
function openMeetings(){
  const box=$("#panelBox");const M=meetings();
  const adm=typeof canManage==="function"&&canManage();
  let h='<h2>الاجتماعات</h2>';
  const mine=M.filter(m=>m.target.kind==="all"||m.target.value===meKey()||(m.target.kind==="stage"&&m.target.value===String(((myUser()||{}).g)||"")));
  if(!mine.length)h+='<p>مفيش اجتماعات ليك دلوقتي.</p>';
  mine.forEach(m=>{
    h+='<div class="urow" style="text-align:right"><b>'+esc(m.title)+'</b><br>'
      +'<span style="opacity:.7">'+new Date(m.at).toLocaleString("ar-EG")+' • '+esc(m.by)+'</span>'
      +(m.link?('<br><span style="word-break:break-all;color:#9fd6ef">'+esc(m.link)+'</span>'):'')+'</div>';
  });
  if(adm){
    h+='<div class="fl">اجتماع جديد (الإدارة بس)</div>'
     +'<input id="mtTitle" placeholder="عنوان الاجتماع">'
     +'<input id="mtLink" placeholder="لينك الاجتماع (Meet / Zoom)">'
     +'<select id="mtKind"><option value="all">لكل الناس</option><option value="stage">لمرحلة معينة</option><option value="one">لشخص معين</option></select>'
     +'<input id="mtVal" placeholder="اسم المرحلة أو اسم الدخول (لو مش للكل)">'
     +'<button class="pri" id="mtAdd">انشر الاجتماع</button>';
  }
  h+='<button id="mtClose">اقفل</button>';
  box.innerHTML=h;
  const add=document.getElementById("mtAdd");
  if(add)add.onclick=()=>{
    const ti=(document.getElementById("mtTitle").value||"").trim();
    const lk=(document.getElementById("mtLink").value||"").trim();
    const kind=document.getElementById("mtKind").value;
    const val=normUser(document.getElementById("mtVal").value||"");
    if(ti.length<2){toast("اكتب عنوان");return}
    if(kind!=="all"&&!val){toast("حدد المرحلة أو الشخص");return}
    meetings().push({id:"m"+nowMs(),title:ti,link:lk,target:{kind:kind,value:kind==="all"?"":val},by:String((myUser()||{}).full||"الإدارة"),at:nowMs()});
    if(kind==="one")notify(val,{title:"اجتماع جديد: "+ti,body:"الإدارة حددت لك اجتماع. افتح «الاجتماعات» من المنيو.",link:lk,kind:"meet"});
    if(kind==="stage")userList().forEach(u=>{if(String(u.g||"")===val)notify(u.u,{title:"اجتماع لمرحلة "+val,body:ti,link:lk,kind:"meet"})});
    if(kind==="all")userList().forEach(u=>notify(u.u,{title:"اجتماع لكل المجموعة",body:ti,link:lk,kind:"meet"}));
    saveState();toast("اتنشر الاجتماع");openMeetings();
  };
  $("#mtClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- ساحة الإعلانات ---------- */
function anns2(){return STATE.anns2||(STATE.anns2=[])}
function openAnns(){
  const box=$("#panelBox");const A=anns2();
  const adm=typeof canManage==="function"&&canManage();
  const u=myUser()||{};
  const mine=A.filter(a=>a.target.kind==="all"||a.target.value===meKey()||(a.target.kind==="stage"&&a.target.value===String(u.g||""))||(a.target.kind==="parents"&&String(u.t||"")==="par"));
  let h='<h2>ساحة الإعلانات</h2><p style="font-size:.75rem;opacity:.85">إعلانات ومهام وأخبار المجموعة.</p>';
  if(!mine.length)h+='<p>مفيش إعلانات ليك.</p>';
  mine.forEach(a=>{
    h+='<div class="urow" style="text-align:right"><b>'+esc(a.title)+'</b><br>'+esc(a.body||"")
      +(a.link?('<br><span style="word-break:break-all;color:#9fd6ef">'+esc(a.link)+'</span>'):'')
      +'<br><span style="opacity:.55">'+esc(a.by)+' • '+new Date(a.at).toLocaleString("ar-EG")+'</span></div>';
  });
  if(adm){
    h+='<div class="fl">إعلان جديد</div>'
     +'<input id="anTitle" placeholder="العنوان">'
     +'<input id="anBody" placeholder="النص">'
     +'<input id="anLink" placeholder="لينك (اختياري)">'
     +'<select id="anKind"><option value="all">لكل الناس</option><option value="stage">لمرحلة</option><option value="one">لشخص</option><option value="parents">لأولياء الأمور</option></select>'
     +'<input id="anVal" placeholder="المرحلة أو اسم الدخول (لو محتاج)">'
     +'<button class="pri" id="anAdd">انشر الإعلان</button>';
  }
  h+='<button id="anClose">اقفل</button>';
  box.innerHTML=h;
  const add=document.getElementById("anAdd");
  if(add)add.onclick=()=>{
    const ti=(document.getElementById("anTitle").value||"").trim();
    const bd=(document.getElementById("anBody").value||"").trim();
    const lk=(document.getElementById("anLink").value||"").trim();
    const kind=document.getElementById("anKind").value;
    const val=normUser(document.getElementById("anVal").value||"");
    if(ti.length<2){toast("اكتب عنوان");return}
    if((kind==="stage"||kind==="one")&&!val){toast("حدد الهدف");return}
    anns2().unshift({id:"a"+nowMs(),title:ti,body:bd,link:lk,target:{kind:kind,value:val},by:String(u.full||"الإدارة"),at:nowMs()});
    const push=(k)=>notify(k,{title:"إعلان في الساحة: "+ti,body:"روح لساحة الإعلانات في العالم.",link:lk,kind:"ann"});
    if(kind==="all")userList().forEach(x=>push(x.u));
    else if(kind==="stage")userList().forEach(x=>{if(String(x.g||"")===val)push(x.u)});
    else if(kind==="parents")userList().forEach(x=>{if(String(x.t||"")==="par")push(x.u)});
    else push(val);
    saveState();toast("اتنشر الإعلان في الساحة");openAnns();
  };
  $("#anClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- الفرق ---------- */
function teams(){return STATE.teams||(STATE.teams=[])}
function openTeams(){
  if(isGuest()){toast("سجّل حساب الأول");return}
  const box=$("#panelBox");const T=teams();
  const adm=typeof canManage==="function"&&canManage();
  let h='<h2>الفرق</h2><p style="font-size:.75rem;opacity:.85">أي حد يعمل فريق باسمه، والإدارة توافق أو ترفض.</p>';
  if(!T.length)h+='<p>مفيش فرق لسه.</p>';
  T.forEach((t,i)=>{
    h+='<div class="urow" style="text-align:right"><b>'+esc(t.name)+'</b> <span style="opacity:.6">('+esc(t.stage||"")+')</span><br>'
      +'<span style="opacity:.7">قايده: '+esc(t.owner)+' • '+(t.st==="ok"?"مقبول ✅":(t.st==="rej"?"مرفوض":"بانتظار الموافقة"))+'</span>'
      +(adm&&t.st==="pend"?('<div class="row" style="margin-top:.3em"><button class="pri" data-tok="'+i+'">وافق</button><button data-tno="'+i+'">ارفض</button></div>'):'')
      +'</div>';
  });
  h+='<div class="fl">فريق جديد</div><input id="tmName" placeholder="اسم الفريق"><button class="pri" id="tmAdd">ابعت طلب تكوين فريق</button><button id="tmClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-tok]").forEach(b=>b.onclick=()=>{
    const t=T[+b.dataset.tok];if(!t)return;t.st="ok";saveState();
    notify(t.key,{title:"فريقك اتقبل",body:"فريق "+t.name+" بقى معتمد.",kind:"team"});openTeams();
  });
  box.querySelectorAll("button[data-tno]").forEach(b=>b.onclick=()=>{
    const t=T[+b.dataset.tno];if(!t)return;t.st="rej";saveState();
    notify(t.key,{title:"فريقك اترفض",body:"فريق "+t.name+" اترفض من الإدارة.",kind:"team"});openTeams();
  });
  $("#tmAdd").onclick=()=>{
    const nm=(document.getElementById("tmName").value||"").trim();
    if(nm.length<2){toast("اكتب اسم الفريق");return}
    const u=myUser()||{};
    teams().push({id:"t"+nowMs(),name:nm,stage:String(u.g||""),owner:String(u.full||meKey()),key:meKey(),st:"pend",at:nowMs()});
    userList().forEach(x=>{if(isAdminType(x.t))notify(x.u,{title:"طلب فريق جديد",body:String(u.full||meKey())+" عايز يعمل فريق: "+nm,kind:"team"})});
    saveState();toast("طلبك اتبعت للإدارة");openTeams();
  };
  $("#tmClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- بيتك: شكل ومساحات وإذن دخول ---------- */
function houseMap(){return STATE.house||(STATE.house={})}
function myHouse(){const m=houseMap();return m[meKey()]||(m[meKey()]={rooms:3,color:0xf0e6d2,shape:"square",mode:"ready",furn:[],name:"بيتي"})}
const HOUSE_ROOMS=["صالة","غرفة نوم","مطبخ","حمام","غرفة ألعاب"];
const FURN=[{id:"sofa",n:"كنبة",p:700},{id:"tv",n:"تليفزيون",p:1200},{id:"table",n:"طاولة سفرة",p:600},{id:"bed",n:"سرير",p:900},{id:"plant",n:"نبتة",p:150},{id:"rug",n:"سجادة",p:250}];
function openHousePanel(){
  if(isGuest()){toast("سجّل حساب الأول");return}
  const box=$("#panelBox");const h=myHouse();
  const rooms=Array.isArray(h.rooms)?h.rooms:HOUSE_ROOMS.slice(0,Math.max(2,Math.min(5,h.rooms||3)));
  h.rooms=rooms;
  let out='<h2>بيتك — '+esc(h.name||"بيتي")+'</h2><p style="font-size:.75rem;opacity:.85">انت اللي تحدد بيتك: المساحات واللون والشكل والأثاث، وانت اللي تسمح لمين يدخل وأنهي أوضة.</p>'
   +'<div class="fl">المساحات ('+rooms.length+')</div><div class="chips">';
  HOUSE_ROOMS.forEach(r=>{
    const on=rooms.indexOf(r)>=0;
    out+='<button data-room="'+esc(r)+'" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:'+(on?"#d4a24a":"#16263c")+';color:'+(on?"#1b1405":"#eef5ff")+'">'+esc(r)+'</button>';
  });
  out+='</div><div class="fl">لون البيت</div><div class="chips">';
  [0xf0e6d2,0xe8d3b0,0xd9c6e8,0xc9dbe8,0xe8cfc6,0xd6e4cc].forEach(c=>{
    out+='<button data-hc="'+c+'" style="width:30px;height:30px;border-radius:50%;border:2px solid '+(Number(h.color)===c?"#f4d79a":"#ffffff2e")+';background:#'+c.toString(16).padStart(6,"0")+'"></button>';
  });
  out+='</div><div class="fl">الشكل</div><div class="chips">'
   +'<button data-hs="square" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:'+(h.shape==="square"?"#d4a24a":"#16263c")+';color:'+(h.shape==="square"?"#1b1405":"#eef5ff")+'">مربع</button>'
   +'<button data-hs="wide" style="font:inherit;font-size:.72rem;font-weight:800;padding:.4em .7em;border-radius:999px;border:1px solid #ffffff22;background:'+(h.shape==="wide"?"#d4a24a":"#16263c")+';color:'+(h.shape==="wide"?"#1b1405":"#eef5ff")+'">واسع</button></div>';
  out+='<div class="fl">أثاث البيت</div>';
  FURN.forEach(f=>{
    const has=(h.furn||[]).indexOf(f.id)>=0;
    out+='<div class="urow" style="text-align:right"><b>'+f.n+'</b> — '+f.p+' ك.م'
      +'<div class="row" style="margin-top:.3em">'+(has?'<button data-fdel="'+f.id+'">شيله</button>':'<button class="pri" data-fadd="'+f.id+'">ضيفه</button>')+'</div></div>';
  });
  out+='<div class="fl">مين يدخل بيتك (وأنهي أوضة)</div>';
  const inv=(STATE.houseInv||{})[meKey()]||{};
  const keys=Object.keys(inv);
  if(!keys.length)out+='<p style="font-size:.75rem">مفيش حد مسموح له لسه.</p>';
  keys.forEach(k=>{
    out+='<div class="urow" style="text-align:right"><b>'+esc(shortName(memberName(k)))+'</b><br><span style="opacity:.7">'+esc((inv[k]||[]).join(" • ")||"مفيش أوض")+'</span>'
      +'<div class="row" style="margin-top:.3em"><button data-invrooms="'+esc(k)+'">عدّل الأوض</button><button data-invdel="'+esc(k)+'">امنع الدخول</button></div></div>';
  });
  out+='<div class="fl">اسمح لحد يدخل</div><input id="hiUser" placeholder="اسم دخول الشخص (مثال m1)"><button id="hiAdd">اسمح له</button>';
  out+='<button id="hpClose">اقفل</button>';
  box.innerHTML=out;
  box.querySelectorAll("button[data-room]").forEach(b=>b.onclick=()=>{
    const r=b.dataset.room,i=rooms.indexOf(r);
    if(i>=0){if(rooms.length<=2){toast("البيت لازم يكون فيه مساحتين على الأقل");return}rooms.splice(i,1)}else rooms.push(r);
    saveState();openHousePanel();
  });
  box.querySelectorAll("button[data-hc]").forEach(b=>b.onclick=()=>{h.color=Number(b.dataset.hc);saveState();toast("اتغير لون بيتك");openHousePanel()});
  box.querySelectorAll("button[data-hs]").forEach(b=>b.onclick=()=>{h.shape=b.dataset.hs;saveState();toast("اتغير شكل بيتك");openHousePanel()});
  box.querySelectorAll("button[data-fadd]").forEach(b=>b.onclick=()=>{
    const f=FURN.filter(x=>x.id===b.dataset.fadd)[0];if(!f)return;
    if(STATE.coins<f.p){toast("الكوين مش كفاية");return}
    STATE.coins-=f.p;setBal();h.furn=h.furn||[];h.furn.push(f.id);saveState();
    toast("اتضاف: "+f.n);openHousePanel();
  });
  box.querySelectorAll("button[data-fdel]").forEach(b=>b.onclick=()=>{
    h.furn=(h.furn||[]).filter(x=>x!==b.dataset.fdel);saveState();openHousePanel();
  });
  box.querySelectorAll("button[data-invdel]").forEach(b=>b.onclick=()=>{
    const iv=(STATE.houseInv||{})[meKey()]||{};
    delete iv[b.dataset.invdel];saveState();openHousePanel();
  });
  box.querySelectorAll("button[data-invrooms]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.invrooms;
    const iv=(STATE.houseInv||{})[meKey()]||{};
    const cur=iv[k]||[];
    const next=HOUSE_ROOMS.filter(r=>rooms.indexOf(r)>=0&&cur.indexOf(r)<0).slice(0,1);
    iv[k]=cur.length?cur.concat(next):rooms.slice(0,1);
    if(iv[k].length>rooms.length)iv[k]=rooms.slice();
    STATE.houseInv=STATE.houseInv||{};STATE.houseInv[meKey()]=iv;saveState();openHousePanel();
  });
  $("#hiAdd").onclick=()=>{
    const k=normUser(document.getElementById("hiUser").value||"");
    if(!k){toast("اكتب اسم الدخول");return}
    if(!rowOfUser(k)){toast("مفيش حساب بالاسم ده");return}
    const iv=(STATE.houseInv||{})[meKey()]||{};
    iv[k]=rooms.slice(0,1);
    STATE.houseInv=STATE.houseInv||{};STATE.houseInv[meKey()]=iv;saveState();
    notify(k,{title:"عزومة في بيت",body:String((myUser()||{}).full||"حد")+" فتح لك بيته: "+iv[k].join(" • "),kind:"house"});
    toast("اتسمح له يدخل");openHousePanel();
  };
  $("#hpClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function canEnterHouse(door){
  if(!door||!door.u)return true;
  const k=normUser(door.u);
  if(k===meKey())return true;
  if(typeof coOwnerWith==="function"&&coOwnerWith(k))return true;
  const iv=((STATE.houseInv||{})[k]||{})[meKey()];
  return !!(iv&&iv.length);
}


/* ---------- البيت يتحرك مع صاحبه لما الإدارة تنقله ---------- */
function syncHousePosition(){
  const hp=STATE.housePlot||{};
  let moved=false;
  Object.keys(hp).forEach(k=>{
    const u=(typeof rowOfUser==="function")?rowOfUser(k):null;if(!u)return;
    const sp=salePlots().filter(p=>p.id===hp[k])[0];
    if(!sp||!sp.auto)return;
    let d=null;
    for(let i=0;i<STAGE_DISTRICTS.length;i++)if(STAGE_DISTRICTS[i].n===String(u.g||""))d=STAGE_DISTRICTS[i];
    if(!d)return;
    const near=freeSpotNear(d.x,d.z);
    if(Math.hypot(sp.x-near.x,sp.z-near.z)>6){sp.x=near.x;sp.z=near.z;moved=true}
  });
  if(moved){
    plots.forEach(q=>{if(q.group&&q.group.parent)q.group.parent.remove(q.group)});plots.length=0;buildPlots();
  }
}
var _rwa0=(typeof refreshWorldAfterUsers==="function")?refreshWorldAfterUsers:null;
if(_rwa0){
  refreshWorldAfterUsers=function(){
    _rwa0();
    try{syncHousePosition()}catch(e){}
  };
}

/* ---------- دخول البيوت: إذن صاحبه ---------- */
var _enterHouse0=(typeof enterHouse==="function")?enterHouse:null;
if(_enterHouse0){
  enterHouse=function(door){
    if(!canEnterHouse(door)){toast("البيت ده لصاحبه بس — لازم صاحبه يسمح لك");return}
    _enterHouse0(door);
    try{
      const own=!!(inHouse&&inHouse.own);
      const h=myHouse();
      if(own&&ROOM){
        const f=h.furn||[];
        if(f.indexOf("sofa")>=0)boxAt(2.0,0.7,0.9,0x6a4a8a,0,0.35,0.9,ROOM);
        if(f.indexOf("tv")>=0)boxAt(1.3,0.85,0.14,0x22282f,0,1.5,-2.3,ROOM);
        if(f.indexOf("table")>=0)boxAt(1.3,0.12,1.0,0x8a6a45,1.6,0.78,1.2,ROOM);
        if(f.indexOf("bed")>=0)boxAt(1.7,0.5,1.0,0x8a3a4a,-1.7,0.28,1.4,ROOM);
        if(f.indexOf("plant")>=0)boxAt(0.5,0.7,0.5,0x3a7a4a,2.4,0.35,2.0,ROOM);
        if(f.indexOf("rug")>=0)boxAt(2.2,0.03,1.6,0x9a5a5a,0,0.04,0.6,ROOM);
        toast("بيتك: "+(h.rooms||[]).join(" • "));
      }else if(inHouse&&inHouse.u){
        const iv=((STATE.houseInv||{})[normUser(inHouse.u)]||{})[meKey()]||[];
        toast("مسموح لك: "+(iv.join(" • ")||"الصالة بس"));
      }
    }catch(e){}
  };
}

/* ---------- أراضي من الخريطة ---------- */
function openLandFromMap(){
  if(isGuest()){toast("سجّل حساب الأول");return}
  const pin=STATE.pin;
  if(!pin||typeof pin.x!=="number"){toast("دوس على الخريطة عند المكان اللي عايزه الأول");return}
  const sel={x:Math.round(pin.x),z:Math.round(pin.z)};
  const box=$("#panelBox");
  let h='<h2>اشتري أرض هنا</h2><p style="font-size:.75rem;opacity:.85">اخترت مكان على الخريطة. اختار مساحة الأرض والسعر بيتخصم من كوينك، والبيت يتبني مكانه.</p>';
  SALE_SIZE.forEach((s,i)=>{
    h+='<div class="urow" style="text-align:right"><b>'+s.n+' ('+s.side+'م)</b> — '+s.price+' ك.م'
      +'<div class="row" style="margin-top:.3em"><button class="pri" data-bs="'+i+'">اشتري وابني</button></div></div>';
  });
  h+='<button id="blClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-bs]").forEach(b=>b.onclick=()=>{
    const i=+b.dataset.bs,S=SALE_SIZE[i];
    if(STATE.coins<S.price){toast("الكوين مش كفاية");return}
    STATE.coins-=S.price;setBal();
    const arr=salePlots();
    const id=800+arr.length+((nowMs()%41)|0);
    arr.push({id:id,x:sel.x,z:sel.z,size:i,price:S.price,mine:true});
    STATE.owned.push(id);
    STATE.builds=STATE.builds||{};STATE.builds[id]={size:i,t0:nowMs()-20000};
    STATE.house=STATE.house||{};const hh=STATE.house[meKey()]||(STATE.house[meKey()]={});
    hh.plot=id;hh.size=i;hh.mode="ready";if(!hh.rooms)hh.rooms=HOUSE_ROOMS.slice(0,3);
    STATE.housePlot=STATE.housePlot||{};STATE.housePlot[meKey()]=id;
    plots.forEach(q=>{if(q.group&&q.group.parent)q.group.parent.remove(q.group)});plots.length=0;buildPlots();
    saveState();$("#panel").classList.remove("on");
    toast("اشتريت الأرض وبنت البيت — "+S.n);
  });
  $("#blClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
/* ---------- الحوش الجديد: تفعيل بعد تشغيل العالم ---------- */
function extraBuildings(){
  /* رفوف المخزن */
  const wh=PLACES.filter(p=>p.id==="ware")[0];
  if(wh){
    for(let i=-1;i<=1;i++){
      const sh=new THREE.Mesh(new THREE.BoxGeometry(0.9,2.1,3.6),mat(0x8a7a5c));
      sh.position.set(wh.x+i*2.6,PLATEAU+1.05,wh.z-2.6);scene.add(sh);
      for(let k=0;k<3;k++){
        const b=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.35,0.9),mat(k%2?0x4a7a5c:0x8a4a3a));
        b.position.set(wh.x+i*2.6,PLATEAU+0.6+k*0.6,wh.z-2.6);scene.add(b);
      }
    }
  }
  /* عجلة الملاهي */
  const fun=PLACES.filter(p=>p.id==="fun")[0];
  if(fun){
    const wheel=new THREE.Group();wheel.position.set(fun.x+6,PLATEAU+7,fun.z-8);scene.add(wheel);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(5.2,0.22,8,26),mat(0xd04a6a));wheel.add(rim);
    for(let i=0;i<8;i++){
      const a=i/8*Math.PI*2;
      const sp=new THREE.Mesh(new THREE.BoxGeometry(0.14,10.2,0.14),mat(0xf0e6d2));
      sp.rotation.z=a;wheel.add(sp);
      const cab=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.9,0.9),mat(i%2?0x4a7ac0:0xe0b45c));
      cab.position.set(Math.cos(a)*5.2,Math.sin(a)*5.2,0);wheel.add(cab);
    }
    const leg1=new THREE.Mesh(new THREE.BoxGeometry(0.3,7.4,0.3),mat(0x8a8f9a));leg1.position.set(fun.x+6,PLATEAU+3.6,fun.z-8);leg1.rotation.z=0.22;scene.add(leg1);
    const leg2=leg1.clone();leg2.rotation.z=-0.22;scene.add(leg2);
  }
  /* معسكر: خيام */
  const camp=PLACES.filter(p=>p.id==="camp")[0];
  if(camp){
    for(let i=0;i<4;i++){
      const t=new THREE.Mesh(new THREE.ConeGeometry(1.5,1.7,4),mat(i%2?0x6a8a3a:0xb8a06a));
      t.position.set(camp.x-4+i*2.6,PLATEAU+0.85,camp.z-4.2);t.rotation.y=Math.PI/4;scene.add(t);
    }
  }
  /* حبال وعصيان كشفية */
  for(let i=0;i<3;i++){
    const p=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,2.6,6),mat(0x8a6a45));
    p.position.set(EXTRA_ACT.x-3+i*3,PLATEAU+1.3,EXTRA_ACT.z-4);scene.add(p);
  }
  const rope=new THREE.Mesh(new THREE.BoxGeometry(6.4,0.06,0.06),mat(0x6b5233));
  rope.position.set(EXTRA_ACT.x,PLATEAU+1.9,EXTRA_ACT.z-4);scene.add(rope);
  /* لوحة إعلانات الساحة */
  const bd=new THREE.Group();bd.position.set(4,PLATEAU,6);scene.add(bd);
  const post1=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.4,0.14),mat(0x6b5233));post1.position.set(-1.4,1.2,0);bd.add(post1);
  const post2=post1.clone();post2.position.x=1.4;bd.add(post2);
  const board=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.8,0.12),mat(0x2a3550));board.position.set(0,2.3,0);bd.add(board);
  const bl=labelSprite("ساحة الإعلانات","#f4d79a","#16263ce0",3.0);bl.position.set(0,3.5,0);bd.add(bl);
  /* نقاط تفاعل */
  const spot=(x,z,label,icon,act)=>{placeSpots.push({x:x,z:z,box:{x1:x-3,x2:x+3,z1:z-3,z2:z+3},label:label,icon:icon,act:act})};
  spot(wh?wh.x:38,wh?wh.z-4.5:-22,"افتح مخزن الأدوات","📦",()=>openWarehouse());
  spot(fun?fun.x:-40,fun?fun.z-4.5:-22,"تقدّم للشغل في الملاهي","🎡",()=>applyJob("ملاهي المجرة"));
  spot(camp?camp.x:-40,camp?camp.z-4.5:16,"تقدّم للشغل في المعسكر","⛺",()=>applyJob("معسكر المجرة"));
  spot(EXTRA_ACT.x,EXTRA_ACT.z-4.5,"تدريب الحبال والعصيان","🪢",()=>applyJob("ساحة الحبال والعصيان"));
  spot(4,6,"ساحة الإعلانات","📌",()=>openAnns());
  /* إشعار بالجديد */
  if(!STATE.seenRestart){
    STATE.seenRestart=1;saveState();
    if(!isGuest())notify(meKey(),{title:"عالم المجرة اتجدد",body:"أماكن جديدة: المخزن، الملاهي، المعسكر، ساحة الحبال، وساحة الإعلانات. والسلة والاجتماعات والفرق في المنيو.",kind:"info"});
  }
  if(isGuest()){
    (typeof distLabels!=="undefined"?distLabels:[]).forEach(l=>{l.visible=false});
    (typeof plazaLabels!=="undefined"?plazaLabels:[]).forEach(l=>{l.visible=false});
  }
  try{
    const bar=document.querySelector(".bar");
    if(bar&&!document.getElementById("ntBtn")){
      const b=document.createElement("div");
      b.className="ic";b.id="ntBtn";b.title="الإشعارات";b.style.position="relative";
      b.innerHTML="🔔<span id='ntBadge' style='position:absolute;top:-2px;left:-2px;background:#e8553f;color:#fff;font-size:.55rem;font-weight:800;border-radius:999px;padding:0 .28em;min-width:1.05em;text-align:center;display:none'>0</span>";
      b.onclick=()=>openNotifs();
      const view=document.getElementById("btnView");
      if(view&&view.parentNode)view.parentNode.insertBefore(b,view.nextSibling);else bar.appendChild(b);
    }
  }catch(e){}
  try{
    const mg=document.getElementById("mapGo");
    if(mg&&!document.getElementById("mapBuy")){
      const b=document.createElement("button");
      b.id="mapBuy";b.textContent="اشتري أرض هنا";
      b.onclick=()=>openLandFromMap();
      mg.parentNode.insertBefore(b,mg);
    }
  }catch(e){}
  notifBadge();
}
setTimeout(()=>{try{extraBuildings()}catch(e){}},1400);
