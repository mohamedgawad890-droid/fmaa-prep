// ─── INSTRUCTOR DASHBOARD ────────────────────────────────────────────────────
function renderDashAttendanceRegister(students,groups){
  const lectures=(STATE.dashLectures||[]).slice().sort((a,b)=>a.createdAt>b.createdAt?1:-1);
  const attendance=STATE.dashAttendance||[];
  const gf=(STATE.dashAttendanceGroupFilter||'').trim();
  const filteredStudents=gf?students.filter(s=>s.groupCode===gf):students;
  const filteredLectures=gf?lectures.filter(l=>l.groupCode===gf):lectures;

  // Build lookup: lectureId+uid -> attendance record
  const attLookup={};
  attendance.forEach(a=>{ attLookup[(a.lectureId||'')+'|'+(a.uid||'')]= a; });

  // Group filter buttons
  const allGroups=[...new Set(students.map(s=>s.groupCode).filter(Boolean))].sort();
  const groupFilters='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">'
    +'<button onclick="STATE.dashAttendanceGroupFilter=\'\';render()" style="padding:5px 12px;border-radius:20px;font-size:12px;cursor:pointer;font-family:inherit;border:.5px solid '+(gf?'#d0d0d0':'#1A5276')+';background:'+(gf?'#f5f5f0':'#1A5276')+';color:'+(gf?'#555':'#fff')+';font-weight:'+(gf?'400':'500')+'">All</button>'
    +allGroups.map(g=>'<button onclick="STATE.dashAttendanceGroupFilter=\''+g+'\';render()" style="padding:5px 12px;border-radius:20px;font-size:12px;cursor:pointer;font-family:inherit;border:.5px solid '+(gf===g?'#1A5276':'#d0d0d0')+';background:'+(gf===g?'#1A5276':'#f5f5f0')+';color:'+(gf===g?'#fff':'#555')+';font-weight:'+(gf===g?'500':'400')+'">'+(g)+'</button>').join('')
    +'</div>';

  if(filteredLectures.length===0){
    return'<div style="padding:14px">'+groupFilters+'<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No lectures found'+(gf?' for '+gf:'')+'. Create lectures in the Lectures tab.</div></div>';
  }

  // Per-lecture summary: online / offline / absent counts
  const lecSummary={};
  filteredLectures.forEach(l=>{
    const online=(attendance.filter(a=>a.lectureId===l.id&&a.attendanceType==='online')).length;
    const offline=(attendance.filter(a=>a.lectureId===l.id&&a.attendanceType==='offline')).length;
    const total=attendance.filter(a=>a.lectureId===l.id).length;
    const absent=filteredStudents.length-total;
    lecSummary[l.id]={online,offline,total,absent};
  });

  // Header row with lecture titles
  const thStyle='min-width:110px;max-width:160px;padding:6px 8px;font-size:10px;font-weight:600;color:#1A5276;background:#EBF5FB;text-align:center;border-right:.5px solid #d0e8f5;white-space:normal;word-break:break-word;line-height:1.3;position:sticky;top:0;z-index:2';
  const th1Style='min-width:150px;padding:6px 10px;font-size:10px;font-weight:600;color:#888;letter-spacing:.5px;background:#f5f5f0;border-right:.5px solid #e0e0d8;position:sticky;left:0;top:0;z-index:3';
  const headerCells=filteredLectures.map(l=>{
    const s=lecSummary[l.id]||{online:0,offline:0,total:0,absent:0};
    return'<th style="'+thStyle+'" title="'+l.title+'">'+l.title
      +'<div style="display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin-top:5px">'
      +(s.online?'<span style="font-size:9px;background:#D6EAF8;color:#1A5276;padding:1px 4px;border-radius:4px">💻'+s.online+'</span>':'')
      +(s.offline?'<span style="font-size:9px;background:#EBD5F7;color:#6C3483;padding:1px 4px;border-radius:4px">🏫'+s.offline+'</span>':'')
      +(s.absent?'<span style="font-size:9px;background:#FCEBEB;color:#A32D2D;padding:1px 4px;border-radius:4px">—'+s.absent+'</span>':'')
      +'</div></th>';
  }).join('');
  const totalTh='<th style="min-width:60px;padding:6px 8px;font-size:10px;font-weight:600;color:#186A3B;background:#D5F5E3;text-align:center;position:sticky;top:0;z-index:2">Total</th>';

  // Student rows
  const tdBase='padding:7px 8px;text-align:center;border-right:.5px solid #f0f0eb;border-bottom:.5px solid #f0f0eb;font-size:12px;';
  const rows=filteredStudents.map(s=>{
    let presentCount=0;
    const cells=filteredLectures.map(l=>{
      const rec=attLookup[l.id+'|'+s.uid];
      if(rec){
        presentCount++;
        const icon=rec.attendanceType==='online'?'💻':rec.attendanceType==='offline'?'🏫':'✓';
        const bg=rec.attendanceType==='online'?'#EBF5FB':rec.attendanceType==='offline'?'#F4ECF7':'#D5F5E3';
        return'<td style="'+tdBase+'background:'+bg+';color:#1a1a1a;font-weight:600">'+icon+'</td>';
      }
      return'<td style="'+tdBase+'background:#fff;color:#ddd">—</td>';
    }).join('');
    const pct=filteredLectures.length?Math.round(presentCount/filteredLectures.length*100):0;
    const pctColor=pct>=80?'#186A3B':pct>=50?'#854F0B':'#A32D2D';
    const pctBg=pct>=80?'#D5F5E3':pct>=50?'#FAEEDA':'#FCEBEB';
    const nameCell='<td style="min-width:150px;padding:7px 10px;border-right:.5px solid #e0e0d8;border-bottom:.5px solid #f0f0eb;background:#fff;position:sticky;left:0;z-index:1">'
      +'<div style="font-size:12px;font-weight:500;color:#1a1a1a">'+s.name+'</div>'
      +'<div style="font-size:10px;color:#888">'+s.sid+(s.groupCode?' · '+s.groupCode:'')+'</div>'
      +'</td>';
    const totalCell='<td style="'+tdBase+'background:'+pctBg+';color:'+pctColor+';font-weight:700">'+presentCount+'/'+filteredLectures.length+'<div style="font-size:9px;font-weight:500">'+pct+'%</div></td>';
    return'<tr>'+nameCell+cells+totalCell+'</tr>';
  }).join('');

  // Summary row
  const summaryRow='<tr style="background:#f5f5f0">'
    +'<td style="min-width:150px;padding:7px 10px;border-right:.5px solid #e0e0d8;font-size:11px;font-weight:600;color:#888;position:sticky;left:0;background:#f5f5f0;z-index:1">Total Check-ins</td>'
    +filteredLectures.map(l=>{
      const cnt=filteredStudents.filter(s=>attLookup[l.id+'|'+s.uid]).length;
      return'<td style="'+tdBase+'background:#f5f5f0;font-weight:600;color:#1A5276">'+cnt+'</td>';
    }).join('')
    +'<td style="'+tdBase+'background:#f5f5f0"></td>'
    +'</tr>';

  const legend='<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;font-size:11px;color:#888;align-items:center">'
    +'<span>Legend:</span>'
    +'<span style="background:#EBF5FB;padding:2px 8px;border-radius:6px;color:#1A5276">💻 Online</span>'
    +'<span style="background:#F4ECF7;padding:2px 8px;border-radius:6px;color:#6C3483">🏫 In-Person</span>'
    +'<span style="background:#D5F5E3;padding:2px 8px;border-radius:6px;color:#186A3B">✓ Checked-in (no type)</span>'
    +'<span style="background:#fff;border:.5px solid #e0e0d8;padding:2px 8px;border-radius:6px;color:#ddd">— Absent</span>'
    +'</div>';

  const tableHTML='<div style="overflow-x:auto;border:.5px solid #e0e0d8;border-radius:10px;max-height:60vh;overflow-y:auto">'
    +'<table style="border-collapse:collapse;width:100%">'
    +'<thead><tr><th style="min-width:150px;padding:6px 10px;font-size:10px;font-weight:600;color:#888;letter-spacing:.5px;background:#f5f5f0;border-right:.5px solid #e0e0d8;text-align:left;position:sticky;left:0;top:0;z-index:3">STUDENT</th>'+headerCells+totalTh+'</tr></thead>'
    +'<tbody>'+rows+summaryRow+'</tbody>'
    +'</table></div>';

  return'<div style="padding:14px">'
    +groupFilters
    +'<div style="font-size:13px;color:#555;margin-bottom:10px">'
    +filteredStudents.length+' student'+(filteredStudents.length!==1?'s':'')+' · '+filteredLectures.length+' lecture'+(filteredLectures.length!==1?'s':'')+(gf?' · '+gf:'')
    +'</div>'
    +legend
    +tableHTML
    +'<button onclick="exportAttendanceCSV()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#186A3B;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;margin-top:12px">📥 Export Attendance CSV</button>'
    +'</div>';
}
async function saveGroup(){
  const inp=document.getElementById('new-group-input');
  if(!inp)return;
  const code=inp.value.toUpperCase().replace(/[^A-Z0-9\x2D]/g,'').trim();
  if(!code){showToast('Enter a group code.','warning');return;}
  if(STATE.dashGroups.some(g=>g.code===code)){showToast('Group already exists.','warning');return;}
  try{
    const ref=await db.collection('fmaa-groups').add({code,createdAt:new Date().toISOString()});
    STATE.dashGroups.push({id:ref.id,code,createdAt:new Date().toISOString()});
    inp.value='';
    render();
    showToast('Group '+code+' added.','success');
  }catch(e){
    showToast('Error saving group.','error');
  }
}
async function deleteGroup(id,code){
  const ok=await showModal({icon:'\u{1F5D1}\uFE0F',title:'Delete Group?',body:'Remove group '+code+'? Students already assigned to this group will keep their code but it will no longer be accepted for new registrations.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  try{
    await db.collection('fmaa-groups').doc(id).delete();
    STATE.dashGroups=STATE.dashGroups.filter(g=>g.id!==id);
    render();
    showToast('Group '+code+' deleted.','success');
  }catch(e){
    showToast('Error deleting group.','error');
  }
}
function renderDashGroups(){
  const groups=STATE.dashGroups||[];
  const students=STATE.dashStudents||[];
  const rows=groups.map(g=>{
    const count=students.filter(s=>s.groupCode===g.code).length;
    const created=g.createdAt?new Date(g.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-bottom:.5px solid #f0f0eb">`+
      `<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">`+
      `<span style="font-size:14px;font-weight:600;color:#1A5276;font-family:'Courier New',monospace;letter-spacing:.5px">${esc(g.code)}</span>`+
      `<span style="font-size:11px;background:#EBF5FB;color:#1A5276;padding:2px 8px;border-radius:10px">${count} student${count!==1?'s':''}</span>`+
      `${created?`<span style="font-size:11px;color:#aaa">${created}</span>`:''}`+
      `</div>`+
      `<button onclick="deleteGroup('${g.id}','${esc(g.code)}')" style="padding:5px 10px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit;flex-shrink:0">\u{1F5D1}\uFE0F</button>`+
      `</div>`;
  }).join('');
  return `<div style="padding:14px">`+
    `<div style="font-size:13px;color:#555;line-height:1.6;margin-bottom:14px">Only codes listed here will be accepted when students enter a group code on their profile.</div>`+
    `<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;margin-bottom:16px;overflow:hidden">`+
    `<div style="padding:10px 14px;background:#F4F6F7;border-bottom:.5px solid #e0e0d8;font-size:11px;font-weight:600;color:#555;letter-spacing:.5px">ACTIVE GROUPS (${groups.length})</div>`+
    (groups.length?rows:`<div style="padding:20px;text-align:center;font-size:13px;color:#aaa">No groups yet — add one below.</div>`)+
    `</div>`+
    `<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px">`+
    `<div style="font-size:12px;font-weight:600;color:#555;letter-spacing:.5px;margin-bottom:10px">ADD NEW GROUP</div>`+
    `<div style="display:flex;gap:8px;align-items:center">`+
    `<input id="new-group-input" type="text" placeholder="Enter group code" oninput="this.value=this.value.toUpperCase().replace(/[^A-Z0-9\x2D]/g,'')" maxlength="20" style="flex:1;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:'Courier New',monospace;outline:none;color:#1a1a1a;background:#fafaf8;text-transform:uppercase" onkeydown="if(event.key==='Enter')saveGroup()">`+
    `<button onclick="saveGroup()" style="padding:10px 18px;border-radius:8px;border:none;background:#1A5276;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0">+ Add</button>`+
    `</div>`+
    `<div style="font-size:11px;color:#888;margin-top:6px">Letters, numbers and hyphens only. Max 20 characters.</div>`+
    `</div></div>`;
}
async function loadDashboard(){
  if(!isInstructor()||STATE.dashLoading)return;
  STATE.dashLoading=true;STATE.dashError=false;
  try{
    // Core dashboard data — these must succeed
    const [studentsSnap,lbSnap,plansSnap,examsSnap,resultsSnap,progressSnap]=await Promise.all([
      db.collection('fmaa-students').get(),
      db.collection('fmaa-leaderboard').get(),
      db.collection('fmaa-plans').get(),
      db.collection('fmaa-exams').get(),
      db.collection('fmaa-exam-results').get(),
      db.collection('fmaa-exam-progress').get().catch(e=>{console.warn('Exam progress load failed:',e);return{docs:[]};})
    ]);
    const lbMap={};
    lbSnap.docs.forEach(d=>{lbMap[d.id]=d.data();});
    STATE.dashStudents=studentsSnap.docs.filter(d=>d.id!==INSTRUCTOR_UID).map(d=>{
      const sd=d.data();
      const lb=lbMap[d.id]||{};
      const sid=sd.studentId||d.id.slice(-6).toUpperCase();
      return{uid:d.id,sid,name:sd.name||'—',email:sd.email||'—',mobile:sd.mobile||'',country:sd.country||'—',city:sd.city||'',examdate:sd.examdate||'',photo:sd.photo||'',groupCode:sd.groupCode||'',level:sd.level||'',goal:sd.goal||'',role:sd.role||'',company:sd.company||'',studyHours:sd.studyHours||'',heardFrom:sd.heardFrom||'',whatsapp:sd.whatsapp||'',nextCert:sd.nextCert||'',university:sd.university||'',gradYear:sd.gradYear||'',expYears:sd.expYears||'',prevStudy:sd.prevStudy||'',registeredAt:sd.registeredAt||'',lessons:lb.lessons||0,accuracy:lb.accuracy||0,mcqTotal:lb.mcqTotal||0,streak:lb.streak||0,updatedAt:lb.updatedAt||'',
        // BATCH 2026-08-25-01: synced study-time fields for the Activity tab
        studyTotalMinutes:sd.studyTotalMinutes||0,studyTodayMinutes:sd.studyTodayMinutes||0,studyWeekMinutes:sd.studyWeekMinutes||0,lastActiveAt:sd.lastActiveAt||''};
    }).sort((a,b)=>b.lessons-a.lessons);
    STATE.dashPlans=plansSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.createdAt>a.createdAt?1:-1);
    STATE.dashExams=examsSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.createdAt>a.createdAt?1:-1);
    STATE.dashExamResults=resultsSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.submittedAt>a.submittedAt?1:-1);
    // BATCH 2026-08-26-01: live "in progress" tracking — students write a lightweight
    // doc here the instant they start a group exam (see startGroupExam), and it's
    // deleted the instant they submit (see mockSubmitMCQ). What's left after that
    // merge is exactly "started, hasn't submitted yet" — shown in the Results tab.
    STATE.dashExamProgress=progressSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.startedAt||'')>(a.startedAt||'')?1:-1);
    STATE.dashLoaded=true;
    // Lecture data — loaded separately so a failure here never breaks the dashboard
    try{
      const [lecturesSnap,attendanceSnap,lFeedbackSnap]=await Promise.all([
        db.collection('fmaa-lectures').get(),
        db.collection('fmaa-attendance').get(),
        db.collection('fmaa-lecture-feedback').get()
      ]);
      STATE.dashLectures=lecturesSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.createdAt>a.createdAt?1:-1);
      await autoHealLectures(STATE.dashLectures); // BATCH: self-heal check-in/feedback state on every dashboard load
      STATE.dashAttendance=attendanceSnap.docs.map(d=>({id:d.id,...d.data()}));
      STATE.dashLectureFeedback=lFeedbackSnap.docs.map(d=>({id:d.id,...d.data()}));
    }catch(lecErr){
      console.warn('Lecture data load failed (dashboard still works):',lecErr);
      STATE.dashLectures=STATE.dashLectures||[];
      STATE.dashAttendance=STATE.dashAttendance||[];
      STATE.dashLectureFeedback=STATE.dashLectureFeedback||[];
    }
    // Groups data — isolated so failures never break dashboard
    try{
      const groupsSnap=await db.collection('fmaa-groups').orderBy('createdAt','asc').get();
      STATE.dashGroups=groupsSnap.docs.map(d=>({id:d.id,...d.data()}));
      STATE.dashGroupsLoaded=true;
    }catch(grpErr){
      console.warn('Groups load failed:',grpErr);
      STATE.dashGroups=STATE.dashGroups||[];
    }
    // Teaching log — isolated
    try{
      const tlSnap=await db.collection('fmaa-teaching-log').get();
      STATE.dashTeachingLog=tlSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.date||'')>(a.date||'')?1:-1);
      STATE.dashTeachingLogLoaded=true;
    }catch(tlErr){
      console.warn('Teaching log load failed:',tlErr);
      STATE.dashTeachingLog=STATE.dashTeachingLog||[];
    }
    // Pending requests + announcements + community unread — isolated
    try{await loadPendingRequests();}catch(e){console.warn('Requests load failed:',e);}
    try{await loadDashboardAnnouncements();}catch(e){console.warn('Ann load failed:',e);}
    try{const cq=await db.collection('fmaa-questions').get();STATE.communityQuestions=cq.docs.map(d=>({id:d.id,...d.data()}));updateCommunityUnread();}catch(e){console.warn('Comm count failed:',e);}
  }catch(e){
    console.error('Dashboard load error:',e);
    STATE.dashError=true;
  }
  STATE.dashLoading=false;
  if(STATE.tab==='dashboard')render();
}
// ─── EXAM QUESTIONS REVIEW ──────────────────────────────────────────────────
function openExamQuestionsReview(examId){
  const exam=(STATE.dashExams||[]).find(e=>e.id===examId);
  if(!exam||!exam.questionIds||!exam.questionIds.length){showToast('No question list stored for this exam.','info');return;}
  // Build question objects from questionIds. Guard against malformed bank
  // entries (missing .q or .o) the same way isValidQuestion() does elsewhere —
  // without this, a single bad entry throws and the whole review screen breaks.
  const allLessons=S.flatMap(s=>s.lessons);
  const questions=exam.questionIds.map(qid=>{
    for(const sec of S){for(const l of sec.lessons){if(l.quizzes){const q=l.quizzes.find(q=>(q.id||(q.q?q.q.slice(0,32):''))===qid);if(q)return{...q,sid:sec.id};}}}
    return null;
  }).filter(q=>q&&isValidQuestion(q));
  STATE.dashExamReview={examId,title:exam.title||'Exam',groupCode:exam.groupCode||'',questions};
  STATE.dashTab='results';render();
}

