// ─── FIREBASE ────────────────────────────────────────────────────────────────
const INSTRUCTOR_UID = 'VxfphLMf9UZoWUDvTusVyXh3U1S2';
window.onerror=function(msg,src,line,col,err){
  try{console.error('[App error]',msg,(src||'')+':'+line+':'+col,err);}catch(_){}
  if(typeof showToast==='function'){try{showToast('Something went wrong. Reload if anything looks off.','error',6000);}catch(_){} return true;}
  try{document.body.innerHTML='<div style="padding:40px 22px;font-family:system-ui,sans-serif;text-align:center;color:#444"><div style="font-size:42px;margin-bottom:14px">⚠️</div><div style="font-size:17px;font-weight:600;margin-bottom:6px">Couldn\'t start the app</div><div style="font-size:14px;color:#888;margin-bottom:20px">Please check your connection and try again.</div><button onclick="location.reload()" style="padding:11px 24px;border:none;border-radius:10px;background:#1A5276;color:#fff;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit">Reload</button></div>';}catch(_){}
  return true;
};
firebase.initializeApp({
  apiKey:"AIzaSyABGCphTUPa0rK4s0GIOjz1Mb6-QRObVbI",
  authDomain:"fmaa-prep.firebaseapp.com",
  projectId:"fmaa-prep",
  storageBucket:"fmaa-prep.firebasestorage.app",
  messagingSenderId:"651971966851",
  appId:"1:651971966851:web:2da18b58a355313ffb28b6"
});
// BATCH 2026-09-23 (#3) — Firebase App Check (reCAPTCHA Enterprise, score-based,
// invisible to students). Must activate BEFORE the first Auth/Firestore call so
// every request carries a token. Currently in MONITOR mode in the console —
// nothing is rejected until Firestore/Auth are switched to "Enforce".
// Fully guarded: if the SDK fails to load (offline, blocked), the app runs
// exactly as before instead of crashing.
const APP_CHECK_SITE_KEY='6Le-wMotAAAAACgMCaAkMXuf6UujZqGlIm0CeGTl';
try{
  if(location.hostname==='localhost'||location.hostname==='127.0.0.1'){self.FIREBASE_APPCHECK_DEBUG_TOKEN=true;}
  if(firebase.appCheck&&firebase.appCheck.ReCaptchaEnterpriseProvider){
    firebase.appCheck().activate(new firebase.appCheck.ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY),true);
  }else{console.warn('[AppCheck] SDK unavailable — running without attestation');}
}catch(e){console.warn('[AppCheck] activation failed (non-fatal):',e);}
const auth=firebase.auth();
const db=firebase.firestore();
const CLD_CLOUD='dvr6ygjhe';
const CLD_PRESET='fmaa_students';

