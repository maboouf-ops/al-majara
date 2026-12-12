/* ============ جولة 18: خريطة العالم بكل الأسماء والناس ============ */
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
  /* أسماء كل المباني والمحلات على الخريطة */
  const nmFont=Math.max(9,Math.round(FS*0.62));
  g.font="700 "+nmFont+"px Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  const nmText=(txt,px,py)=>{
    g.lineWidth=Math.max(2.5,nmFont*0.34);g.strokeStyle="rgba(5,12,22,.9)";
    g.strokeText(txt,px,py);
    g.fillStyle="#eaf2ff";g.fillText(txt,px,py);
  };
  const spread=(o,extra)=>{
    const d0=Math.hypot(o.x,o.z)||1;
    const lx=o.x+o.x/d0*extra,lz=o.z+o.z/d0*extra;
    const a=P(o.x,o.z),b=P(lx,lz);
    g.strokeStyle="rgba(220,232,248,.35)";g.lineWidth=Math.max(1,0.9*s);
    g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
    return b;
  };
  OFFICES.forEach(o=>{
    const b=spread(o,17);
    if(b.x<-60||b.x>W+60||b.y<-40||b.y>H+40)return;
    nmText(o.name,b.x,b.y);
  });
  PLACES.forEach(o=>{
    if(!o.x&&!o.z)return;
    const b=spread(o,15);
    if(b.x<-60||b.x>W+60||b.y<-40||b.y>H+40)return;
    nmText(o.name,b.x,b.y);
  });
  nmText("ساحة المجرة",c.x,c.y+21*s+nmFont*0.9);
  /* الناس على الخريطة: كل واحد عند بيته */
  const ppl=Math.max(1.8,2.1*s);
  houseDoors.forEach(hd=>{
    if(!hd.u)return;
    const p=P(hd.x,hd.z);
    if(p.x<-20||p.x>W+20||p.y<-20||p.y>H+20)return;
    g.beginPath();g.arc(p.x,p.y,ppl,0,Math.PI*2);
    g.fillStyle=hd.own?"#ffe9a8":"#dfe9fb";g.fill();
    g.strokeStyle="#12203a";g.lineWidth=Math.max(.6,.9*s);g.stroke();
  });
  if(mapView.zoom>=1.6){
    const pf=Math.max(8,Math.round(FS*0.56));
    g.font="700 "+pf+"px Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
    houseDoors.forEach(hd=>{
      if(!hd.u||!hd.name)return;
      const p=P(hd.x,hd.z);
      if(p.x<-40||p.x>W+40||p.y<-20||p.y>H+20)return;
      g.lineWidth=Math.max(2.2,pf*0.34);g.strokeStyle="rgba(5,12,22,.92)";
      g.strokeText(hd.name,p.x,p.y-ppl-pf*0.85);
      g.fillStyle=hd.own?"#ffe9a8":"#f2f7ff";g.fillText(hd.name,p.x,p.y-ppl-pf*0.85);
    });
  }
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
  if(typeof drawExtraMap==="function")drawExtraMap(g,P,s,W,H);
  /* انت */
  g.save();g.translate(pp.x,pp.y);g.rotate(Math.PI-player.yaw);
  const ar=Math.max(7,8.5*s);
  g.beginPath();g.moveTo(0,-ar);g.lineTo(ar*0.72,ar*0.85);g.lineTo(0,ar*0.4);g.lineTo(-ar*0.72,ar*0.85);g.closePath();
  g.fillStyle="#ffe9a8";g.fill();g.strokeStyle="#12203a";g.lineWidth=Math.max(1.2,1.6*s);g.stroke();
  g.restore();
}
function mapPick(x,z){
  let best=null,bd=1e9;
  OFFICES.forEach(o=>{const d=Math.hypot(x-o.x,z-o.z);if(d<bd){bd=d;best={kind:"office",id:o.id,name:o.name,x:o.x,z:o.z,rad:10}}});
  PLACES.forEach(o=>{if(!o.x&&!o.z)return;const d=Math.hypot(x-o.x,z-o.z);if(d<bd){bd=d;best={kind:"place",id:o.id,name:o.name,x:o.x,z:o.z,rad:8}}});
  houseDoors.forEach(hd=>{if(!hd.u||!hd.name)return;const d=Math.hypot(x-hd.x,z-hd.z);if(d<bd){bd=d;best={kind:"person",id:hd.u,name:hd.name,x:hd.x,z:hd.z,rad:3.6}}});
  return (best&&bd<=best.rad)?best:null;
}

