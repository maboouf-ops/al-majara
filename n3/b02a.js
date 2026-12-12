/* ============ عالم المجرة 3D ============ */
const $=s=>document.querySelector(s);
const IS_TOUCH='ontouchstart' in window;
let renderer,scene,camera,clock,player,car,carState={driving:false};
let LIGHTS=null;
const SAVE_KEY="majarra3d-v1";
const STATE={coins:5200,owned:[],builds:{},inv:{},notes:[{t:"اجتماع المجموعة",b:"الجمعة ٥ م في نادي المجرة — الحضور للجميع.",by:"الإدارة"}],pos:{x:0,z:26},view:"fp",name:"زائر",sound:true,
  user:"",role:"",accounts:{},invites:{},car:null,dataSrc:"baked",memberAt:"",looks:{},cars:{},pin:null,nav:null,officeReqs:{},officeApproved:{},officePass:null,officeTalk:{}};
/* ---------- الأعضاء المدمجين جوّه الملف (نفس شكل تصدير موقع الإدارة) ----------
   مفيش أسماء مختلقة: صاحب الحساب + فريق الإدارة + حسابين بانتظار الاعتماد بس.
   أعضاء المراحل بييجوا من ملف التصدير. */
const BAKED_USERS=[
  {id:"u1",u:"owner",pw:"1234",full:"المالك (تجربة)",t:"owner",r:"قائد عام المجموعة",g:"قيادة عامة",st:"ok",by:"النظام"},
  {id:"u2",u:"super",pw:"1234",full:"المشرف العام (تجربة)",t:"adm",r:"مشرف عام المجموعة",g:"قيادة عامة",st:"ok"},
  {id:"u3",u:"sec",pw:"1234",full:"سكرتارية (تجربة)",t:"sec",r:"السكرتير العام",g:"السكرتارية",st:"ok"},
  {id:"u4",u:"sec2",pw:"1234",full:"سكرتارية ٢ (تجربة)",t:"sec",r:"سكرتير المراحل",g:"السكرتارية",st:"ok"},
  {id:"u5",u:"fin",pw:"1234",full:"مالية (تجربة)",t:"fin",r:"المسؤول المالي العام",g:"المالية",st:"ok"},
  {id:"u6",u:"media",pw:"1234",full:"ميديا (تجربة)",t:"med",r:"مسؤول الميديا",g:"الميديا",st:"ok"},
  {id:"u7",u:"media2",pw:"1234",full:"ميديا ٢ (تجربة)",t:"med",r:"مساعد ميديا",g:"الميديا",st:"ok"},
  {id:"u8",u:"pending1",pw:"1234",full:"عضو قيد المراجعة ١ (تجربة)",t:"mem",r:"عضو كشافة",g:"كشافة",st:"pend",by:"تسجيل ذاتي"},
  {id:"u9",u:"pending2",pw:"1234",full:"عضو قيد المراجعة ٢ (تجربة)",t:"mem",r:"عضو براعم",g:"براعم",st:"pend",by:"تسجيل ذاتي"}
,
  {id:"d_mem",u:"mem1",pw:"1234",full:"عضو (تجربة)",t:"mem",r:"عضو أشبال",g:"أشبال",st:"ok",by:"النظام"},
  {id:"d_lead",u:"lead1",pw:"1234",full:"قائد مرحلة (تجربة)",t:"lead",r:"قائد مرحلة الأشبال",g:"أشبال",st:"ok",by:"النظام"},
  {id:"d_par",u:"par1",pw:"1234",full:"ولي أمر (تجربة)",t:"par",r:"ولي أمر",g:"أولياء الأمور",st:"ok",by:"النظام"},
  {id:"d_wh",u:"wh1",pw:"1234",full:"أمين مخزن (تجربة)",t:"wh",r:"أمين المخزن",g:"القيادة العامة",st:"ok",by:"النظام"}
];
const BAKED_AT="11 ديسمبر 2026";
const colliders=[];      // {x1,x2,z1,z2,h}
const interactables=[];  // {x,z,r,label,fn,type}
const plots=[];
const footprints=[];
var doorPanels=[];   // أبواب المباني اللي بتحجب الرؤية من برّه
const figures=[],doors=[],walkers=[];
/* ---------- الأدوار والصلاحيات (زي ملف موقع الإدارة) ---------- */
const ROLE_NAMES={owner:"مالك المجموعة",adm:"مشرف عام",sec:"سكرتارية",fin:"مالية",med:"ميديا",lead:"قائد مرحلة",mem:"عضو",par:"ولي أمر",wh:"أمين المخزن",guest:"زائر"};
const WPERM={
  store:{label:"إدارة المتجر — إضافة وحذف منتجات",t:["owner","adm"]},
  board:{label:"نشر الإعلانات على لوحة الساحة",t:["owner","adm","med","sec"]}
};
const ADMIN_PAGES=[
  ["الأعضاء",["owner","adm","sec","lead"]],["المراحل",["owner","adm","sec","lead"]],
  ["بانتظار الاعتماد",["owner","adm"]],["لوحات التحكم",["owner","adm"]],["الطاقم",["owner","adm"]],
  ["التقارير",["owner","adm","sec","fin","med","lead"]],["المالية",["owner","adm","fin"]],
  ["الاشتراكات",["owner","adm","fin","sec"]],["الميديا",["owner","adm","med"]],
  ["الأحداث",["owner","adm","med","sec","fin","lead","mem","par"]],
  ["التدريبات",["owner","adm","med","sec","fin","lead","mem"]],
  ["الصلاحيات",["owner","adm"]],["الإعدادات",["owner","adm"]]
];
function roleName(t){return ROLE_NAMES[t]||"عضو"}
/* ناس تجريبية: بتظهر لحد ما تستورد ملف الأعضاء */
const DEMO_PEOPLE=[
  {n:"المالك (تجربة)",g:"قيادة عامة",r:"قائد عام المجموعة",t:"owner",u:"owner",demo:true},
  {n:"المشرف العام (تجربة)",g:"قيادة عامة",r:"مشرف عام المجموعة",t:"adm",u:"super",demo:true},
  {n:"ميديا (تجربة)",g:"العلاقات العامة",r:"مسؤول العلاقات",t:"med",u:"media",demo:true},
  {n:"قائد مرحلة براعم (تجربة)",g:"براعم",r:"قائد مرحلة البراعم",t:"lead",u:"lead1",demo:true},
  {n:"عضو براعم (تجربة)",g:"براعم",r:"عضو براعم",t:"mem",u:"m1_1",demo:true},
  {n:"ميديا (تجربة)",g:"أشبال",r:"عضو أشبال",t:"mem",u:"m2_1",demo:true},
  {n:"عضو زهرات (تجربة)",g:"زهرات",r:"عضو زهرات",t:"mem",u:"m3_1",demo:true},
  {n:"عضو جوالة (تجربة)",g:"جوالة",r:"عضو جوالة",t:"mem",u:"m4_1",demo:true}
];
function demoPerson(i){return DEMO_PEOPLE[i%DEMO_PEOPLE.length]}
function myRole(){
  if(typeof STATE!=="undefined"&&STATE.role&&ROLE_NAMES[STATE.role])return STATE.role;
  const u=(typeof myUser==="function")?myUser():null;
  if(u){
    /* مرحلة القيادة (قيادة عامة / قيادة العام) = مالك المجموعة */
    if(!ROLE_NAMES[u.t]&&typeof isLeadStage==="function"&&isLeadStage(u.g))return "owner";
    if(ROLE_NAMES[u.t])return u.t;
  }
  return "guest";
}
function canDo(k){const w=WPERM[k];return !!(w&&w.t.indexOf(myRole())>=0)}
function permWallHTML(k){
  const w=WPERM[k]||{label:"الحاجة دي",t:[]};
  const who=w.t.map(t=>ROLE_NAMES[t]||t).join(" / ");
  return '<div style="border:1px solid #a04a4a66;border-radius:14px;padding:.6em .7em .75em;margin:.2em 0 .8em;background:#2a1620;text-align:start">'+
    '<div style="font-size:.9rem;font-weight:800;color:#ffb3b3">مالكش صلاحية</div>'+
    '<div style="font-size:.72rem;color:#e7c9c9;margin-top:.3em;line-height:1.65">'+w.label+' — مسموحة لـ'+who+' بس. انت دلوقتي: <b>'+roleName(myRole())+'</b>.</div>'+
    '<button data-wall="1" style="margin-top:.55em">جرّب تفتحها</button></div>';
}
function bindWall(box,k){
  const b=box.querySelector('[data-wall]');if(!b)return;
  b.onclick=()=>toast("مالكش صلاحية — "+((WPERM[k]||{}).label||"الحاجة دي")+" للإدارة بس");
}
let near=null, keys={}, joy={x:0,y:0}, yaw=0, pitch=0;

/* ---------- ضجيج الأرض ---------- */
function hash2(x,y){const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
 const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 const a=hash2(xi,yi),b=hash2(xi+1,yi),c=hash2(xi,yi+1),d=hash2(xi+1,yi+1);
 return a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v}
function fbm(x,y){let s=0,a=.5,f=1;for(let i=0;i<4;i++){s+=a*vnoise(x*f,y*f);a*=.5;f*=2.1}return s}
const FLAT_R=56, FLAT_OUT=82, PLATEAU=2.4;
function ridgeN(x,z){const n=fbm(x,z);return 1-Math.abs(2*n-1)}
/* قمم محددة: [زاوية, مسافة, ارتفاع, عرض زاوي, عرض شعاعي] */
const PEAKS=[[0.25,205,150,0.30,105],[0.95,255,118,0.26,120],[-0.35,225,168,0.28,100],
 [-1.05,270,122,0.24,115],[1.85,240,138,0.30,110],[2.55,215,112,0.26,95],
 [-1.85,305,124,0.24,115],[-2.55,235,132,0.25,100],[3.05,255,100,0.22,105],[0.60,300,140,0.34,130]];
