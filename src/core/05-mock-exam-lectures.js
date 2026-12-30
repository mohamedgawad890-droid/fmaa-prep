// ─── RENDER DASHBOARD: ACTUAL TEACHING ───────────────────────────────────
function renderDashActualTeaching(){
  const entries=STATE.dashTeachingLog||[];
  const d=STATE.dashTeachingDraft;
  const gf=(STATE.dashGroups||[]).map(g=>g.code);
  const allLessons=[];S.forEach(sec=>sec.lessons.forEach(l=>allLessons.push({sec,lesson:l})));
  const lessonPicker=S.map(sec=>{const items=sec.lessons.map(l=>{const on=d.unitIds.includes(l.id);return `<button onclick="toggleTeachingUnit('${l.id}')" style="padding:5px 9px;border-radius:8px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${on?sec.text:'#d0d0d0'};background:${on?sec.bg:'#f5f5f0'};color:${on?sec.strong:'#555'};font-weight:${on?'600':'400'};margin:2px">${l.id}. ${esc(l.title.slice(0,42))}${l.title.length>42?'…':''}</button>`;}).join('');return `<div style="margin-bottom:10px"><div style="font-size:11px;font-weight:600;color:${sec.strong};margin-bottom:6px">${sec.emoji} Section ${sec.id}</div><div>${items}</div></div>`;}).join('');
  const rows=entries.length===0
    ?'<div style="text-align:center;padding:30px 14px;color:#aaa;font-size:13px">No teaching entries yet. Log your first lecture below.</div>'
    :entries.map(e=>{const dt=e.date?new Date(e.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';const titles=(e.unitIds||[]).map(uid=>{const found=allLessons.find(x=>x.lesson.id===uid);return found?`${uid}. ${found.lesson.title}`:uid;});return `<div class="teach-entry"><div class="teach-badges"><span class="teach-badge" style="background:#F4ECF7;color:#6C3483">${esc(e.groupCode)}</span><span class="teach-badge" style="background:#D6EAF8;color:#154360">${esc(e.lectureTitle||('Lecture '+(e.lectureNumber||'—')))}</span><span class="teach-badge" style="background:#f5f5f0;color:#555">${dt}</span></div><div style="font-size:11px;color:#888;margin-bottom:8px">${titles.length} unit${titles.length===1?'':'s'} taught</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">${titles.map(t=>`<span style="font-size:10px;background:#EBF5FB;color:#154360;padding:2px 7px;border-radius:8px">${esc(t)}</span>`).join('')}</div>${e.notes?`<div style="font-size:12px;color:#444;background:#fafaf8;border-radius:8px;padding:8px 10px;margin-bottom:8px;line-height:1.5">${esc(e.notes)}</div>`:''}<button onclick="deleteTeachingEntry('${e.id}')" style="padding:5px 10px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit">🗑️ Delete</button></div>`;}).join('');
  return `<div style="padding:14px">
    <div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">➕ Log a Lecture</div>
    <div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:16px">
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:10px">
        <div><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Group *</label><select onchange="STATE.dashTeachingDraft.groupCode=this.value;STATE.dashTeachingDraft.lectureId='';render()" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;background:#fff;color:#1a1a1a;box-sizing:border-box"><option value="">Select...</option>${gf.map(g=>`<option value="${esc(g)}" ${d.groupCode===g?'selected':''}>${esc(g)}</option>`).join('')}</select></div>
        <div><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Lecture *</label>${(()=>{const _ss="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;background:#fff;color:#1a1a1a;box-sizing:border-box";if(!d.groupCode)return `<select disabled style="${_ss};opacity:.55"><option>Select a group first</option></select>`;const _lecs=(STATE.dashLectures||[]).filter(l=>l.groupCode===d.groupCode);if(!_lecs.length)return `<select disabled style="${_ss};opacity:.55"><option>No lectures — create one on the Lectures tab</option></select>`;return `<select onchange="STATE.dashTeachingDraft.lectureId=this.value" style="${_ss}"><option value="">Select lecture...</option>${_lecs.map(l=>`<option value="${esc(l.id)}" ${d.lectureId===l.id?'selected':''}>${esc(l.title)}</option>`).join('')}</select>`;})()}</div>
        <div><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Date *</label><input type="date" value="${esc(d.date||'')}" oninput="STATE.dashTeachingDraft.date=this.value" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;box-sizing:border-box"></div>
      </div>
      <div style="margin-bottom:10px"><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Units taught * (${d.unitIds.length} selected)</label><div style="border:.5px solid #e0e0d8;border-radius:8px;padding:10px;max-height:280px;overflow-y:auto;background:#fafaf8">${lessonPicker}</div></div>
      <div style="margin-bottom:10px"><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Notes (optional)</label><textarea oninput="STATE.dashTeachingDraft.notes=this.value" placeholder="What did you cover in this lecture? Any highlights or student questions?" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;box-sizing:border-box;resize:vertical;min-height:60px">${esc(d.notes||'')}</textarea></div>
      <button onclick="saveTeachingEntry()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit">💾 Save Entry</button>
    </div>
    <div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">RECENT ENTRIES (${entries.length})</div>
    ${rows}
  </div>`;
}

// ─── DICTIONARY ───────────────────────────────────────────────────────────────
async function ensureDictionary(){
  if(STATE.dictLoaded||STATE._dictLoading)return;
  STATE._dictLoading=true;
  try{
    const res=await fetch('./dictionary.json');
    if(!res.ok)throw new Error('HTTP '+res.status);
    const data=await res.json();
    STATE.dictData=(Array.isArray(data)?data:[]).slice().sort((a,b)=>String(a.en).localeCompare(String(b.en)));
  }catch(e){console.error('Dictionary load failed',e);STATE.dictData=FMAA_DICT.slice();}
  STATE.dictLoaded=true;STATE._dictLoading=false;
  if(STATE.tab==='dictionary')render();
}
function dictNormEn(s){return String(s||'').toLowerCase().trim();}
function dictNormAr(s){return String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[\u0622\u0623\u0625]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').trim();}
function dictFilter(data,q){q=String(q||'').trim();if(!q)return data;const qEn=dictNormEn(q),qAr=dictNormAr(q);return data.filter(e=>{const en=[e.en,e.abbr,e.enDef,e.cat].filter(Boolean).map(dictNormEn).join(' ');const ar=[e.ar,e.arDef].filter(Boolean).map(dictNormAr).join(' ');return (qEn&&en.includes(qEn))||(qAr&&ar.includes(qAr));});}
function dictCardHTML(e){return `<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:13px 14px;margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div style="font-size:15px;font-weight:600;color:#154360;line-height:1.35">${esc(e.en)}${e.abbr?` <span style="font-size:10px;font-weight:600;color:#1A5276;background:#D6EAF8;padding:1px 6px;border-radius:6px;vertical-align:middle">${esc(e.abbr)}</span>`:''}</div><div dir="rtl" style="font-size:15px;font-weight:600;color:#1A5276;text-align:right;line-height:1.5;flex-shrink:0">${esc(e.ar)}</div></div>${e.cat?`<div style="font-size:10px;color:#888;margin-top:4px">${esc(e.cat)}</div>`:''}${e.enDef?`<div style="font-size:13px;color:#444;line-height:1.6;margin-top:8px">${esc(e.enDef)}</div>`:''}${e.arDef?`<div dir="rtl" style="font-size:13.5px;color:#444;line-height:1.8;margin-top:8px;text-align:right">${esc(e.arDef)}</div>`:''}</div>`;}
function updateDictResults(){STATE.dictQ=document.getElementById('dict-input')?.value||'';const container=document.getElementById('dict-results');if(!container)return;const all=STATE.dictData||[];const q=STATE.dictQ.trim();const results=dictFilter(all,q);if(!STATE.dictLoaded){container.innerHTML='<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">\u{1F4D6}</div><div style="font-size:14px">Loading dictionary\u2026</div></div>';}else if(results.length===0){container.innerHTML=`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">\u{1F615}</div><div style="font-size:14px">No terms found for "<b>${esc(STATE.dictQ)}</b>"</div><div style="font-size:13px;margin-top:4px" dir="rtl">\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C</div></div>`;}else{const count=q?`${results.length} term${results.length>1?'s':''} for "<b>${esc(STATE.dictQ)}</b>"`:`${results.length} terms`;container.innerHTML=`<div style="font-size:12px;color:#888;margin-bottom:10px">${count}</div>`+results.map(dictCardHTML).join('');}const clearBtn=document.getElementById('dict-clear');if(clearBtn)clearBtn.style.display=q.length>=1?'block':'none';}
function renderDictionary(){const q=(STATE.dictQ||'').trim();const initial=!STATE.dictLoaded?'<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">\u{1F4D6}</div><div style="font-size:14px">Loading dictionary\u2026</div></div>':(()=>{const r=dictFilter(STATE.dictData||[],q);return `<div style="font-size:12px;color:#888;margin-bottom:10px">${r.length} terms</div>`+r.map(dictCardHTML).join('');})();return `${renderSubNav(SUB_REFERENCE,'dictionary')}<div class="sh"><h2>Dictionary</h2><p>Accounting &amp; finance terms \u00B7 English / \u0627\u0644\u0639\u0631\u0628\u064A\u0629</p></div>
  <div class="scroll-area pad" style="padding-top:12px">
    <div style="position:relative;margin-bottom:14px">
      <input id="dict-input" type="text" placeholder="Search a term\u2026  \u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0635\u0637\u0644\u062D" value="${esc(STATE.dictQ||'')}" oninput="STATE.dictQ=this.value;updateDictResults()" style="width:100%;padding:12px 14px 12px 40px;border-radius:10px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;box-sizing:border-box">
      <span style="position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:16px;pointer-events:none">\u{1F50D}</span>
      <span id="dict-clear" onclick="document.getElementById('dict-input').value='';STATE.dictQ='';updateDictResults()" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px;cursor:pointer;color:#aaa;line-height:1;display:${q.length>=1?'block':'none'}">\u00D7</span>
    </div>
    <div id="dict-results" style="min-height:200px">${initial}</div>
    <div style="height:20px"></div>
  </div>`;}

// ════════════════════════════════════════════════════════════════
// MOCK EXAM SIMULATOR — FMAA: 80 MCQs / 2 hours, MCQ-only
// Scaled score 0–300, pass = 200 (approximation; real exam uses statistical equating)
// ════════════════════════════════════════════════════════════════
const MOCK_TARGET=80, MOCK_SECONDS=7200, MOCK_PASS=200, MOCK_SCALE=300;
// Custom/group exams (instructor-created, any question count) score on their OWN
// question count instead of the fixed 80/300 FMAA scale, and pass at a % threshold.
const GROUP_EXAM_PASS_PCT=70;
// Shared color helper so FMAA-scaled results (/300, pass=200) and group-exam
// results (raw score, pass=70%) use consistent, correct coloring everywhere.
function examScoreColor(r){
  if(r&&r.isGroupExam){
    if(r.pass)return{col:'#1E8449',bg:'#D5F5E3'};
    if((r.rawPct||0)>=GROUP_EXAM_PASS_PCT-15)return{col:'#EF9F27',bg:'#FAEEDA'};
    return{col:'#E24B4A',bg:'#FCEBEB'};
  }
  if(r&&r.pass)return{col:'#1E8449',bg:'#D5F5E3'};
  if((r&&r.scaled||0)>=170)return{col:'#EF9F27',bg:'#FAEEDA'};
  return{col:'#E24B4A',bg:'#FCEBEB'};
}
// ─── EXAM / TEST HISTORY (persistent review after closing the app) ─────────
async function loadExamHistory(){
  if(STATE.examHistoryLoading)return;STATE.examHistoryLoading=true;
  try{
    if(!STATE.user||!db){STATE.examHistory=loadMockResults();STATE.examHistoryLoaded=true;STATE.examHistoryLoading=false;if(STATE.tab==='exam-history')render();return;}
    const snap=await db.collection('fmaa-mock-history').doc(STATE.user.uid).collection('attempts').get();
    const attempts=snap.docs.map(d=>({id:d.id,...d.data()}));
    attempts.sort((a,b)=>(b.dateTs||0)-(a.dateTs||0));
    STATE.examHistory=attempts;STATE.examHistoryLoaded=true;
  }catch(e){console.warn('loadExamHistory error:',e);STATE.examHistory=loadMockResults();STATE.examHistoryLoaded=true;}
  STATE.examHistoryLoading=false;
  if(STATE.tab==='exam-history')render();
}
function openExamHistoryAttempt(idx){
  const a=(STATE.examHistory||[])[idx];if(!a||!a.questions)return;
  STATE.examHistoryReview=a;render();
}
// Opens a review for an attempt clicked from the Mock Exam intro page's
// "Your Attempt History" list, reusing the same review screen/renderer as
// the full "My Exam & Test History" tab so reviews look consistent everywhere.
function openMockHistoryAttempt(i){
  const record=(STATE._mockIntroHistoryCache||[])[i];
  if(!record||!record.questions){showToast('No question details saved for this attempt.','info');return;}
  STATE.examHistoryReview=record;
  navTo('exam-history');
}
function renderExamHistory(){
  if(!STATE.examHistoryLoaded){setTimeout(loadExamHistory,0);return`<div class="bh"><button class="bh-back" onclick="navTo('progress')">‹</button><div style="font-size:14px;font-weight:500">My Exam History</div></div><div style="text-align:center;padding:60px 20px;color:#aaa"><div style="font-size:28px;margin-bottom:10px">⏳</div><div style="font-size:13px">Loading your past attempts…</div></div>`;}
  if(STATE.examHistoryReview){
    const a=STATE.examHistoryReview;
    const answersForReview=(a.answers||[]).map(x=>({selected:x.selected,correct:x.correct}));
    const questionsWithTime=(a.questions||[]).map((q,i)=>({...q,_timeTaken:(a.answers||[])[i]?.timeMs||null}));
    return`<div class="bh"><button class="bh-back" onclick="STATE.examHistoryReview=null;render()">‹</button><div style="font-size:14px;font-weight:500;flex:1">Back to History</div><button onclick="retakeCurrentReview()" title="Retake this exam" style="padding:7px 12px;border-radius:8px;border:none;background:#1A5276;color:#fff;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0;white-space:nowrap">\uD83D\uDD04 Retake</button></div>
    <div style="display:flex;flex-direction:column;flex:1;overflow:hidden">${renderQuestionReview(questionsWithTime,answersForReview,a.title||'Exam')}</div>`;
  }
  const list=STATE.examHistory||[];
  const rows=list.length===0
    ?`<div style="text-align:center;padding:50px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">📭</div><div style="font-size:14px;font-weight:500;color:#555">No exam attempts yet</div><div style="font-size:12px;color:#888;margin-top:4px">Take a Mock Exam or a group test to see it here.</div></div>`
    :list.map((a,i)=>{
      const{col,bg}=examScoreColor(a);
      const hasReview=!!(a.questions&&a.questions.length);
      const avgStr=a.avgTimeMs?fmtTime(a.avgTimeMs):null;
      return`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:12px">
          <div onclick="${hasReview?`openExamHistoryAttempt(${i})`:''}" style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;${hasReview?'cursor:pointer':''}">
          <div style="width:52px;height:48px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:${col};flex-shrink:0">${a.scaled!=null?a.scaled:Math.round((a.correct/a.total)*100)+'%'}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;font-weight:600;color:#1a1a1a">${esc(a.title||(a.isGroupExam?'Group Exam':'Mock Exam'))}</div>
            <div style="font-size:11px;color:#888;margin-top:2px">${a.correct}/${a.total} correct · ${a.date||''}${avgStr?` · ~${avgStr}/question`:''}</div>
          </div>
          ${hasReview?`<span style="font-size:18px;color:#bbb;flex-shrink:0">›</span>`:`<span style="font-size:10px;color:#aaa;flex-shrink:0">No detail saved</span>`}
          </div>
          <button onclick="retakeAttemptFromHistory(${i})" title="Retake this exam" style="padding:7px 10px;border-radius:8px;border:.5px solid #1A527640;background:#EBF5FB;color:#154360;font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0;white-space:nowrap">\uD83D\uDD04 Retake</button>
        </div>
      </div>`;
    }).join('');
  return`<div class="bh"><button class="bh-back" onclick="navTo('progress')">‹</button><div style="font-size:14px;font-weight:500">My Exam History</div></div>
  <div class="scroll-area pad" style="padding-top:14px">${rows}<div style="height:20px"></div></div>`;
}
function loadMockResults(){try{const d=localStorage.getItem('fmaa-mock-v1');return d?JSON.parse(d):[];}catch{return[];}}
function saveMockResult(result){try{const history=loadMockResults();history.unshift(result);localStorage.setItem('fmaa-mock-v1',JSON.stringify(history.slice(0,5)));}catch{}if(STATE.user&&db){const entry={...result,uid:STATE.user.uid,savedAt:new Date().toISOString()};db.collection('fmaa-mock-history').doc(STATE.user.uid).collection('attempts').add(entry).catch(()=>{});}}
function mockShuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function mockFmtTime(s){const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),ss=s%60;if(h>0)return`${h}:${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;return`${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;}
function mockClearTimers(){if(STATE.mockExam.mcqInterval){clearInterval(STATE.mockExam.mcqInterval);STATE.mockExam.mcqInterval=null;}}
function mockSelectMCQ(){const totalW=S.reduce((a,s)=>a+(s.weight||0),0)||1;const qs=[];S.forEach(sec=>{let pool=[];sec.lessons.forEach(l=>{if(l.quizzes&&l.quizzes.length)l.quizzes.forEach(q=>{if(isValidQuestion(q))pool.push({...q,sid:sec.id,stitle:sec.title,sbar:sec.bar,sweight:sec.weight});});});pool=mockShuffle(pool);const take=Math.round((sec.weight/totalW)*MOCK_TARGET);qs.push(...pool.slice(0,take));});return mockShuffle(qs).slice(0,MOCK_TARGET).map(shuffleQuestionOptions);}
async function startMockExam(){
  STATE.mockExam.status='loading';render();
  try{
    for(const sec of S)await ensureQuizzes(sec.id);
    const mcqQ=mockSelectMCQ();
    if(mcqQ.length===0){showToast('No quiz questions are loaded yet for the mock exam. Check back once the question banks are added.','info');STATE.mockExam.status='idle';render();return;}
    if(mcqQ.length<MOCK_TARGET){const ok=await showModal({icon:'⚠️',title:`Only ${mcqQ.length} Questions Available`,body:`The target is ${MOCK_TARGET} questions but only ${mcqQ.length} are loaded right now. The exam will run with ${mcqQ.length} questions and the scaled score will be calculated out of ${MOCK_TARGET} (missing questions count as wrong).`,type:'warning',confirmText:'Start Anyway',cancelText:'Cancel'});if(!ok){STATE.mockExam.status='idle';render();return;}}
    STATE.mockExam={status:'mcq',mcqQ,mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:MOCK_SECONDS,mcqInterval:null,results:null,navOpen:false,deadlineTs:nowServer()+MOCK_SECONDS*1000,mcqQuestionTimes:[],mcqQTimerStart:nowServer()};render();
    mockStartTimer();
  }catch(e){
    console.error('startMockExam failed:',e);
    showToast('Something went wrong loading the mock exam. Please try again.','error');
    STATE.mockExam.status='idle';render();
  }
}
// Shared countdown ticker for both practice Mock Exam and Group Exams.
// Honors a hard wall-clock deadline (STATE.mockExam.deadlineTs) if one is set,
// so a group exam always cuts off at its scheduled end time regardless of the
// per-student duration countdown.
function mockStartTimer(){
  STATE.mockExam.mcqInterval=setInterval(()=>{
    if(STATE.tab!=='mock-exam'){mockClearTimers();return;}
    // Recompute remaining time from the wall-clock deadline every tick, rather than a plain
    // decrement. A plain "mcqTime--" only ever subtracts 1 second per tick, so if the browser
    // throttles setInterval while the tab is backgrounded (phone locked, app switched), the
    // countdown falls behind real elapsed time and the exam can run well past its duration
    // before mcqTime finally reaches 0. Deriving mcqTime from Date.now() vs a fixed deadline
    // is self-correcting: whenever the tick does fire — even late — it reflects true elapsed time.
    const deadlineTs=STATE.mockExam.deadlineTs;
    if(deadlineTs&&!isNaN(deadlineTs)){
      STATE.mockExam.mcqTime=Math.max(0,Math.round((deadlineTs-nowServer())/1000));
    } else {
      STATE.mockExam.mcqTime--;
    }
    const pastDeadline=deadlineTs&&!isNaN(deadlineTs)&&nowServer()>=deadlineTs;
    const tel=document.getElementById('mock-timer');
    if(tel){tel.textContent=mockFmtTime(Math.max(0,STATE.mockExam.mcqTime));tel.style.color=STATE.mockExam.mcqTime<300?'#E24B4A':'#1a1a1a';}
    mockUpdateNav();
    if(STATE.mockExam.mcqTime<=0||pastDeadline){
      clearInterval(STATE.mockExam.mcqInterval);STATE.mockExam.mcqInterval=null;
      mockSubmitMCQ(true);
    }
  },1000);
}
function mockBankCurrentQTime(){
  const me=STATE.mockExam;if(!me||!me.mcqQTimerStart)return;
  const qt=me.mcqQuestionTimes?me.mcqQuestionTimes.slice():[];
  qt[me.mcqCurr]=(qt[me.mcqCurr]||0)+(Date.now()-me.mcqQTimerStart);
  me.mcqQuestionTimes=qt;me.mcqQTimerStart=Date.now();
}
function mockAnswerQ(idx,opt){if(STATE.mockExam.mcqA[idx]===opt){delete STATE.mockExam.mcqA[idx];}else STATE.mockExam.mcqA[idx]=opt;renderMockMCQContent();}
function mockFlagQ(idx){const fi=STATE.mockExam.mcqFlagged.indexOf(idx);if(fi>=0)STATE.mockExam.mcqFlagged.splice(fi,1);else STATE.mockExam.mcqFlagged.push(idx);const btn=document.getElementById('mock-flag-btn');if(btn)btn.textContent=STATE.mockExam.mcqFlagged.includes(idx)?'\uD83D\uDEA9 Flagged':'\u2691 Flag';mockUpdateNav();}
function mockGoToQ(idx){mockBankCurrentQTime();STATE.mockExam.mcqCurr=idx;STATE.mockExam.navOpen=false;renderMockMCQContent();}
function mockNavToggle(){STATE.mockExam.navOpen=!STATE.mockExam.navOpen;renderMockMCQContent();}
function mockUpdateNav(){
  const strip=document.getElementById('mock-nav-strip');if(!strip)return;
  const{mcqQ,mcqA,mcqFlagged,mcqCurr}=STATE.mockExam;
  strip.innerHTML=mcqQ.map((_,i)=>{
    const ans=mcqA[i]!==undefined,flag=mcqFlagged.includes(i),cur=i===mcqCurr;
    let bg='#f0f0eb',bd='.5px solid #ddd',tc='#999';
    if(ans){bg='#D6EAF8';bd='1px solid #1A5276';tc='#154360';}
    if(flag){bg='#FEF5E7';bd='1px solid #EF9F27';tc='#B9770E';}
    const ring=cur?'box-shadow:0 0 0 2px #154360;':'';
    return`<button onclick="mockGoToQ(${i})" style="flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:${bd};background:${bg};color:${tc};font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;${ring}">${i+1}</button>`;
  }).join('');
  const answered=Object.keys(mcqA).length;
  const qcount=document.getElementById('mock-qcount');if(qcount)qcount.textContent=`Question ${mcqCurr+1} of ${mcqQ.length} \u00B7 ${answered} answered \u00B7 ${mcqFlagged.length} flagged`;
  const progbar=document.getElementById('mock-progbar');if(progbar)progbar.style.width=Math.round(answered/mcqQ.length*100)+'%';
}
function renderMockMCQContent(){const cont=document.getElementById('mock-mcq-content');if(!cont)return;const{mcqQ,mcqA,mcqFlagged,mcqCurr}=STATE.mockExam;const q=mcqQ[mcqCurr];if(!q)return;const flagged=mcqFlagged.includes(mcqCurr);const answered=mcqA[mcqCurr];const labels=['A','B','C','D'];const last=mcqQ.length-1;cont.innerHTML=`
  <div style="flex:1;overflow-y:auto;padding:16px">
    <div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:12px"><button id="mock-flag-btn" onclick="mockFlagQ(${mcqCurr})" style="cursor:pointer;font-size:13px;font-weight:600;color:${flagged?'#EF9F27':'#888'};font-family:inherit;padding:4px 8px;border-radius:8px;background:#fff;border:.5px solid ${flagged?'#EF9F27':'#d0d0d8'}">${flagged?'\uD83D\uDEA9 Flagged':'\u2691 Flag'}</button></div>
    ${dataTableHTML(q)}
    <div style="font-size:15px;font-weight:500;color:#1a1a1a;line-height:1.6;margin-bottom:18px;white-space:pre-wrap">${esc(q.q)}</div>
    <div style="display:flex;flex-direction:column;gap:9px" id="mock-opts">${q.o.map((opt,i)=>{const sel=answered===i;return`<div class="mock-opt" onclick="mockAnswerQ(${mcqCurr},${i})" style="padding:12px 14px;border-radius:10px;border:.5px solid ${sel?'#1A5276':'#d0d0d8'};background:${sel?'#D6EAF8':'#fafaf8'};cursor:pointer;display:flex;gap:12px;align-items:flex-start;transition:all .15s"><span style="width:22px;height:22px;border-radius:50%;background:${sel?'#1A5276':'#e0e0d8'};color:${sel?'#fff':'#555'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${labels[i]}</span><span style="font-size:14px;color:${sel?'#154360':'#333'};font-weight:${sel?'500':'400'};line-height:1.45">${esc(opt)}</span></div>`;}).join('')}</div>
  </div>
  <div style="padding:12px 16px;border-top:.5px solid #e0e0d8;background:#fff;flex-shrink:0;display:flex;gap:10px;align-items:center">
    <button onclick="mockGoToQ(${Math.max(0,mcqCurr-1)})" ${mcqCurr===0?'disabled':''} style="padding:10px 16px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;cursor:pointer;font-size:14px;font-family:inherit;opacity:${mcqCurr===0?'.4':'1'}">\u2190 Prev</button>
    <div style="flex:1;text-align:center;font-size:12px;color:#888">Tap a number above to jump to any question</div>
    ${mcqCurr<last?`<button onclick="mockGoToQ(${mcqCurr+1})" style="padding:10px 16px;border-radius:10px;border:none;background:#1A5276;color:#fff;cursor:pointer;font-size:14px;font-family:inherit;font-weight:500">Next \u2192</button>`:`<button onclick="mockConfirmSubmitMCQ()" style="padding:10px 16px;border-radius:10px;border:none;background:#1E8449;color:#fff;cursor:pointer;font-size:14px;font-family:inherit;font-weight:600">Submit \u2713</button>`}
  </div>`;mockUpdateNav();}
async function mockConfirmSubmitMCQ(){const total=STATE.mockExam.mcqQ.length;const answered=Object.keys(STATE.mockExam.mcqA).length;const unanswered=total-answered;const ok=await showModal({icon:unanswered>0?'\u26A0\uFE0F':'\uD83D\uDCCB',title:unanswered>0?`${unanswered} Question${unanswered>1?'s':''} Unanswered`:'Submit Exam?',body:unanswered>0?`You have ${unanswered} unanswered question${unanswered>1?'s':''}. You can still submit \u2014 unanswered questions count as wrong.`:'Submit all answers and see your results?',type:unanswered>0?'warning':'info',confirmText:'Submit',cancelText:'Go Back'});if(ok)mockSubmitMCQ(false);}
function mockSubmitMCQ(autoSubmit){
  mockBankCurrentQTime(); // bank whatever time was still running on the current question
  mockClearTimers();
  const{mcqQ,mcqA}=STATE.mockExam;const questionTimes=STATE.mockExam.mcqQuestionTimes||[];
  let correct=0;const secScores={};const mockWrong=[];
  mcqQ.forEach((q,i)=>{if(!secScores[q.sid])secScores[q.sid]={correct:0,total:0,title:q.stitle,bar:q.sbar};secScores[q.sid].total++;if(mcqA[i]===q.a){correct++;secScores[q.sid].correct++;}else{mockWrong.push({q:q.q,o:q.o,a:q.a,e:q.e,wrongWhy:q.wrongWhy,data:q.data,sid:q.sid,stitle:q.stitle,sbar:q.sbar,_fromMock:true,_userAns:mcqA[i]!==undefined?mcqA[i]:null});}});
  // Save mock wrong answers to localStorage for Wrong Answers review
  try{const existing=JSON.parse(localStorage.getItem('fmaa-mock-wrong-v1')||'[]');const merged=[...mockWrong,...existing].slice(0,100);localStorage.setItem('fmaa-mock-wrong-v1',JSON.stringify(merged));}catch(e){}
  const attempted=mcqQ.length;const isGroup=!!STATE.mockExam.isGroupExam;
  // Group/custom exams score against their OWN question count and a % pass mark.
  // The full FMAA Mock Exam keeps the original fixed 80-question / 0-300 scale.
  const scoreDenom=isGroup?attempted:MOCK_TARGET;
  const scaleMax=isGroup?attempted:MOCK_SCALE;
  const rawPct=scoreDenom?Math.round(correct/scoreDenom*100):0;
  const scaled=isGroup?correct:Math.min(MOCK_SCALE,Math.round(correct/scoreDenom*MOCK_SCALE));
  const pass=isGroup?(rawPct>=GROUP_EXAM_PASS_PCT):(scaled>=MOCK_PASS);
  const totalTimeMs=questionTimes.reduce((a,b)=>a+(b||0),0);
  const avgTimeMs=attempted>0?Math.round(totalTimeMs/attempted):0;
  STATE.mockExam.results={correct,total:attempted,scoreDenom,scaleMax,rawPct,scaled,pass,secScores,isGroupExam:isGroup,totalTimeMs,avgTimeMs};
  STATE.mockExam.status='results';
  // Compact question snapshot (just what's needed to review later — no duplicated section labels)
  const questionsSnapshot=mcqQ.map(q=>({q:q.q,o:q.o,a:q.a,e:q.e,data:q.data||null,sid:q.sid}));
  const answersSnapshot=mcqQ.map((q,i)=>({selected:mcqA[i]!==undefined?mcqA[i]:null,correct:mcqA[i]===q.a,timeMs:questionTimes[i]||0}));
  // retakeCriteria travels with the saved attempt so "Retake" (from history, later)
  // can rebuild an equivalent freshly-shuffled exam without needing the original
  // instructor exam doc to still exist or be open.
  saveMockResult({date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),dateTs:Date.now(),correct,total:attempted,scoreDenom,scaleMax,rawPct,scaled,pass,questions:questionsSnapshot,answers:answersSnapshot,totalTimeMs,avgTimeMs,title:isGroup?(STATE.mockExam.groupExamTitle||'Group Exam'):'Mock Exam',isGroupExam:isGroup,retakeCriteria:isGroup?(STATE.mockExam.retakeCriteria||null):null});
  // Save group exam result to Firestore (includes full Q&A + timing so students and the instructor can review it any time)
  if(isGroup&&STATE.mockExam.groupExamId&&STATE.user&&db){
    const _st=loadStudent();
    db.collection('fmaa-exam-results').doc(STATE.mockExam.groupExamId+'_'+STATE.user.uid).set({
      examId:STATE.mockExam.groupExamId,examTitle:STATE.mockExam.groupExamTitle||'Group Exam',
      groupCode:STATE.mockExam.groupExamGroupCode||'',
      uid:STATE.user.uid,studentName:_st?.name||'Student',studentId:_st?.studentId||'',
      correct,total:attempted,scoreDenom,scaleMax,rawPct,scaled,pass,secScores,isGroupExam:true,
      questions:questionsSnapshot,answers:answersSnapshot,totalTimeMs,avgTimeMs,
      autoSubmitted:!!autoSubmit,
      submittedAt:new Date().toISOString()
    }).catch(e=>{console.warn('Group result save error:',e);logClientError('exam-save',e.message,e,'');showToast('Your result could not be saved. Tell your instructor.','error',8000);});
    STATE.mySubmittedExams={...(STATE.mySubmittedExams||{}),[STATE.mockExam.groupExamId]:true};
    // This student is no longer "in progress" — clear the live-tracking doc the
    // instructor's Results tab reads (see startGroupExam / loadDashboard).
    db.collection('fmaa-exam-progress').doc(STATE.mockExam.groupExamId+'_'+STATE.user.uid).delete().catch(()=>{});
  }
  updateStreak();render();
  if(autoSubmit)showToast('Time\u2019s up \u2014 your exam was submitted automatically.','info',3500);
}
// ─── RETAKE AN ATTEMPT FROM HISTORY ─────────────────────────────────────────
// BATCH 2026-08-26-01: rebuilds a fresh, freshly-shuffled attempt from a past
// history record. A plain Mock Exam just restarts startMockExam(). A group/
// custom attempt is rebuilt from its saved retakeCriteria (units, question
// count, duration) via the same pickQuestionsBalanced() the instructor uses —
// launched with groupExamId:null so it scores locally but never writes a
// duplicate submission into the instructor's Results tab.
async function retakeAttempt(record){
  if(!record){showToast('Attempt data not available.','info');return;}
  if(!record.isGroupExam){await startMockExam();return;}
  const rc=record.retakeCriteria;
  if(!rc||!rc.questionCount){showToast('This attempt can\u2019t be retaken directly \u2014 try a Custom Exam instead.','info');return;}
  STATE.examHistoryReview=null;STATE._mockReviewMode=false;
  STATE.mockExam.status='loading';STATE.tab='mock-exam';render();
  try{
    const units=rc.units&&rc.units.length?rc.units:null;
    if(units){const secIds=[...new Set(units.map(u=>String(u).split('-')[0]))];for(const si of secIds)await ensureQuizzes(Number(si));}
    else for(const s of S)await ensureQuizzes(s.id);
    const picked=pickQuestionsBalanced(units,rc.questionCount);
    const mcqQ=picked.map(q=>{const sec=S.find(s=>s.id===q.sid);return{...q,stitle:sec?sec.title:'',sbar:sec?sec.bar:''};}).map(shuffleQuestionOptions);
    if(!mcqQ.length){showToast('No questions available to retake this exam right now.','warning');STATE.mockExam.status='idle';render();return;}
    const secs=(rc.durationMins||60)*60;
    STATE.mockExam={status:'mcq',mcqQ,mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:secs,mcqInterval:null,results:null,navOpen:false,isGroupExam:true,groupExamId:null,groupExamTitle:(record.title||'Exam')+' (Retake)',groupExamGroupCode:'',deadlineTs:nowServer()+secs*1000,mcqQuestionTimes:[],mcqQTimerStart:nowServer(),retakeCriteria:rc};
    render();mockStartTimer();
  }catch(e){console.error('retakeAttempt failed:',e);showToast('Something went wrong. Please try again.','error');STATE.mockExam.status='idle';render();}
}
function retakeAttemptFromIntro(i){retakeAttempt((STATE._mockIntroHistoryCache||[])[i]);}
function retakeAttemptFromHistory(i){retakeAttempt((STATE.examHistory||[])[i]);}
function retakeCurrentReview(){retakeAttempt(STATE.examHistoryReview);}
function renderMockExamScreen(){
  const me=STATE.mockExam;
  if(me.status==='results'&&STATE._mockReviewMode){
    // Build answers array from mcqA object
    const answersForReview=me.mcqQ.map((_,i)=>{const chosen=me.mcqA[i]!==undefined?me.mcqA[i]:null;return{selected:chosen,correct:chosen!==null&&chosen===me.mcqQ[i].a};});
    const questionsWithTime=me.mcqQ.map(q=>({...q}));
    return`<div class="bh"><button class="bh-back" onclick="STATE._mockReviewMode=false;render()">‹</button><div style="font-size:14px;font-weight:500">Back to Results</div></div>
    <div style="display:flex;flex-direction:column;flex:1;overflow:hidden">${renderQuestionReview(questionsWithTime,answersForReview,me.groupExamTitle||'Mock Exam')}</div>`;
  }
  if(me.status==='idle'||me.status==='loading')return renderMockIntro();
  if(me.status==='mcq')return renderMockMCQ();
  if(me.status==='results')return renderMockResults();
  return renderMockIntro();
}
function renderMockIntro(){const loading=STATE.mockExam.status==='loading';const history=loadMockResults();STATE._mockIntroHistoryCache=history;const historyHTML=history.length===0?'':`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:16px"><div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">\uD83D\uDCC8 Your Attempt History <span style="font-weight:400;color:#aaa;font-size:11px">(tap to review)</span></div>${history.map((r,i)=>{const{col,bg}=examScoreColor(r);const statusTxt=r.isGroupExam?(r.pass?`\u2705 Pass (\u2265${GROUP_EXAM_PASS_PCT}%)`:`\u274C Below ${GROUP_EXAM_PASS_PCT}%`):(r.pass?'\u2705 Pass estimate':'\u274C Below 200');return`<div style="display:flex;align-items:center;gap:10px;padding:8px 4px;border-bottom:${i<history.length-1?'.5px solid #f0f0eb':'none'};border-radius:8px"><div onclick="openMockHistoryAttempt(${i})" style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;cursor:pointer" onmouseover="this.parentNode.style.background='#faf9f5'" onmouseout="this.parentNode.style.background='transparent'"><div style="width:50px;height:46px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:${col};flex-shrink:0">${r.scaled}</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500;color:#1a1a1a">${statusTxt}</div><div style="font-size:11px;color:#888;margin-top:2px">${r.correct}/${r.total} correct (${r.rawPct}%) \u00B7 ${r.date}</div></div>${i===0?`<span style="font-size:10px;background:#D6EAF8;color:#154360;padding:2px 8px;border-radius:10px;font-weight:500">Latest</span>`:''}<span style="font-size:14px;color:#c0c0c0">\u203A</span></div><button onclick="event.stopPropagation();retakeAttemptFromIntro(${i})" title="Retake this exam" style="padding:6px 9px;border-radius:8px;border:.5px solid #1A527640;background:#EBF5FB;color:#154360;font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0;white-space:nowrap">\uD83D\uDD04 Retake</button></div>`;}).join('')}</div>`;return`<div style="display:flex;flex-direction:column;height:100%;overflow:hidden"><div style="padding:16px 16px 12px;border-bottom:.5px solid #e0e0d8;flex-shrink:0"><div style="font-size:18px;font-weight:600">\uD83C\uDFC6 Mock Exam</div><div style="font-size:12px;color:#888;margin-top:3px">FMAA \u2014 Full Simulation</div></div><div style="flex:1;overflow-y:auto;padding:16px"><div style="background:linear-gradient(135deg,#1A5276,#2980B9);border-radius:16px;padding:20px;color:#fff;margin-bottom:16px;text-align:center"><div style="font-size:36px;margin-bottom:8px">\uD83D\uDCCB</div><div style="font-size:19px;font-weight:700;margin-bottom:4px">Full Exam Simulation</div><div style="font-size:13px;opacity:.85">Conditions as close to exam day as possible</div></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px"><div style="background:#D6EAF8;border-radius:12px;padding:14px;text-align:center"><div style="font-size:22px;font-weight:700;color:#154360">80</div><div style="font-size:11px;color:#555;margin-top:3px">MCQs</div></div><div style="background:#D5F5E3;border-radius:12px;padding:14px;text-align:center"><div style="font-size:22px;font-weight:700;color:#186A3B">2 hrs</div><div style="font-size:11px;color:#555;margin-top:3px">Time limit</div></div><div style="background:#FAEEDA;border-radius:12px;padding:14px;text-align:center"><div style="font-size:22px;font-weight:700;color:#854F0B">200</div><div style="font-size:11px;color:#555;margin-top:3px">Pass (of 300)</div></div></div><div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:16px"><div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">\uD83D\uDCCA Question Distribution</div>${S.map(sec=>{const totalW=S.reduce((a,s)=>a+(s.weight||0),0)||1;const take=Math.round((sec.weight/totalW)*MOCK_TARGET);const pool=sec.lessons.reduce((a,l)=>a+(l.quizzes&&l.quizzes.length?l.quizzes.length:0),0);const poolOk=pool>=take;return`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><div style="width:28px;height:28px;border-radius:8px;background:${sec.bar}20;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">${sec.emoji}</div><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:#333">${esc(sec.title)}</div><div style="font-size:10px;color:${poolOk?'#888':'#E24B4A'};margin-top:1px">${pool} questions loaded</div></div><div style="font-size:13px;font-weight:700;color:${sec.bar}">~${take} Qs</div></div>`;}).join('')}</div>${historyHTML}<div style="background:#FAEEDA;border:.5px solid #EF9F27;border-radius:12px;padding:12px;margin-bottom:12px;font-size:13px;color:#633806;line-height:1.6">\u26A0\uFE0F <strong>Rules:</strong> Once you start, the timer runs. You can flag questions and move freely between them. Submit when done, or the exam auto-submits when time runs out.</div><div style="background:#EBF5FB;border:.5px solid #1A527630;border-radius:12px;padding:12px;margin-bottom:16px;font-size:12px;color:#154360;line-height:1.6">\u2139\uFE0F The score shown is an <strong>estimated</strong> scaled score (0\u2013300). The real FMAA exam uses statistical equating, so 200 does not equal a fixed percentage \u2014 treat this as practice guidance, not an official prediction.</div><button onclick="startMockExam()" ${loading?'disabled':''} style="width:100%;padding:15px;border-radius:12px;border:none;background:${loading?'#888':'#1A5276'};color:#fff;font-size:16px;font-weight:700;cursor:${loading?'default':'pointer'};font-family:inherit">${loading?'\u23F3 Loading questions...':'\uD83D\uDE80 Start Mock Exam'}</button></div></div>`;}
function renderMockMCQ(){
  const me=STATE.mockExam;const q=me.mcqQ[me.mcqCurr];if(!q)return'';
  const n=me.mcqQ.length;const answeredCount=Object.keys(me.mcqA).length;const barW=Math.round(answeredCount/n*100);
  const label=me.isGroupExam?(me.groupExamTitle||'GROUP EXAM'):'MOCK EXAM';
  const navPills=me.mcqQ.map((_,k)=>{
    const ans=me.mcqA[k]!==undefined,flag=me.mcqFlagged.includes(k),cur=k===me.mcqCurr;
    let bg='#f0f0eb',bd='.5px solid #ddd',tc='#999';
    if(ans){bg='#D6EAF8';bd='1px solid #1A5276';tc='#154360';}
    if(flag){bg='#FEF5E7';bd='1px solid #EF9F27';tc='#B9770E';}
    const ring=cur?'box-shadow:0 0 0 2px #154360;':'';
    return`<button onclick="mockGoToQ(${k})" style="flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:${bd};background:${bg};color:${tc};font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;${ring}">${k+1}</button>`;
  }).join('');
  return`<div style="display:flex;flex-direction:column;height:100%;overflow:hidden">
  <div style="padding:10px 16px;border-bottom:.5px solid #e0e0d8;flex-shrink:0;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px">
    <div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:11px;font-weight:700;color:#555;letter-spacing:.5px">${esc(label.toUpperCase())}</div>
    <div id="mock-qcount" style="font-size:11px;color:#888">Question ${me.mcqCurr+1} of ${n}</div>
    <div style="height:4px;background:#f0f0eb;border-radius:2px;margin-top:4px;overflow:hidden;max-width:160px"><div id="mock-progbar" style="height:100%;width:${barW}%;background:#1A5276;border-radius:2px;transition:width .3s"></div></div></div>
    <div id="mock-timer" style="font-size:22px;font-weight:700;font-family:'Courier New',monospace;color:#1a1a1a;flex-shrink:0">${mockFmtTime(me.mcqTime)}</div>
    <button onclick="mockConfirmSubmitMCQ()" style="padding:8px 14px;border-radius:8px;border:none;background:#1E8449;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0">Submit</button>
  </div>
  <div id="mock-nav-strip" style="flex-shrink:0;padding:8px 16px 6px;border-bottom:.5px solid #f0f0eb;display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch">${navPills}</div>
  <div id="mock-mcq-content" style="display:flex;flex-direction:column;flex:1;overflow:hidden"></div></div>`;}
function renderMockResults(){const{correct,total,scoreDenom,scaleMax,rawPct,scaled,pass,secScores,isGroupExam,totalTimeMs,avgTimeMs}=STATE.mockExam.results;const _mTotalTime=fmtTime(totalTimeMs||0);const _mAvg=total>0?fmtTime(avgTimeMs||0):"-";const{col}=examScoreColor({pass,scaled,rawPct,isGroupExam});const borderline=isGroupExam?(rawPct>=GROUP_EXAM_PASS_PCT-15):(scaled>=170);const msg=pass?'On Track to Pass \uD83C\uDF89':borderline?'Borderline \u2014 Keep Practicing \uD83D\uDCC8':'Needs More Study \uD83D\uDCDA';const shortfall=scoreDenom&&total<scoreDenom;const _max=scaleMax||MOCK_SCALE;const _passLine=isGroupExam?`Pass mark is ${GROUP_EXAM_PASS_PCT}%.`:'Pass mark is 200. This is an approximation \u2014 the real exam uses statistical equating.';const _scoreLbl=isGroupExam?`${correct} of ${_max} correct`:'estimated scaled score / 300';const _passResultTxt=isGroupExam?(pass?`\u2265 ${GROUP_EXAM_PASS_PCT}%`:`< ${GROUP_EXAM_PASS_PCT}%`):(pass?'\u2265 200':'< 200');return`<div style="display:flex;flex-direction:column;height:100%;overflow:hidden"><div style="padding:14px 16px 12px;border-bottom:.5px solid #e0e0d8;flex-shrink:0"><div style="font-size:18px;font-weight:600">\uD83D\uDCCA Exam Results</div></div><div style="flex:1;overflow-y:auto;padding:16px;padding-bottom:80px"><div style="background:${col}15;border:1.5px solid ${col}40;border-radius:14px;padding:18px;text-align:center;margin-bottom:8px"><div style="font-size:42px;font-weight:800;color:${col}">${scaled}</div><div style="font-size:13px;color:#888;margin-top:-2px">${_scoreLbl}</div><div style="font-size:15px;font-weight:600;color:${col};margin-top:8px">${msg}</div></div><div style="font-size:11px;color:#888;text-align:center;margin-bottom:${shortfall?'8px':'16px'};line-height:1.5">${_passLine}</div>${shortfall?`<div style="background:#FAEEDA;border:.5px solid #EF9F27;border-radius:8px;padding:9px 12px;margin-bottom:16px;font-size:12px;color:#633806;line-height:1.5">⚠️ This exam ran with ${total} of ${scoreDenom} questions. Score is calculated out of ${scoreDenom} — missing questions counted as wrong.</div>`:''}<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">⏱ ${_mTotalTime}</div><div style="font-size:11px;color:#888;margin-top:2px">Total Time</div></div><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">~${_mAvg}</div><div style="font-size:11px;color:#888;margin-top:2px">Avg per Question</div></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px"><div style="background:#f5f5f0;border-radius:12px;padding:14px;text-align:center"><div style="font-size:11px;color:#888;margin-bottom:4px">Correct</div><div style="font-size:22px;font-weight:700;color:#1A5276">${correct}/${scoreDenom||total}</div><div style="font-size:12px;color:#888">${rawPct}%</div></div><div style="background:#f5f5f0;border-radius:12px;padding:14px;text-align:center"><div style="font-size:11px;color:#888;margin-bottom:4px">Result</div><div style="font-size:22px;font-weight:700;color:${col}">${pass?'PASS':'FAIL'}</div><div style="font-size:12px;color:#888">${_passResultTxt}</div></div></div><div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:16px"><div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:12px">Section Breakdown</div>${Object.entries(secScores).sort((a,b)=>parseInt(a[0])-parseInt(b[0])).map(([sid,sc])=>{const pct=sc.total?Math.round(sc.correct/sc.total*100):0;const c=pct>=70?'#1E8449':pct>=50?'#EF9F27':'#E24B4A';return`<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><span style="font-size:13px;color:#333">${esc(sc.title)}</span><span style="font-size:13px;font-weight:600;color:${c}">${sc.correct}/${sc.total} (${pct}%)</span></div><div style="height:6px;background:#f0f0eb;border-radius:3px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${c};border-radius:3px;transition:width .5s"></div></div></div>`;}).join('')}</div><button onclick="STATE._mockReviewMode=true;render()" style="width:100%;padding:12px;border-radius:10px;border:1px solid #1A527640;background:#EBF5FB;color:#154360;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;margin-bottom:12px">📋 Review All Questions</button>
<div style="display:flex;gap:10px"><button onclick="STATE.mockExam={status:'idle',mcqQ:[],mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:MOCK_SECONDS,mcqInterval:null,results:null,navOpen:false};STATE._mockReviewMode=false;render();" style="flex:1;padding:13px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;cursor:pointer;font-size:14px;font-weight:500;font-family:inherit">Try Again</button><button onclick="navTo('study');STATE._mockReviewMode=false;" style="flex:1;padding:13px;border-radius:10px;border:none;background:#1A5276;color:#fff;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit">Back to Study</button></div></div></div>`;}
// ════ END MOCK EXAM ════

function openStudentModal(uid){
  const s=(STATE.dashStudents||[]).find(x=>x.uid===uid);if(!s)return;
  const photo=s.photo&&s.photo.startsWith('https://res.cloudinary.com/')?'<img src="'+esc(s.photo)+'" style="width:100%;height:100%;object-fit:cover;object-position:center 20%">':'<span style="font-size:28px;font-weight:700;color:#1A5276">'+esc((s.name||'?').charAt(0).toUpperCase())+'</span>';
  const att=computeStudentAttendance(uid,s.groupCode);
  const attPct=att.total?Math.round(att.attended/att.total*100):0;
  const rows=[
    ['Student ID',s.sid||'—'],['Email',s.email||'—'],['Mobile',s.mobile||'—'],['Country',s.country||'—'],['City',s.city||'—'],
    ['Group',s.groupCode||'—'],['Exam Date',s.examdate||'—'],['Level',s.level||'—'],['Goal',s.goal||'—'],
    ['Next Cert Goal',s.nextCert||'—'],['University / College',s.university||'—'],['Graduation Year',s.gradYear||'—'],['Experience',s.expYears||'—'],['Studied Before',s.prevStudy||'—'],['Role',s.role||'—'],['Company',s.company||'—'],['Study Hours',s.studyHours||'—'],['Heard From',s.heardFrom||'—'],
    ['WhatsApp',s.whatsapp||'—'],['Lessons Done',s.lessons+'/'+TOTAL_LESSONS],['MCQ Accuracy',s.accuracy+'%'],['MCQ Total',s.mcqTotal||0],
    ['Attendance',att.total?att.attended+' / '+att.total+' lectures ('+attPct+'%)':'—'],
    ['Registered',s.registeredAt?new Date(s.registeredAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'—']
  ];
  const overlay=document.createElement('div');
  overlay.id='student-modal-overlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10500;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .15s ease';
  overlay.onclick=function(e){if(e.target===overlay)overlay.remove();};
  const rowsHTML=rows.map(function(r){return r[1]&&r[1]!=='—'?'<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:.5px solid #f0f0eb"><span style="font-size:12px;color:#888">'+r[0]+'</span><span style="font-size:13px;font-weight:500;color:#1a1a1a;text-align:right;max-width:60%">'+esc(String(r[1]))+'</span></div>':'';}).join('');
  const revokeBtn=s.groupCode?'<button onclick="revokeGroupAccess(\''+uid+'\')" style="width:100%;padding:10px;border-radius:8px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;margin-bottom:10px">⛔ Revoke group access</button>':'';
  const notesArea='<div style="margin-top:12px;padding:12px;background:#FFF8E7;border:1px solid #F6D860;border-radius:10px"><div style="font-size:11px;font-weight:700;color:#856404;letter-spacing:.5px;margin-bottom:6px">📓 INSTRUCTOR NOTES (private)</div><textarea id="instr-note-'+uid+'" placeholder="Private notes visible only to you…" style="width:100%;padding:8px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;resize:vertical;min-height:60px;box-sizing:border-box"></textarea><button onclick="saveInstructorNote(\''+uid+'\',document.getElementById(\'instr-note-'+uid+'\').value)" style="margin-top:6px;padding:6px 12px;border-radius:6px;border:none;background:#856404;color:#fff;font-size:11px;font-weight:500;cursor:pointer;font-family:inherit">💾 Save Note</button></div>';
  overlay.innerHTML='<div style="background:#fff;border-radius:18px;width:100%;max-width:420px;max-height:85vh;overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,.25);animation:slideUp .2s ease"><div style="background:linear-gradient(135deg,#1A5276,#2980B9);padding:20px;border-radius:18px 18px 0 0;display:flex;align-items:center;gap:14px"><div style="width:72px;height:72px;border-radius:50%;overflow:hidden;flex-shrink:0;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;border:3px solid rgba(255,255,255,.5)">'+photo+'</div><div><div style="font-size:18px;font-weight:700;color:#fff">'+esc(s.name)+'</div><div style="font-size:12px;color:rgba(255,255,255,.8);margin-top:2px">'+esc(s.email)+'</div><div style="display:flex;gap:6px;margin-top:6px"><span style="font-size:11px;background:rgba(255,255,255,.2);color:#fff;padding:2px 8px;border-radius:10px;font-family:monospace">'+s.sid+'</span>'+(s.groupCode?'<span style="font-size:11px;background:rgba(255,255,255,.2);color:#fff;padding:2px 8px;border-radius:10px">'+esc(s.groupCode)+'</span>':'')+'</div></div><button onclick="document.getElementById(&quot;student-modal-overlay&quot;).remove()" style="margin-left:auto;background:rgba(255,255,255,.2);border:none;color:#fff;font-size:20px;cursor:pointer;border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;flex-shrink:0">&times;</button></div><div style="padding:16px">'+revokeBtn+rowsHTML+notesArea+'</div></div>';
  document.body.appendChild(overlay);
  // Load instructor note asynchronously
  loadInstructorNote(uid).then(note=>{const el=document.getElementById('instr-note-'+uid);if(el)el.value=note||'';});
}
function updateDashStudentList(){
  STATE.dashSearchQ=document.getElementById('dash-search')?.value||STATE.dashSearchQ;
  var container=document.getElementById('dash-student-rows');
  if(!container){render();return;}
  var students=STATE.dashStudents||[];
  var gf=STATE.dashGroupFilter||'';
  var q=(STATE.dashSearchQ||'').toLowerCase().trim();
  var filtered=gf?students.filter(function(s){return s.groupCode===gf;}):students;
  if(q)filtered=filtered.filter(function(s){return(s.name+s.email+(s.sid||'')+(s.country||'')).toLowerCase().includes(q);});
  var countEl=document.getElementById('dash-student-count');
  if(countEl)countEl.textContent=filtered.length+' of '+students.length+' students';
  if(!filtered.length){container.innerHTML='<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No students found.</div>';return;}
  container.innerHTML=filtered.map(function(s){
    var photoHtml=s.photo&&s.photo.startsWith('https://res.cloudinary.com/')? '<img src="'+esc(s.photo)+'" style="width:100%;height:100%;object-fit:cover;object-position:center 20%">':'<span style="font-size:20px;font-weight:700;color:#1A5276">'+esc((s.name||'?').charAt(0).toUpperCase())+'</span>';
    var badges='<span style="font-size:10px;background:#EBF5FB;color:#1A5276;padding:1px 6px;border-radius:8px;font-weight:600;font-family:monospace">'+s.sid+'</span>';
    if(s.groupCode)badges+='<span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 6px;border-radius:8px;font-weight:500">'+esc(s.groupCode)+'</span>';
    if(s.examdate)badges+='<span style="font-size:10px;background:#D5F5E3;color:#186A3B;padding:1px 6px;border-radius:8px;font-weight:500">'+s.examdate+'</span>';
    return '<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:.5px solid #f0f0eb;cursor:pointer" onclick="openStudentModal('+"'" +s.uid+"'" +')">'+'<div style="width:48px;height:48px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;font-size:20px;color:#1A5276;border:2px solid #D6EAF8">'+photoHtml+'</div>'+'<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span style="font-size:13px;font-weight:500;color:#1a1a1a">'+esc(s.name)+'</span>'+badges+'</div>'+'<div style="font-size:11px;color:#888;margin-top:2px">'+esc(s.email)+' &middot; '+esc(s.country||'')+'</div></div>'+'<div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:600;color:#1A5276">'+s.lessons+' lessons</div><div style="font-size:11px;color:#888">'+s.accuracy+'% acc</div></div></div>';
  }).join('');
}

// ─── LECTURE ATTENDANCE & FEEDBACK ───────────────────────────────────────────

// ── Instructor: create lecture ────────────────────────────────────────────────
async function createLecture(){
  const d=STATE.dashLectureDraft;
  if(!d.title.trim()||!d.groupCode.trim()){showToast('Enter lecture title and group code.','warning');return;}
  // BATCH: confirm the exact group before writing. Group codes can look similar
  // (e.g. FC-JUN26 vs FC-AUG26) and it's easy to land on the wrong <option> in a
  // plain dropdown, especially when creating several lectures back-to-back.
  // This surfaces the selected code in large text so a mis-click is caught
  // before Firestore write, rather than discovered later on the wrong group.
  const ok=await showModal({icon:'📝',title:'Create lecture for '+d.groupCode.trim().toUpperCase()+'?',body:'"'+d.title.trim()+'" will be created for group '+d.groupCode.trim().toUpperCase()+'. Double-check this is the right group before continuing.',type:'info',confirmText:'Create',cancelText:'Cancel'});
  if(!ok)return;
  try{
    await db.collection('fmaa-lectures').add({
      title:d.title.trim(),groupCode:d.groupCode.trim().toUpperCase(),
      checkinOpen:false,checkinOpenedAt:null,feedbackOpen:false,
      feedbackDeadline:null,
      createdAt:new Date().toISOString(),createdBy:STATE.user.uid
    });
    showToast('Lecture created! ✅','success');
    STATE.dashLectureDraft={title:'',groupCode:''};
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}

// ── Instructor: toggle check-in open/closed ────────────────────────────────
// BATCH: stamp checkinOpenedAt whenever check-in is turned ON, so autoHealLecture()
// can auto-close it 5 hours later (see autoHealLecture below).
async function toggleLectureCheckin(id,currentlyOpen){
  try{
    const updates={checkinOpen:!currentlyOpen};
    if(!currentlyOpen)updates.checkinOpenedAt=new Date().toISOString();
    await db.collection('fmaa-lectures').doc(id).update(updates);
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}

// ── Instructor: open feedback window (6-day deadline) ─────────────────────
const LECTURE_FEEDBACK_WINDOW_MS=6*24*60*60*1000; // BATCH: 6 days (was 7)
async function openLectureFeedback(id){
  const deadline=new Date(Date.now()+LECTURE_FEEDBACK_WINDOW_MS).toISOString();
  try{
    await db.collection('fmaa-lectures').doc(id).update({feedbackOpen:true,feedbackDeadline:deadline});
    STATE.dashLoaded=false;await loadDashboard();
    showToast('Feedback window opened — closes in 6 days ✅','success');
  }catch(e){showToast('Error: '+e.message,'error');}
}

// ── Instructor: close feedback window ────────────────────────────────────
async function closeLectureFeedback(id){
  try{
    await db.collection('fmaa-lectures').doc(id).update({feedbackOpen:false});
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}

// ── BATCH: lecture self-healing (Option A — no server cron) ───────────────
// The app has no background scheduler, so automation only fires the moment
// someone (instructor or student) opens the app after a deadline has passed.
// Rule 1: check-in auto-closes 5h after checkinOpenedAt, and immediately opens
//         a 6-day feedback window if one isn't already open.
// Rule 2: feedback auto-closes once feedbackDeadline has passed.
// Called for every lecture doc right after it's fetched from Firestore.
const LECTURE_CHECKIN_AUTOCLOSE_MS=5*60*60*1000; // 5 hours
async function autoHealLecture(lec){
  if(!lec||!lec.id)return lec;
  const nowMs=Date.now();
  const updates={};
  if(lec.checkinOpen&&lec.checkinOpenedAt){
    const openedMs=new Date(lec.checkinOpenedAt).getTime();
    if(!isNaN(openedMs)&&nowMs-openedMs>LECTURE_CHECKIN_AUTOCLOSE_MS){
      updates.checkinOpen=false;
      if(!lec.feedbackOpen){
        updates.feedbackOpen=true;
        updates.feedbackDeadline=new Date(nowMs+LECTURE_FEEDBACK_WINDOW_MS).toISOString();
      }
    }
  }
  if(lec.feedbackOpen&&lec.feedbackDeadline&&updates.feedbackOpen===undefined){
    const deadlineMs=new Date(lec.feedbackDeadline).getTime();
    if(!isNaN(deadlineMs)&&nowMs>deadlineMs)updates.feedbackOpen=false;
  }
  if(Object.keys(updates).length){
    try{
      await db.collection('fmaa-lectures').doc(lec.id).update(updates);
      Object.assign(lec,updates);
    }catch(e){console.warn('autoHealLecture failed (will retry next load):',e);}
  }
  return lec;
}
async function autoHealLectures(list){await Promise.all((list||[]).map(autoHealLecture));return list;}

// ── Instructor: delete lecture ────────────────────────────────────────────
async function deleteLecture(id){
  const ok=await showModal({icon:'🗑️',title:'Delete Lecture?',body:'This will remove the lecture record. Attendance and feedback data will remain.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  try{await db.collection('fmaa-lectures').doc(id).delete();STATE.dashLoaded=false;await loadDashboard();}
  catch(e){showToast('Error deleting lecture.','error');}
}

// ── Student: load active lecture/feedback for their group ─────────────────
async function loadActiveLecture(){
  if(STATE._lectureLoading)return;
  if(!STATE.user)return;
  // BATCH 2026-07-22-02 (#1): this used to bail outright on the localStorage copy
  // of the student record. That copy is only refreshed at login or on the register
  // tab, so once the instructor approved a group code the running app kept seeing
  // groupCodeStatus:'pending' and silently skipped the check-in popup until the
  // student fully restarted. When the local copy says the student has no usable
  // group, re-read the doc from Firestore once before giving up.
  let st=loadStudent();
  const blocked=s=>!s||!s.groupCode||s.groupCodeStatus==='pending'||s.groupCodeStatus==='rejected';
  if(blocked(st)){
    if(STATE._studentRecheckAt&&Date.now()-STATE._studentRecheckAt<60000)return;
    STATE._studentRecheckAt=Date.now();
    try{
      const doc=await db.collection('fmaa-students').doc(STATE.user.uid).get();
      if(!doc.exists)return;
      const fresh=doc.data()||{};
      if(blocked(fresh))return;
      try{localStorage.setItem('fmaa-student-v1',JSON.stringify(fresh));}catch{}
      st=fresh;
      STATE.activeLectureLoaded=false;
    }catch(e){return;}
  }
  STATE._lectureLoading=true;
  const gc=st.groupCode.toUpperCase();
  try{
    // Load lectures for this group that have checkin or feedback open
    const snap=await db.collection('fmaa-lectures')
      .where('groupCode','==',gc).get();
    const all=snap.docs.map(d=>({id:d.id,...d.data()}));
    await autoHealLectures(all); // BATCH: self-heal check-in/feedback state on every student load

    // Find active check-in lecture
    const checkinLecture=all.find(l=>l.checkinOpen);
    // Find active feedback lecture (open and within deadline)
    const now=new Date().toISOString();
    const feedbackLecture=all.find(l=>l.feedbackOpen&&(!l.feedbackDeadline||l.feedbackDeadline>now));

    STATE.activeLecture=checkinLecture||null;
    STATE.activeFeedback=feedbackLecture||null;
    STATE.activeLectureLoaded=true;
    STATE.activeFeedbackLoaded=true;

    // Check if already checked in / gave feedback
    if(checkinLecture){
      const aSnap=await db.collection('fmaa-attendance')
        .where('lectureId','==',checkinLecture.id)
        .where('uid','==',STATE.user.uid).limit(1).get();
      STATE.lectureCheckedIn=!aSnap.empty;
    }
    if(feedbackLecture){
      const fSnap=await db.collection('fmaa-lecture-feedback')
        .where('lectureId','==',feedbackLecture.id)
        .where('uid','==',STATE.user.uid).limit(1).get();
      STATE.lectureFeedbackDone=!fSnap.empty;
    }
  }catch(e){console.warn('Lecture load error:',e);}
  STATE._lectureLoading=false;
  // Show popups if needed
  showLecturePopups();
}

// ── Student: check in ────────────────────────────────────────────────────
async function checkInToLecture(){
  const lec=STATE.activeLecture;if(!lec||!STATE.user)return;
  const attendanceType=STATE._attendanceType||'';
  if(!attendanceType){showToast('Please select Online or In-Person first.','warning');return;}
  const st=loadStudent();
  const btn=document.getElementById('checkin-btn');
  if(btn){btn.disabled=true;btn.textContent='Checking in...';}
  if(STATE.lectureCheckedIn){closeLecturePopup();return;}
  try{
    // Deterministic doc ID = lectureId + uid -> physically impossible to duplicate
    const docId=lec.id+'_'+STATE.user.uid;
    const ref=db.collection('fmaa-attendance').doc(docId);
    const existing=await ref.get();
    if(existing.exists){
      STATE.lectureCheckedIn=true;closeLecturePopup();
      showToast('You already checked in for this lecture ✅','info');return;
    }
    await ref.set({
      lectureId:lec.id,lectureTitle:lec.title,groupCode:lec.groupCode,
      uid:STATE.user.uid,studentName:st?.name||'Student',
      studentId:st?.studentId||'',email:st?.email||'',
      checkedInAt:new Date().toISOString(),
      attendanceType:attendanceType
    });
    STATE.lectureCheckedIn=true;
    closeLecturePopup();
    showToast('Attendance recorded! ✅','success');
  }catch(e){
    showToast('Error checking in: '+e.message,'error');
    if(btn){btn.disabled=false;btn.textContent='✋ I\'m Here!';}
  }
}

// ── Student: submit lecture feedback ──────────────────────────────────────
async function submitLectureFeedback(){
  const lec=STATE.activeFeedback;if(!lec||!STATE.user)return;
  const st=loadStudent();
  const r1=STATE._lectureRating1||0;
  const r2=STATE._lectureRating2||0;
  const comment=(document.getElementById('lf-comment')?.value||'').trim();
  if(!r1||!r2){const missing=!r1&&!r2?'both ratings':!r1?'the overall rating':'the clarity rating';showToast('Please tap the stars to give '+missing+' before submitting.','warning',4500);return;}
  if(STATE.lectureFeedbackDone){closeFeedbackPopup();return;}
  const btn=document.getElementById('lf-submit-btn');
  if(btn){btn.disabled=true;btn.textContent='Submitting...';}
  try{
    // Deterministic doc ID = lectureId + uid -> one feedback per student per lecture
    const docId=lec.id+'_'+STATE.user.uid;
    const ref=db.collection('fmaa-lecture-feedback').doc(docId);
    const existing=await ref.get();
    if(existing.exists){
      STATE.lectureFeedbackDone=true;closeFeedbackPopup();
      showToast('You already submitted feedback for this lecture ✅','info');return;
    }
    await ref.set({
      lectureId:lec.id,lectureTitle:lec.title,groupCode:lec.groupCode,
      uid:STATE.user.uid,studentName:st?.name||'Student',
      studentId:st?.studentId||'',
      ratingOverall:r1,ratingClarity:r2,comment,
      submittedAt:new Date().toISOString()
    });
    STATE.lectureFeedbackDone=true;
    closeFeedbackPopup();
    showToast('Feedback submitted! Thank you 🌟','success');
  }catch(e){
    showToast('Error submitting: '+e.message,'error');
    if(btn){btn.disabled=false;btn.textContent='Submit Feedback';}
  }
}

// ── Popup display logic ───────────────────────────────────────────────────
function showLecturePopups(){
  if(!STATE.user||isInstructor())return;
  // Priority 1: check-in popup if there's an active check-in not yet done
  if(STATE.activeLecture&&!STATE.lectureCheckedIn){
    renderCheckinPopup();
    return;
  }
  // Priority 2: feedback popup if there's active feedback not yet given
  // (shows even if check-in already done, or if there's no active check-in at all)
  if(STATE.activeFeedback&&!STATE.lectureFeedbackDone){
    renderFeedbackPopup();
  }
}

function renderCheckinPopup(){
  if(document.getElementById('lecture-popup-overlay'))return;
  const lec=STATE.activeLecture;
  const overlay=document.createElement('div');
  overlay.id='lecture-popup-overlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:11000;display:flex;align-items:flex-end;justify-content:center;animation:fadeIn .2s ease';
  overlay.innerHTML=`
    <div style="background:#fff;border-radius:24px 24px 0 0;width:100%;max-width:520px;padding:24px 24px 36px;animation:slideUp .25s ease">
      <div style="width:40px;height:4px;background:#e0e0d8;border-radius:2px;margin:0 auto 20px"></div>
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:48px;margin-bottom:10px">📍</div>
        <div style="font-size:19px;font-weight:700;color:#1a1a1a;margin-bottom:6px">Lecture in Progress!</div>
        <div style="font-size:14px;color:#1A5276;font-weight:500;background:#EBF5FB;border-radius:8px;padding:8px 14px;display:inline-block">${lec.title}</div>
      </div>
      <div style="font-size:13px;color:#555;font-weight:600;margin-bottom:10px;text-align:center">How are you attending?</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">
        <label id="att-online-lbl" onclick="selectAttendanceType('online')" style="display:flex;align-items:center;gap:10px;padding:13px 14px;border-radius:12px;border:2px solid #e0e0d8;background:#f5f5f0;cursor:pointer;transition:all .15s">
          <input type="radio" name="att-type" value="online" style="display:none">
          <span style="font-size:22px">💻</span>
          <span style="font-size:14px;font-weight:600;color:#555">Online</span>
        </label>
        <label id="att-offline-lbl" onclick="selectAttendanceType('offline')" style="display:flex;align-items:center;gap:10px;padding:13px 14px;border-radius:12px;border:2px solid #e0e0d8;background:#f5f5f0;cursor:pointer;transition:all .15s">
          <input type="radio" name="att-type" value="offline" style="display:none">
          <span style="font-size:22px">🏫</span>
          <span style="font-size:14px;font-weight:600;color:#555">In-Person</span>
        </label>
      </div>
      <div style="font-size:12px;color:#aaa;text-align:center;margin-bottom:16px;line-height:1.5">Select how you are attending, then tap the button below.<br>You can only check in once per lecture.</div>
      <button id="checkin-btn" onclick="checkInToLecture()" disabled style="width:100%;padding:16px;border-radius:14px;border:none;background:#b0c4d8;color:#fff;font-size:17px;font-weight:700;cursor:not-allowed;font-family:inherit;letter-spacing:.3px;transition:all .2s">✋ I'm Here!</button>
      <button onclick="closeLecturePopup()" style="width:100%;margin-top:10px;padding:12px;border-radius:12px;border:.5px solid #e0e0d8;background:#fff;color:#aaa;font-size:13px;cursor:pointer;font-family:inherit">Remind me later</button>
    </div>`;
  document.body.appendChild(overlay);
}

function selectAttendanceType(type){
  STATE._attendanceType=type;
  const onlineLbl=document.getElementById('att-online-lbl');
  const offlineLbl=document.getElementById('att-offline-lbl');
  if(onlineLbl&&offlineLbl){
    const activeStyle='border:2px solid #1A5276;background:#EBF5FB;';
    const inactiveStyle='border:2px solid #e0e0d8;background:#f5f5f0;';
    onlineLbl.style.cssText=onlineLbl.style.cssText.replace(/border:[^;]+;background:[^;]+;/,'');
    offlineLbl.style.cssText=offlineLbl.style.cssText.replace(/border:[^;]+;background:[^;]+;/,'');
    if(type==='online'){
      onlineLbl.style.border='2px solid #1A5276';onlineLbl.style.background='#EBF5FB';
      onlineLbl.querySelector('span:last-child').style.color='#154360';
      offlineLbl.style.border='2px solid #e0e0d8';offlineLbl.style.background='#f5f5f0';
      offlineLbl.querySelector('span:last-child').style.color='#555';
    } else {
      offlineLbl.style.border='2px solid #1A5276';offlineLbl.style.background='#EBF5FB';
      offlineLbl.querySelector('span:last-child').style.color='#154360';
      onlineLbl.style.border='2px solid #e0e0d8';onlineLbl.style.background='#f5f5f0';
      onlineLbl.querySelector('span:last-child').style.color='#555';
    }
  }
  const btn=document.getElementById('checkin-btn');
  if(btn){btn.disabled=false;btn.style.background='linear-gradient(135deg,#1A5276,#2980B9)';btn.style.cursor='pointer';}
}

function renderFeedbackPopup(){
  if(document.getElementById('feedback-popup-overlay'))return;
  const lec=STATE.activeFeedback;
  STATE._lectureRating1=0;STATE._lectureRating2=0;
  const deadline=lec.feedbackDeadline?new Date(lec.feedbackDeadline).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';
  const overlay=document.createElement('div');
  overlay.id='feedback-popup-overlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:11000;display:flex;align-items:flex-end;justify-content:center;animation:fadeIn .2s ease';
  overlay.innerHTML=`
    <div style="background:#fff;border-radius:24px 24px 0 0;width:100%;max-width:520px;padding:24px 24px 36px;max-height:90vh;overflow-y:auto;animation:slideUp .25s ease">
      <div style="width:40px;height:4px;background:#e0e0d8;border-radius:2px;margin:0 auto 20px"></div>
      <div style="text-align:center;margin-bottom:18px">
        <div style="font-size:40px;margin-bottom:8px">⭐</div>
        <div style="font-size:18px;font-weight:700;color:#1a1a1a;margin-bottom:6px">Rate This Lecture</div>
        <div style="font-size:13px;color:#1A5276;font-weight:500;background:#EBF5FB;border-radius:8px;padding:6px 12px;display:inline-block">${lec.title}</div>
        ${deadline?`<div style="font-size:11px;color:#888;margin-top:8px">Feedback closes ${deadline}</div>`:''}
      </div>
      <div style="font-size:11px;color:#888;text-align:center;margin-bottom:14px;background:#FFF8E7;border:1px solid #F6D860;border-radius:8px;padding:7px 10px">👆 Tap the stars below to rate (both required)</div>
      <div style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;color:#555;margin-bottom:8px">Overall lecture rating <span id="lf-r1-check" style="color:#1E8449;font-weight:700"></span></div>
        <div style="display:flex;gap:8px;justify-content:center">${[1,2,3,4,5].map(i=>`<span id="lf-star1-${i}" onclick="setLectureRating(1,${i})" style="font-size:34px;cursor:pointer;opacity:.25;transition:all .12s;transform:scale(1)">⭐</span>`).join('')}</div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;color:#555;margin-bottom:8px">Clarity of explanation <span id="lf-r2-check" style="color:#1E8449;font-weight:700"></span></div>
        <div style="display:flex;gap:8px;justify-content:center">${[1,2,3,4,5].map(i=>`<span id="lf-star2-${i}" onclick="setLectureRating(2,${i})" style="font-size:34px;cursor:pointer;opacity:.25;transition:all .12s;transform:scale(1)">⭐</span>`).join('')}</div>
      </div>
      <div style="margin-bottom:18px">
        <div style="font-size:13px;font-weight:600;color:#555;margin-bottom:8px">What was unclear? Any questions?</div>
        <textarea id="lf-comment" rows="3" placeholder="Optional — write anything you want Gawad to know..." style="width:100%;padding:10px 12px;border-radius:10px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;resize:none;line-height:1.5;box-sizing:border-box"></textarea>
      </div>
      <button id="lf-submit-btn" onclick="submitLectureFeedback()" style="width:100%;padding:15px;border-radius:14px;border:none;background:linear-gradient(135deg,#1E8449,#27AE60);color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit">Submit Feedback</button>
      <button onclick="closeFeedbackPopup()" style="width:100%;margin-top:10px;padding:12px;border-radius:12px;border:.5px solid #e0e0d8;background:#fff;color:#aaa;font-size:13px;cursor:pointer;font-family:inherit">Maybe later</button>
    </div>`;
  document.body.appendChild(overlay);
}

function setLectureRating(which,val){
  if(which===1){STATE._lectureRating1=val;[1,2,3,4,5].forEach(i=>{const el=document.getElementById('lf-star1-'+i);if(el){el.style.opacity=i<=val?'1':'0.25';el.style.transform=i<=val?'scale(1.1)':'scale(1)';}});const chk=document.getElementById('lf-r1-check');if(chk)chk.textContent='✓ '+val+'/5';}
  else{STATE._lectureRating2=val;[1,2,3,4,5].forEach(i=>{const el=document.getElementById('lf-star2-'+i);if(el){el.style.opacity=i<=val?'1':'0.25';el.style.transform=i<=val?'scale(1.1)':'scale(1)';}});const chk=document.getElementById('lf-r2-check');if(chk)chk.textContent='✓ '+val+'/5';}
}
function closeLecturePopup(){const el=document.getElementById('lecture-popup-overlay');if(el)el.remove();STATE._attendanceType=null;}
function closeFeedbackPopup(){const el=document.getElementById('feedback-popup-overlay');if(el)el.remove();}

// ── Dashboard: render Lectures tab ────────────────────────────────────────
function renderDashLectures(students,groups){
  const lectures=STATE.dashLectures||[];
  const attendance=STATE.dashAttendance||[];
  const feedback=STATE.dashLectureFeedback||[];
  const d=STATE.dashLectureDraft;

  // Attendance count per lecture
  const attMap={};attendance.forEach(a=>{if(!attMap[a.lectureId])attMap[a.lectureId]=0;attMap[a.lectureId]++;});
  // Feedback count per lecture
  const fbMap={};feedback.forEach(f=>{if(!fbMap[f.lectureId])fbMap[f.lectureId]=0;fbMap[f.lectureId]++;});
  // Avg ratings per lecture
  const ratingMap={};feedback.forEach(f=>{if(!ratingMap[f.lectureId])ratingMap[f.lectureId]={r1:0,r2:0,count:0};ratingMap[f.lectureId].r1+=f.ratingOverall||0;ratingMap[f.lectureId].r2+=f.ratingClarity||0;ratingMap[f.lectureId].count++;});

  const lectureCards=lectures.length===0
    ?'<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No lectures yet. Create your first one below.</div>'
    :lectures.map(lec=>{
      const attCount=attMap[lec.id]||0;
      const fbCount=fbMap[lec.id]||0;
      const rm=ratingMap[lec.id];
      const avgOverall=rm&&rm.count?Math.round(rm.r1/rm.count*10)/10:null;
      const avgClarity=rm&&rm.count?Math.round(rm.r2/rm.count*10)/10:null;
      const now=new Date().toISOString();
      const fbExpired=lec.feedbackDeadline&&lec.feedbackDeadline<now;
      return`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:10px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px">
          <div style="flex:1;min-width:0">
            <div style="font-size:14px;font-weight:600;color:#1a1a1a;margin-bottom:4px">${esc(lec.title)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 8px;border-radius:10px;font-weight:500">${esc(lec.groupCode)}</span>
              <span style="font-size:10px;background:${lec.checkinOpen?'#D5F5E3':'#f0f0eb'};color:${lec.checkinOpen?'#186A3B':'#888'};padding:1px 8px;border-radius:10px;font-weight:500">${lec.checkinOpen?'🟢 Check-in Open':'⚫ Check-in Closed'}</span>
              <span style="font-size:10px;background:${lec.feedbackOpen&&!fbExpired?'#FAEEDA':'#f0f0eb'};color:${lec.feedbackOpen&&!fbExpired?'#854F0B':'#888'};padding:1px 8px;border-radius:10px;font-weight:500">${lec.feedbackOpen&&!fbExpired?'⭐ Feedback Open':fbExpired?'✅ Feedback Closed':'— Feedback Off'}</span>
            </div>
          </div>
          <button onclick="deleteLecture('${lec.id}')" style="padding:5px 8px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit;flex-shrink:0">🗑️</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;margin-bottom:10px">
${(()=>{const onlineCount=(STATE.dashAttendance||[]).filter(a=>a.lectureId===lec.id&&a.attendanceType==='online').length;const offlineCount=(STATE.dashAttendance||[]).filter(a=>a.lectureId===lec.id&&a.attendanceType==='offline').length;const unknownCount=attCount-onlineCount-offlineCount;return `<div style="background:#EBF5FB;border-radius:8px;padding:8px;text-align:center;grid-column:span 1"><div style="font-size:16px;font-weight:700;color:#1A5276">${attCount}</div><div style="font-size:10px;color:#888;margin-bottom:4px">Total Present</div><div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap">${onlineCount?`<span style="font-size:9px;background:#EBF5FB;color:#1A5276;border:.5px solid #AED6F1;padding:1px 5px;border-radius:6px">💻 ${onlineCount}</span>`:""}${offlineCount?`<span style="font-size:9px;background:#F4ECF7;color:#6C3483;border:.5px solid #D7BDE2;padding:1px 5px;border-radius:6px">🏫 ${offlineCount}</span>`:""}${unknownCount>0?`<span style="font-size:9px;background:#f5f5f0;color:#888;border:.5px solid #d0d0d0;padding:1px 5px;border-radius:6px">— ${unknownCount}</span>`:""}</div></div>`;})()}
          <div style="background:#f5f5f0;border-radius:8px;padding:8px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">${fbCount}</div><div style="font-size:10px;color:#888">Feedback</div></div>
          <div style="background:#FAEEDA;border-radius:8px;padding:8px;text-align:center"><div style="font-size:16px;font-weight:700;color:#854F0B">${avgOverall?avgOverall+'⭐':'—'}</div><div style="font-size:10px;color:#888">Overall</div></div>
          <div style="background:#D5F5E3;border-radius:8px;padding:8px;text-align:center"><div style="font-size:16px;font-weight:700;color:#186A3B">${avgClarity?avgClarity+'⭐':'—'}</div><div style="font-size:10px;color:#888">Clarity</div></div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button onclick="toggleLectureCheckin('${lec.id}',${lec.checkinOpen})" style="flex:1;padding:8px;border-radius:8px;border:none;background:${lec.checkinOpen?'#FCEBEB':'#D5F5E3'};color:${lec.checkinOpen?'#A32D2D':'#186A3B'};font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;min-width:110px">${lec.checkinOpen?'🔴 Close Check-in':'🟢 Open Check-in'}</button>
          ${!lec.feedbackOpen||fbExpired?`<button onclick="openLectureFeedback('${lec.id}')" style="flex:1;padding:8px;border-radius:8px;border:none;background:#FAEEDA;color:#854F0B;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;min-width:110px">⭐ Open Feedback</button>`:`<button onclick="closeLectureFeedback('${lec.id}')" style="flex:1;padding:8px;border-radius:8px;border:none;background:#f0f0eb;color:#888;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;min-width:110px">Close Feedback</button>`}
          <button onclick="showLectureAttendance('${lec.id}')" style="padding:8px 12px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;cursor:pointer;font-family:inherit">👥 List</button>
        </div>
      </div>`;
    }).join('');

  return`<div style="padding:14px">
    <div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">📝 Create Lecture</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
      <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Lecture Title *</label><input type="text" value="${esc(d.title)}" oninput="STATE.dashLectureDraft.title=this.value" placeholder="e.g. Lecture 5 — SU 12" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"></div>
      <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Group Code *</label><select onchange="STATE.dashLectureDraft.groupCode=this.value" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box;color:#1a1a1a"><option value="">Select group...</option>${(STATE.dashGroups||[]).map(g=>`<option value="${esc(g.code)}" ${d.groupCode===g.code?"selected":""}>${esc(g.code)}</option>`).join("")}</select></div>
    </div>
    <button onclick="createLecture()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;margin-bottom:18px">📝 Create Lecture</button>
    <div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">ALL LECTURES (${lectures.length})</div>
    ${lectureCards}
  </div>`;
}

// ── Show attendance list modal ─────────────────────────────────────────────
function showLectureAttendance(lectureId){
  STATE._lectureModalTab=STATE._lectureModalTab||'attendance';
  const lec=(STATE.dashLectures||[]).find(l=>l.id===lectureId);
  const records=(STATE.dashAttendance||[]).filter(a=>a.lectureId===lectureId);
  const fbRecords=(STATE.dashLectureFeedback||[]).filter(f=>f.lectureId===lectureId);
  const overlay=document.createElement('div');
  overlay.id='attendance-modal-overlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10500;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .15s ease';
  overlay.onclick=function(e){if(e.target===overlay)overlay.remove();};
  window._renderLectureModal=function(tab){
    STATE._lectureModalTab=tab;
    const body=document.getElementById('lecture-modal-body');
    const tabs=document.getElementById('lecture-modal-tabs');
    if(tabs){tabs.querySelectorAll('button').forEach(b=>{const isA=b.dataset.tab===tab;b.style.background=isA?'#1A5276':'#f5f5f0';b.style.color=isA?'#fff':'#555';});}
    if(!body)return;
    if(tab==='attendance'){
      const rows=records.map(r=>{
        const time=r.checkedInAt?new Date(r.checkedInAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
        const attType=r.attendanceType==='online'?'💻 Online':r.attendanceType==='offline'?'🏫 In-Person':'';const attBadge=attType?'<span style="font-size:10px;background:'+(r.attendanceType==='online'?'#EBF5FB':'#F4ECF7')+';color:'+(r.attendanceType==='online'?'#1A5276':'#6C3483')+';padding:1px 7px;border-radius:8px;font-weight:500;margin-left:4px">'+attType+'</span>':'';return'<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:.5px solid #f0f0eb"><div style="width:26px;height:26px;border-radius:50%;background:#D5F5E3;color:#186A3B;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0">\u2713</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500;color:#1a1a1a;display:flex;align-items:center;flex-wrap:wrap;gap:2px">'+esc(r.studentName||'Student')+attBadge+'</div><div style="font-size:11px;color:#888">'+esc(r.studentId||'')+' \u00B7 '+time+'</div></div></div>';
      }).join('');
      body.innerHTML=records.length?rows:'<div style="text-align:center;padding:30px;color:#aaa;font-size:13px">No students checked in yet.</div>';
    }else{
      const avgO=fbRecords.length?Math.round(fbRecords.reduce((a,f)=>a+(f.ratingOverall||0),0)/fbRecords.length*10)/10:0;
      const avgC=fbRecords.length?Math.round(fbRecords.reduce((a,f)=>a+(f.ratingClarity||0),0)/fbRecords.length*10)/10:0;
      const summary=fbRecords.length?'<div style="display:flex;gap:8px;margin-bottom:12px"><div style="flex:1;background:#FAEEDA;border-radius:10px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:700;color:#854F0B">'+avgO+'\u2B50</div><div style="font-size:10px;color:#888">Avg Overall</div></div><div style="flex:1;background:#D5F5E3;border-radius:10px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:700;color:#186A3B">'+avgC+'\u2B50</div><div style="font-size:10px;color:#888">Avg Clarity</div></div></div>':'';
      const rows=fbRecords.map(f=>{
        const time=f.submittedAt?new Date(f.submittedAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
        return'<div style="padding:11px 0;border-bottom:.5px solid #f0f0eb"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:'+(f.comment?'6px':'0')+'"><div style="min-width:0"><div style="font-size:13px;font-weight:500;color:#1a1a1a">'+esc(f.studentName||'Student')+'</div><div style="font-size:10px;color:#888">'+esc(f.studentId||'')+' \u00B7 '+time+'</div></div><div style="text-align:right;flex-shrink:0"><div style="font-size:11px;background:#FAEEDA;color:#854F0B;padding:2px 8px;border-radius:10px;font-weight:600;margin-bottom:3px;display:inline-block">'+(f.ratingOverall||0)+'\u2B50 overall</div><br><div style="font-size:11px;background:#D5F5E3;color:#186A3B;padding:2px 8px;border-radius:10px;font-weight:600;display:inline-block">'+(f.ratingClarity||0)+'\u2B50 clarity</div></div></div>'+(f.comment?'<div style="font-size:12px;color:#444;line-height:1.5;background:#f8f8f6;border-radius:8px;padding:8px 10px;margin-top:4px">\u201C'+esc(f.comment)+'\u201D</div>':'')+'</div>';
      }).join('');
      body.innerHTML=summary+(fbRecords.length?rows:'<div style="text-align:center;padding:30px;color:#aaa;font-size:13px">No feedback submitted yet.</div>');
    }
  };
  overlay.innerHTML='<div style="background:#fff;border-radius:18px;width:100%;max-width:460px;max-height:85vh;display:flex;flex-direction:column;box-shadow:0 24px 64px rgba(0,0,0,.25);animation:slideUp .2s ease"><div style="background:linear-gradient(135deg,#1A5276,#2980B9);padding:18px 20px;border-radius:18px 18px 0 0;display:flex;align-items:center;justify-content:space-between;flex-shrink:0"><div><div style="font-size:16px;font-weight:700;color:#fff">'+esc(lec?lec.title:'Lecture')+'</div><div style="font-size:12px;color:rgba(255,255,255,.8);margin-top:2px">'+records.length+' present \u00B7 '+fbRecords.length+' feedback</div></div><button onclick="document.getElementById(&quot;attendance-modal-overlay&quot;).remove()" style="background:rgba(255,255,255,.2);border:none;color:#fff;font-size:20px;cursor:pointer;border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center">&times;</button></div><div id="lecture-modal-tabs" style="display:flex;gap:8px;padding:12px 14px 0;flex-shrink:0"><button data-tab="attendance" onclick="_renderLectureModal(&quot;attendance&quot;)" style="flex:1;padding:8px;border-radius:8px;border:none;background:#1A5276;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">\u{1F465} Attendance ('+records.length+')</button><button data-tab="feedback" onclick="_renderLectureModal(&quot;feedback&quot;)" style="flex:1;padding:8px;border-radius:8px;border:none;background:#f5f5f0;color:#555;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">\u2B50 Feedback ('+fbRecords.length+')</button></div><div id="lecture-modal-body" style="padding:14px;overflow-y:auto;flex:1"></div></div>';
  document.body.appendChild(overlay);
  window._renderLectureModal(STATE._lectureModalTab);
}