// ─── SERVER TIME SYNC (clock-drift protection for exam deadlines) ────────────
// Exam deadlines are computed as Date.now()+duration on the STUDENT'S device.
// If their device clock/timezone is wrong, the exam silently gets less (or
// more) time than intended with no warning to anyone. nowServer() corrects
// for this by piggybacking a serverTimestamp() write+read on the student's
// own always-writable fmaa-progress doc once per session, and applying the
// measured clock offset to every deadline calculation below.
let _serverTimeOffsetMs=0,_serverTimeSynced=false;
async function syncServerTimeOffset(){
  if(!STATE.user||!db)return;
  try{
    const ref=db.collection('fmaa-progress').doc(STATE.user.uid);
    const t0=Date.now();
    await ref.set({_clockCheck:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
    const snap=await ref.get({source:'server'});
    const t1=Date.now();
    const stamp=snap.data()&&snap.data()._clockCheck;
    if(stamp&&stamp.toMillis){
      const serverMs=stamp.toMillis();
      const rtt=t1-t0;
      // Assume the write landed roughly at the network round-trip midpoint.
      _serverTimeOffsetMs=serverMs-(t0+rtt/2);
      if(Math.abs(_serverTimeOffsetMs)>60000){console.warn('[Clock drift] Device clock is off by ~'+Math.round(_serverTimeOffsetMs/60000)+' min vs server.');}
    }
    _serverTimeSynced=true;
  }catch(e){console.warn('Server time sync failed (falling back to device clock):',e);}
}
// Use this instead of Date.now() anywhere an exam deadline is computed or
// checked — it returns the device clock corrected by the measured drift
// against Firestore's server clock, so a wrong device timezone/clock no
// longer silently shortens (or extends) a student's exam time.
function nowServer(){return Date.now()+_serverTimeOffsetMs;}

// ─── FMAA SECTIONS DATA ───────────────────────────────────────────────────────
const S=[
  {id:1,title:"General Accounting & Financial Management",weight:25,emoji:"\uD83D\uDCCA",bar:"#1A5276",bg:"#D6EAF8",text:"#1A5276",strong:"#154360",
    lessons:[
      {id:"1-1",title:"Foundations of Accounting Language",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-2",title:"Capturing Business Activity in the Books",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-3",title:"Double-Entry Mechanics: Debits, Credits & Ledgers",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-4",title:"Worked Example: A New Business's First Transactions",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-5",title:"Checkpoint: Building the Unadjusted Trial Balance",dur:"15 min",blocks:[],quizzes:[]},
      {id:"1-6",title:"Beyond Net Income: Reporting OCI",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-7",title:"Subsidiary Ledgers & Control Accounts",dur:"15 min",blocks:[],quizzes:[]},
      {id:"1-8",title:"Worked Example: Booking Revenue and Expenses",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-9",title:"Additional Transaction Types, Illustrated",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-10",title:"Period-End Adjusting Entries",dur:"30 min",blocks:[],quizzes:[]},
      {id:"1-11",title:"Walkthrough: Recording Period-End Adjustments",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-12",title:"Closing the Books at Year-End",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-13",title:"Accounting Cycle Recap & Reversing Entries",dur:"15 min",blocks:[],quizzes:[]},
      {id:"1-14",title:"Anatomy of the Financial Statements",dur:"30 min",blocks:[],quizzes:[]},
      {id:"1-15",title:"Building the Cash Flow Statement",dur:"30 min",blocks:[],quizzes:[]},
      {id:"1-16",title:"Safeguarding Assets: The Control Framework",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-17",title:"Day-to-Day Corporate Finance & Working Capital",dur:"20 min",blocks:[],quizzes:[]},
      {id:"1-18",title:"Managing Company Cash & Float",dur:"15 min",blocks:[],quizzes:[]},
      {id:"1-19",title:"Managing Receivables & Payables",dur:"25 min",blocks:[],quizzes:[]},
      {id:"1-20",title:"Inventory Planning & Control",dur:"20 min",blocks:[],quizzes:[]}
    ]},
  {id:2,title:"Financial Statement Preparation & Analysis",weight:25,emoji:"\uD83D\uDCCB",bar:"#1E8449",bg:"#D5F5E3",text:"#1E8449",strong:"#186A3B",
    lessons:[
      {id:"2-1",title:"Valuing Assets & Liabilities on the Balance Sheet",dur:"30 min",blocks:[],quizzes:[]},
      {id:"2-2",title:"Recognizing Revenue & Measuring Income",dur:"25 min",blocks:[],quizzes:[]},
      {id:"2-3",title:"Accounting for Equity Transactions",dur:"25 min",blocks:[],quizzes:[]},
      {id:"2-4",title:"Introduction to Financial Statement Analysis",dur:"20 min",blocks:[],quizzes:[]},
      {id:"2-5",title:"Measuring Liquidity: Key Ratios",dur:"20 min",blocks:[],quizzes:[]},
      {id:"2-6",title:"Measuring Leverage & Solvency",dur:"20 min",blocks:[],quizzes:[]},
      {id:"2-7",title:"Measuring Operating Efficiency: Activity Ratios",dur:"20 min",blocks:[],quizzes:[]},
      {id:"2-8",title:"Measuring Profitability: Key Ratios",dur:"20 min",blocks:[],quizzes:[]}
    ]},
  {id:3,title:"Planning & Budgeting",weight:20,emoji:"\uD83D\uDCC8",bar:"#B9770E",bg:"#FAEEDA",text:"#B9770E",strong:"#7E5109",
    lessons:[
      {id:"3-1",title:"Foundations of Budgeting",dur:"25 min",blocks:[],quizzes:[]},
      {id:"3-2",title:"Budgeting Approaches & Techniques",dur:"25 min",blocks:[],quizzes:[]},
      {id:"3-3",title:"Building the Annual Operating Plan",dur:"45 min",blocks:[],quizzes:[]}
    ]},
  {id:4,title:"Cost Management & Performance Metrics",weight:20,emoji:"\uD83D\uDCB0",bar:"#884EA0",bg:"#F4ECF7",text:"#884EA0",strong:"#6C3483",
    lessons:[
      {id:"4-1",title:"How Costs Behave & Get Measured",dur:"30 min",blocks:[],quizzes:[]},
      {id:"4-2",title:"Applying Variable & Fixed Overhead",dur:"25 min",blocks:[],quizzes:[]},
      {id:"4-3",title:"Standard Costs & Variance Analysis",dur:"30 min",blocks:[],quizzes:[]},
      {id:"4-4",title:"Measuring Segment & Manager Performance",dur:"20 min",blocks:[],quizzes:[]},
      {id:"4-5",title:"Using Cost Data for Business Decisions",dur:"25 min",blocks:[],quizzes:[]}
    ]},
  {id:5,title:"Professional Ethics",weight:10,emoji:"\u2696\uFE0F",bar:"#CB4335",bg:"#FADBD8",text:"#CB4335",strong:"#943126",
    lessons:[
      {id:"5-1",title:"Ethics in Business Practice",dur:"25 min",blocks:[],quizzes:[]},
      {id:"5-2",title:"The Accountant's Ethical Responsibilities",dur:"20 min",blocks:[],quizzes:[]}
    ]}
];
const TOTAL_LESSONS=S.reduce((acc,s)=>acc+s.lessons.length,0);

// ─── STATE ────────────────────────────────────────────────────────────────────
function loadProg(){try{const d=localStorage.getItem('fmaa-prog-v1');return d?JSON.parse(d):{done:[],lessonScores:{},mcqTotal:0,mcqRight:0};}catch{return{done:[],lessonScores:{},mcqTotal:0,mcqRight:0};}}
let _doneSet=null;
function _invalidateDoneSet(){_doneSet=null;}
function _getDoneSet(){if(!_doneSet)_doneSet=new Set(STATE.progress.done);return _doneSet;}
let _progCloudTimer=null,_progCloudDirty=false;
function _flushProgToCloud(){
  if(!_progCloudDirty||!STATE.user||!db)return;
  _progCloudDirty=false;
  if(_progCloudTimer){clearTimeout(_progCloudTimer);_progCloudTimer=null;}
  db.collection('fmaa-progress').doc(STATE.user.uid).set(STATE.progress).catch(e=>{_progCloudDirty=true;console.warn('progress sync failed',e);});
}
function _scheduleProgCloudSync(){_progCloudDirty=true;if(_progCloudTimer)return;_progCloudTimer=setTimeout(()=>{_progCloudTimer=null;_flushProgToCloud();},4000);}
function saveProg(p){STATE.progress=p;_invalidateDoneSet();try{localStorage.setItem('fmaa-prog-v1',JSON.stringify(p));}catch{}if(STATE.user)_scheduleProgCloudSync();render();}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')_flushProgToCloud();});
window.addEventListener('pagehide',_flushProgToCloud);
function mergeProgress(a,b){
  a=a||{};b=b||{};
  const done=Array.from(new Set([...(a.done||[]),...(b.done||[])]));
  const ls={...(a.lessonScores||{})};
  const bls=b.lessonScores||{};
  for(const k in bls){const cur=ls[k],inc=bls[k];if(!cur){ls[k]=inc;continue;}const accCur=cur.total?cur.correct/cur.total:0,accInc=inc.total?inc.correct/inc.total:0;ls[k]=(accInc>accCur||(accInc===accCur&&(inc.total||0)>(cur.total||0)))?inc:cur;}
  return{done,lessonScores:ls,mcqTotal:(a.mcqTotal||0)+(b.mcqTotal||0),mcqRight:(a.mcqRight||0)+(b.mcqRight||0)};
}
// BATCH 2026-07-22-02 (#2): notes could be lost two ways. (a) the cloud write was
// debounced 1500ms and the timer restarted on every keystroke, so leaving the
// lesson (or a service-worker auto-reload) while typing dropped the write
// entirely; (b) syncNoteFromCloud then stamped the older cloud copy over both
// localStorage and the textarea without checking which was newer. Notes now carry
// a local timestamp, the cloud copy only wins when it is genuinely newer, the
// debounce is shorter, and pending writes are flushed when the lesson changes or
// the app is backgrounded.
function loadLessonNote(lid){try{return localStorage.getItem('fmaa-note-'+lid)||'';}catch{return'';}}
function loadLessonNoteAt(lid){try{return parseInt(localStorage.getItem('fmaa-note-at-'+lid))||0;}catch{return 0;}}
let _noteDebounce={},_notePending={};
function _flushLessonNote(lid){
  const p=_notePending[lid];if(!p)return;
  clearTimeout(_noteDebounce[lid]);delete _noteDebounce[lid];delete _notePending[lid];
  if(!STATE.user||!db)return;
  db.collection('fmaa-notes').doc(STATE.user.uid).collection('lessons').doc(lid)
    .set({text:p.text,updatedAtMs:p.at,updatedAt:firebase.firestore.FieldValue.serverTimestamp()})
    .catch(()=>{});
}
function flushAllLessonNotes(){Object.keys(_notePending).forEach(_flushLessonNote);}
function saveLessonNote(lid,val){
  const at=Date.now();
  try{localStorage.setItem('fmaa-note-'+lid,val);localStorage.setItem('fmaa-note-at-'+lid,String(at));}catch{}
  _notePending[lid]={text:val,at};
  clearTimeout(_noteDebounce[lid]);
  _noteDebounce[lid]=setTimeout(()=>_flushLessonNote(lid),600);
}
// Backgrounding, closing or navigating away must not drop a pending note.
try{
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushAllLessonNotes();});
  window.addEventListener('pagehide',flushAllLessonNotes);
  window.addEventListener('beforeunload',flushAllLessonNotes);
}catch{}
const _noteSynced={};
async function syncNoteFromCloud(lid){
  if(!STATE.user||!db)return;
  if(_noteSynced[lid])return;
  _noteSynced[lid]=true;
  try{
    const doc=await db.collection('fmaa-notes').doc(STATE.user.uid).collection('lessons').doc(lid).get();
    if(!doc.exists)return;
    const data=doc.data()||{};
    const cloud=data.text||'';
    const cloudAt=data.updatedAtMs||0;
    const localAt=loadLessonNoteAt(lid);
    const local=loadLessonNote(lid);
    // An unsaved edit is in flight, or the local copy is newer — keep the local
    // text and push it up instead of overwriting it with a stale cloud copy.
    if(_notePending[lid]||(local&&localAt>=cloudAt&&local!==cloud)){
      if(local!==cloud){_notePending[lid]={text:local,at:localAt||Date.now()};_flushLessonNote(lid);}
      return;
    }
    if(cloud===local)return;
    try{localStorage.setItem('fmaa-note-'+lid,cloud);localStorage.setItem('fmaa-note-at-'+lid,String(cloudAt||Date.now()));}catch{}
    const el=document.getElementById('lesson-notes-'+lid);
    if(el&&el.value!==cloud&&document.activeElement!==el)el.value=cloud;
  }catch{_noteSynced[lid]=false;}
}
function loadStreak(){try{const d=localStorage.getItem('fmaa-streak-v1');return d?JSON.parse(d):{count:0,lastDate:''};}catch{return{count:0,lastDate:''};}}
function saveStreak(s){try{localStorage.setItem('fmaa-streak-v1',JSON.stringify(s));}catch{}}
function updateStreak(){const today=new Date().toDateString();const s=loadStreak();if(s.lastDate===today)return;const yesterday=new Date(Date.now()-86400000).toDateString();const newCount=s.lastDate===yesterday?s.count+1:1;saveStreak({count:newCount,lastDate:today});}
let _studyTimerStart=null,_studyTimerScreen=null,_lastCloudSyncAt=0;
// dailyLog: {'YYYY-MM-DD': minutes} — trimmed to the last 14 days, used to
// compute a rolling "this week" total for the instructor dashboard.
function loadStudyTime(){try{const d=localStorage.getItem('fmaa-studytime-v1');return d?JSON.parse(d):{totalMinutes:0,todayDate:'',todayMinutes:0,dailyLog:{}};}catch{return{totalMinutes:0,todayDate:'',todayMinutes:0,dailyLog:{}};}}
function saveStudyTime(d){try{localStorage.setItem('fmaa-studytime-v1',JSON.stringify(d));}catch{}}
function startStudyTimer(screen){if(_studyTimerScreen===screen)return;endStudyTimer();_studyTimerStart=Date.now();_studyTimerScreen=screen;}
function _addStudyMinutes(elapsed){
  const st=loadStudyTime();const today=new Date().toDateString();const todayMin=st.todayDate===today?(st.todayMinutes||0):0;
  const dailyLog={...(st.dailyLog||{})};const dk=_todayKey();dailyLog[dk]=(dailyLog[dk]||0)+elapsed;
  const keys=Object.keys(dailyLog).sort();while(keys.length>14){delete dailyLog[keys.shift()];}
  const next={totalMinutes:(st.totalMinutes||0)+elapsed,todayDate:today,todayMinutes:todayMin+elapsed,dailyLog};
  saveStudyTime(next);
  return next;
}
function getWeekStudyMinutes(dailyLog){
  dailyLog=dailyLog||(loadStudyTime().dailyLog||{});
  let total=0;const d=new Date();
  for(let i=0;i<7;i++){const dt=new Date(d);dt.setDate(d.getDate()-i);const k=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');total+=dailyLog[k]||0;}
  return total;
}
// Pushes study-time + last-active fields onto the student's own Firestore doc
// (merge — no rules change needed, fmaa-students already allows self-write).
// Throttled to at most once per 90s so this can be called from a frequent
// interval without hammering Firestore.
async function syncStudyTimeToCloud(st){
  if(!STATE.user||!db)return;
  const now=Date.now();if(now-_lastCloudSyncAt<90000)return;_lastCloudSyncAt=now;
  const weekMinutes=getWeekStudyMinutes(st.dailyLog);
  try{
    await db.collection('fmaa-students').doc(STATE.user.uid).set({
      studyTotalMinutes:st.totalMinutes||0,
      studyTodayMinutes:st.todayDate===new Date().toDateString()?(st.todayMinutes||0):0,
      studyWeekMinutes:weekMinutes,
      studyStreak:getStudyStreak(),
      lastActiveAt:new Date().toISOString()
    },{merge:true});
  }catch(e){console.log('Study-time sync error',e);}
  // Also on the public leaderboard doc — same visibility level as the
  // existing lessons/accuracy fields there, powers "Most Active This Week".
  try{await db.collection('fmaa-leaderboard').doc(STATE.user.uid).set({weekMinutes},{merge:true});}catch(e){}
}
function endStudyTimer(){
  if(!_studyTimerStart)return;
  const elapsed=Math.round((Date.now()-_studyTimerStart)/60000);
  _studyTimerStart=null;_studyTimerScreen=null;
  if(elapsed<1)return;
  const next=_addStudyMinutes(elapsed);
  syncStudyTimeToCloud(next);
}
// Flushes partial time for a still-open study session without stopping the
// timer — called on an interval so long single-screen sessions (no navigation
// to trigger endStudyTimer) still reach the dashboard within a few minutes.
function flushStudyTime(){
  if(!_studyTimerStart)return;
  const elapsed=Math.round((Date.now()-_studyTimerStart)/60000);
  if(elapsed<1)return;
  _studyTimerStart=Date.now();
  const next=_addStudyMinutes(elapsed);
  syncStudyTimeToCloud(next);
}
setInterval(flushStudyTime,180000);
try{document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushStudyTime();});}catch{}
function fmtStudyTime(mins){if(!mins||mins<1)return'0 min';if(mins<60)return`${mins} min`;const h=Math.floor(mins/60),m=mins%60;return m>0?`${h}h ${m}m`:`${h}h`;}

// ─── PWA INSTALL ──────────────────────────────────────────────────────────────
function updateInstallBanner(){const b=document.getElementById('install-banner');if(!b)return;const isStandalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(isStandalone){b.classList.remove('show');return;}const dismissedAt=parseInt(localStorage.getItem('fmaa-install-dismissed-at')||'0');const dismissed=dismissedAt&&(Date.now()-dismissedAt<3*24*60*60*1000);if(!dismissed)b.classList.add('show');else b.classList.remove('show');}
function dismissInstallBanner(){localStorage.setItem('fmaa-install-dismissed-at',String(Date.now()));const b=document.getElementById('install-banner');if(b)b.classList.remove('show');}
let deferredInstallPrompt=window.__installPrompt||null;
window.__onInstallReady=()=>{deferredInstallPrompt=window.__installPrompt;updateInstallBanner();render();};
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;window.__installPrompt=null;const b=document.getElementById('install-banner');if(b)b.classList.remove('show');render();});
function openInstallModal(){const isSafari=/^((?!chrome|android).)*safari/i.test(navigator.userAgent);const isIOS=/ipad|iphone|ipod/i.test(navigator.userAgent);const overlay=document.getElementById('install-modal-overlay');if(!overlay)return;overlay.classList.add('show');if(isSafari||isIOS)switchInstallTab('ios');else switchInstallTab('android');}
function closeInstallModal(){const overlay=document.getElementById('install-modal-overlay');if(overlay)overlay.classList.remove('show');}
function switchInstallTab(os){document.getElementById('tab-android').classList.toggle('active',os==='android');document.getElementById('tab-ios').classList.toggle('active',os==='ios');document.getElementById('install-steps-android').style.display=os==='android'?'':'none';document.getElementById('install-steps-ios').style.display=os==='ios'?'':'none';}
function triggerInstall(){const prompt=deferredInstallPrompt||window.__installPrompt;if(prompt){closeInstallModal();prompt.prompt();prompt.userChoice.then(()=>{deferredInstallPrompt=null;window.__installPrompt=null;render();});}}
function installApp(){const prompt=deferredInstallPrompt||window.__installPrompt;if(prompt){prompt.prompt();prompt.userChoice.then(()=>{deferredInstallPrompt=null;window.__installPrompt=null;render();});return;}openInstallModal();}

