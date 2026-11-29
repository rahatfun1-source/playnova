const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const DB={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const hash=s=>{let x=5381;for(const c of s+'pn')x=(x*33^c.charCodeAt(0))>>>0;return x.toString(36)};
const users=()=>DB.get('pn_users')||[],save=u=>DB.set('pn_users',u),me=()=>users().find(u=>u.id===DB.get('pn_session'));
if(!DB.get('pn_users'))save([{id:'d1',name:'রাকিব',phone:'01711111111',email:'',pass:hash('123456'),status:'active',balance:500,joined:'2026-11-01'},{id:'d2',name:'সুমি',phone:'01822222222',email:'',pass:hash('123456'),status:'suspended',balance:0,joined:'2026-11-10'}]);
function reg(name,phone,pass){
 if(name.trim().length<2)return'নাম দিন';
 if(!/^01\d{9}$/.test(phone))return'ফোন নম্বর সঠিক নয় (01XXXXXXXXX)';
 if(pass.length<6)return'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর';
 if(users().some(u=>u.phone===phone))return'এই নম্বর আগে থেকেই আছে';
 const u={id:Date.now().toString(36),name:name.trim(),phone,email:'',pass:hash(pass),status:'active',balance:0,joined:new Date().toISOString().slice(0,10)};
 save([...users(),u]);DB.set('pn_session',u.id);return''}
function login(phone,pass){const u=users().find(x=>x.phone===phone&&x.pass===hash(pass));
 if(!u)return'ফোন বা পাসওয়ার্ড ভুল';if(u.status!=='active')return'অ্যাকাউন্ট '+(u.status=='banned'?'ব্লক':'স্থগিত')+' আছে';
 DB.set('pn_session',u.id);return''}
const addScore=n=>{const u=me();if(!u)return false;save(users().map(x=>x.id===u.id?{...x,score:(x.score||0)+n}:x));return true};
const spin=(b,f)=>{if(b.classList.contains('loading'))return;b.classList.add('loading');setTimeout(()=>{b.classList.remove('loading');f()},800)};
const burst=()=>{for(let i=0;i<26;i++){const s=document.createElement('span');s.className='cf';s.textContent=['⭐','🎉','✨','💎'][i%4];s.style.cssText=`left:${Math.random()*100}vw;animation-delay:${Math.random()*.5}s`;document.body.appendChild(s);setTimeout(()=>s.remove(),2600)}};
document.body.insertAdjacentHTML('afterbegin','<div id="ld"><div class="lg">PLAY<b>NOVA</b></div><div class="bar"><i></i></div><p>গেম লোড হচ্ছে...</p></div>');
addEventListener('load',()=>setTimeout(()=>{const l=$('#ld');l.classList.add('out');setTimeout(()=>l.remove(),600)},1000));
const logout=()=>{localStorage.removeItem('pn_session');location.href='index.html'};
const page=document.body.dataset.page;
if(page!=='admin'){const u=me();$('#nav').innerHTML='<a href="index.html">হোম</a><a href="games.html">গেম</a><a href="register.html">'+(u?esc(u.name):'লগইন')+'</a>'}
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),3500)};
if(page!=='admin'){const u=me(),d=new Date().toISOString().slice(0,10);if(u&&u.last!==d){save(users().map(x=>x.id===u.id?{...x,last:d,score:(x.score||0)+10}:x));setTimeout(()=>{toast('🎁 ডেইলি বোনাস +১০ পয়েন্ট!');burst()},1600)}}
if(page==='home'){
 const G=[['memory','🧠','মেমোরি ম্যাচ'],['ttt','❌','টিক-ট্যাক-টো'],['snake','🐍','স্নেক'],['guess','🔢','নম্বর অনুমান'],['g2048','🧩','২০৪৮'],['whack','🐛','পোকা মারো']];
 $('#games').innerHTML=G.map(g=>`<a class="card game" href="games.html#${g[0]}"><i>${g[1]}</i>${g[2]}<br><span class="tag">ফ্রি</span></a>`).join('');
 const u=me();$('#cta').innerHTML=(u?`স্বাগতম, ${esc(u.name)} · পয়েন্ট ${u.score||0} `:'<a class="btn" href="register.html">যোগ দিন</a> ')+'<a class="btn g" href="games.html">খেলুন</a>';
 const t=users().filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
 $('#lb').innerHTML=t.length?t.map((x,i)=>`<p>${['🥇','🥈','🥉','4️⃣','5️⃣'][i]} ${esc(x.name)} — <b class="ok">${x.score}</b></p>`).join(''):'এখনো কেউ খেলেনি। প্রথম হোন!'}
if(page==='register'){
 const show=()=>{const u=me();$('#auth').classList.toggle('hide',!!u);$('#prof').classList.toggle('hide',!u);
  if(u){$('#pn').value=u.name;$('#pe').value=u.email;$('#pi').innerHTML=`📱 ${esc(u.phone)} · <span class="st ${u.status}">${u.status}</span> · যোগদান ${u.joined}`}};
 let mode='r';const setMode=m=>{mode=m;$('#nm').classList.toggle('hide',m==='l');$('#go').textContent=m==='r'?'রেজিস্টার':'লগইন'};
 $('#tr').onclick=()=>setMode('r');$('#tl').onclick=()=>setMode('l');
 $('#go').onclick=()=>spin($('#go'),()=>{const e=mode==='r'?reg($('#nm').value,$('#ph').value,$('#pw').value):login($('#ph').value,$('#pw').value);$('#err').textContent=e;if(!e)show()});
 $('#save').onclick=()=>spin($('#save'),()=>{const em=$('#pe').value;if(em&&!/^\S+@\S+\.\S+$/.test(em)){$('#msg').textContent='ইমেইল সঠিক নয়';return}
  save(users().map(u=>u.id===me().id?{...u,name:$('#pn').value.trim()||u.name,email:em}:u));$('#msg').textContent='সেভ হয়েছে ✔'});
 $('#out').onclick=logout;show()}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js');
