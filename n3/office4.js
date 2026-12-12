/* Group records for the browser-only demo. No people or financial records are seeded here. */
window.majaraOfficeFactory=({D,W,q,qa,esc,T,S,me,ov,closeAll,openDash,menuPolicy,childRows,BADGE_URL})=>{
 const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const localDay=()=>day(new Date());
 const monthName=k=>/^\d{4}-\d{2}$/.test(k)?new Date(k+'-15T12:00:00').toLocaleDateString('ar-EG',{month:'long',year:'numeric'}):'بدون تاريخ';
 const cash=n=>new Intl.NumberFormat('ar-EG',{style:'currency',currency:'EGP'}).format(Number(n)||0);
 const pay=['نقدي','تحويل','محفظة إلكترونية'], stage=['الكل',...stageOptions()];
 // Phone and national ID fields from the paper forms are deliberately omitted in this demo.
 const C={
 cor:{label:'المراسلات',f:[['ty','النوع',['وارد','صادر']],['sb','الموضوع'],['pt','الجهة'],['im','الأهمية',['عادي','مهم','عاجل']],['st','الحالة',['جديد','قيد المتابعة','منتهي']],['dt','التاريخ','date'],['nt','ملاحظات','area']],cols:'dt ty sb pt im st',group:'month',need:'sb pt'},
 rc:{label:'الوارد المالي',f:[['fr','الشخص / الجهة'],['am','المبلغ','number'],['dt','التاريخ','date'],['rs','السبب'],['md','طريقة الاستلام',pay],['nt','ملاحظات','area']],cols:'dt fr rs am',group:'month',sum:true},
 ex:{label:'الصادر المالي',f:[['fr','المستفيد'],['am','المبلغ','number'],['dt','التاريخ','date'],['rs','سبب الصرف'],['md','طريقة الدفع',pay],['nt','ملاحظات','area']],cols:'dt fr rs am',group:'month',sum:true},
 db:{label:'الديون والمستحقات',f:[['nm','اسم الشخص / الجهة'],['am','المبلغ المستحق','number'],['dt','تاريخ الاستحقاق','date'],['rs','سبب الدين'],['nt','ملاحظات','area']],cols:'dt nm rs am pd balance st',group:'debt'},
 mt:{label:'الاجتماعات والمحاضر',f:[['ti','العنوان'],['dt','التاريخ','date'],['tm','الوقت','time'],['ty','النوع',['أونلاين (Google Meet)','حضوري']],['pl','المكان أو الرابط'],['ch','المسؤول'],['present','الحضور','area'],['nt','محضر / ملاحظات','area'],['aud','إتاحة الاجتماع',['كل المجموعة','لمرحلة','لحساب واحد']],['audVal','المرحلة / اسم الحساب']],cols:'dt tm ti ty pl',group:'month'},
 dc:{label:'القرارات',f:[['ti','القرار'],['ow','المسؤول عن التنفيذ'],['du','موعد التنفيذ','date'],['st','الحالة',['قيد التنفيذ','منفذ','متأخر']],['mt','الاجتماع المرتبط','meet'],['nt','تفاصيل','area']],cols:'ti ow du st'},
 vs:{label:'الزوار',f:[['nm','اسم الزائر'],['pr','سبب الزيارة'],['wm','يقابل'],['dt','التاريخ','date'],['tm','الوقت','time']],cols:'dt nm pr wm',group:'month'},
 ev:{label:'الفعاليات والأنشطة',f:[['ti','العنوان'],['dt','التاريخ','date'],['pl','المكان'],['st','الحالة',['قادمة','منتهية']],['ds','الوصف','area']],cols:'dt ti pl st',approval:true},
 tr:{label:'التدريبات',f:[['ti','عنوان التدريب'],['gr','المرحلة المستهدفة',stage],['dt','التاريخ','date'],['tm','الوقت','time'],['pl','المكان'],['rs','المسؤول'],['ds','تفاصيل','area']],cols:'dt ti gr pl',approval:true},
 rp:{label:'التقارير',f:[['ty','نوع التقرير',['اجتماع','نشاط','معسكر','مالي','أخرى']],['ti','عنوان التقرير'],['dt','التاريخ','date'],['tm','الوقت','time'],['pl','المكان'],['ld','القائد المسؤول'],['at','الحضور (اختياري)','area'],['ps','الإيجابيات (اختياري)','area'],['ng','السلبيات (اختياري)','area'],['dtl','تفاصيل التقرير','area']],cols:'dt ty ti ld',group:'month',need:'ti'},
 sub:{label:'الاشتراكات الشهرية',f:[['who','عضو أو قائد مسجّل','person'],['g','المرحلة / الصفة'],['ty','نوع الاشتراك',['شهري','سنوي','أخرى']],['dt','التاريخ','date'],['am','القيمة','number'],['md','طريقة الدفع',pay],['nt','ملاحظات','area']],cols:'dt who g ty am',group:'month',sum:true},
 act:{label:'تجميع لنشاط أو حدث',f:[['ac','عنوان النشاط / الحدث'],['who','عضو أو قائد مسجّل','person'],['g','المرحلة / الصفة'],['dt','التاريخ','date'],['am','القيمة','number'],['md','طريقة الدفع',pay],['nt','ملاحظات','area']],cols:'who g dt am',group:'activity',sum:true,need:'ac who'}
 };
 const sections=p=>{
  if(!p.u)return [];
  const a=[], admin=['owner','adm'].includes(p.role), add=(k,l,i)=>a.push([k,l,i]);
  if(admin||['sec','fin'].includes(p.role))add('letters','المراسلات','✉');
  if(p.flags.includes('meetings')||admin||p.role==='sec')add('meet','الاجتماعات والمحاضر','▦');
  if(admin||p.role==='sec')add('visits','الزوار','◉');
  if(p.allows('الأحداث'))add('events','الفعاليات والأنشطة','★');
  if(p.allows('التدريبات'))add('training','التدريبات','▤');
  if(p.allows('التقارير'))add('reports','التقارير','▣');
  if(p.allows('الاشتراكات')||['mem','par'].includes(p.role))add('fees',p.allows('الاشتراكات')?'الاشتراكات':'اشتراكاتي','◇');
  add('chat','الشات','☷'); if(admin)add('bans','الحسابات المحظورة','⊘');
  return a;
 };
 const admin=()=>canManage(), who=()=>normUser(me()?.u), its=()=>menuPolicy(), feeWrite=()=>its().allows('الاشتراكات');
 const people=()=>userList().filter(u=>u.u&&(!u.st||u.st==='ok'));
 const eligible=()=>people().filter(u=>['mem','lead'].includes(u.t));
 const store=()=>S().officeV4||(S().officeV4={});
 function rows(k){return k==='mt'?meetings():(store()[k]||(store()[k]=[]));}
 const recId=x=>String(x.id||'');
 const meetingLegacy=x=>x.ti!==undefined?x:{...x,ti:x.title||'',dt:x.at?day(new Date(x.at)):'',tm:x.at?new Date(x.at).toTimeString().slice(0,5):'',pl:x.link||'',present:'',aud:x.target?.kind==='stage'?'لمرحلة':x.target?.kind==='one'?'لحساب واحد':'كل المجموعة',audVal:x.target?.value||'',ty:x.link?'أونلاين (Google Meet)':'حضوري'};
 const seesMeeting=x=>{const p=its();if(admin()||p.role==='sec')return true; const t=x.target;return !t||t.kind==='all'||t.kind==='stage'&&t.value===p.u.g||t.kind==='one'&&normUser(t.value)===who();};
 function visible(k,x){const p=its();if(!p.u)return false;if(k==='mt')return seesMeeting(x);if(k==='tr'||k==='ev')return admin()||p.role==='med'&&x.author===who()||x.ap&& (k!=='tr'||x.gr==='الكل'||x.gr===p.u.g);if(k==='rp'&&p.role==='lead')return x.author===who();if((k==='sub'||k==='act')&&!feeWrite()){const ids=p.role==='par'?childRows(p.u).map(u=>normUser(u.u)):[who()];return ids.includes(x.who);}return true;}
 function writable(k,x){const p=its();if(!p.u||!sections(p).some(([id])=>options(id).some(([key])=>key===k)))return false;if(admin())return true;if(['cor','mt','dc','vs'].includes(k))return p.role==='sec';if(['rc','ex','db'].includes(k))return p.allows('المالية');if(['ev','tr'].includes(k))return p.role==='med'&&(!x||x.author===who());if(['sub','act'].includes(k))return feeWrite();if(k==='rp')return p.allows('التقارير')&&(!x||p.role==='sec'||x.author===who());return false;}
 const readRows=k=>rows(k).filter(x=>visible(k,x)).map(x=>k==='mt'?meetingLegacy(x):x);
 const mm=x=>String(x.dt||'').slice(0,7);
 const names=(u,other)=>u?.full||u?.u||other||'حساب غير متاح';
 const label=(k,f)=>({pd:'المسدّد',balance:'المتبقي',st:'الحالة'}[f]||C[k].f.find(a=>a[0]===f)?.[1]||f);
 const cents=n=>Math.round(Number(n||0)*100), dec=n=>n/100;
 function value(x,f){if(f==='balance')return cash(dec(cents(x.am)-cents(x.pd)));if(['am','pd'].includes(f))return cash(x[f]);if(f==='who')return names(rowOfUser(x.who),x.display);if(f==='mt')return meetingLegacy(rows('mt').find(m=>recId(m)===x.mt)||{}).ti;return x[f]??'';}
 const btn=(t,a,id='',klass='sm')=>`<button type="button" class="${klass}" data-mo="${a}"${id?' data-id="'+esc(id)+'"':''}>${t}</button>`;
 let current='',tab='',edit='',detail='',channel='',actor='',letterType='',month=localDay().slice(0,7);
 function launch(k){const item=sections(its()).find(a=>a[0]===k);if(!item)return;closeAll();current=k;actor=who();edit=detail=channel=letterType='';tab=options(k)[0]?.[0]||'';const el=ov('mjoffice4');el.classList.add('on');el.scrollTop=0;draw();}
 function options(k){const p=its();return ({letters:[...(admin()||p.role==='sec'?[['cor','سجل المراسلات']]:[]),...(p.allows('المالية')?[['sum','ملخص الخزنة'],['rc','الوارد المالي'],['ex','الصادر المالي'],['db','الديون والمستحقات']]:[])],meet:[['mt','الاجتماعات والمحاضر'],...(admin()||p.role==='sec'?[['dc','القرارات']]:[])],visits:[['vs','سجل الزوار']],events:[['ev','الفعاليات والأنشطة']],training:[['tr','التدريبات']],reports:[['rp','التقارير']],fees:[['sub','الاشتراكات'],['act','تجميع لنشاط']]})[k]||[];}
 function field(k,[f,l,type],row){const v=row?.[f]??(type==='date'?localDay():'');let h='';if(type==='area')h=`<textarea name="${f}" maxlength="3000" rows="4">${esc(v)}</textarea>`;
  else if(type==='person'||type==='meet'||Array.isArray(type)){
   const choices=type==='person'?[['','اختار عضو أو قائد'],...eligible().map(u=>[normUser(u.u),names(u)+' · @'+u.u])]:type==='meet'?[['','بدون اجتماع'],...readRows('mt').map(x=>[recId(x),x.ti+' · '+x.dt])]:type.map(x=>[x,x]);
   h=`<select name="${f}">${choices.map(([key,lbl])=>`<option value="${esc(key)}"${String(v)===key?' selected':''}>${esc(lbl)}</option>`).join('')}</select>`;
  }else h=`<input name="${f}" type="${type||'text'}" value="${esc(v)}" ${type==='number'?'min="0.01" max="999999999" step="0.01"':'maxlength="220"'}>`;
  return `<label${type==='area'?' class="mo-wide"':''}>${l}${h}</label>`;
 }
 function form(k,x){return `<form id="moForm" class="card" novalidate><h2>${x?'تعديل السجل':'إضافة سجل'} · ${C[k].label}</h2><div class="mo-fields">${C[k].f.map(f=>field(k,f,x)).join('')}</div><p class="mo-error" id="moError" role="alert"></p><div class="row"><button class="lbtn pri" type="submit">${x?'حفظ التعديل':'إضافة'}</button>${x?btn('إلغاء التعديل','cancel','','lbtn'):''}</div></form>`;}
 function table(k,list,print=false){const c=C[k],v=c.cols.split(' ');return `<div class="mo-tw"><table><thead><tr>${v.map(f=>`<th scope="col">${label(k,f)}</th>`).join('')}${c.approval?'<th scope="col">الاعتماد</th>':''}<th scope="col">بواسطة</th>${print?'':'<th scope="col">الإجراءات</th>'}</tr></thead><tbody>${list.map(x=>`<tr>${v.map(f=>`<td>${esc(value(x,f))}${f==='st'&&x.why?'<small>'+esc(x.why)+'</small>':''}</td>`).join('')}${c.approval?`<td>${x.ap?'معتمد':'بانتظار الاعتماد'}</td>`:''}<td>${esc(x.by||'')}</td>${print?'':`<td><div class="mo-actions">${btn('عرض','view',recId(x))}${writable(k,x)?btn('تعديل','edit',recId(x))+btn('حذف','delete',recId(x),'sm dng'):''}${c.approval&&admin()&&!x.ap?btn('اعتماد','approve',recId(x),'sm pri'):''}</div></td>`}</tr>`).join('')}</tbody></table></div>`;}
 function groups(k,list){const g=new Map(), mode=C[k].group; for(const x of list){const h=mode==='month'?monthName(mm(x)):mode==='activity'?x.ac+' · '+monthName(mm(x)):mode==='debt'?(cents(x.am)>cents(x.pd)?'مستحقات قائمة':'سجل المعاملات المكتملة'):C[k].label;if(!g.has(h))g.set(h,[]);g.get(h).push(x);} return g;}
 function drawRows(k){const c=C[k];let ls=readRows(k).sort((a,b)=>String(b.dt||'').localeCompare(String(a.dt||'')));if(k==='cor'&&letterType)ls=ls.filter(x=>x.ty===letterType);let h=k==='cor'?'<div class="row mo-tabs">'+[['','الكل'],['وارد','وارد'],['صادر','صادر']].map(([v,l])=>btn(l,'type',v||'all','sm'+(v===letterType?' pri':''))).join('')+'</div>':'';
  if(k==='rp')h+=`<div class="ct"><div><b>${ls.filter(x=>mm(x)===localDay().slice(0,7)).length}</b>تقارير الشهر الحالي</div><div><b>${ls.length}</b>إجمالي التقارير</div></div>`;
  if(writable(k))h+=form(k,ls.find(x=>recId(x)===edit));
  if(!ls.length)return h+'<div class="card"><p class="hint">لا توجد بيانات بعد.</p></div>';
  const gs=[...groups(k,ls)];
  return h+gs.map(([name,l],i)=>`<section class="card"><div class="dh"><h2>${esc(name)} <small>(${l.length})</small></h2>${btn('طباعة الجدول','printlist',String(i))}</div>${c.sum?`<p>الإجمالي: <b>${cash(dec(l.reduce((a,x)=>a+cents(x.am),0)))}</b></p>`:''}${table(k,l)}</section>`).join('');
 }
 function finance(){const cats=['rc','ex','sub','act'],all=Object.fromEntries(cats.map(k=>[k,rows(k)]));const sum=(keys,m)=>keys.reduce((n,k)=>n+all[k].filter(x=>!m||mm(x)===m).reduce((a,x)=>a+cents(x.am),0),0);
  const i=sum(['rc']),s=sum(['sub','act']),o=sum(['ex']); const flow=cats.flatMap(k=>all[k].filter(x=>mm(x)===month).map(x=>({...x,kind:k}))).sort((a,b)=>b.dt.localeCompare(a.dt));
  return `<div class="ct">${[['الرصيد الحالي',i+s-o],['الوارد',i],['الاشتراكات والأنشطة',s],['الصادر',o]].map(([l,v])=>`<div><b>${cash(dec(v))}</b>${l}</div>`).join('')}</div><div class="card"><label>حركة شهر<input id="moMonth" type="month" value="${esc(month)}"></label><p>صافي حركة الشهر: <b>${cash(dec(sum(['rc','sub','act'],month)-sum(['ex'],month)))}</b></p>${flow.length?`<div class="mo-tw"><table><thead><tr><th>التاريخ</th><th>البند</th><th>الجهة</th><th>المبلغ</th></tr></thead><tbody>${flow.map(x=>`<tr><td>${esc(x.dt)}</td><td>${C[x.kind].label}</td><td>${esc(x.fr||value(x,'who'))}</td><td>${x.kind==='ex'?'−':'+'}${cash(x.am)}</td></tr>`).join('')}</tbody></table></div>${btn('طباعة / PDF','printflow')}`:'<p class="hint">لا توجد معاملات في الشهر ده.</p>'}</div>`;
 }
 function documentFor(k,x){const c=C[k],notMeta=k==='rp'?['at','ps','ng','dtl']:k==='mt'?['nt','present']:[];return `<h1>${esc(k==='rp'?x.ty+' · '+x.ti:k==='mt'?x.ti:c.label)}</h1><dl>${c.f.filter(([f])=>!notMeta.includes(f)&&value(x,f)!=='').map(([f,l])=>`<div><dt>${l}</dt><dd>${esc(value(x,f))}</dd></div>`).join('')}<div><dt>بواسطة</dt><dd>${esc(x.by||'')}</dd></div>${k==='db'?`<div><dt>الحالة</dt><dd>${esc(x.st||'')} ${esc(x.why||'')}</dd></div><div><dt>المتبقي</dt><dd>${value(x,'balance')}</dd></div>`:''}</dl>${notMeta.filter(f=>x[f]).map(f=>`<section><h2>${label(k,f)}</h2><p class="mo-prose">${esc(x[f])}</p></section>`).join('')}${k==='rp'?'<div class="mo-sign"><span>القائد المسؤول<br>........................</span><span>الاعتماد<br>........................</span></div>':''}`;}
 function print(html){let t=q('#moPrint');if(!t){t=D.createElement('div');t.id='moPrint';D.body.append(t);}D.body.classList.add('mo-printing');t.dir='rtl';t.innerHTML=`<header><img src="${BADGE_URL}" alt=""><b>مجموعة المجرة الكشفية والإرشادية</b></header>${html}`;W.print();}
 W.addEventListener('afterprint',()=>{D.body.classList.remove('mo-printing');const x=q('#moPrint');if(x)x.replaceChildren()});
 function debt(x){return cents(x.pd)<cents(x.am)&&writable('db',x)?`<form id="moDebt" class="card"><h2>تسجيل السداد</h2><p>المسدّد: ${cash(x.pd)} · المتبقي: ${value(x,'balance')}</p><div class="mo-fields"><label>المبلغ المسدّد<input type="number" min="0.01" step="0.01" name="pay"></label><label>سبب عدم السداد<input name="why" maxlength="220"></label></div><p id="moError" class="mo-error" role="alert"></p>${btn('سداد جزء','part',recId(x))}${btn('تم السداد بالكامل','full',recId(x),'sm pri')}${btn('لم يتم السداد','notpaid',recId(x))}</form>`:'';}
 function chat(){const ps=people().filter(u=>normUser(u.u)!==who());if(!ps.some(u=>normUser(u.u)===channel))channel='';const rows=channel?convo():[];return `<div class="card"><p class="hint">محادثة تجريبية على نفس الجهاز. الرسالة مش بتتبعت لجهاز تاني.</p><label>الحساب<select id="moPeer"><option value="">اختار حساب</option>${ps.map(u=>`<option value="${esc(normUser(u.u))}" ${normUser(u.u)===channel?'selected':''}>${esc(names(u)+' · @'+u.u)}</option>`).join('')}</select></label>${channel?`<div class="mo-chat" id="moChat" aria-label="الرسائل">${rows.length?rows.map(m=>`<div class="${m.by===who()?'mine':''}"><b>${esc(names(rowOfUser(m.by)))}</b><p class="mo-prose">${esc(m.text)}</p><small>${new Date(m.at).toLocaleString('ar-EG')}</small></div>`).join(''):'<p class="hint">ابدأ المحادثة بأول رسالة.</p>'}</div><form id="moSend" class="row"><label>الرسالة<input name="message" maxlength="1000" required></label><button class="lbtn pri">إرسال في التجربة</button></form>`:''}</div>`;}
 const convo=()=>{const key=JSON.stringify([channel,who()].sort()), c=store().chats||(store().chats={});return c[key]||(c[key]=[]);};
 function banned(){clearExpiredBans();const l=userList().filter(u=>u.st==='ban'&&u.t!=='owner'&&normUser(u.u)!==who());return `<div class="card"><h2>المحظورون الآن (${l.length})</h2>${l.length?l.map(u=>`<div class="mo-banrow"><div><b>${esc(names(u))}</b><small>${esc(statusOf(u).t)}</small></div>${btn('رفع الحظر','unban',normUser(u.u),'sm pri')}</div>`).join(''):'<p class="hint">لا توجد حسابات محظورة.</p>'}</div>`;}
 function draw(){const item=sections(its()).find(a=>a[0]===current),el=q('#mjoffice4');if(!el||!item||actor!==who())return closeAll();const opts=options(current);if(opts.length&&!opts.some(a=>a[0]===tab))tab=opts[0][0];const row=detail&&C[tab]?readRows(tab).find(x=>recId(x)===detail):null;
  let h=`<div class="box"><div class="dh"><h1>${item[2]} ${item[1]}</h1>${btn('لوحتي','back','','lbtn')}</div><p class="hint mo-notice">نسخة تجريبية على جهازك فقط. استخدم بيانات وهمية.</p>`;
  if(opts.length>1)h+='<div class="row mo-tabs">'+opts.map(([k,l])=>btn(l,'tab',k,'sm'+(tab===k?' pri':''))).join('')+'</div>';
  if(row)h+=`<div class="card mo-doc">${btn('رجوع للسجل','cancel')}${documentFor(tab,row)}${btn('طباعة / حفظ PDF','print',recId(row),'sm pri')}</div>${tab==='db'?debt(row):''}`;
  else if(current==='chat')h+=chat(); else if(current==='bans')h+=banned();else if(tab==='sum')h+=finance();else if(C[tab])h+=drawRows(tab);
  el.innerHTML=h+'</div>';
  q('#moForm',el)?.addEventListener('submit',saveForm);
  const person=q('select[name=who]',el);if(person)person.onchange=()=>{q('input[name=g]',el).value=rowOfUser(person.value)?.g||'';};
  const mo=q('#moMonth',el);if(mo)mo.onchange=()=>{month=mo.value;draw();};
  const peer=q('#moPeer',el);if(peer)peer.onchange=()=>{channel=peer.value;draw();};
  const ch=q('#moChat',el);if(ch)ch.scrollTop=ch.scrollHeight;
  q('#moSend',el)?.addEventListener('submit',e=>{e.preventDefault();if(actor!==who()||!sections(its()).some(x=>x[0]==='chat')||!people().some(u=>normUser(u.u)===channel))return;const text=new FormData(e.target).get('message').trim();if(!text)return;convo().push({by:who(),text,at:Date.now()});saveState();draw();q('#moSend input',el)?.focus();});
  q('#moDebt',el)?.addEventListener('submit',e=>e.preventDefault());
  qa('[data-mo]',el).forEach(b=>b.addEventListener('click',()=>act(b.dataset.mo,b.dataset.id)));
 }
 function error(s,f){const e=q('#moError');if(e)e.textContent=s;if(f)q(`#moForm [name="${f}"]`)?.focus();}
 function saveForm(e){e.preventDefault();const k=tab,c=C[k],existing=rows(k).find(x=>recId(x)===edit);if(actor!==who()||!writable(k,existing))return;const raw=new FormData(e.target),o=Object.fromEntries(c.f.map(([f])=>[f,String(raw.get(f)||'').trim()]));
  const req=(c.need||c.f[0][0]).split(' ');for(const f of req){if(!o[f])return error('اكتب: '+label(k,f),f);}
  if(o.am!==undefined){const n=Number(o.am);if(!Number.isFinite(n)||n<=0||n>999999999||Math.abs(n*100-cents(n))>1e-4)return error('اكتب مبلغ صحيح (رقمين بعد العلامة بحد أقصى).','am');o.am=dec(cents(n));}
  if(k==='db'&&existing&&cents(o.am)<cents(existing.pd))return error('المبلغ المستحق ما ينفعش يكون أقل من اللي اتسدّد.','am');
  if(k==='mt'){
   const kind=o.aud==='لمرحلة'?'stage':o.aud==='لحساب واحد'?'one':'all';const v=kind==='one'?normUser(o.audVal):o.audVal;
   if(kind==='stage'&&!stage.includes(v)||kind==='one'&&!people().some(u=>normUser(u.u)===v))return error('اكتب اسم مرحلة أو حساب موجود.','audVal');
   const when=o.dt?new Date(o.dt+'T'+(o.tm||'00:00')).getTime():Date.now();Object.assign(o,{target:{kind,value:kind==='all'?'':v},title:o.ti,link:o.ty.startsWith('أونلاين')?o.pl:'',at:when});
  }
  if(k==='sub'||k==='act'){const p=eligible().find(x=>normUser(x.u)===o.who);if(!p)return error('اختار عضو أو قائد من القائمة.','who');o.display=names(p);o.g=o.g||p.g;}
  const id=()=>W.crypto.randomUUID?.()||('r-'+Date.now()+'-'+Math.random().toString(36).slice(2));
  const x=existing||{id:id(),author:who(),by:names(me())};Object.assign(x,o);
  if(k==='mt'){people().filter(u=>x.target.kind==='all'||x.target.kind==='stage'&&u.g===x.target.value||x.target.kind==='one'&&normUser(u.u)===x.target.value).forEach(u=>{if(normUser(u.u)!==who())notify(u.u,{title:(existing?'تعديل اجتماع: ':'اجتماع جديد: ')+x.ti,body:x.dt+' '+x.tm,kind:'meet'});});}
  if(c.approval){x.ap=admin();if(!x.ap)people().filter(u=>['owner','adm'].includes(u.t)).forEach(u=>notify(u.u,{title:'بانتظار اعتمادك: '+x.ti,body:c.label,kind:'info'}));}
  if(k==='db'){x.pd=x.pd||0;x.st=cents(x.pd)>=cents(x.am)?'تم السداد بالكامل':x.pd?'سداد جزئي':'لم يتم السداد';}
  if(!existing)rows(k).push(x);saveState();edit='';T('تم الحفظ');draw();
 }
 function act(a,id){if(actor!==who()||!sections(its()).some(x=>x[0]===current))return closeAll();
  if(a==='back'){closeAll();openDash();return;}if(a==='tab'){tab=id;detail=edit='';draw();return;}if(a==='cancel'){edit=detail='';draw();return;}
  if(a==='type'){letterType=id==='all'?'':id;edit='';draw();return;}
  if(a==='unban'&&admin()&&current==='bans'){const x=rowOfUser(id);if(!x||x.t==='owner'||normUser(x.u)===who()||x.st!=='ban')return;if(W.confirm('ترفع الحظر عن الحساب؟')){x.st='ok';x.banTo=0;refreshWorldAfterUsers();T('تم رفع الحظر');draw();}return;}
  if(a==='printflow'&&tab==='sum'){const x=q('#mjoffice4 .mo-tw');if(x)print('<h1>حركة شهر '+esc(monthName(month))+'</h1>'+x.outerHTML);return;}
  if(!C[tab])return;const k=tab;
  if(a==='printlist'){let ls=readRows(k).sort((a,b)=>String(b.dt||'').localeCompare(String(a.dt||'')));if(k==='cor'&&letterType)ls=ls.filter(x=>x.ty===letterType);const g=[...groups(k,ls)][Number(id)];if(g)print(`<h1>${C[k].label} · ${esc(g[0])}</h1>`+table(k,g[1],true));return;}
  const x=rows(k).find(y=>recId(y)===id);if(!x||!visible(k,x))return;const v=k==='mt'?meetingLegacy(x):x;
  if(a==='view'){detail=id;edit='';draw();q('#mjoffice4').scrollTop=0;return;}if(a==='print'){print(documentFor(k,v));return;}
  if(a==='approve'&&C[k].approval&&admin()){x.ap=true;saveState();T('تم الاعتماد');draw();return;}
  if(!writable(k,x))return;
  if(a==='edit'){edit=id;detail='';draw();q('#mjoffice4').scrollTop=0;return;}
  if(a==='delete'){if(W.confirm('تأكيد الحذف؟')){const r=rows(k);r.splice(r.indexOf(x),1);detail=edit='';saveState();draw();}return;}
  if(k==='db'&&['part','full','notpaid'].includes(a)&&cents(x.pd)<cents(x.am)){const f=q('#moDebt'),rem=cents(x.am)-cents(x.pd);if(a==='notpaid'){x.why=f.elements.why.value.trim();if(!x.why)return error('اكتب سبب عدم السداد.');x.st=x.pd?'سداد جزئي':'لم يتم السداد';}else {const pay=a==='full'?rem:cents(f.elements.pay.value);if(!(pay>0&&pay<=rem))return error('المبلغ غير صحيح أو أكبر من المتبقي.');x.pd=dec(cents(x.pd)+pay);x.st=pay===rem?'تم السداد بالكامل':'سداد جزئي';x.why='';}saveState();draw();}
 }
 return {open:launch,sections};
};
