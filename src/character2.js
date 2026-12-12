(function(){
const T3 = window.THREE;
const BN = {hips:"J_Bip_C_Hips",spine:"J_Bip_C_Spine",chest:"J_Bip_C_Chest",neck:"J_Bip_C_Neck",head:"J_Bip_C_Head",
lUpLeg:"J_Bip_L_UpperLeg",lLoLeg:"J_Bip_L_LowerLeg",lFoot:"J_Bip_L_Foot",
rUpLeg:"J_Bip_R_UpperLeg",rLoLeg:"J_Bip_R_LowerLeg",rFoot:"J_Bip_R_Foot",
lUpArm:"J_Bip_L_UpperArm",lLoArm:"J_Bip_L_LowerArm",lHand:"J_Bip_L_Hand",
rUpArm:"J_Bip_R_UpperArm",rLoArm:"J_Bip_R_LowerArm",rHand:"J_Bip_R_Hand"};
const AX = new T3.Vector3(1,0,0), AZ = new T3.Vector3(0,0,1);
const q = new T3.Quaternion();
let bones = null, rest = {}, phase = 0, last = 0, bar = null, txt = null, fill = null;
function showBar(){
if(bar || document.getElementById("avbar")) return;
bar = document.createElement("div"); bar.id = "avbar";
bar.style.cssText = "position:fixed;inset-inline:22px;bottom:120px;z-index:9998;background:#0b1727e6;border:1px solid #ffffff26;border-radius:14px;padding:10px 14px;color:#ffe9a8;font:600 13px/1.6 system-ui;text-align:center";
txt = document.createElement("div"); txt.textContent = "جاري تحميل الشخصية… 0%"; bar.appendChild(txt);
const track = document.createElement("div");
track.style.cssText = "height:6px;border-radius:99px;background:#ffffff22;margin-top:8px;overflow:hidden";
fill = document.createElement("div");
fill.style.cssText = "height:100%;width:0%;background:linear-gradient(90deg,#ffd98f,#7ef0c0);transition:width .2s";
track.appendChild(fill); bar.appendChild(track); document.body.appendChild(bar);
}
window.__avProgress = function(p){
if(window.__avatarReady) return;
showBar();
const pc = Math.max(1, Math.min(99, Math.round(p*100)));
if(txt) txt.textContent = "جاري تحميل الشخصية… " + pc + "%";
if(fill) fill.style.width = pc + "%";
};
function failLine(msg){
if(document.getElementById("avfail")) return;
const d=document.createElement("div"); d.id="avfail";
d.style.cssText="position:fixed;inset-inline:16px;bottom:96px;z-index:9998;background:#7a1f1fdd;color:#ffe6e6;border:1px solid #ff9d9d55;border-radius:12px;padding:8px 12px;font:600 12px/1.5 system-ui;text-align:center";
d.textContent="تعذر تحميل شخصيتك ("+(msg||"خطأ")+") — العالم شغال عادي، اضغط شخصيتي للمحاولة تاني.";
document.body.appendChild(d);
setTimeout(function(){ if(d.parentNode) d.remove(); }, 12000);
}
function hideBar(){ if(bar){ bar.remove(); bar = null; txt = null; fill = null; } }
function collect(){
const m = window.__avModel; if(!m) return false;
bones = {};
m.traverse(function(o){ if(o.isBone && o.name){ for(const k in BN){ if(BN[k] === o.name) bones[k] = o; } } });
rest = {};
for(const k in bones) rest[k] = bones[k].quaternion.clone();
window.__avBones = Object.keys(bones).length;
return Object.keys(bones).length > 4;
}
function rot(k, axis, ang){
const b = bones[k]; if(!b || !rest[k]) return;
b.quaternion.copy(rest[k]); q.setFromAxisAngle(axis, ang); b.quaternion.multiply(q);
}
function loop(ts){
requestAnimationFrame(loop);
try{ loopBody(ts); }catch(e){ window.__avatarErr=String(e).slice(0,160); }
}
function loopBody(ts){
const t = (ts||0)/1000, dt = last ? Math.min(0.05, t-last) : 0.016; last = t;
if(!window.__avatarReady && window.__avatarErr && !window.__failShown){ window.__failShown=1; failLine("تعذر التنزيل"); }
if(window.__avatarReady && !bones){
collect(); applyCfg(window.__avatarCfg||null); hideBar(); topbar();
const c=window.__avatarCfg||{};
if(!c.g && window.__inWorld){
window.__needCreator=1;
if(window.__avRoot) window.__avRoot.visible=false;
const pl=window.__w4player&&window.__w4player(); if(pl) pl.visible=false;
setTimeout(function(){ if(!window.__creatorOpened){ window.__creatorOpened=1; if(window.__openLook) window.__openLook(); } }, 600);
}
}
const cfgNow=window.__avatarCfg||{};
if(window.__avRoot) window.__avRoot.visible=!!cfgNow.g;
if(window.__avatarReady && !cfgNow.g && window.__inWorld && !window.__creatorOpened){
window.__creatorOpened=1;
setTimeout(function(){ if(window.__openLook) window.__openLook(); }, 400);
}
if(!bones || !window.__avRoot) return;
const hd=document.getElementById("hd");
if(hd){
const moving=(window.__w4P&&window.__w4P.spd>0.35);
hd.style.transition="opacity .25s";
hd.style.opacity = moving? "0":"1";
hd.style.pointerEvents = moving? "none":"";
}
const P = window.__w4P || {spd:0};
const sp = P.spd || 0, moving = sp > 0.12;
phase += dt * (moving ? 2.4 + sp*1.6 : 1.0);
const amp = moving ? Math.min(1, sp/2.6) * 0.62 : 0;
const sw = Math.sin(phase*3.1), sw2 = Math.sin(phase*3.1 + Math.PI);
rot("lUpLeg", AX, sw*amp);   rot("rUpLeg", AX, sw2*amp);
rot("lLoLeg", AX, Math.max(0,-sw)*amp*1.1); rot("rLoLeg", AX, Math.max(0,-sw2)*amp*1.1);
rot("lFoot", AX, -Math.max(0,-sw)*amp*0.4); rot("rFoot", AX, -Math.max(0,-sw2)*amp*0.4);
rot("lUpArm", AZ, -1.16); rot("rUpArm", AZ, 1.16);
const ar = Math.sin(phase*3.1)*amp*0.45;
if(bones.lUpArm) bones.lUpArm.quaternion.multiply(q.setFromAxisAngle(AX, ar));
if(bones.rUpArm) bones.rUpArm.quaternion.multiply(q.setFromAxisAngle(AX, -ar));
rot("lLoArm", AZ, -0.14); rot("rLoArm", AZ, 0.14);
const br = Math.sin(t*1.5) * 0.02 * (moving ? 0.3 : 1);
rot("chest", AX, br + (moving ? 0.05 : 0));
rot("spine", AX, moving ? 0.03 : 0);
rot("head", AX, -br*0.5);
}
function applyCfg(c){
const m=window.__avModel, g=window.__avRoot;
if(!m||!g) return;
c=c||{};
const HCC=[[0.12,0.1,0.09],[0.29,0.18,0.11],[0.54,0.35,0.17],[0.85,0.7,0.42],[0.71,0.25,0.18],[0.6,0.62,0.7]];
const SKC=[[0.96,0.83,0.7],[0.91,0.72,0.56],[0.78,0.56,0.37],[0.64,0.42,0.25],[0.43,0.27,0.16]];
const SHC=[[0.18,0.44,0.66],[0.18,0.55,0.34],[0.71,0.34,0.23],[0.61,0.44,0.07],[0.48,0.31,0.63],[0.12,0.44,0.47]];
const EYC=[[0.24,0.16,0.1],[0.18,0.32,0.55],[0.2,0.45,0.3],[0.45,0.28,0.5],[0.3,0.3,0.34]];
g.scale.setScalar(c.h||1);
if(bones&&bones.head) bones.head.scale.setScalar(c.head||1);
if(bones&&bones.chest){ const b=c.build||1; bones.chest.scale.set(b,1,b); }
if(bones&&bones.hips){ const b=c.build||1; bones.hips.scale.set(b,1,b); }
const hc=HCC[(c.hair|0)%6]||HCC[0], sc=SHC[(c.shirt|0)%6]||SHC[0], sk=SKC[(c.skin|0)%5]||SKC[0], ec=EYC[(c.eye|0)%5]||EYC[0];
const dress=(c.outfit==="dress");
m.traverse(function(o){
if(!o.isMesh||!o.material) return;
const arr=Array.isArray(o.material)?o.material:[o.material];
arr.forEach(function(mt){
if(!mt.color) return;
const n=((mt.name||"")+" "+(o.name||"")).toLowerCase();
if(n.indexOf("hair")>=0) mt.color.setRGB(hc[0]*1.5,hc[1]*1.5,hc[2]*1.5);
else if(n.indexOf("tops")>=0||n.indexOf("cloth")>=0) mt.color.setRGB(sc[0]*1.35,sc[1]*1.35,sc[2]*1.35);
else if(n.indexOf("bottoms")>=0) { if(dress) mt.color.setRGB(sc[0]*1.35,sc[1]*1.35,sc[2]*1.35); else mt.color.setRGB(0.26,0.30,0.48); }
else if(n.indexOf("eye")>=0&&n.indexOf("white")<0) mt.color.setRGB(ec[0]*1.6,ec[1]*1.6,ec[2]*1.6);
else if(n.indexOf("body")>=0||n.indexOf("skin")>=0||n.indexOf("face")>=0) mt.color.setRGB(sk[0]*1.25,sk[1]*1.25,sk[2]*1.25);
});
});
}
window.__applyAvatarCfg=applyCfg;
function topbar(){
if(document.getElementById("navdot")) return;
const hd = document.getElementById("hd"); if(!hd) return;
const b = document.createElement("button");
b.id="navdot"; b.type="button"; b.textContent="⋮";
b.style.cssText="position:fixed;top:8px;inset-inline-start:8px;z-index:9999;width:38px;height:38px;border-radius:50%;border:1px solid #ffffff33;background:#0b1727cc;color:#ffe9a8;font-size:20px;line-height:1;display:flex;align-items:center;justify-content:center";
b.onclick=function(){ hd.hidden = !hd.hidden; b.textContent = hd.hidden? "⋮" : "×"; };
document.body.appendChild(b);
window.__navdot=b;
}
window.__retint=function(){ applyCfg(window.__avatarCfg||null); };
requestAnimationFrame(loop);
})();
(function(){
const SKC=[[0.96,0.83,0.7],[0.91,0.72,0.56],[0.78,0.56,0.37],[0.64,0.42,0.25],[0.43,0.27,0.16]];
const HCC=[[0.12,0.1,0.09],[0.29,0.18,0.11],[0.54,0.35,0.17],[0.85,0.7,0.42],[0.71,0.25,0.18],[0.6,0.62,0.7]];
const SHC=[[0.18,0.44,0.66],[0.18,0.55,0.34],[0.71,0.34,0.23],[0.61,0.44,0.07],[0.48,0.31,0.63],[0.12,0.44,0.47]];
const EYC=[[0.24,0.16,0.1],[0.18,0.32,0.55],[0.2,0.45,0.3],[0.45,0.28,0.5],[0.3,0.3,0.34]];
const DEF={g:"girl",name:"",h:1,build:1,head:1,skin:0};
const rgb=c=>"rgb("+c.map(v=>Math.round(Math.min(1,Math.max(0,v))*255)).join(",")+")";
function uid(){ try{ return (window.cur&&(window.cur.id||window.cur.ph))||"guest"; }catch(e){ return "guest"; } }
function key(){ return "mj-av-"+uid(); }
function load(){ try{ const s=localStorage.getItem(key()); if(s) return Object.assign({},DEF,JSON.parse(s)); }catch(e){} return null; }
function save(c){ try{ localStorage.setItem(key(), JSON.stringify(c)); }catch(e){} }
function apply(c){ if(window.__applyAvatarCfg) window.__applyAvatarCfg(c); }
function row(label,k,min,max,step,val){
return '<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;opacity:.9"><span>'+label+'</span><span data-out="'+k+'">'+Number(val).toFixed(2)+'</span></div>'
+'<input type="range" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" style="width:100%;accent-color:#ffd98f"></div>';
}
function swatches(label,k,arr,sel){
let h='<div style="margin-top:12px"><div style="opacity:.85;margin-bottom:6px">'+label+'</div><div style="display:flex;gap:8px;flex-wrap:wrap">';
arr.forEach(function(c,j){
h+='<button data-swat="'+k+'" data-v="'+j+'" style="width:36px;height:36px;border-radius:50%;border:2px solid '+(sel==j?"#ffd98f":"#ffffff33")+';background:'+rgb(c)+'"></button>';
});
return h+'</div></div>';
}
function panel(){
const w=document.createElement("div"); w.id="looksheet";
w.style.cssText="position:fixed;inset:0;z-index:99999;background:#000a;display:flex;align-items:flex-end";
w.onclick=function(e){ if(e.target===w) w.remove(); };
return w;
}
function genderStep(c){
const w=panel();
const box=document.createElement("div");
box.style.cssText="background:#0b1727;color:#fff;width:100%;border-radius:18px 18px 0 0;padding:20px 16px 24px;font:600 14px/1.6 system-ui;text-align:center";
box.innerHTML='<h3 style="margin:0 0 4px;color:#ffe9a8">اختر شخصيتك</h3>'
+'<p style="opacity:.7;font-size:12px;margin:0 0 16px">كل واحد يعمل شخصيته بنفسه</p>'
+'<div style="display:flex;gap:12px;justify-content:center">'
+'<button id="gGirl" style="flex:1;max-width:150px;padding:18px 8px;border-radius:16px;border:2px solid #ffd98f;background:#ffffff12;color:#fff;font:700 15px system-ui">👧 بنت</button>'
+'<button id="gBoy" style="flex:1;max-width:150px;padding:18px 8px;border-radius:16px;border:2px solid #ffffff33;background:#ffffff08;color:#ffffff88;font:700 15px system-ui">👦 ولد</button>'
+'</div><p id="gNote" style="opacity:0;color:#ffd98f;font-size:12px;margin:12px 0 0">موديل الولد لسه مش جاهز — بنجهزه وننزّله قريب. اختار بنت دلوقتي.</p>';
w.appendChild(box); document.body.appendChild(w);
box.querySelector("#gBoy").onclick=function(){ c.g="boy"; save(c); window.__avatarCfg=c; apply(c); w.remove(); creator(c); };
box.querySelector("#gGirl").onclick=function(){ c.g="girl"; save(c); window.__avatarCfg=c; apply(c); w.remove(); creator(c); };
}
function creator(c){
if(document.getElementById("looksheet")) return;
const w=panel();
const box=document.createElement("div");
box.style.cssText="background:#0b1727;color:#fff;width:100%;border-radius:18px 18px 0 0;padding:14px 16px 20px;font:600 13px/1.5 system-ui;max-height:82vh;overflow:auto";
box.innerHTML='<div style="display:flex;align-items:center;gap:8px"><h3 style="margin:0;flex:1;color:#ffe9a8">🧑‍🎨 صانع الشخصية</h3>'
+'<button id="lksave" style="background:#ffd98f;color:#0b1727;border:0;border-radius:10px;padding:8px 14px;font:700 13px system-ui">حفظ</button>'
+'<button id="lkx" style="background:#ffffff18;color:#fff;border:0;border-radius:10px;padding:8px 12px;font:600 13px system-ui">إغلاق</button></div>'
+'<div style="margin-top:12px"><div style="opacity:.85;margin-bottom:4px">اسم الشخصية</div>'
+'<input id="lkname" value="'+(c.name||"").replace(/"/g,"&quot;")+'" placeholder="اكتب اسم شخصيتك" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffffff33;background:#ffffff0f;color:#fff;font:600 14px system-ui"></div>'
+row("الطول","h",0.85,1.18,0.01,c.h)
+row("الجسم (نحيف ← عريض)","build",0.82,1.3,0.02,c.build)
+row("حجم الراس","head",0.85,1.2,0.01,c.head)
+swatches("لون البشرة","skin",SKC,c.skin)
+swatches("لون الشعر","hair",HCC,c.hair)
+swatches("لون العين","eye",EYC,c.eye)
+swatches("لون الهدوم","shirt",SHC,c.shirt)
+'<div style="margin-top:12px;opacity:.85">اللبس</div><div style="display:flex;gap:8px;margin-top:6px">'
+'<button data-of="top" style="flex:1;padding:10px;border-radius:12px;border:2px solid '+(c.outfit==="top"?"#ffd98f":"#ffffff33")+';background:#ffffff10;color:#fff;font:700 13px system-ui">تيشيرت وشورت</button>'
+'<button data-of="dress" style="flex:1;padding:10px;border-radius:12px;border:2px solid '+(c.outfit==="dress"?"#ffd98f":"#ffffff33")+';background:#ffffff10;color:#fff;font:700 13px system-ui">فستان</button>'
+'</div>'
+'<p style="opacity:.55;font-size:11px;margin:14px 0 0">الشكل بيتغير بالعظام والألوان (الموديل الحالي ماعندهوش قطع شعر أو لبس منفصلة).</p>';
w.appendChild(box); document.body.appendChild(w);
box.querySelector("#lkx").onclick=function(){ w.remove(); };
box.querySelector("#lksave").onclick=function(){
c.name=box.querySelector("#lkname").value.slice(0,24); save(c); window.__avatarCfg=c; apply(c); w.remove();
};
box.querySelectorAll('input[type="range"]').forEach(function(inp){
inp.oninput=function(){
const k=inp.getAttribute("data-k"); c[k]=parseFloat(inp.value);
const o=box.querySelector('[data-out="'+k+'"]'); if(o) o.textContent=Number(c[k]).toFixed(2);
apply(c);
};
});
box.querySelectorAll("[data-swat]").forEach(function(b){
b.onclick=function(){
const k=b.getAttribute("data-swat"), v=+b.getAttribute("data-v");
c[k]=v; apply(c);
box.querySelectorAll('[data-swat="'+k+'"]').forEach(function(o){ o.style.border="2px solid "+(o===b?"#ffd98f":"#ffffff33"); });
};
});
box.querySelectorAll("[data-of]").forEach(function(b){
b.onclick=function(){
c.outfit=b.getAttribute("data-of"); apply(c);
box.querySelectorAll("[data-of]").forEach(function(o){ o.style.border="2px solid "+(o===b?"#ffd98f":"#ffffff33"); });
};
});
}
function open(){
if(window.__openLook2 && !document.getElementById("cr2")){ window.__openLook2(); return; }
if(document.getElementById("looksheet")) return;
let c=load();
if(!c){ genderStep(Object.assign({},DEF)); } else creator(c);
}
document.addEventListener("click", function(e){
const t=e.target.closest && e.target.closest('[data-a="mylook"]');
if(!t) return;
e.preventDefault(); e.stopPropagation(); open();
}, true);
window.__openLook=open;
window.__avatarCfg=load();
})();
(function(){
const LAT=28.24, LON=33.62, TZ=2;   /* الطور - جنوب سيناء */
const rad=Math.PI/180, deg=180/Math.PI;
function sunPos(y,m,d){
const jd=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d-1524.5;
const n=jd-2451545.0;
const L=(280.460+0.9856474*n)%360;
const g=((357.528+0.9856003*n)%360)*rad;
const lam=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*rad;
const eps=(23.439-0.0000004*n)*rad;
const dec=Math.asin(Math.sin(eps)*Math.sin(lam));
const ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam));
const eqt=(L-deg*ra+360)%360;
const eqtm=(eqt>180?eqt-360:eqt)*4; /* minutes */
return {dec:dec, eqt:eqtm};
}
function hourAngle(h,dec){
const c=(Math.sin(h*rad)-Math.sin(LAT*rad)*Math.sin(dec))/(Math.cos(LAT*rad)*Math.cos(dec));
if(c>1||c<-1) return null;
return Math.acos(c)*deg/15;
}
function fmt(h){
if(h===null||isNaN(h)) return "--:--";
let t=h+TZ-LON/15;
t=((t%24)+24)%24;
let hh=Math.floor(t), mm=Math.round((t-hh)*60);
if(mm===60){hh=(hh+1)%24;mm=0}
const ap=hh<12?"ص":"م";
let h12=hh%12; if(h12===0)h12=12;
return h12+":"+String(mm).padStart(2,"0")+" "+ap;
}
function times(now){
const s=sunPos(now.getFullYear(),now.getMonth()+1,now.getDate());
const noon=12-s.eqt/60;
const asrAlt=Math.atan(1/(1+Math.tan(Math.abs(LAT*rad-s.dec))))*deg;
const f=hourAngle(-18,s.dec), i=hourAngle(-17,s.dec), a=hourAngle(asrAlt,s.dec);
const sr=hourAngle(-0.833,s.dec);
return {
fajr: f===null?null:noon-f,
sunrise: sr===null?null:noon-sr,
dhuhr: noon,
asr: a===null?null:noon+a,
maghrib: sr===null?null:noon+sr,
isha: i===null?null:noon+i
};
}
function hijri(now){
try{
return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(now);
}catch(e){
try{ return new Intl.DateTimeFormat("ar-SA-u-ca-islamic",{day:"numeric",month:"long",year:"numeric"}).format(now); }
catch(e2){ return ""; }
}
}
function greg(now){
try{ return new Intl.DateTimeFormat("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now); }
catch(e){ return now.toDateString(); }
}
let el=null, tEl=null, pEl=null, lastDay=-1, cache=null;
function build(){
if(el||!document.body) return;
el=document.createElement("div"); el.id="hudclock";
el.style.cssText="position:fixed;top:110px;inset-inline-start:8px;z-index:9996;background:#0b1727d9;border:1px solid #ffffff26;border-radius:14px;padding:7px 10px;color:#eef4ff;font:600 11px/1.5 system-ui;text-align:start;max-width:186px;backdrop-filter:blur(4px)";
el.innerHTML='<div id="hcTime" style="font-size:14px;color:#ffe9a8"></div><div id="hcDate"></div><div id="hcHij" style="color:#b8e8c8"></div>'
+'<div id="hcPray" style="margin-top:6px;padding-top:6px;border-top:1px solid #ffffff1f;font-size:10.5px;line-height:1.65"></div>';
document.body.appendChild(el);
tEl=el.querySelector("#hcTime");
}
function tick(){
if(!document.body) return;
build(); if(!el) return;
const now=new Date();
tEl.textContent=now.toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"});
el.querySelector("#hcDate").textContent=greg(now);
el.querySelector("#hcHij").textContent=hijri(now);
const d=now.getDate();
if(d!==lastDay){
lastDay=d; cache=times(now);
const t=cache;
el.querySelector("#hcPray").innerHTML="🕌 "+fmt(t.fajr)+" · "+fmt(t.dhuhr)+"<br>"+fmt(t.asr)+" · "+fmt(t.maghrib)+"<br>"+fmt(t.isha);
}
setTimeout(tick, 1000);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick); else tick();
window.__prayerTimes=function(){ return times(new Date()); };
})();
(function(){
const css = ''
+'#hd{position:fixed!important;top:0;bottom:0;inset-inline-start:0;width:280px;max-width:84vw;display:flex!important;flex-direction:column;align-items:stretch;gap:6px;padding:14px 12px 18px;overflow:auto;background:#0b1727f7;border-inline-end:2px solid var(--gold);z-index:9998;box-shadow:6px 0 24px #0007}'
+'#hd[hidden]{display:none!important}'
+'#hd button{width:100%;text-align:start;justify-content:flex-start}'
+'#navdot{top:8px!important;inset-inline-start:8px!important;width:42px!important;height:42px!important;font-size:22px!important}'
+'#w4zin,#w4zout{display:none!important}'
+'#hdprof{display:flex;align-items:center;gap:10px;padding:6px 4px 12px;border-bottom:1px solid #ffffff26;margin-bottom:6px}'
+'#hdprof img,#hdprof .av{width:52px;height:52px;border-radius:50%;object-fit:cover;background:#ffffff18;display:flex;align-items:center;justify-content:center;font-size:22px}'
+'#hdprof .nm{font:700 15px/1.4 system-ui;color:#ffe9a8}'
+'#hdprof .st{font:600 11px/1.4 system-ui;color:#b8e8c8;opacity:.9}';
const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);
function profBlock(){
let u=null; try{ u=window.cur||null; }catch(e){}
const d=document.createElement("div"); d.id="hdprof";
const nm=(u&&(u.n||u.full||u.name))||"مستخدم";
const stage=(u&&(u.g||u.stage||""))||"";
const pic=(u&&(u.pic||u.img))||"";
d.innerHTML=(pic?'<img src="'+pic+'" alt="">':'<div class="av">🧑</div>')
+'<div><div class="nm">'+nm+'</div><div class="st">'+stage+'</div></div>';
return d;
}
function myDataBtn(){
const b=document.createElement("button"); b.id="hddata"; b.textContent="🗂 بياناتي";
b.onclick=function(){ openData(); };
return b;
}
function openData(){
if(document.getElementById("datasheet")) return;
let u=null; try{ u=window.cur||null; }catch(e){}
const w=document.createElement("div"); w.id="datasheet";
w.style.cssText="position:fixed;inset:0;z-index:99999;background:#000a;display:flex;align-items:flex-end";
w.onclick=function(e){ if(e.target===w) w.remove(); };
const box=document.createElement("div");
box.style.cssText="background:#0b1727;color:#fff;width:100%;border-radius:18px 18px 0 0;padding:16px;font:600 13px/1.6 system-ui;max-height:78vh;overflow:auto";
box.innerHTML='<div style="display:flex;gap:8px;align-items:center"><h3 style="margin:0;flex:1;color:#ffe9a8">🗂 بياناتي</h3>'
+'<button id="dsave" style="background:#ffd98f;color:#0b1727;border:0;border-radius:10px;padding:8px 14px;font:700 13px system-ui">حفظ</button>'
+'<button id="dx" style="background:#ffffff18;color:#fff;border:0;border-radius:10px;padding:8px 12px;font:600 13px system-ui">إغلاق</button></div>'
+'<div style="margin-top:12px;opacity:.8">الاسم</div><input id="dn" value="'+((u&&(u.n||u.full))||"").replace(/"/g,"&quot;")+'" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffffff33;background:#ffffff0f;color:#fff;font:600 14px system-ui">'
+'<div style="margin-top:10px;opacity:.8">الهاتف</div><input id="dp" value="'+((u&&u.ph)||"")+'" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffffff33;background:#ffffff0f;color:#fff;font:600 14px system-ui">'
+'<p style="opacity:.6;font-size:11px;margin:12px 0 0">أي تعديل بيتبعت للإدارة كإشعار للمراجعة.</p>';
w.appendChild(box); document.body.appendChild(w);
box.querySelector("#dx").onclick=function(){ w.remove(); };
box.querySelector("#dsave").onclick=function(){
const n=box.querySelector("#dn").value.trim(), p=box.querySelector("#dp").value.trim();
try{
if(u){ if(u.n!==undefined)u.n=n; if(u.full!==undefined)u.full=n; if(u.ph!==undefined)u.ph=p; }
const S=window.S||null;
if(S&&S.notes&&u){ S.notes.push({id:u.id, ti:"طلب تعديل بيانات", dt:new Date().toISOString().slice(0,10), by:n+" · "+p, rd:false}); }
localStorage.setItem("mj-mydata-"+((u&&u.id)||"guest"), JSON.stringify({n:n,ph:p}));
}catch(e){}
w.remove();
};
}
let _busy=false,_last=0;
function decorate(){
if(_busy) return;
if(Date.now()-_last<400) return;
_last=Date.now(); _busy=true;
try{ decorate0(); }catch(e){}
setTimeout(function(){_busy=false;},50);
}
function decorate0(){
const hd=document.getElementById("hd");
if(!hd) return;
const old=document.getElementById("hdprof");
const fresh=profBlock();
if(old){ if(old.innerHTML!==fresh.innerHTML) hd.replaceChild(fresh, old); }
else hd.insertBefore(fresh, hd.firstChild);
if(!document.getElementById("hddata")){ const b=myDataBtn(); hd.appendChild(b); }
const clock=document.getElementById("hudclock");
if(clock && clock.parentNode!==hd){ hd.appendChild(clock); clock.style.position="static"; clock.style.maxWidth="100%"; clock.style.marginTop="8px"; }
}
const mo=new MutationObserver(function(){ if(!_busy) decorate(); });
document.addEventListener("DOMContentLoaded", function(){
const hd=document.getElementById("hd");
if(hd){ mo.observe(hd,{childList:true}); decorate(); }
if(hd) hd.hidden=true;
const dot=document.getElementById("navdot");
if(dot){ const old=dot.onclick; dot.onclick=function(e){ if(old) old.call(this,e); decorate(); }; }
});
})();
(function(){
const T3 = window.THREE;
const clamp = (v,a,b)=>v<a?a:(v>b?b:v);
const lerp = (a,b,t)=>a+(b-a)*t;
const mix = (c1,c2,t)=>[lerp(c1[0],c2[0],t),lerp(c1[1],c2[1],t),lerp(c1[2],c2[2],t)];
const css = c=>"rgb("+c.map(v=>Math.round(clamp(v,0,1)*255)).join(",")+")";
const NIGHT={top:[0.06,0.10,0.22],mid:[0.13,0.19,0.34],bot:[0.22,0.30,0.46]};
const DAY  ={top:[0.42,0.69,0.90],mid:[0.61,0.80,0.93],bot:[0.92,0.97,1.00]};
const DUSK ={top:[0.33,0.24,0.46],mid:[0.86,0.55,0.45],bot:[1.00,0.79,0.56]};
function env(){ return window.__w4env || null; }
function apply(h){
const e = env(); if(!e) return;
const elev = Math.sin((h-6)/12*Math.PI);           /* 6 = sunrise, 18 = sunset */
const dayF = clamp(elev,0,1);
const nightF = clamp(-elev*2.2,0,1);
const duskF = Math.max(0, 1 - Math.abs(elev)*4.5) * (dayF>0.05?0.6:1);
const d = clamp(dayF*1.15,0,1);
let sky = {
top: mix(mix(NIGHT.top, DAY.top, d), DUSK.top, duskF*0.7),
mid: mix(mix(NIGHT.mid, DAY.mid, d), DUSK.mid, duskF*0.8),
bot: mix(mix(NIGHT.bot, DAY.bot, d), DUSK.bot, duskF*0.9)
};
if(e.cv3){
e.cv3.style.backgroundImage = "radial-gradient(circle at 78% 16%,rgba(255,248,232,"+(0.15+0.85*d).toFixed(2)+") 0%,rgba(255,238,198,"+(0.10+0.5*d).toFixed(2)+") 4%,transparent 18%),"
+ "linear-gradient("+css(sky.top)+" 0%,"+css(sky.mid)+" 45%,"+css(sky.bot)+" 100%)";
}
if(e.sun){
const ang=(h-6)/12*Math.PI;
e.sun.position.set(Math.cos(ang)*90, Math.max(4, elev*110), Math.sin(ang)*60);
e.sun.intensity = 0.34 + 0.86*d;
const warm = clamp(1-dayF*1.6,0,1);
const moon = clamp(1-dayF*2.2,0,1);
e.sun.color.setRGB(lerp(1,0.72,moon), lerp(1,0.80,moon), lerp(1,0.98,moon));
e.sun.intensity = 0.34 + 0.86*d;
}
if(e.hemi) e.hemi.intensity = 0.52 + 0.46*d;
if(e.amb) e.amb.intensity = 0.42 + 0.10*d;
if(e.scene && e.scene.fog){
e.scene.fog.color.setRGB(sky.mid[0]*0.95, sky.mid[1]*0.97, sky.mid[2]*1.0);
}
if(e.hemi && e.hemi.color){
e.hemi.color.setRGB(lerp(0.42,0.81,d), lerp(0.50,0.89,d), lerp(0.72,0.97,d));
}
if(window.__w4sky){const nf=Math.max(0,1-d*2.4);if(window.__w4sky.stars){window.__w4sky.stars.material.opacity=0.95*nf;window.__w4sky.stars.visible=nf>0.05}if(window.__w4sky.moon){window.__w4sky.moon.material.opacity=nf;window.__w4sky.moon.visible=nf>0.05}}
if(window.__w4glow){const g=Math.max(0,1-d*2.2);window.__w4glow.forEach(function(m){m.emissive.setRGB(1.0*g,0.74*g,0.38*g)})}
window.__w4hour = h; window.__w4dayF = d;
}
function tick(){
const now=new Date();
apply(window.__todH==null?now.getHours()+now.getMinutes()/60:window.__todH);
setTimeout(tick, 60000);
}
window.__setHour=apply;
const iv=setInterval(function(){ if(env()){ clearInterval(iv); tick(); } }, 400);
setTimeout(function(){ if(env()) apply(window.__todH==null?new Date().getHours()+new Date().getMinutes()/60:window.__todH); }, 1500);
})();
(function(){
if(window.__mq)return;window.__mq=1;
const SK=[[0.96,0.84,0.71],[0.91,0.75,0.60],[0.80,0.60,0.42],[0.66,0.45,0.28],[0.46,0.30,0.19]];
const HAIRC=[[0.10,0.09,0.08],[0.29,0.18,0.11],[0.54,0.35,0.17],[0.85,0.72,0.45],[0.66,0.24,0.18],[0.62,0.64,0.72]];
const SHIRTC=[[0.18,0.44,0.66],[0.20,0.56,0.36],[0.70,0.34,0.24],[0.62,0.46,0.10],[0.48,0.31,0.63],[0.14,0.45,0.48]];
const EYEC=[[0.24,0.16,0.10],[0.18,0.32,0.55],[0.20,0.45,0.30],[0.45,0.28,0.50],[0.30,0.30,0.34]];
let G=null,parts={},cfg=null,ready=false,tries=0;
function mk(T,geo,mat,x,y,z,parent){
const m=new T.Mesh(geo,mat);m.position.set(x,y,z);(parent||G).add(m);return m;
}
function build(T,scene,P){
G=new T.Group();scene.add(G);window.__mqRoot=G;
const skin=new T.MeshLambertMaterial({color:0xe9c6a2});
const skinD=new T.MeshLambertMaterial({color:0xddb994});
function cap(parent,r,len,x,y,z){ // capsule hanging down from (x,y,z)
const g=mk(T,new T.CapsuleGeometry(r,len,10,20),skin,x,y-len/2,z,parent); return g;
}
function ball(parent,r,x,y,z,sx,sy,sz){
const s=mk(T,new T.SphereGeometry(r,20,16),skin,x,y,z,parent);
s.scale.set(sx||1,sy||1,sz||1); return s;
}
const torso=new T.Group();G.add(torso);
const sh=mk(T,new T.CapsuleGeometry(0.072,0.26,8,14),skin,0,1.235,0,torso); sh.rotation.z=Math.PI/2; sh.scale.set(1,1,0.86);
const chest=cap(torso,0.183,0.20,0,1.27,0); chest.scale.z=0.76;
const waist=mk(T,new T.CylinderGeometry(0.152,0.172,0.20,20),skin,0,1.03,0,torso); waist.scale.z=0.82;
const hips=mk(T,new T.SphereGeometry(0.20,22,16),skin,0,0.91,0,torso); hips.scale.set(1.06,0.74,0.86);
const neck=mk(T,new T.CylinderGeometry(0.085,0.10,0.10,16),skin,0,1.38,0);
const head=mk(T,new T.SphereGeometry(0.265,28,22),skin,0,1.57,0);
head.scale.set(1,1.04,0.98);
const SR=0.086;
function arm(side){
const g=new T.Group();g.position.set(side*0.20,1.26,0);G.add(g);
ball(g,SR,0,0.01,0);            // كتف
cap(g,SR,0.16,0,0.01,0);
const el=new T.Group();el.position.set(0,-0.16,0);g.add(el);
ball(el,SR,0,0,0);              // مرفق
cap(el,SR,0.16,0,0,0);
const hnd=mk(T,new T.BoxGeometry(0.082,0.135,0.052),skin,0,-0.215,0.004,el); hnd.rotation.x=0.05; hnd.scale.set(1,1,1); // كف
return {g:g,el:el};
}
const LR=0.10;
function leg(side){
const g=new T.Group();g.position.set(side*0.095,0.90,0);G.add(g);
cap(g,LR,0.22,0,0,0);
const kn=new T.Group();kn.position.set(0,-0.22,0);g.add(kn);
ball(kn,LR,0,0,0);              // ركبة
cap(kn,0.093,0.20,0,0,0);
const ft=mk(T,new T.BoxGeometry(0.100,0.062,0.205),skin,0,-0.272,0.042,kn); // قدم
return {g:g,kn:kn};
}
const aL=arm(-1),aR=arm(1),lL=leg(-1),lR=leg(1);
const clothG=new T.Group();G.add(clothG);
const hairG=new T.Group();head.add(hairG);
parts={torso:torso,head:head,neck:neck,aL:aL,aR:aR,lL:lL,lR:lR,skin:skin,skinD:skinD,sh:sh,chest:chest,waist:waist,hips:hips,clothG:clothG,hairG:hairG};
const face=new T.Group();head.add(face);face.position.set(0,-0.02,0.252);
parts.face=face;
ready=true;window.__mqReady=true;
applyCfg(window.__mqCfg||{});
if(!window.__avatarCfg){
let tries2=0;
const iv=setInterval(function(){
tries2++;
if(window.cur){ clearInterval(iv); setTimeout(function(){ if(!window.__avatarCfg&&window.__openLook) window.__openLook(); }, 1100); }
else if(tries2>90) clearInterval(iv);
},400);
}
}
function clearGroup(g){while(g.children.length)g.remove(g.children[0]);}
function applyCfg(c){
if(!G||!parts.head)return;
cfg=c||{};window.__mqCfg=cfg;
const T=window.THREE;
const skinC=SK[Math.min(SK.length-1,cfg.skin==null?1:+cfg.skin)]||SK[1];
const isGirl=(cfg.g||"girl")==="girl";
parts.skin.color.setRGB(skinC[0],skinC[1],skinC[2],T.SRGBColorSpace);
parts.skinD.color.setRGB(skinC[0]*0.93,skinC[1]*0.93,skinC[2]*0.93,T.SRGBColorSpace);
if(cfg.eyes==null)cfg.eyes=true; if(cfg.mouth==null)cfg.mouth=true; if(cfg.hair==null)cfg.hair=1;
const hS=cfg.h==null?1:+cfg.h, bS=cfg.build==null?1:+cfg.build, hd=cfg.head==null?1:+cfg.head;
G.scale.set(bS,hS,bS);
parts.head.scale.set(1.0*hd,1.04*hd,0.98*hd);
if(isGirl){
parts.chest.scale.set(0.95,1,0.80); parts.sh.scale.set(0.86,1,0.86);
parts.waist.scale.set(0.86,1,0.84); parts.hips.scale.set(1.18,0.76,0.94);
}else{
parts.chest.scale.set(1.06,1,0.86); parts.sh.scale.set(1.10,1,0.88);
parts.waist.scale.set(1.05,1,0.88); parts.hips.scale.set(1.0,0.72,0.86);
}
clearGroup(parts.face);
const wearHijab=(cfg.g==='girl')&&(cfg.hijab==='hijab'||cfg.hijab==='niqab'||cfg.hijab==='khimar');
parts.face.position.set(0,-0.02,wearHijab?0.312:0.252);
const eyeC=EYEC[Math.min(EYEC.length-1,cfg.eye|0)]||EYEC[0];
if(cfg.eyes!=null||cfg.mouth!=null){
const wm=new T.MeshBasicMaterial({color:0xffffff});
const im=new T.MeshBasicMaterial({color:new T.Color(eyeC[0],eyeC[1],eyeC[2])});
const pm=new T.MeshBasicMaterial({color:0x101014});
const lidM=new T.MeshBasicMaterial({color:new T.Color(eyeC[0]*0.55,eyeC[1]*0.55,eyeC[2]*0.55)});
const browM=new T.MeshBasicMaterial({color:new T.Color(0.20,0.14,0.10)});
[-1,1].forEach(s=>{
const e=new T.Mesh(new T.SphereGeometry(0.030,14,12),wm);e.position.set(s*0.070,0.012,0);e.scale.set(1,0.80,0.40);parts.face.add(e);
const i=new T.Mesh(new T.SphereGeometry(0.017,12,10),im);i.position.set(s*0.070,0.010,0.010);i.scale.set(1,1,0.38);parts.face.add(i);
const p=new T.Mesh(new T.SphereGeometry(0.008,10,8),pm);p.position.set(s*0.070,0.010,0.017);parts.face.add(p);
const lid=new T.Mesh(new T.BoxGeometry(0.058,0.007,0.016),lidM);lid.position.set(s*0.070,0.030,0.010);lid.rotation.z=s*0.10;parts.face.add(lid);
const br=new T.Mesh(new T.BoxGeometry(0.054,0.009,0.014),browM);br.position.set(s*0.070,0.058,0.008);br.rotation.z=-s*0.12;parts.face.add(br);
});
if(cfg.mouth!=null&&cfg.hijab!=='niqab'){const mo=new T.Mesh(new T.BoxGeometry(0.048,0.009,0.014),new T.MeshBasicMaterial({color:0xb5837c}));
mo.position.set(0,-0.082,0.004);parts.face.add(mo);}
}
clearGroup(parts.hairG);
if(cfg.hairOn!==false&&cfg.hair!=null&&!((cfg.g==='girl')&&(cfg.hijab==='hijab'||cfg.hijab==='niqab'||cfg.hijab==='khimar'))){
const hc=HAIRC[Math.min(HAIRC.length-1,cfg.hair|0)]||HAIRC[0];
const H=parts.hairG;
const hm=new T.MeshLambertMaterial({color:new T.Color().setRGB(hc[0],hc[1],hc[2],T.SRGBColorSpace)});
const cap2=new T.Mesh(new T.SphereGeometry(0.292,24,18,0,Math.PI*2,0,Math.PI*0.52),hm);
cap2.position.set(0,0.040,-0.014);cap2.scale.set(1.0,0.95,1.0);H.add(cap2);
for(let i=-2;i<=2;i++){const f=new T.Mesh(new T.SphereGeometry(0.064,12,8),hm);f.position.set(i*0.054,0.086-Math.abs(i)*0.014,0.212);f.scale.set(1.3,0.6,0.75);f.rotation.x=-0.25;H.add(f);}
[-1,1].forEach(s=>{const sb=new T.Mesh(new T.BoxGeometry(0.045,0.13,0.06),hm);sb.position.set(s*0.245,-0.02,0.02);H.add(sb);});
if(cfg.hairStyle==="long"){
const bk=new T.Mesh(new T.SphereGeometry(0.30,20,16),hm);bk.position.set(0,-0.10,-0.06);bk.scale.set(1.0,1.25,0.95);H.add(bk);
const dr=new T.Mesh(new T.CylinderGeometry(0.26,0.30,0.34,18),hm);dr.position.set(0,-0.30,-0.05);H.add(dr);
}
}
function torsoShape(mat,prof,dz){
const pts=prof.map(function(p){return new T.Vector2(p[0],p[1]);});
const m=new T.Mesh(new T.LatheGeometry(pts,30),mat);
m.scale.z=dz; G.add(m); return m;
}
if(cfg.cloth!==false&&cfg.shirt!=null){
let sc=SHIRTC[Math.min(SHIRTC.length-1,cfg.shirt|0)]||SHIRTC[0];
if(cfg.shirtHex&&/^#[0-9a-f]{6}$/i.test(cfg.shirtHex)){ const hx=cfg.shirtHex.slice(1); sc=[parseInt(hx.slice(0,2),16)/255,parseInt(hx.slice(2,4),16)/255,parseInt(hx.slice(4,6),16)/255]; }
const CG=parts.clothG; clearGroup(CG);
const cm=new T.MeshLambertMaterial({color:new T.Color().setRGB(sc[0],sc[1],sc[2],T.SRGBColorSpace)});
const kind=cfg.outfit||"top";
if(isGirl){
const body=torsoShape(cm,[[0.246,0.80],[0.226,0.97],[0.196,1.07],[0.184,1.15],[0.202,1.25],[0.196,1.30],[0.140,1.345],[0.098,1.358]],0.86);
[-1,1].forEach(function(sd){
const sl=new T.Mesh(new T.CylinderGeometry(0.120,0.098,0.26,16),cm);
sl.position.set(sd*0.200,1.205,0);CG.add(sl);
});
const long=(kind==="dress"||kind==="abaya");
const sk=new T.Mesh(new T.CylinderGeometry(0.225,long?0.40:0.36,long?0.96:0.86,24),cm);
sk.position.set(0,long?0.50:0.52,0);CG.add(sk);
}else{
const body=torsoShape(cm,[[0.258,0.80],[0.242,0.97],[0.216,1.07],[0.206,1.15],[0.224,1.25],[0.216,1.30],[0.152,1.345],[0.104,1.358]],0.90);
[-1,1].forEach(function(sd){
const sl=new T.Mesh(new T.CylinderGeometry(0.130,0.104,0.27,16),cm);
sl.position.set(sd*0.205,1.195,0);CG.add(sl);
});
const trouMat=new T.MeshLambertMaterial({color:new T.Color(0.22,0.26,0.36)});
const pelvis=new T.Mesh(new T.CylinderGeometry(0.205,0.150,0.20,20),trouMat);
pelvis.position.set(0,0.86,0);pelvis.scale.z=0.86;CG.add(pelvis);
const lp=new T.Mesh(new T.CylinderGeometry(0.112,0.098,0.46,16),trouMat);
lp.position.set(-0.098,0.62,0);CG.add(lp);
const rp=lp.clone();rp.position.x=0.098;CG.add(rp);
}
if(isGirl&&(cfg.hijab==="hijab"||cfg.hijab==="niqab")){
const hc=SHIRTC[Math.min(SHIRTC.length-1,(cfg.hijabShirt==null?cfg.shirt:cfg.hijabShirt)|0)]||SHIRTC[0];
const fm=new T.MeshLambertMaterial({color:new T.Color(hc[0],hc[1],hc[2])});
const shell=new T.Mesh(new T.SphereGeometry(0.280,26,20),fm);
shell.position.set(0,1.575,-0.015);shell.scale.set(1.02,1.06,1.03);CG.add(shell);
const jaw=new T.Mesh(new T.CylinderGeometry(0.200,0.172,0.17,20),fm);
jaw.position.set(0,1.435,-0.012);jaw.scale.set(1,1,0.94);CG.add(jaw);
const drape=new T.Mesh(new T.CylinderGeometry(0.180,0.208,0.36,22),fm);
drape.position.set(0,1.16,-0.012);drape.scale.set(1,1,0.90);CG.add(drape);
const faceP=new T.Mesh(new T.SphereGeometry(0.20,22,18),parts.skin);
faceP.position.set(0,1.585,0.205);faceP.scale.set(0.70,0.80,0.52);CG.add(faceP);
if(cfg.hijab==="niqab"){
const nm=new T.MeshLambertMaterial({color:new T.Color(0.06,0.06,0.09)});
const mask=new T.Mesh(new T.SphereGeometry(0.20,22,18),nm);
mask.position.set(0,1.495,0.215);mask.scale.set(0.72,0.44,0.52);CG.add(mask);
const eye=new T.MeshLambertMaterial({color:new T.Color(0.06,0.06,0.09)});
const band=new T.Mesh(new T.BoxGeometry(0.20,0.035,0.02),eye);
band.position.set(0,1.585,0.315);CG.add(band);
}
}
if(isGirl&&cfg.hijab==="khimar"){
const kc=SHIRTC[Math.min(SHIRTC.length-1,(cfg.hijabShirt==null?cfg.shirt:cfg.hijabShirt)|0)]||SHIRTC[0];
const km=new T.MeshLambertMaterial({color:new T.Color(kc[0]*0.94,kc[1]*0.94,kc[2]*0.94)});
const hd2=new T.Mesh(new T.SphereGeometry(0.280,26,20),km);hd2.position.set(0,1.575,-0.015);hd2.scale.set(1.02,1.06,1.03);CG.add(hd2);
const kj=new T.Mesh(new T.CylinderGeometry(0.200,0.172,0.17,20),km);kj.position.set(0,1.435,-0.012);kj.scale.set(1,1,0.94);CG.add(kj);
const dr=new T.Mesh(new T.CylinderGeometry(0.185,0.225,0.52,22),km);dr.position.set(0,1.09,-0.012);dr.scale.set(1,1,0.90);CG.add(dr);
const bk=new T.Mesh(new T.BoxGeometry(0.36,0.62,0.08),km);bk.position.set(0,0.86,-0.16);CG.add(bk);
const kf=new T.Mesh(new T.SphereGeometry(0.20,22,18),parts.skin);
kf.position.set(0,1.585,0.215);kf.scale.set(0.70,0.80,0.52);CG.add(kf);
}
}
if(cfg.acc){
const am=new T.MeshLambertMaterial({color:new T.Color(0.16,0.18,0.22)});
if(cfg.acc==="cap"){const c1=new T.Mesh(new T.SphereGeometry(0.275,18,14,0,Math.PI*2,0,Math.PI*0.5),am);c1.position.set(0,0.10,0);parts.head.add(c1);
const br=new T.Mesh(new T.BoxGeometry(0.30,0.03,0.16),am);br.position.set(0,0.11,0.26);parts.head.add(br);}
if(cfg.acc==="scarf"){const sc2=new T.Mesh(new T.CylinderGeometry(0.115,0.13,0.09,16),new T.MeshLambertMaterial({color:new T.Color(0.62,0.14,0.16)}));sc2.position.set(0,1.32,0);G.add(sc2);
const tri=new T.Mesh(new T.ConeGeometry(0.13,0.22,3),new T.MeshLambertMaterial({color:new T.Color(0.62,0.14,0.16)}));tri.position.set(0,1.20,0.16);tri.rotation.x=Math.PI;G.add(tri);}
if(cfg.acc==="bag"){const bp=new T.Mesh(new T.BoxGeometry(0.34,0.40,0.18),new T.MeshLambertMaterial({color:new T.Color(0.20,0.26,0.40)}));bp.position.set(0,1.12,-0.24);G.add(bp);}
if(cfg.acc==="watch"){const wt=new T.Mesh(new T.CylinderGeometry(0.05,0.05,0.03,12),new T.MeshLambertMaterial({color:new T.Color(0.85,0.70,0.30)}));wt.position.set(0.20,-0.42,0);wt.rotation.z=Math.PI/2;G.add(wt);}
}
window.__mqParts=parts;
}
window.__applyAvatarCfg=applyCfg;
function tick(){
requestAnimationFrame(tick);
if(!ready||!G)return;
const P=window.__w4P;if(!P)return;
G.position.set(P.x,P.y,P.z);
G.rotation.y=(P.ang||0)+(window.__mqYawAdd||0);
const sp=P.spd||0,w=P.walk||0;
const sw=Math.sin(w*2.6),amp=Math.min(1,sp/3.6);
parts.lL.g.rotation.x=sw*0.55*amp;parts.lR.g.rotation.x=-sw*0.55*amp;
parts.lL.kn.rotation.x=Math.max(0,-sw)*0.5*amp;parts.lR.kn.rotation.x=Math.max(0,sw)*0.5*amp;
parts.aL.g.rotation.x=-sw*0.45*amp;parts.aR.g.rotation.x=sw*0.45*amp;
parts.aL.el.rotation.x=-0.25-Math.max(0,sw)*0.35*amp;parts.aR.el.rotation.x=-0.25-Math.max(0,-sw)*0.35*amp;
G.position.y=P.y+Math.sin(w*2.6)*0.02*amp;
}
function start(){
const T=window.THREE,scene=window.__w4env&&window.__w4env.scene,P=window.__w4P;
if(!T||!scene||!P){ if(tries++<120) setTimeout(start,250); return; }
try{build(T,scene,P);tick()}catch(e){window.__mqErr=String(e&&e.message||e)}
}
start();
})();
window.MJ_CAT={
swatches:[{nm:"كحلي",hex:"#1f3a63"},{nm:"بيج",hex:"#d9c7a8"},{nm:"زيتي",hex:"#4d5b34"},{nm:"نبيتي",hex:"#6d2b33"},{nm:"أسود",hex:"#16181c"}],
boy:{clothes:[
{id:"scout_b",nm:"زي كشفي",outfit:"top",shirt:2,acc:"scarf",scout:1},
{id:"coat_red",nm:"بالطو أحمر",outfit:"top",shirt:3},
{id:"coat_blue",nm:"بالطو سماوي",outfit:"top",shirt:0},
{id:"hoodie_p",nm:"هودي بنفسجي",outfit:"top",shirt:4},
{id:"tee_w",nm:"تيشيرت أبيض",outfit:"top",shirt:1}
],acc:[
{id:"scarf",nm:"لَفة كشفية",acc:"scarf"},{id:"cap",nm:"كاب",acc:"cap"},
{id:"bag",nm:"شنطة ظهر",acc:"bag"},{id:"watch",nm:"ساعة",acc:"watch"}
]},
girl:{clothes:[
{id:"scout_g",nm:"زي كشفي",outfit:"dress",shirt:2,acc:"scarf",scout:1},
{id:"coat_red",nm:"بالطو أحمر",outfit:"top",shirt:3},
{id:"coat_blue",nm:"بالطو سماوي",outfit:"top",shirt:0},
{id:"abaya",nm:"عباية",outfit:"abaya",shirt:4},
{id:"hoodie_p",nm:"هودي بنفسجي",outfit:"top",shirt:4}
],hijab:[
{id:"hijab_navy",nm:"حجاب كحلي",hijab:"hijab",shirt:0},
{id:"hijab_beige",nm:"حجاب بيج",hijab:"hijab",shirt:1},
{id:"niqab",nm:"نقاب",hijab:"niqab",shirt:4},
{id:"hijab_purple",nm:"حجاب بنفسجي",hijab:"hijab",shirt:4},
{id:"hijab_white",nm:"حجاب أبيض",hijab:"hijab",shirt:1},
{id:"khimar",nm:"خمار",hijab:"khimar",shirt:0}
],acc:[
{id:"scarf",nm:"لَفة كشفية",acc:"scarf"},{id:"cap",nm:"كاب",acc:"cap"},
{id:"bag",nm:"شنطة ظهر",acc:"bag"},{id:"watch",nm:"ساعة",acc:"watch"}
]}
};
