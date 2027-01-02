// ─── RENDER SCREENS ───────────────────────────────────────────────────────────

function renderLoading(){return`<div style="flex:1;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px"><div style="font-size:40px">📊</div><div style="font-size:16px;font-weight:500;color:#1A5276">FMAA Prep</div><div style="font-size:13px;color:#aaa">Loading...</div></div>`;}

function renderOnboarding(){return`<div style="flex:1;display:flex;flex-direction:column;padding:32px 24px;background:linear-gradient(160deg,#1A5276,#2980B9)"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:16px"><div style="font-size:64px">📊</div><h1 style="font-size:24px;font-weight:700;color:#fff">FMAA Prep</h1><p style="font-size:15px;color:rgba(255,255,255,.85);line-height:1.6;max-width:300px">Financial &amp; Managerial Accounting Associate — Exam Preparation</p><div style="background:rgba(255,255,255,.15);border-radius:12px;padding:14px 20px;text-align:left;width:100%;max-width:320px"><div style="font-size:12px;font-weight:600;color:rgba(255,255,255,.7);letter-spacing:.5px;margin-bottom:10px">EXAM OVERVIEW</div>${[['📊','Section A — General Accounting &amp; Financial Mgmt','25% · 20 Study Units'],['📋','Section B — Financial Statement Preparation &amp; Analysis','25% · 8 Study Units'],['📈','Section C — Planning &amp; Budgeting','20% · 3 Study Units'],['💰','Section D — Cost Management &amp; Performance Metrics','20% · 5 Study Units'],['⚖️','Section E — Professional Ethics','10% · 2 Study Units']].map(([icon,title,sub])=>`<div style="display:flex;gap:10px;margin-bottom:8px;align-items:flex-start"><span style="font-size:18px">${icon}</span><div><div style="font-size:13px;font-weight:500;color:#fff">${title}</div><div style="font-size:11px;color:rgba(255,255,255,.65)">${sub}</div></div></div>`).join('')}</div></div><button onclick="STATE.tab='login';render()" style="width:100%;padding:15px;border-radius:12px;border:none;background:#fff;color:#1A5276;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;margin-bottom:12px">Get Started →</button><button onclick="STATE.tab='login';render()" style="width:100%;padding:13px;border-radius:12px;border:.5px solid rgba(255,255,255,.3);background:transparent;color:rgba(255,255,255,.85);font-size:14px;cursor:pointer;font-family:inherit">Already have an account? Log in</button></div>`;}

function renderLogin(){const isLogin=STATE.authScreen==='login';return`<div style="flex:1;display:flex;flex-direction:column;padding:32px 24px;align-items:center;justify-content:center"><img src="./gawad-avatar.webp" alt="Gawad" style="width:78px;height:78px;border-radius:50%;object-fit:cover;border:3px solid #D6EAF8;margin-bottom:14px;box-shadow:0 4px 20px rgba(26,82,118,.2)"><h1 style="font-size:21px;font-weight:700;color:#1A5276;margin-bottom:4px">FMAA Prep By Gawad</h1><div style="font-size:11px;color:#aaa;letter-spacing:.6px;text-transform:uppercase;margin-bottom:12px">Financial &amp; Managerial Accounting</div>${isLogin?'<p style="font-size:17px;font-weight:500;color:#333;margin-bottom:3px">Welcome 👋</p><p style="font-size:13px;color:#888;margin-bottom:26px">Log in to continue</p>':'<p style="font-size:13px;color:#888;margin-bottom:28px">Create your account to get started.</p>'}${STATE.authError?`<div style="background:#FCEBEB;border:1px solid #E24B4A;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#791F1F;width:100%;max-width:360px">${esc(STATE.authError)}</div>`:''}<div style="width:100%;max-width:360px"><div style="margin-bottom:10px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Email</label><input id="auth-email" type="email" placeholder="your@email.com" style="width:100%;padding:12px 14px;border-radius:10px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a" autocomplete="email"></div><div style="margin-bottom:20px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Password</label><input id="auth-pw" type="password" placeholder="••••••••" style="width:100%;padding:12px 14px;border-radius:10px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a" autocomplete="${isLogin?'current-password':'new-password'}" onkeydown="if(event.key==='Enter')${isLogin?'login()':'signup()'}"></div><button onclick="${isLogin?'login()':'signup()'}" ${STATE.authLoading?'disabled':''} style="width:100%;padding:14px;border-radius:10px;border:none;background:${STATE.authLoading?'#888':'#1A5276'};color:#fff;font-size:15px;font-weight:600;cursor:${STATE.authLoading?'default':'pointer'};font-family:inherit;margin-bottom:12px">${STATE.authLoading?'⏳ Please wait...':isLogin?'Log In':'Create Account'}</button><button onclick="STATE.authScreen='${isLogin?'signup':'login'}';STATE.authError='';render()" style="width:100%;padding:12px;border-radius:10px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:14px;cursor:pointer;font-family:inherit">${isLogin?'Don\'t have an account? Sign Up':'Already have an account? Log In'}</button>${isLogin?`<button onclick="resetPassword()" style="width:100%;padding:10px;margin-top:8px;border-radius:10px;border:none;background:transparent;color:#1A5276;font-size:13px;cursor:pointer;font-family:inherit;text-decoration:underline">Forgot password?</button>`:''}</div></div>`;}

