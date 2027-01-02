// ═══ Group schedule: one dated lecture list per group ═══
// fmaa-group-space/{GROUPCODE} = {groupCode, rows[], updatedAt, updatedBy}
// row = {id, number, date, time, title, plannedUnitIds[], status:'planned'|'done', actualUnitIds[], note}
// A group with no document yet keeps using the old weekly plans and teaching log.
var GS_COLLECTION='fmaa-group-space';
var gs={byCode:{},code:'',draft:null,busy:false,askedGroups:false};

function gsCode(c){return String(c||'').trim().toUpperCase();}
// Rows for a group, or null when it has no schedule (or the rules are not published yet).
async function gsFetchRows(code){
  try{
    const snap=await db.collection(GS_COLLECTION).doc(gsCode(code)).get();
    return snap.exists?(snap.data().rows||[]):null;
  }catch(e){
    if(e&&e.code==='permission-denied')return null;
    throw e;
  }
}
function gsToday(){return new Date(nowServer()).toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});}
function gsDateText(d){
  const x=new Date(String(d||'')+'T12:00:00Z');
  return d&&!isNaN(x)?x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}):'No date';
}
function gsTimeText(t){
  const m=/^(\d\d):(\d\d)/.exec(t||'');if(!m)return '';
  return ((+m[1]%12)||12)+':'+m[2]+' '+(+m[1]<12?'AM':'PM');
}
function gsWhen(r){return gsDateText(r.date)+(r.time?' · '+gsTimeText(r.time):'');}
function gsSort(rows){
  return rows.slice().sort((a,b)=>String(a.date||'9999').localeCompare(String(b.date||'9999'))||(a.number||0)-(b.number||0));
}
function gsNext(rows){
  const today=gsToday();
  return gsSort(rows).find(r=>r.status!=='done'&&r.date&&r.date>=today)||null;
}
function gsTaughtUnits(rows){
  return [...new Set(rows.filter(r=>r.status==='done').flatMap(r=>r.actualUnitIds||[]))];
}
function gsUnitName(uid){
  for(const s of S){const l=s.lessons.find(x=>x.id===uid);if(l)return l.id+' '+l.title;}
  return '';
}

// ─── Instructor editor (Dashboard → Schedule) ────────────────────────────────
function gsBlank(rows){
  const max=rows.reduce((m,r)=>Math.max(m,Number(r.number)||0),0);
  return {id:'',number:String(max+1),date:'',time:'',title:'',sectionId:'',plannedUnitIds:[],status:'planned',actualUnitIds:[],note:''};
}
async function gsLoad(code){
  gs.byCode[code]={loading:true};
  try{
    const snap=await db.collection(GS_COLLECTION).doc(code).get();
    gs.byCode[code]={rows:snap.exists?(snap.data().rows||[]):[],exists:snap.exists};
  }catch(e){
    console.warn('[schedule] load failed',e);
    gs.byCode[code]={error:(e&&e.code)||'error'};
  }
  render();
}
function gsReload(){delete gs.byCode[gs.code];gs.draft=null;render();}
function gsPick(code){gs.code=code;gs.draft=null;render();}

// Saving re-reads the document in a transaction, so an edit from another device is kept.
// While imported rows are still under review, changes stay on screen until "Save".
async function gsCommit(code,change,message){
  const cache=gs.byCode[code];
  if(cache.review){cache.rows=change(cache.rows.slice());return true;}
  if(gs.busy)return false;
  gs.busy=true;
  try{
    const ref=db.collection(GS_COLLECTION).doc(code);
    const rows=await db.runTransaction(async tx=>{
      const snap=await tx.get(ref);
      const next=change(snap.exists?(snap.data().rows||[]).slice():[]);
      tx.set(ref,{groupCode:code,rows:next,updatedAt:new Date().toISOString(),updatedBy:STATE.user.uid});
      return next;
    });
    gs.byCode[code]={rows,exists:true};
    STATE.groupPlanLoaded=false;
    showToast(message,'success');
    return true;
  }catch(e){
    console.warn('[schedule] save failed',e);
    showToast(e&&e.code==='permission-denied'?'Not saved: publish the new Firestore rules first.':'Not saved. Check your connection and try again.','error',6000);
    return false;
  }finally{gs.busy=false;}
}

