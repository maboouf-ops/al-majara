/* ============ جولة 19أ: جسم ووش الشخصية بمؤشرات (سلايدرز) ============ */
const LOOK_EYES=[0x241a14,0x3b2a1a,0x4a6b3a,0x2f5a8a,0x6b6b6b,0x3a2a4a];
const LOOKP=[
  {k:"height",lb:"الطول",min:0.84,max:1.16,def:1.0},
  {k:"weight",lb:"الوزن والتخن",min:0.74,max:1.46,def:1.0},
  {k:"build",lb:"عرض الكتفين",min:0.84,max:1.30,def:1.0},
  {k:"face",lb:"شكل الوش — مدوّر ↔ طويل",min:0,max:1,def:0.45},
  {k:"eye",lb:"حجم العين",min:0.55,max:1.75,def:1.0},
  {k:"nose",lb:"الأنف",min:0.45,max:1.85,def:1.0},
  {k:"mouth",lb:"الفم",min:0.5,max:1.75,def:1.0},
  {k:"ears",lb:"حجم الودان",min:0.5,max:1.9,def:1.0}
];
const LOOK_HS=[["curly","مجعّد"],["short","قصير"],["long","طويل"],["buzz","حلاقة قصيرة"],["wavy","مموّج"]];
function lookP(k){for(let i=0;i<LOOKP.length;i++)if(LOOKP[i].k===k)return LOOKP[i];return null}
function lookDefP(){const o={};LOOKP.forEach(p=>o[p.k]=p.def);return o}
function defaultLook(){
  const u=(typeof myUser==="function")?myUser():null;
  const o={sex:"m",skin:1,hair:0,hs:"curly",body:"norm",top:AV_TEE_IDX,bot:0,scarf:0,style:"khimar",
    accs:["glasses"],acc:"none",eyeC:0,name:u?shortName(u.full):"زائر"};
  const d=lookDefP();for(const k in d)o[k]=d[k];
  return o;
}
function buildAvatar(L){
  L=L||defaultLook();
  const D=lookDefP();
  const fem=L.sex==="f";
  const H=+L.height||D.height, W=+L.weight||D.weight, B=+L.build||D.build;
  const F=(L.face==null)?D.face:+L.face;
  const EY=+L.eye||D.eye, NS=+L.nose||D.nose, MO=+L.mouth||D.mouth, EA=+L.ears||D.ears;
  const skinC=(typeof LOOK_SKINS!=="undefined"&&LOOK_SKINS[L.skin|0])||AV.skin;
  const hairC=(typeof LOOK_HAIRS!=="undefined"&&LOOK_HAIRS[L.hair|0])||AV.hair;
  const topC=(typeof LOOK_TOPS!=="undefined"&&LOOK_TOPS[L.top|0])||AV.tee;
  const botC=(typeof LOOK_BOTS!=="undefined"&&LOOK_BOTS[L.bot|0])||AV.jeans;
  const scC=(typeof LOOK_SCARVES!=="undefined"&&LOOK_SCARVES[L.scarf|0])||0x2a1f18;
  const eyeC=LOOK_EYES[L.eyeC|0]||LOOK_EYES[0];
  const skin=mat(skinC),tee=mat(topC),jeans=mat(botC),shoe=mat(AV.shoe),sole=mat(AV.sole),hairM=mat(hairC);
  const g=new THREE.Group();
  const bx=(w,h,d,m,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);g.add(q);return q};
  /* الرجلين والجزمة */
  const legW=0.152*Math.min(1.3,W), hipX=0.112*Math.max(0.85,Math.min(1.2,W));
  const legL=bx(legW,0.74,0.175,jeans,-hipX,0.44,0);
  const legR=bx(legW,0.74,0.175,jeans,hipX,0.44,0);
  [-1,1].forEach(s=>{
    const sh=bx(0.172,0.095,0.27,shoe,s*hipX,0.085,0.045);sh.userData.seatShoe=true;
    const sh2=bx(0.182,0.04,0.285,sole,s*hipX,0.022,0.045);sh2.userData.seatShoe=true;
  });
  /* الوسط والتيشيرت */
  bx(0.40*W,0.20,0.225*Math.min(1.25,W),jeans,0,0.86,0);
  bx(0.42*B,0.55,0.245*Math.min(1.3,W),tee,0,1.22,0);
  if(W>1.12){const belly=bx(0.40*W,0.30,0.10,tee,0,1.02,0.09);belly.scale.set(1,1,1)}
  /* الدراعات والكم */
  const armX=0.255*B, armW=0.095*Math.min(1.35,W);
  const armL=bx(armW,0.46,0.105,skin,-armX,1.10,0);
  const armR=bx(armW,0.46,0.105,skin,armX,1.10,0);
  bx(0.135,0.19,0.225,tee,-armX*0.97,1.42,0);
  bx(0.135,0.19,0.225,tee,armX*0.97,1.42,0);
  bx(0.10,0.11,0.11,skin,-armX,0.845,0);
  bx(0.10,0.11,0.11,skin,armX,0.845,0);
  /* الرقبة والراس */
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.062*B,0.07*B,0.10,8),skin);
  neck.position.set(0,1.53,0);g.add(neck);
  const fw=1+0.15*(1-F), fd=1+0.07*(1-F), fh=1+0.22*F;
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.185,18,14),skin);
  head.scale.set(fw,1.06*fh,0.96*fd);head.position.set(0,1.70,0);g.add(head);
  const hz=0.163*fd, hy=1.742;
  /* الودان */
  [-1,1].forEach(s=>{
    const ea=new THREE.Mesh(new THREE.SphereGeometry(0.042*EA,8,6),skin);
    ea.position.set(s*0.182*fw,1.706,hz*0.35);ea.scale.set(0.55,1.15,0.85);g.add(ea);
  });
  /* العين */
  const er=0.031*EY;
  [-1,1].forEach(s=>{
    const e=new THREE.Mesh(new THREE.SphereGeometry(er,10,8),mat(eyeC));
    e.position.set(s*0.070*fw,hy,hz);e.scale.set(1,1.08,0.72);g.add(e);
    const wh=new THREE.Mesh(new THREE.SphereGeometry(er*0.30,6,5),mat(0xf8f8fc));
    wh.position.set(s*0.070*fw+er*0.34,hy+er*0.42,hz+er*0.42);g.add(wh);
    const br=bx(0.062*EY,0.015,0.018,hairM,s*0.070*fw,hy+0.052,hz*1.01);
    br.rotation.z=s*0.06;
  });
  /* الأنف */
  const ns=0.046*NS;
  const nose=new THREE.Mesh(new THREE.BoxGeometry(ns,ns*1.15,ns*1.25),skin);
  nose.position.set(0,1.700,hz*1.03);g.add(nose);
  /* الفم */
  const mw=0.072*MO;
  bx(mw,0.017,0.022,mat(0x8a4a44),0,1.648,hz*0.99);
  /* الشعر */
  if(!fem){
    if(L.hs==="buzz"){
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.196,16,12,0,Math.PI*2,0,0.42*Math.PI),hairM);
      cap.position.set(0,1.716,-0.006);cap.scale.set(fw,1.02*fh,0.99*fd);g.add(cap);
    }else if(L.hs==="short"){
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.199,16,12,0,Math.PI*2,0,0.50*Math.PI),hairM);
      cap.position.set(0,1.712,-0.008);cap.scale.set(fw,1.05*fh,1.0*fd);g.add(cap);
      [-1,1].forEach(s=>{const sw=bx(0.045,0.11,0.12,hairM,s*0.183*fw,1.712,0.01);sw.rotation.z=s*0.12});
    }else if(L.hs==="long"){
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.201,16,12,0,Math.PI*2,0,0.52*Math.PI),hairM);
      cap.position.set(0,1.714,-0.01);cap.scale.set(fw,1.05*fh,1.0*fd);g.add(cap);
      const back=bx(0.30*fw,0.42,0.12,hairM,0,1.58,-0.15*fd);back.rotation.x=-0.04;
      [-1,1].forEach(s=>{const sw=bx(0.075,0.34,0.10,hairM,s*0.175*fw,1.60,0.02);sw.rotation.z=s*0.05});
    }else if(L.hs==="wavy"){
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.200,16,12,0,Math.PI*2,0,0.50*Math.PI),hairM);
      cap.position.set(0,1.716,-0.006);cap.scale.set(fw,1.05*fh,1.0*fd);g.add(cap);
      [-1,1].forEach(s=>{const sw=bx(0.085,0.15,0.11,hairM,s*0.168*fw,1.762,0.03);sw.rotation.z=s*0.35});
    }else{
      const curls=[[0,1.858,-0.01,0.132],[0.108,1.834,-0.02,0.102],[-0.108,1.834,-0.02,0.102],
                   [0.134,1.766,-0.05,0.088],[-0.134,1.766,-0.05,0.088],[0,1.836,-0.128,0.112],
                   [0.078,1.804,-0.138,0.088],[-0.078,1.804,-0.138,0.088],
                   [0.154,1.702,-0.02,0.072],[-0.154,1.702,-0.02,0.072]];
      curls.forEach(c=>{
        const m=new THREE.Mesh(new THREE.SphereGeometry(c[3],10,8),hairM);
        m.position.set(c[0]*fw,c[1],c[2]*fd);g.add(m);
      });
    }
  }else{
    /* خمار: غطا راس + سدلة على الكتفين */
    const fab=mat(scC);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(0.205,16,12,0,Math.PI*2,0,0.62*Math.PI),fab);
    cap.position.set(0,1.715,-0.005);cap.scale.set(1.05*fw,1.06*fh,1.03*fd);g.add(cap);
    const back=new THREE.Mesh(new THREE.SphereGeometry(0.20,14,12,0.35*Math.PI,1.3*Math.PI,0,0.9*Math.PI),fab);
    back.position.set(0,1.70,-0.02);back.scale.set(fw,1,fd);g.add(back);
    const drape=new THREE.Mesh(new THREE.CylinderGeometry(0.205*B,L.style==="wrap"?0.36:0.46,L.style==="wrap"?0.42:0.60,14),fab);
    drape.position.set(0,L.style==="wrap"?1.42:1.34,-0.01);drape.scale.set(1,1,1);g.add(drape);
    if(L.style==="wrap"){const tail=bx(0.28,0.72,0.07,fab,0.02,1.16,-0.26);tail.rotation.x=0.03}
    const dress=new THREE.Mesh(new THREE.CylinderGeometry(0.40*B,0.56*W,1.00,14),tee);
    dress.position.set(0,0.62,0);g.add(dress);
  }
  /* الأكسسوارات (أكتر من واحد مع بعض) */
  if(hasAcc(L,"glasses")){
    const fm=mat(AV.frame);
    [-1,1].forEach(s=>{
      const ring=new THREE.Mesh(new THREE.TorusGeometry(0.056*Math.max(0.85,EY*0.9),0.011,6,14),fm);
      ring.position.set(s*0.072*fw,hy,hz+0.012);g.add(ring);
    });
    bx(0.052,0.014,0.02,fm,0,hy,hz+0.014);
    bx(0.09,0.012,0.016,fm,-0.132*fw,hy,hz-0.005);
    bx(0.09,0.012,0.016,fm,0.132*fw,hy,hz-0.005);
  }
  if(hasAcc(L,"cap")&&!fem){
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.215,0.13,12),mat(0x1f2a38));
    cap.position.set(0,1.928,0.01);cap.scale.set(fw,1,fd);g.add(cap);
    bx(0.30,0.05,0.20,mat(0x1f2a38),0,1.888,0.20*fd);
  }
  if(hasAcc(L,"bag")){
    bx(0.24,0.28,0.12,mat(0x6b4a2a),0.40*B,0.74,0.10);
    const strap=bx(0.05,0.62,0.05,mat(0x4a3320),0.40*B,1.08,0.08);strap.rotation.z=0.16;
  }
  if(hasAcc(L,"chain")){
    const ch=new THREE.Mesh(new THREE.TorusGeometry(0.125,0.021,6,14),mat(0xe0b45c));
    ch.rotation.x=Math.PI/2;ch.position.set(0,1.52,0.055);g.add(ch);
    const pend=new THREE.Mesh(new THREE.SphereGeometry(0.042,8,6),mat(0xe0b45c));
    pend.position.set(0,1.45,0.15);g.add(pend);
  }
  if(hasAcc(L,"watch")){
    const w=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.014,6,12),mat(0x2b2f38));
    w.rotation.x=Math.PI/2;w.position.set(-armX,0.90,0);g.add(w);
    bx(0.05,0.05,0.03,mat(0xe0b45c),-armX,0.90,0.05);
  }
  /* ظل */
  const sh=new THREE.Mesh(new THREE.CircleGeometry(0.5,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));
  sh.rotation.x=-Math.PI/2;sh.position.y=0.02;g.add(sh);
  g.scale.set(1,H,1);
  return {group:g,parts:{legL,legR,armL,armR},h:H};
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
    tag.position.set(0,2.32*(A.h||1),0);A.group.add(tag);player.tag=tag;
  }
  if(typeof attachCarry==="function")attachCarry();
}
/* ---------- شاشة التخصيص بالمؤشرات ---------- */
function drawCustom(){
  const sheet=document.getElementById("cSheet");
  if(!sheet)return;
  const sc=sheet.scrollTop;
  const fem=CUR.sex==="f";
  const D=lookDefP();
  let h=`<div class="cbody"><h2>شكل شخصيتك</h2>
  <div class="csub">حرّك المؤشرات لحد ما الجسم والوش يطلعوا زي ما تحب — بيتحفظ على حسابك ويظهر في العالم.</div>`;
  /* النوع */
  h+=`<div class="crow"><div class="lb">الشكل</div><div class="chips">
    <button class="chip${fem?"":" on"}" data-k="sex" data-v="m">شاب</button>
    <button class="chip${fem?" on":""}" data-k="sex" data-v="f">بنت (خمار)</button></div></div>`;
  /* لون البشرة */
  h+=`<div class="crow"><div class="lb">لون البشرة</div><div class="chips">`;
  LOOK_SKINS.forEach((c,i)=>{h+=`<button class="sw${(CUR.skin|0)===i?" on":""}" data-k="skin" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
  h+=`</div></div>`;
  /* المؤشرات */
  LOOKP.forEach(p=>{
    const v=(CUR[p.k]==null)?p.def:+CUR[p.k];
    const pct=Math.round((v-p.min)/(p.max-p.min)*100);
    h+=`<div class="crow"><div class="lb">${p.lb} <span class="pv" id="pv_${p.k}">${pct}%</span></div>
      <input class="sld" type="range" min="${p.min}" max="${p.max}" step="0.01" value="${v}" data-p="${p.k}"></div>`;
  });
  /* لون العين */
  h+=`<div class="crow"><div class="lb">لون العين</div><div class="chips">`;
  LOOK_EYES.forEach((c,i)=>{h+=`<button class="sw${(CUR.eyeC|0)===i?" on":""}" data-k="eyeC" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
  h+=`</div></div>`;
  /* التسريحة */
  if(!fem){
    h+=`<div class="crow"><div class="lb">التسريحة</div><div class="chips">`;
    LOOK_HS.forEach(o=>{h+=`<button class="chip${String(CUR.hs)===o[0]?" on":""}" data-k="hs" data-v="${o[0]}">${o[1]}</button>`});
    h+=`</div></div>`;
    h+=`<div class="crow"><div class="lb">لون الشعر</div><div class="chips">`;
    LOOK_HAIRS.forEach((c,i)=>{h+=`<button class="sw${(CUR.hair|0)===i?" on":""}" data-k="hair" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
    h+=`</div></div>`;
  }else{
    h+=`<div class="crow"><div class="lb">نوع الحجاب</div><div class="chips">
      <button class="chip${CUR.style==="khimar"?" on":""}" data-k="style" data-v="khimar">خمار</button>
      <button class="chip${CUR.style==="wrap"?" on":""}" data-k="style" data-v="wrap">طرحة</button></div></div>`;
    h+=`<div class="crow"><div class="lb">لون الحجاب</div><div class="chips">`;
    LOOK_SCARVES.forEach((c,i)=>{h+=`<button class="sw${(CUR.scarf|0)===i?" on":""}" data-k="scarf" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
    h+=`</div></div>`;
  }
  /* الهدوم */
  h+=`<div class="crow"><div class="lb">لون الهدوم</div><div class="chips">`;
  LOOK_TOPS.forEach((c,i)=>{h+=`<button class="sw${(CUR.top|0)===i?" on":""}" data-k="top" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
  h+=`</div></div>`;
  if(!fem){
    h+=`<div class="crow"><div class="lb">لون البنطلون</div><div class="chips">`;
    LOOK_BOTS.forEach((c,i)=>{h+=`<button class="sw${(CUR.bot|0)===i?" on":""}" data-k="bot" data-v="${i}" style="background:#${c.toString(16).padStart(6,"0")}"></button>`});
    h+=`</div></div>`;
  }
  /* الأكسسوارات */
  h+=`<div class="crow"><div class="lb">أكسسوارات — تقدر تلبس أكتر من واحد</div><div class="chips">`;
  [["glasses","نظارة"],["cap","كاب"],["bag","شنطة"],["chain","سلسلة"],["watch","ساعة"]].forEach(o=>{
    const on=(typeof accList==="function"?accList(CUR):[]).indexOf(o[0])>=0;
    h+=`<button class="chip${on?" on":""}" data-k="accs" data-v="${o[0]}" data-multi="1">${o[1]}</button>`;
  });
  h+=`</div></div>`;
  h+=`<div class="crow"><div class="lb">اسم الشخصية في العالم</div><input id="cuName" value="${esc(CUR.name||"")}" maxlength="22" placeholder="اسم الشخصية"></div></div>`;
  h+=`<button class="cgo" id="cDone">خلاص — ادخل العالم</button>`;
  sheet.innerHTML=h;
  sheet.scrollTop=sc;
  sheet.querySelectorAll("input.sld").forEach(inp=>{
    inp.oninput=()=>{
      const k=inp.dataset.p;
      CUR[k]=parseFloat(inp.value);
      const p=lookP(k),lab=document.getElementById("pv_"+k);
      if(p&&lab)lab.textContent=Math.round((CUR[k]-p.min)/(p.max-p.min)*100)+"%";
      pvSet();
    };
    inp.onchange=()=>{pvSet()};
  });
  sheet.querySelectorAll("button[data-k]").forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.k,v=b.dataset.v;
      if(b.dataset.multi){
        CUR.accs=accList(CUR);
        const i=CUR.accs.indexOf(v);
        if(i>=0)CUR.accs.splice(i,1);else CUR.accs.push(v);
        drawCustom();pvSet();return;
      }
      if(k==="sex"){
        CUR.sex=v;
        if(v==="f"){CUR.accs=accList(CUR).filter(a=>a!=="cap")}
      }else if(k==="skin"||k==="hair"||k==="top"||k==="bot"||k==="scarf"||k==="eyeC"){
        CUR[k]=+v;
      }else CUR[k]=v;
      drawCustom();pvSet();
    };
  });
  const nm=document.getElementById("cuName");
  if(nm)nm.oninput=()=>{CUR.name=nm.value};
  document.getElementById("cDone").onclick=()=>closeCustom(true);
}

/* كاميرا المعاينة: تبيّن الجسم كله من الراس للجزمة */
function pvInit(){
  if(PV)return PV;
  const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1220);
  const cam=new THREE.PerspectiveCamera(30,1,0.1,40);
  cam.position.set(0,1.06,4.75);cam.lookAt(0,1.04,0);
  sc.add(new THREE.HemisphereLight(0xffffff,0x2a3a4a,1.2));
  const d1=new THREE.DirectionalLight(0xfff2dc,1.55);d1.position.set(1.8,3.4,2.6);sc.add(d1);
  const d2=new THREE.DirectionalLight(0x9fc0ff,0.55);d2.position.set(-2.2,1.4,-2.4);sc.add(d2);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.0,26),new THREE.MeshBasicMaterial({color:0x18263d}));
  disc.rotation.x=-Math.PI/2;disc.position.y=0.005;sc.add(disc);
  PV={scene:sc,cam:cam,group:null,spin:0};return PV;
}

(function(){
  const st=document.createElement("style");
  st.textContent="#custom input.sld{-webkit-appearance:none;appearance:none;width:100%;height:26px;background:transparent;margin-top:0}"
   +"#custom input.sld::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(90deg,#d4a24a,#4a6a92)}"
   +"#custom input.sld::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#f4d79a;border:2px solid #1b1405;margin-top:-8px}"
   +"#custom input.sld::-moz-range-track{height:6px;border-radius:99px;background:linear-gradient(90deg,#d4a24a,#4a6a92)}"
   +"#custom input.sld::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#f4d79a;border:2px solid #1b1405}"
   +"#custom .crow .pv{float:left;font-size:.62rem;color:#f4d79a;font-weight:800}";
  document.head.appendChild(st);
})();