;

/* ============ جولة 18ب: شكل الشخصية زي الورقة + أكسسوارات متعددة + الخزانة ============ */
LOOK_TOPS.push(0x4a4a50);            /* رمادي التيشيرت */
const AV={skin:0xd8a87a,hair:0x211d1c,tee:0x4a4a50,jeans:0x2a2f38,shoe:0xeceff3,sole:0x2a2f38,frame:0x1d1a19};
const AV_TEE_IDX=LOOK_TOPS.length-1;
function accList(L){
  L=L||{};
  if(Array.isArray(L.accs))return L.accs.slice();
  const a=[];
  if(L.acc&&L.acc!=="none")a.push(L.acc);
  return a;
}
function hasAcc(L,k){return accList(L).indexOf(k)>=0}
function defaultLook(){
  const u=(typeof myUser==="function")?myUser():null;
  return {sex:"m",skin:1,hair:0,hs:"curly",body:"norm",top:AV_TEE_IDX,bot:0,scarf:0,style:"khimar",
    accs:[],acc:"none",name:u?shortName(u.full):"زائر"};
}
function buildAvatar(L){
  L=L||defaultLook();
  const fem=L.sex==="f";
  const sx=L.body==="slim"?0.88:(L.body==="wide"?1.14:1);
  const skinC=(typeof LOOK_SKINS!=="undefined"&&LOOK_SKINS[L.skin|0])||AV.skin;
  const hairC=(typeof LOOK_HAIRS!=="undefined"&&LOOK_HAIRS[L.hair|0])||AV.hair;
  const topC=(typeof LOOK_TOPS!=="undefined"&&LOOK_TOPS[L.top|0])||AV.tee;
  const botC=(typeof LOOK_BOTS!=="undefined"&&LOOK_BOTS[L.bot|0])||AV.jeans;
  const scC=(typeof LOOK_SCARVES!=="undefined"&&LOOK_SCARVES[L.scarf|0])||0x2a1f18;
  const skin=mat(skinC),tee=mat(topC),jeans=mat(botC),shoe=mat(AV.shoe),sole=mat(AV.sole);
  const g=new THREE.Group();
  const bx=(w,h,d,m,x,y,z,parent)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);(parent||g).add(q);return q};
  /* رجلين + جزمة */
  const legL=bx(0.155,0.74,0.175,jeans,-0.115*sx,0.44,0);
  const legR=bx(0.155,0.74,0.175,jeans,0.115*sx,0.44,0);
  [-1,1].forEach(s=>{
    bx(0.175,0.095,0.27,shoe,s*0.115*sx,0.085,0.045);
    bx(0.185,0.04,0.285,sole,s*0.115*sx,0.022,0.045);
  });
  /* وسط + تيشيرت */
  bx(0.42*sx,0.20,0.225,jeans,0,0.86,0);
  bx(0.44*sx,0.55,0.245,tee,0,1.22,0);
  /* كم + دراع + إيد */
  const armL=bx(0.095,0.46,0.105,skin,-0.265*sx,1.10,0);
  const armR=bx(0.095,0.46,0.105,skin,0.265*sx,1.10,0);
  bx(0.135,0.19,0.225,tee,-0.255*sx,1.42,0);
  bx(0.135,0.19,0.225,tee,0.255*sx,1.42,0);
  bx(0.10,0.11,0.11,skin,-0.265*sx,0.845,0);
  bx(0.10,0.11,0.11,skin,0.265*sx,0.845,0);
  /* رقبة + راس */
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.062,0.07,0.10,8),skin);
  neck.position.set(0,1.53,0);g.add(neck);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.185,18,14),skin);
  head.scale.set(1,1.06,0.96);head.position.set(0,1.70,0);g.add(head);
  /* شعر مجعّد */
  if(!fem){
    const hm=mat(hairC);
    const curls=[[0,1.855,-0.01,0.135],[0.11,1.83,-0.02,0.105],[-0.11,1.83,-0.02,0.105],
                 [0.135,1.76,-0.05,0.09],[-0.135,1.76,-0.05,0.09],[0,1.83,-0.13,0.115],
                 [0.08,1.80,-0.14,0.09],[-0.08,1.80,-0.14,0.09],[0.155,1.70,-0.02,0.075],[-0.155,1.70,-0.02,0.075]];
    curls.forEach(c=>{const m=new THREE.Mesh(new THREE.SphereGeometry(c[3],10,8),hm);m.position.set(c[0],c[1],c[2]);g.add(m)});
    if(L.hs==="long"){
      const back=bx(0.30,0.36,0.12,hm,0,1.60,-0.15);
      back.rotation.x=-0.05;
    }
  }else{
    /* خمار: غطا راس + سدلة على الكتفين */
    const fab=mat(scC);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(0.205,16,12,0,Math.PI*2,0,0.62*Math.PI),fab);
    cap.position.set(0,1.715,-0.005);cap.scale.set(1.05,1.06,1.03);g.add(cap);
    const back=new THREE.Mesh(new THREE.SphereGeometry(0.20,14,12,0.35*Math.PI,1.3*Math.PI,0,0.9*Math.PI),fab);
    back.position.set(0,1.70,-0.02);g.add(back);
    const drape=new THREE.Mesh(new THREE.CylinderGeometry(0.205,L.style==="wrap"?0.36:0.46,L.style==="wrap"?0.42:0.60,14),fab);
    drape.position.set(0,L.style==="wrap"?1.42:1.34,-0.01);drape.scale.set(sx,1,sx);g.add(drape);
    if(L.style==="wrap"){const tail=bx(0.28,0.72,0.07,fab,0.02,1.16,-0.26);tail.rotation.x=0.03}
    /* جيبة/جلابية طويلة */
    const dress=new THREE.Mesh(new THREE.CylinderGeometry(0.40*sx,0.56*sx,1.00,14),tee);
    dress.position.set(0,0.62,0);g.add(dress);
  }
  /* أكسسوارات متعددة */
  if(hasAcc(L,"glasses")){
    const fm=mat(AV.frame);
    [-1,1].forEach(s=>{
      const ring=new THREE.Mesh(new THREE.TorusGeometry(0.058,0.011,6,14),fm);
      ring.position.set(s*0.075,1.735,0.165);g.add(ring);
    });
    const bridge=bx(0.055,0.014,0.02,fm,0,1.735,0.168);
    bx(0.09,0.012,0.016,fm,-0.135,1.735,0.15);
    bx(0.09,0.012,0.016,fm,0.135,1.735,0.15);
  }
  if(hasAcc(L,"cap")&&!fem){
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.215,0.13,12),mat(0x1f2a38));
    cap.position.set(0,1.925,0.01);g.add(cap);
    bx(0.30,0.05,0.20,mat(0x1f2a38),0,1.885,0.20);
  }
  if(hasAcc(L,"bag")){
    bx(0.24,0.28,0.12,mat(0x6b4a2a),0.40*sx,0.74,0.10);
    const strap=bx(0.05,0.62,0.05,mat(0x4a3320),0.40*sx,1.08,0.08);strap.rotation.z=0.16;
  }
  if(hasAcc(L,"chain")){
    const ch=new THREE.Mesh(new THREE.TorusGeometry(0.125,0.021,6,14),mat(0xe0b45c));
    ch.rotation.x=Math.PI/2;ch.position.set(0,1.52,0.055);g.add(ch);
    const pend=new THREE.Mesh(new THREE.SphereGeometry(0.042,8,6),mat(0xe0b45c));
    pend.position.set(0,1.45,0.15);g.add(pend);
  }
  if(hasAcc(L,"watch")){
    const w=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.014,6,12),mat(0x2b2f38));
    w.rotation.x=Math.PI/2;w.position.set(-0.265*sx,0.90,0);g.add(w);
    bx(0.05,0.05,0.03,mat(0xe0b45c),-0.265*sx,0.90,0.05);
  }
  /* ظل */
  const sh=new THREE.Mesh(new THREE.CircleGeometry(0.5,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));
  sh.rotation.x=-Math.PI/2;sh.position.y=0.02;g.add(sh);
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
    tag.position.set(0,2.32,0);A.group.add(tag);player.tag=tag;
  }
  if(typeof attachCarry==="function")attachCarry();
}
/* ---------- خزانة اللاعب: هدوم وحاجة ---------- */
const WEAR={tee:{name:"تيشيرت المجرة",slot:"top",color:0x2f6b8f},cap:{name:"كاب المجرة",slot:"accs",acc:"cap"},
            bag:{name:"شنطة كشفية",slot:"accs",acc:"bag"},flag:{name:"علم المجرة",slot:"hand"}};
