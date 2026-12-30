// ─── SUB-NAV HELPER ───────────────────────────────────────────────────────────
function renderSubNav(items,activeId){return`<div class="sub-nav">${items.map(it=>`<button class="sub-nav-btn${activeId===it.id?' active':''}" onclick="navTo('${it.id}')">${it.icon} ${it.label}</button>`).join('')}</div>`;}

// ─── SUB-NAV GROUPS ───────────────────────────────────────────────────────────
const SUB_ME=[
  {id:'intro',    icon:'🏠', label:'Home'},
  {id:'register', icon:'🎓', label:'Profile'},
  {id:'feedback', icon:'⭐', label:'Feedback'}
];
const SUB_PRACTICE=[
  {id:'quiz-mode-select', icon:'🎯', label:'MCQ Quiz'},
  {id:'mock-exam',        icon:'🏆', label:'Mock Exam'},
  {id:'wrong-answers',    icon:'❌', label:'Wrong Answers'}
];
const SUB_PROGRESS=[
  {id:'progress',    icon:'📊', label:'Overview'},
  {id:'tracker',     icon:'📌', label:'Tracker'},
  {id:'leaderboard', icon:'🏅', label:'Top Students'}
];
const SUB_REFERENCE=[
  {id:'formula-bank', icon:'📐', label:'Formula'},
  {id:'dictionary',   icon:'📖', label:'Dictionary'},
  {id:'flashcards',   icon:'🃏', label:'Flashcards'},
  {id:'my-notes',     icon:'📝', label:'My Notes'}
];

