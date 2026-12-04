// Header, home page, footer, compare screen. Uses the data and helpers of the main script.
(function(){
const q=(s,r=document)=>r.querySelector(s);
const el=(tag,attrs,html)=>{const e=Object.assign(document.createElement(tag),attrs);e.innerHTML=html||'';return e};
const mark='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#ffb000" stroke-width="3"/><path d="M20 6l5 14h-10z" fill="#e5484d"/><path d="M20 34l-5-14h10z" fill="#fff"/></svg>';

// header
const oldLogo=q('nav .logo'),logo=el('button',{className:'logo',type:'button'},mark+'<span>ভার্সিটি কম্পাস</span>');
logo.dataset.t='home';oldLogo.replaceWith(logo);
const homeTab=el('button',{className:'tab'},'🏠 হোম');homeTab.dataset.t='home';logo.after(homeTab);

// hero: copy on the left, working compass finder on the right
const hero=q('header.hero'),wrap=q('.wrap',hero),copy=el('div',{className:'copy'});
copy.append(...wrap.childNodes);
let ticks='';for(let i=0;i<36;i++)ticks+=`<line x1="100" y1="14" x2="100" y2="${i%9?20:28}" stroke="#06352a" stroke-width="${i%9?1:3}" transform="rotate(${i*10} 100 100)"/>`;
const finder=el('div',{className:'finder'},`<svg class="dial" viewBox="0 0 200 200" role="img" aria-label="কম্পাস"><circle cx="100" cy="100" r="96" fill="#ffb000"/><circle cx="100" cy="100" r="88" fill="#fff"/>${ticks}
<g id="needle"><path d="M100 30l14 70H86z" fill="#e5484d"/><path d="M100 170l-14-70h28z" fill="#06352a"/></g><circle cx="100" cy="100" r="9" fill="#ffb000"/></svg>
<div class="quick"><label>বিষয়<select id="hs">${Object.entries(S).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
<label>বাজেট (টাকা)<input type="number" id="hb" value="900000" step="50000" min="0"></label><output id="ho" aria-live="polite"></output>
<button type="button" class="btn" id="hgo">পুরো ফলাফল দেখুন</button></div>`);
wrap.append(copy,finder);
hero.insertAdjacentHTML('beforeend','<svg class="wave" viewBox="0 0 2400 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24Q300 0 600 24T1200 24T1800 24T2400 24V46H0z"/></svg>');
let turn=0;
function quick(){
 const s=$('hs').value,b=+$('hb').value||0;
 const best=U.filter(u=>u.p.includes(s)).map(u=>match(u,s,b)).sort((a,c)=>c.score-a.score)[0];
 turn+=360+(best?best.score:0);$('needle').style.transform=`rotate(${turn}deg)`;
 $('ho').innerHTML=best?`আপনার সেরা ম্যাচ<b>${best.u.n}</b><span>${tk(best.f?best.f[0]:null)} · ম্যাচ ${best.score}%</span>`:'কোনো ফলাফল নেই।';
}
$('hs').onchange=quick;$('hb').onchange=quick;
$('hgo').onclick=()=>{$('as').value=$('hs').value;$('ab').value=$('hb').value;advise();tab('advisor')};

// home page body
const home=el('section',{className:'page',id:'home'},`<h2>কী করতে চান?</h2>
<div class="paths"><button class="path" data-t="explore"><b>🎓 ইউনিভার্সিটি দেখুন</b>ফি, সাবজেক্ট, ক্রেডিট, ট্রান্সফার ও ম্যাপ</button>
<button class="path" data-t="advisor"><b>🧭 আমার জন্য সেরা</b>বাজেট দিন, র‌্যাঙ্ক পান</button>
<button class="path" data-t="calc"><b>🧮 খরচ হিসাব</b>থাকা-খাওয়াসহ</button></div>
<h2>তিন ধাপে সিদ্ধান্ত</h2><ol class="steps"><li>বিষয়, বাজেট আর শহর দিন।</li><li>পছন্দেরগুলো তুলনায় যোগ করুন।</li><li>অফিসিয়াল সাইটে যাচাই করে আবেদন করুন।</li></ol>
<h2>যে ইউনিভার্সিটিগুলো আছে</h2><div class="marquee"><div>${[0,1].map(n=>U.map(u=>`<button data-d="${u.id}"${n?' tabindex="-1" aria-hidden="true"':''}>${logo_(u)}${u.a}</button>`).join('')).join('')}</div></div>`);
function logo_(u){return window.logoHtml(u)}
q('#main').prepend(home);

// navigation with browser back support
const baseTab=window.tab;
window.tab=function(t,keep){
 if(!$(t)||!$(t).classList.contains('page'))t='home';
 baseTab(t);hero.hidden=t!=='home';
 if(!keep&&location.hash!=='#'+t)history.pushState(null,'','#'+t);
 scrollTo({top:0,behavior:'instant'});drawTray();
 if(t==='home')quick();
};
addEventListener('popstate',()=>tab(location.hash.slice(1),true));

// compare screen
window.renderCompare=function(){
 $('cmpN').textContent=cmp.length;
 const L=cmp.map(get),box=$('ct');
 const add=cmp.length<4?`<div class="pick add"><label>ইউনিভার্সিটি যোগ করুন<select id="cadd"><option value="">বেছে নিন</option>${U.filter(u=>!cmp.includes(u.id)).map(u=>`<option value="${u.id}">${u.a} — ${u.n}</option>`).join('')}</select></label></div>`:'';
 const picks=`<div class="picks">${L.map(u=>`<div class="pick" style="--c:${u.col}">${window.logoHtml(u)}<b>${u.n}</b><button class="btn" data-d="${u.id}">বিস্তারিত</button><button class="remove" data-c="${u.id}">✕ তুলনা থেকে সরান</button></div>`).join('')}${add}</div>`;
 const row=(label,vals,show,dir)=>{const n=vals.filter(x=>typeof x==='number'),b=dir&&n.length>1?Math[dir](...n):null;
  return `<tr><th>${label}</th>${vals.map(x=>`<td class="${b!==null&&x===b?'best':''}">${show(x)}</td>`).join('')}</tr>`};
 const D_=window.DETAILS;
 const body=!L.length?'<div class="panel">তুলনার তালিকা খালি। উপরের তালিকা থেকে ইউনিভার্সিটি বেছে নিন।</div>':`<div class="panel scroll"><table><tr><th></th>${L.map(u=>`<td><b>${u.a}</b></td>`).join('')}</tr>
 ${row('লোকেশন',L.map(u=>u.l),x=>x)}${row('আমাদের স্কোর',L.map(u=>u.s),x=>x+'/100','max')}
 ${Object.keys(S).filter(s=>L.some(u=>u.p.includes(s))).map(s=>row(S[s],L.map(u=>u.f[s]?u.f[s][0]:u.p.includes(s)?null:undefined),x=>x===undefined?'—':x===null?'আছে, ফি অজানা':tk(x),'min')).join('')}
 ${row('CSE ক্রেডিট',L.map(u=>u.f.cse&&u.f.cse[3]),x=>x||'জানা নেই')}
 ${row('ক্রেডিট ট্রান্সফার',L.map(u=>(D_[u.id]||{}).transfer),x=>x?x.lines[0]:'জানা নেই')}</table></div>`;
 box.className='';
 box.innerHTML=picks+body+(L.length?'<div class="tools"><button class="btn" id="cclear">🗑 সব সরান</button></div>':'');
 const s=$('cadd');if(s)s.onchange=()=>{if(s.value)setCmp([...cmp,s.value])};
 const c=$('cclear');if(c)c.onclick=()=>setCmp([]);
 drawTray();
};
function setCmp(list){cmp=list;save('vc_cmp',cmp);refresh()}

// floating tray
const tray=el('div',{id:'tray'});document.body.append(tray);
function drawTray(){
 const on=cmp.length&&!$('compare').classList.contains('on')&&hero.hidden;
 tray.classList.toggle('show',!!on);
 tray.innerHTML=cmp.map(i=>`<button data-c="${i}" aria-label="${get(i).a} সরান">${get(i).a} ✕</button>`).join('')+'<button class="go" data-t="compare">তুলনা দেখুন</button>';
}

// detail window: close button on top
const baseDetails=window.details;
window.details=function(id){baseDetails(id);const x=el('button',{className:'close-x',type:'button',ariaLabel:'বন্ধ করুন'},'✕');x.onclick=()=>$('dlg').close();$('dlg').prepend(x);$('dlg').scrollTop=0};
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});