function invOf(){return STATE.inv||(STATE.inv={})}
function wearingIt(id){
  const L=myLook();
  if(id==="tee")return (L.top|0)===LOOK_TOPS.indexOf(WEAR.tee.color);
  if(WEAR[id]&&WEAR[id].slot==="accs")return hasAcc(L,WEAR[id].acc);
  return false;
}
function wearItem(id){
  const L=JSON.parse(JSON.stringify(myLook()));
  L.accs=accList(L);
  if(id==="tee"){L.top=LOOK_TOPS.indexOf(WEAR.tee.color);if(L.top<0){LOOK_TOPS.push(WEAR.tee.color);L.top=LOOK_TOPS.length-1}}
  else if(WEAR[id]&&WEAR[id].slot==="accs"){if(L.accs.indexOf(WEAR[id].acc)<0)L.accs.push(WEAR[id].acc)}
  STATE.looks=STATE.looks||{};STATE.looks[lookKey()]=L;saveState();
  refreshPlayerLook();toast("لبست "+WEAR[id].name);
}
function takeOff(id){
  const L=JSON.parse(JSON.stringify(myLook()));
  L.accs=accList(L);
  if(id==="tee")L.top=AV_TEE_IDX;
  else if(WEAR[id]&&WEAR[id].slot==="accs"){const i=L.accs.indexOf(WEAR[id].acc);if(i>=0)L.accs.splice(i,1)}
  STATE.looks=STATE.looks||{};STATE.looks[lookKey()]=L;saveState();
  refreshPlayerLook();toast("شلت "+WEAR[id].name);
}
function openCloset(){
  const box=$("#panelBox");
  const inv=invOf();
  const keys=Object.keys(inv).filter(k=>inv[k]>0);
  let h='<h2>👕 خزانتك</h2><p style="font-size:.76rem;opacity:.85">كل اللي اشتريته هنا. تقدر تلبس الهدوم وتشيلها، وتشوف الحاجة اللي معاك.</p>';
  h+='<div class="fl">هدومك وحاجتك</div>';
  if(!keys.length)h+='<p>الخزانة فاضية — اشتري من المتجر أو اطلب أكل وخزّنه.</p>';
  keys.forEach(k=>{
    const it=(typeof shopList==="function"?shopList():[]).find(x=>x.id===k)||{name:k};
    const w=WEAR[k];
    h+='<div class="urow"><b>'+esc(it.name)+'</b> <span style="opacity:.6">×'+inv[k]+'</span>';
    if(w&&w.slot!=="hand"){
      h+=(wearingIt(k)
        ? '<div class="row" style="margin-top:.35em"><button data-off="'+k+'">شيلها</button></div>'
        : '<div class="row" style="margin-top:.35em"><button class="pri" data-wear="'+k+'">البسها</button></div>');
    }else if(typeof FOOD_ITEMS!=="undefined"&&FOOD_ITEMS.some(f=>f.id===k)){
      h+='<div class="row" style="margin-top:.35em"><button class="pri" data-eat="'+k+'">كلها دلوقتي</button></div>';
    }else{
      h+='<div class="row" style="margin-top:.35em"><button data-hold="'+k+'">امسكها في إيدك</button></div>';
    }
    h+='</div>';
  });
  h+='<div class="fl">أكسسواراتك دلوقتي</div><div class="urow">'+esc(accList(myLook()).map(a=>({glasses:"نظارة",cap:"كاب",bag:"شنطة",chain:"سلسلة",watch:"ساعة"}[a]||a)).join(" • ")||"مفيش")+'</div>';
  h+='<button id="clClose">اقفل الخزانة</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-wear]").forEach(b=>b.onclick=()=>{wearItem(b.dataset.wear);openCloset()});
  box.querySelectorAll("button[data-off]").forEach(b=>b.onclick=()=>{takeOff(b.dataset.off);openCloset()});
  box.querySelectorAll("button[data-eat]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.eat;
    if(inv[k]>0){inv[k]--;if(inv[k]<=0)delete inv[k];saveState()}
    if(typeof eatFromInventory==="function")eatFromInventory(k);
    openCloset();
  });
  box.querySelectorAll("button[data-hold]").forEach(b=>b.onclick=()=>{
    if(typeof holdItem==="function")holdItem(b.dataset.hold);
  });
  $("#clClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}

;

/* ============ جولة 18ب: أكل وشرب حقيقي + طلب وتيك أواي ============ */
const FOOD_ITEMS=[
  {id:"coffee",name:"كوب قهوة",price:40,bites:3,kind:"drink",color:0x6b4a2a,size:[0.09,0.13,0.09]},
  {id:"mango",name:"عصير مانجو",price:35,bites:3,kind:"drink",color:0xe0a33a,size:[0.09,0.14,0.09]},
  {id:"sand",name:"ساندويتش",price:60,bites:4,kind:"food",color:0xd8b46a,size:[0.16,0.07,0.12]},
  {id:"cake",name:"قطعة كيك",price:45,bites:3,kind:"food",color:0xd98ca0,size:[0.14,0.09,0.12]}
];
function foodState(){
  if(!STATE.food||typeof STATE.food!=="object")STATE.food={carry:null,plate:null,eaten:0};
  return STATE.food;
}
function foodById(id){return FOOD_ITEMS.filter(f=>f.id===id)[0]||null}
function foodMesh(it,scale){
  const g=new THREE.Group();
  const sz=it.size||[0.12,0.1,0.12];
  const m=new THREE.Mesh(new THREE.BoxGeometry(sz[0],sz[1],sz[2]),mat(it.color));
  m.position.y=sz[1]/2;g.add(m);
  if(it.kind==="drink"){
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(sz[0]*0.55,sz[0]*0.55,0.02,10),mat(0xefe6d2));
    lid.position.y=sz[1]+0.01;g.add(lid);
  }else{
    const top=new THREE.Mesh(new THREE.BoxGeometry(sz[0]*0.9,0.02,sz[2]*0.9),mat(0xf2e2b8));
    top.position.y=sz[1]+0.01;g.add(top);
  }
  g.scale.setScalar(scale||1);
  return g;
}
function buildFoodProps(){
  /* أكل وشرب معروض على بار الكافيه والمطعم */
  ["cafe","rest"].forEach(id=>{
    const p=(typeof PLACES!=="undefined")?PLACES.filter(x=>x.id===id)[0]:null;
    if(!p)return;
    for(let i=0;i<3;i++){
      const it=FOOD_ITEMS[i%FOOD_ITEMS.length];
      const g=foodMesh(it,1.9);
      g.position.set(p.x-1.7+i*1.7,PLATEAU+1.10,p.z+1.4);
      scene.add(g);
    }
  });
}
function foodPlaceNear(){
  if(typeof PLACES==="undefined")return null;
  for(let i=0;i<PLACES.length;i++){
    const p=PLACES[i];
    if(p.id!=="cafe"&&p.id!=="rest")continue;
    if(Math.hypot(player.x-p.x,player.z-p.z)<7.5)return p;
  }
  return null;
}
function plateNear(){
  const f=foodState();
  if(!f.plate)return null;
  return (Math.hypot(player.x-f.plate.x,player.z-f.plate.z)<2.6)?f.plate:null;
}
function foodPrompt(){
  const f=foodState();
  const pl=plateNear();
  if(pl){
    const it=foodById(pl.id)||{name:"الأكل"};
    return {label:"كل "+it.name+" — باقي "+pl.bites+" لقم",icon:"🍽️",act:()=>eatBite()};
  }
  if(f.carry){
    const it=foodById(f.carry.id)||{name:"الأكل"};
    return {label:"كل "+it.name+" اللي معاك",icon:"🍽️",act:()=>eatBite()};
  }
  const p=foodPlaceNear();
  if(p)return {label:"اطلب أكل من "+p.name,icon:"🍽️",act:()=>openFoodMenu(p)};
  return null;
}
function openFoodMenu(place){
  const box=$("#panelBox");
  let h='<h2>🍽️ '+(place?esc(place.name):"المطعم")+'</h2><p style="font-size:.76rem;opacity:.85">رصيدك: <b>'+STATE.coins.toLocaleString("en-US")+' ك.م</b> — كل هنا أو خدها معاك.</p>';
  FOOD_ITEMS.forEach(it=>{
    h+='<div class="urow"><b>'+esc(it.name)+'</b> — '+it.price+' ك.م <span style="opacity:.6">('+it.bites+' لقمة)</span>'
      +'<div class="row" style="margin-top:.35em"><button class="pri" data-here="'+it.id+'">كول هنا</button>'
      +'<button data-take="'+it.id+'">خدها معاك</button></div></div>';
  });
  h+='<button id="fmClose">اقفل</button>';
  box.innerHTML=h;
  box.querySelectorAll("button[data-here]").forEach(b=>b.onclick=()=>orderFood(b.dataset.here,"here"));
  box.querySelectorAll("button[data-take]").forEach(b=>b.onclick=()=>orderFood(b.dataset.take,"take"));
  $("#fmClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function clearPlate(){
  const f=foodState();
  if(f.plate&&f.plate.mesh){scene.remove(f.plate.mesh)}
  f.plate=null;
}
function spawnPlate(it){
  const f=foodState();
  clearPlate();
  const fx=Math.sin(yaw),fz=Math.cos(yaw);
  const x=player.x+fx*0.85,z=player.z+fz*0.85;
  const tray=new THREE.Group();
  const tbl=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.30,0.9,12),mat(0x8a6a3f));
  tbl.position.set(x,PLATEAU+0.45,z);tray.add(tbl);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(0.40,0.40,0.06,14),mat(0xd8cfba));
  top.position.set(x,PLATEAU+0.92,z);tray.add(top);
  const fm=foodMesh(it,1.7);
  fm.position.set(x,PLATEAU+0.95,z);
  tray.add(fm);
  scene.add(tray);
  f.plate={id:it.id,x:x,z:z,bites:it.bites,total:it.bites,mesh:tray,food:fm};
  return f.plate;
}
function orderFood(id,mode){
  const it=foodById(id);if(!it)return;
  if(STATE.coins<it.price){toast("محتاج "+it.price+" ك.م ورصيدك "+STATE.coins.toLocaleString("en-US")+" ك.م");return}
  STATE.coins-=it.price;
  if(typeof setBal==="function")setBal();
  if(typeof saveWallet==="function")saveWallet();
  const f=foodState();
  $("#panel").classList.remove("on");
  if(mode==="here"){
    f.carry=null;attachCarry();
    spawnPlate(it);
    saveState();
    toast(it.name+" وصل — دوس كل");
  }else{
    f.carry={id:it.id,bites:it.bites,total:it.bites,wrapped:true};
    attachCarry();
    saveState();
    toast(it.name+" اتلفّت — انت ماشي بيها، تقدر تاكلها في أي مكان");
  }
}
function attachCarry(){
  if(typeof player==="undefined"||!player||!player.group)return;
  const f=foodState();
  if(player.carryMesh){player.group.remove(player.carryMesh);player.carryMesh=null}
  if(!f.carry)return;
  const it=foodById(f.carry.id);
  if(!it)return;
  const m=foodMesh(it,0.9);
  m.position.set(0.30,0.86,0.14);
  const wrap=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.16,0.2),mat(0xe8e0cc));
  wrap.position.set(0,0.09,0);m.add(wrap);
  player.group.add(m);player.carryMesh=m;
}
var EAT_T=0;
function eatBite(){
  const f=foodState();
  const src=f.plate||f.carry;
  if(!src)return;
  const it=foodById(src.id)||{name:"الأكل"};
  src.bites=Math.max(0,src.bites-1);
  const ratio=src.total?Math.max(0.05,src.bites/src.total):0.1;
  const target=(f.plate?f.plate.food:(player.carryMesh||null));
  if(target)target.scale.setScalar(Math.max(0.35,ratio));
  /* حركة الإيد ناحية البق */
  if(typeof player!=="undefined"&&player.parts&&player.parts.armR){
    EAT_T=0.45;
    player.parts.armR.rotation.x=-1.5;
  }
  if(src.bites<=0){
    if(f.plate)clearPlate();
    else{f.carry=null;attachCarry()}
    f.eaten=(f.eaten||0)+1;
    STATE.coins+=10;if(typeof setBal==="function")setBal();
    toast("خلصت "+it.name+" — طاقة +10 ك.م");
  }else{
    toast(it.name+" — باقي "+src.bites+" لقم");
  }
  saveState();
}
function eatFromInventory(id){
  const it=foodById(id);
  if(!it)return;
  const f=foodState();
  f.carry=null;attachCarry();
  spawnPlate(it);
  saveState();
  toast(it.name+" بقت قدامك — دوس كل");
}
function holdItem(id){
  toast("مسكت "+((typeof shopList==="function"?(shopList().find(x=>x.id===id)||{}).name:null)||id)+" في إيدك");
  $("#panel").classList.remove("on");
}
function updateEat(dt){
  if(EAT_T>0){
    EAT_T-=dt;
    if(EAT_T<=0&&player&&player.parts&&player.parts.armR)player.parts.armR.rotation.x=0;
  }
}

