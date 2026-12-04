// Journey game, original guide characters, chat helper, contact, report. Loaded after ui.js.
(function(){
const EN=new URLSearchParams(location.search).get('lang')==='en',L=(bn,en)=>EN?en:bn;
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a,h)=>{const e=Object.assign(document.createElement(t),a);e.innerHTML=h||'';return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const ME={phone:'+8801785055056',mail:'shakilahmedabir@gmail.com',li:'https://www.linkedin.com/in/shakilahmedabir/'};

// ---------- original characters (drawn here; not taken from any film, anime or game) ----------
const CAST=[
 {id:'robi',bn:'রবি রোবট',en:'Robi the robot',c:'#6d4aff',skin:'#dfe6ff',hat:'<path d="M75 22V6" stroke="#6d4aff" stroke-width="5"/><circle cx="75" cy="6" r="7" fill="#ffb000"/>'},
 {id:'tara',bn:'তারা অভিযাত্রী',en:'Tara the explorer',c:'#ff5c8a',skin:'#f2c39b',hat:'<path d="M42 40Q75 4 108 40Z" fill="#8a5a2b"/><rect x="30" y="37" width="90" height="8" rx="4" fill="#a8743d"/>'},
 {id:'nil',bn:'নীল বিজ্ঞানী',en:'Nil the scientist',c:'#00a896',skin:'#e8b08a',hat:'<path d="M40 52Q36 14 75 20Q118 10 110 52Q96 32 75 36Q54 30 40 52Z" fill="#2b2b45"/><g fill="none" stroke="#222" stroke-width="3"><circle cx="62" cy="58" r="11"/><circle cx="88" cy="58" r="11"/><path d="M73 58h4"/></g>'},
 {id:'misti',bn:'মিষ্টি বিড়াল',en:'Misti the cat',c:'#f08a00',skin:'#ffd9a0',hat:'<path d="M45 42L42 10L68 28ZM105 42L108 10L82 28Z" fill="#f08a00"/><path d="M36 66h20M36 74h20M94 66h20M94 74h20" stroke="#8a5200" stroke-width="2"/>'},
 {id:'chaka',bn:'চাকা রোবট',en:'Chaka the recycler bot',c:'#2f8f9d',skin:'#cfe8e4',hat:'<rect x="48" y="12" width="54" height="9" rx="4" fill="#2f8f9d"/><path d="M60 12l6-10h18l6 10Z" fill="#9be15d"/><rect x="46" y="46" width="58" height="26" rx="13" fill="none" stroke="#17525c" stroke-width="4"/>'},
 {id:'dustu',bn:'দুষ্টু পটলা',en:'Potla the prankster',c:'#2563eb',skin:'#f6c9a0',hat:'<path d="M40 40Q75 0 110 40Z" fill="#16a34a"/><path d="M100 36q28-2 30 10l-34 0Z" fill="#15803d"/><circle cx="52" cy="68" r="6" fill="#ff8f8f" opacity=".7"/><circle cx="98" cy="68" r="6" fill="#ff8f8f" opacity=".7"/>'}
];
let who=read('vc_who','robi'),photo=read('vc_photo','');
const cast=id=>CAST.find(c=>c.id===id)||CAST[0];
function bot(id,pose,withPhoto){const c=cast(id),g='g'+c.id;
 return `<span class="bot ${pose||''}" style="--s:${c.c}"><svg viewBox="0 0 150 190" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="${c.c}"/><stop offset="1" stop-color="${c.c}"/></radialGradient></defs>
 <g class="body"><rect class="legL" x="52" y="142" width="17" height="40" rx="8" fill="#2b2b45"/><rect class="legR" x="81" y="142" width="17" height="40" rx="8" fill="#2b2b45"/>
 <rect class="armL" x="28" y="96" width="17" height="48" rx="8" fill="url(#${g})"/><rect class="armR" x="105" y="96" width="17" height="48" rx="8" fill="url(#${g})"/>
 <rect x="42" y="90" width="66" height="62" rx="26" fill="url(#${g})"/><circle cx="75" cy="119" r="10" fill="#fff" opacity=".85"/>
 <g class="head"><circle cx="75" cy="56" r="38" fill="${c.skin}"/><ellipse cx="62" cy="40" rx="14" ry="8" fill="#fff" opacity=".45"/>
 <g class="eyes" fill="#1c1c2e"><circle cx="62" cy="58" r="5"/><circle cx="88" cy="58" r="5"/></g><path d="M62 74q13 12 26 0" fill="none" stroke="#1c1c2e" stroke-width="4" stroke-linecap="round"/>${c.hat}</g></g></svg>${withPhoto&&photo?`<img src="${photo}" alt="">`:''}</span>`}
function pose(p){qa('#play .g-side .bot,#dock .bot').forEach(b=>{b.classList.remove('wave','point','think','cheer');void b.offsetWidth;if(p)b.classList.add(p)})}
function toast(t){const e=el('div',{className:'toast',role:'status'},t);document.body.append(e);setTimeout(()=>e.remove(),2600)}

// ---------- the companion decides the whole environment ----------
const WORLD={robi:{items:['🪐','⭐','🛰️','✨','🚀','🌙'],ground:'🌃',name:L('মহাকাশ শহর','Space city')},
 tara:{items:['🍃','🦋','🌿','🗺️','🦜','🧭'],ground:'🌴',name:L('জঙ্গল অভিযান','Jungle trail')},
 nil:{items:['🧪','⚗️','🔬','🫧','🧬','💡'],ground:'🧫',name:L('বিজ্ঞান ল্যাব','Science lab')},
 misti:{items:['🧶','🐟','🌸','☀️','🐾','🌼'],ground:'🌷',name:L('রোদেলা বাগান','Sunny garden')},
 chaka:{items:['♻️','⚙️','🔩','🌱','🔋','📦'],ground:'🏭',name:L('রিসাইকেল ইয়ার্ড','Recycling yard')},
 dustu:{items:['🪁','⚽','🍭','🎈','✏️','🎒'],ground:'🏫',name:L('স্কুলের মাঠ','School playground')}};
const sky=el('div',{id:'world'});sky.setAttribute('aria-hidden','true');document.body.prepend(sky);
function world(){const w=WORLD[who]||WORLD.robi;document.documentElement.dataset.world=cast(who).id;
 sky.innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${(i*37+5)%96}%;top:${(i*53+8)%90}%;font-size:${20+(i*7)%26}px;animation-duration:${4+i%5}s">${w.items[i%w.items.length]}</i>`).join('')+`<div class="ground">${w.ground.repeat(40)}</div>`}
function spark(x,y){if(still)return;const it=(WORLD[who]||WORLD.robi).items;for(let i=0;i<7;i++){const e=el('i',{className:'spark'},it[i%it.length]),a=i/7*6.28;e.style.cssText=`left:${x-9}px;top:${y-9}px;--x:${Math.cos(a)*60}px;--y:${Math.sin(a)*60}px`;
 ($('dlg').open?$('dlg'):document.body).append(e);setTimeout(()=>e.remove(),700)}}
addEventListener('click',e=>{if(e.clientX&&e.target.closest('button,.contact a'))spark(e.clientX,e.clientY)},true);
// closing plays an animation before the element disappears
const dlgEl=$('dlg'),reallyClose=dlgEl.close.bind(dlgEl);
dlgEl.close=()=>{if(still)return reallyClose();dlgEl.classList.add('closing');setTimeout(()=>{dlgEl.classList.remove('closing');reallyClose()},230)};
dlgEl.addEventListener('cancel',e=>{e.preventDefault();dlgEl.close()});

// ---------- subject icons ----------
const ICON={cse:['💻',225],bba:['💼',25],eee:['⚡',45],civil:['🏗️',15],eng:['📚',340],eco:['📈',150],law:['⚖️',265],pharm:['💊',175],arch:['📐',200],media:['🎬',310],tex:['🧵',95]};
const apps=sel=>`<div class="icons">${Object.entries(S).map(([k,v])=>`<button type="button" class="app ${k===sel?'on':''}" data-s="${k}" style="--h:${ICON[k][1]}"><i>${ICON[k][0]}</i>${v.split(' (')[0]}</button>`).join('')}</div>`;

// ---------- journey ----------
const G={step:0,s:'cse',b:900000,c:'ঢাকা',p:'bal',name:''};
const sec=el('section',{className:'page',id:'play'});q('#main').append(sec);
const tabBtn=el('button',{className:'tab'},L('🎮 যাত্রা','🎮 Journey'));tabBtn.dataset.t='play';q('nav [data-t=home]').after(tabBtn);
const contactTab=el('button',{className:'tab'},L('✉️ যোগাযোগ','✉️ Contact'));contactTab.dataset.t='contact';q('nav #lang').before(contactTab);
const SAY=[L('আমি আপনার গাইড। আগে সঙ্গী বেছে নিন!','I am your guide. Pick a companion first!'),L('কোন বিষয় পড়তে চান?','Which subject do you want to study?'),L('টিউশনে কত খরচ করতে পারবেন?','How much can you spend on tuition?'),L('কোন শহরে থাকতে চান?','Which city suits you?'),L('কোনটি বেশি জরুরি?','What matters most to you?'),L('অভিনন্দন! এই আপনার ফলাফল।','Well done! Here is your result.')];
const POSE=['wave','point','think','point','think','cheer'];
const ranked=()=>U.filter(u=>u.p.includes(G.s)).map(u=>{const keep={};['ac','az','ap'].forEach(i=>keep[i]=$(i).value);$('ac').value=G.c;$('az').value='';$('ap').value=G.p;const r=match(u,G.s,G.b);Object.entries(keep).forEach(([i,v])=>$(i).value=v);return r}).sort((a,b)=>b.score-a.score);
const choice=(key,list)=>`<div class="choices">${list.map(([v,t])=>`<button type="button" class="choice ${G[key]===v?'on':''}" data-k="${key}" data-v="${v}">${t}</button>`).join('')}</div>`;
const chart=R=>{const max=Math.max(G.b,...R.map(r=>r.f?r.f[0]:0));return `<div class="chart">${R.map(r=>`<div><b>${r.u.a}</b><span><em style="width:${r.f?r.f[0]/max*100:0}%;background:${r.u.col}"></em></span><span>${tk(r.f?r.f[0]:null)}</span></div>`).join('')}<div><b>${L('বাজেট','Budget')}</b><span><em style="width:${G.b/max*100}%;background:#ffb000"></em></span><span>${tk(G.b)}</span></div></div>`};
function draw(){
 const n=G.step;let body='';
 if(n===0)body=`<div class="choices">${CAST.map(c=>`<button type="button" class="choice ${who===c.id?'on':''}" data-who="${c.id}">${bot(c.id)}<div>${L(c.bn,c.en)}</div></button>`).join('')}</div>
  <p><label>${L('আপনার নাম','Your name')}<input type="text" id="gn" value="${esc(G.name)}" maxlength="30"></label></p>
  <p><label>${L('নিজের ছবি দিন (ঐচ্ছিক, শুধু এই ব্রাউজারে থাকে)','Add your photo (optional, stays in this browser)')}<br><input type="file" id="gp" accept="image/png,image/jpeg,image/webp"></label>${photo?`<button type="button" class="btn" id="gpx">${L('ছবি সরান','Remove photo')}</button>`:''}</p>`;
 if(n===1)body=apps(G.s);
 if(n===2)body=`<div class="total" id="gbv">${tk(G.b)}</div><input type="range" id="gb" min="400000" max="1400000" step="25000" value="${G.b}" aria-label="${L('বাজেট','Budget')}">`;
 if(n===3)body=choice('c',[...new Set(U.map(u=>u.c))].map(c=>[c,'📍 '+c]));
 if(n===4)body=choice('p',[['bal',L('⚖️ ভারসাম্য','⚖️ Balance')],['rep',L('🏆 সুনাম','🏆 Reputation')],['cost',L('💰 কম খরচ','💰 Low cost')],['near',L('🏠 বাসার কাছে','🏠 Close to home')]]);
 if(n===5){const R=ranked().slice(0,5),t=R[0];
  body=!t?L('ফলাফল নেই','No result'):`<div class="panel" style="border-left:10px solid ${t.u.col}">🥇 <b class="g-title">${t.u.n}</b><br>${L('ম্যাচ','Match')} ${t.score}% · ${tk(t.f?t.f[0]:null)}<div>${t.why.map(w=>`<span class="chip">${w}</span>`).join('')}</div></div>${chart(R)}
  <div class="choices">${R.map((r,i)=>`<button type="button" class="choice" data-d="${r.u.id}">#${i+1} ${r.u.a} · ${r.score}%</button>`).join('')}</div>
  <h4>${L('রিপোর্ট নিন (A4)','Get your report (A4)')}</h4><div class="choices"><select id="pages" style="width:auto"><option value="1">${L('১ পৃষ্ঠা: সারাংশ (প্রস্তাবিত)','1 page: summary (recommended)')}</option><option value="3">${L('৩ পৃষ্ঠা: বিস্তারিত','3 pages: detailed')}</option></select>
  <button type="button" class="go" id="doPrint">${L('🖨 প্রিন্ট / PDF সেভ','🖨 Print / save PDF')}</button><button type="button" class="btn" id="doCsv">${L('⬇ ডেটা (CSV) ডাউনলোড','⬇ Download data (CSV)')}</button></div>`}
 const titles=[L('সঙ্গী বাছুন','Choose a companion'),L('বিষয়','Subject'),L('বাজেট','Budget'),L('শহর','City'),L('অগ্রাধিকার','Priority'),L('আপনার ফলাফল','Your result')];
 sec.innerHTML=`<div class="quest" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${n+1}">${titles.map((_,i)=>`<span class="${i<=n?'done':''}"></span>`).join('')}</div>
 <div class="g-card"><div class="g-side">${bot(who,POSE[n],true)}<div class="say">${G.name&&n?esc(G.name)+', ':''}${SAY[n]}</div><b>⭐ ${n*20} XP</b></div>
 <div><div class="g-title">${n+1}/6 · ${titles[n]}</div>${body}<div class="g-nav"><button type="button" class="btn" id="gprev" ${n?'':'hidden'}>← ${L('আগে','Back')}</button><span></span>
 <button type="button" class="go" id="gnext">${n<5?L('পরের ধাপ →','Next step →'):L('আবার খেলুন ↺','Play again ↺')}</button></div></div></div>`;
}
function move(n){G.step=n;draw();toast(n===5?L('🏆 যাত্রা সম্পূর্ণ! ১০০ XP','🏆 Journey complete! 100 XP'):'⭐ '+n*20+' XP');if(n===5&&!still)confetti()}
function confetti(){for(let i=0;i<60;i++){const e=el('i',{className:'confetti'});e.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 85% 60%);animation-delay:${Math.random()*.7}s`;document.body.append(e);setTimeout(()=>e.remove(),3400)}}
sec.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.who){who=d.who;save('vc_who',who);world();draw();dock();pose('cheer');toast(L('নতুন পরিবেশ: ','New world: ')+WORLD[who].name)}
 else if(d.s){G.s=d.s;draw();pose('cheer')}
 else if(d.k){G[d.k]=d.v;draw();pose('cheer')}
 else if(b.id==='gnext')move(G.step<5?G.step+1:0);
 else if(b.id==='gprev'){G.step--;draw()}
 else if(b.id==='gpx'){photo='';save('vc_photo','');draw()}
 else if(b.id==='doPrint')printReport(+$('pages').value);
 else if(b.id==='doCsv')csv();
});
sec.addEventListener('input',e=>{if(e.target.id==='gb'){G.b=+e.target.value;$('gbv').textContent=tk(G.b)}if(e.target.id==='gn')G.name=e.target.value.trim()});
sec.addEventListener('change',e=>{if(e.target.id!=='gp')return;const f=e.target.files[0];if(!f||!/^image\/(png|jpeg|webp)$/.test(f.type))return;
 const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const c=el('canvas',{width:240,height:240}),m=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,240,240);photo=c.toDataURL('image/jpeg',.85);save('vc_photo',photo);URL.revokeObjectURL(url);draw();pose('cheer')};img.src=url});

