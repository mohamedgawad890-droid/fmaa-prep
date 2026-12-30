// ─── ERROR LOG ───────────────────────────────────────────────────────────────
// Writes to `fmaa-client-errors` (instructor-only read). Max 5 distinct reports
// per page session, signed-in users only. Never throws.
const _errLog={sent:0,seen:{}};
function logClientError(kind,msg,err,src){
  try{
    const text=String(msg==null?'':msg).slice(0,500);
    // Cross-origin noise and offline failures are not app bugs.
    if(!text||text==='Script error.'||text==='cancelled'||!navigator.onLine)return;
    if(_errLog.seen[text]||_errLog.sent>=5)return;
    const user=firebase.auth().currentUser;
    if(!user)return;
    _errLog.seen[text]=1;_errLog.sent++;
    firebase.firestore().collection('fmaa-client-errors').add({
      kind:String(kind).slice(0,20),msg:text,
      stack:String((err&&err.stack)||'').slice(0,3000),
      src:String(src||'').slice(0,300),
      tab:String((typeof STATE!=='undefined'&&STATE.tab)||'').slice(0,40),
      ua:String(navigator.userAgent||'').slice(0,300),
      build:String(window.FMAA_BUILD||'').slice(0,20),
      userId:user.uid,
      createdAt:firebase.firestore.FieldValue.serverTimestamp()
    }).catch(()=>{});
  }catch(_){}
}
window.addEventListener('error',e=>{logClientError('error',e.message,e.error,(e.filename||'')+':'+e.lineno);});
window.addEventListener('unhandledrejection',e=>{const r=e.reason;logClientError('promise',(r&&r.message)||r,r,'');});
