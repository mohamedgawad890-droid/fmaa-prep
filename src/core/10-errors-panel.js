// ─── DASH: ERRORS TAB ────────────────────────────────────────────────────────
async function loadDashErrors(){
  STATE.dashErrors={loading:true,rows:[]};
  try{
    const snap=await db.collection('fmaa-client-errors').orderBy('createdAt','desc').limit(100).get();
    STATE.dashErrors={loaded:true,rows:snap.docs.map(d=>({id:d.id,...d.data()}))};
  }catch(e){STATE.dashErrors={loaded:true,rows:[],error:e.message};}
  if(STATE.tab==='dashboard'&&STATE.dashTab==='errors')render();
}
async function clearDashErrors(){
  const rows=(STATE.dashErrors&&STATE.dashErrors.rows)||[];
  if(!rows.length)return;
  const ok=await showModal({icon:'🗑️',title:'Clear error log?',body:'Deletes the '+rows.length+' reports shown.',type:'warning',confirmText:'Clear',cancelText:'Cancel'});
  if(!ok)return;
  try{
    const batch=db.batch();
    rows.forEach(r=>batch.delete(db.collection('fmaa-client-errors').doc(r.id)));
    await batch.commit();
    showToast('Error log cleared.','success');
  }catch(e){showToast('Could not clear the log.','error');}
  loadDashErrors();
}
function renderDashErrors(){
  const st=STATE.dashErrors;
  const note=t=>`<div style="text-align:center;padding:60px 20px;color:#888;font-size:13px">${t}</div>`;
  if(!st){loadDashErrors();return note('Loading...');}
  if(st.loading)return note('Loading...');
  if(st.error)return note('Could not load errors: '+esc(st.error));
  const groups={};
  st.rows.forEach(r=>{const k=r.msg+'|'+r.build;const g=groups[k]||(groups[k]={...r,count:0,users:new Set()});g.count++;g.users.add(r.userId);});
  const cards=Object.values(groups).map(g=>`<div class="card" style="margin-bottom:8px"><div style="font-size:13px;font-weight:600;color:#A32D2D;word-break:break-word">${esc(g.msg)}</div><div style="font-size:11px;color:#888;margin-top:4px">${g.count}× · ${g.users.size} user(s) · tab ${esc(g.tab||'—')} · build ${esc(g.build||'—')}</div><div style="font-size:10px;color:#aaa;margin-top:2px;word-break:break-word">${esc(g.src||'')} · ${esc(g.ua||'')}</div></div>`).join('');
  const btn=(fn,label)=>`<button onclick="${fn}()" style="padding:6px 12px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:12px;cursor:pointer;font-family:inherit">${label}</button>`;
  return `<div style="padding:14px"><div style="display:flex;gap:8px;margin-bottom:12px">${btn('loadDashErrors','Refresh')}${st.rows.length?btn('clearDashErrors','Clear'):''}</div>${cards||note('No errors recorded.')}</div>`;
}

// ─── DASH: ALLOW RETAKE ──────────────────────────────────────────────────────
// One result per student per exam. Deleting it lets that student sit the exam again.
async function allowExamRetake(resultId){
  const r=(STATE.dashExamResults||[]).find(x=>x.id===resultId);
  if(!r)return;
  const ok=await showModal({icon:'🔁',title:'Allow retake?',body:'This permanently deletes the result of '+esc(r.studentName||'this student')+' ('+esc(String(r.rawPct))+'%) for this exam. Export first if you need a record.',type:'danger',confirmText:'Delete result',cancelText:'Cancel'});
  if(!ok)return;
  try{
    // Older builds could store several results per student, so remove all of them.
    const same=STATE.dashExamResults.filter(x=>x.examId===r.examId&&x.uid===r.uid);
    await Promise.all(same.map(x=>db.collection('fmaa-exam-results').doc(x.id).delete()));
    STATE.dashExamResults=STATE.dashExamResults.filter(x=>!(x.examId===r.examId&&x.uid===r.uid));
    showToast('Retake allowed.','success');render();
  }catch(e){showToast('Could not delete the result.','error');}
}