// ─── TABS, NAV & MAIN RENDER ──────────────────────────────────────────────────
const TABS=[
  {id:'intro',           label:'About',    icon:'👤'},
  {id:'study',           label:'Study',    icon:'📚'},
  {id:'quiz-mode-select',label:'Practice', icon:'🎯'},
  {id:'progress',        label:'Progress', icon:'📊'},
  {id:'formula-bank',    label:'Tools',    icon:'🧰'},
  {id:'search',          label:'Search',   icon:'🔍'},
  {id:'community',       label:'Community',icon:'🌐'},
];
function getNavTabs(){return isInstructor()?[...TABS,{id:'dashboard',label:'Dashboard',icon:'🛡️'}]:TABS;}
function activeNavTab(){
  const t=STATE.tab;
  if(t==='study'||t==='quiz-session'||t==='quiz-results')return'study';
  if(t==='quiz-mode-select'||t==='quiz-mode'||t==='wrong-answers'||t==='mock-exam'||t==='custom-exam-setup')return'quiz-mode-select';
  if(t==='progress'||t==='tracker'||t==='leaderboard')return'progress';
  if(t==='formula-bank'||t==='dictionary'||t==='flashcards'||t==='my-notes')return'formula-bank';
  if(t==='search')return'search';
  if(t==='community'||t==='question-detail')return'community';
  if(t==='intro'||t==='register'||t==='feedback'||t==='my-group')return'intro';
  if(t==='dashboard')return'dashboard';
  return t;
}
async function navTo(tab){
  if(tab!=='study')flushAllLessonNotes();
  if(tab!=='study'&&tab!=='quiz-session')endStudyTimer();
  if(STATE.mockExam&&STATE.mockExam.status==='mcq'&&tab!=='mock-exam'){mockClearTimers();STATE.mockExam.status='idle';}
  if(!STATE.user&&tab!=='login'&&tab!=='loading'&&tab!=='onboarding'){STATE.tab='login';render();return;}
  // Profile gate: block navigation if profile incomplete (name+mobile required)
  const _gatedTabs=['login','loading','onboarding','register'];
  if(!_gatedTabs.includes(tab)){const _st=loadStudent();if(!_st||!_st.name||!_st.mobile){STATE.tab='register';STATE.showProfileWarning=true;render();return;}}
  STATE.showProfileWarning=false;
  if(tab==='community'){const now=Date.now();if(!STATE.communityLastLoadTime||now-STATE.communityLastLoadTime>60000){STATE.communityLoaded=false;}}
  if(tab==='register'&&STATE.user){syncStudentFromCloud().catch(()=>{});}
  STATE.tab=tab;render();
}
async function syncStudentFromCloud(){
  if(!STATE.user||!db)return;
  try{
    const doc=await db.collection('fmaa-students').doc(STATE.user.uid).get();
    if(doc.exists){
      const data=doc.data();
      try{localStorage.setItem('fmaa-student-v1',JSON.stringify(data));}catch{}
      setTimeout(()=>{if(STATE.tab==='register')render();},300);
    }
  }catch(e){console.warn('Student sync error:',e);}
}
function render(){
  const content=document.getElementById('content-area');const nav=document.getElementById('bottom-nav');if(!content||!nav)return;
  const _prevTab=render._lastTab;const _scrollArea=content.querySelector('.scroll-area');const _savedScroll=_scrollArea?_scrollArea.scrollTop:0;
  let html='';
  switch(STATE.tab){
    case'loading':html=renderLoading();break;
    case'onboarding':html=renderOnboarding();break;
    case'login':html=renderLogin();break;
    case'intro':html=renderIntro();break;
    case'register':html=renderRegister();break;
    case'progress':html=renderProgress();break;
    case'wrong-answers':html=renderWrongAnswers();break;
    case'study':html=renderStudy();break;
    case'quiz-session':html=renderQuizSession();break;
    case'quiz-results':html=renderQuizResults();break;
    case'search':html=renderSearch();break;
    case'quiz-mode':html=renderQuizMode();break;
    case'quiz-mode-select':html=renderQuizModeSelect();break;
    case'leaderboard':html=renderLeaderboard();break;
    case'tracker':html=renderTracker();break;
    case'community':html=renderCommunity();break;
    case'question-detail':html=renderQuestionDetail();break;
    case'formula-bank':html=renderFormulaBank();break;
    case'dictionary':html=renderDictionary();break;
    case'flashcards':html=renderFlashcards();break;
    case'my-notes':html=renderNotes();break;
    case'mock-exam':html=renderMockExamScreen();break;
    case'custom-exam-setup':html=renderCustomExamSetup();break;
    case'exam-history':html=renderExamHistory();break;
    case'feedback':html=renderFeedback();break;
    case'my-group':html=(typeof renderMyGroup==='function')?renderMyGroup():renderIntro();break;
    case'dashboard':html=isInstructor()?renderDashboard():'';break;
    default:html=renderIntro();
  }
  content.innerHTML=html;
  if(STATE.tab===_prevTab&&_savedScroll>0){const nsa=content.querySelector('.scroll-area');if(nsa)nsa.scrollTop=_savedScroll;}
  render._lastTab=STATE.tab;
  if(STATE.tab==='study'&&STATE.lessonId){setTimeout(()=>syncNoteFromCloud(STATE.lessonId),0);
    // Highlight lesson search matches (topics matching the query are already
    // auto-expanded by lessonTopicsHTML, so the text-node walk can find them)
    if(STATE.lessonSearchQ)setTimeout(()=>applyLessonSearchHighlight(STATE.lessonId),50);
  }
  if(STATE.tab==='search'){setTimeout(()=>{const inp=document.getElementById('search-input');if(inp)inp.focus();},50);if(!STATE._searchPrewarmed){STATE._searchPrewarmed=true;prewarmLessons().then(()=>{if(STATE.tab==='search'&&STATE.searchQ.length>=2)updateSearchResults();});}}
  if(STATE.tab==='dictionary'){if(!STATE.dictLoaded)setTimeout(ensureDictionary,0);setTimeout(()=>{const i=document.getElementById('dict-input');if(i)i.focus();},50);}
  if(STATE.tab==='flashcards'&&(!STATE.flashcards||!STATE.flashcards.length))ensureFlashcards().then(()=>{if(STATE.tab==='flashcards')render();});
  if(STATE.tab==='intro'&&!isInstructor()){setTimeout(ensureQotd,300);if(!STATE.announcementsLoaded)setTimeout(loadAnnouncements,0);}
  applyFontSize();
  if(STATE.tab==='onboarding'){try{localStorage.setItem('fmaa-visited','1');}catch{}}
  if(STATE.tab==='leaderboard'&&!STATE.leaderboardLoaded)setTimeout(loadLeaderboard,0);
  if(STATE.tab==='community'&&!STATE.communityLoaded&&!STATE.communityLoading&&!STATE.showAskForm)setTimeout(loadQuestions,0);
  if(STATE.tab==='community'&&isInstructor())markCommunitySeen();
  if(STATE.tab==='dashboard'&&!STATE.dashLoaded&&!STATE.dashLoading&&!STATE.dashError)setTimeout(loadDashboard,0);
  // BATCH 2026-07-30-01 (#1): dropped the `_st.groupCode` pre-check that used
  // to gate this call. That check read the local cache, which has no groupCode
  // field at all while a student is pending (only pendingGroupCode) — so a
  // student approved mid-session never got this function called, and the
  // Firestore-recheck fix inside it was unreachable dead code. loadActiveLecture
  // has no such gate and self-heals fine; this now matches that pattern.
  if(STATE.tab==='study'&&!STATE.lessonId&&!isInstructor()&&STATE.user){if(!STATE.groupPlanLoaded||!STATE._groupContentLoadTime||Date.now()-STATE._groupContentLoadTime>120000){STATE._groupContentLoadTime=Date.now();setTimeout(loadGroupContent,0);}}
  // Load active lecture/feedback for students (check once per session, refresh every 3 min)
  if(!isInstructor()&&STATE.user&&STATE.tab!=='loading'&&STATE.tab!=='login'&&STATE.tab!=='onboarding'){if(!STATE.activeLectureLoaded||!STATE._lectureLoadTime||Date.now()-STATE._lectureLoadTime>45000){STATE._lectureLoadTime=Date.now();setTimeout(loadActiveLecture,0);}}
  content.style.display='flex';content.style.flexDirection='column';content.style.overflow='auto';
  if(STATE.tab==='mock-exam'){content.style.overflow='hidden';if(STATE.mockExam.status==='mcq')setTimeout(()=>renderMockMCQContent(),0);}
  const _mb=document.getElementById('mobile-brand');
  if(STATE.tab==='loading'||STATE.tab==='login'||STATE.tab==='onboarding'){nav.style.display='none';if(_mb)_mb.style.display='none';}
  else{
    nav.style.display='flex';if(_mb)_mb.style.display='';
    const active=activeNavTab();
    const _navSignature=active+'|'+(STATE.dashCommunityUnread||0);
    if(_navSignature!==render._lastNavActive){
      render._lastNavActive=_navSignature;
      const brandHeader=`<div class="desktop-brand" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div style="display:flex;align-items:center;gap:10px;min-width:0"><img src="./gawad-avatar.webp" alt="Gawad" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid #D6EAF8"><div class="brand-text" style="min-width:0"><div style="font-size:13px;font-weight:600;color:#1A5276;letter-spacing:.5px">FMAA Prep</div><div style="font-size:10px;color:#888;margin-top:1px">With Gawad</div></div></div>${!window.matchMedia("(display-mode: standalone)").matches?`<button class="brand-install" onclick="installApp()" title="Install App" style="display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;border:1px solid #d0d8e8;background:#D6EAF8;color:#1A5276;cursor:pointer;font-size:12px;font-weight:500;font-family:inherit;flex-shrink:0"><span style="font-size:14px">⬇</span><span>Install App</span></button>`:''}</div>`;
      nav.innerHTML=brandHeader+getNavTabs().map(t=>{const badge=(t.id==='community'&&isInstructor()&&STATE.dashCommunityUnread>0)?`<span class="nav-badge" style="position:absolute;top:2px;right:6px;background:#E24B4A;color:#fff;font-size:9px;font-weight:700;padding:1px 5px;border-radius:8px">${STATE.dashCommunityUnread}</span>`:'';return `<button class="nav-btn${t.id===active?' active':''}" onclick="navTo('${t.id}')" title="${esc(t.label)}" style="position:relative"><span class="nav-icon">${t.icon}</span><span>${t.label}</span>${badge}</button>`;}).join('')+`<button class="nav-collapse-btn" onclick="toggleNavCollapse()" title="Collapse / expand sidebar"><span class="nav-collapse-arrow">«</span><span class="nav-collapse-label">Collapse</span></button>`;
    }
  }
  if(STATE.tab==='quiz-session'&&STATE.quizState){const _qs=STATE.quizState;const _r=_qs.answers[_qs.idx];if(!(_r&&_r.selected!=null)&&_qs.qTimerStart){setTimeout(()=>startQTimer(()=>STATE.quizState.qTimerStart),20);}}
  else if(STATE.tab==='quiz-mode'&&STATE.quizMode&&!STATE.quizMode.done&&STATE.quizMode.selected===null){setTimeout(()=>startQTimer(()=>STATE.quizMode.qTimerStart),20);}
  else stopQTimer();
}