function peakH(x,z){
  const r=Math.hypot(x,z),a=Math.atan2(z,x);
  let h=0;
  for(let i=0;i<PEAKS.length;i++){
    const P=PEAKS[i];
    let da=a-P[0];da=Math.atan2(Math.sin(da),Math.cos(da));
    const dr=r-P[1];
    const f=Math.exp(-(da*da)/(P[3]*P[3])-(dr*dr)/(P[4]*P[4]));
    if(f*P[2]>h)h=f*P[2];
  }
  const ramp=Math.max(0,Math.min(1,(r-115)/85));
  const w=ramp*ramp*(3-2*ramp);
  /* حِدّة الصخور: أضلاع وشقوق */
  const rid=0.62+0.30*Math.pow(ridgeN(x*0.012+5,z*0.012+9),1.3)+0.24*Math.pow(ridgeN(x*0.035+17,z*0.035+31),1.6);
  const jit=1+0.16*(fbm(x*0.05+2,z*0.05+7)-0.5);
  return h*w*rid*jit;
}
function groundBase(x,z){
  const r=Math.hypot(x,z);
  let h=fbm(x*0.013+3.1,z*0.013+7.7)*11-4.5;
  const hills=Math.max(0,(r-70)/70);
  h+=hills*hills*(16*(fbm(x*0.028+11,z*0.028+5)-0.42)+7*(fbm(x*0.06+2,z*0.06+9)-0.45));
  h+=peakH(x,z);
  const sea=Math.max(0,(-x-52)/44);
  h-=sea*sea*30;
  const flat=Math.max(0,Math.min(1,1-(r-FLAT_R)/(FLAT_OUT-FLAT_R)));
  const w=flat*flat*(3-2*flat);
  h=h*(1-w*0.96)+PLATEAU*(w*0.96);
  return h;
}
/* ---------- حارات المراحل العشر ---------- */
const STAGE_DISTRICTS=[
  {n:"براعم",c:0x74b85a,m:46},{n:"زهرات",c:0xe0699a,m:38},
  {n:"مرشدات",c:0x8a6ad0,m:34},{n:"مرشدة متقدمة",c:0x4a7ad0,m:24},
  {n:"جوالات",c:0xd0743a,m:21},{n:"شابات",c:0xd0b03a,m:29},
  {n:"أشبال",c:0xd04a4a,m:52},{n:"كشافة",c:0x3aa0a0,m:48},
  {n:"كشاف متقدم",c:0x6a8a3a,m:27},{n:"جوالة",c:0xb06ad0,m:19}
];
const DISTRICT_R=112;
STAGE_DISTRICTS.forEach((d,i)=>{
  const a=(-105+i*(210/9))*Math.PI/180;
  d.x=Math.cos(a)*DISTRICT_R;d.z=Math.sin(a)*DISTRICT_R;
  d.h=Math.max(groundBase(d.x,d.z),4.2);
});
function nearDistrict(x,z,rad){
  for(let i=0;i<STAGE_DISTRICTS.length;i++){
    const d=STAGE_DISTRICTS[i];
    if(Math.hypot(x-d.x,z-d.z)<rad)return d;
  }
  return null;
}
function districtAt(x,z){return nearDistrict(x,z,17)}
function groundH(x,z){
  let h=groundBase(x,z);
  const park=PLACES.find(p=>p.id==="fun");if(park){const r=Math.hypot(x-park.x,z-park.z);if(r<15)h=PLATEAU;else if(r<23){const a=(23-r)/8;h=h*(1-a)+PLATEAU*a;}}
  for(let i=0;i<STAGE_DISTRICTS.length;i++){
    const d=STAGE_DISTRICTS[i];
    const dx=x-d.x,dz=z-d.z;
    if(dx*dx+dz*dz>60*60)continue;
    const ux=-d.x/DISTRICT_R,uz=-d.z/DISTRICT_R;
    const f=dx*ux+dz*uz,l=-dx*uz+dz*ux;
    /* القاع مسطّح أعمق ورا الحارة (الصفوف) وأوسع شوية على الجنب */
    const ff=f<0?f/1.95:f/1.0,ll=l/1.2;
    const dd=Math.sqrt(ff*ff+ll*ll);
    if(dd<28){
      let s=dd<17?1:1-(dd-17)/11;
      s=s*s*(3-2*s);
      h=h*(1-s)+d.h*s;
    }
  }
  return h;
}
function groundColor(h,slope,x,z){
  const c=new THREE.Color();
  if(h<0.9)c.setHSL(0.11,0.34,0.72);                                  // رمل
  else if(h<1.6)c.setHSL(0.11,0.30,0.66);
  else if(h<18){const g=fbm(x*0.09,z*0.09);c.setHSL(0.27-g*0.04,0.38,0.36+g*0.12)}  // عشب
  else if(h<40){const t=(h-18)/22;c.setHSL(0.25-0.03*t,0.24-0.10*t,0.33+0.05*t)}  // سفوح
  else if(h<86){const t=(h-40)/46;const v=fbm(x*0.035+4,z*0.035+8);c.setHSL(0.60,0.07+v*0.04,0.34+0.16*t+(v-0.5)*0.10)}    // صخر
  else {const t=Math.min(1,(h-86)/30);c.setHSL(0.58,0.05,0.74+0.22*t)} // ثلج
  if(slope>0.55&&h>6)c.lerp(new THREE.Color(0x6f7278),0.6);
  return c;
}
/* ---------- البناء ---------- */
function initScene(){
  renderer=new THREE.WebGLRenderer({antialias:window.devicePixelRatio<1.6,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.setSize(innerWidth,innerHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  document.body.insertBefore(renderer.domElement,document.getElementById('ui'));
  scene=new THREE.Scene();
  scene.fog=new THREE.Fog(0xb9d3ea,260,1100);
  camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,0.1,600);
  clock=new THREE.Clock();
  /* سماء */
  const skyGeo=new THREE.SphereGeometry(420,24,16);
  const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{tint:{value:new THREE.Color(0xffffff)}},
    vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:"uniform vec3 tint;varying vec3 vP;void main(){float h=normalize(vP).y;vec3 top=vec3(0.32,0.56,0.82);vec3 mid=vec3(0.72,0.83,0.92);vec3 bot=vec3(0.98,0.92,0.80);vec3 c=h>0.0?mix(mid,top,pow(h,0.7)):mix(mid,bot,pow(-h,0.6));gl_FragColor=vec4(c*tint,1.0);}"});
  scene.add(new THREE.Mesh(skyGeo,skyMat));
  /* إضاءة */
  const hemi=new THREE.HemisphereLight(0xcfe4f7,0x4c5a3c,0.95);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff2d8,1.15);sun.position.set(70,110,50);scene.add(sun);
  const fill=new THREE.DirectionalLight(0x9fc4e8,0.35);fill.position.set(-60,40,-70);scene.add(fill);
  LIGHTS={hemi:hemi,sun:sun,fill:fill,sky:skyMat,fog:scene.fog};
  buildTerrain();buildWater();buildTrees();if(typeof buildScatter==="function")buildScatter();if(typeof buildPlazaLife==="function")buildPlazaLife();buildCity();buildPlaces();buildHouse();buildCar();buildPlots();buildPlayer();if(typeof buildDistricts==="function")buildDistricts();
}
function buildTerrain(){
  const SIZE=620,SEG=165;
  const geo=new THREE.PlaneGeometry(SIZE,SIZE,SEG,SEG);
  geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,colors=[];
  const cArr=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    const h=groundH(x,z);pos.setY(i,h);
    const hx=groundH(x+1,z),hz=groundH(x,z+1);
    const slope=Math.min(1,(Math.abs(hx-h)+Math.abs(hz-h))*0.9);
    const c=groundColor(h,slope,x,z);
    cArr[i*3]=c.r;cArr[i*3+1]=c.g;cArr[i*3+2]=c.b;
  }
  geo.setAttribute('color',new THREE.BufferAttribute(cArr,3));
  geo.computeVertexNormals();
  const mat=new THREE.MeshLambertMaterial({vertexColors:true});
  const m=new THREE.Mesh(geo,mat);m.receiveShadow=false;scene.add(m);
}
function buildWater(){
  const g=new THREE.PlaneGeometry(900,900,1,1);g.rotateX(-Math.PI/2);
  const m=new THREE.MeshLambertMaterial({color:0x2f7fb8,transparent:true,opacity:0.86});
  const w=new THREE.Mesh(g,m);w.position.y=0.35;w.userData.water=true;scene.add(w);
}
/* ---------- أشجار ---------- */
let WORLD_FOREST=null;
function buildTrees(){
  let seed=179023;const rr=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);const rows=[];
  const N=420;
  const trunkG=new THREE.CylinderGeometry(0.22,0.32,2.2,5);
  const leafG=new THREE.ConeGeometry(1.5,3.4,6);
  const trunkM=new THREE.MeshLambertMaterial({color:0x6b4a2f});
  const leafM=new THREE.MeshLambertMaterial({color:0x2f6b3f});
  const t=new THREE.InstancedMesh(trunkG,trunkM,N),l=new THREE.InstancedMesh(leafG,leafM,N);
  const d=new THREE.Object3D();let k=0,guard=0;
  while(k<N&&guard<6000){
    guard++;
    const a=rr()*Math.PI*2, r=62+rr()*95;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    const h=groundH(x,z);
    if(h<1.2||h>24)continue;
    if(Math.hypot(x,z)<61)continue;
    if(nearDistrict(x,z,26))continue;
    const s=0.7+rr()*0.8;
    d.position.set(x,h+1.1*s,z);d.scale.set(s,s,s);d.rotation.set(0,rr()*6,0);d.updateMatrix();
    t.setMatrixAt(k,d.matrix);const trunk=d.matrix.clone();
    d.position.set(x,h+3.1*s,z);d.updateMatrix();l.setMatrixAt(k,d.matrix);rows.push({i:k,x,z,trunk,leaf:d.matrix.clone()});
    k++;
  }
  t.count=k;l.count=k;t.instanceMatrix.needsUpdate=true;l.instanceMatrix.needsUpdate=true;
  scene.add(t);scene.add(l);WORLD_FOREST={trunk:t,leaf:l,rows};
}

;

/* ---------- أدوات بناء ---------- */
function mat(c,extra){return new THREE.MeshLambertMaterial(Object.assign({color:c},extra||{}))}
function box(w,h,d,color,x,y,z,parent,noCol){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));
  m.position.set(x,y,z);(parent||scene).add(m);
  if(!noCol)colliders.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2});
  return m;
}
function wallSeg(x1,z1,x2,z2,h,color,parent,thick){
  const w=Math.abs(x2-x1)||(thick||0.4), d=Math.abs(z2-z1)||(thick||0.4);
  return box(w,h,d,color,(x1+x2)/2,PLATEAU+h/2,(z1+z2)/2,parent);
}
function labelSprite(text,color,bg,w){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(6,18,500,92,26);g.fill()}
  g.font="700 60px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.fillStyle=color||"#fff";g.fillText(text,256,66);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  s.scale.set(w||6,(w||6)/4,1);return s;
}