function gsSet(field,value){if(gs.draft)gs.draft[field]=value;}
function gsSetAndDraw(field,value){gsSet(field,value);render();}
function gsSetStatus(v){
  const d=gs.draft;d.status=v;
  if(v==='done'&&!d.actualUnitIds.length)d.actualUnitIds=d.plannedUnitIds.slice();
  render();
}
function gsToggle(field,uid){
  const a=gs.draft[field],i=a.indexOf(uid);
  if(i>=0)a.splice(i,1);else a.push(uid);
  render();
}
function gsEdit(id,done){
  const r=gs.byCode[gs.code].rows.find(x=>x.id===id);if(!r)return;
  const first=(r.plannedUnitIds||[])[0]||(r.actualUnitIds||[])[0]||'';
  gs.draft=Object.assign(gsBlank([]),r,{group:gs.code,number:String(r.number||''),sectionId:first.split('-')[0],
    plannedUnitIds:(r.plannedUnitIds||[]).slice(),actualUnitIds:(r.actualUnitIds||[]).slice()});
  if(done)gsSetStatus('done');else render();
  const sa=document.querySelector('#content-area .scroll-area');if(sa)sa.scrollTop=0;
}
function gsCancel(){gs.draft=null;render();}
async function gsSave(){
  const code=gs.code,d=gs.draft;
  if(!d||d.group!==code)return;
  if(!(Number(d.number)>0)){showToast('Enter a lecture number.','warning');return;}
  if(!d.date){showToast('Pick a date.','warning');return;}
  if(!d.plannedUnitIds.length&&!d.actualUnitIds.length&&!String(d.title).trim()){showToast('Add a title or pick at least one unit.','warning');return;}
  if(d.status==='done'&&!d.actualUnitIds.length){showToast('Select the units you covered.','warning');return;}
  const row={id:d.id||('l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),number:Number(d.number),date:d.date,time:d.time||'',
    title:String(d.title||'').trim().slice(0,120),plannedUnitIds:d.plannedUnitIds.slice(),status:d.status,
    actualUnitIds:d.status==='done'?d.actualUnitIds.slice():[],note:String(d.note||'').trim().slice(0,500)};
  const ok=await gsCommit(code,rows=>{const i=rows.findIndex(x=>x.id===row.id);if(i>=0)rows[i]=row;else rows.push(row);return rows;},'Lecture saved.');
  if(ok){gs.draft=null;render();}
}
async function gsDelete(id){
  const code=gs.code;
  const ok=await showModal({icon:'🗑️',type:'danger',title:'Delete this lecture?',body:'It will be removed from the students’ schedule.',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  if(await gsCommit(code,rows=>rows.filter(x=>x.id!==id),'Lecture deleted.')){gs.draft=null;render();}
}

// Copies the teaching log (as done lectures) and the latest published plan (as the next one).
function gsRowsFromOld(plans,log){
  const rows=log.slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))).map((t,i)=>({
    id:'log-'+(t.id||i),number:i+1,date:String(t.date||'').slice(0,10),time:'',title:String(t.lectureTitle||''),
    plannedUnitIds:(t.unitIds||[]).map(String),status:'done',actualUnitIds:(t.unitIds||[]).map(String),note:String(t.notes||'')}));
  const plan=plans.filter(p=>!p.isDraft).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')))[0];
  if(plan){
    const taught=new Set(rows.flatMap(r=>r.actualUnitIds));
    const units=(plan.units||[]).map(String);
    if(!units.length||units.some(u=>!taught.has(u)))rows.push({id:'plan-'+(plan.id||'1'),number:rows.length+1,date:'',time:'',title:String(plan.weekLabel||''),
      plannedUnitIds:units,status:'planned',actualUnitIds:[],note:String(plan.note||'')});
  }
  return rows;
}
async function gsImport(){
  const code=gs.code;
  try{
    const [plans,log]=await Promise.all([
      db.collection('fmaa-plans').where('groupCode','==',code).get(),
      db.collection('fmaa-teaching-log').where('groupCode','==',code).get()
    ]);
    const rows=gsRowsFromOld(plans.docs.map(d=>({id:d.id,...d.data()})),log.docs.map(d=>({id:d.id,...d.data()})));
    if(!rows.length){showToast('No old plan or teaching entries for this group.','warning',4000);return;}
    gs.byCode[code]={rows,exists:false,review:true};gs.draft=null;render();
  }catch(e){console.warn('[schedule] import failed',e);showToast('Couldn’t read the old data.','error');}
}
async function gsSaveImport(){
  const code=gs.code,rows=gs.byCode[code].rows.slice();
  gs.byCode[code].review=false;
  const ok=await gsCommit(code,cur=>cur.length?cur:rows,'Schedule saved. Students can see it now.');
  if(!ok)gs.byCode[code]={rows,exists:false,review:true};
  gs.draft=null;render();
}

