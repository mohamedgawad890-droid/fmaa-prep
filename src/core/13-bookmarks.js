// ═══ Bookmarks: saved lessons and questions ═══
// Kept on this device, per student. Wraps existing functions; the originals are unchanged.
(function(){
  'use strict';
  var SESSION_MAX=20;
  var loading=null,loaded=false,failed=false;
  function safe(fn){try{return fn();}catch(e){try{console.warn('[saved]',e);}catch(_){}}}
  function key(){return 'fmaa-bm-v1:'+((STATE.user&&STATE.user.uid)||'anon');}
  function load(){
    var s=null;try{s=JSON.parse(localStorage.getItem(key())||'null');}catch(_){}
    return s&&s.q&&s.l?s:{q:{},l:{}};
  }
  function toggle(type,id){
    var s=load(),on=!s[type][id];
    if(on)s[type][id]=Date.now();else delete s[type][id];
    try{localStorage.setItem(key(),JSON.stringify(s));}
    catch(_){showToast('Could not save. The device storage is full.','error');return !on;}
    return on;
  }
  function newest(map){return Object.keys(map).sort(function(a,b){return map[b]-map[a];});}

  // ── Question lookup. Exam snapshots carry no id, so they are matched by question text. ──
  function textKey(q){return q.q+'|'+q.o[q.a];}
  function index(){
    var byId={},byText={};
    S.forEach(function(sec){sec.lessons.forEach(function(l){(l.quizzes||[]).forEach(function(q){
      if(!q.id||!isValidQuestion(q))return;
      byId[q.id]={q:q,sec:sec,lesson:l};byText[textKey(q)]=q.id;
    });});});
    return {byId:byId,byText:byText};
  }
  function loadBank(){
    if(loaded)return Promise.resolve(true);
    if(loading)return loading;
    failed=false;
    loading=(async function(){
      for(var i=0;i<S.length;i++)await ensureQuizzes(S[i].id);
      if(!Object.keys(index().byId).length)throw new Error('no questions loaded');
      loaded=true;return true;
    })().catch(function(e){failed=true;console.warn('[saved] bank',e);return false;})
      .finally(function(){loading=null;});
    return loading;
  }

  // ── Buttons ──
  // Lesson header is tight on phones, so lessons show the icon only.
  function label(type,on){return type==='l'?(on?'🔖 ✓':'🔖'):(on?'🔖 Saved':'🔖 Save');}
  function style(on){
    return 'flex-shrink:0;min-height:32px;padding:4px 10px;border-radius:8px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;'+
      (on?'border:1px solid #1A5276;background:#D6EAF8;color:#154360':'border:1px solid #d0d0d8;background:#fff;color:#555');
  }
  function button(type,id){
    var on=!!load()[type][id];
    return '<button type="button" class="bm-btn" aria-pressed="'+on+'" aria-label="'+(type==='l'?'Save lesson':'Save question')+'" data-type="'+type+'" data-id="'+esc(String(id))+'" onclick="toggleBookmark(this)" style="'+style(on)+'">'+label(type,on)+'</button>';
  }
  window.toggleBookmark=function(el){
    var on=toggle(el.dataset.type,el.dataset.id);
    el.textContent=label(el.dataset.type,on);el.style.cssText=style(on);el.setAttribute('aria-pressed',String(on));
  };

  // Lesson page, lesson quiz and Quiz Mode: add the button to the header.
  function decorate(){
    var type=null,id=null;
    if(STATE.tab==='study'&&STATE.lessonId){type='l';id=STATE.lessonId;}
    else if(STATE.tab==='quiz-session'&&STATE.quizState){type='q';id=STATE.quizState.questions[STATE.quizState.idx].id;}
    else if(STATE.tab==='quiz-mode'&&STATE.quizMode&&STATE.quizMode.active&&!STATE.quizMode.done){type='q';id=STATE.quizMode.questions[STATE.quizMode.idx].id;}
    var head=type&&id&&document.querySelector('#content-area .bh');
    if(head&&!head.querySelector('.bm-btn'))head.insertAdjacentHTML('beforeend',button(type,id));
  }
  var draw=window.render;
  window.render=function(){var r=draw.apply(this,arguments);safe(decorate);return r;};
  // Opening a lesson writes the page without render(), so hook the lesson view itself.
  var study=window.renderStudy;
  window.renderStudy=function(){var out=study.apply(this,arguments);setTimeout(function(){safe(decorate);},0);return out;};
  // Answer review after a quiz or exam (never shown during a timed exam).
  var review=window.renderQuestionReview;
  window.renderQuestionReview=function(questions){
    var out=review.apply(this,arguments);
    return safe(function(){
      var ix=index(),missing=false;
      var html=out.replace(/letter-spacing:\.5px">Q(\d+)([^<]*)<\/div>/g,function(m,n){
        var q=questions[n-1],id=q&&(q.id||ix.byText[textKey(q)]);
        if(!id){missing=true;return m;}
        return m+button('q',id);
      });
      if(missing&&!loaded&&!loading&&!failed)loadBank().then(function(ok){if(ok)render();});
      return html;
    })||out;
  };

  // ── Saved screen (under Tools) ──
  SUB_REFERENCE.push({id:'saved',icon:'🔖',label:'Saved'});
  var active=window.activeNavTab;
  window.activeNavTab=function(){return STATE.tab==='saved'?'formula-bank':active.apply(this,arguments);};
  var home=window.renderIntro;
  window.renderIntro=function(){return STATE.tab==='saved'?savedHTML():home.apply(this,arguments);};
  window.removeBookmark=function(type,id){toggle(type,id);render();};
  window.retrySavedLoad=function(){failed=false;render();};
  window.startSavedPractice=async function(){
    if(!(await loadBank())){showToast('Could not load the questions. Check your connection and try again.','error');return;}
    var ix=index();
    var ids=shuffle(Object.keys(load().q).filter(function(id){return ix.byId[id];})).slice(0,SESSION_MAX);
    if(!ids.length){showToast('No saved questions to practice.','info');return;}
    var questions=ids.map(function(id){
      var e=ix.byId[id];
      return shuffleQuestionOptions(Object.assign({},e.q,{lessonTitle:e.lesson.title,sectionTitle:e.sec.title,secBar:e.sec.bar,secBg:e.sec.bg,secText:e.sec.text,secStrong:e.sec.strong}));
    });
    STATE.quizState={sId:null,lessonId:null,questions:questions,idx:0,selected:null,answers:[],isRetry:true,isBookmarks:true,
      quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
    STATE._quizReviewMode=false;STATE.tab='quiz-session';render();
  };
  ['renderQuizSession','renderQuizResults'].forEach(function(name){
    var orig=window[name];
    window[name]=function(){
      var out=orig.apply(this,arguments);
      return STATE.quizState&&STATE.quizState.isBookmarks?out.replace(/Wrong Answers( Review)?/g,'Saved Questions').replace(' · Retry',''):out;
    };
  });

  function title(text){return '<div style="font-size:12px;font-weight:600;color:#888;letter-spacing:.5px;margin:4px 0 10px">'+text+'</div>';}
  function remove(type,id){
    return '<button type="button" onclick="removeBookmark(\''+type+'\',\''+String(id).replace(/[^\w-]/g,'')+'\')" style="'+style(false)+'">Remove</button>';
  }
  function savedHTML(){
    var s=load(),lessons=newest(s.l),questions=newest(s.q),ix=index();
    var head=renderSubNav(SUB_REFERENCE,'saved')+'<div class="sh"><h2>Saved</h2><p>'+lessons.length+' lessons · '+questions.length+' questions</p></div><div class="scroll-area pad" style="padding-top:14px">';
    if(!lessons.length&&!questions.length)return head+'<div style="text-align:center;padding:40px 20px"><div style="font-size:40px;margin-bottom:12px">🔖</div><div style="font-size:16px;font-weight:500;margin-bottom:8px">Nothing saved yet</div><div style="font-size:13px;color:#888">Tap Save on a lesson or a question to keep it here.</div></div></div>';
    var out=head;
    if(lessons.length){
      out+=title('LESSONS')+lessons.map(function(id){
        var sec=S.find(function(x){return x.lessons.some(function(l){return l.id===id;});});if(!sec)return '';
        var l=sec.lessons.find(function(x){return x.id===id;});
        return '<div class="card" style="display:flex;align-items:center;gap:10px"><button type="button" onclick="openContinueLesson('+Number(sec.id)+',\''+String(id).replace(/[^\w-]/g,'')+'\')" style="flex:1;min-width:0;text-align:left;border:none;background:none;cursor:pointer;font-family:inherit;padding:0">'+
          '<span style="display:block;font-size:11px;color:#888">'+esc(sec.title)+'</span><span style="font-size:14px;font-weight:500;color:#1a1a1a">'+esc(l.title)+'</span></button>'+remove('l',id)+'</div>';
      }).join('');
    }
    if(questions.length){
      out+=title('QUESTIONS');
      if(!loaded){
        if(failed)return out+'<div style="text-align:center;padding:20px 10px;color:#888;font-size:13px">Could not load the questions.</div><button class="btn" onclick="retrySavedLoad()">Try again</button></div>';
        loadBank().then(function(){if(STATE.tab==='saved')render();});
        return out+'<div style="text-align:center;padding:30px 20px;color:#888;font-size:13px">Loading…</div></div>';
      }
      var shown=questions.filter(function(id){return ix.byId[id];});
      out+='<button class="btn" style="margin-bottom:14px" onclick="startSavedPractice()">Practice saved questions ('+Math.min(shown.length,SESSION_MAX)+')</button>';
      out+=shown.map(function(id){
        var e=ix.byId[id],q=e.q;
        return '<details class="card"><summary style="cursor:pointer;font-size:13px;line-height:1.5"><span style="display:block;font-size:11px;color:#888;margin-bottom:4px">'+esc(e.lesson.title)+'</span>'+esc(q.q)+'</summary>'+
          '<div style="margin-top:10px">'+dataTableHTML(q)+'<div style="font-size:13px;font-weight:600;color:#186A3B;margin-bottom:6px">✓ '+esc(q.o[q.a])+'</div>'+
          '<div style="font-size:13px;color:#444;line-height:1.6;margin-bottom:10px">'+explanationBody(q,q.a)+'</div>'+remove('q',id)+'</div></details>';
      }).join('');
    }
    return out+'<div style="height:20px"></div></div>';
  }
})();
