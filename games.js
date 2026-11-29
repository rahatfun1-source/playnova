const A=$('#area'),S=$('#sc');let stop=()=>{},cur='memory';
const won=(n,m)=>{const ok=addScore(n);if(n>0)burst();S.textContent=m+' · +'+n+' পয়েন্ট'+(ok?' ✔':' (জমাতে লগইন করুন)')};
const G={
memory(){const d=[...'🍎🍌🍇🍒🍋🍉'].flatMap(x=>[x,x]).sort(()=>Math.random()-.5);let o=[],m=0,mv=0;
 A.innerHTML='<div class="bd" style="grid-template-columns:repeat(4,1fr)">'+d.map((x,i)=>`<button class="cell" data-i="${i}">?</button>`).join('')+'</div>';
 A.onclick=e=>{const b=e.target.closest('.cell');if(!b||o.length>1||b.textContent!=='?')return;b.textContent=d[b.dataset.i];o.push(b);
  if(o.length==2){mv++;if(d[o[0].dataset.i]==d[o[1].dataset.i]){o=[];if(++m==6)won(Math.max(5,30-mv),'জিতেছেন! '+mv+' চাল')}else setTimeout(()=>{o.forEach(x=>x.textContent='?');o=[]},700)}}},
ttt(){let b=Array(9).fill(''),end=0;const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 const w=p=>L.some(l=>l.every(i=>b[i]==p)),find=p=>{for(const l of L){const e=l.filter(i=>!b[i]);if(e.length==1&&l.filter(i=>b[i]==p).length==2)return e[0]}return -1};
 const draw=()=>A.innerHTML='<div class="bd" style="grid-template-columns:repeat(3,1fr)">'+b.map((x,i)=>`<button class="cell" data-i="${i}">${x}</button>`).join('')+'</div>';
 draw();A.onclick=e=>{const c=e.target.closest('.cell');if(!c||end)return;const i=+c.dataset.i;if(b[i])return;b[i]='X';
  if(w('X')){end=1;draw();return won(10,'আপনি জিতেছেন!')}
  if(b.every(x=>x)){end=1;draw();return won(3,'ড্র!')}
  let m=find('O');if(m<0)m=find('X');if(m<0)m=b[4]?b.findIndex(x=>!x):4;
  b[m]='O';if(w('O')){end=1;S.textContent='কম্পিউটার জিতেছে — আবার চেষ্টা করুন'}draw()}},
snake(){A.innerHTML='<canvas id="cv" width="300" height="300"></canvas><div class="pad"><button data-d="U">▲</button><div><button data-d="L">◀</button><button data-d="D">▼</button><button data-d="R">▶</button></div></div>';
 const x=$('#cv').getContext('2d'),V={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};let s=[[7,7]],d=[1,0],f=[3,3],n=0;
 const set=k=>{const v=V[k];if(v[0]+d[0]||v[1]+d[1])d=v};
 A.onclick=e=>{const b=e.target.closest('[data-d]');if(b)set(b.dataset.d)};
 onkeydown=e=>{const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];if(k){e.preventDefault();set(k)}};
 const t=setInterval(()=>{const h=[s[0][0]+d[0],s[0][1]+d[1]];
  if(h[0]<0||h[1]<0||h[0]>14||h[1]>14||s.some(p=>p[0]==h[0]&&p[1]==h[1])){clearInterval(t);return won(n*2,'গেম ওভার! স্কোর '+n)}
  s.unshift(h);if(h[0]==f[0]&&h[1]==f[1]){n++;do f=[Math.random()*15|0,Math.random()*15|0];while(s.some(p=>p[0]==f[0]&&p[1]==f[1]))}else s.pop();
  x.fillStyle='#0e1b14';x.fillRect(0,0,300,300);x.fillStyle='#e63946';x.fillRect(f[0]*20,f[1]*20,18,18);x.fillStyle='#0a9d4a';s.forEach(p=>x.fillRect(p[0]*20,p[1]*20,18,18));S.textContent='স্কোর: '+n},130);
 stop=()=>{clearInterval(t);onkeydown=null}},
guess(){const z=1+Math.random()*100|0;let t=0;A.innerHTML='<input id="g" type="number" min="1" max="100" placeholder="১–১০০ এর মধ্যে"><button class="btn" id="gb">অনুমান করুন</button><p id="gm"></p>';
 $('#gb').onclick=()=>{const v=+$('#g').value;if(!v)return;t++;if(v==z){$('#gb').disabled=1;$('#gm').textContent='';won(Math.max(3,15-t),t+' চেষ্টায় সঠিক!')}else $('#gm').textContent=v<z?'⬆ আরও বড় সংখ্যা':'⬇ আরও ছোট সংখ্যা'}},