// footer
q('footer .wrap').innerHTML=`<div class="cols"><div><h3>ভার্সিটি কম্পাস</h3><p>বাংলাদেশের প্রাইভেট ইউনিভার্সিটি বেছে নেওয়ার গাইড।</p><p>ডিজাইন ও তৈরি: <b>Shakil Ahmed</b></p></div>
<div><h3>পাতা</h3>${[['home','হোম'],['explore','ইউনিভার্সিটি'],['advisor','আমার জন্য সেরা'],['compare','তুলনা'],['calc','খরচ ক্যালকুলেটর']].map(([t,n])=>`<button class="link" data-t="${t}">${n}</button>`).join('')}</div>
<div><h3>যাচাই করুন</h3><a href="https://www.ugc.gov.bd" target="_blank" rel="noopener">বিশ্ববিদ্যালয় মঞ্জুরী কমিশন (UGC)</a></div></div>
<p class="fine">তথ্য ডিসেম্বর ২০২৬-এ সংগ্রহ করা, লাইভ আপডেট হয় না। 🟢 অফিসিয়াল, 🟡 আনুমানিক। বিষয় ফিল্টার, ঠিকানা ও ভর্তি সেশন যাচাই করা হয়নি। "আমাদের স্কোর" সরকারি র‌্যাঙ্কিং নয়। লোগোগুলো নিজ নিজ বিশ্ববিদ্যালয়ের সম্পত্তি; এটি কোনো বিশ্ববিদ্যালয়ের অফিসিয়াল সাইট নয়।</p>`;

const top_=el('button',{id:'toTop',type:'button',hidden:true,ariaLabel:'উপরে যান'},'↑');
top_.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.append(top_);
addEventListener('scroll',()=>top_.hidden=scrollY<600,{passive:true});

refresh();tab(location.hash.slice(1),true);
})();
