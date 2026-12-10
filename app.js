/* Wireframe only. Sample data, saved in this browser. Nothing is sent anywhere. */
const BASE={S101:'Ananya Kapoor',S102:'Rohan Mehta',S103:'Zara Ali',S104:'Dev Nair'},ST={},FEE={admission:10000,tuition:60000},KEY='fee-wireframe-2';
const seed=()=>({pays:[
{id:1,amt:10000,how:'UPI (phone payment)',says:'The note says S101 (Ananya’s ID). We do not know the sender’s contact.',bank:true,state:'paid',alloc:{S101:10000}},
{id:2,amt:20000,how:'Bank transfer',says:'From “R Mehta”. No student ID or reliable phone number.',bank:true,state:'open',why:'The bank has the money, but there is no student ID.',guess:'Maybe Rohan Mehta. Only the name matches.',need:'Ask the payer for the transaction number.',owner:'Operations'},
{id:3,amt:15000,how:'UPI (phone payment)',says:'The note says S103 (Zara’s ID).',bank:true,state:'paid',alloc:{S103:15000}},
{id:4,amt:10000,how:'UPI (phone payment)',says:'Came in again with the same transaction number as Payment 1.',bank:true,state:'ignored'},
{id:5,amt:10000,how:'Cash',says:'A counsellor says they took cash. No proof that it reached the bank.',bank:false,cash:true,state:'open',why:'A counsellor took cash, but there is no proof it reached the bank.',guess:'We do not know. No student was named.',need:'Get the student’s name and proof of the bank deposit.',owner:'Finance'},
{id:6,amt:30000,how:'Bank transfer',says:'The note says “S101 15000 / S104 15000”.',bank:true,split:true,state:'open',why:'One payment is for two students.',guess:'Ananya ₹15,000 and Dev ₹15,000. The note names both.',need:'Staff must confirm how to split the money.',owner:'Operations'},
{id:7,amt:20000,how:'Screenshot',says:'Uploaded for S102 (Rohan). The bank does not have this payment.',bank:false,claim:'S102',state:'open',why:'There is a screenshot, but the bank did not get this money.',guess:'Rohan Mehta. The screenshot names this student.',need:'Find this payment in the bank’s list.',owner:'Operations'},
{id:8,amt:-5000,how:'Money taken back',says:'The bank took back part of Payment 3 (Zara’s).',bank:true,state:'paid',link:3,alloc:{S103:-5000}},
{id:9,amt:25000,how:'Bank transfer',says:'From “Dev Nair”. No student ID or other proof.',bank:true,state:'open',why:'The bank has the money, but there is no student ID.',guess:'Maybe Dev Nair. Only the name matches.',need:'Ask the payer for the transaction number.',owner:'Operations'}],
mis:[],
people:[{n:'Asha',team:'Operations',right:'suggest'},{n:'Ravi',team:'Operations',right:'suggest'},{n:'Neha',team:'Finance',right:'approve'},{n:'Kiran',team:'Finance',right:'approve'},{n:'Sam',team:'Admin',right:'view'}],
changes:[
{t:'Thursday, 10 Dec, 4:00 pm',pay:3,type:'Correction',before:{S103:15000},after:{S102:15000},why:'A caller said it was for Rohan.',proof:'Phone call only',by:'Ravi (Operations)',ok:'Neha (Finance)',res:'Refused',note:'The bank’s note says Zara’s ID'},
{t:'Wednesday, 9 Dec, 10:00 am',pay:8,type:'Bank took money back',before:{S103:15000},after:{S103:10000},why:'Linked to Payment 3.',proof:'Bank record',by:'System',ok:'Not needed',res:'Done'},
{t:'Wednesday, 9 Dec, 10:00 am',pay:3,type:'Allocation',before:{},after:{S103:15000},why:'The note has Zara’s ID.',proof:'Bank record',by:'System',ok:'Not needed',res:'Done'},
{t:'Wednesday, 9 Dec, 10:00 am',pay:1,type:'Allocation',before:{},after:{S101:10000},why:'The note has Ananya’s ID.',proof:'Bank record',by:'System',ok:'Not needed',res:'Done'}],
log:[{who:'System',t:'Wednesday, 9 Dec, 10:00 am',m:'Added nine payments. Accepted 1 and 3. Took off 8. Ignored 4 as a repeat.'}]});
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!db||!db.pays)db=seed();
/* Saved data keeps its progress but gets the newest wording. */
/* Admin can add students. Each staff member has one role, and the role decides what they can do. */
const syncST=()=>{for(const k in ST)delete ST[k];Object.assign(ST,BASE,db.students||{})};syncST();
for(const x of db.people)if(x.team!=='Admin'){x.team=x.right==='approve'?'Finance':x.right==='suggest'?'Operations':x.team;x.right=x.team==='Finance'?'approve':'suggest'}
seed().pays.forEach(s=>{const p=db.pays.find(x=>x.id===s.id);if(p)for(const k of ['why','guess','need'])if(s[k])p[k]=s[k]});
const WED='Wednesday, 9 Dec, 10:00 am',THU='Thursday, 10 Dec, 4:00 pm';
for(const x of [...db.changes,...db.log])x.t={'Sample day':WED,'Sample day, 10 am':WED,'Wednesday, 10 am':WED,'Sample day, 4 pm':THU,'Thursday, 4 pm':THU}[x.t]||x.t;
/* What happened to each payment, with the time. */
const FIRST={1:[[WED,'System: Gave it to Ananya. The note has Ananya’s ID.']],3:[[WED,'System: Gave it to Zara. The note has Zara’s ID.'],['Thursday, 10 Dec, 3:30 pm','Ravi (Operations): Asked to move it to Rohan.'],[THU,'Neha (Finance): Refused. The bank’s note says Zara’s ID.']],4:[[WED,'System: Ignored it. It is Payment 1 again.']],8:[[WED,'System: Linked it to Payment 3 and took ₹5,000 off.']]};
const hist=p=>{const h=p.hist&&p.hist.map(x=>typeof x==='string'?{t:'Time not saved',m:x}:x);if(h&&h[0]&&h[0].t!=='Time not saved')return h;
 const base=[{t:p.id<10?WED:p.at||'Time not saved',m:p.claim&&p.id>9?ST[p.claim]+' told us about this payment.':'Payment was added.'},...(FIRST[p.id]||[]).map(([t,m])=>({t,m}))];return h?base.concat(h.slice(1)):base};