g2048(){let b=Array(16).fill(0),sc=0,over=0,X=0,Y=0;
 const add=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(e.length)b[e[Math.random()*e.length|0]]=Math.random()<.9?2:4};
 const draw=()=>{A.innerHTML='<div class="bd t48" style="grid-template-columns:repeat(4,1fr)">'+b.map(v=>`<div class="t" style="${v?'background:hsl('+(Math.log2(v)*32+100)+' 60% 30%)':''}">${v||''}</div>`).join('')+'</div><div class="pad"><button data-d="U">▲</button><div><button data-d="L">◀</button><button data-d="D">▼</button><button data-d="R">▶</button></div></div>';S.textContent='স্কোর: '+sc};
 const line=l=>{const a=l.filter(x=>x),r=[];for(let i=0;i<a.length;i++){if(a[i]==a[i+1]){r.push(a[i]*2);sc+=a[i]*2;i++}else r.push(a[i])}while(r.length<4)r.push(0);return r};
 const mv=k=>{if(over)return;const o=b.join();
  for(let i=0;i<4;i++){const ix=[0,1,2,3].map(j=>k=='L'||k=='R'?i*4+j:j*4+i);if(k=='R'||k=='D')ix.reverse();const r=line(ix.map(x=>b[x]));ix.forEach((x,j)=>b[x]=r[j])}
  if(b.join()==o)return;add();draw();
  if(!b.includes(0)&&!b.some((v,i)=>(i%4<3&&v==b[i+1])||(i<12&&v==b[i+4]))){over=1;won(Math.floor(sc/50),'গেম ওভার! স্কোর '+sc)}};
 add();add();draw();
 A.onclick=e=>{const d=e.target.closest('[data-d]');if(d)mv(d.dataset.d)};
 A.ontouchstart=e=>{X=e.touches[0].clientX;Y=e.touches[0].clientY};
 A.ontouchend=e=>{const dx=e.changedTouches[0].clientX-X,dy=e.changedTouches[0].clientY-Y;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))};
 onkeydown=e=>{const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];if(k){e.preventDefault();mv(k)}};
 stop=()=>{if(!over&&sc>=100)addScore(Math.floor(sc/50));over=1;onkeydown=null}},
whack(){let sc=0,cur=-1,n=0;A.innerHTML='<div class="bd" style="grid-template-columns:repeat(3,1fr)">'+[...Array(9)].map((_,i)=>`<button class="cell" data-i="${i}"></button>`).join('')+'</div>';
 const c=[...A.querySelectorAll('.cell')];
 A.onclick=e=>{const b=e.target.closest('.cell');if(b&&+b.dataset.i==cur){sc++;b.textContent='💥';cur=-1}};
 const tm=setInterval(()=>{c.forEach(x=>x.textContent='');if(++n>30){clearInterval(tm);cur=-1;return won(Math.floor(sc/2),'সময় শেষ! '+sc+'টি পোকা মেরেছেন')}
  cur=Math.random()*9|0;c[cur].textContent='🐛';S.textContent='স্কোর: '+sc+' · বাকি রাউন্ড: '+(31-n)},650);
 stop=()=>clearInterval(tm)}};
const N={memory:'🧠 মেমোরি',ttt:'❌ টিক-ট্যাক-টো',snake:'🐍 স্নেক',guess:'🔢 নম্বর অনুমান',g2048:'🧩 ২০৪৮',whack:'🐛 পোকা মারো'};
$('#tabs').innerHTML=Object.keys(N).map(k=>`<button class="btn" data-k="${k}">${N[k]}</button>`).join('');
function play(k){stop();stop=()=>{};onkeydown=null;A.onclick=A.ontouchstart=A.ontouchend=null;S.textContent='';cur=k;G[k]();document.querySelectorAll('#tabs button').forEach(b=>b.className='btn'+(b.dataset.k==k?' g':''))}
const go=k=>location.hash=='#'+k?play(k):location.hash=k;
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k)};$('#rs').onclick=()=>play(cur);
onhashchange=()=>play(G[location.hash.slice(1)]?location.hash.slice(1):'memory');onhashchange();
const u=me();$('#who').textContent=u?`${u.name} · মোট পয়েন্ট: ${u.score||0}`:'পয়েন্ট জমাতে লগইন করুন';
