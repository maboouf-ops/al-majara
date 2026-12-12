(function(){
"use strict";
/* part 1: core, i18n, login */
var D=document,W=window;
function q(s,r){return (r||D).querySelector(s)}
function qa(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function T(t){try{return W.toast(t)}catch(e){}}
function S(){return W.STATE||STATE}
function me(){try{return myUser()}catch(e){return null}}
function roleTxt(){try{return myTitle?myTitle():(roleName?roleName(myRole()):"زائر")}catch(e){return "زائر"}}
function isG(){try{return isGuest()}catch(e){return !S().user}}
function coins(){try{return Number(S().coins)||0}catch(e){return 0}}
function isAdm(){try{return !!(canManage&&canManage())}catch(e){return false}}
function money(n){return Number(n||0).toLocaleString("en-US")+(LANG==="ar"?" ك.م":" M.C")}
function nowAr(d){try{return (d||new Date()).toLocaleString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}catch(e){return ""}}
function timeAr(d){try{return (d||new Date()).toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
var LANG="ar";try{LANG=localStorage.getItem("mj-lang")||"ar"}catch(e){}
function TT(ar,en){return LANG==="ar"?ar:en}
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

function setLang(l){
  LANG=l;try{localStorage.setItem("mj-lang",l)}catch(e){}
  try{applyDir()}catch(e){}
  buildLogin();refreshDrawer();renderDash();renderShop();renderNotif();renderData();renderContact();
  try{applyI18n()}catch(e){}
}
var BADGE_URL='data:image/png;base64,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wq6nTv/rAQCCmi55AwC28KB1JY7ZZiXxyvTlxtBQmqb333//V7/6L7du3To1NfW9731vamqqubKSJAmySRLNhJa98UhIUmrvPZcWhBBRxL3KcP/boadeAxCmMCDXQ8wwggNw60eGvTkr0OqxfwbUf7/3CPRQGEEQ8kaHWQTCXv1OoAN24Wr3JwAM+zUAEAQo1rFib6vovL2vDusIbQZ4711YsLcm53QcI6LJMhFFSRQ5T1naSdN0aWnpvgce3LJl21/91V/VBxojE5sWFhZePnV6+tLlz3zmM/v372u12isL84qNdWVR5AgECLbIQzK//Zh69/A9juWXxQftof3SCH7vURRJFcnKYDvNNmzYcO+99z725UcB4Cc/eeqtt96anp723ltTjIyM3Hnn0c2bNxdF8d1//McssLtQSa0kKgL2rmcW3pftAQBa71Liuq/F72e81w3QWhd5LpVSSpVFESeJ1rp77ergxAQClWV56NChT3/607t27ep00rm5ucWlpZdffnl6cnJweHj79h3e+6WlpU67GbOzJguyw70dzwfAHd768f96H4oopdRaSxU5kdQaA0888diXvvSl5eXl55577tlnf7q4uAjeb92x4xMPPXDnnXeurTUnJiZ27tz5zW9/+9vf+yEJAY4BUevEM5FnHUVB7n5d1PgPJoHeGT16gLda676ykbTWNhqNXTt3DjUamzdtmJube+ONNyqVyoMPPviFL3wBAL71re+cPHmyubYWx3GWZUKIer1uyhzLzLvCWvubzZv1+HV3Ye8aoaXsnCNGiHSr1bpy5cqZM2d+8pOfvPzyy97bDRs2fPazn/385z+fZ90rV6547yYmJiYnJy9cuMCeKlFCAkrbw1UBcx+OduN3fBD98t+nCNOmELYoVJxs3Lhx7969995z99XZmW3btu3YsePixYvT09POOWvtXXfd9Rd/8Rd5nr90/LhSqtFoBKFq9s47Q+EyfjjxoSQQ9NnUxKg1k7M/e/a5qYuTS0sL1SS+/fa7H3nkkSN33L60tHTt2rVf/OIXmzZt2rRp86VLM5dnrsig54SoBEqJAe5pTXFj6b/vif6HkEKh59Y/keu7hMHGQGt5eWBsxFtD3n32M5/es2fP6dMnJy9cePX0K0qpVqt1+PBhIcSJEyeuXbv2ta99bd++PWtrq5cvXy7Kgpm9Y/KevOf3Lbn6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NwaVEiryxjjn6kPDWZalaSp1VK1Wm6utn/z02VOnTg8MDDjnl5dXzp07t2vXLqFkrVHfsmnjo48+ysxnz565ePHikSOH2fu02y7ydGhgaHR4iNi1Wi0hUETKWitRDNTrDL65smSLHKQQUYSIDHTk3ruf+PIX2VNR2sHBwaWlpddee63Ms1anfejAwT/+0qOjwyOXr8xempom4Hq1duTIHbbMV1ZWLp6/sP+2vdu2bp6amrKmaK4uj46Me+uefuanL7300kMPPfTII4/89KfPLszPKxXt379/YmKi203XVlYFQ1FmzDw0MJinXURE6fM892adgywUQt8O93c/9oT4iI1ADDqKrDVeACrFzuV55kujaw1mbrVak5OTLJCIVlZWBgYHN0yMb9myhcETkXPm8Se+PD4+fuzYi9euXRsaGoqiSGtdrVastVGstNZaqmtXryCzkrIsuoONxoax8WqjUavVoGcAySbPIq0eeuC+B+67//vf/8djL57YsmXLzp07d+/chQwnT5/atm3bw5//wlNPPfXD7/9gdnq6Nji4c+fOgYGBdrt9/vz5xYW5e+6+c/fu3a+9+mpjYGB2dnb/vgPMXK/XX3zxxY0bN37mM5+pVGoXL16cm5vbsWPH5PkL586dW1tZqQ3W2XEljlrNVUAKzVHwPrggWmuBydl3Z1a8jYb2242PWAIBWFsAAPgg5il8WQKgzTo2SgCxubaitRYCEaWSgohuv/3253/2bGu1+fgTj33mM585efLk9OTUN/63/926cmZmptFoRFEEnmpJZc+uHYF3/+d//uc7t2557tmfrC4vx3EspVxeXKomSem9kEooFcdxtVrN83z20szrZ868fubMgQMHNm/eHCnlrdu5fYe37vKlmYW5+dENG5rN5pUrV2ZnZ0trEHFhYaHZbD54/wNP//gnnbXW8uJSWZYTExMD9calS5eOHTs2Nja2d+9eKeXo6Oji4uKpU6dazbWkmrCnWEemKGxY6/jAPEFEdNZiD5D57onyv/ou7N2D10vFDIxADgic90RJeApNkaUdcerkiUuXLu3Yuf2ee+5J0/TEiRMX3npr//79lWo8MTGhZDQ4ODh35Roi1ut1Irpy5crExg0HDx5EcMePHWPm5eXlsiydc8SQJNqzLYqCiDZt2nTHHXdMTGxi5tdee+3MmTPNZrPRaIS9UqfTsdbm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';
var LOGO='<img src="'+BADGE_URL+'" alt="شعار مجموعة المجرة">';
var PHONE=[];
var SOC=[["📘","فيسبوك","https://www.facebook.com/share/19et5Cf9Xe/"],["📸","إنستجرام","https://www.instagram.com/almajrah.scout"],["🎵","تيك توك","https://www.tiktok.com/@almajara.scuot"],["💬","قناة واتساب","https://whatsapp.com/channel/0029VamABW5B4hdS8VdXiu2a"]];
var SOCEN={"فيسبوك":"Facebook","إنستجرام":"Instagram","تيك توك":"TikTok","قناة واتساب":"WhatsApp Channel"};
function footerHTML(){
  var soc=SOC.map(function(x){return '<a class="btn sm" href="'+x[2]+'" target="_blank" rel="noopener">'+x[0]+' '+(LANG==="ar"?x[1]:(SOCEN[x[1]]||x[1]))+'</a>'}).join("");
  var tel=PHONE.map(function(x){return '<a class="btn sm" href="tel:'+x[1]+'">📞 '+(LANG==="ar"?x[0]:x[0])+' · <span dir="ltr">'+x[1]+'</span></a>'}).join("");
  return '<div class="foot"><div class="soc">'+soc+'</div><div class="soc">'+tel+'</div><div class="ctr"><small><b>مجموعة المجرة الكشفية والإرشادية</b> · Al Majara Scout Group<br>مركز التنمية الشبابية (نادي الطور) – طور سيناء – جنوب سيناء</small></div></div>';
}
/* ---------------- login ---------------- */
var DEMOS=[["owner","👑 المالك"],["super","⭐ المشرف العام"],["sec","📝 سكرتارية"],["fin","💰 مالية"],["media","📷 ميديا"],["lead","🧭 قائد (أشبال)"],["mem","⚜️ عضو (أشبال)"],["parent","👪 ولي أمر"],["pending1","⏳ pending1"]];
function buildLogin(){
  var el=q("#login");if(!el)return;
  el.innerHTML='<div class="box">'
   +'<div class="row" style="justify-content:space-between;margin-bottom:6px"><button class="sm" data-rf="lang">🌐 '+(LANG==="ar"?"English":"العربية")+'</button><button class="sm" data-rf="guest">👀 '+TT("تصفح كزائر","Browse as a guest")+'</button></div>'
   +'<div class="ctr"><div class="lg">'+LOGO+'</div><h1>'+TT("مجموعة المجرة الكشفية والإرشادية","Al Majara Scout Group")+'</h1><small dir="ltr">Al Majara Scout Group</small></div>'
   +'<div class="card"><h2>'+TT("تسجيل الدخول","Sign in")+'</h2><div id="lmsg" class="msg"></div>'
   +'<label>'+TT("اسم المستخدم أو البريد","Username or email")+'<input id="lu" autocomplete="username" autocapitalize="none" spellcheck="false"></label>'
   +'<label>'+TT("كلمة المرور","Password")+'<input id="lp" type="password" autocomplete="current-password"></label>'
   +'<label class="chk"><input type="checkbox" id="lr" checked> '+TT("تذكرني","Remember me")+'</label>'
   +'<label class="chk"><input type="checkbox" id="lshow"> '+TT("إظهار كلمة المرور","Show password")+'</label>'
   +'<div class="row"><button class="pri" id="lgo">'+TT("دخول","Sign in")+'</button><button id="lgoogle">🔵 '+TT("تسجيل بحساب Google","Sign in with Google")+'</button></div>'
   +'<div class="row" style="margin-top:8px"><button id="lnew">➕ '+TT("إنشاء حساب جديد","Create a new account")+'</button><button id="lforgot">'+TT("نسيت كلمة المرور؟","Forgot your password?")+'</button></div>'
   +'<p class="hint">'+TT("الحساب الجديد بيتفعّل بعد مراجعة الإدارة.","New accounts are activated after admin review.")+'</p></div>'
   +'<div class="card"><h3>🧪 '+TT("حسابات تجريبية (كلمة المرور 1234)","Demo accounts (password 1234)")+'</h3><div class="row">'
   +DEMOS.map(function(d){return '<button data-demo="'+d[0]+'">'+d[1]+'</button>'}).join("")
   +'</div><small>'+TT('كل حساب بيفتح واجهته. حساب "pending1" مسجّل وبانتظار اعتمادك من لوحة الإدارة.','Each account opens its own dashboard. "pending1" is registered and waiting for approval.')+'</small>'
   +'<div class="row" style="margin-top:6px"><button class="sm dng" id="lreset">'+TT("إعادة ضبط التجربة","Reset demo data")+'</button></div></div>'
   +footerHTML()+'</div>';
  var go=q("#lgo"),lp=q("#lp"),lu=q("#lu");
  if(go)go.onclick=function(){try{doLogin()}catch(e){}};
  if(lp)lp.onkeydown=function(e){if(e.key==="Enter"){try{doLogin()}catch(er){}}};
  var sh=q("#lshow");if(sh)sh.onchange=function(){if(lp)lp.type=sh.checked?"text":"password"};
  var rm=q("#lr");if(rm)rm.onchange=function(){try{if(rm.checked&&lu.value)localStorage.setItem("mj-user",lu.value);else localStorage.removeItem("mj-user")}catch(e){}};
  qa("[data-rf]").forEach(function(b){
    b.onclick=function(){
      if(b.dataset.rf==="lang")setLang(LANG==="ar"?"en":"ar");
      else if(b.dataset.rf==="guest"){try{loginAsGuest()}catch(e){}}
    };
  });
  qa("[data-demo]").forEach(function(b){
    b.onclick=function(){
      var u=b.dataset.demo;
      if(lu)lu.value=u;if(lp)lp.value="1234";
      try{doLogin()}catch(e){}
    };
  });
  var gl=q("#lgoogle");if(gl)gl.onclick=function(){loginModal('<h2>🔵 الدخول بحساب Google</h2><p class="hint">الدخول بـ Google محتاج ربط حقيقي بسيرفر ومفاتيح، ودي حاجة مش موجودة في النسخة اللي على جهازك. سجّل دخول باسم المستخدم وكلمة المرور، أو كلّم الإدارة لو نسيت بياناتك.</p><div class="row"><button class="pri" data-x="1">تمام</button></div>')};
  var fg=q("#lforgot");if(fg)fg.onclick=function(){loginModal('<h2>🔑 نسيت كلمة المرور</h2><p class="hint">في النظام الحقيقي هيوصلك رابط على بريدك. دلوقتي كلّم الإدارة وهي تعيد ضبطها لك من لوحة التحكم.</p>'+footerHTML()+'<div class="row"><button class="pri" data-x="1">تمام</button></div>')};
  var nw=q("#lnew");if(nw)nw.onclick=function(){signupSheet()};
  var rs=q("#lreset");if(rs)rs.onclick=function(){
    loginModal('<h2>⚠️ إعادة ضبط التجربة</h2><p class="hint">ده بيمسح كل حاجة محفوظة على الجهاز: الحسابات اللي عدّلتها، الكوين، الأراضي، البيوت، شكل الشخصية، والإشعارات — ويرجع النسخة الأصلية.</p><div class="row"><button class="pri" data-reset="1">امسح وأرجع الأصلي</button><button data-x="1">إلغاء</button></div>');
  };
  try{if(LANG==="ar"){var sv=localStorage.getItem("mj-user");if(sv&&lu)lu.value=sv}}catch(e){}
}
function loginModal(html){
  var old=q("#reflm");if(old)old.remove();
  var w=D.createElement("div");w.id="reflm";w.innerHTML='<div class="mbox">'+html+'</div>';
  w.onclick=function(e){if(e.target===w)w.remove()};
  D.body.appendChild(w);
  qa("[data-x]",w).forEach(function(b){b.onclick=function(){w.remove()}});
  qa("[data-reset]",w).forEach(function(b){b.onclick=function(){try{localStorage.removeItem("majarra3d-v1");localStorage.removeItem("mj-user");localStorage.removeItem("mj-lang")}catch(e){};location.reload()}});
  return w;
}
function signupSheet(){
  var stg=(typeof stageOptions==="function"?stageOptions():["أشبال","براعم","زهرات","جوالة"]).map(function(g){return '<option>'+esc(g)+'</option>'}).join("");
  var w=loginModal('<h2>➕ إنشاء حساب جديد</h2>'
   +'<p class="hint">بياناتك هتتراجع من الإدارة قبل اعتماد الحساب.</p>'
   +'<label>الاسم الرباعي<input id="su_full"></label>'
   +'<label>اسم المستخدم<input id="su_u" autocapitalize="none"></label>'
   +'<label>البريد الإلكتروني<input id="su_em" type="text" dir="ltr"></label>'
   +'<label>الهاتف<input id="su_ph" type="text" dir="ltr"></label>'
   +'<label>كلمة المرور<input id="su_pw" type="password"></label>'
   +'<label>نوع الحساب<select id="su_t"><option value="mem">عضو</option><option value="lead">قائد</option><option value="par">ولي أمر</option></select></label>'
   +'<label>المرحلة الكشفية<select id="su_g">'+stg+'</select></label>'
   +'<div class="row"><button class="pri" id="su_go">إرسال بياناتك للمراجعة</button><button data-x="1">رجوع</button></div>');
  qa("[data-x]",w).forEach(function(b){b.onclick=function(){w.remove()}});
  q("#su_go",w).onclick=function(){
    var f=q("#su_full",w).value.trim(),u=q("#su_u",w).value.trim().toLowerCase(),pw=q("#su_pw",w).value;
    if(f.length<4)return T("اكتب الاسم الرباعي");
    if(u.length<3)return T("اسم المستخدم ٣ حروف على الأقل");
    if(!pw)return T("اكتب كلمة مرور");
    var list=(typeof userList==="function")?userList():S().users;
    if(list.some(function(x){return String(x.u||"").toLowerCase()===u}))return T("اسم المستخدم محجوز — اختار تاني");
    var row={id:"u"+Date.now(),u:u,pw:pw,full:f,em:q("#su_em",w).value.trim(),ph:q("#su_ph",w).value.trim(),
      t:q("#su_t",w).value,g:q("#su_g",w).value,r:"",st:"pend",reg:Date.now(),by:"تسجيل ذاتي"};
    list.push(row);
    try{S().users=list}catch(e){}
    try{saveState()}catch(e){}
    try{list.forEach(function(a){if(isAdminType(a.t))notify(a.u,{title:"طلب تسجيل جديد",body:f+" ("+u+") طلب حساب — راجعه من طلبات التسجيل.",kind:"reg"})})}catch(e){}
    w.remove();
    var lm=q("#lmsg");if(lm){lm.textContent="تم إرسال طلبك — بيتفعّل بعد مراجعة الإدارة";lm.className="msg warn"}
    T("طلبك اتبعت للإدارة ✅");
  };
}

/* part 2: drawer + clock + dashboard */
var NAVITEMS=[
  ["📊","لوحتي",function(){openDash()}],
  ["🛍","المتجر",function(){openShop()}],
  ["🔔","الإشعارات",function(){openNotif()}],
  ["🧑‍🎨","شخصيتي",function(){closeAll();try{openCustom()}catch(e){}}],
  ["🌐","English",function(){setLang(LANG==="ar"?"en":"ar")}],
  ["📞","اتصال",function(){openContact()}],
  ["🚪","خروج",function(){closeAll();try{logout()}catch(e){}}],
  ["🗺","خريطة المدينة",function(){closeAll();try{openMap()}catch(e){}}],
  ["🗂","بياناتي",function(){openData()}]
];
function ensureDrawer(){
  if(q("#refdrawer"))return;
  var sc=D.createElement("div");sc.id="refscrim";sc.onclick=closeDrawer;D.body.appendChild(sc);
  var d=D.createElement("div");d.id="refdrawer";d.innerHTML='<div class="prof"></div><nav></nav><div class="clock"></div>';D.body.appendChild(d);
  refreshDrawer();
}
function drawerOpen(){var d=q("#refdrawer"),s=q("#refscrim");if(d)d.classList.add("on");if(s)s.classList.add("on")}
function closeDrawer(){var d=q("#refdrawer"),s=q("#refscrim");if(d)d.classList.remove("on");if(s)s.classList.remove("on")}
function toggleDrawer(){ensureDrawer();var d=q("#refdrawer");if(d&&d.classList.contains("on"))closeDrawer();else drawerOpen()}
function refreshDrawer(){
  var d=q("#refdrawer");if(!d)return;
  var u=me(),nm=u?(u.full||u.u||"مستخدم"):"زائر",rl=roleTxt();
  var ini=String(nm||"ز").trim().charAt(0);
  var ph="";try{ph=photoOf(S().user)}catch(e){}
  var pr=q(".prof",d);if(pr)pr.innerHTML='<div class="av">'+(ph?'<img src="'+ph+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">':esc(ini))+'</div><div style="min-width:0"><div class="nm">'+esc(nm)+'</div><div class="rl">'+esc(rl)+(u&&u.g?' · '+esc(u.g):'')+'</div></div>';
  var nv=q("nav",d);
  if(nv){
    var nots=0;try{nots=unreadCount()}catch(e){}
    nv.innerHTML=NAVITEMS.map(function(it,i){
      var badge=(i===2&&nots)?'<span class="bd">'+(nots>9?"9+":nots)+'</span>':'';
      var lb=it[1];if(i===4)lb=(LANG==="ar"?"English":"العربية");
      return '<button data-nav="'+i+'"><i>'+it[0]+'</i><span>'+lb+'</span>'+badge+'</button>';
    }).join("");
    qa("[data-nav]",nv).forEach(function(b){b.onclick=function(){var f=NAVITEMS[+b.dataset.nav];closeDrawer();if(f)f[2]()}});
  }
  var ck=q(".clock",d);if(ck)ck.innerHTML='<b>'+nowAr()+'</b>'+timeAr()+' · مدينة المجرة';
}
setInterval(function(){var d=q("#refdrawer");if(!d||!d.classList.contains("on"))return;var ck=q(".clock",d);if(ck)ck.innerHTML='<b>'+nowAr()+'</b>'+timeAr()+' · مدينة المجرة'},1000);
/* ---------------- overlays ---------------- */
function ov(id){
  var el=q("#"+id);
  if(!el){el=D.createElement("div");el.id=id;el.className="refov";D.body.appendChild(el)}
  return el;
}
function closeAll(){
  qa(".refov").forEach(function(e){e.classList.remove("on")});
  closeDrawer();
}
function openDash(){var el=ov("refds");el.classList.add("on");renderDash();el.scrollTop=0;try{applyI18n()}catch(e){}}
function openShop(){var el=ov("refshop");el.classList.add("on");renderShop();el.scrollTop=0;try{applyI18n()}catch(e){}}
function openNotif(){var el=ov("refnotif");el.classList.add("on");renderNotif();el.scrollTop=0;try{applyI18n()}catch(e){}}
function openData(){var el=ov("refdata");el.classList.add("on");renderData();el.scrollTop=0;try{applyI18n()}catch(e){}}
function openContact(){var el=ov("refcontact");el.classList.add("on");renderContact();el.scrollTop=0;try{applyI18n()}catch(e){}}
function runAct(fn){closeAll();setTimeout(function(){try{fn()}catch(e){T("مش قادر أفتح الشاشة دي دلوقتي")}},40)}
/* ---------------- dashboard ---------------- */
var QUICK=[
  ["🛍","المتجر",function(){openShop()}],
  ["🧑‍🎨","شخصيتي",function(){runAct(function(){openCustom()})}],
  ["🗺","خريطة المدينة",function(){runAct(function(){openMap()})}],
  ["🏠","بيتي",function(){runAct(function(){openHousePanel()})}],
  ["👕","خزانتي",function(){runAct(function(){openCloset()})}],
  ["🤝","الفرق",function(){runAct(function(){openTeams()})}],
  ["📅","الاجتماعات",function(){runAct(function(){openMeetings()})}],
  ["📌","ساحة الإعلانات",function(){runAct(function(){openAnns()})}],
  ["🗂","بياناتي",function(){openData()}],
  ["📞","اتصال",function(){openContact()}]
];
function adminActions(){
  var a=[];
  a.push(["👥","لوحة التحكم — كل الحسابات",function(){runAct(function(){openUsersPanel()})}]);
  a.push(["📝","طلبات التسجيل",function(){runAct(function(){openRegPanel()})}]);
  a.push(["✋","طلبات دخول المقرات",function(){runAct(function(){openReqPanel()})}]);
  a.push(["💼","طلبات الشغل",function(){runAct(function(){openJobsAdmin()})}]);
  a.push(["➕","إضافة عضو أو قائد",function(){runAct(function(){openAddMember()})}]);
  if(typeof isStorekeeper==="function"&&isStorekeeper())a.push(["📦","المخزن",function(){runAct(function(){openWarehouse()})}]);
  a.push(["🔁","نقل الملكية",function(){runAct(function(){openTransfersPanel()})}]);
  a.push(["🏗️","أراضي للبيع",function(){runAct(function(){openSalePanel()})}]);
  a.push(["🧾","أدوات إضافية",function(){runAct(function(){openDualPanel()})}]);
  a.push(["🏙️","موقع مدينة المجرة",function(){runAct(function(){openCitySite()})}]);
  a.push(["🏛️","الموقع القديم",function(){runAct(function(){openAdminSite()})}]);
  return a;
}
function renderDash(){
  var el=q("#refds");if(!el)return;
  var u=me(),nm=u?(u.full||u.u):"زائر",rl=roleTxt();
  var owned=(S().owned||[]).length,car=S().car?S().car.name:"—",job=S().job?S().job.title:"—";
  var nots=0;try{nots=unreadCount()}catch(e){}
  var h='<div class="box"><div class="dh"><h1>📊 '+TT("لوحتي","My dashboard")+'</h1>'
   +'<button data-d="drawer">☰ '+TT("القائمة","Menu")+'</button>'
   +'<button data-d="lang">🌐 '+(LANG==="ar"?"English":"العربية")+'</button>'
   +'<button data-d="out">🚪 '+TT("خروج","Sign out")+'</button>'
   +'<button data-d="back">⬅ '+TT("رجوع للعالم","Back to the world")+'</button></div>';
  h+='<div class="card" style="display:flex;gap:12px;align-items:center"><div style="width:56px;height:56px;border-radius:50%;background:#ffffff18;border:2px solid var(--gold);display:grid;place-items:center;font-size:22px;color:#ffe9a8;font-weight:800;flex:none">'+esc(String(nm||"ز").trim().charAt(0))+'</div><div style="flex:1;min-width:0"><h2 style="margin:0;font-size:1rem">'+esc(nm)+'</h2><small>'+esc(rl)+(u&&u.g?' · '+esc(u.g):'')+'</small></div></div>';
  h+='<div class="ct">'
   +'<div><b>'+money(coins())+'</b>'+TT("رصيدك","Your balance")+'</div>'
   +'<div><b>'+owned+'</b>'+TT("أراضي وبيوت","Plots and houses")+'</div>'
   +'<div><b>'+esc(car)+'</b>'+TT("عربيتك","Your car")+'</div>'
   +'<div><b>'+esc(job)+'</b>'+TT("وظيفتك","Your job")+'</div>'
   +'<button class="cn" data-d="notif"><b>'+nots+'</b>'+TT("الإشعارات","Notifications")+'</button>';
  if(isAdm()){
    var tot=0,pend=0;try{tot=userList().length;pend=userList().filter(function(x){return String(x.st||"ok")==="pend"}).length}catch(e){}
    h+='<div><b>'+tot+'</b>'+TT("الحسابات","Accounts")+'</div><div><b>'+pend+'</b>'+TT("طلبات تسجيل","Pending signups")+'</div>';
    try{var rq=pendingReqCount();if(rq)h+='<button class="cn" data-d="req"><b>'+rq+'</b>'+TT("طلبات مقرات","HQ requests")+'</button>'}catch(e){}
  }
  h+='</div>';
  if(isG())h+='<div class="note">انت داخل كزائر — بتتفرج وتتمشى بس. سجّل حساب عشان تشتري وتبني وتشتغل.</div>';
  h+='<div class="sect-h"><h3>⚡ '+TT("اختصارات","Quick actions")+'</h3></div><div class="grid">'
   +QUICK.map(function(a,i){return '<button data-q="'+i+'"><span>'+a[0]+'</span>'+a[1]+'</button>'}).join("")+'</div>';
  if(isAdm()){
    var AA=adminActions();
    h+='<div class="sect-h"><h3>🛡️ '+TT("الإدارة","Administration")+'</h3></div><div class="grid">'
     +AA.map(function(a,i){return '<button data-ad="'+i+'"><span>'+a[0]+'</span>'+a[1]+'</button>'}).join("")+'</div>';
  }
  h+='<div class="sect-h"><h3>⚙️ '+TT("إعدادات","Settings")+'</h3></div><div class="card">'
   +'<div class="row" style="display:flex;gap:8px;flex-wrap:wrap">'
   +'<button class="btn sm" data-d="time">⏱️ '+(S().dayMode==="fast"?"الوقت سريع (للتجربة)":"الوقت حقيقي زي الموبايل")+'</button>'
   +(isAdmRole()?'<button class="btn sm" data-d="import">⬆️ استيراد ملف الأعضاء (JSON)</button>'
   +'<button class="btn sm dng" data-d="reset">🧹 إعادة ضبط العالم</button>':'')
   +'</div><p class="hint">العالم والحسابات والفلوس كلها محفوظة على جهازك بس — مفيش سيرفر ومفيش بيانات بتطلع من الموبايل.</p></div>'
   +'</div>';
  el.innerHTML=h;
  qa("[data-d]",el).forEach(function(b){b.onclick=function(){
    var k=b.dataset.d;
    if(k==="drawer"){ensureDrawer();drawerOpen()}
    else if(k==="lang")setLang(LANG==="ar"?"en":"ar");
    else if(k==="out"){closeAll();try{logout()}catch(e){}}
    else if(k==="back")closeAll();
    else if(k==="notif")openNotif();
    else if(k==="req")runAct(function(){openReqPanel()});
    else if(k==="time"){S().dayMode=(S().dayMode==="fast")?"real":"fast";try{saveState()}catch(e){};T(S().dayMode==="fast"?"الوقت بقى سريع للتجربة ⏩":"رجعنا للوقت الحقيقي ⏱️");renderDash()}
    else if(k==="import"){var f=q("#fMem");if(f)f.click()}
    else if(k==="reset"){if(confirm("هيتمسح كل حاجة محفوظة على الجهاز — أراضي، بيوت، عربيات، كوين، شكل الشخصية. نكمل؟")){try{localStorage.removeItem("majarra3d-v1")}catch(e){};location.reload()}}
  }});
  qa("[data-q]",el).forEach(function(b){b.onclick=function(){var f=QUICK[+b.dataset.q];if(f)f[2]()}});
  qa("[data-ad]",el).forEach(function(b){b.onclick=function(){var f=adminActions()[+b.dataset.ad];if(f)f[2]()}});
}

/* part 3: shop, notifications, data, contact, character */
var PICON={h_s:"🏠",h_m:"🏡",h_l:"🏘️",c_pick:"🛻",c_suv:"🚙",c_mini:"🚗",i_tee:"👕",i_cap:"🧢",i_bag:"🎒",i_flag:"🚩",i_lamp:"🏮",i_tent:"⛺",i_rope:"🪢",i_staff:"🥢"};
function shopIcon(sec,id){return PICON[id]||(sec==="house"?"🏠":(sec==="car"?"🚗":"🎒"))}
function renderShop(){
  var el=q("#refshop");if(!el)return;
  var P=[];try{P=products()}catch(e){}
  var h='<div class="box"><div class="dh"><h1>🛍 '+TT("المتجر","Shop")+'</h1>'
   +'<button data-s="back">⬅ '+TT("رجوع للعالم","Back")+'</button><button data-s="drawer">☰ '+TT("القائمة","Menu")+'</button></div>';
  h+='<div class="card"><div class="row" style="display:flex;justify-content:space-between;font-weight:800;flex-wrap:wrap;gap:8px"><span>'+TT("رصيدك","Your balance")+': <b style="color:var(--gold)">'+money(coins())+'</b></span><span>🪙 '+TT("كوين مجراوي","Magara coin")+'</span></div>'
   +'<p class="hint">'+TT("الأسعار بالكوين المجراوي (ك.م). اللي تشتريه بيظهر في العالم على طول.","Prices are in Magara coins (M.C). What you buy shows up in the world right away.")+'</p></div>';
  if(isG())h+='<div class="note">'+TT("انت زائر — سجّل حساب عشان تشتري.","You are a guest — sign in to buy.")+'</div>';
  ["house","car","item"].forEach(function(sec){
    var list=P.filter(function(p){return p.section===sec});
    if(!list.length)return;
    h+='<div class="fl">'+(sec==="house"?"🏠 بيوت":(sec==="car"?"🚗 عربيات":"🎒 أدوات ومعدات"))+' ('+list.length+')</div>';
    list.forEach(function(p){
      h+='<div class="item"><div class="ic2">'+shopIcon(sec,p.id)+'</div><div class="tx"><b>'+esc(p.name)+'</b><small>'+esc(p.section==="house"?"بيت جاهز في حارتك":(p.section==="car"?"عربية تسوقها في المدينة":"حاجة في خزانتك"))+'</small></div>'
       +'<div class="pr">'+money(p.price)+'</div>'
       +'<button data-buy="'+esc(p.id)+'" '+(isG()?"disabled style=\"opacity:.5\"":"")+'>'+TT("اشتري","Buy")+'</button></div>';
    });
  });
  h+='<div class="row" style="display:flex;gap:8px;margin-top:12px"><button class="lbtn" data-s="back">'+TT("رجوع","Back")+'</button></div></div>';
  el.innerHTML=h;
  qa("[data-s]",el).forEach(function(b){b.onclick=function(){
    if(b.dataset.s==="back")closeAll();else if(b.dataset.s==="drawer"){ensureDrawer();drawerOpen()}
  }});
  qa("[data-buy]",el).forEach(function(b){b.onclick=function(){
    if(isG())return T("سجّل حساب الأول");
    var id=b.dataset.buy;
    var price=0;try{var it=products().filter(function(x){return x.id===id})[0];price=it?Number(it.price):0}catch(e){}
    if(coins()<price)return T("الكوين مش كفاية — ناقصك "+money(price-coins()));
    W.__refShopBusy=1;
    try{buyProduct(id)}catch(e){T("الشراء مش تمام — جرّب تاني")}
    W.__refShopBusy=0;
    renderShop();refreshDrawer();
  }});
}
/* ---------------- notifications ---------------- */
function renderNotif(){
  var el=q("#refnotif");if(!el)return;
  var list=[];try{list=myNotifs()}catch(e){}
  var perm=(typeof Notification!=="undefined")?Notification.permission:"غير مدعوم";
  var h='<div class="box"><div class="dh"><h1>🔔 '+TT("الإشعارات","Notifications")+'</h1>'
   +'<button data-n="back">⬅ '+TT("رجوع","Back")+'</button><button data-n="drawer">☰ '+TT("القائمة","Menu")+'</button></div>';
  h+='<div class="card"><div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-n="perm">'+TT("تفعيل إشعارات الجهاز","Enable device notifications")+' ('+perm+')</button>'
   +(list.length?'<button class="btn sm dng" data-n="clear">'+TT("مسح الكل","Clear all")+'</button>':'')+'</div></div>';
  if(!list.length)h+='<p class="hint">'+TT("مفيش إشعارات دلوقتي.","No notifications right now.")+'</p>';
  list.forEach(function(n){
    h+='<div class="item" style="align-items:flex-start"><div class="ic2">'+(n.kind==="job"?"💼":(n.kind==="reg"?"📝":"🔔"))+'</div><div class="tx"><b>'+esc(n.t||"تنبيه")+'</b><small>'+esc(n.b||"")+'</small><small style="opacity:.6">'+new Date(n.at).toLocaleString("ar-EG")+'</small></div></div>';
  });
  h+='<div class="row" style="display:flex;gap:8px;margin-top:12px"><button class="lbtn" data-n="back">'+TT("رجوع","Back")+'</button></div></div>';
  el.innerHTML=h;
  qa("[data-n]",el).forEach(function(b){b.onclick=function(){
    var k=b.dataset.n;
    if(k==="back")closeAll();
    else if(k==="drawer"){ensureDrawer();drawerOpen()}
    else if(k==="clear"){try{notifMap()[meKey()]=[];saveState()}catch(e){};renderNotif();refreshDrawer();T("اتمسحت الإشعارات")}
    else if(k==="perm"){try{Notification.requestPermission().then(function(){renderNotif()})}catch(e){T("الجهاز مش بيدعم الإشعارات")}}
  }});
}
/* ---------------- my data ---------------- */
function renderData(){
  var el=q("#refdata");if(!el)return;
  var u=me();
  if(!u){
    el.innerHTML='<div class="box"><div class="dh"><h1>🗂 '+TT("بياناتي","My data")+'</h1><button data-i="back">⬅ رجوع</button></div><div class="note">انت زائر — مفيش بيانات حساب. سجّل دخول عشان تشوف وتعدّل بياناتك.</div></div>';
    qa("[data-i]",el).forEach(function(b){b.onclick=closeAll});return;
  }
  var h='<div class="box"><div class="dh"><h1>🗂 '+TT("بياناتي","My data")+'</h1><button data-i="back">⬅ '+TT("رجوع","Back")+'</button></div>'
   +'<div class="card"><label>'+TT("الاسم","Name")+'<input id="rdName" value="'+esc(u.full||u.n||"")+'"></label>'
   +'<label>'+TT("الهاتف","Phone")+'<input id="rdPh" dir="ltr" value="'+esc(u.ph||"")+'"></label>'
   +'<div class="fl">'+TT("الصورة الشخصية","Photo")+'</div>'
   +'<div style="display:flex;gap:10px;align-items:center;margin:6px 0"><div style="width:64px;height:64px;border-radius:50%;overflow:hidden;border:2px solid var(--gold);background:#ffffff18;display:grid;place-items:center;font-size:24px;color:#ffe9a8;font-weight:800">'+(photoOf(S().user)?'<img src="'+photoOf(S().user)+'" style="width:100%;height:100%;object-fit:cover">':esc(String(u.full||u.u||"?").trim().charAt(0)))+'</div>'
   +'<button class="btn sm" data-i="photo">📷 '+TT("اختار صورة","Pick a photo")+'</button></div>'
   +'<div class="fl">'+TT("بيانات الحساب","Account")+'</div>'
   +'<div class="item"><div class="tx"><b>@'+esc(u.u||"")+'</b><small>'+esc(u.em||"—")+'</small></div></div>'
   +'<div class="item"><div class="tx"><b>'+esc(roleTxt())+'</b><small>'+esc(u.g||"")+'</small></div></div>'
   +'<p class="hint">'+TT("أي تعديل بيتبعت للإدارة كإشعار للمراجعة.","Any change is sent to the admin as a review request.")+'</p>'
   +'<div class="row" style="display:flex;gap:8px"><button class="lbtn pri" data-i="save">'+TT("حفظ","Save")+'</button><button class="lbtn" data-i="back">'+TT("إغلاق","Close")+'</button></div></div></div>';
  el.innerHTML=h;
  qa("[data-i]",el).forEach(function(b){b.onclick=function(){
    if(b.dataset.i==="back")return closeAll();
    if(b.dataset.i==="photo"){pickPhoto(function(url){if(me()!==u)return;if(!setPhoto(u.u,url))return T("الصورة ماتحفظتش. راجع مساحة التخزين");renderData();refreshDrawer();T("اتحفظت صورتك")});return}
    var nm=(q("#rdName",el).value||"").trim(),ph=(q("#rdPh",el).value||"").trim();
    if(nm.length<3)return T("اكتب اسم صحيح");
    if(u.full!==undefined)u.full=nm;if(u.n!==undefined)u.n=nm;if(u.ph!==undefined)u.ph=ph;
    try{saveState()}catch(e){}
    try{userList().forEach(function(a){if(isAdminType(a.t))notify(a.u,{title:"طلب تعديل بيانات",body:nm+" · "+ph,kind:"info"})})}catch(e){}
    try{if(typeof afterIdentityChange==="function")afterIdentityChange()}catch(e){}
    refreshDrawer();renderDash();T("اتحفظت بياناتك — واتبعت للإدارة للمراجعة");
  }});
}
/* ---------------- contact ---------------- */
function renderContact(){
  var el=q("#refcontact");if(!el)return;
  var h='<div class="box"><div class="dh"><h1>📞 '+TT("اتصال","Contact")+'</h1><button data-c="back">⬅ '+TT("رجوع","Back")+'</button></div>'
   +'<div class="card"><h2>'+TT("كلّمنا","Call us")+'</h2>'
   +PHONE.map(function(x){return '<a class="btn sm" style="display:block;margin:6px 0;text-align:start" href="tel:'+x[1]+'">📞 '+esc(x[0])+' · <span dir="ltr">'+x[1]+'</span></a>'}).join("")
   +'</div><div class="card"><h2>'+TT("صفحاتنا","Our pages")+'</h2><div class="soc">'
   +SOC.map(function(x){return '<a class="btn sm" href="'+x[2]+'" target="_blank" rel="noopener">'+x[0]+' '+esc(x[1])+'</a>'}).join("")
   +'</div></div><div class="card"><h2>'+TT("المكان","Where")+'</h2><p class="hint">مركز التنمية الشبابية (نادي الطور) – طور سيناء – جنوب سيناء</p></div>'
   +'<div class="row" style="display:flex;gap:8px"><button class="lbtn" data-c="back">'+TT("رجوع","Back")+'</button></div></div>';
  el.innerHTML=h;
  qa("[data-c]",el).forEach(function(b){b.onclick=closeAll});
}
/* ---------------- character screen header ---------------- */
var _refDraw=null;
function hookCharacter(){
  if(typeof drawCustom!=="function"||_refDraw)return;
  _refDraw=drawCustom;
  drawCustom=function(){
    var r=_refDraw.apply(this,arguments);
    var sh=q("#cSheet");
    if(sh&&!q(".refhead",sh)){
      var d=D.createElement("div");d.className="refhead";
      d.innerHTML='<h3>🧑‍🎨 '+TT("صانع الشخصية","Character maker")+'</h3>'
        +'<button class="sv" id="refCharSave">'+TT("حفظ","Save")+'</button>'
        +'<button class="cx" id="refCharClose">'+TT("إغلاق","Close")+'</button>';
      sh.insertBefore(d,sh.firstChild);
      var sv=q("#refCharSave",sh),cx=q("#refCharClose",sh);
      if(sv)sv.onclick=function(){try{closeCustom(true)}catch(e){};refreshDrawer()};
      if(cx)cx.onclick=function(){try{closeCustom(false)}catch(e){};refreshDrawer()};
    }
    return r;
  };
}

/* part 4: hooks + boot */
var DEMO_ROWS=[
  {id:"u101",u:"lead",pw:"1234",full:"قائد مرحلة براعم (تجربة)",t:"lead",r:"قائد مرحلة الأشبال",g:"أشبال",st:"ok",by:"حساب تجريبي",demo:true},
  {id:"u102",u:"mem",pw:"1234",full:"حساب (تجربة)",t:"mem",r:"عضو أشبال",g:"أشبال",st:"ok",by:"حساب تجريبي",demo:true},
  {id:"u103",u:"parent",pw:"1234",full:"حساب (تجربة)",t:"par",r:"ولي أمر",g:"أولياء الأمور",st:"ok",by:"حساب تجريبي",demo:true}
];
function ensureDemoAccounts(){
  var lists=[];try{lists.push(STATE.users)}catch(e){};try{lists.push(BAKED_USERS)}catch(e){}
  lists.forEach(function(list){
    if(!Array.isArray(list))return;
    DEMO_ROWS.forEach(function(d){
      var has=list.some(function(x){return String(x&&x.u||"").toLowerCase()===d.u});
      if(!has)list.push(JSON.parse(JSON.stringify(d)));
    });
  });
  try{saveState()}catch(e){}
}

/* --- extra shell translations on top of the reference dictionary --- */
Object.assign(I18N.en,{
"لوحتي":"My dashboard","المتجر":"Shop","الإشعارات":"Notifications","شخصيتي":"My character","اتصال":"Contact",
"خروج":"Sign out","خريطة المدينة":"City map","بياناتي":"My data","بيتي":"My house","خزانتي":"My closet",
"الفرق":"Teams","الاجتماعات":"Meetings","ساحة الإعلانات":"Announcements plaza","أراضي وبيوت":"Plots and houses",
"عربيتك":"Your car","وظيفتك":"Your job","رصيدك":"Your balance","الحسابات":"Accounts","طلبات تسجيل":"Pending signups",
"طلبات مقرات":"HQ requests","اختصارات":"Quick actions","الإدارة":"Administration","إعدادات":"Settings",
"رجوع للعالم":"Back to the world","القائمة":"Menu","رجوع":"Back","اشتري":"Buy","حفظ":"Save","إغلاق":"Close",
"صانع الشخصية":"Character maker","شكل شخصيتك":"Your character","الشكل":"Body","لون البشرة":"Skin color",
"الطول":"Height","الوزن والتخن":"Weight","عرض الكتفين":"Shoulder width","شكل الوش":"Face shape",
"بيوت":"Houses","عربيات":"Cars","أدوات ومعدات":"Gear and tools","كوين مجراوي":"Magara coin",
"مسح الكل":"Clear all","تفعيل إشعارات الجهاز":"Enable device notifications","الاسم":"Name","الهاتف":"Phone",
"بيانات الحساب":"Account","كلّمنا":"Call us","صفحاتنا":"Our pages","المكان":"Where",
"اسم المستخدم أو البريد":"Username or email","دخول":"Sign in","نسيت كلمة المرور؟":"Forgot your password?",
"إنشاء حساب جديد":"Create a new account","تصفح كزائر":"Browse as a guest","إظهار كلمة المرور":"Show password",
"حسابات تجريبية (كلمة المرور 1234)":"Demo accounts (password 1234)","إعادة ضبط التجربة":"Reset demo data",
"تسجيل بحساب Google":"Sign in with Google","المالك":"Owner","المشرف العام":"Supervisor","سكرتارية":"Secretariat",
"مالية":"Finance","ميديا":"Media","قائد (أشبال)":"Leader (Ashbal)","عضو (أشبال)":"Member (Ashbal)","ولي أمر":"Parent",
"الوقت سريع (للتجربة)":"Fast time (demo)","الوقت حقيقي زي الموبايل":"Real time (device clock)",
"استيراد ملف الأعضاء (JSON)":"Import members file (JSON)","إعادة ضبط العالم":"Reset the world",
"مفيش إشعارات دلوقتي.":"No notifications right now.","انت داخل كزائر — بتتفرج وتتمشى بس. سجّل حساب عشان تشتري وتبني وتشتغل.":"You are browsing as a guest. Sign in to buy, build and work.",
"انت زائر — سجّل حساب عشان تشتري.":"You are a guest — sign in to buy."
});
function welcomeOnce(u){
  try{
    var k=normUser(u),fk="mj-welcome-"+k;
    if(localStorage.getItem(fk))return;
    localStorage.setItem(fk,"1");
    notify(k,{title:"أهلاً بيك في عالم المجرة 🌌",body:"دوس على ☰ عشان تفتح القائمة: لوحتي، المتجر، شخصيتك، والخريطة.",kind:"info"});
  }catch(e){}
}

function installBar(){
  var bar=q(".bar");if(!bar)return;
  if(!q("#btnDrawer")){
    var b=D.createElement("button");b.id="btnDrawer";b.type="button";b.setAttribute("aria-label","القائمة");b.textContent="☰";
    b.onclick=toggleDrawer;
    var ttl=q(".ttl",bar);
    if(ttl&&ttl.parentNode===bar)bar.insertBefore(b,ttl);else bar.insertBefore(b,bar.firstChild);
  }
  var old=q("#btnMenu");if(old)old.style.display="none";
  if(!q("#refImport")){
    var f=D.createElement("input");f.type="file";f.id="refImport";f.accept=".json,application/json";f.style.display="none";
    f.onchange=function(){var file=f.files&&f.files[0];if(!file)return;try{importMembers(file)}catch(e){T("الملف مش مقروء")};f.value=""};
    D.body.appendChild(f);
  }
}
function wrapGlobals(){
  if(typeof signIn==="function"&&!signIn.__wrapped){
    var si=signIn;
    signIn=function(u){
      var had=false;try{had=!!localStorage.getItem("mj-char-"+normUser(u))}catch(e){}
      try{localStorage.setItem("mj-char-"+normUser(u),"1")}catch(e){}
      var r=si.apply(this,arguments);
      try{refreshDrawer();renderDash()}catch(e){}
      try{welcomeOnce(u)}catch(e){}
      if(!had){setTimeout(function(){try{if(!document.querySelector('#custom').classList.contains('on'))openCustom()}catch(e){setTimeout(function(){try{openCustom()}catch(e2){}},700)}},900)}
      return r;
    };signIn.__wrapped=1;
  }
  if(typeof logout==="function"&&!logout.__wrapped){
    var lo=logout;logout=function(){var r=lo.apply(this,arguments);try{closeAll();refreshDrawer()}catch(e){};return r};logout.__wrapped=1;
  }
  if(typeof openBasket==="function"&&!openBasket.__wrapped){
    var ob=openBasket;openBasket=function(){if(W.__refShopBusy)return;return ob.apply(this,arguments)};openBasket.__wrapped=1;
  }
  if(typeof closeCustom==="function"&&!closeCustom.__wrapped){
    var cc=closeCustom;closeCustom=function(save){var r=cc.apply(this,arguments);try{refreshDrawer()}catch(e){};return r};closeCustom.__wrapped=1;
  }
  if(typeof notify==="function"&&!notify.__wrapped){
    var nf=notify;notify=function(){var r=nf.apply(this,arguments);try{refreshDrawer()}catch(e){};return r};notify.__wrapped=1;
  }
}
function boot(){
  try{ensureDemoAccounts()}catch(e){}
  try{wrapGlobals()}catch(e){}
  try{installBar()}catch(e){}
  try{buildLogin()}catch(e){}
  try{ensureDrawer()}catch(e){}
  try{hookCharacter()}catch(e){}
  try{bootWorld()}catch(e){}
  bootCheckpoint();bootAssets();bootEditor();bootPark();bootCars();bootHomesAndStaff();bootMotion12();bootDrive12();bootInbox12();bootShowroom12();greenSurface12();
  try{applyDir()}catch(e){}
  if(LANG!=="ar"){try{applyI18n()}catch(e){}}
  var imp=q("#refImport");
  if(imp){}
  addEventListener("keydown",function(e){if(e.key==="Escape"){var any=q(".refov.on");if(any){closeAll();return}closeDrawer()}});
  setInterval(function(){try{refreshDrawer()}catch(e){}},4000);
  try{applyI18n()}catch(e){}
}
W.__ref={dash:openDash,shop:openShop,notif:openNotif,data:openData,contact:openContact,closeAll:closeAll,drawer:toggleDrawer,refresh:refreshDrawer,setLang:setLang,buildLogin:buildLogin,char:hookCharacter};
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();

/* part 5a: seats + realism */
var SEATS=[],SIT=null;
function addSeat(o){o.id="s"+SEATS.length;SEATS.push(o);return o}
function registerSeats(){
  if(SEATS.length)return;
  /* البيت: كرسي المكتب + السرير */
  if(typeof ROOM_POS!=="undefined"){
    addSeat({kind:"chair",label:"اقعد على الكرسي",x:ROOM_POS.x+0.9,y:ROOM_Y+0.52,z:ROOM_POS.z-1.2,ry:Math.PI,
      standX:ROOM_POS.x+0.9,standZ:ROOM_POS.z-0.35,inside:"house"});
    addSeat({kind:"lie",label:"نام على السرير",x:ROOM_POS.x-1.6,y:ROOM_Y+0.64,z:ROOM_POS.z-1.60,ry:0,
      standX:ROOM_POS.x-1.6,standZ:ROOM_POS.z-0.55,inside:"house"});
  }
  addSeat({kind:"sofa",label:"اقعد على الكنبة",x:ROOM_POS.x-2.27,y:ROOM_Y+.48,z:ROOM_POS.z+1.57,ry:Math.PI,inside:"house"});
  OFFICES.forEach(o=>{
    const d=o.door;if(!d)return;
    const x=o.x-d.ox*4.8,z=o.z-d.oz*4.8;
    addSeat({kind:"chair",label:"اقعد على كرسي المكتب",x,y:PLATEAU+.70,z,ry:Math.atan2(d.ox,d.oz),inside:"office"});
  });
}
function nearestSeat(){
  var best=null,bd=1e9;
  for(var i=0;i<SEATS.length;i++){
    var s=SEATS[i];
    if(s.inside==="house"&&(!inHouse||(s.kind==="lie"&&!inHouse.own)))continue;
    if(s.inside==="office"&&(inHouse||!OFFICES.some(o=>Math.hypot(s.x-o.x,s.z-o.z)<8&&officeInside(o)&&officeAllowed(o))))continue;
    if(s.ownerKey&&s.ownerKey!==meKey())continue;
    var d=Math.hypot(player.x-s.x,player.z-s.z);
    if(d<1.9&&d<bd){bd=d;best=s}
  }
  return best;
}
function sitDown(seat){
  if(!seat||isG()||carState.driving)return;
  SIT={seat:seat,px:player.x,pz:player.z,legs:[player.parts.legL.position.clone(),player.parts.legR.position.clone()],shoes:player.group.children.filter(x=>x.userData.seatShoe).map(x=>[x,x.position.clone()])};
  player.x=seat.x;player.z=seat.z;player.yaw=seat.ry;
  poseSeat();
  T(seat.kind==="lie"?"اتمددت على السرير 🛏️":"قعدت على الكرسي 🪑");
}
function poseSeat(){
  if(!SIT||!player||!player.group)return;
  var s=SIT.seat,g=player.group;
  g.position.set(s.x,s.y-(s.kind==="lie"?0.0:0.79*g.scale.y),s.z);
  g.rotation.set(0,s.ry,0);
  if(s.kind==="lie"){
    g.rotation.set(-Math.PI/2,s.ry,0,"YXZ");
    g.position.set(s.x-Math.sin(s.ry)*0.88*g.scale.y,s.y+0.17,s.z+Math.cos(s.ry)*0.88*g.scale.y);
  }
  if(s.kind!=='lie')SIT.shoes.forEach(([m,p])=>m.position.set(p.x,p.y+.35,p.z+.68));
  var P=player.parts;
  if(P){
    if(s.kind==="lie"){P.legL.rotation.x=0;P.legR.rotation.x=0;P.armL.rotation.x=0;P.armR.rotation.x=0}
    else{P.legL.rotation.x=-Math.PI/2;P.legR.rotation.x=-Math.PI/2;P.legL.position.y=0.76;P.legR.position.y=0.76;P.legL.position.z=0.34;P.legR.position.z=0.34;P.armL.rotation.x=-0.55;P.armR.rotation.x=-0.55}
  }
}
function standUp(){
  if(!SIT)return;
  var s=SIT.seat;
  player.x=SIT.px;player.z=SIT.pz;
  if(player.parts){[player.parts.legL,player.parts.legR].forEach((leg,i)=>{leg.position.copy(SIT.legs[i]);leg.rotation.x=0});}
  if(player.group){player.group.rotation.set(0,player.yaw,0);player.group.position.set(player.x,groundH(player.x,player.z),player.z)}
  SIT.shoes.forEach(([m,p])=>m.position.copy(p));
  SIT=null;
  T("وقفت — تقدر تمشي تاني");
}
function seatPrompt(){
  if(SIT)return {label:"قف وارجع تمشي",icon:"🧍",act:function(){standUp()}};
  if(carState.driving)return null;
  var s=nearestSeat();
  if(!s)return null;
  return {label:s.label,icon:s.kind==="lie"?"🛏️":"🪑",act:function(){sitDown(s)}};
}
/* ---- realism ---- */
function installRealism(){
  try{
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    if(LIGHTS&&LIGHTS.sun){
      LIGHTS.sun.castShadow=true;
      var sc=LIGHTS.sun.shadow;
      sc.mapSize.set(768,768);sc.autoUpdate=false;sc.needsUpdate=true;
      setInterval(()=>{sc.needsUpdate=true},1800);
      sc.camera.left=-62;sc.camera.right=62;sc.camera.top=62;sc.camera.bottom=-62;
      sc.camera.near=10;sc.camera.far=260;sc.bias=-0.0009;
    }
    var casters=0;
    scene.traverse(function(m){
      if(!m.isMesh)return;
      if(m.material&&m.material.transparent)return;
      var w=m.getWorldPosition(new THREE.Vector3());
      var d=Math.hypot(w.x,w.z);
      if(d<54&&w.y<9&&!m.material.vertexColors&&!m.isInstancedMesh&&casters<380){m.castShadow=true;casters++}
      if(d<95)m.receiveShadow=true;
    });
  }catch(e){}
}
function streetFurniture(){
  var g=new THREE.Group();scene.add(g);
  var benchC=0x6b4a2f,metal=0x2f3a46,leaf=0x2f7a45;
  for(var i=0;i<8;i++){
    var a=(i/8)*Math.PI*2+0.4;
    var x=Math.cos(a)*15.6,z=Math.sin(a)*15.6;
    var ry=-a+Math.PI/2;
    /* دكة */
    var b=new THREE.Group();b.position.set(x,PLATEAU+0.02,z);b.rotation.y=ry;g.add(b);
    var seat=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.14,0.62),matC(benchC));seat.position.y=0.48;b.add(seat);
    var back=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.5,0.12),matC(benchC));back.position.set(0,0.78,-0.26);b.add(back);
    [-0.9,0.9].forEach(function(dx){var lg=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.48,0.5),matC(metal));lg.position.set(dx,0.24,0);b.add(lg)});
    colliders.push({x1:x-1.2,x2:x+1.2,z1:z-0.5,z2:z+0.5});
    var s=Math.sin(ry),c=Math.cos(ry);
    addSeat({kind:"bench",label:"اقعد على الدكة",x:x,y:PLATEAU+0.62,z:z,ry:ry,standX:x+Math.sin(ry+Math.PI/2)*1.4,standZ:z+Math.cos(ry+Math.PI/2)*1.4,inside:"city"});
    /* سلة زبالة */
    var bin=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.26,0.8,8),matC(0x39424d));
    bin.position.set(Math.cos(a+0.36)*17.4,PLATEAU+0.4,Math.sin(a+0.36)*17.4);g.add(bin);
    /* شجرة في أصيص */
    var pot=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.28,0.5,8),matC(0x8a5a3a));
    pot.position.set(Math.cos(a-0.36)*17.2,PLATEAU+0.25,Math.sin(a-0.36)*17.2);g.add(pot);
    var cr=new THREE.Mesh(new THREE.SphereGeometry(0.55,7,6),matC(leaf));
    cr.position.set(pot.position.x,PLATEAU+1.05,pot.position.z);cr.scale.y=0.9;g.add(cr);
  }
  /* أعمدة نور حوالين الساحة */
  for(var k=0;k<6;k++){
    var ang=(k/6)*Math.PI*2+0.9;
    var px=Math.cos(ang)*21,pz=Math.sin(ang)*21;
    var pole=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.11,4.4,7),matC(0x2b333d));
    pole.position.set(px,PLATEAU+2.2,pz);g.add(pole);
    var head=new THREE.Mesh(new THREE.SphereGeometry(0.26,8,7),new THREE.MeshBasicMaterial({color:0xfff0c0}));
    head.position.set(px,PLATEAU+4.5,pz);g.add(head);
    colliders.push({x1:px-0.2,x2:px+0.2,z1:pz-0.2,z2:pz+0.2});
  }
  /* حصى وحشيش صغير بره الساحة */
  for(var n=0;n<90;n++){
    var aa=(n*2.399),rr=22+((n*37)%46);
    var gx=Math.cos(aa)*rr,gz=Math.sin(aa)*rr;
    var t=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.34,5),matC(n%3?0x3f7a3f:0x4f8a46));
    t.position.set(gx,groundH(gx,gz)+0.17,gz);t.rotation.y=aa;g.add(t);
  }
  return g;
}
/* Local canvas materials: no image or network dependencies. */
function surfaceTile(kind){
  const c=D.createElement('canvas');c.width=c.height=256;
  const p=c.getContext('2d'),r=hrand(817);
  p.fillStyle=kind==='stone'?'#a59a87':'#ad947d';p.fillRect(0,0,256,256);
  for(let y=0;y<256;y+=32)for(let x=-64;x<256;x+=64){
    const a=x+(y%64?32:0),b=198+Math.floor(r()*27);
    p.fillStyle=`rgb(${b},${b-9},${b-23})`;p.fillRect(a+1,y+1,62,30);
    p.fillStyle='#ffffff30';p.fillRect(a+2,y+2,60,1);
  }
  for(let i=0;i<9000;i++){p.fillStyle=r()>.5?'#fff1':'#16130e16';p.fillRect(r()*256,r()*256,1+r()*2,1)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.anisotropy=4;return t;
}
function detailSurfaces(){
  const stone=surfaceTile('stone');
  scene.traverse(m=>{
    if(!m.isMesh)return;
    if(m.geometry.type==='CircleGeometry'&&m.geometry.parameters.radius===19){m.material=m.material.clone();m.material.map=stone;m.material.color.setHex(0xcac5b8);m.receiveShadow=true;}
    if(m.userData.water){
      const c=D.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#557585';x.fillRect(0,0,128,128);
      for(let j=2;j<128;j+=4){x.strokeStyle=j%8===2?'#86a5ac70':'#456a8080';x.beginPath();for(let i=0;i<=128;i+=4){const y=j+Math.sin(i/128*Math.PI*4+j)*.85;x.lineTo(i,y)}x.stroke()}
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(52,65);
      m.material=new THREE.MeshPhongMaterial({color:0x80bdd2,map:t,bumpMap:t,bumpScale:.21,shininess:32,transparent:true,opacity:.92});
      let last=0;setInterval(()=>{if(document.hidden)return;last=(last+.0015)%1;t.offset.set(last*.57,last);},110);
    }
  });
}

/* part 5b: full member profile + photo */
function photos(){S().photos=S().photos||{};return S().photos}
function photoOf(key){if(!key)return "";var a=accOf(key),v=photos()[normUser(key)]||(a&&a.pic)||"";return /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(v)?v:""}
function setPhoto(key,url){var p=photos(),k=normUser(key),old=p[k];if(!k)return false;p[k]=url;try{saveState(); if((JSON.parse(localStorage.getItem(SAVE_KEY)||"{}")?.photos||{})[k]===url)return true}catch(e){} if(old)p[k]=old;else delete p[k];return false}
function pickPhoto(cb){
  var f=D.createElement("input");f.type="file";f.accept="image/*";
  f.onchange=function(){
    var file=f.files&&f.files[0];if(!file)return;
    if(file.size>16*1024*1024)return T("اختار صورة أصغر من ١٦ ميجا");
    var rd=new FileReader();
    rd.onload=function(){
      var img=new Image();
      img.onload=function(){
        var S2=220,cv=D.createElement("canvas");cv.width=S2;cv.height=S2;
        var ctx=cv.getContext("2d");
        var m=Math.min(img.width,img.height);
        ctx.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S2,S2);
        var url=cv.toDataURL("image/jpeg",0.72);
        cb(url);
      };
      img.onerror=function(){T("الصورة مش مقروءة")};
      img.src=rd.result;
    };
    rd.readAsDataURL(file);
  };
  f.click();
}
function accOf(u){try{return userList().filter(function(x){return normUser(x.u)===normUser(u)})[0]||null}catch(e){return null}}
function profileFields(a){
  return [["full","الاسم الرباعي"],["ph","الهاتف"],["em","البريد الإلكتروني"],
    ["nid","الرقم القومي"],["bd","تاريخ الميلاد"],["ad","العنوان"],["ed","الحالة التعليمية"],["sc","المدرسة / المعهد / الكلية"],
    ["tl","الموهبة"],["cc","مفتاح الدولة"],["sex","النوع"],["rj","سبب عدم الاعتماد"],["r","الصفة / المسؤولية"]];
}
function openFullProfile(p){
  var key=normUser(p&&p.u);
  var a=accOf(key);if(!isAdm()||!a)return;
  var el=ov("refprofile");el.classList.add("on");
  var nm=a.full||a.n||p.n||"عضو";
  var ph=photoOf(key);
  var w=(S().accounts||{})[key]||{};
  var house=(S().house||{})[key]||null;
  var car=(S().cars||{})[key]||w.car||null;
  var job=(S().jobs||{})[key]||w.job||null;
  var loc="";
  try{
    var fig=null;
    (p.mesh?[p.mesh]:personTargets()).forEach(function(f){if(!fig&&f.userData&&f.userData.person&&normUser(f.userData.person.u)===key)fig=f});
    if(fig){var wp=new THREE.Vector3();fig.getWorldPosition(wp);
      var dn=(typeof districtAt==="function")?districtAt(wp.x,wp.z):null;
      loc=(dn?"حي "+dn.n+" — ":"")+"("+Math.round(wp.x)+"، "+Math.round(wp.z)+")"}
  }catch(e){}
  var stg=[...new Set([a.g||"",...stageOptions()])].map(function(g){return '<option '+(String(a.g||"")===g?"selected":"")+'>'+esc(g)+'</option>'}).join("");
  var types=[["wh","مسؤول المخزن"],["mem","عضو"],["lead","قائد مرحلة"],["par","ولي أمر"],["sec","سكرتارية"],["fin","مالية"],["med","ميديا"],["adm","مشرف عام"],["owner","مالك"]]
    .map(function(t){return '<option value="'+t[0]+'" '+(String(a.t||"mem")===t[0]?"selected":"")+'>'+t[1]+'</option>'}).join("");
  var stats=[["ok","نشط"],["pend","بانتظار الاعتماد"],["rej","مرفوض"],["ban","محظور"]]
    .map(function(t){return '<option value="'+t[0]+'" '+(String(a.st||"ok")===t[0]?"selected":"")+'>'+t[1]+'</option>'}).join("");
  var protectedAccount=isAdminType(a.t)||isLeadStage(a.g)||key===meKey();
  var reg=a.reg?new Date(/^\d+$/.test(String(a.reg))?Number(a.reg):a.reg):null;
  var h='<div class="box"><div class="dh"><h1>👤 '+esc(nm)+'</h1><button data-p="back">⬅ رجوع</button></div>'
   +'<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">'
   +'<div id="pfAva" style="width:84px;height:84px;border-radius:50%;overflow:hidden;border:2px solid var(--gold);background:#ffffff18;display:grid;place-items:center;font-size:30px;color:#ffe9a8;font-weight:800;flex:none">'+(ph?'<img src="'+ph+'" style="width:100%;height:100%;object-fit:cover">':esc(String(nm).trim().charAt(0)))+'</div>'
   +'<div style="flex:1;min-width:150px"><b style="color:#ffe9a8">'+esc(nm)+'</b><br><small>'+esc(roleTxtOf(a))+(a.g?' · '+esc(a.g):'')+'</small></div>'
   +'<button class="btn sm" data-p="photo">📷 '+(ph?"تغيير الصورة":"حط صورة")+'</button></div>';
  h+='<div class="card"><div class="fl">بيانات الحساب</div><div class="grid" style="grid-template-columns:1fr 1fr">'
   +'<div><b dir="ltr">@'+esc(a.u||"—")+'</b><br><small>اسم الدخول</small></div>'
   +'<div><b>'+esc(a.st==="ok"?"نشط":(a.st==="pend"?"بانتظار الاعتماد":(a.st==="rej"?"مرفوض":"محظور")))+'</b><br><small>الحالة</small></div>'
   +'<div><b>'+money(balOf(a))+'</b><br><small>الرصيد</small></div>'
   +'<div><b>'+(house?esc(house.name||(house.plot?"أرض #"+house.plot:"بيت العضو")):(myHouseDoorFor(key)?"بيت الحي":"—"))+'</b><br><small>البيت</small></div>'
   +'<div><b>'+esc(car?car.name:"—")+'</b><br><small>العربية</small></div>'
   +'<div><b>'+esc(job?job.place:"—")+'</b><br><small>الشغل</small></div>'
   +'<div><b>'+esc(a.reg?(reg&&!isNaN(reg)?reg.toLocaleDateString("ar-EG"):String(a.reg)):"—")+'</b><br><small>تاريخ التسجيل</small></div>'
   +'<div><b>'+esc(loc||"—")+'</b><br><small>مكان الشخصية في النسخة المحلية</small></div>'
   +'</div></div>';
  h+='<div class="card"><div class="fl">تعديل بيانات العضو</div>';
  profileFields(a).forEach(function(f){
    h+='<label>'+f[1]+'<input data-f="'+f[0]+'" value="'+esc(a[f[0]]!=null?a[f[0]]:"")+'"></label>';
  });
  h+='<label>تاريخ التسجيل<input type="date" data-f="reg" value="'+esc(reg&&!isNaN(reg)?reg.toISOString().slice(0,10):'')+'"></label>'
   +'<label>اسم البيت<input data-f="houseName" maxlength="60" value="'+esc(house?.name||'')+'"></label>';
  h+='<label>المرحلة الكشفية<select data-f="g" '+(protectedAccount?"disabled":"")+'>'+stg+'</select></label>'
   +'<label>نوع الحساب<select data-f="t" '+(protectedAccount?"disabled":"")+'>'+types+'</select></label>'
   +'<label>حالة الحساب<select data-f="st" '+(protectedAccount?"disabled":"")+'>'+stats+'</select></label>'
   +'<label>الرصيد (ك.م)<input data-f="coins" type="number" inputmode="numeric" value="'+(balOf(a))+'"></label>'
   +'<div class="row" style="display:flex;gap:8px;margin-top:8px"><button class="lbtn pri" data-p="save">حفظ التعديلات</button><button class="lbtn" data-p="back">إغلاق</button></div>'
   +'<p class="hint">ملكية البيت والعربية والوظيفة والموقع للعرض هنا. تغيير الملكية والوظائف من لوحاتها. الموقع مكان الشخصية داخل العالم المحلي، مش موقع الموبايل.</p></div></div>';
  el.innerHTML=h;
  qa("[data-p]",el).forEach(function(b){b.onclick=function(){
    var k=b.dataset.p;
    if(k==="back"){closeAll();return}
    if(k==="photo"){pickPhoto(function(url){if(!isAdm())return;if(!setPhoto(key,url))return T("الصورة ماتحفظتش. راجع مساحة التخزين");openFullProfile(p);T("اتحفظت الصورة")});return}
    if(k==="save"){
      if(!isAdm())return;
      var nameInput=q('[data-f="full"]',el),balance=q('[data-f="coins"]',el);
      if(q('[data-f="em"]',el).value.trim()&&userList().some(u=>u!==a&&normUser(u.em)===normUser(q('[data-f="em"]',el).value)))return T("البريد ده مربوط بحساب تاني");
      if(nameInput.value.trim().length<3||!/^\d+$/.test(balance.value)||!Number.isSafeInteger(Number(balance.value)))return T("اكتب اسم ورصيد صحيحين");
      var type=q('[data-f="t"]',el),stage=q('[data-f="g"]',el);
      if(!protectedAccount&&(isAdminType(type.value)||isLeadStage(stage.value)))return T("استخدم لوحة الصلاحيات للأدوار الإدارية");
      qa("[data-f]:not(:disabled)",el).forEach(function(inp){
        var f=inp.dataset.f,v=inp.value;
        if(f==="coins"){
          var n=parseInt(v,10);if(!isFinite(n))n=0;
          S().accounts=S().accounts||{};
          var acc=S().accounts[key]||(S().accounts[key]={});
          acc.coins=n;
          if(key===normUser(S().user)){S().coins=n;try{setBal()}catch(e){}}
          return;
        }
        if(f==='houseName'){
          if(v.trim()||house){const hm=STATE.house||(STATE.house={});hm[key]=Object.assign({rooms:3,color:0xf0e6d2,shape:'square',mode:'ready',furn:[]},hm[key],{name:v.trim()||'بيتي'});}return;
        }
        if(f==='reg'){if(v!==inp.defaultValue)a.reg=v?Date.parse(v+'T12:00:00Z'):'';return;}
        if(f==="st"&&v!==a.st)a.banTo=v==="ban"?Date.now()+86400000:0;
        a[f]=v.trim();
        if(f==="full")a.n=a.full;
      });
      if(CITY_STORE&&Array.isArray(CITY_STORE.users)){
        var linked=CITY_STORE.users.find(u=>normUser(u.u)===key);
        if(linked){profileFields(a).forEach(f=>linked[f[0]]=a[f[0]]);linked.g=a.g;linked.n=a.full;STATE.cityStore=CITY_STORE;}
      }
      refreshWorldAfterUsers();
      try{refreshDrawer();renderDash()}catch(e){}
      T("اتحفظت بيانات "+nm);
      closeAll();
    }
  }});
  try{applyI18n()}catch(e){}
}
function myHouseDoorFor(key){return houseDoors.some(d=>normUser(d.u)===key)}
function roleTxtOf(a){
  try{return (typeof roleName==="function")?roleName(a.t||"mem"):"عضو"}catch(e){return "عضو"}
}
function hookWorld(){
  if(typeof movePlayer==="function"&&!movePlayer.__ref){
    var mp=movePlayer;
    movePlayer=function(dt){if(SIT){poseSeat();return}return mp.apply(this,arguments)};
    movePlayer.__ref=1;
  }
  if(typeof updatePrompt==="function"&&!updatePrompt.__ref){
    var up=updatePrompt;
    updatePrompt=function(){
      var r=up.apply(this,arguments);
      try{
        var sp=(typeof guestBlock==="function"&&guestBlock())?null:seatPrompt();
        if(sp&&(SIT||!near||inHouse||officeInsideAt())){
          near=sp;promptTxt=sp.label;
          var p=q("#prompt");if(p&&p.innerHTML.indexOf(sp.label)<0)p.innerHTML='<div class="p">'+sp.label+'</div>';
          var b=q("#btnAct");if(b)b.textContent=sp.icon;
        }
      }catch(e){}
      return r;
    };
    updatePrompt.__ref=1;
  }
  if(typeof openPersonCard==="function"&&!openPersonCard.__ref){
    var opc=openPersonCard;
    openPersonCard=function(p,mesh){
      try{
        if(isAdm()&&p&&p.u&&accOf(p.u)){openFullProfile({...p,mesh});return}
      }catch(e){}
      return opc.apply(this,arguments);
    };
    openPersonCard.__ref=1;
  }
  if(typeof updateCamera==="function"&&!updateCamera.__ref){
    var uc=updateCamera;
    updateCamera=function(dt){
      var r=uc.apply(this,arguments);
      try{
        if(player.tag)player.tag.visible=!SIT;
        if(SIT&&!carState.driving){
          var s=SIT.seat;
          player.group.visible=true;
          var dist=s.kind==="lie"?1.51:(s.inside==="office"?1.88:2.8), ang=s.ry+(s.kind==="lie"?1.1:1.15);
          camera.position.set(s.x+Math.sin(ang)*dist,s.y+(s.kind==="lie"?2.05:1.32),s.z+Math.cos(ang)*dist);
          camera.lookAt(s.x,s.y+0.35,s.z);
        }
      }catch(e){}
      return r;
    };
    updateCamera.__ref=1;
  }
  var exitSession=logout;
  logout=function(){if(SIT)standUp();if(inHouse)exitHouse();return exitSession.apply(this,arguments)};
  if(typeof exitHouse==="function"&&!exitHouse.__ref){
    var eh=exitHouse;exitHouse=function(){if(SIT)standUp();return eh.apply(this,arguments)};exitHouse.__ref=1;
  }
  if(typeof enterHouse==="function"&&!enterHouse.__ref){
    var nh=enterHouse;enterHouse=function(){if(SIT)standUp();return nh.apply(this,arguments)};enterHouse.__ref=1;
  }
}
function bootWorld(){
  try{registerSeats()}catch(e){}
  try{streetFurniture();detailSurfaces()}catch(e){}
  try{installRealism()}catch(e){}
  try{hookWorld()}catch(e){}
}