// ---------- report and data download ----------
const rows=(head,body)=>`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${body.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
function buildReport(pages){
 const R=ranked(),top=R.slice(0,pages===1?5:3),D=window.DETAILS;
 const head=`<h2>${L('ভার্সিটি কম্পাস রিপোর্ট','Varsity Compass report')}</h2><p>${G.name?esc(G.name)+' · ':''}${S[G.s]} · ${L('বাজেট','Budget')} ${tk(G.b)} · ${G.c}</p>`;
 const foot=`<p>${L('তথ্য ডিসেম্বর ২০২৬-এ সংগ্রহ করা। ভর্তির আগে অফিসিয়াল সাইটে যাচাই করুন। স্কোর এই গাইডের নিজস্ব অনুমান।','Data collected December 2026. Verify on official sites. Scores are this guide’s own estimate.')} · Shakil Ahmed · ${ME.mail}</p>`;
 const summary=rows(['#',L('ইউনিভার্সিটি','University'),L('ম্যাচ','Match'),L('মোট ফি','Total fee'),L('লোকেশন','Location'),L('ওয়েবসাইট','Website')],top.map((r,i)=>[i+1,r.u.n,r.score+'%',tk(r.f?r.f[0]:null)+(r.f&&r.f[1]===E?' *':''),r.u.l,new URL(r.u.w).hostname]));
 let html=`<div class="sheet">${head}${summary}<p>* ${L('আনুমানিক','estimate')}</p>${chart(top)}${foot}</div>`;
 if(pages===3){
  html+=`<div class="sheet">${head}${top.map(r=>{const d=D[r.u.id]||{};return `<h3>${r.u.n}</h3>${d.fees?rows([L('ফি','Fee'),L('পরিমাণ','Amount')],d.fees.slice(0,8)):`<p>${L('আলাদা ফি জানা নেই','Separate fees unknown')}</p>`}<p><b>${L('ক্রেডিট ট্রান্সফার','Credit transfer')}:</b> ${d.transfer?d.transfer.lines.join(' '):L('জানা নেই','unknown')}</p>`}).join('')}</div>
  <div class="sheet">${head}${top.map(r=>{const d=D[r.u.id]||{};return `<h3>${r.u.a}</h3><p>${d.subjects?d.subjects.slice(0,24).map(x=>x[0]+(x[1]?` (${x[1]})`:'')).join(', '):L('সাবজেক্ট তালিকা জানা নেই','Subject list unknown')}</p>`}).join('')}<h3>${L('পরের কাজ','Next steps')}</h3><p>${L('অফিসিয়াল সাইটে ফি, যোগ্যতা, ওয়েভার ও ভর্তির শেষ তারিখ যাচাই করুন, তারপর ক্যাম্পাস ঘুরে দেখুন।','Check fees, eligibility, waivers and deadlines on the official site, then visit the campus.')}</p>${foot}</div>`}
 $('report').innerHTML=html;
}
document.body.append(el('div',{id:'report'}));
function printReport(p){buildReport(p);document.body.classList.add('printing');setTimeout(()=>print(),150)}
addEventListener('afterprint',()=>document.body.classList.remove('printing'));
function csv(){const cell=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const data=[['Rank','University','Match %','Total fee BDT','Source','Location','Website'],...ranked().map((r,i)=>[i+1,r.u.n,r.score,r.f?r.f[0]:'',r.f?r.f[1]:'',r.u.l,r.u.w])];
 const a=el('a',{download:'varsity-compass-'+G.s+'.csv',href:URL.createObjectURL(new Blob(['﻿'+data.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv'}))});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

// ---------- contact ----------
q('#main').append(el('section',{className:'page',id:'contact'},`<h2>${L('আমার সাথে যোগাযোগ করুন','Contact me')}</h2><div class="panel owner"><img src="me.jpg" alt="Shakil Ahmed"><div><h3>Shakil Ahmed</h3><p>${L('শাকিল আহমেদ, এই গাইডের নির্মাতা','Maker of this guide')}</p></div></div><div class="contact">
<a class="panel" href="https://wa.me/${ME.phone.slice(1)}" target="_blank" rel="noopener">💬 WhatsApp<br><b>${ME.phone}</b></a><a class="panel" href="tel:${ME.phone}">📞 ${L('কল করুন','Call')}<br><b>${ME.phone}</b></a>
<a class="panel" href="mailto:${ME.mail}">✉️ ${L('ইমেইল','Email')}<br><b>${ME.mail}</b></a><a class="panel" href="${ME.li}" target="_blank" rel="noopener">🔗 LinkedIn<br><b>shakilahmedabir</b></a></div>`));

// ---------- home: icon launcher ----------
const launch=el('div',{},`<h2>${L('একটি বিষয় বেছে শুরু করুন','Pick a subject to start')}</h2>${apps('')}<p style="margin:18px 0 30px"><button class="go" data-t="play">${L('🎮 পুরো যাত্রা শুরু করুন','🎮 Start the full journey')}</button></p>`);
$('home').prepend(launch);
launch.addEventListener('click',e=>{const a=e.target.closest('.app');if(a){G.s=a.dataset.s;G.step=2;draw();tab('play')}});

// ---------- guide dock and chat helper (rule based, works offline) ----------
const dockBtn=el('button',{id:'dock',className:'fab',type:'button',ariaLabel:L('গাইড','Guide')});document.body.append(dockBtn);
function dock(){dockBtn.innerHTML=bot(who,'',true)}
dockBtn.onclick=()=>{pose('wave');openChat()};
const chatBtn=el('button',{id:'chatBtn',className:'fab',type:'button',ariaLabel:L('চ্যাট','Chat')},'💬');
const chat=el('div',{id:'chat',className:'panel',hidden:true},`<header><b>${L('গাইড সহকারী','Guide helper')}</b><button type="button" aria-label="${L('বন্ধ','Close')}">✕</button></header><div id="log" aria-live="polite"></div>
<form><input type="text" id="say" placeholder="${L('যেমন: ৮ লাখে CSE','e.g. CSE under 8 lakh')}" aria-label="${L('প্রশ্ন','Question')}"><button class="go">➤</button></form>`);
document.body.append(chatBtn,chat);
const say=(h,me)=>{$('log').append(el('div',{className:'msg'+(me?' me':'')},h));$('log').scrollTop=1e6};
function openChat(){chat.hidden=false;if(!$('log').children.length)say(L('সালাম! ইউনিভার্সিটির নাম, বিষয় বা বাজেট লিখুন। আমি এই পেজের তথ্য থেকে উত্তর দিই, আমি বড় কোনো AI মডেল নই।','Hello! Type a university, subject or budget. I answer from this page’s data; I am not a large AI model.'));$('say').focus()}
const closeChat=()=>{if(still){chat.hidden=true;return}chat.classList.add('closing');setTimeout(()=>{chat.classList.remove('closing');chat.hidden=true},200)};
chatBtn.onclick=()=>chat.hidden?openChat():closeChat();q('header button',chat).onclick=closeChat;
const WORDS={cse:/cse|computer|কম্পিউটার|সিএসই/,bba:/bba|business|বিবিএ|ব্যবসা/,eee:/eee|electrical|ইলেকট্রিক/,civil:/civil|সিভিল/,eng:/english|ইংরেজি/,eco:/econom|অর্থনীতি/,law:/law|llb|আইন/,pharm:/pharm|ফার্ম/,arch:/archi|আর্কি/,media:/media|journal|সাংবাদিক|মিডিয়া/,tex:/textile|টেক্সটাইল/};
function answer(text){
 const t=text.toLowerCase().replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c));
 const u=U.find(x=>new RegExp('(^|[^a-z])'+x.a.toLowerCase()+'([^a-z]|$)').test(t)||t.includes(x.n.toLowerCase()));
 const s=Object.keys(WORDS).find(k=>WORDS[k].test(t)),m=t.match(/(\d+(\.\d+)?)\s*(lakh|lac|লাখ|লক্ষ)/),n=t.replace(/,/g,'').match(/\d{5,7}/),b=m?m[1]*1e5:n?+n[0]:0;
 const link=x=>`<button type="button" class="btn" data-d="${x.id}">${x.a} ${L('বিস্তারিত','details')}</button>`;
 if(/contact|যোগাযোগ|shakil|শাকিল/.test(t))return `WhatsApp / ${L('ফোন','phone')}: ${ME.phone}<br>${ME.mail}`;
 if(u){const d=window.DETAILS[u.id]||{};
  if(/transfer|ট্রান্সফার/.test(t))return (d.transfer?d.transfer.lines.join('<br>'):L('ট্রান্সফারের নিয়ম আমার কাছে নেই।','I have no transfer rules for it.'))+'<br>'+link(u);
  const f=s?u.f[s]:null;return `<b>${u.n}</b><br>📍 ${u.l}<br>${s?S[s]+': '+tk(f?f[0]:null):Object.entries(u.f).map(([k,v])=>S[k]+': '+tk(v[0])).join('<br>')||L('ফি জানা নেই','Fee unknown')}<br>${link(u)}`}
 if(s||b){const k=s||G.s,list=U.filter(x=>x.f[k]&&(!b||x.f[k][0]<=b)).sort((a,c)=>c.s-a.s).slice(0,4);
  return list.length?`${S[k]}${b?' · ≤ '+tk(b):''}<br>`+list.map(x=>`${link(x)} ${tk(x.f[k][0])}`).join('<br>'):L('এই বাজেটে আমার তথ্যে কিছু নেই।','Nothing in my data fits that budget.')}
 return L('বুঝতে পারিনি। লিখুন: "NSU ফি", "BUBT transfer", "৮ লাখে CSE" বা "যোগাযোগ"।','I did not get that. Try "NSU fee", "BUBT transfer", "CSE under 8 lakh" or "contact".');
}
q('form',chat).onsubmit=e=>{e.preventDefault();const v=$('say').value.trim();if(!v)return;say(esc(v),true);$('say').value='';pose('think');setTimeout(()=>{say(answer(v));pose('point')},350)};

// ---------- university colour theme in the detail window ----------
const base=window.details;window.details=id=>{$('dlg').style.setProperty('--u',get(id).col);base(id);subjectCourses(id)};
// click a subject to see its courses
function subjectCourses(id){
 const d=window.DETAILS[id]||{},u=get(id),h=qa('#dlg h4').find(x=>/সাবজেক্ট|Subjects/.test(x.textContent));if(!h||!d.subjects)return;
 let tbl=h.nextElementSibling;while(tbl&&!tbl.querySelector('table'))tbl=tbl.nextElementSibling;if(!tbl)return;
 const out=el('div',{className:'courses panel',hidden:true});tbl.after(out);
 tbl.before(el('p',{},L('👇 সাবজেক্টের নামে চাপ দিন, কোর্সগুলো নিচে দেখাবে। 📘 = কোর্স তালিকা আছে','👇 Tap a subject to see its courses. 📘 = course list available')));
 qa('tr',tbl).slice(1).forEach((tr,i)=>{const name=d.subjects[i][0],c=(d.curricula||{})[name];
  const b=el('button',{type:'button',className:'subj'},(c?'📘 ':'▫️ ')+esc(name));tr.cells[0].textContent='';tr.cells[0].append(b);
  b.onclick=()=>{out.hidden=false;qa('.subj',tbl).forEach(x=>x.classList.toggle('on',x===b));
   out.innerHTML=`<b class="g-title">${esc(name)}</b>`+(c?`<p class="sub">${c.title} · ${c.courses.split(';').length} ${L('টি কোর্স','courses')} · <a href="${c.src}" target="_blank" rel="noopener">${L('অফিসিয়াল সূত্র','Official source')} ↗</a></p>${rows([L('কোড','Code'),L('কোর্স','Course'),L('ক্রেডিট','Credits')],c.courses.split(';').map(x=>x.split('|')))}`
    :`<p>${L('এই সাবজেক্টের কোর্স তালিকা এখনো সংগ্রহ করা হয়নি।','The course list for this subject has not been collected yet.')}</p><p><a href="${u.w}" target="_blank" rel="noopener">${L('অফিসিয়াল সাইটে দেখুন','See the official site')} ↗</a></p>`);
   out.scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'})}});
}

// ---------- donut in the cost calculator ----------
new MutationObserver(()=>{const r=$('kr');if(r.querySelector('.donut')||!r.querySelector('.total'))return;
 const f=get($('ku').value).f[$('ks').value],tu=f[0]*(1-$('kw').value/100),live=['k1','k2','k3','k4'].reduce((a,i)=>a+Math.max(0,+$(i).value||0),0)*Math.max(0,+$('k5').value||0),p=tu/(tu+live||1)*100;
 r.querySelector('.total').after(el('div',{},`<div class="donut" style="background:conic-gradient(#6d4aff ${p}%,#00b8a9 0)"></div><p style="text-align:center">🟣 ${L('টিউশন','Tuition')} ${Math.round(p)}% · 🟢 ${L('জীবনযাত্রা','Living')} ${100-Math.round(p)}%</p>`))}).observe($('kr'),{childList:true});

// ---------- pointer reactions ----------
if(!still){const glow=el('div',{className:'glow'});document.body.append(glow);let last,wait=false;
 addEventListener('pointermove',e=>{last=e;if(wait)return;wait=true;requestAnimationFrame(()=>{wait=false;const{clientX:x,clientY:y,target}=last;
  glow.style.transform=`translate(${x}px,${y}px)`;
  qa('.bot').forEach(b=>{const r=b.getBoundingClientRect();if(!r.width)return;const dx=Math.max(-1,Math.min(1,(x-r.x-r.width/2)/300)),dy=Math.max(-1,Math.min(1,(y-r.y-r.height/3)/300));
   b.querySelector('.eyes').setAttribute('transform',`translate(${dx*5} ${dy*4})`);b.querySelector('svg').style.transform=`rotateY(${dx*22}deg) rotateX(${-dy*10}deg)`});
  const card=target.closest&&target.closest('.uni,.path,.contact a,.pick');qa('.tilt').forEach(c=>{if(c!==card){c.classList.remove('tilt');c.style.transform=''}});
  if(card){const r=card.getBoundingClientRect();card.classList.add('tilt');card.style.transform=`perspective(700px) rotateY(${((x-r.x)/r.width-.5)*10}deg) rotateX(${(.5-(y-r.y)/r.height)*10}deg) translateY(-5px)`}
 })},{passive:true});}

const baseTab=window.tab;window.tab=(t,k)=>{baseTab(t,k);if(t==='play'){draw();setTimeout(()=>pose(POSE[G.step]),50)}};
$('lang').onclick=()=>location.href=location.pathname+(EN?'':'?lang=en')+location.hash;
world();draw();dock();calc();tab(location.hash.slice(1),true);
})();
