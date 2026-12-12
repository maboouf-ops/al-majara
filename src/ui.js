const LANGS=[["ar","العربية"],["en","English"]];
const I18N={en:{
"تسجيل الدخول":"Sign in","اسم المستخدم أو البريد":"Username or email","كلمة المرور":"Password",
"تذكرني":"Remember me","إظهار كلمة المرور":"Show password","دخول":"Sign in",
"تسجيل بحساب Google":"Sign in with Google","إنشاء حساب جديد":"Create a new account",
"نسيت كلمة المرور؟":"Forgot your password?","تصفح كزائر":"Browse as a guest",
"حسابات تجريبية (كلمة المرور 1234)":"Demo accounts (password 1234)",
"إعادة ضبط بيانات التجربة":"Reset demo data",
"الحساب الجديد بيتفعّل بعد مراجعة الإدارة.":"New accounts are activated after admin review.",
"اسم المستخدم":"Username","البريد الإلكتروني":"Email","الرقم القومي (14 رقم)":"National ID (14 digits)",
"الدولة":"Country","تاريخ الميلاد":"Date of birth","السن":"Age","العنوان":"Address",
"المرحلة الكشفية":"Scout stage","الحالة التعليمية":"Education","اسم المدرسة / المعهد / الكلية":"School / institute / faculty name",
"الموهبة (اختياري)":"Talent (optional)","الصورة الشخصية الرسمية (خلفية بيضاء)":"Formal personal photo (white background)",
"معاينة الصورة":"Photo preview","تأكيد كلمة المرور":"Confirm password","نوع الحساب":"Account type",
"الصفة الكشفية":"Scout role","المسؤولية / الصفة":"Responsibility / role","الابن / الابنة المرتبط":"Linked child",
"إرسال بياناتك للمراجعة":"Send for review","رجوع":"Back","الاسم الرباعي":"Full name (four parts)",
"بياناتك هتتراجع من الإدارة قبل اعتماد الحساب.":"Your data is reviewed by the admin before the account is activated.",
"عضو":"Member","قائد":"Leader","ولي أمر":"Parent","سكرتارية":"Secretariat","مسؤول مالي":"Finance officer",
"ميديا":"Media","مدير (تحكم كامل)":"Manager (full control)",
"🎭 صمّم شخصيتك":"Design your character","بشرة":"Skin","شعر":"Hair","لون الشعر":"Hair color","القميص":"Shirt",
"الشارة الحمراء":"Red badge","قصير":"Short","طويل":"Long","قبعة كشفية":"Scout cap","كيرلي":"Curly","بشارة":"Badge","بدون":"None",
"لوحتي":"My dashboard","إضافة شخص":"Add person","شخصيتي":"My character","خروج":"Sign out","تكبير":"Zoom in","تصغير":"Zoom out",
"الرئيسية":"Home","الأعضاء":"Members","المراحل":"Stages","الحسابات":"Accounts","المديرون":"Managers","الحظر":"Bans",
"المهام":"Tasks","التقارير":"Reports","المالية":"Finance","الاشتراكات":"Subscriptions","المراسلات":"Correspondence",
"الاجتماعات":"Meetings","القرارات":"Decisions","الزوار":"Visitors","المحتوى":"Content","الأماكن":"Places","الإشعارات":"Notifications",
"أعضاء مرحلتي":"My stage members","الفعاليات والتدريبات":"Events and training","اشتراكاتي":"My subscriptions",
"رجوع للمدينة":"Back to the city","القائمة":"Menu","لوحة":"Dashboard",
"القادة":"Leaders","أولياء الأمور":"Parents","الإدارة":"Administration","طلبات التسجيل":"Pending requests",
"تقارير الشهر":"Reports this month","رصيد الخزنة":"Treasury balance","الوارد":"Income","الصادر":"Expense",
"اشتراكات":"Subscriptions","ديون متبقية":"Outstanding debts","المراحل (أعضاء + قادة)":"Stages (members + leaders)",
"اختصارات":"Quick actions","إضافة عضو":"Add member","إضافة مدير":"Add manager","إنشاء تقرير":"New report",
"إضافة وارد":"Add income","إضافة صادر":"Add expense","بحث":"Search","بحث بالاسم":"Search by name",
"الاسم":"Name","النوع":"Type","المرحلة / القسم":"Stage / section","الحالة":"Status","التسجيل":"Registered",
"بواسطة":"By","المعتمدون":"Approved","طلبات تحتاج مراجعة":"Pending review","حسابات غير مقبولة":"Rejected accounts",
"قيد المراجعة":"Pending review","مرفوض":"Rejected","محظور":"Banned","نشط":"Active","معتمد":"Approved",
"بانتظار الاعتماد":"Awaiting approval","قادمة":"Upcoming","منتهية":"Finished",
"عرض":"Show","تعديل":"Edit","حذف":"Delete","طباعة":"Print","اعتماد":"Approve","عدم اعتماد":"Reject",
"تفعيل":"Activate","حذف نهائي":"Delete permanently","عرض الصورة":"Show photo","حفظ الصورة":"Save photo",
"تم السداد":"Paid","سداد جزء":"Partial payment","لم يتم":"Not paid","إضافة":"Add","حفظ التعديل":"Save changes",
"إلغاء التعديل":"Cancel edit","طباعة الجدول":"Print table","إضافة عضو للمرحلة":"Add member to this stage",
"المبلغ":"Amount","السبب":"Reason","التاريخ":"Date","الوقت":"Time","المكان":"Place","الملاحظات":"Notes","ملاحظات":"Notes",
"المتبقي":"Remaining","المسدد":"Paid","طريقة الدفع":"Payment method","طريقة الاستلام":"Receipt method",
"نقدي":"Cash","تحويل":"Transfer","محفظة إلكترونية":"E-wallet","القيمة":"Value","الرقم القومي":"National ID",
"المرحلة / الصفة":"Stage / role","نوع الاشتراك":"Subscription type","شهري":"Monthly","سنوي":"Yearly","أخرى":"Other",
"عنوان النشاط / الحدث":"Activity / event title","اسم الشخص / الجهة":"Person / entity",
"المبلغ المستحق":"Amount due","تاريخ الاستحقاق":"Due date","سبب الدين":"Debt reason","المستفيد":"Beneficiary",
"سبب الصرف":"Expense reason","الشخص / الجهة":"Person / entity","الموضوع":"Subject","الجهة":"Entity",
"الأهمية":"Priority","عادي":"Normal","مهم":"Important","عاجل":"Urgent","جديد":"New","قيد المتابعة":"In progress",
"منتهي":"Done","العنوان":"Title","المكان أو الرابط":"Place or link","المسؤول":"Responsible","الحضور":"Attendance",
"محضر / ملاحظات":"Minutes / notes","القرار":"Decision","المسؤول عن التنفيذ":"Owner","موعد التنفيذ":"Due date",
"تفاصيل":"Details","عنوان المهمة":"Task title","تظهر لـ":"Visible to","آخر موعد":"Deadline","الأولوية":"Priority",
"اسم الزائر":"Visitor name","الهاتف":"Phone","سبب الزيارة":"Visit reason","يقابل":"Meeting with",
"نوع التقرير":"Report type","عنوان التقرير":"Report title","القائد المسؤول":"Responsible leader",
"الحضور (اختياري)":"Attendance (optional)","الإيجابيات (اختياري)":"Positives (optional)","السلبيات (اختياري)":"Negatives (optional)",
"تفاصيل التقرير":"Report details","الوصف":"Description","عنوان التدريب":"Training title","المرحلة المستهدفة":"Target stage",
"الكل":"All","جماعية":"Group","فردية":"Individual","عالية":"High","عاجلة":"Urgent",
"المعتمدون (0)":"Approved","تقارير شهر":"Monthly reports","الرصيد الحالي":"Current balance",
"إجمالي الوارد":"Total income","إجمالي الصادر":"Total expense","حركة شهر":"Monthly movement",
"ملخص الخزنة":"Treasury summary","الديون":"Debts","مستحقات قائمة":"Outstanding dues",
"سجل المعاملات المكتملة":"Completed transactions","الاشتراكات الشهرية":"Monthly subscriptions",
"تجميع لنشاط أو حدث":"Collection for an activity or event","الديون والمستحقات":"Debts and dues",
"الفعاليات والأنشطة":"Events and activities","التدريبات":"Training","تجميع لنشاط أو حدث":"Collection for an activity",
"لا توجد بيانات بعد.":"No data yet.","لا يوجد بيانات.":"No data.","لا توجد.":"None.","لا يوجد.":"None.",
"مصر":"Egypt","السعودية":"Saudi Arabia","الإمارات":"UAE","الكويت":"Kuwait","قطر":"Qatar","البحرين":"Bahrain",
"عمان":"Oman","الأردن":"Jordan","لبنان":"Lebanon","العراق":"Iraq","سوريا":"Syria","فلسطين":"Palestine","اليمن":"Yemen",
"ليبيا":"Libya","تونس":"Tunisia","الجزائر":"Algeria","المغرب":"Morocco","السودان":"Sudan","موريتانيا":"Mauritania",
"الصومال":"Somalia","جيبوتي":"Djibouti","تركيا":"Türkiye","باكستان":"Pakistan","الهند":"India","نيجيريا":"Nigeria",
"إندونيسيا":"Indonesia","ماليزيا":"Malaysia","بريطانيا":"United Kingdom","أمريكا":"United States","كندا":"Canada",
"ألمانيا":"Germany","فرنسا":"France","إيطاليا":"Italy","إسبانيا":"Spain","هولندا":"Netherlands","السويد":"Sweden",
"روسيا":"Russia","الصين":"China","اليابان":"Japan","كوريا الجنوبية":"South Korea","البرازيل":"Brazil","أستراليا":"Australia",
"عضو":"Member","قائد مرحلة":"Stage leader","مدير":"Manager","ولي أمر":"Parent",
"المالك":"Owner","المشرف العام":"Supervisor","مالية":"Finance","قائد (أشبال)":"Leader (Ashbal)","عضو (أشبال)":"Member (Ashbal)"
}};
const RX_EN=[
[/^(\d+)\s*عضو$/,m=>m[1]+" members"],
[/^(\d+)\s*قائد$/,m=>m[1]+" leaders"],
[/^رقم الهاتف \((\d+) رقم\)$/,m=>"Phone number ("+m[1]+" digits)"],
[/^(.+?) \((\+\d+)\)$/,m=>(I18N.en[m[1]]||m[1])+" ("+m[2]+")"],
[/^(.+?)\s*\((\d+)\)$/,m=>(I18N.en[m[1]]||m[1])+" ("+m[2]+")"]
];
function lookup0(s){return I18N.en[s]}
function lookup(s){
const D=I18N[LANG];if(!D||!s)return null;
if(D[s])return D[s];
const lead=(s.match(/^[^\p{L}\p{N}]*/u)||[""])[0];
if(lead&&D[s.slice(lead.length)])return lead+D[s.slice(lead.length)];
if(LANG==="en")for(const[rx,fn]of RX_EN){const m=s.match(rx);if(m)return fn(m)}
return null;
}
const TXT=new WeakMap();let TR_BUSY=false;
function trText(n){
const raw=n.nodeValue;if(!raw||!raw.trim())return;
const cur=TXT.has(n)?TXT.get(n):raw;if(!TXT.has(n))TXT.set(n,raw);
if(LANG==="ar"){if(n.nodeValue!==cur)n.nodeValue=cur;return}
const t=lookup(cur.trim());if(!t)return;
const a=cur.match(/^\s*/)[0],b=cur.match(/\s*$/)[0];
if(n.nodeValue!==a+t+b)n.nodeValue=a+t+b;
}
function trAttr(el,at){
if(!el.__i18)el.__i18={};
if(el.__i18[at]===undefined)el.__i18[at]=el.getAttribute(at)||"";
const cur=el.__i18[at];const t=LANG==="ar"?null:lookup(cur.trim());
const want=t||cur;if(el.getAttribute(at)!==want)el.setAttribute(at,want);
}
function walkTr(root){
if(!root)return;
if(root.nodeType===3){trText(root);return}
if(root.nodeType!==1)return;
const tg=root.tagName;if(tg==="SCRIPT"||tg==="STYLE"||tg==="CANVAS")return;
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);let n;
while(n=w.nextNode())trText(n);
if(root.querySelectorAll)root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el=>{
if(el.getAttribute("placeholder"))trAttr(el,"placeholder");
if(el.getAttribute("title"))trAttr(el,"title");
if(el.getAttribute("aria-label"))trAttr(el,"aria-label");
});
}
function applyI18n(){if(TR_BUSY)return;TR_BUSY=true;try{walkTr(document.body)}catch(e){}TR_BUSY=false}
function applyDir(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr"}
new MutationObserver(ms=>{if(TR_BUSY||LANG==="ar")return;ms.forEach(m=>{if(m.type==="characterData")trText(m.target);else m.addedNodes.forEach(walkTr)})}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
const TT=(ar,en)=>LANG==="ar"?ar:en;
const GNAME="مجموعة المجرة الكشفية والإرشادية";
const SOCEN={"فيسبوك":"Facebook","إنستجرام":"Instagram","تيك توك":"TikTok","قناة واتساب":"WhatsApp Channel"};
function footerHTML(){
const soc=SOC.map(x=>{const sp=x[0].split(" "),em=sp.shift(),lb=sp.join(" ");const lab=LANG==="ar"?lb:(SOCEN[lb]||lb);return `<a class="btn sm" href="${x[1]}" target="_blank" rel="noopener">${em} ${lab}</a>`}).join("");
return `<div class="foot"><div class="soc">${soc}</div>
<div class="soc">
<a class="btn sm" href="tel:01551014997">📞 ${TT("الإدارة","Admin")} · <span dir="ltr">01551014997</span></a>
<a class="btn sm" href="tel:01099951392">📞 ${TT("قائدة ريم (المشرف العام)","Reem (Supervisor)")} · <span dir="ltr">01099951392</span></a>
<a class="btn sm" href="tel:+12025550143">📞 ${TT("قائد محمد أبو عوف (القائد العام)","Mohamed (Leader)")} · <span dir="ltr">12025550143</span></a>
</div>
<div class="ctr"><small><b>${GNAME}</b> · Al Majara Scout Group<br>${TT("مركز التنمية الشبابية (نادي الطور) – طور سيناء – جنوب سيناء","El Tor Youth Development Center – El Tor, South Sinai")}</small></div></div>`;
}
const sect=(t,n,inner)=>`<div class="sect-h"><h3>${t}</h3>${n?`<span class="pill">${n}</span>`:""}</div>`+(n?inner:"");
hdr=function(){const un=S.notes.filter(n=>n.id===cur.id&&!n.rd).length;
$("#hb").innerHTML=`<button data-a="dash">📊 ${TT("لوحتي","My dashboard")}</button><button data-a="shop">🛍 ${TT("المتجر","Shop")}</button>`
+(cur.t==="adm"?`<button data-a="addp">➕ ${TT("إضافة شخص","Add person")}</button>`:"")
+`<button data-a="bell">🔔${un?`<span class="bd">${un}</span>`:""}</button>`
+`<button data-a="mylook">🧑‍🎨 ${TT("شخصيتي","My character")}</button>`
+`<button data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button>`
+`<button data-a="contact">📞</button><button data-a="zi" aria-label="zoom in">＋</button><button data-a="zo" aria-label="zoom out">－</button>`
+`<button data-a="out">${TT("خروج","Sign out")}</button>`};
let sbHide=false;
rd=function(){const e=$("#ds"),sc=e.scrollTop,Tl=tabsFor();if(!Tl.find(x=>x[0]===dt))dt="home";
const picH=cur.pic?`<img class="hdrpic" src="${cur.pic}" alt="">`:"";
const TYNEN={adm:"Administration",sec:"Secretariat",fin:"Finance",med:"Media",lead:"Leader",mem:"Member",par:"Parent"};
const dname=LANG==="ar"?(TYN[cur.t]||""):(TYNEN[cur.t]||"");
e.innerHTML=`<div class="box wide"><div class="dh"><h1>${picH}<img class="lg lgo" alt="" src="${LG}"> ${TT("لوحة","Dashboard")} ${esc(dname)} — ${esc(cur.n)}</h1>
<div class="row"><button data-a="sbt">☰ ${TT("القائمة","Menu")}</button><button data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button><button data-a="out">🚪 ${TT("خروج","Sign out")}</button><button data-a="dsx">⬅ ${TT("رجوع للمدينة","Back to the city")}</button></div></div>
<div class="tabs ${sbHide?"hide":""}">${Tl.map(x=>`<button data-a="tab" data-t="${x[0]}" class="${dt===x[0]?"on2":""}">${x[1]}</button>`).join("")}</div>
<div id="dc">${V[dt]()}</div>${footerHTML()}</div>`;
e.scrollTop=sc;datalistFill()};
loginUI=function(msg){const e=$("#au");e.hidden=false;e.innerHTML=`<div class="box">
<div class="row" style="justify-content:space-between"><button class="sm" data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button><button class="sm" data-a="guest">👀 ${TT("تصفح كزائر","Browse as a guest")}</button></div>
${brand}
<div class="card"><h2>${TT("تسجيل الدخول","Sign in")}</h2>${msg?`<p class="warn">${esc(msg)}</p>`:""}
<label>${TT("اسم المستخدم أو البريد","Username or email")}<input id="lu" autocomplete="username"></label>
<label>${TT("كلمة المرور","Password")}<input id="lp" type="password" autocomplete="current-password"></label>
<label class="chk"><input type="checkbox" id="lr" checked> ${TT("تذكرني","Remember me")}</label>
<label class="chk"><input type="checkbox" onchange="$('#lp').type=this.checked?'text':'password'"> ${TT("إظهار كلمة المرور","Show password")}</label>
<div class="row"><button class="pri" data-a="login">${TT("دخول","Sign in")}</button><button data-a="google">🔵 ${TT("تسجيل بحساب Google","Sign in with Google")}</button></div>
<div class="row" style="margin-top:8px"><button data-a="regv">➕ ${TT("إنشاء حساب جديد","Create a new account")}</button><button data-a="forgot">${TT("نسيت كلمة المرور؟","Forgot your password?")}</button></div>
<p class="hint">${TT("الحساب الجديد بيتفعّل بعد مراجعة الإدارة.","New accounts are activated after admin review.")}</p></div>
<div class="card"><h3>🧪 ${TT("حسابات تجريبية (كلمة المرور 1234)","Demo accounts (password 1234)")}</h3><div class="row">${DEMO.map(d=>`<button data-a="demo" data-u="${d[0]}">${d[1]}</button>`).join("")}</div>
<small>${TT('كل حساب بيفتح واجهته. حساب "pending1" مسجّل وبانتظار اعتمادك من لوحة الإدارة.','Each account opens its own dashboard. "pending1" is registered and waiting for approval.')}</small>
<div class="row" style="margin-top:6px"><button class="sm dng" data-a="reset">${TT("إعادة ضبط بيانات التجربة","Reset demo data")}</button></div></div>${footerHTML()}</div>`};
ptable=function(l,o={}){if(!l.length)return"";
return`<div class="tw"><table><tr><th>${TT("الاسم","Name")}</th><th>${TT("النوع","Type")}</th><th>${TT("المرحلة / القسم","Stage / section")}</th><th>${TT("الحالة","Status")}</th><th>${TT("التسجيل","Registered")}</th><th></th></tr>${l.map(a=>{
const nm=(cur.t!=="adm"&&a.t==="adm")?short(a.full||a.n):a.n;
const av=a.pic?`<img class="hdrpic" style="width:26px;height:26px" src="${a.pic}" alt=""> `:"";
return `<tr><td>${av}${esc(nm)}</td><td>${TY[a.t]||""}</td><td>${esc(stg(a))}</td><td>${stt(a)}</td><td>${esc(a.reg||"")}</td><td>${pact(a,o)}</td></tr>`}).join("")}</table></div>`};
pact=function(a,o){let h=`<button class="sm" data-a="pinfo" data-id="${a.id}">👁 ${TT("عرض","Show")}</button>`;
if(cur.t!=="adm"||o.ro)return h;
if(a.st==="pend")h+=`<button class="sm pri" data-a="papp" data-id="${a.id}">✔ ${TT("اعتماد","Approve")}</button><button class="sm dng" data-a="prej" data-id="${a.id}">✖ ${TT("عدم اعتماد","Reject")}</button>`;
else if(a.st==="rej")h+=`<button class="sm pri" data-a="papp" data-id="${a.id}">${TT("تفعيل","Activate")}</button><button class="sm dng" data-a="pdel" data-id="${a.id}">${TT("حذف نهائي","Delete")}</button>`;
else if(a.id!==1)h+=`<button class="sm" data-a="pedit" data-id="${a.id}">✏️</button><button class="sm dng" data-a="pdel" data-id="${a.id}">🗑</button>`;
return h};
V.home=function(){const ok=okU(),mem=ok.filter(a=>a.t==="mem"),ld=ok.filter(a=>a.t==="lead"),par=ok.filter(a=>a.t==="par"),pend=S.users.filter(a=>a.st==="pend");
if(cur.t==="adm"){const rpm=S.rp.filter(r=>ym(r.dt)===ym()).length,inc=sum(S.rc,"am"),out=sum(S.ex,"am"),sbs=sum(S.sub,"am")+sum(S.act,"am"),debt=S.db.reduce((s,d)=>s+(d.am-d.pd),0);
const k=(l,t)=>cn(l,ok.filter(a=>a.t===t).length,"cl",`data-k="${t}"`);
return `<div class="ct">${cn(TT("الأعضاء","Members"),mem.length,"cl",'data-k="mem"')}${cn(TT("القادة","Leaders"),ld.length,"cl",'data-k="lead"')}${cn(TT("أولياء الأمور","Parents"),par.length,"cl",'data-k="par"')}${k(TT("الإدارة","Admins"),"adm")}${k(TT("السكرتارية","Secretariat"),"sec")}${k(TT("المالية","Finance"),"fin")}${k(TT("الميديا","Media"),"med")}${cn(TT("طلبات التسجيل","Pending requests"),pend.length,"tabg",'data-t="mem"')}${cn(TT("تقارير الشهر","Reports this month"),rpm,"rpm")}${cn(TT("رصيد الخزنة","Treasury balance"),money(inc+sbs-out),"tabg",'data-t="fin"')}${cn(TT("الوارد","Income"),money(inc),"tabg",'data-t="fin"')}${cn(TT("الصادر","Expense"),money(out),"tabg",'data-t="fin"')}${cn(TT("اشتراكات","Subscriptions"),money(sbs),"tabg",'data-t="sub"')}${cn(TT("ديون متبقية","Outstanding debts"),money(debt),"tabg",'data-t="fin" data-f="db"')}</div>
<h3>${TT("المراحل (أعضاء + قادة)","Stages (members + leaders)")}</h3><div class="ct">${ST.map(g=>cn(esc(g),ok.filter(a=>a.g===g).length,"stgo",`data-g="${esc(g)}"`)).join("")}</div>
<div class="card"><h3>${TT("اختصارات","Quick actions")}</h3><div class="row"><button class="pri" data-a="addp" data-t="mem">➕ ${TT("إضافة عضو","Add member")}</button><button data-a="addp" data-t="adm">🛡️ ${TT("إضافة مدير","Add manager")}</button><button data-a="tab" data-t="rep">📑 ${TT("إنشاء تقرير","New report")}</button><button data-a="tabg" data-t="fin" data-f="rc">💰 ${TT("إضافة وارد","Add income")}</button><button data-a="tabg" data-t="fin" data-f="ex">💸 ${TT("إضافة صادر","Add expense")}</button><button data-a="tabg" data-t="fin" data-f="db">🧾 ${TT("إضافة دين","Add debt")}</button></div></div>`}
if(cur.t==="mem"||cur.t==="par"){const p=cur.t==="mem"?cur:byId(cur.kid);return p?`<div class="card"><div class="who"><canvas id="hv" width="90" height="110"></canvas><div><h2>${esc(p.full)}</h2>${esc(p.g)}</div></div>${pdl(p,"all")}${pic(p)}</div>`+(cur.t==="mem"?`<button data-a="mylook">🧑‍🎨 ${TT("تعديل شخصيتي","Edit my character")}</button>`:"") :'<p class="warn">لا يوجد ابن مرتبط بحسابك.</p>'}
const mine=cur.t==="lead"?ok.filter(a=>a.g===cur.g):[];
return`<div class="ct">${cur.t==="lead"?cn(TT("أعضاء مرحلتي","My stage members"),mine.filter(a=>a.t==="mem").length,"tabg",'data-t="mem"'):""}${cn(TT("المراسلات","Correspondence"),S.cor.length,"tabg",'data-t="cor"')}${cn(TT("الاجتماعات","Meetings"),S.mt.length,"tabg",'data-t="mtg"')}${cn(TT("المهام","Tasks"),S.tk.length,"tabg",'data-t="tsk"')}${cn(TT("التقارير","Reports"),S.rp.length,"tabg",'data-t="rep"')}${cn(TT("الفعاليات","Events"),S.ev.length,"tabg",'data-t="med"')}</div><p class="hint">${TT("اختار من التبويبات اللي فوق.","Pick a tab above.")}</p>`};
V.mem=function(){const lead=cur.t==="lead";let l=S.users.filter(a=>(a.t==="mem"||a.t==="lead")&&(!lead||a.g===cur.g));l=srch(l);
const pend=l.filter(a=>a.st==="pend"&&a.t==="mem"),rej=l.filter(a=>a.st==="rej"),okl=l.filter(a=>a.st==="ok");
return`<div class="dh"><h2>${lead?TT("أعضاء مرحلتي","My stage members"):"👥 "+TT("الأعضاء","Members")}</h2>${cur.t==="adm"?`<button class="pri" data-a="addp" data-t="mem">➕ ${TT("إضافة عضو","Add member")}</button>`:""}</div>
<label>🔍 ${TT("بحث بالاسم","Search by name")}<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>
${sect("📝 "+TT("طلبات التسجيل","Registration requests"),pend.length,ptable(pend,{ro:lead}))}
${sect("✅ "+TT("المعتمدون","Approved"),okl.length,ptable(okl,{ro:lead}))}
${sect("⛔ "+TT("حسابات غير مقبولة","Rejected accounts"),rej.length,ptable(rej,{ro:lead}))}`};
V.stg=function(){const g=flt.stg||ST[0],all=S.users.filter(a=>a.g===g&&(a.t==="mem"||a.t==="lead")),l=srch(all);
const okl=l.filter(a=>a.st==="ok"),pend=l.filter(a=>a.st==="pend"),rej=l.filter(a=>a.st==="rej");
return`<h2>🏕️ ${TT("المراحل","Scout stages")}</h2>
<div class="tabs">${ST.map(x=>`<button data-a="stgo" data-g="${esc(x)}" class="${x===g?"on2":""}">${esc(x)} <span class="pill">${S.users.filter(a=>a.g===x&&a.st==="ok").length}</span></button>`).join("")}</div>
<div class="dh"><h3>${esc(g)} — ${okl.length} ${TT("معتمد","approved")}</h3><div class="row">${cur.t==="adm"?`<button class="pri" data-a="addp" data-t="mem" data-g="${esc(g)}">➕ ${TT("إضافة عضو للمرحلة","Add member to this stage")}</button>`:""}<button class="sm" data-a="ptbl2" data-g="${esc(g)}">🖨️ ${TT("طباعة الجدول","Print table")}</button></div></div>
<label>🔍 ${TT("بحث","Search")}<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>
${sect("✅ "+TT("المعتمدون","Approved"),okl.length,ptable(okl))}
${sect("📝 "+TT("طلبات تحتاج مراجعة","Pending review"),pend.length,ptable(pend,{ro:cur.t!=="adm"}))}
${sect("⛔ "+TT("حسابات غير مقبولة","Rejected"),rej.length,ptable(rej,{ro:cur.t!=="adm"}))}`};
V.mgr=function(){const l=srch(S.users.filter(a=>a.t==="adm"));
return`<div class="dh"><h2>🛡️ ${TT("المديرون","Managers")}</h2><button class="pri" data-a="addp" data-t="adm">➕ ${TT("إضافة مدير","Add manager")}</button></div>
<p class="note">${TT("كل مدير يقدر يضيف ويعدل ويحذف أي حساب. حساب المالك (قائد محمد) محمي ومينفعش يتحذف ولا يتحظر. بيانات الحسابين الأعلى (المشرف العام والقائد العام) مش بتظهر لحد غيرهم، بيظهر الاسم الأول بس.","Any manager can add, edit and delete accounts. The owner account is protected. The two top accounts (Supervisor and General Leader) show only their first name to everyone else.")}</p>
<label>🔍 ${TT("بحث","Search")}<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>
${sect("🛡️ "+TT("حسابات الإدارة","Admin accounts"),l.length,ptable(l))}`};
V.rep=function(){const mine=cvis(CR.rp,S.rp),m=ym(),n=mine.filter(r=>ym(r.dt)===m).length;
let h=`<div class="ct"><button class="cn" data-a="rpm"><b>${n}</b>${TT("تقارير الشهر الحالي","Reports this month")}</button><div><b>${mine.length}</b>${TT("إجمالي التقارير","Total reports")}</div></div>`+crud("rp");
if(cur.t==="adm"||cur.t==="sec"){const by={};S.rp.forEach(r=>(by[r.by]=by[r.by]||[]).push(r));
h+="<h3>"+TT("جدول تقارير كل شخص","Reports per person")+"</h3>"+Object.keys(by).map(k=>`<div class="card"><h3>${esc(k)} (${by[k].length})</h3>${ctable("rp",by[k])}</div>`).join("")}
return h};
ACT.lang=function(){md(`<h2>🌐 ${TT("اللغة","Language")}</h2><div class="row">${LANGS.map(l=>`<button class="${LANG===l[0]?"on2":""}" data-a="setlang" data-l="${l[0]}">${l[1]}</button>`).join("")}</div><p class="hint">${TT("اسم المجموعة بيفضل زي ما هو بنفس الحروف في كل اللغات.","The group name stays exactly the same in every language.")}</p><p class="hint">${TT("عربي وإنجليزي كاملين دلوقتي، وأي لغة تانية تتضاف بنفس الطريقة.","Arabic and English are complete now; more languages plug in the same way.")}</p>`)};
ACT.setlang=function(d){LANG=d.l;try{localStorage.setItem(KEY+"-lang",LANG)}catch(e){}applyDir();mdx();
if(cur){hdr();if(!$("#ds").hidden)rd()}else{loginUI()}
applyI18n()};
ACT.sbt=function(){sbHide=!sbHide;rd()};
ACT.prej=function(d){ask(TT("سبب عدم الاعتماد","Rejection reason"),[["rj",TT("السبب (هيظهر للعضو عند محاولة الدخول)","Reason (the member sees it when trying to sign in)"),"area"]],v=>{if(!v.rj.trim())return toast(TT("اكتب السبب","Write the reason"));const a=byId(d.id);a.st="rej";a.rj=v.rj.trim();a.on=0;save();notify([a],TT("❌ لم يتم اعتماد حسابك. السبب: ","Your account was rejected. Reason: ")+a.rj);rd();toast(TT("تم الرفض","Rejected"))})};
const _papp=ACT.papp;ACT.papp=function(d,t,e){const a=byId(d.id);_papp(d,t,e);if(a&&a.px===undefined){spawn(a);save()}};
const _umsave=ACT.umsave;
ACT.umsave=function(d,t,e){const id=+d.id;const before=id?byId(id):null;const bt=before?before.t+"/"+before.g:"";_umsave(d,t,e);
const a=id?byId(id):null;if(a){const at=a.t+"/"+a.g;if(bt!==at){delete a.px;spawn(a);save()}}};
ACT.ptbl2=function(d){const g=d.g,l=okU().filter(a=>a.g===g);
pr(`<div class="doc">${dhead}<h1>${esc(g)}</h1><table class="meta"><tr><td><b>${TT("عدد الأعضاء","Members")}</b></td><td>${l.length}</td></tr><tr><td><b>${TT("تاريخ الطباعة","Printed")}</b></td><td>${today()}</td></tr></table>
<table style="width:100%;border-collapse:collapse;margin-top:10px"><tr><th style="border:1px solid #999">#</th><th style="border:1px solid #999">${TT("الاسم","Name")}</th><th style="border:1px solid #999">${TT("النوع","Type")}</th><th style="border:1px solid #999">${TT("الهاتف","Phone")}</th><th style="border:1px solid #999">${TT("التسجيل","Registered")}</th></tr>
${l.map((a,i)=>`<tr><td style="border:1px solid #999">${i+1}</td><td style="border:1px solid #999">${esc(a.full||a.n)}</td><td style="border:1px solid #999">${TY[a.t]||""}</td><td style="border:1px solid #999" dir="ltr">${esc(a.cc||"")} ${esc(a.ph||"")}</td><td style="border:1px solid #999">${esc(a.reg||"")}</td></tr>`).join("")}</table></div>`)};
ACT.rpm=function(){const mk2=m=>{const l=cvis(CR.rp,S.rp).filter(r=>ym(r.dt)===m);
return `<ul>${l.map(r=>`<li><div class="row"><span style="flex:1">${esc(r.ti)}<small>${esc(r.dt)} · ${esc(r.by)}</small></span><button class="sm" data-a="cshow" data-c="rp" data-i="${r.i}">${TT("عرض","Show")}</button></div></li>`).join("")||`<li class="hint">${TT("لا توجد تقارير في الشهر ده.","No reports this month.")}</li>`}</ul>`};
md(`<h2>📅 ${TT("تقارير شهر","Reports by month")}</h2><input type="month" id="rpmi" value="${ym()}" data-ch="rpm"><div id="rpml">${mk2(ym())}</div>`);ACT._mk=mk2};
if(!T_ALL.find(x=>x[0]==="mgr"))T_ALL.push(["mgr","🛡️ "+TT("المديرون","Managers")]);
if(TABS.adm.indexOf("mgr")<0)TABS.adm.splice(TABS.adm.indexOf("usr")+1,0,"mgr");
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){addEventListener("load",()=>{navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{try{r.update()}catch(e){}}).catch(()=>{})})}
applyDir();
setTimeout(()=>{applyDir();applyI18n()},0);
document.addEventListener("input",e=>{const t=e.target,m=/^f_(sub|act)_nm$/.exec((t&&t.id)||"");if(!m)return;
const q=(t.value||"").trim();if(!q)return;
const a=okU().find(x=>(x.t==="mem"||x.t==="lead")&&(x.n===q||x.full===q||x.u===q));if(!a)return;
const p="f_"+m[1]+"_";const g=$("#"+p+"g");if(g)g.value=a.t==="lead"?a.r+" — "+a.g:a.g;
const nid=$("#"+p+"nid");if(nid)nid.value=a.nid||"";const ph=$("#"+p+"ph");if(ph)ph.value=a.ph||"";});
const _cshow=ACT.cshow;ACT.cshow=function(d,t,e){_cshow(d,t,e);const box=$("#md").querySelector(".mbox");if(box&&$("#md").querySelector(".doc"))box.style.maxWidth="900px"};
function fitCity(){const z=Math.max(.45,Math.min(1.05,(W/(2*N*TW))*1.06));cam.z=z;cam.x=sx(N/2,N/2);cam.y=sy(N/2,N/2)-10}
const _enter=enter;enter=function(a,rem){_enter(a,rem);try{fitCity()}catch(e){}};
const DEF_PERMS={adm:["home","mem","stg","usr","mgr","ban","tsk","rep","fin","sub","cor","mtg","dec","vis","med","plc","ntf","perm","cms"],sec:["home","cor","mtg","dec","tsk","vis","rep","sub","ntf"],fin:["home","fin","sub","rep","ntf"],med:["home","med","cms","sub","ntf"],lead:["home","mem","tsk","rep","med","ntf"],mem:["home","tsk","med","sub","ntf"],par:["home","tsk","med","sub","ntf"]};
if(!S.perms)S.perms=JSON.parse(JSON.stringify(DEF_PERMS));
if(!S.opt)S.opt={reg:true,guest:true};
if(!S.txt)S.txt={};
save();
const TXT_DEF={title:"مجموعة المجرة الكشفية والإرشادية",sub:"Al Majara Scout Group",
addr:"مركز التنمية الشبابية (نادي الطور) – طور سيناء – جنوب سيناء",
ph1:"01551014997",ph2:"01099951392",ph3:"12025550143",
fb:"https://www.facebook.com/share/19et5Cf9Xe/",ig:"https://www.instagram.com/almajrah.scout",
tt:"https://www.tiktok.com/@almajara.scuot",wa:"https://whatsapp.com/channel/0029VamABW5B4hdS8VdXiu2a",
welcome:"أهلاً بيك في مجموعة المجرة الكشفية والإرشادية"};
const tx=k=>(S.txt&&S.txt[k])||TXT_DEF[k];
const brandHTML=()=>`<div class="ctr"><img class="lg" src="${LG}" alt="شعار المجموعة" style="width:84px;height:84px"><h1>${esc(tx("title"))}</h1><small dir="ltr">${esc(tx("sub"))}</small></div>`;
if(!T_ALL.find(x=>x[0]==="perm"))T_ALL.push(["perm","🔐 "+TT("الصلاحيات","Permissions")]);
if(!T_ALL.find(x=>x[0]==="cms"))T_ALL.push(["cms","✏️ "+TT("نصوص الموقع","Site texts")]);
function tabsNow(){const keys=(S.perms&&S.perms[cur.t])||DEF_PERMS[cur.t]||["home"];
return T_ALL.filter(x=>keys.includes(x[0])).map(x=>x[0]==="mem"&&cur.t==="lead"?["mem","👥 "+TT("أعضاء مرحلتي","My stage members")]:x[0]==="med"&&cur.t!=="adm"&&cur.t!=="med"?["med","🎪 "+TT("الفعاليات والتدريبات","Events and training")]:x[0]==="sub"&&(cur.t==="mem"||cur.t==="par")?["sub","🎟️ "+TT("اشتراكاتي","My subscriptions")]:x)}
rd=function(){const e=$("#ds"),sc=e.scrollTop,Tl=tabsNow();if(!Tl.find(x=>x[0]===dt))dt="home";
const picH=cur.pic?`<img class="hdrpic" src="${cur.pic}" alt="">`:"";
const TYNEN={adm:"Administration",sec:"Secretariat",fin:"Finance",med:"Media",lead:"Leader",mem:"Member",par:"Parent"};
const dname=LANG==="ar"?(TYN[cur.t]||""):(TYNEN[cur.t]||"");
e.innerHTML=`<div class="box wide"><div class="dh"><h1>${picH}<img class="lg lgo" alt="" src="${LG}"> ${TT("لوحة","Dashboard")} ${esc(dname)} — ${esc(cur.n)}</h1>
<div class="row"><button data-a="sbt">☰ ${TT("القائمة","Menu")}</button><button data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button><button data-a="out">🚪 ${TT("خروج","Sign out")}</button><button data-a="dsx">⬅ ${TT("رجوع للمدينة","Back to the city")}</button></div></div>
<div class="tabs ${sbHide?"hide":""}">${Tl.map(x=>`<button data-a="tab" data-t="${x[0]}" class="${dt===x[0]?"on2":""}">${x[1]}</button>`).join("")}</div>
<div id="dc">${V[dt]?V[dt]():'<p class="hint">—</p>'}</div>${footerHTML()}</div>`;
e.scrollTop=sc;datalistFill()};
V.home=function(){const ok=okU(),mem=ok.filter(a=>a.t==="mem"),ld=ok.filter(a=>a.t==="lead"),par=ok.filter(a=>a.t==="par"),pend=S.users.filter(a=>a.st==="pend");
const inc=sum(S.rc,"am"),out=sum(S.ex,"am"),sbs=sum(S.sub,"am")+sum(S.act,"am"),debt=S.db.reduce((s,d)=>s+(d.am-d.pd),0);
if(cur.t==="adm"){const rpm=S.rp.filter(r=>ym(r.dt)===ym()).length;const k=(l,t)=>cn(l,ok.filter(a=>a.t===t).length,"cl",`data-k="${t}"`);
return `<div class="ct">${cn(TT("الأعضاء","Members"),mem.length,"cl",'data-k="mem"')}${cn(TT("القادة","Leaders"),ld.length,"cl",'data-k="lead"')}${cn(TT("أولياء الأمور","Parents"),par.length,"cl",'data-k="par"')}${k(TT("الإدارة","Admins"),"adm")}${k(TT("السكرتارية","Secretariat"),"sec")}${k(TT("المالية","Finance"),"fin")}${k(TT("الميديا","Media"),"med")}${cn(TT("طلبات التسجيل","Pending requests"),pend.length,"tabg",'data-t="mem"')}${cn(TT("تقارير الشهر","Reports this month"),rpm,"rpm")}${cn(TT("رصيد الخزنة","Treasury balance"),money(inc+sbs-out),"tabg",'data-t="fin"')}${cn(TT("الوارد","Income"),money(inc),"tabg",'data-t="fin"')}${cn(TT("الصادر","Expense"),money(out),"tabg",'data-t="fin"')}${cn(TT("اشتراكات","Subscriptions"),money(sbs),"tabg",'data-t="sub"')}${cn(TT("ديون متبقية","Outstanding debts"),money(debt),"tabg",'data-t="fin" data-f="db"')}</div>
<h3>${TT("المراحل (أعضاء + قادة)","Stages (members + leaders)")}</h3><div class="ct">${ST.map(g=>cn(esc(g),ok.filter(a=>a.g===g).length,"stgo",`data-g="${esc(g)}"`)).join("")}</div>
<div class="card"><h3>${TT("اختصارات","Quick actions")}</h3><div class="row"><button class="pri" data-a="addp" data-t="mem">➕ ${TT("إضافة عضو","Add member")}</button><button data-a="addp" data-t="adm">🛡️ ${TT("إضافة مدير","Add manager")}</button><button data-a="tab" data-t="rep">📑 ${TT("إنشاء تقرير","New report")}</button><button data-a="tabg" data-t="fin" data-f="rc">💰 ${TT("إضافة وارد","Add income")}</button><button data-a="tabg" data-t="fin" data-f="ex">💸 ${TT("إضافة صادر","Add expense")}</button><button data-a="tab" data-t="perm">🔐 ${TT("الصلاحيات","Permissions")}</button></div></div>`}
if(cur.t==="sec"){const rpm=S.rp.filter(r=>ym(r.dt)===ym()).length;
return `<div class="ct">${cn(TT("التقارير","Reports"),S.rp.length,"tabg",'data-t="rep"')}${cn(TT("تقارير الشهر","This month"),rpm,"rpm")}${cn(TT("المراسلات","Correspondence"),S.cor.length,"tabg",'data-t="cor"')}${cn(TT("الاجتماعات","Meetings"),S.mt.length,"tabg",'data-t="mtg"')}${cn(TT("القرارات","Decisions"),S.dc.length,"tabg",'data-t="dec"')}${cn(TT("المهام","Tasks"),S.tk.length,"tabg",'data-t="tsk"')}${cn(TT("الزوار","Visitors"),S.vs.length,"tabg",'data-t="vis"')}</div>
<div class="card"><h3>${TT("اختصارات السكرتارية","Secretariat shortcuts")}</h3><div class="row"><button class="pri" data-a="tab" data-t="rep">📑 ${TT("إنشاء تقرير","New report")}</button><button data-a="tab" data-t="cor">📨 ${TT("مراسلة","Correspondence")}</button><button data-a="tab" data-t="mtg">🗓️ ${TT("اجتماع","Meeting")}</button><button data-a="tab" data-t="dec">⚖️ ${TT("قرار","Decision")}</button><button data-a="tab" data-t="tsk">📋 ${TT("مهمة","Task")}</button></div></div>`}
if(cur.t==="fin")return `<div class="ct">${cn(TT("رصيد الخزنة","Treasury balance"),money(inc+sbs-out),"tabg",'data-t="fin"')}${cn(TT("الوارد","Income"),money(inc),"tabg",'data-t="fin" data-f="rc"')}${cn(TT("الصادر","Expense"),money(out),"tabg",'data-t="fin" data-f="ex"')}${cn(TT("ديون متبقية","Outstanding debts"),money(debt),"tabg",'data-t="fin" data-f="db"')}${cn(TT("اشتراكات","Subscriptions"),money(sbs),"tabg",'data-t="sub"')}</div>
<div class="card"><h3>${TT("اختصارات المالية","Finance shortcuts")}</h3><div class="row"><button class="pri" data-a="tabg" data-t="fin" data-f="rc">💰 ${TT("إضافة وارد","Add income")}</button><button data-a="tabg" data-t="fin" data-f="ex">💸 ${TT("إضافة صادر","Add expense")}</button><button data-a="tabg" data-t="fin" data-f="db">🧾 ${TT("إضافة دين","Add debt")}</button><button data-a="tab" data-t="sub">🎟️ ${TT("الاشتراكات","Subscriptions")}</button></div></div>`;
if(cur.t==="med"){const pe=[...S.ev,...S.tr].filter(x=>!x.ap).length;
return `<div class="ct">${cn(TT("بانتظار الاعتماد","Awaiting approval"),pe,"tabg",'data-t="med"')}${cn(TT("الفعاليات","Events"),S.ev.length,"tabg",'data-t="med"')}${cn(TT("التدريبات","Trainings"),S.tr.length,"tabg",'data-t="med"')}${cn(TT("نصوص الموقع","Site texts"),"✏️","tab",'data-t="cms"')}</div>
<div class="card"><h3>${TT("اختصارات الميديا","Media shortcuts")}</h3><div class="row"><button class="pri" data-a="tab" data-t="med">🎪 ${TT("إضافة فعالية","Add event")}</button><button data-a="tab" data-t="cms">✏️ ${TT("تعديل نصوص الموقع","Edit site texts")}</button></div></div>`}
if(cur.t==="mem"||cur.t==="par"){const p=cur.t==="mem"?cur:byId(cur.kid);return p?`<div class="card"><div class="who"><canvas id="hv" width="90" height="110"></canvas><div><h2>${esc(p.full)}</h2>${esc(p.g)}</div></div>${pdl(p,"all")}${pic(p)}</div>`+(cur.t==="mem"?`<button data-a="mylook">🧑‍🎨 ${TT("تعديل شخصيتي","Edit my character")}</button>`:"") :'<p class="warn">لا يوجد ابن مرتبط بحسابك.</p>'}
const mine=cur.t==="lead"?ok.filter(a=>a.g===cur.g):[];
return`<div class="ct">${cur.t==="lead"?cn(TT("أعضاء مرحلتي","My stage members"),mine.filter(a=>a.t==="mem").length,"tabg",'data-t="mem"'):""}${cn(TT("المهام","Tasks"),S.tk.length,"tabg",'data-t="tsk"')}${cn(TT("التقارير","Reports"),S.rp.length,"tabg",'data-t="rep"')}${cn(TT("الفعاليات","Events"),S.ev.length,"tabg",'data-t="med"')}</div>`};
V.med=function(){const pe=[...S.ev,...S.tr].filter(x=>!x.ap);
if(cur.t==="adm"||cur.t==="med"){
let h=pe.length?`<h3>⏳ ${TT("بانتظار الاعتماد","Awaiting approval")} (${pe.length})</h3><div class="tw"><table><tr><th>${TT("النوع","Type")}</th><th>${TT("العنوان","Title")}</th><th>${TT("بواسطة","By")}</th><th></th></tr>${pe.map(x=>`<tr><td>${S.ev.includes(x)?TT("فعالية","Event"):TT("تدريب","Training")}</td><td>${esc(x.ti)}</td><td>${esc(x.by||"")}</td><td><button class="sm pri" data-a="capp" data-c="${S.ev.includes(x)?"ev":"tr"}" data-i="${x.i}">✔ ${TT("اعتماد","Approve")}</button><button class="sm dng" data-a="cdel" data-c="${S.ev.includes(x)?"ev":"tr"}" data-i="${x.i}">🗑</button></td></tr>`).join("")}</table></div>`:"";
return h+crud("ev")+crud("tr")}
const l=S.ev.filter(x=>x.ap),t=S.tr.filter(x=>x.ap&&(x.gr==="الكل"||x.gr===cur.g||cur.t==="par"));
return`<h2>🎪 ${TT("الفعاليات والأنشطة","Events and activities")}</h2>${l.length?ctableRO("ev",l):'<p class="hint">'+TT("لا توجد.","None.")+'</p>'}<h2>🎓 ${TT("التدريبات","Training")}</h2>${t.length?ctableRO("tr",t):'<p class="hint">'+TT("لا توجد.","None.")+'</p>'}`};
V.perm=function(){const ROLES=[["adm","الإدارة"],["sec","السكرتارية"],["fin","المالية"],["med","الميديا"],["lead","القائد"],["mem","العضو"],["par","ولي الأمر"]];
let h=`<h2>🔐 ${TT("الصلاحيات","Permissions")}</h2><p class="note">${TT("اختار لكل نوع حساب الصفحات اللي يشوفها. أي تغيير بيتطبق على أصحاب النوع ده أول ما يدخلوا. المالك (الإدارة) بيفضل معاه كل الصفحات.","Pick the sections each account type can open. The owner keeps everything.")}</p>`;
ROLES.forEach(r=>{const cs=S.perms[r[0]]||[];
h+=`<div class="card"><h3>${r[1]}</h3><div class="fg">${T_ALL.map(s=>`<label class="chk"><input type="checkbox" data-perm="${r[0]}" value="${s[0]}" ${cs.includes(s[0])?"checked":""} ${r[0]==="adm"?"disabled":""}> ${s[1]}</label>`).join("")}</div></div>`});
h+=`<button class="pri" data-a="permsave">${TT("حفظ الصلاحيات","Save permissions")}</button>`;
h+=`<h3 style="margin-top:18px">${TT("نقل شخص بين اللوحات","Move a person between dashboards")}</h3><p class="hint">${TT("غيّر نوع الحساب من هنا وبيته في المدينة بيتنقل معاه.","Change the account type here; their house in the city moves with them.")}</p><div class="tw"><table><tr><th>${TT("الاسم","Name")}</th><th>${TT("اللوحة","Dashboard")}</th></tr>${okU().filter(a=>a.id!==1).map(a=>`<tr><td>${esc(a.n)}</td><td><select data-move="${a.id}">${ROLES.map(r=>`<option value="${r[0]}" ${a.t===r[0]?"selected":""}>${r[1]}</option>`).join("")}</select></td></tr>`).join("")}</table></div><button class="pri" data-a="movesave">${TT("حفظ النقل","Save moves")}</button>`;
return h};
ACT.permsave=function(){document.querySelectorAll("input[data-perm]").forEach(i=>{const r=i.dataset.perm;if(r==="adm")return;S.perms[r]=S.perms[r]||[];const k=i.value;const has=S.perms[r].includes(k);if(i.checked&&!has)S.perms[r].push(k);if(!i.checked&&has)S.perms[r]=S.perms[r].filter(x=>x!==k)});save();rd();toast(TT("تم حفظ الصلاحيات ✅","Permissions saved ✅"))};
ACT.movesave=function(){document.querySelectorAll("select[data-move]").forEach(s=>{const a=byId(+s.dataset.move);if(!a||a.id===1||a.t===s.value)return;a.t=s.value;
a.g=({adm:"قيادة عامة",sec:"السكرتارية",fin:"المالية",med:"الميديا"})[a.t]||a.g;
if(!a.g)a.g=ST[0];delete a.px;spawn(a)});save();rd();toast(TT("تم نقل الحسابات ✅","Accounts moved ✅"))};
V.cms=function(){const F=[["title","عنوان الموقع"],["sub","الاسم الإنجليزي"],["welcome","جملة الترحيب"],["addr","العنوان"],["ph1","تليفون الإدارة"],["ph2","تليفون المشرف العام"],["ph3","تليفون القائد العام"],["fb","لينك فيسبوك"],["ig","لينك إنستجرام"],["tt","لينك تيك توك"],["wa","لينك قناة واتساب"]];
return `<h2>✏️ ${TT("نصوص الموقع","Site texts")}</h2><p class="note">${TT("عدّل أي نص أو رقم من هنا من غير كود. اللي تسيبه فاضي بيرجع للقيمة الأصلية.","Edit any text or number here without code. Empty fields fall back to the default.")}</p>
<div class="fg">${F.map(f=>`<label>${f[1]}<input id="cms_${f[0]}" value="${esc(S.txt[f[0]]||TXT_DEF[f[0]]||"")}"></label>`).join("")}</div>
<div class="row"><button class="pri" data-a="cmssave">${TT("حفظ","Save")}</button><button data-a="cmsreset">${TT("رجوع للأصل","Reset to defaults")}</button></div>`};
ACT.cmssave=function(){["title","sub","welcome","addr","ph1","ph2","ph3","fb","ig","tt","wa"].forEach(k=>{const v=($("#cms_"+k)||{}).value;if(v===undefined)return;if(v.trim())S.txt[k]=v.trim();else delete S.txt[k]});save();toast(TT("تم الحفظ ✅","Saved ✅"));rd()};
ACT.cmsreset=function(){S.txt={};save();rd();toast(TT("رجعت للأصل","Defaults restored"))};
guestUI=function(){const n=okU().filter(a=>a.t==="mem").length,evs=S.ev.filter(x=>x.ap);
md(`${brandHTML()}<h3>${TT("أهلاً بيك","Welcome")}</h3><p>${esc(tx("welcome"))}</p>
<div class="ct"><div><b>${n}</b>${TT("عضو في المجموعة","members")}</div></div>
<h3>🎪 ${TT("الفعاليات والأنشطة","Events and activities")}</h3>${evs.length?`<ul>${evs.map(x=>`<li>${esc(x.ti)}<small>${esc(x.dt)} · ${esc(x.pl)}</small></li>`).join("")}</ul>`:'<p class="hint">'+TT("لا توجد فعاليات.","No events yet.")+'</p>'}
<h3>📞 ${TT("تواصل معنا","Contact us")}</h3>${footerHTML()}
<p class="hint">${TT("التدريبات وباقي الصفحات للأعضاء المسجلين فقط.","Training and the rest of the pages are for signed-in members only.")}</p>`)};
loginUI=function(msg){const e=$("#au");e.hidden=false;e.innerHTML=`<div class="box">
<div class="row" style="justify-content:space-between"><button class="sm" data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button>${S.opt.guest!==false?`<button class="sm" data-a="guest">👀 ${TT("تصفح كزائر","Browse as a guest")}</button>`:""}</div>
${brandHTML()}
<div class="card"><h2>${TT("تسجيل الدخول","Sign in")}</h2>${msg?`<p class="warn">${esc(msg)}</p>`:""}
<label>${TT("اسم المستخدم أو البريد","Username or email")}<input id="lu" autocomplete="username"></label>
<label>${TT("كلمة المرور","Password")}<input id="lp" type="password" autocomplete="current-password"></label>
<label class="chk"><input type="checkbox" id="lr" checked> ${TT("تذكرني","Remember me")}</label>
<label class="chk"><input type="checkbox" onchange="$('#lp').type=this.checked?'text':'password'"> ${TT("إظهار كلمة المرور","Show password")}</label>
<div class="row"><button class="pri" data-a="login">${TT("دخول","Sign in")}</button><button data-a="google">🔵 ${TT("تسجيل بحساب Google","Sign in with Google")}</button></div>
<div class="row" style="margin-top:8px">${S.opt.reg!==false?`<button data-a="regv">➕ ${TT("إنشاء حساب جديد","Create a new account")}</button>`:""}<button data-a="forgot">${TT("نسيت كلمة المرور؟","Forgot your password?")}</button></div>
<p class="hint">${TT("الحساب الجديد بيتفعّل بعد مراجعة الإدارة.","New accounts are activated after admin review.")}</p></div>
<div class="card"><h3>🧪 ${TT("حسابات تجريبية (كلمة المرور 1234)","Demo accounts (password 1234)")}</h3><div class="row">${DEMO.map(d=>`<button data-a="demo" data-u="${d[0]}">${d[1]}</button>`).join("")}</div>
<div class="row" style="margin-top:6px"><button class="sm dng" data-a="reset">${TT("إعادة ضبط بيانات التجربة","Reset demo data")}</button></div></div>${footerHTML()}</div>`};
footerHTML=function(){const SOCEN={"فيسبوك":"Facebook","إنستجرام":"Instagram","تيك توك":"TikTok","قناة واتساب":"WhatsApp Channel"};
const soc=[["📘","فيسبوك",tx("fb")],["📸","إنستجرام",tx("ig")],["🎵","تيك توك",tx("tt")],["💬","قناة واتساب",tx("wa")]].map(x=>`<a class="btn sm" href="${x[2]}" target="_blank" rel="noopener">${x[0]} ${LANG==="ar"?x[1]:(SOCEN[x[1]]||x[1])}</a>`).join("");
return `<div class="foot"><div class="soc">${soc}</div>
<div class="soc"><a class="btn sm" href="tel:${tx("ph1")}">📞 ${TT("الإدارة","Admin")} · <span dir="ltr">${esc(tx("ph1"))}</span></a><a class="btn sm" href="tel:${tx("ph2")}">📞 ${TT("قائدة ريم (المشرف العام)","Reem (Supervisor)")} · <span dir="ltr">${esc(tx("ph2"))}</span></a><a class="btn sm" href="tel:${tx("ph3")}">📞 ${TT("قائد محمد أبو عوف (القائد العام)","Mohamed (Leader)")} · <span dir="ltr">${esc(tx("ph3"))}</span></a></div>
<div class="ctr"><small><b>${esc(tx("title"))}</b> · ${esc(tx("sub"))}<br>${esc(tx("addr"))}</small></div></div>`};
