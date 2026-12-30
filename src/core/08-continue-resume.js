// ═══ BATCH 2026-12-21-02 — ported from CMA: continue-lesson card + resumable lesson quizzes ═══
// Loads after the main script. Each wrapper calls the original first, and everything runs in
// try/catch, so a failure here can never break the app. To remove: delete this block.
(function(){
  'use strict';
  function safe(fn){try{return fn();}catch(e){try{console.warn('[phase2a]',e);}catch(_){}}}

  // ── 1) Continue-lesson card on Home ─────────────────────────────────────────
  var LAST_KEY='fmaa-last-lesson';
  function uidKey(){return (STATE.user&&STATE.user.uid)||'anon';}
  function lastKey(){return LAST_KEY+':'+uidKey();}
  function remember(id){try{localStorage.setItem(lastKey(),id);}catch(_){}}
  if(typeof studyGo==='function'){
    var _studyGo=studyGo;
    studyGo=function(secId,lessonId){ if(lessonId)safe(function(){remember(lessonId);}); return _studyGo.apply(this,arguments); };
  }
  function continueTarget(){
    var all=[];S.forEach(function(sec){sec.lessons.forEach(function(l){all.push({sec:sec,l:l});});});
    if(!all.length)return null;
    var last=null;try{last=localStorage.getItem(lastKey());}catch(_){}
    var done=(STATE.progress&&STATE.progress.done)||[];
    if(!last&&done.length)last=done[done.length-1];
    var at=all.findIndex(function(x){return x.l.id===last;});
    var order=at>=0?all.slice(at).concat(all.slice(0,at)):all;
    var hit=order.find(function(x){return !lessonDone(x.l.id);});
    if(!hit)return null;
    return {sec:hit.sec,lesson:hit.l,started:done.length>0||hit.l.id===last};
  }
  function openLesson(secId,lessonId){ navTo('study'); setTimeout(function(){studyGo(secId,lessonId);},0); }
  window.openContinueLesson=openLesson;
  function cardHTML(){
    var t=continueTarget();
    if(!t){
      return '<div class="card continue-card"><div class="continue-kicker">ALL LESSONS COMPLETED</div>'+
        '<div class="continue-title">Keep it fresh with practice questions</div>'+
        '<button class="btn continue-btn" onclick="navTo(\'quiz-mode-select\')">Go to Practice</button></div>';
    }
    return '<div class="card continue-card">'+
      '<div class="continue-kicker" style="color:'+(t.sec.strong||'var(--brand-2)')+'">'+(t.started?'CONTINUE':'START HERE')+' · '+esc(String(t.sec.title||'').toUpperCase())+'</div>'+
      '<div class="continue-title">'+esc(t.lesson.title)+'</div>'+
      (t.lesson.dur?'<div class="continue-meta">'+esc(t.lesson.dur)+'</div>':'')+
      '<button class="btn continue-btn" onclick="openContinueLesson('+Number(t.sec.id)+',\''+String(t.lesson.id).replace(/[^\w-]/g,'')+'\')">'+(t.started?'Continue lesson':'Start first lesson')+'</button></div>';
  }
  if(typeof renderIntro==='function'){
    var _renderIntro=renderIntro;
    renderIntro=function(){
      var out=_renderIntro.apply(this,arguments);
      return safe(function(){
        if(typeof out!=='string'||isInstructor())return out;
        var mark='<!-- BATCH 2026-08-25-01: streak-at-risk nudge';
        var i=out.indexOf(mark);
        if(i<0)return out;
        return out.slice(0,i)+cardHTML()+out.slice(i);
      })||out;
    };
  }

  // ── 2) Resumable lesson quizzes ────────────────────────────────────────────
  // A small draft is saved in localStorage after every answer / jump / skip. Leaving the quiz by
  // any route keeps it; starting that lesson's quiz again offers to resume (same questions, same
  // order, same answers). The score is written only on submit (unchanged) and the draft is then
  // deleted. Per student, per device, expires after 14 days. Nothing goes to Firestore.
  var QD_MAX_AGE=14*24*60*60*1000;
  function qdKey(lessonId){return 'fmaa-qd:'+uidKey()+':'+lessonId;}
  function qdRead(lessonId){
    return safe(function(){
      var raw=localStorage.getItem(qdKey(lessonId));if(!raw)return null;
      var d=JSON.parse(raw);
      if(!d||!Array.isArray(d.questions)||!d.questions.length||Date.now()-d.savedAt>QD_MAX_AGE){localStorage.removeItem(qdKey(lessonId));return null;}
      return d;
    })||null;
  }
  function qdClear(lessonId){safe(function(){localStorage.removeItem(qdKey(lessonId));});}
  function qdActive(qs){return qs&&qs.lessonId&&!qs.isRetry&&!qs.done&&STATE.tab==='quiz-session';}
  function qdSave(){
    var qs=STATE.quizState;if(!qdActive(qs))return;
    var answers=[];for(var k=0;k<qs.questions.length;k++)answers[k]=qs.answers[k]||null;
    var d={savedAt:Date.now(),sId:qs.sId,lessonId:qs.lessonId,questions:qs.questions,idx:qs.idx,answers:answers,questionTimes:qs.questionTimes||[]};
    try{localStorage.setItem(qdKey(qs.lessonId),JSON.stringify(d));}catch(_){}
  }
  ['selectAnswer','goToQuestion','skipQuestion'].forEach(function(name){
    var orig=window[name];if(typeof orig!=='function')return;
    window[name]=function(){var r=orig.apply(this,arguments);safe(qdSave);return r;};
  });
  if(typeof finishQuizSession==='function'){
    var _finish=finishQuizSession;
    finishQuizSession=function(){
      var lid=STATE.quizState&&STATE.quizState.lessonId,retry=STATE.quizState&&STATE.quizState.isRetry;
      var r=_finish.apply(this,arguments);
      if(lid&&!retry)qdClear(lid);
      return r;
    };
  }
  if(typeof doLessonQuiz==='function'){
    var _doLessonQuiz=doLessonQuiz;
    doLessonQuiz=async function(lessonId){
      var d=qdRead(lessonId);
      var n=d?d.answers.filter(function(a){return a&&a.selected!=null;}).length:0;
      if(d&&n>0&&n<d.questions.length){
        var resume=await showModal({icon:'📝',title:'Resume your quiz?',
          body:'You answered '+n+' of '+d.questions.length+' questions. Pick up where you left off, or start a fresh quiz.',
          confirmText:'Resume',cancelText:'Start over',type:'info',dismissable:false});
        if(resume){
          var idx=Math.min(Math.max(d.idx|0,0),d.questions.length-1);
          var qs={sId:d.sId,lessonId:d.lessonId,questions:d.questions,idx:idx,selected:null,answers:d.answers.map(function(a){return a||undefined;}),
            isRetry:false,quizStartTime:Date.now(),qTimerStart:null,qTimerElapsed:null,questionTimes:d.questionTimes||[]};
          var answered=!!(qs.answers[idx]&&qs.answers[idx].selected!=null);
          qs.qTimerStart=answered?null:Date.now();
          qs.qTimerElapsed=answered?(qs.questionTimes[idx]||0):null;
          STATE.quizState=qs;
          startStudyTimer('quiz-'+lessonId);STATE.tab='quiz-session';render();
          return;
        }
        qdClear(lessonId);
      }else if(d){qdClear(lessonId);}
      return _doLessonQuiz.apply(this,arguments);
    };
  }
})();