// ─── IMMEDIATE RENDER (prevents blank white screen) ──────────────────────────
// Paint the loading screen directly via DOM — no Firebase dependency.
// auth.onAuthStateChanged will call render() again once Firebase responds.
document.addEventListener('DOMContentLoaded', function() {
  applyNavCollapsed();
  // Show loading immediately without needing firebase to be ready
  const content = document.getElementById('content-area');
  const nav = document.getElementById('bottom-nav');
  const mb = document.getElementById('mobile-brand');
  if (content) {
    content.innerHTML = '<div style="flex:1;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px"><div style="font-size:40px">📊</div><div style="font-size:16px;font-weight:500;color:#1A5276">FMAA Prep</div><div style="font-size:13px;color:#aaa">Loading...</div></div>';
    content.style.display = 'flex';
    content.style.flexDirection = 'column';
    content.style.overflow = 'auto';
  }
  if (nav) nav.style.display = 'none';
  if (mb) mb.style.display = 'none';
  // Only call full render() if firebase is already available (defer may delay it)
  if (typeof firebase !== 'undefined') {
    try { render(); } catch(e) { console.warn('Initial render failed:', e); }
  }
});

// Fallback: if auth never fires within 4 seconds, show login screen
setTimeout(function() {
  if (STATE.tab === 'loading') {
    STATE.tab = localStorage.getItem('fmaa-visited') ? 'login' : 'onboarding';
    try { render(); } catch(e) {}
  }
}, 4000);

