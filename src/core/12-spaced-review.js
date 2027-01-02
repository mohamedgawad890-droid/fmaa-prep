// ═══ Spaced review ═══
// A question answered wrong is due the next day. Each correct review moves it to 3 days, then 7,
// then removes it; a wrong answer anywhere sends it back to 1 day. Tracked by question id, on this
// device, per student. Wraps existing functions; the originals are unchanged.
(function(){
  'use strict';
  var DAYS=[1,3,7],SESSION_MAX=20;
  var bank=null,loading=null,failed=false;
  function safe(fn){try{return fn();}catch(e){try{console.warn('[review]',e);}catch(_){}}}
  function key(){return 'fmaa-review-v1:'+((STATE.user&&STATE.user.uid)||'anon');}
  function load(){
    var s=null;try{s=JSON.parse(localStorage.getItem(key())||'null');}catch(_){}
    return s&&s.items?s:{items:{},seeded:false};
  }
  function store(s){try{localStorage.setItem(key(),JSON.stringify(s));}catch(_){}}
  function dayStart(plus){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+(plus||0));return d.getTime();}
  function miss(q){
    if(!q||!q.id)return;
    var s=load();s.items[q.id]={box:0,due:dayStart(DAYS[0])};store(s);
  }
  function pass(q){
    if(!q||!q.id)return;
    var s=load(),it=s.items[q.id];
    if(!it||it.due>Date.now())return;
    if(it.box+1>=DAYS.length)delete s.items[q.id];
    else s.items[q.id]={box:it.box+1,due:dayStart(DAYS[it.box+1])};
    store(s);
  }
  function ids(onlyDue){
    var items=load().items,now=Date.now();
    return Object.keys(items).filter(function(id){return !onlyDue||items[id].due<=now;})
      .sort(function(a,b){return items[a].due-items[b].due;});
  }

  // ── Question bank: id → question with its section labels ──
  function loadBank(){
    if(bank)return Promise.resolve(bank);
    if(loading)return loading;
    failed=false;
    loading=(async function(){
      var map={},count=0;
      for(var i=0;i<S.length;i++){
        var sec=S[i];await ensureQuizzes(sec.id);
        sec.lessons.forEach(function(l){(l.quizzes||[]).forEach(function(q){
          if(!q.id||!isValidQuestion(q))return;
          count++;
          map[q.id]=Object.assign({},q,{lessonTitle:l.title,sectionTitle:sec.title,secBar:sec.bar,secBg:sec.bg,secText:sec.text,secStrong:sec.strong});
        });});
      }
      if(!count)throw new Error('no questions loaded');
      bank=map;seedFromOldMockList();return bank;
    })().catch(function(e){failed=true;console.warn('[review] bank',e);return null;})
      .finally(function(){loading=null;});
    return loading;
  }
  // The old mock-exam wrong list stored each question with its own answer order, so it is reliable:
  // bring it over once. (The old lesson-quiz list was not, and is not imported.)
  function seedFromOldMockList(){
    var s=load();if(s.seeded)return;
    var byText={};Object.keys(bank).forEach(function(id){byText[bank[id].q]=id;});
    loadMockWrong().forEach(function(w){
      var id=w&&w._userAns!=null&&byText[w.q];
      if(id&&!s.items[id])s.items[id]={box:0,due:dayStart(0)};
    });
    s.seeded=true;store(s);
  }

  // ── Review session ──
  async function start(includeNotDue){
    if(!(await loadBank())){showToast('Could not load the questions. Check your connection and try again.','error');return;}
    var s=load(),dirty=false;
    Object.keys(s.items).forEach(function(id){if(!bank[id]){delete s.items[id];dirty=true;}});
    if(dirty)store(s);
    var list=ids(!includeNotDue).slice(0,SESSION_MAX);
    if(!list.length){showToast('Nothing to review right now.','success');render();return;}
    var questions=shuffle(list.map(function(id){return bank[id];})).map(shuffleQuestionOptions);
    STATE.quizState={sId:null,lessonId:null,questions:questions,idx:0,selected:null,answers:[],isRetry:true,isReview:true,
      quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
    STATE._quizReviewMode=false;STATE.tab='quiz-session';render();
  }
  window.startReview=start;
  window.startWrongAnswersRetry=function(){return start(true);};

  // ── Recording answers ──
  var select=window.selectAnswer;
  window.selectAnswer=function(i){
    var tab=STATE.tab,q=null,review=false;
    safe(function(){
      if(tab==='quiz-session'){
        var qs=STATE.quizState;
        if(qs&&!qsAnswered(qs,qs.idx)){q=qs.questions[qs.idx];review=!!qs.isReview;}
      }else if(tab==='quiz-mode'&&STATE.quizMode.selected===null)q=STATE.quizMode.questions[STATE.quizMode.idx];
    });
    var r=select.apply(this,arguments);
    safe(function(){
      if(!q)return;
      if(i!==q.a)miss(q);else if(review)pass(q);
    });
    return r;
  };
  // Skipped lesson-quiz questions count as wrong.
  var finish=window.finishQuizSession;
  window.finishQuizSession=function(){
    var qs=STATE.quizState;
    var r=finish.apply(this,arguments);
    safe(function(){
      if(!qs||qs.isRetry)return;
      qs.questions.forEach(function(q,k){var a=qs.answers[k];if(!a||a.selected==null)miss(q);});
    });
    return r;
  };
  // Mock, custom and group exams: answered-wrong only.
  var submit=window.mockSubmitMCQ;
  window.mockSubmitMCQ=function(){
    var qs=STATE.mockExam.mcqQ,ans=STATE.mockExam.mcqA;
    var r=submit.apply(this,arguments);
    safe(function(){qs.forEach(function(q,k){if(ans[k]!==undefined&&ans[k]!==q.a)miss(q);});});
    return r;
  };

  // ── Screens ──
  function dueCard(){
    var s=load();
    if(!s.seeded&&!bank&&!loading&&!failed&&loadMockWrong().length){
      loadBank().then(function(b){if(b&&(STATE.tab==='intro'||STATE.tab==='quiz-mode-select'))render();});
    }
    var n=ids(true).length;if(!n)return '';
    return '<div class="card" style="margin-bottom:12px;border:1px solid #1A527640;background:#EBF5FB">'+
      '<div style="font-size:11px;font-weight:700;color:#154360;letter-spacing:.5px">SPACED REVIEW</div>'+
      '<div style="font-size:15px;font-weight:600;color:#1a1a1a;margin:4px 0 10px">Due for review: '+n+'</div>'+
      '<button onclick="startReview()" style="width:100%;min-height:44px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit">Review '+Math.min(n,SESSION_MAX)+' now</button></div>';
  }
  var practice=window.renderQuizModeSelect;
  window.renderQuizModeSelect=function(){
    var out=practice.apply(this,arguments);
    return safe(function(){var c=dueCard();return c?out.replace(/<div class="scroll-area[^>]*>/,function(m){return m+c;}):out;})||out;
  };
  var home=window.renderIntro;
  window.renderIntro=function(){
    var out=home.apply(this,arguments);
    return safe(function(){
      if(isInstructor())return out;
      var c=dueCard();if(!c)return out;
      return out.replace('<div class="card continue-card">',function(m){return c+m;});
    })||out;
  };
  function dueLabel(due){
    var d=Math.round((due-dayStart(0))/86400000);
    return d<=0?'Due now':d===1?'Due tomorrow':'Due in '+d+' days';
  }
  window.renderWrongAnswers=function(){
    var all=ids(false),due=ids(true).length;
    var head=renderSubNav(SUB_PRACTICE,'wrong-answers')+'<div class="sh"><h2>Wrong Answers</h2><p>'+all.length+' to review · '+due+' due now</p></div><div class="scroll-area pad" style="padding-top:14px">';
    if(!bank){
      if(failed)return head+'<div style="text-align:center;padding:30px 10px;color:#888;font-size:13px">Could not load the questions.</div><button class="btn" onclick="retryReviewLoad()">Try again</button></div>';
      loadBank().then(function(){if(STATE.tab==='wrong-answers')render();});
      return head+'<div style="text-align:center;padding:40px 20px;color:#888;font-size:13px">Loading…</div></div>';
    }
    all=ids(false).filter(function(id){return bank[id];});
    if(!all.length)return head+'<div style="text-align:center;padding:40px 20px"><div style="font-size:40px;margin-bottom:12px">🎉</div><div style="font-size:16px;font-weight:500;margin-bottom:8px">Nothing to review</div><div style="font-size:13px;color:#888">Questions you answer wrong will appear here.</div></div></div>';
    var items=load().items;
    var button=due?'<button class="btn" style="margin-bottom:14px" onclick="startReview()">Review '+Math.min(due,SESSION_MAX)+' due now</button>'
      :'<button class="btn btn-outline" style="margin-bottom:14px" onclick="startReview(true)">Practice early ('+Math.min(all.length,SESSION_MAX)+')</button>';
    return head+button+all.map(function(id){
      var q=bank[id];
      return '<details class="card"><summary style="cursor:pointer;font-size:13px;line-height:1.5">'+
        '<span style="display:block;font-size:11px;color:#888;margin-bottom:4px">'+esc(q.lessonTitle)+' · '+dueLabel(items[id].due)+'</span>'+esc(q.q)+'</summary>'+
        '<div style="margin-top:10px">'+dataTableHTML(q)+'<div style="font-size:13px;font-weight:600;color:#186A3B;margin-bottom:6px">✓ '+esc(q.o[q.a])+'</div>'+
        '<div style="font-size:13px;color:#444;line-height:1.6">'+explanationBody(q,q.a)+'</div></div></details>';
    }).join('')+'<div style="height:20px"></div></div>';
  };
  window.retryReviewLoad=function(){failed=false;render();};
})();