function labelPlane(text,color,bg,w){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const g=c.getContext('2d');
  if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(6,18,500,92,26);g.fill()}
  g.font="700 60px 'Noto Kufi Arabic',Tahoma,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.fillStyle=color||"#fff";g.fillText(text,256,66);
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=4;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w||2,(w||2)/4),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  return m;
}
function deskPlaque(text,w){
  const c=document.createElement('canvas');c.width=512;c.height=224;
  const g=c.getContext('2d');
  g.fillStyle="#f4d79a";g.beginPath();g.roundRect(4,4,504,216,16);g.fill();
  g.strokeStyle="#8a6a45";g.lineWidth=6;g.beginPath();g.roundRect(8,8,496,208,14);g.stroke();
  const words=String(text).trim().split(/\s+/);
  let lines;
  if(words.length<=1)lines=[words[0]||""];
  else{const h=Math.ceil(words.length/2);lines=[words.slice(0,h).join(" "),words.slice(h).join(" ")]}
  let fs=lines.length>1?86:100;
  const setF=()=>{g.font="700 "+fs+"px 'Noto Kufi Arabic',Tahoma,sans-serif"};
  setF();
  let mw=0;lines.forEach(l=>{mw=Math.max(mw,g.measureText(l).width)});
  if(mw>462){fs=Math.floor(fs*462/mw);setF()}
  g.fillStyle="#0e1a2f";g.textAlign="center";g.textBaseline="middle";
  const lh=fs*1.16,y0=112-(lines.length-1)*lh/2;
  lines.forEach((l,i)=>g.fillText(l,256,y0+i*lh));
  const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,w*224/512),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
}
function headOn(p,o){
  const r=o.r,y=o.y,z=o.z||0,sk=o.skin||0xc99a6b;
  const head=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),mat(sk));
  head.position.set(0,y,z);head.scale.set(0.94,1.12,0.96);p.add(head);
  if(o.hair!==false){
    const hair=new THREE.Mesh(new THREE.SphereGeometry(r*1.02,12,8,0,Math.PI*2,0,Math.PI*0.38),mat(o.hair||0x2a1f18));
    hair.position.set(0,y+r*0.05,z-r*0.03);hair.scale.set(0.96,1.12,0.98);p.add(hair);
  }
  const eyeM=new THREE.MeshBasicMaterial({color:0x14100d});
  [-1,1].forEach(s=>{
    const e=new THREE.Mesh(new THREE.SphereGeometry(r*0.145,8,6),eyeM);
    e.position.set(s*r*0.30,y+r*0.15,z+r*0.86);p.add(e);
  });
  const nose=new THREE.Mesh(new THREE.SphereGeometry(r*0.14,6,6),mat(sk));
  nose.position.set(0,y-r*0.06,z+r*0.92);p.add(nose);
  const mouth=new THREE.Mesh(new THREE.SphereGeometry(r*0.22,8,6),new THREE.MeshBasicMaterial({color:0x7c3f34}));
  mouth.position.set(0,y-r*0.36,z+r*0.84);mouth.scale.set(1,0.28,0.5);p.add(mouth);
  return head;
}
function seatedFigure(color,x,z,ry){
  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xc99a6b;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.66,0.3),mat(color));torso.position.set(0,0.98,0);p.add(torso);
  headOn(p,{r:0.125,y:1.44,z:0.02,skin:skin});
  [-0.34,0.34].forEach(sx=>{
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.52,0.14),mat(color));a.position.set(sx,1.0,0.02);p.add(a);
    const h=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.34,0.13),mat(skin));h.position.set(sx,0.72,0.2);p.add(h)});
  [-0.15,0.15].forEach(sx=>{
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.16,0.46),mat(0x2b3242));l.position.set(sx,0.55,0.16);p.add(l);
    const sh2=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.5,0.16),mat(0x2b3242));sh2.position.set(sx,0.28,0.3);p.add(sh2)});
  p.userData.base=ry;p.userData.sway=Math.random()*6.28;
  scene.add(p);figures.push(p);return p;
}
function walkerFigure(color,x,z,ry){
  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xc99a6b;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.62,0.28),mat(color));torso.position.set(0,1.12,0);p.add(torso);
  headOn(p,{r:0.125,y:1.555,z:0.01,skin:skin});
  const arms=[],legs=[];
  [-0.32,0.32].forEach(sx=>{
    const ag=new THREE.Group();ag.position.set(sx,1.34,0);
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.54,0.13),mat(color));a.position.set(0,-0.27,0);ag.add(a);
    const hd=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,0.12),mat(skin));hd.position.set(0,-0.56,0);ag.add(hd);
    p.add(ag);arms.push(ag)});
  [-0.14,0.14].forEach(sx=>{
    const lg=new THREE.Group();lg.position.set(sx,0.8,0);
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.78,0.17),mat(0x2b3242));l.position.set(0,-0.4,0);lg.add(l);
    p.add(lg);legs.push(lg)});
  p.userData={arms:arms,legs:legs,path:null,loop:0,speed:0.6,phase:Math.random()*6.28};
  scene.add(p);walkers.push(p);return p;
}
function addDoor(x,z,w,h,ry,color,parent){
  const pivot=new THREE.Group();pivot.position.set(x,PLATEAU,z);pivot.rotation.y=ry;
  const panel=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.1),mat(color));
  panel.position.set(w/2,h/2,0);pivot.add(panel);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),mat(0xd4a24a));
  knob.position.set(w-0.18,h/2,0.09);pivot.add(knob);
  (parent||scene).add(pivot);
  doors.push({pivot,x,z,r:4.6,base:ry,open:0});
  return pivot;
}
function shadowBlob(r,x,z,parent){
  const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.22,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(x,PLATEAU+0.02,z);(parent||scene).add(m);return m;
}
/* ---------- مكاتب الإدارة ---------- */
function innerWall(g,cx,cz,w,h,ry,color){
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat(color||0xf2ead8));
  p.position.set(cx,PLATEAU+h/2,cz);p.rotation.y=ry;g.add(p);return p;
}
const OFFICES=[
  {id:"adm",name:"الإدارة",role:"قائد عام المجموعة",color:0x3f6f9e,accent:0x2c5175,x:0,z:-30,rot:0,icon:"🏛️"},
  {id:"sec",name:"السكرتارية",role:"السكرتير العام",color:0x5b7fa8,accent:0x3d5f85,x:-28,z:-6,rot:Math.PI/2,icon:"📝"},
  {id:"fin",name:"المالية",role:"المسؤول المالي",color:0x8a6a3f,accent:0x6b4f2c,x:28,z:-6,rot:-Math.PI/2,icon:"💰"},
  {id:"med",name:"الميديا",role:"مسؤول الميديا",color:0x6a5b8a,accent:0x4c4066,x:0,z:34,rot:Math.PI,icon:"📸"}
];
function buildCity(){
  /* أرضية الساحة */
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(19,32),mat(0xcdc4ae));
  plaza.rotation.x=-Math.PI/2;plaza.position.y=PLATEAU+0.03;scene.add(plaza);
  const ring=new THREE.Mesh(new THREE.RingGeometry(19,20.4,40),mat(0xa89c80));
  ring.rotation.x=-Math.PI/2;ring.position.y=PLATEAU+0.04;scene.add(ring);
  /* نافورة */
  const f=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.8,0.9,16),mat(0xbfb59b));
  f.position.set(0,PLATEAU+0.45,0);scene.add(f);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(2.9,2.9,0.2,16),new THREE.MeshLambertMaterial({color:0x4aa3c9,transparent:true,opacity:.85}));
  w.position.set(0,PLATEAU+0.86,0);scene.add(w);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.42,1.3,10),mat(0xd6cdb4));
  col.position.set(0,PLATEAU+1.5,0);scene.add(col);
  colliders.push({x1:-3.6,x2:3.6,z1:-3.6,z2:3.6});
  /* ممرات */
  const pathMat=mat(0xbdb298);
  [[0,-1,4,44],[0,1,44,4]].forEach(()=>{});
  const p1=new THREE.Mesh(new THREE.PlaneGeometry(6,64),pathMat);p1.rotation.x=-Math.PI/2;p1.position.set(0,PLATEAU+0.02,-16);scene.add(p1);
  const p2=new THREE.Mesh(new THREE.PlaneGeometry(64,6),pathMat);p2.rotation.x=-Math.PI/2;p2.position.set(0,PLATEAU+0.02,-6);scene.add(p2);
  OFFICES.forEach(o=>office(o));
  /* لوحة عالم المجرة */
  const sign=labelSprite("عالم المجرة","#f4d79a","#0e1a2f",5.4);sign.position.set(0,PLATEAU+11.6,-27);scene.add(sign);
  /* نخيل حول الساحة */
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2, r=24;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.34,4.4,6),mat(0x7a5a37));
    tr.position.set(x,PLATEAU+2.2,z);scene.add(tr);
    for(let j=0;j<5;j++){const lf=new THREE.Mesh(new THREE.ConeGeometry(1.5,0.5,4),mat(0x2f6b3f));
      const ang=j/5*Math.PI*2;lf.position.set(x+Math.cos(ang)*0.9,PLATEAU+4.3,z+Math.sin(ang)*0.9);
      lf.rotation.z=0.6;lf.rotation.y=ang;scene.add(lf)}
    colliders.push({x1:x-.4,x2:x+.4,z1:z-.4,z2:z+.4});
  }
}
function office(o){
  const W=13,D=11,H=5.4,th=0.35,dw=3.2;
  const g=new THREE.Group();scene.add(g);
  const x0=o.x,z0=o.z;
  const x1=x0-W/2,x2=x0+W/2,z1=z0-D/2,z2=z0+D/2;
  /* اتجاه الباب ناحية الساحة */
  const dir=Math.abs(o.z)>=Math.abs(o.x)?(o.z>0?"-z":"+z"):(o.x>0?"-x":"+x");
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xd8cfba));
  floor.position.set(x0,PLATEAU+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.2,0.5,D+1.2),mat(o.accent));
  roof.position.set(x0,PLATEAU+H+0.25,z0);g.add(roof);
  const seg=(ax,az,bx,bz)=>{const w=Math.abs(bx-ax)||th,d=Math.abs(bz-az)||th;
    box(w,H,d,o.color,(ax+bx)/2,PLATEAU+H/2,(az+bz)/2,g)};
  /* جدار فيه باب: جزئين + عتبة */
  function doorWall(ax,az,bx,bz,horizontal){
    const len=horizontal?Math.abs(bx-ax):Math.abs(bz-az);
    const a=horizontal?Math.min(ax,bx):Math.min(az,bz);
    const mid=a+len/2, g1=mid-dw/2, g2=mid+dw/2;
    if(horizontal){seg(a,az,g1,bz);seg(g2,az,a+len,bz);
      box(dw,H-2.5,th,o.color,mid,PLATEAU+2.5+(H-2.5)/2,az,g,true)}
    else{seg(ax,a,bx,g1);seg(ax,g2,bx,a+len);
      box(th,H-2.5,dw,o.color,ax,PLATEAU+2.5+(H-2.5)/2,mid,g,true)}
    return {x:horizontal?mid:ax,z:horizontal?az:mid};
  }
  let door;
  if(dir==="+z"){seg(x1,z2,x0-dw/2,z2);seg(x0+dw/2,z2,x2,z2);box(dw,H-2.5,th,o.color,x0,PLATEAU+2.5+(H-2.5)/2,z2,g,true);
    door={x:x0,z:z2,ox:0,oz:1}}
  else if(dir==="-z"){seg(x1,z1,x0-dw/2,z1);seg(x0+dw/2,z1,x2,z1);box(dw,H-2.5,th,o.color,x0,PLATEAU+2.5+(H-2.5)/2,z1,g,true);
    door={x:x0,z:z1,ox:0,oz:-1}}
  else if(dir==="+x"){seg(x2,z1,x2,z0-dw/2);seg(x2,z0+dw/2,x2,z2);box(th,H-2.5,dw,o.color,x2,PLATEAU+2.5+(H-2.5)/2,z0,g,true);
    door={x:x2,z:z0,ox:1,oz:0}}
  else {seg(x1,z1,x1,z0-dw/2);seg(x1,z0+dw/2,x1,z2);box(th,H-2.5,dw,o.color,x1,PLATEAU+2.5+(H-2.5)/2,z0,g,true);
    door={x:x1,z:z0,ox:-1,oz:0}}
  /* باقي الجدران */
  if(dir!=="+z")seg(x1,z2,x2,z2);
  if(dir!=="-z")seg(x1,z1,x2,z1);
  if(dir!=="+x")seg(x2,z1,x2,z2);
  if(dir!=="-x")seg(x1,z1,x1,z2);
  /* شبابيك على الجدار المقابل */
  const bx0=door.ox!==0?x0+(door.ox>0?-1:1)*0: x0, bz0=0;
  /* بطانة داخلية فاتحة */
  const IH=H-0.1,cream=0xf3ecdb;
  innerWall(g,x0,z1+th/2+0.05,W-th,IH,0,cream);
  innerWall(g,x1+th/2+0.05,z0,D-th,IH,Math.PI/2,cream);
  innerWall(g,x2-th/2-0.05,z0,D-th,IH,-Math.PI/2,cream);
  if(dir==="+z"){innerWall(g,(x1+door.x-dw/2)/2,z2-th/2-0.05,(door.x-dw/2)-x1,IH,Math.PI,cream);innerWall(g,(door.x+dw/2+x2)/2,z2-th/2-0.05,x2-(door.x+dw/2),IH,Math.PI,cream)}
  else if(dir==="-z"){innerWall(g,(x1+door.x-dw/2)/2,z1+th/2+0.05,(door.x-dw/2)-x1,IH,0,cream);innerWall(g,(door.x+dw/2+x2)/2,z1+th/2+0.05,x2-(door.x+dw/2),IH,0,cream)}
  else if(dir==="+x"){innerWall(g,x2-th/2-0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,-Math.PI/2,cream);innerWall(g,x2-th/2-0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,-Math.PI/2,cream)}
  else{innerWall(g,x1+th/2+0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,Math.PI/2,cream);innerWall(g,x1+th/2+0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,Math.PI/2,cream)}
  /* سجادة */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(6,4.4),mat(o.accent));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0-door.ox*1.2,PLATEAU+0.32,z0-door.oz*1.2);g.add(rug);
  /* مكتب في مواجهة الباب */
  const dxk=x0-door.ox*3.4, dzk=z0-door.oz*3.4;
  const desk=box(door.oz?3.8:1.5,0.18,door.oz?1.5:3.8,0x8a6a3f,dxk,PLATEAU+1.12,dzk,g,true);
  colliders.push({x1:dxk-(door.oz?1.95:0.85),x2:dxk+(door.oz?1.95:0.85),z1:dzk-(door.oz?0.85:1.95),z2:dzk+(door.oz?0.85:1.95)});
  {const bw=door.oz!==0?1.9:0.3,bd=door.oz!==0?0.3:1.9;
   const bcx=dxk+door.ox*1.15,bcz=dzk+door.oz*1.15;
   colliders.push({x1:bcx-bw,x2:bcx+bw,z1:bcz-bd,z2:bcz+bd});}
  /* نجفة وإضاءة داخلية */
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,PLATEAU+H-0.75,z0);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.5,34,0);pl.position.set(x0,PLATEAU+H-1.1,z0);g.add(pl);
  [[-1.8,-0.7],[1.8,-0.7],[-1.8,0.7],[1.8,0.7]].forEach(([ax,az])=>{
    const leg=new THREE.Mesh(new THREE.BoxGeometry(0.16,1.05,0.16),mat(0x6b4f2c));
    leg.position.set(dxk+(door.oz?ax:az),PLATEAU+0.6,dzk+(door.oz?az:ax));g.add(leg)});
  /* رفوف ولوحة */
  box(3.2,2.2,0.5,0x6b4f2c,x0+W/2-1.5,PLATEAU+1.1,z0,g);
  box(0.12,1.4,3.2,0x1d3550,x0-W/2+0.35,PLATEAU+2.8,z0,g,true);
  /* لوحة صغيرة على سطح المكتب مائلة ناحية القاعد */
  const np=deskPlaque(o.role,0.30);
  np.position.set(dxk-door.ox*0.55,PLATEAU+1.36,dzk-door.oz*0.55);
  np.rotation.order="YXZ";np.rotation.y=Math.atan2(door.ox,door.oz);np.rotation.x=-0.349;g.add(np);
  /* لافتة على الحيطة فوق المكتب بتتقري من الباب */
  const ws=labelPlane(o.role,"#ffffff","#1b2c46",2.3);
  ws.position.set(dxk-door.ox*1.85,PLATEAU+3.9,dzk-door.oz*1.85);
  ws.rotation.y=Math.atan2(door.ox,door.oz);g.add(ws);
  /* الكراسي: لأصحاب المقر بس — مفيش حد غريب قاعد جوا */

  const s2=labelSprite(o.name,"#ffffff","#1b2c46",3.6);
  s2.position.set(door.x+door.ox*1.6,PLATEAU+H+1.45,door.z+door.oz*1.6);g.add(s2);
  o.door=door;o.center={x:x0,z:z0};
  /* باب مقفول بيسد الفتحة — مفيش حد يشوف اللي جوه من برّه */
  {const pw=door.oz!==0?dw:th,pd=door.oz!==0?th:dw;
   const pn=box(pw,2.5,pd,0x2f3c4e,door.x+door.ox*0.04,PLATEAU+1.25,door.z+door.oz*0.04,g,true);
   if(typeof doorMat==="function")pn.material=doorMat();
   const base=new THREE.Group(),hinge=new THREE.Group(),ry=Math.atan2(door.ox,door.oz);base.position.set(door.x,PLATEAU,door.z);base.rotation.y=ry;g.add(base);hinge.position.set(-dw/2,0,.03);base.add(hinge);pn.removeFromParent();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,2.5,.12),pn.material);leaf.position.set(dw/2,1.25,0);hinge.add(leaf);doorPanels.push({m:hinge,door});}
  footprints.push({x1:x1-0.4,x2:x2+0.4,z1:z1-0.4,z2:z2+0.4});
}
function seatOfficeStaff(o,dxk,dzk,door){
  const types=(o.id==="adm")?["owner","adm"]:(o.id==="sec"?["sec"]:(o.id==="fin"?["fin"]:["med"]));
  const list=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n&&types.indexOf(s.t)>=0);
  if(!list.length)return;
  const ry=Math.atan2(door.ox,door.oz);
  const px=door.oz,pz=door.ox;
  list.slice(0,2).forEach((s,i)=>{
    const off=1.62,i2=(i===0?2.25:-2.25);
    const fx=dxk-door.ox*off+px*i2, fz=dzk-door.oz*off+pz*i2;
    const fg=seatedFigure(i===0?o.accent:0x8a6a3f,fx,fz,ry);fg.userData.person=s;fg.userData.desk=o.id;
    if(true){
      const ch=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.1,0.7),mat(0x2c5175));
      ch.position.set(fx,PLATEAU+0.6,fz);scene.add(ch);
    }
    const nm=String(s.n).trim().split(/\s+/).slice(0,2).join(" ");
    const lb=labelSprite(nm,"#eaf2ff","#16263ce0",2.2);
    lb.position.set(fx,PLATEAU+2.15,fz);scene.add(lb);
  });
}
/* ---------- البيت ---------- */
const HOUSE={x:34,z:26,w:18,d:15,rooms:[]};
function buildHouse(){
  const {x:x0,z:z0,w:W,d:D}=HOUSE,H=4.3,th=0.3;
  const g=new THREE.Group();scene.add(g);
  const y=PLATEAU;
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xd9c9a8));floor.position.set(x0,y+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.4,0.45,D+1.4),mat(0x8c5a3c));roof.position.set(x0,y+H+0.2,z0);g.add(roof);
  const xL=x0-W/2,xR=x0+W/2,zF=z0+D/2,zB=z0-D/2;
  const wallC=0xe4d7bd;
  /* الجدران الخارجية + باب أمامي */
  const dw=2.8;
  wallSeg(xL,zF,x0-dw/2,zF,H,wallC,g,th);
  wallSeg(x0+dw/2,zF,xR,zF,H,wallC,g,th);
  wallSeg(xL,zB,xR,zB,H,0xdcd0b4,g,th);
  wallSeg(xL,zB,xL,zF,H,0xe8ddc4,g,th);
  wallSeg(xR,zB,xR,zF,H,0xe8ddc4,g,th);
  box(dw,H-2.4,th,wallC,x0,y+2.4+(H-2.4)/2,zF,g,true);
  /* صالة في المقدمة + غرفتين + مطبخ وحمام */
  const zSplit=z0+2, dwo=1.15;
  const dxl=x0-2.6, dxr=x0+2.6;
  const wC1=0xf0e6d0,wC2=0xe8dcc2,wC3=0xf5eddb;
  wallSeg(xL,zSplit,dxl-dwo/2,zSplit,H,wC1,g,th);
  wallSeg(dxl+dwo/2,zSplit,dxr-dwo/2,zSplit,H,wC1,g,th);
  wallSeg(dxr+dwo/2,zSplit,xR,zSplit,H,wC1,g,th);
  box(dwo,H-2.4,th,wC1,dxl,y+2.4+(H-2.4)/2,zSplit,g,true);
  box(dwo,H-2.4,th,wC1,dxr,y+2.4+(H-2.4)/2,zSplit,g,true);
  wallSeg(x0,zB,x0,zSplit,H,wC2,g,th);
  const zMid=z0-4;
  wallSeg(xL,zMid,dxl-dwo/2,zMid,H,wC2,g,th);
  wallSeg(dxl+dwo/2,zMid,dxr-dwo/2,zMid,H,wC2,g,th);
  wallSeg(dxr+dwo/2,zMid,xR,zMid,H,wC2,g,th);
  box(dwo,H-2.4,th,wC2,dxl,y+2.4+(H-2.4)/2,zMid,g,true);
  box(dwo,H-2.4,th,wC2,dxr,y+2.4+(H-2.4)/2,zMid,g,true);
  /* أبواب الغرف والمطبخ والحمام */
  addDoor(dxl-dwo/2+0.04,zSplit,dwo-0.12,2.3,0,0xc08a52,g);
  addDoor(dxr-dwo/2+0.04,zSplit,dwo-0.12,2.3,0,0xc08a52,g);
  addDoor(dxl-dwo/2+0.04,zMid,dwo-0.12,2.3,0,0xb8905c,g);
  addDoor(dxr-dwo/2+0.04,zMid,dwo-0.12,2.3,0,0xb8905c,g);
  addDoor(x0-dw/2,zF,dw-0.14,2.35,0,0x7a5a37,g);
  /* شبابيك بإطارات وستائر */
  function windowAt(cx,cz,vert){
    const fw=vert?0.16:1.9, fd=vert?1.9:0.16;
    box(fw+0.16,1.5,fd+0.16,0x8a6a45,cx,y+2.5,cz,g,true);
    box(vert?0.24:1.55,1.2,vert?1.55:0.24,0xa8cfe8,cx,y+2.5,cz,g,true);
    if(vert){[-1.12,1.12].forEach(dz=>box(0.1,2.0,0.3,0x9e5a4a,cx+(cx>x0?0.16:-0.16),y+2.6,cz+dz,g,true))}
    else{[-1.12,1.12].forEach(dxx=>box(0.3,2.0,0.1,0x9e5a4a,cx+dxx,y+2.6,cz+(cz>z0?0.16:-0.16),g,true))}
  }
  windowAt(x0-5.6,zF,false);windowAt(x0+5.6,zF,false);
  windowAt(xL,z0+4.0,true);windowAt(xR,z0+4.0,true);
  windowAt(xL,z0-2.6,true);windowAt(xR,z0-2.6,true);
  windowAt(x0-4.6,zB,false);windowAt(x0+4.6,zB,false);
  /* سجاد */
  const rug=(cx,cz,rw,rd,col)=>{const r=new THREE.Mesh(new THREE.PlaneGeometry(rw,rd),mat(col));
    r.rotation.x=-Math.PI/2;r.position.set(cx,y+0.33,cz);g.add(r)};
  rug(x0-2.2,z0+4.7,4.2,3.0,0x8a4a4a);
  rug(x0-5.0,z0-0.6,3.4,2.4,0x4f6a8a);
  rug(x0+5.0,z0-0.6,3.4,2.4,0x6a4f7a);
  /* أثاث الصالة */
  box(4.4,0.7,1.6,0x7a4a3a,x0-3.6,y+0.5,z0+4.4,g);
  box(1.6,0.45,3.4,0x8a5a44,x0-6.4,y+0.42,z0+4.6,g);
  box(2.2,0.55,1.4,0x6b4f2c,x0+1.6,y+0.42,z0+4.2,g);
  /* مطبخ (شمال غرب) */
  box(5.2,0.9,1.2,0xb9b2a4,x0-4.6,y+0.75,zB+1,g);
  box(1.2,0.9,4.2,0xb9b2a4,xL+1,y+0.75,z0-6.4,g);
  box(0.9,0.35,0.7,0x9aa3ad,x0-4.6,y+1.35,zB+1,g,true);
  /* حمام (شمال شرق) */
  box(0.8,0.6,1.1,0xffffff,x0+5.6,y+0.5,zB+1.4,g,true);
  box(1.0,0.25,0.8,0xffffff,x0+3.2,y+0.9,zB+1,g,true);
  box(1.6,0.55,0.9,0xdff0f5,x0+5.4,y+0.5,z0-1.4,g,true);
  /* سرير في الغرفة اليمين */
  box(2.4,0.55,3.6,0x8a6a9a,xR-2.2,y+0.45,z0-0.4,g);
  box(2.4,0.35,1.2,0xdfe6f0,xR-2.2,y+0.9,z0-1.6,g,true);
  box(2.4,0.12,0.9,0x7a4a5a,xR-2.2,y+0.98,z0+0.6,g,true);
  /* سرير في الغرفة الشمال */
  box(2.4,0.55,3.6,0x7a8a9a,xL+2.4,y+0.45,z0-0.4,g);
  box(2.4,0.35,1.2,0xdfe6f0,xL+2.4,y+0.9,z0-1.6,g,true);
  box(2.4,0.12,0.9,0x4a5a7a,xL+2.4,y+0.98,z0+0.6,g,true);
  /* طاولة وكراسي في الصالة */
  box(2.2,0.14,1.2,0x8a5a44,x0-3.4,y+0.72,z0+2.9,g);
  [[-1.2,0],[1.2,0],[0,-0.9],[0,0.9]].forEach(([ax,az])=>{
    box(0.46,0.1,0.46,0x6b4f2c,x0-3.4+ax,y+0.48,z0+2.9+az,g,true);
    box(0.46,0.5,0.1,0x6b4f2c,x0-3.4+ax,y+0.72,z0+2.9+az+(az>0?-0.18:0.18),g,true)});
  /* تليفزيون على الحيطة */
  box(1.9,1.1,0.12,0x1d3550,x0+6.4,y+1.7,z0+2.6,g,true);
  /* ثلاجة ودواليب المطبخ */
  box(0.95,1.9,0.9,0xe8e8ea,x0-7.6,y+0.95,zB+1.6,g);
  box(4.6,0.72,0.5,0xb9b2a4,x0-4.6,y+2.05,zB+0.55,g,true);
  box(0.5,0.72,3.6,0xb9b2a4,xL+0.55,y+2.05,z0-6.4,g,true);
  /* كومودينات ودولاب */
  box(0.9,0.55,0.6,0x6b4f2c,xR-4.0,y+0.28,z0+0.9,g,true);
  box(0.9,0.55,0.6,0x6b4f2c,xL+4.2,y+0.28,z0+0.9,g,true);
  box(1.7,2.0,0.6,0x8a6a45,xL+0.55,y+1.0,z0-0.9,g);
  /* لافتة البيت */
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,y+H-0.7,z0+4);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.7,36,0);pl.position.set(x0,y+H-1,z0+3);g.add(pl);
  const s=labelSprite("بيت المجرة","#fff","#8c5a3c",5);
  s.position.set(x0,y+H+1.3,zF+0.8);g.add(s);
  HOUSE.door={x:x0,z:zF+0.4};
  footprints.push({x1:xL-0.4,x2:xR+0.4,z1:zB-0.4,z2:zF+0.4});
}

