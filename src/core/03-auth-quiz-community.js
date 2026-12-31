// ─── AUTH FUNCTIONS ────────────────────────────────────────────────────────────
async function login(){
  let email=document.getElementById('auth-email')?.value?.trim()||'';
  let pw=document.getElementById('auth-pw')?.value||'';
  if(!email||!pw){
    // BATCH 2026-08-24-01 (#1) — Chrome autofill commit race: on a dynamically
    // rendered form, the browser can paint autofilled values a beat before it
    // actually commits them to the DOM's .value property. If the user's first
    // interaction is the submit click, we can read "" even though the fields
    // look filled. Recheck once after a short delay before rejecting.
    await new Promise(r=>setTimeout(r,80));
    email=document.getElementById('auth-email')?.value?.trim()||'';
    pw=document.getElementById('auth-pw')?.value||'';
  }
  if(!email||!pw){showToast('Please enter your email and password.','warning');return;}
  STATE.authLoading=true;STATE.authError='';render();
  try{await auth.signInWithEmailAndPassword(email,pw);}
  catch(e){STATE.authLoading=false;STATE.authError=e.code==='auth/user-not-found'||e.code==='auth/wrong-password'?'Incorrect email or password. Please try again.':'Error: '+e.message;render();}
}
async function signup(){
  let email=document.getElementById('auth-email')?.value?.trim()||'';
  let pw=document.getElementById('auth-pw')?.value||'';
  if(!email||!pw){
    // BATCH 2026-08-24-01 (#1) — see note in login(): recheck once for the
    // Chrome autofill commit race before showing the empty-fields warning.
    await new Promise(r=>setTimeout(r,80));
    email=document.getElementById('auth-email')?.value?.trim()||'';
    pw=document.getElementById('auth-pw')?.value||'';
  }
  if(!email||!pw){showToast('Please enter your email and password.','warning');return;}
  if(pw.length<6){showToast('Password must be at least 6 characters.','warning');return;}
  STATE.authLoading=true;STATE.authError='';render();
  try{await auth.createUserWithEmailAndPassword(email,pw);}
  catch(e){STATE.authLoading=false;STATE.authError=e.code==='auth/email-already-in-use'?'This email is already registered. Try logging in instead.':'Error: '+e.message;render();}
}
async function logout(){
  const ok=await showModal({icon:'👋',title:'Log out?',body:'Your progress is saved in the cloud.',type:'warning',confirmText:'Log Out',cancelText:'Cancel'});
  if(!ok)return;
  await auth.signOut();STATE.user=null;STATE.tab='login';render();
}

