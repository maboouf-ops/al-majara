/* ===== مانيكان المجرة الكامل: الجسم + الوش + الشعر + الهدوم ===== */
(function(){
/* ===== شخصية المانيكان: جسم أبيض ناعم من غير وش ولا شعر ولا لبس — المستخدم يركّب ملامحه ===== */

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
 /* جسم: كبسولات بنصف قطر واحد عند كل مفصل + كور مفاصل بنفس النصف قطر = سيلويت متصل */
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
  const g=new T.Group();g.position.set(side*0.195,1.222,0);G.add(g);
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
 /* ملامح اختيارية + هدوم (بتتبني على حسب اختيار المستخدم) */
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
 /* ملامح: عينين وفم */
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
 /* شعر */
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
 /* هدوم */
 if(cfg.cloth!==false&&cfg.shirt!=null){
  let sc=SHIRTC[Math.min(SHIRTC.length-1,cfg.shirt|0)]||SHIRTC[0];
  if(cfg.shirtHex&&/^#[0-9a-f]{6}$/i.test(cfg.shirtHex)){ const hx=cfg.shirtHex.slice(1); sc=[parseInt(hx.slice(0,2),16)/255,parseInt(hx.slice(2,4),16)/255,parseInt(hx.slice(4,6),16)/255]; }
  const CG=parts.clothG; clearGroup(CG);
 const cm=new T.MeshLambertMaterial({color:new T.Color().setRGB(sc[0],sc[1],sc[2],T.SRGBColorSpace)});
  const kind=cfg.outfit||"top";
  if(isGirl){
   /* بلوزة/جاكيت أعلى بضهر مستدير وأكتاف ضيقة */
   const body=torsoShape(cm,[[0.246,0.80],[0.226,0.97],[0.196,1.07],[0.184,1.15],[0.202,1.25],[0.196,1.30],[0.140,1.345],[0.098,1.358]],0.86);
   /* كم قصير */
   [-1,1].forEach(function(sd){
    const sl=new T.Mesh(new T.CylinderGeometry(0.120,0.098,0.26,16),cm);
    sl.position.set(sd*0.200,1.205,0);CG.add(sl);
   });
   /* جيبة/عباية: مفيش بنطلون تحتها */
   const long=(kind==="dress"||kind==="abaya");
   const sk=new T.Mesh(new T.CylinderGeometry(0.225,long?0.40:0.36,long?0.96:0.86,24),cm);
   sk.position.set(0,long?0.50:0.52,0);CG.add(sk);
  }else{
   const body=torsoShape(cm,[[0.258,0.80],[0.242,0.97],[0.216,1.07],[0.206,1.15],[0.224,1.25],[0.216,1.30],[0.152,1.345],[0.104,1.358]],0.90);
   [-1,1].forEach(function(sd){
    const sl=new T.Mesh(new T.CylinderGeometry(0.122,0.104,0.27,16),cm);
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
   /* فتحة الوجه: بيضة بارزة من قدام */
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
 /* إكسسوارات */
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

window.__mqMake=function(T,cfgIn){
  const sc=new T.Scene();
  build(T,sc,null);
  applyCfg(cfgIn||{});
  const g=G,p=parts;
  sc.remove(g);
  return {group:g,parts:{legL:p.lL.g,legR:p.lR.g,armL:p.aL.g,armR:p.aR.g,head:p.head,mq:p}};
};
})();

(function(){var __v=new THREE.Vector3();setInterval(function(){var L=window.__lbls||[],cp=camera.position;
  for(var i=0;i<L.length;i++){var s=L[i];if(!s.parent)continue;s.getWorldPosition(__v);var d=cp.distanceTo(__v);
    var o=d<4.5?Math.max(0,(d-1.4)/3.1):1;
    var far=d>18?Math.max(0,(30-d)/12):1;
    s.material.opacity=Math.min(1,o)*Math.min(1,far)*0.95;s.visible=o>0.05&&far>0.03;
    var k=Math.min(1,Math.max(0.35,d/11));s.scale.set((s.userData.baseW||1)*k,(s.userData.baseW||1)*k/4,1);}},120);})();
window.MQ_LOOK={g:"boy",h:1,build:1,head:1,skin:1,shirt:2,outfit:"top",eyes:true,mouth:true,hair:1};
try{
  window.MQ_SCALE=0.93; /* مقاسنا 2.24 مقابل 2.08 لشخصيات الملف — نطابق طولهم */
  buildAvatar=function(L){
    var cfg=JSON.parse(JSON.stringify(window.MQ_LOOK||{}));
    if(L&&L.sex==="f"){cfg.g="girl";cfg.hairStyle="long";}
    var A=window.__mqMake(THREE,cfg);
    A.group.scale.setScalar(window.MQ_SCALE||1);
    return A;
  };
  if(typeof player!=="undefined"&&player&&player.group&&player.group.parent){scene.remove(player.group);}
  buildPlayer();
  if(player&&player.tag){player.tag.scale.set(0.95,0.24,1);player.tag.position.set(0,2.28,0);}
  window.__mqSwapped=1;
}catch(e){window.__mqSwapped=0;window.__mqErr=String(e&&e.message||e);console.warn("mannequin swap failed",e)}

/* ===== تحويل كل اللي بيمشي في العالم لشخصيتنا ===== */
try{
  var MQ_PAL=[0x2f4a7a,0x7a4a2f,0x3f6b52,0x8a6a2f,0x6a4a7a,0x8f3f4a,0x2f6b6b,0x5a5a7a];
  function mqCfg(color){
    var hex="#"+("000000"+(color||0x2f4a7a).toString(16)).slice(-6);
    var cfg=JSON.parse(JSON.stringify(window.MQ_LOOK||{}));
    cfg.shirtHex=hex; return cfg;
  }
  function mqMakeWalker(color,x,z,ry){
    var A=window.__mqMake(THREE,mqCfg(color));
    var g=A.group; g.position.set(x,PLATEAU,z); g.rotation.y=ry;
    g.scale.setScalar(window.MQ_SCALE||0.93);
    g.userData={arms:[A.parts.armL,A.parts.armR],legs:[A.parts.legL,A.parts.legR],path:null,loop:0,speed:0.6,phase:Math.random()*6.28,hold:0};
    scene.add(g); return g;
  }
  window.mqMakeWalker=mqMakeWalker;
  /* الماشيين اللي اتبنوا قبل كودنا: نستبدلهم واحد واحد */
  var old=(typeof plazaWalkers!=="undefined")?plazaWalkers.slice():[];
  old.forEach(function(o,i){
    try{
      var g=mqMakeWalker(MQ_PAL[i%MQ_PAL.length],o.position.x,o.position.z,o.rotation.y);
      g.userData.path=o.userData.path||null;
      g.userData.speed=o.userData.speed||0.6;
      g.userData.loop=o.userData.loop||0;
      g.userData.phase=o.userData.phase||0;
      var k=walkers.indexOf(o); if(k>=0)walkers[k]=g;
      var m=plazaWalkers.indexOf(o); if(m>=0)plazaWalkers[m]=g;
      scene.remove(o);
    }catch(e){}
  });
  /* أي ماشي جديد بعد كده يبقى شخصيتنا */
  if(typeof walkerFigure==="function"){
    walkerFigure=function(color,x,z,ry){
      var g=mqMakeWalker(color,x,z,ry);
      walkers.push(g); if(typeof plazaWalkers!=="undefined")plazaWalkers.push(g);
      return g;
    };
  }
  window.__mqNpc=old.length;
}catch(e){window.__mqNpcErr=String(e&&e.message||e);console.warn("npc swap",e)}

/* ===== حسابات تجريبية كأزرار في شاشة الدخول ===== */
try{
  var lb=document.querySelector('#login .lb');
  if(lb){
    var h2=lb.querySelector('.hint2');
    var DEMO=[["owner","المالك"],["super","مشرف عام"],["sec","السكرتارية"],["fin","المالية"],["media","الميديا"],["pending1","بانتظار الاعتماد"]];
    var box=document.createElement('div');
    box.id='demoRow';
    box.style.cssText='display:flex;flex-wrap:wrap;gap:.4em;margin-top:.55em';
    DEMO.forEach(function(d){
      var bt=document.createElement('button');
      bt.type='button';bt.textContent=d[1];
      bt.style.cssText='font:inherit;font-size:.72rem;font-weight:800;padding:.45em .8em;border-radius:999px;border:1px solid #e0b45c88;background:#16263c;color:#f4d79a';
      bt.onclick=function(){var u=document.getElementById('lu'),pw=document.getElementById('lp');
        if(u)u.value=d[0]; if(pw)pw.value='1234';
        var g=document.getElementById('lgo'); if(g)g.click();};
      box.appendChild(bt);
    });
    var cap=document.createElement('div');
    cap.style.cssText='font-size:.66rem;color:#9fb3cc;font-weight:800;margin-top:.6em';
    cap.textContent='حسابات جاهزة — كلمة المرور 1234';
    if(h2&&h2.parentNode){h2.parentNode.insertBefore(cap,h2);h2.parentNode.insertBefore(box,h2);h2.style.display='none';}
    else{lb.appendChild(cap);lb.appendChild(box);}
  }
}catch(e){}
/* ===== اسم اللاعب فوق راسه بحجم صغير ===== */
try{ if(player&&player.tag){ player.tag.scale.set(0.95,0.24,1); player.tag.position.set(0,2.28,0); } }catch(e){}