;

/* ---------- العربية ---------- */
const CAR={x:7,z:9,a:Math.PI,sp:0,driving:false,group:null};
function buildCar(){
  const g=new THREE.Group();scene.add(g);CAR.group=g;
  CAR.bodyMat=new THREE.MeshLambertMaterial({color:0xc2453f});
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.75,4.4),CAR.bodyMat);
  body.position.y=0.85;g.add(body);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.85,0.7,2.2),mat(0x1e2a3a));
  cabin.position.set(0,1.45,-0.2);g.add(cabin);
  CAR.hoodMat=new THREE.MeshLambertMaterial({color:0xa83a35});
  const hood=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.28,1.3),CAR.hoodMat);
  hood.position.set(0,1.24,1.6);g.add(hood);
  const glassM=new THREE.MeshLambertMaterial({color:0x8fc4dd,transparent:true,opacity:.75});
  const wsh=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.55,0.08),glassM);wsh.position.set(0,1.5,1.0);wsh.rotation.x=-0.35;g.add(wsh);
  const rsh=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.5,0.08),glassM);rsh.position.set(0,1.5,-1.3);rsh.rotation.x=0.3;g.add(rsh);
  const wheelG=new THREE.CylinderGeometry(0.45,0.45,0.32,10);
  const wheelM=mat(0x1a1a1a);
  [[-1.02,1.45],[1.02,1.45],[-1.02,-1.45],[1.02,-1.45]].forEach(([dx,dz])=>{
    const w=new THREE.Mesh(wheelG,wheelM);w.rotation.z=Math.PI/2;w.position.set(dx,0.45,dz);g.add(w)});
  [[-0.7,2.2],[0.7,2.2]].forEach(([dx,dz])=>{
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.2,0.1),mat(0xfff2c0));l.position.set(dx,0.95,dz);g.add(l)});
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.6,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=0.06;shadow.scale.set(1.2,1.8,1);g.add(shadow);
  const tag=labelSprite("عربيتك","#d9f5e0","#1d4a2f",2.4);
  tag.position.set(0,2.9,0);tag.visible=false;g.add(tag);CAR.ownerTag=tag;
  g.position.set(CAR.x,PLATEAU,CAR.z);g.rotation.y=CAR.a;
}
function applyCar(where){
  if(!CAR||!CAR.group)return;
  const c=STATE.car;
  if(CAR.bodyMat)CAR.bodyMat.color.setHex(c?c.color:0xc2453f);
  if(CAR.hoodMat){const hc=new THREE.Color(c?c.color:0xc2453f);hc.multiplyScalar(0.82);CAR.hoodMat.color.copy(hc)}
  if(CAR.ownerTag)CAR.ownerTag.visible=!!c;
  if(where&&c){
    const hd=(where==="house"&&typeof myHouseDoor==="function")?myHouseDoor():null;
    if(hd){CAR.x=hd.x+Math.sin(hd.ry)*5.2;CAR.z=hd.z+Math.cos(hd.ry)*5.2;CAR.a=hd.ry}
    else{CAR.x=18;CAR.z=12;CAR.a=Math.PI}
    CAR.sp=0;
    CAR.group.position.set(CAR.x,groundH(CAR.x,CAR.z)+0.02,CAR.z);
    CAR.group.rotation.y=CAR.a;
  }
}
/* ---------- قطع الأرض ---------- */
const PLOT_PRICE=1200;
const BUILD_SIZES=[
 {name:"بيت صغير",price:2000,w:6.4,d:5.4,h:3.2},
 {name:"بيت متوسط",price:3500,w:8.6,d:7.2,h:4.2},
 {name:"بيت كبير",price:5000,w:11.4,d:9.2,h:5.2}
];
const buildParts={};
function plotBuild(i){return STATE.builds&&STATE.builds[i]}
function buildStage(b){if(!b)return -1;const el=(Date.now()-b.t0)/1000;return el<7?0:(el<15?1:2)}
function makeBuild(g,i,x,z){
  const b=plotBuild(i),S=BUILD_SIZES[b.size]||BUILD_SIZES[1];
  const sz=Math.max(0,Math.min(2,b.size|0));
  const found=new THREE.Group();g.add(found);
  const slab=new THREE.Mesh(new THREE.BoxGeometry(S.w+0.9,0.4,S.d+0.9),mat(0xb9b2a4));
  slab.position.set(x,groundH(x,z)+0.2,z);found.add(slab);
  const walls=new THREE.Group();g.add(walls);
  const roof=new THREE.Group();g.add(roof);
  const col=0xe4d7bd,wh=S.h,yb=groundH(x,z)+0.4;
  const put=(w,h,d,c,px,py,pz,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);(par||walls).add(m);return m};
  const winAt=(wx,wy,wz,wide,vert)=>{
    if(vert){put(0.16,1.4,wide+0.24,0x8a6a45,wx,wy,wz);put(0.09,1.1,wide,0xa8cfe8,wx,wy,wz)}
    else{put(wide+0.24,1.4,0.16,0x8a6a45,wx,wy,wz);put(wide,1.1,0.09,0xa8cfe8,wx,wy,wz)}
  };
  const sideWalls=()=>{
    put(S.w,wh,0.3,col,x,yb+wh/2,z-S.d/2);
    put(0.3,wh,S.d,col,x-S.w/2,yb+wh/2,z);
    put(0.3,wh,S.d,col,x+S.w/2,yb+wh/2,z);
  };
  const doorFront=(gw,dh)=>{
    const segW=(S.w-gw)/2;
    [-1,1].forEach(sg=>put(segW,wh,0.3,col,x+sg*(gw/2+segW/2),yb+wh/2,z+S.d/2));
    put(gw,wh-dh,0.3,col,x,yb+dh+(wh-dh)/2,z+S.d/2);
    put(gw-0.1,dh-0.1,0.16,0x6b4f2c,x,yb+dh/2-0.05,z+S.d/2);
  };
  if(sz===0){
    sideWalls();doorFront(1.5,2.1);
    put(S.w+0.6,0.3,S.d+0.6,0xb9b2a4,x,yb+wh+0.15,z,roof);
    [[0,-S.d/2-0.2],[0,S.d/2+0.2]].forEach(([dx,dz])=>put(S.w+0.6,0.5,0.22,0xd9cfbb,x+dx,yb+wh+0.55,z+dz,roof));
    [-1,1].forEach(sg=>put(0.22,0.5,S.d+0.6,0xd9cfbb,x+sg*(S.w/2+0.2),yb+wh+0.55,z,roof));
    winAt(x-S.w/2,yb+1.7,z-0.8,1.1,true);
    winAt(x+S.w/2,yb+1.7,z+0.6,1.1,true);
  } else if(sz===1){
    sideWalls();doorFront(1.8,2.2);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(Math.max(S.w,S.d)*0.78,2.3,4),mat(0x8c5a3c));
    cone.position.set(x,yb+wh+1.15,z);cone.rotation.y=Math.PI/4;roof.add(cone);
    put(2.6,0.22,1.5,0xd9cfbb,x,yb+2.9,z+S.d/2+0.75);
    [-1,1].forEach(sg=>put(0.18,1.0,0.18,0x8a6a45,x+sg*1.15,yb+3.4,z+S.d/2+1.35));
    put(2.6,0.16,1.5,0x8c5a3c,x,yb+3.95,z+S.d/2+0.75);
    winAt(x-S.w/2,yb+1.8,z-1.1,1.2,true);
    winAt(x+S.w/2,yb+1.8,z+1.1,1.2,true);
    winAt(x-1.9,yb+1.8,z-S.d/2,1.1,false);
    winAt(x+1.9,yb+1.8,z-S.d/2,1.1,false);
  } else {
    const h1=3.0,h2=2.3;
    put(S.w,h1,0.3,col,x,yb+h1/2,z-S.d/2);
    put(0.3,h1,S.d,col,x-S.w/2,yb+h1/2,z);
    put(0.3,h1,S.d,col,x+S.w/2,yb+h1/2,z);
    const gw=2.2,segW=(S.w-gw)/2;
    [-1,1].forEach(sg=>put(segW,h1,0.3,col,x+sg*(gw/2+segW/2),yb+h1/2,z+S.d/2));
    put(gw,h1-2.3,0.3,col,x,yb+2.3+(h1-2.3)/2,z+S.d/2);
    put(gw-0.1,2.2,0.16,0x6b4f2c,x,yb+1.1,z+S.d/2);
    put(S.w+0.5,0.3,S.d+0.5,0xd9cfbb,x,yb+h1+0.15,z);
    const y2=yb+h1+0.3;
    put(S.w*0.86,h2,0.3,col,x,y2+h2/2,z-S.d*0.36);
    put(0.3,h2,S.d*0.72,col,x-S.w*0.43,y2+h2/2,z);
    put(0.3,h2,S.d*0.72,col,x+S.w*0.43,y2+h2/2,z);
    put(S.w*0.86,h2,0.3,col,x,y2+h2/2,z+S.d*0.36);
    put(S.w*0.7,0.24,1.5,0xd9cfbb,x,y2+0.12,z+S.d*0.36+0.9);
    for(let k=-2;k<=2;k++)put(0.1,0.9,0.1,0x8a6a45,x+k*S.w*0.14,y2+0.7,z+S.d*0.36+1.6);
    put(S.w*0.7,0.12,0.14,0x8a6a45,x,y2+1.15,z+S.d*0.36+1.6);
    const cone2=new THREE.Mesh(new THREE.ConeGeometry(S.w*0.62,2.2,4),mat(0x8c5a3c));
    cone2.position.set(x,y2+h2+1.1,z);cone2.rotation.y=Math.PI/4;roof.add(cone2);
    winAt(x-S.w/2,yb+1.9,z-1.2,1.2,true);
    winAt(x+S.w/2,yb+1.9,z-1.2,1.2,true);
    winAt(x-S.w/2,yb+1.9,z+1.6,1.2,true);
    winAt(x+S.w/2,yb+1.9,z+1.6,1.2,true);
    winAt(x-S.w*0.43,y2+1.2,z,1.0,true);
    winAt(x+S.w*0.43,y2+1.2,z,1.0,true);
    winAt(x,y2+1.2,z-S.d*0.36,1.4,false);
  }
  const tag=new THREE.Group();g.add(tag);
  const t1=labelSprite("قيد البناء 🏗️","#1b1405","#f4d79a",3.6);t1.position.set(x,PLATEAU+S.h+2.8,z);tag.add(t1);
  const t2=labelSprite("بيتك ✅","#d9f5e0","#1d4a2f",3.2);t2.position.set(x,PLATEAU+S.h+2.8,z);tag.add(t2);
  buildParts[i]={found,walls,roof,tag,t1,t2,st:-1,
    col:{x1:x-S.w/2-0.2,x2:x+S.w/2+0.2,z1:z-S.d/2-0.2,z2:z+S.d/2+0.2},colAdded:false};
  updateBuilds();
}
function updateBuilds(){
  for(const k in buildParts){
    const p=buildParts[k],st=buildStage(plotBuild(+k));
    if(p.st===st)continue;
    p.st=st;
    p.found.visible=true;p.walls.visible=st>=1;p.roof.visible=st>=2;
    p.t1.visible=st<2;p.t2.visible=st>=2;
    if(st>=1&&!p.colAdded){colliders.push(p.col);p.colAdded=true}
  }
}
const PLOT_POS=[[-12,14],[-24,14],[-36,14],[-12,26],[-24,26],[-36,26]];
function buildPlots(){
  for(const k in buildParts){const c=buildParts[k].col,i=colliders.indexOf(c);if(i>=0)colliders.splice(i,1);delete buildParts[k];}
  PLOT_POS.forEach(([x,z],i)=>{
    const g=new THREE.Group();scene.add(g);
    const owned=STATE.owned.includes(i);
    const pad=new THREE.Mesh(new THREE.BoxGeometry(9,0.18,9),mat(owned?0x6fae7a:0xd7c9a6));
    pad.position.set(x,PLATEAU+0.09,z);g.add(pad);
    const border=new THREE.Mesh(new THREE.BoxGeometry(9.4,0.1,9.4),mat(owned?0x3f7d5b:0xb3a486));
    border.position.set(x,PLATEAU+0.04,z);g.add(border);
    [[-4.4,-4.4],[4.4,-4.4],[-4.4,4.4],[4.4,4.4]].forEach(([dx,dz])=>{
      const p=new THREE.Mesh(new THREE.BoxGeometry(0.3,1.5,0.3),mat(owned?0x3f7d5b:0x8a7a5c));
      p.position.set(x+dx,PLATEAU+0.75,z+dz);g.add(p)});
    if(owned&&plotBuild(i))makeBuild(g,i,x,z);
    const s=labelSprite(owned?"أرضك ✅":"أرض للبيع "+PLOT_PRICE+" ك.م",owned?"#d9f5e0":"#f4d79a",owned?"#1d4a2f":"#2a1f08",5.4);
    s.position.set(x,PLATEAU+2.9,z);g.add(s);
    plots.push({i,x,z,owned,sprite:s,group:g});
  });
  if(typeof buildSalePlots==="function")buildSalePlots();
}
/* ---------- الشخصية ---------- */
function buildPlayer(){
  const A=buildAvatar((typeof myLook==="function")?myLook():null);
  const g=A.group;scene.add(g);
  g.position.set(STATE.pos.x,groundH(STATE.pos.x,STATE.pos.z),STATE.pos.z);
  player={group:g,x:STATE.pos.x,z:STATE.pos.z,yaw:0,walk:0,parts:A.parts};
  const L=(typeof myLook==="function")?myLook():null;
  const nm=L?String(L.name||"").trim():"";
  if(nm){const tag=labelSprite(nm,"#eaf2ff","#16263ce0",2.9);tag.position.set(0,2.34,0);g.add(tag);player.tag=tag}
}
/* ---------- الحركة والتصادم ---------- */
function collide(x,z,r){
  for(const c of colliders){
    if(c.off)continue;
    if(x>c.x1-r&&x<c.x2+r&&z>c.z1-r&&z<c.z2+r){
      const dx1=Math.abs(x-(c.x1-r)),dx2=Math.abs((c.x2+r)-x),dz1=Math.abs(z-(c.z1-r)),dz2=Math.abs((c.z2+r)-z);
      const m=Math.min(dx1,dx2,dz1,dz2);
      if(m===dx1)x=c.x1-r;else if(m===dx2)x=c.x2+r;else if(m===dz1)z=c.z1-r;else z=c.z2+r;
    }
  }
  return [x,z];
}
let lastStep=0;
function movePlayer(dt){
  if(carState.driving)return;
  let mx=joy.x+((keys['a']||keys['arrowleft']?-1:0)+(keys['d']||keys['arrowright']?1:0));
  let mz=joy.y+((keys['w']||keys['arrowup']?1:0)+(keys['s']||keys['arrowdown']?-1:0));
  mx=Math.max(-1,Math.min(1,mx));mz=Math.max(-1,Math.min(1,mz));
  const len=Math.hypot(mx,mz);
  if(len>0.05){
    if(view==="follow"){if(Math.abs(mx)>.05)yaw-=mx*dt*1.85;mx=0;}
    const run=keys['shift']||runMode;
    const sp=(run?8.4:4.4)*dt;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const dx=(mx*cos - mz*sin)/Math.max(1,len)*sp;
    const dz=(-mx*sin - mz*cos)/Math.max(1,len)*sp;
    let nx=player.x+dx, nz=player.z+dz;
    [nx,nz]=collide(nx,nz,0.45);
    const lim=205;
    nx=Math.max(-lim,Math.min(lim,nx));nz=Math.max(-lim,Math.min(lim,nz));
    player.x=nx;player.z=nz;
    if(view==="follow"&&Math.abs(mz)<.05)player.walk*=.78;else player.walk+=dt*(run?13:8);
    if((view!=="follow"||Math.abs(mz)>.05)&&Math.floor(player.walk/Math.PI)!==lastStep){lastStep=Math.floor(player.walk/Math.PI);if(typeof footstep==="function")footstep()}
    if(!carState.driving&&view!=="follow"){const want=Math.atan2(dx,dz);let df=want-player.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));player.yaw+=df*Math.min(1,dt*9)}
  }else player.walk*=0.9;
  const h=inHouse?ROOM_Y:groundH(player.x,player.z);
  player.group.position.set(player.x,h,player.z);
  if(view==="follow")player.yaw=yaw+Math.PI;
  player.group.rotation.y=player.yaw;
  const sw=Math.sin(player.walk)*0.55;
  player.parts.legL.rotation.x=sw;player.parts.legR.rotation.x=-sw;
  player.parts.armL.rotation.x=-sw*0.8;player.parts.armR.rotation.x=sw*0.8;
}
function moveCar(dt){
  if(!carState.driving)return;
  let acc=joy.y+((keys['w']||keys['arrowup']?1:0)-(keys['s']||keys['arrowdown']?1:0));
  let steer=joy.x+((keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0));
  CAR.sp+=acc*22*dt;
  CAR.sp*=0.985;
  CAR.sp=Math.max(-7,Math.min(19,CAR.sp));
  CAR.a+=steer*dt*1.5*Math.min(1,Math.abs(CAR.sp)/4)*(CAR.sp>=0?1:-1);
  const nx=CAR.x+Math.sin(CAR.a)*CAR.sp*dt;
  const nz=CAR.z+Math.cos(CAR.a)*CAR.sp*dt;
  const [cx,cz]=collide(nx,nz,1.15);
  if(Math.abs(cx-nx)>0.001||Math.abs(cz-nz)>0.001){CAR.sp*=-0.25}
  CAR.x=cx;CAR.z=cz;
  const h=groundH(CAR.x,CAR.z);
  CAR.group.position.set(CAR.x,h+0.02,CAR.z);
  CAR.group.rotation.y=CAR.a;
  CAR.group.rotation.z=Math.sin(CAR.a*0.5)*0;
}