// ─── MARK DONE ────────────────────────────────────────────────────────────────
// BATCH 2026-08-25-01: one-time milestone toasts (lesson-count and % thresholds)
function _loadMilestonesFired(){try{return JSON.parse(localStorage.getItem('fmaa-milestones-v1')||'[]');}catch{return[];}}
function _saveMilestonesFired(arr){try{localStorage.setItem('fmaa-milestones-v1',JSON.stringify(arr));}catch{}}
function checkMilestones(doneCount){
  const fired=_loadMilestonesFired();
  const pct=Math.round(doneCount/TOTAL_LESSONS*100);
  const checks=[
    {id:'lessons-10',cond:doneCount>=10,msg:'🎉 10 lessons done — great momentum!'},
    {id:'lessons-20',cond:doneCount>=20,msg:'🎉 20 lessons done — over halfway on units!'},
    {id:'lessons-30',cond:doneCount>=30,msg:'🎉 30 lessons done — almost there!'},
    {id:'pct-50',cond:pct>=50,msg:'🚀 50% of the course complete!'},
    {id:'pct-100',cond:pct>=100,msg:'🏆 All lessons complete! Time to focus on quizzes and the mock exam.'}
  ];
  let delay=1600;
  checks.forEach(c=>{if(c.cond&&!fired.includes(c.id)){fired.push(c.id);setTimeout(()=>showToast(c.msg,'success',4200),delay);delay+=600;}});
  if(fired.length)_saveMilestonesFired(fired);
}
function markDone(lid){
  const p=STATE.progress;const done=lessonDone(lid);
  if(done){studyGo(STATE.sectId,null);}
  else{
    const newDone=[...p.done,lid];saveProg({...p,done:newDone});updateStreak();syncLeaderboard();
    checkMilestones(newDone.length);
    // Undo toast (5s window)
    const toast=document.createElement('div');
    toast.id='undo-mark-toast';
    toast.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#1a1a1a;color:#fff;padding:12px 18px;border-radius:10px;font-size:13px;z-index:12000;display:flex;align-items:center;gap:14px;box-shadow:0 8px 24px rgba(0,0,0,.25);animation:slideUp .2s ease';
    toast.innerHTML=`<span>✓ Marked complete</span><button style="background:#EF9F27;border:none;color:#1a1a1a;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit" onclick="undoMarkDone('${lid}');document.getElementById('undo-mark-toast')?.remove()">Undo</button>`;
    document.body.appendChild(toast);
    if(_undoMarkDoneTimer)clearTimeout(_undoMarkDoneTimer);
    _undoMarkDoneTimer=setTimeout(()=>{const t=document.getElementById('undo-mark-toast');if(t)t.remove();_undoMarkDoneTimer=null;},5000);
    const nx=getNextLesson(STATE.sectId,lid);if(nx){studyGo(nx.sec.id,nx.lesson.id);}else{studyGo(STATE.sectId,null);}
  }
}

