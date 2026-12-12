/* ============ جولة 16.5: خريطة العالم الحقيقية (زووم + تحريك + دبوس) ============ */
var mapView={cx:0,cz:0,zoom:1};
var mapSel=null;
var MAP_EXT=200;
function mapScale(W,H){return Math.min(W,H)/(MAP_EXT*2.15)*mapView.zoom}
function mapClampView(){
  mapView.zoom=Math.max(0.7,Math.min(5,mapView.zoom));
  const lim=170;
  mapView.cx=Math.max(-lim,Math.min(lim,mapView.cx));
  mapView.cz=Math.max(-lim,Math.min(lim,mapView.cz));
}
function mapDistrictNear(x,z){
  let best=null,bd=1e9;
  STAGE_DISTRICTS.forEach(d=>{const q=Math.hypot(x-d.x,z-d.z);if(q<bd){bd=q;best=d}});
  return bd<58?best:null;
}
function mapPick(x,z){
  let best=null,bd=1e9;
  OFFICES.forEach(o=>{const d=Math.hypot(x-o.x,z-o.z);if(d<bd){bd=d;best={kind:"office",id:o.id,name:o.name,x:o.x,z:o.z,rad:10}}});
  PLACES.forEach(o=>{if(!o.x&&!o.z)return;const d=Math.hypot(x-o.x,z-o.z);if(d<bd){bd=d;best={kind:"place",id:o.id,name:o.name,x:o.x,z:o.z,rad:8}}});
  return (best&&bd<=best.rad)?best:null;
}
function openMap(){
  const el=document.getElementById("map");
  if(!el)return;
  el.classList.add("on");
  const cv=document.getElementById("mapCv");
  const size=Math.min(innerWidth-34,392);
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.width=size+"px";cv.style.height=size+"px";
  cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);
  bindMapTap();
  drawMap();
  const info=document.getElementById("mapInfo");
  if(info&&STATE.pin)info.textContent="علامتك على "+Math.round(STATE.pin.x)+" ، "+Math.round(STATE.pin.z)+" — دوس روح ليها";
  const zi=document.getElementById("mapZin"),zo=document.getElementById("mapZout");
  if(zi)zi.onclick=()=>{mapView.zoom*=1.35;mapClampView();drawMap()};
  if(zo)zo.onclick=()=>{mapView.zoom/=1.35;mapClampView();drawMap()};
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
  if(clr)clr.onclick=()=>{STATE.pin=null;STATE.nav=null;mapSel=null;saveState();buildPinBeacon();drawMap();toast("العلمة اتشالت")};
}
function drawMap(){
  const cv=document.getElementById("mapCv");if(!cv)return;
  const g=cv.getContext("2d");
  const W=cv.width,H=cv.height;
  const s=mapScale(W,H);
  const P=(x,z)=>({x:W/2+(x-mapView.cx)*s,y:H/2+(z-mapView.cz)*s});
  const FS=Math.max(11,Math.round(W*0.024));
  g.clearRect(0,0,W,H);
  g.fillStyle="#071320";g.fillRect(0,0,W,H);
  const c=P(0,0);
  /* الأرض */
  g.beginPath();g.arc(c.x,c.y,172*s,0,Math.PI*2);g.fillStyle="#33502e";g.fill();
  g.beginPath();g.arc(c.x,c.y,172*s,0,Math.PI*2);g.strokeStyle="#1e3219";g.lineWidth=Math.max(1,2*s);g.stroke();
  /* الجبال حوالين */
  g.beginPath();g.arc(c.x,c.y,172*s,0,Math.PI*2);g.arc(c.x,c.y,140*s,0,Math.PI*2,true);
  g.fillStyle="rgba(92,104,72,.55)";g.fill();
  /* البحر غرب (جوه حدود الجزيرة بس) */
  const cA=P(-64,-172),cB=P(-64,172),cM=P(-98,0);
  g.save();
  g.beginPath();g.arc(c.x,c.y,172*s,0,Math.PI*2);g.clip();
  g.beginPath();g.moveTo(cA.x,cA.y);g.quadraticCurveTo(cM.x,cM.y,cB.x,cB.y);
  g.lineTo(-5000,cB.y);g.lineTo(-5000,cA.y);g.closePath();
  g.fillStyle="rgba(28,80,124,.96)";g.fill();
  g.strokeStyle="rgba(120,190,225,.8)";g.lineWidth=Math.max(1,2.2*s);
  g.beginPath();g.moveTo(cA.x,cA.y);g.quadraticCurveTo(cM.x,cM.y,cB.x,cB.y);g.stroke();
  g.restore();
  /* الساحة والنافورة */
  g.beginPath();g.arc(c.x,c.y,19*s,0,Math.PI*2);g.fillStyle="#b9ae94";g.fill();
  g.strokeStyle="#8d8264";g.lineWidth=Math.max(1,2*s);g.stroke();
  g.beginPath();g.arc(c.x,c.y,3.2*s,0,Math.PI*2);g.fillStyle="#4aa3c9";g.fill();
  /* الشوارع: دواير + إشعاعات */
  const ring=(r,w)=>{g.beginPath();g.arc(c.x,c.y,r*s,0,Math.PI*2);g.strokeStyle="rgba(228,222,202,.42)";g.lineWidth=Math.max(1.5,w*s);g.stroke()};
  ring(20.5,3.2);ring(44,3.0);ring(88,3.0);
  const spoke=(a0,a1)=>{g.beginPath();g.moveTo(c.x+Math.cos(a0)*20*s,c.y+Math.sin(a0)*20*s);g.lineTo(c.x+Math.cos(a1)*92*s,c.y+Math.sin(a1)*92*s);g.strokeStyle="rgba(228,222,202,.38)";g.lineWidth=Math.max(1.5,2.6*s);g.stroke()};
  const angs=[];
  STAGE_DISTRICTS.forEach(d=>angs.push(Math.atan2(d.z,d.x)));
  for(let i=0;i<angs.length;i++){
    const a=angs[i];spoke(a,a);
    const nx=(i+1<angs.length)?(angs[i]+angs[i+1])/2:a+0.2;spoke(nx,nx);
  }
  /* الحارات: مساحات بحدود */
  STAGE_DISTRICTS.forEach(d=>{
    const a=Math.atan2(d.z,d.x),hf=8.3*Math.PI/180,r1=96,r2=137;
    const pt=(r,t)=>P(Math.cos(t)*r,Math.sin(t)*r);
    const q=[pt(r1,a-hf),pt(r2,a-hf),pt(r2,a+hf),pt(r1,a+hf)];
    g.beginPath();g.moveTo(q[0].x,q[0].y);for(let i=1;i<4;i++)g.lineTo(q[i].x,q[i].y);g.closePath();
    const hex=new THREE.Color(d.c).getHexString();
    g.fillStyle="#"+hex;g.globalAlpha=.20;g.fill();g.globalAlpha=1;
    g.strokeStyle="#"+hex;g.globalAlpha=.85;g.lineWidth=Math.max(1,1.6*s);g.stroke();g.globalAlpha=1;
  });
  /* البيوت */
  const hs=Math.max(2.2,2.7*s);
  houseDoors.forEach(hd=>{
    const p=P(hd.x,hd.z);
    if(p.x<-20||p.x>W+20||p.y<-20||p.y>H+20)return;
    g.fillStyle=hd.own?"#e8c164":"#e6dfca";
    g.fillRect(p.x-hs/2,p.y-hs/2,hs,hs);
    g.strokeStyle=hd.own?"#a37c1e":"#7a7360";g.lineWidth=Math.max(.6,.7*s);
    g.strokeRect(p.x-hs/2,p.y-hs/2,hs,hs);
  });
  /* المحلات */
  PLACES.forEach(o=>{
    if(!o.x&&!o.z)return;
    const w=(o.w||10)*s,d=(o.d||9)*s,p=P(o.x,o.z);
    const sel=mapSel&&mapSel.kind==="place"&&mapSel.id===o.id;
    g.fillStyle="#d9a94e";g.fillRect(p.x-w/2,p.y-d/2,w,d);
    g.strokeStyle=sel?"#fff6dc":"#8a6a2f";g.lineWidth=sel?Math.max(2,2.6*s):Math.max(1,1.4*s);
    g.strokeRect(p.x-w/2,p.y-d/2,w,d);
    /* مظلة */
    g.fillStyle="#8a6a2f";
    for(let i=0;i<3;i++)g.fillRect(p.x-w/2+w*(0.16+i*0.28),p.y-d/2,Math.max(1.5,w*0.1),Math.max(2,d*0.42));
  });
  /* المقرات */
  OFFICES.forEach(o=>{
    const w=13*s,d=11*s,p=P(o.x,o.z);
    const sel=mapSel&&mapSel.kind==="office"&&mapSel.id===o.id;
    g.fillStyle="#1f3350";
    g.fillRect(p.x-w/2,p.y-d/2,w,d);
    g.strokeStyle=sel?"#ffe9a8":"#9fc0ff";g.lineWidth=sel?Math.max(2,2.8*s):Math.max(1,1.5*s);
    g.strokeRect(p.x-w/2,p.y-d/2,w,d);
    /* شبابيك */
    g.fillStyle="#cfe0f2";
    for(let i=0;i<3;i++)g.fillRect(p.x-w/2+w*(0.16+i*0.28),p.y-d/2+d*0.18,Math.max(1.5,w*0.12),Math.max(2,d*0.22));
  });
  /* أسماء الحارات بس */
  STAGE_DISTRICTS.forEach((d,i)=>{
    const a=Math.atan2(d.z,d.x),rr=112+(i%2?12:-12);
    const p=P(Math.cos(a)*rr,Math.sin(a)*rr);
    if(p.x<-60||p.x>W+60||p.y<-40||p.y>H+40)return;
    const fs=Math.round(FS*0.92);
    g.font="700 "+fs+"px Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
    g.lineWidth=Math.max(3,fs*0.32);g.strokeStyle="rgba(5,12,22,.88)";
    g.strokeText(d.n,p.x,p.y);
    g.fillStyle="#f2f7ff";g.fillText(d.n,p.x,p.y);
  });
  /* العلامة */
  const pp=P(player.x,player.z);
  if(STATE.pin){
    const p=P(STATE.pin.x,STATE.pin.z);
    g.setLineDash([7*s,5*s]);g.strokeStyle="rgba(232,85,63,.9)";g.lineWidth=Math.max(1,1.8*s);
    g.beginPath();g.moveTo(pp.x,pp.y);g.lineTo(p.x,p.y);g.stroke();g.setLineDash([]);
    const R=Math.max(4,5.2*s);
    g.beginPath();g.arc(p.x,p.y,R,0,Math.PI*2);g.fillStyle="#e8553f";g.fill();
    g.strokeStyle="#fff";g.lineWidth=Math.max(1,1.6*s);g.stroke();
    g.beginPath();g.moveTo(p.x,p.y+R*0.6);g.lineTo(p.x-R*0.75,p.y-R*1.5);g.lineTo(p.x+R*0.75,p.y-R*1.5);g.closePath();
    g.fillStyle="#e8553f";g.fill();g.strokeStyle="#fff";g.stroke();
    const fs=Math.round(FS*0.9);
    g.font="700 "+fs+"px Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
    const tw=g.measureText("علامتك").width;
    const ly=p.y-R*1.5-fs*0.95;
    g.fillStyle="rgba(192,57,43,.95)";g.beginPath();
    if(g.roundRect)g.roundRect(p.x-tw/2-6,ly-fs*0.72,tw+12,fs*1.44,5);else g.rect(p.x-tw/2-6,ly-fs*0.72,tw+12,fs*1.44);
    g.fill();
    g.fillStyle="#fff";g.fillText("علامتك",p.x,ly);
  }
  /* انت */
  g.save();g.translate(pp.x,pp.y);g.rotate(Math.PI-player.yaw);
  const ar=Math.max(7,8.5*s);
  g.beginPath();g.moveTo(0,-ar);g.lineTo(ar*0.72,ar*0.85);g.lineTo(0,ar*0.4);g.lineTo(-ar*0.72,ar*0.85);g.closePath();
  g.fillStyle="#ffe9a8";g.fill();g.strokeStyle="#12203a";g.lineWidth=Math.max(1.2,1.6*s);g.stroke();
  g.restore();
}
var mapBound=false;
function bindMapTap(){
  const cv=document.getElementById("mapCv");
  if(!cv||mapBound)return;
  mapBound=true;
  const pts=new Map();
  let drag=false,lastX=0,lastY=0,moved=0,downT=0,pinchD=0,pinchMid=null;
  const rectOf=()=>cv.getBoundingClientRect();
  const toWorld=(cx,cy)=>{
    const r=rectOf(),sc=mapScale(cv.width,cv.height);
    const px=(cx-r.left)*(cv.width/r.width),py=(cy-r.top)*(cv.height/r.height);
    return {x:mapView.cx+(px-cv.width/2)/sc,z:mapView.cz+(py-cv.height/2)/sc,px:px,py:py};
  };
  const tapAt=(cx,cy)=>{
    const w=toWorld(cx,cy);
    const hit=mapPick(w.x,w.z);
    const info=document.getElementById("mapInfo");
    if(hit){
      mapSel={kind:hit.kind,id:hit.id};
      STATE.pin={x:Math.round(hit.x),z:Math.round(hit.z)};
      if(info)info.textContent=hit.name+" — "+Math.round(hit.x)+" ، "+Math.round(hit.z)+" — دوس روح ليها";
    }else{
      mapSel=null;
      STATE.pin={x:Math.round(w.x),z:Math.round(w.z)};
      const d=mapDistrictNear(w.x,w.z);
      if(info)info.textContent=(d?"حارة "+d.n+" — ":"العلامة: ")+Math.round(w.x)+" ، "+Math.round(w.z)+" — دوس روح ليها";
    }
    saveState();drawMap();
  };
  cv.addEventListener("pointerdown",e=>{
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===1){drag=true;moved=0;lastX=e.clientX;lastY=e.clientY;downT=Date.now()}
    else if(pts.size===2){
      drag=false;
      const a=Array.from(pts.values());
      pinchD=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
      pinchMid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
    }
  });
  cv.addEventListener("pointermove",e=>{
    if(!pts.has(e.pointerId))return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const r=rectOf(),k=cv.width/r.width;
    if(pts.size===2){
      const a=Array.from(pts.values());
      const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
      const mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
      if(pinchD>6)mapView.zoom*=d/pinchD;
      if(pinchMid){
        const sc=mapScale(cv.width,cv.height);
        mapView.cx-=(mid.x-pinchMid.x)*k/sc;
        mapView.cz-=(mid.y-pinchMid.y)*k/sc;
      }
      pinchD=d;pinchMid=mid;moved=99;
      mapClampView();drawMap();
    }else if(drag){
      const dx=e.clientX-lastX,dy=e.clientY-lastY;
      moved+=Math.abs(dx)+Math.abs(dy);
      const sc=mapScale(cv.width,cv.height);
      mapView.cx-=dx*k/sc;mapView.cz-=dy*k/sc;
      lastX=e.clientX;lastY=e.clientY;
      mapClampView();drawMap();
    }
  });
  const end=e=>{
    pts.delete(e.pointerId);
    if(pts.size===0){
      pinchD=0;pinchMid=null;
      if(drag&&moved<10&&Date.now()-downT<700)tapAt(e.clientX,e.clientY);
      drag=false;
    }
  };
  cv.addEventListener("pointerup",end);
  cv.addEventListener("pointercancel",end);
  cv.addEventListener("wheel",e=>{
    e.preventDefault();
    const w=toWorld(e.clientX,e.clientY);
    mapView.zoom*=e.deltaY<0?1.15:1/1.15;
    mapClampView();
    const sc=mapScale(cv.width,cv.height);
    mapView.cx=w.x-(w.px-cv.width/2)/sc;
    mapView.cz=w.z-(w.py-cv.height/2)/sc;
    mapClampView();drawMap();
  },{passive:false});
}

;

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