;

/* ---------- أماكن عامة: هيكل مشترك ---------- */
const PLACES=[
  {id:"store",name:"المتجر",x:26,z:-26,w:10,d:9,wall:0x4a7a5c,accent:0x2f5a42},
  {id:"cafe",name:"كافيه المجرة",x:-26,z:-26,w:10,d:9,wall:0x8a6a4a,accent:0x5e4530},
  {id:"rest",name:"مطعم المجرة",x:-30,z:6,w:10,d:9,wall:0x9a5a4a,accent:0x6b3a2e},
  {id:"club",name:"نادي المجرة",x:30,z:6,w:10,d:9,wall:0x4a5a8a,accent:0x33406b},
  {id:"cars",name:"معرض السيارات",x:18,z:20,w:12,d:9,wall:0x8a7a5a,accent:0x5e5238}
];
const placeById=id=>PLACES.find(p=>p.id===id);
function placeShell(o){
  const W=o.w||13,D=o.d||11,H=o.h||5.0,th=0.35,dw=3.0;
  const g=new THREE.Group();scene.add(g);
  const x0=o.x,z0=o.z;
  const x1=x0-W/2,x2=x0+W/2,z1=z0-D/2,z2=z0+D/2;
  const dir=Math.abs(o.z)>=Math.abs(o.x)?(o.z>0?"-z":"+z"):(o.x>0?"-x":"+x");
  const floor=new THREE.Mesh(new THREE.BoxGeometry(W,0.3,D),mat(0xdcd3bf));
  floor.position.set(x0,PLATEAU+0.15,z0);g.add(floor);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+1.2,0.5,D+1.2),mat(o.accent));
  roof.position.set(x0,PLATEAU+H+0.25,z0);g.add(roof);
  const seg=(ax,az,bx,bz)=>{const w=Math.abs(bx-ax)||th,d=Math.abs(bz-az)||th;
    box(w,H,d,o.wall,(ax+bx)/2,PLATEAU+H/2,(az+bz)/2,g)};
  let door;
  if(dir==="+z"){seg(x1,z2,x0-dw/2,z2);seg(x0+dw/2,z2,x2,z2);box(dw,H-2.5,th,o.wall,x0,PLATEAU+2.5+(H-2.5)/2,z2,g,true);door={x:x0,z:z2,ox:0,oz:1}}
  else if(dir==="-z"){seg(x1,z1,x0-dw/2,z1);seg(x0+dw/2,z1,x2,z1);box(dw,H-2.5,th,o.wall,x0,PLATEAU+2.5+(H-2.5)/2,z1,g,true);door={x:x0,z:z1,ox:0,oz:-1}}
  else if(dir==="+x"){seg(x2,z1,x2,z0-dw/2);seg(x2,z0+dw/2,x2,z2);box(th,H-2.5,dw,o.wall,x2,PLATEAU+2.5+(H-2.5)/2,z0,g,true);door={x:x2,z:z0,ox:1,oz:0}}
  else{seg(x1,z1,x1,z0-dw/2);seg(x1,z0+dw/2,x1,z2);box(th,H-2.5,dw,o.wall,x1,PLATEAU+2.5+(H-2.5)/2,z0,g,true);door={x:x1,z:z0,ox:-1,oz:0}}
  if(dir!=="+z")seg(x1,z2,x2,z2);
  if(dir!=="-z")seg(x1,z1,x2,z1);
  if(dir!=="+x")seg(x2,z1,x2,z2);
  if(dir!=="-x")seg(x1,z1,x1,z2);
  {const pw=door.oz!==0?dw:th,pd=door.oz!==0?th:dw;
   const pn=box(pw,2.5,pd,0x2f3c4e,door.x+door.ox*0.04,PLATEAU+1.25,door.z+door.oz*0.04,g,true);
   if(typeof doorMat==="function")pn.material=doorMat();
   const base=new THREE.Group(),hinge=new THREE.Group(),ry=Math.atan2(door.ox,door.oz);base.position.set(door.x,PLATEAU,door.z);base.rotation.y=ry;g.add(base);hinge.position.set(-dw/2,0,.03);base.add(hinge);pn.removeFromParent();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,2.5,.12),pn.material);leaf.position.set(dw/2,1.25,0);hinge.add(leaf);doorPanels.push({m:hinge,door});}
  const IH=H-0.1,cream=0xf4eddc;
  innerWall(g,x0,z1+th/2+0.05,W-th,IH,0,cream);
  innerWall(g,x1+th/2+0.05,z0,D-th,IH,Math.PI/2,cream);
  innerWall(g,x2-th/2-0.05,z0,D-th,IH,-Math.PI/2,cream);
  if(dir==="+z"){innerWall(g,(x1+door.x-dw/2)/2,z2-th/2-0.05,(door.x-dw/2)-x1,IH,Math.PI,cream);innerWall(g,(door.x+dw/2+x2)/2,z2-th/2-0.05,x2-(door.x+dw/2),IH,Math.PI,cream)}
  else if(dir==="-z"){innerWall(g,(x1+door.x-dw/2)/2,z1+th/2+0.05,(door.x-dw/2)-x1,IH,0,cream);innerWall(g,(door.x+dw/2+x2)/2,z1+th/2+0.05,x2-(door.x+dw/2),IH,0,cream)}
  else if(dir==="+x"){innerWall(g,x2-th/2-0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,-Math.PI/2,cream);innerWall(g,x2-th/2-0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,-Math.PI/2,cream)}
  else{innerWall(g,x1+th/2+0.05,(z1+door.z-dw/2)/2,(door.z-dw/2)-z1,IH,Math.PI/2,cream);innerWall(g,x1+th/2+0.05,(door.z+dw/2+z2)/2,z2-(door.z+dw/2),IH,Math.PI/2,cream)}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.32,10,8),new THREE.MeshBasicMaterial({color:0xfff0c8}));
  lamp.position.set(x0,PLATEAU+H-0.75,z0);g.add(lamp);
  const pl=new THREE.PointLight(0xffe9c0,1.5,34,0);pl.position.set(x0,PLATEAU+H-1.1,z0);g.add(pl);
  const s2=labelSprite(o.name,"#ffffff","#1b2c46",3.1);
  s2.position.set(door.x+door.ox*1.6,PLATEAU+H+1.35,door.z+door.oz*1.6);g.add(s2);
  footprints.push({x1:x1-0.4,x2:x2+0.4,z1:z1-0.4,z2:z2+0.4});
  return {g,x0,z0,x1,x2,z1,z2,W,D,H,dir,door,
    horiz:dir==="+z"||dir==="-z",
    inX:-door.ox,inZ:-door.oz};
}
/* ---------- المتجر ---------- */
const SHOP_ITEMS=[
  {id:"coffee",name:"كوب قهوة",price:40},
  {id:"mango",name:"عصير مانجو",price:35},
  {id:"sand",name:"ساندويتش",price:60},
  {id:"tee",name:"تيشيرت المجرة",price:250},
  {id:"cap",name:"كاب المجرة",price:180},
  {id:"bag",name:"شنطة كشفية",price:400},
  {id:"flag",name:"علم المجرة",price:300},
  {id:"lamp",name:"مصباح مخيم",price:220}
];
function shopList(){
  if(!Array.isArray(STATE.shop)||!STATE.shop.length)
    STATE.shop=SHOP_ITEMS.map(x=>({id:x.id,name:x.name,price:x.price}));
  return STATE.shop;
}
const JOBS={
  store:{title:"بائع",wage:30,q:"عميل سأل عن حاجة مش موجودة في المتجر — تعمل إيه؟",
    a:[{t:"أقوله مش موجودة وأقترحله بديل",ok:true},{t:"أسيبه وأمشي",ok:false}],
    why:"الإدارة عايزة حد بيحل مشكلة العميل، مش بيسيبها ويمشي."},
  cafe:{title:"باريستا",wage:28,q:"عميل قال إن القهوة باردة — تعمل إيه؟",
    a:[{t:"أعتذر وأعمل واحدة جديدة على حساب المحل",ok:true},{t:"أقوله دي سخنة ومش بعمل حاجة",ok:false}],
    why:"المقابلة محتاجة حد بيصلّح الغلط بهدوء مش بيكابره."},
  rest:{title:"ويتر",wage:26,q:"جبت طلب غلط للترابيزة — تعمل إيه؟",
    a:[{t:"أعتذر وأصلّح الطلب بسرعة",ok:true},{t:"أقولهم المطبخ هو اللي غلط",ok:false}],
    why:"الإدارة مش بتحب اللي يرمي الغلط على زمايله."},
  club:{title:"مشرف نادي",wage:32,q:"فريق خسر ماتش — تعمل إيه؟",
    a:[{t:"أشجعهم وأجهز تدريب تاني",ok:true},{t:"أزعق فيهم قدام الكل",ok:false}],
    why:"المشرف بيبني الفريق مش بيكسره."}
};
function placeName(pid){const p=(typeof PLACES!=="undefined")?PLACES.find(x=>x.id===pid):null;return p?p.name:"المكان"}
function jobSpot(){
  const all=placeSpots.concat(shopSpots);
  for(const s of all){
    if(!s.job)continue;
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.2)return s;
  }
  return null;
}
function openInterview(pid){
  const J=JOBS[pid];if(!J)return;
  const box=$("#panelBox");
  box.innerHTML=`<h2>تقدّم للوظيفة — ${placeName(pid)}</h2>
    <p>الوظيفة: <b>${J.title}</b> • المرتب: <b>${J.wage} ك.م</b> كل دقيقة وانت في العالم.</p>
    <p style="color:#f4d79a">سؤال المقابلة: ${J.q}</p>`+
    J.a.map((a,i)=>`<button data-a="${i}">${a.t}</button>`).join("")+
    `<button id="jClose">بعدين</button>`;
  box.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>hireAnswer(pid,+b.dataset.a));
  $("#jClose").onclick=()=>$("#panel").classList.remove("on");
  $("#panel").classList.add("on");
}
function hireAnswer(pid,i){
  const J=JOBS[pid],box=$("#panelBox");
  if(J.a[i]&&J.a[i].ok){
    STATE.job={id:pid,title:J.title,place:placeName(pid),wage:J.wage,t:0};
    saveState();
    box.innerHTML=`<h2>اتوظفت ✅</h2><p>بقيت <b>${J.title}</b> في ${placeName(pid)}. المرتب <b>${J.wage} ك.م</b> كل دقيقة وانت في العالم، وبيتحسب لوحده.</p><button class="pri" id="jOk">تمام</button>`;
    $("#jOk").onclick=()=>$("#panel").classList.remove("on");
    toast("اتوظفت: "+J.title+" في "+placeName(pid)+" ✅");
  }else{
    box.innerHTML=`<h2>المقابلة مش ناجحة</h2><p>${J.why}</p><p style="font-size:.75rem">جرّب مكان تاني — كل مكان بيسأل سؤال مختلف.</p><button id="jClose2">تمام</button>`;
    $("#jClose2").onclick=()=>$("#panel").classList.remove("on");
  }
}
function payWage(dt){
  const j=STATE.job;if(!j)return;
  j.t=(j.t||0)+dt;
  if(j.t>=60){j.t-=60;STATE.coins+=(j.wage||25);setBal();saveState();toast("مرتب: +"+(j.wage||25)+" ك.م ("+j.title+")");}
}
function counterFigure(color,x,z,ry){  const p=new THREE.Group();p.position.set(x,PLATEAU,z);p.rotation.y=ry;
  const skin=0xd6a479;
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.82,0.34),mat(color));torso.position.set(0,1.17,0);p.add(torso);
  const collar=new THREE.Mesh(new THREE.BoxGeometry(0.64,0.12,0.36),mat(0xf2f2ee));collar.position.set(0,1.52,0);p.add(collar);
  headOn(p,{r:0.125,y:1.72,z:0.01,skin:skin});
  [-0.42,0.42].forEach(sx=>{
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.16,0.62),mat(color));a.position.set(sx,1.2,0.42);p.add(a);
    const h=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.13,0.18),mat(skin));h.position.set(sx,1.2,0.76);p.add(h);});
  p.userData.base=ry;p.userData.sway=Math.random()*6.28;
  scene.add(p);figures.push(p);counterFigs.push(p);return p;
}
const counterFigs=[];
function assignCounterPeople(){
  const staff=(Array.isArray(STATE.staff)?STATE.staff:[]).filter(s=>s&&s.n);
  if(!staff.length)return;
  counterFigs.forEach((f,i)=>{if(!f.userData.person)f.userData.person=staff[i%staff.length]});
}
let shopSpots=[];
function invCount(){const v=STATE.inv||{};return Object.keys(v).reduce((a,k)=>a+v[k],0)}
function buyItem(i){
  const it=shopList()[i];if(!it)return;
  if(STATE.coins<it.price){toast("الكوين مش كفاية — ناقص "+(it.price-STATE.coins)+" ك.م");return}
  STATE.coins-=it.price;STATE.inv=STATE.inv||{};
  STATE.inv[it.id]=(STATE.inv[it.id]||0)+1;
  setBal();saveState();toast("اشتريت "+it.name+" ✅");
}
function openStore(){
  const box=$("#panelBox"),admin=canDo("store");
  const inp='width:100%;font:inherit;font-size:.82rem;padding:.55em .7em;border-radius:10px;border:1px solid #ffffff22;background:#16263c;color:#eef5ff;margin-top:.4em';
  const draw=()=>{
    const inv=STATE.inv||{},list=shopList();
    let h=`<h2>متجر المجرة</h2><p>رصيدك: <b>${STATE.coins.toLocaleString("en-US")} ك.م</b> • في شنطتك: <b>${invCount()}</b></p>`;
    if(admin)h+=`<div style="border:1px solid #e0b45c66;border-radius:14px;padding:.6em .7em .8em;margin:.2em 0 .8em;background:#16263c">
      <div style="font-size:.8rem;font-weight:800;color:#f4d79a">إدارة المتجر — عندك صلاحية</div>
      <input id="pN" maxlength="24" placeholder="اسم المنتج" style="${inp}">
      <input id="pP" type="number" inputmode="numeric" min="1" placeholder="السعر بـ ك.م" style="${inp}">
      <button class="pri" id="pAdd">أضف المنتج للمتجر</button>
      <button id="pNotes">إعلانات الساحة</button>
    </div>`;
    else h+=permWallHTML("store");
    h+=list.map((it,i)=>`<button data-buy="${i}">${it.name} — ${it.price} ك.م${inv[it.id]?" (معاك "+inv[it.id]+")":""}</button>`).join("");
    if(admin)h+=list.map((it,i)=>`<button data-del="${i}" style="background:#3a1f24;border-color:#a04a4a66;font-size:.78rem">احذف: ${it.name}</button>`).join("");
    h+=`<button id="sClose">اقفل المتجر</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-buy]").forEach(b=>b.onclick=()=>{buyItem(+b.dataset.buy);draw()});
    box.querySelectorAll("button[data-del]").forEach(b=>b.onclick=()=>{
      const l=shopList(),it=l[+b.dataset.del];if(!it)return;
      l.splice(+b.dataset.del,1);saveState();toast("اتشال من المتجر: "+it.name);draw()});
    if(admin){
      $("#pAdd").onclick=()=>{
        const n=($("#pN").value||"").trim(),p=parseInt($("#pP").value,10);
        if(!n||!(p>0)){toast("اكتب اسم المنتج وسعره");return}
        const l=shopList();l.push({id:"p"+Date.now().toString(36),name:n,price:p});
        saveState();toast("اتضاف للمتجر: "+n+" — "+p+" ك.م");draw();
      };
      $("#pNotes").onclick=()=>openBoard();
    }else bindWall(box,"store");
    $("#sClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}
function buildStore(o){
  const S=placeShell(o),g=S.g,{x0,z0,horiz,inX,inZ}=S;
  const put=(w,h,d,c,px,py,pz,noCol)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);g.add(m);
    if(!noCol)colliders.push({x1:px-w/2,x2:px+w/2,z1:pz-d/2,z2:pz+d/2});return m};
  const cx=x0+inX*2.2, cz=z0+inZ*2.2;
  /* كونتر */
  const cw=horiz?3.6:0.9, cd=horiz?0.9:3.6;
  put(cw,0.95,cd,0x7a5232,cx,PLATEAU+0.55,cz);
  put(cw+0.2,0.12,cd+0.2,0x9a6a44,cx,PLATEAU+1.08,cz,true);
  /* رفوف مفتوحة على الحيطة المقابلة */
  const sx=x0+inX*4.05, sz=z0+inZ*4.05;
  const sw=horiz?4.2:0.55, sd=horiz?0.55:4.2;
  put(sw,0.18,sd,0x8a6a45,sx,PLATEAU+0.1,sz);
  [0.75,1.35,1.95].forEach(hy=>put(sw,0.1,sd,0x8a6a45,sx,PLATEAU+hy,sz,true));
  [-1,1].forEach(e=>{const ex=horiz?sx+e*sw/2:sx, ez=horiz?sz:sz+e*sd/2;
    put(horiz?0.12:sd,2.05,horiz?sd:0.12,0x8a6a45,ex,PLATEAU+1.02,ez,true)});
  for(let r=0;r<3;r++)for(let k=0;k<4;k++){
    const off=(k-1.5)*0.95;
    const bx=horiz?sx+off:sx-inX*0.28, bz=horiz?sz-inZ*0.28:sz+off;
    const col=[0xd9534f,0x5bc0de,0xf0ad4e,0x5cb85c][k];
    put(0.38,0.4,0.38,col,bx,PLATEAU+0.42+r*0.6,bz,true);
  }
  /* حاجز قدام الكونتر */
  {const bx=x0+inX*1.2,bz=z0+inZ*1.2;colliders.push({x1:bx-(horiz?2.3:0.25),x2:bx+(horiz?2.3:0.25),z1:bz-(horiz?0.25:2.3),z2:bz+(horiz?0.25:2.3)})}
  /* البايع ورا الكونتر */
  counterFigure(0x245a4a,x0+inX*3.1,z0+inZ*3.1,Math.atan2(-inX,-inZ));
  /* سجادة */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(horiz?3.2:2.4,horiz?2.4:3.2),mat(0x8fbf9c));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0+inX*0.2,PLATEAU+0.32,z0+inZ*0.2);g.add(rug);
  /* لوحة على الحيطة فوق الرفوف */
  shopSpots.push({x:cx,z:cz,id:o.id,box:S,job:"store"});
  o.center={x:x0,z:z0};
}
/* ---------- كافيه / مطعم / نادي ---------- */
function orderItem(name,price,id){
  if(STATE.coins<price){toast("الكوين مش كفاية — ناقص "+(price-STATE.coins)+" ك.م");return}
  STATE.coins-=price;STATE.inv=STATE.inv||{};
  STATE.inv[id]=(STATE.inv[id]||0)+1;setBal();saveState();toast(name+" جاهز ✅");
}
function furnish(o,S){
  const g=S.g,{x0,z0,horiz,inX,inZ}=S;
  const latX=-inZ, latZ=inX;
  const at=(u,v)=>({x:x0+inX*u+latX*v,z:z0+inZ*u+latZ*v});
  const buffer=(u,w)=>{const p=at(u,0);colliders.push({x1:p.x-(horiz?w/2:0.25),x2:p.x+(horiz?w/2:0.25),z1:p.z-(horiz?0.25:w/2),z2:p.z+(horiz?0.25:w/2)})};
  const fbox=(bw,bh,bd,c,u,v,hh,noCol)=>{const p=at(u,v);
    const w=horiz?bw:bd, d=horiz?bd:bw;
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,bh,d),mat(c));m.position.set(p.x,PLATEAU+hh,p.z);g.add(m);
    if(!noCol)colliders.push({x1:p.x-w/2,x2:p.x+w/2,z1:p.z-d/2,z2:p.z+d/2});return m};
  const table=(u,v,rad,c)=>{
    const p=at(u,v);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,0.1,14),mat(c));top.position.set(p.x,PLATEAU+0.76,p.z);g.add(top);
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.11,0.74,8),mat(0x6b4f2c));leg.position.set(p.x,PLATEAU+0.37,p.z);g.add(leg);
    colliders.push({x1:p.x-rad,x2:p.x+rad,z1:p.z-rad,z2:p.z+rad});
    for(let k=0;k<3;k++){
      const a=k/3*Math.PI*2+0.6, cx=p.x+Math.cos(a)*(rad+0.55), cz=p.z+Math.sin(a)*(rad+0.55);
      const st=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.44,0.44),mat(0x8a6a45));st.position.set(cx,PLATEAU+0.22,cz);g.add(st);
      const bk=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.5,0.08),mat(0x8a6a45));bk.position.set(cx+Math.cos(a)*0.2,PLATEAU+0.56,cz+Math.sin(a)*0.2);bk.rotation.y=-a;g.add(bk);
    }
  };
  if(o.id==="cafe"){
    fbox(4.2,0.9,0.85,0x6b4a30,3.1,0,0.47);
    fbox(4.4,0.12,1.0,0x9a6a44,3.1,0,0.98,true);
    fbox(0.9,0.5,0.6,0xb8b2a6,3.1,-1.2,1.28,true);
    fbox(0.6,0.85,0.55,0x8f9296,3.1,1.3,1.46,true);
    counterFigure(0x1f6f6b,x0+inX*3.55,z0+inZ*3.55,Math.atan2(-inX,-inZ));
    buffer(2.1,4.6);
    table(0.3,-2.4,0.55,0xa87a4a);table(0.3,2.4,0.55,0xa87a4a);
    table(1.9,-2.4,0.55,0xa87a4a);
    fbox(1.4,1.0,0.5,0x4a3a2a,-2.2,-3.6,0.5,true);
    placeSpots.push({x:x0+inX*3.1,z:z0+inZ*3.1,box:S,label:"اطلب قهوة — 40 ك.م",icon:"☕",job:"cafe",act:()=>orderItem("القهوة",40,"coffee")});
  }
  if(o.id==="rest"){
    fbox(4.6,0.9,0.85,0x7a4a3a,3.2,0,0.47);
    fbox(4.8,0.12,1.0,0x9a5a4a,3.2,0,0.98,true);
    fbox(1.1,0.45,0.7,0x9aa3ad,3.2,-1.5,1.26,true);
    counterFigure(0x8a2f2f,x0+inX*3.65,z0+inZ*3.65,Math.atan2(-inX,-inZ));
    buffer(2.2,4.8);
    table(0.2,-2.5,0.7,0x8a5a44);table(0.2,2.5,0.7,0x8a5a44);table(1.9,0,0.7,0x8a5a44);
    placeSpots.push({x:x0+inX*3.2,z:z0+inZ*3.2,box:S,label:"اطلب وجبة — 60 ك.م",icon:"🍽️",job:"rest",act:()=>orderItem("الوجبة",60,"sand")});
  }
  if(o.id==="cars"){
    const a1=at(2.4,-2.3),a2=at(2.4,2.3);
    displayCar(a1.x,a1.z,ryOf(S),0xc2453f,g);
    displayCar(a2.x,a2.z,ryOf(S),0x2f6b8f,g);
    fbox(3.2,0.9,0.8,0x5e5238,3.6,0,0.47);
    fbox(3.4,0.12,0.95,0x8a7a5a,3.6,0,0.98,true);
    counterFigure(0x6b5c3a,x0+inX*3.7,z0+inZ*3.7,Math.atan2(-inX,-inZ));
    placeSpots.push({x:x0+inX*3.5,z:z0+inZ*3.5,box:S,label:"اشتري عربية",icon:"🚙",act:()=>openDealership()});
  }
  if(o.id==="club"){
    buffer(2.4,3.8);
    table(-1.5,-1.7,0.55,0x8a8f9a);
    table(-1.5,2.7,0.55,0x8a8f9a);
    fbox(2.4,0.34,1.6,0x4a5a8a,3.6,-2.9,0.17);
    fbox(0.09,1.05,0.09,0x22252b,3.6,-2.9,0.85,true);
    fbox(0.34,0.34,0.2,0x22252b,3.6,-2.9,1.5,true);
    {const p=at(1.4,4.32);
     const db=new THREE.Mesh(new THREE.CircleGeometry(0.46,20),mat(0xdcdcdc));
     db.position.set(p.x,PLATEAU+1.85,p.z);db.rotation.y=Math.PI;g.add(db);
     const db2=new THREE.Mesh(new THREE.CircleGeometry(0.19,14),mat(0xc0392b));
     db2.position.set(p.x,PLATEAU+1.85,p.z-0.02);db2.rotation.y=Math.PI;g.add(db2);
     const ring=new THREE.Mesh(new THREE.TorusGeometry(0.48,0.04,6,18),mat(0x3a2a1a));
     ring.position.set(p.x,PLATEAU+1.85,p.z);ring.rotation.y=Math.PI;g.add(ring)}
    {const p=at(2.6,4.3);
     const f=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.95,0.06),mat(0x6b4f2c));
     f.position.set(p.x,PLATEAU+2.3,p.z);g.add(f);
     const pic=new THREE.Mesh(new THREE.PlaneGeometry(1.06,0.72),mat(0x9ec4dc));
     pic.position.set(p.x,PLATEAU+2.3,p.z-0.05);pic.rotation.y=Math.PI;g.add(pic)}
    {const p=at(0.9,-4.3);
     const f=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.8,0.06),mat(0x6b4f2c));
     f.position.set(p.x,PLATEAU+2.15,p.z);g.add(f);
     const pic=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.6),mat(0xd8b26a));
     pic.position.set(p.x,PLATEAU+2.15,p.z+0.05);g.add(pic)}
    fbox(3.0,0.14,1.6,0x2f6b8f,0.6,0,0.78);
    fbox(0.16,0.78,0.16,0x33406b,0.6,-0.6,0.39,true);
    fbox(0.16,0.78,0.16,0x33406b,0.6,0.6,0.39,true);
    fbox(0.1,0.5,1.6,0x1d3550,0.6,0,1.1,true);
    table(-2.4,-3.2,0.55,0x8a8f9a);
    fbox(3.4,0.9,0.8,0x33406b,3.4,0,0.47);
    fbox(3.6,0.1,0.95,0x4a5a8a,3.4,0,0.97,true);
    counterFigure(0xc79a3a,x0+inX*3.85,z0+inZ*3.85,Math.atan2(-inX,-inZ));
    placeSpots.push({x:x0+inX*3.4,z:z0+inZ*3.4,box:S,label:"شوف جدول النادي",icon:"🎯",job:"club",act:()=>toast("النادي: تدريب كشفي كل جمعة ٥ م")});
  }
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(horiz?4.2:3.2,horiz?3.2:4.2),mat(o.accent));
  rug.rotation.x=-Math.PI/2;rug.position.set(x0+inX*0.2,PLATEAU+0.32,z0+inZ*0.2);g.add(rug);
}
let placeSpots=[];
function ryOf(S){return Math.atan2(S.inX,S.inZ)}
function displayCar(px,pz,ry,color,g){
  const c=new THREE.Group();c.position.set(px,PLATEAU+0.05,pz);c.rotation.y=ry;g.add(c);
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.66,3.9),mat(color));body.position.y=0.7;c.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.58,1.9),mat(0x22303f));cab.position.set(0,1.26,-0.2);c.add(cab);
  [[-0.95,1.25],[0.95,1.25],[-0.95,-1.25],[0.95,-1.25]].forEach(([dx,dz])=>{
    const w=new THREE.Mesh(new THREE.CylinderGeometry(0.37,0.37,0.24,10),mat(0x1a1a1a));
    w.rotation.z=Math.PI/2;w.position.set(dx,0.37,dz);c.add(w)});
  return c;
}
const CAR_MODELS=[
  {id:"mini",name:"مجرة ميني",price:2500,color:0xc2453f,note:"صغيرة واقتصادية"},
  {id:"suv",name:"مجرة SUV",price:6000,color:0x2f6b8f,note:"واسعة للرحلات"},
  {id:"pick",name:"مجرة بيك أب",price:9000,color:0x4a7a5c,note:"للنقل والمخيمات"},{id:"sport",name:"مجرة كوبيه",price:8200,color:0xd2a347,note:"مقعدين وسقف منخفض"},{id:"van",name:"مجرة فان",price:7200,color:0x759ab0,note:"واسعة للمعدات والمجموعة"}
];
function openDealership(){
  const box=$("#panelBox");
  const draw=()=>{
    const car=STATE.car;
    let h=`<h2>معرض سيارات المجرة</h2>
    <p>رصيدك: <b>${STATE.coins.toLocaleString("en-US")} ك.م</b>${car?` • عربيتك: <b>${esc(car.name)}</b>`:" • معندكش عربية لسه"}</p>
    <p style="font-size:.72rem">السعر بالكوين المجراوي، والعربية اللي بتشتريها بتبقى بتاعتك وبتفضل معاك.</p>`;
    h+=CAR_MODELS.map((m,i)=>`<button data-car="${i}">${m.name} — ${m.price.toLocaleString("en-US")} ك.م <span style="opacity:.7;font-size:.76em">(${m.note})</span></button>`).join("");
    h+=`<button id="dClose">اقفل المعرض</button>`;
    box.innerHTML=h;
    box.querySelectorAll("button[data-car]").forEach(b=>b.onclick=()=>buyCar(CAR_MODELS[+b.dataset.car],draw));
    $("#dClose").onclick=()=>$("#panel").classList.remove("on");
  };
  draw();$("#panel").classList.add("on");
}
function buyCar(m,redraw){
  if(STATE.coins<m.price){
    toast("محتاج "+m.price.toLocaleString("en-US")+" ك.م ورصيدك "+STATE.coins.toLocaleString("en-US")+" ك.م");
    return;
  }
  STATE.coins-=m.price;setBal();
  STATE.car={id:m.id,name:m.name,price:m.price,color:m.color};
  STATE.cars=STATE.cars||{};
  const meKey=(typeof normUser==="function")?normUser(STATE.user):"";
  if(meKey)STATE.cars[meKey]={id:m.id,name:m.name,color:m.color};
  if(typeof saveWallet==="function")saveWallet();
  saveState();
  if(typeof applyCar==="function")applyCar("dealer");
  if(typeof buildMemberCars==="function")buildMemberCars();
  toast("بقيت عربية ليك: "+m.name);
  if(redraw)redraw();
}
function buildPlaces(){
  if(typeof buildBoard==="function")buildBoard();
  PLACES.forEach(o=>{
    if(o.id==="store"){buildStore(o);return}
    const S=placeShell(o);furnish(o,S);o.center={x:o.x,z:o.z};
  });
  const ao=OFFICES[0];
  placeSpots.push({x:ao.x,z:ao.z+2.4,box:{x1:ao.x-6.4,x2:ao.x+6.4,z1:ao.z-5.2,z2:ao.z+5.2},
    label:"إدارة المتجر",icon:"🗄️",act:()=>openStore()});
  if(typeof assignCounterPeople==="function")assignCounterPeople();
}
function insideBox(b,m){return player.x>b.x1-m&&player.x<b.x2+m&&player.z>b.z1-m&&player.z<b.z2+m}
function placeNear(){
  for(const s of shopSpots){
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.5)return {label:"افتح المتجر",icon:"🛒",act:()=>openStore()};
  }
  for(const s of placeSpots){
    if(insideBox(s.box,0.6)||Math.hypot(player.x-s.x,player.z-s.z)<4.0)return {label:s.label,icon:s.icon,act:s.act};
  }
  return null;
}