;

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
    accs:[],acc:"none",eyeC:0,name:u?shortName(u.full):"زائر"};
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
    /* Open-front cloth hood, drawn around the face, with a layered shoulder drape. */
    const fab=mat(scC,{side:THREE.DoubleSide});
    const shell=new THREE.SphereGeometry(.207,32,22);
    const ix=shell.index.array, hs=shell.attributes.position, take=[];for(let k=0;k<ix.length;k+=3){const a=ix[k],b=ix[k+1],c=ix[k+2];const z=(hs.getZ(a)+hs.getZ(b)+hs.getZ(c))/3, y=(hs.getY(a)+hs.getY(b)+hs.getY(c))/3;if(!(z>.085&&y<.148&&y>-.163))take.push(a,b,c)}shell.setIndex(take);
    const cap=new THREE.Mesh(shell,fab); cap.position.set(0,1.71,-.009);cap.scale.set(1.16*fw,1.09*fh,1.09*fd);g.add(cap);
    const band=new THREE.Mesh(new THREE.SphereGeometry(.206,24,12,0,Math.PI*2,0,.29*Math.PI),fab);band.position.copy(cap.position);band.scale.copy(cap.scale);g.add(band);
    const folds=new THREE.CylinderGeometry(.19*B,L.style==='wrap'?.29:.43,L.style==='wrap'?.32:.53,24,4,true);
    const ps=folds.attributes.position;for(let j=0;j<ps.count;j++){const a=Math.atan2(ps.getZ(j),ps.getX(j)),w=.014*Math.cos(a*8);ps.setXYZ(j,ps.getX(j)*(1+w*8),ps.getY(j)+w,ps.getZ(j)*.78);}folds.computeVertexNormals();
    const drape=new THREE.Mesh(folds,fab);drape.position.set(0,L.style==='wrap'?1.40:1.29,.015);g.add(drape);
    if(L.style==='wrap'){const tail=bx(.23,.57,.07,fab,.02,1.24,-.23);tail.rotation.x=.10;}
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

