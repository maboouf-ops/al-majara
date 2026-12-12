const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const N=30,TW=32,TH=16,LG="data:image/jpeg;base64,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",KEY="majarra-v3";
const SK=["#f6d3b3","#e8b88f","#c68e5f","#a46a3f","#6e4528"],HC=["#1e1a17","#4a2e1b","#8a5a2b","#d9b36a","#b5412f"],SH=["#2f6fa8","#2e8b57","#b5573a","#9c6f12","#7a4ea0","#1f6f78"];
const HN=["قصير","طويل","قبعة كشفية","كيرلي"];
const ST=["براعم","زهرات","مرشدات","مرشدة متقدمة","جوالات","شابات","أشبال","كشافة","كشاف متقدم","جوالة"];
const TY={adm:"إدارة",sec:"سكرتارية",fin:"مالية",med:"ميديا",lead:"قائد",mem:"عضو",par:"ولي أمر"};
const TYN={adm:"الإدارة",sec:"السكرتارية",fin:"المسؤول المالي",med:"الميديا",lead:"القائد",mem:"العضو",par:"ولي الأمر"};
const CC=[["+20","مصر",11],["+966","السعودية",9],["+971","الإمارات",9],["+965","الكويت",8],["+974","قطر",8],["+973","البحرين",8],["+968","عمان",8],["+962","الأردن",9],["+961","لبنان",8],["+964","العراق",10],["+963","سوريا",9],["+970","فلسطين",9],["+967","اليمن",9],["+218","ليبيا",9],["+216","تونس",8],["+213","الجزائر",9],["+212","المغرب",9],["+249","السودان",9],["+222","موريتانيا",8],["+252","الصومال",9],["+253","جيبوتي",8],["+90","تركيا",10],["+92","باكستان",10],["+91","الهند",10],["+234","نيجيريا",10],["+62","إندونيسيا",11],["+60","ماليزيا",9],["+44","بريطانيا",10],["+1","أمريكا",10],["+49","ألمانيا",10],["+33","فرنسا",9],["+39","إيطاليا",10],["+34","إسبانيا",9],["+31","هولندا",9],["+46","السويد",9],["+7","روسيا",10],["+86","الصين",11],["+81","اليابان",10],["+82","كوريا الجنوبية",10],["+55","البرازيل",11],["+61","أستراليا",9]];
const MN=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const MNE=["January","February","March","April","May","June","July","August","September","October","November","December"];
let LANG="ar";try{LANG=localStorage.getItem(KEY+"-lang")||"ar"}catch(e){}
const today=()=>new Date().toISOString().slice(0,10),ym=d=>(d||today()).slice(0,7),mlab=k=>{const[y,m]=k.split("-");return (LANG==="ar"?MN:MNE)[+m-1]+" "+y};
const sum=(l,k)=>l.reduce((s,x)=>s+(+x[k]||0),0),money=n=>(+n||0).toLocaleString(LANG==="ar"?"ar-EG":"en-US")+(LANG==="ar"?" ج":" EGP");
const short=f=>f.trim().split(/\s+/).slice(0,2).join(" ");
const age=bd=>{if(!bd)return"";const d=new Date(bd),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a>=0&&a<100?a:""};
/* ====== البيانات ====== */
let S,cur=null,sel=null,mode="chat",view=null,sb=null,dt="home";const flt={},LK={},UF={},PIC={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function mk(n,u,t,r,g,o){const id=S.nid++,a={id,n,full:n,u,pw:"1234",t,r,g:g||"",look:[id%5,id%4,(id+2)%5,id%6,id%2],on:id%4?1:0,st:"ok",reg:today(),by:"النظام",em:u+"@demo.test",ph:"01"+String(100000000+id*7919).slice(0,9),cc:"+20",nid:"",bd:"",ad:"طور سيناء",ed:"",sc:"",tl:"",pic:"",bal:120,cn:25,...o};S.users.push(a);return a}
function seed(){S={nid:1,users:[],cor:[],mt:[],dc:[],tk:[],vs:[],rc:[],ex:[],db:[],ev:[],tr:[],rp:[],sub:[],act:[],notes:[],chats:{},places:[]};
mk("قائد محمد","owner","adm","القائد العام (المالك)","قيادة عامة",{look:[1,2,0,0,1],on:1});mk("قائدة ريم","super","adm","المشرف العام","قيادة عامة",{look:[1,1,1,2,0],on:1,ph:"01099951392"});
mk("السكرتير العام","sec","sec","السكرتير العام","السكرتارية");mk("سكرتير مرحلة","sec2","sec","سكرتير المراحل","السكرتارية");
mk("المسؤول المالي","fin","fin","المسؤول المالي العام","المالية");mk("مسؤول الميديا","media","med","مسؤول الميديا","الميديا");mk("مساعد ميديا","media2","med","مساعد ميديا","الميديا");
ST.forEach((g,i)=>{const f=/براعم|زهرات|مرشدات|مرشدة|جوالات|شابات/.test(g);mk((f?"قائدة ":"قائد ")+g,i===6?"lead":"lead"+(i+1),"lead",f?"قائدة مرحلة":"قائد مرحلة",g);
for(let j=1;j<=2;j++){const m=mk("عضو "+g+" "+j,i===6&&j===1?"mem":"m"+(i+1)+"_"+j,"mem","عضو",g);
if(j===1&&(i===6||i===1)){const p=mk("ولي أمر عضو "+g,i===6?"parent":"parent2","par","ولي أمر","أولياء الأمور",{kid:m.id});m.par=p.id}}});
mk("طالب تحت المراجعة","pending1","mem","عضو","كشافة",{st:"pend",on:0,full:"أحمد محمد علي حسن",nid:"29901010101010",ed:"طالب",sc:"مدرسة الطور الثانوية",bd:"2010-05-14",by:"تسجيل ذاتي"});
const d=today(),m1=ym();
S.cor=[{i:S.nid++,ty:"وارد",sb:"دعوة مهرجان كشفي",pt:"مديرية الشباب",im:"مهم",st:"جديد",dt:d,nt:"",by:"النظام"},{i:S.nid++,ty:"صادر",sb:"طلب تصريح معسكر",pt:"مركز شباب الطور",im:"عاجل",st:"قيد المتابعة",dt:d,nt:"",by:"النظام"}];
S.mt=[{i:S.nid++,ti:"اجتماع القادة الشهري",dt:m1+"-14",tm:"19:00",ty:"حضوري",pl:"مركز الشباب",ch:"قائد محمد",at:"",nt:"",by:"النظام"}];
S.dc=[{i:S.nid++,ti:"اعتماد برنامج المعسكر",ow:"قائدة ريم",du:m1+"-20",st:"قيد التنفيذ",nt:"",by:"النظام"}];
S.tk=[{i:S.nid++,ti:"تجهيز كشف الحضور",tg:"all:lead",gp:"جماعية",du:m1+"-15",pr:"عالية",ds:"",by:"النظام",dn:[]}];
S.rc=[{i:S.nid++,fr:"اشتراكات ديسمبر",am:1500,dt:d,rs:"اشتراكات",md:"نقدي",nt:"",by:"النظام"}];S.ex=[{i:S.nid++,fr:"إيجار مكان",am:600,dt:d,rs:"معسكر",md:"نقدي",nt:"",by:"النظام"}];
S.db=[{i:S.nid++,nm:"مورد خيام",ph:"",am:900,pd:300,dt:m1+"-28",rs:"شراء خيام",nt:"",st:"سداد جزئي",by:"النظام"}];
S.ev=[{i:S.nid++,ti:"مهرجان الشتاء الكشفي",dt:m1+"-25",pl:"طور سيناء",ds:"مهرجان وأنشطة ومسابقات",st:"قادمة",by:"النظام",ap:true}];
S.tr=[{i:S.nid++,ti:"تدريب الإسعافات الأولية",gr:"الكل",dt:m1+"-18",tm:"17:00",pl:"مركز الشباب",rs:"قائد محمد",ds:"",by:"النظام",ap:true}];
S.rp=[{i:S.nid++,ty:"اجتماع",ti:"اجتماع تجريبي",dt:d,tm:"18:00",pl:"مركز الشباب",at:"القادة",ld:"قائد محمد",ng:"",ps:"التزام الحضور",dtl:"تقرير تجريبي لاختبار الطباعة.",by:"السكرتير العام"}];
S.sub=[{i:S.nid++,nm:"عضو أشبال 1",nid:"",ph:"",g:"أشبال",ty:"شهري",dt:d,am:20,md:"نقدي",nt:"",by:"المسؤول المالي"}];
S.places=[];}
(function(){let j=null;try{j=localStorage.getItem(KEY)}catch(e){}try{S=j&&JSON.parse(j)}catch(e){S=null}if(!S||!S.users)seed()})();
const byId=id=>S.users.find(x=>x.id==id),okU=()=>S.users.filter(a=>a.st==="ok");
const isBan=a=>a.ban&&(a.ban.u===0||a.ban.u>Date.now()),banTxt=a=>a.ban.u===0?"دائم":"حتى "+new Date(a.ban.u).toLocaleString("ar-EG");
const stg=a=>a.t==="adm"?"قيادة عامة":a.g;
function notify(l,t){l.forEach(u=>S.notes.push({id:u.id,t,d:Date.now(),rd:0}));if(cur&&l.includes(cur)){toast("🔔 "+t);try{if(Notification.permission==="granted")new Notification("المجرة",{body:t,icon:LG})}catch(e){}}save();if(cur)hdr()}
/* ====== المدينة ====== */
const BASE=[{n:"الإدارة",e:"🏛️",x:3,y:3,w:5,h:4,ht:70,c:45,d:"adm"},{n:"السكرتارية",e:"📝",x:18,y:3,w:4,h:4,ht:56,c:170,d:"sec"},{n:"المالية",e:"💰",x:23,y:3,w:4,h:4,ht:56,c:80,d:"fin"},{n:"الميديا",e:"📷",x:3,y:18,w:5,h:4,ht:56,c:280,d:"med"},{n:"قاعة الاجتماعات",e:"🎥",x:18,y:18,w:4,h:4,ht:50,c:215,d:"meet"},{n:"بيت أولياء الأمور",e:"👪",x:23,y:18,w:4,h:4,ht:50,c:340,d:"par"}];
[[1,23],[4,23],[7,23],[10,23],[18,23],[21,23],[24,23],[27,23],[4,26],[7,26]].forEach((q,i)=>BASE.push({n:ST[i],e:"🏠",x:q[0],y:q[1],w:2,h:2,ht:30,c:190+i*17,d:"stg",g:ST[i]}));
const PLOTS=[[18,13],[22,13],[3,13],[8,13]];
const TR=[[1,10],[2,15],[11,2],[12,8],[9,9],[10,15],[20,9],[25,10],[27,14],[1,28],[13,20],[16,25],[28,27],[12,26],[16,20],[0,20],[29,18]];
let B=[];const BL=new Uint8Array(N*N);
function rebuildB(){B=BASE.map(x=>({...x}));S.places.forEach(p=>{const q=PLOTS[p.pl];B.push({n:p.n,e:p.e,x:q[0],y:q[1],w:3,h:2,ht:34,c:p.c,d:"plc",pid:p.i,ds:p.ds})});
BL.fill(0);B.forEach(b=>{for(let i=0;i<b.w;i++)for(let j=0;j<b.h;j++)BL[(b.y+j)*N+b.x+i]=1});TR.forEach(t=>BL[t[1]*N+t[0]]=1);BL[11*N+14]=1;
S.users.forEach(a=>{if(a.px!==undefined&&BL[Math.round(a.py)*N+Math.round(a.px)]){const b=B.find(b=>Math.round(a.px)>=b.x&&Math.round(a.px)<b.x+b.w&&Math.round(a.py)>=b.y&&Math.round(a.py)<b.y+b.h);if(b){a.py=b.y+b.h;a.path=[]}}})}
function bfs(a,b,c2,d){const q=[[a,b]],pr={};pr[a+","+b]=null;for(let i=0;i<q.length;i++){const[x,y]=q[i];if(x==c2&&y==d)break;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+","+ny;if(nx<0||ny<0||nx>=N||ny>=N||BL[ny*N+nx]||k in pr)continue;pr[k]=[x,y];q.push([nx,ny])}}
if(!((c2+","+d)in pr))return null;const p=[];let k=[c2,d];while(k){p.unshift(k);k=pr[k[0]+","+k[1]]}return p.slice(1)}
const home=a=>B.find(b=>a.t==="lead"||a.t==="mem"?b.g===a.g:a.t==="par"?b.d==="par":b.d===a.t)||B[0];
function spawn(a){const b=home(a);a.px=b.x+(a.id%b.w);a.py=b.y+b.h;a.path=[]}
rebuildB();S.users.forEach(a=>{if(a.px===undefined)spawn(a)});
/* ====== الرسم ====== */
const cv=$("#cv"),c=cv.getContext("2d");let W=0,Hh=0,dpr=1;const cam={x:0,y:200,z:.8};
function rs(){dpr=devicePixelRatio||1;W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*dpr;cv.height=Hh*dpr}
addEventListener("resize",rs);if(window.ResizeObserver)new ResizeObserver(rs).observe(cv);
const sx=(x,y)=>(x-y)*TW,sy=(x,y,z=0)=>(x+y)*TH-z,P3=(x,y,z)=>[sx(x,y),sy(x,y,z)];
function poly(p,f){c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();c.strokeStyle="#0003";c.stroke()}
function ground(){for(let y=0;y<N;y++)for(let x=0;x<N;x++){const rd=(x>=14&&x<=15)||(y>=11&&y<=12),pz=Math.hypot(x-14.5,y-11.5)<3.2;poly([P3(x,y,0),P3(x+1,y,0),P3(x+1,y+1,0),P3(x,y+1,0)],pz?"#e8dcb4":rd?"#cbbf9f":(x+y)%2?"#86c26f":"#7dba67")}}
function bld(b){const{x,y,w,h,ht,c:u}=b,x2=x+w,y2=y+h;
poly([P3(x2,y,0),P3(x2,y2,0),P3(x2,y2,ht),P3(x2,y,ht)],`hsl(${u} 38% 42%)`);poly([P3(x,y2,0),P3(x2,y2,0),P3(x2,y2,ht),P3(x,y2,ht)],`hsl(${u} 38% 53%)`);
poly([P3(x,y,ht),P3(x2,y,ht),P3(x2,y2,ht),P3(x,y2,ht)],`hsl(${u} 45% 72%)`);poly([P3(x+.4,y+.4,ht),P3(x2-.4,y+.4,ht),P3(x2-.4,y2-.4,ht),P3(x+.4,y2-.4,ht)],`hsl(${u} 40% 58%)`);
const n=Math.max(1,w>>1);for(let i=0;i<n;i++){const a=x+(i+.5)*w/n-.3;poly([P3(a,y2,ht*.5),P3(a+.6,y2,ht*.5),P3(a+.6,y2,ht*.8),P3(a,y2,ht*.8)],"#ffe9a6")}
const m=Math.max(1,h>>1);for(let i=0;i<m;i++){const a=y+(i+.5)*h/m-.3;poly([P3(x2,a,ht*.5),P3(x2,a+.6,ht*.5),P3(x2,a+.6,ht*.8),P3(x2,a,ht*.8)],"#ffe9a6")}
const d=x+w/2-.4;poly([P3(d,y2,0),P3(d+.8,y2,0),P3(d+.8,y2,ht*.38),P3(d,y2,ht*.38)],"#3b2a1a")}
function av(g,px,py,L,m,s){const[sk,hs,hc,sh,sc]=L,b=m?Math.sin(m*10)*1.4:0,k=m?Math.sin(m*10)*2:0;g.save();g.translate(px,py);g.scale(s||1,s||1);
g.fillStyle="#0004";g.beginPath();g.ellipse(0,0,9,4,0,0,7);g.fill();
g.fillStyle="#2b3a4f";g.fillRect(-5,-10,4,10+k);g.fillRect(1,-10,4,10-k);
if(hs===1){g.fillStyle=HC[hc];g.fillRect(-8,-37+b,16,17)}
g.fillStyle=SH[sh];g.beginPath();g.roundRect(-7,-24+b,14,15,4);g.fill();
if(sc){g.fillStyle="#c0392b";g.fillRect(-5,-26+b,10,4)}
if(hs===3){g.fillStyle=HC[hc];g.beginPath();g.arc(0,-32+b,10,0,7);g.fill();g.fillRect(-10,-32+b,20,13)}
g.fillStyle=SK[sk];g.beginPath();g.arc(0,-32+b,hs===3?6.3:7.5,0,7);g.fill();
g.fillStyle="#222";g.fillRect(-3,-33+b,1.7,2.4);g.fillRect(1.5,-33+b,1.7,2.4);
g.fillStyle=HC[hc];if(hs<2){g.beginPath();g.arc(0,-33+b,8,Math.PI,0);g.fill()}
if(hs===2){g.fillStyle="#6b4a2b";g.beginPath();g.ellipse(0,-38+b,11,3,0,0,7);g.fill();g.fillRect(-6,-46+b,12,8)}
g.restore()}
function drawCv(cn,L){if(!cn)return;const k=cn.getContext("2d");k.clearRect(0,0,cn.width,cn.height);av(k,cn.width/2,cn.height-8,L,0,(cn.height-16)/50)}
const vis=()=>S.users.filter(a=>a.st==="ok"&&a.px!==undefined&&(a.on||a===cur));
function frame(t){if(!cur){requestAnimationFrame(frame);return}const dt=Math.min(.05,(t-(frame.t||t))/1e3);frame.t=t;
vis().forEach(p=>{const bn=isBan(p);if(!p.path)p.path=[];if(!p.path.length&&p!==cur&&!bn&&Math.random()<dt*.3){const tx=Math.max(0,Math.min(N-1,Math.round(p.px+Math.random()*14-7))),ty=Math.max(0,Math.min(N-1,Math.round(p.py+Math.random()*14-7)));p.path=bfs(Math.round(p.px),Math.round(p.py),tx,ty)||[]}
if(p.path.length&&!bn){const[tx,ty]=p.path[0],dx=tx-p.px,dy=ty-p.py,d=Math.hypot(dx,dy),s=dt*2.2;if(d<=s){p.px=tx;p.py=ty;p.path.shift()}else{p.px+=dx/d*s;p.py+=dy/d*s}p.wm=(p.wm||0)+dt}else p.wm=0});
c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,Hh);c.setTransform(dpr*cam.z,0,0,dpr*cam.z,dpr*(W/2-cam.x*cam.z),dpr*(Hh/2-cam.y*cam.z));
ground();const o=[];B.forEach(b=>o.push({k:b.x+b.w/2+b.y+b.h/2,f:()=>bld(b)}));
TR.forEach((q,i)=>o.push({k:q[0]+q[1]+.5,f:()=>{c.font="34px serif";c.textAlign="center";c.fillText(i%3?"🌲":"🌳",sx(q[0]+.5,q[1]+.5),sy(q[0]+.5,q[1]+.5))}}));
o.push({k:25.6,f:()=>{c.globalAlpha=.75+.25*Math.sin(t/160);c.font="34px serif";c.textAlign="center";c.fillText("🔥",sx(14.5,11.5),sy(14.5,11.5));c.globalAlpha=1}});
vis().forEach(p=>o.push({k:p.px+p.py+.2,f:()=>{const X=sx(p.px,p.py),Y=sy(p.px,p.py);c.globalAlpha=isBan(p)?.5:1;if(p.id===sel||p===cur){c.strokeStyle="#e0b84a";c.lineWidth=3;c.beginPath();c.ellipse(X,Y,13,6,0,0,7);c.stroke();c.lineWidth=1}av(c,X,Y,p.look,p.wm);c.globalAlpha=1;
c.font="600 10px sans-serif";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#0b1727";const nm=(p===cur?"أنت · ":"")+p.n+(isBan(p)?" 🔒":"");c.strokeText(nm,X,Y+13);c.fillStyle="#fff";c.fillText(nm,X,Y+13);c.lineWidth=1}}));
o.sort((a,b)=>a.k-b.k).forEach(q=>q.f());
c.font="700 13px sans-serif";c.textAlign="center";c.lineWidth=4;c.strokeStyle="#0b1727";B.forEach(b=>{const X=sx(b.x+b.w/2,b.y+b.h/2),Y=sy(b.x+b.w/2,b.y+b.h/2,b.ht+12);c.strokeText(b.e+" "+b.n,X,Y);c.fillStyle="#fff";c.fillText(b.e+" "+b.n,X,Y)});c.lineWidth=1;
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const w2=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-W/2)/cam.z+cam.x,(e.clientY-r.top-Hh/2)/cam.z+cam.y]},t2=(wx,wy)=>[(wy/TH+wx/TW)/2,(wy/TH-wx/TW)/2];
let dr=null;
cv.addEventListener("pointerdown",e=>{dr={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,m:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!dr)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(Math.hypot(dx,dy)>6)dr.m=1;if(dr.m){cam.x=dr.cx-dx/cam.z;cam.y=dr.cy-dy/cam.z}});
cv.addEventListener("pointerup",e=>{if(!dr||!cur)return;const moved=dr.m;dr=null;if(moved)return;const[wx,wy]=w2(e);let hit=null,bd=24;
vis().forEach(p=>{const d=Math.hypot(wx-sx(p.px,p.py),wy-(sy(p.px,p.py)-16));if(d<bd){bd=d;hit=p}});
if(hit){sel=hit.id;view="p";mode="chat";show();return}
for(const b of B)for(const off of[0,b.ht*.6,b.ht]){const[tx,ty]=t2(wx,wy+off);if(tx>=b.x&&tx<=b.x+b.w&&ty>=b.y&&ty<=b.y+b.h){sb=b;view="b";show();return}}
const[tx,ty]=t2(wx,wy),p=bfs(Math.round(cur.px),Math.round(cur.py),Math.floor(tx),Math.floor(ty));if(p){cur.path=p;view=null;show()}else toast("مش ممكن تمشي هنا.")});
cv.addEventListener("wheel",e=>{e.preventDefault();zm(e.deltaY<0?.1:-.1)},{passive:false});
const zm=d=>cam.z=Math.min(2,Math.max(.4,cam.z+d));
function toast(t){const e=$("#ts");e.textContent=t;e.style.transition="none";e.style.opacity="1";e.style.transform="none";e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>{e.style.opacity="0";e.classList.remove("show")},2800)}
/* ====== نوافذ مساعدة ====== */
const md=h=>{const e=$("#md");e.hidden=false;e.innerHTML=`<div class="mbox"><button class="x" style="position:static;float:inline-start" data-a="mdx" aria-label="إغلاق">✕</button><div style="clear:both"></div>${h}</div>`;e.scrollTop=0},mdx=()=>{$("#md").hidden=true};
let askcb=null;
function ask(title,fs,cb,ok="تأكيد"){md(`<h2>${title}</h2>${fs.map(f=>fld("a_"+f[0],f)).join("")}<div class="row"><button class="pri" data-a="askok">${ok}</button><button data-a="mdx">إلغاء</button></div>`);askcb=()=>{const v={};fs.forEach(f=>v[f[0]]=$("#a_"+f[0]).value);cb(v)}}
const conf=(m,cb)=>ask(m,[],cb,"نعم، متأكد");
function fld(id,f,v=""){const[n,l,t,o]=f;let h;
if(t==="sel"){const oo=typeof o==="function"?o():o;h=`<select id="${id}" ${f[4]||""}>${oo.map(x=>{const[val,lab]=Array.isArray(x)?x:[x,x];return`<option value="${esc(val)}" ${val==v?"selected":""}>${esc(lab)}</option>`}).join("")}</select>`}
else if(t==="area")h=`<textarea id="${id}" rows="3">${esc(v)}</textarea>`;
else h=`<input id="${id}" type="${t||"text"}" value="${esc(v)}"${o&&o.list?` list="${o.list}"`:""}${o&&o.ph?` placeholder="${esc(o.ph)}"`:""}${o&&o.ro?" readonly":""}>`;
return`<label class="${t==="area"?"full":""}">${l}${h}</label>`}
/* ====== نموذج المستخدم (تسجيل / إضافة / تعديل) ====== */
const STO=()=>ST.map(g=>[g,g]);
function dsg(p){const L=LK[p],sw=(i,arr)=>arr.map((c,v)=>`<button style="background:${c}" class="${L[i]===v?"on2":""}" data-a="lk" data-p="${p}" data-i="${i}" data-v="${v}" aria-label="لون ${v+1}"></button>`).join("");
return`<div class="who"><canvas class="dgc" id="${p}_cv" width="120" height="150"></canvas><div><b>🎭 صمّم شخصيتك</b><small>بشرة</small><div class="sw">${sw(0,SK)}</div><small>شعر</small><div class="sw">${HN.map((n,v)=>`<button class="t ${L[1]===v?"on2":""}" data-a="lk" data-p="${p}" data-i="1" data-v="${v}">${n}</button>`).join("")}</div><small>لون الشعر</small><div class="sw">${sw(2,HC)}</div><small>القميص</small><div class="sw">${sw(3,SH)}</div><small>الشارة الحمراء</small><div class="sw">${[0,1].map(v=>`<button class="t ${L[4]===v?"on2":""}" data-a="lk" data-p="${p}" data-i="4" data-v="${v}">${v?"بشارة":"بدون"}</button>`).join("")}</div></div></div>`}
function uformBox(p,v,k){UF[p]={k,v};const t=v.t||"mem",mem=t==="mem",ld=t==="lead",par=t==="par",ccv=v.cc||"+20";
const cc=CC.find(x=>x[0]===ccv)||CC[0],kids=okU().filter(a=>a.t==="mem");
let h=`<div id="${p}_w" class="fg">`;
if(k==="add")h+=fld(p+"_t",["t","نوع الحساب","sel",[["mem","عضو"],["lead","قائد"],["par","ولي أمر"],["sec","سكرتارية"],["fin","مسؤول مالي"],["med","ميديا"]].concat(cur&&cur.t==="adm"?[["adm","مدير (تحكم كامل)"]]:[]),'data-ch="ut"'],t);
h+=fld(p+"_full",["full","الاسم الرباعي","",{ph:"محمد عبد الرحمن إبراهيم علي"}],v.full)+fld(p+"_u",["u","اسم المستخدم"],v.u)+fld(p+"_em",["em","البريد الإلكتروني","email"],v.em);
h+=fld(p+"_nid",["nid","الرقم القومي (14 رقم)","text",{ph:"14 رقم"}],v.nid)+fld(p+"_cc",["cc","الدولة","sel",CC.map(x=>[x[0],x[1]+" ("+x[0]+")"]),'data-ch="cc"'],ccv)+fld(p+"_ph",["ph","رقم الهاتف ("+cc[2]+" رقم)","tel",{ph:cc[2]+" رقم"}],v.ph);
h+=fld(p+"_bd",["bd","تاريخ الميلاد","date",{}],v.bd).replace('<input','<input data-ch="bd"')+`<label>السن<input id="${p}_age" readonly value="${age(v.bd)}"></label>`+fld(p+"_ad",["ad","العنوان"],v.ad);
if(mem||ld)h+=fld(p+"_g",["g","المرحلة الكشفية","sel",STO()],v.g);
if(ld)h+=fld(p+"_r",["r","المسؤولية / الصفة","",{ph:"مثال: قائد مرحلة، مسؤول التدريب"}],v.r);
if(["sec","fin","med","adm"].includes(t))h+=fld(p+"_r",["r","الصفة الكشفية","",{ph:"مثال: السكرتير العام"}],v.r);
if(par)h+=fld(p+"_kid",["kid","الابن / الابنة المرتبط","sel",kids.map(a=>[a.id,a.n+" ("+a.g+")"])],v.kid);
if(mem){h+=fld(p+"_ed",["ed","الحالة التعليمية","sel",["طالب","خريج"],'data-ch="ed"'],v.ed||"طالب")+`<div id="${p}_scw">`+fld(p+"_sc",["sc","اسم المدرسة / المعهد / الكلية"],v.sc)+"</div>"+fld(p+"_tl",["tl","الموهبة (اختياري)"],v.tl)}
h+=fld(p+"_pic",["pic","الصورة الشخصية الرسمية (خلفية بيضاء)","file"]).replace('<input','<input accept="image/*" data-ch="pic"')+`<label>معاينة الصورة<img id="${p}_pv" alt="" width="64" height="64" style="border-radius:12px;display:${v.pic?"block":"none"}" src="${esc(v.pic||"")}"></label>`;
h+=fld(p+"_pw",["pw",k==="edit"?"كلمة مرور جديدة (اتركها فارغة لو مش هتغيرها)":k==="add"?"كلمة مرور مؤقتة (فارغة = تتولد تلقائي)":"كلمة المرور","password"]);
if(k==="reg")h+=fld(p+"_pw2",["pw2","تأكيد كلمة المرور","password"]);
return h+"</div>"}
function toggleEd(p){const w=$("#"+p+"_scw"),e=$("#"+p+"_ed");if(w&&e)w.hidden=e.value!=="طالب"}
const rawv=p=>{const o={};document.querySelectorAll(`[id^="${p}_"]`).forEach(e=>{if(e.tagName==="INPUT"&&e.type==="file")return;o[e.id.slice(p.length+1)]=e.value});return o};
function uread(p,id){const{k}=UF[p],r=rawv(p),t=k==="add"?r.t:UF[p].v.t||"mem",e=[];const v={t,full:(r.full||"").trim(),u:(r.u||"").trim(),em:(r.em||"").trim(),nid:(r.nid||"").trim(),cc:r.cc,ph:(r.ph||"").trim(),bd:r.bd,ad:(r.ad||"").trim(),g:r.g,r:(r.r||"").trim(),kid:+r.kid||0,ed:r.ed,sc:(r.sc||"").trim(),tl:(r.tl||"").trim(),pw:r.pw||""};
if(v.full.split(/\s+/).length<4)e.push("الاسم لازم يكون رباعي (4 أسماء).");
if(!/^[\w.\-]{3,}$/.test(v.u.replace(/\s/g,"_")))e.push("اسم المستخدم 3 حروف على الأقل.");
if(S.users.some(a=>a.id!==id&&a.u.toLowerCase()===v.u.toLowerCase()))e.push("اسم المستخدم مستخدم قبل كده.");
if(!/^\S+@\S+\.\S+$/.test(v.em))e.push("البريد الإلكتروني غير صحيح.");
if(S.users.some(a=>a.id!==id&&a.em.toLowerCase()===v.em.toLowerCase()))e.push("البريد مستخدم قبل كده.");
if((k==="reg"||t==="mem"||v.nid)&&!/^\d{14}$/.test(v.nid))e.push("الرقم القومي لازم 14 رقم.");
const cc=CC.find(x=>x[0]===v.cc)||CC[0];v.ph=(v.ph||"").replace(/[^\d]/g,"");if(!new RegExp("^\\d{"+cc[2]+"}$").test(v.ph))e.push("رقم الهاتف لـ"+cc[1]+" لازم "+cc[2]+" رقم بالظبط.");
if(!v.bd)e.push("اكتب تاريخ الميلاد.");if(!v.ad)e.push("اكتب العنوان.");
if(t==="mem"&&v.ed==="طالب"&&!v.sc)e.push("اكتب اسم المدرسة أو الكلية.");
if(t==="par"&&!v.kid)e.push("اختار الابن المرتبط.");
if(k==="reg"){if(v.pw.length<4)e.push("كلمة المرور 4 خانات على الأقل.");if(v.pw!==r.pw2)e.push("تأكيد كلمة المرور مش مطابق.")}
if(k==="reg"&&!PIC[p])e.push("لازم ترفع صورة شخصية واضحة بخلفية بيضاء.");
return e.length?{e}:{v}}
function imgPick(inp,p){const f=inp.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const q=document.createElement("canvas"),s=Math.min(1,240/Math.max(im.width,im.height));q.width=im.width*s;q.height=im.height*s;q.getContext("2d").drawImage(im,0,0,q.width,q.height);PIC[p]=q.toDataURL("image/jpeg",.8);const pv=$("#"+p+"_pv");pv.src=PIC[p];pv.style.display="block";URL.revokeObjectURL(u)};im.src=u}
function applyU(a,v,p){const t=v.t;Object.assign(a,{full:v.full,n:t==="adm"&&a.id===1?a.n:short(v.full),u:v.u,em:v.em,nid:v.nid,cc:v.cc,ph:v.ph,bd:v.bd,ad:v.ad,t});
if(t==="mem"||t==="lead")a.g=v.g;else if(t==="par")a.g="أولياء الأمور";else if(!a.g||a.t!==t)a.g=({sec:"السكرتارية",fin:"المالية",med:"الميديا",adm:"قيادة عامة"})[t];
if(t==="mem")Object.assign(a,{ed:v.ed,sc:v.sc,tl:v.tl});
a.r=t==="mem"?"عضو":t==="par"?"ولي أمر":v.r||({lead:"قائد مرحلة",sec:"سكرتارية",fin:"مسؤول مالي",med:"ميديا",adm:"مدير"})[t];
if(t==="par"){a.kid=v.kid;const k=byId(v.kid);if(k)k.par=a.id}
if(PIC[p])a.pic=PIC[p];if(v.pw)a.pw=v.pw}
/* ====== الدخول والتسجيل ====== */
const SOC=[["📘 فيسبوك","https://www.facebook.com/share/19et5Cf9Xe/"],["📸 إنستجرام","https://www.instagram.com/almajrah.scout"],["🎵 تيك توك","https://www.tiktok.com/@almajara.scuot"],["💬 قناة واتساب","https://whatsapp.com/channel/0029VamABW5B4hdS8VdXiu2a"]];
const contacts=()=>`<div class="soc">${SOC.map(s=>`<a class="btn" href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join("")}</div><dl><dt>الإدارة</dt><dd><a href="tel:01551014997">01551014997</a></dd><dt>قائدة ريم (المشرف العام)</dt><dd><a href="tel:01099951392">01099951392</a></dd><dt>قائد محمد أبو عوف (القائد العام)</dt><dd><a href="tel:+12025550143">12025550143</a></dd><dt>المقر</dt><dd>مركز التنمية الشبابية (نادي الطور) – طور سيناء – جنوب سيناء</dd></dl>`;
const brand=`<div class="ctr"><img class="lg" src="${LG}" alt="شعار المجموعة" style="width:84px;height:84px"><h1>مجموعة المجرة الكشفية والإرشادية</h1><small dir="ltr">Al Majara Scout Group</small></div>`;
const DEMO=[["owner","👑 المالك"],["super","⭐ المشرف العام"],["sec","📝 سكرتارية"],["fin","💰 مالية"],["media","📷 ميديا"],["lead","🧭 قائد (أشبال)"],["mem","⚜️ عضو (أشبال)"],["parent","👪 ولي أمر"]];
function loginUI(msg){const e=$("#au");e.hidden=false;e.innerHTML=`<div class="box">${brand}<div class="card"><h2>تسجيل الدخول</h2>${msg?`<p class="warn">${esc(msg)}</p>`:""}<label>اسم المستخدم أو البريد<input id="lu" autocomplete="username"></label><label>كلمة المرور<input id="lp" type="password" autocomplete="current-password"></label><label class="chk"><input type="checkbox" id="lr" checked> تذكرني</label><label class="chk"><input type="checkbox" onchange="$('#lp').type=this.checked?'text':'password'"> إظهار كلمة المرور</label><div class="row"><button class="pri" data-a="login">دخول</button><button data-a="google">تسجيل بحساب Google</button></div><div class="row" style="margin-top:8px"><button data-a="regv">➕ إنشاء حساب جديد</button><button data-a="forgot">نسيت كلمة المرور؟</button><button data-a="guest">👀 تصفح كزائر</button></div></div><div class="card"><h3>🧪 حسابات تجريبية (كلمة المرور 1234)</h3><div class="row">${DEMO.map(d=>`<button data-a="demo" data-u="${d[0]}">${d[1]}</button>`).join("")}</div><small>كل حساب بيفتح واجهته. حساب "pending1" مسجّل وبانتظار اعتمادك من لوحة الإدارة.</small><div class="row" style="margin-top:6px"><button class="sm dng" data-a="reset">إعادة ضبط بيانات التجربة</button></div></div></div>`}
function regUI(){LK.reg=[0,0,0,0,1];PIC.reg="";const e=$("#au");e.innerHTML=`<div class="box">${brand}<div class="card"><h2>إنشاء حساب جديد</h2><div class="note" style="border:1px solid var(--gold);background:color-mix(in srgb,var(--gold) 16%,transparent);font-weight:600">🧪 <b>نموذج تجريبي للعرض فقط.</b> البيانات مش بتتبعت لأي سيرفر ومش بتتحفظ غير على جهازك. لو بتجرب، اكتب بيانات وهمية مش بياناتك الحقيقية.</div><p class="hint">بياناتك هتتراجع من الإدارة قبل اعتماد الحساب.</p>${uformBox("reg",{t:"mem"},"reg")}<div id="reg_dg" class="card">${dsg("reg")}</div><div id="reg_err"></div><div class="row"><button class="pri" data-a="regsub">إرسال (تجريبي — مش بيتبعت لحد)</button><button data-a="back">رجوع</button></div></div></div>`;toggleEd("reg");drawCv($("#reg_cv"),LK.reg)}
function guestUI(){const cnt=g=>okU().filter(a=>a.g===g&&a.t==="mem").length,evs=S.ev.filter(x=>x.ap);
md(`${brand}<h3>مراحلنا</h3><div class="ct">${ST.map(g=>`<div>${esc(g)}<b>${cnt(g)}</b>عضو</div>`).join("")}</div><h3>الفعاليات</h3>${evs.length?`<ul>${evs.map(x=>`<li>${esc(x.ti)}<small>${esc(x.dt)} · ${esc(x.pl)}</small></li>`).join("")}</ul>`:'<p class="hint">لا توجد فعاليات.</p>'}<h3>تواصل معنا</h3>${contacts()}<p class="hint">باقي الصفحات للمسجلين فقط.</p>`)}
function doLogin(u,p,rem){const a=S.users.find(x=>x.u.toLowerCase()===u.trim().toLowerCase()||x.em.toLowerCase()===u.trim().toLowerCase());
if(!a||a.pw!==p)return loginUI("بيانات الدخول غير صحيحة.");
if(a.st==="pend")return loginUI("حسابك قيد المراجعة من الإدارة. هيتفعل بعد الاعتماد.");
if(a.st==="rej")return loginUI("لم يتم قبول حسابك بسبب: "+(a.rj||"غير محدد"));
if(isBan(a))return loginUI("حسابك محظور ("+banTxt(a)+").");
enter(a,rem)}
function enter(a,rem){cur=a;window.cur=a;window.S=S;window.__inWorld=true;setTimeout(function(){var h=document.getElementById('hd');if(h)h.hidden=true;},0);a.on=1;if(a.px===undefined)spawn(a);try{if(rem)localStorage.setItem(KEY+"-s",a.id)}catch(e){}
$("#au").hidden=true;$("#hd").hidden=false;$("#who").textContent=a.n+" · "+a.r;hdr();rs();cam.x=sx(a.px,a.py);cam.y=sy(a.px,a.py)-40;cam.z=Math.min(1,Math.max(.5,W/900));save();toast("أهلاً "+a.n+" 👋");
if(S.notes.some(n=>n.id===a.id&&!n.rd))setTimeout(()=>toast("🔔 عندك إشعارات جديدة"),3000)}
window.__bal=function(){if(!cur)return null;if(cur.bal==null)cur.bal=120;if(cur.cn==null)cur.cn=25;return {bal:+cur.bal||0,cn:+cur.cn||0,n:cur.n||""}};
window.__spend=function(m,c){if(!cur)return 0;const m2=Math.max(0,+m||0),c2=Math.max(0,+c||0);if((+cur.bal||0)<m2||(+cur.cn||0)<c2)return 0;cur.bal=(+cur.bal||0)-m2;cur.cn=(+cur.cn||0)-c2;save();return 1};
function hdr(){const un=S.notes.filter(n=>n.id===cur.id&&!n.rd).length;$("#hb").innerHTML=`<button data-a="dash">📊 لوحتي</button><button data-a="shop">🛍 المتجر</button>${cur.t==="adm"?'<button data-a="addp">➕ إضافة شخص</button>':""}<button data-a="bell">🔔${un?`<span class="bd">${un}</span>`:""}</button><button data-a="mylook">🧑‍🎨 شخصيتي</button><button data-a="contact">📞</button><button data-a="zi" aria-label="تكبير">＋</button><button data-a="zo" aria-label="تصغير">－</button><button data-a="out">خروج</button>`}
/* ====== كارت الشخص / المبنى ====== */
const li=p=>`<li><button data-a="f" data-f="${p.id}">${esc(p.n)}<small>${esc(p.g)} · ${esc(p.r)}</small></button></li>`;
const canSee=p=>{if(cur.t==="adm"||p===cur)return"all";if(p.t==="adm")return"min";if(cur.t==="par")return p.id===cur.kid?"kid":"none";return["sec","fin","med"].includes(cur.t)?"mid":"min"};
function pdl(p,lv){const kid=p.kid&&byId(p.kid),par=p.par&&byId(p.par);let h=`<dt>النوع</dt><dd>${TY[p.t]}</dd><dt>المرحلة أو القسم</dt><dd>${esc(stg(p))}</dd>`;
if(lv==="all"||lv==="mid"||lv==="kid")h+=`<dt>الحساب</dt><dd>${esc(p.u)}</dd>`;
if(lv==="all"||lv==="kid"){h+=`<dt>الهاتف</dt><dd>${esc(p.cc)} ${esc(p.ph)}</dd><dt>العنوان</dt><dd>${esc(p.ad||"—")}</dd>`}
if(lv==="all"){h+=`<dt>البريد</dt><dd>${esc(p.em)}</dd><dt>الرقم القومي</dt><dd>${esc(p.nid||"—")}</dd><dt>الميلاد</dt><dd>${esc(p.bd||"—")} ${p.bd?"("+age(p.bd)+" سنة)":""}</dd>`;if(p.t==="mem")h+=`<dt>التعليم</dt><dd>${esc(p.ed||"—")} ${esc(p.sc)}</dd><dt>الموهبة</dt><dd>${esc(p.tl||"—")}</dd>`;h+=`<dt>تاريخ التسجيل</dt><dd>${esc(p.reg)}</dd><dt>أضافه</dt><dd>${esc(p.by||"—")}</dd>`}
if(par&&lv!=="min")h+=`<dt>ولي الأمر</dt><dd>${esc(par.n)}</dd>`;if(kid&&lv!=="min")h+=`<dt>الابن</dt><dd>${esc(kid.n)} (${esc(kid.g)})</dd>`;return`<dl>${h}</dl>`}
function pic(p){if(!p.pic)return"";return`<div class="row"><button class="sm" data-a="pshow" data-id="${p.id}">🖼️ عرض الصورة</button></div><div id="pp${p.id}" hidden><img src="${p.pic}" alt="" style="max-width:160px;border-radius:12px"><br><a class="btn sm" download="${esc(p.u)}.jpg" href="${p.pic}">💾 حفظ الصورة</a></div>`}
function body(){
if(view==="b"){const b=sb;let h=`<h2>${b.e} ${esc(b.n)}</h2>`;
if(b.d==="meet")return h+`<div class="row"><a class="btn pri" href="https://meet.google.com/new" target="_blank" rel="noopener">اجتماع أونلاين على Google Meet</a><button data-a="onsite">اجتماع حضوري</button></div>`;
if(b.d==="stg")return h+`<ul>${S.users.filter(a=>a.g===b.g&&a.st==="ok"&&canSee(a)!=="none").map(li).join("")||'<li class="hint">لا يوجد أعضاء في المرحلة بعد.</li>'}</ul>`;
if(b.d==="par")return h+`<ul>${S.users.filter(a=>a.t==="par"&&a.st==="ok"&&canSee(a)!=="none").map(li).join("")||'<li class="hint">لا يوجد أولياء أمور بعد.</li>'}</ul>`;
if(b.d==="plc")return h+`<p>${esc(b.ds||"مكان عام في المدينة.")}</p>`+(cur.t==="adm"?`<button class="dng" data-a="plcdel" data-i="${b.pid}">حذف المكان</button>`:"");
const ok=cur.t==="adm"||cur.t===b.d;return h+(ok?'<button class="pri" data-a="enter">ادخل المكتب</button>':'<p class="hint">مكتب خاص بالمختصين فقط.</p>')}
const p=byId(sel),lv=canSee(p),b=isBan(p),adm=cur.t==="adm";let sub="";
const hd=`<div class="who"><canvas id="pv" width="64" height="76"></canvas><div><h2>${esc(p.n)}</h2>${esc(p.r)}</div><span class="st ${p.on||p===cur?"on":""}">${p.on||p===cur?"متصل":"غير متصل"}</span></div>`;
if(lv==="none")return hd+'<p class="warn">ولي الأمر بيشوف بيانات ابنه فقط.</p>';
if(mode==="chat"){const k=[cur.id,p.id].sort().join("-"),m=S.chats[k]||[];sub=`<div class="chat" id="ch">${m.map(x=>`<p class="${x.f===cur.id?"me2":""}">${esc(x.t)}</p>`).join("")||'<p class="hint">ابدأ المحادثة بأول رسالة.</p>'}</div><div class="row"><input id="ci" placeholder="اكتب رسالتك" ${b?"disabled":""}><button class="pri" data-a="send" ${b?"disabled":""}>إرسال</button></div><small>الرد تلقائي في النموذج التجريبي.</small>`}
if(mode==="task")sub=`<label>عنوان المهمة<input id="ti"></label><label>تظهر لـ<select id="ta"><option value="u:${p.id}">${esc(p.n)}</option><option value="g:${esc(p.g)}">كل ${esc(p.g)}</option><option value="all:mem">كل الأعضاء</option><option value="all:lead">كل القادة</option></select></label><label class="chk"><input type="checkbox" id="tgp"> مهمة جماعية</label><button class="pri" data-a="tsend">إرسال المهمة</button>`;
if(mode==="ban")sub=p===cur?'<p class="warn">مينفعش تحظر نفسك.</p>':p.id===1?'<p class="warn">حساب المالك محمي ولا يمكن حظره.</p>':b?'<button class="pri" data-a="unban">رفع الحظر</button>':'<label>مدة الحظر<select id="bd"><option>ساعة</option><option>يوم</option><option>أسبوع</option><option>شهر</option><option>دائم</option></select></label><button class="pri" data-a="ban">تأكيد الحظر</button>';
const tel=lv==="all"||lv==="kid"?`<a class="btn" href="tel:${esc(p.ph)}">📞 اتصال</a>`:`<button data-a="call">📞 اتصال</button>`;
return hd+(b?`<p class="warn">🔒 محظور: ${banTxt(p)}</p>`:"")+pdl(p,lv)+(lv==="all"?pic(p):"")+`<div class="row">${[["chat","💬 شات"]].concat(adm?[["task","📋 مهمة"],["ban","🚫 حظر"]]:[]).map(a=>`<button data-a="mode" data-m="${a[0]}" class="${mode===a[0]?"on2":""}">${a[1]}</button>`).join("")}${tel}<a class="btn" href="https://meet.google.com/new" target="_blank" rel="noopener">🎥 Meet</a>${adm&&p.id!==1&&p!==cur?`<button data-a="pedit" data-id="${p.id}">✏️</button>`:""}</div><br>`+sub}
function show(){const e=$("#pn");if(!view){e.hidden=true;return}e.hidden=false;e.innerHTML='<button class="x" data-a="close" aria-label="إغلاق">✕</button>'+body();if(view==="p")drawCv($("#pv"),byId(sel).look);const ch=$("#ch");if(ch)ch.scrollTop=ch.scrollHeight}
/* ====== CRUD عام ====== */
const tgLab=t=>{if(t==="all")return"الكل";if(t.startsWith("all:"))return{mem:"كل الأعضاء",lead:"كل القادة",par:"كل أولياء الأمور"}[t.slice(4)];if(t.startsWith("g:"))return"كل "+t.slice(2);const u=byId(t.slice(2));return u?u.n:"—"};
const recips=t=>okU().filter(u=>t==="all"||(t==="all:"+u.t)||(t.startsWith("g:")&&u.g===t.slice(2)&&(u.t==="mem"||u.t==="lead"))||t==="u:"+u.id);
const taskFor=(k,u)=>recips(k.tg).includes(u);
function tgOpts(){const o=[];if(cur.t!=="lead")o.push(["all","الكل"],["all:mem","كل الأعضاء"],["all:lead","كل القادة"],["all:par","كل أولياء الأمور"]);(cur.t==="lead"?[cur.g]:ST).forEach(g=>o.push(["g:"+g,"كل "+g]));okU().filter(a=>a!==cur&&(cur.t!=="lead"||a.g===cur.g)&&!(a.t==="adm"&&cur.t!=="adm")).forEach(a=>o.push(["u:"+a.id,"👤 "+a.n+" ("+a.g+")"]));return o}
const PAY=["نقدي","تحويل","محفظة إلكترونية"];
const CR={
cor:{k:"cor",t:"📨 المراسلات",f:[["ty","النوع","sel",["وارد","صادر"]],["sb","الموضوع"],["pt","الجهة"],["im","الأهمية","sel",["عادي","مهم","عاجل"]],["st","الحالة","sel",["جديد","قيد المتابعة","منتهي"]],["dt","التاريخ","date"],["nt","ملاحظات","area"]],cols:["dt","ty","sb","pt","im","st"],m:"dt"},
mt:{k:"mt",t:"🗓️ الاجتماعات",f:[["ti","العنوان"],["dt","التاريخ","date"],["tm","الوقت","time"],["ty","النوع","sel",["أونلاين (Google Meet)","حضوري"]],["pl","المكان أو الرابط"],["ch","المسؤول"],["at","الحضور","area"],["nt","محضر / ملاحظات","area"]],cols:["dt","tm","ti","ty","pl"],m:"dt"},
dc:{k:"dc",t:"⚖️ القرارات",f:[["ti","القرار"],["ow","المسؤول عن التنفيذ"],["du","موعد التنفيذ","date"],["st","الحالة","sel",["قيد التنفيذ","منفذ","متأخر"]],["nt","تفاصيل","area"]],cols:["ti","ow","du","st"]},
tk:{k:"tk",t:"📋 المهام",f:()=>[["ti","عنوان المهمة"],["tg","تظهر لـ","sel",tgOpts],["gp","النوع","sel",["فردية","جماعية"]],["du","آخر موعد","date"],["pr","الأولوية","sel",["عادية","عالية","عاجلة"]],["ds","التفاصيل","area"]],cols:["ti","tg","gp","du","pr"],init:it=>{it.dn=[]},after:it=>notify(recips(it.tg).filter(u=>u!==cur),"📋 مهمة جديدة: "+it.ti),val:(n,it)=>n==="tg"?tgLab(it.tg):it[n]},
vs:{k:"vs",t:"🚪 الزوار",f:[["nm","اسم الزائر"],["ph","الهاتف"],["pr","سبب الزيارة"],["wm","يقابل"],["dt","التاريخ","date"],["tm","الوقت","time"]],cols:["dt","nm","pr","wm"],m:"dt"},
rc:{k:"rc",t:"⬇️ الوارد",f:[["fr","الشخص / الجهة"],["am","المبلغ","number"],["dt","التاريخ","date"],["rs","السبب"],["md","طريقة الاستلام","sel",PAY],["nt","ملاحظات","area"]],cols:["dt","fr","rs","am"],m:"dt",sum:"am"},
ex:{k:"ex",t:"⬆️ الصادر",f:[["fr","المستفيد"],["am","المبلغ","number"],["dt","التاريخ","date"],["rs","سبب الصرف"],["md","طريقة الدفع","sel",PAY],["nt","ملاحظات","area"]],cols:["dt","fr","rs","am"],m:"dt",sum:"am"},
db:{k:"db",t:"🧾 الديون والمستحقات",f:[["nm","اسم الشخص / الجهة"],["ph","الهاتف"],["am","المبلغ المستحق","number"],["dt","تاريخ الاستحقاق","date"],["rs","سبب الدين"],["nt","ملاحظات","area"]],cols:["dt","nm","rs","am"],init:it=>{it.pd=0;it.st="لم يتم السداد"}},
ev:{k:"ev",t:"🎪 الفعاليات والأنشطة",f:[["ti","العنوان"],["dt","التاريخ","date"],["pl","المكان"],["st","الحالة","sel",["قادمة","منتهية"]],["ds","الوصف","area"]],cols:["dt","ti","pl","st"],ap:1},
tr:{k:"tr",t:"🎓 التدريبات",f:[["ti","عنوان التدريب"],["gr","المرحلة المستهدفة","sel",["الكل"].concat(ST)],["dt","التاريخ","date"],["tm","الوقت","time"],["pl","المكان"],["rs","المسؤول"],["ds","تفاصيل","area"]],cols:["dt","ti","gr","pl"],ap:1},
rp:{k:"rp",t:"📑 التقارير",f:[["ty","نوع التقرير","sel",["اجتماع","نشاط","معسكر","مالي","أخرى"]],["ti","عنوان التقرير"],["dt","التاريخ","date"],["tm","الوقت","time"],["pl","المكان"],["ld","القائد المسؤول"],["at","الحضور (اختياري)","area"],["ps","الإيجابيات (اختياري)","area"],["ng","السلبيات (اختياري)","area"],["dtl","تفاصيل التقرير","area"]],cols:["dt","ty","ti","ld"],m:"dt",own:1},
sub:{k:"sub",t:"🎟️ الاشتراكات",f:[["nm","الاسم (ابحث عن عضو أو قائد مسجّل)","",{list:"peo"}],["nid","الرقم القومي"],["ph","الهاتف"],["g","المرحلة / الصفة"],["ty","نوع الاشتراك","sel",["شهري","سنوي","أخرى"]],["dt","التاريخ","date"],["am","القيمة","number"],["md","طريقة الدفع","sel",PAY],["nt","ملاحظات","area"]],cols:["dt","nm","g","ty","am"],m:"dt",sum:"am",keep:["dt","am","ty","md"]},
act:{k:"act",t:"🏕️ تجميع لنشاط أو حدث",f:[["ac","عنوان النشاط / الحدث"],["nm","الاسم (ابحث عن عضو أو قائد مسجّل)","",{list:"peo"}],["nid","الرقم القومي"],["ph","الهاتف"],["g","المرحلة / الصفة"],["dt","التاريخ","date"],["am","القيمة","number"],["md","طريقة الدفع","sel",PAY],["nt","ملاحظات","area"]],cols:["nm","g","dt","am"],sum:"am",gk:it=>it.ac+" — "+mlab(ym(it.dt)),keep:["ac","dt","am","md"]}};
const fs=C=>typeof C.f==="function"?C.f():C.f,lb=(C,n)=>(fs(C).find(f=>f[0]===n)||[0,n])[1];
const cval=(C,n,it)=>C.val?C.val(n,it):it[n];
const cvis=(C,l)=>C.own&&cur.t==="lead"?l.filter(x=>x.by===cur.n):l;
function cform(id){const C=CR[id],ed=flt["ed_"+id],it=ed&&S[C.k].find(x=>x.i===ed),kp=flt["kp_"+id]||{},p="f_"+id+"_";
return`<div class="card"><h3>${it?"✏️ تعديل":"➕ إضافة"} — ${C.t}</h3><div class="fg">${fs(C).map(f=>{const v=it?it[f[0]]:(f[2]==="date"?today():kp[f[0]]||"");return fld(p+f[0],f,v??"")}).join("")}</div><div class="row"><button class="pri" data-a="csave" data-c="${id}">${it?"حفظ التعديل":"إضافة"}</button>${it?`<button data-a="ccancel" data-c="${id}">إلغاء التعديل</button>`:""}</div></div>`}
function ctable(id,items){const C=CR[id];return`<div class="tw"><table><tr>${C.cols.map(n=>`<th>${lb(C,n)}</th>`).join("")}<th>بواسطة</th>${C.ap?"<th>الحالة</th>":""}<th></th></tr>${items.map(it=>`<tr>${C.cols.map(n=>`<td>${esc(cval(C,n,it))}</td>`).join("")}<td>${esc(it.by||"")}</td>${C.ap?`<td><span class="pill ${it.ap?"g":"y"}">${it.ap?"معتمد":"بانتظار الاعتماد"}</span></td>`:""}<td>${cact(id,it)}</td></tr>`).join("")}</table></div>`}
function cact(id,it){const C=CR[id],a=`data-c="${id}" data-i="${it.i}"`;return`<button class="sm" data-a="cshow" ${a}>👁 عرض</button><button class="sm" data-a="cedit" ${a}>✏️</button><button class="sm dng" data-a="cdel" ${a}>🗑</button><button class="sm" data-a="cprint" ${a}>🖨️</button>`+(C.ap&&!it.ap&&cur.t==="adm"?`<button class="sm pri" data-a="capp" ${a}>اعتماد</button>`:"")}
function crud(id,noForm){const C=CR[id];let l=cvis(C,S[C.k]);let h=noForm?`<h3>${C.t}</h3>`:`<div class="dh"><h2>${C.t}</h2><span class="pill">${l.length}</span></div>`+cform(id);
if(!l.length)return h+'<p class="hint">لا توجد بيانات بعد.</p>';
const gk=C.gk||(C.m?it=>ym(it[C.m]):null);
if(!gk)return h+`<div class="grp">${ctable(id,l)}</div>`;
const G={};l.forEach(it=>(G[gk(it)]=G[gk(it)]||[]).push(it));
return h+Object.keys(G).sort().reverse().map(k=>`<div class="grp card"><div class="dh"><h3>${C.gk?esc(k):mlab(k)} (${G[k].length})</h3><span>${C.sum?"الإجمالي: "+money(sum(G[k],C.sum)):""} <button class="sm" data-a="ptbl">🖨️ طباعة الجدول</button></span></div>${ctable(id,G[k].sort((a,b)=>(b.dt||"").localeCompare(a.dt||"")))}</div>`).join("")}
/* ====== الطباعة ====== */
function pr(h){$("#pr").innerHTML=h;setTimeout(()=>{try{window.print()}catch(e){toast("الطباعة مش متاحة هنا")}},50)}
addEventListener("afterprint",()=>{$("#pr").innerHTML=""});
const dhead=`<div class="dhd"><img src="${LG}" alt=""><div><b>مجموعة المجرة الكشفية والإرشادية</b><br><small dir="ltr">Al Majara Scout Group</small><br><small>مركز التنمية الشبابية (نادي الطور) – طور سيناء</small></div></div>`;
function rdoc(it){const r=(k,v)=>v?`<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`:"";
return`<div class="doc">${dhead}<h1>${esc(it.ty)} — ${esc(it.ti)}</h1><table class="meta">${r("التاريخ",it.dt)}${r("الوقت",it.tm)}${r("المكان",it.pl)}${r("القائد المسؤول",it.ld)}${r("أنشأه",it.by)}</table>${it.at?`<h3>الحضور</h3><p>${esc(it.at).replace(/\n/g,"<br>")}</p>`:""}${it.ps?`<h3>الإيجابيات</h3><p>${esc(it.ps).replace(/\n/g,"<br>")}</p>`:""}${it.ng?`<h3>السلبيات</h3><p>${esc(it.ng).replace(/\n/g,"<br>")}</p>`:""}${it.dtl?`<h3>التفاصيل</h3><p>${esc(it.dtl).replace(/\n/g,"<br>")}</p>`:""}<div class="sig"><div>القائد المسؤول<br><br>................</div><div>الاعتماد<br><br>................</div></div></div>`}
function rdocAny(id,it){const C=CR[id];return id==="rp"?rdoc(it):`<div class="doc">${dhead}<h1>${C.t.replace(/^\S+\s/,"")}</h1><table class="meta">${fs(C).map(f=>it[f[0]]!==undefined&&it[f[0]]!==""?`<tr><td><b>${f[1]}</b></td><td>${esc(cval(C,f[0],it))}</td></tr>`:"").join("")}<tr><td><b>بواسطة</b></td><td>${esc(it.by||"")}</td></tr></table></div>`}
/* ====== لوحات التحكم ====== */
const T_ALL=[["home","📊 الرئيسية"],["mem","👥 الأعضاء"],["stg","🏕️ المراحل"],["usr","🛡️ الحسابات"],["ban","🚫 الحظر"],["tsk","📋 المهام"],["rep","📑 التقارير"],["fin","💰 المالية"],["sub","🎟️ الاشتراكات"],["cor","📨 المراسلات"],["mtg","🗓️ الاجتماعات"],["dec","⚖️ القرارات"],["vis","🚪 الزوار"],["med","📷 المحتوى"],["plc","🏗️ الأماكن"],["ntf","🔔 الإشعارات"]];
const TABS={adm:T_ALL.map(x=>x[0]),sec:["home","cor","mtg","dec","tsk","vis","rep","ntf"],fin:["home","fin","sub","ntf"],med:["home","med","ntf"],lead:["home","mem","tsk","rep","med","ntf"],mem:["home","tsk","med","sub","ntf"],par:["home","tsk","med","sub","ntf"]};
const tabsFor=()=>T_ALL.filter(x=>TABS[cur.t].includes(x[0])).map(x=>x[0]==="mem"&&cur.t==="lead"?["mem","👥 أعضاء مرحلتي"]:x[0]==="med"&&cur.t!=="adm"&&cur.t!=="med"?["med","🎪 الفعاليات والتدريبات"]:x[0]==="sub"&&(cur.t==="mem"||cur.t==="par")?["sub","🎟️ اشتراكاتي"]:x[0]==="tsk"&&(cur.t==="mem"||cur.t==="par")?["tsk","📋 المهام"]:x);
function openDash(t){dt=t||"home";$("#ds").hidden=false;rd()}
function rd(){const e=$("#ds"),sc=e.scrollTop,T=tabsFor();if(!T.find(x=>x[0]===dt))dt="home";
e.innerHTML=`<div class="box wide"><div class="dh"><h1><img class="lg lgo" alt="" src="${LG}"> لوحة ${TYN[cur.t]} — ${esc(cur.n)}</h1><button data-a="dsx">⬅ رجوع للمدينة</button></div><div class="tabs">${T.map(x=>`<button data-a="tab" data-t="${x[0]}" class="${dt===x[0]?"on2":""}">${x[1]}</button>`).join("")}</div><div id="dc">${V[dt]()}</div><hr><small>© مجموعة المجرة الكشفية والإرشادية — نسخة تجريبية، البيانات محفوظة على جهازك فقط.</small></div>`;e.scrollTop=sc;datalistFill()}
function datalistFill(){let d=$("#peo");if(!d){d=document.createElement("datalist");d.id="peo";document.body.appendChild(d)}d.innerHTML=okU().filter(a=>a.t==="mem"||a.t==="lead").map(a=>`<option value="${esc(a.n)}">`).join("")}
const cn=(l,v,a,x="")=>`<button class="cn" data-a="${a}" ${x}><b>${v}</b>${l}</button>`;
const stt=a=>a.st==="pend"?'<span class="pill y">قيد المراجعة</span>':a.st==="rej"?'<span class="pill r">مرفوض</span>':isBan(a)?'<span class="pill r">محظور</span>':'<span class="pill g">نشط</span>';
function pact(a,o){let h=`<button class="sm" data-a="pinfo" data-id="${a.id}">👁 عرض</button>`;if(cur.t!=="adm"||o.ro)return h;
if(a.st==="pend")h+=`<button class="sm pri" data-a="papp" data-id="${a.id}">اعتماد</button><button class="sm dng" data-a="prej" data-id="${a.id}">عدم اعتماد</button>`;
else if(a.st==="rej")h+=`<button class="sm pri" data-a="papp" data-id="${a.id}">تفعيل</button><button class="sm dng" data-a="pdel" data-id="${a.id}">حذف نهائي</button>`;
else if(a.id!==1)h+=`<button class="sm" data-a="pedit" data-id="${a.id}">✏️ تعديل</button><button class="sm dng" data-a="pdel" data-id="${a.id}">🗑 حذف</button>`;return h}
function ptable(l,o={}){if(!l.length)return'<p class="hint">لا يوجد بيانات.</p>';return`<div class="tw"><table><tr><th>الاسم</th><th>النوع</th><th>المرحلة / القسم</th><th>الحالة</th><th>التسجيل</th><th></th></tr>${l.map(a=>`<tr><td>${esc(a.n)}</td><td>${TY[a.t]}</td><td>${esc(stg(a))}</td><td>${stt(a)}</td><td>${esc(a.reg)}</td><td>${pact(a,o)}</td></tr>`).join("")}</table></div>`}
const srch=l=>{const q=(flt.q||"").trim();return q?l.filter(a=>(a.full+a.u+a.n).includes(q)):l};
const V={};
V.home=()=>{const ok=okU(),mem=ok.filter(a=>a.t==="mem"),ld=ok.filter(a=>a.t==="lead"),par=ok.filter(a=>a.t==="par"),pend=S.users.filter(a=>a.st==="pend");
if(cur.t==="adm"){const rpm=S.rp.filter(r=>ym(r.dt)===ym()).length,inc=sum(S.rc,"am"),out=sum(S.ex,"am"),sbs=sum(S.sub,"am")+sum(S.act,"am"),debt=S.db.reduce((s,d)=>s+(d.am-d.pd),0);
const k=(l,t)=>cn(l,ok.filter(a=>a.t===t).length,"cl",`data-k="${t}"`);
return`<div class="ct">${cn("الأعضاء",mem.length,"cl",'data-k="mem"')}${cn("القادة",ld.length,"cl",'data-k="lead"')}${cn("أولياء الأمور",par.length,"cl",'data-k="par"')}${k("الإدارة","adm")}${k("السكرتارية","sec")}${k("المالية","fin")}${k("الميديا","med")}${cn("طلبات التسجيل",pend.length,"tabg",'data-t="mem"')}${cn("تقارير الشهر",rpm,"rpm")}${cn("رصيد الخزنة",money(inc+sbs-out),"tabg",'data-t="fin"')}${cn("الوارد",money(inc),"tabg",'data-t="fin"')}${cn("الصادر",money(out),"tabg",'data-t="fin"')}${cn("اشتراكات",money(sbs),"tabg",'data-t="sub"')}${cn("ديون متبقية",money(debt),"tabg",'data-t="fin" data-f="db"')}</div><h3>المراحل (أعضاء + قادة)</h3><div class="ct">${ST.map(g=>cn(esc(g),ok.filter(a=>a.g===g).length,"stgo",`data-g="${esc(g)}"`)).join("")}</div>`}
if(cur.t==="mem"||cur.t==="par"){const p=cur.t==="mem"?cur:byId(cur.kid);return p?`<div class="card"><div class="who"><canvas id="hv" width="90" height="110"></canvas><div><h2>${esc(p.full)}</h2>${esc(p.g)}</div></div>${pdl(p,"all")}${pic(p)}</div>`+(cur.t==="mem"?`<button data-a="mylook">🧑‍🎨 تعديل شخصيتي</button>`:""):'<p class="warn">لا يوجد ابن مرتبط بحسابك.</p>'}
const mine=cur.t==="lead"?ok.filter(a=>a.g===cur.g):[];
return`<div class="ct">${cur.t==="lead"?cn("أعضاء مرحلتي",mine.filter(a=>a.t==="mem").length,"tabg",'data-t="mem"'):""}${cn("مراسلات",S.cor.length,"tabg",'data-t="cor"')}${cn("اجتماعات",S.mt.length,"tabg",'data-t="mtg"')}${cn("مهام",S.tk.length,"tabg",'data-t="tsk"')}${cn("تقارير",S.rp.length,"tabg",'data-t="rep"')}${cn("فعاليات",S.ev.length,"tabg",'data-t="med"')}</div><p class="hint">اختار من التبويبات اللي فوق.</p>`};
V.mem=()=>{const lead=cur.t==="lead";let l=S.users.filter(a=>(a.t==="mem"||a.t==="lead")&&(!lead||a.g===cur.g));l=srch(l);
const pend=l.filter(a=>a.st==="pend"&&a.t==="mem"),rej=l.filter(a=>a.st==="rej"),okl=l.filter(a=>a.st==="ok");
return`<div class="dh"><h2>${lead?"أعضاء مرحلتي":"👥 الأعضاء"}</h2>${cur.t==="adm"?'<button class="pri" data-a="addp" data-t="mem">➕ إضافة عضو</button>':""}</div><label>🔍 بحث بالاسم<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>`+(pend.length?`<h3>طلبات تحتاج مراجعة</h3>${ptable(pend,{ro:lead})}`:"")+`<h3>المعتمدون (${okl.length})</h3>${ptable(okl,{ro:lead})}`+(rej.length?`<h3>حسابات غير مقبولة</h3>${ptable(rej,{ro:lead})}`:"")};
V.stg=()=>{const g=flt.stg||ST[0],l=srch(S.users.filter(a=>a.g===g&&(a.t==="mem"||a.t==="lead")));return`<h2>🏕️ المراحل</h2><div class="tabs">${ST.map(x=>`<button data-a="stgo" data-g="${esc(x)}" class="${x===g?"on2":""}">${esc(x)}</button>`).join("")}</div><div class="dh"><h3>${esc(g)} (${l.filter(a=>a.st==="ok").length})</h3>${cur.t==="adm"?`<button class="pri" data-a="addp" data-t="mem" data-g="${esc(g)}">➕ إضافة عضو للمرحلة</button>`:""}</div><label>🔍 بحث<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>${ptable(l)}`};
V.usr=()=>{const t=flt.ut||"all",l=srch(S.users.filter(a=>a.t!=="mem"&&(t==="all"||a.t===t)));return`<div class="dh"><h2>🛡️ الحسابات (إدارة · سكرتارية · مالية · ميديا · قادة · أولياء أمور)</h2><button class="pri" data-a="addp">➕ إضافة حساب</button></div><div class="tabs">${[["all","الكل"],["adm","الإدارة"],["sec","السكرتارية"],["fin","المالية"],["med","الميديا"],["lead","القادة"],["par","أولياء الأمور"]].map(x=>`<button data-a="ut" data-t="${x[0]}" class="${t===x[0]?"on2":""}">${x[1]}</button>`).join("")}</div><label>🔍 بحث<input id="q" value="${esc(flt.q||"")}" data-ch="q"></label>${ptable(l)}<p class="hint">حساب المالك محمي من التعديل والحذف والحظر. تقدر تنقل أي شخص من لوحة للتانية بتغيير نوع الحساب من زر ✏️.</p>`};
V.ban=()=>{const b=S.users.filter(isBan);return`<h2>🚫 الحظر</h2><h3>المحظورون الآن (${b.length})</h3>${b.length?`<div class="tw"><table><tr><th>الاسم</th><th>المدة</th><th></th></tr>${b.map(a=>`<tr><td>${esc(a.n)}</td><td>${banTxt(a)}</td><td><button class="sm pri" data-a="unb" data-id="${a.id}">رفع الحظر</button></td></tr>`).join("")}</table></div>`:'<p class="hint">لا يوجد محظورون.</p>'}<h3>حظر شخص</h3><div class="tw"><table>${okU().filter(a=>a.id!==1&&a!==cur&&!isBan(a)).map(a=>`<tr><td>${esc(a.n)}</td><td>${TY[a.t]}</td><td>${esc(stg(a))}</td><td><button class="sm dng" data-a="banq" data-id="${a.id}">حظر</button></td></tr>`).join("")}</table></div>`};
V.tsk=()=>{let h="";if(cur.t==="adm"||cur.t==="sec"||cur.t==="lead")h+=crud("tk");
const me=cur.t==="par"?byId(cur.kid):cur,l=me?S.tk.filter(k=>taskFor(k,me)):[];
h+=`<h3>${cur.t==="par"?"مهام ابنك":"المهام الموجهة لي"}</h3>`+(l.length?`<div class="tw"><table><tr><th>المهمة</th><th>النوع</th><th>الموعد</th><th>الأولوية</th><th>الحالة</th></tr>${l.map(k=>`<tr><td>${esc(k.ti)}<small>${esc(k.ds||"")}</small></td><td>${esc(k.gp)}</td><td>${esc(k.du)}</td><td>${esc(k.pr)}</td><td>${(k.dn||[]).includes(me.id)?'<span class="pill g">تمت</span>':cur.t==="par"?"قيد التنفيذ":`<button class="sm pri" data-a="tdone" data-i="${k.i}">تمت ✅</button>`}</td></tr>`).join("")}</table></div>`:'<p class="hint">لا توجد مهام.</p>');return h};
V.rep=()=>{const m=ym(),n=cvis(CR.rp,S.rp).filter(r=>ym(r.dt)===m).length;let h=`<div class="ct"><div>تقارير الشهر الحالي<b>${n}</b></div><div>الإجمالي<b>${cvis(CR.rp,S.rp).length}</b></div></div>`+crud("rp");
if(cur.t==="adm"||cur.t==="sec"){const by={};S.rp.forEach(r=>(by[r.by]=by[r.by]||[]).push(r));h+="<h3>جدول تقارير كل شخص</h3>"+Object.keys(by).map(k=>`<div class="card"><h3>${esc(k)} (${by[k].length})</h3>${ctable("rp",by[k])}</div>`).join("")}return h};
const dTable=l=>`<div class="tw"><table><tr><th>الاسم</th><th>السبب</th><th>الاستحقاق</th><th>المبلغ</th><th>المسدد</th><th>المتبقي</th><th>الحالة</th><th></th></tr>${l.map(d=>`<tr><td>${esc(d.nm)}</td><td>${esc(d.rs)}</td><td>${esc(d.dt)}</td><td>${money(d.am)}</td><td>${money(d.pd)}</td><td>${money(d.am-d.pd)}</td><td>${esc(d.st)}${d.why?`<small>${esc(d.why)}</small>`:""}</td><td>${d.pd<d.am?`<button class="sm pri" data-a="dpay" data-i="${d.i}" data-w="full">تم السداد</button><button class="sm" data-a="dpay" data-i="${d.i}" data-w="part">سداد جزء</button><button class="sm" data-a="dpay" data-i="${d.i}" data-w="no">لم يتم</button>`:""}<button class="sm" data-a="cshow" data-c="db" data-i="${d.i}">👁</button><button class="sm" data-a="cedit" data-c="db" data-i="${d.i}">✏️</button><button class="sm dng" data-a="cdel" data-c="db" data-i="${d.i}">🗑</button></td></tr>`).join("")}</table></div>`;
V.fin=()=>{const f=flt.fin||"sum",tb=[["sum","📊 ملخص الخزنة"],["rc","⬇️ الوارد"],["ex","⬆️ الصادر"],["db","🧾 الديون"]];let h=`<div class="tabs">${tb.map(x=>`<button data-a="fsub" data-f="${x[0]}" class="${f===x[0]?"on2":""}">${x[1]}</button>`).join("")}</div>`;
if(f==="rc"||f==="ex")return h+crud(f);
if(f==="db"){const l=S.db,ac=l.filter(d=>d.pd<d.am),dn=l.filter(d=>d.pd>=d.am);return h+cform("db")+`<h3>مستحقات قائمة (${ac.length})</h3>${ac.length?dTable(ac):'<p class="hint">لا توجد.</p>'}<h3>سجل المعاملات المكتملة (${dn.length})</h3>${dn.length?dTable(dn):'<p class="hint">لا توجد.</p>'}`}
const mo=flt.fm||ym(),mv=l=>l.filter(x=>ym(x.dt)===mo),i=sum(mv(S.rc),"am"),o=sum(mv(S.ex),"am"),s=sum(mv(S.sub),"am")+sum(mv(S.act),"am"),I=sum(S.rc,"am"),O=sum(S.ex,"am"),Sb=sum(S.sub,"am")+sum(S.act,"am");
const mov=[...mv(S.rc).map(x=>({...x,k:"وارد",s:1})),...mv(S.sub).map(x=>({...x,fr:x.nm,rs:"اشتراك",k:"اشتراك",s:1})),...mv(S.act).map(x=>({...x,fr:x.nm,rs:x.ac,k:"نشاط",s:1})),...mv(S.ex).map(x=>({...x,k:"صادر",s:-1}))].sort((a,b)=>b.dt.localeCompare(a.dt));
return h+`<div class="ct"><div>الرصيد الحالي<b>${money(I+Sb-O)}</b></div><div>إجمالي الوارد<b>${money(I)}</b></div><div>اشتراكات<b>${money(Sb)}</b></div><div>إجمالي الصادر<b>${money(O)}</b></div></div><div class="card"><div class="dh"><h3>حركة شهر</h3><input type="month" id="fm" value="${mo}" data-ch="fm" style="width:auto"></div><p>وارد ${money(i)} + اشتراكات ${money(s)} − صادر ${money(o)} = <b>${money(i+s-o)}</b></p><div class="grp"><div class="tw"><table><tr><th>التاريخ</th><th>النوع</th><th>الجهة</th><th>السبب</th><th>المبلغ</th></tr>${mov.map(x=>`<tr><td>${x.dt}</td><td>${x.k}</td><td>${esc(x.fr)}</td><td>${esc(x.rs)}</td><td>${x.s<0?"−":"+"}${money(x.am)}</td></tr>`).join("")}</table></div><button class="sm" data-a="ptbl">🖨️ طباعة / PDF</button></div></div>`};
V.sub=()=>{if(cur.t==="mem"||cur.t==="par"){const me=cur.t==="par"?byId(cur.kid):cur,l=S.sub.concat(S.act).filter(x=>me&&x.nm===me.n);return`<h2>🎟️ اشتراكات ${esc(me?me.n:"")}</h2>${l.length?`<div class="tw"><table><tr><th>التاريخ</th><th>البند</th><th>القيمة</th></tr>${l.map(x=>`<tr><td>${x.dt}</td><td>${esc(x.ac||x.ty)}</td><td>${money(x.am)}</td></tr>`).join("")}</table></div>`:'<p class="hint">لا توجد اشتراكات مسجلة.</p>'}`}
const f=flt.sb||"sub";return`<div class="tabs"><button data-a="ssub" data-f="sub" class="${f==="sub"?"on2":""}">🎟️ الاشتراكات الشهرية</button><button data-a="ssub" data-f="act" class="${f==="act"?"on2":""}">🏕️ تجميع لنشاط أو حدث</button></div>`+crud(f)};
V.cor=()=>crud("cor");V.mtg=()=>crud("mt")+`<div class="row"><a class="btn pri" href="https://meet.google.com/new" target="_blank" rel="noopener">🎥 إنشاء اجتماع Google Meet</a></div>`;V.dec=()=>crud("dc");V.vis=()=>crud("vs");
V.med=()=>{const pe=[...S.ev,...S.tr].filter(x=>!x.ap).length;
if(cur.t==="adm"||cur.t==="med")return(pe&&cur.t==="adm"?`<p class="warn">⏳ ${pe} عنصر بانتظار اعتمادك.</p>`:"")+crud("ev")+crud("tr");
const l=S.ev.filter(x=>x.ap),t=S.tr.filter(x=>x.ap&&(x.gr==="الكل"||x.gr===cur.g||cur.t==="par"));return`<h2>🎪 الفعاليات</h2>${l.length?ctableRO("ev",l):'<p class="hint">لا توجد.</p>'}<h2>🎓 التدريبات</h2>${t.length?ctableRO("tr",t):'<p class="hint">لا توجد.</p>'}`};
const ctableRO=(id,l)=>{const C=CR[id];return`<div class="tw"><table><tr>${C.cols.map(n=>`<th>${lb(C,n)}</th>`).join("")}</tr>${l.map(it=>`<tr>${C.cols.map(n=>`<td>${esc(it[n])}</td>`).join("")}</tr>`).join("")}</table></div>`};
V.plc=()=>{const used=S.places.map(p=>p.pl),free=PLOTS.map((q,i)=>i).filter(i=>!used.includes(i));return`<h2>🏗️ الأماكن</h2><div class="card"><h3>➕ مكان جديد</h3>${free.length?`<div class="fg"><label>الاسم<input id="pn_n"></label><label>الرمز (إيموجي)<input id="pn_e" value="🏕️"></label><label>الموقع<select id="pn_p">${free.map(i=>`<option value="${i}">قطعة أرض ${i+1}</option>`).join("")}</select></label><label>اللون (0-360)<input id="pn_c" type="number" value="${Math.floor(Math.random()*360)}"></label><label class="full">وصف<textarea id="pn_d"></textarea></label></div><button class="pri" data-a="plcadd">إضافة المكان</button>`:'<p class="hint">كل قطع الأرض مستخدمة.</p>'}</div><h3>الأماكن المضافة</h3>${S.places.length?`<ul>${S.places.map(p=>`<li>${p.e} ${esc(p.n)} <button class="sm dng" data-a="plcdel" data-i="${p.i}">حذف</button></li>`).join("")}</ul>`:'<p class="hint">لا يوجد.</p>'}`};
V.ntf=()=>{const l=S.notes.filter(n=>n.id===cur.id).sort((a,b)=>b.d-a.d);S.notes.forEach(n=>{if(n.id===cur.id)n.rd=1});save();const perm=typeof Notification!=="undefined"?Notification.permission:"غير مدعوم";
return`<h2>🔔 الإشعارات</h2><div class="row"><button data-a="perm">تفعيل إشعارات الجهاز (${perm})</button></div>${cur.t==="adm"?`<div class="card"><h3>📣 إرسال إعلان</h3><label>إلى<select id="bn_t">${tgOpts().map(o=>`<option value="${esc(o[0])}">${esc(o[1])}</option>`).join("")}</select></label><label>النص<input id="bn_x"></label><button class="pri" data-a="bcast">إرسال</button></div>`:""}${l.length?`<ul>${l.map(n=>`<li>${esc(n.t)}<small>${new Date(n.d).toLocaleString("ar-EG")}</small></li>`).join("")}</ul>`:'<p class="hint">لا توجد إشعارات.</p>'}<small>الإشعارات هنا داخل النموذج فقط؛ إشعارات الموبايل مع التطبيق مقفول تحتاج سيرفر في الخطوة الجاية.</small>`};
/* ====== الأحداث ====== */
function listM(k){const f={mem:a=>a.t==="mem",lead:a=>a.t==="lead",par:a=>a.t==="par",adm:a=>a.t==="adm",sec:a=>a.t==="sec",fin:a=>a.t==="fin",med:a=>a.t==="med"}[k];const l=okU().filter(f);md(`<h2>${TY[k]}ين/ـون (${l.length})</h2><ul>${l.map(a=>`<li><div class="row"><span style="flex:1">${esc(a.n)}<small>${esc(stg(a))}</small></span><button class="sm" data-a="pinfo" data-id="${a.id}">عرض معلوماته</button></div></li>`).join("")||'<li class="hint">لا يوجد.</li>'}</ul>`)}
function pinfoM(id){const p=byId(id);md(`<div class="who"><canvas id="pv2" width="64" height="76"></canvas><div><h2>${esc(p.full)}</h2>${esc(p.r)}</div>${stt(p)}</div>${p.st==="rej"?`<p class="warn">سبب الرفض: ${esc(p.rj||"")}</p>`:""}${pdl(p,canSee(p)==="none"?"min":canSee(p))}${canSee(p)==="all"?pic(p):""}`);drawCv($("#pv2"),p.look)}
function userModal(id,kind,pre){const a=id&&byId(id),v=a?{...a}:{t:pre||"mem",...(pre==="mem"||!pre?{}:{}),g:flt.stg||ST[0]};if(!a&&flt.addg)v.g=flt.addg;PIC.um="";
md(`<h2>${a?"✏️ تعديل بيانات "+esc(a.n):"➕ إضافة حساب"}</h2>${uformBox("um",v,a?"edit":"add")}<div id="um_err"></div><div class="row"><button class="pri" data-a="umsave" data-id="${id||0}">${a?"حفظ":"إضافة واعتماد"}</button><button data-a="mdx">إلغاء</button></div>`);toggleEd("um");UF.um.id=id}
function badAt(e){const l=e.querySelector?e:null}
const SHOP=[
 {id:"tee",nm:"تيشيرت المجرة",ds:"قطن، شعار المجرة على الصدر",price:90,ic:"👕"},
 {id:"cap",nm:"كاب المجرة",ds:"كاب كشفي بلون المجموعة",price:55,ic:"🧢"},
 {id:"bag",nm:"شنطة كشفية",ds:"شنطة ظهر للرحلات والمعسكرات",price:180,ic:"🎒"},
 {id:"flag",nm:"علم المجرة",ds:"علم المجموعة للطابور والرحلات",price:40,ic:"🚩"}
];
function own(){if(!cur)return [];if(!Array.isArray(cur.own))cur.own=[];return cur.own}
function shopUI(){
 if(!cur)return;
 const b=(window.__bal&&window.__bal())||{bal:0,cn:0};
 if(window.__w4menuClose)try{window.__w4menuClose()}catch(e){}
 var _l=document.getElementById("w4lbl");if(_l)_l.style.display="none";
 const e=$("#shop");e.hidden=false;
 e.innerHTML='<div class="box"><div class="card"><h2>🛍 المتجر</h2>'
  +'<div class="row" style="justify-content:space-between;font-weight:800"><span>رصيدك: '+(+b.bal).toLocaleString("ar-EG")+' ج</span><span>🪙 '+(+b.cn).toLocaleString("ar-EG")+'</span></div>'
  +'<p class="hint">متجر تجريبي: الشراء بيخصم من رصيدك على نفس الجهاز.</p>'
  +SHOP.map(function(it){const has=own().indexOf(it.id)>=0;
    return '<div class="card" style="margin:8px 0"><div class="row" style="align-items:center;gap:10px">'
     +'<span style="font-size:26px">'+it.ic+'</span>'
     +'<span style="flex:1"><b>'+it.nm+'</b><br><small>'+it.ds+'</small></span>'
     +'<b>'+it.price+' ج</b></div>'
     +'<div class="row" style="margin-top:8px">'
     +(has?'<button disabled>مِلكك ✅</button>':'<button class="pri" data-a="buy" data-id="'+it.id+'">اشتري</button>')
     +'</div></div>'}).join("")
  +'<div class="row"><button data-a="shopx">رجوع</button></div></div></div>';
}
const ACT={
close(){view=null;show()},mdx,dsx(){$("#ds").hidden=true},
askok(){const f=askcb;mdx();f&&f()},
login(){doLogin($("#lu").value,$("#lp").value,$("#lr").checked)},
demo(d){doLogin(d.u,"1234",true)},
google(){toast("الدخول بـ Google محتاج ربط حقيقي بسيرفر، مش متاح في النموذج.")},
forgot(){md("<h2>استعادة كلمة المرور</h2><p>في النظام الحقيقي هيوصلك رابط على بريدك. دلوقتي كلّم الإدارة وهيعيدوا ضبطها لك من لوحة التحكم.</p>"+contacts())},
guest(){guestUI()},reset(){conf("مسح كل بيانات التجربة والرجوع للأصل؟",()=>{try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+"-s")}catch(e){}seed();rebuildB();S.users.forEach(spawn);loginUI("تمت إعادة الضبط.")})},
regv(){regUI()},back(){loginUI()},
regsub(){const r=uread("reg",0),eb=$("#reg_err");if(r.e){eb.innerHTML=`<div class="warn">${r.e.map(esc).join("<br>")}</div>`;eb.scrollIntoView({block:"center"});return}
const v=r.v;v.t="mem";const a=mk(short(v.full),v.u,"mem","عضو",v.g,{st:"pend",on:0,by:"تسجيل ذاتي",look:LK.reg.slice()});applyU(a,v,"reg");a.pw=v.pw;a.st="pend";delete a.px;save();notify(S.users.filter(u=>u.t==="adm"),"📝 طلب تسجيل جديد: "+a.n);
$("#au").innerHTML=`<div class="box">${brand}<div class="card ctr"><h2>✅ تم إرسال بياناتك</h2><p>حسابك <b>قيد المراجعة</b>. هتقدر تدخل بعد ما الإدارة تعتمده.</p><button class="pri" data-a="back">رجوع لتسجيل الدخول</button></div></div>`},
lk(d){LK[d.p][+d.i]=+d.v;$("#"+d.p+"_dg").innerHTML=dsg(d.p);drawCv($("#"+d.p+"_cv"),LK[d.p])},
out(){cur.on=0;cur=null;view=null;try{localStorage.removeItem(KEY+"-s")}catch(e){}$("#pn").hidden=true;$("#hd").hidden=true;$("#ds").hidden=true;save();loginUI()},
zi(){zm(.15)},zo(){zm(-.15)},
contact(){md("<h2>📞 تواصل معنا</h2>"+contacts())},
mylook(){LK.my=cur.look.slice();md(`<h2>🧑‍🎨 شخصيتي</h2><div id="my_dg">${dsg("my")}</div><button class="pri" data-a="looksave">حفظ</button>`);drawCv($("#my_cv"),LK.my)},
looksave(){cur.look=LK.my.slice();save();mdx();if(!$("#ds").hidden)rd();toast("تم حفظ شخصيتك ✅")},
dash(){openDash("home");drawHv()},tab(d){dt=d.t;flt.q="";rd();drawHv()},tabg(d){if(d.f)flt.fin=d.f;dt=d.t;rd()},
bell(){openDash("ntf");hdr()},
shop(){shopUI()},
shopx(){$("#shop").hidden=true;var _l=document.getElementById("w4lbl");if(_l)_l.style.display="";},
buy(d){const it=SHOP.find(x=>x.id===d.id);if(!it||!cur)return;
 if(own().indexOf(it.id)>=0)return toast("مِلكك بالفعل");
 const b=(window.__bal&&window.__bal())||{bal:0};
 if(window.__spend&&window.__spend(it.price,0)){own().push(it.id);save();toast("تم شراء "+it.nm+" ✅");shopUI()}
 else{const sh=Math.max(0,it.price-(+b.bal||0));toast("الرصيد مش كفاية — ناقصك "+sh.toLocaleString("ar-EG")+" ج")}},
enter(){const m={adm:"home",sec:"cor",fin:"fin",med:"med"}[sb.d];openDash(m)},
onsite(){if(["adm","sec"].includes(cur.t)){openDash("mtg")}else toast("الاجتماع الحضوري: القادة بيحددوا المكان والموعد في لوحة السكرتارية.")},
f(d){sel=+d.f;view="p";mode="chat";show()},
mode(d){mode=d.m;show()},
send(){const i=$("#ci"),t=i.value.trim();if(!t)return;const k=[cur.id,sel].sort().join("-");(S.chats[k]=S.chats[k]||[]).push({f:cur.id,t});const to=sel;save();show();setTimeout(()=>{(S.chats[k]=S.chats[k]||[]).push({f:to,t:"تمام 👍 (رد تلقائي تجريبي)"});save();if(view==="p"&&sel===to&&mode==="chat")show()},1200)},
call(){toast("الاتصال متاح للإدارة بالهاتف، أو استخدم Meet.")},
tsend(){const t=$("#ti").value.trim();if(!t)return toast("اكتب عنوان المهمة");const it={i:S.nid++,ti:t,tg:$("#ta").value,gp:$("#tgp").checked?"جماعية":"فردية",du:"",pr:"عادية",ds:"",by:cur.n,dn:[]};S.tk.push(it);notify(recips(it.tg).filter(u=>u!==cur),"📋 مهمة جديدة: "+t);save();toast("تم إرسال المهمة لـ "+tgLab(it.tg));mode="chat";show()},
ban(){doBan(sel,$("#bd").value)},unban(){S.users.find(a=>a.id===sel).ban=null;save();toast("تم رفع الحظر");show()},
banq(d){ask("مدة الحظر",[["bd","المدة","sel",["ساعة","يوم","أسبوع","شهر","دائم"]]],v=>doBan(+d.id,v.bd))},
unb(d){byId(d.id).ban=null;save();rd()},
pshow(d){$("#pp"+d.id).hidden=false},
pinfo(d){pinfoM(+d.id)},cl(d){listM(d.k)},
stgo(d){flt.stg=d.g;flt.q="";dt="stg";rd()},ut(d){flt.ut=d.t;rd()},
addp(d){flt.addg=d.g||"";userModal(0,"add",d.t)},pedit(d){userModal(+d.id,"edit")},
umsave(d){const id=+d.id,r=uread("um",id),eb=$("#um_err");if(r.e){eb.innerHTML=`<div class="warn">${r.e.map(esc).join("<br>")}</div>`;return}const v=r.v;
if(id){const a=byId(id);if(a.id===1&&cur.id!==1)return toast("حساب المالك محمي");applyU(a,v,"um");save();mdx();rd();toast("تم حفظ التعديل ✅")}
else{const pw=v.pw||String(Math.floor(100000+Math.random()*900000)),a=mk(short(v.full),v.u,v.t,"","",{by:cur.n,pw,on:1,look:[Math.floor(Math.random()*5),Math.floor(Math.random()*4),Math.floor(Math.random()*5),Math.floor(Math.random()*6),0]});v.pw=pw;applyU(a,v,"um");spawn(a);save();mdx();rd();
md(`<h2>✅ تم إنشاء الحساب واعتماده</h2><p>سلّم بيانات الدخول للشخص:</p><dl><dt>الاسم</dt><dd>${esc(a.full)}</dd><dt>اسم المستخدم</dt><dd>${esc(a.u)}</dd><dt>كلمة المرور</dt><dd>${esc(pw)}</dd></dl><button data-a="mdx">تمام</button>`)}},
papp(d){const a=byId(d.id);a.st="ok";a.rj="";a.on=1;if(a.px===undefined)spawn(a);save();notify([a],"✅ تم اعتماد حسابك");rd();toast("تم الاعتماد")},
prej(d){ask("سبب عدم الاعتماد",[["rj","السبب","area"]],v=>{if(!v.rj.trim())return toast("اكتب السبب");const a=byId(d.id);a.st="rej";a.rj=v.rj.trim();save();rd();toast("تم الرفض")})},
pdel(d){const a=byId(d.id);if(a.id===1)return toast("حساب المالك محمي");conf("حذف "+a.n+" نهائياً؟",()=>{S.users.splice(S.users.indexOf(a),1);if(a.kid){const k=byId(a.kid);if(k)k.par=0}if(sel===a.id){view=null;show()}save();rd();toast("تم الحذف")})},
ptbl(d,t){const g=t.closest(".grp");pr(`<div class="doc">${dhead}${g.innerHTML.replace(/<button[^>]*>.*?<\/button>/g,"")}</div>`)},
csave(d){const id=d.c,C=CR[id],p="f_"+id+"_",F=fs(C),o={};F.forEach(f=>o[f[0]]=$("#"+p+f[0]).value.trim());if(!o[F[0][0]])return toast("اكتب: "+F[0][1]);
if(o.am!==undefined){if(!(+o.am>0))return toast("اكتب مبلغ صحيح");o.am=+o.am}
const ed=flt["ed_"+id],l=S[C.k];if(ed){const it=l.find(x=>x.i===ed);Object.assign(it,o);if(C.ap&&cur.t==="med")it.ap=false}
else{const it={i:S.nid++,...o,by:cur.n};if(C.ap)it.ap=cur.t!=="med";if(C.init)C.init(it);l.push(it);if(C.after)C.after(it);if(C.ap&&!it.ap)notify(S.users.filter(u=>u.t==="adm"),"⏳ بانتظار اعتمادك: "+it.ti);if(C.ap&&it.ap)notify(okU().filter(u=>u!==cur&&u.t!=="adm"),"🎪 جديد: "+it.ti);
if(C.keep){flt["kp_"+id]={};C.keep.forEach(k=>flt["kp_"+id][k]=o[k])}}
flt["ed_"+id]=0;save();rd();toast("تم الحفظ ✅")},
cedit(d){flt["ed_"+d.c]=+d.i;if(d.c==="db")flt.fin="db";rd();$("#ds").scrollTop=0},ccancel(d){flt["ed_"+d.c]=0;rd()},
cdel(d){conf("تأكيد الحذف؟",()=>{const l=S[CR[d.c].k];l.splice(l.findIndex(x=>x.i==d.i),1);save();rd()})},
capp(d){S[CR[d.c].k].find(x=>x.i==d.i).ap=true;save();rd();toast("تم الاعتماد")},
cshow(d){const it=S[CR[d.c].k].find(x=>x.i==d.i);md(rdocAny(d.c,it)+`<div class="row"><button class="pri" data-a="cprint" data-c="${d.c}" data-i="${d.i}">🖨️ طباعة</button><button data-a="cprint" data-c="${d.c}" data-i="${d.i}">📄 حفظ PDF</button></div><small>الـ PDF من نافذة الطباعة: اختار "حفظ كـ PDF".</small>`)},
cprint(d){pr(rdocAny(d.c,S[CR[d.c].k].find(x=>x.i==d.i)))},
dpay(d){const x=S.db.find(q=>q.i==d.i);if(d.w==="full"){x.pd=x.am;x.st="تم السداد بالكامل";x.why="";notify(okU().filter(u=>u.t==="adm"||u.t==="fin"),"✅ تم سداد "+x.nm);save();rd()}
else if(d.w==="part")ask("المبلغ المسدّد (المتبقي "+money(x.am-x.pd)+")",[["a","المبلغ","number"]],v=>{const a=+v.a;if(!(a>0)||a>x.am-x.pd)return toast("مبلغ غير صحيح");x.pd+=a;x.st=x.pd>=x.am?"تم السداد بالكامل":"سداد جزئي";save();rd();toast("المتبقي: "+money(x.am-x.pd))});
else ask("سبب عدم السداد",[["w","السبب","area"]],v=>{x.st="لم يتم السداد";x.why=v.w;save();rd()})},
fsub(d){flt.fin=d.f;rd()},ssub(d){flt.sb=d.f;rd()},
tdone(d){const k=S.tk.find(x=>x.i==d.i);(k.dn=k.dn||[]).push(cur.id);save();rd()},
rpm(){const mk2=m=>{const l=S.rp.filter(r=>ym(r.dt)===m);return`<ul>${l.map(r=>`<li><div class="row"><span style="flex:1">${esc(r.ti)}<small>${r.dt} · ${esc(r.by)}</small></span><button class="sm" data-a="cshow" data-c="rp" data-i="${r.i}">عرض</button></div></li>`).join("")||'<li class="hint">لا توجد تقارير في الشهر ده.</li>'}</ul>`};md(`<h2>تقارير شهر</h2><input type="month" id="rpmi" value="${ym()}" data-ch="rpm"><div id="rpml">${mk2(ym())}</div>`);ACT._mk=mk2},
plcadd(){const n=$("#pn_n").value.trim();if(!n)return toast("اكتب الاسم");S.places.push({i:S.nid++,n,e:$("#pn_e").value||"🏕️",pl:+$("#pn_p").value,c:+$("#pn_c").value||200,ds:$("#pn_d").value});rebuildB();save();rd();toast("تم إضافة المكان")},
plcdel(d){conf("حذف المكان؟",()=>{S.places=S.places.filter(p=>p.i!=d.i);rebuildB();view=null;show();save();if(!$("#ds").hidden)rd()})},
bcast(){const t=$("#bn_x").value.trim();if(!t)return toast("اكتب النص");const l=recips($("#bn_t").value).filter(u=>u!==cur);notify(l,"📣 "+t);toast("تم الإرسال لـ "+l.length);$("#bn_x").value=""},
perm(){try{Notification.requestPermission().then(()=>rd())}catch(e){toast("الجهاز لا يدعم الإشعارات")}}
};
function doBan(id,dur){const a=byId(id);if(a.id===1||a===cur)return toast("مينفعش");const ms={"ساعة":36e5,"يوم":864e5,"أسبوع":6048e5,"شهر":2592e6,"دائم":0}[dur];a.ban={u:ms?Date.now()+ms:0};a.path=[];save();toast("تم حظر "+a.n+" ("+dur+")");if(!$("#ds").hidden)rd();if(view)show()}
function drawHv(){const h=$("#hv");if(h){const p=cur.t==="mem"?cur:byId(cur.kid);if(p)drawCv(h,p.look)}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t)return;const f=ACT[t.dataset.a];if(f)f(t.dataset,t,e)});
document.addEventListener("change",e=>{const t=e.target,c=t.dataset&&t.dataset.ch;if(!c)return;const p=t.id.split("_")[0];
if(c==="ut"||c==="cc"){const r=rawv(p),o=UF[p];const v={...o.v,...r};if(c==="ut")v.t=r.t;const w=$("#"+p+"_w");const x=document.createElement("div");x.innerHTML=uformBox(p,v,o.k);w.replaceWith(x.firstChild);toggleEd(p)}
else if(c==="ed")toggleEd(p);
else if(c==="bd"){$("#"+p+"_age").value=age(t.value)}
else if(c==="pic")imgPick(t,p);
else if(c==="q"){flt.q=t.value;const pos=t.selectionStart;rd();const q=$("#q");if(q){q.focus();q.setSelectionRange(pos,pos)}}
else if(c==="fm"){flt.fm=t.value;rd()}
else if(c==="rpm"){$("#rpml").innerHTML=ACT._mk(t.value)}});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="q"){flt.q=t.value;clearTimeout(input.t);input.t=setTimeout(()=>{const pos=t.selectionStart;rd();const q=$("#q");if(q){q.focus();q.setSelectionRange(pos,pos)}},350)}
const m=/^f_(sub|act)_nm$/.exec(t.id);if(m){const a=okU().find(x=>x.n===t.value&&(x.t==="mem"||x.t==="lead"));if(a){const p="f_"+m[1]+"_";$("#"+p+"nid").value=a.nid||"";$("#"+p+"ph").value=a.ph||"";$("#"+p+"g").value=a.t==="lead"?a.r+" — "+a.g:a.g}}});
const input=()=>{};
document.querySelectorAll(".lgo").forEach(i=>i.src=LG);