// ─── MODAL & TOAST ────────────────────────────────────────────────────────────
let _modalResolve=null,_modalCanDismiss=true;
function showModal({icon,title,body,list,type='info',confirmText='OK',cancelText=null,dismissable=true}={}){
  return new Promise(resolve=>{
    _modalResolve=resolve;_modalCanDismiss=dismissable;
    const colorMap={danger:{bg:'#E24B4A',hover:'#c73b3a',light:'#FCEBEB',defaultIcon:'🗑️'},warning:{bg:'#EF9F27',hover:'#d08820',light:'#FAEEDA',defaultIcon:'⚠️'},success:{bg:'#1E8449',hover:'#186A3B',light:'#D5F5E3',defaultIcon:'✅'},info:{bg:'#1A5276',hover:'#154360',light:'#D6EAF8',defaultIcon:'ℹ️'}};
    const c=colorMap[type]||colorMap.info;
    const iconEl=document.getElementById('modal-icon');iconEl.textContent=icon!==undefined?icon:c.defaultIcon;iconEl.style.display=(icon===''&&!c.defaultIcon)?'none':'block';
    document.getElementById('modal-title').textContent=title||'';
    document.getElementById('modal-body').textContent=body||'';document.getElementById('modal-body').style.display=body?'block':'none';
    const listEl=document.getElementById('modal-list');
    if(list&&list.length){listEl.style.display='block';listEl.innerHTML=list.map(item=>`<div style="display:flex;gap:7px;align-items:flex-start"><span style="color:${c.bg};flex-shrink:0;margin-top:1px">•</span><span>${esc(item)}</span></div>`).join('');}else{listEl.style.display='none';}
    const btns=document.getElementById('modal-btns');
    const confirmBtn=`<button onclick="_modalResolve(true);closeModal()" style="flex:1;padding:12px 8px;border-radius:10px;border:none;background:${c.bg};color:#fff;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit">${esc(confirmText)}</button>`;
    const cancelBtn=`<button onclick="_modalResolve(false);closeModal()" style="flex:1;padding:12px 8px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;cursor:pointer;font-size:14px;font-weight:500;font-family:inherit;color:#444">${esc(cancelText)}</button>`;
    btns.innerHTML=cancelText?cancelBtn+confirmBtn:confirmBtn;
    document.getElementById('modal-overlay').style.display='flex';
  });
}
function closeModal(){const overlay=document.getElementById('modal-overlay');if(overlay)overlay.style.display='none';_modalResolve=null;}
function showToast(message,type='info',duration=3600){
  const container=document.getElementById('toast-container');if(!container)return;
  const styles={success:{bg:'#D5F5E3',border:'#1E8449',text:'#186A3B',icon:'✓'},error:{bg:'#FCEBEB',border:'#E24B4A',text:'#791F1F',icon:'✕'},warning:{bg:'#FAEEDA',border:'#EF9F27',text:'#633806',icon:'⚠'},info:{bg:'#D6EAF8',border:'#1A5276',text:'#154360',icon:'i'}};
  const s=styles[type]||styles.info;
  const toast=document.createElement('div');toast.className='toast-item';
  toast.style.cssText=`background:${s.bg};border:.5px solid ${s.border};border-left:3px solid ${s.border};border-radius:10px;padding:11px 16px;font-size:13px;color:${s.text};line-height:1.5;pointer-events:auto;display:flex;gap:10px;align-items:flex-start;box-shadow:0 4px 20px rgba(0,0,0,.1);max-width:380px;width:100%`;
  toast.innerHTML=`<span style="font-size:14px;font-weight:700;flex-shrink:0;width:16px;text-align:center">${s.icon}</span><span style="flex:1">${esc(message)}</span><span onclick="this.parentElement.remove()" style="flex-shrink:0;cursor:pointer;opacity:.5;font-size:16px;line-height:1;padding-left:4px">×</span>`;
  container.appendChild(toast);
  setTimeout(()=>{toast.classList.add('removing');setTimeout(()=>toast.remove(),250);},duration);
}

