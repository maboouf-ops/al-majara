(function(){
if(window.__lk)return;window.__lk=1;
const DRESS=[["قميص وبنطلون","Shirt & trousers"],["فستان طويل","Long dress"],["عباية","Abaya"],["زي كشفي","Scout uniform"]];
const HIJ=[["بدون","None"],["حجاب","Hijab"],["خمار","Khimar"]];
const FACE=[["عادي","Normal"],["ابتسامة","Smile"],["نظارة","Glasses"]];
function lkOf(L){
const a=(L||[]).slice();
while(a.length<8)a.push(0);
return {sk:a[0]|0,hs:a[1]|0,hc:a[2]|0,sh:a[3]|0,sc:a[4]|0,dr:a[5]|0,hj:a[6]|0,fc:a[7]|0};
}
av=function(g,px,py,L,m,s){
const o=lkOf(L),b=m?Math.sin(m*10)*1.4:0,k=m?Math.sin(m*10)*2:0;
g.save();g.translate(px,py);g.scale(s||1,s||1);
g.fillStyle="#0004";g.beginPath();g.ellipse(0,0,9,4,0,0,7);g.fill();
if(o.dr===0||o.dr===3){
g.fillStyle="#2b3a4f";g.fillRect(-5,-10,4,10+k);g.fillRect(1,-10,4,10-k);
if(o.dr===3){g.fillStyle="#8a6b2a";g.fillRect(-6,-6,5,6);g.fillRect(1,-6,5,6)}
}else{
g.fillStyle=SH[o.sh];g.beginPath();g.moveTo(-6,-25+b);g.lineTo(6,-25+b);g.lineTo(9.5,-1);g.lineTo(-9.5,-1);g.closePath();g.fill();
g.fillStyle="#00000022";g.fillRect(-9.5,-2,19,2);
}
if(o.dr!==1&&o.dr!==2){g.fillStyle=SH[o.sh];g.beginPath();g.roundRect(-7,-24+b,14,15,4);g.fill()}
else{g.fillStyle=SH[o.sh];g.beginPath();g.roundRect(-7,-25+b,14,16,4);g.fill()}
if(o.sc){g.fillStyle="#c0392b";g.fillRect(-5,-26+b,10,4)}
if(o.hj>0){
g.fillStyle=HC[o.hc];g.beginPath();g.arc(0,-32+b,11.5,0,7);g.fill();
if(o.hj===2){g.beginPath();g.moveTo(-11.5,-32+b);g.lineTo(11.5,-32+b);g.lineTo(13,-12+b);g.lineTo(-13,-12+b);g.closePath();g.fill()}
else{g.fillRect(-11.5,-33+b,23,15)}
}
if(o.hj===0){
if(o.hs===1){g.fillStyle=HC[o.hc];g.fillRect(-8,-37+b,16,17)}
if(o.hs===3){g.fillStyle=HC[o.hc];g.beginPath();g.arc(0,-32+b,10,0,7);g.fill();g.fillRect(-10,-32+b,20,13)}
g.fillStyle=HC[o.hc];if(o.hs<2){g.beginPath();g.arc(0,-33+b,8,Math.PI,0);g.fill()}
if(o.hs===2){g.fillStyle="#6b4a2b";g.beginPath();g.ellipse(0,-38+b,11,3,0,0,7);g.fill();g.fillRect(-6,-46+b,12,8)}
}
g.fillStyle=SK[o.sk];g.beginPath();g.arc(0,-32+b,o.hj>0?6.6:7.5,0,7);g.fill();
if(o.hj>0){g.fillStyle=HC[o.hc];g.beginPath();g.arc(0,-32+b,7.2,Math.PI*1.02,Math.PI*1.98);g.fill();
g.fillRect(-7.2,-33+b,14.4,2)}
g.fillStyle="#222";g.fillRect(-3,-33+b,1.7,2.4);g.fillRect(1.5,-33+b,1.7,2.4);
if(o.fc===1){g.strokeStyle="#8a3b2a";g.lineWidth=1;g.beginPath();g.arc(0,-30.5+b,2.6,0.2,Math.PI-0.2);g.stroke()}
if(o.fc===2){g.strokeStyle="#333";g.lineWidth=1.1;g.strokeRect(-4.6,-34.4+b,3.6,3);g.strokeRect(1,-34.4+b,3.6,3);g.beginPath();g.moveTo(-1,-33+b);g.lineTo(1,-33+b);g.stroke()}
g.restore();
};
dsg=function(p){
const arr=LK[p]||[];
while(arr.length<8)arr.push(0);
const cur=i=>arr[i]|0;
const sw=(i,list)=>list.map((c,v)=>'<button style="background:'+c+'" class="'+(cur(i)===v?"on2":"")+'" data-a="lk" data-p="'+p+'" data-i="'+i+'" data-v="'+v+'" aria-label="'+(v+1)+'"></button>').join("");
const tb=(i,names)=>names.map((n,v)=>{const tx=Array.isArray(n)?TT(n[0],n[1]):n;return '<button class="t '+(cur(i)===v?"on2":"")+'" data-a="lk" data-p="'+p+'" data-i="'+i+'" data-v="'+v+'">'+tx+'</button>'}).join("");
return '<div class="who"><canvas class="dgc" id="'+p+'_cv" width="120" height="150"></canvas><div>'
+'<b>🎭 '+TT("صمّم شخصيتك","Design your character")+'</b>'
+'<small>'+TT("بشرة","Skin")+'</small><div class="sw">'+sw(0,SK)+'</div>'
+'<small>'+TT("شعر","Hair")+'</small><div class="sw">'+tb(1,HN)+'</div>'
+'<small>'+TT("لون الشعر / الحجاب","Hair / hijab colour")+'</small><div class="sw">'+sw(2,HC)+'</div>'
+'<small>'+TT("لون اللبس","Outfit colour")+'</small><div class="sw">'+sw(3,SH)+'</div>'
+'<small>'+TT("اللبس","Outfit")+'</small><div class="sw">'+tb(5,DRESS)+'</div>'
+'<small>'+TT("الحجاب","Hijab")+'</small><div class="sw">'+tb(6,HIJ)+'</div>'
+'<small>'+TT("الوش","Face")+'</small><div class="sw">'+tb(7,FACE)+'</div>'
+'<small>'+TT("الشارة الحمراء","Red badge")+'</small><div class="sw">'+tb(4,[["بدون","None"],["بشارة","Badge"]])+'</div>'
+'</div></div>';
};
})();
const LIVE_URL="https://maboouf-ops.github.io/al-majara/";
function staleCheck(){
const proto=location.protocol;
if(!(proto==="content:"||proto==="file:"||!location.hostname))return;
const d=document.createElement("div");d.id="w3stale";
d.style.cssText="position:fixed;inset-inline:0;top:0;z-index:99999;background:#e0b84a;color:#0b1727;font:600 13px/1.5 system-ui;padding:10px 14px;text-align:center;box-shadow:0 3px 10px #0004";
d.innerHTML='<div>إنت بتفتح نسخة قديمة محفوظة على التليفون، مش النسخة الحقيقية. النسخة اللي بتتحدّث هي:</div>'
+'<a href="'+LIVE_URL+'" style="display:inline-block;margin-top:6px;background:#0b1727;color:#ffe9a8;padding:7px 14px;border-radius:10px;text-decoration:none;direction:ltr">maboouf-ops.github.io/al-majara</a>'
+'<button onclick="this.parentNode.remove()" style="position:absolute;inset-inline-end:8px;top:8px;background:#0b1727;color:#fff;border:0;border-radius:8px;padding:4px 9px;font-size:12px">×</button>';
if(document.body)document.body.appendChild(d);else document.addEventListener("DOMContentLoaded",()=>document.body.appendChild(d));
}
(function(){
if(window.__w4)return;window.__w4=1;
const T=window.THREE;
if(!T){console.warn("three.js missing");return}
const cv3=document.createElement("canvas");
cv3.id="cv3";cv3.setAttribute("aria-label","عالم المجرة ثلاثي الأبعاد");
const st=document.createElement("style");
st.textContent="#cv{display:none!important}"
+"#cv3{flex:1 1 auto;height:0;min-height:0;width:100%;display:block;touch-action:none}"
+"#cv3{background:"
+"radial-gradient(circle at 78% 16%,#fff8e8 0%,#ffeec6 3.2%,#ffd98f44 9%,transparent 18%),"
+"radial-gradient(ellipse 80% 30% at 20% 12%,#7ef0c070 0%,transparent 70%),"
+"radial-gradient(ellipse 60% 24% at 46% 6%,#a6e8ff66 0%,transparent 72%),"
+"radial-gradient(ellipse 70% 22% at 72% 10%,#b08cff5e 0%,transparent 74%),"
+"radial-gradient(closest-side at 24% 30%,#ffffff55 0%,#ffffff22 46%,transparent 72%),"
+"radial-gradient(closest-side at 62% 20%,#ffffff44 0%,#ffffff18 50%,transparent 76%),"
+"linear-gradient(#6fb3e6 0%,#9ccdee 34%,#c8e6f8 64%,#eaf6ff 100%)}";
document.head.appendChild(st);
cv.parentNode.insertBefore(cv3,cv);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function nz(x,z){const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi;
const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);
return (h(xi,zi)*(1-u)+h(xi+1,zi)*u)*(1-v)+(h(xi,zi+1)*(1-u)+h(xi+1,zi+1)*u)*v}
function fbm(x,z){let s=0,a=0.5,f=0.02;for(let i=0;i<4;i++){s+=a*nz(x*f,z*f);a*=0.5;f*=2.07}return s}
function baseH(x,z){
const c=fbm(x*0.4+11.3,z*0.4-7.1);
let h=(c-0.44)*80;
h+=(fbm(x,z)-0.5)*22;
if(c>0.63)h+=(c-0.63)*300;
const r=Math.abs(fbm(x*0.8+31,z*0.8+17)-0.5)*2;
h+=Math.max(0,0.35-r)*20;
return h}
const STAGES=typeof ST!=="undefined"?ST:[];
const PLAZA_Y=6;
const BUMP=[];
const BLDS=[
{n:"الإدارة",x:0,z:-30,ry:0,w:13,d:11,h:7.4,c:[0.25,0.44,0.62],t:"adm"},
{n:"السكرتارية",x:-28,z:-6,ry:Math.PI/2,w:12,d:10,h:6.4,c:[0.36,0.50,0.66],t:"sec"},
{n:"المالية",x:28,z:-6,ry:-Math.PI/2,w:12,d:10,h:6.4,c:[0.54,0.42,0.25],t:"fin"},
{n:"الميديا",x:-10,z:33,ry:Math.PI,w:12,d:10,h:6.4,c:[0.42,0.36,0.54],t:"med"},
{n:"قاعة الاجتماعات",x:44,z:40,ry:Math.PI,w:11,d:9,h:6,c:[0.42,0.52,0.70],t:"mtg"},
{n:"بيت أولياء الأمور",x:-44,z:40,ry:Math.PI,w:11,d:9,h:6,c:[0.72,0.44,0.47],t:"par"}
];
STAGES.forEach((g,i)=>{
const a=(-105+i*(210/9))*Math.PI/180,cx=Math.cos(a)*112,cz=Math.sin(a)*112;
[[0,0,0],[-10,7,0],[10,6,1],[0,-10,2],[-14,-7,1],[14,-8,2]].forEach((o,k)=>{
const x=cx+o[0],z=cz+o[1];
BLDS.push({n:g,x:x,z:z,ry:Math.atan2(cx-x,cz-z),w:8.4+(k%2)*1.3,d:7.6+(k%3)*0.9,h:4.6+(k%2)*1.2,c:[0.46+(i%3)*0.06,0.56,0.44],t:"stg",dist:i});
});
});
BLDS.forEach(b=>{b.h0=Math.hypot(b.x,b.z)<80?PLAZA_Y:Math.max(2,baseH(b.x,b.z))});
window.__w4blds=BLDS;
window.__w4bump=BUMP;
function smooth01(v){v=v<0?0:v>1?1:v;return v*v*(3-2*v)}
const RINGREF={};
[62,112,160].forEach(function(R){
let sum=0,n=48;
for(let i=0;i<n;i++){const a=i/n*Math.PI*2;sum+=baseH(Math.cos(a)*R,Math.sin(a)*R)}
RINGREF[R]=sum/n;
});
const RADN=31,RAD0=22,RAD1=176,RADREF=[];
for(let i=0;i<12;i++){
const a=i/12*Math.PI*2,c=Math.cos(a),sn=Math.sin(a),arr=[];
for(let k=0;k<RADN;k++){const r=RAD0+(RAD1-RAD0)*k/(RADN-1);arr.push(baseH(c*r,sn*r))}
RADREF.push(arr.map(function(v,k){let t=0,m=0;for(let j=-2;j<=2;j++){const q=k+j;if(q<0||q>=RADN)continue;t+=arr[q];m++}return t/m}));
}
function radRef(i,r){
const t=(r-RAD0)/(RAD1-RAD0)*(RADN-1),k=Math.max(0,Math.min(RADN-1,t)),k0=Math.floor(k),k1=Math.min(RADN-1,k0+1),f=k-k0;
const a=RADREF[i];return a[k0]*(1-f)+a[k1]*f;
}
function terrainH0(R){const h=baseH(R,0);const k=1-R/110,s=k*k*(3-2*k);return h*(1-s)+PLAZA_Y*s}
function terrainH(x,z){
const pd0=Math.hypot(x,z);
if(pd0<20)return PLAZA_Y;
let h=baseH(x,z);
const pd=pd0;
if(pd<110){const k=1-pd/110,s=k*k*(3-2*k);h=h*(1-s)+PLAZA_Y*s}
let bk=0;
for(let i=0;i<BLDS.length;i++){const b=BLDS[i],dx=x-b.x,dz=z-b.z,d=Math.hypot(dx,dz),R=b.w*0.55+6;
if(d<R){const k=1-d/R,s=k*k*(3-2*k);if(s>bk)bk=s;h=h*(1-s)+b.h0*s}}
if(pd<215){const k=1-pd/215,mn=PLAZA_Y-3.2*k*k;if(h<mn)h=mn}
let ck=0,cref=0;
[62,112,160].forEach(function(R){const dd=Math.abs(pd-R);if(dd<16){const k=dd<8.6?1:smooth01((16-dd)/7.4);if(k>ck){ck=k;cref=RINGREF[R]}}});
if(pd>22&&pd<176){
const ph=Math.atan2(z,x),step=Math.PI*2/12,i0b=((Math.round(ph/step)%12)+12)%12,da=ph-i0b*step;
const dperp=Math.abs(pd*Math.sin(da));
if(dperp<16){const k=dperp<8.6?1:smooth01((16-dperp)/7.4);if(k>ck){ck=k;cref=radRef(i0b,pd)}}
}
if(ck>0){const k=ck*(1-bk*0.9);h=h*(1-k)+cref*k}
if(pd0<27){const k=(pd0-20)/7,s=k*k*(3-2*k);h=PLAZA_Y*(1-s)+h*s}
return h}
const renderer=new T.WebGLRenderer({canvas:cv3,antialias:true,alpha:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.setClearColor(0x000000,0);
const scene=new T.Scene();
scene.fog=new T.Fog(0xb9d3ea,90,520);
const camera=new T.PerspectiveCamera(62,1,0.1,900);
const hemi=new T.HemisphereLight(0xcfe4f7,0x4c5a3c,0.95);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff2d8,1.15);sun.position.set(60,110,40);scene.add(sun);
const fillL=new T.DirectionalLight(0x9fc4e8,0.35);fillL.position.set(-70,45,-40);scene.add(fillL);
const amb=new T.AmbientLight(0xdce9f7,0.28);scene.add(amb);window.__w4env={scene:scene,sun:sun,hemi:hemi,amb:amb,cv3:cv3};
function mat(c,opt){return new T.MeshLambertMaterial(Object.assign({color:new T.Color(c[0],c[1],c[2])},opt||{}))}
function rgb(c){return new T.Color(c[0],c[1],c[2])}
const SEG=200,SPAN=520;
function roadDist(x,z){
const r=Math.hypot(x,z);let d=1e9;
[62,112,160].forEach(function(R){const q=Math.abs(r-R);if(q<d)d=q});
if(r>23){const th=Math.atan2(z,x);
for(let k=0;k<12;k++){const a=k/12*Math.PI*2;const dd=Math.abs(r*Math.sin(th-a));if(dd<d)d=dd}
}
return d;
}
function roadCut(x,z,y0){
const r=Math.hypot(x,z);
let best=1e9,hr=null;
const smoothH=function(px,pz,dx,dz){
let a=0,n=0;
for(let k=-3;k<=3;k++){a+=terrainH(px+dx*k*1.4,pz+dz*k*1.4);n++}
return a/n;
};
[62,112,160].forEach(function(R){
const dd=Math.abs(r-R);
if(dd<best){best=dd;const sc=(r>0.001)?R/r:0;
const px=x*sc,pz=z*sc;
hr=smoothH(px,pz,-pz/Math.max(0.001,R),px/Math.max(0.001,R))+0.42;
}
});
if(r>23){const th=Math.atan2(z,x);
for(let k=0;k<12;k++){const a=k/12*Math.PI*2;const dd=Math.abs(r*Math.sin(th-a));
const t2=r*Math.cos(th-a);
const inBand=((t2>=24&&t2<=59.4)||(t2>=64.6&&t2<=109.4)||(t2>=114.6&&t2<=157.4)||(t2>=162.6&&t2<=174));
if(inBand&&dd<best){best=dd;const px=Math.cos(a)*t2,pz=Math.sin(a)*t2;
hr=smoothH(px,pz,Math.cos(a),Math.sin(a))+0.42}
}
}
const W=5.2,S=6.5;
if(hr===null||best>=W+S)return y0;
const target=hr-0.25;
if(best<=W)return target;
const t=(best-W)/S,sm=t*t*(3-2*t);
return target*(1-sm)+y0*sm;
}
const tg=new T.PlaneGeometry(SPAN,SPAN,SEG,SEG);
tg.rotateX(-Math.PI/2);
const tp=tg.attributes.position, cols=new Float32Array(tp.count*3);
for(let i=0;i<tp.count;i++){
const x=tp.getX(i),z=tp.getZ(i),y0=terrainH(x,z),y=roadCut(x,z,y0);
tp.setY(i,y);
const n=Math.max(0,Math.min(1,(y-PLAZA_Y)/60));
const g=[0.30+0.18*n,0.55+0.12*n,0.26+0.14*n];
const sand=(y<PLAZA_Y-2.2)?1:0;
const nz=(Math.abs(Math.sin(x*0.37+z*0.61)*43758.5453)%1)*0.10-0.05;
const nz2=(Math.abs(Math.sin(x*0.13-z*0.21)*21347.11)%1)*0.08-0.04;
cols[i*3]=(sand?0.63:g[0])+nz;cols[i*3+1]=(sand?0.57:g[1])+nz2;cols[i*3+2]=(sand?0.39:g[2])+nz;
}
tg.setAttribute("color",new T.BufferAttribute(cols,3));
tg.computeVertexNormals();
function grassTex(){
const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");
x.fillStyle="#6f9d4e";x.fillRect(0,0,128,128);
for(let i=0;i<2600;i++){const px=Math.random()*128,py=Math.random()*128,l=1+Math.random()*3.4;
x.strokeStyle="rgba("+(40+Math.random()*60|0)+","+(90+Math.random()*90|0)+","+(40+Math.random()*50|0)+",0.75)";
x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.random()*1.6-0.8,py-l);x.stroke()}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(90,90);t.anisotropy=2;return t}
scene.add(new T.Mesh(tg,new T.MeshLambertMaterial({vertexColors:true,map:grassTex()})));
const TSTEP=SPAN/SEG;
function meshH(x,z){
const i=Math.round((x+SPAN/2)/TSTEP), j=Math.round((z+SPAN/2)/TSTEP);
let m=-1e9;
for(let a=0;a<=1;a++)for(let b=0;b<=1;b++){
const hx=-SPAN/2+(i+a)*TSTEP, hz=-SPAN/2+(j+b)*TSTEP;
const y=terrainH(hx,hz); if(y>m)m=y;
}
return m;
}
const wg=new T.CircleGeometry(11.4,44);wg.rotateX(-Math.PI/2);
const water=new T.Mesh(wg,new T.MeshLambertMaterial({color:0x2f6f9e,transparent:true,opacity:0.88}));
water.position.y=0.05;
const world=new T.Group();scene.add(world);
const UHEMI=new T.SphereGeometry(1,18,12,0,Math.PI*2,0,Math.PI/2);
const UBOX=new T.BoxGeometry(1,1,1),UCONE=new T.ConeGeometry(1,1,4),UCYL=new T.CylinderGeometry(1,1,1,12),USPH=new T.SphereGeometry(1,10,8);
const BATCH={},GLOWM=[];
const _e=new T.Euler(),_q=new T.Quaternion(),_v3=new T.Vector3(),_s3=new T.Vector3();
function pushB(key,geo,color,x,y,z,sx,sy,sz,rx,ry,rz){
const k=key+"|"+color;let b=BATCH[k];
if(!b)b=BATCH[k]={geo:geo,color:color,m:[]};
_e.set(rx||0,ry||0,rz||0,"YXZ");_q.setFromEuler(_e);
b.m.push(new T.Matrix4().compose(_v3.set(x,y,z),_q,_s3.set(sx,sy,sz)));
}
const BX=(c,x,y,z,w,h,d,rx,ry)=>pushB("box",UBOX,c,x,y,z,w,h,d,rx,ry,0);
const CY=(c,x,y,z,r,h)=>pushB("cyl",UCYL,c,x,y,z,r,h,r,0,0,0);
const CN=(c,x,y,z,r,h,ry)=>pushB("cone",UCONE,c,x,y,z,r,h,r,0,ry,0);
const SP=(c,x,y,z,r)=>pushB("sph",USPH,c,x,y,z,r,r,r,0,0,0);
function sr(seed){let s=(seed>>>0)||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const WALLP=[0xe8cfa6,0xdcbb8e,0xf0ddb8,0xd2ac7e,0xc99a6b,0xe6d3ae,0xbfa07a,0xd9c39a,0xcbb28a,0xf2e4c4,0xb99a72,0xd6b184];
const ROOFP=[0x6b4a2f,0x7a5533,0x5c3f28,0x2f5f5c,0x3b6b62,0x8a5a3a,0x4a3524,0x2b4f4c];
const TRIMC=0xf6ecd8,STONEC=0xc7a982,WOODC=0x4a3a2a,GLASSC=0x9fd6ef,GOLDC=0xd9b25f;
function buildOne(b,idx){
const R=sr(idx*7919+13);
const w=b.w,d=b.d,H=b.h,house=(b.t==="stg");
const cs=Math.cos(b.ry||0),sn=Math.sin(b.ry||0);
const y0=b.h0;
const P=(lx,ly,lz)=>[b.x+lx*cs+lz*sn,y0+ly,b.z-lx*sn+lz*cs];
const bx=(c,lx,ly,lz,ww,hh,dd,rx)=>{const p=P(lx,ly,lz);BX(c,p[0],p[1],p[2],ww,hh,dd,rx||0,b.ry||0)};
const cy=(c,lx,ly,lz,r,hh)=>{const p=P(lx,ly,lz);CY(c,p[0],p[1],p[2],r,hh)};
const cn=(c,lx,ly,lz,r,hh)=>{const p=P(lx,ly,lz);CN(c,p[0],p[1],p[2],r,hh,(b.ry||0)+Math.PI/4)};
const sp=(c,lx,ly,lz,r)=>{const p=P(lx,ly,lz);SP(c,p[0],p[1],p[2],r)};
const gl=(lx,ly,lz,ww,hh,dd)=>{const p=P(lx,ly,lz);pushB("glass",UBOX,GLASSC,p[0],p[1],p[2],ww,hh,dd,0,b.ry||0,0)};
const wallC = WALLP[Math.floor(R()*WALLP.length)];
const roofC = ROOFP[Math.floor(R()*ROOFP.length)];
const kind = house ? Math.floor(R()*3) : 2;
bx(STONEC,0,-0.6,0,w+0.5,2.2,d+0.5);
bx(0xd8cfba,0,0.07,d/2+0.9,w+1.8,0.14,2.0);
bx(wallC,0,H/2,0,w,H,d);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(c=>bx(TRIMC,c[0]*w/2,H/2,c[1]*d/2,0.34,H,0.34));
bx(TRIMC,0,H-0.12,0,w+0.34,0.26,d+0.34);
if(kind===0){
const rh=1.7+R()*0.6;
bx(TRIMC,0,H+0.1,0,w+0.7,0.2,d+0.7);
cn(roofC,0,H+0.2+rh/2,0,Math.max(w,d)*0.72,rh);
sp(GOLDC,0,H+0.2+rh+0.16,0,0.13);
}else if(kind===1){
const rh=1.2+R()*0.5,half=d/2,ang=Math.atan2(rh,half),len=Math.hypot(half,rh)+0.4;
bx(TRIMC,0,H+0.06,0,w+0.6,0.14,d+0.6);
[1,-1].forEach(sg=>bx(roofC,0,H+rh/2,sg*d/4,w+0.7,0.16,len,sg*ang));
bx(TRIMC,0,H+rh,0,w+0.7,0.14,0.32);
const shp=new T.Shape();shp.moveTo(-w/2,0);shp.lineTo(w/2,0);shp.lineTo(0,rh);
const triG=new T.ShapeGeometry(shp);
[1,-1].forEach(sg=>{const m=new T.Mesh(triG,new T.MeshLambertMaterial({color:wallC}));const p=P(0,H,sg*(d/2-0.04));m.position.set(p[0],p[1],p[2]);m.rotation.y=(b.ry||0)+(sg<0?Math.PI:0);world.add(m)});
}else{
bx(roofC,0,H+0.12,0,w+0.5,0.24,d+0.5);
bx(TRIMC,0,H+0.52,d/2+0.18,w+0.5,0.6,0.2);
bx(TRIMC,0,H+0.52,-d/2-0.18,w+0.5,0.6,0.2);
bx(TRIMC,w/2+0.18,H+0.52,0,0.2,0.6,d+0.5);
bx(TRIMC,-w/2-0.18,H+0.52,0,0.2,0.6,d+0.5);
const nm=Math.max(2,Math.round(w/1.9)),nd=Math.max(2,Math.round(d/1.9));
for(let i=0;i<nm;i++){const lx=(i-(nm-1)/2)*(w/nm);
const p1=P(lx,H+0.85,d/2+0.18);BX(wallC,p1[0],p1[1],p1[2],0.55,0.5,0.3,0,b.ry||0);
const p2=P(lx,H+0.85,-d/2-0.18);BX(wallC,p2[0],p2[1],p2[2],0.55,0.5,0.3,0,b.ry||0);}
for(let i=0;i<nd;i++){const lz=(i-(nd-1)/2)*(d/nd);
const p3=P(w/2+0.18,H+0.85,lz);BX(wallC,p3[0],p3[1],p3[2],0.3,0.5,0.55,0,b.ry||0);
const p4=P(-w/2-0.18,H+0.85,lz);BX(wallC,p4[0],p4[1],p4[2],0.3,0.5,0.55,0,b.ry||0);}
if(!house){
const dp=P(0,H+0.35,0);
pushB("hemi",UHEMI,0xd9c39a,dp[0],dp[1],dp[2],w*0.3,w*0.24,d*0.3,0,b.ry||0,0);
const fp=P(0,H+0.35+w*0.24+0.18,0);SP(GOLDC,fp[0],fp[1],fp[2],0.18);
}
cy(0xdfe3e8,w*0.26,H+1.2,-d*0.2,0.55,1.05);
cy(0xb9c0c8,w*0.26,H+0.7,-d*0.2,0.62,0.16);
bx(0xcfc7b6,-w*0.24,H+0.98,-d*0.22,1.5,1.6,1.7);
}
if(kind!==2)bx(0x8d8478,w*0.3,H+0.95,-d*0.22,0.42,1.1,0.42);
const win=(lx,ly,lz,face,ww,wh)=>{
if(face==="z"){bx(TRIMC,lx,ly,lz+0.03,ww+0.26,wh+0.26,0.1);gl(lx,ly,lz+0.1,ww,wh,0.06);bx(TRIMC,lx,ly,lz+0.13,0.07,wh,0.08);bx(TRIMC,lx,ly-wh/2-0.1,lz+0.12,ww+0.42,0.1,0.26)}
else{bx(TRIMC,lx+0.03,ly,lz,0.1,wh+0.26,ww+0.26);gl(lx+0.1,ly,lz,0.06,wh,ww);bx(TRIMC,lx+0.13,ly,lz,0.08,wh,0.07);bx(TRIMC,lx+0.12,ly-wh/2-0.1,lz,0.26,0.1,ww+0.42)}
};
const floors=Math.max(1,Math.round(H/3.0)),fh=H/floors,nf=w<10?2:3;
for(let f=0;f<floors;f++){
const wy=fh*f+fh*0.56;
for(let i=0;i<nf;i++){
const lx=(i-(nf-1)/2)*(w/nf)*0.84;
if(f===0&&Math.abs(lx)<1.6)continue;
win(lx,wy,d/2,"z",1.0,1.15);
}
win(0,wy,-d/2,"z",1.15,1.15);
win(w/2,wy,0,"x",1.0,1.15);
win(-w/2,wy,0,"x",1.0,1.15);
}
const dw=1.9,dh=2.35;
bx(TRIMC,0,dh/2+0.1,d/2+0.04,dw+0.5,dh+0.2,0.14);
bx(WOODC,0,dh/2,d/2+0.12,dw,dh,0.09);
sp(GOLDC,dw*0.28,dh*0.5,d/2+0.2,0.07);
bx(STONEC,0,0.1,d/2+0.72,dw+1.6,0.18,1.1);
bx(STONEC,0,-0.08,d/2+1.4,dw+2.4,0.18,1.5);
bx(roofC,0,dh+0.62,d/2+0.7,dw+1.9,0.16,1.7);
bx(TRIMC,-dw*0.72,dh+0.3,d/2+0.7,0.12,0.62,1.5);
bx(TRIMC,dw*0.72,dh+0.3,d/2+0.7,0.12,0.62,1.5);
if(house&&floors>1){
bx(STONEC,0,fh+0.05,d/2+0.55,w*0.58,0.14,1.1);
bx(TRIMC,0,fh+0.5,d/2+1.05,w*0.58,0.08,0.08);
for(let i=0;i<7;i++)bx(TRIMC,(i-3)*(w*0.58/7),fh+0.28,d/2+1.05,0.06,0.5,0.06);
}
if(house&&R()>0.35){
const sg=R()>0.5?1:-1,pb=P(sg*(w/2-0.4),H*0.55,d/2-0.3);
SP(0xc2486f,pb[0],pb[1],pb[2],0.55+R()*0.25);
SP(0xd4698c,pb[0]+0.3,pb[1]+0.4,pb[2]-0.1,0.4);
}
if(!house){
[-1,1].forEach(sg=>cy(0xf2ece0,sg*1.65,1.55,d/2+1.45,0.26,3.1));
bx(roofC,0,3.3,d/2+1.45,4.6,0.3,2.7);
bx(roofC,0,H-0.55,d/2+0.14,w*0.9,0.5,0.14);
}
b.door=[b.x+Math.sin(b.ry||0)*(d/2),b.z+Math.cos(b.ry||0)*(d/2)];
}
BLDS.forEach((b,i)=>buildOne(b,i));
(function(){
const tp2=tg.attributes.position;let changed=0;
for(let i=0;i<tp2.count;i++){
const x=tp2.getX(i),z=tp2.getZ(i);let y=tp2.getY(i);const y0=y;
if(roadDist(x,z)<3.6)continue;
for(let bi=0;bi<BLDS.length;bi++){
const b=BLDS[bi],cs=Math.cos(b.ry||0),sn=Math.sin(b.ry||0);
const dx=x-b.x,dz=z-b.z;
const lx=dx*cs-dz*sn,lz=dx*sn+dz*cs;
const ex=Math.max(0,Math.abs(lx)-b.w/2),ez=Math.max(0,Math.abs(lz)-b.d/2);
const d=Math.hypot(ex,ez);
if(d>6.0)continue;
const target=b.h0+0.06;
let v;
if(d<=1.4)v=target;
else{const t=(d-1.4)/4.6,sm=t*t*(3-2*t);v=target*(1-sm)+y0*sm}
if(v>y)y=v;
}
if(y!==y0){tp2.setY(i,y);changed++}
}
if(changed){tp2.needsUpdate=true;tg.computeVertexNormals()}
})();
const GN=SEG+1,GH=new Float32Array(GN*GN).fill(-1e9);
(function(){
const tp3=tg.attributes.position;
for(let i=0;i<tp3.count;i++){
const x=tp3.getX(i),z=tp3.getZ(i);
const ii=Math.round((x+SPAN/2)/TSTEP),jj=Math.round((z+SPAN/2)/TSTEP);
if(ii<0||ii>SEG||jj<0||jj>SEG)continue;
GH[jj*GN+ii]=tp3.getY(i);
}
})();
function gridY(i,j){
i=Math.max(0,Math.min(SEG,i));j=Math.max(0,Math.min(SEG,j));
const v=GH[j*GN+i];return v<-1e8?null:v;
}
function groundH(x,z){
const fx=(x+SPAN/2)/TSTEP,fz=(z+SPAN/2)/TSTEP;
if(!(fx>=0&&fz>=0&&fx<SEG&&fz<SEG))return terrainH(x,z);
const i=Math.floor(fx),j=Math.floor(fz),tx=fx-i,tz=fz-j;
const a=gridY(i,j),b=gridY(i+1,j),c=gridY(i,j+1),d=gridY(i+1,j+1);
if(a===null||b===null||c===null||d===null)return terrainH(x,z);
if(tx+tz<=1)return a+(b-a)*tx+(c-a)*tz;
return d+(c-d)*(1-tx)+(b-d)*(1-tz);
}
function groundMax(x,z,hw,hd){
let m=-1e9;
[[-hw,-hd],[hw,-hd],[-hw,hd],[hw,hd],[0,0],[-hw,0],[hw,0],[0,-hd],[0,hd]].forEach(function(o){
const v=groundH(x+o[0],z+o[1]);if(v>m)m=v;
});
return m;
}
(function(){
const py=PLAZA_Y;
const fl=new T.Mesh(new T.CircleGeometry(19,56),mat([0.80,0.77,0.68]));
fl.rotation.x=-Math.PI/2;fl.position.y=py+0.03;world.add(fl);
for(let i=0;i<16;i++){
const wg2=new T.RingGeometry(0.06,19,6,1,i/16*Math.PI*2,Math.PI/16);
const wm2=new T.Mesh(wg2,mat([0.60,0.57,0.49]));
wm2.rotation.x=-Math.PI/2;wm2.position.y=py+0.036;world.add(wm2);
}
[[6.5,0.2],[12.5,0.16],[18.4,0.14]].forEach(q=>{
const rg3=new T.Mesh(new T.RingGeometry(q[0],q[0]+q[1],64),mat([0.50,0.47,0.40]));
rg3.rotation.x=-Math.PI/2;rg3.position.y=py+0.045;world.add(rg3)});
const ring=new T.Mesh(new T.RingGeometry(19,20.4,64),mat([0.66,0.61,0.50]));
ring.rotation.x=-Math.PI/2;ring.position.y=py+0.045;world.add(ring);
const ASPH=[0.20,0.20,0.22],KERB=[0.80,0.75,0.60],LINE=[0.93,0.90,0.76],VERGE=[0.55,0.49,0.36];
const asphaltTex=(function(){
const c=document.createElement('canvas');c.width=c.height=128;
const g=c.getContext('2d');g.fillStyle='#62626c';g.fillRect(0,0,128,128);
for(let i=0;i<7000;i++){
const v=Math.random(),k=Math.round(58+v*70);
g.fillStyle='rgba('+k+','+k+','+(k+8)+','+(0.20+v*0.35).toFixed(2)+')';
g.fillRect(Math.random()*128,Math.random()*128,1.7,1.7);
}
for(let i=0;i<160;i++){
g.fillStyle='rgba(150,150,158,'+(0.05+Math.random()*0.08).toFixed(2)+')';
g.fillRect(Math.random()*128,Math.random()*128,4,1.4);
}
const t=new T.CanvasTexture(c);
t.wrapS=t.wrapT=T.RepeatWrapping;
t.generateMipmaps=true;
t.minFilter=T.LinearMipmapLinearFilter;
t.magFilter=T.LinearFilter;
t.anisotropy=(renderer.capabilities&&renderer.capabilities.getMaxAnisotropy)?renderer.capabilities.getMaxAnisotropy():4;
if('colorSpace' in t)t.colorSpace=T.SRGBColorSpace;
return t;
})();
function roadHeights(segs,ptFn,off){
const hs=[],w=4.6;
for(let i=0;i<=segs;i++){
const q=ptFn(i/segs);
hs.push(terrainH(q[0],q[1])+off);
}
for(let pass=0;pass<2;pass++){
const src=hs.slice();
for(let i=1;i<segs;i++)hs[i]=(src[i-1]+src[i]*2+src[i+1])/4;
}
return hs;
}
function ribbonH(segs,fn,color,hs,tex,lift){
const pos=[],uv=[];let run=0;const lf=lift||0;
for(let i=0;i<segs;i++){
const A=fn(i/segs),B=fn((i+1)/segs);
const h0=hs[i]+lf,h1=hs[i+1]+lf,h0b=h0,h1b=h1;
const len=Math.hypot(B[0][0]-A[0][0],B[0][1]-A[0][1]);
pos.push(A[0][0],h0,A[0][1], B[0][0],h1,B[0][1], A[1][0],h0b,A[1][1]);
pos.push(B[0][0],h1,B[0][1], B[1][0],h1b,B[1][1], A[1][0],h0b,A[1][1]);
uv.push(0,run/16, 1,run/16, 0,(run+len)/16);
uv.push(1,run/16, 1,(run+len)/16, 0,(run+len)/16);
run+=len;
}
const g=new T.BufferGeometry();
g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
const nrm=new Float32Array(pos.length);
for(let i=1;i<nrm.length;i+=3)nrm[i]=1;
g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
const m=new T.MeshLambertMaterial({color:new T.Color(color[0],color[1],color[2]),side:T.DoubleSide});
if(tex)m.map=asphaltTex;
const me=new T.Mesh(g,m);world.add(me);return me;
}
function skirtH(segs,ptFn,hs,drop,color){
const pos=[];
for(let i=0;i<segs;i++){
const A=ptFn(i/segs),B=ptFn((i+1)/segs);
const ya=hs[i],yb=hs[i+1];
const da=Math.min(ya,terrainH(A[0],A[1]))-drop,db=Math.min(yb,terrainH(B[0],B[1]))-drop;
pos.push(A[0],ya,A[1], A[0],da,A[1], B[0],yb,B[1]);
pos.push(A[0],da,A[1], B[0],db,B[1], B[0],yb,B[1]);
}
const g=new T.BufferGeometry();
g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
g.computeVertexNormals();
const me=new T.Mesh(g,new T.MeshLambertMaterial({color:new T.Color(color[0],color[1],color[2]),side:T.DoubleSide}));
world.add(me);return me;
}
function embankH(segs,ptFn,hs,outFn,color){
const pos=[];
for(let i=0;i<segs;i++){
const A=ptFn(i/segs),B=ptFn((i+1)/segs);
const ya=hs[i],yb=hs[i+1];
const oa=outFn(i/segs),ob=outFn((i+1)/segs);
const ga=Math.min(ya-0.02,groundH(A[0],A[1])-0.06),gb=Math.min(yb-0.02,groundH(B[0],B[1])-0.06);
const da=Math.max(0.04,ya-ga),db=Math.max(0.04,yb-gb);
const ax=A[0]+oa[0]*da*1.5,az=A[1]+oa[1]*da*1.5;
const bx=B[0]+ob[0]*db*1.5,bz=B[1]+ob[1]*db*1.5;
pos.push(A[0],ya,A[1], ax,ga,az, B[0],yb,B[1]);
pos.push(ax,ga,az, bx,gb,bz, B[0],yb,B[1]);
}
const g=new T.BufferGeometry();
g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
g.computeVertexNormals();
const me=new T.Mesh(g,new T.MeshLambertMaterial({color:new T.Color(color[0],color[1],color[2]),side:T.DoubleSide}));
world.add(me);return me;
}
function ringFn(r1,r2){
return function(t){const a=t*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return [[c*r1,s*r1],[c*r2,s*r2]]};
}
[62,112,160].forEach(function(R){
const segs=Math.round(2*Math.PI*R/1.0);
const centre=function(t){const a=t*Math.PI*2;return [Math.cos(a)*R,Math.sin(a)*R]};
const hs=roadHeights(segs,centre,0.42);
embankH(segs,function(t){const a=t*Math.PI*2;return [Math.cos(a)*(R-4.8),Math.sin(a)*(R-4.8)]},hs,function(t){const a=t*Math.PI*2;return [-Math.cos(a),-Math.sin(a)]},VERGE);
embankH(segs,function(t){const a=t*Math.PI*2;return [Math.cos(a)*(R+4.8),Math.sin(a)*(R+4.8)]},hs,function(t){const a=t*Math.PI*2;return [Math.cos(a),Math.sin(a)]},VERGE);
ribbonH(segs,ringFn(R-4.8,R-3.4),VERGE,hs,null,-0.03);
ribbonH(segs,ringFn(R+3.4,R+4.8),VERGE,hs,null,-0.03);
ribbonH(segs,ringFn(R-3.4,R-2.7),KERB,hs);
ribbonH(segs,ringFn(R+2.7,R+3.4),KERB,hs);
ribbonH(segs,ringFn(R-2.7,R+2.7),ASPH,hs,true,0.035);
ribbonH(segs,ringFn(R-0.30,R+0.30),LINE,hs,null,0.10);
});
const RBANDS=[[24,59.4],[64.6,109.4],[114.6,157.4],[162.6,174]];
for(let i=0;i<12;i++){
const a=i/12*Math.PI*2,c=Math.cos(a),sn=Math.sin(a);
RBANDS.forEach(function(bd){
const r0=bd[0],r1=bd[1],segs=Math.max(8,Math.round((r1-r0)/1.0));
const rAt=function(t){return r0+t*(r1-r0)};
const centre=function(t){const r=rAt(t);return [c*r,sn*r]};
const hs=roadHeights(segs,centre,0.42);
const pt=function(off){return function(t){const r=rAt(t);return [c*r-off*sn,sn*r+off*c]}};
embankH(segs,pt(-4.8),hs,function(){return [-sn,-c]},VERGE);
embankH(segs,pt(4.8),hs,function(){return [sn,c]},VERGE);
ribbonH(segs,function(t){return [pt(-4.8)(t),pt(-3.4)(t)]},VERGE,hs,null,-0.03);
ribbonH(segs,function(t){return [pt(3.4)(t),pt(4.8)(t)]},VERGE,hs,null,-0.03);
ribbonH(segs,function(t){return [pt(-3.4)(t),pt(-2.7)(t)]},KERB,hs);
ribbonH(segs,function(t){return [pt(2.7)(t),pt(3.4)(t)]},KERB,hs);
ribbonH(segs,function(t){return [pt(-2.7)(t),pt(2.7)(t)]},ASPH,hs,true,0.035);
ribbonH(segs,function(t){return [pt(-0.30)(t),pt(0.30)(t)]},LINE,hs,null,0.10);
});
}
(function(){
const wx=-42.5,wz=-73.6,wy=groundH(wx,wz);
const grass=new T.Mesh(new T.CircleGeometry(15,40),mat([0.36,0.55,0.30]));
grass.rotation.x=-Math.PI/2;grass.position.set(wx,wy+0.07,wz);world.add(grass);
const rim=new T.Mesh(new T.RingGeometry(11.4,12.6,40),mat([0.74,0.66,0.50]));
rim.rotation.x=-Math.PI/2;rim.position.set(wx,wy+0.09,wz);world.add(rim);
water.rotation.x=-Math.PI/2;water.position.set(wx,wy+0.085,wz);world.add(water);
for(let i=0;i<8;i++){
const a=i/8*Math.PI*2+0.2,px2=wx+Math.cos(a)*13.4,pz2=wz+Math.sin(a)*13.4,py3=groundH(px2,pz2);
const tr=new T.Mesh(new T.CylinderGeometry(0.16,0.24,2.6,7),mat([0.42,0.31,0.20]));
tr.position.set(px2,py3+1.3,pz2);world.add(tr);
for(let k=0;k<5;k++){
const la=k/5*Math.PI*2;
const fr=new T.Mesh(new T.ConeGeometry(0.85,0.32,6),mat([0.24,0.52,0.28]));
fr.position.set(px2+Math.cos(la)*0.55,py3+2.62,pz2+Math.sin(la)*0.55);
fr.rotation.set(Math.sin(la)*0.5,0,-Math.cos(la)*0.5);world.add(fr);
}
}
for(let i=0;i<6;i++){
const a=i/6*Math.PI*2+0.5,bx=wx+Math.cos(a)*16.2,bz=wz+Math.sin(a)*16.2;if(roadDist(bx,bz)<4.6)continue;
const byA=groundH(bx+Math.cos(a)*0.6,bz+Math.sin(a)*0.6),byB=groundH(bx-Math.cos(a)*0.6,bz-Math.sin(a)*0.6);
const by=Math.max(byA,byB)+0.44;
const bn=new T.Mesh(new T.BoxGeometry(1.6,0.12,0.5),mat([0.62,0.46,0.30]));
bn.position.set(bx,by,bz);bn.rotation.y=-a;world.add(bn);
[[0.6,byA],[-0.6,byB]].forEach(function(pr){
const o=pr[0],gy=pr[1],h=Math.max(0.16,by-gy);
const lg=new T.Mesh(new T.BoxGeometry(0.12,h,0.4),mat([0.35,0.27,0.18]));
lg.position.set(bx+Math.cos(a)*o,gy+h/2,bz+Math.sin(a)*o);world.add(lg);
});
}
})();
[[6.5,0.14],[12.5,0.1],[17.5,0.08]].forEach(q=>{
const rg2=new T.Mesh(new T.RingGeometry(q[0],q[0]+q[1],64),mat([0.70,0.66,0.56]));
rg2.rotation.x=-Math.PI/2;rg2.position.y=py+0.05;world.add(rg2)});
for(let i=0;i<16;i++){const a=i/16*Math.PI*2;
const ln=new T.Mesh(new T.BoxGeometry(0.14,0.02,11.6),mat([0.72,0.69,0.60]));
ln.position.set(Math.cos(a)*12.6,py+0.052,Math.sin(a)*12.6);ln.rotation.y=-a;world.add(ln)}
const pathM=mat([0.74,0.70,0.60]);
const p1=new T.Mesh(new T.PlaneGeometry(7,64),pathM);p1.rotation.x=-Math.PI/2;p1.position.set(0,py+0.035,-16);world.add(p1);
const p2=new T.Mesh(new T.PlaneGeometry(64,7),pathM);p2.rotation.x=-Math.PI/2;p2.position.set(0,py+0.035,-6);world.add(p2);
const p3=new T.Mesh(new T.PlaneGeometry(7,48),pathM);p3.rotation.x=-Math.PI/2;p3.position.set(0,py+0.035,44);world.add(p3);
(function(){
const gm=new T.MeshLambertMaterial({color:0xd4a24a,emissive:new T.Color(0.12,0.08,0.02)});
[0,Math.PI/4].forEach(a=>{
const sq=new T.Mesh(new T.PlaneGeometry(13,13),gm);
sq.rotation.x=-Math.PI/2;sq.rotation.z=a;sq.position.y=py+0.055;world.add(sq);
});
const rimS=new T.Mesh(new T.RingGeometry(7.6,8.0,64),mat([0xd4a24a]));
rimS.rotation.x=-Math.PI/2;rimS.position.y=py+0.058;world.add(rimS);
})();
const bowl=new T.Mesh(new T.CylinderGeometry(3.7,3.8,1.0,32,1,true),mat([0xbfb59b]));
bowl.position.y=py+0.5;world.add(bowl);
const bot=new T.Mesh(new T.CircleGeometry(3.7,32),mat([0x9e9584]));
bot.rotation.x=-Math.PI/2;bot.position.y=py+0.04;world.add(bot);
const watM=new T.MeshLambertMaterial({color:0x3aa9d6,transparent:true,opacity:0.92,emissive:new T.Color(0,0,0)});
if(window.__w4glow)window.__w4glow.push(watM);
const wat=new T.Mesh(new T.CircleGeometry(3.45,40),watM);
wat.rotation.x=-Math.PI/2;wat.position.y=py+0.72;world.add(wat);
const rim2=new T.Mesh(new T.RingGeometry(3.45,3.85,48),mat([0xd6cdb4]));
rim2.rotation.x=-Math.PI/2;rim2.position.y=py+1.03;world.add(rim2);
CY(0xd6cdb4,0,py+1.45,0,0.3,0.9);
CY(0xbfb59b,0,py+1.95,0,0.55,0.18);
CY(0xd6cdb4,0,py+2.15,0,0.1,0.4);
for(let i=0;i<14;i++){
const a=i/14*Math.PI*2,r=27.5,x=Math.cos(a)*r,z=Math.sin(a)*r,y=groundH(x,z);
if(insideBld(x,z,3))continue;
CY(0x7a5a37,x,y+2.2,z,0.3,4.4);
for(let j=0;j<6;j++){const ang=j/6*Math.PI*2;
const lf=new T.Mesh(new T.ConeGeometry(1.5,0.5,4),mat([0.2,0.42,0.25]));
lf.position.set(x+Math.cos(ang)*0.95,y+4.35,z+Math.sin(ang)*0.95);
lf.rotation.z=0.6;lf.rotation.y=ang;world.add(lf)}
}
(function(){
const bx=11.0,bz=-12.0,by=Math.max(groundH(bx,bz),PLAZA_Y+0.02);
const g=new T.Group();g.position.set(bx,by,bz);g.rotation.y=0.10;
const STONE=mat([0.78,0.74,0.62]),FRAME=mat([0.30,0.21,0.13]),POST=mat([0.40,0.28,0.16]),GOLD=mat([0.80,0.64,0.24]),ROOF=mat([0.22,0.34,0.28]);
const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
add(new T.BoxGeometry(4.5,0.30,1.05),STONE,0,0.15,0);
add(new T.BoxGeometry(4.0,0.14,0.90),STONE,0,0.37,0);
[-1.72,1.72].forEach(function(px){add(new T.BoxGeometry(0.24,3.0,0.24),POST,px,1.90,0)});
add(new T.BoxGeometry(4.05,2.45,0.18),FRAME,0,2.30,0);
const c=document.createElement('canvas');c.width=1024;c.height=580;
const x=c.getContext('2d');
x.fillStyle='#efe3c6';x.fillRect(0,0,1024,580);
x.fillStyle='#14382f';x.fillRect(0,0,1024,124);
x.fillStyle='#e2c46f';x.fillRect(0,124,1024,10);
const star=function(cx,cy,r,fill){
x.beginPath();
for(let i=0;i<16;i++){const a=i/16*Math.PI*2-Math.PI/2,rr=(i%2?r*0.42:r);
const px=cx+Math.cos(a)*rr,py2=cy+Math.sin(a)*rr;i?x.lineTo(px,py2):x.moveTo(px,py2)}
x.closePath();x.fillStyle=fill;x.fill();};
star(96,62,38,'#d8b558');star(928,62,38,'#d8b558');
x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
x.fillStyle='#f8f1dc';x.font='bold 50px "Noto Sans Arabic","Tahoma",sans-serif';
x.fillText('مجموعة المجرة الكشفية والإرشادية',512,54);
x.fillStyle='#d9c48a';x.font='bold 26px "Noto Sans Arabic","Tahoma",sans-serif';
x.fillText('لوحة إعلانات المجموعة',512,98);
const items=[['اجتماع مجلس المجموعة','الجمعة ٦:٠٠ مساءً — قاعة الإدارة'],['رحلة كشفية إلى الجبل','السبت ٨:٠٠ صباحاً — التجمع أمام الساحة'],['تسليم الزي الكشفي','الأحد القادم — مخزن المجموعة']];
x.textAlign='right';
items.forEach(function(it,i){
const y0=200+i*132;
x.fillStyle='#2b2b2b';x.font='bold 44px "Noto Sans Arabic","Tahoma",sans-serif';
x.fillText(it[0],946,y0);
x.fillStyle='#5a5346';x.font='30px "Noto Sans Arabic","Tahoma",sans-serif';
x.fillText(it[1],946,y0+50);
x.strokeStyle='#c9a227';x.lineWidth=2;x.beginPath();x.moveTo(78,y0+82);x.lineTo(946,y0+82);x.stroke();
});
x.strokeStyle='#c9a227';x.lineWidth=10;x.strokeRect(14,14,996,552);
const tex=new T.CanvasTexture(c);if(T.SRGBColorSpace)tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
const face=new T.Mesh(new T.PlaneGeometry(3.70,2.10),new T.MeshLambertMaterial({map:tex,emissive:new T.Color(0.17,0.16,0.13)}));
face.position.set(0,2.30,0.17);g.add(face);
add(new T.BoxGeometry(4.35,0.10,0.40),GOLD,0,3.52,0.05);
add(new T.BoxGeometry(4.55,0.10,0.95),GOLD,0,3.55,0.04);
add(new T.BoxGeometry(4.55,0.16,0.95),ROOF,0,3.67,0.04);
world.add(g);
BUMP.push({x:bx,z:bz,r:2.1});
})();
(function(){
const STONE=0xd8cfb8,METAL=0x33373d,WOOD=0x7a5a37,DARK=0x4a3a26;
for(let i=0;i<10;i++){
const a=i/10*Math.PI*2+0.31,r=23.9,x=Math.cos(a)*r,z=Math.sin(a)*r,y=groundH(x,z);
CY(STONE,x,y+0.12,z,0.34,0.24);
BUMP.push({x:x,z:z,r:0.45});
CY(METAL,x,y+1.95,z,0.085,3.7);
BX(METAL,x,y+3.82,z,0.30,0.10,0.30);
BX(0xffe9b0,x,y+3.62,z,0.42,0.30,0.42);
}
for(let i=0;i<10;i++){
const a=i/10*Math.PI*2+0.63,r=22.3,x=Math.cos(a)*r,z=Math.sin(a)*r,y=groundH(x,z),ry=-a+Math.PI/2;
if(roadDist(x,z)<4.6)continue;
BUMP.push({x:x,z:z,r:0.95});
BX(WOOD,x,y+0.46,z,1.75,0.12,0.55,0,ry);
BX(WOOD,x-Math.cos(a+Math.PI/2)*0.0,y+0.80,z,1.75,0.42,0.10,0.28,ry);
[-0.62,0.62].forEach(function(o){
const lx=x+Math.cos(a)*o,lz=z+Math.sin(a)*o,gy=Math.min(y,groundH(lx,lz)),lh=Math.max(0.2,(y+0.46)-gy);
BX(DARK,lx,gy+lh/2,lz,0.12,lh,0.44,0,ry);
});
}
for(let i=0;i<8;i++){
const a=i/8*Math.PI*2+0.15,r=25.4,x=Math.cos(a)*r,z=Math.sin(a)*r,y=groundH(x,z);
BUMP.push({x:x,z:z,r:1.15});
BX(STONE,x,y+0.32,z,1.6,0.64,1.6,0,a);
BX(0x5a4630,x,y+0.66,z,1.4,0.10,1.4,0,a);
SP(0x2f6b34,x,y+1.05,z,0.62);
SP(0x2f6b34,x+0.42,y+0.92,z-0.22,0.46);
SP(0xb8387a,x-0.30,y+0.88,z+0.26,0.32);
}
for(let i=0;i<28;i++){
const a=i/28*Math.PI*2,r=20.7,x=Math.cos(a)*r,z=Math.sin(a)*r,y=groundH(x,z);
BUMP.push({x:x,z:z,r:0.28});
CY(STONE,x,y+0.30,z,0.14,0.60);
CY(0xb9a97f,x,y+0.62,z,0.16,0.06);
}
})();
for(let row=0;row<5;row++){
for(let i=0;i<5;i++){
const bxp=-24+row*0.0, bzp=64+row*3.4, bxx=bxp-(i-2)*4.2;
BX(0x7a5a37,bxx,PLAZA_Y+0.5,bzp,3.2,0.22,0.9);
BX(0x5d4227,bxx,PLAZA_Y+0.26,bzp,3.2,0.5,0.16);
}
}
(function(){
const px=-66,pz=-52,py2=groundH(px,pz);
const rim=new T.Mesh(new T.CircleGeometry(15,40),mat([0.78,0.72,0.56]));
rim.rotation.x=-Math.PI/2;rim.position.set(px,py2+0.04,pz);world.add(rim);
const wat2=new T.Mesh(new T.CircleGeometry(13.4,40),new T.MeshLambertMaterial({color:0x2fb5b0,transparent:true,opacity:0.92}));
wat2.rotation.x=-Math.PI/2;wat2.position.set(px,py2+0.08,pz);world.add(wat2);
for(let i=0;i<9;i++){const a=Math.random()*6.283,r=6+Math.random()*6;
SP(0x8d8478,px+Math.cos(a)*r,py2+0.2,pz+Math.sin(a)*r,0.4+Math.random()*0.5)}
})();
})();
function insideBld(x,z,ex){
for(let i=0;i<BLDS.length;i++){
const b=BLDS[i],cs=Math.cos(b.ry||0),sn=Math.sin(b.ry||0),dx=x-b.x,dz=z-b.z;
const lx=dx*cs-dz*sn,lz=dx*sn+dz*cs;
if(Math.abs(lx)<b.w/2+ex&&Math.abs(lz)<b.d/2+ex)return true;
}
return false}
Object.keys(BATCH).forEach(k=>{
const b=BATCH[k],m=new T.MeshLambertMaterial({color:b.color});
const im=new T.InstancedMesh(b.geo,m,b.m.length);
for(let i=0;i<b.m.length;i++)im.setMatrixAt(i,b.m[i]);
im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;world.add(im);
if(k.indexOf("glass")===0)GLOWM.push(m);
});
window.__w4glow=GLOWM;
const TREES=[];
for(let i=0;i<520;i++){
const a=Math.random()*Math.PI*2,r=42+Math.random()*230;
const x=Math.cos(a)*r,z=Math.sin(a)*r;
if(Math.hypot(x-0,z-76)<30)continue;
if(insideBld(x,z,8))continue;
const y=groundH(x,z);if(y<1.2)continue;
TREES.push([x,y,z,0.8+Math.random()*0.9]);
}
const trunkG=new T.CylinderGeometry(0.16,0.26,1.7,5);trunkG.translate(0,0.85,0);
const trunkI=new T.InstancedMesh(trunkG,mat([0.32,0.22,0.14]),TREES.length);
const leafG=new T.IcosahedronGeometry(1.55,1);
const leafI=new T.InstancedMesh(leafG,mat([0.22,0.46,0.26]),TREES.length*3);
const dm=new T.Object3D();
TREES.forEach((t,i)=>{dm.position.set(t[0],t[1],t[2]);dm.scale.setScalar(t[3]);dm.rotation.y=i;dm.updateMatrix();
trunkI.setMatrixAt(i,dm.matrix);
for(let k=0;k<3;k++){
const sc=t[3]*(1.05-k*0.18),ox=(k-1)*0.55*t[3],oy=2.5+k*0.55,oz=(k%2?0.35:-0.3)*t[3];
dm.position.set(t[0]+ox,t[1]+oy,t[2]+oz);dm.scale.set(sc,sc*0.85,sc);dm.rotation.y=i+k;dm.updateMatrix();
leafI.setMatrixAt(i*3+k,dm.matrix);
}});
world.add(trunkI);world.add(leafI);
const carC=[[0.72,0.2,0.2],[0.18,0.32,0.6],[0.85,0.85,0.88],[0.2,0.5,0.35]];
[[24,-22],[-26,-20],[26,16],[-24,18]].forEach((pt,i)=>{
const c=carC[i%4],g=new T.Group();
const hFL=groundH(pt[0]-1.3,pt[1]-0.92),hFR=groundH(pt[0]+1.3,pt[1]-0.92),hBL=groundH(pt[0]-1.3,pt[1]+0.92),hBR=groundH(pt[0]+1.3,pt[1]+0.92);
const y=(hFL+hFR+hBL+hBR)/4-0.10;
const hL=(hFL+hBL)/2,hR=(hFR+hBR)/2,hF=(hFL+hFR)/2,hB=(hBL+hBR)/2;
const body=new T.Mesh(new T.BoxGeometry(4.2,0.72,1.9),mat(c));body.position.y=0.78;g.add(body);
const cab=new T.Mesh(new T.BoxGeometry(2.1,0.66,1.72),mat(c.map(v=>Math.min(1,v*1.08))));cab.position.set(-0.15,1.42,0);g.add(cab);
const glass=mat([0.55,0.75,0.9]);
[-0.88,0.88].forEach(sz=>{const w=new T.Mesh(new T.BoxGeometry(1.9,0.5,0.06),glass);w.position.set(-0.15,1.45,sz);g.add(w)});
const wm2=mat([0.12,0.12,0.14]);
[[1.3,0.92],[1.3,-0.92],[-1.3,0.92],[-1.3,-0.92]].forEach(w=>{
const t=new T.Mesh(new T.CylinderGeometry(0.34,0.34,0.26,10),wm2);
t.rotation.x=Math.PI/2;t.position.set(w[0],0.34,w[1]);g.add(t)});
g.position.set(pt[0],y,pt[1]);g.rotation.z=Math.atan2(hR-hL,2.6);g.rotation.x=-Math.atan2(hB-hF,1.84);world.add(g);
});
(function(){
const PX=0,PZ=76,PW=42,PD=26,g=new T.Group();
const py=(function(){let m=-1e9;[[-PW/2,-PD/2],[PW/2,-PD/2],[-PW/2,PD/2],[PW/2,PD/2],[0,0]].forEach(function(o){const y=groundH(PX+o[0],PZ+o[1]);if(y>m)m=y});return m+0.06})();
const base=new T.Mesh(new T.BoxGeometry(PW,0.14,PD),mat([0.24,0.52,0.27]));base.position.y=-0.07;g.add(base);
const wl=mat([0.95,0.97,0.95]);
const line=(w,d,x,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,0.05,d),wl);m.position.set(x,0.02,z);g.add(m)};
line(PW,0.16,0,-PD/2+0.2);line(PW,0.16,0,PD/2-0.2);line(0.16,PD,-PW/2+0.2,0);line(0.16,PD,PW/2-0.2,0);line(PW,0.16,0,0);
for(let i=0;i<20;i++){const a=i/20*Math.PI*2;line(1.7,0.16,Math.cos(a)*6,Math.sin(a)*6)}
[-1,1].forEach(s=>{const gy=1.1,gz=s*(PD/2-0.4);
[-3.4,3.4].forEach(o=>{const p=new T.Mesh(new T.BoxGeometry(0.16,2.2,0.16),wl);p.position.set(o,gy,gz);g.add(p)});
const bar=new T.Mesh(new T.BoxGeometry(7,0.16,0.16),wl);bar.position.set(0,2.1,gz);g.add(bar)});
const kerbC=0xd8cfb8;
[[PW+1.0,0.55,0.5,0,-PD/2-0.25],[PW+1.0,0.55,0.5,0,PD/2+0.25],[0.5,0.55,PD+1.0,-PW/2-0.25,0],[0.5,0.55,PD+1.0,PW/2+0.25,0]].forEach(function(k){
const m=new T.Mesh(new T.BoxGeometry(k[0],k[1],k[2]),mat([0.72,0.66,0.52]));
m.position.set(k[3],-0.30,k[4]);g.add(m);
});
g.position.set(PX,py,PZ);world.add(g);
})();
(function(){
const FL=[0.42,0.55,0.95],FL2=[0.72,0.5,0.95],FL3=[0.98,0.92,0.62];
const petal=new T.SphereGeometry(0.062,6,5);
const mkFlower=(c,n)=>{const im=new T.InstancedMesh(petal,new T.MeshLambertMaterial({color:new T.Color(c[0],c[1],c[2]),emissive:new T.Color(c[0]*0.25,c[1]*0.25,c[2]*0.25)}),n);
const d=new T.Object3D();let k=0;
while(k<n){const a=Math.random()*6.283,r=31+Math.random()*78,x=Math.cos(a)*r,z=Math.sin(a)*r;
const y=groundH(x,z);if(y<PLAZA_Y-4||insideBld(x,z,4))continue;
d.position.set(x,y+0.09,z);const s=0.7+Math.random()*0.6;d.scale.setScalar(s);d.rotation.y=Math.random()*6.28;d.updateMatrix();im.setMatrixAt(k++,d.matrix)}
world.add(im)};
mkFlower(FL,260);mkFlower(FL2,220);mkFlower(FL3,180);
const bushG=new T.IcosahedronGeometry(0.62,1);
const bushI=new T.InstancedMesh(bushG,mat([0.24,0.44,0.24]),180);
const bd=new T.Object3D();let bi=0;
while(bi<180){const a=Math.random()*6.283,r=16+Math.random()*100,x=Math.cos(a)*r,z=Math.sin(a)*r;
const y=groundH(x,z);if(y<PLAZA_Y-4||insideBld(x,z,4.5)||Math.hypot(x,z)<22.5)continue;
bd.position.set(x,y+0.20,z);const sx3=0.55+Math.random()*0.30;bd.scale.set(sx3,0.55+Math.random()*0.25,0.55+Math.random()*0.30);bd.updateMatrix();bushI.setMatrixAt(bi++,bd.matrix);
if(Math.hypot(x,z)<46)BUMP.push({x:x,z:z,r:0.62*sx3+0.18})}
world.add(bushI);
const glowTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");
const rg=g.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,"rgba(255,236,180,1)");rg.addColorStop(0.4,"rgba(255,214,120,0.55)");rg.addColorStop(1,"rgba(255,200,90,0)");
g.fillStyle=rg;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
for(let i=0;i<12;i++){
const a=i/12*Math.PI*2,x=Math.cos(a)*54,z=Math.sin(a)*54,y=groundH(x,z),g=new T.Group();
const pole=new T.Mesh(new T.CylinderGeometry(0.07,0.09,5.4,7),mat([0.22,0.22,0.28]));pole.position.y=1.5;g.add(pole);
const lamp=new T.Mesh(new T.SphereGeometry(0.26,10,8),new T.MeshBasicMaterial({color:new T.Color(1,0.92,0.72)}));lamp.position.y=4.3;g.add(lamp);
const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
sp.scale.set(1.15,1.15,1);sp.position.y=4.3;g.add(sp);
(window.__w4lamps=window.__w4lamps||[]).push(sp.material);
g.position.set(x,y,z);world.add(g);
}
for(let i=0;i<8;i++){
const a=i/8*Math.PI*2,x=Math.cos(a)*30,z=Math.sin(a)*30,g=new T.Group();if(Math.hypot(x,z)<22.5||roadDist(x,z)<4.6)continue;
const gA=groundH(x+0.6*Math.cos(a),z+0.6*Math.sin(a)),gB=groundH(x-0.6*Math.cos(a),z-0.6*Math.sin(a));
const seatY=Math.max(gA,gB)+0.44;
const seat=new T.Mesh(new T.BoxGeometry(1.6,0.12,0.5),mat([0.55,0.36,0.22]));seat.position.y=seatY;g.add(seat);
[[-0.6,gA],[0.6,gB]].forEach(function(pr){const o=pr[0],gy=pr[1],h=Math.max(0.16,seatY-gy);
const l=new T.Mesh(new T.BoxGeometry(0.12,h,0.4),mat([0.4,0.28,0.18]));l.position.set(o,gy+h/2,0);g.add(l)});
const back=new T.Mesh(new T.BoxGeometry(1.6,0.4,0.1),mat([0.55,0.36,0.22]));back.position.set(0,seatY+0.27,-0.2);g.add(back);
g.position.set(x,0,z);g.rotation.y=-a;world.add(g);
}
const N=0,pos=new Float32Array(3);
for(let i=0;i<N;i++){const a=Math.random()*6.283,r=Math.random()*70;
pos[i*3]=Math.cos(a)*r;pos[i*3+1]=PLAZA_Y+0.6+Math.random()*7;pos[i*3+2]=Math.sin(a)*r}
const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pos,3));
const pm=new T.PointsMaterial({color:new T.Color(1,0.96,0.78),map:glowTex,size:0.34,transparent:true,opacity:0.9,blending:T.AdditiveBlending,depthWrite:false,sizeAttenuation:true});
const pts=new T.Points(pg,pm);scene.add(pts);
window.__w4pts=pts;
})();
(function(){
const N=700,pos=new Float32Array(N*3);
for(let i=0;i<N;i++){
const u=Math.random()*2-1,th=Math.random()*6.283,r=420,sq=Math.sqrt(1-u*u);
pos[i*3]=r*sq*Math.cos(th);pos[i*3+1]=Math.abs(r*u)*0.85+30;pos[i*3+2]=r*sq*Math.sin(th);
}
const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));
const sc=document.createElement("canvas");sc.width=sc.height=32;const sx=sc.getContext("2d");
const sr=sx.createRadialGradient(16,16,0,16,16,16);
sr.addColorStop(0,"rgba(255,255,255,1)");sr.addColorStop(0.45,"rgba(255,255,255,0.8)");sr.addColorStop(1,"rgba(255,255,255,0)");
sx.fillStyle=sr;sx.fillRect(0,0,32,32);
const stars=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:3.4,map:new T.CanvasTexture(sc),sizeAttenuation:false,transparent:true,opacity:0.95,depthWrite:false,fog:false,blending:T.AdditiveBlending}));scene.add(stars);window.__w4sky={stars:stars,moon:null};
const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");
const rg=x.createRadialGradient(64,64,0,64,64,64);
rg.addColorStop(0,"rgba(255,252,240,1)");rg.addColorStop(0.22,"rgba(255,246,220,0.95)");rg.addColorStop(0.45,"rgba(255,236,190,0.35)");rg.addColorStop(1,"rgba(255,230,170,0)");
x.fillStyle=rg;x.fillRect(0,0,128,128);
const mt=new T.CanvasTexture(c);
const moon=new T.Sprite(new T.SpriteMaterial({map:mt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
moon.scale.set(90,90,1);moon.position.set(150,120,-220);scene.add(moon);if(window.__w4sky)window.__w4sky.moon=moon;
})();
const SKC=[[0.96,0.83,0.7],[0.91,0.72,0.56],[0.78,0.56,0.37],[0.64,0.42,0.25],[0.43,0.27,0.16]];
const HCC=[[0.12,0.1,0.09],[0.29,0.18,0.11],[0.54,0.35,0.17],[0.85,0.7,0.42],[0.71,0.25,0.18]];
const SHC=[[0.18,0.44,0.66],[0.18,0.55,0.34],[0.71,0.34,0.23],[0.61,0.44,0.07],[0.48,0.31,0.63],[0.12,0.44,0.47]];
function gradTex(){
const d=new Uint8Array([70,140,205,255]);
const t=new T.DataTexture(d,4,1,T.RedFormat);t.needsUpdate=true;
t.minFilter=T.NearestFilter;t.magFilter=T.NearestFilter;return t;
}
const GT=gradTex();
function tm(c){return new T.MeshToonMaterial({color:new T.Color(c[0],c[1],c[2]),gradientMap:GT})}
function sph(parent,c,rx,ry,rz,x,y,z,seg){
const m=new T.Mesh(new T.SphereGeometry(1,seg||14,seg?Math.max(6,seg-4):10),tm(c));
m.scale.set(rx,ry,rz);m.position.set(x,y,z);parent.add(m);return m;
}
function cap(parent,c,r,len,x,y,z,rotX){
const g=new T.CapsuleGeometry(r,len,6,10);
const m=new T.Mesh(g,tm(c));m.position.set(x,y,z);if(rotX)m.rotation.x=rotX;parent.add(m);return m;
}
function makeChar(look,outline){
look=look||[0,1,0,0,0,0,0,0];
const sk=SKC[(look[0]|0)%5]||SKC[0],hc=HCC[(look[2]|0)%5]||HCC[0],sh=SHC[(look[3]|0)%6]||SHC[0];
const dr=(look[5]|0),hj=(look[6]|0),fc=(look[7]|0);
const pants=[0.20,0.25,0.42],dark=[0.13,0.11,0.13],gold=[0.88,0.72,0.24];
const hcl=hc.map(v=>Math.min(1,v*1.25+0.06));
const g=new T.Group();
const legY=0.34;
[[-0.10,1],[0.10,1]].forEach(([x])=>{
cap(g,pants,0.075,0.26,x,legY,0);
sph(g,dark,0.085,0.055,0.11,x,0.045,0.03,10);
});
if(dr===1||dr===2){
const dm=dr===2?sh.map(v=>v*0.85):sh;
const skirt=new T.Mesh(new T.CylinderGeometry(0.19,0.33,0.62,14),tm(dm));
skirt.position.y=0.55;g.add(skirt);
}else{
const hips=new T.Mesh(new T.CylinderGeometry(0.155,0.175,0.22,12),tm(pants));
hips.position.y=0.56;g.add(hips);
}
const torso=new T.Mesh(new T.CylinderGeometry(0.145,0.175,0.42,14),tm(sh));
torso.position.y=0.86;g.add(torso);
sph(g,sh,0.19,0.13,0.135,0,1.03,0,14);
[[-1],[1]].forEach(([sx])=>{
const a=cap(g,sh,0.052,0.30,sx*0.20,0.92,0);
a.rotation.z=sx*0.13;
sph(g,sk,0.055,0.06,0.055,sx*0.225,0.70,0,10);
});
cap(g,sk,0.05,0.06,0,1.13,0);
const head=sph(g,sk,0.235,0.245,0.225,0,1.34,0,18);
const jaw=sph(g,sk,0.155,0.115,0.15,0,1.20,0.02,14);
const eyeWhite=[0.99,0.99,1],iris=[0.32,0.20,0.13],pup=[0.07,0.06,0.08];
[-1,1].forEach(sx=>{
sph(g,eyeWhite,0.062,0.078,0.04,sx*0.093,1.335,0.185,12);
sph(g,iris,0.043,0.058,0.028,sx*0.093,1.325,0.205,12);
sph(g,pup,0.024,0.034,0.016,sx*0.093,1.318,0.216,10);
sph(g,[1,1,1],0.016,0.019,0.010,sx*0.078,1.362,0.222,8);
sph(g,[1,1,1],0.009,0.010,0.006,sx*0.108,1.318,0.220,8);
const lash=new T.Mesh(new T.BoxGeometry(0.095,0.014,0.02),new T.MeshBasicMaterial({color:new T.Color(0.12,0.09,0.10)}));
lash.position.set(sx*0.093,1.404,0.196);lash.rotation.z=sx*0.10;g.add(lash);
const brow=new T.Mesh(new T.BoxGeometry(0.075,0.014,0.018),new T.MeshBasicMaterial({color:new T.Color(hc[0]*0.75,hc[1]*0.75,hc[2]*0.75)}));
brow.position.set(sx*0.093,1.432,0.196);brow.rotation.z=-sx*0.14;g.add(brow);
if(fc===2){
const ring=new T.Mesh(new T.TorusGeometry(0.062,0.008,6,16),new T.MeshBasicMaterial({color:new T.Color(0.14,0.16,0.22)}));
ring.position.set(sx*0.093,1.335,0.222);g.add(ring);
}
if(fc===1)sph(g,[0.94,0.62,0.62],0.030,0.020,0.012,sx*0.150,1.283,0.168,8);
});
sph(g,[0.90,0.70,0.62],0.020,0.024,0.020,0,1.298,0.212,8);
if(fc===1)sph(g,[0.80,0.36,0.36],0.030,0.018,0.012,0,1.256,0.196,8);
else{const mo=new T.Mesh(new T.BoxGeometry(0.038,0.010,0.012),new T.MeshBasicMaterial({color:new T.Color(0.72,0.42,0.42)}));
mo.position.set(0,1.262,0.198);g.add(mo)}
if(hj>0){
sph(g,hc,0.262,0.272,0.252,0,1.345,-0.005,18);
sph(g,hc,0.238,0.150,0.235,0,1.185,-0.02,16);
sph(g,hc,0.225,0.095,0.19,0,1.45,0.03,16);
const band=new T.Mesh(new T.TorusGeometry(0.205,0.045,8,20),tm(hc));
band.position.set(0,1.30,0.10);band.rotation.x=1.35;g.add(band);
const drape=new T.Mesh(new T.CylinderGeometry(0.20,0.30,0.34,16),tm(hc));
drape.position.y=1.02;g.add(drape);
if(hj===2){
const long=new T.Mesh(new T.CylinderGeometry(0.24,0.42,0.62,18),tm(hc));
long.position.y=0.62;g.add(long);
}
}else{
sph(g,hc,0.252,0.215,0.245,0,1.395,-0.02,18);
sph(g,hc,0.235,0.235,0.215,0,1.315,-0.075,16);
const backL=(look[2]|0)>=2;
if(backL){const bh=new T.Mesh(new T.CylinderGeometry(0.20,0.15,0.42,14),tm(hc));bh.position.set(0,1.06,-0.10);g.add(bh)}
[-1,1].forEach(sx=>{
const side=cap(g,hc,0.055,0.20,sx*0.225,1.30,0.02);side.rotation.z=sx*0.10;
const lock=cap(g,hcl,0.040,0.16,sx*0.195,1.255,0.145);lock.rotation.z=sx*0.18;
});
for(let k=-1;k<=1;k++){
const b=cap(g,hcl,0.052,0.13,k*0.085,1.415,0.155);b.rotation.x=0.45;b.rotation.z=k*0.16;
}
}
const neck=new T.Mesh(new T.ConeGeometry(0.13,0.16,12),tm(gold));
neck.position.set(0,1.10,0.03);neck.rotation.x=Math.PI;g.add(neck);
const badge=new T.Mesh(new T.BoxGeometry(0.045,0.045,0.012),tm(gold));
badge.position.set(-0.10,0.93,0.135);g.add(badge);
if(outline){
const ol=new T.MeshBasicMaterial({color:new T.Color(0.10,0.09,0.12),side:T.BackSide});
const kids=[...g.children];
kids.forEach(k=>{if(k.isMesh&&k.geometry){const c=k.clone();c.material=ol;c.scale.multiplyScalar(1.055);g.add(c)}});
}
g.userData.head=head;
return g;
}
const P={x:0,z:14,y:0,ang:0,spd:0,walk:0};window.__w4P=P;window.__NO_VRM=1;
const goalRing=new T.Mesh(new T.RingGeometry(0.85,1.25,36),new T.MeshBasicMaterial({color:0xffd75e,transparent:true,opacity:0.92,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
goalRing.rotation.x=-Math.PI/2;goalRing.visible=false;world.add(goalRing);
let GOAL=null;
window.__w4go=function(x,z){if(!isFinite(x)||!isFinite(z))return 0;GOAL={x:+x,z:+z,lx:+x,lz:+z,t:0};goalRing.position.set(x,Math.max(terrainH(x,z),PLAZA_Y)+0.14,z);goalRing.visible=true;return 1};
window.__w4goal=function(){return GOAL?{x:GOAL.x,z:GOAL.z}:null};
let player=makeChar(cur&&cur.look?cur.look:null,true);player.visible=false;window.__w4oldPlayer=player;scene.add(player);
const NPCS=[];
const NPC_LOOKS=[[0,1,2,0,1,0,0,0],[1,1,0,1,1,0,1,0],[2,2,1,2,0,0,0,1],[3,0,3,3,1,0,1,1],[4,3,4,4,0,1,0,0],[1,0,2,5,0,0,1,0]];
if(false)NPC_LOOKS.forEach((L,i)=>{
const a=i/NPC_LOOKS.length*Math.PI*2,r=24+((i*7)%14);
const g=makeChar(L);scene.add(g);
NPCS.push({g:g,x:Math.cos(a)*r,z:Math.sin(a)*r,tx:Math.cos(a+2)*r,tz:Math.sin(a+2)*r,ang:a,walk:0,spd:1.2+(i%3)*0.2});
});
function setPlayerLook(){if(player)scene.remove(player);player=makeChar(cur&&cur.look?cur.look:null,true);player.visible=false;window.__w4oldPlayer=player;scene.add(player)}
let camYaw=0,camPitch=0.26,camDist=5.6;
const keys={};
addEventListener("keydown",e=>{const k=e.key.toLowerCase();keys[k]=1;if(k==="enter")tryEnter();
if(["arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault()});
addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=0});
let joy=null,drag=null;const ptrs=new Map();let pinch=null;
function lpos(e){const r=cv3.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
cv3.addEventListener("pointerdown",e=>{
const[x,y]=lpos(e),h=cv3.clientHeight,w=cv3.clientWidth;
ptrs.set(e.pointerId,[x,y]);
if(ptrs.size>=2){const a=[...ptrs.values()];pinch={d:Math.max(10,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])),base:camDist};joy=null;drag=null;return}
if(y>h-150&&(x<150||x>w-150)){joy={x,y,dx:0,dy:0,id:e.pointerId};cv3.setPointerCapture(e.pointerId)}
else{drag={x,y,id:e.pointerId};cv3.setPointerCapture(e.pointerId)}});
cv3.addEventListener("pointermove",e=>{
const[x,y]=lpos(e);
if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,[x,y]);
if(pinch&&ptrs.size>=2){const a=[...ptrs.values()],d=Math.max(10,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]));
camDist=clamp(pinch.base*pinch.d/d,3.5,22);return}
if(joy&&e.pointerId===joy.id){joy.dx=clamp((x-joy.x)/55,-1,1);joy.dy=clamp((y-joy.y)/55,-1,1)}
if(drag&&e.pointerId===drag.id){camYaw-=(x-drag.x)*0.006;camPitch=clamp(camPitch+(y-drag.y)*0.004,0.05,1.15);drag.x=x;drag.y=y}});
const endP=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;
if(joy&&e.pointerId===joy.id)joy=null;if(drag&&e.pointerId===drag.id)drag=null};
cv3.addEventListener("pointerup",endP);cv3.addEventListener("pointercancel",endP);
cv3.addEventListener("wheel",e=>{e.preventDefault();camDist=clamp(camDist+e.deltaY*0.01,2.4,20)},{passive:false});
const ROOMSPEC={
adm:{n:"الإدارة",role:"قائد عام المجموعة",c:0x3f6f9e,a:0x2c5175},
sec:{n:"السكرتارية",role:"السكرتير العام",c:0x5b7fa8,a:0x3d5f85},
fin:{n:"المالية",role:"المسؤول المالي",c:0x8a6a3f,a:0x6b4f2c},
med:{n:"الميديا",role:"مسؤول الميديا",c:0x6a5b8a,a:0x4c4066}
};
const ROOMS={};
let IN_ROOM=null,OUT_POS=null;
function buildRoom(id,idx){
const sp=ROOMSPEC[id],W=9.4,D=8,H=3.3;
const cx=-320+idx*26,cz=320,cy=6;
const g=new T.Group();g.position.set(cx,cy,cz);scene.add(g);
const L=(c)=>new T.MeshLambertMaterial({color:c});
const fl=new T.Mesh(new T.BoxGeometry(W,0.24,D),L(0xd9c9a8));fl.position.y=-0.12;g.add(fl);
const rug=new T.Mesh(new T.PlaneGeometry(5.6,3.8),L(sp.a));rug.rotation.x=-Math.PI/2;rug.position.set(0,0.012,0.6);g.add(rug);
const wm=new T.MeshLambertMaterial({color:0xf3ecdb,side:T.DoubleSide});
const wall=(w,x,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,H),wm);m.position.set(x,H/2,z);m.rotation.y=ry;g.add(m)};
wall(W,0,-D/2,0);wall(W,0,D/2,Math.PI);wall(D,-W/2,0,Math.PI/2);wall(D,W/2,0,-Math.PI/2);
const ce=new T.Mesh(new T.PlaneGeometry(W,D),L(0xf8f4ea));ce.rotation.x=Math.PI/2;ce.position.y=H;g.add(ce);
const door=new T.Mesh(new T.BoxGeometry(1.9,2.4,0.14),L(0x4a3a2a));door.position.set(0,1.2,D/2-0.09);g.add(door);
const knob=new T.Mesh(new T.SphereGeometry(0.07,8,6),L(0xd9b25f));knob.position.set(0.7,1.15,D/2-0.2);g.add(knob);
const desk=new T.Mesh(new T.BoxGeometry(3.6,0.16,1.5),L(0x8a6a3f));desk.position.set(0,1.06,-2.3);g.add(desk);
[[-1.6,-0.6],[1.6,-0.6],[-1.6,0.6],[1.6,0.6]].forEach(o=>{const lg=new T.Mesh(new T.BoxGeometry(0.14,1.0,0.14),L(0x6b4f2c));lg.position.set(o[0],0.5,-2.3+o[1]);g.add(lg)});
const chair=new T.Mesh(new T.BoxGeometry(1.1,0.14,1.1),L(sp.a));chair.position.set(0,0.62,-3.3);g.add(chair);
const back=new T.Mesh(new T.BoxGeometry(1.1,1.1,0.14),L(sp.a));back.position.set(0,1.2,-3.8);g.add(back);
const shelf=new T.Mesh(new T.BoxGeometry(0.5,2.2,3.2),L(0x6b4f2c));shelf.position.set(-W/2+0.3,1.1,-0.4);g.add(shelf);
const board=new T.Mesh(new T.BoxGeometry(2.6,1.3,0.1),L(0x1d3550));board.position.set(1.6,2.0,-D/2+0.08);g.add(board);
const lamp=new T.Mesh(new T.SphereGeometry(0.3,10,8),new T.MeshBasicMaterial({color:0xfff0c8}));lamp.position.set(0,H-0.5,0);g.add(lamp);
const pl=new T.PointLight(0xffe9c0,1.6,26,0);pl.position.set(0,H-0.8,0);g.add(pl);
ROOMS[id]={g:g,cx:cx,cz:cz,cy:cy,W:W,D:D,spawn:{x:cx,z:cz+D/2-1.7},sp:sp};
}
["adm","sec","fin","med"].forEach((id,i)=>buildRoom(id,i));
function enterRoom(id){
const R=ROOMS[id]||ROOMS.adm;if(!R)return;
OUT_POS={x:P.x,z:P.z,ang:P.ang};
IN_ROOM=R;P.x=R.spawn.x;P.z=R.spawn.z;P.y=R.cy;P.ang=Math.PI;
camDist=4.6;camPitch=0.14;
enterBtn.style.display="none";
const eb=document.getElementById("w4exit");if(eb){eb.style.display="block";eb.textContent="اخرج من "+R.sp.n}
}
function exitRoom(){
if(!IN_ROOM)return;
IN_ROOM=null;
if(OUT_POS){P.x=OUT_POS.x;P.z=OUT_POS.z;P.ang=OUT_POS.ang;P.y=terrainH(P.x,P.z)}
const eb=document.getElementById("w4exit");if(eb)eb.style.display="none";
}
const hud=document.createElement("div");hud.id="w4hud";
hud.innerHTML='<div id="w4bal"></div><div id="w4joy"><i></i></div><button id="w4enter" hidden>ادخل</button><button id="w4exit" hidden>اخرج</button><button id="w4top">🗺 منظر علوي</button><button id="w4dn" title="ليل / نهار">🌙</button>'
+'<div id="w4z"><button id="w4zin" aria-label="تكبير">+</button><button id="w4zout" aria-label="تصغير">−</button></div>'
+'<div id="w4tip">اسحب لتلف الكاميرا · عصا التحكم للمشي · اقترب من أي مبنى للدخول</div>';
document.body.appendChild(hud);
const s2=document.createElement("style");
s2.textContent="#w4hud{position:fixed;inset:0;pointer-events:none;z-index:6}"
+"#w4bal{position:absolute;top:calc(14px + var(--dmb,0px));left:50%;right:auto;transform:translateX(-50%);z-index:6;display:flex;gap:8px;align-items:center;padding:6px 11px;border-radius:14px;border:2px solid #ffffff55;background:#0b1727cc;color:#ffe9a8;font:700 11px system-ui;white-space:nowrap;pointer-events:none}"
+"#w4bal b{color:#fff}"
+"#w4bal .w4cn{color:#ffd75e;display:inline-flex;align-items:center;gap:4px}"
+"#w4bal .w4cn i{display:inline-block;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a8,#d4a24a 60%,#8a6414);border:1px solid #fff6;box-shadow:0 0 0 1px #0004 inset}"
+"#w4dn{position:absolute;top:calc(14px + var(--dmb,0px));inset-inline-end:14px;z-index:5;width:44px;height:44px;border-radius:50%;border:2px solid #ffffff55;background:#0b1727aa;color:#ffe9a8;font:20px system-ui;display:flex;align-items:center;justify-content:center}"
+"#w4joy{position:absolute;bottom:26px;inset-inline-start:26px;width:112px;height:112px;border-radius:50%;background:#0b172755;border:2px solid #ffffff66;display:none}"
+"#w4joy i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#e0b84acc;border:2px solid #fff8}"
+"#w4top{position:absolute;top:calc(64px + var(--dmb,0px));inset-inline-end:10px;pointer-events:auto;font:600 13px system-ui;padding:8px 12px;border-radius:12px;border:2px solid #ffffff55;background:#0b1727cc;color:#ffe9a8}"
+"#w4exit{position:absolute;bottom:120px;left:50%;transform:translateX(-50%);pointer-events:auto;font:600 15px system-ui;padding:10px 22px;border-radius:14px;border:2px solid #7fd0a0;background:#0b1727dd;color:#dfffe9;display:none}"
+"#w4enter{position:absolute;bottom:120px;left:50%;transform:translateX(-50%);pointer-events:auto;font:600 16px system-ui;padding:10px 24px;border-radius:14px;border:2px solid #e0b84a;background:#0b1727dd;color:#fff;display:none}"
+"#w4z{position:absolute;bottom:150px;inset-inline-end:16px;display:flex;flex-direction:column;gap:10px;pointer-events:auto}"
+"#w4z button{width:46px;height:46px;border-radius:50%;border:2px solid #ffffff66;background:#0b1727aa;color:#fff;font:600 22px/1 system-ui}"
+"#w4z button:active{background:#e0b84a;color:#0b1727}"
+"#w4tip{position:absolute;top:58px;left:50%;transform:translateX(-50%);background:#0b1727aa;color:#fff;font:12px system-ui;padding:4px 10px;border-radius:10px;white-space:nowrap}";
document.head.appendChild(s2);
const topBtn=hud.querySelector("#w4top");let topView=false;if(topBtn){topBtn.onclick=function(){topView=!topView;if(topView){camPitch=1.32;camDist=52;topBtn.textContent="🚶 منظر عادي";}else{camPitch=0.26;camDist=5.6;topBtn.textContent="🗺 منظر علوي";}}};
const dnEl=hud.querySelector("#w4dn");
if(dnEl){dnEl.onclick=function(){var h=window.__w4hour;var toNight=!(h>6.2&&h<17.8);window.__todH=toNight?12.5:21.5;if(window.__setHour)window.__setHour(window.__todH);dnEl.textContent=toNight?"☀":"🌙";};}
const balEl=hud.querySelector("#w4bal");
function balTick(){try{const b=window.__bal&&window.__bal();if(!b)return;
balEl.innerHTML='<span>رصيدك <b>'+b.bal.toLocaleString("ar-EG")+'</b> ج</span><span class="w4cn"><i></i><b>'+b.cn.toLocaleString("ar-EG")+'</b></span>'}catch(e){}}
balTick();setInterval(balTick,700);
const joyEl=hud.querySelector("#w4joy"),joyKnob=joyEl.querySelector("i"),enterBtn=hud.querySelector("#w4enter"),tipEl=hud.querySelector("#w4tip");
let near=null;
function tryEnter(){if(near)doEnter(near)}
function doEnter(b){
if(ROOMS[b.t]){enterRoom(b.t);return}
if(b.t==="stg"){if(typeof flt!=="undefined")flt.stg=b.g;openDash("stg")}
else if(b.t==="par")openDash("home");
else if(b.t==="mtg")openDash("mtg");
else openDash("home");
}
enterBtn.onclick=()=>tryEnter();
if(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches)joyEl.style.display="block";
setTimeout(()=>{tipEl.style.transition="opacity .6s";tipEl.style.opacity="0"},7000);
const zin=hud.querySelector("#w4zin"),zout=hud.querySelector("#w4zout");
zin.addEventListener("pointerdown",e=>{e.preventDefault();camDist=clamp(camDist-1.6,3.5,22)});
zout.addEventListener("pointerdown",e=>{e.preventDefault();camDist=clamp(camDist+1.6,3.5,22)});
const lblWrap=document.createElement("div");lblWrap.id="w4lbl";
lblWrap.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:9;overflow:hidden";
document.body.appendChild(lblWrap);
const _v=new T.Vector3();
setInterval(()=>{
if(!cur){lblWrap.innerHTML="";return}
const dsEl=document.getElementById("ds");
if(dsEl&&!dsEl.hidden){lblWrap.innerHTML="";return}
if(document.getElementById("cr2")){lblWrap.innerHTML="";return}
const r=cv3.getBoundingClientRect();let h="";
BLDS.map(b=>({b:b,d:Math.hypot(P.x-b.x,P.z-b.z)})).filter(o=>o.d<75).sort((a,c)=>a.d-c.d).slice(0,5).forEach(({b})=>{
_v.set(b.x,b.h0+b.h*0.85+1.4,b.z).project(camera);
if(_v.z>1)return;
const sx=(_v.x*0.5+0.5)*r.width,sy=(-_v.y*0.5+0.5)*r.height;
if(sx<20||sx>r.width-20||sy<14||sy>r.height-8)return;
h+='<div style="position:absolute;left:'+sx.toFixed(0)+'px;top:'+sy.toFixed(0)+'px;transform:translate(-50%,-50%);background:#0b1727cc;color:#fff;font:600 12px system-ui;padding:2px 9px;border-radius:9px;white-space:nowrap;border:1px solid #e0b84a99">'+(typeof esc==="function"?esc(b.n):b.n)+'</div>';
});
lblWrap.innerHTML=h;
},250);
let last=0,needResize=true;
function resize(){
const w=cv3.clientWidth||window.innerWidth,h=cv3.clientHeight||Math.max(320,window.innerHeight-120);
renderer.setSize(w,h,false);
camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix();
}
addEventListener("resize",()=>{needResize=true});
const camPos=new T.Vector3(),tgt=new T.Vector3();
function tick(t){
requestAnimationFrame(tick);
try{step(t)}catch(e){window.__w4e=String(e&&e.message||e)}
}
function step(t){
const dt=Math.min(0.05,(t-(last||t))/1000);last=t;
if(!cur){hud.style.display="none";return}
hud.style.display="";
if(needResize||cv3.clientWidth!==renderer.domElement.clientWidth){resize();needResize=false}
const dsEl=document.getElementById("ds");
const dsOpen=!!(dsEl&&!dsEl.hidden);
if(!dsOpen){
let mx=0,mz=0;
if(joy){mx=joy.dx;mz=joy.dy;joyKnob.style.transform="translate("+(mx*34)+"px,"+(mz*34)+"px)"}
if(keys["w"]||keys["arrowup"])mz-=1;
if(keys["s"]||keys["arrowdown"])mz+=1;
if(keys["a"]||keys["arrowleft"])mx-=1;
if(keys["d"]||keys["arrowright"])mx+=1;
const len=Math.hypot(mx,mz),run=keys["shift"]?1.7:1;
if(len>0.14){
GOAL=null;goalRing.visible=false;
const sp=Math.min(1,len)*4.4*run;
const ca=Math.cos(camYaw),sa=Math.sin(camYaw);
const dx=(mx*ca+mz*sa)/len,dz=(-mx*sa+mz*ca)/len;
P.x+=dx*sp*dt;P.z+=dz*sp*dt;
P.ang=Math.atan2(dx,dz);P.walk+=dt*sp*0.85;P.spd=sp;
}else if(GOAL){
const gdx=GOAL.x-P.x,gdz=GOAL.z-P.z,gd=Math.hypot(gdx,gdz);
if(gd<0.7){GOAL=null;goalRing.visible=false;P.spd=0;P.walk+=dt*0.5}
else{
const sp=Math.min(4.2,1.6+gd*1.6);
P.x+=gdx/gd*sp*dt;P.z+=gdz/gd*sp*dt;
P.ang=Math.atan2(gdx,gdz);P.walk+=dt*sp*0.85;P.spd=sp;
GOAL.t+=dt;
if(GOAL.t>0.55){
const moved=Math.hypot(P.x-GOAL.lx,P.z-GOAL.lz);
if(moved<0.22){GOAL=null;goalRing.visible=false;P.spd=0}
else{GOAL.lx=P.x;GOAL.lz=P.z;GOAL.t=0}
}
}
}else{P.spd=0;P.walk+=dt*0.5}
if(IN_ROOM){
const R=IN_ROOM,mx2=R.W/2-0.55,mz2=R.D/2-0.55;
P.x=Math.max(R.cx-mx2,Math.min(R.cx+mx2,P.x));
P.z=Math.max(R.cz-mz2,Math.min(R.cz+mz2,P.z));
P.y=R.cy;near=null;
const eb2=document.getElementById("w4exit");
if(eb2)eb2.style.display="block";
}else{
BLDS.forEach(b=>{const dx=P.x-b.x,dz=P.z-b.z,r=Math.max(b.w,b.d)/2+0.9,d=Math.hypot(dx,dz);
if(d<r){const k=(r-d)/(d>0.001?d:1);P.x+=dx*k;P.z+=dz*k}});
for(let bi2=0;bi2<BUMP.length;bi2++){const o=BUMP[bi2],dx=P.x-o.x,dz=P.z-o.z,r=o.r+0.42,d=Math.hypot(dx,dz);
if(d<r){if(d>0.001){const k=(r-d)/d;P.x+=dx*k;P.z+=dz*k}else{P.x+=r;P.z+=0.001}}}
P.y=terrainH(P.x,P.z);
near=null;let bd=13;
BLDS.forEach(b=>{const d=Math.hypot(P.x-b.x,P.z-b.z);if(d<bd){bd=d;near=b}});
if(near){enterBtn.style.display="block";enterBtn.textContent="ادخل: "+near.n}
else enterBtn.style.display="none";
}
}else enterBtn.style.display="none";
const cy2=Math.cos(camPitch),sy2=Math.sin(camPitch);
const DMAX=Math.max(6.2,camDist*(camera.aspect<0.75?1.10:1));
const DMIN=4.0;
let dEff=DMAX,forced=false;
if(!IN_ROOM){
const dx0=Math.sin(camYaw)*cy2,dz0=Math.cos(camYaw)*cy2;
const clearAt=function(d){
const sx=P.x+dx0*d,sz=P.z+dz0*d,sy=P.y+1.5+sy2*d;
if(groundH(sx,sz)+0.85>sy)return false;
for(let bi=0;bi<BLDS.length;bi++){
const b=BLDS[bi];if(sy>b.h0+b.h+1.2)continue;
const cs=Math.cos(b.ry||0),sn=Math.sin(b.ry||0),bdx=sx-b.x,bdz=sz-b.z;
if(Math.abs(bdx*cs-bdz*sn)<b.w/2+0.6&&Math.abs(bdx*sn+bdz*cs)<b.d/2+0.6)return false;
}
return true;
};
let ok=0;
for(let d=DMIN;d<=DMAX+0.01;d+=0.35){if(clearAt(d))ok=d;else break}
forced=(ok<=0);
dEff=forced?DMIN:ok;
}
camPos.set(P.x+Math.sin(camYaw)*dEff*cy2,P.y+1.5+dEff*sy2,P.z+Math.cos(camYaw)*dEff*cy2);
if(forced){
let need=-1e9;
for(let k=1;k<=7;k++){
const d=DMIN*k/7,sx=P.x+Math.sin(camYaw)*d*cy2,sz=P.z+Math.cos(camYaw)*d*cy2,g=groundH(sx,sz);
if(g>need)need=g;
}
if(camPos.y<need+1.9)camPos.y=need+1.9;
}
const gcam=groundH(camPos.x,camPos.z);
if(camPos.y<gcam+1.2)camPos.y=gcam+1.2;
if(camPos.y<P.y+1.35)camPos.y=P.y+1.35;
tgt.set(P.x,P.y+1.35,P.z);
camera.position.copy(camPos);camera.lookAt(tgt);
const bob=Math.sin(P.walk*6)*0.045*Math.min(1,P.spd/3);
player.position.set(P.x,P.y+bob,P.z);player.rotation.y=P.ang;
NPCS.forEach(n=>{
const dx=n.tx-n.x,dz=n.tz-n.z,d=Math.hypot(dx,dz)||1;
if(d<1.2){const a=Math.random()*6.283,rr=20+Math.random()*20;n.tx=Math.cos(a)*rr;n.tz=Math.sin(a)*rr}
else{n.x+=dx/d*n.spd*dt;n.z+=dz/d*n.spd*dt;n.ang=Math.atan2(dx,dz);n.walk+=dt*n.spd*1.1}
n.g.position.set(n.x,terrainH(n.x,n.z),n.z);n.g.rotation.y=n.ang;
});
if(window.__w4pts){const a=window.__w4pts.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+Math.sin((t||0)/900+i)*0.006;a.setY(i,y)}a.needsUpdate=true}
renderer.render(scene,camera);
window.__w4f=(window.__w4f||0)+1;
window.__w4st={p:[+P.x.toFixed(1),+P.y.toFixed(1),+P.z.toFixed(1)],cam:[+camPos.x.toFixed(1),+camPos.y.toFixed(1),+camPos.z.toFixed(1)],trees:TREES.length,blds:BLDS.length};
}
P.y=terrainH(P.x,P.z);
resize();
const _enter=enter;
enter=function(a,r){_enter(a,r);setPlayerLook();needResize=true};
hdr=function(){
const un=S.notes.filter(n=>n.id===cur.id&&!n.rd).length;
$("#hb").innerHTML=`<button data-a="dash">📊 ${TT("لوحتي","My dashboard")}</button><button data-a="shop">🛍 ${TT("المتجر","Shop")}</button>`
+(cur.t==="adm"?`<button data-a="addp">➕ ${TT("إضافة شخص","Add person")}</button>`:"")
+`<button data-a="bell">🔔${un?`<span class="bd">${un}</span>`:""}</button>`
+`<button data-a="mylook">🧑‍🎨 ${TT("شخصيتي","My character")}</button>`
+`<button data-a="lang">🌐 ${LANG==="ar"?"English":"العربية"}</button>`
+`<button data-a="contact">📞</button>`
+`<button data-a="out">${TT("خروج","Sign out")}</button>`};
frame=function(t){};
requestAnimationFrame(tick);
window.__w4tp=(x,z)=>{P.x=x;P.z=z;P.y=terrainH(x,z)};
window.__w4cam=(y,p)=>{camYaw=y;camPitch=p};
window.__w4cd=v=>{camDist=v};
(function(){
const AV_URL = window.__NO_VRM ? "" : (window.__AVATAR_URL || "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm");
let grp=null, ready=false, tries=0;
function start(){
if(!AV_URL)return;
const T=window.THREE_M, L=window.GLTFLoader;
if(!T||!L){ if(tries++<60) setTimeout(start,250); return; }
try{
new L().load(AV_URL, function(g){
const m=g.scene;
const box=new T.Box3().setFromObject(m);
const h=(box.max.y-box.min.y)||1.6;
const s=0.52;
m.scale.setScalar(s);
m.position.y=-box.min.y*s;
m.rotation.y=0;
grp=new T.Group(); grp.add(m); scene.add(grp);window.__avRoot=grp;window.__avModel=m;window.__w4P=P;window.__w4player=function(){return player};window.__w4look=function(){return cur&&cur.look||null};window.__w4setLook=function(L){if(cur)cur.look=L.slice();setPlayerLook();if(window.__retint)window.__retint();};
ready=true; window.__avatarReady=true; window.__avatarErr=null;
}, function(e){ if(window.__avProgress&&e&&e.total) window.__avProgress(e.loaded/e.total); }, function(e){ window.__avatarErr=String(e&&e.message||e).slice(0,200); });
}catch(e){ window.__avatarErr=String(e).slice(0,200); }
}
function tick(){
requestAnimationFrame(tick);
if(!ready||!grp) return;
grp.position.set(P.x, P.y, P.z);
grp.rotation.y = P.ang;
if(player && player.visible) player.visible=false;
}
start(); tick();
})();
})();
staleCheck();
