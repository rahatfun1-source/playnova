const PASS='admin123',ok=()=>sessionStorage.getItem('pn_admin')==='1';
function draw(){$('#ao').classList.toggle('hide',!ok());
 $('#login').classList.toggle('hide',ok());$('#panel').classList.toggle('hide',!ok());if(!ok())return;
 const q=$('#q').value.trim(),all=users(),L=all.filter(u=>u.name.includes(q)||u.phone.includes(q));
 $('#stats').innerHTML=[['মোট',all.length],['সক্রিয়',all.filter(u=>u.status=='active').length],['স্থগিত',all.filter(u=>u.status=='suspended').length],['ব্লক',all.filter(u=>u.status=='banned').length]].map(s=>`<div class="card"><b>${s[1]}</b>${s[0]}</div>`).join('');
 $('#rows').innerHTML=L.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td><td>${u.joined}</td><td><select data-id="${u.id}" class="s">${['active','suspended','banned'].map(s=>`<option ${u.status==s?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="btn r d" data-id="${u.id}">✕</button></td></tr>`).join('')||'<tr><td colspan=5>কেউ নেই</td></tr>';
 document.querySelectorAll('.s').forEach(s=>s.onchange=()=>{save(users().map(u=>u.id===s.dataset.id?{...u,status:s.value}:u));draw()});
 document.querySelectorAll('.d').forEach(b=>b.onclick=()=>{if(confirm('মুছে ফেলবেন?')){save(users().filter(u=>u.id!==b.dataset.id));draw()}})}
$('#al').onclick=()=>spin($('#al'),()=>{if($('#ap').value===PASS){sessionStorage.setItem('pn_admin','1');draw()}else $('#ae').textContent='ভুল পাসওয়ার্ড'});
$('#ao').onclick=()=>{sessionStorage.removeItem('pn_admin');draw()};$('#q').oninput=draw;draw();
