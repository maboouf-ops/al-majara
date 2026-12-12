/* ---------- ساحة الإعلانات ---------- */
const BOARD={x:0,z:-13.4};
let boardFace=null;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function inAdminOffice(){
  const o=OFFICES[0];
  return Math.abs(player.x-o.x)<6.5&&Math.abs(player.z-o.z)<5.5;
}
function cut(t,n){t=String(t||"");return t.length>n?t.slice(0,n-1)+"…":t}
function boardTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=392;
  const g=c.getContext('2d');
  g.fillStyle="#f6efdc";g.fillRect(0,0,512,392);
  g.fillStyle="#1b2c46";g.fillRect(0,0,512,84);
  g.fillStyle="#f4d79a";g.font="700 44px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.fillText("ساحة الإعلانات",256,44);
  const notes=(STATE.notes||[]).slice(-3).reverse();
  if(!notes.length){
    g.fillStyle="#6b7280";g.font="700 34px 'Noto Kufi Arabic',Tahoma,sans-serif";g.fillText("مفيش إعلانات لسه",256,220);
  }
  notes.forEach((n,i)=>{
    const y=128+i*92;
    g.fillStyle="#0e1a2f";g.font="700 34px 'Noto Kufi Arabic',Tahoma,sans-serif";
    g.fillText(cut(n.t,24),256,y);
    g.fillStyle="#5a6b80";g.font="400 23px 'Noto Kufi Arabic',Tahoma,sans-serif";
    g.fillText(cut(n.b,34),256,y+32);
    if(i<notes.length-1){g.strokeStyle="#d8cfba";g.lineWidth=2;g.beginPath();g.moveTo(60,y+56);g.lineTo(452,y+56);g.stroke()}
  });
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return tex;
}
function drawBoardFace(){
  if(boardFace){scene.remove(boardFace);boardFace.material.map.dispose();boardFace.material.dispose();boardFace.geometry.dispose();boardFace=null}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7*392/512),
    new THREE.MeshBasicMaterial({map:boardTexture(),transparent:false}));
  m.position.set(BOARD.x,PLATEAU+1.55,BOARD.z+0.1);
  scene.add(m);boardFace=m;
}
function buildBoard(){
  const g=new THREE.Group();scene.add(g);
  const pad=new THREE.Mesh(new THREE.BoxGeometry(7.4,0.18,4.2),mat(0xcfc3a6));
  pad.position.set(BOARD.x,PLATEAU+0.09,BOARD.z-0.4);g.add(pad);
  [-0.95,0.95].forEach(dx=>{
    const p=new THREE.Mesh(new THREE.BoxGeometry(0.18,2.55,0.18),mat(0x6b4f2c));
    p.position.set(BOARD.x+dx,PLATEAU+1.27,BOARD.z);g.add(p);});
  const panel=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.55,0.14),mat(0x8a6a45));
  panel.position.set(BOARD.x,PLATEAU+1.55,BOARD.z);g.add(panel);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(2.16,0.12,0.24),mat(0x6b4f2c));
  cap.position.set(BOARD.x,PLATEAU+2.4,BOARD.z);g.add(cap);
  colliders.push({x1:BOARD.x-1.05,x2:BOARD.x+1.05,z1:BOARD.z-0.15,z2:BOARD.z+0.15});
  drawBoardFace();
  /* دكة قدام اللوحة: بتوقّف الواقف على 3.4 م */
  const bench=new THREE.Group();g.add(bench);
  const seat=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.14,0.52),mat(0x8a5a3c));
  seat.position.set(BOARD.x,PLATEAU+0.46,BOARD.z+2.8);bench.add(seat);
  colliders.push({x1:BOARD.x-1.2,x2:BOARD.x+1.2,z1:BOARD.z+2.54,z2:BOARD.z+3.06});
  const back=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.42,0.1),mat(0x8a5a3c));
  back.position.set(BOARD.x,PLATEAU+0.72,BOARD.z+3.0);bench.add(back);
  [-1.0,1.0].forEach(dx=>{
    const lg=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.46,0.46),mat(0x6b4f2c));
    lg.position.set(BOARD.x+dx,PLATEAU+0.23,BOARD.z+2.8);bench.add(lg)});
  const s=labelSprite("ساحة الإعلانات","#f4d79a","#0e1a2f",2.6);
  s.position.set(BOARD.x,PLATEAU+4.4,BOARD.z);g.add(s);
  placeSpots.push({x:BOARD.x,z:BOARD.z+1.2,box:{x1:BOARD.x-4.2,x2:BOARD.x+4.2,z1:BOARD.z-2.4,z2:BOARD.z+7},
    label:"اقرأ لوحة الإعلانات",icon:"📌",act:()=>openBoard()});
}
function openBoard(){
  const box=$("#panelBox");
  const draw=()=>{
    const notes=STATE.notes||[],admin=canDo("board");
    box.innerHTML=`<h2>ساحة الإعلانات</h2>`+
      (notes.length?notes.slice().reverse().map(n=>`<div style="border:1px solid #ffffff22;border-radius:12px;padding:.5em .7em;margin-bottom:.5em;text-align:start">
        <div style="font-weight:800;font-size:.85rem">${esc(n.t)}</div>
        <div style="font-size:.75rem;color:#a9bdd6;margin-top:.2em;line-height:1.6">${esc(n.b)}</div>
        <div style="font-size:.65rem;color:#7f95ad;margin-top:.3em">${esc(n.by||"الإدارة")}${n.at?" • "+esc(n.at):""}</div></div>`).join(""):
        `<p>مفيش إعلانات لسه.</p>`)+
      (admin?`<input id="nT" maxlength="40" placeholder="عنوان الإعلان" style="width:100%;font:inherit;font-size:.82rem;padding:.55em .7em;border-radius:10px;border:1px solid #ffffff22;background:#16263c;color:#eef5ff;margin-top:.2em">
        <textarea id="nB" maxlength="160" rows="2" placeholder="نص الإعلان" style="width:100%;font:inherit;font-size:.82rem;padding:.55em .7em;border-radius:10px;border:1px solid #ffffff22;background:#16263c;color:#eef5ff;margin-top:.4em;resize:none"></textarea>
        <button class="pri" id="nPost">انشر الإعلان</button>`:
        permWallHTML("board"))+
      `<button id="bClose">اقفل</button>`;
    const pb=$("#nPost");
    if(!pb)bindWall(box,"board");
    if(pb)pb.onclick=()=>{
      const t=$("#nT").value.trim(),b=$("#nB").value.trim();
      if(!t){toast("اكتب عنوان الإعلان");return}
      STATE.notes=STATE.notes||[];
      STATE.notes.push({t:t,b:b||"—",by:"الإدارة",at:new Date().toLocaleDateString("ar-EG")});
      saveState();drawBoardFace();toast("الإعلان اتنشر على اللوحة");draw();
    };
    $("#bClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}

;

/* ---------- زحمة العالم: نخيل وصخور خارج الساحة ---------- */
function buildScatter(){
  const N=64,RN=110;
  const trunkG=new THREE.CylinderGeometry(0.22,0.36,4.6,6);
  const leafG=new THREE.ConeGeometry(1.9,0.75,6);
  const tm=new THREE.InstancedMesh(trunkG,new THREE.MeshLambertMaterial({color:0x7a5a37}),N);
  const lm=new THREE.InstancedMesh(leafG,new THREE.MeshLambertMaterial({color:0x2f6b3f}),N*2);
  const rockG=new THREE.IcosahedronGeometry(0.9,0);
  const rm=new THREE.InstancedMesh(rockG,new THREE.MeshLambertMaterial({color:0x8b8577}),RN);
  const d=new THREE.Object3D();
  let k=0,guard=0;
  while(k<N&&guard<4000){
    guard++;
    const a=Math.random()*Math.PI*2,r=58+Math.random()*78;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(Math.abs(x)<24&&Math.abs(z)<24)continue;
    const h=groundH(x,z);
    if(h<1.3||h>26)continue;
    if(Math.hypot(x,z)<40)continue;
    if(nearDistrict(x,z,27))continue;
    const s=0.85+Math.random()*0.6;
    d.position.set(x,h+2.3*s,z);d.scale.set(s,s,s);d.rotation.set(0,Math.random()*6.28,0);d.updateMatrix();
    tm.setMatrixAt(k,d.matrix);
    d.position.set(x,h+4.5*s,z);d.updateMatrix();lm.setMatrixAt(k*2,d.matrix);
    d.position.set(x,h+4.9*s,z);d.scale.set(s*0.8,s*0.7,s*0.8);d.updateMatrix();lm.setMatrixAt(k*2+1,d.matrix);
    k++;
  }
  tm.count=k;lm.count=k*2;tm.instanceMatrix.needsUpdate=true;lm.instanceMatrix.needsUpdate=true;
  scene.add(tm);scene.add(lm);
  let j=0;guard=0;
  while(j<RN&&guard<6000){
    guard++;
    const a=Math.random()*Math.PI*2,r=52+Math.random()*95;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(Math.abs(x)<22&&Math.abs(z)<22)continue;
    if(nearDistrict(x,z,34))continue;
    const h=groundH(x,z);
    if(h<0.9||h>44)continue;
    const s=0.5+Math.random()*1.9;
    d.position.set(x,h+s*0.32,z);d.scale.set(s,s*(0.6+Math.random()*0.5),s);
    d.rotation.set(Math.random()*0.5,Math.random()*6.28,Math.random()*0.5);d.updateMatrix();
    rm.setMatrixAt(j,d.matrix);
    j++;
  }
  rm.count=j;rm.instanceMatrix.needsUpdate=true;scene.add(rm);
}

/* ---------- ناس بتمشي في الساحة ---------- */
const plazaWalkers=[];
function buildPlazaLife(){
  const routes=[
    {c:0x2f4a7a,sp:1.3,p:[[6.8,3.6,0],[0,6.8,3.6],[-6.8,3.6,0],[0,-6.8,0],[6.8,-3.6,0]]},
    {c:0x7a4a2f,sp:1.15,p:[[2.2,19,0],[2.2,5,2.6],[-2.2,5,0],[-2.2,19,0]]},
    {c:0x3f6b52,sp:1.45,p:[[-12,6,0],[12,6,2.6],[12,-6,0],[-12,-6,0]]},
    {c:0x8a6a2f,sp:1.25,p:[[-10,14,0],[10,14,2.2],[10,-14,0],[-10,-14,0]]},
    {c:0x6a4a7a,sp:1.1,p:[[-8,-11,2.4],[8,-11,0],[8,-8,0],[-8,-8,0]]},
    {c:0x8f3f4a,sp:1.2,p:[[-2.6,15,0],[2.6,15,2.2],[2.6,21,0],[-2.6,21,0]]},
    {c:0x2f6b6b,sp:1.0,p:[[-3.2,9.2,2.6],[3.2,9.2,0],[3.2,2.4,0],[-3.2,2.4,0]]},
    {c:0x5a5a7a,sp:1.35,p:[[11,10,0],[11,0,0],[3,-2.5,0],[-3,10,0]]}
  ];
  routes.forEach(r=>{
    const w=walkerFigure(r.c,r.p[0][0],r.p[0][1],0);
    w.userData.path=r.p.map(q=>({x:q[0],z:q[1],wait:q[2]||0}));
    w.userData.speed=r.sp;w.userData.hold=0;w.userData.loop=0;
    plazaWalkers.push(w);
  });
  /* عمود نور حوالين الساحة */
  for(let i=0;i<6;i++){
    const a=i/6*Math.PI*2+0.5,r=15.5;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    addLamp(x,z,groundH(x,z));
  }
}

;

/* ---------- صوت: ريح وعصافير وخطوات، كله مولّد في الكود ---------- */
let AC=null,masterG=null,audioOn=(STATE.sound!==false),birdTimer=null;
var worldEntered=false;
function setSoundIcon(){const b=document.getElementById("btnAudio");if(b){b.textContent=audioOn?"🔊":"🔇";b.classList.toggle("on",!audioOn)}}
function initAudio(){
  if(AC||!worldEntered)return;
  try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  masterG=AC.createGain();masterG.gain.value=audioOn?0.85:0;masterG.connect(AC.destination);
  /* اتشال صوت الوش/الدوشة: مفيش طبقة صوت خلفية مستمرة */
  const chirp=()=>{
    if(!AC)return;
    const t=AC.currentTime+0.05,n=1+Math.floor(Math.random()*3);
    for(let i=0;i<n;i++){
      const o=AC.createOscillator(),g=AC.createGain();
      o.type="sine";
      const f0=2100+Math.random()*1700,t0=t+i*(0.1+Math.random()*0.08);
      o.frequency.setValueAtTime(f0,t0);
      o.frequency.exponentialRampToValueAtTime(f0*(1.25+Math.random()*0.5),t0+0.055);
      o.frequency.exponentialRampToValueAtTime(f0*0.82,t0+0.13);
      g.gain.setValueAtTime(0.0001,t0);
      g.gain.linearRampToValueAtTime(0.05,t0+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+0.17);
      o.connect(g);g.connect(masterG);o.start(t0);o.stop(t0+0.22);
    }
    birdTimer=setTimeout(chirp,4200+Math.random()*8000);
  };
  birdTimer=setTimeout(chirp,900);
}
function enterWorldAudio(){
  worldEntered=true;
  if(audioOn&&!AC)initAudio();
  else if(AC&&AC.state==="suspended"){try{AC.resume()}catch(e){}}
}
function toggleSound(){
  audioOn=!audioOn;STATE.sound=audioOn;
  if(!AC)initAudio();
  if(AC&&AC.state==="suspended")AC.resume();
  if(masterG)masterG.gain.value=audioOn?0.85:0;
  setSoundIcon();
  if(typeof saveState==="function")saveState();
  if(typeof toast==="function")toast(audioOn?"الصوت شغال 🔊":"الصوت مقفول 🔇");
}
function footstep(){
  if(!AC||!audioOn)return;
  const t=AC.currentTime,len=Math.floor(AC.sampleRate*0.13);
  const buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++){const k=1-i/len;d[i]=(Math.random()*2-1)*k*k*0.55}
  const s=AC.createBufferSource();s.buffer=buf;
  const bp=AC.createBiquadFilter();bp.type="bandpass";bp.frequency.value=400+Math.random()*220;bp.Q.value=0.9;
  const g=AC.createGain();g.gain.value=0.45;
  s.connect(bp);bp.connect(g);g.connect(masterG);s.start(t);
}
(function(){
  const b=document.getElementById("btnAudio");
  if(b)b.onclick=e=>{e.stopPropagation();toggleSound()};
  setSoundIcon();
  ["pointerdown","keydown","touchstart"].forEach(ev=>addEventListener(ev,()=>{if(worldEntered&&!AC)initAudio()}));
})();
/* ---------- دورة الليل والنهار (وقت حقيقي) ---------- */
const DAY_PERIOD=240;
let dayF=1,nightF=0;
function nowHour(){
  if(typeof window!=="undefined"&&window.__hourOverride!=null)return window.__hourOverride;
  const d=new Date();
  return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;
}
const DC={sun:new THREE.Color(0xfff4de),dusk:new THREE.Color(0xff9a4e),nightSun:new THREE.Color(0x5d6c96),
  hemiDay:new THREE.Color(0xcfe4f7),hemiNight:new THREE.Color(0x2c3a58),
  fogDay:new THREE.Color(0xb9d3ea),fogDusk:new THREE.Color(0xffb27a),fogNight:new THREE.Color(0x1f2c47),
  skyDay:new THREE.Color(0xffffff),skyDusk:new THREE.Color(0xffb27a),skyNight:new THREE.Color(0x2a3a5e)};
/* ---------- أعمدة نور في الحارات والساحة ---------- */
const LAMPS=[],LAMP_LIGHTS=[];
let LAMP_HEAD=null;
function addLamp(x,z,y){
  if(!LAMP_HEAD){LAMP_HEAD=matC(0xfff3cf);LAMP_HEAD.emissive.setHex(0xffd08a);LAMP_HEAD.emissiveIntensity=0.03}
  const g=new THREE.Group();scene.add(g);
  const base=(typeof y==="number")?y:groundH(x,z);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.13,3.25,6),matC(0x39414f));
  pole.position.set(x,base+1.62,z);g.add(pole);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.09,0.09),matC(0x39414f));
  arm.position.set(x+0.28,base+3.2,z);g.add(arm);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.23,10,8),LAMP_HEAD);
  head.position.set(x+0.58,base+3.08,z);g.add(head);
  LAMPS.push({x:x+0.58,z:z,y:base+3.08});
}
function updateLamps(){
  if(!LAMP_LIGHTS.length){
    for(let i=0;i<4;i++){
      const pl=new THREE.PointLight(0xffd9a0,0,20,0);
      pl.position.set(0,-500,0);scene.add(pl);LAMP_LIGHTS.push(pl);
    }
  }
  if(!LAMPS.length)return;
  const n=nightF;
  if(n<0.06){for(let i=0;i<LAMP_LIGHTS.length;i++)LAMP_LIGHTS[i].intensity=0;return}
  const px=player.x,pz=player.z;
  const near2=[];
  for(let i=0;i<LAMPS.length;i++){
    const l=LAMPS[i],dx=l.x-px,dz=l.z-pz;
    near2.push({l:l,d:dx*dx+dz*dz});
  }
  near2.sort((a,b)=>a.d-b.d);
  for(let i=0;i<LAMP_LIGHTS.length;i++){
    const pl=LAMP_LIGHTS[i],it=near2[i];
    if(!it){pl.intensity=0;continue}
    pl.position.set(it.l.x,it.l.y,it.l.z);
    pl.intensity=2.6*n*Math.max(0,1-Math.sqrt(it.d)/34);
  }
}
function updateDay(hour){
  if(!LIGHTS)return;
  const ph=(((hour-12)/24)%1+1)%1;          /* 12:00 = الشمس في السما */
  const sunH=Math.cos(ph*Math.PI*2);
  const day=Math.max(0,Math.min(1,(sunH+0.28)/1.05));
  const warm=Math.max(0,1-Math.abs(sunH)*1.7);
  const night=1-day;
  dayF=day;nightF=night;
  LIGHTS.sun.color.copy(DC.sun).lerp(DC.dusk,warm*0.85).lerp(DC.nightSun,night*0.85);
  LIGHTS.sun.intensity=0.24+0.95*day;
  LIGHTS.sun.position.set(Math.sin(ph*Math.PI*2)*90+30,50+90*day,Math.cos(ph*Math.PI*2)*70+20);
  LIGHTS.hemi.intensity=0.36+0.66*day;
  LIGHTS.hemi.color.copy(DC.hemiDay).lerp(DC.hemiNight,night*0.85);
  LIGHTS.fill.intensity=0.22+0.2*day;
  LIGHTS.fog.color.copy(DC.fogDay).lerp(DC.fogDusk,warm*0.5).lerp(DC.fogNight,night*0.9);
  if(LIGHTS.sky&&LIGHTS.sky.uniforms&&LIGHTS.sky.uniforms.tint)
    LIGHTS.sky.uniforms.tint.value.copy(DC.skyDay).lerp(DC.skyDusk,warm*0.5).lerp(DC.skyNight,night*0.9);
  /* شبابيك البيوت بتنوّر بالليل */
  if(typeof matC==="function"){
    const wm=matC(0x9fd6ef);
    if(wm){wm.emissive.setHex(0xffd08a);wm.emissiveIntensity=0.02+0.85*night}
    if(LAMP_HEAD)LAMP_HEAD.emissiveIntensity=0.03+1.15*night;
  }
}
/* ---------- درجة الحرارة ---------- */
const WX={t:null,src:"",at:0,lat:28.241,lon:33.622};
const WX_KEY="majarra_wx_v1";
function tempEstimate(hour){
  const hi=[21,22,25,29,33,36,37,37,34,30,26,22],lo=[10,11,14,17,21,24,26,26,24,20,15,12];
  const m=new Date().getMonth();
  const mid=(hi[m]+lo[m])/2,amp=(hi[m]-lo[m])/2;
  return mid+amp*Math.cos((hour-15)*Math.PI/12);
}
function saveWx(v){
  try{localStorage.setItem(WX_KEY,JSON.stringify({v:v,at:Date.now(),lat:WX.lat,lon:WX.lon}))}catch(e){}
}
function loadWxCache(){
  try{
    const j=JSON.parse(localStorage.getItem(WX_KEY)||"null");
    if(j&&typeof j.v==="number"){WX.t=j.v;WX.at=j.at||0;WX.lat=j.lat||WX.lat;WX.lon=j.lon||WX.lon;WX.src="cache"}
  }catch(e){}
}
function fetchWeather(){
  let ctl=null;
  try{ctl=(typeof AbortController!=="undefined")?new AbortController():null}catch(e){ctl=null}
  let done=false;
  const fin=()=>{done=true;if(tm)clearTimeout(tm)};
  const tm=setTimeout(()=>{if(!done&&ctl){try{ctl.abort()}catch(e){}}},4000);
  const url="https://api.open-meteo.com/v1/forecast?latitude="+WX.lat.toFixed(3)+"&longitude="+WX.lon.toFixed(3)+"&current=temperature_2m";
  try{
    fetch(url,ctl?{signal:ctl.signal}:{}).then(r=>r.json()).then(j=>{
      fin();
      const v=(j&&j.current&&typeof j.current.temperature_2m==="number")?j.current.temperature_2m:null;
      if(v!=null&&isFinite(v)){WX.t=v;WX.at=Date.now();WX.src="net";saveWx(v)}
    }).catch(()=>{fin()});
  }catch(e){fin()}
}
function startWeather(){
  loadWxCache();
  const go=()=>{if(navigator.onLine!==false)fetchWeather()};
  if(navigator.geolocation){
    try{navigator.geolocation.getCurrentPosition(
      p=>{WX.lat=p.coords.latitude;WX.lon=p.coords.longitude;go()},
      ()=>{go()},{timeout:3500,maximumAge:3600000})}catch(e){go()}
  }else go();
  setInterval(()=>{if(navigator.onLine!==false)fetchWeather()},1800000);
}