const GS_INPUT='style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;background:#fff;color:#1a1a1a"';
const GS_LABEL='style="display:block;font-size:11px;color:#888;margin-bottom:4px"';
function gsChips(field,d){
  const sec=S.find(s=>String(s.id)===String(d.sectionId));
  if(!sec)return '<div style="font-size:12px;color:#888">Pick a section above to choose units.</div>';
  return '<div style="display:flex;flex-wrap:wrap;gap:6px">'+sec.lessons.map(l=>{
    const on=d[field].includes(l.id);
    return `<button type="button" aria-pressed="${on}" onclick="gsToggle('${field}','${l.id}')" style="padding:6px 10px;border-radius:16px;font-size:12px;cursor:pointer;font-family:inherit;border:1px solid ${on?'#1A5276':'#d0d0d8'};background:${on?'#D6EAF8':'#fff'};color:${on?'#154360':'#555'}">${esc(l.id+' '+l.title)}</button>`;
  }).join('')+'</div>';
}
function gsSelected(ids){
  const names=ids.map(gsUnitName).filter(Boolean);
  return names.length?`<div style="font-size:11px;color:#888;margin-top:4px">Selected: ${esc(names.join(' · '))}</div>`:'';
}
function gsFormHTML(d){
  return `<div class="card" style="margin-bottom:12px">
    <div style="font-size:14px;font-weight:600;margin-bottom:10px">${d.id?'✏️ Edit lecture':'➕ Add a lecture'}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <label><span ${GS_LABEL}>Lecture # *</span><input ${GS_INPUT} type="number" min="1" value="${esc(d.number)}" oninput="gsSet('number',this.value)"></label>
      <label><span ${GS_LABEL}>Status</span><select ${GS_INPUT} onchange="gsSetStatus(this.value)"><option value="planned"${d.status==='planned'?' selected':''}>Planned</option><option value="done"${d.status==='done'?' selected':''}>Done</option></select></label>
      <label><span ${GS_LABEL}>Date *</span><input ${GS_INPUT} type="date" value="${esc(d.date)}" onchange="gsSet('date',this.value)"></label>
      <label><span ${GS_LABEL}>Time (Cairo)</span><input ${GS_INPUT} type="time" value="${esc(d.time)}" onchange="gsSet('time',this.value)"></label>
    </div>
    <label style="display:block;margin-top:8px"><span ${GS_LABEL}>Title (optional)</span><input ${GS_INPUT} dir="auto" maxlength="120" value="${esc(d.title)}" oninput="gsSet('title',this.value)"></label>
    <label style="display:block;margin-top:8px"><span ${GS_LABEL}>Section (switch it to pick units from another section)</span><select ${GS_INPUT} onchange="gsSetAndDraw('sectionId',this.value)"><option value="">— choose —</option>${S.map(s=>`<option value="${s.id}"${String(d.sectionId)===String(s.id)?' selected':''}>Section ${s.id}: ${esc(s.title)}</option>`).join('')}</select></label>
    <div style="margin-top:8px"><span ${GS_LABEL}>Planned units (${d.plannedUnitIds.length})</span>${gsChips('plannedUnitIds',d)}${gsSelected(d.plannedUnitIds)}</div>
    ${d.status==='done'?`<div style="margin-top:8px"><span ${GS_LABEL}>Units actually covered * (${d.actualUnitIds.length}), used for Question of the Day</span>${gsChips('actualUnitIds',d)}${gsSelected(d.actualUnitIds)}</div>`:''}
    <label style="display:block;margin-top:8px"><span ${GS_LABEL}>Note (students can see it)</span><textarea ${GS_INPUT} rows="2" maxlength="500" dir="auto" oninput="gsSet('note',this.value)">${esc(d.note)}</textarea></label>
    <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" style="flex:1" onclick="gsSave()">💾 Save lecture</button>${d.id?'<button class="sub-nav-btn" onclick="gsCancel()">Cancel</button>':''}</div>
  </div>`;
}
function gsRowHTML(r){
  const names=((r.status==='done'?r.actualUnitIds:r.plannedUnitIds)||[]).map(gsUnitName).filter(Boolean);
  const late=r.status!=='done'&&r.date&&r.date<gsToday();
  const id=String(r.id).replace(/[^\w-]/g,'');
  return `<div class="card" style="margin-bottom:8px">
    <div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:13px">L${esc(String(r.number))} · ${esc(gsWhen(r))}</b><span style="font-size:11px;color:${r.status==='done'?'#186A3B':late?'#A32D2D':'#888'}">${r.status==='done'?'✓ Done':late?'Needs update':'Planned'}</span></div>
    ${r.title?`<div style="font-size:13px;margin-top:4px" dir="auto">${esc(r.title)}</div>`:''}
    ${names.length?`<div style="font-size:12px;color:#888;margin-top:4px">${esc(names.join(' · '))}</div>`:''}
    ${r.note?`<div style="font-size:12px;color:#888;margin-top:4px" dir="auto">📝 ${esc(r.note)}</div>`:''}
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${r.status!=='done'?`<button class="sub-nav-btn" onclick="gsEdit('${id}',true)">✓ Mark done</button>`:''}<button class="sub-nav-btn" onclick="gsEdit('${id}')">✏️ Edit</button><button class="sub-nav-btn" onclick="gsDelete('${id}')">🗑️ Delete</button></div>
  </div>`;
}
function renderDashSchedule(){
  const codes=(STATE.dashGroups||[]).map(g=>gsCode(g.code)).filter(Boolean).sort();
  if(!codes.length){
    if(!gs.askedGroups){gs.askedGroups=true;db.collection('fmaa-groups').get().then(s=>{STATE.dashGroups=s.docs.map(d=>({id:d.id,...d.data()}));render();}).catch(()=>{gs.askedGroups=false;});}
    return '<div style="padding:24px;text-align:center;font-size:13px;color:#888">No groups yet. Create one under Groups.</div>';
  }
  if(!codes.includes(gs.code)){gs.code=codes[0];gs.draft=null;}
  const picker='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">'+codes.map(c=>`<button class="sub-nav-btn${c===gs.code?' active':''}" onclick="gsPick('${esc(c)}')">${esc(c)}</button>`).join('')+'</div>';
  const cache=gs.byCode[gs.code];
  if(!cache){gsLoad(gs.code);}
  if(!cache||cache.loading)return '<div style="padding:14px">'+picker+'<div style="text-align:center;color:#888;font-size:13px;padding:30px">Loading…</div></div>';
  if(cache.error)return '<div style="padding:14px">'+picker+`<div class="card">Couldn’t load the schedule.${cache.error==='permission-denied'?' Publish the new Firestore rules, then retry.':''}</div><button class="sub-nav-btn" onclick="gsReload()">↻ Retry</button></div>`;
  if(!gs.draft||gs.draft.group!==gs.code)gs.draft=Object.assign(gsBlank(cache.rows),{group:gs.code});
  const review=cache.review?`<div class="card" style="margin-bottom:12px;border:1px solid #EF9F27;background:#FEF9E7"><div style="font-size:13px;margin-bottom:10px">Imported, <b>not saved yet</b>. Check dates and add times, then save. Students see it only after saving.</div><div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="gsSaveImport()">Save schedule</button><button class="sub-nav-btn" onclick="gsReload()">Discard</button></div></div>`:'';
  const list=cache.rows.length?`<div style="font-size:13px;font-weight:600;margin-bottom:8px">Lectures (${cache.rows.length})</div>`+gsSort(cache.rows).map(gsRowHTML).join('')
    :`<div class="card" style="text-align:center"><div style="font-size:13px;color:#888;margin-bottom:10px">${cache.exists?'No lectures.':'No schedule yet. Students still see the old plan and teaching log.'}</div><button class="sub-nav-btn" onclick="gsImport()">📥 Import old plan and log</button></div>`;
  return '<div style="padding:14px">'+picker+review+gsFormHTML(gs.draft)+list+'<div style="height:20px"></div></div>';
}
