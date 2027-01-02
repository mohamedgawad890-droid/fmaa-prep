// ═══ Resume for Quiz Mode, Mock Exam and Custom Exam ═══
// Wraps existing functions; the originals are unchanged. Drafts stay on this device, per student,
// for 14 days. Group exams are deliberately excluded. Exam timers pause while the exam is closed.
(function(){
  'use strict';
  var MAX_AGE=14*24*60*60*1000;
  var LABEL={quiz:'Practice Quiz',mock:'Mock Exam',custom:'Custom Exam'};
  function safe(fn){try{return fn();}catch(e){try{console.warn('[resume]',e);}catch(_){}}}
  function key(kind,part){return 'fmaa-rs:'+((STATE.user&&STATE.user.uid)||'anon')+':'+kind+(part?':'+part:'');}
  function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(_){}}
  function get(k){return safe(function(){return JSON.parse(localStorage.getItem(k)||'null');})||null;}
  function clear(kind){safe(function(){localStorage.removeItem(key(kind));localStorage.removeItem(key(kind,'q'));});}

  // A draft is offered only if it holds real work.
  function read(kind){
    var d=get(key(kind));if(!d)return null;
    var questions=get(key(kind,'q'));
    if(!questions||!questions.length||Date.now()-d.savedAt>MAX_AGE){clear(kind);return null;}
    d.questions=questions;
    d.count=kind==='quiz'?d.answers.length+(d.selected!=null?1:0):Object.keys(d.mcqA).length;
    return (d.count>0||(d.mcqFlagged&&d.mcqFlagged.length))?d:null;
  }

  // ── Quiz Mode ──
  function saveQuiz(){
    var qm=STATE.quizMode;
    if(!qm||!qm.active||qm.done)return;
    put(key('quiz'),{savedAt:Date.now(),sectionId:qm.sectionId,idx:qm.idx,answers:qm.answers,selected:qm.selected,
      questionTimes:qm.questionTimes,qTimerElapsed:qm.qTimerElapsed,spent:Date.now()-qm.quizStartTime});
  }
  function resumeQuiz(d){
    var answered=d.selected!=null;
    STATE.quizMode={active:true,sectionId:d.sectionId,idx:d.idx,questions:d.questions,answers:d.answers,selected:d.selected,done:false,
      quizStartTime:Date.now()-(d.spent||0),qTimerStart:Date.now(),qTimerElapsed:answered?d.qTimerElapsed:null,questionTimes:d.questionTimes||[]};
    STATE._mcqReviewMode=false;STATE.tab='quiz-mode';render();
  }

  // ── Mock and Custom exams ──
  function examKind(){
    var me=STATE.mockExam;
    if(!me||me.status!=='mcq'||me.groupExamId)return null;
    return me.isGroupExam?'custom':'mock';
  }
  function saveExam(){
    var kind=examKind();if(!kind||STATE.tab!=='mock-exam')return;
    var me=STATE.mockExam;
    var times=(me.mcqQuestionTimes||[]).slice();
    if(me.mcqQTimerStart)times[me.mcqCurr]=(times[me.mcqCurr]||0)+Math.max(0,Date.now()-me.mcqQTimerStart);
    var left=me.deadlineTs?Math.round((me.deadlineTs-nowServer())/1000):me.mcqTime;
    if(left<=0)return;
    put(key(kind),{savedAt:Date.now(),mcqA:me.mcqA,mcqFlagged:me.mcqFlagged,mcqCurr:me.mcqCurr,left:left,times:times,
      title:me.groupExamTitle||'',retakeCriteria:me.retakeCriteria||null});
  }
  function resumeExam(kind,d){
    mockClearTimers();
    var me={status:'mcq',mcqQ:d.questions,mcqA:d.mcqA,mcqFlagged:d.mcqFlagged,mcqCurr:d.mcqCurr,mcqTime:d.left,mcqInterval:null,
      results:null,navOpen:false,deadlineTs:nowServer()+d.left*1000,mcqQuestionTimes:d.times||[],mcqQTimerStart:Date.now()};
    if(kind==='custom'){me.isGroupExam=true;me.groupExamId=null;me.groupExamTitle=d.title||'Custom Exam';me.groupExamGroupCode='';me.retakeCriteria=d.retakeCriteria;}
    STATE.mockExam=me;STATE._mockReviewMode=false;STATE.tab='mock-exam';render();
    mockStartTimer();
  }

  function resume(kind){
    var d=read(kind);
    if(!d){showToast('Nothing to resume.','info');render();return;}
    if(kind==='quiz')resumeQuiz(d);else resumeExam(kind,d);
  }
  window.resumeSession=resume;
  window.discardSession=async function(kind){
    var ok=await showModal({icon:'🗑️',title:'Discard this '+LABEL[kind]+'?',body:'Your saved answers will be removed.',
      type:'warning',confirmText:'Discard',cancelText:'Keep'});
    if(ok){clear(kind);render();}
  };

  // Before a new attempt replaces a saved one, let the student choose.
  async function offer(kind){
    var d=read(kind);if(!d)return false;
    var ok=await showModal({icon:'📝',title:'Resume your '+LABEL[kind]+'?',
      body:'You answered '+d.count+' of '+d.questions.length+' questions. Resume, or start a new one and lose them.',
      type:'info',confirmText:'Resume',cancelText:'Start new',dismissable:false});
    if(ok){resume(kind);return true;}
    clear(kind);return false;
  }

  // ── Wiring ──
  function after(name,fn){
    var orig=window[name];if(typeof orig!=='function')return;
    window[name]=function(){var r=orig.apply(this,arguments);safe(fn);return r;};
  }
  function guard(name,kindOf){
    var orig=window[name];if(typeof orig!=='function')return;
    window[name]=async function(){
      var kind=kindOf.apply(null,arguments);
      if(kind&&await offer(kind))return;
      return orig.apply(this,arguments);
    };
  }
  guard('startQuizMode',function(){return 'quiz';});
  guard('startMockExam',function(){return 'mock';});
  guard('startCustomExam',function(){return 'custom';});
  guard('retakeAttempt',function(record){return record&&record.isGroupExam?'custom':null;});

  var startQuiz=window.startQuizMode;
  window.startQuizMode=async function(){
    await startQuiz.apply(this,arguments);
    safe(function(){
      var qm=STATE.quizMode;
      if(STATE.tab==='quiz-mode'&&qm&&qm.active&&!qm.answers.length&&qm.selected===null){put(key('quiz','q'),qm.questions);saveQuiz();}
    });
  };
  after('selectAnswer',function(){if(STATE.tab==='quiz-mode')saveQuiz();});
  after('nextQuizModeQuestion',function(){
    var qm=STATE.quizMode;
    if(qm&&qm.done)clear('quiz');else saveQuiz();
  });

  // Every exam start and resume goes through mockStartTimer.
  after('mockStartTimer',function(){
    var kind=examKind();if(!kind)return;
    put(key(kind,'q'),STATE.mockExam.mcqQ);saveExam();
  });
  ['mockAnswerQ','mockFlagQ','mockGoToQ'].forEach(function(name){after(name,saveExam);});
  var submit=window.mockSubmitMCQ;
  window.mockSubmitMCQ=function(){
    var kind=examKind();
    var r=submit.apply(this,arguments);
    if(kind)clear(kind);
    return r;
  };
  var nav=window.navTo;
  window.navTo=function(){safe(saveExam);return nav.apply(this,arguments);};
  setInterval(function(){safe(saveExam);},5000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')safe(saveExam);});
  window.addEventListener('pagehide',function(){safe(saveExam);});

  // ── "Unfinished" cards on the Practice and Mock Exam screens ──
  function card(kind){
    var d=read(kind);if(!d)return '';
    var left=kind==='quiz'?'':' · '+mockFmtTime(d.left)+' left';
    return '<div class="card" style="margin-bottom:12px;border:1px solid #EF9F27;background:#FEF5E7">'+
      '<div style="font-size:11px;font-weight:700;color:#8A5A0B;letter-spacing:.5px">UNFINISHED '+LABEL[kind].toUpperCase()+'</div>'+
      '<div style="font-size:13px;color:#555;margin:4px 0 10px">'+d.count+' of '+d.questions.length+' answered'+left+'</div>'+
      '<div style="display:flex;gap:8px"><button onclick="resumeSession(\''+kind+'\')" style="flex:1;min-height:44px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit">Resume</button>'+
      '<button onclick="discardSession(\''+kind+'\')" style="min-height:44px;padding:0 16px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;color:#555;font-size:13px;cursor:pointer;font-family:inherit">Discard</button></div></div>';
  }
  function withCards(name,kinds){
    var orig=window[name];if(typeof orig!=='function')return;
    window[name]=function(){
      var out=orig.apply(this,arguments);
      return safe(function(){
        var html=kinds.map(card).join('');
        return html?out.replace(/<div (?:class="scroll-area[^>]*|style="flex:1;overflow-y:auto;padding:16px")>/,function(m){return m+html;}):out;
      })||out;
    };
  }
  withCards('renderQuizModeSelect',['mock','custom','quiz']);
  withCards('renderMockIntro',['mock','custom']);
})();
