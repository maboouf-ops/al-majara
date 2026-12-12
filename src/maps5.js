(function(){
const CAT=window.MJ_CAT||{boy:{clothes:[],acc:[]},girl:{clothes:[],hijab:[],acc:[]},swatches:[]};
const SK=[[0.97,0.86,0.74],[0.91,0.75,0.60],[0.80,0.60,0.42],[0.66,0.45,0.28],[0.46,0.30,0.19]];
const HAIR=[[0.10,0.09,0.08],[0.29,0.18,0.11],[0.54,0.35,0.17],[0.85,0.72,0.45],[0.66,0.24,0.18]];
const EYE=[[0.24,0.16,0.10],[0.18,0.32,0.55],[0.20,0.45,0.30],[0.45,0.28,0.50]];
const rgb=c=>"rgb("+c.map(v=>Math.round(Math.min(1,Math.max(0,v))*255)).join(",")+")";
const DEF={g:"boy",name:"",h:1,build:1,head:1,skin:1,shirt:2,outfit:"top"};
let cfg=null,tab="clothes";
function uid(){ try{ return (window.cur&&(window.cur.id||window.cur.ph))||"guest"; }catch(e){ return "guest"; } }
function key(){ return "mj-av-"+uid(); }
function load(){ try{ const s=localStorage.getItem(key()); if(s) return Object.assign({},DEF,JSON.parse(s)); }catch(e){} return Object.assign({},DEF); }
function save(){ try{ localStorage.setItem(key(),JSON.stringify(cfg)); }catch(e){} window.__avatarCfg=cfg; if(window.__applyAvatarCfg) window.__applyAvatarCfg(cfg); }
function el(t,css,html){ const d=document.createElement(t); if(css)d.style.cssText=css; if(html!=null)d.innerHTML=html; return d; }
const GOLD="#e8c27a", PANEL="rgba(11,23,39,.92)";
function btn(css,txt){ return el("button","cursor:pointer;font:700 13px system-ui;color:#fff;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);border-radius:12px;padding:9px 12px;"+css,txt); }
function open(){
if(document.getElementById("cr2")) return;
cfg=load(); window.__creatorOpened=1;
const R=el("div","position:fixed;inset:0;z-index:99998;pointer-events:none;font:600 13px/1.5 system-ui;direction:rtl;color:#fff");R.id="cr2";
const top=el("div","position:absolute;top:0;left:0;right:0;padding:10px 12px;display:flex;align-items:center;gap:10px;pointer-events:auto");
const back=btn("padding:8px 14px;border-radius:20px;background:rgba(11,23,39,.75)","→ عودة");
const ttl=el("div","flex:1;text-align:center;background:linear-gradient(180deg,rgba(11,23,39,.92),rgba(11,23,39,.55));border:1px solid rgba(232,194,122,.45);border-radius:12px;padding:6px 10px",
'<div style="font:800 16px system-ui;color:#f4e3b8">إنشاء شخصيتك</div><div style="font:600 10px system-ui;opacity:.75">كن جزءاً من مجموعة المجرة الكشفية</div>');
const lgo=el("div","font:800 11px system-ui;text-align:center;color:"+GOLD,'★<div style="font-size:9px">AL MAJARA</div>');
top.append(back,ttl,lgo);
const gcol=el("div","position:absolute;top:84px;left:10px;display:flex;flex-direction:column;gap:10px;pointer-events:auto");
const gB=el("div","width:62px;height:62px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 12px system-ui;cursor:pointer;background:"+PANEL,'<div style="font-size:22px">👦</div>ولد');
const gG=el("div","width:62px;height:62px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 12px system-ui;cursor:pointer;background:"+PANEL,'<div style="font-size:22px">👧</div>بنت');
gB.onclick=function(){ cfg.g="boy"; save(); paintGender(); paintBody(); };
gG.onclick=function(){ cfg.g="girl"; save(); paintGender(); paintBody(); };
gcol.append(gB,gG);
const panel=el("div","position:absolute;left:8px;right:8px;bottom:112px;max-height:44vh;display:flex;flex-direction:column;gap:5px;pointer-events:auto;background:"+PANEL+";border:1px solid rgba(232,194,122,.4);border-radius:16px;padding:6px");
const tabs=el("div","display:flex;gap:4px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:4px;flex:0 0 auto");
const body=el("div","background:transparent;padding:2px;overflow-y:auto;overflow-x:hidden;flex:1 1 auto;min-height:0;-webkit-overflow-scrolling:touch");
panel.append(tabs,body);
const bottom=el("div","position:absolute;bottom:0;left:0;right:0;padding:8px 10px 12px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(0deg,rgba(6,14,24,.97),rgba(6,14,24,.6));pointer-events:auto");
const brow=el("div","display:flex;gap:6px;align-items:center");
const rnd=btn("flex:0 0 auto","🎲 عشوائي"), rst=btn("flex:0 0 auto","⟲ إعادة تعيين");
const nameIn=el("input","width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font:700 13px system-ui;text-align:center");
nameIn.placeholder="اسمك في اللعبة..."; nameIn.value=cfg.name||"";
const ok=btn("flex:0 0 auto;background:linear-gradient(180deg,#f2d089,#d9a94f);color:#20160a;border:0;border-radius:14px;padding:11px 14px","✓ تأكيد الاختيار");
brow.append(rnd,rst,ok); bottom.append(nameIn,brow);
let ring=null;
try{
const T3=window.THREE, root=window.__mqRoot;
if(T3&&root){
const rg=new T3.Mesh(new T3.RingGeometry(0.55,0.78,44),new T3.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:0.85,side:T3.DoubleSide}));
rg.rotation.x=-Math.PI/2; rg.position.set(root.position.x,0.07,root.position.z); window.__w4env.scene.add(rg);
const fl=new T3.Mesh(new T3.CircleGeometry(0.62,40),new T3.MeshBasicMaterial({color:0x6b5320,transparent:true,opacity:0.55}));
fl.rotation.x=-Math.PI/2; fl.position.set(root.position.x,0.065,root.position.z); window.__w4env.scene.add(fl);
ring=[rg,fl]; window.__crRing=ring;
}
}catch(e){}
const rot=el("div","display:flex;gap:4px;justify-content:center;margin-bottom:2px");
[["⟲",-0.7],["⟳",0.7]].forEach(function(p){
const b=el("div","width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 20px system-ui;color:#f4e3b8;background:rgba(11,23,39,.85);border:1.5px solid rgba(232,194,122,.55);cursor:pointer",p[0]);
b.onclick=function(){ camYaw=(camYaw||0)+p[1]; if(window.__w4cam) window.__w4cam(camYaw,0.13); };
rot.appendChild(b);
});
panel.appendChild(rot);
R.append(top,gcol,panel,bottom); document.body.appendChild(R); document.body.classList.add("cron");
if(window.__w4cd) window.__w4cd(7.4); if(window.__w4cam) window.__w4cam(0,0.13);
const cvs=[].slice.call(document.querySelectorAll("canvas")).map(function(c){ const o=c.style.transform; c.style.transform="translateY(-23vh)"; return [c,o]; });
const restoreCanvas=function(){ cvs.forEach(function(p){ p[0].style.transform=p[1]||""; }); };
function paintGender(){
[["boy",gB],["girl",gG]].forEach(function(p){
p[1].style.border="2px solid "+(cfg.g===p[0]?GOLD:"rgba(255,255,255,.16)");
p[1].style.boxShadow=cfg.g===p[0]?"0 0 12px rgba(232,194,122,.55)":"none";
});
}
function paintTabs(){
tabs.innerHTML="";
[["clothes","👕","الملابس"],["look","🙂","المظهر"],["acc","👓","الإكسسوارات"],["more","★","تفاصيل إضافية"]].forEach(function(t){
const b=el("div","flex:1;text-align:center;padding:6px 2px;border-radius:9px;cursor:pointer;font:800 9px system-ui;background:"+(tab===t[0]?"rgba(232,194,122,.22)":"transparent")+";color:"+(tab===t[0]?GOLD:"#ffffffbb"),
'<div style="font-size:16px">'+t[1]+'</div>'+t[2]);
b.onclick=function(){ tab=t[0]; paintTabs(); paintBody(); };
tabs.appendChild(b);
});
}
function itemCard(it,sel,onPick){
const c=el("div","position:relative;border-radius:10px;padding:3px 3px;cursor:pointer;text-align:center;background:rgba(255,255,255,.06);border:2px solid "+(sel?GOLD:"rgba(255,255,255,.14)"),
'<div style="height:26px;display:flex;align-items:center;justify-content:center;font-size:18px">'+(it.scout?"🎖️":(it.hijab?"🧕":(it.acc?"🎒":"👕")))+'</div><div style="font:700 8px system-ui;line-height:1.2;opacity:.9">'+it.nm+'</div>'
+(sel?'<div style="position:absolute;top:2px;left:3px;color:'+GOLD+';font:900 12px system-ui">✓</div>':''));
c.onclick=onPick; return c;
}
function grid(list,cur,onPick){
const g=el("div","display:grid;grid-template-columns:repeat(4,1fr);gap:5px");
list.forEach(function(it){ g.appendChild(itemCard(it,cur===it.id,function(){ onPick(it); })); });
return g;
}
function swatchRow(label,arr,cur,onPick){
const w=el("div","margin-top:8px");
w.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin-bottom:4px",label));
const row=el("div","display:flex;gap:6px;flex-wrap:wrap");
arr.forEach(function(c,j){
const b=el("div","width:24px;height:24px;border-radius:50%;cursor:pointer;border:2px solid "+(cur===j?GOLD:"rgba(255,255,255,.2)")+";background:"+rgb(c));
b.onclick=function(){ onPick(j); }; row.appendChild(b);
});
w.appendChild(row); return w;
}
function paintBody(){
body.innerHTML="";
const side=cfg.g==="girl"?"girl":"boy", D=CAT[side]||{};
if(tab==="clothes"){
const sw=el("div","display:flex;gap:5px;justify-content:center;margin-bottom:7px");
[["boy","للأولاد"],["girl","للبنات"]].forEach(function(p){
const b=el("div","padding:5px 14px;border-radius:12px;cursor:pointer;font:800 11px system-ui;background:"+(cfg.g===p[0]?"rgba(232,194,122,.25)":"rgba(255,255,255,.06)")+";border:1px solid "+(cfg.g===p[0]?GOLD:"rgba(255,255,255,.15)")+";color:"+(cfg.g===p[0]?GOLD:"#ffffffaa"),p[1]);
b.onclick=function(){ cfg.g=p[0]; paintGender(); paintBody(); save(); }; sw.appendChild(b);
});
body.appendChild(sw);
body.appendChild(grid(D.clothes||[],cfg.clothId,function(it){
cfg.clothId=it.id; Object.assign(cfg,{cloth:true,outfit:it.outfit,shirt:it.shirt});
if(it.acc){cfg.acc=it.acc;} save(); paintBody();
}));
if(cfg.g==="girl"&&(D.hijab||[]).length){
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin:8px 0 4px","غطاء الرأس"));
body.appendChild(grid(D.hijab,cfg.hijabId,function(it){
cfg.hijabId=it.id; cfg.hijab=it.hijab; cfg.hijabShirt=it.shirt; save(); paintBody();
}));
}
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin:8px 0 4px","ألوان الملابس"));
const cs=el("div","display:flex;gap:6px;flex-wrap:wrap");
(CAT.swatches||[]).forEach(function(s){
const b=el("div","width:24px;height:24px;border-radius:50%;cursor:pointer;border:2px solid "+(cfg.shirtHex===s.hex?GOLD:"rgba(255,255,255,.25)")+";background:"+s.hex);
b.title=s.nm; b.onclick=function(){ const hex=s.hex; cfg.shirtHex=hex; cfg.cloth=true; if(window.__setShirtHex) window.__setShirtHex(hex); save(); };
cs.appendChild(b);
});
body.appendChild(cs);
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin:8px 0 4px","الإكسسوارات"));
body.appendChild(grid(D.acc||[],cfg.acc,function(it){ cfg.acc=(cfg.acc===it.acc?null:it.acc); save(); paintBody(); }));
} else if(tab==="look"){
body.appendChild(swatchRow("لون البشرة",SK,cfg.skin,function(j){ cfg.skin=j; save(); paintBody(); }));
body.appendChild(swatchRow("لون الشعر",HAIR,cfg.hair,function(j){ cfg.hair=j; cfg.hairOn=true; save(); paintBody(); }));
body.appendChild(swatchRow("لون العين",EYE,cfg.eye,function(j){ cfg.eye=j; cfg.eyes=true; save(); paintBody(); }));
[["الطول","h",0.85,1.18],["الجسم","build",0.82,1.3],["حجم الراس","head",0.85,1.2]].forEach(function(r){
const w=el("div","margin-top:7px");
w.appendChild(el("div","font:800 9px system-ui;color:"+GOLD,r[0]));
const i=el("input","width:100%;accent-color:"+GOLD); i.type="range"; i.min=r[2]; i.max=r[3]; i.step=0.01; i.value=cfg[r[1]]==null?1:cfg[r[1]];
i.oninput=function(){ cfg[r[1]]=parseFloat(i.value); save(); };
w.appendChild(i); body.appendChild(w);
});
} else if(tab==="acc"){
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin-bottom:5px","إكسسوارات"));
body.appendChild(grid(D.acc||[],cfg.acc,function(it){ cfg.acc=(cfg.acc===it.acc?null:it.acc); save(); paintBody(); }));
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin:8px 0 4px","الوجه"));
const f=el("div","display:flex;gap:6px");
[["عيون",function(){ cfg.eyes=!cfg.eyes; save(); paintBody(); },cfg.eyes],["فم",function(){ cfg.mouth=!cfg.mouth; save(); paintBody(); },cfg.mouth]].forEach(function(p){
const b=el("div","flex:1;text-align:center;padding:7px;border-radius:10px;cursor:pointer;font:800 10px system-ui;background:rgba(255,255,255,.06);border:1px solid "+(p[2]?GOLD:"rgba(255,255,255,.16)"),p[0]);
b.onclick=p[1]; f.appendChild(b);
});
body.appendChild(f);
} else {
body.appendChild(el("div","font:800 9px system-ui;color:"+GOLD+";margin-bottom:5px","الشعر"));
const f=el("div","display:flex;gap:6px");
[["شعر قصير","short"],["شعر طويل","long"]].forEach(function(p){
const b=el("div","flex:1;text-align:center;padding:7px;border-radius:10px;cursor:pointer;font:800 10px system-ui;background:rgba(255,255,255,.06);border:1px solid "+(cfg.hairStyle===p[1]?GOLD:"rgba(255,255,255,.16)"),p[0]);
b.onclick=function(){ cfg.hairStyle=p[1]; cfg.hairOn=true; if(cfg.hair==null)cfg.hair=1; save(); paintBody(); }; f.appendChild(b);
});
body.appendChild(f);
const nb=el("div","margin-top:8px;font:700 9px system-ui;opacity:.6","لوحات المجموعة والشارات بتيجي بعد كده من المتجر.");
body.appendChild(nb);
}
}
back.onclick=function(){ restore(); restoreCanvas(); document.body.classList.remove("cron"); if(window.__w4cd) window.__w4cd(6.6); camYaw=0; if(window.__w4cam) window.__w4cam(0,0.16); if(window.__crRing){window.__crRing.forEach(function(o){o.parentNode&&o.parentNode.removeChild(o)});window.__crRing=null;} R.remove(); };
ok.onclick=function(){ cfg.name=(nameIn.value||"").slice(0,24); save(); restore(); restoreCanvas(); document.body.classList.remove("cron"); if(window.__w4cd) window.__w4cd(6.6); camYaw=0; if(window.__w4cam) window.__w4cam(0,0.16); if(window.__crRing){window.__crRing.forEach(function(o){o.parentNode&&o.parentNode.removeChild(o)});window.__crRing=null;} R.remove(); };
nameIn.oninput=function(){ cfg.name=nameIn.value.slice(0,24); };
rnd.onclick=function(){
const D=CAT[cfg.g]||{}; const cl=(D.clothes||[])[Math.floor(Math.random()*(D.clothes||[]).length)];
if(cl){ cfg.clothId=cl.id; cfg.outfit=cl.outfit; cfg.shirt=cl.shirt; cfg.cloth=true; }
if((D.hijab||[]).length&&Math.random()>0.5){ const hj=D.hijab[Math.floor(Math.random()*D.hijab.length)]; cfg.hijabId=hj.id; cfg.hijab=hj.hijab; }
cfg.skin=Math.floor(Math.random()*SK.length); cfg.hair=Math.floor(Math.random()*HAIR.length); cfg.eye=Math.floor(Math.random()*EYE.length);
cfg.eyes=true; cfg.mouth=true; save(); paintBody();
};
rst.onclick=function(){ cfg=Object.assign({},DEF,{name:cfg.name}); save(); paintGender(); paintBody(); };
const hidden=[];
document.querySelectorAll("button,div").forEach(function(e){
const t=(e.textContent||"").trim();
if(t==="منظر علوي"||(e.className&&String(e.className).indexOf("joy")>=0)){ if(e.offsetParent){ e.style.display="none"; hidden.push(e); } }
});
const restore=function(){ hidden.forEach(function(e){ e.style.display=""; }); };
paintGender(); paintTabs(); paintBody(); save();
}
window.__openLook2=open;
window.__openLook=open;
})();
(function(){
const st=document.createElement("style");
st.textContent=
"#w4menu{position:fixed;top:10px;right:10px;left:auto;width:46px;height:46px;border-radius:13px;"
+"border:1.5px solid rgba(232,194,122,.6);background:rgba(11,23,39,.9);color:#f4e3b8;font:900 20px/1 system-ui;"
+"z-index:9997;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px #0007;cursor:pointer}"
+"#w4menu:active{background:#e8c27a;color:#0b1727}"
+"#navdot{display:none!important}"
+"#w4top{position:static!important;inset:auto!important;width:100%;box-sizing:border-box;text-align:center;margin:0 0 6px;font:700 14px system-ui}"
+"#hd .w4mrow{display:flex;gap:8px;margin:0 0 6px}"
+"#hd .w4mrow button{flex:1;text-align:center!important;justify-content:center!important}"
+"body.cron #w4menu,body.cron #hd,body.cron #navdot,body.cron #w4joy,body.cron #w4z,body.cron #w4tip,body.cron #w4enter,body.cron #w4exit{display:none!important}";
document.head.appendChild(st);
let hd=null,tries=0;
function build(){
hd=document.getElementById("hd");
const top=document.getElementById("w4top");
if(!hd){ if(tries++<80) return setTimeout(build,250); return; }
hd.hidden=true;
const btn=document.createElement("div"); btn.id="w4menu"; btn.setAttribute("role","button"); btn.setAttribute("aria-label","القائمة"); btn.textContent="⋮";
document.body.appendChild(btn);
const x=document.createElement("div"); x.id="w4menux";
x.style.cssText="position:absolute;top:6px;left:6px;width:34px;height:34px;border-radius:10px;border:1px solid rgba(232,194,122,.5);background:rgba(255,255,255,.08);color:#f4e3b8;font:900 17px/1 system-ui;display:flex;align-items:center;justify-content:center;cursor:pointer";
x.textContent="✕"; x.setAttribute("role","button"); x.setAttribute("aria-label","إغلاق القائمة");
hd.style.position="relative"; hd.appendChild(x);
const scrim=document.createElement("div"); scrim.id="w4scrim";
scrim.style.cssText="position:fixed;inset:0;z-index:9995;background:rgba(3,9,18,.28);display:none";
document.body.appendChild(scrim);
scrim.onclick=function(){ closeMenu(true); };
function closeMenu(hist){
const was=!hd.hidden;
hd.hidden=true; btn.style.display="flex"; if(scrim)scrim.style.display="none";
if(hist&&was&&history.state&&history.state.mjMenu){ try{ history.back(); }catch(e){} }
}
function setOpen(v){
const was=!hd.hidden;
if(v===was)return;
if(v){ hd.hidden=false; btn.style.display="none"; if(scrim)scrim.style.display="block"; try{ history.pushState({mjMenu:1},""); }catch(e){} }
else closeMenu(true);
}
window.__w4menuClose=function(){ closeMenu(true); };
x.onclick=function(e){ e.stopPropagation(); closeMenu(true); };
btn.onclick=function(e){ e.stopPropagation(); setOpen(hd.hidden); };
document.addEventListener("pointerdown",function(e){
if(hd.hidden)return;
if(e.target===btn||btn.contains(e.target))return;
if(hd.contains(e.target))return;
closeMenu(true);
},true);
addEventListener("popstate",function(){ closeMenu(false); });
window.__w4menuSet=setOpen;
if(top){ top.textContent="🗺 منظر علوي"; hd.appendChild(top); }
const zin=document.getElementById("w4zin"), zout=document.getElementById("w4zout");
if(zin&&zout){
const row=document.createElement("div"); row.className="w4mrow";
[zin,zout].forEach(function(b){ b.style.display="block"; b.style.width="100%"; b.style.height="40px"; b.style.borderRadius="12px"; row.appendChild(b); });
hd.appendChild(row);
}
}
build();
setInterval(function(){
const on=!!document.getElementById("cr2");
document.body.classList.toggle("cron",on);
if(on&&hd) hd.hidden=true;
},500);
})();
(function(){
if(window.__mjMap)return;window.__mjMap=1;
const css=document.createElement("style");
css.textContent=
"#mjmap{position:fixed;inset:0;z-index:2147483000;background:linear-gradient(180deg,#0b1727,#122b45);display:none;flex-direction:column;direction:rtl;color:#fff;font:600 13px system-ui}"
+"#mjmap.on{display:flex!important}"
+"#mjmap .mh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(6,14,24,.85);border-bottom:1px solid rgba(232,194,122,.35)}"
+"#mjmap .mh b{flex:1;text-align:center;font:800 15px system-ui;color:#f4e3b8}"
+"#mjmap .mh button{background:rgba(255,255,255,.08);border:1px solid rgba(232,194,122,.5);color:#f4e3b8;border-radius:10px;padding:7px 11px;font:800 13px system-ui;cursor:pointer}"
+"#mjmap canvas{flex:1 1 auto;width:100%;min-height:0;display:block;touch-action:none}"
+"#mjmap .lg{position:absolute!important;left:10px!important;right:10px!important;top:62px!important;width:auto!important;border-radius:10px;display:flex!important;flex-direction:row!important;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;padding:8px 12px;background:rgba(6,14,24,.92);font:700 10px system-ui;color:#ffffffcc}"
+"#mjmap .lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px;vertical-align:middle}";
document.head.appendChild(css);
const R=document.createElement("div"); R.id="mjmap";
R.innerHTML='<div class="mh"><button id="mjmapx">✕</button><b>الخريطة</b><button id="mjmapgo" disabled>روح ليها</button><button id="mjmapz">+</button></div>'
+'<canvas id="mjmapcv"></canvas>'
+'<div class="lg"><span><i style="background:#7fb069"></i>أراضي</span><span><i style="background:#c9a227"></i>طرق</span><span><i style="background:#4bb3c4"></i>مياه</span><span><i style="background:#d9c7a8"></i>مباني</span></div>';
document.body.appendChild(R);
const cv=R.querySelector("#mjmapcv"), x=cv.getContext("2d");
let zoom=0;const ZOOMS=[320,240,170,120];
function H(v){["w4joy","w4enter","w4exit","w4menu","hd","w4lbl","w4z"].forEach(function(i){var e=document.getElementById(i);if(v)e.setAttribute("d",e.style.display||"");e.style.display=v?"none":e.getAttribute("d")})}
function open(){R.classList.add("on");H(1);draw()}
function close(){R.classList.remove("on");H(0)}
R.querySelector("#mjmapz").onclick=function(){zoom=(zoom+1)%ZOOMS.length;draw()};R.querySelector("#mjmapx").onclick=close;
let mk=null;
const goB=R.querySelector("#mjmapgo");
cv.addEventListener("pointerdown",function(e){
const r=cv.getBoundingClientRect(),W2=cv.clientWidth||360,H2=cv.clientHeight||500;
const span=ZOOMS[zoom],s2=Math.min(W2,H2)/span,cx2=W2/2,cy2=H2/2;
const wx=((e.clientX-r.left)-cx2)/s2, wz=((e.clientY-r.top)-cy2)/s2;
mk={x:wx,z:wz}; goB.disabled=false; draw();
});
goB.onclick=function(){
if(!mk)return;
if(window.__w4go)window.__w4go(mk.x,mk.z);
mk=null;goB.disabled=true;close();
};
window.__mjMapOpen=open;
function draw(){
const dpr=Math.min(3,window.devicePixelRatio||1);
const W=cv.clientWidth||360,H=cv.clientHeight||500;
cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
const B=window.__w4blds||[],P=window.__w4P||{x:0,z:0,ang:0};
const span=ZOOMS[zoom];
const s=Math.min(W,H)/span;          // px per world unit
const cx=W/2,cy=H/2;
const px=wx=>cx+wx*s, pz=wz=>cy+wz*s;
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#1c3b2f");g.addColorStop(1,"#2f4a33");
x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle="#5d7f4b";x.beginPath();x.arc(cx,cy,140*s,0,7);x.fill();
x.fillStyle="#7d9a5a";x.beginPath();x.arc(cx,cy,118*s,0,7);x.fill();
x.fillStyle="#3f6f4a";x.beginPath();x.arc(px(-42.5),pz(-73.6),15*s,0,7);x.fill();
x.fillStyle="#4bb3c4";x.beginPath();x.arc(px(-42.5),pz(-73.6),12*s,0,7);x.fill();
x.fillStyle="#63c9d8";x.beginPath();x.arc(px(-42.5),pz(-73.6),8.6*s,0,7);x.fill();
x.strokeStyle="#c9a227";x.lineWidth=Math.max(4,9*s);
[62,112,160].forEach(function(r){x.beginPath();x.arc(cx,cy,r*s,0,7);x.stroke()});
for(let i=0;i<12;i++){
const a=i/12*Math.PI*2;
x.beginPath();x.moveTo(px(Math.cos(a)*26),pz(Math.sin(a)*26));x.lineTo(px(Math.cos(a)*168),pz(Math.sin(a)*168));x.stroke();
}
x.fillStyle="#e6e2d8";x.beginPath();x.arc(cx,cy,26*s,0,7);x.fill();
x.fillStyle="#cfe3ea";x.beginPath();x.arc(cx,cy,9*s,0,7);x.fill();
x.strokeStyle="#e8c27a";x.lineWidth=2;x.beginPath();x.arc(cx,cy,26*s,0,7);x.stroke();
const LAB=[];
B.forEach(function(b){
const w=b.w*s,d=b.d*s;
x.save();x.translate(px(b.x),pz(b.z));x.rotate(-(b.ry||0));
x.fillStyle=(b.t==="adm")?"#e0b84a":"#d9c7a8";
x.strokeStyle="rgba(0,0,0,.45)";x.lineWidth=1;
x.beginPath();x.rect(-w/2,-d/2,w,d);x.fill();x.stroke();
x.fillStyle="rgba(20,30,45,.55)";x.beginPath();x.rect(-w/2+d*0.06,-d/2+d*0.10,w*0.28,d*0.22);x.fill();
x.restore();
if(b.t==="adm"||b.w>=11){
const dl=Math.hypot(b.x,b.z)||1,ox=b.x/dl,oz=b.z/dl;
LAB.push({n:b.n,x:px(b.x+ox*(b.w*0.9+16)),y:pz(b.z+oz*(b.d*0.9+16)),by:pz(b.z)});}
});
const mx=px(P.x),my=pz(P.z),taken=[{x:mx,y:my+7,w:72,h:62}];
x.font="700 "+(9+zoom*2)+"px system-ui";x.textAlign="center";
LAB.forEach(function(L){
const w=x.measureText(L.n).width+6,h=13;
let ly=L.y, tries=0;
function hit(cx,cy){return taken.some(function(r){return Math.abs(cx-r.x)<(r.w+w)/2&&Math.abs(cy-r.y)<(r.h+h)/2})}
while(tries<5&&hit(L.x,ly)){ly-=(h+3)*(tries%2?1:-1);tries++}
if(hit(L.x,ly))return;
taken.push({x:L.x,y:ly,w:w,h:h});
x.strokeStyle="rgba(11,23,39,.55)";x.lineWidth=1;x.beginPath();x.moveTo(L.x,ly+h/2);x.lineTo(L.x,L.by);x.stroke();
x.fillStyle="rgba(244,227,184,.95)";x.fillRect(L.x-w/2,ly-h/2,w,h);
x.fillStyle="#0b1727";x.fillText(L.n,L.x,ly+4);
});
const ang=P.ang||0;
x.save();x.translate(px(P.x),pz(P.z));x.rotate(-ang);
x.fillStyle="#e05c4a";x.beginPath();x.moveTo(0,-9);x.lineTo(6,7);x.lineTo(0,4);x.lineTo(-6,7);x.closePath();x.fill();
x.restore();
x.fillStyle="#fff";x.font="800 11px system-ui";x.textAlign="center";
x.fillText("أنت هنا",px(P.x),pz(P.z)+20);
if(mk){
x.save();x.setLineDash([6,5]);x.strokeStyle="rgba(232,194,122,.95)";x.lineWidth=2;
x.beginPath();x.moveTo(px(P.x),pz(P.z));x.lineTo(px(mk.x),pz(mk.z));x.stroke();x.restore();
x.fillStyle="#e8c27a";x.strokeStyle="#3a2a0c";x.lineWidth=2;
x.beginPath();x.arc(px(mk.x),pz(mk.z),9,0,7);x.fill();x.stroke();
x.fillStyle="#3a2a0c";x.beginPath();x.arc(px(mk.x),pz(mk.z),3.4,0,7);x.fill();
}
}
addEventListener("resize",function(){if(R.classList.contains("on"))draw()});
function hook(){
const b=document.getElementById("w4top");
if(b){ b.onclick=function(e){e.stopPropagation();open();}; b.textContent="🗺 خريطة المدينة"; }
else setTimeout(hook,400);
}
hook();
})();