;

/* ---------- حارات المراحل العشر ---------- */
function tintColor(hex,amt){const c=new THREE.Color(hex);c.lerp(new THREE.Color(0xffffff),amt);return c.getHex()}
/* أدوات: عشوائية ثابتة + كاش مواد وهندسة مشتركة */
function hrand(seed){let s=(seed*2654435761+12345)>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const _mc={};function matC(c){return _mc[c]||(_mc[c]=new THREE.MeshLambertMaterial({color:c}))}
const UBOX=new THREE.BoxGeometry(1,1,1),UCONE=new THREE.ConeGeometry(1,1,4);
function boxAt(w,h,d,c,x,y,z,g){const m=new THREE.Mesh(UBOX,matC(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m}
/* بيت واحد: مقاس وسقف ولون ومكان باب مختلفين حسب البذرة */
function houseMesh(seed,accent,wallBase,parent,x,z,ry,gh,prev){
  const r=hrand(seed*2654435761+17);
  const bw=2.3+r()*1.0,bd=2.7+r()*0.9,bh=2.2+r()*1.0;
  const WPAL=[0xefe6d2,0xd9b79a,0xc9d8e2,0xe4c8c8,0xd6d9bd,0xcbb99a,0xf2efe6,0xe3d3b6,
              0xbfa27e,0xa9c3cf,0xd8a9a0,0xc2b48f,tintColor(accent,0.55),tintColor(accent,0.78),wallBase];
  const RPAL=[accent,tintColor(accent,0.3),0x8a5a3a,0x71717a,0x9c6a45,0x6d3f34,0x4f5a66];
  const KINDS=['hip','gable','flat'];
  /* اختيار حر بالقرعة، مع منع إن الجار يطلع زي اللي قبله في نفس الحاجة */
  let ki=Math.floor(r()*3);if(prev&&ki===prev.k)ki=(ki+1+Math.floor(r()*2))%3;
  let wi=Math.floor(r()*WPAL.length);if(prev&&wi===prev.w)wi=(wi+1+Math.floor(r()*(WPAL.length-1)))%WPAL.length;
  let ri=Math.floor(r()*RPAL.length);if(prev&&ri===prev.r)ri=(ri+1+Math.floor(r()*(RPAL.length-1)))%RPAL.length;
  const kind=KINDS[ki],wall=WPAL[wi],roofC=RPAL[ri];
  const doorOff=[0,-0.28,0.28,-0.15,0.15][Math.floor(r()*5)]*bw;
  const doorC=[0x4a3a2a,0x5c4630,0x3f4a55,0x6b4a33][Math.floor(r()*4)];
  const g=new THREE.Group();g.position.set(x,gh,z);g.rotation.y=ry;parent.add(g);
  boxAt(bw+0.34,1.2,bd+0.34,0xb3aa9a,0,-0.55,0,g);          /* قاعدة مدفونة */
  boxAt(bw,bh,bd,wall,0,bh/2,0,g);                            /* الجسم */
  if(kind==='hip'){
    const H=1.05+r()*0.45,c=new THREE.Mesh(UCONE,matC(roofC));
    c.scale.set(bw*0.8,H,bd*0.8);c.rotation.y=Math.PI/4;c.position.y=bh+H/2-0.04;g.add(c);
  }else if(kind==='gable'){
    const hR=0.55+r()*0.35,ang=Math.atan2(hR,bd/2),len=Math.hypot(bd/2,hR)+0.1;
    [1,-1].forEach(sg=>{const sl=boxAt(bw+0.34,0.13,len,roofC,0,bh+hR/2,sg*bd/4,g);sl.rotation.x=sg*ang});
  }else{
    boxAt(bw+0.28,0.2,bd+0.28,roofC,0,bh+0.1,0,g);
    boxAt(bw+0.3,0.42,0.12,wall,0,bh+0.3,bd/2,g);
    boxAt(bw+0.3,0.42,0.12,wall,0,bh+0.3,-bd/2,g);
  }
  const hinge=new THREE.Group();hinge.position.set(doorOff-.44,0,bd/2+.08);g.add(hinge);boxAt(.88,1.72,.10,doorC,.44,.86,0,hinge);boxAt(.085,.09,.10,0xd8ab58,.76,.87,.06,hinge);        /* الباب */
  boxAt(1.15,0.14,0.55,0xb9b0a0,doorOff,0.07,bd/2+0.28,g);     /* درجة الباب */
  const winSide=doorOff>0?-1:1;
  boxAt(0.66,0.58,0.1,0x9fd6ef,winSide*bw*0.27,bh-0.7,bd/2+0.03,g);
  if(r()>0.45)boxAt(0.56,0.52,0.1,0x9fd6ef,doorOff*0.2,bh-0.7,bd/2+0.03,g);
  boxAt(0.1,0.58,0.62,0x9fd6ef,bw/2+0.03,bh-0.78,-bd*0.1,g);   /* شباك على الجنب */
  if(r()>0.6&&kind!=='flat')boxAt(0.3,0.9,0.3,0x8d8478,bw*0.28,bh+0.45,-bd*0.2,g); /* مدخنة */
  g.userData={bw:bw,bd:bd,bh:bh,doorOff:doorOff,kind:kind,w:wi,r:ri,hinge:hinge};
  return g;
}
const houseDoors=[];
let inHouse=null,outsidePos=null;
const ROOM_POS={x:-150,z:190},ROOM_Y=80,ROOM_W=7.4,ROOM_D=6.2,ROOM_H=3.1;
let ROOM=null;const roomCols=[];
function ownPlateMesh(){
  const c=document.createElement('canvas');c.width=512;c.height=150;
  const g=c.getContext('2d');
  g.fillStyle="#d4a24a";g.fillRect(0,0,512,150);
  g.strokeStyle="#8a5f14";g.lineWidth=9;g.strokeRect(5,5,502,140);
  g.fillStyle="#241a05";g.textAlign="center";g.textBaseline="middle";
  g.font="700 62px 'Noto Kufi Arabic',Tahoma,sans-serif";
  g.fillText("⭐ بيتك",256,78);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.34),new THREE.MeshBasicMaterial({map:tex}));
}
function buildRoom(){
  if(ROOM)return ROOM;
  const g=new THREE.Group();g.position.set(ROOM_POS.x,ROOM_Y,ROOM_POS.z);g.visible=false;scene.add(g);
  const W=ROOM_W,D=ROOM_D,H=ROOM_H;
  boxAt(W+0.6,0.24,D+0.6,0xb9a888,0,-0.12,0,g);            /* أرضية */
  boxAt(W-0.8,0.03,D-0.9,0x9c4b46,0,0.02,0.2,g);            /* سجادة */
  boxAt(W,H,0.2,0xf0e6d2,0,H/2,-D/2,g);                     /* حيطة ورا */
  boxAt(0.2,H,D,0xf0e6d2,-W/2,H/2,0,g);
  boxAt(0.2,H,D,0xf0e6d2,W/2,H/2,0,g);
  boxAt(W,H,0.2,0xf0e6d2,0,H/2,D/2,g);
  boxAt(W+0.3,0.18,D+0.3,0xe6dac2,0,H+0.09,0,g);            /* سقف */
  boxAt(1.25,2.1,0.16,0x6b4a33,0,1.05,D/2-0.06,g);          /* باب */
  boxAt(0.12,0.12,0.12,0xd4a24a,0.36,1.05,D/2-0.16,g);      /* أكرة */
  boxAt(0.95,0.9,0.1,0x9fd6ef,-W/2+0.14,1.85,-0.9,g);       /* شباك */
  boxAt(0.95,0.9,0.1,0x9fd6ef,-W/2+0.14,1.85,1.3,g);
  boxAt(1.40,0.35,2.24,0x586674,-1.6,.28,-1.59,g);boxAt(1.36,.18,2.20,0xe5ded5,-1.6,.545,-1.59,g);boxAt(1.36,.055,1.48,0x547f83,-1.6,.65,-1.27,g);boxAt(1.48,.97,.12,0x755541,-1.6,.49,-2.70,g);           /* سرير */
  boxAt(.80,.115,.42,0xf5ebd9,-1.6,.68,-2.35,g);
  boxAt(0.9,1.5,1.5,0x8a6a45,2.2,0.75,-1.9,g);              /* دولاب */
  boxAt(1.5,0.1,0.8,0x8a6a45,1.2,0.78,-2.3,g);              /* مكتب */
  boxAt(0.08,0.72,0.08,0x6b5233,0.55,0.38,-2.3,g);
  boxAt(0.08,0.72,0.08,0x6b5233,1.85,0.38,-2.3,g);
  boxAt(0.5,0.5,0.5,0x2c3540,1.2,1.25,-2.35,g);             /* شاشة */
  boxAt(.66,.12,.65,0x557d83,.9,.46,-1.2,g);boxAt(.66,.5,.11,0x557d83,.9,.74,-.90,g);for(const ax of [-.26,.26])for(const az of [-.24,.24])boxAt(.07,.40,.07,0x574335,.9+ax,.20,-1.2+az,g);           /* كرسي */
  const lounge=new THREE.Group();g.add(lounge);boxAt(1.94,.3,.66,0x5c656e,-2.27,.18,1.57,lounge);boxAt(1.70,.15,.64,0x76909a,-2.27,.40,1.57,lounge);boxAt(1.93,.56,.17,0x5c656e,-2.27,.59,1.94,lounge);for(const x of [-3.17,-1.37])boxAt(.16,.35,.72,0x5c656e,x,.46,1.57,lounge);const lamp=new THREE.PointLight(0xffe0b0,2.4,18);lamp.position.set(0,H-0.55,-0.6);g.add(lamp);
  const lamp2=new THREE.PointLight(0xfff0d0,1.5,14);lamp2.position.set(0,H-0.6,2.2);g.add(lamp2);
  ROOM=g;return g;
}
function roomNamePlate(name){
  const old=ROOM.getObjectByName("roomplate");
  if(old)ROOM.remove(old);
  if(!name)return;
  const pl=doorPlateMesh(name);pl.name="roomplate";
  pl.position.set(0,1.95,-ROOM_D/2+0.12);ROOM.add(pl);
}
function enterHouse(door){
  buildRoom();
  outsidePos={x:player.x,z:player.z,yaw:yaw,pitch:pitch};
  inHouse=door||{name:"",own:false};
  roomNamePlate(inHouse.name);
  ROOM.visible=true;
  const W=ROOM_W,D=ROOM_D;
  const half=[
    {x1:ROOM_POS.x-W/2-0.2,x2:ROOM_POS.x-W/2+0.2,z1:ROOM_POS.z-D/2,z2:ROOM_POS.z+D/2},
    {x1:ROOM_POS.x+W/2-0.2,x2:ROOM_POS.x+W/2+0.2,z1:ROOM_POS.z-D/2,z2:ROOM_POS.z+D/2},
    {x1:ROOM_POS.x-W/2,x2:ROOM_POS.x+W/2,z1:ROOM_POS.z-D/2-0.2,z2:ROOM_POS.z-D/2+0.2},
    {x1:ROOM_POS.x-W/2,x2:ROOM_POS.x+W/2,z1:ROOM_POS.z+D/2-0.2,z2:ROOM_POS.z+D/2+0.2},
    {x1:ROOM_POS.x-2.3,x2:ROOM_POS.x-0.9,z1:ROOM_POS.z-2.72,z2:ROOM_POS.z-0.47},
    {x1:ROOM_POS.x+1.4,x2:ROOM_POS.x+3.0,z1:ROOM_POS.z-2.7,z2:ROOM_POS.z-1.1}
  ];
  half.forEach(c=>{c.room=true;colliders.push(c);roomCols.push(c)});
  player.x=ROOM_POS.x;player.z=ROOM_POS.z+D/2-1.15;
  yaw=0;pitch=-0.04;
  if(typeof snapCam==="function")snapCam();
  toast(inHouse.own?"ده بيتك في عالم المجرة ⭐":("بيت "+inHouse.name));
}
function exitHouse(){
  if(!inHouse)return;
  for(let i=colliders.length-1;i>=0;i--)if(colliders[i].room)colliders.splice(i,1);
  roomCols.length=0;
  if(ROOM){ROOM.visible=false;const items=ROOM.getObjectByName("ownedFurniture");if(items)ROOM.remove(items);}
  inHouse=null;
  if(outsidePos){
    const d=outsidePos;
    const nx=d.x+Math.sin(yaw)*0.6,nz=d.z+Math.cos(yaw)*0.6;
    const c=collide(nx,nz,0.45);
    player.x=c[0];player.z=c[1];
    yaw=d.yaw;pitch=d.pitch;
  }
  if(typeof snapCam==="function")snapCam();
  toast("خرجت من البيت");
}
function districtSignMesh(text,accent){
  const c=document.createElement('canvas');c.width=512;c.height=158;
  const g=c.getContext('2d');
  g.fillStyle='#'+new THREE.Color(accent).getHexString();g.fillRect(0,0,512,158);
  g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,0,512,12);g.fillRect(0,146,512,12);
  let fs=86;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(text).width>470&&fs>34){fs-=4;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle="#141008";g.textAlign="center";g.textBaseline="middle";g.fillText(text,256,80);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const mt=new THREE.MeshBasicMaterial({map:tex});
  const grp=new THREE.Group();
  const back=new THREE.Mesh(new THREE.BoxGeometry(1.34,0.44,0.03),mat(0x3a3128));
  grp.add(back);
  const a=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.4),mt);
  a.position.z=0.018;grp.add(a);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.4),mt);
  b.position.z=-0.018;b.rotation.y=Math.PI;grp.add(b);
  return grp;
}
function doorPlateMesh(name){
  const W=768,H=280;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d');
  g.fillStyle="#f2e7c8";g.fillRect(0,0,W,H);
  g.strokeStyle="#8a7a52";g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);
  g.fillStyle="#2a2113";g.textAlign="center";g.textBaseline="middle";
  const txt=String(name||"").trim();
  const parts=txt.split(/\s+/).filter(Boolean);
  const MAX=W-64;
  let fs=64;
  const setF=()=>{g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"};
  setF();
  let lines=[txt];
  if(parts.length>2&&(txt.length>15||g.measureText(txt).width>MAX*0.75)){
    let best=null;
    for(let i=1;i<parts.length;i++){
      const a=parts.slice(0,i).join(" "),b=parts.slice(i).join(" ");
      const w=Math.max(g.measureText(a).width,g.measureText(b).width);
      if(!best||w<best.w)best={a:a,b:b,w:w};
    }
    if(best)lines=[best.a,best.b];
  }
  for(let k=0;k<14;k++){
    const wide=Math.max.apply(null,lines.map(l=>g.measureText(l).width));
    const chars=Math.max.apply(null,lines.map(l=>l.length));
    if(wide<=MAX&&chars<=19)break;
    fs-=4;setF();
    if(fs<=40)break;
  }
  if(lines.length===1)g.fillText(lines[0],W/2,H/2);
  else{g.fillText(lines[0],W/2,92);g.fillText(lines[1],W/2,190)}
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.62,0.59),new THREE.MeshBasicMaterial({map:tex}));
}
function membersOf(stage){
  const list=Array.isArray(STATE.members)?STATE.members:[];
  return list.filter(m=>m&&(m.hs||m.g)===stage).map(m=>({n:m.n,g:m.g,own:!!m.own,t:m.t||"mem",r:m.r||"",ph:m.ph||"",u:m.u||""}));
}
function districtCount(d){
  const list=Array.isArray(STATE.members)?STATE.members:null;
  if(list&&list.length)return membersOf(d.n).length;
  return d.m;
}
function importMembers(file){
  const rd=new FileReader();
  rd.onload=()=>{
    let j=null;
    try{j=JSON.parse(String(rd.result))}catch(e){toast("الملف مش JSON صالح — نزّل نسخة جديدة من موقع الإدارة واستوردها");return}
    const arr=Array.isArray(j)?j:(j&&Array.isArray(j.users)?j.users:null);
    if(!arr){toast("الملف مش نسخة من موقع الإدارة — مفيش فيه قائمة أعضاء، والبيانات الحالية زي ما هي");return}
    const okRows=arr.filter(u=>u&&typeof u==="object"&&String(u.st||"ok")==="ok");
    if(!okRows.length){toast("الملف مفيش فيه أعضاء معتمدين — البيانات الحالية زي ما هي");return}
    STATE.users=arr;STATE.dataSrc="import";
    applyUsers(arr);
    STATE.memberAt=new Date().toLocaleDateString("ar-EG");
    saveState();buildDistricts();buildStaff();
    const dn=STAGE_DISTRICTS.filter(d=>(STATE.members||[]).some(m=>(m.hs||m.g)===d.n)).length;
    toast("تم الاستيراد: "+(STATE.members||[]).length+" عضو في "+dn+" حارة"+(STATE.staff.length?" + "+STATE.staff.length+" من الإدارة":""));
  };
  rd.onerror=()=>toast("مش قادر أقرأ الملف — البيانات الحالية زي ما هي");
  rd.readAsText(file);
}
function buildDistricts(){
  /* شيل أي حارات قديمة (إعادة بناء بعد استيراد) */
  STAGE_DISTRICTS.forEach(d=>{
    if(d.group){scene.remove(d.group);d.group=null}
    if(d.walkers){d.walkers.forEach(w=>{const i=walkers.indexOf(w);if(i>=0)walkers.splice(i,1);scene.remove(w)});d.walkers=null}
  });
  for(let i=colliders.length-1;i>=0;i--)if(colliders[i].dist)colliders.splice(i,1);
  distLabels.length=0;
  houseDoors.length=0;
  const hasData=Array.isArray(STATE.members)&&STATE.members.length>0;
  STAGE_DISTRICTS.forEach(d=>{
    const g=new THREE.Group();scene.add(g);d.group=g;
    const ux=-d.x/DISTRICT_R,uz=-d.z/DISTRICT_R;
    const lx=-uz,lz=ux;
    const P=(f,l)=>({x:d.x+ux*f+lx*l,z:d.z+uz*f+lz*l});
    const ry=Math.atan2(ux,uz);
    const accent=d.c,wall=tintColor(d.c,0.72),dark=tintColor(d.c,0.28);
    const addCol=(x,z,w,dep)=>{colliders.push({x1:x-w/2,x2:x+w/2,z1:z-dep/2,z2:z+dep/2,dist:true})};
    /* أرض الأعضاء */
    const sc=P(2,0);
    const edge=new THREE.Mesh(new THREE.PlaneGeometry(21.5,14.5),mat(dark));
    edge.rotation.x=-Math.PI/2;edge.rotation.z=ry;edge.position.set(sc.x,d.h+0.05,sc.z);g.add(edge);
    const strip=new THREE.Mesh(new THREE.PlaneGeometry(20,13),mat(0xcabf9f));
    strip.rotation.x=-Math.PI/2;strip.rotation.z=ry;strip.position.set(sc.x,d.h+0.09,sc.z);g.add(strip);
    /* البيوت: بيت لكل عضو، صفوف ورا بعض لما العدد يكبر */
    const mem=hasData?membersOf(d.n):[];
    const total=Math.max(mem.length,7);
    const perRow=9,step=3.6;
    let prev=null;
    for(let i=0;i<total;i++){
      const row=Math.floor(i/perRow),k=i%perRow;
      const cnt=Math.min(perRow,total-row*perRow);
      const l=(k-(cnt-1)/2)*step,f=-6-row*6.2;
      const p=P(f,l),gh=groundH(p.x,p.z);
      const h=houseMesh(i*7919+row*131+13,accent,wall,g,p.x,p.z,ry,gh,prev);
      const u=h.userData;prev=u;
      if(mem[i]){
        const plate=doorPlateMesh(mem[i].n);
        plate.position.set(u.doorOff,2.12,u.bd/2+0.11);h.add(plate);
      }
      const mine=!!(mem[i]&&mem[i].own);
      if(mine){
        const op=ownPlateMesh();
        op.position.set(u.doorOff,2.9,u.bd/2+0.12);h.add(op);
        boxAt(0.1,2.0,0.1,0xd4a24a,u.doorOff-0.62,1.03,u.bd/2+0.09,h);
        boxAt(0.1,2.0,0.1,0xd4a24a,u.doorOff+0.62,1.03,u.bd/2+0.09,h);
        boxAt(0.5,0.16,0.4,0xffe9a8,u.doorOff,2.52,u.bd/2+0.18,h);
      }
      const dwx=p.x+u.doorOff*Math.cos(ry)+(u.bd/2+0.5)*Math.sin(ry);
      const dwz=p.z-u.doorOff*Math.sin(ry)+(u.bd/2+0.5)*Math.cos(ry);
      houseDoors.push({x:dwx,z:dwz,ry:ry,name:mem[i]?mem[i].n:"",own:mine,u:(mem[i]?String(mem[i].u||""):""),dn:d.n,hinge:u.hinge});
      const ca=Math.abs(Math.cos(ry)),sa=Math.abs(Math.sin(ry));
      addCol(p.x,p.z,(u.bw*ca+u.bd*sa)/2*2+0.3,(u.bw*sa+u.bd*ca)/2*2+0.3);
    }
    /* اللافتة: أصغر، ومقروءة من 6 متر، ورا كرسي منخفض */
    const sp=P(9.5,0),sh=groundH(sp.x,sp.z);
    [-0.75,0.75].forEach(l=>{
      const q=P(9.5,l),qh=groundH(q.x,q.z);
      const post=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.6,0.14),mat(0x6b5233));
      post.position.set(q.x,qh+1.3,q.z);g.add(post);
    });
    const sign=districtSignMesh(d.n,accent);
    sign.position.set(sp.x,sh+2.35,sp.z);sign.rotation.y=ry;g.add(sign);
    addCol(sp.x,sp.z,2.1,0.5);
    const kc=P(6.9,0);
    const kerb=new THREE.Mesh(new THREE.BoxGeometry(5.6,0.3,0.42),mat(dark));
    kerb.position.set(kc.x,d.h+0.15,kc.z);kerb.rotation.y=ry;g.add(kerb);
    addCol(kc.x,kc.z,5.6,0.55);
    /* علم صغير */
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3.4,6),mat(0x8a8a8a));
    const pc=P(2,-9.2),pch=groundH(pc.x,pc.z);
    pole.position.set(pc.x,pch+1.7,pc.z);g.add(pole);
    const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.8),mat(accent));
    flag.position.set(pc.x+lx*0.65,pch+3.0,pc.z+lz*0.65);flag.rotation.y=ry;g.add(flag);
    /* عمودين نور في الحارة */
    [-8.2,8.2].forEach(l=>{
      const lp=P(2.6,l),lh=groundH(lp.x,lp.z);
      addLamp(lp.x,lp.z,lh);
    });
    /* اتنين بيمشوا في الحارة */
    d.walkers=[];
    [[5.5,-4.5,5.5,4.5],[1.5,4.5,-1.5,-4.5]].forEach((q,k)=>{
      const a=P(q[0],q[1]),b=P(q[2],q[3]);
      const w=walkerFigure(k?accent:tintColor(accent,0.35),a.x,a.z,0);
      w.position.y=groundH(a.x,a.z);
      w.userData.path=[{x:a.x,z:a.z,wait:0},{x:b.x,z:b.z,wait:k?2.2:0}];
      w.userData.speed=0.95+k*0.15;w.userData.hold=0;w.userData.loop=0;
      d.walkers.push(w);
    });
    if(mem.length){
      d.walkers.forEach((w,k)=>{
        const per=mem[(k+1)%mem.length]||null;
        if(per)w.userData.person=per;
        const lb=nameLabelMesh((per&&per.n)||"");
        lb.position.set(0,2.02+(k%2)*0.17,0);lb.userData.walker=w;
        w.add(lb);distLabels.push(lb);
      });
    }
  });
  refreshPlazaNames();buildStaff();
  if(typeof buildMemberCars==="function")buildMemberCars();
}
/* ---------- أسامي حقيقية على ناس الساحة ---------- */
const plazaLabels=[],distLabels=[];
function nameLabelMesh(text){
  const c=document.createElement('canvas');c.width=320;c.height=80;
  const g=c.getContext('2d');
  g.fillStyle='rgba(18,24,38,0.86)';g.fillRect(0,0,320,80);
  g.strokeStyle='rgba(244,215,154,0.9)';g.lineWidth=5;g.strokeRect(3,3,314,74);
  let fs=34;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(text).width>292&&fs>13){fs-=2;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle="#f4d79a";g.textAlign="center";g.textBaseline="middle";g.fillText(text,160,42);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(0.82,0.205),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  m.userData.w=0.82;
  return m;
}
function refreshPlazaNames(){
  plazaLabels.forEach(l=>{if(l.parent)l.parent.remove(l)});plazaLabels.length=0;
  const list=(Array.isArray(STATE.members)?STATE.members:[]).filter(m=>m&&m.n);
  if(typeof plazaWalkers==="undefined"||!plazaWalkers.length)return;
  if(!list.length){
    const st=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n);
    if(!st.length)return;
    plazaWalkers.forEach((w,i)=>{const per=st[i%st.length];w.userData.person=per;
      const lb=nameLabelMesh(per.n);lb.position.set(0,2.02+(i%3)*0.14,0);lb.userData.walker=w;w.add(lb);plazaLabels.push(lb)});
    return;
  }
  plazaWalkers.forEach((w,i)=>{
    const per=list[i%list.length];
    if(per)w.userData.person=per;
    const lb=nameLabelMesh(per.n);
    lb.position.set(0,2.02+(i%3)*0.14,0);
    lb.userData.walker=w;
    w.add(lb);plazaLabels.push(lb);
  });
}
function updateBills(){
  const all=plazaLabels.concat(distLabels);
  const tmp=new THREE.Vector3();
  for(let i=0;i<all.length;i++){
    const lb=all[i],w=lb.userData.walker;
    if(!w||!w.parent){lb.visible=false;continue}
    lb.visible=true;
    lb.rotation.y=Math.atan2(camera.position.x-w.position.x,camera.position.z-w.position.z)-w.rotation.y;
    lb.getWorldPosition(tmp);
    lb.userData._x=tmp.x;lb.userData._z=tmp.z;
    lb.userData._d=camera.position.distanceTo(tmp);
  }
  for(let i=0;i<all.length;i++){
    const a=all[i];if(!a.visible)continue;
    for(let j=0;j<all.length;j++){
      if(i===j)continue;
      const b=all[j];if(!b.visible||!b.userData.walker)continue;
      const dx=a.userData._x-b.userData._x,dz=a.userData._z-b.userData._z;
      if(dx*dx+dz*dz>4)continue;
      const da=a.userData._d,db=b.userData._d;
      if(db<da-0.01||(Math.abs(db-da)<=0.01&&j<i)){a.visible=false;break}
    }
  }
}
/* ---------- مباني ولوحات الإدارة ---------- */
const STAFF_MAP={"قيادة عامة":"adm","السكرتارية":"sec","المالية":"fin","الميديا":"med"};
const staffMeshes=[];
function rolePlaqueMesh(role,names){
  const c=document.createElement('canvas');c.width=640;c.height=200;
  const g=c.getContext('2d');
  g.fillStyle='#2a2118';g.fillRect(0,0,640,200);
  g.strokeStyle='#c8a86a';g.lineWidth=9;g.strokeRect(9,9,622,182);
  g.textAlign='center';g.textBaseline='middle';
  let fs=60;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(role).width>580&&fs>28){fs-=3;g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle='#f4d79a';g.fillText(role,320,70);
  const sub=names.join(" • ");
  let fs2=30;g.font="600 "+fs2+"px 'Noto Kufi Arabic',Tahoma,sans-serif";
  while(g.measureText(sub).width>585&&fs2>12){fs2-=2;g.font="600 "+fs2+"px 'Noto Kufi Arabic',Tahoma,sans-serif"}
  g.fillStyle='#e8e0cf';g.fillText(sub,320,146);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  const mt=new THREE.MeshBasicMaterial({map:tex});
  const grp=new THREE.Group();
  const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.76),mt);b.position.z=-0.02;b.rotation.y=Math.PI;grp.add(b);
  const a=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.76),mt);a.position.z=0.02;grp.add(a);
  return grp;
}
function staffSpot(k){
  const angs=[30,60,120,150,210,240,300,330,15,75,105,165,195,255,285,345];
  for(let i=0;i<angs.length;i++){
    const a=angs[(k+i)%angs.length]*Math.PI/180,r=44;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(typeof nearDistrict==="function"&&nearDistrict(x,z,26))continue;
    const h=groundH(x,z);
    if(h<1.0)continue;
    return {x:x,z:z,h:h};
  }
  return null;
}
function buildStaff(){
  staffMeshes.forEach(m=>{if(m.parent)m.parent.remove(m)});staffMeshes.length=0;
  const staff=Array.isArray(STATE.staff)?STATE.staff:[];
  if(!staff.length)return;
  const groups={};
  staff.forEach(s=>{const k=(s&&s.g)||"إدارة";(groups[k]=groups[k]||[]).push(s.n)});
  let extra=0;
  Object.keys(groups).forEach(gname=>{
    const names=groups[gname].filter(Boolean);
    const pl=rolePlaqueMesh(gname,names);
    const off=OFFICES.filter(o=>o.id===STAFF_MAP[gname])[0];
    if(off){
      const W=13,D=11;
      const dir=Math.abs(off.z)>=Math.abs(off.x)?(off.z>0?"-z":"+z"):(off.x>0?"-x":"+x");
      let x,z,ry;
      if(dir==="+z"){x=off.x+3.1;z=off.z+D/2+0.24;ry=0}
      else if(dir==="-z"){x=off.x-3.1;z=off.z-D/2-0.24;ry=Math.PI}
      else if(dir==="+x"){x=off.x+W/2+0.24;z=off.z-3.1;ry=Math.PI/2}
      else{x=off.x-W/2-0.24;z=off.z+3.1;ry=-Math.PI/2}
      pl.position.set(x,PLATEAU+3.55,z);pl.rotation.y=ry;scene.add(pl);staffMeshes.push(pl);
      return;
    }
    const sp=staffSpot(extra++);
    if(!sp)return;
    const b=new THREE.Group();
    const BW=8,BD=6.4,BH=4.6;
    boxAt(BW,BH,BD,0xe3d3b6,0,BH/2,0,b);
    boxAt(BW+0.7,0.45,BD+0.7,0x8a5a3a,0,BH+0.22,0,b);
    boxAt(1.5,2.4,0.16,0x4a3a2a,0,1.2,BD/2+0.02,b);
    boxAt(1.9,0.16,0.7,0xb9b0a0,0,0.08,BD/2+0.36,b);
    [-2.7,2.7].forEach(wx=>{
      boxAt(1.0,0.85,0.12,0x9fd6ef,wx,BH-1.35,BD/2+0.03,b);
      boxAt(1.0,0.85,0.12,0x9fd6ef,wx,1.75,BD/2+0.03,b);
    });
    [-1.4,1.4].forEach(wz=>{boxAt(0.12,0.85,1.0,0x9fd6ef,BW/2+0.03,1.75,wz,b)});
    boxAt(BW+0.3,0.24,0.16,0x8a5a3a,0,BH-1.35,BD/2+0.06,b);
    b.position.set(sp.x,sp.h,sp.z);
    b.rotation.y=Math.atan2(-sp.x,-sp.z);
    pl.position.set(0,BH-0.55,BD/2+0.18);pl.rotation.y=0;b.add(pl);
    scene.add(b);staffMeshes.push(b);
    const ca=Math.abs(Math.cos(b.rotation.y)),sa=Math.abs(Math.sin(b.rotation.y));
    colliders.push({x1:sp.x-(BW*ca+BD*sa)/2,x2:sp.x+(BW*ca+BD*sa)/2,
                    z1:sp.z-(BW*sa+BD*ca)/2,z2:sp.z+(BW*sa+BD*ca)/2,dist:true});
  });
  if(typeof assignCounterPeople==="function")assignCounterPeople();
}