// ─── AUTH STATE LISTENER ──────────────────────────────────────────────────────
auth.onAuthStateChanged(async(user)=>{
  if(user){
    STATE.user=user;STATE.authLoading=false;
    syncServerTimeOffset(); // fire-and-forget — non-blocking, ready before a student can reach an exam
    try{
      const[pd,sd,td]=await Promise.all([
        db.collection('fmaa-progress').doc(user.uid).get(),
        db.collection('fmaa-students').doc(user.uid).get(),
        db.collection('fmaa-tracker').doc(user.uid).get()
      ]);
      const _local=loadProg();const _cloud=pd.exists?pd.data():null;const _merged=mergeProgress(_local,_cloud);
      STATE.progress=_merged;_invalidateDoneSet();
      try{localStorage.setItem('fmaa-prog-v1',JSON.stringify(_merged));}catch{}
      db.collection('fmaa-progress').doc(user.uid).set(_merged).catch(()=>{});
      if(sd.exists){try{localStorage.setItem('fmaa-student-v1',JSON.stringify(sd.data()));}catch{}}
      // Hydrate preferences
      const _sd=sd.exists?sd.data():null;
      STATE.dailyGoalMinutes=(_sd&&_sd.dailyGoalMinutes)||loadDailyGoal();
      STATE.fontSize=loadFontSize();
      if(td.exists){try{localStorage.setItem('fmaa-tracker-v1',JSON.stringify(td.data()));}catch{}}
    }catch{}
    const st=loadStudent();
    STATE.tab=st&&st.name?'study':'register';
  }else{
    STATE.user=null;STATE.tab=localStorage.getItem('fmaa-visited')?'login':'onboarding';STATE.authLoading=false;
  }
  render();
});

// ─── SERVICE WORKER ───────────────────────────────────────────────────────────
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(reg=>{
      let reloading=false;
      navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload();});
      if(reg.waiting){reg.waiting.postMessage({type:'SKIP_WAITING'});return;}
      reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller)nw.postMessage({type:'SKIP_WAITING'});});});
      reg.update();setInterval(()=>reg.update(),5*60*1000);
    }).catch(()=>{});
    updateInstallBanner();
  });
}

// ─── OFFLINE INDICATOR ────────────────────────────────────────────────────────
window.addEventListener('online',updateOfflineStatus);
window.addEventListener('offline',updateOfflineStatus);
setTimeout(updateOfflineStatus,500);

// ─── ACCESSIBILITY ENHANCER ───────────────────────────────────────────────────
(function(){
  function enhance(root){if(!root)return;root.querySelectorAll('[onclick]').forEach(function(el){var t=el.tagName;if(t==='BUTTON'||t==='A'||t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return;if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');if(!el.hasAttribute('role'))el.setAttribute('role','button');});}
  var area=document.getElementById('content-area');if(!area)return;
  var scheduled=false;
  function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;enhance(area);});}
  new MutationObserver(schedule).observe(area,{childList:true,subtree:true});
  enhance(area);
  document.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var el=e.target;if(!el||el.getAttribute('role')!=='button'||!el.hasAttribute('onclick'))return;e.preventDefault();el.click();});
})();