function renderIntro(){const st=loadStudent();const pct=getPct();const acc=getAcc();const streak=getStudyStreak();
  return`${renderSubNav(SUB_ME,'intro')}<div class="scroll-area">
    <div class="profile-hero">
      <img src="./gawad-avatar.webp" class="profile-img" alt="Mohamed Abdelgawad">
      <div class="profile-name">Mohamed Abdelgawad</div>
      <div class="profile-subtitle">CFO | Finance Educator | FMAA Instructor</div>
      <div class="profile-creds">
        <span class="cred-badge">CMA</span><span class="cred-badge">DBA</span>
        <span class="cred-badge">MBA</span><span class="cred-badge">TOT</span>
        <span class="cred-badge">20 Years Experience</span>
      </div>
      <!-- BATCH 2026-09-23 (#7): Call & WhatsApp removed; Email merged into the social row -->
      <div style="display:flex;gap:10px;justify-content:center;margin-top:8px;flex-wrap:wrap">
        <a href="mailto:Mohamed.Gawad890@gmail.com" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">✉️</span><span style="font-size:12px;font-weight:500">Email</span></a>
        <a href="https://www.facebook.com/profile.php?id=61550958763803" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">📘</span><span style="font-size:12px;font-weight:500">Facebook</span></a>
        <a href="https://www.facebook.com/share/1BSdcgufdL/?mibextid=wwXIfr" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">👥</span><span style="font-size:12px;font-weight:500">FB Group</span></a>
        <a href="https://www.linkedin.com/in/mohamed-abdelgawad890" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">💼</span><span style="font-size:12px;font-weight:500">LinkedIn</span></a>
        <a href="https://www.instagram.com/mohamed_abdelgawad_cma/" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">📸</span><span style="font-size:12px;font-weight:500">Instagram</span></a>
        <a href="https://www.tiktok.com/@mohamed.abdelgawa" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">🎵</span><span style="font-size:12px;font-weight:500">TikTok</span></a>
        <a href="https://www.youtube.com/@mohamedabdelgawad5691" target="_blank" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:12px 22px;text-decoration:none;color:#fff;min-width:88px"><span style="font-size:26px">▶️</span><span style="font-size:12px;font-weight:500">YouTube</span></a>
      </div>
    </div>
    <div class="pad" style="padding-top:16px">
      ${(()=>{const unread=unreadAnnouncements();if(!unread.length)return '';return unread.slice(0,3).map(a=>`<div style="background:#FFF8E7;border:1px solid #F6D860;border-left:4px solid #EF9F27;border-radius:10px;padding:12px 14px;margin-bottom:10px"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:700;color:#856404;letter-spacing:.5px;margin-bottom:4px">📢 ANNOUNCEMENT</div><div style="font-size:14px;font-weight:600;color:#1a1a1a;margin-bottom:4px">${esc(a.title)}</div><div style="font-size:13px;color:#555;line-height:1.5;white-space:pre-wrap">${esc(a.body)}</div></div><button onclick="dismissAnnouncement('${a.id}')" style="background:none;border:none;color:#856404;font-size:22px;cursor:pointer;padding:0;line-height:1;flex-shrink:0" title="Dismiss">×</button></div></div>`).join('');})()}

      <!-- ANNOUNCEMENTS from instructor -->
      ${(()=>{if(!STATE.announcementsLoaded)return '';const unread=unreadAnnouncements();if(!unread.length)return '';return unread.slice(0,3).map(a=>{const dt=a.createdAt?new Date(a.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';return `<div style="background:linear-gradient(135deg,#FFF8E7,#FAEEDA);border:1px solid #EF9F27;border-radius:12px;padding:12px 14px;margin-bottom:10px;position:relative"><div style="display:flex;align-items:flex-start;gap:10px"><span style="font-size:22px;flex-shrink:0">📢</span><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700;color:#633806;margin-bottom:4px">${esc(a.title)}</div><div style="font-size:12px;color:#7E5109;line-height:1.55;white-space:pre-wrap">${esc(a.body)}</div><div style="font-size:10px;color:#a67c1a;margin-top:6px">${esc(a.groupCode||'All')} · ${dt}</div></div><button onclick="dismissAnnouncement('${a.id}')" style="background:#EF9F2720;border:none;color:#633806;font-size:16px;cursor:pointer;border-radius:6px;width:24px;height:24px;display:flex;align-items:center;justify-content:center;flex-shrink:0" title="Dismiss">×</button></div></div>`;}).join('');})()}

      <!-- WELCOME + COUNTDOWN + STREAK (Point 3 — always visible) -->
      <div class="info-section">
        <div class="welcome-box">Welcome to FMAA Prep! 🎓 Great to meet you! I'm your FMAA instructor. I've helped students from complete beginners to finance professionals master accounting fundamentals — and I know exactly what it takes to pass this exam. Let's get you certified together!</div>
        ${(()=>{const diff=(()=>{if(!st||!st.examdate)return null;const d=new Date(st.examdate+'-01');const today=new Date();const dd=Math.ceil((d-today)/(1000*60*60*24));return dd>0?dd:null;})();return`<div style="display:flex;gap:10px;margin-bottom:12px"><div style="flex:1;background:linear-gradient(135deg,#1A5276,#2980B9);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">📅</span><div><div style="font-size:12px;color:rgba(255,255,255,.75)">Exam countdown</div><div style="font-size:22px;font-weight:600;color:#fff">${diff?diff+' days':'Set exam date'}</div>${!diff?`<div style="font-size:11px;color:rgba(255,255,255,.6);margin-top:2px">→ Add in Profile tab</div>`:''}</div></div><div style="flex:1;background:linear-gradient(135deg,#1E6B3B,#27AE60);border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px"><span style="font-size:28px">🔥</span><div><div style="font-size:12px;color:rgba(255,255,255,.75)">Study streak</div><div style="font-size:22px;font-weight:600;color:#fff">${streak} day${streak===1?'':'s'}</div></div></div></div>`;})()}
        <!-- BATCH 2026-08-25-01: streak-at-risk nudge — only when the student has an active streak but hasn't studied yet today -->
        ${(()=>{if(streak>0&&todayStudyMinutes()<1){return`<div style="background:#FFF8E7;border:1px solid #F6D860;border-radius:10px;padding:10px 14px;margin-bottom:12px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">🔥</span><div style="font-size:12px;color:#633806;line-height:1.5">Study a few minutes today to keep your <strong>${streak}-day streak</strong> alive!</div></div>`;}return'';})()}
        <div style="background:#f5f5f0;border-radius:10px;padding:14px 16px;font-size:13px;color:#555;line-height:1.6"><strong style="color:#1a1a1a">About me:</strong> I'm currently CFO, with 20 years of experience in Accounting, Inventory Management, Cost Accounting, Financial Planning &amp; Controlling, Forecasting &amp; Budgeting, and Data Analysis.</div>
      </div>
      <!-- QUESTION OF THE DAY (only when student has group + taught units) -->
      ${(()=>{const qs=STATE.qotdState;if(!qs||!qs.question)return '';const q=qs.question;const sel=qs.selected;const answered=qs.answered;const labels=['A','B','C','D'];const optsHTML=q.o.map((opt,i)=>{let cls='qod-opt';if(answered){if(i===q.a)cls+=' correct';else if(i===sel)cls+=' wrong';}return `<div class="${cls}" ${answered?'':`onclick="qotdAnswer(${i})"`}><div class="qod-opt-letter">${labels[i]}</div><div style="flex:1">${esc(opt)}</div></div>`;}).join('');const explanation=answered?`<div class="qod-exp"><strong>${sel===q.a?'✅ Correct!':'❌ Correct answer: '+labels[q.a]}</strong><div style="margin-top:4px">${explanationBody(q,sel)}</div></div>`:'';return `<div class="qod-card"><div class="qod-lbl">🎯 QUESTION OF THE DAY</div><div class="qod-meta">${esc(q.secTitle||'')} · ${esc(q.lessonTitle||'')}</div><div class="qod-title">${esc(q.q)}</div>${optsHTML}${explanation}</div>`;})()}


      <!-- WHAT IS IMA -->
      <div class="info-section">
        <div class="info-title">🏛️ What is IMA?</div>
        <div class="card" style="margin-bottom:0">
          <p class="lp">The <strong>Institute of Management Accountants (IMA)</strong> is one of the largest and most respected associations for finance and accounting professionals worldwide.</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><td style="font-weight:500;color:#1a1a1a;width:40%">Founded</td><td>1919</td></tr>
            <tr><td style="font-weight:500;color:#1a1a1a">Members</td><td>140,000+ in 150+ countries</td></tr>
            <tr><td style="font-weight:500;color:#1a1a1a">Headquarters</td><td>Montvale, New Jersey, USA</td></tr>
            <tr><td style="font-weight:500;color:#1a1a1a">Mission</td><td>Advance the profession of management accounting globally</td></tr>
            <tr><td style="font-weight:500;color:#1a1a1a">Website</td><td>imanet.org</td></tr>
          </table></div>
        </div>
      </div>

      <!-- WHAT IS FMAA -->
      <div class="info-section">
        <div class="info-title">🎯 What is the FMAA?</div>
        <div class="card" style="margin-bottom:10px">
          <p class="lp">The <strong>Financial &amp; Managerial Accounting Associate (FMAA)</strong> is IMA's entry-level certification validating core accounting and financial reporting skills — the ideal starting point for anyone building a finance career.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
            <div style="background:#D6EAF8;border-radius:8px;padding:10px;text-align:center"><div style="font-size:11px;color:#1A5276;margin-bottom:4px">Recognition</div><div style="font-size:13px;font-weight:500;color:#154360">Global</div></div>
            <div style="background:#D5F5E3;border-radius:8px;padding:10px;text-align:center"><div style="font-size:11px;color:#1E8449;margin-bottom:4px">Issued by</div><div style="font-size:13px;font-weight:500;color:#186A3B">IMA</div></div>
            <div style="background:#FAEEDA;border-radius:8px;padding:10px;text-align:center"><div style="font-size:11px;color:#854F0B;margin-bottom:4px">Exam Parts</div><div style="font-size:13px;font-weight:500;color:#633806">1 Exam</div></div>
            <div style="background:#F4ECF7;border-radius:8px;padding:10px;text-align:center"><div style="font-size:11px;color:#7D3C98;margin-bottom:4px">Level</div><div style="font-size:13px;font-weight:500;color:#6C3483">Entry Level</div></div>
          </div>
        </div>
        <div class="tip"><div class="tip-lbl">WHY FMAA?</div><div class="tip-txt">The FMAA is perfect if you're starting your accounting career, switching to finance, or want a globally recognized credential to validate your fundamentals. It's the ideal stepping stone before pursuing the full CMA designation.</div></div>
      </div>

      <!-- FMAA CONTENT & STRUCTURE — 5 Sections, grouped under IMA's official 18 CSO topics -->
      <div class="info-section">
        <div class="info-title">📚 FMAA Exam — Content &amp; Structure</div>
        <div style="font-size:11px;color:#888;margin:-4px 0 10px;line-height:1.5">Grouped under the IMA Content Specification Outline (CSO) — 5 sections, 18 official topics. Each topic expands to show the app's study units covering it.</div>
        ${[
          {id:'A',name:'General Accounting &amp; Financial Management',pct:'25%',units:20,bar:'#1A5276',bg:'#D6EAF8',strong:'#154360',groups:[
            {code:'A.1',title:'Accounting Terminology and Definitions',items:[['SU 1','The Role of Accounting']]},
            {code:'A.2',title:'Recording Business Transactions',items:[
              ['SU 2','Double-Entry Bookkeeping and the Accounting Equation'],
              ['SU 3','Debits, Credits, and T-Accounts'],
              ['SU 4','Transactions for a New Business (Example)'],
              ['SU 5','The Unadjusted Trial Balance'],
              ['SU 7','Subsidiary Ledger Accounts'],
              ['SU 8','Revenue &amp; Expense Transactions (Example)'],
              ['SU 9','Other Transactions with Example'],
              ['SU 10','Adjusting Entries — Why They Are Needed'],
              ['SU 11','Adjusting Entries (Example)'],
              ['SU 12','Year-End Close with Example'],
              ['SU 13','Review of the 8-Step Accounting Cycle']
            ]},
            {code:'A.3',title:'Types and Elements of Financial Statements',items:[
              ['SU 6','Comprehensive Income — What Goes Where'],
              ['SU 14','The 4 Financial Statements — Structure and Content'],
              ['SU 15','Statement of Cash Flows']
            ]},
            {code:'A.4',title:'Internal Controls',items:[['SU 16','What Is Internal Control? — The COSO Definition']]},
            {code:'A.5',title:'Managing a Company\'s Daily Finances',items:[
              ['SU 17','Working Capital'],
              ['SU 18','Cash Management'],
              ['SU 19','Accounts Receivable &amp; Payable Management'],
              ['SU 20','Inventory Management']
            ]}
          ]},
          {id:'B',name:'Financial Statement Preparation &amp; Analysis',pct:'25%',units:8,bar:'#1E8449',bg:'#D5F5E3',strong:'#186A3B',groups:[
            {code:'B.1',title:'Recognition &amp; Valuation in Financial Statements',items:[
              ['SU 21','Asset Valuation — AR, Inventory &amp; Fixed Assets'],
              ['SU 22','Revenue Recognition and Income Measurement'],
              ['SU 23','Equity Transactions']
            ]},
            {code:'B.2',title:'Basic Financial Statement Analysis',items:[['SU 24','Common-Size &amp; Common Base Year Statements']]},
            {code:'B.3',title:'Financial Statement Ratio Analysis',items:[
              ['SU 25','Liquidity Ratios'],
              ['SU 26','Leverage Ratios'],
              ['SU 27','Activity Ratios'],
              ['SU 28','Profitability Ratios']
            ]}
          ]},
          {id:'C',name:'Planning &amp; Budgeting',pct:'20%',units:3,bar:'#B9770E',bg:'#FAEEDA',strong:'#7E5109',groups:[
            {code:'C.1',title:'Budgeting Concepts',items:[['SU 29','Why Budgets Matter']]},
            {code:'C.2',title:'Budgeting Methodologies',items:[['SU 30','Master Budget Structure']]},
            {code:'C.3',title:'Annual Operating Plan &amp; Supporting Schedules',items:[['SU 31','Building the Budget Schedules']]}
          ]},
          {id:'D',name:'Cost Management &amp; Performance Metrics',pct:'20%',units:5,bar:'#884EA0',bg:'#F4ECF7',strong:'#6C3483',groups:[
            {code:'D.1',title:'Cost Measurement Concepts',items:[['SU 32','What Is a Cost? Start Here']]},
            {code:'D.2',title:'Variable and Fixed Overhead Expenses',items:[['SU 33','Manufacturing Overhead']]},
            {code:'D.3',title:'Cost and Variance Measures',items:[['SU 34','Variance Analysis']]},
            {code:'D.4',title:'Performance Measurement',items:[['SU 35','Evaluating Segments and Managers']]},
            {code:'D.5',title:'Cost Information for Decision Making',items:[['SU 36','Cost-Volume-Profit (CVP) Analysis']]}
          ]},
          {id:'E',name:'Professional Ethics',pct:'10%',units:2,bar:'#CB4335',bg:'#FADBD8',strong:'#943126',groups:[
            {code:'E.1',title:'Business Ethics',items:[['SU 37','Business Ethics — Foundations']]},
            {code:'E.2',title:'Ethical Considerations for Accountants in Business',items:[['SU 38','IMA Statement of Ethical Professional Practice']]}
          ]}
        ].map(sec=>`<div class="part-card" style="margin-bottom:10px">
          <div class="part-header" style="background:${sec.bar}">
            <div><div style="font-size:13px;font-weight:600;color:#fff">Section ${sec.id} — ${sec.name}</div></div>
            <span style="background:rgba(255,255,255,.2);color:#fff;font-size:11px;font-weight:500;padding:4px 10px;border-radius:20px;white-space:nowrap">${sec.pct} · ${sec.units} Units</span>
          </div>
          <div class="part-topics" style="background:${sec.bg}">
            ${sec.groups.map((g,gi)=>{
              const gid='about-grp-'+sec.id+'-'+gi;
              const multi=g.items.length>1;
              return `<div class="part-group" style="margin-bottom:2px">
                <div class="part-group-header" ${multi?`onclick="toggleAboutGroup('${gid}')"`:''} style="display:flex;align-items:center;justify-content:space-between;padding:9px 4px;cursor:${multi?'pointer':'default'}">
                  <span style="color:${sec.strong};font-size:13px;font-weight:600">${g.code}. ${g.title}</span>
                  <span style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                    <span style="font-weight:500;color:${sec.bar};background:rgba(0,0,0,.06);padding:2px 8px;border-radius:10px;font-size:11px;white-space:nowrap">${g.items.length} unit${multi?'s':''}</span>
                    ${multi?`<span id="${gid}-icon" style="font-size:14px;color:${sec.strong};transition:transform .2s;transform:rotate(90deg)">›</span>`:''}
                  </span>
                </div>
                <div id="${gid}" style="padding-left:10px;${multi?'':'display:block'}">
                  ${g.items.map(([su,title])=>`<div class="part-topic"><span style="color:${sec.strong};font-size:12.5px;opacity:.9">${title}</span><span style="font-weight:500;color:${sec.bar};background:rgba(0,0,0,.05);padding:2px 7px;border-radius:10px;font-size:10.5px;white-space:nowrap">${su}</span></div>`).join('')}
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>`).join('')}
      </div>

      <!-- SCORING -->
      <div class="info-section">
        <div class="info-title">📝 Exam Structure &amp; Scoring</div>
        <div class="card" style="margin-bottom:10px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
            <div style="background:#D6EAF8;border-radius:10px;padding:12px;text-align:center"><div style="font-size:11px;color:#1A5276;margin-bottom:4px">Format</div><div style="font-size:20px;font-weight:500;color:#154360">MCQ</div><div style="font-size:11px;color:#1A5276">Multiple Choice Only</div><div style="font-size:11px;color:#1A5276;margin-top:3px;font-weight:500">100% of score</div></div>
            <div style="background:#D5F5E3;border-radius:10px;padding:12px;text-align:center"><div style="font-size:11px;color:#1E8449;margin-bottom:4px">Duration</div><div style="font-size:20px;font-weight:500;color:#186A3B">2 hrs</div><div style="font-size:11px;color:#1E8449">At Prometric center</div><div style="font-size:11px;color:#1E8449;margin-top:3px;font-weight:500">English / Arabic</div></div>
          </div>
          <div style="background:#f5f5f0;border-radius:8px;padding:12px 14px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px"><span style="color:#555">Total Questions</span><span style="font-weight:500">80 MCQs</span></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px"><span style="color:#555">Passing Score</span><span style="font-weight:500;color:#186A3B">200 / 300 (scaled)</span></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px"><span style="color:#555">Delivery</span><span style="font-weight:500">Prometric test center</span></div>
            <div style="display:flex;justify-content:space-between;font-size:13px"><span style="color:#555">Retake Policy</span><span style="font-weight:500">Retake allowed (fee applies)</span></div>
          </div>
        </div>
        <div class="tip"><div class="tip-lbl">IMPORTANT</div><div class="tip-txt">The FMAA is a pure MCQ exam — no essays, no case studies. Your result is a scaled score from 0–300, and you need 200 to pass (note: 200 is NOT 67% — it's a scaled score, not a percentage). Focused MCQ practice is the most effective preparation, so use the Practice tab daily and build strong, consistent accuracy before scheduling your exam.</div></div>
      </div>

      <!-- EXAM WINDOWS -->
      <div class="info-section">
        <div class="info-title">📅 Exam Scheduling & Windows</div>
        <div style="margin-bottom:10px">
          <div class="window-card"><div style="width:36px;height:36px;border-radius:50%;background:#1A5276;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0">📅</div><div><div style="font-size:14px;font-weight:500;color:#154360">Exam Windows</div><div style="font-size:12px;color:#555;margin-top:2px">Jan / Feb &nbsp;·&nbsp; May / Jun &nbsp;·&nbsp; Sep / Oct</div></div></div>
        </div>
        <div style="background:#f5f5f0;border-radius:8px;padding:10px 14px;margin-bottom:10px;font-size:12px;color:#555;line-height:1.6"><strong style="color:#1a1a1a">Key info:</strong> The exam is taken at a Prometric test center. The English exam uses continuous testing (book any time); the Arabic exam runs in specific windows that change each year. Always confirm current dates and registration deadlines at <strong>imanet.org</strong>.</div>
        <div class="tip"><div class="tip-lbl">MY ADVICE</div><div class="tip-txt">Register for your exam window BEFORE you finish studying. A real deadline changes your focus completely. Aim to sit the exam in your 3rd or 4th month of study!</div></div>
      </div>

      <!-- CERTIFICATE COST -->
      <div class="info-section">
        <div class="info-title">💵 Certificate Cost Breakdown</div>
        <div class="card" style="margin-bottom:0;padding:14px 16px">
          <div style="font-size:11px;font-weight:600;color:#888;margin-bottom:12px;letter-spacing:.5px">ALL FIGURES IN USD · CHECK IMANET.ORG FOR CURRENT PRICING</div>
          <div style="display:flex;align-items:center;justify-content:space-between;background:#D6EAF8;border-radius:10px;padding:14px 16px;margin-bottom:10px"><div><div style="font-size:13px;font-weight:600;color:#154360">FMAA Exam Registration</div><div style="font-size:11px;color:#1A5276;margin-top:2px">One flat fee — same for everyone</div></div><div style="font-size:24px;font-weight:800;color:#1A5276">$299</div></div>
          <div style="display:flex;gap:8px;align-items:flex-start;background:#D5F5E3;border-radius:10px;padding:10px 12px;margin-bottom:10px"><span style="font-size:16px">✅</span><div style="font-size:12px;color:#186A3B;line-height:1.5"><strong>No IMA membership required</strong> to sit the exam or to become certified — and no education prerequisites.</div></div>
          
          <div style="font-size:11px;color:#999;margin-top:12px;line-height:1.55;border-top:.5px solid #f0f0eb;padding-top:10px">Figures are subject to change. Visit <strong>imanet.org/fmaa</strong> for official current pricing.</div>
        </div>
      </div>

      <!-- STUDY PLAN -->
      <div class="info-section">
        <div class="info-title">📖 FMAA Study Plan</div>
        <div class="card" style="margin-bottom:10px">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px">
            <div style="text-align:center;background:#f5f5f0;border-radius:8px;padding:10px"><div style="font-size:20px;font-weight:500;color:#1A5276">5</div><div style="font-size:11px;color:#888">Months</div></div>
            <div style="text-align:center;background:#f5f5f0;border-radius:8px;padding:10px"><div style="font-size:20px;font-weight:500;color:#1A5276">8</div><div style="font-size:11px;color:#888">Hrs/Week</div></div>
            <div style="text-align:center;background:#f5f5f0;border-radius:8px;padding:10px"><div style="font-size:20px;font-weight:500;color:#1A5276">~90</div><div style="font-size:11px;color:#888">Total Hrs</div></div>
          </div>
          ${[['Month 1','Section A — Accounting Cycle Basics (SU 1–6)','Accounting terminology, recording transactions, debits &amp; credits, trial balance, comprehensive income, subsidiary ledger'],['Month 2','Section A — Controls, Cash &amp; Receivables (SU 7–19)','Revenue &amp; expense transactions, adjusting entries, year-end close, internal controls, cash management, AR &amp; AP management'],['Month 3','Section A Finish + Section B (SU 20–28)','Inventory management, asset &amp; liability valuation, revenue recognition, equity transactions, financial statement analysis &amp; ratios'],['Month 4','Sections C &amp; D (SU 29–36)','Budgeting concepts &amp; methodologies, operating plan, cost measurement, overhead, variance analysis, performance metrics, decision making'],['Month 5','Section E + Full Review &amp; Exam Simulation (SU 37–38)','Professional ethics, full mock exams, targeted weak-area review — then schedule and sit your exam']].map(([month,topic,details],i)=>`<div style="display:flex;gap:12px;margin-bottom:12px;padding-bottom:12px;border-bottom:${i<4?'.5px solid #e0e0d8':'none'}"><div style="width:28px;height:28px;border-radius:50%;background:#1A5276;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;flex-shrink:0;margin-top:1px">${i+1}</div><div><div style="font-size:13px;font-weight:500;color:#1a1a1a">${month}: ${topic}</div><div style="font-size:12px;color:#888;margin-top:3px;line-height:1.5">${details}</div></div></div>`).join('')}
        </div>
      </div>

      <!-- ACTION PLAN -->
      <div class="info-section">
        <div class="info-title">🚀 My Action Plan Recommendation</div>
        <div class="card" style="margin-bottom:0">
          ${[['Register for the FMAA Exam','Go to imanet.org, create a free account, and register for the FMAA exam ($299). No IMA membership is required — your exam access unlocks immediately.'],['Use This FMAA Prep App as Your Study Resource','This app is your complete study companion — read the lessons, watch the videos, take quizzes after every unit, and use the Formula Bank and Dictionary daily. Everything you need to pass is right here.'],['Follow the 5-Month Plan','Study 8 hours/week. Break it into daily 1–1.5 hour sessions. Consistency beats intensity — small daily progress compounds into exam success.'],['MCQs Are Your Best Friend','Do at least 15–20 MCQs per study session in the Practice tab. Review every wrong answer. Understand WHY the wrong answers are wrong.'],['Schedule Your Exam by Month 4','Having a real exam date changes everything. Book it before you feel 100% ready — the deadline will push you to finish.'],['Review Weak Areas in Month 5','Use the Wrong Answers tab and Tracker to identify your weakest topics. Targeted review is 10× more effective than re-reading everything.'],['Pass and Celebrate! 🎉','You have got this. I have seen students from all backgrounds pass with the right plan and commitment. The FMAA is your first step to an amazing finance career!']].map(([title,desc],i)=>`<div class="action-step"><div class="action-num">${i+1}</div><div class="action-content"><h4>${title}</h4><p>${desc}</p></div></div>`).join('')}
        </div>
      </div>

      <!-- AFTER YOU PASS -->
      <div class="info-section">
        <div class="info-title">🏅 After You Pass: Getting Certified</div>
        <p class="info-p" style="margin-bottom:14px">Passing the FMAA exam is a great milestone — but there are a few steps to officially receive your certificate and use the FMAA designation.</p>
        <div class="card" style="margin-bottom:0">
          ${[['Maintain your credential','After passing, keep your FMAA active with a $49/year renewal fee and 15 CPE credits per year (1 ethics). The $49 is waived if you are an active IMA member.'],['Receive your digital certificate','IMA sends your official FMAA digital certificate once your exam results are confirmed. Share it on LinkedIn and your resume immediately.'],['Add FMAA to your credentials','Use "FMAA" after your name in professional settings. It signals to employers your validated accounting foundation.'],['Consider the next step — CMA','The FMAA is the ideal stepping stone toward the full CMA (Certified Management Accountant) designation — the global gold standard in management accounting.']].map(([title,desc],i)=>`<div class="action-step"><div class="action-num">${i+1}</div><div class="action-content"><h4>${title}</h4><p>${desc}</p></div></div>`).join('')}
        </div>
        <div class="tip"><div class="tip-lbl">TIP</div><div class="tip-txt">Add your FMAA to LinkedIn as soon as you pass — before you even receive the certificate. Recruiters notice new credentials immediately and it opens doors to accounting and finance job interviews fast.</div></div>
      </div>

      <!-- INSTALL GUIDE -->
      <div class="info-section">
        <div class="info-title">📲 How to Install This App</div>
        <p class="info-p" style="margin-bottom:14px">Install the app for <strong>offline access</strong>, faster loading, and a native app experience — no browser bar, no distractions.</p>
        <div class="card" style="margin-bottom:10px;padding:0;overflow:hidden">
          <div style="background:#e8f5e9;padding:11px 14px;display:flex;align-items:center;gap:10px;border-bottom:.5px solid #c8e6c9"><span style="font-size:20px">🤖</span><div><div style="font-size:13px;font-weight:500;color:#1b5e20">Android — Chrome</div><div style="font-size:11px;color:#388e3c;margin-top:1px">Any Android phone or tablet</div></div></div>
          <div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px">
            ${[['1','Look for the install banner','A banner appears at the bottom saying "قم بتحميل البرنامج" — tap <strong>تحميل</strong>.'],['2','Or tap the 3-dot menu ⋮','Open Chrome menu → tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.'],['3','Confirm in the popup','Tap <strong>Install</strong> in the dialog. The FMAA Prep icon will appear on your home screen. ✅']].map(([n,title,desc])=>`<div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:#34a853;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${n}</div><div style="flex:1"><div style="font-size:13px;font-weight:500;color:#1a1a1a">${title}</div><div style="font-size:12px;color:#666;margin-top:2px;line-height:1.55">${desc}</div></div></div>`).join('')}
          </div>
        </div>
        <div class="card" style="margin-bottom:10px;padding:0;overflow:hidden">
          <div style="background:#e3f0ff;padding:11px 14px;display:flex;align-items:center;gap:10px;border-bottom:.5px solid #bbd7f7"><span style="font-size:20px">🍎</span><div><div style="font-size:13px;font-weight:500;color:#0d3c78">iPhone / iPad — Safari</div><div style="font-size:11px;color:#1565c0;margin-top:1px">Must use Safari — Chrome on iOS does not support install</div></div></div>
          <div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px">
            ${[['1','Open the app in Safari','Copy the URL and open it in Safari — not Chrome or Firefox.'],['2','Tap the Share button','Tap the <strong>Share icon</strong> (box with arrow) at the bottom of the Safari toolbar.'],['3','Tap Add to Home Screen','Scroll down and tap <strong>Add to Home Screen</strong>.'],['4','Tap Add to confirm','The app name is pre-filled — tap <strong>Add</strong> in the top-right corner. ✅']].map(([n,title,desc])=>`<div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:#007aff;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${n}</div><div style="flex:1"><div style="font-size:13px;font-weight:500;color:#1a1a1a">${title}</div><div style="font-size:12px;color:#666;margin-top:2px;line-height:1.55">${desc}</div></div></div>`).join('')}
          </div>
          <div style="background:#fff8e1;padding:10px 14px;border-top:.5px solid #ffe082;display:flex;gap:8px;align-items:flex-start"><span style="font-size:14px;flex-shrink:0">⚠️</span><div style="font-size:11px;color:#e65100;line-height:1.5">On iPhone, <strong>Chrome does not support PWA installation</strong>. You must open the link in <strong>Safari</strong> for Add to Home Screen to work.</div></div>
        </div>
        <div class="card" style="margin-bottom:0;padding:0;overflow:hidden">
          <div style="background:#f3e8ff;padding:11px 14px;display:flex;align-items:center;gap:10px;border-bottom:.5px solid #d8b4fe"><span style="font-size:20px">💻</span><div><div style="font-size:13px;font-weight:500;color:#3b0764">Laptop / Desktop — Chrome or Edge</div><div style="font-size:11px;color:#7c3aed;margin-top:1px">Windows, Mac, Linux</div></div></div>
          <div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px">
            ${[['1','Look for the install icon in the address bar','A small monitor icon appears on the right of the address bar — click it.'],['2','Click Install in the popup','A dialog appears — click <strong>Install</strong>. The app opens in its own standalone window.'],['3','Or install from browser menu','Click <strong>⋮</strong> (Chrome) or <strong>···</strong> (Edge) → look for <strong>Install FMAA Prep…</strong>']].map(([n,title,desc])=>`<div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:#8b5cf6;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${n}</div><div style="flex:1"><div style="font-size:13px;font-weight:500;color:#1a1a1a">${title}</div><div style="font-size:12px;color:#666;margin-top:2px;line-height:1.55">${desc}</div></div></div>`).join('')}
          </div>
          <div style="background:#f0fdf4;padding:10px 14px;border-top:.5px solid #bbf7d0;display:flex;gap:8px;align-items:flex-start"><span style="font-size:14px;flex-shrink:0">💡</span><div style="font-size:11px;color:#14532d;line-height:1.5">After installing, the app opens in a standalone window — no browser toolbar. Works offline and loads instantly.</div></div>
        </div>
      </div>

      <button class="btn" onclick="navTo('study')" style="margin-top:6px;background:#1A5276;font-size:15px">Start Studying Now →</button>
      <button onclick="logout()" style="width:100%;margin-top:10px;padding:12px;border-radius:10px;border:.5px solid #e0e0d8;background:transparent;color:#aaa;font-size:13px;cursor:pointer;font-family:inherit">Logout</button>
      <div style="height:24px"></div>
    </div>
  </div>`;}

function renderRegister(){const st=loadStudent();const COUNTRIES=['Egypt','Saudi Arabia','UAE','Kuwait','Qatar','Bahrain','Oman','Jordan','Lebanon','Iraq','Libya','Tunisia','Algeria','Morocco','Sudan','Other'];const LEVELS=['Complete Beginner','Some Accounting Background','Finance Professional','CPA/ACCA Holder','Other'];const GOALS=['Pass FMAA Exam','Career Change into Accounting','Improve Accounting Knowledge','Promotion/Salary Increase','Personal Development'];const ROLES=['Student','Junior Accountant','Senior Accountant','Finance Professional','Other'];const NEXTCERT=['Just FMAA','FMAA then CMA','CMA later','Not sure'];const HEARD=['Instructor / Gawad','Friend','Facebook','YouTube','LinkedIn','Search','Other'];const STUDYHOURS=['Less than 3 / week','3\u20137 / week','8\u201315 / week','15+ / week'];const GRADYEARS=(()=>{const yrs=[];for(let y=new Date().getFullYear();y>=1990;y--)yrs.push(String(y));yrs.push('Before 1990');return yrs;})();const EXPYEARS=['No experience yet','Less than 1 year','1\u20132 years','3\u20135 years','6\u201310 years','More than 10 years'];const PREVSTUDY=['No \u2014 first time','Yes \u2014 self study','Yes \u2014 previous course','Yes \u2014 failed the exam before'];const isComplete=!!(st&&st.name&&st.mobile);const fval=(k)=>st?esc(st[k]||''):'';const fsel=(k,v)=>st&&st[k]===v?'selected':'';return`${renderSubNav(SUB_ME,'register')}<div class="sh"><h2>My Profile</h2><p>${isComplete?'Profile complete — tap any field to update':'Complete your profile to get started'}</p></div><div class="scroll-area pad" style="padding-top:14px">${STATE.showProfileWarning?`<div style="background:#FCEBEB;border:1px solid #E24B4A;border-radius:10px;padding:12px 14px;margin-bottom:14px;display:flex;gap:10px;align-items:center"><span style="font-size:20px;flex-shrink:0">🔒</span><div style="font-size:13px;color:#791F1F;line-height:1.5"><strong>Profile required</strong> — please enter your name and mobile number to access the app.</div></div>`:''}${!isComplete?`<div class="profile-nudge"><span style="font-size:22px;flex-shrink:0">👋</span><div class="profile-nudge-text"><strong>Complete your profile</strong> to unlock all features.</div></div>`:''}<div class="info-title" style="font-size:14px;margin-bottom:10px">👤 Personal Info <span style="font-size:11px;color:#A32D2D;font-weight:400">· name &amp; mobile required</span></div><div class="card" style="margin-bottom:14px">${st&&st.studentId?`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#EBF5FB;border:.5px solid #1A527630;border-radius:10px;padding:10px 12px;margin-bottom:14px"><div><div style="font-size:10px;color:#1A5276;letter-spacing:.6px;font-weight:600">YOUR STUDENT ID</div><div style="font-size:17px;font-weight:700;color:#154360;letter-spacing:1.5px;font-family:'Courier New',monospace">${esc(st.studentId)}</div></div><div style="font-size:11px;color:#888;text-align:right;max-width:130px;line-height:1.4">Share this with your instructor</div></div>`:''}<div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Profile Photo</label><div style="display:flex;align-items:center;gap:14px"><div id="photo-preview" onclick="document.getElementById('f-photo').click()" style="width:70px;height:70px;border-radius:50%;border:2px dashed #d0d0d0;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;overflow:hidden;background:#f5f5f0">${st&&safePhotoURL(st.photo)?`<img src="${safePhotoURL(st.photo)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;border-radius:50%">`:`<span style="font-size:22px">📷</span>`}</div><button onclick="document.getElementById('f-photo').click()" style="padding:7px 14px;border-radius:8px;border:.5px solid #1A5276;background:#D6EAF8;color:#154360;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">Choose Photo</button></div><input type="file" id="f-photo" accept="image/*" style="display:none" onchange="handlePhoto(this)"></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Full Name *</label><input id="f-name" type="text" value="${fval('name')}" placeholder="Your full name" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px"><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Mobile *</label><input id="f-mobile" type="tel" value="${fval('mobile')}" placeholder="+20..." style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Country</label><select id="f-country" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${COUNTRIES.map(c=>`<option value="${c}" ${fsel('country',c)}>${c}</option>`).join('')}</select></div></div><div style="margin-bottom:12px"><label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#444;cursor:pointer"><input type="checkbox" id="f-whatsapp" ${st&&st.whatsapp==='Yes'?'checked':''} style="width:16px;height:16px;accent-color:#1A5276;cursor:pointer">This mobile number is on WhatsApp 📱</label></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">City</label><input id="f-city" type="text" value="${fval('city')}" placeholder="Your city" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Email</label><input id="f-email" type="email" value="${(st&&st.email)?esc(st.email):(STATE.user&&STATE.user.email?esc(STATE.user.email):'')}" placeholder="your@email.com" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div></div><div class="info-title" style="font-size:14px;margin-bottom:10px">📊 Study Profile <span style="font-size:11px;color:#888;font-weight:400">· optional</span></div><div class="card" style="margin-bottom:14px"><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Accounting level</label><select id="f-level" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${LEVELS.map(l=>`<option value="${l}" ${fsel('level',l)}>${l}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Goal</label><select id="f-goal" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${GOALS.map(g=>`<option value="${g}" ${fsel('goal',g)}>${g}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Current role / status</label><select id="f-role" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${ROLES.map(r=>`<option value="${r}" ${fsel('role',r)}>${r}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Company / Employer</label><input id="f-company" type="text" value="${fval('company')}" placeholder="Optional" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Next certification goal</label><select id="f-nextcert" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${NEXTCERT.map(n=>`<option value="${n}" ${fsel('nextCert',n)}>${n}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Weekly study hours</label><select id="f-studyhours" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${STUDYHOURS.map(h=>`<option value="${h}" ${fsel('studyHours',h)}>${h}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">How did you hear about us?</label><select id="f-heard" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${HEARD.map(h=>`<option value="${h}" ${fsel('heardFrom',h)}>${h}</option>`).join('')}</select></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px"><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">University / College</label><input id="f-university" type="text" value="${fval('university')}" placeholder="e.g. Cairo University" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"></div><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Graduation year</label><select id="f-gradyear" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${GRADYEARS.map(y=>`<option value="${y}" ${fsel('gradYear',y)}>${y}</option>`).join('')}</select></div></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Years of experience in finance / accounting</label><select id="f-expyears" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${EXPYEARS.map(x=>`<option value="${x}" ${fsel('expYears',x)}>${x}</option>`).join('')}</select></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Have you studied for FMAA before?</label><select id="f-prevstudy" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select...</option>${PREVSTUDY.map(p=>`<option value="${p}" ${fsel('prevStudy',p)}>${p}</option>`).join('')}</select></div><div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Target exam date <span style="font-size:10px;color:#888;font-weight:400">(Arabic FMAA windows)</span></label><select id="f-examdate" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><option value="">Select exam window...</option><option value="2026-01" ${fsel('examdate','2026-01')}>Jan 26 – Feb 4, 2026</option><option value="2026-05" ${fsel('examdate','2026-05')}>May 11 – May 20, 2026</option><option value="2026-09" ${fsel('examdate','2026-09')}>Sep 14 – Sep 23, 2026</option><option value="2027-01" ${fsel('examdate','2027-01')}>Jan 2027 (dates TBC)</option><option value="2027-05" ${fsel('examdate','2027-05')}>May 2027 (dates TBC)</option><option value="2027-09" ${fsel('examdate','2027-09')}>Sep 2027 (dates TBC)</option></select><div style="font-size:11px;color:#888;margin-top:4px;line-height:1.4">Arabic FMAA exam: 3 windows/year (Jan, May, Sep). English exam: continuous testing — any date.</div></div></div><div class="info-title" style="font-size:14px;margin-bottom:10px">⚙️ App Preferences</div>
<div class="card" style="margin-bottom:14px">
  <div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Font size</label><div style="display:flex;gap:6px">${['sm','md','lg'].map(v=>{const on=STATE.fontSize===v;const lbl={sm:'Small',md:'Medium',lg:'Large'}[v];return `<button onclick="saveFontSize('${v}');render()" style="flex:1;padding:10px;border-radius:8px;border:.5px solid ${on?'#1A5276':'#d0d0d0'};background:${on?'#EBF5FB':'#fafaf8'};color:${on?'#154360':'#555'};font-size:${v==='sm'?'12px':v==='md'?'13px':'15px'};font-weight:${on?'600':'400'};cursor:pointer;font-family:inherit">${lbl}</button>`;}).join('')}</div><div style="font-size:11px;color:#888;margin-top:4px">Applied instantly across the app.</div></div>
  <div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Daily study goal (minutes)</label><div style="display:flex;gap:8px;align-items:center"><input id="f-dailygoal" type="number" min="5" max="240" step="5" value="${STATE.dailyGoalMinutes||30}" style="flex:1;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8"><button onclick="saveDailyGoal(document.getElementById('f-dailygoal').value);showToast('Goal saved ✓','success',1500)" style="padding:10px 16px;border-radius:8px;border:none;background:#1A5276;color:#fff;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">Save</button></div><div style="font-size:11px;color:#888;margin-top:4px">Tracked on the Progress screen.</div></div>
</div>
<div class="info-title" style="font-size:14px;margin-bottom:10px">👥 Group / Cohort <span style="font-size:11px;color:#888;font-weight:400">· optional</span></div><div class="card" style="margin-bottom:14px">${(()=>{const status=st&&st.groupCodeStatus;const pending=st&&st.pendingGroupCode;const approved=st&&st.groupCode&&status!=='pending'&&status!=='rejected';if(approved)return `<div style="background:#D5F5E3;border:1px solid #1E844960;border-radius:10px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">✅</span><div><div style="font-size:13px;font-weight:600;color:#186A3B">You're in group ${esc(st.groupCode)}</div><div style="font-size:11px;color:#186A3B;margin-top:2px">Approved by your instructor</div></div></div>`;if(status==='pending'&&pending)return `<div style="background:#FAEEDA;border:1px solid #EF9F27;border-radius:10px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">⏳</span><div><div style="font-size:13px;font-weight:600;color:#854F0B">Waiting for approval</div><div style="font-size:11px;color:#854F0B;margin-top:2px">Requested group: <b>${esc(pending)}</b>. Your instructor will review shortly.</div></div></div>`;if(status==='rejected')return `<div style="background:#FCEBEB;border:1px solid #E24B4A;border-radius:10px;padding:10px 12px;margin-bottom:10px"><div style="font-size:13px;font-weight:600;color:#791F1F">Request rejected</div><div style="font-size:11px;color:#A32D2D;margin-top:2px">${esc(st.groupCodeRejectReason||'Please check the code with your instructor and try again.')}</div></div>`;return '';})()}<div><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">${(st&&st.groupCodeStatus==='pending')?'Requested group code (pending)':(st&&st.groupCode&&st.groupCodeStatus!=='rejected')?'Your group code':'Request group code'}</label><input id="f-groupcode" type="text" value="${fval('groupCode')||(st&&st.pendingGroupCode?esc(st.pendingGroupCode):'')}" placeholder="Enter your group code" oninput="this.value=this.value.toUpperCase().replace(/[^A-Z0-9\x2D]/g,'')" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;color:#1a1a1a;background:#fafaf8;text-transform:uppercase"><div style="font-size:11px;color:#888;margin-top:4px">Get this code from your instructor. You'll only see group content after approval.</div></div></div><button id="profile-save-btn" onclick="submitProfile()" class="btn" style="background:#1A5276;color:#fff;font-size:15px;margin-bottom:8px">${isComplete?'Update My Profile ✓':'Complete Profile →'}</button><div style="height:20px"></div></div>`;}

function handlePhoto(input){const file=input.files[0];if(!file)return;if(file.size>2*1024*1024){showToast('Photo too large. Max 2MB.','error');input.value='';return;}const reader=new FileReader();reader.onload=function(e){const b64=e.target.result;const preview=document.getElementById('photo-preview');if(preview)preview.innerHTML=`<img src="${b64}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;window._pendingPhoto=b64;};reader.readAsDataURL(file);}
function genStudentId(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=chars[Math.floor(Math.random()*chars.length)];return s;}
async function genUniqueStudentId(){
  for(let i=0;i<6;i++){
    const cand=genStudentId();
    try{
      // Uniqueness is checked against fmaa-leaderboard (public-read) so that
      // fmaa-students can stay locked down to instructor-or-own. See syncLeaderboard().
      const snap=await db.collection('fmaa-leaderboard').where('studentId','==',cand).limit(1).get();
      if(snap.empty)return cand;
    }catch(_){return cand;}
  }
  return genStudentId();
}
async function submitProfile(){
  const get=(id)=>document.getElementById(id)?.value?.trim()||'';
  const name=get('f-name'),mobile=get('f-mobile'),country=get('f-country'),email=get('f-email')||(STATE.user&&STATE.user.email)||'',level=get('f-level'),goal=get('f-goal'),examdate=get('f-examdate'),city=get('f-city'),role=get('f-role'),company=get('f-company'),nextCert=get('f-nextcert'),studyHours=get('f-studyhours'),heardFrom=get('f-heard'),groupCode=get('f-groupcode').toUpperCase().replace(/[^A-Z0-9\x2D]/g,''),whatsapp=(document.getElementById('f-whatsapp')&&document.getElementById('f-whatsapp').checked)?'Yes':'No',university=get('f-university'),gradYear=get('f-gradyear'),expYears=get('f-expyears'),prevStudy=get('f-prevstudy');
  if(!name){showModal({icon:'📋',title:'Name Required',body:'Please enter your full name.',type:'warning',confirmText:'OK'});return;}
  if(!mobile){showModal({icon:'📋',title:'Mobile Required',body:'Please enter your mobile number.',type:'warning',confirmText:'OK'});return;}
  // Validate group code against instructor-created groups (must exist in fmaa-groups).
  if(groupCode){
    const _pv=loadStudent()||{};
    const _alreadyOk=_pv.groupCode===groupCode&&_pv.groupCodeStatus!=='pending'&&_pv.groupCodeStatus!=='rejected';
    if(!_alreadyOk){
      try{
        const _gsnap=await db.collection('fmaa-groups').where('code','==',groupCode).limit(1).get();
        if(_gsnap.empty){showModal({icon:'🚫',title:'Invalid group code',body:'The group code "'+groupCode+'" doesn\'t exist. Please check the code with your instructor and try again.',type:'warning',confirmText:'OK'});return;}
      }catch(e){showModal({icon:'⚠️',title:'Couldn\'t verify code',body:'We couldn\'t verify your group code right now. Check your connection and try again.',type:'warning',confirmText:'OK'});return;}
    }
  }
  // Disable save button and show loading state
  const saveBtn=document.getElementById('profile-save-btn');
  if(saveBtn){saveBtn.disabled=true;saveBtn.textContent='⏳ Saving...';}
  const _prevStu=loadStudent();const studentId=(_prevStu&&_prevStu.studentId)||await genUniqueStudentId();
  let photoUrl=loadStudent()?.photo||'';
  if(window._pendingPhoto&&window._pendingPhoto.startsWith('data:')){
    if(saveBtn)saveBtn.textContent='⏳ Uploading photo...';
    try{const b64res=await fetch(window._pendingPhoto);const blob=await b64res.blob();const fd=new FormData();fd.append('file',blob,'photo.jpg');fd.append('upload_preset',CLD_PRESET);const res=await fetch(`https://api.cloudinary.com/v1_1/${CLD_CLOUD}/image/upload`,{method:'POST',body:fd});const cldData=await res.json();if(cldData.secure_url&&cldData.secure_url.startsWith('https://res.cloudinary.com/')){photoUrl=cldData.secure_url;}else{console.error('Cloudinary error:',cldData);showToast('Photo upload failed — profile saved without photo.','error');}}catch(err){console.error('Cloudinary upload error:',err);showToast('Photo upload failed — profile saved without photo.','error');}
    window._pendingPhoto=null;
  }
  if(saveBtn)saveBtn.textContent='⏳ Saving profile...';
  // Pending-approval flow for group codes.
  const _prevSt=loadStudent()||{};
  const alreadyApproved=_prevSt.groupCode===groupCode&&_prevSt.groupCodeStatus!=='pending'&&_prevSt.groupCodeStatus!=='rejected'&&groupCode;
  let saveGroupCode='',saveGroupCodeStatus='',savePendingGroupCode='';
  if(groupCode){
    if(alreadyApproved){saveGroupCode=groupCode;saveGroupCodeStatus='approved';savePendingGroupCode='';}
    else {savePendingGroupCode=groupCode;saveGroupCodeStatus='pending';saveGroupCode='';}
  }
  const _mergedStudent={...(_prevSt||{}),name,mobile,email,country,level,goal,examdate,city,role,company,nextCert,studyHours,heardFrom,whatsapp,university,gradYear,expYears,prevStudy,studentId,photo:photoUrl,registeredAt:_prevSt.registeredAt||new Date().toISOString()};
  if(alreadyApproved){_mergedStudent.groupCode=saveGroupCode;_mergedStudent.groupCodeStatus='approved';delete _mergedStudent.pendingGroupCode;delete _mergedStudent.groupCodeRejectReason;}
  else if(groupCode){_mergedStudent.pendingGroupCode=savePendingGroupCode;_mergedStudent.groupCodeStatus='pending';delete _mergedStudent.groupCode;delete _mergedStudent.groupCodeRejectReason;}
  else {delete _mergedStudent.groupCode;delete _mergedStudent.pendingGroupCode;delete _mergedStudent.groupCodeStatus;}
  saveStudent(_mergedStudent);
  // Claim this studentId on the public-read leaderboard so genUniqueStudentId()
  // can check uniqueness without needing open read access to fmaa-students.
  if(STATE.user&&db){
    try{await db.collection('fmaa-leaderboard').doc(STATE.user.uid).set({name,country:country||'',studentId},{merge:true});}
    catch(e){console.log('LB studentId claim error',e);}
  }
  sendToSheet({type:'profile',name,mobile,email,country,level,goal,examdate,city,role,company,nextCert,studyHours,heardFrom,groupCode:alreadyApproved?groupCode:(groupCode?'PENDING: '+groupCode:''),whatsapp,university,gradYear,expYears,prevStudy,studentId,photo:photoUrl||'No Photo',app:'FMAA'});
  render();
  if(groupCode&&!alreadyApproved){showModal({icon:'⏳',title:'Request submitted',body:'Your group code request is waiting for instructor approval. You\'ll get access to group content once approved.',type:'info',confirmText:'OK'});}
  else{showModal({icon:'🎓',title:'Welcome!',body:"You're all set! Let's get to work. — Gawad",type:'success',confirmText:'Let\'s Go 🚀'});}
}

// ─── FEEDBACK ────────────────────────────────────────────────────────────────
function loadFeedbackFull(){try{const d=localStorage.getItem('fmaa-feedback-full-v1');return d?JSON.parse(d):{r1:0,r2:0,r3:0,r4:0,recommend:'',source:'',hardSection:'',contentWish:[],comments:'',improvements:''};}catch{return{r1:0,r2:0,r3:0,r4:0,recommend:'',source:'',hardSection:'',contentWish:[],comments:'',improvements:''};}}
function saveFeedbackFull(d){try{localStorage.setItem('fmaa-feedback-full-v1',JSON.stringify(d));}catch{}if(STATE.user){db.collection('fmaa-feedback').doc(STATE.user.uid).set(d).catch(()=>{});}}
function setStarRating(field,n){const fb=loadFeedbackFull();fb[field]=n;saveFeedbackFull(fb);[1,2,3,4,5].forEach(i=>{const el=document.getElementById('star-'+field+'-'+i);if(el){el.textContent=i<=n?'⭐':'☆';el.style.opacity=i<=n?'1':'0.3';}});}
function toggleWish(val){const fb=loadFeedbackFull();if(!fb.contentWish)fb.contentWish=[];const idx=fb.contentWish.indexOf(val);if(idx>-1)fb.contentWish.splice(idx,1);else fb.contentWish.push(val);saveFeedbackFull(fb);const el=document.getElementById('wish-'+val.replace(/\s/g,'-'));if(el){el.style.background=fb.contentWish.includes(val)?'#1A5276':'#f5f5f0';el.style.color=fb.contentWish.includes(val)?'#fff':'#555';el.style.border=fb.contentWish.includes(val)?'1px solid #1A5276':'.5px solid #d0d0d0';}}
function submitFeedback(){
  const fb=loadFeedbackFull();
  const get=id=>document.getElementById(id)?.value?.trim()||'';
  const rec=document.querySelector('input[name="recommend"]:checked')?.value||'';
  fb.recommend=rec;fb.source=get('fb-source');fb.hardSection=get('fb-hard');
  fb.comments=get('fb-comments');fb.improvements=get('fb-improvements');
  // All fields optional — submit whatever is filled
  saveFeedbackFull(fb);
  const st=loadStudent();
  sendToSheet({type:'feedback',studentId:st?.studentId||'',name:st?.name||'',mobile:st?.mobile||'',email:st?.email||'',country:st?.country||'',level:st?.level||'',goal:st?.goal||'',examdate:st?.examdate||'',rating_explanation:fb.r1,rating_difficulty:fb.r2,rating_clarity:fb.r3,rating_ux:fb.r4,recommend:fb.recommend,source:fb.source,hardSection:fb.hardSection,contentWish:(fb.contentWish||[]).join(', '),comments:fb.comments,improvements:fb.improvements,photo:st?.photo||'',app:'FMAA'});
  showToast('Thank you for your feedback! 🎉','success');render();
}

// ─── RENDER FEEDBACK ─────────────────────────────────────────────────────────
function renderFeedback(){
  const fb=loadFeedbackFull();
  const RATINGS=[{key:'r1',label:'Quality of explanation'},{key:'r2',label:'Difficulty of quiz questions'},{key:'r3',label:'Clarity of content'},{key:'r4',label:'Ease of use'}];
  const WISHES=['Video explanations','More MCQs','Full practice exams','Formula sheets','Arabic content','Case studies','Mock exam timer','Downloadable PDF notes'];
  const SECTIONS=['Section A — General Accounting & Financial Management','Section B — Financial Statement Preparation & Analysis','Section C — Planning & Budgeting','Section D — Cost Management & Performance Metrics','Section E — Professional Ethics'];
  const SOURCES=['Friend referral','LinkedIn','WhatsApp group','Google search','Facebook','YouTube','Other'];
  const starRows=RATINGS.map(r=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:.5px solid #f0f0eb"><span style="font-size:13px;color:#555;flex:1">${r.label}</span><div style="display:flex;gap:4px">${[1,2,3,4,5].map(i=>`<span id="star-${r.key}-${i}" onclick="setStarRating('${r.key}',${i})" style="font-size:22px;cursor:pointer;opacity:${(fb[r.key]||0)>=i?1:0.3}">${(fb[r.key]||0)>=i?'⭐':'☆'}</span>`).join('')}</div></div>`).join('');
  const wishBtns=WISHES.map(w=>{const active=(fb.contentWish||[]).includes(w);return`<button id="wish-${w.replace(/\s/g,'-')}" onclick="toggleWish('${w}')" style="padding:8px 12px;border-radius:20px;font-size:12px;cursor:pointer;font-family:inherit;font-weight:500;background:${active?'#1A5276':'#f5f5f0'};color:${active?'#fff':'#555'};border:${active?'1px solid #1A5276':'.5px solid #d0d0d0'}">${w}</button>`;}).join('');
  const isSubmitted=fb.comments&&fb.recommend&&fb.source&&fb.hardSection&&fb.r1&&fb.r2&&fb.r3&&fb.r4;
  return`${renderSubNav(SUB_ME,'feedback')}<div class="sh"><h2>Feedback & Suggestions</h2><p>Your feedback helps improve the course for everyone</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${isSubmitted?`<div style="background:#EAF3DE;border:1px solid #1E844940;border-radius:12px;padding:12px 16px;margin-bottom:14px;display:flex;gap:10px;align-items:center"><span style="font-size:20px">✅</span><div><div style="font-size:13px;font-weight:500;color:#186A3B">Feedback submitted — thank you!</div><div style="font-size:12px;color:#1E8449;margin-top:2px">You can update your feedback anytime below.</div></div></div>`:''}
    <div class="info-title" style="font-size:14px;margin-bottom:10px">⭐ Rate the Course</div>
    <div class="card" style="margin-bottom:14px">${starRows}</div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">👍 Would you recommend this course?</div>
    <div class="card" style="margin-bottom:14px"><div style="display:flex;flex-direction:column;gap:8px">
      ${[['yes100','Yes, 100%!','#EAF3DE','#186A3B','#1E8449'],['yes','Yes, most likely','#f5f5f0','#1a1a1a','#d0d0d0'],['maybe','Maybe','#FAEEDA','#854F0B','#EF9F27'],['no','Not yet','#FCEBEB','#791F1F','#E24B4A']].map(([val,lbl,bg,tc,bc])=>`<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;background:${fb.recommend===val?bg:'#f8f8f6'};border:.5px solid ${fb.recommend===val?bc:'#e0e0d8'};cursor:pointer"><input type="radio" name="recommend" value="${val}" ${fb.recommend===val?'checked':''} style="flex-shrink:0" onchange="const f=loadFeedbackFull();f.recommend='${val}';saveFeedbackFull(f);render()"><span style="font-size:13px;color:${fb.recommend===val?tc:'#555'};font-weight:${fb.recommend===val?'500':'400'}">${lbl}</span></label>`).join('')}
    </div></div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">🔍 How did you find this course?</div>
    <div class="card" style="margin-bottom:14px"><select id="fb-source" onchange="const f=loadFeedbackFull();f.source=this.value;saveFeedbackFull(f)" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a"><option value="">Select...</option>${SOURCES.map(s=>`<option value="${s}" ${fb.source===s?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">😓 Hardest section for you?</div>
    <div class="card" style="margin-bottom:14px"><select id="fb-hard" onchange="const f=loadFeedbackFull();f.hardSection=this.value;saveFeedbackFull(f)" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a"><option value="">Select section...</option>${SECTIONS.map(s=>`<option value="${s}" ${fb.hardSection===s?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">🎯 What content would you like added?</div>
    <div class="card" style="margin-bottom:14px"><div style="display:flex;flex-wrap:wrap;gap:8px">${wishBtns}</div></div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">💬 Comments & Overall Feedback</div>
    <div class="card" style="margin-bottom:14px"><textarea id="fb-comments" rows="4" placeholder="Share your thoughts about the course, content, instructor, and your learning experience..." style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;resize:none;line-height:1.5">${fb.comments||''}</textarea></div>
    <div class="info-title" style="font-size:14px;margin-bottom:10px">🔧 Areas of Improvement</div>
    <div class="card" style="margin-bottom:14px"><textarea id="fb-improvements" rows="4" placeholder="What can be added or improved? More examples? Better explanations for specific topics?" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;resize:none;line-height:1.5">${fb.improvements||''}</textarea></div>
    <button onclick="submitFeedback()" class="btn" style="background:#1A5276;color:#fff;font-size:15px;margin-bottom:8px">${isSubmitted?'Update Feedback ✓':'Submit Feedback →'}</button>
    <div style="height:20px"></div>
  </div>`;
}

// ─── RENDER STUDY ─────────────────────────────────────────────────────────────
function renderStudy(){
  const{progress}=STATE;
  if(STATE.lessonId!==null){
    let sec=sect(STATE.sectId);if(!sec)sec=S.find(s=>s.lessons.some(l=>l.id===STATE.lessonId));
    if(!sec||!sec.lessons.find(l=>l.id===STATE.lessonId)){STATE.lessonId=null;render();return'';}
    STATE.sectId=sec.id;const lesson=sec.lessons.find(l=>l.id===STATE.lessonId);
    if(!lesson.blocks||lesson.blocks.length===0){
      if(!LESSON_CACHE[String(sec.id)]){ensureLessons(sec.id).then(()=>render());
        return`<div class="bh"><button class="bh-back" onclick="studyGo(STATE.sectId,null)">‹</button><div><div style="font-size:11px;font-weight:500;color:${sec.text}">${sec.emoji} ${esc(sec.title)}</div><div style="font-size:14px;font-weight:500">${esc(lesson.title)}</div></div></div><div class="scroll-area pad" style="padding-top:20px"><div style="background:#f0f0eb;border-radius:10px;height:22px;margin-bottom:12px;animation:shimmer 1.2s ease-in-out infinite"></div><div style="background:#f0f0eb;border-radius:10px;height:16px;width:70%;margin-bottom:24px;animation:shimmer 1.2s ease-in-out infinite .2s"></div><div style="text-align:center;font-size:13px;color:#aaa;margin-top:8px">Loading lesson content...</div></div>`;
      }
    }
    const lessonIdx=sec.lessons.findIndex(l=>l.id===STATE.lessonId);const done=lessonDone(lesson.id);
    const videoPlaceholder=lessonVideoPlaceholder(lesson);
    const _lessonHistory=loadQuizHistory()[lesson.id]||[];
    const _lessonSearchQ=(STATE.lessonSearchQ||'').trim();
    const _searchBar=STATE.lessonSearchOpen?`<div style="padding:8px 16px;border-bottom:.5px solid #e0e0d8;background:#fafaf8;display:flex;align-items:center;gap:8px"><input id="lesson-search-input" type="text" value="${esc(STATE.lessonSearchQ||'')}" oninput="updateLessonSearch('${lesson.id}')" placeholder="Search this unit…" style="flex:1;padding:8px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a"><span id="lesson-search-count" style="font-size:11px;color:#888;flex-shrink:0;white-space:nowrap"></span><button onclick="toggleLessonSearch('${lesson.id}')" style="padding:6px 10px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;cursor:pointer;font-family:inherit">✕</button></div>`:'';
    return`<div class="bh"><button class="bh-back" onclick="studyGo(STATE.sectId,null)">‹</button><div style="min-width:0;flex:1"><div style="font-size:11px;font-weight:500;color:${sec.text}">${sec.emoji} ${esc(sec.title)}</div><div class="ellipsis" style="font-size:15px;font-weight:500;margin-top:1px">${lessonIdx+1}. ${esc(lesson.title)}</div></div><div style="display:flex;gap:4px;align-items:center;flex-shrink:0"><button onclick="const s={sm:'md',md:'lg',lg:'sm'}[STATE.fontSize||'md'];saveFontSize(s);showToast('Font: '+s.toUpperCase(),'info',1200)" title="Text size" style="padding:5px 8px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">${STATE.fontSize==='sm'?'A':STATE.fontSize==='lg'?'A':'A'}${STATE.fontSize==='sm'?'−':STATE.fontSize==='lg'?'+':'·'}</button><button onclick="toggleLessonSearch('${lesson.id}')" title="Search this unit" style="padding:5px 8px;border-radius:8px;border:.5px solid ${STATE.lessonSearchOpen?'#1A5276':'#d0d0d0'};background:${STATE.lessonSearchOpen?'#EBF5FB':'#fff'};color:#555;font-size:12px;cursor:pointer;font-family:inherit">🔍</button><button onclick="downloadLessonPDF('${lesson.id}')" title="Download this unit as PDF" style="padding:5px 8px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;cursor:pointer;font-family:inherit">⬇️</button></div></div>${_searchBar}
    <div class="scroll-area pad">${_lessonHistory.length>0?`<div style="background:#EBF5FB;border:.5px solid #1A527630;border-radius:8px;padding:8px 12px;margin-top:10px;font-size:12px;color:#154360"><b>Quiz history:</b> ${_lessonHistory.length} attempt${_lessonHistory.length===1?'':'s'} · latest ${_lessonHistory[_lessonHistory.length-1].pct}% · best ${Math.max(..._lessonHistory.map(a=>a.pct))}%</div>`:''}<div class="card" style="margin-top:14px;padding:4px 16px 16px" id="lesson-body-${lesson.id}">${lessonTopicsHTML(lesson,sec,videoPlaceholder)}</div>
    <button class="btn" onclick="markDone('${lesson.id}')" style="margin-top:14px;background:${done?'#D5F5E3':sec.bar};color:${done?'#186A3B':'#fff'}">${done?'✓ Completed — Back':'Mark as Complete ✓'}</button>
    ${(()=>{const pv=getPrevLesson(sec.id,lesson.id);const nx=getNextLesson(sec.id,lesson.id);if(!pv&&!nx)return '';return `<div class="lesson-nav-footer">${pv?`<button class="lesson-nav-btn" onclick="studyGo(${pv.sec.id},'${pv.lesson.id}')"><div class="lesson-nav-btn-lbl">‹ Previous</div><div class="lesson-nav-btn-title">${esc(pv.lesson.title)}</div></button>`:'<div style="flex:1"></div>'}${nx?`<button class="lesson-nav-btn next" onclick="studyGo(${nx.sec.id},'${nx.lesson.id}')"><div class="lesson-nav-btn-lbl">Next ›</div><div class="lesson-nav-btn-title">${esc(nx.lesson.title)}</div></button>`:'<div style="flex:1"></div>'}</div>`;})()}
    <div style="margin-top:12px"><div style="font-size:12px;font-weight:500;color:#888;margin-bottom:6px">📝 My Notes</div><textarea id="lesson-notes-${lesson.id}" placeholder="Write your notes here... (saved automatically)" oninput="saveLessonNote('${lesson.id}',this.value)" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;resize:vertical;line-height:1.5;box-sizing:border-box;min-height:120px" rows="7">${esc(loadLessonNote(lesson.id))}</textarea></div>
    <div style="height:20px"></div></div>`;
  }
  const doneCount=progress.done.length;const pct=getPct();const st=loadStudent();
  // Group plan + exam banner
  const gc=st&&st.groupCode?st.groupCode.toUpperCase():'';
  const planBanner=(()=>{
    if(!gc||!STATE.groupPlanLoaded)return'';
    const p=STATE.groupPlan;if(!p)return'';
    const unitLabels=p.units.map(uid=>{const sec2=S.find(s=>s.lessons.some(x=>x.id===uid));const l=sec2?sec2.lessons.find(x=>x.id===uid):null;return l?`Section ${sec2.id} · Unit ${l.id}: ${l.title}`:null;}).filter(Boolean);
    return`<div style="background:#EBF5FB;border:1px solid #1A527640;border-radius:12px;padding:12px 14px;margin-bottom:10px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span style="font-size:16px">📅</span><div><div style="font-size:13px;font-weight:600;color:#154360">${esc(p.title||'This Week: '+p.weekLabel)}</div>${p.note?`<div style="font-size:11px;color:#1A5276;margin-top:1px">${esc(p.note)}</div>`:''}</div></div>${unitLabels.length?`<div style="display:flex;flex-wrap:wrap;gap:4px">${unitLabels.map(t=>`<span style="font-size:11px;background:#D6EAF8;color:#154360;padding:2px 8px;border-radius:10px">${esc(t)}</span>`).join('')}</div>`:''}</div>`;
  })();
  const examBanner=(()=>{
    if(!gc||!STATE.groupExamLoaded)return'';
    const e=STATE.groupExam;if(!e)return'';
    const now=new Date(nowServer());const start=new Date(e.startAt);const end=new Date(e.endAt);
    if(now>end)return'';
    const isLive=now>=start;
    const bg=isLive?'#FCEBEB':'#FAEEDA';const border=isLive?'#E24B4A':'#EF9F27';const tc=isLive?'#791F1F':'#633806';
    const timeStr=isLive?`Ends ${end.toLocaleString('en-GB',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'})}`:
      `Starts ${start.toLocaleString('en-GB',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'})}`;
    return`<div style="background:${bg};border:1px solid ${border};border-radius:12px;padding:12px 14px;margin-bottom:10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div><div style="font-size:13px;font-weight:600;color:${tc}">${isLive?'🔴 Live Exam':'⏳ Upcoming Exam'}: ${esc(e.title)}</div><div style="font-size:11px;color:${tc};margin-top:2px">${e.questionCount} questions · ${e.durationMins} min · ${timeStr}</div></div>${STATE.mySubmittedExams?.[e.id]?`<span style="font-size:13px;font-weight:600;color:#186A3B;flex-shrink:0">Submitted ✓</span>`:isLive?`<button onclick="startGroupExam('${e.id}')" style="padding:8px 14px;border-radius:8px;border:none;background:#E24B4A;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;flex-shrink:0">Start →</button>`:''}</div></div>`;
  })();
  const sectCards=S.map(sec=>{
    const lessonsDone=sec.lessons.filter(l=>lessonDone(l.id)).length;const sp=Math.round(lessonsDone/sec.lessons.length*100);
    const secQuizDone=sec.lessons.filter(l=>progress.lessonScores?.[l.id]).length;const isOpen=STATE.sectId===sec.id;
    const ll=isOpen?renderLessonListHTML(sec,progress):'';
    return`<div id="sec-card-${sec.id}" class="card" style="cursor:pointer;border-color:${isOpen?sec.text+'60':'#e0e0d8'};border-width:${isOpen?'1px':'.5px'}" onclick="toggleSection(${sec.id})"><div style="display:flex;align-items:center;gap:10px"><div class="sect-icon" style="background:${sec.bg}">${sec.emoji}</div><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:14px;font-weight:500">${esc(sec.title)}</div><div style="font-size:11px;color:#888;margin-top:2px">${sec.weight}% of exam · ${lessonsDone}/${sec.lessons.length} lessons · ${secQuizDone}/${sec.lessons.length} quizzes</div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button onclick="event.stopPropagation();downloadSectionPDF(${sec.id})" title="Download entire section as PDF" style="padding:5px 7px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;cursor:pointer;font-family:inherit;line-height:1">⬇️</button><div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="badge" style="background:${sec.bg};color:${sec.strong}">${sp}%</span><span id="sec-icon-${sec.id}" style="font-size:16px;color:#bbb;transition:transform .2s;transform:rotate(${isOpen?'90deg':'0deg'})">›</span></div></div></div><div style="height:4px;background:#f0f0eb;border-radius:2px;margin-top:10px;overflow:hidden"><div style="height:100%;width:${sp}%;background:${sec.bar};border-radius:2px"></div></div><div id="sec-lessons-${sec.id}" style="${isOpen?'':'display:none'}">${ll}</div></div>`;
  }).join('');
  return`<div style="padding:0 16px;overflow-y:auto;flex:1"><div style="padding:16px 0 4px">${examBanner}${planBanner}<div style="background:linear-gradient(135deg,#1A5276,#2980B9);border-radius:14px;padding:16px 18px;margin-bottom:14px"><h1 style="font-size:20px;font-weight:500;color:#fff;margin-bottom:2px">FMAA Exam Prep</h1><p style="font-size:12px;color:rgba(255,255,255,.75);margin-bottom:12px">Financial &amp; Managerial Accounting Associate</p>${st&&st.examdate?(()=>{const d=new Date(st.examdate+'-01');const diff=Math.ceil((d-new Date())/(1000*60*60*24));return diff>0?`<div style="background:rgba(255,255,255,.15);border-radius:8px;padding:7px 12px;margin-bottom:10px;display:flex;align-items:center;gap:8px"><span>📅</span><span style="font-size:12px;color:#fff;font-weight:500">${diff} days to exam!</span></div>`:'';})():''}<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span style="color:rgba(255,255,255,.85)">Overall Progress</span><span style="color:#fff;font-weight:500">${pct}%</span></div><div style="height:6px;background:rgba(255,255,255,.25);border-radius:3px;overflow:hidden"><div style="height:100%;width:${pct}%;background:#fff;border-radius:3px;transition:width .5s"></div></div><div style="font-size:11px;color:rgba(255,255,255,.65);margin-top:6px">${doneCount} of ${TOTAL_LESSONS} lessons completed</div></div></div><div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:8px">ALL SECTIONS</div>${sectCards}<div style="height:20px"></div></div>`;
}

// BATCH 2026-09-23 (#14) — exam readiness score.
// Per section: the average of every unit's latest quiz accuracy (as stored in lessonScores; wrong-answer retries raise it), where a unit
// with no quiz attempt counts as 0 — so the score rewards BOTH coverage and
// accuracy (acing two units out of twenty is not "ready"). Overall readiness
// weights each section by its share of the exam (S[].weight, summing to 100).
function examReadiness(){
  const ls=(STATE.progress&&STATE.progress.lessonScores)||{};
  const secs=S.map(sec=>{
    let sum=0,attempted=0;
    sec.lessons.forEach(l=>{const sc=ls[l.id];if(sc&&sc.total){sum+=sc.correct/sc.total;attempted++;}});
    return{sec,score:Math.round(sum/sec.lessons.length*100),attempted,units:sec.lessons.length};
  });
  const wTot=S.reduce((a,s)=>a+s.weight,0)||1;
  const overall=Math.round(secs.reduce((a,r)=>a+r.score*r.sec.weight,0)/wTot);
  return{overall,secs};
}
function readinessBand(v){
  if(v>=75)return{label:'Exam-ready',col:'#1E8449',bg:'#D5F5E3'};
  if(v>=60)return{label:'Almost there',col:'#B9770E',bg:'#FAEEDA'};
  if(v>=40)return{label:'Building',col:'#1A5276',bg:'#D6EAF8'};
  return{label:'Early stage',col:'#888',bg:'#f0f0eb'};
}
function readinessCardHTML(){
  const{overall,secs}=examReadiness();const b=readinessBand(overall);
  const rows=secs.map(r=>{const rb=readinessBand(r.score);return`<div style="margin-bottom:10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px"><div style="min-width:0;flex:1"><div class="ellipsis" style="font-size:12px;font-weight:500;color:#333">${r.sec.emoji} ${esc(r.sec.title)}</div><div style="font-size:10.5px;color:#999">${r.attempted}/${r.units} units quizzed · ${r.sec.weight}% of exam</div></div><span style="font-size:13px;font-weight:700;color:${rb.col}">${r.score}%</span></div><div style="height:6px;background:#f0f0eb;border-radius:3px;overflow:hidden"><div style="height:100%;width:${r.score}%;background:${rb.col};border-radius:3px;transition:width .4s"></div></div></div>`;}).join('');
  // Largest achievable gain = section weight × remaining headroom.
  const weakest=secs.slice().sort((a,c)=>c.sec.weight*(100-c.score)-a.sec.weight*(100-a.score))[0];
  const tip=overall>=75?'You are in exam shape — keep it sharp with full mock exams.':`Biggest gain next: <b>${esc(weakest.sec.title)}</b> (${weakest.sec.weight}% of the exam).`;
  return`<div class="card" style="margin-bottom:14px"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><div style="width:68px;height:68px;border-radius:50%;background:${b.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0"><div style="font-size:20px;font-weight:800;color:${b.col}">${overall}%</div></div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#1a1a1a">🎓 Exam Readiness</div><div style="font-size:12px;font-weight:600;color:${b.col};margin-top:2px">${b.label}</div><div style="font-size:11px;color:#888;margin-top:3px;line-height:1.5">${tip}</div></div></div>${rows}<div style="font-size:10px;color:#aaa;margin-top:4px;line-height:1.5">Based on your latest unit-quiz accuracy, weighted by each section's share of the exam. Units not yet quizzed count as 0.</div></div>`;
}
function renderProgress(){
  const{progress}=STATE;const pct=getPct();const acc=getAcc();const studyTime=loadStudyTime();
  return`${renderSubNav(SUB_PROGRESS,'progress')}<div class="sh"><h2>My Progress</h2><p>${pct}% complete · ${acc}% accuracy</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px">${[['📚',progress.done.length+'/'+TOTAL_LESSONS,'Lessons Done','#D6EAF8','#154360'],['🎯',acc+'%','MCQ Accuracy','#D5F5E3','#186A3B'],['⏱️',fmtStudyTime(studyTime.totalMinutes),'Total Study','#f5f5f0','#1a1a1a'],['🔥',getStudyStreak()+'🔥','Day Streak','#FAEEDA','#854F0B']].map(([icon,val,label,bg,color])=>`<div style="background:${bg};border-radius:12px;padding:14px;text-align:center"><div style="font-size:24px;margin-bottom:4px">${icon}</div><div style="font-size:20px;font-weight:700;color:${color}">${val}</div><div style="font-size:11px;color:#888;margin-top:2px">${label}</div></div>`).join('')}</div>
    <div style="font-size:10px;color:#aaa;margin-bottom:14px;text-align:center">Study time is approximate — tracked while the app is open and in the foreground.</div>
    ${readinessCardHTML()}
    
    ${(()=>{const todayMins=todayStudyMinutes();const goal=STATE.dailyGoalMinutes||30;const pctGoal=Math.min(100,Math.round(todayMins/goal*100));const circ=2*Math.PI*26;const off=circ-(pctGoal/100)*circ;const col=pctGoal>=100?'#1E8449':pctGoal>=60?'#EF9F27':'#1A5276';return `<div class="goal-ring-wrap"><div class="goal-ring"><svg width="64" height="64"><circle cx="32" cy="32" r="26" stroke="#f0f0eb" stroke-width="7" fill="none"/><circle cx="32" cy="32" r="26" stroke="${col}" stroke-width="7" fill="none" stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round" style="transition:stroke-dashoffset .5s"/></svg><div class="goal-ring-val">${pctGoal}%</div></div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#1a1a1a">Today's study goal</div><div style="font-size:12px;color:#888;margin-top:2px">${todayMins} / ${goal} min · ${pctGoal>=100?'Goal reached! 🎉':(goal-todayMins)+' min to go'}</div></div></div>`;})()}
    ${(()=>{const rem=estimatedTimeRemaining();if(!rem)return `<div style="background:#D5F5E3;border:1px solid #1E844960;border-radius:12px;padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;gap:12px"><span style="font-size:22px">🎉</span><div><div style="font-size:13px;font-weight:600;color:#186A3B">All lessons complete!</div><div style="font-size:11px;color:#186A3B;margin-top:2px">Focus on quizzes and mock exams now.</div></div></div>`;const daysAt30=Math.ceil(rem/30);const daysAt60=Math.ceil(rem/60);return `<div style="background:#EBF5FB;border:1px solid #1A527640;border-radius:12px;padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;gap:12px"><span style="font-size:22px">⏳</span><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#154360">Estimated time remaining</div><div style="font-size:11px;color:#1A5276;margin-top:2px">${fmtRemaining(rem)} of content left · about ${daysAt30} days @30min/day, or ${daysAt60} days @1h/day</div></div></div>`;})()}
    ${(()=>{const rows=subtopicBreakdown();if(!rows.length)return '';const bySec={};rows.forEach(r=>{const sid=r.sec.id;if(!bySec[sid])bySec[sid]={sec:r.sec,items:[]};bySec[sid].items.push(r);});const groups=Object.values(bySec).sort((a,b)=>a.sec.id-b.sec.id);return `<div class="card" style="margin-bottom:14px"><div style="font-size:13px;font-weight:600;margin-bottom:12px">🔬 Subtopic Accuracy</div>${groups.map(g=>`<div style="margin-bottom:12px"><div style="font-size:11px;font-weight:600;color:${g.sec.strong};margin-bottom:6px">${g.sec.emoji} ${esc(g.sec.title)}</div>${g.items.map(it=>{const c=it.pct>=70?'#1E8449':it.pct>=50?'#EF9F27':'#E24B4A';return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:12px;color:#333">${esc(it.lessonTitle)}</div><div style="height:4px;background:#f0f0eb;border-radius:2px;margin-top:3px;overflow:hidden"><div style="height:100%;width:${it.pct}%;background:${c};border-radius:2px"></div></div></div><div style="font-size:12px;font-weight:600;color:${c};flex-shrink:0">${it.correct}/${it.total} · ${it.pct}%</div></div>`;}).join('')}</div>`).join('')}</div>`;})()}
    <div class="card" style="margin-bottom:14px"><div style="font-size:13px;font-weight:600;margin-bottom:12px">Section Breakdown</div>${S.map(sec=>{const done=sec.lessons.filter(l=>lessonDone(l.id)).length;const sp=Math.round(done/sec.lessons.length*100);const qd=sec.lessons.filter(l=>progress.lessonScores?.[l.id]).length;return`<div style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span style="font-size:16px">${sec.emoji}</span><div style="flex:1"><div style="font-size:13px;font-weight:500">${esc(sec.title)}</div><div style="font-size:11px;color:#888">${done}/${sec.lessons.length} lessons · ${qd} quizzes · ${sec.weight}%</div></div><span class="badge" style="background:${sec.bg};color:${sec.strong}">${sp}%</span></div><div style="height:6px;background:#f0f0eb;border-radius:3px;overflow:hidden"><div style="height:100%;width:${sp}%;background:${sec.bar};border-radius:3px;transition:width .5s"></div></div></div>`;}).join('')}</div>
    <button onclick="STATE.examHistoryLoaded=false;STATE.examHistoryReview=null;navTo('exam-history')" style="width:100%;padding:12px;border-radius:10px;border:1px solid #1A527640;background:#EBF5FB;color:#154360;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;margin-bottom:10px">📊 My Exam &amp; Test History</button>
    <div style="display:flex;gap:10px;margin-bottom:14px"><button onclick="navTo('wrong-answers')" style="flex:1;padding:12px;border-radius:10px;border:.5px solid #E24B4A;background:#FCEBEB;color:#791F1F;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">❌ Wrong Answers</button><button onclick="STATE.showReset=!STATE.showReset;render()" style="flex:1;padding:12px;border-radius:10px;border:.5px solid #d0d0d0;background:#f5f5f0;color:#555;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">🔄 Reset</button></div>
    ${STATE.showReset?`<div style="background:#FCEBEB;border:1px solid #E24B4A;border-radius:10px;padding:14px;margin-bottom:14px"><div style="font-size:14px;font-weight:500;color:#791F1F;margin-bottom:8px">⚠️ Reset all progress?</div><div style="font-size:13px;color:#A32D2D;margin-bottom:12px">This cannot be undone.</div><div style="display:flex;gap:8px"><button onclick="resetAll()" style="flex:1;padding:11px;border-radius:8px;border:none;background:#E24B4A;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">Reset Everything</button><button onclick="STATE.showReset=false;render()" style="flex:1;padding:11px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit">Cancel</button></div></div>`:''}
    <div style="height:20px"></div>
  </div>`;}

function loadMockWrong(){try{return JSON.parse(localStorage.getItem('fmaa-mock-wrong-v1')||'[]');}catch{return[];}}
function clearMockWrong(){try{localStorage.removeItem('fmaa-mock-wrong-v1');}catch{}}
async function startMockWrongRetry(){
  const mw=loadMockWrong();if(!mw.length){showToast('No mock exam wrong answers to retry!','info');return;}
  const questions=shuffle(mw).slice(0,30).map(q=>({...q,_lessonId:null,_ansIdx:null})).map(shuffleQuestionOptions);
  STATE.quizState={sId:null,lessonId:null,questions,idx:0,selected:null,answers:[],isRetry:true,isMockRetry:true,quizStartTime:Date.now(),qTimerStart:Date.now(),qTimerElapsed:null,questionTimes:[]};
  STATE.tab='quiz-session';render();
}
function renderWrongAnswers(){
  const p=STATE.progress;const ls=p.lessonScores||{};const wrongItems=[];
  for(const[lid,sc]of Object.entries(ls)){if(!sc||!sc.answers)continue;const lesson=S.flatMap(s=>s.lessons).find(l=>l.id===lid);if(!lesson)continue;const sec=S.find(s=>s.lessons.some(l=>l.id===lid));if(!sec)continue;const wc=sc.answers.filter((a,i)=>lesson.quizzes?.[i]&&a!==lesson.quizzes[i].a).length;if(wc>0)wrongItems.push({lid,lesson,sec,sc,wrongCount:wc});}
  const total=wrongItems.reduce((a,x)=>a+x.wrongCount,0);
  const mockWrong=loadMockWrong();const mockTotal=mockWrong.length;
  return`${renderSubNav(SUB_PRACTICE,'wrong-answers')}<div class="sh"><h2>Wrong Answers</h2><p>${total+mockTotal} to review</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${mockTotal>0?`<div style="background:#F4ECF7;border:1px solid #88448040;border-radius:12px;padding:12px 14px;margin-bottom:14px"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px"><div style="font-size:13px;font-weight:600;color:#6C3483">🏆 Mock Exam Wrong Answers</div><span style="font-size:11px;background:#884EA020;color:#6C3483;padding:2px 8px;border-radius:10px">${mockTotal} questions</span></div><div style="display:flex;gap:8px"><button onclick="startMockWrongRetry()" style="flex:1;padding:10px;border-radius:8px;border:none;background:#884EA0;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">🔄 Retry Mock Wrong (${Math.min(mockTotal,30)})</button><button onclick="clearMockWrong();render()" style="padding:10px 14px;border-radius:8px;border:.5px solid #88448040;background:#fff;color:#884EA0;font-size:13px;cursor:pointer;font-family:inherit">Clear</button></div></div>`:''}
    ${total===0&&mockTotal===0?`<div style="text-align:center;padding:40px 20px"><div style="font-size:40px;margin-bottom:12px">🎉</div><div style="font-size:16px;font-weight:500;margin-bottom:8px">No wrong answers!</div><div style="font-size:13px;color:#888">Complete some quizzes first.</div></div>`:''}
    ${total>0?`<div style="font-size:12px;font-weight:500;color:#888;letter-spacing:.5px;margin-bottom:10px">LESSON QUIZZES</div><button onclick="startWrongAnswersRetry()" style="width:100%;padding:13px;border-radius:10px;border:none;background:#E24B4A;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;margin-bottom:14px">🔄 Retry All Lesson Wrong (${total})</button>${wrongItems.map(({lid,lesson,sec,sc,wrongCount})=>{const qpct=sc.total?Math.round(sc.correct/sc.total*100):0;return`<div class="card" style="border-color:${sec.text}20"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><div style="width:36px;height:36px;border-radius:10px;background:${sec.bg};display:flex;align-items:center;justify-content:center;font-size:16px">${sec.emoji}</div><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:13px;font-weight:500">${esc(lesson.title)}</div><div style="font-size:11px;color:#888;margin-top:2px">${wrongCount} wrong · ${sc.correct}/${sc.total} (${qpct}%)</div></div></div><button onclick="doLessonQuiz('${lid}')" style="width:100%;padding:10px;border-radius:8px;border:none;background:${sec.bg};color:${sec.strong};font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">Retake Quiz →</button></div>`;}).join('')}`:''}
    <div style="height:20px"></div>
  </div>`;}

function renderQuizModeSelect(){
  return`${renderSubNav(SUB_PRACTICE,'quiz-mode-select')}<div class="sh"><h2>Practice Mode</h2><p>Choose a quiz type to practice</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div onclick="navTo('mock-exam')" style="cursor:pointer;background:linear-gradient(135deg,#1A5276,#2980B9);border-radius:14px;padding:16px 18px;margin-bottom:14px;display:flex;align-items:center;gap:14px"><div style="font-size:30px">🏆</div><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700;color:#fff">Full Mock Exam</div><div style="font-size:12px;color:rgba(255,255,255,.85);margin-top:2px">80 MCQs · 2 hours · exam simulation</div></div><div style="font-size:20px;color:rgba(255,255,255,.7)">›</div></div>
    <div onclick="navTo('custom-exam-setup')" style="cursor:pointer;background:linear-gradient(135deg,#186A3B,#28B463);border-radius:14px;padding:16px 18px;margin-bottom:14px;display:flex;align-items:center;gap:14px"><div style="font-size:30px">🛠️</div><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700;color:#fff">Custom Exam</div><div style="font-size:12px;color:rgba(255,255,255,.85);margin-top:2px">Pick your own units, question count &amp; time limit</div></div><div style="font-size:20px;color:rgba(255,255,255,.7)">›</div></div>
    <div onclick="navTo('flashcards')" style="cursor:pointer;background:linear-gradient(135deg,#7D3C98,#A569BD);border-radius:14px;padding:16px 18px;margin-bottom:14px;display:flex;align-items:center;gap:14px"><div style="font-size:30px">🃏</div><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700;color:#fff">Flashcards</div><div style="font-size:12px;color:rgba(255,255,255,.85);margin-top:2px">Flip through key terms &amp; definitions from every unit</div></div><div style="font-size:20px;color:rgba(255,255,255,.7)">›</div></div>
    <div class="card" style="margin-bottom:10px"><div style="font-size:13px;font-weight:600;margin-bottom:12px">🎯 By Section</div>${S.map(sec=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><div style="width:32px;height:32px;border-radius:8px;background:${sec.bg};display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0">${sec.emoji}</div><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:13px;font-weight:500">${esc(sec.title)}</div><div style="font-size:11px;color:#888">${sec.weight}% of exam</div></div><button onclick="startQuizMode(${sec.id},50)" style="padding:8px 14px;border-radius:8px;border:none;background:${sec.bg};color:${sec.strong};font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;flex-shrink:0">50 MCQs</button></div>`).join('')}</div>
    <div class="card" style="margin-bottom:10px"><div style="font-size:13px;font-weight:600;margin-bottom:8px">📚 Mixed Practice</div><div style="font-size:13px;color:#888;margin-bottom:12px">Mix from all sections — great for exam simulation.</div><div style="display:flex;gap:8px"><button onclick="startQuizMode(null,30)" style="flex:1;padding:11px;border-radius:8px;border:none;background:#D6EAF8;color:#154360;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">30 MCQs</button><button onclick="startQuizMode(null,50)" style="flex:1;padding:11px;border-radius:8px;border:none;background:#D6EAF8;color:#154360;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">50 MCQs</button><button onclick="startQuizMode(null,100)" style="flex:1;padding:11px;border-radius:8px;border:none;background:#1A5276;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">100 MCQs</button></div></div>
    <button onclick="navTo('wrong-answers')" style="width:100%;padding:13px;border-radius:10px;border:1px solid #E24B4A40;background:#FCEBEB;color:#791F1F;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit">❌ Review Wrong Answers</button>
    <div style="height:20px"></div>
  </div>`;}

// ─── STUDENT CUSTOM EXAM BUILDER ─────────────────────────────────────────────
// BATCH 2026-08-26-01: lets a student pick their own units (per section),
// question count, and time limit, then reuses pickQuestionsBalanced() — the
// same balanced-distribution logic the instructor's group exams use — to
// build the set. Runs through the normal mock-exam MCQ flow with
// groupExamId:null so it scores/times like a group exam but never writes to
// the instructor's Results tab (it's pure self-practice).
function toggleCustomExamUnit(lessonId){
  if(!STATE.customExamDraft)STATE.customExamDraft={units:[],questionCount:20,durationMins:30};
  const u=STATE.customExamDraft.units;
  const idx=u.indexOf(lessonId);
  if(idx>-1)u.splice(idx,1);else u.push(lessonId);
  render();
}
function customExamSelectAll(on){
  if(!STATE.customExamDraft)STATE.customExamDraft={units:[],questionCount:20,durationMins:30};
  STATE.customExamDraft.units=on?S.flatMap(s=>s.lessons.map(l=>l.id)):[];
  render();
}
function customExamSetCount(n){if(!STATE.customExamDraft)STATE.customExamDraft={units:[],questionCount:20,durationMins:30};STATE.customExamDraft.questionCount=n;render();}
function customExamSetDuration(m){if(!STATE.customExamDraft)STATE.customExamDraft={units:[],questionCount:20,durationMins:30};STATE.customExamDraft.durationMins=m;render();}
async function startCustomExam(){
  const d=STATE.customExamDraft||{units:[],questionCount:20,durationMins:30};
  const qCount=Number(d.questionCount)||20;
  const durationMins=Number(d.durationMins)||30;
  const units=d.units&&d.units.length?d.units:null;
  STATE.mockExam.status='loading';STATE.tab='mock-exam';render();
  try{
    if(units){const secIds=[...new Set(units.map(u=>u.split('-')[0]))];for(const si of secIds)await ensureQuizzes(Number(si));}
    else for(const s of S)await ensureQuizzes(s.id);
    const picked=pickQuestionsBalanced(units,qCount);
    const mcqQ=picked.map(q=>{const sec=S.find(s=>s.id===q.sid);return{...q,stitle:sec?sec.title:'',sbar:sec?sec.bar:''};}).map(shuffleQuestionOptions);
    if(!mcqQ.length){showToast('No questions available for the selected units.','warning');STATE.mockExam.status='idle';STATE.tab='custom-exam-setup';render();return;}
    const secs=durationMins*60;
    const retakeCriteria={units,questionCount:mcqQ.length,durationMins};
    STATE.mockExam={status:'mcq',mcqQ,mcqA:{},mcqFlagged:[],mcqCurr:0,mcqTime:secs,mcqInterval:null,results:null,navOpen:false,isGroupExam:true,groupExamId:null,groupExamTitle:'Custom Exam',groupExamGroupCode:'',deadlineTs:nowServer()+secs*1000,mcqQuestionTimes:[],mcqQTimerStart:nowServer(),retakeCriteria};
    render();mockStartTimer();
  }catch(e){
    console.error('startCustomExam failed:',e);
    showToast('Something went wrong. Please try again.','error');
    STATE.mockExam.status='idle';STATE.tab='custom-exam-setup';render();
  }
}
function renderCustomExamSetup(){
  if(!STATE.customExamDraft)STATE.customExamDraft={units:[],questionCount:20,durationMins:30};
  const d=STATE.customExamDraft;
  const allUnitIds=S.flatMap(s=>s.lessons.map(l=>l.id));
  const allSelected=d.units.length>0&&d.units.length===allUnitIds.length;
  const poolCount=S.reduce((sum,sec)=>sum+sec.lessons.filter(l=>!d.units.length||d.units.includes(l.id)).reduce((a,l)=>a+((l.quizzes&&l.quizzes.length)||0),0),0);
  const unitSelector=`<div style="max-height:260px;overflow-y:auto;border:.5px solid #d0d0d0;border-radius:8px;background:#fafaf8">${S.map(sec=>`<div><div style="font-size:10px;font-weight:600;color:${sec.text};padding:6px 10px 4px;background:${sec.bg};letter-spacing:.5px">${esc(sec.title)}</div>${sec.lessons.map(l=>{const sel=d.units.includes(l.id);const qn=(l.quizzes&&l.quizzes.length)||0;return`<label style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-bottom:.5px solid #f0f0eb;cursor:pointer;background:${sel?sec.bg:'transparent'}"><input type="checkbox" ${sel?'checked':''} onchange="toggleCustomExamUnit('${l.id}')" style="accent-color:${sec.bar};cursor:pointer;flex-shrink:0"><span style="flex:1;min-width:0;font-size:12px;color:${sel?sec.strong:'#444'};font-weight:${sel?'500':'400'}">${esc(l.title)}</span><span style="font-size:10px;color:#aaa;flex-shrink:0">${qn}q</span></label>`;}).join('')}</div>`).join('')}</div>`;
  const countPresets=[10,20,30,50,80];
  const durationPresets=[15,30,45,60,90,120];
  return`<div class="bh"><button class="bh-back" onclick="navTo('quiz-mode-select')">‹</button><div style="font-size:14px;font-weight:500">🛠️ Custom Exam</div></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div class="card" style="margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><div style="font-size:13px;font-weight:600">📚 Units <span style="font-weight:400;color:#888">(${d.units.length?d.units.length+' selected':'all units'})</span></div><button onclick="customExamSelectAll(${allSelected?'false':'true'})" style="padding:4px 10px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:11px;cursor:pointer;font-family:inherit">${allSelected?'Clear All':'Select All'}</button></div>
      <div style="font-size:11px;color:#888;margin-bottom:8px">Leave nothing checked to pull from every unit.</div>
      ${unitSelector}
    </div>
    <div class="card" style="margin-bottom:14px">
      <div style="font-size:13px;font-weight:600;margin-bottom:10px">🔢 Number of Questions</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">${countPresets.map(n=>`<button onclick="customExamSetCount(${n})" style="padding:8px 14px;border-radius:8px;border:.5px solid ${d.questionCount===n?'#1A5276':'#d0d0d0'};background:${d.questionCount===n?'#1A5276':'#fff'};color:${d.questionCount===n?'#fff':'#555'};font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">${n}</button>`).join('')}</div>
      <input type="number" min="5" max="200" value="${d.questionCount}" oninput="customExamSetCount(Math.max(5,Math.min(200,parseInt(this.value)||20)))" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box;color:#1a1a1a" placeholder="Custom number...">
      <div style="font-size:11px;color:${poolCount<d.questionCount?'#E24B4A':'#888'};margin-top:6px">${poolCount} question${poolCount!==1?'s':''} available in the selected units</div>
    </div>
    <div class="card" style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:600;margin-bottom:10px">⏱ Time Limit</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">${durationPresets.map(m=>`<button onclick="customExamSetDuration(${m})" style="padding:8px 14px;border-radius:8px;border:.5px solid ${d.durationMins===m?'#1A5276':'#d0d0d0'};background:${d.durationMins===m?'#1A5276':'#fff'};color:${d.durationMins===m?'#fff':'#555'};font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">${m<60?m+' min':(m/60)+' hr'+(m>60?'s':'')}</button>`).join('')}</div>
      <input type="number" min="5" max="300" value="${d.durationMins}" oninput="customExamSetDuration(Math.max(5,Math.min(300,parseInt(this.value)||30)))" style="width:100%;padding:9px 10px;border-radius:8px;border:.5px solid #d0d0d0;font-size:13px;font-family:inherit;outline:none;background:#fff;box-sizing:border-box;color:#1a1a1a" placeholder="Custom minutes...">
    </div>
    <button onclick="startCustomExam()" style="width:100%;padding:15px;border-radius:12px;border:none;background:#186A3B;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit">🚀 Start Custom Exam</button>
    <div style="height:20px"></div>
  </div>`;
}

// BATCH 2026-09-23 (#8) — unit quizzes show which unit is being tested.
// Mixed-source sessions (retries, mock retries, custom/group exams) have no
// lessonId and render nothing here, so their headers are unchanged.
function quizUnitLabelHTML(lessonId){
  if(!lessonId)return'';
  const sec=S.find(s=>s.lessons.some(l=>l.id===lessonId));if(!sec)return'';
  const lesson=sec.lessons.find(l=>l.id===lessonId);
  return`<div style="display:flex;align-items:center;gap:6px;min-width:0;margin-bottom:2px"><span style="flex-shrink:0;font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:6px;background:${sec.bg};color:${sec.strong}">Unit ${esc(lessonId.replace('-','.'))}</span><span style="font-size:13px;font-weight:600;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0">${esc(lesson.title)}</span></div>`;
}
function renderQuizSession(){
  const qs=STATE.quizState;if(!qs)return'';
  const sec=sect(qs.sId);const q=qs.questions[qs.idx];
  const rec=qs.answers[qs.idx];const sel=(rec&&rec.selected!=null)?rec.selected:null;
  const n=qs.questions.length;
  const answeredCount=(qs.answers||[]).filter(a=>a&&a.selected!=null).length;
  const openCount=n-answeredCount;
  const skippedCount=(qs.answers||[]).filter(a=>a&&a.skipped&&a.selected==null).length;
  const barW=Math.round(answeredCount/n*100);
  // ── Question-map navigator ──
  const navPills=qs.questions.map((_,k)=>{
    const a=qs.answers[k];let bg='#f0f0eb',bd='.5px solid #ddd',tc='#999';
    if(a&&a.selected!=null&&a.correct){bg='#D5F5E3';bd='1px solid #1E8449';tc='#186A3B';}
    else if(a&&a.selected!=null){bg='#FCEBEB';bd='1px solid #E24B4A';tc='#791F1F';}
    else if(a&&a.skipped){bg='#FEF5E7';bd='1px solid #EF9F27';tc='#B9770E';}
    const ring=k===qs.idx?'box-shadow:0 0 0 2px #1A5276;':'';
    return`<button onclick="goToQuestion(${k})" style="flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:${bd};background:${bg};color:${tc};font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;${ring}">${k+1}</button>`;
  }).join('');
  const opts=q.o.map((opt,i)=>{
    let bg='#f5f5f0',border='.5px solid #e0e0d8',textC='#1a1a1a',circBg='#e5e5e0',circC='#666',circBorder='.5px solid #bbb',circTxt=String.fromCharCode(65+i);
    if(sel!==null){if(i===q.a){bg='#D5F5E3';border='1px solid #1E8449';textC='#186A3B';circBg='#1E8449';circC='#fff';circBorder='none';circTxt='✓';}else if(i===sel){bg='#FCEBEB';border='1px solid #E24B4A';textC='#791F1F';circBg='#E24B4A';circC='#fff';circBorder='none';circTxt='✕';}}
    return`<div class="quiz-opt" style="background:${bg};border:${border}${sel!==null?';cursor:default':''}" onclick="selectAnswer(${i})"><div class="quiz-opt-circle" style="background:${circBg};color:${circC};border:${circBorder}">${circTxt}</div><div class="quiz-opt-text" style="color:${textC}">${esc(opt)}</div></div>`;}).join('');
  const explanation=sel!==null?`<div style="background:${sel===q.a?'#D5F5E3':'#FCEBEB'};border:1px solid ${sel===q.a?'#1E8449':'#E24B4A'};border-radius:10px;padding:12px 14px;margin-top:12px"><div style="font-size:11px;font-weight:600;color:${sel===q.a?'#186A3B':'#A32D2D'};letter-spacing:.5px;margin-bottom:6px">${sel===q.a?'✅ CORRECT':'❌ INCORRECT — '+q.o[q.a]}</div><div style="font-size:13px;color:#444;line-height:1.6">${explanationBody(q,sel)}</div></div>`:'';
  const nextLabel=openCount===0?'See Results →':(qs.idx+1<n?'Next Question →':`Review ${openCount} unanswered →`);
  return`<div class="bh"><button class="bh-back" onclick="STATE.tab='quiz-mode-select';render()">‹</button>
    <div style="flex:1;min-width:0">${quizUnitLabelHTML(qs.lessonId)}<div style="font-size:11px;color:#888">Question ${qs.idx+1} of ${n}${qs.isRetry?' · Retry':''}</div>
    <div style="height:4px;background:#f0f0eb;border-radius:2px;margin-top:4px;overflow:hidden"><div style="height:100%;width:${barW}%;background:#1A5276;border-radius:2px;transition:width .3s"></div></div></div>
    <div>${timerBadgeHTML(sel===null?(qs.qTimerStart?Date.now()-qs.qTimerStart:0):(qs.qTimerElapsed||0),sel!==null)}</div>
  </div>
  <div style="flex-shrink:0;padding:8px 16px 6px;border-bottom:.5px solid #f0f0eb;display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch">${navPills}</div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${dataTableHTML(q)}<div style="font-size:15px;color:#1a1a1a;line-height:1.6;margin-bottom:16px;font-weight:500">${fmtStem(q.q)}</div>
    ${opts}${explanation}
    ${sel===null?`<div style="display:flex;gap:8px;margin-top:14px"><button onclick="skipQuestion()" style="flex:1;padding:12px;border-radius:10px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit">Skip · Come back later</button></div>${skippedCount>0?`<div style="font-size:11px;color:#EF9F27;text-align:center;margin-top:8px">⏭ ${skippedCount} skipped — tap any number above to jump back</div>`:''}`:''}
    ${sel!==null?`<button onclick="nextQuestion()" class="btn" style="margin-top:14px;background:#1A5276">${nextLabel}</button>`:''}
    <div style="height:20px"></div>
  </div>`;}


// ─── FULL QUESTION REVIEW ─────────────────────────────────────────────────────
function renderQuestionReview(questions, answers, title){
  // answers: array of {selected, correct} for lesson/mode quizzes
  // OR for mock: mcqA object {idx: chosenOption}
  const right = answers.filter(a=>a.correct).length;
  const total = questions.length;
  const pct = Math.round(right/total*100);
  const col = pct>=70?'#1E8449':pct>=50?'#EF9F27':'#E24B4A';
  const items = questions.map((q,i)=>{
    const ans = answers[i];
    const chosen = ans ? ans.selected : null;
    const ok = ans ? ans.correct : false;
    const timeTaken = q._timeTaken ? fmtTime(q._timeTaken) : null;
    const opts = (q.o||[]).map((opt,oi)=>{
      let bg='#f8f8f6', border='.5px solid #e8e8e0', tc='#444', fw='400';
      if(oi===q.a){bg='#D5F5E3';border='1px solid #1E8449';tc='#186A3B';fw='600';}
      if(chosen===oi&&oi!==q.a){bg='#FCEBEB';border='1px solid #E24B4A';tc='#791F1F';fw='600';}
      const marker = oi===q.a?'✓':chosen===oi?'✗':String.fromCharCode(65+oi);
      const markerBg = oi===q.a?'#1E8449':chosen===oi?'#E24B4A':'#e0e0d8';
      const markerC = (oi===q.a||chosen===oi)?'#fff':'#666';
      return `<div style="display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:8px;background:${bg};border:${border};margin-bottom:6px">
        <span style="width:22px;height:22px;border-radius:50%;background:${markerBg};color:${markerC};font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px">${marker}</span>
        <span style="font-size:13px;color:${tc};font-weight:${fw};line-height:1.45">${esc(opt)}</span>
      </div>`;
    }).join('');
    // Explanation shown for every question — answered, wrong, or skipped.
    const expHtml = q.e
      ? `<div style="background:${ok?'#EAF3DE':'#FFF3CD'};border-radius:8px;padding:10px 12px;margin-top:8px">
          <div style="font-size:10px;font-weight:700;color:${ok?'#186A3B':'#856404'};letter-spacing:.5px;margin-bottom:4px">${ok?'✅ CORRECT':'💡 EXPLANATION'}</div>
          <div style="font-size:12px;color:#444;line-height:1.6">${esc(q.e)}</div>
        </div>` : '';
    const skippedNote = (chosen===null||chosen===undefined)
      ? `<div style="font-size:12px;color:#888;font-style:italic;margin-top:4px">— Not answered</div>` : '';
    return `<div style="background:#fff;border:.5px solid ${ok?'#1E844930':'#e0e0d8'};border-left:3px solid ${ok?'#1E8449':'#E24B4A'};border-radius:10px;padding:12px 14px;margin-bottom:10px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:10px">
        <div style="font-size:10px;font-weight:600;color:#888;letter-spacing:.5px">Q${i+1}${timeTaken?' · ⏱ '+timeTaken:''}</div>
        <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:10px;background:${ok?'#D5F5E3':'#FCEBEB'};color:${ok?'#186A3B':'#A32D2D'};flex-shrink:0">${ok?'Correct':'Wrong'}</span>
      </div>
      <div style="font-size:14px;font-weight:500;color:#1a1a1a;line-height:1.55;margin-bottom:10px">${fmtStem(q.q)}</div>
      ${q.data&&q.data.length?`<table style="width:100%;border-collapse:collapse;margin:0 0 10px;background:#faf9f5;border:.5px solid #e0e0d8;border-radius:8px;overflow:hidden;font-size:12px">${q.data.map(r=>`<tr><td style="padding:5px 8px;border-bottom:.5px solid #ececec;color:#333">${esc(r[0])}</td><td style="padding:5px 8px;border-bottom:.5px solid #ececec;text-align:right;font-weight:500">${esc(r[1])}</td></tr>`).join('')}</table>`:''}
      ${opts}${skippedNote}${expHtml}
    </div>`;
  }).join('');
  return `<div style="padding:14px 16px 8px;border-bottom:.5px solid #e0e0d8;flex-shrink:0;display:flex;align-items:center;gap:10px">
    <div style="flex:1"><div style="font-size:16px;font-weight:600">${esc(title||'Review')} — Full Review</div>
    <div style="font-size:12px;color:#888;margin-top:2px">${right}/${total} correct · ${pct}%</div></div>
    <span style="font-size:22px;font-weight:800;color:${col}">${pct}%</span>
  </div>
  <div class="scroll-area pad" style="padding-top:14px">${items}<div style="height:20px"></div></div>`;
}
function renderQuizResults(){
  const qs=STATE.quizState;if(!qs||!qs.done)return'';
  const right=qs.answers.filter(a=>a.correct).length;const total=qs.questions.length;const pct=Math.round(right/total*100);
  const col=pct>=70?'#1E8449':pct>=50?'#EF9F27':'#E24B4A';
  const sec=qs.sId?S.find(s=>s.id===qs.sId):null;
  const lessonTitle=qs.lessonId?(sec?.lessons.find(l=>l.id===qs.lessonId)?.title||'Quiz'):'Wrong Answers';
  const questionsWithTime=qs.questions.map((q,i)=>({...q,_timeTaken:(qs.questionTimes||[])[i]||null}));
  const answersForReview=qs.answers.map(a=>({selected:a?a.selected:null,correct:!!(a&&a.correct)}));
  if(STATE._quizReviewMode){
    return`<div class="bh"><button class="bh-back" onclick="STATE._quizReviewMode=false;render()">‹</button><div style="font-size:14px;font-weight:500">Back to Summary</div></div>
    <div style="display:flex;flex-direction:column;flex:1;overflow:hidden">${renderQuestionReview(questionsWithTime,answersForReview,lessonTitle)}</div>`;
  }
  const _qTotalMs=qs.quizStartTime?(Date.now()-qs.quizStartTime):((qs.questionTimes||[]).reduce((a,b)=>a+(b||0),0));const _qTotalTime=fmtTime(_qTotalMs);const _qAvg=total>0?fmtTime(Math.round(_qTotalMs/total)):'-';
  return`<div class="sh"><h2>Quiz Complete!</h2><p>${qs.isRetry?'Wrong Answers Review':'Quiz Results'}</p></div>
  <div class="scroll-area pad" style="padding-top:20px">
    <div style="text-align:center;margin-bottom:20px"><div style="font-size:52px;font-weight:800;color:${col}">${pct}%</div><div style="font-size:15px;font-weight:500;color:${col};margin-top:4px">${pct>=70?'Great job! 🎉':pct>=50?'Keep practicing! 📈':'More study needed 📚'}</div><div style="font-size:13px;color:#888;margin-top:4px">${right} correct out of ${total}</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:10px"><div style="background:#D5F5E3;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:700;color:#1E8449">${right}</div><div style="font-size:11px;color:#888">Correct</div></div><div style="background:#FCEBEB;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:700;color:#E24B4A">${total-right}</div><div style="font-size:11px;color:#888">Wrong</div></div><div style="background:#D6EAF8;border-radius:10px;padding:12px;text-align:center"><div style="font-size:20px;font-weight:700;color:#1A5276">${total}</div><div style="font-size:11px;color:#888">Total</div></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px"><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">⏱ ${_qTotalTime}</div><div style="font-size:11px;color:#888;margin-top:2px">Total Time</div></div><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">~${_qAvg}</div><div style="font-size:11px;color:#888;margin-top:2px">Avg per Question</div></div></div>
    <button onclick="STATE._quizReviewMode=true;render()" style="width:100%;padding:12px;border-radius:10px;border:1px solid #1A527640;background:#EBF5FB;color:#154360;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;margin-bottom:12px">📋 Review All Questions</button>
    <div style="display:flex;gap:10px;margin-top:4px"><button onclick="STATE.tab='quiz-mode-select';STATE._quizReviewMode=false;render()" style="flex:1;padding:13px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;cursor:pointer;font-size:14px;font-weight:500;font-family:inherit">Try Again</button><button onclick="navTo('study');STATE._quizReviewMode=false;" style="flex:2;padding:13px;border-radius:10px;border:none;background:#1A5276;color:#fff;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit">Back to Study</button></div>
    <div style="height:20px"></div>
  </div>`;}

function renderQuizMode(){
  const qm=STATE.quizMode;if(!qm||!qm.active)return renderQuizModeSelect();
  if(qm.done){
    const right=qm.answers.filter(a=>a.correct).length;const total=qm.questions.length;const pct=Math.round(right/total*100);const col=pct>=70?'#1E8449':pct>=50?'#EF9F27':'#E24B4A';
    const questionsWithTime=qm.questions.map((q,i)=>({...q,_timeTaken:(qm.questionTimes||[])[i]||null}));
    if(STATE._mcqReviewMode){
      return`<div class="bh"><button class="bh-back" onclick="STATE._mcqReviewMode=false;render()">‹</button><div style="font-size:14px;font-weight:500">Back to Summary</div></div>
      <div style="display:flex;flex-direction:column;flex:1;overflow:hidden">${renderQuestionReview(questionsWithTime,qm.answers,'MCQ Practice')}</div>`;
    }
    const _qmTotalMs=qm.quizStartTime?(Date.now()-qm.quizStartTime):((qm.questionTimes||[]).reduce((a,b)=>a+(b||0),0));const _qmTotalTime=fmtTime(_qmTotalMs);const _qmAvg=total>0?fmtTime(Math.round(_qmTotalMs/total)):'-';
    return`<div class="sh"><h2>Practice Complete!</h2><p>${right}/${total} correct · ${pct}%</p></div><div class="scroll-area pad" style="padding-top:20px"><div style="text-align:center;margin-bottom:20px"><div style="font-size:52px;font-weight:800;color:${col}">${pct}%</div><div style="font-size:15px;font-weight:500;color:${col};margin-top:4px">${pct>=70?'Excellent! 🎉':pct>=50?'Keep going! 📈':'More practice needed 📚'}</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px"><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">⏱ ${_qmTotalTime}</div><div style="font-size:11px;color:#888;margin-top:2px">Total Time</div></div><div style="background:#f5f5f0;border-radius:10px;padding:12px;text-align:center"><div style="font-size:16px;font-weight:700;color:#555">~${_qmAvg}</div><div style="font-size:11px;color:#888;margin-top:2px">Avg per Question</div></div></div>
    <button onclick="STATE._mcqReviewMode=true;render()" style="width:100%;padding:12px;border-radius:10px;border:1px solid #1A527640;background:#EBF5FB;color:#154360;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;margin-bottom:12px">📋 Review All Questions</button>
    <div style="display:flex;gap:10px"><button onclick="STATE.quizMode={active:false};STATE._mcqReviewMode=false;navTo('quiz-mode-select')" style="flex:1;padding:13px;border-radius:10px;border:.5px solid #d0d0d8;background:#fff;cursor:pointer;font-size:14px;font-weight:500;font-family:inherit">Try Again</button><button onclick="navTo('study');STATE._mcqReviewMode=false;" style="flex:2;padding:13px;border-radius:10px;border:none;background:#1A5276;color:#fff;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit">Back to Study</button></div><div style="height:20px"></div></div>`;
  }
  const q=qm.questions[qm.idx];const sel=qm.selected;const barW=Math.round(qm.idx/qm.questions.length*100);
  const opts=q.o.map((opt,i)=>{
    let bg='#f5f5f0',border='.5px solid #e0e0d8',textC='#1a1a1a',circBg='#e5e5e0',circC='#666',circBorder='.5px solid #bbb',circTxt=String.fromCharCode(65+i);
    if(sel!==null){if(i===q.a){bg='#D5F5E3';border='1px solid #1E8449';textC='#186A3B';circBg='#1E8449';circC='#fff';circBorder='none';circTxt='✓';}else if(i===sel){bg='#FCEBEB';border='1px solid #E24B4A';textC='#791F1F';circBg='#E24B4A';circC='#fff';circBorder='none';circTxt='✕';}}
    return`<div class="quiz-opt" style="background:${bg};border:${border}" onclick="selectAnswer(${i})"><div class="quiz-opt-circle" style="background:${circBg};color:${circC};border:${circBorder}">${circTxt}</div><div class="quiz-opt-text" style="color:${textC}">${esc(opt)}</div></div>`;}).join('');
  const explanation=sel!==null?`<div style="background:${sel===q.a?'#D5F5E3':'#FCEBEB'};border:1px solid ${sel===q.a?'#1E8449':'#E24B4A'};border-radius:10px;padding:12px 14px;margin-top:12px"><div style="font-size:11px;font-weight:600;color:${sel===q.a?'#186A3B':'#A32D2D'};letter-spacing:.5px;margin-bottom:6px">${sel===q.a?'✅ CORRECT':'❌ INCORRECT — '+q.o[q.a]}</div><div style="font-size:13px;color:#444;line-height:1.6">${explanationBody(q,sel)}</div></div>`:'';
  return`<div class="bh"><button class="bh-back" onclick="STATE.quizMode={active:false};navTo('quiz-mode-select')">‹</button>
    <div style="flex:1;min-width:0"><div style="font-size:11px;color:#888">Question ${qm.idx+1} of ${qm.questions.length}</div>
    <div style="height:4px;background:#f0f0eb;border-radius:2px;margin-top:4px;overflow:hidden"><div style="height:100%;width:${barW}%;background:#1A5276;border-radius:2px;transition:width .3s"></div></div></div>
    <div>${timerBadgeHTML(qm.qTimerStart&&qm.selected===null?Date.now()-qm.qTimerStart:qm.qTimerElapsed||0,sel!==null)}</div>
  </div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${dataTableHTML(q)}<div style="font-size:15px;color:#1a1a1a;line-height:1.6;margin-bottom:16px;font-weight:500;white-space:pre-wrap">${esc(q.q)}</div>
    ${opts}${explanation}
    ${sel!==null?`<button onclick="nextQuizModeQuestion()" class="btn" style="margin-top:14px;background:#1A5276">${qm.idx+1<qm.questions.length?'Next Question →':'See Results →'}</button>`:''}
    <div style="height:20px"></div>
  </div>`;}

// BATCH 2026-09-23-02 (#12): groups hoisted to module scope so the screen and
// the printable sheet share one source of truth.
const FORMULA_GROUPS=[
    {title:'📊 Section A — Accounting Cycle',items:[
      {l:'Accounting Equation',f:'Assets = Liabilities + Equity'},
      {l:'Net Income',f:'Revenues − Expenses = Net Income'},
      {l:'Gross Profit',f:'Gross Profit = Sales Revenue − Cost of Goods Sold'},
      {l:'Simple Interest (Daily)',f:'Interest = Principal × Annual Rate ÷ 365 × Days'},
      {l:'Subsidiary Ledger Relationship',f:'Sum of Subsidiary Ledger Balances = Control Account Balance'},
      {l:'Bank Reconciliation Balance',f:'Bank Balance + Deposits in Transit − Outstanding Checks = Adjusted Balance'},
      {l:'Interest on Notes',f:'Interest = Principal × Rate × Time (days/365)'},
      {l:'Bad Debt % of Sales',f:'Bad Debt Expense = Net Credit Sales × Uncollectible %'},
      {l:'Aging Method Allowance',f:'Required Allowance = Total from Aging Schedule'},
      {l:'Comprehensive Income',f:'Net Income + Other Comprehensive Income'},
      {l:'Net Working Capital',f:'Net Working Capital = Current Assets − Current Liabilities'},
      {l:'Operating Cycle',f:"Days' Sales in Receivables + Days' Sales in Inventory"},
      {l:'Cash Conversion Cycle',f:"Operating Cycle − Days' Purchases in Accounts Payable"},
      {l:'Cost of Not Taking a Discount',f:'[365 ÷ (Total Period − Discount Period)] × [Discount% ÷ (100% − Discount%)]'},
      {l:'Cash Collected from Customers',f:'Sales Revenue + Beginning AR − Ending AR = Cash Collected'},
    ]},
    {title:'📊 Section A — Financial Statements',items:[
      {l:'Multi-Step Income Statement',f:'Net Sales − COGS = Gross Profit\n− SG&A Expenses = Operating Income\n+/− Non-operating items = Income Before Tax\n− Income Tax Expense = Net Income'},
      {l:'Indirect Method (Statement of Cash Flows)',f:'Net Income\n+ Depreciation & Amortization (add back)\n+/− Gains/Losses on asset sales\n+/− Changes in working capital accounts\n= Net Cash from Operating Activities',n:'Add back non-cash expenses; subtract increases in AR/Inventory, add increases in AP.'},
    ]},
    {title:'📊 Section A — Inventory Planning',items:[
      {l:'Economic Order Quantity (EOQ)',f:'√(2 × Annual Demand × Cost per Order ÷ Annual Carrying Cost per Unit)',n:'At the EOQ, annual ordering cost = annual carrying cost.'},
      {l:'Reorder Point',f:'Reorder Point = (Average Daily Usage × Average Lead Time) + Safety Stock'},
      {l:'Average Inventory',f:'Average Inventory = (Order Quantity ÷ 2) + Safety Stock'},
    ]},
    {title:'📋 Section B — Inventory & Assets',items:[
      {l:'COGS (Periodic)',f:'COGS = Beginning Inventory + Purchases − Ending Inventory'},
      {l:'Weighted Average Cost',f:'Avg Cost per Unit = (Beg. Inv. Cost + Purchases Cost) ÷ (Beg. Units + Purchased Units)'},
      {l:'Straight-Line Depreciation',f:'Annual Dep = (Cost − Salvage Value) ÷ Useful Life (years)'},
      {l:'Double Declining Balance (DDB)',f:'DDB Dep = (2 × Straight-Line Rate) × Beginning-of-Year Net Book Value'},
      {l:'Units of Production',f:'Dep per Unit = (Cost − Salvage) ÷ Total Expected Units'},
      {l:'Gain/Loss on Disposal',f:'Gain or Loss = Proceeds − Book Value (Cost − Accum. Dep.)'},
      {l:'Issuing Stock Above Par',f:'Cash received = (Par Value × Shares) + Excess to APIC'},
    ]},
    {title:'📋 Section B — Financial Statement Analysis',items:[
      {l:'Common-Size (Vertical) %',f:'Line Item ÷ Base Amount × 100',n:'Base = net sales (income statement) or total assets (balance sheet).'},
      {l:'Horizontal (Trend) % Change',f:'(Current Year − Base Year) ÷ Base Year × 100'},
    ]},
    {title:'📋 Section B — Liquidity Ratios',items:[
      {l:'Current Ratio',f:'Current Assets ÷ Current Liabilities  [target ≥ 2:1]'},
      {l:'Quick (Acid-Test) Ratio',f:'(Cash + Marketable Securities + Net Receivables) ÷ Current Liabilities  [target ≥ 1:1]'},
      {l:'Cash Ratio',f:'(Cash + Marketable Securities) ÷ Current Liabilities'},
      {l:'Working Capital',f:'Current Assets − Current Liabilities'},
      {l:'Cash Flow Ratio',f:'Operating Cash Flow ÷ Period-End Current Liabilities'},
      {l:'Net Working Capital Ratio',f:'(Current Assets − Current Liabilities) ÷ Total Assets'},
    ]},
    {title:'📋 Section B — Solvency Ratios',items:[
      {l:'Debt-to-Equity',f:'Total Liabilities ÷ Total Equity'},
      {l:'Long-Term Debt to Equity',f:'(Total Debt − Current Liabilities) ÷ Total Equity'},
      {l:'Debt to Total Assets',f:'Total Liabilities ÷ Total Assets'},
      {l:'Interest Coverage (Times Interest Earned)',f:'EBIT ÷ Interest Expense  [above 3.0 = excellent]'},
      {l:'Fixed-Charge Coverage',f:'(EBIT + Fixed Charges) ÷ (Interest Expense + Fixed Charges)',n:'Fixed charges beyond interest, e.g. lease payments. Stricter than interest coverage.'},
      {l:'Financial Leverage Ratio (Equity Multiplier)',f:'Total Assets ÷ Total Equity'},
      {l:'Degree of Financial Leverage (DFL)',f:'EBIT ÷ (EBIT − Interest Expense)',n:'= % change in net income ÷ % change in EBIT'},
    ]},
    {title:'📋 Section B — Profitability Ratios',items:[
      {l:'Gross Profit Margin',f:'Gross Profit ÷ Net Sales'},
      {l:'Net Profit Margin',f:'Net Income ÷ Net Sales'},
      {l:'Return on Assets (ROA)',f:'Net Income ÷ Average Total Assets'},
      {l:'Return on Equity (ROE)',f:'Net Income ÷ Average Stockholders\' Equity'},
      {l:'Earnings Per Share (EPS)',f:'(Net Income − Preferred Dividends) ÷ Weighted Avg Common Shares'},
      {l:'Operating Profit Margin',f:'Operating Income ÷ Net Sales'},
      {l:'Return on Common Equity',f:'(Net Income − Preferred Dividends) ÷ Average Common Equity'},
      {l:'Price-Earnings (P/E) Ratio',f:'Market Price per Share ÷ Earnings per Share'},
      {l:'Dividend Payout Ratio',f:'Dividends per Common Share ÷ Earnings per Share'},
      {l:'Dividend Yield',f:'Dividends per Share ÷ Market Price per Share'},
    ]},
    {title:'📋 Section B — Efficiency Ratios',items:[
      {l:'Receivables Turnover',f:'Net Annual Credit Sales ÷ Average Gross Accounts Receivable'},
      {l:"Days' Sales in Receivables (DSO)",f:'365 ÷ Receivables Turnover'},
      {l:'Inventory Turnover',f:'Annual COGS ÷ Average Inventory'},
      {l:"Days' Inventory",f:'365 ÷ Inventory Turnover'},
      {l:'Asset Turnover',f:'Net Sales ÷ Average Total Assets'},
      {l:'Payables Turnover',f:'Annual Credit Purchases ÷ Average Accounts Payable'},
      {l:"Days' Payables",f:'365 ÷ Payables Turnover'},
      {l:'Fixed Asset Turnover',f:'Net Sales ÷ Average Net PP&E'},
      {l:'Credit Purchases',f:'COGS + Ending Inventory − Beginning Inventory',n:'When all purchases are on credit.'},
    ]},
    {title:'📈 Section C — Planning & Budgeting',items:[
      {l:'Production Budget',f:'Units to Produce = Budgeted Sales + Desired Ending FG Inventory − Beginning FG Inventory'},
      {l:'Direct Materials Purchases',f:'Materials to Purchase = Production Needs + Desired Ending Materials − Beginning Materials'},
      {l:'Flexible Budget',f:'(Budgeted Variable Cost per Unit × Actual Units) + Budgeted Fixed Costs'},
      {l:'Cash Collections',f:'Beginning AR + Credit Sales − Ending AR = Cash Collections'},
      {l:'Purchases Budget',f:'COGS + Desired Ending Inventory − Beginning Inventory = Purchases'},
      {l:'Budgeted Cash Payments',f:'Purchases + Beginning AP − Ending AP = Cash Payments'},
    ]},
    {title:'🏭 Section D — Manufacturing Cost Buildup',items:[
      {l:'Total Manufacturing Cost',f:'DM Cost + DL Cost + OH Cost'},
      {l:'Direct Materials Cost',f:'DM Quantity Used × DM Cost per Unit'},
      {l:'Direct Labor Cost',f:'DL Quantity (Hours) Used × DL Cost per Hour'},
      {l:'Overhead Cost',f:'Variable OH Applied + Fixed OH Applied'},
      {l:'Applied Variable Overhead',f:'Standard VOH Rate × Standard Hours Allowed for Actual Output'},
      {l:'Applied Fixed Overhead',f:'Predetermined FOH Rate × Standard Hours Allowed for Actual Output'},
      {l:'Cost of Goods Manufactured (COGM)',f:'DM Used + DL Used + OH Applied = Total Manufacturing Costs\n+ Beginning WIP − Ending WIP = COGM'},
      {l:'Cost of Goods Sold (Manufacturing)',f:'Beginning Finished Goods + COGM − Ending Finished Goods = COGS'},
    ]},
    {title:'📉 Section D — Cost Behavior',items:[
      {l:'Total Variable Cost',f:'Variable Cost per Unit × Number of Units Produced'},
      {l:'Fixed Cost per Unit',f:'Total Fixed Cost ÷ Number of Units Produced',n:'Total fixed cost stays constant; per-unit fixed cost changes with volume.'},
      {l:'Mixed Cost Structure',f:'Total Mixed Cost = Fixed Component + (Variable Rate × Activity Level)'},
    ]},
    {title:'🧾 Section D — Costing Systems',items:[
      {l:'Absorption Costing Income Statement',f:'Sales − COGS (incl. Fixed MOH) = Gross Profit\n− Operating Expenses = Operating Income'},
      {l:'Variable Costing Income Statement',f:'Sales − Variable Costs = Contribution Margin\n− Fixed Costs = Operating Income'},
    ]},
    {title:'💰 Section D — Budget Variances',items:[
      {l:'Flexible Budget Variance',f:'Actual Results − Flexible Budget Amount'},
      {l:'Sales Volume Variance',f:'Flexible Budget Amount − Static Budget Amount'},
      {l:'Total Static Budget Variance',f:'Flexible Budget Variance + Sales Volume Variance',n:'Equals Actual Results − Static Budget Amount directly.'},
    ]},
    {title:'💰 Section D — Materials & Labor Variances',items:[
      {l:'DM Price Variance',f:'(AP − SP) × AQ',n:'AP=Actual Price, SP=Standard Price, AQ=Actual Qty. Positive = unfavorable.'},
      {l:'DM Quantity Variance',f:'(AQ − SQ) × SP',n:'SQ = Standard Qty allowed for ACTUAL output. Positive = unfavorable.'},
      {l:'Total Materials Variance',f:'(AP × AQ) − (SP × SQ)'},
      {l:'DL Rate Variance',f:'(AR − SR) × AH',n:'AR=Actual Rate, SR=Standard Rate, AH=Actual Hours.'},
      {l:'DL Efficiency Variance',f:'(AH − SH) × SR',n:'SH = Standard Hours allowed for actual output.'},
      {l:'Total Labor Variance',f:'(AR × AH) − (SR × SH)'},
    ]},
    {title:'💰 Section D — Overhead Variances',items:[
      {l:'Predetermined Overhead Rate',f:'Estimated Total Overhead ÷ Estimated Total Allocation Base'},
      {l:'Applied Overhead',f:'Predetermined Rate × Actual (or Standard) Activity Base'},
      {l:'VOH Spending Variance',f:'(Actual VOH Rate − Standard VOH Rate) × Actual Hours'},
      {l:'VOH Efficiency Variance',f:'(Actual Hours − Standard Hours Allowed) × Standard VOH Rate'},
      {l:'Total Variable OH Variance',f:'Actual Variable OH − Variable OH Applied'},
      {l:'FOH Spending Variance',f:'Actual Fixed OH − Budgeted Fixed OH'},
      {l:'FOH Volume Variance',f:'Budgeted Fixed OH − Applied Fixed OH',n:'Also called the production-volume variance.'},
      {l:'Total Fixed OH Variance',f:'Actual Fixed OH − Fixed OH Applied'},
    ]},
    {title:'💰 Section D — Performance & CVP',items:[
      {l:'Unit Contribution Margin',f:'Selling Price per Unit − Variable Cost per Unit'},
      {l:'Total Contribution Margin',f:'Unit Contribution Margin × Units Sold  (or Total Revenue − Total Variable Costs)'},
      {l:'Contribution Margin Ratio',f:'Unit Contribution Margin ÷ Selling Price per Unit'},
      {l:'CVP Income Statement',f:'Sales Revenue − Variable Costs = Contribution Margin\n− Fixed Costs = Operating Income'},
      {l:'Breakeven Volume (Units)',f:'Fixed Costs ÷ Unit Contribution Margin'},
      {l:'Breakeven in Revenue',f:'Fixed Costs ÷ Contribution Margin Ratio'},
      {l:'Margin of Safety (Units)',f:'Actual (or Budgeted) Unit Sales − Breakeven Unit Sales'},
      {l:'Margin of Safety ($)',f:'Actual (or Budgeted) Sales Revenue − Breakeven Sales Revenue'},
      {l:'Margin of Safety Ratio',f:'Margin of Safety ($) ÷ Actual (or Budgeted) Sales Revenue'},
      {l:'Target-Profit Volume (Units)',f:'(Fixed Costs + Target Profit) ÷ Unit Contribution Margin'},
      {l:'Revenue for Target Profit',f:'(Fixed Costs + Target Operating Income) ÷ Contribution Margin Ratio'},
      {l:'Pre-Tax Target Income',f:'After-Tax Target Income ÷ (1 − Tax Rate)',n:'Use when the target profit is stated on an after-tax basis.'},
      {l:'Return on Investment (ROI)',f:'Operating Income ÷ Investment (Operating Assets)'},
      {l:'Residual Income (RI)',f:'Operating Income − (Required Rate of Return × Investment)'},
    ]},
  ];
// Printable formula sheet — same offline window.print() approach as the unit
// PDFs. Two-column, compact layout so the full bank fits on a few pages.
function printFormulaSheet(){
  let area=document.getElementById('print-lesson-area');
  if(!area){area=document.createElement('div');area.id='print-lesson-area';document.body.appendChild(area);}
  const body=FORMULA_GROUPS.map(g=>`<div class="pfs-group"><div class="pfs-title">${esc(g.title)}</div>${g.items.map(f=>`<div class="pfs-item"><div class="pfs-l">${esc(f.l)}</div><div class="pfs-f">${esc(f.f)}</div>${f.n?`<div class="pfs-n">${esc(f.n)}</div>`:''}</div>`).join('')}</div>`).join('');
  area.innerHTML=`<div class="print-hdr"><div class="print-hdr-sec">FMAA Prep by Gawad</div><h1 class="print-hdr-title">FMAA Formula Sheet</h1></div><div class="pfs-cols">${body}</div><div class="print-ftr">FMAA Prep by Gawad · Formula Sheet</div>`;
  const prevTitle=document.title;document.title='FMAA - Formula Sheet';
  setTimeout(()=>{window.print();setTimeout(()=>{document.title=prevTitle;},500);},50);
}
function renderFormulaBank(){
  const groups=FORMULA_GROUPS;
  return`${renderSubNav(SUB_REFERENCE,'formula-bank')}<div class="sh" style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px"><div><h2>Formula Bank</h2><p>All FMAA formulas in one place</p></div><button onclick="printFormulaSheet()" style="flex-shrink:0;padding:8px 12px;border-radius:9px;border:.5px solid #1A527640;background:#fff;color:#1A5276;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit">⬇️ Print / PDF</button></div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${groups.map(g=>`<div style="margin-bottom:18px"><div style="font-size:12px;font-weight:600;color:#888;letter-spacing:.5px;margin-bottom:8px">${g.title}</div>${g.items.map(f=>`<div class="formula-bank-item"><div class="formula-bank-label">${esc(f.l)}</div><div class="formula-bank-formula">${esc(f.f)}</div>${f.n?`<div class="formula-bank-note">${esc(f.n)}</div>`:''}</div>`).join('')}</div>`).join('')}
    <div style="height:20px"></div>
  </div>`;}

function renderSearch(){
  const q=STATE.searchQ;
  return`<div class="sh"><h2>Search</h2><p>Find any lesson quickly</p></div>
  <div style="padding:10px 16px;border-bottom:.5px solid #e0e0d8;flex-shrink:0"><input id="search-input" dir="ltr" type="text" placeholder="Search lessons..." value="${esc(q)}" oninput="STATE.searchQ=this.value;updateSearchResults()" style="width:100%;padding:10px 14px;border-radius:10px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;direction:ltr;text-align:left;unicode-bidi:plaintext"></div>
  <div class="scroll-area pad" id="search-results" style="padding-top:14px">${searchResultsHTML(q)}</div>`;}
function searchResultsHTML(q){
  const ql=q.toLowerCase();
  function blockText(blocks){if(!blocks||!blocks.length)return'';return blocks.map(b=>{if(!b)return'';if(typeof b.v==='string')return b.v;if(Array.isArray(b.v))return b.v.join(' ');if(b.h)return b.h;if(b.r)return b.r.flat().join(' ');return'';}).join(' ');}
  const results=q.length>=2?S.flatMap(sec=>sec.lessons.filter(l=>{const inTitle=l.title.toLowerCase().includes(ql);const inSecTitle=sec.title.toLowerCase().includes(ql);const inBlocks=l.blocks&&l.blocks.length>0&&blockText(l.blocks).toLowerCase().includes(ql);return inTitle||inSecTitle||inBlocks;}).map(l=>({...l,sec}))):[];
  return `${q.length<2?`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:40px;margin-bottom:12px">🔍</div><div>Type at least 2 characters</div></div>`
    :results.length===0?`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:40px;margin-bottom:12px">😕</div><div>No results for "${esc(q)}"</div><div style="font-size:12px;margin-top:8px;color:#bbb">Try opening sections first to load their content, then search again.</div></div>`
    :results.map(l=>{const done=lessonDone(l.id);return`<div class="card" style="cursor:pointer;border-color:${done?l.sec.text+'30':'#e0e0d8'}" onclick="STATE.tab='study';studyGo(${l.sec.id},'${l.id}')"><div class="row"><div class="sect-icon" style="background:${l.sec.bg}">${l.sec.emoji}</div><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:500">${esc(l.title)}</div><div style="font-size:11px;color:#888;margin-top:2px">${esc(l.sec.title)} · ${l.dur}${done?' · ✅':''}</div></div><span style="color:#bbb;font-size:18px">›</span></div></div>`;}).join('')}
    <div style="height:20px"></div>`;}
function updateSearchResults(){const c=document.getElementById('search-results');if(c)c.innerHTML=searchResultsHTML(STATE.searchQ);}

function toggleTrackerSect(id){const i=STATE.trackerOpenSects.indexOf(id);if(i>=0)STATE.trackerOpenSects.splice(i,1);else STATE.trackerOpenSects.push(id);render();}
function renderTracker(){
  const tracker=loadTracker();
  let totGood=0,totBad=0;
  S.forEach(sec=>sec.lessons.forEach(l=>{if(tracker[l.id]==='good')totGood++;else if(tracker[l.id]==='bad')totBad++;}));
  const totUntracked=TOTAL_LESSONS-totGood-totBad;
  const stat=(val,label,col,bg)=>`<div style="flex:1;background:${bg};border-radius:12px;padding:14px 10px;text-align:center"><div style="font-size:24px;font-weight:800;color:${col}">${val}</div><div style="font-size:11px;color:${col};margin-top:3px;font-weight:500">${label}</div></div>`;
  return`${renderSubNav(SUB_PROGRESS,'tracker')}<div class="sh"><h2>Lesson Tracker</h2><p>Mark what you find easy or difficult</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div style="display:flex;gap:8px;margin-bottom:14px">${stat(totGood,'Confident','#186A3B','#D5F5E3')}${stat(totBad,'Needs Work','#A32D2D','#FCEBEB')}${stat(totUntracked,'Untracked','#7E5109','#FAEEDA')}</div>
    <div style="background:#f5f5f0;border-radius:10px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#555;line-height:1.5">\u{1F4A1} Tap a section to expand, then mark each lesson <strong style="color:#1E8449">Good</strong> (confident) or <strong style="color:#E24B4A">Bad</strong> (needs work) to focus your revision.</div>
    ${S.map(sec=>{const gc=sec.lessons.filter(l=>tracker[l.id]==='good').length;const bc=sec.lessons.filter(l=>tracker[l.id]==='bad').length;const open=STATE.trackerOpenSects.includes(sec.id);
    return`<div style="border:.5px solid ${sec.bar}40;border-radius:12px;margin-bottom:10px;overflow:hidden"><div onclick="toggleTrackerSect(${sec.id})" style="display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;background:${sec.bg}"><div class="sect-icon" style="background:#fff">${sec.emoji}</div><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:14px;font-weight:600;color:${sec.strong}">${esc(sec.title)}</div><div style="font-size:11px;color:${sec.strong};opacity:.8;margin-top:2px">\u2705 ${gc} \u00B7 \u26A0\uFE0F ${bc} \u00B7 ${sec.lessons.length} units</div></div><div style="font-size:13px;color:${sec.strong};transform:rotate(${open?'90':'0'}deg);transition:transform .15s">\u25B6</div></div>${open?`<div style="padding:4px 14px 8px;background:#fff">${sec.lessons.map((l,i)=>{const status=tracker[l.id];const done=lessonDone(l.id);return`<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:${i<sec.lessons.length-1?'.5px solid #f0f0eb':'none'}"><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:13px;color:${done?sec.strong:'#555'}">${i+1}. ${esc(l.title)}</div></div><div style="display:flex;gap:4px;flex-shrink:0"><button onclick="setTrackerValue('${l.id}','good')" style="padding:4px 10px;border-radius:6px;border:.5px solid ${status==='good'?'#1E8449':'#d0d0d0'};background:${status==='good'?'#D5F5E3':'#f5f5f0'};color:${status==='good'?'#186A3B':'#888'};font-size:11px;font-weight:500;cursor:pointer;font-family:inherit">Good</button><button onclick="setTrackerValue('${l.id}','bad')" style="padding:4px 10px;border-radius:6px;border:.5px solid ${status==='bad'?'#E24B4A':'#d0d0d0'};background:${status==='bad'?'#FCEBEB':'#f5f5f0'};color:${status==='bad'?'#A32D2D':'#888'};font-size:11px;font-weight:500;cursor:pointer;font-family:inherit">Bad</button></div></div>`;}).join('')}</div>`:''}</div>`;}).join('')}
    <div style="height:20px"></div>
  </div>`;}
function loadLeaderboard(){
  if(STATE.leaderboardLoaded||STATE._lbLoading)return;
  STATE._lbLoading=true;
  syncLeaderboard().then(()=>{
    if(!db){STATE.leaderboardLoaded=true;STATE._lbLoading=false;render();return;}
    db.collection('fmaa-leaderboard').orderBy('lessons','desc').limit(50).get().then(snap=>{
      STATE.leaderboardData=snap.docs.map(d=>({uid:d.id,...d.data()}));
      STATE.leaderboardLoaded=true;STATE._lbLoading=false;render();
    }).catch(()=>{STATE.leaderboardLoaded=true;STATE._lbLoading=false;render();});
  }).catch(()=>{STATE._lbLoading=false;});
}
function renderLeaderboard(){
  const lb=(STATE.leaderboardData||[]).filter(e=>e.uid!==INSTRUCTOR_UID);const myUid=STATE.user?.uid;const myRank=lb.findIndex(e=>e.uid===myUid)+1;
  if(!STATE.leaderboardLoaded){
    return`${renderSubNav(SUB_PROGRESS,'leaderboard')}<div class="sh"><h2>Leaderboard</h2><p>Top FMAA students</p></div><div class="scroll-area" style="display:flex;align-items:center;justify-content:center;height:60%"><div style="text-align:center;color:#aaa"><div style="font-size:36px;margin-bottom:10px">⏳</div><div>Loading...</div></div></div>`;
  }
  return`${renderSubNav(SUB_PROGRESS,'leaderboard')}<div class="sh"><h2>Leaderboard</h2><p>Top ${lb.length} FMAA students</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${myRank>0?`<div style="background:#FAEEDA;border:1px solid #EF9F2730;border-radius:10px;padding:10px 14px;margin-bottom:14px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">🎯</span><div><div style="font-size:13px;font-weight:500;color:#854F0B">Your Rank: #${myRank}</div><div style="font-size:11px;color:#BA7517">${lb.find(e=>e.uid===myUid)?.lessons||0} lessons · ${getAcc()}% accuracy</div></div></div>`:''}
    <!-- BATCH 2026-08-25-01: Most Active This Week callout -->
    ${(()=>{const withTime=lb.filter(e=>(e.weekMinutes||0)>0).sort((a,b)=>(b.weekMinutes||0)-(a.weekMinutes||0));if(!withTime.length)return'';const top=withTime[0];const isMe=top.uid===myUid;return`<div style="background:#EBF5FB;border:1px solid #1A527640;border-radius:10px;padding:10px 14px;margin-bottom:14px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">🚀</span><div><div style="font-size:13px;font-weight:500;color:#154360">Most Active This Week: ${esc(top.name||'Student')}${isMe?' (You!)':''}</div><div style="font-size:11px;color:#1A5276">${fmtStudyTime(top.weekMinutes||0)} studied in the last 7 days</div></div></div>`;})()}
    ${lb.map((entry,i)=>{const isMe=entry.uid===myUid;const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':`${i+1}`;return`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:.5px solid #f0f0eb${isMe?';background:#FAEEDA;border-radius:8px;padding:10px;margin:-2px':''}"><div style="font-size:${i<3?'20':'14'}px;font-weight:500;min-width:28px;text-align:center">${medal}</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500${isMe?';color:#854F0B':''}">${esc(entry.name||'Student')}${isMe?' (You)':''}</div><div style="font-size:11px;color:#888">${entry.country||''}</div></div><div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:500;color:#1A5276">${entry.lessons||0} lessons</div><div style="font-size:11px;color:#888">${entry.accuracy||0}% acc.</div></div></div>`;}).join('')}
    <div style="text-align:center;margin-top:14px"><button class="btn btn-outline" onclick="STATE.leaderboardLoaded=false;STATE.leaderboardData=[];render()" style="font-size:12px">🔄 Refresh</button></div>
    <div style="height:20px"></div>
  </div>`;}

function renderCommunity(){
  const SECTS=[['all','All'],['General Accounting & Financial Management','Section A — General Accounting & Financial Management'],['Financial Statement Preparation & Analysis','Section B — Financial Statement Preparation & Analysis'],['Planning & Budgeting','Section C — Planning & Budgeting'],['Cost Management & Performance Metrics','Section D — Cost Management & Performance Metrics'],['Professional Ethics','Section E — Professional Ethics']];
  const filterBtns=SECTS.map(([val,label])=>{const active=STATE.communityFilter===val;return`<button onclick="STATE.communityFilter='${val.replace(/'/g,"\\'")}';render()" style="flex-shrink:0;padding:6px 12px;border-radius:20px;font-size:12px;cursor:pointer;font-family:inherit;white-space:nowrap;font-weight:${active?'500':'400'};background:${active?'#1A5276':'#f5f5f0'};color:${active?'#fff':'#555'};border:${active?'1px solid #1A5276':'.5px solid #d0d0d0'}">${label}</button>`;}).join('');
  const questions=STATE.communityFilter==='all'?STATE.communityQuestions:STATE.communityQuestions.filter(q=>q.section===STATE.communityFilter);
  const qCards=questions.length===0?`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:40px;margin-bottom:12px">💬</div><div style="font-size:15px;font-weight:500;margin-bottom:6px">No questions yet</div><div style="font-size:13px">Be the first to ask!</div></div>`
    :questions.map(q=>{const upvoted=(q.upvotes||[]).includes(STATE.user?.uid);const isOwner=STATE.user?.uid===q.authorId;
    return`<div onclick="openQuestionById('${q.id}')" class="card" style="cursor:pointer;margin-bottom:10px"><div style="display:flex;align-items:flex-start;gap:10px"><div style="width:36px;height:36px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;font-size:14px;color:#1A5276">${safePhotoURL(q.authorPhoto)?`<img src="${safePhotoURL(q.authorPhoto)}" style="width:100%;height:100%;object-fit:cover">`:q.authorName?.charAt(0)||'?'}</div><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:500;color:#1a1a1a;line-height:1.4;margin-bottom:4px">${esc(q.title)}</div><div style="font-size:12px;color:#888;margin-bottom:8px">${esc(q.authorName)} · ${timeAgo(q.createdAt)}</div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:11px;padding:2px 8px;border-radius:10px;background:#D6EAF8;color:#1A5276;font-weight:500">${esc(q.section||'General')}</span><span style="font-size:12px;color:#888">💬 ${q.replyCount||0}</span><span onclick="upvoteQuestion('${q.id}',event)" style="font-size:12px;color:${upvoted?'#1A5276':'#888'};cursor:pointer;font-weight:${upvoted?'500':'400'}">⬆️ ${(q.upvotes||[]).length}</span>${(isOwner||isInstructor())?`<span onclick="deleteQuestion('${q.id}',event)" style="font-size:12px;color:#E24B4A;cursor:pointer;margin-left:auto">🗑️</span>`:''}</div></div></div></div>`;}).join('');
  const askForm=STATE.showAskForm
    ?`<div class="card" style="margin-bottom:14px;border-color:#1A5276;border-width:1px"><div style="font-size:14px;font-weight:500;color:#154360;margin-bottom:12px">✏️ Ask a Question</div><div style="margin-bottom:10px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Title *</label><input id="q-title" type="text" value="${esc(STATE.draftTitle)}" oninput="STATE.draftTitle=this.value" placeholder="e.g. How do I calculate the allowance?" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a"></div><div style="margin-bottom:10px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Description *</label><textarea id="q-body" rows="3" oninput="STATE.draftBody=this.value" placeholder="Explain your question..." style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a;resize:none;line-height:1.5">${esc(STATE.draftBody)}</textarea></div><div style="margin-bottom:12px"><label style="font-size:12px;color:#888;display:block;margin-bottom:5px">Section</label><select id="q-section" onchange="STATE.draftSection=this.value" style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fafaf8;color:#1a1a1a"><option value="General">General</option><option value="General Accounting &amp; Financial Management">Section A</option><option value="Financial Statement Preparation &amp; Analysis">Section B</option><option value="Planning &amp; Budgeting">Section C</option><option value="Cost Management &amp; Performance Metrics">Section D</option><option value="Professional Ethics">Section E</option></select></div><div style="display:flex;gap:8px"><button onclick="STATE.showAskForm=false;render()" class="btn btn-outline" style="flex:1;padding:11px">Cancel</button><button id="post-q-btn" onclick="postQuestion()" class="btn" style="flex:2;padding:11px;background:#1A5276;color:#fff">Post Question</button></div></div>`
    :`<button onclick="STATE.showAskForm=true;render()" class="btn" style="background:#1A5276;color:#fff;margin-bottom:14px">✏️ Ask a Question</button>`;
  return`<div class="sh"><h2>Community Q&A</h2><p>Ask questions · Help each other · Learn together</p></div>
  <div style="padding:10px 16px;border-bottom:.5px solid #e0e0d8;display:flex;flex-wrap:wrap;gap:6px;flex-shrink:0">${filterBtns}</div>
  <div class="scroll-area pad" style="padding-top:14px">
    ${askForm}<div style="font-size:12px;font-weight:500;color:#888;margin-bottom:10px;letter-spacing:.5px">${questions.length} QUESTION${questions.length!==1?'S':''}</div>
    ${STATE.communityLoading&&questions.length===0?`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:28px;margin-bottom:8px">⏳</div><div>Loading...</div></div>`:qCards}
    ${STATE.communityHasMore?`<button onclick="loadMoreQuestions()" style="width:100%;padding:12px;border-radius:10px;border:.5px solid #d0d0d0;background:#fff;font-size:13px;cursor:pointer;font-family:inherit;margin-top:10px">Load More</button>`:''}
    <div style="height:20px"></div>
  </div>`;}

function renderQuestionDetail(){
  const q=STATE.questionDetail;if(!q)return renderCommunity();
  const replies=STATE.questionReplies;const best=replies.find(r=>r.isBestAnswer);const others=replies.filter(r=>!r.isBestAnswer);
  const q_owner=STATE.questionDetail?.authorId;
  const rc=(r)=>{
    const canMarkBest=STATE.user&&(STATE.user.uid===q_owner||isInstructor());
    const upvoted=(r.upvotes||[]).includes(STATE.user?.uid);
    const downvoted=(r.downvotes||[]).includes(STATE.user?.uid);
    return`<div class="card" style="margin-bottom:8px;${r.isBestAnswer?'border-color:#1E8449;border-width:1.5px':''}">
      ${r.isBestAnswer?'<div style="font-size:10px;font-weight:700;color:#186A3B;letter-spacing:.5px;margin-bottom:8px">✅ BEST ANSWER</div>':''}
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <div style="width:32px;height:32px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;font-size:12px;color:#1A5276">${safePhotoURL(r.authorPhoto)?`<img src="${safePhotoURL(r.authorPhoto)}" style="width:100%;height:100%;object-fit:cover">`:r.authorName?.charAt(0)||'?'}</div>
        <div><div style="font-size:13px;font-weight:500">${esc(r.authorName||'Student')}</div><div style="font-size:11px;color:#888">${timeAgo(r.createdAt)}</div></div>
      </div>
      <div style="font-size:14px;color:#333;line-height:1.65;white-space:pre-wrap;margin-bottom:10px">${esc(r.body)}</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:.5px solid #f0f0eb">
        <button onclick="replyVote('${r.id}','up')" style="display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:8px;border:.5px solid ${upvoted?'#1A5276':'#d0d0d0'};background:${upvoted?'#D6EAF8':'#f5f5f0'};color:${upvoted?'#154360':'#555'};font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">👍 ${(r.upvotes||[]).length}</button>
        <button onclick="replyVote('${r.id}','down')" style="display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:8px;border:.5px solid ${downvoted?'#E24B4A':'#d0d0d0'};background:${downvoted?'#FCEBEB':'#f5f5f0'};color:${downvoted?'#A32D2D':'#555'};font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">👎 ${(r.downvotes||[]).length}</button>
        ${canMarkBest?`<button onclick="toggleBestAnswer('${r.id}',${r.isBestAnswer?'true':'false'})" style="margin-left:auto;padding:4px 10px;border-radius:8px;border:.5px solid ${r.isBestAnswer?'#1E8449':'#d0d0d0'};background:${r.isBestAnswer?'#D5F5E3':'#f5f5f0'};color:${r.isBestAnswer?'#186A3B':'#555'};font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">${r.isBestAnswer?'✅ Best Answer':'Mark Best'}</button>`:''}
      </div>
    </div>`;};
  return`<div class="bh"><button class="bh-back" onclick="STATE.tab='community';STATE.questionDetail=null;render()">‹</button><div style="min-width:0"><div style="font-size:11px;color:#1A5276;font-weight:500">${esc(q.section||'General')}</div><div class="ellipsis" style="font-size:14px;font-weight:500">${esc(q.title)}</div></div></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div class="card" style="margin-bottom:16px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:10px"><div style="width:36px;height:36px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#D6EAF8;display:flex;align-items:center;justify-content:center;font-size:14px;color:#1A5276">${safePhotoURL(q.authorPhoto)?`<img src="${safePhotoURL(q.authorPhoto)}" style="width:100%;height:100%;object-fit:cover">`:q.authorName?.charAt(0)||'?'}</div><div><div style="font-size:13px;font-weight:500">${esc(q.authorName||'Student')}</div><div style="font-size:11px;color:#888">${timeAgo(q.createdAt)}</div></div></div><div style="font-size:15px;font-weight:500;line-height:1.5;margin-bottom:8px">${esc(q.title)}</div><div style="font-size:14px;color:#555;line-height:1.65;white-space:pre-wrap">${esc(q.body)}</div></div>
    ${best?rc(best):''}
    ${others.length>0?`<div style="font-size:12px;font-weight:500;color:#888;margin-bottom:8px;letter-spacing:.5px">${others.length} REPL${others.length!==1?'IES':'Y'}</div>${others.map(rc).join('')}`:''}
    ${replies.length===0?`<div style="text-align:center;padding:20px;color:#aaa;font-size:13px">No replies yet — be the first to help!</div>`:''}
    <div style="background:#f8f8f6;border:.5px solid #e0e0d8;border-radius:10px;padding:14px;margin-top:6px"><div style="font-size:13px;font-weight:500;margin-bottom:8px">Write a Reply</div><textarea id="reply-body" rows="3" oninput="STATE.draftReply=this.value" placeholder="Share your answer..." style="width:100%;padding:10px 12px;border-radius:8px;border:.5px solid #d0d0d0;font-size:14px;font-family:inherit;outline:none;background:#fff;color:#1a1a1a;resize:none;line-height:1.5;margin-bottom:10px">${esc(STATE.draftReply)}</textarea><button id="post-reply-btn" onclick="postReply('${q.id}')" class="btn" style="background:#1A5276;color:#fff;padding:11px">Post Reply</button></div>
    <div style="height:20px"></div>
  </div>`;}

// ─── RENDER NOTES ────────────────────────────────────────────────────────
function renderNotes(){
  const notes=buildAllNotes();
  const bySec={};notes.forEach(n=>{const sid=n.sec.id;if(!bySec[sid])bySec[sid]={sec:n.sec,items:[]};bySec[sid].items.push(n);});
  const groups=Object.values(bySec).sort((a,b)=>a.sec.id-b.sec.id);
  const body=notes.length===0
    ?`<div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:36px;margin-bottom:10px">📝</div><div style="font-size:14px">No notes yet.</div><div style="font-size:12px;margin-top:6px;color:#bbb">Open any lesson, scroll down, and write in the Notes box.</div></div>`
    :groups.map(g=>`<div style="margin-bottom:18px"><div class="notes-item-sec" style="color:${g.sec.text}">${g.sec.emoji} ${esc(g.sec.title)}</div>${g.items.map(n=>`<div class="notes-item"><div class="notes-item-title">${esc(n.lessonTitle)}</div><div class="notes-item-body">${esc(n.text)}</div><button onclick="studyGo(${g.sec.id},'${n.lessonId}')" style="margin-top:8px;padding:6px 12px;border-radius:8px;border:.5px solid #1A527640;background:#EBF5FB;color:#154360;font-size:11px;font-weight:500;cursor:pointer;font-family:inherit">Open lesson →</button></div>`).join('')}</div>`).join('');
  return `${renderSubNav(SUB_REFERENCE,'my-notes')}<div class="sh"><h2>My Notes</h2><p>${notes.length} note${notes.length===1?'':'s'} across your lessons</p></div>
  <div class="scroll-area pad" style="padding-top:14px">${body}<div style="height:20px"></div></div>`;
}

// ─── RENDER FLASHCARDS ───────────────────────────────────────────────────
function renderFlashcards(){
  const all=STATE.flashcards||[];
  if(!all.length)return `${renderSubNav(SUB_REFERENCE,'flashcards')}<div class="sh"><h2>Flashcards</h2><p>Loading cards…</p></div><div class="scroll-area" style="display:flex;align-items:center;justify-content:center;height:60%;color:#aaa"><div style="text-align:center"><div style="font-size:32px;margin-bottom:10px">⏳</div><div>Building cards…</div></div></div>`;
  const list=filteredFlashcards();
  const idx=Math.min(STATE.flashcardsIdx,Math.max(0,list.length-1));
  const card=list[idx];
  const rs=new Set(loadFlashReviewSet());
  const filterBtns=[['all','All']].concat(S.map(s=>[String(s.id),s.emoji+' '+String(s.id)])).map(([v,l])=>{const on=STATE.flashcardsFilter===v;return `<button onclick="flashSetFilter('${v}')" style="padding:5px 10px;border-radius:14px;font-size:11px;cursor:pointer;font-family:inherit;border:.5px solid ${on?'#1A5276':'#d0d0d0'};background:${on?'#1A5276':'#f5f5f0'};color:${on?'#fff':'#555'};font-weight:${on?'600':'400'};white-space:nowrap">${l}</button>`;}).join('');
  const modeBtns=[['study','Study'],['review','Review only ('+rs.size+')']].map(([v,l])=>{const on=STATE.flashcardsMode===v;return `<button onclick="flashSetMode('${v}')" style="flex:1;padding:6px 10px;border-radius:8px;font-size:12px;cursor:pointer;font-family:inherit;border:.5px solid ${on?'#7D3C98':'#d0d0d0'};background:${on?'#F4ECF7':'#fff'};color:${on?'#5B2C6F':'#555'};font-weight:${on?'600':'400'}">${l}</button>`;}).join('');
  if(!card)return `${renderSubNav(SUB_REFERENCE,'flashcards')}<div class="sh"><h2>Flashcards</h2><p>${all.length} cards total</p></div><div class="scroll-area pad" style="padding-top:14px"><div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none">${filterBtns}</div><div style="display:flex;gap:6px;margin-bottom:14px">${modeBtns}</div><div style="text-align:center;padding:40px 20px;color:#aaa"><div style="font-size:32px;margin-bottom:10px">✅</div><div style="font-size:14px">${STATE.flashcardsMode==='review'?'No cards marked for review!':'No cards match this filter.'}</div></div></div>`;
  const typeBadge=card.type==='def'?'<span class="flash-type-badge" style="background:#EBF3FA;color:#1A5276">📖 DEFINITION</span>':'<span class="flash-type-badge" style="background:#F4EFFB;color:#5B2C6F">📐 FORMULA</span>';
  const flipped=STATE.flashcardsFlipped;
  const isReview=rs.has(card.id);
  const cardBody=flipped
    ?`${typeBadge}<div class="flash-back">${esc(card.back).replace(/\n/g,'<br>')}</div>`
    :`${typeBadge}<div class="flash-front">${esc(card.front)}</div><div style="margin-top:16px;font-size:11px;color:#aaa">Tap to flip</div>`;
  return `${renderSubNav(SUB_REFERENCE,'flashcards')}<div class="sh"><h2>Flashcards</h2><p>${list.length} card${list.length===1?'':'s'} · card ${idx+1} of ${list.length}</p></div>
  <div class="scroll-area pad" style="padding-top:14px">
    <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none;-webkit-overflow-scrolling:touch">${filterBtns}</div>
    <div style="display:flex;gap:6px;margin-bottom:14px">${modeBtns}</div>
    <div class="flash-card" id="flash-card-swipeable" onclick="flashFlip()" ontouchstart="flashTouchStart(event)" ontouchend="flashTouchEnd(event,'${card.id}')">${cardBody}</div>
    <div style="font-size:10px;color:#aaa;text-align:center;margin-top:6px">← Swipe left: Review · Tap: Flip · Swipe right: Know →</div>
    <div style="font-size:11px;color:#888;text-align:center;margin-top:10px">${esc(card.sec.title)} · ${esc(card.lessonTitle)}${isReview?' · <span style="color:#A32D2D">📌 Marked</span>':''}</div>
    <div style="font-size:10px;color:#aaa;text-align:center;margin-top:4px">💡 Swipe right = Know · Swipe left = Review</div>
    <div class="flash-nav">
      <button class="flash-btn flash-btn-review" onclick="flashMarkReview('${card.id}')">${isReview?'✓ Unmark':'📌 Review'}</button>
      <button class="flash-btn flash-btn-skip" onclick="flashPrev()">‹ Prev</button>
      <button class="flash-btn flash-btn-know" onclick="flashMarkKnow('${card.id}')">Know · Next →</button>
    </div>
    <div style="height:20px"></div>
  </div>`;
}