// ─── PLAN & EXAM FUNCTIONS ───────────────────────────────────────────────────
async function savePlan(){
  const d=STATE.dashPlanDraft;
  if(!d.groupCode.trim()||!d.weekLabel.trim()||!d.units.length){showToast('Fill in group code, week label, and at least one unit.','warning');return;}
  const isDraft=!!document.getElementById('plan-draft-toggle')?.checked;
  try{
    await db.collection('fmaa-plans').add({groupCode:d.groupCode.trim().toUpperCase(),weekLabel:d.weekLabel.trim(),units:d.units,note:d.note.trim(),isDraft,createdAt:new Date().toISOString(),createdBy:STATE.user.uid});
    showToast(isDraft?'Plan saved as draft 📝':'Weekly plan published! ✅','success');
    STATE.dashPlanDraft={groupCode:'',weekLabel:'',units:[],note:''};
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error saving plan: '+e.message,'error');}
}
async function togglePlanDraft(planId,currentDraft){
  try{
    await db.collection('fmaa-plans').doc(planId).update({isDraft:!currentDraft});
    showToast(currentDraft?'Plan published ✅':'Plan moved to draft 📝','success');
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}
async function toggleExamDraft(examId,currentDraft){
  try{
    await db.collection('fmaa-exams').doc(examId).update({isDraft:!currentDraft});
    showToast(currentDraft?'Exam published ✅':'Exam moved to draft 📝','success');
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}
async function deletePlan(id){
  const ok=await showModal({icon:'🗑️',title:'Delete Plan?',body:'This will remove the weekly plan for all students in this group.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  try{await db.collection('fmaa-plans').doc(id).delete();STATE.dashLoaded=false;await loadDashboard();}
  catch(e){showToast('Error deleting plan.','error');}
}
function togglePlanUnit(lessonId){
  const u=STATE.dashPlanDraft.units;
  const idx=u.indexOf(lessonId);
  if(idx>-1)u.splice(idx,1);else u.push(lessonId);
  render();
}
function toggleExamUnit(lessonId){
  if(!STATE.dashExamDraft.units)STATE.dashExamDraft.units=[];
  const u=STATE.dashExamDraft.units;
  const idx=u.indexOf(lessonId);
  if(idx>-1)u.splice(idx,1);else u.push(lessonId);
  render();
}
function updateDtPreview(prefix){
  const dEl=document.getElementById(prefix+'-date'),tEl=document.getElementById(prefix+'-time');
  const pEl=document.getElementById(prefix+'-preview');
  if(!pEl)return;
  const dv=dEl&&dEl.value,tv=tEl&&tEl.value;
  if(!dv||!tv){pEl.textContent='';return;}
  const dt=new Date(dv+'T'+tv);
  if(isNaN(dt.getTime())){pEl.textContent='';return;}
  const dd=String(dt.getDate()).padStart(2,'0'),mm=String(dt.getMonth()+1).padStart(2,'0'),yyyy=dt.getFullYear();
  let h=dt.getHours();const min=String(dt.getMinutes()).padStart(2,'0');const ap=h>=12?'PM':'AM';h=h%12;if(h===0)h=12;
  pEl.textContent=`${dd}/${mm}/${yyyy} ${String(h).padStart(2,'0')}:${min} ${ap}`;
}
// Dropdown time picker: reads the hour/minute/AM-PM <select> elements for the given prefix,
// computes a 24-hour "HH:MM" value, and writes it into the hidden #<prefix>-time input so
// all downstream code (saveExam, updateDtPreview) keeps working unchanged.
function updateTimeDropdown(prefix){
  const hEl=document.getElementById(prefix+'-hour'),mEl=document.getElementById(prefix+'-min'),apEl=document.getElementById(prefix+'-ampm');
  const hidden=document.getElementById(prefix+'-time');
  if(!hidden)return;
  const hv=hEl&&hEl.value,mv=mEl&&mEl.value,apv=apEl&&apEl.value;
  if(!hv||!mv||!apv){hidden.value='';updateDtPreview(prefix);return;}
  let h=parseInt(hv,10);
  if(apv==='PM'&&h!==12)h+=12;
  if(apv==='AM'&&h===12)h=0;
  hidden.value=String(h).padStart(2,'0')+':'+mv;
  updateDtPreview(prefix);
}
// Builds an exam's question set with BALANCED representation:
// 1) qCount is split evenly across the selected sections (or all 5 sections if none selected)
// 2) each section's share is split evenly across its selected units (or all its units if none selected)
// 3) within each unit, questions are picked at random up to that unit's quota
// A shortfall in any unit (not enough questions to meet its quota) is carried forward and
// topped up at the end from the remaining pool, so the exam still hits qCount when possible.
// Splits qCount across the given sections in proportion to their exam weight (S[].weight),
// rescaled to the selected sections. Largest-remainder rounding keeps the total exact;
// ties follow the (already shuffled) order of secIds.
function weightedSectionQuota(secIds,qCount){
  const weightOf=sid=>(S.find(s=>s.id===sid)||{}).weight||0;
  const totalW=secIds.reduce((a,sid)=>a+weightOf(sid),0)||1;
  const parts=secIds.map(sid=>{const exact=qCount*weightOf(sid)/totalW;return{sid,n:Math.floor(exact),frac:exact-Math.floor(exact)};});
  let left=qCount-parts.reduce((a,p)=>a+p.n,0);
  parts.slice().sort((a,b)=>b.frac-a.frac).forEach(p=>{if(left>0){p.n++;left--;}});
  const quota={};parts.forEach(p=>{quota[p.sid]=p.n;});
  return quota;
}
function pickQuestionsBalanced(examUnits,qCount,opts){
  const secUnits={};
  S.forEach(sec=>{sec.lessons.forEach(l=>{if(!examUnits||examUnits.includes(l.id)){if(!secUnits[sec.id])secUnits[sec.id]=[];secUnits[sec.id].push(l.id);}});});
  const secIds=Object.keys(secUnits).map(Number);
  if(!secIds.length)return[];
  const shuffledSecIds=mockShuffle(secIds.slice());
  const base=Math.floor(qCount/shuffledSecIds.length),rem=qCount%shuffledSecIds.length;
  let secQuota={};shuffledSecIds.forEach((sid,i)=>{secQuota[sid]=base+(i<rem?1:0);});
  if(opts&&opts.weighted)secQuota=weightedSectionQuota(shuffledSecIds,qCount);
  const pickedIds=new Set();let picked=[];let leftover=0;
  shuffledSecIds.forEach(sid=>{
    let quota=secQuota[sid]+leftover;leftover=0;
    const units=secUnits[sid];const shuffledUnits=mockShuffle(units.slice());
    const ubase=Math.floor(quota/shuffledUnits.length),urem=quota%shuffledUnits.length;
    const sec=S.find(s=>s.id===sid);
    shuffledUnits.forEach((lid,i)=>{
      const uquota=ubase+(i<urem?1:0);
      const lesson=sec.lessons.find(l=>l.id===lid);
      let qs=((lesson&&lesson.quizzes)||[]).filter(isValidQuestion);
      qs=mockShuffle(qs.slice());
      const take=qs.slice(0,uquota);
      take.forEach(q=>{const qid=q.id||q.q.slice(0,32);if(!pickedIds.has(qid)){pickedIds.add(qid);picked.push({...q,sid:sec.id});}});
      if(take.length<uquota)leftover+=(uquota-take.length);
    });
  });
  if(picked.length<qCount){
    let fullPool=[];
    secIds.forEach(sid=>{const sec=S.find(s=>s.id===sid);secUnits[sid].forEach(lid=>{const lesson=sec.lessons.find(l=>l.id===lid);((lesson&&lesson.quizzes)||[]).forEach(q=>{if(isValidQuestion(q)){const qid=q.id||q.q.slice(0,32);if(!pickedIds.has(qid))fullPool.push({...q,sid:sec.id,_qid:qid});}});});});
    fullPool=mockShuffle(fullPool);
    const need=qCount-picked.length;
    fullPool.slice(0,need).forEach(q=>{pickedIds.add(q._qid);picked.push(q);});
  }
  return mockShuffle(picked).slice(0,qCount);
}
async function saveExam(){
  const d=STATE.dashExamDraft;
  if(!d.groupCode.trim()||!d.title.trim()||!d.durationMins||!d.questionCount){showToast('Fill in all exam fields.','warning');return;}
  const startDate=document.getElementById('exam-start-date')?.value;
  const startTime=document.getElementById('exam-start-time')?.value;
  const endDate=document.getElementById('exam-end-date')?.value;
  const endTime=document.getElementById('exam-end-time')?.value;
  const startTs=startDate&&startTime?`${startDate}T${startTime}`:'';
  const endTs=endDate&&endTime?`${endDate}T${endTime}`:'';
  if(!startTs||!endTs){showToast('Set start and end date/time.','warning');return;}
  if(new Date(endTs)<=new Date(startTs)){showToast('End time must be after start time.','warning');return;}
  // Pre-build fixed question pool at creation time — split across selected sections
  // by exam weight, then evenly across each section's selected units.
  let _examQuestionIds=null;
  let _examMix='';
  try{
    const examUnits=d.units&&d.units.length?d.units:null;
    const qCount=Number(d.questionCount);
    await Promise.all([1,2,3,4,5].map(i=>ensureQuizzes(i)));
    const picked=pickQuestionsBalanced(examUnits,qCount,{weighted:true});
    _examQuestionIds=picked.map(q=>q.id||q.q.slice(0,32)).filter(Boolean);
    _examMix=S.map((sec,i)=>({code:'ABCDE'[i],n:picked.filter(q=>q.sid===sec.id).length})).filter(x=>x.n).map(x=>x.code+' '+x.n).join(' · ');
    console.log('[FMAA] group exam mix:',_examMix);
  }catch(e){console.warn('Could not pre-build question pool:',e);}
  try{
    const isDraft=!!document.getElementById('exam-draft-toggle')?.checked;
    await db.collection('fmaa-exams').add({groupCode:d.groupCode.trim().toUpperCase(),title:d.title.trim(),durationMins:Number(d.durationMins),questionCount:Number(d.questionCount),units:d.units&&d.units.length?d.units:null,sectionId:null,startAt:new Date(startTs).toISOString(),endAt:new Date(endTs).toISOString(),isDraft,createdAt:new Date().toISOString(),createdBy:STATE.user.uid,questionIds:_examQuestionIds||[]});
    showToast((isDraft?'Exam saved as draft 📝':'Group exam created! 🎯')+(_examMix?' — '+_examMix:''),'success');
    STATE.dashExamDraft={groupCode:'',title:'',durationMins:60,questionCount:20,sectionId:null,units:[]};
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error creating exam: '+e.message,'error');}
}
async function deleteExam(id){
  const ok=await showModal({icon:'🗑️',title:'Delete Exam?',body:'Students will no longer see this exam.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  try{await db.collection('fmaa-exams').doc(id).delete();STATE.dashLoaded=false;await loadDashboard();}
  catch(e){showToast('Error deleting exam.','error');}
}
// Student-side: load active plan + exam for this student's group (only if approved)
async function loadGroupContent(){
  // BATCH 2026-07-30-01 (#1): mirrors the loadActiveLecture recheck fix from
  // 2026-07-22-02. The local cache of the student record only refreshes at
  // login or on the Register tab, so a mid-session instructor approval left
  // this function reading a stale groupCodeStatus:'pending'/no-group record
  // forever — checkin self-healed via Firestore recheck, this never did,
  // which is exactly why one newly-approved student could check in to a
  // lecture but never see the group's exam.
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
      STATE.groupPlanLoaded=false;STATE.groupExamLoaded=false;
    }catch(e){return;}
  }
  const gc=st.groupCode.toUpperCase();
  try{
    const [planSnap,examSnap,schedule]=await Promise.all([
      db.collection('fmaa-plans').where('groupCode','==',gc).get(),
      db.collection('fmaa-exams').where('groupCode','==',gc).get(),
      gsFetchRows(gc)
    ]);
    // Sort client-side to avoid composite index requirement + skip drafts
    const plans=planSnap.docs.map(d=>({id:d.id,...d.data()})).filter(p=>!p.isDraft).sort((a,b)=>b.createdAt>a.createdAt?1:-1);
    STATE.groupPlan=plans.length?plans[0]:null;
    // A saved schedule replaces the old weekly plan.
    if(schedule){
      const next=gsNext(schedule);
      STATE.groupPlan=next?{title:'Next lecture: '+gsWhen(next),weekLabel:next.title,note:[next.title,next.note].filter(Boolean).join(' · '),units:next.plannedUnitIds||[]}:null;
    }
    const now=new Date().toISOString();
    const exams=examSnap.docs.map(d=>({id:d.id,...d.data()})).filter(e=>!e.isDraft&&e.endAt>now).sort((a,b)=>a.endAt>b.endAt?1:-1);
    STATE.groupExam=exams.length?exams[0]:null;
    STATE.mySubmittedExams=STATE.groupExam&&await hasSubmittedExam(STATE.groupExam.id)?{[STATE.groupExam.id]:true}:{};
    STATE.groupPlanLoaded=true;STATE.groupExamLoaded=true;
    if(STATE.tab==='study')render();
  }catch(e){console.warn('Group content load error:',e);}
}
// Query by uid so results saved by older builds (random ids) also count.
async function hasSubmittedExam(examId){
  if(!STATE.user||!db)return false;
  try{
    const snap=await db.collection('fmaa-exam-results').where('uid','==',STATE.user.uid).where('examId','==',examId).limit(1).get();
    return !snap.empty;
  }catch(e){console.warn('Submission check failed:',e);return false;}
}
async function startGroupExam(examId){
  if(!STATE.groupExam)return;
  const exam=STATE.groupExam;
  const now=new Date(nowServer());
  if(now<new Date(exam.startAt)){showToast('This exam has not started yet.','warning');return;}
  if(now>new Date(exam.endAt)){showToast('This exam window has closed.','warning');return;}
  STATE.mockExam.status='loading';render();
  if(await hasSubmittedExam(examId)){
    STATE.mySubmittedExams={[examId]:true};STATE.mockExam.status='idle';render();
    showToast('You have already submitted this exam. Ask your instructor if you need a retake.','info',5000);
    return;
  }
  try{
    const examUnits=exam.units&&exam.units.length?exam.units:null;
    const sid=exam.sectionId;
    if(examUnits){const secIds=[...new Set(examUnits.map(uid=>uid.split('-')[0]))];for(const si of secIds)await ensureQuizzes(Number(si));}
    else if(sid)await ensureQuizzes(sid);else for(const s of S)await ensureQuizzes(s.id);
    // Use fixed question IDs if stored (guarantees same questions for all students)
    let mcqQ;
    if(exam.questionIds&&exam.questionIds.length){
      const idSet=new Set(exam.questionIds);
      const fixedPool=[];
      S.forEach(sec=>{sec.lessons.forEach(l=>{if(l.quizzes)l.quizzes.forEach(q=>{if(!isValidQuestion(q))return;const qid=q.id||q.q.slice(0,32);if(idSet.has(qid))fixedPool.push({...q,sid:sec.id,stitle:sec.title,sbar:sec.bar,sweight:sec.weight});});});});
      // Sort by original order, then shuffle options per student only
      mcqQ=exam.questionIds.map(qid=>fixedPool.find(q=>(q.id||q.q.slice(0,32))===qid)).filter(Boolean).map(shuffleQuestionOptions);
    } else {
      // Fallback for older exams saved without pre-built questionIds — same balanced
      // section/unit distribution as saveExam(), just computed on the fly here.
      const picked=pickQuestionsBalanced(examUnits,exam.questionCount);
      mcqQ=picked.map(q=>{const sec=S.find(s=>s.id===q.sid);return{...q,stitle:sec?sec.title:'',sbar:sec?sec.bar:''};}).map(shuffleQuestionOptions);
    }
    if(!mcqQ.length){showToast('No questions loaded for this exam yet.','warning');STATE.mockExam.status='idle';render();return;}
    // Hard deadline is whichever comes first: this student's full duration from
    // the moment they start, or the exam's scheduled end time. This must be
    // baked into deadlineTs itself (not just the initial mcqTime) because
    // mockStartTimer() recomputes mcqTime from deadlineTs on every tick —
    // a cap applied only to the starting value gets overwritten on the first tick.
    const fullDurationSecs=exam.durationMins*60;
    let examEndTs=new Date(exam.endAt).getTime();
    if(isNaN(examEndTs))examEndTs=nowServer()+fullDurationSecs*1000;
    const deadlineTs=Math.min(examEndTs,nowServer()+fullDurationSecs*1000);
    const secs=Math.max(0,Math.floor((deadlineTs-nowServer())/1000));
    // Criteria needed to rebuild an equivalent (freshly-shuffled) attempt later via
    // the student-side "Retake" action — kept separate from questionIds so a retake
    // never reuses the exact fixed set (or writes to the instructor's Results tab).
    const retakeCriteria={units:examUnits,questionCount:exam.questionCount||mcqQ.length,durationMins:exam.durationMins};
    STATE.mockExam={status:'mcq',mcqQ,mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:secs,mcqInterval:null,results:null,navOpen:false,isGroupExam:true,groupExamId:examId,groupExamTitle:exam.title,groupExamGroupCode:exam.groupCode,deadlineTs,mcqQuestionTimes:[],mcqQTimerStart:nowServer(),retakeCriteria};
    STATE.tab='mock-exam';render();
    // BATCH 2026-08-26-01: mark this student "in progress" for the instructor's live
    // Results view the instant the exam actually starts (questions loaded, timer set).
    // Deterministic doc id (examId_uid) means a page reload just overwrites in place
    // rather than creating duplicates. Deleted on submit in mockSubmitMCQ.
    if(STATE.user&&db){
      const _st=loadStudent();
      db.collection('fmaa-exam-progress').doc(examId+'_'+STATE.user.uid).set({
        examId,groupCode:exam.groupCode||'',uid:STATE.user.uid,
        studentName:_st?.name||'Student',studentId:_st?.studentId||'',
        startedAt:new Date(nowServer()).toISOString()
      }).catch(e=>console.warn('Progress write failed:',e));
    }
    if(secs<=0){mockSubmitMCQ(true);return;}
    mockStartTimer();
  }catch(e){
    console.error('startGroupExam failed:',e);
    showToast('Something went wrong loading the exam. Please try again.','error');
    STATE.mockExam.status='idle';render();
  }
}

// ─── DASH: PENDING GROUP REQUESTS ───────────────────────────────────────────
function renderDashRequests(){
  if(!STATE.dashRequestsLoaded){setTimeout(loadPendingRequests,0);return `<div style="text-align:center;padding:60px 20px;color:#aaa"><div style="font-size:28px;margin-bottom:10px">⏳</div><div style="font-size:13px">Loading requests…</div></div>`;}
  const list=STATE.dashPendingRequests||[];
  if(!list.length)return `<div style="padding:14px"><div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">✅</div><div style="font-size:14px;font-weight:500;color:#555">No pending requests</div><div style="font-size:12px;color:#888;margin-top:4px">New group-code requests from students will appear here.</div></div><button onclick="STATE.dashRequestsLoaded=false;loadPendingRequests()" style="width:100%;padding:10px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit">🔄 Refresh</button></div>`;
  const rows=list.map(s=>{
    const photoHtml=s.photo&&s.photo.startsWith('https://res.cloudinary.com/')?`<img src="${esc(s.photo)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%">`:`<span style="font-size:18px;font-weight:700;color:#1A5276">${esc((s.name||'?').charAt(0).toUpperCase())}</span>`;
    return `<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <div style="width:44px;height:44px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;border:2px solid #D6EAF8">${photoHtml}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:14px;font-weight:600;color:#1a1a1a">${esc(s.name||'Unnamed student')}</div>
          <div style="font-size:11px;color:#888;margin-top:2px">${esc(s.email||'')} · ${esc(s.mobile||'—')} · ${esc(s.country||'—')}</div>
        </div>
        <div style="text-align:right;flex-shrink:0"><div style="font-size:10px;color:#888">Requested</div><div style="font-size:13px;font-weight:700;color:#154360;background:#EBF5FB;padding:3px 10px;border-radius:10px">${esc(s.pendingGroupCode||'?')}</div></div>
      </div>
      <div style="display:flex;gap:8px">
        <button onclick="approveGroupRequest('${s.uid}')" style="flex:1;padding:10px;border-radius:8px;border:none;background:#1E8449;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">✅ Approve</button>
        <button onclick="rejectGroupRequest('${s.uid}')" style="flex:1;padding:10px;border-radius:8px;border:none;background:#FCEBEB;color:#A32D2D;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">🚫 Reject</button>
      </div>
    </div>`;
  }).join('');
  return `<div style="padding:14px"><div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:10px">PENDING GROUP-CODE REQUESTS (${list.length})</div>${rows}<button onclick="STATE.dashRequestsLoaded=false;loadPendingRequests()" style="width:100%;padding:10px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit;margin-top:8px">🔄 Refresh</button></div>`;
}

// ─── DASH: ANNOUNCEMENTS ────────────────────────────────────────────────────
function renderDashAnnouncements(){
  if(!STATE.dashAnnouncementsLoaded){setTimeout(loadDashboardAnnouncements,0);return `<div style="text-align:center;padding:60px 20px;color:#aaa"><div style="font-size:28px;margin-bottom:10px">⏳</div><div style="font-size:13px">Loading…</div></div>`;}
  const d=STATE.dashAnnounceDraft;
  const list=STATE.dashAnnouncements||[];
  const rows=list.length===0
    ?'<div style="text-align:center;padding:30px 14px;color:#aaa;font-size:13px">No announcements yet.</div>'
    :list.map(a=>{
      const dt=a.createdAt?new Date(a.createdAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
      return `<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:10px;padding:12px 14px;margin-bottom:8px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px">
          <div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#1a1a1a">${esc(a.title)}</div><div style="display:flex;gap:6px;margin-top:4px"><span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 8px;border-radius:10px;font-weight:500">${esc(a.groupCode||'ALL')}</span><span style="font-size:10px;color:#888">${dt}</span></div></div>
          <button onclick="deleteAnnouncement('${a.id}')" style="padding:5px 8px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit;flex-shrink:0">🗑️</button>
        </div>
        <div style="font-size:12px;color:#444;line-height:1.55;white-space:pre-wrap">${esc(a.body)}</div>
      </div>`;
    }).join('');
  return `<div style="padding:14px">
    <div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">📢 Broadcast a message</div>
    <div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;padding:14px;margin-bottom:16px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Target group</label><select onchange="STATE.dashAnnounceDraft.groupCode=this.value" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;background:#fff;box-sizing:border-box;color:#1a1a1a"><option value="">All students</option>${(STATE.dashGroups||[]).map(g=>`<option value="${esc(g.code)}" ${d.groupCode===g.code?'selected':''}>${esc(g.code)}</option>`).join('')}</select></div>
        <div><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Title *</label><input type="text" value="${esc(d.title)}" oninput="STATE.dashAnnounceDraft.title=this.value" placeholder="e.g. Class rescheduled" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;box-sizing:border-box"></div>
      </div>
      <div style="margin-bottom:10px"><label style="font-size:11px;color:#888;display:block;margin-bottom:4px">Message *</label><textarea oninput="STATE.dashAnnounceDraft.body=this.value" placeholder="Write the announcement…" style="width:100%;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;font-size:12px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;box-sizing:border-box;resize:vertical;min-height:80px">${esc(d.body||'')}</textarea></div>
      <button onclick="saveAnnouncement()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit">📢 Publish</button>
    </div>
    <div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">PUBLISHED (${list.length})</div>
    ${rows}
  </div>`;
}

// ─── DASH: CSV EXPORTS ──────────────────────────────────────────────────────
function exportStudentsCSV(){
  const rows=(STATE.dashStudents||[]).map(s=>[s.sid,s.name,s.email,s.mobile,s.country,s.city,s.groupCode,s.examdate,s.level,s.goal,s.role,s.company,s.university,s.gradYear,s.expYears,s.prevStudy,s.studyHours,s.heardFrom,s.whatsapp,s.lessons,s.accuracy,s.mcqTotal,s.registeredAt]);
  exportCSV(['StudentID','Name','Email','Mobile','Country','City','Group','ExamDate','Level','Goal','Role','Company','University','GradYear','ExpYears','PrevStudy','StudyHours','HeardFrom','WhatsApp','LessonsDone','Accuracy%','MCQTotal','RegisteredAt'],rows,'fmaa-students-'+new Date().toISOString().slice(0,10)+'.csv');
}
function exportResultsCSV(){
  const rows=(STATE.dashExamResults||[]).map(r=>[r.examTitle||'',r.groupCode||'',r.studentName||'',r.studentId||'',r.email||'',r.correct||0,r.total||0,r.total?Math.round((r.correct||0)/r.total*100):0,r.scaled||'',r.submittedAt||'']);
  exportCSV(['Exam','Group','Name','StudentID','Email','Correct','Total','Percent','Scaled','SubmittedAt'],rows,'fmaa-exam-results-'+new Date().toISOString().slice(0,10)+'.csv');
}
function exportAttendanceCSV(){
  const rows=(STATE.dashAttendance||[]).map(a=>[a.lectureTitle||'',a.groupCode||'',a.studentName||'',a.studentId||'',a.email||'',a.attendanceType||'',a.checkedInAt||'']);
  exportCSV(['Lecture','Group','Name','StudentID','Email','Type','CheckedInAt'],rows,'fmaa-attendance-'+new Date().toISOString().slice(0,10)+'.csv');
}
function exportLeaderboardCSV(){
  const rows=[...(STATE.dashStudents||[])].sort((a,b)=>b.lessons-a.lessons||b.accuracy-a.accuracy).map((s,i)=>[i+1,s.name,s.groupCode||'',s.lessons,TOTAL_LESSONS,s.accuracy,s.mcqTotal||0,s.country||'']);
  exportCSV(['Rank','Name','Group','LessonsDone','LessonsTotal','Accuracy%','MCQTotal','Country'],rows,'fmaa-leaderboard-'+new Date().toISOString().slice(0,10)+'.csv');
}

function renderDashboard(){
  if(!isInstructor())return'';
  const SUB_DASH=[
    {id:'students',icon:'\u{1F465}',label:'Students',short:'Students'},
    {id:'requests',icon:'\u{2705}',label:'Requests',short:'Requests'},
    {id:'progress',icon:'\u{1F4C8}',label:'Progress',short:'Progress'},
    {id:'activity',icon:'\u23F1\uFE0F',label:'Activity',short:'Activity'},
    {id:'leaderboard',icon:'\u{1F3C6}',label:'Leaderboard',short:'Leaders'},
    {id:'results',icon:'\u{1F4CA}',label:'Exam Results',short:'Results'},
    {id:'schedule',icon:'\u{1F4C5}',label:'Schedule',short:'Schedule'},
    {id:'exam',icon:'\u{1F3AF}',label:'Group Exam',short:'Exam'},
    {id:'lectures',icon:'\u{1F4DD}',label:'Lectures',short:'Lectures'},
    {id:'groups',icon:'\u{1F465}',label:'Groups',short:'Groups'},
    {id:'attendance',icon:'\u{1F4CB}',label:'Attendance',short:'Attend.'},
    {id:'announcements',icon:'\u{1F4E2}',label:'Announcements',short:'Announce'},
    {id:'errors',icon:'\u{1F41E}',label:'Errors',short:'Errors'},
  ];
  const tab=STATE.dashTab||'students';
  const students=STATE.dashStudents||[];
  const gf=(STATE.dashGroupFilter||'').toUpperCase().trim();
  const q=(STATE.dashSearchQ||'').toLowerCase().trim();
  const groups=[...new Set(students.map(s=>s.groupCode).filter(Boolean))].sort();
  let filtered=gf?students.filter(s=>s.groupCode===gf):students;
  if(q)filtered=filtered.filter(s=>s.name.toLowerCase().includes(q)||s.email.toLowerCase().includes(q)||s.sid.toLowerCase().includes(q)||s.country.toLowerCase().includes(q));

  let bodyHTML='';
  if(STATE.dashError){
    bodyHTML=`<div style="text-align:center;padding:60px 20px"><div style="font-size:36px;margin-bottom:12px">\u26A0\uFE0F</div><div style="font-size:15px;font-weight:500;color:#1a1a1a;margin-bottom:6px">Couldn't load data</div><div style="font-size:13px;color:#888;margin-bottom:20px;line-height:1.6">Check Firestore security rules then retry.</div><button onclick="STATE.dashError=false;STATE.dashLoaded=false;loadDashboard()" style="padding:11px 24px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit">\u{1F504} Retry</button></div>`;
  } else if(!STATE.dashLoaded&&STATE.dashLoading){
    bodyHTML=`<div style="text-align:center;padding:60px 20px;color:#aaa"><div style="font-size:32px;margin-bottom:12px">\u23F3</div><div style="font-size:14px">Loading...</div></div>`;
  } else if(tab==='students'){
    const groupFilter=groups.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><span style="font-size:11px;color:#888;align-self:center">Group:</span><button onclick="STATE.dashGroupFilter='';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${!gf?'#1A5276':'#d0d0d0'};background:${!gf?'#1A5276':'#f5f5f0'};color:${!gf?'#fff':'#555'}">All</button>${groups.map(g=>`<button onclick="STATE.dashGroupFilter='${g}';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${gf===g?'#1A5276':'#d0d0d0'};background:${gf===g?'#1A5276':'#f5f5f0'};color:${gf===g?'#fff':'#555'}">${esc(g)}</button>`).join('')}</div>`:'';
    const rows=filtered.map(s=>{
      const photoHtml=s.photo&&s.photo.startsWith('https://res.cloudinary.com/')?`<img src="${esc(s.photo)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%">`:`<span style="font-size:20px;font-weight:700;color:#1A5276">${esc((s.name||'?').charAt(0).toUpperCase())}</span>`;
      return`<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:.5px solid #f0f0eb;cursor:pointer" onclick="openStudentModal('${s.uid}')">
        <div style="width:48px;height:48px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;border:2px solid #D6EAF8">${photoHtml}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(s.name)}</span>
            <span style="font-size:10px;background:#EBF5FB;color:#1A5276;padding:1px 6px;border-radius:8px;font-weight:600;font-family:monospace">${s.sid}</span>
            ${s.groupCode?`<span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 6px;border-radius:8px;font-weight:500">${esc(s.groupCode)}</span>`:''}
            ${s.examdate?`<span style="font-size:10px;background:#D5F5E3;color:#186A3B;padding:1px 6px;border-radius:8px;font-weight:500">\u{1F4C5} ${s.examdate}</span>`:''}
          </div>
          <div style="font-size:11px;color:#888;margin-top:2px">${esc(s.email)} \u00B7 ${esc(s.country||'\u2014')}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:13px;font-weight:600;color:#1A5276">${s.lessons} lessons</div>
          <div style="font-size:11px;color:#888">${s.accuracy}% acc</div>
        </div>
      </div>`;
    }).join('');
    bodyHTML=`
      <div style="padding:10px 14px;border-bottom:.5px solid #e0e0d8;background:#f8f8f6">
        <div style="position:relative">
          <input id="dash-search" type="text" value="${esc(STATE.dashSearchQ||'')}" oninput="STATE.dashSearchQ=this.value;updateDashStudentList()" placeholder="Search name, email, ID, country\u2026" style="width:100%;padding:9px 12px 9px 36px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;box-sizing:border-box">
          <span style="position:absolute;left:11px;top:50%;transform:translateY(-50%);font-size:14px;pointer-events:none">\u{1F50D}</span>
          ${STATE.dashSearchQ?`<span onclick="STATE.dashSearchQ='';render()" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:16px;cursor:pointer;color:#aaa">\u00D7</span>`:''}
        </div>
        ${groupFilter}
        <div id="dash-student-count" style="font-size:11px;color:#888;margin-top:6px">${filtered.length} of ${students.length} students</div>
      </div>
      <div id="dash-student-rows">${rows.length?rows:`<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No students found.</div>`}</div>
      <div style="padding:12px 14px;border-top:.5px solid #e0e0d8;display:flex;gap:8px">
        <button onclick="STATE.dashLoaded=false;STATE.dashStudents=[];loadDashboard()" style="flex:1;padding:10px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit">\u{1F504} Refresh</button>
        <button onclick="exportStudentsCSV()" style="flex:1;padding:10px;border-radius:8px;border:none;background:#186A3B;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">\u{1F4E5} Export CSV</button>
      </div>`;
  } else if(tab==='progress'){
    const progressGf=(STATE.dashProgressGroupFilter||'').toUpperCase().trim();
    let progressFiltered=progressGf?students.filter(s=>s.groupCode===progressGf):students;
    const sorted=[...progressFiltered].sort((a,b)=>b.lessons-a.lessons);
    const progressGroupFilter=groups.length?`<div style="padding:8px 14px;border-bottom:.5px solid #e0e0d8;background:#f8f8f6;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="font-size:11px;color:#888">Group:</span><button onclick="STATE.dashProgressGroupFilter='';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${!progressGf?'#1A5276':'#d0d0d0'};background:${!progressGf?'#1A5276':'#f5f5f0'};color:${!progressGf?'#fff':'#555'}">All</button>${groups.map(g=>`<button onclick="STATE.dashProgressGroupFilter='${g}';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${progressGf===g?'#1A5276':'#d0d0d0'};background:${progressGf===g?'#1A5276':'#f5f5f0'};color:${progressGf===g?'#fff':'#555'}">${esc(g)}</button>`).join('')}</div>`:'';
    const rows=sorted.map((s,i)=>{
      const medal=i===0?'\u{1F947}':i===1?'\u{1F948}':i===2?'\u{1F949}':'';
      const accColor=s.accuracy>=70?'#1E8449':s.accuracy>=50?'#EF9F27':'#E24B4A';
      const mcqDisplay=typeof s.mcqTotal==='number'&&s.mcqTotal<1000000?s.mcqTotal:0;
      const streakDisplay=typeof s.streak==='number'&&s.streak<10000?s.streak:0;
      return`<div style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:.5px solid #f0f0eb">
        <div style="width:28px;text-align:center;font-size:14px;flex-shrink:0">${medal||`<span style="font-size:12px;color:#aaa">${i+1}</span>`}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(s.name)}</span>
            ${s.groupCode?`<span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 6px;border-radius:8px">${esc(s.groupCode)}</span>`:''}
          </div>
          <div style="font-size:11px;color:#888;margin-top:1px">${mcqDisplay} MCQs \u00B7 ${streakDisplay}\u{1F525} streak</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:13px;font-weight:600;color:#1A5276">${s.lessons}/${TOTAL_LESSONS}</div>
          <div style="font-size:11px;font-weight:500;color:${accColor}">${s.accuracy}% acc</div>
        </div>
      </div>`;
    }).join('');
    bodyHTML=`${progressGroupFilter}<div>${rows.length?rows:`<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No data yet.</div>`}</div>`;
  } else if(tab==='activity'){
    // BATCH 2026-08-25-01: Student Activity — study-time monitoring + Needs Attention
    const actGf=(STATE.dashActivityGroupFilter||'').toUpperCase().trim();
    let actFiltered=actGf?students.filter(s=>s.groupCode===actGf):students;
    const now=Date.now();
    const withMeta=actFiltered.map(s=>{
      const lastMs=s.lastActiveAt?new Date(s.lastActiveAt).getTime():0;
      const daysSince=lastMs?Math.floor((now-lastMs)/86400000):null;
      // studyTodayMinutes was only valid on the calendar day it was synced —
      // if lastActiveAt isn't today, treat "today" as 0 rather than showing
      // a stale figure from a previous day.
      const lastActiveIsToday=lastMs&&new Date(lastMs).toDateString()===new Date().toDateString();
      const todayMin=lastActiveIsToday?(s.studyTodayMinutes||0):0;
      const examSoon=(()=>{if(!s.examdate)return false;const d=new Date(s.examdate+'-01');const dd=Math.ceil((d-new Date())/86400000);return dd>0&&dd<=30;})();
      const lowAccuracy=(s.mcqTotal||0)>=10&&s.accuracy<50;
      const inactive=daysSince===null||daysSince>=3;
      const needsAttention=(inactive&&(examSoon||s.groupCode))||lowAccuracy;
      let reason='';
      if(inactive&&examSoon)reason='Inactive '+(daysSince===null?'(never active)':daysSince+'d')+' · exam soon';
      else if(inactive)reason='Inactive '+(daysSince===null?'(never active)':daysSince+'d');
      else if(lowAccuracy)reason='Low accuracy ('+s.accuracy+'%)';
      return{...s,daysSince,todayMin,needsAttention,reason};
    });
    const attention=withMeta.filter(s=>s.needsAttention).sort((a,b)=>(b.daysSince??999)-(a.daysSince??999));
    const sortKey=STATE.dashActivitySort||'lastActive';
    const sorters={
      lastActive:(a,b)=>(a.daysSince??999)-(b.daysSince??999),
      week:(a,b)=>(b.studyWeekMinutes||0)-(a.studyWeekMinutes||0),
      today:(a,b)=>(b.todayMin||0)-(a.todayMin||0),
      streak:(a,b)=>(b.streak||0)-(a.streak||0),
      accuracy:(a,b)=>(b.accuracy||0)-(a.accuracy||0)
    };
    const sortedAll=[...withMeta].sort(sorters[sortKey]||sorters.lastActive);
    const actGroupFilter=groups.length?`<div style="padding:8px 14px;border-bottom:.5px solid #e0e0d8;background:#f8f8f6;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="font-size:11px;color:#888">Group:</span><button onclick="STATE.dashActivityGroupFilter='';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${!actGf?'#1A5276':'#d0d0d0'};background:${!actGf?'#1A5276':'#f5f5f0'};color:${!actGf?'#fff':'#555'}">All</button>${groups.map(g=>`<button onclick="STATE.dashActivityGroupFilter='${g}';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${actGf===g?'#1A5276':'#d0d0d0'};background:${actGf===g?'#1A5276':'#f5f5f0'};color:${actGf===g?'#fff':'#555'}">${esc(g)}</button>`).join('')}</div>`:'';
    const sortBtns=[['lastActive','Last Active'],['week','This Week'],['today','Today'],['streak','Streak'],['accuracy','Accuracy']].map(([k,lbl])=>`<button onclick="STATE.dashActivitySort='${k}';render()" style="padding:4px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${sortKey===k?'#1A5276':'#d0d0d0'};background:${sortKey===k?'#1A5276':'#fff'};color:${sortKey===k?'#fff':'#555'}">${lbl}</button>`).join('');
    const attentionHTML=attention.length?`<div style="padding:12px 14px;background:#FCEBEB;border-bottom:1px solid #E24B4A30">
      <div style="font-size:12px;font-weight:700;color:#791F1F;letter-spacing:.5px;margin-bottom:8px">⚠️ NEEDS ATTENTION (${attention.length})</div>
      ${attention.slice(0,10).map(s=>`<div onclick="openStudentModal('${s.uid}')" style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:.5px solid #E24B4A20;cursor:pointer">
        <div style="flex:1;min-width:0"><span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(s.name)}</span>${s.groupCode?` <span style="font-size:10px;background:#fff;color:#791F1F;padding:1px 6px;border-radius:8px">${esc(s.groupCode)}</span>`:''}</div>
        <div style="font-size:11px;color:#A32D2D;font-weight:500;flex-shrink:0">${esc(s.reason)}</div>
      </div>`).join('')}
      ${attention.length>10?`<div style="font-size:11px;color:#A32D2D;margin-top:6px">+${attention.length-10} more</div>`:''}
    </div>`:`<div style="padding:12px 14px;background:#D5F5E3;border-bottom:1px solid #1E844930;font-size:12px;color:#186A3B;font-weight:500">✅ No students need attention right now.</div>`;
    const tableRows=sortedAll.map(s=>{
      const inactiveColor=s.daysSince===null?'#E24B4A':s.daysSince>=3?'#E24B4A':s.daysSince>=1?'#EF9F27':'#1E8449';
      const lastActiveLabel=s.daysSince===null?'Never':s.daysSince===0?'Today':s.daysSince===1?'Yesterday':s.daysSince+'d ago';
      return`<div onclick="openStudentModal('${s.uid}')" style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:.5px solid #f0f0eb;cursor:pointer">
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(s.name)}</span>${s.groupCode?`<span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 6px;border-radius:8px">${esc(s.groupCode)}</span>`:''}</div>
          <div style="font-size:11px;color:#888;margin-top:2px">Today ${fmtStudyTime(s.todayMin)} · Week ${fmtStudyTime(s.studyWeekMinutes||0)} · ${s.streak||0}🔥</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:11px;font-weight:600;color:${inactiveColor}">${lastActiveLabel}</div>
          <div style="font-size:11px;color:#888">${s.lessons}/${TOTAL_LESSONS} · ${s.accuracy}%</div>
        </div>
      </div>`;
    }).join('');
    bodyHTML=`${actGroupFilter}${attentionHTML}
      <div style="padding:10px 14px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;border-bottom:.5px solid #e0e0d8"><span style="font-size:11px;color:#888">Sort:</span>${sortBtns}</div>
      <div>${tableRows||`<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No data yet.</div>`}</div>
      <div style="font-size:10px;color:#aaa;padding:10px 14px;text-align:center">Study time is approximate — tracked while a student has the app open and in the foreground.</div>`;
  } else if(tab==='leaderboard'){
    const lbGf=(STATE.dashLbGroupFilter||'').toUpperCase().trim();
    let lbFiltered=lbGf?students.filter(s=>s.groupCode===lbGf):students;
    const lbSorted=[...lbFiltered].sort((a,b)=>b.lessons!==a.lessons?b.lessons-a.lessons:b.accuracy-a.accuracy);
    const lbGroupFilter=groups.length?`<div style="padding:8px 14px;border-bottom:.5px solid #e0e0d8;background:#f8f8f6;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="font-size:11px;color:#888">Group:</span><button onclick="STATE.dashLbGroupFilter='';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${!lbGf?'#1A5276':'#d0d0d0'};background:${!lbGf?'#1A5276':'#f5f5f0'};color:${!lbGf?'#fff':'#555'}">All</button>${groups.map(g=>`<button onclick="STATE.dashLbGroupFilter='${g}';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${lbGf===g?'#1A5276':'#d0d0d0'};background:${lbGf===g?'#1A5276':'#f5f5f0'};color:${lbGf===g?'#fff':'#555'}">${esc(g)}</button>`).join('')}</div>`:'';
    const lbRows=lbSorted.map((s,i)=>{
      const medal=i===0?'\u{1F947}':i===1?'\u{1F948}':i===2?'\u{1F949}':'';
      const accColor=s.accuracy>=70?'#1E8449':s.accuracy>=50?'#EF9F27':'#E24B4A';
      const mcqDisplay=typeof s.mcqTotal==='number'&&s.mcqTotal<1000000?s.mcqTotal:0;
      const photoHtml=s.photo&&s.photo.startsWith('https://res.cloudinary.com/')?`<img src="${esc(s.photo)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%">`:`<span style="font-size:16px;font-weight:700;color:#1A5276">${esc((s.name||'?').charAt(0).toUpperCase())}</span>`;
      return`<div style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:.5px solid #f0f0eb;cursor:pointer" onclick="openStudentModal('${s.uid}')">
        <div style="width:28px;text-align:center;font-size:16px;flex-shrink:0">${medal||`<span style="font-size:12px;color:#aaa;font-weight:600">${i+1}</span>`}</div>
        <div style="width:40px;height:40px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;border:2px solid #D6EAF8">${photoHtml}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(s.name)}</span>
            ${s.groupCode?`<span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 6px;border-radius:8px">${esc(s.groupCode)}</span>`:''}
          </div>
          <div style="font-size:11px;color:#888;margin-top:1px">${mcqDisplay} MCQs \u00B7 ${esc(s.country||'')}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:13px;font-weight:600;color:#1A5276">${s.lessons}/${TOTAL_LESSONS}</div>
          <div style="font-size:11px;font-weight:500;color:${accColor}">${s.accuracy}% acc</div>
        </div>
      </div>`;
    }).join('');
    bodyHTML=`${lbGroupFilter}${lbRows.length?`<div>${lbRows}</div>`:`<div style="text-align:center;padding:40px 20px;color:#aaa;font-size:13px">No students yet.</div>`}<div style="padding:12px 14px;border-top:.5px solid #e0e0d8"><button onclick="exportLeaderboardCSV()" style="width:100%;padding:10px;border-radius:8px;border:none;background:#186A3B;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">\u{1F4E5} Export CSV</button></div>`;
  } else if(tab==='results'){
    // Check if showing exam questions review
    if(STATE.dashExamReview){
      const rev=STATE.dashExamReview;
      const qCards=rev.questions.map((q,i)=>{
        const opts=(q.o||[]).map((opt,oi)=>{
          const isCorrect=oi===q.a;
          return`<div style="display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border-radius:8px;background:${isCorrect?'#D5F5E3':'#f8f8f6'};border:${isCorrect?'1px solid #1E8449':'.5px solid #e0e0d8'};margin-bottom:5px">
            <span style="width:20px;height:20px;border-radius:50%;background:${isCorrect?'#1E8449':'#e0e0d8'};color:${isCorrect?'#fff':'#666'};font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${isCorrect?'✓':String.fromCharCode(65+oi)}</span>
            <span style="font-size:13px;color:${isCorrect?'#186A3B':'#444'};font-weight:${isCorrect?'600':'400'};line-height:1.4">${esc(opt)}</span>
          </div>`;}).join('');
        const secInfo=S.find(s=>s.id===q.sid);
        return`<div style="background:#fff;border:.5px solid #e0e0d8;border-left:3px solid ${secInfo?secInfo.bar:'#1A5276'};border-radius:10px;padding:12px 14px;margin-bottom:10px">
          <div style="font-size:10px;font-weight:600;color:#888;letter-spacing:.5px;margin-bottom:6px">Q${i+1}${secInfo?' · '+esc(secInfo.title):''}</div>
          <div style="font-size:14px;font-weight:500;color:#1a1a1a;line-height:1.55;margin-bottom:10px;white-space:pre-wrap">${esc(q.q)}</div>
          ${opts}
          ${q.e?`<div style="background:#FFF8E7;border-radius:8px;padding:9px 12px;margin-top:8px"><div style="font-size:10px;font-weight:700;color:#856404;letter-spacing:.5px;margin-bottom:3px">💡 EXPLANATION</div><div style="font-size:12px;color:#444;line-height:1.6">${esc(q.e)}</div></div>`:''}
        </div>`;
      }).join('');
      bodyHTML=`<div style="padding:12px 14px;border-bottom:.5px solid #e0e0d8;display:flex;align-items:center;gap:10px;background:#f8f8f6">
        <button onclick="STATE.dashExamReview=null;render()" style="padding:6px 12px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit">‹ Back</button>
        <div><div style="font-size:14px;font-weight:600;color:#1a1a1a">${esc(rev.title)}</div><div style="font-size:11px;color:#888">${rev.questions.length} questions · ${esc(rev.groupCode)}</div></div>
      </div>
      <div style="padding:14px;overflow-y:auto;flex:1">${qCards}<div style="height:20px"></div></div>`;
    } else {
    const results=STATE.dashExamResults||[];
    const exams=STATE.dashExams||[];
    // Group results by examId
    const byExam={};
    // Seed from the exams collection FIRST, so every created exam is visible — including ones
    // with zero submissions. Previously this list was built purely from `results`, which meant
    // an exam a student took but whose submission never wrote to Firestore (or hadn't been
    // submitted yet) was completely invisible here, with no way to tell "never taken" apart
    // from "submission failed to save."
    exams.forEach(ex=>{byExam[ex.id]={examId:ex.id,examTitle:ex.title||'Exam',groupCode:ex.groupCode||'',results:[],inProgress:[],_noSubmissions:true};});
    results.forEach(r=>{if(!byExam[r.examId])byExam[r.examId]={examId:r.examId,examTitle:r.examTitle||'Exam',groupCode:r.groupCode||'',results:[],inProgress:[]};byExam[r.examId].results.push(r);byExam[r.examId]._noSubmissions=false;});
    // Sort each exam's results by score desc
    Object.values(byExam).forEach(e=>e.results.sort((a,b)=>b.scaled-a.scaled));
    // BATCH 2026-08-26-01: merge in-progress students (started, not yet submitted).
    // A progress doc left over from a student who DID submit (write raced the
    // delete, or it simply failed) is dropped here rather than shown as "in
    // progress" — the submitted result is always the source of truth.
    (STATE.dashExamProgress||[]).forEach(p=>{
      if(!byExam[p.examId])byExam[p.examId]={examId:p.examId,examTitle:p.examTitle||'Exam',groupCode:p.groupCode||'',results:[],inProgress:[]};
      const ex=byExam[p.examId];
      if(ex.results.some(r=>r.uid===p.uid))return;
      ex.inProgress.push(p);
    });
    Object.values(byExam).forEach(e=>e.inProgress.sort((a,b)=>(a.startedAt||'')>(b.startedAt||'')?1:-1));
    // Group filter
    const rgf=(STATE.dashResultsGroupFilter||'').toUpperCase().trim();
    const allResultGroups=[...new Set(Object.values(byExam).map(e=>e.groupCode).filter(Boolean))].sort();
    const rgfBtns='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px"><span style="font-size:11px;color:#888;align-self:center">Group:</span><button onclick="STATE.dashResultsGroupFilter=\'\';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid '+(rgf?'#d0d0d0':'#1A5276')+';background:'+(rgf?'#f5f5f0':'#1A5276')+';color:'+(rgf?'#555':'#fff')+'">All</button>'+allResultGroups.map(g=>'<button onclick="STATE.dashResultsGroupFilter=\''+g+'\';render()" style="padding:3px 10px;border-radius:12px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid '+(rgf===g?'#1A5276':'#d0d0d0')+';background:'+(rgf===g?'#1A5276':'#f5f5f0')+';color:'+(rgf===g?'#fff':'#555')+'">'+esc(g)+'</button>').join('')+'</div>';
    const filteredExams=Object.values(byExam).filter(e=>!rgf||e.groupCode===rgf).sort((a,b)=>(b.results[0]?.submittedAt||'')>(a.results[0]?.submittedAt||'')?1:-1);
    if(!exams.length&&!results.length){
      bodyHTML=`<div style="padding:14px">${rgfBtns}<div style="text-align:center;padding:60px 20px;color:#aaa"><div style="font-size:40px;margin-bottom:12px">📊</div><div style="font-size:14px">No exam results yet.</div></div></div>`;
    } else {
      const examBlocks=filteredExams.map(ex=>{
        const passCount=ex.results.filter(r=>r.pass).length;
        const failCount=ex.results.length-passCount;
        const isCollapsed=STATE.dashResultsCollapsed[ex.examId]!==false;// default collapsed
        const examObj=exams.find(e=>e.id===ex.examId);
        const examDate=ex.results[0]?.submittedAt?new Date(ex.results[0].submittedAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):(examObj?.createdAt?'Created '+new Date(examObj.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'');
        // A student who started but the exam window has since closed is no longer
        // meaningfully "in progress" — label it as a stalled/incomplete attempt instead.
        const examClosed=!!(examObj&&examObj.endAt&&new Date(examObj.endAt)<new Date());
        const inProgressRows=(ex.inProgress||[]).map(p=>{
          const startedAgo=timeAgo(p.startedAt);
          const label=examClosed?'⚠️ Started, not submitted':'⏳ In Progress';
          const bg2=examClosed?'#FCEBEB':'#FFFBEB',bd2=examClosed?'#E24B4A40':'#EF9F2740',tc2=examClosed?'#A32D2D':'#854F0B';
          return`<div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:.5px solid #f0f0eb;background:${bg2}10">
            <div style="width:28px;height:28px;border-radius:50%;background:${bg2};border:.5px solid ${bd2};display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0">${examClosed?'⚠️':'⏳'}</div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(p.studentName||'Student')}</span>
                <span style="font-size:10px;background:#EBF5FB;color:#1A5276;padding:1px 6px;border-radius:8px;font-family:monospace">${esc(p.studentId||'')}</span>
                <span style="font-size:10px;background:${bg2};color:${tc2};padding:1px 6px;border-radius:8px;font-weight:600;border:.5px solid ${bd2}">${label}</span>
              </div>
              <div style="font-size:11px;color:#888;margin-top:2px">Started ${startedAgo}</div>
            </div>
          </div>`;
        }).join('');
        const studentRows=isCollapsed?'':ex.results.map((r,i)=>{
          const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1);
          const{col,bg}=examScoreColor(r);
          const secBadges=r.secScores?Object.entries(r.secScores).map(([sid,sc])=>{const pct=sc.total?Math.round(sc.correct/sc.total*100):0;const secObj=S.find(s=>s.id===parseInt(sid));return`<span style="font-size:9px;background:${secObj?secObj.bg:'#f0f0eb'};color:${secObj?secObj.strong:'#555'};padding:1px 6px;border-radius:8px">${esc(sc.title)}: ${pct}%</span>`;}).join(''):'';
          const time=r.submittedAt?new Date(r.submittedAt).toLocaleString('en-GB',{hour:'2-digit',minute:'2-digit'}):'';
          const rid=r.id||(ex.examId+'-'+i);
          const hasTiming=!!(r.answers&&r.answers.length&&r.answers[0]&&r.answers[0].timeMs!=null);
          const timingLine=hasTiming?`<div style="font-size:11px;color:#888;margin-top:2px">⏱ avg ${fmtTime(r.avgTimeMs||0)}/question · total ${fmtTime(r.totalTimeMs||0)}${r.autoSubmitted?' · <span style="color:#B9770E">auto-submitted</span>':''}</div>`:'';
          const timesOpen=!!(STATE.dashResultsTimeOpen&&STATE.dashResultsTimeOpen[rid]);
          const timeToggleBtn=hasTiming?`<button onclick="event.stopPropagation();STATE.dashResultsTimeOpen=STATE.dashResultsTimeOpen||{};STATE.dashResultsTimeOpen['${rid}']=!STATE.dashResultsTimeOpen['${rid}'];render()" style="padding:3px 8px;border-radius:6px;border:.5px solid #d0d0d8;background:#fafaf8;color:#555;font-size:10px;cursor:pointer;font-family:inherit;white-space:nowrap">${timesOpen?'Hide times':'⏱ Per-question times'}</button>`:'';
          const timesBreakdown=(hasTiming&&timesOpen)?`<div style="margin-top:8px;background:#faf9f5;border:.5px solid #ececec;border-radius:8px;padding:8px 10px;display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:6px">${r.answers.map((a,qi)=>{const ok=a.correct;const c=ok?'#1E8449':'#E24B4A';return`<div style="font-size:10px;color:#555;background:#fff;border:.5px solid #e8e8e0;border-radius:6px;padding:4px 6px;text-align:center"><span style="font-weight:600;color:${c}">Q${qi+1}</span> ${fmtTime(a.timeMs||0)}</div>`;}).join('')}</div>`:'';
          return`<div style="display:flex;align-items:flex-start;gap:10px;padding:9px 14px;border-bottom:.5px solid #f0f0eb">
            <div style="width:28px;height:28px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-size:${i<3?'14':'11'}px;font-weight:600;color:${col};flex-shrink:0">${medal}</div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span style="font-size:13px;font-weight:500;color:#1a1a1a">${esc(r.studentName||'Student')}</span>
                <span style="font-size:10px;background:#EBF5FB;color:#1A5276;padding:1px 6px;border-radius:8px;font-family:monospace">${r.studentId||''}</span>
                <span style="font-size:10px;background:${r.pass?'#D5F5E3':'#FCEBEB'};color:${r.pass?'#186A3B':'#A32D2D'};padding:1px 6px;border-radius:8px;font-weight:600">${r.pass?'PASS':'FAIL'}</span>
              </div>
              <div style="font-size:11px;color:#888;margin-top:2px">${r.correct}/${r.scoreDenom||r.total} correct (${r.rawPct}%) · score: ${r.scaled}/${r.scaleMax||300}</div>
              ${timingLine}
              ${secBadges?`<div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:4px">${secBadges}</div>`:''}
              ${timeToggleBtn?`<div style="margin-top:6px">${timeToggleBtn}</div>`:''}
              ${timesBreakdown}
            </div>
            <div style="text-align:right;flex-shrink:0;font-size:11px;color:#888">${time}<div style="margin-top:6px"><button onclick="event.stopPropagation();allowExamRetake('${r.id}')" style="padding:3px 8px;border-radius:6px;border:.5px solid #d0d0d8;background:#fff;color:#555;font-size:10px;cursor:pointer;font-family:inherit;white-space:nowrap">Allow retake</button></div></div>
          </div>`;
        }).join('');
        const reviewBtn=examObj&&examObj.questionIds&&examObj.questionIds.length?`<button onclick="event.stopPropagation();openExamQuestionsReview('${ex.examId}')" style="padding:5px 10px;border-radius:6px;border:.5px solid #1A527640;background:#EBF5FB;color:#154360;font-size:11px;cursor:pointer;font-family:inherit">📋 Questions</button>`:'';
        const analyticsBtn=`<button onclick="event.stopPropagation();STATE.dashExamAnalytics=STATE.dashExamAnalytics==='${ex.examId}'?null:'${ex.examId}';render()" style="padding:5px 10px;border-radius:6px;border:.5px solid #7D3C9840;background:#F4ECF7;color:#5B2C6F;font-size:11px;cursor:pointer;font-family:inherit">📈 Analytics</button>`;
        const analyticsHTML=STATE.dashExamAnalytics===ex.examId?(()=>{const a=computeExamAnalytics(ex.examId);if(!a||!a.hardest)return `<div style="padding:12px 14px;background:#faf9f5;font-size:12px;color:#888">No analytics available for this exam.</div>`;const secRows=Object.entries(a.secStats||{}).map(([sid,st])=>{const sec=S.find(s=>s.id===parseInt(sid));const pct=st.total?Math.round(st.correct/st.total*100):0;const c=pct>=70?'#1E8449':pct>=50?'#EF9F27':'#E24B4A';return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><div style="width:30px;font-size:11px;color:${sec?sec.strong:'#555'};font-weight:600">${sec?sec.emoji:''}${sid}</div><div style="flex:1;height:6px;background:#f0f0eb;border-radius:3px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${c}"></div></div><div style="font-size:11px;font-weight:600;color:${c};width:44px;text-align:right">${pct}%</div></div>`;}).join('');const hardestHTML=a.hardest.map((h,i)=>`<div style="padding:8px 10px;background:#fff;border:.5px solid #e0e0d8;border-radius:8px;margin-bottom:6px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:4px"><span style="font-size:11px;background:#FCEBEB;color:#A32D2D;padding:1px 6px;border-radius:8px;font-weight:600">${h.pct}% got right</span><span style="font-size:10px;color:#888">${h.correct}/${h.total}</span></div><div style="font-size:12px;color:#444;line-height:1.5">${esc((h.q&&h.q.q||'').slice(0,140))}${(h.q&&h.q.q||'').length>140?'…':''}</div></div>`).join('');return `<div style="padding:14px;background:#faf9f5;border-top:.5px solid #e0e0d8"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"><div style="background:#EBF5FB;border-radius:8px;padding:10px;text-align:center"><div style="font-size:20px;font-weight:700;color:#154360">${a.scaledAvg||0}/${a.scaleMax||300}</div><div style="font-size:10px;color:#888">Avg score</div></div><div style="background:#D5F5E3;border-radius:8px;padding:10px;text-align:center"><div style="font-size:20px;font-weight:700;color:#186A3B">${a.pctAvg||0}%</div><div style="font-size:10px;color:#888">Avg accuracy</div></div></div>${secRows?`<div style="font-size:11px;font-weight:600;color:#555;margin-bottom:6px">SECTION PERFORMANCE</div>${secRows}`:''}${hardestHTML?`<div style="font-size:11px;font-weight:600;color:#555;margin:12px 0 6px">🔴 HARDEST QUESTIONS (top 5)</div>${hardestHTML}`:''}</div>`;})():'';
        return`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:12px;margin-bottom:10px;overflow:hidden">
          <div onclick="STATE.dashResultsCollapsed['${ex.examId}']=${isCollapsed?'false':'true'};render()" style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;cursor:pointer;background:#f8f8f6;border-bottom:${isCollapsed?'none':'.5px solid #e0e0d8'}">
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span style="font-size:14px;font-weight:600;color:#1a1a1a">${esc(ex.examTitle)}</span>
                <span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 8px;border-radius:10px;font-weight:500">${esc(ex.groupCode)}</span>
              </div>
              <div style="font-size:11px;color:#888;margin-top:2px">${examDate} · ${ex.results.length} submissions</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
              ${!examClosed&&ex.inProgress.length?`<span style="font-size:11px;color:#854F0B;background:#FFFBEB;border:.5px solid #EF9F2740;padding:3px 8px;border-radius:8px;font-weight:600;white-space:nowrap">⏳ ${ex.inProgress.length} in progress</span>`:''}
              ${ex._noSubmissions?'<span style="font-size:11px;color:#B9770E;background:#FEF5E7;padding:3px 8px;border-radius:8px;font-weight:500">No submissions yet</span>':`<div style="text-align:right"><div style="font-size:12px;font-weight:600;color:#186A3B">${passCount} passed</div><div style="font-size:11px;color:#E24B4A">${failCount} failed</div></div>`}
              ${analyticsBtn}
              ${reviewBtn}
              <span style="font-size:16px;color:#bbb;transition:transform .2s;transform:rotate(${isCollapsed?'0':'90'}deg)">›</span>
            </div>
          </div>
          ${analyticsHTML}
          ${isCollapsed?'':(ex._noSubmissions&&!ex.inProgress.length?'<div style="padding:16px 14px;text-align:center;color:#aaa;font-size:12px">No student has submitted this exam yet. If a student says they completed it, check their connection at submit time — group exam results save directly to the server.</div>':inProgressRows+studentRows)}
        </div>`;
      }).join('');
      bodyHTML=`<div style="padding:10px 14px;display:flex;gap:8px;align-items:center">${rgfBtns}<button onclick="STATE.dashLoaded=false;loadDashboard()" title="Refresh to see students who just started" style="padding:6px 12px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap">🔄 Refresh</button><button onclick="exportResultsCSV()" style="padding:6px 12px;border-radius:8px;border:none;background:#186A3B;color:#fff;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap">📥 CSV</button></div><div style="padding:0 14px 14px">${examBlocks}</div>`;
    }
    } // end dashExamReview else
  } else if(tab==='plan'){
    const d=STATE.dashPlanDraft;
    const allUnits=S.flatMap(sec=>sec.lessons.map(l=>({id:l.id,title:l.title,secTitle:sec.title,bar:sec.bar,bg:sec.bg,strong:sec.strong})));
    const unitSelector=`<div style="max-height:220px;overflow-y:auto;border:.5px solid #d0d0d0;border-radius:8px;background:#fafaf8">${S.map(sec=>`<div><div style="font-size:10px;font-weight:600;color:${sec.text};padding:6px 10px 4px;background:${sec.bg};letter-spacing:.5px">${esc(sec.title)}</div>${sec.lessons.map(l=>{const sel=d.units.includes(l.id);return`<label style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-bottom:.5px solid #f0f0eb;cursor:pointer;background:${sel?sec.bg:'transparent'}"><input type="checkbox" ${sel?'checked':''} onchange="togglePlanUnit('${l.id}')" style="accent-color:${sec.bar};cursor:pointer;flex-shrink:0"><span style="font-size:12px;color:${sel?sec.strong:'#444'};font-weight:${sel?'500':'400'}">${esc(l.title)}</span></label>`;}).join('')}</div>`).join('')}</div>`;
    const existing=(STATE.dashPlans||[]).map(p=>`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:10px;padding:12px 14px;margin-bottom:8px"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px"><span style="font-size:13px;font-weight:600;color:#1a1a1a">${esc(p.weekLabel)}</span><span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 8px;border-radius:10px;font-weight:500">${esc(p.groupCode)}</span>${p.isDraft?`<span style="font-size:10px;background:#FAEEDA;color:#854F0B;padding:1px 8px;border-radius:10px;font-weight:600">📝 DRAFT</span>`:`<span style="font-size:10px;background:#D5F5E3;color:#186A3B;padding:1px 8px;border-radius:10px;font-weight:600">✅ PUBLISHED</span>`}</div><div style="font-size:11px;color:#888">${p.units.length} unit${p.units.length!==1?'s':''} assigned${p.note?` \u00B7 "${esc(p.note.slice(0,40))}${p.note.length>40?'\u2026':''}"`:''}</div></div><div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0"><button onclick="togglePlanDraft('${p.id}',${!!p.isDraft})" style="padding:5px 10px;border-radius:6px;border:.5px solid ${p.isDraft?'#186A3B40':'#EF9F2740'};background:${p.isDraft?'#D5F5E3':'#FAEEDA'};color:${p.isDraft?'#186A3B':'#854F0B'};font-size:10px;font-weight:600;cursor:pointer;font-family:inherit">${p.isDraft?'▶ Publish':'📝 Draft'}</button><button onclick="deletePlan('${p.id}')" style="padding:5px 10px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit">\u{1F5D1}\uFE0F</button></div></div></div>`).join('');
    bodyHTML=`<div style="padding:14px"><div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">\u2795 Create Weekly Plan</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Group Code *</label><select id="plan-group" onchange="STATE.dashPlanDraft.groupCode=this.value" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box;color:#1a1a1a"><option value="">Select group...</option>${(STATE.dashGroups||[]).map(g=>`<option value="${esc(g.code)}" ${d.groupCode===g.code?"selected":""}>${esc(g.code)}</option>`).join("")}</select></div>
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Week Label *</label><input id="plan-week" type="text" value="${esc(d.weekLabel)}" oninput="STATE.dashPlanDraft.weekLabel=this.value" placeholder="e.g. Week 1 \u2014 SU 1-3" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"></div>
      </div>
      <div style="margin-bottom:10px"><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Select Units * <span style="color:#1A5276">(${d.units.length} selected)</span></label>${unitSelector}</div>
      <div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Note to students (optional)</label><input type="text" value="${esc(d.note)}" oninput="STATE.dashPlanDraft.note=this.value" placeholder="e.g. Focus on journal entries \u2014 quiz on Tuesday" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"></div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:0"><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#555;cursor:pointer"><input type="checkbox" id="plan-draft-toggle" style="accent-color:#EF9F27;cursor:pointer">Save as draft (hidden from students)</label></div>
      <button onclick="savePlan()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#1A5276;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;margin-top:8px">\u{1F4C5} Publish Plan</button>
      ${existing?`<div style="margin-top:16px"><div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">EXISTING PLANS</div>${existing}</div>`:''}
    </div>`;
  } else if(tab==='exam'){
    const d=STATE.dashExamDraft;
    const existing=(STATE.dashExams||[]).map(e=>{
      const now=new Date();const start=new Date(e.startAt);const end=new Date(e.endAt);
      const status=now<start?'\u23F3 Upcoming':now>end?'\u2705 Closed':'\u{1F534} Live';
      const statusBg=now<start?'#FAEEDA':now>end?'#D5F5E3':'#FCEBEB';
      const statusColor=now<start?'#633806':now>end?'#186A3B':'#A32D2D';
      return`<div style="background:#fff;border:.5px solid #e0e0d8;border-radius:10px;padding:12px 14px;margin-bottom:8px"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px"><span style="font-size:13px;font-weight:600;color:#1a1a1a">${esc(e.title)}</span><span style="font-size:10px;background:#F4ECF7;color:#6C3483;padding:1px 8px;border-radius:10px;font-weight:500">${esc(e.groupCode)}</span><span style="font-size:10px;background:${statusBg};color:${statusColor};padding:1px 8px;border-radius:10px;font-weight:500">${status}</span>${e.isDraft?`<span style="font-size:10px;background:#FAEEDA;color:#854F0B;padding:1px 8px;border-radius:10px;font-weight:600">📝 DRAFT</span>`:''}</div><div style="font-size:11px;color:#888">${e.questionCount} Qs \u00B7 ${e.durationMins} min \u00B7 ${new Date(e.startAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} \u2192 ${new Date(e.endAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div></div><div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0"><button onclick="toggleExamDraft('${e.id}',${!!e.isDraft})" style="padding:5px 10px;border-radius:6px;border:.5px solid ${e.isDraft?'#186A3B40':'#EF9F2740'};background:${e.isDraft?'#D5F5E3':'#FAEEDA'};color:${e.isDraft?'#186A3B':'#854F0B'};font-size:10px;font-weight:600;cursor:pointer;font-family:inherit">${e.isDraft?'▶ Publish':'📝 Draft'}</button><button onclick="deleteExam('${e.id}')" style="padding:5px 10px;border-radius:6px;border:.5px solid #E24B4A40;background:#FCEBEB;color:#A32D2D;font-size:11px;cursor:pointer;font-family:inherit">\u{1F5D1}\uFE0F</button></div></div></div>`;
    }).join('');
    const sectionOpts=`<option value="">All sections (mixed)</option>${S.map(s=>`<option value="${s.id}" ${d.sectionId==s.id?'selected':''}>${esc(s.title)}</option>`).join('')}`;
    bodyHTML=`<div style="padding:14px"><div style="font-size:13px;font-weight:600;color:#1a1a1a;margin-bottom:10px">\u2795 Create Group Exam</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Group Code *</label><select onchange="STATE.dashExamDraft.groupCode=this.value" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box;color:#1a1a1a"><option value="">Select group...</option>${(STATE.dashGroups||[]).map(g=>`<option value="${esc(g.code)}" ${d.groupCode===g.code?"selected":""}>${esc(g.code)}</option>`).join("")}</select></div>
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Exam Title *</label><input type="text" value="${esc(d.title)}" oninput="STATE.dashExamDraft.title=this.value" placeholder="e.g. Week 1 Quiz" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box" onblur="render()"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Questions *</label><input type="number" min="5" max="100" value="${d.questionCount}" oninput="STATE.dashExamDraft.questionCount=Number(this.value)" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"></div>
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Duration (min) *</label><input type="number" min="5" max="240" value="${d.durationMins}" oninput="STATE.dashExamDraft.durationMins=Number(this.value)" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"></div>
      </div>
      <div style="margin-bottom:10px"><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Select Units <span style="color:#1A5276">(${(STATE.dashExamDraft.units||[]).length} selected — leave empty for all)</span></label><div style="max-height:200px;overflow-y:auto;border:.5px solid #d0d0d0;border-radius:8px;background:#fafaf8">${S.map(sec=>`<div><div style="font-size:10px;font-weight:600;color:${sec.text};padding:5px 10px 3px;background:${sec.bg};letter-spacing:.5px">${esc(sec.title)}</div>${sec.lessons.map(l=>{const sel=(STATE.dashExamDraft.units||[]).includes(l.id);return `<label style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:.5px solid #f0f0eb;cursor:pointer;background:${sel?sec.bg:"transparent"}"><input type="checkbox" ${sel?"checked":""} data-lid="${l.id}" onchange="toggleExamUnit(this.dataset.lid)" style="accent-color:${sec.bar};cursor:pointer;flex-shrink:0"><span style="font-size:12px;color:${sel?sec.strong:"#444"};font-weight:${sel?"500":"400"}">${esc(l.title)}</span></label>`;}).join("")}</div>`).join("")}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">Start date &amp; time *</label><div style="display:flex;gap:6px"><input type="date" id="exam-start-date" oninput="updateDtPreview('exam-start')" style="flex:1;min-width:0;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><select id="exam-start-hour" onchange="updateTimeDropdown('exam-start')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">HH</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select><select id="exam-start-min" onchange="updateTimeDropdown('exam-start')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">MM</option><option value="00">00</option><option value="05">05</option><option value="10">10</option><option value="15">15</option><option value="20">20</option><option value="25">25</option><option value="30">30</option><option value="35">35</option><option value="40">40</option><option value="45">45</option><option value="50">50</option><option value="55">55</option></select><select id="exam-start-ampm" onchange="updateTimeDropdown('exam-start')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">--</option><option value="AM">AM</option><option value="PM">PM</option></select><input type="hidden" id="exam-start-time"></div><div id="exam-start-preview" style="font-size:11px;color:#1A5276;margin-top:3px;min-height:14px"></div></div>
        <div><label style="font-size:12px;color:#888;display:block;margin-bottom:4px">End date &amp; time *</label><div style="display:flex;gap:6px"><input type="date" id="exam-end-date" oninput="updateDtPreview('exam-end')" style="flex:1;min-width:0;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><select id="exam-end-hour" onchange="updateTimeDropdown('exam-end')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">HH</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select><select id="exam-end-min" onchange="updateTimeDropdown('exam-end')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">MM</option><option value="00">00</option><option value="05">05</option><option value="10">10</option><option value="15">15</option><option value="20">20</option><option value="25">25</option><option value="30">30</option><option value="35">35</option><option value="40">40</option><option value="45">45</option><option value="50">50</option><option value="55">55</option></select><select id="exam-end-ampm" onchange="updateTimeDropdown('exam-end')" style="padding:9px 6px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box"><option value="">--</option><option value="AM">AM</option><option value="PM">PM</option></select><input type="hidden" id="exam-end-time"></div><div id="exam-end-preview" style="font-size:11px;color:#1A5276;margin-top:3px;min-height:14px"></div></div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#555;cursor:pointer"><input type="checkbox" id="exam-draft-toggle" style="accent-color:#EF9F27;cursor:pointer">Save as draft (hidden from students)</label></div>
      <button onclick="saveExam()" style="width:100%;padding:11px;border-radius:10px;border:none;background:#1E8449;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit">\u{1F3AF} Create Exam</button>
      ${existing?`<div style="margin-top:16px"><div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">EXISTING EXAMS</div>${existing}</div>`:''}
    </div>`;
  } else if(tab==='lectures'){
    bodyHTML=renderDashLectures(students,groups);
  } else if(tab==='groups'){
    bodyHTML=renderDashGroups();
  } else if(tab==='schedule'){bodyHTML=renderDashSchedule();}else if(tab==='teaching-log'){bodyHTML=renderDashActualTeaching();}else if(tab==='attendance'){
    bodyHTML=renderDashAttendanceRegister(students,groups);
  } else if(tab==='requests'){
    bodyHTML=renderDashRequests();
  } else if(tab==='announcements'){
    bodyHTML=renderDashAnnouncements();
  } else if(tab==='errors'){
    bodyHTML=renderDashErrors();
  }

  // Badges: pending count on Requests tab
  const _reqCount=(STATE.dashPendingRequests||[]).length;
  const subNavHTML=`<div style="display:flex;gap:4px;padding:6px 10px;border-bottom:.5px solid #e0e0d8;background:#fff;overflow-x:auto;flex-shrink:0;scrollbar-width:none;-webkit-overflow-scrolling:touch">
    ${SUB_DASH.map(t=>{const badge=t.id==='requests'&&_reqCount>0?`<span style="background:#E24B4A;color:#fff;font-size:9px;font-weight:700;padding:1px 5px;border-radius:8px;margin-left:4px">${_reqCount}</span>`:'';return `<button onclick="STATE.dashTab='${t.id}';render()" style="padding:5px 10px;border-radius:20px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${tab===t.id?'#1A5276':'#d0d0d0'};background:${tab===t.id?'#1A5276':'#f5f5f0'};color:${tab===t.id?'#fff':'#555'};font-weight:${tab===t.id?'600':'400'};white-space:nowrap;flex-shrink:0"><span class="dash-tab-icon">${t.icon}</span><span class="dash-tab-label"> ${t.short}</span>${badge}</button>`;}).join('')}
    <div style="flex:1;min-width:6px"></div>
    <span style="font-size:11px;color:#aaa;align-self:center;flex-shrink:0;padding-left:6px">${students.length} stu.</span>
  </div>`;

  return`<div class="sh"><h2>\u{1F6E1}\uFE0F Instructor Dashboard</h2><p>Student overview \u00B7 FMAA Prep</p></div>
  ${subNavHTML}
  <div class="scroll-area">${bodyHTML}<div style="height:20px"></div></div>`;
}