;

/* ---------- الأعضاء + تسجيل الدخول ---------- */
function normUser(u){return String(u||"").trim().toLowerCase()}
/* مرحلة القيادة العامة: "قيادة عامة" أو "قيادة العام" أو "القيادة العامة" */
function isLeadStage(g){
  const s=String(g||"").replace(/\u0640/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();
  return /قياد/.test(s)&&/عام/.test(s);
}
function allUsers(){
  if(Array.isArray(STATE.users)&&STATE.users.length)return STATE.users;
  return BAKED_USERS;
}
function myUser(){
  const k=normUser(STATE.user);
  if(!k)return null;
  const list=allUsers();
  for(let i=0;i<list.length;i++)if(normUser(list[i].u)===k)return list[i];
  return null;
}
function applyUsers(rows){
  const names=STAGE_DISTRICTS.map(d=>d.n);
  const members=[],staff=[];
  let si=0;
  (rows||[]).forEach(u=>{
    if(!u||typeof u!=="object")return;
    const nm=String(u.full||u.n||"").trim();if(!nm)return;
    if(String(u.st||"ok")!=="ok")return;              /* بانتظار الاعتماد أو مرفوض: مش في العالم */
    let g=String(u.g||"").trim(),t=String(u.t||"mem");
    if(g==="شبات")g="شابات";
    const r=String(u.r||""),ph=String(u.ph||""),un=String(u.u||"");
    const lead=isLeadStage(g);
    const tt=(lead&&["owner","adm","sec","fin","med"].indexOf(t)<0)?"owner":t;
    if(lead){
      staff.push({n:nm,g:g,r:r,t:tt,ph:ph,u:un});
      members.push({n:nm,g:g,hs:names[si%names.length],own:false,t:tt,lead:true,r:r,ph:ph,u:un});si++;
      return;
    }
    if(names.indexOf(g)>=0){members.push({n:nm,g:g,hs:g,own:false,t:t,r:r,ph:ph,u:un});return}
    if(g==="أولياء الأمور"||t==="par"){members.push({n:nm,g:g,hs:names[si++%names.length],own:false,t:t,r:r,ph:ph,u:un});return;}
    staff.push({n:nm,g:g,r:r,t:t,ph:ph,u:un});
    if(t){
      members.push({n:nm,g:g,hs:names[si%names.length],own:false,t:t,r:r,ph:ph,u:un});si++;
    }
  });
  STATE.members=members;STATE.staff=staff;
  markOwn();
}
function markOwn(){
  const me=normUser(STATE.user);
  (STATE.members||[]).forEach(m=>{m.own=!!me&&normUser(m.u)===me});
}
/* ---------- المحفظة: كل حساب ليه فلوسه ---------- */
let LEGACY=null;
function walletNew(){return {coins:5200,owned:[],builds:{},inv:{},job:null,car:null}}
function saveWallet(){
  if(!STATE.accounts)STATE.accounts={};
  STATE.accounts[normUser(STATE.user)]={coins:STATE.coins,owned:STATE.owned,builds:STATE.builds,inv:STATE.inv,job:STATE.job,car:STATE.car};
}
function loadWallet(k){
  if(!STATE.accounts)STATE.accounts={};
  if(!STATE.accounts[k]&&LEGACY){STATE.accounts[k]=LEGACY;LEGACY=null}
  const w=STATE.accounts[k]||walletNew();
  STATE.coins=typeof w.coins==="number"?w.coins:5200;
  STATE.owned=Array.isArray(w.owned)?w.owned:[];
  STATE.builds=w.builds||{};
  STATE.inv=w.inv||{};
  STATE.job=w.job||null;
  STATE.car=w.car||null;
}
/* ---------- شاشة الدخول ---------- */
function loginMsg(t,cls){const m=document.getElementById("lmsg");if(!m)return;m.textContent=t||"";m.className="msg "+(cls||"")}
function showLogin(){
  const el=document.getElementById("login");if(!el)return;
  el.classList.remove("off");loginMsg("");
  const p=document.getElementById("lp");if(p)p.value="";
  const u=document.getElementById("lu");if(u&&!u.value)u.value="";
}
function hideLogin(){const el=document.getElementById("login");if(el)el.classList.add("off");if(typeof enterWorldAudio==="function")enterWorldAudio()}
/* الصوت مبيبدأش غير بعد الدخول للعالم */
function enterWorldAudioHook(){if(typeof enterWorldAudio==="function")enterWorldAudio()}
function doLogin(){
  const un=normUser(document.getElementById("lu").value);
  const pw=String(document.getElementById("lp").value||"");
  if(!un){loginMsg("اكتب اسم المستخدم","err");return}
  const list=allUsers();
  let row=null;
  for(let i=0;i<list.length;i++)if(normUser(list[i].u)===un||(list[i].em&&normUser(list[i].em)===un)){row=list[i];break}
  if(!row||String(row.pw||"1234")!==pw){loginMsg("اسم المستخدم أو كلمة المرور غلط","err");return}
  if(row.st==="pend"){loginMsg("حسابك بانتظار اعتماد الإدارة","warn");return}
  if(row.st==="rej"){loginMsg("حسابك مرفوض — كلّم الإدارة","err");return}
  if(row.st==="ban"){
    const left=Number(row.banTo||0)-Date.now();
    if(left>0){loginMsg("حسابك محظور — باقي "+((typeof banLeftText==="function")?banLeftText(left):Math.ceil(left/60000)+" دقيقة"),"err");return}
    row.st="ok";row.banTo=0;saveState();
  }
  signIn(row.u);
}
function afterIdentityChange(){
  applyUsers(allUsers());
  markOwn();
  if(typeof initCars==="function")initCars();
  if(typeof buildDistricts==="function")buildDistricts();
  if(typeof buildStaff==="function")buildStaff();
  if(typeof refreshPlazaNames==="function")refreshPlazaNames();
  if(typeof applyCar==="function")applyCar("house");
  if(typeof setBal==="function")setBal();
  saveState();
}
function signIn(un){
  saveWallet();
  STATE.user=un;STATE.role="";
  loadWallet(normUser(un));
  if(typeof applySexLook==="function")applySexLook();
  hideLogin();
  afterIdentityChange();
  const u=myUser();
  if(typeof toast==="function")toast("أهلاً "+(u?u.full:"")+" — "+roleName(myRole()));
  if(typeof hasLook==="function"&&!hasLook()&&typeof openCustom==="function")openCustom();
}
function loginAsGuest(){
  saveWallet();
  STATE.user="";STATE.role="";
  loadWallet("");
  hideLogin();
  afterIdentityChange();
  if(typeof toast==="function")toast("انت داخل كزائر — بتتفرج وتتمشى بس");
}
function logout(){
  saveWallet();
  STATE.user="";STATE.role="";
  if(typeof buildDistricts==="function"){markOwn();buildDistricts();buildStaff();refreshPlazaNames()}
  showLogin();
}
function initPeople(){
  if(!Array.isArray(STATE.users)||!STATE.users.length)STATE.users=BAKED_USERS.slice();
  if(typeof clearExpiredBans==="function")clearExpiredBans();
  applyUsers(STATE.users);
  if(typeof initCars==="function")initCars();
  if(!STATE.accounts||!Object.keys(STATE.accounts).length){
    LEGACY={coins:STATE.coins,owned:STATE.owned,builds:STATE.builds,inv:STATE.inv,job:STATE.job,car:STATE.car};
    STATE.accounts={};
  }
}
function initLogin(){
  const go=document.getElementById("lgo"),gh=document.getElementById("lguest");
  const lp=document.getElementById("lp");
  if(go)go.addEventListener("click",doLogin);
  if(gh)gh.addEventListener("click",loginAsGuest);
  if(lp)lp.addEventListener("keydown",e=>{if(e.key==="Enter")doLogin()});
  showLogin();
}

;

/* ---------- دعوة لبيتك ---------- */
function openInvitePanel(){
  const box=$("#panelBox"),me=normUser(STATE.user);
  if(!me){
    box.innerHTML="<h2>لازم تدخل بحسابك</h2><p>الدعوات بتيجي من صاحب البيت لحساب مسجل.</p><button class='pri' id='ivClose'>اقفل</button>";
    $("#panel").classList.add("on");$("#ivClose").onclick=()=>$("#panel").classList.remove("on");return;
  }
  STATE.invites=STATE.invites||{};
  const inv=STATE.invites[me]=STATE.invites[me]||[];
  const draw=()=>{
    const list=(STATE.members||[]).filter(m=>m&&m.u&&normUser(m.u)!==me);
    let h=`<h2>ادعُ حد لبيتك</h2><p>اللي بتدعوه يقدر يدخل بيتك من الباب. الدعوة بتفضل لحد ما تشيلها.</p>`;
    h+=list.length?list.map((m,i)=>{
      const on=inv.indexOf(normUser(m.u))>=0;
      return `<button data-iv="${i}" ${on?'style="background:#1d4a2f;border-color:#5cb85c66"':''}>${on?"مدعو ✓ — اضغط تشيل الدعوة: ":"ادعُ "}${esc(m.n)} <span style="opacity:.65;font-size:.74em">(${esc(m.g||"")})</span></button>`;
    }).join(""):`<p>مفيش أعضاء مسجلين تدعوهم — استورد ملف الأعضاء الأول.</p>`;
    h+=`<button id="ivClose">اقفل</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-iv]").forEach(b=>b.onclick=()=>{
      const m=list[+b.dataset.iv],k=normUser(m.u),at=inv.indexOf(k);
      if(at>=0){inv.splice(at,1);toast("اتشالت دعوة "+shortName(m.n))}
      else{inv.push(k);toast("اتدعت "+shortName(m.n)+" لبيتك — يقدر يدخل من الباب")}
      saveState();draw();
    });
    $("#ivClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}

;

/* ---------- شكل الشخصية ---------- */
const LOOK_SKINS=[0xf3d0b0,0xe6b78c,0xd19a6a,0xb37b4d,0x8e5a35,0x6d4327];
const LOOK_HAIRS=[0x14100c,0x241a12,0x3d2a1a,0x5c3f22,0x8a6a3f,0x6b6b6b];
const LOOK_TOPS=[0x2f6b8f,0x8f3a4a,0x2f7a55,0x6b4a8f,0xd4a24a,0xdcdcdf,0x33406b,0xb45a3a];
const LOOK_BOTS=[0x28313d,0x3a4a5c,0x5c4a34,0x6b2f3a,0x2f4a3a,0xd8d8da];
const LOOK_SCARVES=[0x2f6b8f,0x8f3a4a,0x6b4a8f,0x2a1f18,0xd4a24a,0xe8e8ea,0x2f7a55,0x8a8f9a];
function lookKey(){return (typeof normUser==="function"&&normUser(STATE.user))||"__guest"}
function defaultLook(){
  const u=(typeof myUser==="function")?myUser():null;
  return {sex:"m",skin:1,hair:1,hs:"short",body:"norm",top:0,bot:0,scarf:0,style:"khimar",acc:"none",name:u?shortName(u.full):"زائر"};
}
function myLook(){
  STATE.looks=STATE.looks||{};
  const k=lookKey();
  if(!STATE.looks[k])STATE.looks[k]=defaultLook();
  const L=STATE.looks[k],d=defaultLook();
  for(const q in d)if(L[q]===undefined)L[q]=d[q];
  return L;
}
function hasLook(){return !!(STATE.looks&&STATE.looks[lookKey()])}
/* ---------- تركيب الشخصية ---------- */
function buildAvatar(L){
  L=L||defaultLook();
  const g=new THREE.Group();
  const skinC=LOOK_SKINS[L.skin|0]||LOOK_SKINS[1];
  const hairC=LOOK_HAIRS[L.hair|0]||LOOK_HAIRS[1];
  const topC=LOOK_TOPS[L.top|0]||LOOK_TOPS[0];
  const botC=LOOK_BOTS[L.bot|0]||LOOK_BOTS[0];
  const scC=LOOK_SCARVES[L.scarf|0]||LOOK_SCARVES[0];
  const fem=L.sex==="f";
  const sx=L.body==="slim"?0.86:(L.body==="wide"?1.16:1);
  const skin=mat(skinC),top=mat(topC),bot=mat(botC),fab=mat(scC);
  const hips=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.32,0.5,10),fem?top:bot);
  hips.position.y=0.5;hips.scale.set(sx,1,sx);g.add(hips);
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.40,0.95,10),top);
  torso.position.y=1.05;torso.scale.set(sx,1,sx);g.add(torso);
  const armX=0.44*sx;
  const armL=new THREE.Mesh(new THREE.CylinderGeometry(0.10,0.09,0.70,8),top);
  armL.position.set(-armX,1.15,0);g.add(armL);
  const armR=armL.clone();armR.position.x=armX;g.add(armR);
  [-1,1].forEach(s=>{const hd=new THREE.Mesh(new THREE.SphereGeometry(0.085,8,6),skin);hd.position.set(s*armX,0.79,0);g.add(hd)});
  const legL=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.12,0.75,8),bot);legL.position.set(-0.16,0.32,0);g.add(legL);
  const legR=legL.clone();legR.position.x=0.16;g.add(legR);
  [-0.16,0.16].forEach(s=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.1,0.3),mat(0x1b1b1f));sh.position.set(s,0.05,0.04);g.add(sh)});
  headOn(g,{r:0.205,y:1.75,z:0.02,skin:skinC,hair:false});
  if(fem){
    /* خمار / طرحة: غطا الراس مفتوح من وشّه + سدلة على الكتفين */
    const hood=new THREE.Mesh(new THREE.SphereGeometry(0.228,16,12,0.68*Math.PI,1.64*Math.PI,0,0.58*Math.PI),fab);
    hood.position.set(0,1.745,-0.012);hood.scale.set(1.04,1.06,0.99);g.add(hood);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(0.216,14,10,0,Math.PI*2,0,0.30*Math.PI),fab);
    crown.position.set(0,1.757,0.005);crown.scale.set(1.02,1.04,1.02);g.add(crown);
    const drape=new THREE.Mesh(new THREE.CylinderGeometry(0.21,L.style==="wrap"?0.44:0.52,L.style==="wrap"?0.44:0.62,12),fab);
    drape.position.set(0,L.style==="wrap"?1.41:1.33,-0.015);drape.scale.set(sx,1,sx);g.add(drape);
    if(L.style==="wrap"){
      const tail=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.78,0.07),fab);
      tail.position.set(0.02,1.16,-0.27);g.add(tail);
    }
    /* جلابية طويلة محتشمة لتحت الركبة */
    const dress=new THREE.Mesh(new THREE.CylinderGeometry(0.40,0.56,1.02,12),top);
    dress.position.set(0,0.60,0);dress.scale.set(sx,1,sx);g.add(dress);
  }else{
    const hair=new THREE.Mesh(new THREE.SphereGeometry(0.212,14,10,0,Math.PI*2,0,0.44*Math.PI),mat(hairC));
    hair.position.set(0,1.762,-0.035);hair.scale.set(1.02,1.04,0.97);g.add(hair);
    if(L.hs==="long"){
      const back=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.44,0.10),mat(hairC));
      back.position.set(0,1.60,-0.17);g.add(back);
    }
  }
  if(L.acc==="cap"&&!fem){
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.215,0.14,12),mat(0x1f2a38));
    cap.position.set(0,1.94,0.01);g.add(cap);
    const brim=new THREE.Mesh(new THREE.BoxGeometry(0.30,0.05,0.20),mat(0x1f2a38));
    brim.position.set(0,1.90,0.20);g.add(brim);
  }
  if(L.acc==="bag"){
    const bag=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.28,0.12),mat(0x6b4a2a));
    bag.position.set(0.40*sx,0.72,0.10);g.add(bag);
    const strap=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.62,0.05),mat(0x4a3320));
    strap.position.set(0.40*sx,1.06,0.08);strap.rotation.z=0.16;g.add(strap);
  }
  if(L.acc==="chain"&&fem){
    const ch=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.022,6,14),mat(0xe0b45c));
    ch.rotation.x=Math.PI/2;ch.position.set(0,1.58,0.06);g.add(ch);
    const pend=new THREE.Mesh(new THREE.SphereGeometry(0.045,8,6),mat(0xe0b45c));
    pend.position.set(0,1.50,0.16);g.add(pend);
  }
  const sh=new THREE.Mesh(new THREE.CircleGeometry(0.52,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));
  sh.rotation.x=-Math.PI/2;sh.position.y=0.03;g.add(sh);
  return {group:g,parts:{legL,legR,armL,armR}};
}
function refreshPlayerLook(){
  if(typeof player==="undefined"||!player||!player.group)return;
  const old=player.group;
  const A=buildAvatar(myLook());
  A.group.position.copy(old.position);
  A.group.rotation.y=old.rotation.y;
  A.group.visible=old.visible;
  scene.remove(old);scene.add(A.group);
  player.group=A.group;player.parts=A.parts;
  const L=myLook();
  const nm=String(L.name||"").trim();
  if(nm){
    const tag=labelSprite(nm,"#eaf2ff","#16263ce0",2.35);
    tag.position.set(0,2.26,0);A.group.add(tag);player.tag=tag;
  }
}
/* ---------- شاشة التخصيص ---------- */
let CUSTOM_ON=false,PV=null,CUR=null;
function pvInit(){
  if(PV)return PV;
  const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1220);
  const cam=new THREE.PerspectiveCamera(30,1,0.1,40);
  cam.position.set(0,1.02,3.15);cam.lookAt(0,0.95,0);
  sc.add(new THREE.HemisphereLight(0xffffff,0x2a3a4a,1.2));
  const d1=new THREE.DirectionalLight(0xfff2dc,1.55);d1.position.set(1.8,3.4,2.6);sc.add(d1);
  const d2=new THREE.DirectionalLight(0x9fc0ff,0.55);d2.position.set(-2.2,1.4,-2.4);sc.add(d2);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.0,26),new THREE.MeshBasicMaterial({color:0x18263d}));
  disc.rotation.x=-Math.PI/2;disc.position.y=0.005;sc.add(disc);
  PV={scene:sc,cam:cam,group:null,spin:0};return PV;
}
function pvSet(){
  const P=pvInit();
  if(P.group){P.scene.remove(P.group)}
  const A=buildAvatar(CUR);
  P.group=A.group;P.scene.add(A.group);
}
function renderCustomPreview(){
  const sheet=document.getElementById("cSheet");
  if(!sheet||!PV||!PV.group)return;
  const top=Math.round(sheet.getBoundingClientRect().top);
  const w=Math.round(innerWidth),h=top;
  if(w<20||h<40)return;
  if(Math.abs(PV.cam.aspect-w/h)>0.001){PV.cam.aspect=w/h;PV.cam.updateProjectionMatrix()}
  PV.spin+=0.011;PV.group.rotation.y=Math.sin(PV.spin)*0.42;
  renderer.setScissorTest(true);
  renderer.setViewport(0,innerHeight-h,w,h);renderer.setScissor(0,innerHeight-h,w,h);
  renderer.render(PV.scene,PV.cam);
  renderer.setScissorTest(false);
  renderer.setViewport(0,0,innerWidth,innerHeight);
}
const LOOK_ROWS=[
  {k:"sex",lb:"الشكل",opts:[["m","شاب"],["f","بنت"]]},
  {k:"skin",lb:"لون البشرة",sw:"skin"},
  {k:"body",lb:"شكل الجسم",opts:[["slim","نحيف"],["norm","عادي"],["wide","عريض"]]},
  {k:"top",lb:"لون الهدوم",sw:"top"},
  {k:"bot",lb:"لون البنطلون",sw:"bot",only:"m"},
  {k:"hair",lb:"لون الشعر",sw:"hair",only:"m"},
  {k:"hs",lb:"التسريحة",opts:[["short","قصير"],["long","طويل"]],only:"m"},
  {k:"scarf",lb:"لون الحجاب",sw:"scarf",only:"f"},
  {k:"style",lb:"نوع الحجاب",opts:[["khimar","خمار"],["wrap","طرحة"]],only:"f"},
  {k:"accs",lb:"أكسسوارات (تقدر تلبس أكتر من واحد)",multi:true,
   opts:[["glasses","نظارة"],["cap","كاب"],["bag","شنطة"],["chain","سلسلة"],["watch","ساعة"]]}
];
function accOpts(fem){return fem?[["none","بدون"],["chain","سلسلة"],["bag","شنطة"]]:[["none","بدون"],["cap","كاب"],["bag","شنطة"]]}
function drawCustom(){
  const sheet=document.getElementById("cSheet");
  if(!sheet)return;
  const sc=sheet.scrollTop;
  const fem=CUR.sex==="f";
  let h=`<div class="cbody"><h2>شكل شخصيتك</h2>
  <div class="csub">${fem?"بنت — الحجاب والخمار واللبس المحتشم جاهزين، واختار اللون والطرحة والأكسسوار.":"شاب — اختار البشرة والشعر والهدوم وشكل الجسم."} الاختيار بيتحفظ على حسابك ويظهر في العالم.</div>`;
  LOOK_ROWS.forEach(row=>{
    if(row.only==="m"&&fem)return;
    if(row.only==="f"&&!fem)return;
    h+=`<div class="crow"><div class="lb">${row.lb}</div><div class="chips">`;
    if(row.sw){
      const pal=row.sw==="skin"?LOOK_SKINS:(row.sw==="hair"?LOOK_HAIRS:(row.sw==="top"?LOOK_TOPS:(row.sw==="bot"?LOOK_BOTS:LOOK_SCARVES)));
      pal.forEach((c,i)=>{h+=`<button class="sw${(CUR[row.k]|0)===i?" on":""}" data-k="${row.k}" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
    }else{
      row.opts.forEach(o=>{
        const on=row.multi?((typeof accList==="function"?accList(CUR):[]).indexOf(o[0])>=0):(String(CUR[row.k])===o[0]);
        h+=`<button class="chip${on?" on":""}" data-k="${row.k}" data-v="${o[0]}" ${row.multi?'data-multi="1"':''}>${o[1]}</button>`});
    }
    h+=`</div></div>`;
  });
  h+=`<div class="crow"><div class="lb">اسم الشخصية في العالم</div><input id="cuName" value="${esc(CUR.name||"")}" maxlength="22" placeholder="اسم الشخصية"></div></div>`;
  h+=`<button class="cgo" id="cDone">خلاص — ادخل العالم</button>`;
  sheet.innerHTML=h;
  sheet.scrollTop=sc;
  sheet.querySelectorAll("button[data-k]").forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.k,v=b.dataset.v;
      if(b.dataset.multi){
        if(typeof accList==="function")CUR.accs=accList(CUR);
        CUR.accs=CUR.accs||[];
        const i=CUR.accs.indexOf(v);
        if(i>=0)CUR.accs.splice(i,1);else CUR.accs.push(v);
        drawCustom();pvSet();return;
      }
      CUR[k]=(k==="skin"||k==="hair"||k==="top"||k==="bot"||k==="scarf")?+v:v;
      if(k==="sex"&&v==="f"&&CUR.acc==="cap")CUR.acc="none";
      if(k==="sex"&&v==="f"&&CUR.scarf===CUR.top)CUR.scarf=(CUR.top+4)%LOOK_SCARVES.length;
      if(k==="sex"&&v==="m"&&CUR.acc==="chain")CUR.acc="none";
      drawCustom();pvSet();
    };
  });
  const nm=document.getElementById("cuName");
  if(nm)nm.oninput=()=>{CUR.name=nm.value};
  document.getElementById("cDone").onclick=()=>closeCustom(true);
}
function openCustom(){
  CUR=JSON.parse(JSON.stringify(myLook()));
  pvInit();pvSet();
  CUSTOM_ON=true;
  const ui=document.getElementById("ui");if(ui)ui.style.display="none";
  const el=document.getElementById("custom");
  el.classList.add("on");
  drawCustom();
  if(typeof toast==="function"&&hasLook())toast("بتعدّل شكل شخصيتك");
}
function closeCustom(save){
  CUSTOM_ON=false;
  const ui=document.getElementById("ui");if(ui)ui.style.display="";
  const el=document.getElementById("custom");
  if(el)el.classList.remove("on");
  if(save){
    STATE.looks=STATE.looks||{};
    STATE.looks[lookKey()]=CUR;
    saveState();
    refreshPlayerLook();
    toast("اتحفظ شكل الشخصية");
  }
}
/* ---------- عربيات الأعضاء ---------- */
const CAR_SEED={owner:"pick",super:"suv",sec:"mini",sec2:"mini",fin:"suv",media:"pick",media2:"mini"};
function memberName(k){
  const list=(typeof allUsers==="function")?allUsers():[];
  for(let i=0;i<list.length;i++)if(normUser(list[i].u)===k)return String(list[i].full||list[i].n||k);
  return k;
}
function initCars(){
  STATE.cars=STATE.cars||{};
  const list=(typeof allUsers==="function")?allUsers():[];
  list.forEach(u=>{
    const k=normUser(u&&u.u);if(!k||STATE.cars[k])return;
    const id=CAR_SEED[k];if(!id)return;
    const m=CAR_MODELS.filter(x=>x.id===id)[0]||CAR_MODELS[0];
    STATE.cars[k]={id:m.id,name:m.name,color:m.color};
  });
  /* العربية اللي اتشرت من المعرض بتتحول لعربية في العالم */
  const accs=STATE.accounts||{};
  Object.keys(accs).forEach(k=>{
    const a=accs[k];
    if(a&&a.car&&!STATE.cars[k])STATE.cars[k]={id:a.car.id,name:a.car.name,color:a.car.color};
  });
}
/* مصدر واحد لملكية العربية: العالم ولوحة التحكم بيقروا من هنا */
function carOfUser(u){
  const k=normUser((u&&typeof u==="object")?u.u:u);
  if(!k)return null;
  STATE.cars=STATE.cars||{};
  if(STATE.cars[k])return STATE.cars[k];
  const acc=(STATE.accounts||{})[k];
  if(acc&&acc.car)return acc.car;
  if(normUser(STATE.user)===k&&STATE.car)return STATE.car;
  return null;
}
function carColorOf(rec){return rec&&typeof rec.color==="number"?rec.color:0xc2453f}
function parkedCar(color,x,z,ry,parent){
  const g=new THREE.Group();parent.add(g);
  const y=groundH(x,z);
  g.position.set(x,y+0.02,z);g.rotation.y=ry;
  const bodyM=mat(color);
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.7,4.2),bodyM);body.position.y=0.82;g.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.78,0.66,2.1),mat(0x1e2a3a));cab.position.set(0,1.4,-0.2);g.add(cab);
  const glass=new THREE.MeshLambertMaterial({color:0x8fc4dd,transparent:true,opacity:.75});
  const ws=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.5,0.08),glass);ws.position.set(0,1.45,0.95);ws.rotation.x=-0.32;g.add(ws);
  [[-0.98,1.4],[0.98,1.4],[-0.98,-1.4],[0.98,-1.4]].forEach(([dx,dz])=>{
    const w=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.3,10),mat(0x1a1a1a));
    w.rotation.z=Math.PI/2;w.position.set(dx,0.42,dz);g.add(w)});
  [[-0.66,2.12],[0.66,2.12]].forEach(([dx,dz])=>{
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.18,0.1),mat(0xfff2c0));l.position.set(dx,0.92,dz);g.add(l)});
  const shd=new THREE.Mesh(new THREE.CircleGeometry(1.55,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.2,depthWrite:false}));
  shd.rotation.x=-Math.PI/2;shd.position.y=0.04;shd.scale.set(1.15,1.7,1);g.add(shd);
  return g;
}
function myHouseDoor(){
  const me=normUser(STATE.user);if(!me)return null;
  for(let i=0;i<houseDoors.length;i++)if(houseDoors[i].u&&normUser(houseDoors[i].u)===me)return houseDoors[i];
  return null;
}
let memberCarsGroup=null;
function buildMemberCars(){
  if(memberCarsGroup){scene.remove(memberCarsGroup);memberCarsGroup=null}
  const g=new THREE.Group();scene.add(g);memberCarsGroup=g;
  const me=normUser(STATE.user);
  let slot=0;
  const owners=(typeof allUsers==="function"?allUsers():[]).map(u=>normUser(u&&u.u)).filter(k=>k&&k!==me);
  Object.keys(STATE.cars||{}).forEach(k=>{if(owners.indexOf(k)<0&&k!==me)owners.push(k)});
  owners.forEach(k=>{
    const rec=carOfUser(k);
    if(!rec)return;
    const hd=(function(){for(let i=0;i<houseDoors.length;i++)if(houseDoors[i].u&&normUser(houseDoors[i].u)===k)return houseDoors[i];return null})();
    let x,z,ry;
    if(hd){x=hd.x+Math.sin(hd.ry)*3.3;z=hd.z+Math.cos(hd.ry)*3.3;ry=hd.ry}
    else{x=9+slot*3.4;z=27.5;ry=Math.PI/2;slot++}
    const cg=parkedCar(carColorOf(rec),x,z,ry,g,rec.id);
    const tag=labelSprite("عربية "+shortName(memberName(k)),"#e6eefb","#1b2740e0",2.9);
    tag.position.set(0,2.5,0);cg.add(tag);
  });
}

