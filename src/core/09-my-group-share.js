// ═══ BATCH 2026-12-21-03 — ported from CMA: My Group page + share popup ═══
// My Group reads ONLY existing collections (fmaa-plans, fmaa-teaching-log, fmaa-exams, fmaa-groups),
// all already readable by signed-in students — no rules change. The share popup stores nothing in
// Firestore; its "send feedback" button opens the existing Feedback tab.
// Each wrapper calls the original first and runs inside try/catch. To remove: delete this block
// (plus the 'my-group' case in render() and activeNavTab(), which then fall back to Home).
(function(){
  'use strict';
  function safe(fn){try{return fn();}catch(e){try{console.warn('[phase2b]',e);}catch(_){}}}

  // ═════════ MY GROUP ═════════
  var MG_TZ='Africa/Cairo', MG_TTL=5*60000, MG_CACHE='fmaa-mygroup-v1';
  var mg={byCode:{},preview:'',groups:null,groupsAsked:false};
  function norm(c){return String(c||'').trim().toUpperCase();}
  function myCode(){var st=loadStudent();return norm(st&&st.groupCode);}
  function allowed(){
    if(!STATE.user)return false;
    if(isInstructor())return true;
    var st=loadStudent();
    return !!(st&&st.groupCode&&String(st.groupCode).trim()&&st.groupCodeStatus!=='pending'&&st.groupCodeStatus!=='rejected');
  }
  window.myGroupAllowed=allowed;

  // sub-nav: add "My Group" next to Home / Profile / Feedback when the student is in a group
  if(typeof renderSubNav==='function'){
    var _sub=renderSubNav;
    renderSubNav=function(items,activeId){
      var it=items;
      if(items===SUB_ME&&safe(allowed)){it=items.concat([{id:'my-group',icon:'👥',label:'My Group'}]);}
      return _sub.call(this,it,activeId);
    };
  }
  if(typeof navTo==='function'){
    var _nav=navTo;
    navTo=function(tab){
      if(tab==='my-group'&&!safe(allowed))tab='intro';
      return _nav.call(this,tab);
    };
  }

  function dateText(d){
    var x=new Date(String(d||'').slice(0,10)+'T12:00:00Z');
    return isNaN(x)?'':x.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  }
  function unitInfo(uid){
    for(var i=0;i<S.length;i++){var sec=S[i];var k=sec.lessons.findIndex(function(l){return l.id===uid;});if(k>=0)return {sec:sec,lesson:sec.lessons[k],n:k+1};}
    return null;
  }
  function unitsHTML(ids){
    var infos=(ids||[]).map(unitInfo).filter(Boolean);
    if(!infos.length)return '';
    var groups=[];
    infos.forEach(function(x){var g=groups.find(function(y){return y.sec===x.sec;});if(!g){g={sec:x.sec,items:[]};groups.push(g);}g.items.push(x);});
    return groups.map(function(g){
      return '<div class="mg-sec" dir="ltr">'+esc(g.sec.emoji||'')+' '+esc(g.sec.title)+'</div><div class="mg-units" dir="ltr">'+
        g.items.map(function(x){return '<button type="button" class="mg-unit" onclick="mgOpenUnit('+Number(g.sec.id)+',\''+String(x.lesson.id).replace(/[^\w-]/g,'')+'\')">'+x.n+'. '+esc(x.lesson.title)+'</button>';}).join('')+'</div>';
    }).join('');
  }
  window.mgOpenUnit=function(secId,lessonId){STATE.tab='study';STATE.sectId=secId;STATE.lessonId=null;render();studyGo(secId,lessonId);};
  window.mgGo=function(tab){if(tab==='study'){STATE.sectId=null;STATE.lessonId=null;}navTo(tab);};
  window.mgPreviewGroup=function(code){mg.preview=code;render();};
  window.mgReload=function(code){if(mg.byCode[code])mg.byCode[code].at=0;render();};

  function readCache(code){
    try{var c=JSON.parse(localStorage.getItem(MG_CACHE)||'null');return c&&STATE.user&&c.uid===STATE.user.uid&&c.code===code?c.data:null;}catch(_){return null;}
  }
  function writeCache(code,data){
    try{
      if(!data){localStorage.removeItem(MG_CACHE);return;}
      localStorage.setItem(MG_CACHE,JSON.stringify({uid:STATE.user.uid,code:code,data:data}));
    }catch(_){}
  }
  async function load(code){
    var e=mg.byCode[code]||(mg.byCode[code]={data:null,at:0});
    if(e.loading)return;
    e.loading=true;e.error='';
    try{
      var res=await Promise.all([
        db.collection('fmaa-plans').where('groupCode','==',code).get(),
        db.collection('fmaa-teaching-log').where('groupCode','==',code).get(),
        db.collection('fmaa-exams').where('groupCode','==',code).get(),
        gsFetchRows(code)
      ]);
      var now=new Date().toISOString();
      var plans=res[0].docs.map(function(d){return Object.assign({id:d.id},d.data());}).filter(function(p){return !p.isDraft;})
        .sort(function(a,b){return String(b.createdAt||'').localeCompare(String(a.createdAt||''));})
        .map(function(p){return {weekLabel:p.weekLabel||'',units:p.units||[],note:p.note||'',createdAt:p.createdAt||''};});
      var log=res[1].docs.map(function(d){var x=d.data();return {date:x.date||'',lectureTitle:x.lectureTitle||'',unitIds:x.unitIds||[],notes:x.notes||''};})
        .sort(function(a,b){return String(b.date).localeCompare(String(a.date));});
      var exam=res[2].docs.map(function(d){return d.data();}).filter(function(x){return !x.isDraft&&x.endAt>now;})
        .sort(function(a,b){return a.endAt>b.endAt?1:-1;})[0]||null;
      e.data={plans:plans,log:log,rows:res[3],exam:exam?{title:exam.title||'Group exam',startAt:exam.startAt||'',endAt:exam.endAt||''}:null};
      e.stale=false;
      if(!isInstructor())writeCache(code,e.data);
    }catch(err){
      console.warn('[my-group] load failed',err);
      if(err&&err.code==='permission-denied'){e.data=null;writeCache(code,null);e.error='denied';}
      else{var cached=readCache(code);if(cached){e.data=cached;e.stale=true;}e.error='offline';}
    }
    e.at=Date.now();e.loading=false;
    if(STATE.tab==='my-group')render();
  }

  var ROADMAP=[
    {t:'ذاكر الوحدة',d:'اقرأ الدرس كاملاً، وافتح كل موضوع، وحل الأمثلة المحلولة بنفسك. اضغط على أي مصطلح تحته خط لترى معناه بالعربية.',n:'عندما تستطيع شرح الفكرة الأساسية بكلماتك دون النظر في الدرس.',b:'افتح الدروس',go:'study'},
    {t:'راجع الملخص العربي',d:'تجده في نهاية كل درس. ركّز على الأخطاء الشائعة وعلى الفروق بين المفاهيم المتشابهة.',n:'عندما تعرف الأخطاء الشائعة وسبب الالتباس فيها.',b:'افتح الدروس',go:'study'},
    {t:'حل اختبار الوحدة',d:'حله دون الرجوع إلى الدرس، ثم اقرأ شرح كل سؤال حتى لو أجبت عنه صحيحاً.',n:'عندما تحصل على 70% أو أكثر. إن كانت النتيجة أقل فعد إلى الموضوعات التي أخطأت فيها.',b:'اختر الوحدة',go:'study'},
    {t:'أعد حل الأسئلة الخاطئة',d:'عد إلى أخطائك بعد يوم، ثم بعد عدة أيام، واكتب سبب كل خطأ: مفهوم، أم حساب، أم قراءة السؤال.',n:'عندما تحلها صحيحاً وتعرف لماذا بقية الخيارات خاطئة.',b:'افتح الأسئلة الخاطئة',go:'wrong-answers'},
    {t:'تدرّب على القسم كاملاً',d:'بعد إنهاء وحدات القسم، حل أسئلة مختلطة منه بوقت محدد.',n:'عندما تحصل على 70% أو أكثر بشكل ثابت.',b:'افتح التدريب',go:'quiz-mode-select'},
    {t:'الامتحان التجريبي',d:'ادخل الامتحان التجريبي بظروف قريبة من الامتحان الحقيقي: دون هاتف ودون توقف.',n:'عندما تتجاوز درجة النجاح التقديرية وتنتهي خلال الوقت المحدد.',b:'افتح الامتحان التجريبي',go:'mock-exam'},
    {t:'عالج نقاط الضعف',d:'من صفحة التقدم راجع الموضوعات الضعيفة، وعد إلى الدرس ثم أعد حل أسئلتها.',n:'عندما تصل كل نقطة ضعف إلى 70% أو أكثر.',b:'افتح التقدم',go:'progress'}
  ];
  var GUIDES=[
    {t:'كيف تحل سؤال الاختيار من متعدد',items:[
      'اقرأ المطلوب (الجملة الأخيرة) أولاً ثم ارجع إلى المعطيات.',
      'حدد الموضوع والقانون قبل أن تبدأ الحساب.',
      'انتبه إلى كلمات مثل EXCEPT و NOT و most likely و best.',
      'قد تحتوي المسألة على معطيات زائدة؛ استخدم ما يخص المطلوب فقط.',
      'حاول الوصول إلى إجابة قبل النظر في الخيارات، ثم استبعد الخاطئ منها.']},
    {t:'إدارة وقت الامتحان التجريبي',items:[
      'الامتحان التجريبي 80 سؤالاً في ساعتين، أي نحو دقيقة ونصف للسؤال.',
      'علامات متابعة تقريبية: السؤال 27 بعد 40 دقيقة، والسؤال 54 بعد 80 دقيقة.',
      'إن كان السؤال سيأخذ أكثر من 3 دقائق فاختر إجابة مبدئية وضع عليه علامة (Flag) وتابع.',
      'اترك آخر 10 إلى 15 دقيقة لمراجعة الأسئلة المعلَّمة.']}
  ];
  function roadmapHTML(){
    return '<div class="mg-title">خريطة المذاكرة</div>'+
      '<div class="mg-help">امشِ بالترتيب مع كل وحدة (الخطوات 1–4)، ثم أكمل على مستوى القسم والامتحان. اضغط على أي خطوة لتفتحها.</div>'+
      '<div class="mg-map">'+ROADMAP.map(function(s,i){
        return '<details class="mg-step"'+(i===0?' open':'')+'><summary><span class="mg-step-n">'+(i+1)+'</span><span>'+s.t+'</span></summary>'+
          '<div class="mg-step-body"><p><b>ماذا تفعل:</b> '+s.d+'</p><p><b>متى تنتقل للخطوة التالية:</b> '+s.n+'</p>'+
          '<button type="button" class="mg-go" onclick="mgGo(\''+s.go+'\')">'+s.b+'</button></div></details>';
      }).join('')+'</div>'+
      GUIDES.map(function(g){return '<details class="card mg-guide"><summary>'+g.t+'</summary><ul>'+g.items.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></details>';}).join('');
  }
  function planCardHTML(p,current){
    var units=unitsHTML(p.units);
    return '<div class="card mg-row"><div class="mg-row-head"><b dir="auto">'+esc(p.weekLabel||'الخطة')+'</b>'+(current?'<span class="mg-badge plan">الخطة الحالية</span>':'')+'</div>'+
      (units||'')+(p.note?'<div class="mg-note" dir="auto">'+esc(p.note)+'</div>':'')+'</div>';
  }
  function logCardHTML(x){
    return '<div class="card mg-row"><div class="mg-row-head"><b dir="auto">'+esc(x.lectureTitle||'محاضرة')+'</b><span class="mg-badge done">✓ تم الشرح</span></div>'+
      (x.date?'<span class="mg-when" dir="ltr">'+esc(dateText(x.date))+'</span>':'')+
      '<div class="mg-label">ما تم شرحه</div>'+unitsHTML(x.unitIds)+
      (x.notes?'<div class="mg-note" dir="auto">'+esc(x.notes)+'</div>':'')+'</div>';
  }
  function examCardHTML(x){
    var start=new Date(x.startAt),end=new Date(x.endAt),now=new Date(nowServer());
    var live=now>=start;
    var fmt=function(d){return d.toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});};
    return '<div class="mg-next"><div class="mg-next-label">'+(live?'امتحان المجموعة متاح الآن':'امتحان المجموعة القادم')+'</div>'+
      '<div class="mg-next-title" dir="auto">'+esc(x.title)+'</div>'+
      '<span class="mg-when" dir="ltr">'+(live?'Ends ':'Starts ')+esc(fmt(live?end:start))+'</span>'+
      '<button type="button" class="mg-go" style="margin-top:10px;background:#fff;color:var(--brand)" onclick="mgGo(\'study\')">افتح صفحة الدراسة</button></div>';
  }
  // The saved group schedule (see 15-group-schedule.js).
  function lectureHTML(r,badge){
    var done=r.status==='done';
    return '<div class="card mg-row"><div class="mg-row-head"><b dir="auto">'+esc(r.title||('محاضرة '+r.number))+'</b>'+(badge||'')+'</div>'+
      '<span class="mg-when" dir="ltr">'+esc(gsWhen(r))+'</span>'+unitsHTML(done?r.actualUnitIds:r.plannedUnitIds)+
      (r.note?'<div class="mg-note" dir="auto">'+esc(r.note)+'</div>':'')+'</div>';
  }
  function scheduleHTML(rows){
    var next=gsNext(rows),sorted=gsSort(rows);
    var out='<div class="mg-title">المحاضرة القادمة</div>'+(next?lectureHTML(next,'<span class="mg-badge plan">القادمة</span>'):'<div class="card mg-empty">لا توجد محاضرة قادمة محددة بعد.</div>');
    out+='<div class="mg-title">جدول المحاضرات</div>';
    out+=sorted.length?sorted.map(function(r){return lectureHTML(r,r.status==='done'?'<span class="mg-badge done">✓ تم الشرح</span>':'');}).join(''):'<div class="card mg-empty">لم تُضَف محاضرات بعد.</div>';
    return out;
  }
  function bodyHTML(d){
    var out='';
    if(d.exam)out+=examCardHTML(d.exam);
    if(d.rows)return out+scheduleHTML(d.rows);
    if(d.plans.length){
      out+='<div class="mg-title">خطة المجموعة</div>'+planCardHTML(d.plans[0],true);
      if(d.plans.length>1)out+='<details class="mg-past"><summary>الخطط السابقة ('+(d.plans.length-1)+')</summary>'+d.plans.slice(1).map(function(p){return planCardHTML(p,false);}).join('')+'</details>';
    }else out+='<div class="card mg-empty">لا توجد خطة أسبوعية لمجموعتك حتى الآن. ستظهر هنا عندما ينشرها المدرب.</div>';
    out+='<div class="mg-title">ما تم شرحه في المحاضرات</div>';
    out+=d.log.length?d.log.map(logCardHTML).join(''):'<div class="card mg-empty">لم تُسجَّل محاضرات بعد. ستظهر هنا بعد كل محاضرة.</div>';
    return out;
  }
  window.renderMyGroup=function(){
    if(!allowed())return '<div class="scroll-area pad"><div class="card mg-empty" dir="rtl" style="margin-top:16px">هذه الصفحة للطلاب المقبولين في مجموعة.</div></div>';
    var code=myCode(),picker='';
    if(isInstructor()){
      if(!mg.groups&&!mg.groupsAsked){
        mg.groupsAsked=true;
        db.collection('fmaa-groups').get().then(function(s){mg.groups=s.docs.map(function(d){return norm(d.data().code);}).filter(Boolean).sort();if(STATE.tab==='my-group')render();}).catch(function(){mg.groupsAsked=false;});
      }
      var codes=((STATE.dashGroups&&STATE.dashGroups.length)?STATE.dashGroups.map(function(g){return norm(g.code);}):(mg.groups||[])).filter(Boolean).sort();
      code=mg.preview||codes[0]||'';
      picker='<div class="mg-picker" dir="ltr"><span>Preview group:</span>'+codes.map(function(c){return '<button type="button" class="sub-nav-btn'+(c===code?' active':'')+'" onclick="mgPreviewGroup(\''+esc(c)+'\')">'+esc(c)+'</button>';}).join('')+'</div>';
    }
    var head=renderSubNav(SUB_ME,'my-group')+'<div class="sh"><h2>👥 My Group</h2><p dir="ltr">'+esc(code||'—')+'</p></div>';
    if(!code)return head+'<div class="scroll-area pad">'+picker+'<div class="card mg-empty">Create a group first.</div></div>';
    var e=mg.byCode[code];
    if(!e||(!e.loading&&Date.now()-e.at>MG_TTL))setTimeout(function(){load(code);},0);
    var body;
    if(!e||(!e.data&&!e.error))body='<div class="card mg-empty">جارٍ تحميل بيانات مجموعتك…</div>';
    else if(e.error==='denied')body='<div class="card mg-empty">لا يمكن عرض محتوى المجموعة. تأكد من قبول طلب انضمامك ثم أعد فتح التطبيق.</div>';
    else if(!e.data)body='<div class="card mg-empty">مشكلة في الاتصال. <button type="button" class="mg-go" onclick="mgReload(\''+esc(code)+'\')">حاول مرة أخرى</button></div>';
    else body=(e.stale?'<div class="mg-help">تشاهد آخر نسخة محفوظة. <button type="button" class="mg-link" onclick="mgReload(\''+esc(code)+'\')">تحديث</button></div>':'')+bodyHTML(e.data);
    return head+'<div class="scroll-area pad" style="padding-top:12px">'+picker+'<div class="mg" dir="rtl" lang="ar">'+body+roadmapHTML()+'</div><div style="height:24px"></div></div>';
  };

  // ═════════ SHARE POPUP ═════════
  var APP_URL='https://mohamedgawad890-droid.github.io/fmaa-prep/';
  var LINKEDIN='https://www.linkedin.com/in/mohamed-abdelgawad890';
  var FACEBOOK='https://www.facebook.com/profile.php?id=61550958763803';
  var POST=[
    'أذاكر FMAA على تطبيق مجاني من تقديم Mohamed Abdelgawad: دروس بالعربية والإنجليزية، أسئلة، وامتحانات تجريبية.',
    'Free bilingual FMAA prep by Mohamed Abdelgawad.','',
    'App: '+APP_URL,'LinkedIn: '+LINKEDIN,'Facebook: '+FACEBOOK,'','#FMAA #IMA'].join('\n');
  var LS='fmaa-share-v1',SNOOZE=30,AFTER_SHARE=90,DAY=86400000,DELAY=1400;
  var BLOCKED=['loading','login','register','onboarding','quiz-session','quiz-mode','quiz-mode-select','mock-exam','custom-exam-setup','dashboard'];
  var shown=false,open=false;
  function rs(){var s=safe(function(){return JSON.parse(localStorage.getItem(LS)||'{}');});return (s&&typeof s==='object')?s:{};}
  function ws(p){safe(function(){localStorage.setItem(LS,JSON.stringify(Object.assign(rs(),p)));});}
  function eligible(manual){
    if(!STATE.user||isInstructor()||open)return false;
    if(manual)return true;
    if(shown)return false;
    var s=rs();if(s.never)return false;if(s.next&&Date.now()<s.next)return false;
    if(BLOCKED.indexOf(String(STATE.tab||''))>=0)return false;
    if(STATE.mockExam&&STATE.mockExam.status==='mcq')return false;
    var mo=document.getElementById('modal-overlay');if(mo&&mo.style.display==='flex')return false;
    return true;
  }
  function ensureStyles(){
    if(document.getElementById('sp-style'))return;
    var st=document.createElement('style');st.id='sp-style';
    st.textContent='#sp-ov{position:fixed;inset:0;z-index:10050;background:rgba(8,28,50,.55);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto}'+
      '#sp-box{background:#fff;border-radius:16px;width:100%;max-width:420px;max-height:94vh;overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.25)}'+
      '.sp-head{background:var(--brand);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px}'+
      '.sp-ico{width:40px;height:40px;border-radius:50%;background:var(--gold);color:var(--brand);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}'+
      '.sp-ttl{flex:1;text-align:right;direction:rtl;font-weight:700;font-size:16px;line-height:1.4}'+
      '.sp-body{padding:16px 18px;direction:rtl;text-align:right}'+
      '.sp-txt{font-size:14px;color:var(--ink-2);line-height:1.7;margin-bottom:12px}'+
      '.sp-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border-radius:10px;border:none;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;margin-bottom:8px;color:#fff}'+
      '.sp-li{background:#0A66C2}.sp-fb{background:#1877F2}.sp-wa{background:#1FA855}'+
      '.sp-alt{background:#fff;color:var(--brand);border:1px solid var(--brand)}'+
      '.sp-foot{display:flex;justify-content:space-between;gap:8px;margin-top:6px}'+
      '.sp-link{background:none;border:none;color:var(--muted);font-family:inherit;font-size:12px;cursor:pointer;text-decoration:underline;padding:6px}';
    document.head.appendChild(st);
  }
  function close(days){
    var ov=document.getElementById('sp-ov');if(ov)ov.remove();
    open=false;
    if(days)ws({next:Date.now()+days*DAY});
  }
  window.spClose=function(){close(SNOOZE);};
  window.spNever=function(){ws({never:true});close(0);};
  window.spFeedback=function(){close(SNOOZE);navTo('feedback');};
  window.spShare=function(ch){
    var u=encodeURIComponent(APP_URL),t=encodeURIComponent(POST);
    var url=ch==='li'?'https://www.linkedin.com/sharing/share-offsite/?url='+u
      :ch==='fb'?'https://www.facebook.com/sharer/sharer.php?u='+u+'&quote='+encodeURIComponent(POST.split('\n')[0])
      :'https://wa.me/?text='+t;
    ws({next:Date.now()+AFTER_SHARE*DAY,shares:(rs().shares||0)+1});
    window.open(url,'_blank','noopener');
    close(0);
  };
  window.spCopy=function(){
    var done=function(){ws({next:Date.now()+AFTER_SHARE*DAY});close(0);showToast('تم نسخ النص ✅','success');};
    try{navigator.clipboard.writeText(POST).then(done,function(){showToast('تعذّر النسخ','error');});}catch(_){showToast('تعذّر النسخ','error');}
  };
  window.openSharePopup=function(source){
    if(!eligible(source==='manual'))return;
    ensureStyles();open=true;shown=true;ws({shownCount:(rs().shownCount||0)+1});
    var ov=document.createElement('div');ov.id='sp-ov';
    ov.innerHTML='<div id="sp-box" role="dialog" aria-modal="true" aria-label="شارك التطبيق"><div class="sp-head"><div class="sp-ico">🎓</div><div class="sp-ttl">هل أفادك التطبيق؟ شاركه مع زملائك</div></div>'+
      '<div class="sp-body"><div class="sp-txt">التطبيق مجاني، ومشاركتك له تساعد غيرك من المرشحين للامتحان على الوصول إليه. اختر الطريقة الأنسب لك:</div>'+
      '<button class="sp-btn sp-wa" onclick="spShare(\'wa\')">💬 واتساب</button>'+
      '<button class="sp-btn sp-li" onclick="spShare(\'li\')">💼 LinkedIn</button>'+
      '<button class="sp-btn sp-fb" onclick="spShare(\'fb\')">📘 Facebook</button>'+
      '<button class="sp-btn sp-alt" onclick="spCopy()">📋 نسخ نص المشاركة</button>'+
      '<button class="sp-btn sp-alt" onclick="spFeedback()">⭐ أرسل ملاحظة أو اقتراحاً</button>'+
      '<div class="sp-foot"><button class="sp-link" onclick="spClose()">ليس الآن</button><button class="sp-link" onclick="spNever()">لا تُظهر هذا مرة أخرى</button></div></div></div>';
    ov.addEventListener('click',function(e){if(e.target===ov)spClose();});
    document.body.appendChild(ov);
  };
  function schedule(source){
    safe(function(){
      if(!STATE.user||isInstructor())return;
      setTimeout(function(){safe(function(){if(eligible(false))window.openSharePopup(source);});},DELAY);
    });
  }
  // after a lesson is marked complete for the first time
  if(typeof markDone==='function'){
    var _md=markDone;
    markDone=function(lid){
      var was=safe(function(){return lessonDone(lid);});
      var r=_md.apply(this,arguments);
      if(!was)schedule('lesson_complete');
      return r;
    };
  }
  // after a lesson quiz is finished
  if(typeof finishQuizSession==='function'){
    var _fq=finishQuizSession;
    finishQuizSession=function(){var r=_fq.apply(this,arguments);schedule('quiz_finish');return r;};
  }
})();