// ─── GLOBAL STATE ─────────────────────────────────────────────────────────────
const STATE={tab:'loading',searchQ:'',leaderboardData:[],leaderboardLoaded:false,dictQ:'',dictData:[],dictLoaded:false,quizMode:{active:false,sectionId:null,idx:0,questions:[],answers:[],selected:null},user:null,authScreen:'login',authError:'',authLoading:false,communityFilter:'all',questionDetail:null,showAskForm:false,communityQuestions:[],communityLastDoc:null,communityHasMore:false,communityLoading:false,communityLoaded:false,questionReplies:[],draftTitle:'',draftBody:'',draftSection:'General',draftReply:'',trackerOpenSects:[],sectId:null,lessonId:null,quizState:null,showProfileWarning:false,progress:{done:[],lessonScores:{},mcqTotal:0,mcqRight:0},showReset:false,mockExam:{status:'idle',mcqQ:[],mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:7200,mcqInterval:null,results:null,navOpen:false},examHistory:[],examHistoryLoaded:false,examHistoryLoading:false,examHistoryReview:null,dashTab:'students',dashStudents:[],dashLoaded:false,dashLoading:false,dashSearchQ:'',dashError:false,dashGroupFilter:'',dashProgressGroupFilter:'',dashLbGroupFilter:'',dashActivityGroupFilter:'',dashActivitySort:'lastActive',dashPlanDraft:{groupCode:'',weekLabel:'',units:[],note:''},dashExamDraft:{groupCode:'',title:'',durationMins:60,questionCount:20,sectionId:null,units:[]},customExamDraft:{units:[],questionCount:20,durationMins:30},dashPlans:[],dashExams:[],dashExamResults:[],dashExamProgress:[],dashResultsGroupFilter:'',dashResultsCollapsed:{},dashResultsTimeOpen:{},dashExamReview:null,dashLectures:[],dashAttendance:[],dashLectureFeedback:[],dashLectureDraft:{title:'',groupCode:''},dashGroups:[],dashGroupsLoaded:false,dashAttendanceGroupFilter:'',groupExam:null,groupExamLoaded:false,groupPlan:null,groupPlanLoaded:false,activeLecture:null,activeLectureLoaded:false,lectureCheckedIn:false,activeFeedback:null,activeFeedbackLoaded:false,lectureFeedbackDone:false,notesList:[],notesLoaded:false,flashcards:[],flashcardsIdx:0,flashcardsFlipped:false,flashcardsFilter:'all',flashcardsMode:'study',dashTeachingLog:[],dashTeachingLogLoaded:false,dashTeachingDraft:{groupCode:'',lectureId:'',date:'',unitIds:[],notes:''},qotdState:{dateKey:'',question:null,selected:null,answered:false,taughtUnitCount:0},dailyGoalMinutes:30,fontSize:'md',
// New batch: announcements, pending group approval, offline status, lesson search, quiz flagging, quiz history, instructor notes, exam analytics
announcements:[],announcementsLoaded:false,dashPendingRequests:[],dashRequestsLoaded:false,dashRequestReasons:{},lessonSearchQ:'',isOffline:false,dashAnnounceDraft:{groupCode:'',title:'',body:''},dashAnnouncements:[],dashAnnouncementsLoaded:false,dashInstructorNotes:{},dashExamAnalytics:null,dashCommunityUnread:0,dashCommunityLastSeen:null};

// ─── PREFERENCES BOOTSTRAP ───────────────────────────────────────────────
STATE.fontSize=(function(){try{return localStorage.getItem('fmaa-fontsize-v1')||'md';}catch{return 'md';}})();
STATE.navCollapsed=(function(){try{return localStorage.getItem('fmaa-nav-collapsed-v1')==='1';}catch{return false;}})();
STATE.dailyGoalMinutes=(function(){try{const v=parseInt(localStorage.getItem('fmaa-goal-v1'));return v>0?v:30;}catch{return 30;}})();