;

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

;

/* ============ جولة 16.5: الجدران بتحجب الرؤية من برّه ============ */

var _doorMat=null;
function doorMat(){
  if(_doorMat)return _doorMat;
  const c=document.createElement("canvas");c.width=192;c.height=160;
  const g=c.getContext("2d");
  g.fillStyle="#6b4a33";g.fillRect(0,0,192,160);
  g.fillStyle="#7d5940";g.fillRect(6,6,180,148);
  g.strokeStyle="#4a3222";g.lineWidth=5;g.strokeRect(6,6,180,148);
  g.strokeStyle="#5a3f2c";g.lineWidth=3;
  [64,128].forEach(x=>{g.beginPath();g.moveTo(x,10);g.lineTo(x,150);g.stroke()});
  g.fillStyle="#3f2a1c";g.fillRect(0,150,192,10);
  g.beginPath();g.arc(168,84,7,0,Math.PI*2);g.fillStyle="#d8b45e";g.fill();
  g.strokeStyle="#8a6a2f";g.lineWidth=2;g.stroke();
  const t=new THREE.CanvasTexture(c);
  _doorMat=new THREE.MeshLambertMaterial({map:t});
  return _doorMat;
}

function updateDoorPanels(){
 for(const p of doorPanels){
  const o=OFFICES.find(o=>o.door===p.door);const allow=!o||officeAllowed(o);
  const close=Math.hypot(player.x-p.door.x,player.z-p.door.z)<3.35;
  const goal=allow&&close?-1.36:0;
  p.m.rotation.y+=(goal-p.m.rotation.y)*.18;
 }
    }