// ─── QUIZ FUNCTIONS ────────────────────────────────────────────────────────────
async function doLessonQuiz(lessonId){
  const sec=S.find(s=>s.lessons.some(l=>l.id===lessonId));if(!sec)return;
  await ensureQuizzes(sec.id);
  const lesson=sec.lessons.find(l=>l.id===lessonId);
  if(!lesson||!lesson.quizzes||lesson.quizzes.length===0){showToast('Quiz for this lesson is being prepared. Check back soon!','info');return;}
  const questions=shuffle([...lesson.quizzes]).slice(0,LESSON_QUIZ_LEN).map(shuffleQuestionOptions);
  STATE.quizState={sId:sec.id,lessonId,questions,idx:0,selected:null,answers:[],isRetry:false,quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
  startStudyTimer('quiz-'+lessonId);STATE.tab='quiz-session';render();
}
async function buildQuizModeQuestions(sectionId){
  const allQ=[];
  const sections=sectionId?S.filter(s=>s.id===sectionId):S;
  for(const sec of sections){await ensureQuizzes(sec.id);sec.lessons.forEach(l=>{(l.quizzes||[]).forEach(q=>{if(isValidQuestion(q))allQ.push({...q,lessonTitle:l.title,sectionTitle:sec.title,secEmoji:sec.emoji,secBar:sec.bar,secBg:sec.bg,secText:sec.text,secStrong:sec.strong});});});}
  return allQ;
}
async function startQuizMode(sectionId,count){
  STATE.tab='loading';render();
  try{
    const allQ=await buildQuizModeQuestions(sectionId);
    if(allQ.length===0){showToast('No quiz questions available yet. Check back soon!','info');STATE.tab='quiz-mode-select';render();return;}
    const questions=shuffle(allQ).slice(0,Math.min(count,allQ.length)).map(shuffleQuestionOptions);
    STATE.quizMode={active:true,sectionId,idx:0,questions,answers:[],selected:null,done:false,quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
    STATE.tab='quiz-mode';render();
  }catch(e){
    console.error('startQuizMode failed:',e);
    showToast('Something went wrong loading the quiz. Please try again.','error');
    STATE.tab='quiz-mode-select';render();
  }
}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function isValidQuestion(q){return !!(q&&Array.isArray(q.o)&&q.o.length>=2&&typeof q.a==='number'&&q.a>=0&&q.a<q.o.length&&typeof q.q==='string'&&q.q);}
function shuffleQuestionOptions(q){
  if(!isValidQuestion(q))return q; // defensive: skip malformed entries instead of throwing
  // Create index array [0,1,2,3], shuffle it, remap options and correct answer
  const idx=[0,1,2,3].slice(0,q.o.length);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  const newOpts=idx.map(i=>q.o[i]);
  const newA=idx.indexOf(q.a);
  const newWrongWhy={};
  if(q.wrongWhy){for(const[k,v]of Object.entries(q.wrongWhy)){const newK=idx.indexOf(Number(k));if(newK>=0)newWrongWhy[newK]=v;}}
  return{...q,o:newOpts,a:newA,wrongWhy:Object.keys(newWrongWhy).length?newWrongWhy:q.wrongWhy};
}
// ── Quiz-session answers are index-keyed: answers[i] = {selected,correct[,skipped]}
//    or undefined (not yet reached). This lets students jump freely via the
//    question-map navigator while every question keeps its own recorded state.
function qsAnswered(qs,k){const a=qs&&qs.answers[k];return !!(a&&a.selected!=null);}
function qsFirstOpen(qs){for(let k=0;k<qs.questions.length;k++){if(!qsAnswered(qs,k))return k;}return -1;}
function selectAnswer(i){
  if(STATE.tab==='quiz-session'){
    const qs=STATE.quizState;if(!qs)return;
    if(qsAnswered(qs,qs.idx))return; // already answered → read-only reveal
    const correct=(i===qs.questions[qs.idx].a);
    const elapsed=qs.qTimerStart?Date.now()-qs.qTimerStart:0;
    const answers=qs.answers.slice();answers[qs.idx]={selected:i,correct};
    const qt=(qs.questionTimes||[]).slice();qt[qs.idx]=(qt[qs.idx]||0)+elapsed;
    STATE.quizState={...qs,answers,questionTimes:qt,qTimerElapsed:qt[qs.idx]};stopQTimer();render();
  }
  else if(STATE.tab==='quiz-mode'){if(STATE.quizMode.selected!==null)return;const elapsed=STATE.quizMode.qTimerStart?Date.now()-STATE.quizMode.qTimerStart:0;STATE.quizMode={...STATE.quizMode,selected:i,qTimerElapsed:elapsed};stopQTimer();render();}
}
// ── Question-map navigator: jump to any question ─────────────────────────────
function goToQuestion(i){
  const qs=STATE.quizState;if(!qs)return;
  if(i<0||i>=qs.questions.length||i===qs.idx)return;
  const qt=(qs.questionTimes||[]).slice();
  // bank time spent on the current still-open question before leaving it
  if(!qsAnswered(qs,qs.idx)&&qs.qTimerStart){qt[qs.idx]=(qt[qs.idx]||0)+(Date.now()-qs.qTimerStart);}
  const answered=qsAnswered(qs,i);
  STATE.quizState={...qs,idx:i,questionTimes:qt,qTimerStart:answered?null:Date.now(),qTimerElapsed:answered?(qt[i]||0):null};
  render();
}
function skipQuestion(){
  const qs=STATE.quizState;if(!qs)return;
  const answers=qs.answers.slice();
  if(!answers[qs.idx])answers[qs.idx]={selected:null,correct:false,skipped:true};
  const qt=(qs.questionTimes||[]).slice();qt[qs.idx]=(qt[qs.idx]||0)+(qs.qTimerStart?Date.now()-qs.qTimerStart:(qs.qTimerElapsed||0));
  const ns={...qs,answers,questionTimes:qt};
  if(qs.idx+1>=qs.questions.length){STATE.quizState=ns;finishOrRevisit();return;}
  const ni=qs.idx+1;const answered=qsAnswered(ns,ni);
  STATE.quizState={...ns,idx:ni,qTimerStart:answered?null:Date.now(),qTimerElapsed:answered?(qt[ni]||0):null};
  render();
}
function finishOrRevisit(){
  const qs=STATE.quizState;let open=-1;
  for(let k=0;k<qs.questions.length;k++){if(k!==qs.idx&&!qsAnswered(qs,k)){open=k;break;}}
  if(open>=0){const qt=(qs.questionTimes||[]).slice();showToast('Revisiting skipped questions…','info',1500);STATE.quizState={...qs,idx:open,questionTimes:qt,qTimerStart:Date.now(),qTimerElapsed:null};render();return;}
  finishQuizSession();
}
function jumpToUnanswered(){finishOrRevisit();}
function finishQuizSession(){
  const qs=STATE.quizState;
  // Normalise sparse array: any untouched slot counts as wrong (Gawad decision #9=A)
  const newAnswers=[];for(let k=0;k<qs.questions.length;k++){newAnswers[k]=qs.answers[k]||{selected:null,correct:false,skipped:true};}
  const rightCount=newAnswers.filter(a=>a&&a.correct).length;
  endStudyTimer();
  if(qs.isRetry){
    const p=STATE.progress;const ls={...(p.lessonScores||{})};
    qs.questions.forEach((q,i)=>{if(newAnswers[i]?.correct&&q._lessonId!=null&&q._ansIdx!=null){const entry=ls[q._lessonId];if(entry&&entry.answers){const updatedAnswers=[...entry.answers];updatedAnswers[q._ansIdx]=q.a;const newCorrect=updatedAnswers.filter((a,idx)=>{const qz=S.flatMap(s=>s.lessons).find(l=>l.id===q._lessonId)?.quizzes?.[idx];return qz&&a===qz.a;}).length;ls[q._lessonId]={...entry,answers:updatedAnswers,correct:newCorrect};}}});
    saveProg({...p,lessonScores:ls,mcqTotal:p.mcqTotal+qs.questions.length,mcqRight:p.mcqRight+rightCount});
  }else{
    const p=STATE.progress;const ls=p.lessonScores||{};const ansArr=newAnswers.map(a=>a?a.selected:null);
    saveProg({...p,lessonScores:{...ls,[qs.lessonId]:{correct:rightCount,total:qs.questions.length,answers:ansArr}},mcqTotal:p.mcqTotal+qs.questions.length,mcqRight:p.mcqRight+rightCount});
    if(qs.lessonId)addQuizAttempt(qs.lessonId,rightCount,qs.questions.length);
  }
  STATE.quizState={...qs,answers:newAnswers,done:true,quizEndTime:Date.now()};updateStreak();STATE.tab='quiz-results';render();
}
function nextQuestion(){
  const qs=STATE.quizState;if(!qs)return;
  // Current answer already recorded by selectAnswer; this button advances / finishes.
  if(qsFirstOpen(qs)===-1){finishQuizSession();return;}      // everything answered → results
  if(qs.idx+1<qs.questions.length){
    const ni=qs.idx+1;const answered=qsAnswered(qs,ni);const qt=(qs.questionTimes||[]).slice();
    STATE.quizState={...qs,idx:ni,questionTimes:qt,qTimerStart:answered?null:Date.now(),qTimerElapsed:answered?(qt[ni]||0):null};render();return;
  }
  finishOrRevisit(); // on last question but earlier ones still open
}
function nextQuizModeQuestion(){
  const qm=STATE.quizMode;const correct=qm.selected===qm.questions[qm.idx].a;const newAnswers=[...qm.answers,{selected:qm.selected,correct}];
  const p=STATE.progress;saveProg({...p,mcqTotal:p.mcqTotal+1,mcqRight:p.mcqRight+(correct?1:0)});
  if(qm.idx+1>=qm.questions.length){const qt=[...(qm.questionTimes||[]),qm.qTimerElapsed||0];STATE.quizMode={...qm,answers:newAnswers,done:true,questionTimes:qt,quizEndTime:Date.now()};updateStreak();render();}
  else{const qt=[...(qm.questionTimes||[]),qm.qTimerElapsed||0];STATE.quizMode={...qm,idx:qm.idx+1,selected:null,answers:newAnswers,questionTimes:qt,qTimerStart:Date.now(),qTimerElapsed:null};render();}
}
async function startWrongAnswersRetry(){
  const p=STATE.progress;const ls=p.lessonScores||{};const wrongQs=[];
  for(const [lid,sc] of Object.entries(ls)){if(!sc||!sc.answers)continue;const lesson=S.flatMap(s=>s.lessons).find(l=>l.id===lid);if(!lesson)continue;const sec=S.find(s=>s.lessons.some(l=>l.id===lid));if(!sec)continue;await ensureQuizzes(sec.id);sc.answers.forEach((ans,idx)=>{const q=lesson.quizzes?.[idx];if(q&&ans!==q.a){wrongQs.push({...q,_lessonId:lid,_ansIdx:idx,lessonTitle:lesson.title,sectionTitle:sec.title,secBar:sec.bar,secBg:sec.bg,secText:sec.text,secStrong:sec.strong});}});}
  if(wrongQs.length===0){showToast('No wrong answers to retry!','success');return;}
  const questions=shuffle(wrongQs).slice(0,30).map(shuffleQuestionOptions);
  STATE.quizState={sId:null,lessonId:null,questions,idx:0,selected:null,answers:[],isRetry:true,quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
  STATE.tab='quiz-session';render();
}

// ─── COMMUNITY ────────────────────────────────────────────────────────────────
const COMMUNITY_PAGE=20;
async function loadQuestions(append=false){
  if(STATE.communityLoading)return;STATE.communityLoading=true;
  if(!append){STATE.communityQuestions=[];STATE.communityLastDoc=null;STATE.communityHasMore=false;}
  try{
    let q=db.collection('fmaa-questions');
    q=q.orderBy('createdAt','desc');
    if(append&&STATE.communityLastDoc)q=q.startAfter(STATE.communityLastDoc);
    q=q.limit(COMMUNITY_PAGE+1);
    const snap=await q.get();const docs=snap.docs;STATE.communityHasMore=docs.length>COMMUNITY_PAGE;
    const pageDocs=docs.slice(0,COMMUNITY_PAGE);if(pageDocs.length)STATE.communityLastDoc=pageDocs[pageDocs.length-1];
    const mapped=pageDocs.map(d=>({id:d.id,...d.data()}));STATE.communityQuestions=append?STATE.communityQuestions.concat(mapped):mapped;
  }catch(e){console.error('Community load error:',e);showToast('Could not load questions.','error');}
  STATE.communityLoading=false;STATE.communityLoaded=true;STATE.communityLastLoadTime=Date.now();render();
}
async function loadMoreQuestions(){await loadQuestions(true);}
async function loadReplies(qId){try{const snap=await db.collection('fmaa-questions').doc(qId).collection('replies').orderBy('createdAt','asc').get();STATE.questionReplies=snap.docs.map(d=>({id:d.id,...d.data()}));render();}catch(e){console.log('Load replies error:',e);}}
async function postQuestion(){
  const title=STATE.draftTitle.trim(),body=STATE.draftBody.trim(),section=STATE.draftSection||'General';
  if(!title||!body){showToast('Please enter both a title and description.','warning');return;}
  const st=loadStudent();const btn=document.getElementById('post-q-btn');if(btn){btn.disabled=true;btn.textContent='Posting...';}
  try{const photoUrl=st?.photo&&st.photo.startsWith('http')?st.photo:'';
    await db.collection('fmaa-questions').add({title,body,section,authorId:STATE.user.uid,authorName:st?.name||STATE.user.displayName||'Student',authorPhoto:photoUrl,createdAt:new Date().toISOString(),replyCount:0,upvotes:[]});
    STATE.showAskForm=false;STATE.draftTitle='';STATE.draftBody='';STATE.draftSection='General';await loadQuestions();
  }catch(e){showToast('Error posting question: '+e.message,'error');if(btn){btn.disabled=false;btn.textContent='Post Question';}}
}
async function postReply(qId){
  const body=STATE.draftReply.trim();if(!body){showToast('Please write your reply first.','warning');return;}
  const st=loadStudent();const btn=document.getElementById('post-reply-btn');if(btn){btn.disabled=true;btn.textContent='Posting...';}
  try{const rPhotoUrl=st?.photo&&st.photo.startsWith('http')?st.photo:'';
    await db.collection('fmaa-questions').doc(qId).collection('replies').add({body,authorId:STATE.user.uid,authorName:st?.name||STATE.user.displayName||'Student',authorPhoto:rPhotoUrl,createdAt:new Date().toISOString(),isBestAnswer:false,upvotes:[]});
    await db.collection('fmaa-questions').doc(qId).update({replyCount:firebase.firestore.FieldValue.increment(1)});
    STATE.draftReply='';await loadReplies(qId);const qIdx=STATE.communityQuestions.findIndex(q=>q.id===qId);if(qIdx>-1)STATE.communityQuestions[qIdx].replyCount=(STATE.communityQuestions[qIdx].replyCount||0)+1;
  }catch(e){showToast('Error posting reply.','error');if(btn){btn.disabled=false;btn.textContent='Post Reply';}}
}
async function upvoteQuestion(qId,e){e.stopPropagation();const uid=STATE.user.uid;const q=STATE.communityQuestions.find(q=>q.id===qId);if(!q)return;const upvotes=q.upvotes||[];const newUpvotes=upvotes.includes(uid)?upvotes.filter(u=>u!==uid):[...upvotes,uid];try{await db.collection('fmaa-questions').doc(qId).update({upvotes:firebase.firestore.FieldValue[upvotes.includes(uid)?'arrayRemove':'arrayUnion'](uid)});q.upvotes=newUpvotes;render();}catch(e){console.log('Upvote error:',e);}}
async function deleteQuestion(qId,e){e.stopPropagation();const ok=await showModal({icon:'🗑️',title:'Delete Question?',body:'This will permanently remove the question and all replies.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});if(!ok)return;try{const replies=await db.collection('fmaa-questions').doc(qId).collection('replies').get();const batch=db.batch();replies.docs.forEach(d=>batch.delete(d.ref));batch.delete(db.collection('fmaa-questions').doc(qId));await batch.commit();STATE.communityQuestions=STATE.communityQuestions.filter(q=>q.id!==qId);render();}catch(e){showToast('Error deleting question.','error');}}
function openQuestion(q){STATE.questionDetail=q;STATE.tab='question-detail';STATE.questionReplies=[];render();loadReplies(q.id);}
function openQuestionById(id){const q=STATE.communityQuestions.find(x=>x.id===id);if(q)openQuestion(q);}

// ─── REPLY INTERACTIONS ─────────────────────────────────────────────────────
async function replyVote(replyId,dir){
  if(!STATE.questionDetail||!STATE.user)return;
  const qId=STATE.questionDetail.id;const uid=STATE.user.uid;
  const reply=STATE.questionReplies.find(r=>r.id===replyId);if(!reply)return;
  // Prevent self-vote
  if(reply.authorId===uid){showToast('You cannot vote on your own reply.','info');return;}
  const upvotes=[...(reply.upvotes||[])];const downvotes=[...(reply.downvotes||[])];
  if(dir==='up'){const i=upvotes.indexOf(uid);if(i>-1)upvotes.splice(i,1);else{upvotes.push(uid);const di=downvotes.indexOf(uid);if(di>-1)downvotes.splice(di,1);}}
  else{const i=downvotes.indexOf(uid);if(i>-1)downvotes.splice(i,1);else{downvotes.push(uid);const ui=upvotes.indexOf(uid);if(ui>-1)upvotes.splice(ui,1);}}
  // Optimistic update first
  const FV=firebase.firestore.FieldValue;const voteChange={};
  [['upvotes',upvotes],['downvotes',downvotes]].forEach(([k,next])=>{const had=(reply[k]||[]).includes(uid),has=next.includes(uid);if(had!==has)voteChange[k]=has?FV.arrayUnion(uid):FV.arrayRemove(uid);});
  const prevUp=[...(reply.upvotes||[])];const prevDown=[...(reply.downvotes||[])];
  reply.upvotes=upvotes;reply.downvotes=downvotes;render();
  try{
    await db.collection('fmaa-questions').doc(qId).collection('replies').doc(replyId).update(voteChange);
  }catch(e){
    // Revert on failure
    reply.upvotes=prevUp;reply.downvotes=prevDown;render();
    showToast('Vote could not be saved. Check Firestore rules allow reply writes.','error',5000);
    console.warn('replyVote error:',e);
  }
}
async function toggleBestAnswer(replyId,currentlyBest){
  if(!STATE.questionDetail||!STATE.user)return;
  const qId=STATE.questionDetail.id;
  try{
    const batch=db.batch();
    // Clear existing best answer(s)
    STATE.questionReplies.forEach(r=>{if(r.isBestAnswer&&r.id!==replyId)batch.update(db.collection('fmaa-questions').doc(qId).collection('replies').doc(r.id),{isBestAnswer:false});});
    batch.update(db.collection('fmaa-questions').doc(qId).collection('replies').doc(replyId),{isBestAnswer:!currentlyBest});
    await batch.commit();
    STATE.questionReplies.forEach(r=>{if(r.id===replyId)r.isBestAnswer=!currentlyBest;else r.isBestAnswer=false;});
    render();
  }catch(e){showToast('Could not update best answer.','error');}
}

// ─── LEADERBOARD ──────────────────────────────────────────────────────────────
async function syncLeaderboard(){
  if(!STATE.user||!db)return;const{progress}=STATE;const st=loadStudent();if(!st||!st.name)return;
  const score={name:st.name,country:st.country||'',studentId:st.studentId||'',lessons:progress.done.length,accuracy:getAcc(),mcqTotal:progress.mcqTotal||0,mcqRight:progress.mcqRight||0,streak:getStudyStreak(),updatedAt:new Date().toISOString()};
  try{await db.collection('fmaa-leaderboard').doc(STATE.user.uid).set(score);}catch(e){console.log('LB sync error',e);}
}

// ─── UPLOAD & SHEET ──────────────────────────────────────────────────────────
const SHEET_TOKEN='fmaa-7Qx2Lm9Rv4Kd8Wt3';
async function sendToSheet(data){
  try{
    const user=firebase.auth().currentUser;
    const idToken=user?await user.getIdToken():'';
    const fd=new FormData();
    fd.append('payload',JSON.stringify({...data,token:SHEET_TOKEN,idToken}));
    await fetch('https://script.google.com/macros/s/AKfycbyE1RuXoTaxpo9n2L1OK8EvvA2_iX7OwkKqRkqxjHuSExYedn2lqthrSlAK0X7rTtxj/exec',{
      method:'POST',
      mode:'no-cors',
      body:fd
    });
  }catch(e){console.log('Sheet sync error:',e);}
}
async function uploadToCloudinary(base64data){try{const res=await fetch(base64data);const blob=await res.blob();const fd=new FormData();fd.append('file',blob);fd.append('upload_preset',CLD_PRESET);const r=await fetch(`https://api.cloudinary.com/v1_1/${CLD_CLOUD}/image/upload`,{method:'POST',body:fd});const d=await r.json();return d.secure_url||null;}catch(e){console.log('Cloudinary error:',e);return null;}}