;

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
      if(STATE.owned.indexOf(arr2[i].id)>=0||Object.values(STATE.accounts||{}).some(a=>a.owned?.includes(arr2[i].id))){toast("الأرض دي اتشترت — مش هتتشال");return}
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
    const w=Math.max(3,(sp.side||S.side)*s);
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

;

/* ============ عالم المجرة: البداية من جديد ============ */
/* ---------- أماكن جديدة ---------- */
PLACES.push({id:"ware",name:"مخزن الأدوات",x:38,z:-18,w:11,d:9,wall:0x6a7280,accent:0x454c58});
PLACES.push({id:"fun",name:"ملاهي المجرة",x:-70,z:-9,w:12,d:10,wall:0x8a4a6a,accent:0x5e2f48});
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
  a.unshift({t:obj.title||"تنبيه",b:obj.body||"",link:obj.link||"",kind:obj.kind||"info",ref:obj.ref||"",readAt:0,at:nowMs()});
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
        const g=new THREE.Group();g.name="ownedFurniture";ROOM.add(g);
        const f=h.furn||[];
        if(f.indexOf("sofa")>=0)boxAt(2.0,0.7,0.9,0x6a4a8a,0,0.35,0.9,g);
        if(f.indexOf("tv")>=0)boxAt(1.3,0.85,0.14,0x22282f,0,1.5,-2.3,g);
        if(f.indexOf("table")>=0)boxAt(1.3,0.12,1.0,0x8a6a45,1.6,0.78,1.2,g);
        if(f.indexOf("bed")>=0)boxAt(1.7,0.5,1.0,0x8a3a4a,-1.7,0.28,1.4,g);
        if(f.indexOf("plant")>=0)boxAt(0.5,0.7,0.5,0x3a7a4a,2.4,0.35,2.0,g);
        if(f.indexOf("rug")>=0)boxAt(2.2,0.03,1.6,0x9a5a5a,0,0.04,0.6,g);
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
  /* نقاط تفاعل */
  const spot=(x,z,label,icon,act)=>{placeSpots.push({x:x,z:z,box:{x1:x-3,x2:x+3,z1:z-3,z2:z+3},label:label,icon:icon,act:act})};
  spot(wh?wh.x:38,wh?wh.z-4.5:-22,"افتح مخزن الأدوات","📦",()=>openWarehouse());
  spot(fun?fun.x:-40,fun?fun.z-4.5:-22,"تقدّم للشغل في الملاهي","🎡",()=>applyJob("ملاهي المجرة"));
  spot(camp?camp.x:-40,camp?camp.z-4.5:16,"تقدّم للشغل في المعسكر","⛺",()=>applyJob("معسكر المجرة"));
  spot(EXTRA_ACT.x,EXTRA_ACT.z-4.5,"تدريب الحبال والعصيان","🪢",()=>applyJob("ساحة الحبال والعصيان"));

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