const addHist=(p,m)=>{p.hist=[...hist(p),{t:now(),m}]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const now=()=>{const d=new Date(),f=o=>d.toLocaleString('en-IN',o);return f({weekday:'long'})+', '+f({day:'numeric',month:'short'})+', '+f({hour:'numeric',minute:'2-digit',hour12:true})};
const log=(who,m)=>{db.log.unshift({who,m,t:now()});save()};
const names=a=>a&&Object.keys(a).length?Object.entries(a).map(([k,v])=>esc(ST[k].split(' ')[0])+' '+rs(v)).join('<br>'):'No student';
const rs=n=>(n<0?'-':'')+'₹'+Math.abs(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=d=>esc(new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}));
const $=s=>document.querySelector(s);
const STATE={paid:['Counted as paid','go'],ignored:['Same payment again, ignored',''],open:['Staff must check this','wait'],review:['Waiting for approval','wait'],closed:['Not found in the bank, closed','no']};
const tag=p=>`<span class="tag ${STATE[p.state][1]}">${p.state==='paid'&&p.amt<0?'Taken off the amount paid':STATE[p.state][0]}</span>`;
/* The six steps every payment goes through. stepOf says where a payment is now. */
const STEPS=['Payment comes in','Is it a new payment?','Is the money in the bank?','Do we know the student?','Is it approved, if needed?','Counted as paid'];
const stepOf=p=>p.state==='ignored'?2:p.state==='closed'?3:p.fix||p.state==='review'?5:p.state==='paid'?6:p.bank?4:3;
const mini=p=>{const n=stepOf(p);return `<span class="mini" aria-hidden="true">${STEPS.map((_,i)=>`<i class="${i+1<n?'go':i+1===n?'now':''}"></i>`).join('')}</span><span class="dim">${p.fix?'Correction stuck':p.state==='closed'?'Stopped':'Stuck'} at step ${n} of 6: ${STEPS[n-1]}</span>`};
const paidBy=s=>db.pays.filter(p=>p.state==='paid').reduce((t,p)=>t+(p.alloc[s]||0),0);
const options=sel=>'<option value="">Choose a student</option>'+Object.entries(ST).map(([k,v])=>`<option value="${k}"${k===sel?' selected':''}>${esc(v)} (${k})</option>`).join('');
const reset=()=>{db=seed();save();location.reload()};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){db=JSON.parse(e.newValue);syncST();window.draw&&draw()}});
addEventListener('DOMContentLoaded',()=>{const b=$('#reset');if(b)b.onclick=()=>confirm('Start again with the sample data?')&&reset()});