/* v11 checkpoint: housing and targeted posts. */
function goHome(){
  if(isG())return T('سجّل الدخول الأول');
  const d=myHouseDoor();if(!d)return T('الحساب ده لسه ملوش بيت في العالم');
  closeAll();if(SIT)standUp();if(carState.driving)exitCar();if(inHouse)exitHouse();
  const a=collide(d.x+Math.sin(d.ry)*1.1,d.z+Math.cos(d.ry)*1.1,.45);player.x=a[0];player.z=a[1];yaw=d.ry;pitch=0;
  snapCam();updatePrompt();T('وصلت لباب بيتك. دوس زر التفاعل عشان تدخل.');
}
let lastDoor=null,hingeTimer=0;
function housingHooks(){
  const original=doorPrompt;
  doorPrompt=function(d){
    if(d.u&&normUser(d.u)===meKey()&&!isG())return {label:'افتح باب بيتك وادخل',icon:'🚪',act:()=>enterHouse(d)};
    if(d.u&&canEnterHouse(d)&&!isG())return {label:'افتح باب بيت '+esc(shortName(d.name)),icon:'🚪',act:()=>enterHouse(d)};
    return original(d);
  };
  const enter=enterHouse,leave=exitHouse;
  function swing(d){if(!d?.hinge)return;clearTimeout(hingeTimer);d.hinge.rotation.y=-1.20;hingeTimer=setTimeout(()=>d.hinge.rotation.y=0,650);}
  enterHouse=function(d){
    if(!d||isG()||!canEnterHouse(d))return;
    const own=!!d.u&&meKey()===normUser(d.u);lastDoor={...d,own};
    swing(d);enter(lastDoor);if(inHouse){player.group.position.set(player.x,ROOM_Y,player.z);updatePrompt()}
  };
  exitHouse=function(){
    if(!inHouse)return;const d=lastDoor||inHouse;leave();swing(d);
    if(d&&Number.isFinite(d.x)&&Number.isFinite(d.z)){
      const a=collide(d.x+Math.sin(d.ry)*1.1,d.z+Math.cos(d.ry)*1.1,.45);player.x=a[0];player.z=a[1];snapCam();
    }
    lastDoor=null;
  };
  const prev=updatePrompt;
  updatePrompt=function(){
    prev(); if(isG()||carState.driving||SIT)return;
    if(!inHouse){const d=nearDoor();if(!d||Math.hypot(player.x-d.x,player.z-d.z)>2.35)return;near=doorPrompt(d)}
    else if(Math.hypot(player.x-(ROOM_POS.x-1.6),player.z-(ROOM_POS.z-1.59))<=2.12&&inHouse.own){
      const b=SEATS.find(s=>s.kind==='lie');if(b)near={label:b.label,icon:'🛏️',act:()=>sitDown(b)};
    }
    if(near){const p=q('#prompt');if(near.label!==promptTxt){p.innerHTML='<div class="p">'+near.label+'</div>';promptTxt=near.label}q('#btnAct').textContent=near.icon;}
  };
}
function normTarget(v){return String(v||'').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f\u0640]/g,'')}
function recipientOptions(){
  const people=userList().filter(u=>u.u&&u.st!=='rej').sort((a,b)=>String(a.full||a.u).localeCompare(String(b.full||b.u),'ar'));
  const options=[['all','','كل المجموعة'],['officer','','كل المسؤولين'],['role','lead','كل القادة'],['role','mem','كل الأعضاء'],['role','par','أولياء الأمور']];
  [...new Set([...stageOptions(),...people.map(u=>u.g)].filter(Boolean))].forEach(g=>options.push(['stage',g,'مرحلة / قسم: '+g]));
  people.forEach(u=>options.push(['one',normUser(u.u),(u.full||u.u)+' · '+typeName(u.t)+' · '+(u.g||'')+' · @'+u.u]));
  return options;
}
function seesTarget(u,t){
  if(!t)return false;
  if(t.kind==='all')return true;
  if(!u)return false;
  if(t.kind==='stage')return normTarget(t.value)===normTarget(u.g);
  if(t.kind==='role'||t.kind==='parents')return u.t===(t.value||'par');
  if(t.kind==='officer')return ['owner','adm','sec','med','fin','wh'].includes(u.t);
  return t.kind==='one'&&normUser(t.value)===normUser(u.u);
}
function canPublish(){return !!me()&&isAdm()}
function canSeePost(x,u=me()){if(!u)return false;return Array.isArray(x.recipients)?x.recipients.includes(normUser(u.u)):seesTarget(u,x.target)}
function newPosts(){return STATE.localTasks||(STATE.localTasks=[])}
function taskProgress(x,k){return Object.hasOwn(x.proofs||{},k)?x.proofs[k]:null}
function taskControls(x){
 if(isG())return '';
 const k=meKey(),p=taskProgress(x,k),admin=isAdm(),valid=canSeePost(x),id=esc(x.id),status={claimed:'قيد التنفيذ',pending:'الصورة بانتظار مراجعة الإدارة',paid:'تمت واتدفعت المكافأة ✓',rejected:'الصورة اترفضت. تقدر تبعت صورة جديدة.'};
 const legacy=x.reward==null&&!p&&x.done?.includes(k);
 let h='<p class="hint">المكافأة: <b>'+money(x.reward||0)+'</b> لكل مستلم بعد اعتماد الصورة.</p>';
 if(valid){if(p)h+='<p class="pill '+(p.status==='paid'?'g':'')+'">'+status[p.status]+'</p>';else if(legacy)h+='<p class="pill">مكتملة بالنظام القديم، بدون مكافأة</p>';
 if(!legacy&&!p)h+='<button type="button" class="lbtn pri" data-claim="'+id+'">استلام المهمة</button>';
 if(p&&(p.status==='claimed'||p.status==='rejected'))h+='<button type="button" class="lbtn pri" data-proof="'+id+'">📷 إرفاق صورة الإنجاز وإرسالها للمراجعة</button>';}
 if(admin){const a=Object.entries(x.proofs||{});h+=a.map(([u,r])=>'<div class="card proof-review"><b>'+esc(rowOfUser(u)?.full||u)+'</b><small> · <bdi>@'+esc(u)+'</bdi></small>'+(r.claimedAt?'<p class="hint">استلم في '+esc(new Date(r.claimedAt).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'}))+'</p>':'')+'<p>'+status[r.status]+'</p>'+(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r.image||'')?'<img src="'+r.image+'" alt="صورة إثبات العمل">':'')+(r.status==='pending'?'<div class="row"><button type="button" class="btn pri" data-review="yes" data-task="'+id+'" data-person="'+esc(u)+'">تأكيد وإرسال المكافأة</button><button type="button" class="btn dng" data-review="no" data-task="'+id+'" data-person="'+esc(u)+'">ارفض الصورة</button></div>':'')+'</div>').join('');}
 return h;
}
function taskSaved(x,k,status){try{return JSON.parse(localStorage.getItem(SAVE_KEY)).localTasks.find(a=>a.id===x.id)?.proofs?.[k]?.status===status}catch(e){return false}}
function reviewTask(x,k,ok){
 if(!isAdm())return false;
 const p=taskProgress(x,k),u=rowOfUser(k);if(!p||p.status!=='pending'||!u)return false;
 const self=k===meKey(),amt=Number(x.reward)||0,a=STATE.accounts||(STATE.accounts={}),old=a[k],balance=self?STATE.coins:balOf(u);
 if(ok&&(!Number.isSafeInteger(amt)||amt<0||!Number.isSafeInteger(balance+amt)))return false;
 const oldDone=x.done,oldStatus=p.status;
 if(ok){if(self)STATE.coins=balance+amt;else a[k]={...walletNew(),...old,coins:balance+amt};x.done=[...new Set([...(x.done||[]),k])];}
 p.status=ok?'paid':'rejected';p.by=meKey();p.reviewed=Date.now();saveState();
 if(!taskSaved(x,k,p.status)){p.status=oldStatus;delete p.by;delete p.reviewed;x.done=oldDone;if(self)STATE.coins=balance;else if(old)a[k]=old;else delete a[k];T('المراجعة ما اتحفظتش. راجع مساحة التخزين.');return false;}
 if(self)setBal();notify(k,{title:ok?'اتقبل إثبات المهمة: '+x.title:'صورة المهمة اترفضت: '+x.title,body:ok?'المكافأة اتضافت لرصيدك: '+money(amt):'تقدر تبعت صورة جديدة من المهمات.',kind:'task',ref:x.id});return true;
}
function postsLayout(kind){
  closeAll(); const el=ov('refposts'),isTask=kind==='task';el.classList.add('on');
  const list=(isTask?newPosts():anns2()).filter(x=>(isTask&&isAdm()&&me())||canSeePost(x));
  const link=x=>{try{const u=new URL(x);if(['https:','http:'].includes(u.protocol))return '<a class="btn sm" href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">افتح الرابط</a>'}catch(e){}return ''};
  el.innerHTML=`<div class="box"><div class="dh"><h1>${isTask?'📋 المهمات':'📌 ساحة الإعلانات'}</h1><button data-post="close">رجوع للعالم</button></div><div class="row"><button class="btn" data-post="ann">الإعلانات</button><button class="btn" data-post="task">المهمات</button></div>
  ${canPublish()?`<form class="card" id="pfPost"><h2>${isTask?'مهمة جديدة':'إعلان جديد'}</h2><label>العنوان<input name="title" required maxlength="90"></label><label>${isTask?'وصف المهمة':'نص الإعلان'}<textarea name="body" rows="3" maxlength="1200" required></textarea></label><label>${isTask?'آخر موعد (اختياري)':'الرابط (اختياري)'}<input name="extra" type="${isTask?'date':'url'}"></label>
  ${isTask&&isAdm()?'<label>مكافأة المهمة لكل مستلم (كوين مجراوي)<input name="reward" type="number" inputmode="numeric" min="0" max="1000000" step="1" value="0" required></label>':''}<details id="targetpicker"><summary>إلى: <b id="targetVal">اختار المستلمين</b></summary><div class="targets"><label>ابحث في المراحل والأشخاص<input id="targetFind" type="search" autocomplete="off"></label><div class="targetlist"></div></div></details><p id="targetMsg" role="status" class="hint"></p><button class="lbtn pri" type="submit">${isTask?'إرسال المهمة':'نشر الإعلان'}</button></form>`:''}
  <section><h2>${isTask?'المهمات المنشورة':'الإعلانات المنشورة'}</h2>${list.map(x=>`<article class="card" data-post-id="${esc(x.id)}"><b>${esc(x.title)}</b><p>${esc(x.body||'')}</p><small>${esc(x.by||'')} · ${new Date(x.at).toLocaleDateString('ar-EG')}${x.due?' · آخر موعد '+esc(x.due):''}</small> ${link(x.link)}${isTask?taskControls(x):''}</article>`).join('')||'<p class="hint">لا يوجد شيء معروض للحساب ده حاليًا.</p>'}</section></div>`;
  qa('[data-post]',el).forEach(b=>b.onclick=()=>b.dataset.post==='close'?closeAll():postsLayout(b.dataset.post));
  qa('[data-claim]',el).forEach(b=>b.onclick=()=>{
    const x=newPosts().find(x=>x.id===b.dataset.claim),k=meKey();if(!x||!k||!canSeePost(x)||taskProgress(x,k)||(x.reward==null&&x.done?.includes(k)))return;
    const m=x.proofs||(x.proofs=Object.create(null));Object.defineProperty(m,k,{configurable:true,writable:true,enumerable:true,value:{status:'claimed',claimedAt:Date.now()}});saveState();if(!taskSaved(x,k,'claimed')){delete m[k];return T('الاستلام ما اتحفظش. راجع مساحة التخزين.');}postsLayout(kind);
  });
  qa('[data-proof]',el).forEach(b=>b.onclick=()=>{
    const x=newPosts().find(x=>x.id===b.dataset.proof),k=meKey();if(!x||!k||!canSeePost(x))return;
    const old=taskProgress(x,k);if(!old||!['claimed','rejected'].includes(old.status))return;
    pickPhoto(image=>{if(meKey()!==k||!canSeePost(x)||taskProgress(x,k)!==old)return;const m=x.proofs;m[k]={status:'pending',image,at:Date.now(),claimedAt:old.claimedAt||Date.now()};saveState();if(!taskSaved(x,k,'pending')){if(old)m[k]=old;else delete m[k];return T('الصورة ما اتحفظتش. راجع مساحة التخزين.');} userList().filter(v=>isAdminType(v.t)).forEach(v=>notify(v.u,{title:'صورة مهمة للمراجعة: '+x.title,body:me().full||k,kind:'task',ref:x.id}));postsLayout(kind);});
  });
  qa('[data-review]',el).forEach(b=>b.onclick=()=>{const x=newPosts().find(x=>x.id===b.dataset.task);if(x&&reviewTask(x,b.dataset.person,b.dataset.review==='yes'))postsLayout(kind)});
  const form=q('#pfPost',el);if(!form)return;
  let chosen=null;const opts=recipientOptions(),find=q('#targetFind',el),wrap=q('.targetlist',el),details=q('#targetpicker',el),msg=q('#targetMsg',el);
  const draw=()=>{const term=normTarget(find.value);const found=opts.filter(o=>normTarget(o[2]).includes(term));wrap.innerHTML=found.map(o=>`<button type="button" class="lbtn" data-choice="${opts.indexOf(o)}">${esc(o[2])}</button>`).join('')||'<p>لا توجد نتائج</p>';qa('[data-choice]',wrap).forEach(b=>b.onclick=()=>{chosen=opts[+b.dataset.choice];q('#targetVal',el).textContent=chosen[2];msg.textContent='';details.open=false;});};find.oninput=draw;draw();
  form.onsubmit=e=>{
    e.preventDefault();if(!canPublish())return;
    if(!chosen){details.open=true;find.focus();msg.textContent='اختار المرحلة أو الشخص الأول.';return}
    const f=new FormData(form),title=f.get('title').trim(),body=f.get('body').trim(),target={kind:chosen[0],value:chosen[1]};
    if(title.length<2||body.length<2){msg.textContent='اكتب عنوان ووصف واضحين.';return}
    const rec=userList().filter(u=>u.u&&u.st!=='rej'&&seesTarget(u,target));if(!rec.length){msg.textContent='الاختيار ده مفيهوش حسابات تستلم.';return}
    const x={id:'post-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),title,body,target,recipients:[...new Set(rec.map(u=>normUser(u.u)))],author:meKey(),at:Date.now(),by:me().full||me().u,done:[]};
    if(isTask){const n=isAdm()?Number(f.get('reward')):0;if(!Number.isSafeInteger(n)||n<0||n>1000000){msg.textContent='اكتب مكافأة صحيحة من ٠ لمليون كوين.';return}x.reward=n;x.due=f.get('extra');x.proofs={};}else x.link=f.get('extra');
    (isTask?newPosts():anns2()).unshift(x);rec.forEach(u=>notify(u.u,{title:(isTask?'مهمة جديدة: ':'إعلان جديد: ')+title,body,kind,link:x.link,ref:x.id}));saveState();postsLayout(kind);q('#refposts h1').insertAdjacentHTML('afterend',`<span class="pill g" role="status">اتنشر لـ ${rec.length} حساب على الجهاز</span>`);
  };
}
function bootCheckpoint(){
  const ico=D.createElement('link');ico.rel='icon';ico.href=BADGE_URL;D.head.append(ico);
  QUICK.push(['🏠','روح لبيتي',goHome],['📋','المهمات',()=>postsLayout('task')]);
  openAnns=function(){postsLayout('ann')};
  openBoard=function(){postsLayout('ann')};
  W.openWorldPosts=function(kind){if(isG())return;try{if(cityOpen)closeCitySite();if(admOpen)closeAdminSite()}catch(e){}postsLayout(kind==='task'?'task':'ann')};
  housingHooks();
}

/* Local property registry, contracts and vehicle inventory. */
function assetsOf(k=meKey()){
 const all=STATE.garages||(STATE.garages={});return all[k]||(all[k]=[]);
}
function registerCar(car){
 if(isG()||!car)return; const a=assetsOf();
 a.push({...car,serial:'car-'+Date.now().toString(36)+'-'+a.length});
}
function getGarage(){
 const a=assetsOf();const prior=STATE.car||STATE.cars?.[meKey()];
 if(!a.length&&prior&&meKey())a.push({...prior,serial:'existing-'+meKey()});
 return a;
}
function plotInfo(id){
 const s=salePlots().find(p=>p.id===id),o=plots.find(p=>p.i===id);return s||o||null;
}
function plotOwner(id){
 if(STATE.owned.includes(id)&&meKey())return meKey();
 return Object.keys(STATE.accounts||{}).find(k=>STATE.accounts[k]?.owned?.includes(id))||'';
}
function redrawPlots(){while(plots.length){const e=plots.pop();e.group?.removeFromParent()}buildPlots()}
function contracts(){const a=STATE.contracts||(STATE.contracts={});return a[meKey()]||(a[meKey()]=[])}
function landPurchase(id,pay,source='السوق'){
 if(isG()||!plotInfo(id)||plotOwner(id)||!Number.isSafeInteger(pay)||pay<=0||STATE.coins<pay)return false;
 const p=plotInfo(id),sid=p.side||SALE_SIZE[p.size]?.side||10;
 STATE.coins-=pay;STATE.owned.push(id);contracts().unshift({id:'MJ-'+Date.now().toString(36).toUpperCase()+'-'+id,plot:id,x:p.x,z:p.z,area:sid*sid,pay,buyer:me()?.full||meKey(),holder:meKey(),at:Date.now(),source});
 setBal();saveState();redrawPlots();notify(meKey(),{kind:'land',ref:String(id),title:'عقد شراء الأرض #'+id,body:'العقد موجود في ممتلكاتك.'});return true;
}
function showContract(i){
 const c=contracts()[i];if(!c||isG())return;closeAll();const el=ov('refcontract');el.classList.add('on');
 el.innerHTML=`<div class="box"><div class="dh"><h1>عقد شراء أرض</h1><button id="ctBack">رجوع للممتلكات</button></div><article class="card" id="paperContract"><img width="56" height="56" src="${BADGE_URL}" alt="شعار المجموعة"><h2>عالم المجرة • عقد شراء داخل اللعبة</h2><p>رقم العقد: <b dir="ltr">${esc(c.id)}</b></p><p>المشتري: ${esc(c.buyer)} (<bdi>${esc(c.holder)}</bdi>)</p><p>الأرض: ${esc(c.plot)} · المكان <bdi>(${c.x}, ${c.z})</bdi></p><p>المساحة: ${c.area} م² · المدفوع: ${money(c.pay)}</p><p>تاريخ الشراء: ${esc(new Date(c.at).toLocaleString('ar-EG'))}</p><p class="hint">مستند داخل العالم الافتراضي فقط؛ لا يمثل ملكية حقيقية أو معاملة مالية خارج اللعبة.</p></article><button class="lbtn pri" id="ctPrint">اطبع / احفظ PDF</button></div>`;
 q('#ctBack',el).onclick=inventoryHub;q('#ctPrint',el).onclick=()=>{D.body.classList.add('print-contract');try{W.print()}finally{D.body.classList.remove('print-contract')}};
}
function garageCall(i){
 const a=getGarage()[i];if(!a||isG()||inHouse)return T('اخرج للشارع الأول');
 if(carState.driving)exitCar();
 const dx=Math.sin(yaw),dz=Math.cos(yaw),x=player.x+dx*4.4,z=player.z+dz*4.4;
 const valid=[collide(x,z,1.2),collide(player.x-dx*4.4,player.z-dz*4.4,1.2)].find(v=>groundH(...v)>1.2&&Math.hypot(v[0]-player.x,v[1]-player.z)>3);
 if(!valid)return T('اتحرك لمكان مفتوح في الشارع الأول');
 STATE.car={...a};STATE.cars[meKey()]={...a};applyCar();CAR.x=valid[0];CAR.z=valid[1];CAR.a=yaw;CAR.sp=0;CAR.group.position.set(CAR.x,groundH(CAR.x,CAR.z)+.02,CAR.z);CAR.group.rotation.y=CAR.a;saveState();closeAll();T('العربية وصلت: '+a.name);
}
function toPlot(id,enter=false){
 const p=plotInfo(id);if(!p||plotOwner(id)!==meKey()||isG())return;
 closeAll();if(SIT)standUp();if(carState.driving)exitCar();if(inHouse)exitHouse();
 const b=plotBuild(id),model=b&&(BUILD_SIZES[b.size]||BUILD_SIZES[0]),cz=p.z+(model?model.d/2+1.6:(p.side||9)/2+1.4);
 const a=collide(p.x,cz,.45);player.x=a[0];player.z=a[1];yaw=0;pitch=0;snapCam();
 if(enter&&b&&buildStage(b)===2)enterHouse({x:a[0],z:a[1],ry:0,u:meKey(),own:true,name:STATE.house?.[meKey()]?.name||'بيتي'});
 else T('وصلت للأرض '+id);
}
function inventoryHub(){
 if(isG())return T('سجّل الدخول الأول');closeAll();const el=ov('refassets');el.classList.add('on');const a=getGarage(),plotsNow=STATE.owned.slice();
 el.innerHTML=`<div class="box"><div class="dh"><h1>ممتلكاتي</h1><button id="asClose">رجوع للعالم</button></div><div class="card"><h2>🚗 العربيات</h2>${a.map((v,i)=>`<button class="lbtn" data-call="${i}">استدعِ ${esc(v.name)}</button>`).join('')||'<p class="hint">مفيش عربيات مملوكة.</p>'}</div>
 <div class="card"><h2>🏡 الأراضي والبيوت</h2>${myHouseDoor()?'<button class="lbtn" id="asHome">روح لبيت الحي</button>':''}${plotsNow.map((id,i)=>{const p=plotInfo(id),b=plotBuild(id),built=b&&buildStage(b)===2;return `<div class="item"><div class="tx"><b>${built?'بيت':'أرض'} #${esc(id)}</b><small dir="ltr">${p?`${p.x}, ${p.z}`:''}</small></div><button data-plot="${i}">روح للأرض</button>${built?`<button data-house="${i}">ادخل البيت</button>`:''}</div>`}).join('')||'<p class="hint">مفيش أراضي اشتريتها بعد.</p>'}</div>
 <div class="card"><h2>📄 عقود الشراء</h2>${contracts().map((v,i)=>`<button class="lbtn" data-contract="${i}">عقد الأرض #${esc(v.plot)} · ${money(v.pay)}</button>`).join('')||'<p class="hint">مفيش عقود شراء جديدة.</p>'}</div><button class="lbtn" id="asCloset">👕 الملابس والأدوات</button></div>`;
 q('#asClose',el).onclick=closeAll;if(q('#asHome',el))q('#asHome',el).onclick=goHome;q('#asCloset',el).onclick=()=>runAct(openCloset);
 qa('[data-call]',el).forEach(b=>b.onclick=()=>garageCall(+b.dataset.call));qa('[data-plot]',el).forEach(b=>b.onclick=()=>toPlot(plotsNow[+b.dataset.plot]));qa('[data-house]',el).forEach(b=>b.onclick=()=>toPlot(plotsNow[+b.dataset.house],true));qa('[data-contract]',el).forEach(b=>b.onclick=()=>showContract(+b.dataset.contract));
}
function sellArea(){
 if(!isAdm())return;if(!STATE.pin||!Number.isFinite(STATE.pin.x)||!Number.isFinite(STATE.pin.z))return T('اختار نقطة على الخريطة الأول');
 const x=Math.round(STATE.pin.x),z=Math.round(STATE.pin.z);q('#map').classList.remove('on');const box=q('#panelBox');
 box.innerHTML=`<h2>اعرض أرض للبيع</h2><p>المركز على الخريطة: <bdi>(${x}, ${z})</bdi>. الأرض مربعة والمساحة بالمتر المربع.</p><label>المساحة (م²)<input id="landArea" type="number" min="36" max="625" value="100"></label><label>السعر (كوين مجراوي)<input id="landPrice" type="number" min="1" value="1200"></label><p id="landError" role="status"></p><button class="pri" id="landCommit">اعرض في السوق</button><button id="landBack">رجوع للخريطة</button>`;
 q('#panel').classList.add('on');q('#landBack').onclick=()=>{q('#panel').classList.remove('on');openMap()};
 q('#landCommit').onclick=()=>{
   if(!isAdm())return;
   const ar=Number(q('#landArea').value),price=Number(q('#landPrice').value),side=Math.sqrt(ar),h=side/2,err=t=>q('#landError').textContent=t;
   if(!Number.isFinite(ar)||ar<36||ar>625||!Number.isSafeInteger(price)||price<1)return err('اكتب مساحة من ٣٦ لـ٦٢٥ م² وسعر صحيح أكبر من صفر.');
   const y=groundH(x,z);const samples=[[-h,-h],[h,-h],[-h,h],[h,h],[0,0]];
   if(Math.abs(x)+h>195||Math.abs(z)+h>195||samples.some(([a,b])=>groundH(x+a,z+b)<1.2||Math.abs(groundH(x+a,z+b)-y)>1.0))return err('اختار أرض مسطحة جوه الحدود وبعيدة عن البحر.');
   if(footprints.some(f=>x+h>f.x1&&x-h<f.x2&&z+h>f.z1&&z-h<f.z2)||plots.some(p=>Math.abs(p.x-x)<h+(p.side||10)/2&&Math.abs(p.z-z)<h+(p.side||10)/2)||houseDoors.some(d=>Math.abs(d.x-x)<h+3&&Math.abs(d.z-z)<h+3)||Math.hypot(x,z)<22+h)return err('المساحة بتتداخل مع مبنى أو أرض أو الساحة. اختار مكان فاضي.');
   const id=Math.max(1000,...salePlots().map(p=>Number(p.id)||0))+1;
   salePlots().push({id,x,z,price,side,size:side<10?0:side<14?1:2,listed:true});saveState();redrawPlots();q('#panel').classList.remove('on');openMap();T('الأرض اتعرضت للبيع');
 };
}
function landShop(){
 if(isG())return T('سجّل الدخول الأول');const p=STATE.pin;
 if(!p)return T('اختار قطعة على الخريطة الأول');
 const found=plots.filter(x=>!x.hide).map(v=>[v,Math.hypot(v.x-p.x,v.z-p.z)]).filter(([v,d])=>d<=Math.max(3,(v.side||10)*.72)).sort((a,b)=>a[1]-b[1])[0]?.[0];
 if(!found)return T('مفيش قطعة معروضة عند العلامة دي');
 const id=found.i,owner=plotOwner(id),pay=Number(found.price)||PLOT_PRICE;
 if(owner===meKey())return toPlot(id);
 if(owner)return T('القطعة دي اتباعت بالفعل');
 q('#map').classList.remove('on');const b=q('#panelBox');b.innerHTML=`<h2>شراء أرض #${esc(id)}</h2><p>${money(pay)} · ${(found.side||10)**2} م²</p><button class="pri" id="buyLandYes">تأكيد الشراء</button><button id="buyLandNo">رجوع</button>`;
 q('#panel').classList.add('on');q('#buyLandNo').onclick=()=>{q('#panel').classList.remove('on');openMap()};q('#buyLandYes').onclick=()=>{if(!landPurchase(id,pay))return T('الرصيد مش كفاية أو القطعة مش متاحة');q('#panel').classList.remove('on');showContract(0)};
}
function bootAssets(){
 QUICK.push(['🏡','ممتلكاتي واستدعاء عربية',inventoryHub]);
 const prod=buyProduct;buyProduct=function(id){if(isG())return;const p=products().find(x=>x.id===id),old=STATE.coins;if(p?.section==='car')getGarage();const r=prod(id);if(p?.section==='car'&&STATE.coins<old){registerCar(STATE.car);saveState()}return r};
 const dealer=buyCar;buyCar=function(m,redraw){if(isG())return;getGarage();const v=STATE.coins;const r=dealer(m,redraw);if(STATE.coins<v){registerCar(STATE.car);saveState()}return r};
 openLandFromMap=landShop;
 const prevMap=openMap;openMap=function(){const r=prevMap.apply(this,arguments);let b=q('#mapSell');if(!b){b=D.createElement('button');b.id='mapSell';b.textContent='اعرض أرض هنا';q('#mapGo').parentNode.insertBefore(b,q('#mapGo'));b.onclick=sellArea}b.hidden=!isAdm();return r};
 buyAnyPlot=function(p){const n=Number(p?.price)||PLOT_PRICE;if(landPurchase(p.i,n)){showContract(0);return}T(plotOwner(p?.i)?'الأرض اتباعت بالفعل':'الكوين مش كفاية')};
}

/* World layout editor: saved building coordinates and a deterministic forest. */
function layoutStore(){return STATE.layout||(STATE.layout={moves:{},trees:{}})}
function applyLayout(){
 const p=layoutStore().moves||{};
 [...OFFICES,...PLACES].forEach((b,i)=>{const m=p[(i<OFFICES.length?'hq:':'place:')+b.id];if(m){b.x=m.x;b.z=m.z}});
}
function layoutUI(){
 if(!isAdm())return;
 closeAll();const el=ov('refedit');el.classList.add('on');
 const bs=[...OFFICES.map(o=>['hq:'+o.id,o]),...PLACES.map(o=>['place:'+o.id,o])];
 el.innerHTML=`<div class="box"><div class="dh"><h1>🛠 محرر العالم</h1><button id="leClose">رجوع</button></div><div class="card"><h2>حرّك مبنى</h2><label>المبنى<select id="leObject">${bs.map(([k,b])=>`<option value="${esc(k)}">${esc(b.name)}</option>`).join('')}</select></label><label>شرق / غرب (X)<input type="number" id="leX" step="1"></label><label>شمال / جنوب (Z)<input type="number" id="leZ" step="1"></label><p class="hint">تقدر تختار نقطة من الخريطة الأول. الحفظ يعيد تحميل العالم عشان أماكن التصادم والأبواب تتحدث مع المبنى.</p><button class="lbtn" id="leUsePin">استخدم علامة الخريطة</button><button class="lbtn pri" id="leSave">احفظ مكان المبنى</button><p id="leMessage" role="status"></p></div><div class="card"><h2>🌲 الأشجار</h2><p>قرّب من شجرة في الغابة، وافتح المحرر واحذف أقرب شجرة (في حدود ٨ متر).</p><button class="lbtn" id="leTree">احذف أقرب شجرة</button><button class="lbtn" id="leUndo">رجّع آخر شجرة</button><p id="leTreeMsg" role="status"></p></div></div>`;
 const obj=q('#leObject'),x=q('#leX'),z=q('#leZ'),status=q('#leMessage');
 const chosen=()=>bs.find(([k])=>k===obj.value)[1];
 const fill=()=>{x.value=Math.round(chosen().x);z.value=Math.round(chosen().z);status.textContent=''};obj.onchange=fill;fill();q('#leClose').onclick=closeAll;
 q('#leUsePin').onclick=()=>{if(!STATE.pin){status.textContent='حط علامة من الخريطة الأول.';return}x.value=Math.round(STATE.pin.x);z.value=Math.round(STATE.pin.z);};
 q('#leSave').onclick=()=>{
   if(!isAdm())return;const xx=Number(x.value),zz=Number(z.value),b=chosen(),w=b.w||13,d=b.d||11;
   if(!x.value||!z.value||!Number.isFinite(xx)||!Number.isFinite(zz)||Math.hypot(xx,zz)>145||Math.hypot(xx,zz)<16){status.textContent='اختار مكان جوه العالم وبعيد عن وسط الساحة.';return}
   const h=groundH(xx,zz);if(Math.abs(h-PLATEAU)>.65||[[-1,-1],[-1,1],[1,-1],[1,1]].some(([a,c])=>Math.abs(groundH(xx+a*w/2,zz+c*d/2)-PLATEAU)>.85)){status.textContent='المباني محتاجة أرض مستوية على مستوى المدينة.';return}
   if(bs.some(([,o])=>o!==b&&Math.abs(xx-o.x)<(w+(o.w||13))/2+1.5&&Math.abs(zz-o.z)<(d+(o.d||11))/2+1.5)||houseDoors.some(v=>Math.abs(v.x-xx)<w/2+3&&Math.abs(v.z-zz)<d/2+3)||plots.some(v=>Math.abs(v.x-xx)<w/2+(v.side||10)/2&&Math.abs(v.z-zz)<d/2+(v.side||10)/2)){status.textContent='المكان بيتداخل مع مبنى أو أرض أو بيت.';return}
   if(inHouse||carState.driving){status.textContent='اخرج للشارع الأول.';return}
   layoutStore().moves[obj.value]={x:xx,z:zz};saveState();
   try{if(JSON.parse(localStorage.getItem(SAVE_KEY)||'{}').layout?.moves?.[obj.value]?.x!==xx){status.textContent='المكان ما اتحفظش. راجع مساحة التخزين.';return}}catch(e){return}
   location.reload();
 };
 const treeMsg=q('#leTreeMsg');
 q('#leTree').onclick=()=>{if(!isAdm()||inHouse)return;const tree=(WORLD_FOREST?.rows||[]).filter(v=>!layoutStore().trees[v.i]).map(v=>[v,Math.hypot(v.x-player.x,v.z-player.z)]).sort((a,b)=>a[1]-b[1])[0];
  if(!tree||tree[1]>8){treeMsg.textContent='مفيش شجرة قابلة للحذف في حدود ٨ متر.';return}layoutStore().trees[tree[0].i]=Date.now();forestVisibility(tree[0],false);saveState();treeMsg.textContent='اتشالت الشجرة.';};
 q('#leUndo').onclick=()=>{if(!isAdm())return;const a=Object.entries(layoutStore().trees).sort((a,b)=>b[1]-a[1])[0];if(!a)return;const v=WORLD_FOREST?.rows.find(x=>x.i===+a[0]);delete layoutStore().trees[a[0]];if(v)forestVisibility(v,true);saveState();treeMsg.textContent='الشجرة رجعت.'};
}
function forestVisibility(v,on){
 const f=WORLD_FOREST;if(!f)return;
 const mat=new THREE.Matrix4().makeScale(0,0,0);f.trunk.setMatrixAt(v.i,on?v.trunk:mat);f.leaf.setMatrixAt(v.i,on?v.leaf:mat);f.trunk.instanceMatrix.needsUpdate=true;f.leaf.instanceMatrix.needsUpdate=true;
}
/* Admin may tailor which duty tools an account sees. Underlying write guards stay in place. */
const DUTY_TOOLS={
 meetings:['🗓','الاجتماعات',openMeetings],ann:['📌','ساحة الإعلانات',()=>postsLayout('ann')],tasks:['📋','المهمات',()=>postsLayout('task')],members:['👥','الأعضاء والحسابات',openUsersPanel],reg:['📝','طلبات التسجيل',openRegPanel],access:['✋','طلبات المقرات',openReqPanel],store:['🛍','المتجر',openShop],ware:['📦','المخزن',openWarehouse],assets:['🏡','الممتلكات والعربيات',inventoryHub],teams:['🤝','الفرق',openTeams],city:['🏙','لوحة المجموعة الأصلية',openCitySite],editor:['🛠','محرر العالم',layoutUI],land:['📍','اعرض أرض على الخريطة',openMap],jobs:['💼','مراجعة طلبات الشغل',openJobsAdmin]
};
const DUTY_DEFAULT={owner:['members','reg','access','meetings','tasks','ann','ware','land','editor','jobs','city','assets'],adm:['members','reg','access','meetings','tasks','ann','ware','land','editor','jobs','city','assets'],sec:['meetings','tasks','ann','city','teams'],fin:['city','store','assets'],med:['ann','tasks','city'],wh:['ware','store','assets'],lead:['teams','tasks','ann','meetings','city'],mem:['tasks','assets','ann','teams','city'],par:['tasks','ann','meetings','assets','city'],guest:[]};
function dashFlags(u){return (STATE.dashRoles||{})[normUser(u?.u)]||DUTY_DEFAULT[u?tOfDash(u):'guest']||DUTY_DEFAULT.mem}
function tOfDash(u){return ROLE_NAMES[u.t]||u.t==='wh'?u.t:'mem'}
function editDash(){
 if(!isAdm())return;closeAll();const el=ov('refdashcfg');el.classList.add('on');const people=userList().filter(u=>u.u);
 el.innerHTML=`<div class="box"><div class="dh"><h1>تخصيص لوحة عضو</h1><button id="dcBack">رجوع</button></div><div class="card"><label>الحساب<select id="dcWho">${people.map((u,i)=>`<option value="${i}">${esc(u.full||u.u)} · ${esc(typeName(u.t))}</option>`).join('')}</select></label><div id="dcFlags"></div><p class="hint">اختار اختصارات اللوحة. التخصيص مش بيمنح صلاحية التعديل في الأدوات المقفولة.</p><button class="lbtn pri" id="dcSave">احفظ اللوحة</button><button class="lbtn" id="dcDefault">رجّع لوحة الدور الأصلية</button><p id="dcMsg" role="status"></p></div></div>`;
 const who=q('#dcWho',el),u=()=>people[+who.value];const draw=()=>{const selected=dashFlags(u());q('#dcFlags',el).innerHTML=Object.entries(DUTY_TOOLS).map(([k,t])=>`<label class="chk"><input type="checkbox" value="${k}" ${selected.includes(k)?'checked':''}> ${t[0]} ${t[1]}</label>`).join('');q('#dcMsg',el).textContent=''};
 who.onchange=draw;draw();q('#dcBack',el).onclick=()=>{closeAll();openDash()};q('#dcSave',el).onclick=()=>{if(!isAdm()||!u())return;const m=STATE.dashRoles||(STATE.dashRoles={});m[normUser(u().u)]=qa('#dcFlags input:checked',el).map(i=>i.value);saveState();q('#dcMsg',el).textContent='اللوحة اتحفظت.'};q('#dcDefault',el).onclick=()=>{if(!isAdm()||!u())return;if(STATE.dashRoles)delete STATE.dashRoles[normUser(u().u)];saveState();draw()};
}
function renderDutyDash(){
 const el=q('#refds');if(!el||!me())return;
 const b=q('.box',el),sec=D.createElement('section'),flags=dashFlags(me()),s=me();
 const facts={sec:['الاجتماعات',meetings().length],fin:['رصيدك في العالم',money(coins())],med:['إعلانات الساحة',anns2().length],lead:['أعضاء المرحلة',userList().filter(u=>u.g===s.g&&u.t==='mem').length],mem:['مهماتي',newPosts().filter(x=>seesTarget(s,x.target)).length],par:['التنبيهات',myNotifs().length],wh:['أصناف المخزن',products().length]};
 const fact=facts[tOfDash(s)];
 sec.className='card';sec.innerHTML=`<h2><img width="32" height="32" style="vertical-align:middle;border-radius:50%" src="${BADGE_URL}" alt=""> لوحة ${esc(roleTxt())}</h2>${fact?`<p>${esc(fact[0])}: <b>${esc(fact[1])}</b></p>`:''}<div class="grid">${flags.filter(k=>DUTY_TOOLS[k]).map(k=>`<button data-duty="${k}"><span>${DUTY_TOOLS[k][0]}</span>${DUTY_TOOLS[k][1]}</button>`).join('')||'<p class="hint">مفيش اختصارات مخصصة.</p>'}</div>${isAdm()?'<button class="lbtn" id="dConfig">تخصيص لوحات الحسابات</button>':''}`;
 b.insertBefore(sec,b.children[2]||null);
 qa('[data-duty]',sec).forEach(b=>b.onclick=()=>runAct(DUTY_TOOLS[b.dataset.duty][2]));if(q('#dConfig',sec))q('#dConfig',sec).onclick=editDash;
}
function bootEditor(){
 const rd=renderDash;renderDash=function(){rd();renderDutyDash()};
 const aa=adminActions;adminActions=function(){return [...aa(),['🛠','محرر العالم',layoutUI]]};
 if(WORLD_FOREST)WORLD_FOREST.rows.forEach(v=>{if(layoutStore().trees[v.i])forestVisibility(v,false)});
}

/* Park games. Prices are simulated coins, set by the world administrator. */
const PARK_GAMES=[['memory','🧩','ذاكرة الكروت',15],['tap','🎯','صوّب على الهدف',10],['quiz','🏕️','تحدي الكشّاف',12],['race','🏁','سباق المسارات',20]];
function parkPrice(g){return STATE.parkPrices?.[g[0]]??g[3]}
let parkStop=null;
function parkScreen(){
 if(parkStop)parkStop();closeAll();const el=ov('refpark');el.classList.add('on');
 el.innerHTML=`<div class="box"><div class="dh"><h1>🎡 ملاهي المجرة</h1><button id="pkClose">رجوع للعالم</button></div><div class="card"><b>رصيدك: ${money(coins())}</b><p class="hint">ألعاب على الجهاز. التذكرة بتتخصم لما تبدأ اللعبة.</p></div><div class="grid">${PARK_GAMES.map((g,i)=>`<button data-play="${i}"><span>${g[1]}</span>${g[2]}<small>${money(parkPrice(g))}</small></button>`).join('')}</div><div class="card"><button class="lbtn" id="pkJob">تقدّم للشغل في الملاهي</button>${isAdm()?`<h2>أسعار الألعاب</h2>${PARK_GAMES.map(g=>`<label>${g[2]}<input type="number" data-price="${g[0]}" value="${parkPrice(g)}" min="0" max="99999"></label>`).join('')}<button class="lbtn pri" id="pkSave">احفظ الأسعار</button><p id="pkStatus" role="status"></p>`:''}</div></div>`;
 q('#pkClose',el).onclick=closeAll;q('#pkJob',el).onclick=()=>{closeAll();applyJob('ملاهي المجرة')};
 qa('[data-play]',el).forEach(b=>b.onclick=()=>{const g=PARK_GAMES[+b.dataset.play],price=parkPrice(g);if(isG())return T('سجّل الدخول عشان تلعب');const rt=q('.box',el);rt.innerHTML=`<div class="card"><h2>${g[2]}</h2><p>سعر التذكرة: ${money(price)}</p><button class="lbtn pri" id="pkStart">ابدأ اللعبة</button><button class="lbtn" id="pkCancel">إلغاء</button><p id="pkErr" role="status"></p></div>`;q('#pkCancel',el).onclick=parkScreen;q('#pkStart',el).onclick=()=>{if(!meKey()||coins()<price){q('#pkErr',el).textContent='الرصيد مش كفاية.';return}STATE.coins-=price;setBal();saveState();playPark(el,g)}});
 const save=q('#pkSave',el);if(save)save.onclick=()=>{if(!isAdm())return;const entries=qa('[data-price]',el).map(i=>[i.dataset.price,i.value,Number(i.value)]);if(entries.some(([,v,n])=>v===''||!Number.isSafeInteger(n)||n<0||n>99999)){q('#pkStatus',el).textContent='اكتب سعر صحيح لكل لعبة (صفر مسموح).';return}STATE.parkPrices=Object.fromEntries(entries.map(([k,,n])=>[k,n]));saveState();parkScreen()};
}
function playPark(el,g){
 el.innerHTML=`<div class="box"><div class="dh"><h1>${g[1]} ${g[2]}</h1><button id="gameBack">رجوع للملاهي</button></div><div class="card"><p id="gameStat" aria-live="polite"></p><div id="gameGrid" class="gameGrid"></div></div></div>`;
 const stat=q('#gameStat',el),grid=q('#gameGrid',el);let stopped=false,timers=[];const later=(fn,t)=>{const x=setTimeout(()=>{if(!stopped)fn()},t);timers.push(x);return x};
 parkStop=()=>{stopped=true;timers.forEach(clearTimeout);parkStop=null};q('#gameBack',el).onclick=parkScreen;
 const finish=(s)=>{if(stopped)return;stat.textContent=s;qa('button',grid).forEach(b=>b.disabled=true);const a=STATE.parkPlays||(STATE.parkPlays={});const p=a[meKey()]||(a[meKey()]={});p[g[0]]=(p[g[0]]||0)+1;saveState();if(parkStop)parkStop()};
 const buttons=(n)=>{grid.innerHTML=Array.from({length:n},(_,i)=>`<button type="button" class="lbtn" data-pos="${i}">•</button>`).join('');return qa('button',grid)};
 if(g[0]==='memory'){
  stat.textContent='اقلب كارتين في كل محاولة ووصل كل الأزواج.';const icons=['🌲','🎒','🌙','🧭','🌲','🎒','🌙','🧭'];for(let i=icons.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[icons[i],icons[j]]=[icons[j],icons[i]]}
  const cells=buttons(8);let prev=-1,lock=false,hits=0;
  cells.forEach((b,i)=>b.onclick=()=>{if(lock||i===prev)return;b.textContent=icons[i];if(prev<0){prev=i;return}const a=prev;prev=-1;if(icons[i]===icons[a]){b.disabled=cells[a].disabled=true;if(++hits===4)finish('كسبت! وصلت كل الأزواج.')}else {lock=true;later(()=>{cells[i].textContent=cells[a].textContent='•';lock=false},550)}});
 }else if(g[0]==='tap'){
  const cells=buttons(9);let points=0,idx=0;const roll=()=>{let n=Math.floor(Math.random()*9);if(n===idx)n=(n+1)%9;idx=n;cells.forEach((b,i)=>b.textContent=i===idx?'🎯':'•');stat.textContent='النتيجة: '+points+' / 8. دوس على الهدف قبل نهاية الوقت.'};
  cells.forEach((b,i)=>b.onclick=()=>{if(i!==idx)return;if(++points===8)return finish('كسبت! جبت ٨ إصابات.');roll()});roll();later(()=>finish('الوقت خلص. نتيجتك '+points+' من ٨.'),14000);
 }else if(g[0]==='quiz'){
  const questions=[['لو تهت في المعسكر تعمل إيه؟',['أتحرك لوحدي','أقف وأنادي القائد','أسكت'],1],['الأداة اللي بتحدد الشمال؟',['البوصلة','الحبل','الخيمة'],0],['بعد المخيم نعمل إيه في المخلفات؟',['نسيبها','ندفن البلاستيك','نجمعها ونشيلها'],2]];let i=0,n=0;grid.style.gridTemplateColumns='1fr';
  const draw=()=>{const a=questions[i];stat.textContent=a[0];grid.innerHTML=a[1].map(x=>`<button class="lbtn">${x}</button>`).join('');qa('button',grid).forEach((b,j)=>b.onclick=()=>{if(j===a[2])n++;if(++i===questions.length)return finish('نتيجة تحدي الكشّاف: '+n+' / '+i);draw()})};draw();
 }else{
  const cells=buttons(3);let n=0,steps=0,k=-1;const turn=()=>{const next=Math.floor(Math.random()*3);k=next===k?(next+1)%3:next;cells.forEach((b,i)=>b.textContent=i===k?'🏁':'🚧');stat.textContent='اختار المسار المفتوح. المرحلة '+(steps+1)+' من ١٢.'};
  cells.forEach((b,i)=>b.onclick=()=>{if(i===k)n++;if(++steps===12)return finish('وصلت للنهاية! مسارات صحيحة: '+n+' من ١٢.');turn()});turn();later(()=>finish('الوقت خلص. مسارات صحيحة: '+n+' من ١٢.'),18000);
 }
}
function bootPark(){
 QUICK.push(['🎡','روح للملاهي',()=>{
  if(isG())return T('سجّل الدخول الأول');const p=PLACES.find(x=>x.id==='fun');if(!p)return;closeAll();if(SIT)standUp();if(inHouse)exitHouse();if(carState.driving)exitCar();player.x=p.x+1;player.z=p.z+p.d/2+1.4;yaw=0;pitch=0;snapCam();parkScreen();
 }]);
 const cl=closeAll;closeAll=function(){if(parkStop)parkStop();return cl.apply(this,arguments)};
 const p=PLACES.find(x=>x.id==='fun');if(!p)return;
 const gs=new THREE.Group();scene.add(gs);
 for(let i=0;i<PARK_GAMES.length;i++){
  const x=p.x+(i-1.5)*3.6,z=p.z+p.d/2+4.5,y=groundH(x,z);boxAt(2.8,.15,2.4,0xbbad87,x,y+.075,z,gs);boxAt(2.6,1.7,.18,i%2?0x345a85:0x9f4354,x,y+1.15,z-.87,gs);boxAt(2.8,.2,2.1,0xd3a958,x,y+2,z,gs);
  const lb=labelSprite(PARK_GAMES[i][2],'#f9e6b2','#10243d',2.7);lb.position.set(x,y+2.6,z);gs.add(lb);
  placeSpots.push({x,z,box:{x1:x-1.45,x2:x+1.45,z1:z-1,z2:z+2.4},label:PARK_GAMES[i][2]+' • الملاهي',icon:PARK_GAMES[i][1],act:parkScreen});
 }
}

/* Recognizable offline vehicle silhouettes with wheel arches, glass and trim. */
function visualVehicle(color,model,paint=null,hoodPaint=null){
 const g=new THREE.Group(),SUV=model==='suv',PICK=model==='pick',SPORT=model==='sport',VAN=model==='van',L=SUV?2.27:PICK?2.38:SPORT?2.36:VAN?2.50:2.06,W=VAN?1.03:SPORT?1.08:SUV?1.02:.96,R=SUV?.43:SPORT?.36:.39,wy=R,wz=L*.65;
 const body=paint||new THREE.MeshPhongMaterial({color,shininess:46}),hood=hoodPaint||body;
 const rubber=new THREE.MeshStandardMaterial({color:0x191b1d,roughness:.94}),metal=new THREE.MeshStandardMaterial({color:0xb1bec7,roughness:.34,metalness:.44}),dark=matC(0x202832),glass=new THREE.MeshPhongMaterial({color:0x435f76,shininess:80,side:THREE.DoubleSide});
 const block=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
 const shape=new THREE.Shape();shape.moveTo(-L,.40);shape.lineTo(-L,.83);shape.quadraticCurveTo(-L+.08,1.01,-L+.34,1.03);shape.lineTo(L-.32,1.03);shape.quadraticCurveTo(L-.05,1.01,L,.78);shape.lineTo(L,.40);
 for(const t of [wz,-wz]){shape.lineTo(t+R+.06,.40);shape.bezierCurveTo(t+R+.06,1.03,t-R-.06,1.03,t-R-.06,.40)}shape.lineTo(-L,.40);shape.closePath();
 const eg=new THREE.ExtrudeGeometry(shape,{depth:W*2-.1,bevelEnabled:true,bevelThickness:.075,bevelSize:.06,bevelSegments:2,steps:1,curveSegments:9});const shell=new THREE.Mesh(eg,body);shell.rotation.y=-Math.PI/2;shell.position.x=W-.05;g.add(shell);
 const cn=[[-.84,1.02],[-.63,1.63],[.34,1.64],[.95,1.03]],back=VAN?-2.12:PICK?-1.1:SPORT?-1.39:SUV?-1.46:-1.31,roofBack=VAN?-2.03:PICK?-.77:SPORT?-.68:SUV?-1.27:-1.12;
 cn[0][0]=back;cn[1][0]=roofBack;
 function pane(points,m){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals();const o=new THREE.Mesh(geo,m);g.add(o);return o}
 const wid=W*.81,base=1.06,top=VAN?2.21:SPORT?1.43:SUV?1.83:PICK?1.76:1.65, nose=VAN?1.55:SPORT?1.06:.96, roofN=VAN?1.2:SPORT?.24:.32;
 pane([[-wid,base,nose],[wid,base,nose],[wid*.89,top-.03,roofN],[-wid*.89,top-.03,roofN]],glass);
 pane([[wid,base,back],[-wid,base,back],[-wid*.89,top-.03,roofBack],[wid*.89,top-.03,roofBack]],glass);
 for(const s of [-1,1]){
  const x=s*wid;
  pane([[x,base,back],[x,base,nose],[x*.89,top-.03,roofN],[x*.89,top-.03,roofBack]],glass);
  const a=block(.065,top-base-.02,.085,x*.945,(base+top)/2,-.40,body);a.rotation.z=s*.11;
  block(.12,.09,.29,s*(W+.04),1.12,.62,dark);block(.04,.095,.20,s*(W+.11),1.13,.62,glass);
  for(const z of [-.66,.18]){block(.025,.045,.18,s*(W+.043),.94,z,metal);block(.018,.27,.018,s*(W+.049),.78,z+.12,dark)}
 }
 block(wid*1.82,.09,roofN+.02-roofBack,0,top,(roofN+.02+roofBack)/2,body);
 if(PICK){block(W*1.68,.035,.82,0,1.077,-1.73,dark);for(const s of [-1,1])block(.12,.29,.87,s*.81,1.13,-1.71,body);block(1.77,.25,.10,0,1.11,-2.16,body)}
 if(VAN){block(.075,.88,.50,0,top-.40,back+.055,body);for(const t of [-1,1])block(.045,.043,1.75,t*W*.68,top+.078,-.36,metal);}
 if(SPORT){block(1.63,.13,.21,0,1.26,-L+.12,body);for(const t of [-1,1])block(.095,.23,.10,t*.64,1.14,-L+.12,dark);block(W*2.01,.085,.37,0,.38,L-.24,dark);}
 block(W*1.78,.09,.70,0,1.045,L-.55,hood);
 const lamp=new THREE.MeshBasicMaterial({color:0xfff2d1}),red=new THREE.MeshBasicMaterial({color:0xf54c42});
 for(const s of [-1,1]){block(.47,.13,.08,s*W*.66,.81,L+.014,lamp);block(.43,.12,.08,s*W*.69,.81,-L-.016,red);block(.22,.06,.075,s*W*.72,.64,L+.017,metal)}
 block(W*1.87,.15,.16,0,.51,L+.02,dark);block(W*1.86,.16,.16,0,.52,-L-.02,dark);block(.70,.165,.055,0,.78,L+.045,dark);
 for(let i=-3;i<=3;i++)block(.027,.11,.02,i*.091,.78,L+.08,metal);
 block(.51,.14,.04,0,.62,-L-.1,metal);
 const cyl=(r,ww,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,ww,20),m);o.rotation.z=Math.PI/2;o.position.set(x,y,z);g.add(o)};
 for(const s of [-1,1])for(const z of [-wz,wz]){cyl(R,.26,s*(W-.018),wy,z,rubber);cyl(R*.65,.053,s*(W+.126),wy,z,metal);cyl(R*.30,.059,s*(W+.151),wy,z,dark)}
 return g;
}
function drawActiveCar(){
 const g=CAR.group;if(!g)return;const c=STATE.car||STATE.cars?.[meKey()]||{id:'mini',color:0xc2453f};if(g.userData.lookId===c.id&&g.userData.lookColor===c.color)return;
 if(!g.userData.newModel){g.children.forEach(o=>{if(o!==CAR.ownerTag&&o.material?.opacity!==.22)o.visible=false})}
 else g.userData.newModel.removeFromParent();
 const newModel=visualVehicle(c.color,c.id);g.add(newModel);g.userData.newModel=newModel;g.userData.lookId=c.id;g.userData.lookColor=c.color;
}
function bootCars(){
 const f=applyCar;applyCar=function(){const r=f.apply(this,arguments);drawActiveCar();return r};drawActiveCar();
 const park=parkedCar;parkedCar=function(color,x,z,ry,parent,model){const g=visualVehicle(color,model||'mini');g.position.set(x,groundH(x,z)+.02,z);g.rotation.y=ry;parent.add(g);return g};
 if(typeof buildMemberCars==='function')buildMemberCars();
}

/* Offline representatives, assigned seats and family homes. */
let homesFamily=null,representatives=null,dutySeats=[];
const OFFICE_NAMES={adm:'مشرف عام',sec:'سكرتارية',fin:'المالية',med:'الميديا'};
function childRows(p){
 const refs=[p.kid,...(Array.isArray(p.kids)?p.kids:[]),...(Array.isArray(p.children)?p.children:[])].map(x=>String(x?.u??x?.id??x??'')).filter(Boolean);
 return userList().filter(u=>u!==p&&(!u.st||u.st==='ok')&&(refs.includes(String(u.id))||refs.includes(String(u.u))||String(u.par||'')===String(p.id)||String(u.par||'')===String(p.u)));
}
function familyLabel(ch,p){
 if(!ch.length)return 'منزل '+(p.full||p.u);
 const role=u=>({كشافة:'الكشاف',مرشدات:'المرشدة',أشبال:'الشبل',زهرات:'الزهرة'})[u.g]||(u.sex==='f'?'العضوة':'العضو');
 return 'منزل ولي أمر '+ch.map(u=>role(u)+' '+String(u.full||u.u).split(/\s+/)[0]).join(' و');
}
function genFamilyHomes(){
 if(homesFamily)homesFamily.removeFromParent();homesFamily=new THREE.Group();scene.add(homesFamily);
 const cm=new THREE.MeshLambertMaterial({color:0xc9b49a});const offsets=new Map();
 userList().filter(p=>p.t==='par'&&(!p.st||p.st==='ok')&&childRows(p).length).forEach((p,i)=>{
  const ch=childRows(p),ds=[...new Set(ch.map(u=>STAGE_DISTRICTS.find(d=>d.n===u.g)).filter(Boolean))];if(!ds.length)return;
  let vx=ds.reduce((n,d)=>n+d.x,0),vz=ds.reduce((n,d)=>n+d.z,0);if(Math.hypot(vx,vz)<1){vx=ds[0].x;vz=ds[0].z+20}
  const theta=Math.atan2(vz,vx),rad=ds.length===1?101:78,k=offsets.get(theta)||0;offsets.set(theta,k+1);
  let x=Math.cos(theta)*rad+Math.cos(theta+Math.PI/2)*k*9,z=Math.sin(theta)*rad+Math.sin(theta+Math.PI/2)*k*9,y=groundH(x,z);const ry=Math.atan2(-x,-z),key=normUser(p.u),own=meKey()===key;
  if(y<.8){const f=ds[0];x=f.x*.92;z=f.z*.92;y=groundH(x,z);if(y<.8)return;}
  const door=houseMesh(9901+i,0x618291,0xe1d4c1,homesFamily,x,z,ry,y,null),u=door.userData,n=familyLabel(ch,p),f=(lx,lz)=>[x+lx*Math.cos(ry)+lz*Math.sin(ry),z-lx*Math.sin(ry)+lz*Math.cos(ry)];
  boxAt(u.bw+1.6,.22,u.bd+.6,0xc9b49a,0,.11,0,door);boxAt(u.bw*.87,1.95,u.bd*.81,0xf0e2ce,0,u.bh+.72,0,door);boxAt(u.bw+1,.19,u.bd+.64,0x6a5052,0,u.bh+1.68,0,door);
  for(let j=0;j<10;j++){const hh=(j+1)*.21;boxAt(.74,hh,.25,0x8a6c56,u.bw/2+.51,hh/2,u.bd/2-j*.24,door)}
  const tag=doorPlateMesh(n);tag.scale.set(1.9,1.24,1);tag.position.set(0,2.28,u.bd/2+.09);door.add(tag);
  const pt=f(u.doorOff,u.bd/2+.61),existing=houseDoors.findIndex(k=>normUser(k.u)===key);if(existing>=0)houseDoors.splice(existing,1);
  houseDoors.push({x:pt[0],z:pt[1],ry,name:n,own,u:p.u,dn:p.g,hinge:u.hinge,family:ch.map(c=>({u:c.u,n:c.full||c.u,stage:c.g}))});
  colliders.push({x1:x-1.4,x2:x+1.4,z1:z-1.3,z2:z+1.3,dist:true});
  if(ds.length>1)ds.forEach(d=>{
   const dist=Math.hypot(d.x-x,d.z-z),steps=Math.ceil(dist/3.5);
   for(let j=1;j<steps;j++){const k=j/steps,xx=x+(d.x-x)*k,zz=z+(d.z-z)*k,mesh=new THREE.Mesh(UBOX,cm);mesh.position.set(xx,groundH(xx,zz)+.04,zz);mesh.rotation.y=Math.atan2(d.x-x,d.z-z);mesh.scale.set(1.18,.08,3.55);homesFamily.add(mesh)}
  });
 });
}
function staffOffice(u){const tr=trOf(u.u);if(OFFICES.some(o=>o.id===tr.office))return tr.office;for(const key of (Array.isArray(tr.duties)?tr.duties:[])){if(['owner','adm','sec','fin','med'].includes(key))return key==='owner'?'adm':key}return ['owner','adm'].includes(u.t)?'adm':['sec','fin','med'].includes(u.t)?u.t:'';}
function buildDutySeats(){
 const old=scene.getObjectByName('duty-seat-layout');old?.removeFromParent();
 for(let i=SEATS.length-1;i>=0;i--)if(SEATS[i].duty)SEATS.splice(i,1);
 const g=new THREE.Group();g.name='duty-seat-layout';scene.add(g);dutySeats=[];
 for(const o of OFFICES){
  const d=o.door;if(!d)continue;const ry=Math.atan2(d.ox,d.oz),people=userList().filter(u=>u.u&&(!u.st||u.st==='ok')&&staffOffice(u)===o.id);
  const slots=o.id==='adm'?[{u:people.find(u=>normUser(u.u)==='super')?.u||'super',full:'حساب (تجربة)',r:'المشرف العام'}, {u:people.find(u=>normUser(u.u)==='owner')?.u||'owner',full:'حساب (تجربة)',r:'القائد العام'}]:people;
  slots.forEach((u,i)=>{
   const rank=i%5, row=Math.floor(i/5),shift=(rank-(Math.min(5,slots.length-row*5)-1)/2)*1.31,depth=4.80-row*2;
   const x=o.x-d.ox*depth+d.oz*shift,z=o.z-d.oz*depth-d.ox*shift;
   const h=new THREE.Group();h.position.set(x,PLATEAU,z);h.rotation.y=ry;g.add(h);
   boxAt(.91,.15,.88,0x2a506b,0,.61,0,h);boxAt(.91,.62,.13,0x2a506b,0,.97,-.43,h);
   for(const a of [-.34,.34])for(const b of [-.32,.32])boxAt(.11,.54,.11,0x413f3e,a,.28,b,h);
   const board=labelSprite((u.full||u.u)+' • '+(u.r||OFFICE_NAMES[o.id]),'#f6e6ae','#142538',1.7);board.position.set(0,2,0);h.add(board);
   const s=addSeat({duty:true,kind:'chair',label:'اقعد على كرسي المكتب',x,y:PLATEAU+.69,z,ry,inside:'office',office:o.id,ownerKey:normUser(u.u)});dutySeats.push(s);
  });
 }
}
function removeOldActors(){
 for(const a of [...walkers,...figures]){if(a.userData.person?.u){delete a.userData.person;a.visible=false;}}
}
function refreshRepresentatives(){
 removeOldActors(); if(representatives)representatives.removeFromParent();representatives=new THREE.Group();scene.add(representatives);
 const map=new Map();const w=userList();
 w.filter(u=>u.u&&(!u.st||u.st==='ok')&&normUser(u.u)!==meKey()).forEach(u=>{
  const k=normUser(u.u);if(map.has(k))return;
  const s=dutySeats.find(v=>v.ownerKey===k),home=houseDoors.find(d=>normUser(d.u)===k),office=OFFICES.find(o=>o.id===staffOffice(u));
  if(!s&&!home&&!office)return;
  const look=STATE.looks?.[k]||{...defaultLook(),sex:u.sex==='f'?'f':'m',name:u.full||u.u},A=buildAvatar(look),g=A.group,name=u.full||u.u;
  if(s){g.position.set(s.x,s.y-.79*g.scale.y,s.z);g.rotation.y=s.ry;for(const leg of [A.parts.legL,A.parts.legR]){leg.rotation.x=-Math.PI/2;leg.position.y=.76;leg.position.z=.34}g.children.filter(x=>x.userData.seatShoe).forEach(m=>{m.position.y+=.35;m.position.z+=.68})}
  else {const x=office?office.x:home.x+Math.sin(home.ry)*1.2,z=office?office.z:home.z+Math.cos(home.ry)*1.2;g.position.set(x,groundH(x,z),z);g.rotation.y=home?.ry||0;}
  g.userData.person={n:name,g:u.g,t:u.t,r:u.r,ph:u.ph,u:u.u};const tag=labelSprite(shortName(name),'#fff2c6','#16293c',1.45);tag.position.set(0,s?1.79:2.12,0);g.add(tag);representatives.add(g);map.set(k,g);
 });
}
function bootHomesAndStaff(){
 for(let i=SEATS.length-1;i>=0;i--)if(SEATS[i].inside==='office')SEATS.splice(i,1);
 const f=buildDistricts;buildDistricts=function(){const r=f.apply(this,arguments);genFamilyHomes();return r};
 const r=refreshPlazaNames;refreshPlazaNames=function(){const rv=r.apply(this,arguments);buildDutySeats();refreshRepresentatives();return rv};
 const p=personTargets;personTargets=function(){return [...p().filter(x=>x.visible),...(representatives?.children||[])];};
 genFamilyHomes();buildDutySeats();refreshRepresentatives();
 const e=enterHouse;enterHouse=function(d){const r=e.apply(this,arguments);if(inHouse?.family?.length&&ROOM){const prior=ROOM.getObjectByName('family-inside');prior?.removeFromParent();const g=new THREE.Group();g.name='family-inside';ROOM.add(g);const a=labelSprite('بيت الأسرة • ولي الأمر','#fff2ce','#18283a',2.8);a.position.set(0,2.65,-2.9);g.add(a);inHouse.family.forEach((ch,i)=>{const lx=i%2?2.1:-2.1,lz=-2.8+Math.floor(i/2)*.40;const label=labelSprite(ch.n+' • '+ch.stage,'#fff2ce','#18283a',1.55);label.position.set(lx,2.36,lz);g.add(label)});}return r};
 const ex=exitHouse;exitHouse=function(){const g=ROOM?.getObjectByName('family-inside');g?.removeFromParent();return ex.apply(this,arguments)};
}

/* v12: wardrobe, chase camera and driver controls. */
function bootMotion12(){
 const data=STATE.looks||{};
 for(const l of Object.values(data))if(l&&Array.isArray(l.accs)&&!l.glassesChosen)l.accs=l.accs.filter(x=>x!=='glasses');
 refreshPlayerLook();
 const f=openCloset;openCloset=function(){const r=f.apply(this,arguments);if(isG())return r;const close=q('#clClose');if(!close)return r;const row=D.createElement('section');row.className='card';const on=hasAcc(myLook(),'glasses');row.innerHTML=`<h3>الإكسسوارات</h3><p>النظارة: <b>${on?'لابسها':'مش لابسها'}</b></p><button class="${on?'':'pri'}" id="glassToggle" aria-pressed="${on}">${on?'شيل النظارة':'البس النظارة'}</button>`;close.before(row);q('#glassToggle',row).onclick=()=>{const l=myLook(),a=accList(l);l.accs=on?a.filter(k=>k!=='glasses'):[...a,'glasses'];l.glassesChosen=true;saveState();refreshPlayerLook();openCloset()};return r};
 const sav=closeCustom;closeCustom=function(ok){if(ok&&CUR)CUR.glassesChosen=true;return sav.apply(this,arguments)};
 const mb=new THREE.Vector3(),camDir=new THREE.Vector3(),arm=new THREE.Vector3();
 const oldCam=updateCamera;
 updateCamera=function(dt){
  if(view!=='follow'||carState.driving||SIT)return oldCam.apply(this,arguments);
  const h=inHouse?ROOM_Y:groundH(player.x,player.z),a=yaw,t=Math.min(.52,Math.max(-.40,pitch)),d=inHouse?2.25:4.3;
  player.group.visible=true;if(player.tag)player.tag.visible=false;
  camDir.set(-Math.sin(a),0,-Math.cos(a));mb.set(player.x,h+1.18,player.z);arm.copy(mb).addScaledVector(camDir,-d);
  arm.y=h+(inHouse?2.22:2.55)+Math.sin(t)*1.4;
  if(inHouse){arm.x=Math.max(ROOM_POS.x-ROOM_W/2+.32,Math.min(ROOM_POS.x+ROOM_W/2-.32,arm.x));arm.z=Math.max(ROOM_POS.z-ROOM_D/2+.32,Math.min(ROOM_POS.z+ROOM_D/2-.32,arm.z));arm.y=Math.min(ROOM_Y+ROOM_H-.25,arm.y)}
  else{for(let j=.14;j<1;j+=.11){const x=mb.x+(arm.x-mb.x)*j,z=mb.z+(arm.z-mb.z)*j;if(colliders.some(c=>!c.off&&!c.room&&x>=c.x1-.10&&x<=c.x2+.10&&z>=c.z1-.10&&z<=c.z2+.10)){arm.lerp(mb,Math.min(.89,1-j+.09));break}}}
  camera.position.copy(arm);camera.lookAt(mb);return;
 };
 const toggle=q('#btnView');toggle.setAttribute('aria-label','بدّل بين منظور الشخصية وخلف الشخصية والمنظور العام');
 // Replace the single pre-bound control, including its old two-mode handler.
 const b=toggle.cloneNode(true);toggle.replaceWith(b);b.onclick=()=>toggleView();
 toggleView=function(){view=view==='fp'?'follow':view==='follow'?'over':'fp';b.classList.toggle('on',view!=='fp');camera.fov=view==='fp'?84:64;camera.updateProjectionMatrix();q('#zoom').style.display=view==='over'?'flex':'none';snapCam();
  if(view==='over'){const h=inHouse?ROOM_Y:groundH(player.x,player.z);camera.position.set(player.x+Math.sin(yaw)*34*ovS,h+64*ovS,player.z+Math.cos(yaw)*34*ovS)}
  updateCamera(.1);T({fp:'منظور الشخصية',follow:'من خلف الشخصية',over:'منظور عام'}[view]);saveState();};
 if(view==='follow')b.classList.add('on');
}
const driveTouch={left:false,right:false,gas:false,brake:false};
let driveKey='',driveFuel=100,driveLast=0;
function driveReset(){for(const k in driveTouch)driveTouch[k]=false;}
function driveRef(){return STATE.car?.serial||STATE.car?.id||'city-loaner'}
function storedFuel(){const s=STATE.fuel||(STATE.fuel={});return s[meKey()]||(s[meKey()]={});}
function saveDriveFuel(){if(driveKey){storedFuel()[driveKey]=driveFuel;saveState()}}
function bootDrive12(){
 const hud=D.createElement('div');hud.id='driveHUD';hud.hidden=true;hud.innerHTML=`<div class="steerPair" dir="ltr"><button type="button" data-drive="left" aria-label="وجّه شمال">←</button><button type="button" data-drive="right" aria-label="وجّه يمين">→</button></div><div class="driveCenter"><span id="driveSpeed">٠ كم/س</span><button id="driveExit">انزل</button></div><div class="pedalPair"><div class="fuelBox"><span id="driveFuelLabel">وقود 100%</span><progress id="driveFuelBar" max="100" value="100" aria-label="الوقود"></progress></div><button type="button" data-drive="gas">وقود</button><button type="button" data-drive="brake">فرامل</button></div>`;
 q('#ui').append(hud);
 qa('[data-drive]',hud).forEach(b=>{const k=b.dataset.drive;b.onpointerdown=e=>{if(!carState.driving)return;e.preventDefault();driveTouch[k]=true;b.classList.add('hold');b.setPointerCapture(e.pointerId);};const up=()=>{driveTouch[k]=false;b.classList.remove('hold')};b.onpointerup=up;b.onpointercancel=up;b.onlostpointercapture=up;});
 addEventListener('blur',driveReset);q('#driveExit').onclick=()=>exitCar();
 const en=enterCar,ex=exitCar;enterCar=function(){if(isG()||carState.driving)return;driveKey=driveRef();driveFuel=storedFuel()[driveKey]??100;driveReset();en();hud.hidden=false;q('#ui').classList.add('driving');T('الأسهم شمال، والوقود والفرامل يمين');if(driveFuel<.1)T('البنزين خلص. تقدر تموّن من معرض السيارات.');};
 exitCar=function(){if(!carState.driving)return;saveDriveFuel();driveKey='';driveReset();ex();hud.hidden=true;q('#ui').classList.remove('driving');};
 const lo=logout;logout=function(){if(carState.driving)exitCar();return lo.apply(this,arguments)};
 addEventListener('pagehide',()=>{if(carState.driving)saveDriveFuel()});
 moveCar=function(dt){
  if(!carState.driving)return;
  const gas=(driveTouch.gas||keys.w||keys.arrowup)&&driveFuel>0, br=driveTouch.brake||keys.s||keys.arrowdown||keys[' '];
  const steer=Number(!!(driveTouch.right||keys.d||keys.arrowright))-Number(!!(driveTouch.left||keys.a||keys.arrowleft));
  if(gas&&!br){CAR.sp+=11.3*dt;driveFuel=Math.max(0,driveFuel-dt*(.24+CAR.sp*.044));}
  if(br){CAR.sp=Math.max(0,CAR.sp-22*dt);} else CAR.sp=Math.max(0,CAR.sp-.88*dt);
  CAR.sp=Math.min(18.5,CAR.sp);CAR.a+=steer*dt*1.35*Math.min(1,CAR.sp/2.7);
  const nx=CAR.x+Math.sin(CAR.a)*CAR.sp*dt,nz=CAR.z+Math.cos(CAR.a)*CAR.sp*dt;
  const [x,z]=collide(nx,nz,1.16);if(Math.hypot(nx-x,nz-z)>.04){CAR.sp*=.38;}
  if(groundH(x,z)>.65&&Math.abs(x)<203&&Math.abs(z)<203){CAR.x=x;CAR.z=z;}else CAR.sp=0;
  CAR.group.position.set(CAR.x,groundH(CAR.x,CAR.z)+.02,CAR.z);CAR.group.rotation.set(0,CAR.a,-steer*CAR.sp*.0018);
  if(performance.now()-driveLast>130){driveLast=performance.now();q('#driveFuelLabel').textContent='الوقود '+Math.ceil(driveFuel)+'%';q('#driveFuelBar').value=driveFuel;q('#driveSpeed').textContent=Math.round(CAR.sp*3.6)+' كم/س';if(driveKey)storedFuel()[driveKey]=driveFuel;}
 };
}

/* Notification inbox. Opening a message, not the inbox itself, marks it read. */
let openedNotice=null;
function unreadCount(){return isG()?0:myNotifs().filter(n=>!n.readAt).length;}
function noticeURL(s){try{const u=new URL(s);return /^(https?):$/.test(u.protocol)?u.href:''}catch(e){return ''}}
function openNoticeTarget(n){
 const kind=n.kind, ref=n.ref||'';
 if(kind==='task'||kind==='ann'){
  const list=kind==='task'?newPosts():anns2(),item=list.find(p=>p.id===ref);
  if(ref&&(!item||!(canSeePost(item)||kind==='task'&&isAdm())))return T('المحتوى مش متاح للحساب ده');
  postsLayout(kind);if(item){const article=qa('[data-post-id]',q('#refposts')).find(a=>a.dataset.postId===ref);article?.classList.add('noticeTarget');article?.scrollIntoView({block:'start'});}return;
 }
 if(kind==='land'||kind==='assets'){inventoryHub();return}
 if(kind==='house'){const door=ref&&houseDoors.find(d=>normUser(d.u)===normUser(ref));if(door){closeAll();STATE.pin={x:door.x,z:door.z};openMap();return}runAct(openHousePanel);return;}
 if(kind==='meet'){runAct(openMeetings);return}
 if(kind==='team'){runAct(openTeams);return}
 if(kind==='reg'&&isAdm()){runAct(openRegPanel);return}
 if(kind==='job'){if(isAdm())runAct(openJobsAdmin);else openDash();return}
 const url=noticeURL(n.link);if(url)W.open(url,'_blank','noopener,noreferrer');
}
function hasNoticeTarget(n){return ['task','ann','land','assets','house','meet','team','job'].includes(n.kind)||(n.kind==='reg'&&isAdm())||!!noticeURL(n.link)}
function renderInbox12(){
 const el=q('#refnotif');if(!el)return;const list=isG()?[]:myNotifs(),count=unreadCount();
 if(!list.includes(openedNotice))openedNotice=null;
 const detail=openedNotice;
 el.innerHTML=`<div class="box"><div class="dh"><h1>🔔 الإشعارات</h1><button id="inboxExit">رجوع للعالم</button></div><div class="card noticeSummary"><b id="unreadValue">${count}</b> غير مقروء · ${list.length} إشعار ${list.length?'<button class="btn dng" id="noticeAll">امسح الكل</button>':''}</div><div id="noticeConfirm" role="status"></div>
 ${detail?`<article class="card"><div class="dh"><h2>${esc(detail.t||'تنبيه')}</h2><button id="noticeBack">رجوع للقائمة</button></div><p style="white-space:pre-wrap">${esc(detail.b||'')}</p><small>${new Date(detail.at).toLocaleString('ar-EG')}</small><div class="noticeActions">${hasNoticeTarget(detail)?'<button class="btn pri" id="noticeGo">روح للحاجة دي</button>':''}<button class="btn dng" id="noticeDelete">امسح الإشعار ده</button></div></article>`:list.map((n,i)=>`<article class="card noticeRow ${n.readAt?'':'unread'}"><button class="lbtn" data-open-note="${i}"><b>${esc(n.t||'تنبيه')}</b><small>${new Date(n.at).toLocaleString('ar-EG')}</small>${n.readAt?'':'<span class="pill g">جديد</span>'}</button><button class="btn dng" type="button" data-del-note="${i}" aria-label="امسح الإشعار">مسح</button></article>`).join('')||'<p class="hint">مفيش إشعارات دلوقتي.</p>'}</div>`;
 q('#inboxExit',el).onclick=closeAll;
 const refresh=()=>{saveState();notifBadge();refreshDrawer();renderInbox12()};
 qa('[data-open-note]',el).forEach(b=>b.onclick=()=>{openedNotice=list[+b.dataset.openNote];if(openedNotice&&!openedNotice.readAt)openedNotice.readAt=Date.now();refresh()});
 qa('[data-del-note]',el).forEach(b=>b.onclick=()=>{list.splice(+b.dataset.delNote,1);refresh()});
 const back=q('#noticeBack',el);if(back)back.onclick=()=>{openedNotice=null;renderInbox12()};
 const del=q('#noticeDelete',el);if(del)del.onclick=()=>{const at=list.indexOf(detail);if(at>=0)list.splice(at,1);openedNotice=null;refresh()};
 const go=q('#noticeGo',el);if(go)go.onclick=()=>openNoticeTarget(detail);
 const all=q('#noticeAll',el);if(all)all.onclick=()=>{const c=q('#noticeConfirm',el);c.innerHTML='<div class="card"><b>تمسح كل إشعارات حسابك؟</b><div class="noticeActions"><button class="btn dng" id="noticeYes">امسح الكل</button><button class="btn" id="noticeNo">إلغاء</button></div></div>';q('#noticeYes',c).onclick=()=>{list.length=0;openedNotice=null;refresh()};q('#noticeNo',c).onclick=()=>c.replaceChildren()};
}
function bootInbox12(){
 renderNotif=renderInbox12;
 const old=openNotif;openNotif=function(){openedNotice=null;closeAll();return old.apply(this,arguments)};
 openNotifs=function(){openNotif()};
 W.__ref.notif=openNotif;
 notifBadge=function(){const n=unreadCount(),b=q('#ntBadge');if(!b)return;b.textContent=n>99?'99+':n;b.style.display=n?'flex':'none';b.parentNode.setAttribute('aria-label','الإشعارات غير المقروءة: '+n)};
}

/* Self-contained terrain material and 3D showroom product cards. */
function grassTexture12(){
 const c=D.createElement('canvas');c.width=c.height=384;const x=c.getContext('2d'),r=hrand(4509);
 x.fillStyle='#9d9d9d';x.fillRect(0,0,384,384);
 function wrap(fn){for(const dx of [-384,0,384])for(const dy of [-384,0,384])fn(dx,dy)}
 for(let i=0;i<230;i++){
  const X=r()*384,Y=r()*384,d=8+r()*33,t=r()>.51?'235,238,209':'45,53,29';
  wrap((a,b)=>{const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,d);g.addColorStop(0,'rgba('+t+',.30)');g.addColorStop(1,'rgba('+t+',0)');x.fillStyle=g;x.fillRect(X+a-d,Y+b-d,d*2,d*2)});
 }
 for(let i=0;i<13500;i++){
  const X=r()*384,Y=r()*384,len=1.1+r()*4.1,l=r()*2-1;
  x.strokeStyle=['#dfdec44b','#5b654850','#ffffff46','#44493248','#afaf7960'][i%5];x.beginPath();x.moveTo(X,Y);x.lineTo(X+l*2,Y-len);x.stroke();
 }
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;tex.repeat.set(94,94);tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex;
}
function greenSurface12(){
 const obj=scene.children.find(m=>m.isMesh&&m.material?.vertexColors&&m.geometry.attributes.position?.count>20000);if(!obj)return;
 const tex=grassTexture12(),m=obj.material;m.map=tex;m.color.setHex(0xf4ffea);m.needsUpdate=true;
 const src=obj.geometry.attributes.color;
 for(let i=0;i<src.count;i++){
  const r=src.getX(i),g=src.getY(i),b=src.getZ(i);
  if(g>r*.95&&g>b*1.26){const p=obj.geometry.attributes.position,X=p.getX(i),Z=p.getZ(i),s=.92+.16*Math.sin(X*.23+Math.sin(Z*.31)*.9)*Math.cos(Z*.18);src.setXYZ(i,r*s,Math.min(1,g*s*1.12),b*s*.92);}
 }src.needsUpdate=true;
}
const AUTO_LABELS={mini:'هاتشباك مدمجة',suv:'دفع رباعي مرتفع',pick:'بيك أب بصندوق مفتوح',sport:'كوبيه بسقف منخفض',van:'فان بسقف عالي ومساحة أكبر'};
const showroomCache=new Map();
function makeCarCards(){
 const ps=new THREE.Scene();ps.background=new THREE.Color(0x162637);
 const cam=new THREE.PerspectiveCamera(34,1.72,.1,40);cam.position.set(6,3.05,6.8);cam.lookAt(0,.78,0);
 ps.add(new THREE.HemisphereLight(0xf1f8ff,0x778297,2.0));const l=new THREE.DirectionalLight(0xfff1dd,2.35);l.position.set(1.8,6,4.1);ps.add(l);
 const plane=new THREE.Mesh(new THREE.CircleGeometry(3.5,40),new THREE.MeshLambertMaterial({color:0x263d4a}));plane.rotation.x=-Math.PI/2;ps.add(plane);
 const width=430,height=250,old=new THREE.Vector4(),oldScissor=new THREE.Vector4(),was=renderer.getScissorTest();renderer.getViewport(old);renderer.getScissor(oldScissor);
 const canvas=D.createElement('canvas');canvas.width=width;canvas.height=height;const g=canvas.getContext('2d'),sc=renderer.domElement;
 const pr=renderer.getPixelRatio(),outW=Math.min(Math.floor(sc.width/pr),width),outH=Math.min(Math.floor(sc.height/pr),height);
 cam.aspect=outW/outH;cam.updateProjectionMatrix();renderer.setScissorTest(true);renderer.setViewport(0,0,outW,outH);renderer.setScissor(0,0,outW,outH);
 try{for(const model of CAR_MODELS){if(showroomCache.has(model.id))continue;const a=visualVehicle(model.color,model.id);ps.add(a);renderer.render(ps,cam);g.drawImage(sc,0,sc.height-Math.floor(outH*pr),Math.floor(outW*pr),Math.floor(outH*pr),0,0,width,height);showroomCache.set(model.id,canvas.toDataURL('image/jpeg',.84));ps.remove(a);}}
 finally{renderer.setScissorTest(was);renderer.setScissor(oldScissor);renderer.setViewport(old);}
}
function showroomUI(){
 closeAll();const el=ov('refshowroom');el.classList.add('on');if(showroomCache.size<CAR_MODELS.length)makeCarCards();
 el.innerHTML=`<div class="box"><div class="dh"><h1>معرض سيارات المجرة</h1><button id="srClose">رجوع للعالم</button></div><div class="card noticeSummary">رصيدك: <b>${money(coins())}</b></div><div class="showroomGrid">${CAR_MODELS.map(m=>`<article class="card"><img src="${showroomCache.get(m.id)||''}" alt="${esc(m.name)}"><h2>${esc(m.name)}</h2><small>${AUTO_LABELS[m.id]||esc(m.note)}</small><p>${money(m.price)}</p>${isG()?'':`<button class="lbtn pri" data-model-buy="${m.id}">اختار العربية</button>`}</article>`).join('')}</div>${isG()?'':`<div class="card"><h2>محطة الوقود</h2><p class="hint">تموين العربية المختارة مجانًا داخل التجربة.</p><button id="fuelFill" class="lbtn">موّن العربية المختارة</button></div>`}</div>`;
 q('#srClose',el).onclick=closeAll;
 const fuel=q('#fuelFill',el);if(fuel)fuel.onclick=()=>{if(isG())return;if(!STATE.car&&!STATE.cars?.[meKey()])return T('اختار عربية من الجراج الأول');const id=STATE.car?.serial||STATE.car?.id||STATE.cars?.[meKey()]?.id;storedFuel()[id]=100;if(driveKey===id)driveFuel=100;saveState();fuel.textContent='العربية اتمونت ✓'};
 qa('[data-model-buy]',el).forEach(b=>b.onclick=()=>{
  const m=CAR_MODELS.find(x=>x.id===b.dataset.modelBuy);if(!m||isG())return;
  q('.box',el).innerHTML=`<div class="card"><h2>شراء ${esc(m.name)}</h2><img class="confirmAuto" src="${showroomCache.get(m.id)}" alt=""><p>هيتخصم ${money(m.price)} من رصيدك داخل اللعبة.</p><button class="lbtn pri" id="showroomBuy">تأكيد الشراء</button><button class="lbtn" id="showroomBack">رجوع للمعرض</button><p id="showroomMessage" class="hint" role="status"></p></div>`;
  q('#showroomBack',el).onclick=showroomUI;q('#showroomBuy',el).onclick=()=>{if(isG()||coins()<m.price){q('#showroomMessage',el).textContent='الكوين مش كفاية للشراء';return}buyCar(m,showroomUI);};
 });
}
function bootShowroom12(){
 openDealership=showroomUI;QUICK.push(['🚘','معرض السيارات',showroomUI]);
}

})();
