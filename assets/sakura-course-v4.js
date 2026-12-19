/* Sakura Japanese · course engine v2 (Lessons 1–7)
   Built for screen sharing: large Japanese, romaji and English; one colour code; workbook-style practice.
   Token syntax for Japanese lines:  かな=romaji  + flags: /p particle · /k changed part · /q question word · /x special reading
   e.g. "わたし=watashi は=wa/px がくせい=gakusei です。=desu"                                                          */
(function(){
'use strict';
const SK={};window.SK=SK;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
SK.esc=esc;

/* ---------------- course structure ---------------- */
SK.COURSE=[
 {code:'1-1',file:'lesson1_1.html',short:'1-1',title:'Who are you?',theme:'Noun sentences · self-introduction'},
 {code:'1-2',file:'lesson1_2.html',short:'1-2',title:'Getting to know someone',theme:'も · の · question words'},
 {code:'2',file:'lesson2.html',short:'2',title:'Things I like',theme:'すき · が · と · も'},
 {code:'3-1',file:'lesson3_1.html',short:'3-1',title:'What I do',theme:'Verbs (ます) · を'},
 {code:'3-2',file:'lesson3_2.html',short:'3-2',title:'Did you…?',theme:'ません · ました · ませんでした'},
 {code:'4',file:'lesson4.html',short:'4',title:'My day',theme:'Time · に · daily routine'},
 {code:'5',file:'lesson5.html',short:'5',title:'Going places',theme:'いきます・きます・かえります · へ · で · と · いつ'},
 {code:'6',file:'lesson6.html',short:'6',title:'Let’s do it together',theme:'Place + で · 〜ませんか · 〜ましょう'},
 {code:'7',file:'lesson7.html',short:'7',title:'How was it?',theme:'い／な adjectives · present & past'}
];

/* ---------------- pictures ---------------- */
const BL='https://blogger.googleusercontent.com/img/b/R29vZ2xl/';
SK.IMG={
 sofia:BL+'AVvXsEhE2MmZwqJ1DQZuubTZI7fe0YcV1aRSKL6eGzAI11xq9E-YASBZkFT8cflft70dMzYnU0BQCMMVesAojMabYsBesB6PoqONZEJsIwqPeuGFle6phqkdzrFjuBy71VFthJ8G1fPDxOi2qs8/s400/girl_white.png',
 adan:BL+'AVvXsEgenhQQnD0ONAMHLSSnM7vf3lhnR5sCdjBrZUiJy8rSHEWBN0KjJ1nmOM6esfJVnUAOGnZ1vnN0evWui61qbpZoi7-B0wrpHuAprHo6ueZy5dqRELzuXKkRad1bJ5ggNcGuIIjhVz0qlBI/s170/youngman_25.png',
 park:BL+'AVvXsEj06Wo95EtJ8eTkT0Fvb8RMFWH5Xj2nxQvPu3rRZY5SBjqwqRBznmePws5i-P4P2hM1k5qM_7x8tZh3U0T7lSELSacMlljwA6ytZAn16fk3fo_WmwaVLNnvlmilv8cj2Pr13XuvQOQRtEd_/s400/chima_chogori.png',
 leo:BL+'AVvXsEinxMiw54OgEXL-LWZ_q8zolTVyG-ZoL7nysrwmC6ZkU_DZ6vi5z0vMdvOAlJJmMcktmB3gdwz6IfuqPOk0Zq_kWjSFnmMhKpI0u2GJGpPuAJvBDFrLjoiX8guV3mPSFbduwPvw_b8TzPUn/s450/teacher_english_man.png',
 kou:BL+'AVvXsEgRtBusXRnrxolUJfj6eLnzQNLQnvOacwDf4wOT_amRWv0CLrvU-lm5WJaJaOFMOFQbz20O8UD1hU4_hjka15SZLvn-9MtFDr900AvzP-P5xhKi6Mj5bYAY_t7xPgF6ACXJxPUDCVV1o8E/s450/kokusai_man.png',
 emma:'lesson3_1_assets/person_1.png',smith:'lesson3_1_assets/person_2.png',maria:'lesson3_1_assets/person_3.png',ali:'lesson3_1_assets/person_4.png',
 doctor:'assets/doctor.png',hospital:'assets/hospital.png',university:'assets/university.png',
 student:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGrR46yFXe4Czs6smGcJhVInuQa6Ktz34kVUoxG89wjh8zikCJBiYdf0b7Vz3pQwseIaSNX3y-LkGMAsrZkSTbpwx3gMC3xBExk8_JHZrwqFjexVH0EjkVMLeaDmzJncRUyZJVw6FEuAE/s400/study_daigakusei_woman.png',
 teacher:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj6cVGchklhipf-oWZV29_qEMbfma-eB8Xt3sfKNcgoWCtwnG4c-ElR7pzffKqG9-1PprYMJ8cJMBuMwrK_Uq-LGJEw4H7y6MzRfZI53C83A-qRD0Tq32bbPb9GNQ79s8xLxHDD16_RS91g/s450/job_teacher_woman.png',
 office:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_cFaBceKfQKC-T5G51esr4mFy4hlNHlSHT7yItjblEsl2bZTtn7bVSdt0YaDuMCrQHzwWzODvRwRTNeZhfzC9Km-VSLcrDoCZfYGiKjmZNk4C_6ZPdpJxBnQ2Ge0uK-qFgB2IGdzdOrqJ/s400/kaisya_woman.png',
 technologist:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtvoVlGk_EhVUs-_-OpfhwsZfY1hKEQZEYOiOBffH52ijMU5Yjh1Xa40woiy_bPF8EPB3HWhwRzTR6R1OrbjDMXyLrmr8knDUgajd7y2r2JzYjeMoOLmWk2AuDloDEEX9rasicthjmoYMY/s400/computer_programming_woman.png',
 cook:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhXjuPgTPs_uHzYUUstBjv3Bet85oV6zN0_bqPGOd-VyPBnfVKsr2udMhyp0_yZA-QxluvUV87gsbE4BL-w6ROwDYJjRb06-T49FRi4dcLZeRmK7s7d9r1gdpVx7JiXbRMHS2vt73_Gj7s/s500/job_chef_woman.png',
 scientist:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiD6zsgofknKNUiOYtep21ykPeN7Tpk14-s9yfpHTZ-N5ZlcRef_ik-3cNaGT0VSGSXKCNZkvDU35Se1gJp0mxzauOdDMNMHh7Am79WEV90BWGU7tt8i4xhFjnyW9lFEYuZyEWFqOLvjPz7/s450/job_scientist_woman.png',
 police:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgzOd1FgPAq7VbyZlsy_bPdkkR8hLknpLU86J0TUoIP8kYoTl3uwM9z0XDsbNhh0GIOsZVkXww83HPZAb2P6aXf2JnxubXntF9axvQXRcBqOxdXxkfT2-BErXwVa8jZ3w9rRzJ9fHdmLiE/s450/job_police_man.png',
 dog:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiiCep356zNVAeR-4r1V3dGYiquyg8clI8DWQocjPgodXO5XENIVyEpg91iXMFdmfiEPZGXtzzR5MU9jc4PmtiRb1zco6UhyphenhyphennOUNUUbSsUt3vVFF5SE01mpLupgecjE7vKxaWsU_5y0hcc/s400/animal_dog_osuwari.png',
 cat:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgy1hyphenhyphenHF631sgsjAsfjiJtzuE6dcw-sFOgOJ5gt9ovzqRdzMqNAFg9DVrpEkDooKDNSFGerioU3cN2EXTgBWnnbmxVD7aCzUf5fxGScZC59YuQ7tnk4h8kILzWP4RwViIVPfPwCvy14RzsB/s400/neko_osuwari.png'
};
SK.JOBIMG={'がくせい':'student','かいしゃいん':'office','エンジニア':'technologist','せんせい':'teacher','きょうし':'teacher','いしゃ':'doctor','ぎんこういん':'office'};
SK.jobPic=(jp,emo,cls='')=>SK.pic(SK.JOBIMG[jp]||'',emo,cls);
SK.FLAG=c=>`https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.3.2/flags/4x3/${c}.svg`;
SK.pic=(src,emoji,cls='')=>`<span class="sk-picbox ${cls}">${src?`<img src="${SK.IMG[src]||src}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="sk-emo">${emoji||''}</span></span>`;
SK.flag=c=>`<img class="sk-flag" src="${SK.FLAG(c)}" alt="" loading="lazy">`;
/* ○ / × marks */
SK.ox=v=>`<span class="sk-ox ${v?'o':'x'}" aria-label="${v?'yes':'no'}">${v?'○':'×'}</span>`;
/* analog clock */
SK.clock=(h,m,label)=>{const a=(m/60)*360,b=((h%12)/12)*360+(m/60)*30;const tick=[...Array(12)].map((_,i)=>{const r=i*30*Math.PI/180;return `<line x1="${50+40*Math.sin(r)}" y1="${50-40*Math.cos(r)}" x2="${50+44*Math.sin(r)}" y2="${50-44*Math.cos(r)}" stroke="#7d6a74" stroke-width="${i%3?1.5:3}"/>`}).join('');return `<span class="sk-clock"><svg viewBox="0 0 100 100" aria-label="${h}:${String(m).padStart(2,'0')}"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#bd5f88" stroke-width="4"/>${tick}<line x1="50" y1="50" x2="${50+24*Math.sin(b*Math.PI/180)}" y2="${50-24*Math.cos(b*Math.PI/180)}" stroke="#403844" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+36*Math.sin(a*Math.PI/180)}" y2="${50-36*Math.cos(a*Math.PI/180)}" stroke="#bd5f88" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#403844"/></svg>${label?`<small>${label}</small>`:''}</span>`;};
/* person card used as a picture cue */
SK.person=(p,extra='')=>`<span class="sk-person">${SK.pic(p.img,p.emoji||'🧑')}${p.name?`<span class="sk-pname"><span class="sk-j" lang="ja">${esc(p.name)}</span><span class="romaji sk-r">${esc(p.ro||'')}</span></span>`:''}${p.flag?`<span class="sk-pflag">${SK.flag(p.flag)}</span>`:''}${p.job?(p.jobj&&SK.JOBIMG[p.jobj]?SK.jobPic(p.jobj,p.job,'sk-jobpic'):`<span class="sk-pjob">${p.job}</span>`):''}${p.age?`<span class="sk-page">${p.age}</span>`:''}${extra}</span>`;

/* ---------------- Japanese line rendering ---------------- */
const PK={wa:'は',ga:'が',o:'を',mo:'も',ni:'に',no:'の',to:'と',ka:'か',e:'へ',de:'で'};
const splitP=t=>{if(t.f)return [t];const w=t.r.split(' ');if(w.length<2)return [t];const last=w[w.length-1].replace(/[.?!]$/,'');const k=PK[last];if(!k)return [t];const m=t.j.match(/^(.*?)(.)([。、？！?…]*)$/);if(!m||m[2]!==k||!m[1])return [t];return [{j:m[1],r:w.slice(0,-1).join(' '),f:''},{j:m[2]+m[3],r:last,f:'p'}];};
/* split a trailing です off a word so that です always stands on its own (e.g. エマです → エマ | です) */
const splitD=t=>{const w=t.r.split(' ');if(w.length<2||/k/.test(t.f))return [t];if(w[w.length-1].replace(/[.?!]$/,'')!=='desu')return [t];const m=t.j.match(/^(.+?)(です)([。、？！?]*)$/);if(!m||/ない$/.test(m[1]))return [t];return [{j:m[1],r:w.slice(0,-1).join(' '),f:t.f},{j:m[2]+m[3],r:'desu',f:''}];};
SK.tokens=str=>String(str).trim().split(/\s+/).map(t=>{let flag='';const m=t.match(/\/([pkqx]{1,2})$/);if(m){flag=m[1];t=t.slice(0,-(m[1].length+1));}const i=t.indexOf('=');return {j:i<0?t:t.slice(0,i),r:i<0?'':t.slice(i+1).replace(/_/g,' '),f:flag};}).flatMap(splitP).flatMap(splitD);
const fcls=f=>[...f].map(c=>' sk-'+c).join('');
const chunk=t=>`<span class="sk-c${fcls(t.f)}"><span class="sk-j" lang="ja">${esc(t.j)}</span><span class="romaji sk-r">${esc(t.r)||'&nbsp;'}</span></span>`;
SK.jp=(str,cls='')=>`<span class="sk-chunks ${cls}">${SK.tokens(str).map(chunk).join('')}</span>`;
SK.plain=str=>SK.tokens(str).map(t=>t.j).join('');
/* audio: removed (teacher will add recorded audio later) */
const sayBtn=()=>'';
SK.sayBtn=sayBtn;
SK.line=(str,en='',cls='')=>`<div class="sk-line ${cls}"><div class="sk-exrow">${SK.jp(str)}</div>${en?`<div class="sk-en">${en}</div>`:''}</div>`;
SK.ex=(str,en='')=>`<div class="sk-line"><div class="sk-exrow">${SK.jp(str)}</div>${en?`<div class="sk-en">${en}</div>`:''}</div>`;

/* ---------------- layout helpers ---------------- */
SK.panel=(label,title,body,cls='')=>`<section class="sk-panel ${cls}">${label?`<div class="sk-label">${label}</div>`:''}${title?`<h2 class="sk-h2">${title}</h2>`:''}${body}</section>`;
SK.head=(title,sub,kicker)=>`<div class="sk-head">${kicker?`<div class="sk-kicker">${kicker}</div>`:''}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>`;
SK.note=(html,cls='')=>`<div class="sk-note ${cls}"><div>${html}</div></div>`;
SK.warn=(html)=>`<div class="sk-note sk-warn"><b class="sk-bang">!</b><div>${html}</div></div>`;
SK.order=(rows)=>`<div class="sk-order">${rows.map(([lab,blocks])=>`<div class="sk-order-row"><div class="sk-order-lab">${lab}</div><div class="sk-order-blocks">${blocks.map(([t,c])=>`<span class="sk-blk ${c||''}">${t}</span>`).join('<span class="sk-plus">→</span>')}</div></div>`).join('')}</div>`;
SK.table=(head,rows)=>`<div class="sk-tablewrap"><table class="sk-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${/=/.test(c)?SK.jp(c):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
SK.dialog=(lines)=>`<div class="sk-dialog">${lines.map(([who,str,en])=>`<div class="sk-turn ${who==='⭐'||who==='You'?'me':''}"><span class="sk-spk">${who}</span><div>${SK.ex(str,en)}</div></div>`).join('')}</div>`;
SK.vcards=(list,dir)=>`<div class="sk-vgrid">${list.map(([j,en,emo,img])=>`<div class="sk-vcard">${SK.pic(img?(SK.IMG[img]?img:(img.startsWith('@')?'assets/'+img.slice(1)+'.png':(img.includes('/')?img:'assets/'+dir+'/'+img+'.png'))):'',emo)}<div class="sk-vtext">${SK.jp(j)}<div class="sk-ven">${en}</div></div></div>`).join('')}</div>`;
SK.read=(list,title='Read aloud')=>`<section class="sk-set sk-s1"><div class="sk-set-head"><span class="sk-stage">STEP 1 · Read &amp; understand</span></div><h2 class="sk-h2">${title}</h2><p class="sk-intro">Read each sentence aloud. Check the romaji and the English. Look at the coloured parts.</p><ol class="sk-readlist">${list.map(([j,en])=>`<li>${SK.ex(j,en)}</li>`).join('')}</ol></section>`;
SK.teachPage=(title,sub,body,kicker)=>`<div class="sk-root">${SK.head(title,sub,kicker)}${body}</div>`;
SK.legend=()=>`<div class="sk-legend"><span class="sk-c sk-p"><span class="sk-j">は</span><span class="sk-lgl">particle</span></span><span class="sk-c sk-k"><span class="sk-j">ません</span><span class="sk-lgl">changing part</span></span><span class="sk-c sk-q"><span class="sk-j">なん</span><span class="sk-lgl">question word</span></span><span class="sk-c sk-x"><span class="sk-j">よじ</span><span class="sk-lgl">special reading</span></span></div>`;

/* ---------------- practice engine ---------------- */
const STAGES={
 '1':['STEP 1 · Read & understand','sk-s1'],'2':['STEP 2 · Sentence building','sk-s2'],'3':['STEP 3 · Make sentences from cues','sk-s3'],'4':['STEP 4 · Make your own sentences','sk-s4'],
 'D':['Pattern drill','sk-sd'],'T':['Communication','sk-st'],'R':['Review','sk-sr'],'H':['Homework','sk-sh'],'C':['Check','sk-s1']};
SK.STAGES=STAGES;
let uid=0;
function seededShuffle(n,seed){const a=[...Array(n).keys()];let s=seed*9301+49297;for(let i=n-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.every((v,i)=>v===i)&&n>1)a.push(a.shift());return a;}
const reveal=(label,inner)=>`<div class="sk-reveal"><button class="sk-btn ghost sk-show" data-sk="reveal">${label}</button><div class="sk-answer" hidden>${inner}</div></div>`;
const own=()=>'';
const ans=(a,extra='',label='Answer')=>reveal(label,(Array.isArray(a)?a:[a]).map(x=>Array.isArray(x)?SK.line(x[0],x[1]||''):SK.line(x,'')).join('')+extra);
const words=(w,lab='Words')=>`<div class="sk-words">${lab?`<span class="sk-wlab">${lab}</span>`:''}${(typeof w==='string'?SK.tokens(w):w).map(t=>`<span class="sk-word${fcls(t.f)}"><span class="sk-j" lang="ja">${esc(t.j)}</span><span class="romaji sk-r">${esc(t.r)}</span></span>`).join('')}</div>`;
const frame=f=>`<div class="sk-frame">${f}</div>`;
const num=n=>`<span class="sk-n">${n}</span>`;
/* symbols: what kind of sentence to make */
const SYMS={o:['○','sk-sym o','Yes / affirmative'],x:['×','sk-sym x','Negative'],q:['？','sk-sym q','Question'],past:['⏪','sk-sym p','Past'],qa:['？→💬','sk-sym q','Ask & answer']};
SK.sym=k=>{const s=SYMS[k];return s?`<span class="${s[1]}" title="${s[2]}">${s[0]}</span>`:'';};
const firstA=a=>{const x=Array.isArray(a)?a[0]:a;return Array.isArray(x)?x[0]:x;};
const allA=a=>(Array.isArray(a)?a:[a]).map(x=>Array.isArray(x)?x[0]:x).join(' ');
SK.autoSyms=a=>{const t=SK.plain(firstA(a)),all=SK.plain(allA(a));const out=[];const lines=(Array.isArray(a)?a:[a]).length;
 if(/か[。？]?$/.test(t))out.push(lines>1?'qa':'q');
 if(/ませんでした|なかった|じゃなかった/.test(t)){out.push('past','x');}
 else{if(/ません(?!か)|ない|じゃありません/.test(t))out.push('x');if(/ました|でした|かった/.test(t))out.push('past');}
 return out;};
/* words from the answer: content words only, endings back to the base form, shuffled */
SK.autoWords=a=>{const raw=SK.tokens(allA(a));const toks=[];for(let i=0;i<raw.length;i++){const t=raw[i],u=raw[i+1];if(u&&!t.f&&u.f.includes('k')&&/^(ます|ません|ました|ませんでした|ましたか|ますか|ませんか)[。？]*$/.test(u.j)){toks.push({j:t.j+'ます',r:t.r.replace(/ $/,'')+'masu',f:''});i++;}else toks.push(t);}const out=[];const seen=new Set();
 for(const t of toks){if(t.f.includes('p'))continue;let j=t.j.replace(/[。、？！?…]/g,''),r=t.r.replace(/[.?!…]/g,'').trim();
  if(!j||/^(です|ですか|か|はい|いいえ|ええ|___|〜|\.\.\.)$/.test(j)||/_{2,}|＿/.test(j))continue;
  if(/^(ます|ません|ました|ませんでした|ましたか|ますか|ませんか|ましょう|ましょうか)$/.test(j))continue;
  if(/^(じゃありません|じゃないです|じゃなかったです|でした|ありません)$/.test(j))continue;
  let m;
  if((m=j.match(/^(.*?)(ませんでした|ましたか|ました|ません|ますか|ませんか|ましょうか|ましょう|ます)$/))&&m[1]){j=m[1]+'ます';r=r.replace(/ (?=masu|masen|mashita|mash)/,' ').replace(/(masen deshita|mashita ka|mashita|masen ka|masen|masu ka|mashō ka|mashō|masu)$/,'masu');}
  else if((m=j.match(/^(.*?)(くなかったです|くないです|かったです|くない|かった)$/))&&m[1]){j=(m[1]==='よ'?'い':m[1])+'い';r=r.replace(/(ku nakatta desu|ku nai desu|katta desu|ku nai|katta)$/,'i').replace(/^yo i$/,'ii').replace(/ /g,'');}
  else if((m=j.match(/^(.*?)(じゃなかったです|じゃないです|じゃありません|でした|です|ですか)$/))&&m[1]){j=m[1];r=r.replace(/ ?(ja nakatta desu|ja nai desu|ja arimasen|deshita|desu ka|desu)$/,'');}
  else if(/^(じゃありません|じゃないです|でした|じゃなかったです)$/.test(j))continue;
  if(/^.+な$/.test(j)&&/ na$/.test(r)){j=j.slice(0,-1);r=r.slice(0,-3);}
  if(!j||seen.has(j))continue;seen.add(j);out.push({j,r,f:''});}
 const ord=seededShuffle(out.length,out.length*3+out.map(x=>x.j.length).join('').length);return ord.map(i=>out[i]);};
const cueBox=(it,auto)=>{const syms=(it.sym||SK.autoSyms(it.a)).map(SK.sym).join('');const w=it.w?words(it.w):(auto&&!it.nowords?words(SK.autoWords(it.a)):'');return `<div class="sk-cuebox">${it.pic?`<div class="sk-cuepic">${it.pic}</div>`:''}${syms?`<div class="sk-syms">${syms}</div>`:''}${it.show?`<div class="sk-mini">${it.en}</div>`:''}</div>${w}${it.f?frame(it.f):''}`;};
const ITEMS={
 /* choose (quick understanding check) */
 mc(it,n){return `<div class="sk-item" data-kind="mc"><div class="sk-q">${num(n)}<div class="sk-qtext">${it.q}${it.s?SK.line(it.s,it.en||''):''}</div></div><div class="sk-opts">${it.o.map((o,i)=>`<button class="sk-opt" data-sk="mc" data-ok="${i===it.a?1:0}">${o.startsWith('!')?esc(o.slice(1)):/=|[ぁ-ヶ]/.test(o)?SK.jp(o):o}</button>`).join('')}</div><div class="sk-fb" hidden data-why="${esc(it.why||'')}"></div></div>`},
 /* STEP 2 · put the pieces in order */
 build(it,n){const isP=t=>/^[。、？！?]+$/.test(t.j);const toks=SK.tokens(it.t).filter(t=>!isP(t)),extra=it.x?SK.tokens(it.x):[];const all=toks.concat(extra);const order=seededShuffle(all.length,(uid++)+all.length*7);return `<div class="sk-item" data-kind="build" data-ans="${toks.map((_,i)=>i).join(',')}"><div class="sk-q">${num(n)}<div class="sk-qtext">${it.cue?`<span class="sk-cue">${it.cue}</span>`:''}<b>${it.en}</b></div></div><div class="sk-bank">${order.map(i=>`<button class="sk-tile${fcls(all[i].f)}" data-sk="tile" data-i="${i}"><span class="sk-j" lang="ja">${esc(all[i].j)}</span><span class="romaji sk-r">${esc(all[i].r)||'&nbsp;'}</span></button>`).join('')}</div><div class="sk-slot" aria-live="polite"><span class="sk-ph">Tap the pieces in order ↑</span></div><div class="sk-row"><button class="sk-btn" data-sk="check">Check</button><button class="sk-btn ghost" data-sk="reset">Start again</button><button class="sk-btn ghost" data-sk="showbuild">Answer</button></div><div class="sk-fb" hidden></div><div class="sk-model" hidden>${SK.line(it.t,it.en)}</div></div>`},
 /* STEP 3 · picture / symbol / word cues → say the sentence */
 pd(it,n){return `<div class="sk-item sk-pd" data-kind="pd"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue">${cueBox(it,false)}</div><div class="sk-pdbtn">${''}</div></div>${ans(it.a,it.why?`<div class="sk-why">${it.why}</div>`:'')}</div>`},
 cue(it,n){return ITEMS.pd(Object.assign({},it,{w:it.w||(it.pic&&!it.auto?'':(SK.autoWords(it.a).length?SK.autoWords(it.a):''))}),n)},
 /* drill with a model sentence */
 drill(it,n){return `<div class="sk-item sk-pd" data-kind="drill"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue">${it.m?`<div class="sk-modelline"><span class="sk-mlab">Model</span>${SK.line(it.m[0],it.m[1]||'')}</div><div class="sk-arrowdown">↓</div>`:''}${cueBox(it,false)}</div></div>${ans(it.a,it.why?`<div class="sk-why">${it.why}</div>`:'')}</div>`},
 /* change a sentence */
 trans(it,n){const k=/negative/.test(it.how)?'x':/question/.test(it.how)?'q':/past/.test(it.how)?'past':'';return `<div class="sk-item sk-pd" data-kind="trans"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue">${SK.line(it.s,it.en||'')}<div class="sk-syms">${k?SK.sym(k):''}<span class="sk-chip">${it.how}</span></div></div></div>${ans([[it.a,it.aen||'']])}</div>`},
 /* recall: emoji cue + words (no English sentence to translate) */
 recall(it,n){return ITEMS.pd({pic:it.cue?`<span class="sk-bigemo">${it.cue}</span>`:'',w:SK.autoWords(it.a),a:it.a,why:it.why},n)},
 /* STEP 4 · about yourself (say it) */
 own(it,n){return `<div class="sk-item sk-pd sk-ownitem" data-kind="own"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue"><b class="sk-target">${it.en}</b>${it.w?words(it.w):''}${it.f?frame(it.f):''}</div></div>${reveal('Example',(Array.isArray(it.a)?it.a:[it.a]).map(x=>Array.isArray(x)?SK.line(x[0],x[1]||''):SK.line(x,'')).join('')+`<div class="sk-why">Use your own information.</div>`)}</div>`},
 /* STEP 4 · make a question to ask */
 ask(it,n){return `<div class="sk-item sk-pd sk-ownitem" data-kind="ask"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue"><b class="sk-target">${it.en}</b>${it.w?words(it.w):''}</div></div>${reveal('Example',SK.line(it.a,'')+(it.why?`<div class="sk-why">${it.why}</div>`:''))}</div>`},
 /* communication: answer a question */
 qa(it,n){return `<div class="sk-item sk-pd sk-qa" data-kind="qa"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue"><div class="sk-who">${it.who||'Teacher asks'}</div>${it.pic?`<div class="sk-cuepic">${it.pic}</div>`:''}${SK.ex(it.q,it.en)}</div></div>${reveal('Example answer',(Array.isArray(it.m)?it.m:[it.m]).map(m=>SK.line(m[0],m[1]||'')).join('')+(it.tip?`<div class="sk-why">${it.tip}</div>`:''))}</div>`},
 /* listening */
 listen(it,n){return `<div class="sk-item sk-pd" data-kind="listen"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue"><b class="sk-target">${it.en}</b></div></div>${ans([[it.a,it.aen||'']])}</div>`},
 /* read aloud (homework) */
 read(it,n){return `<div class="sk-item sk-pd" data-kind="read"><div class="sk-pdrow">${num(n)}<div class="sk-pdcue">${SK.ex(it.s,it.en||'')}</div></div></div>`}
};
SK.ITEMS=ITEMS;
SK.set=s=>{const [sn,sc]=STAGES[s.stage]||STAGES['1'];return `<section class="sk-set ${sc}"><div class="sk-set-head"><span class="sk-stage">${s.label||sn}</span>${s.mode?`<span class="sk-mode ${s.mode}">${s.mode==='self'?'Self-study':'In class'}</span>`:''}<button class="sk-btn ghost sm sk-showall" data-sk="showall">Show all answers</button></div><h2 class="sk-h2">${s.sym?s.sym.map(SK.sym).join('')+' ':''}${s.title}</h2>${s.intro?`<p class="sk-intro">${s.intro}</p>`:''}${s.frame||s.model?`<div class="sk-howto">${s.frame?`<div><span class="sk-mlab">Pattern</span>${frame(s.frame)}</div>`:''}${s.model?`<div class="sk-howex"><span class="sk-mlab">Example</span>${s.modelpic?`<span class="sk-cuepic">${s.modelpic}</span>`:''}${SK.ex(s.model[0],s.model[1]||'')}</div>`:''}</div>`:''}${s.teach||''}<div class="sk-items">${(s.items||[]).map((it,i)=>ITEMS[it.k](it,i+1)).join('')}</div>${s.after||''}</section>`;};
SK.practicePage=(title,sub,sets,kicker)=>`<div class="sk-root">${SK.head(title,sub,kicker)}${sets.map(SK.set).join('')}</div>`;

/* ---------------- interactions (delegated) ---------------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-sk]');if(!b)return;const item=b.closest('.sk-item');const kind=b.dataset.sk;
 if(kind==='mc'){if(item.dataset.done)return;const ok=b.dataset.ok==='1';item.querySelectorAll('.sk-opt').forEach(x=>x.classList.remove('right','wrong'));b.classList.add(ok?'right':'wrong');const fb=item.querySelector('.sk-fb');fb.hidden=false;fb.className='sk-fb '+(ok?'good':'bad');fb.textContent=(ok?'✓ Correct. ':'Not quite — try again. ')+(ok?fb.dataset.why:'');if(ok)item.dataset.done=1;return;}
 if(kind==='tile'){const slot=item.querySelector('.sk-slot');slot.querySelector('.sk-ph')?.remove();const c=b.cloneNode(true);c.dataset.sk='untile';c.dataset.from=b.dataset.i;slot.append(c);b.disabled=true;item.querySelector('.sk-fb').hidden=true;return;}
 if(kind==='untile'){const i=b.dataset.from;item.querySelector(`.sk-bank [data-i="${i}"]`).disabled=false;b.remove();if(!item.querySelector('.sk-slot [data-from]'))item.querySelector('.sk-slot').innerHTML='<span class="sk-ph">Tap the pieces in order ↑</span>';return;}
 if(kind==='reset'){item.querySelector('.sk-slot').innerHTML='<span class="sk-ph">Tap the pieces in order ↑</span>';item.querySelectorAll('.sk-bank button').forEach(x=>x.disabled=false);item.querySelector('.sk-fb').hidden=true;item.querySelector('.sk-model').hidden=true;return;}
 if(kind==='showbuild'){const m=item.querySelector('.sk-model');m.hidden=!m.hidden;b.classList.toggle('open',!m.hidden);return;}
 if(kind==='check'){const got=[...item.querySelectorAll('.sk-slot [data-from]')].map(x=>x.dataset.from);const ans=item.dataset.ans.split(',');const toks=[...item.querySelectorAll('.sk-bank button')].reduce((m,x)=>(m[x.dataset.i]=x.querySelector('.sk-j').textContent,m),{});const ok=got.length===ans.length&&got.every((g,i)=>toks[g]===toks[ans[i]]);const fb=item.querySelector('.sk-fb');fb.hidden=false;fb.className='sk-fb '+(ok?'good':'bad');fb.textContent=ok?'✓ Correct! Now read it aloud.':(got.length<ans.length?'Not finished yet — keep adding pieces.':'Check the order. Remember: the ending (です / verb) comes last.');item.querySelector('.sk-model').hidden=!ok;return;}
 if(kind==='reveal'){const a=b.nextElementSibling;a.hidden=!a.hidden;b.classList.toggle('open',!a.hidden);return;}
 if(kind==='showall'){const set=b.closest('.sk-set');const open=b.dataset.open!=='1';set.querySelectorAll('.sk-reveal').forEach(r=>{const a=r.querySelector('.sk-answer'),bt=r.querySelector('.sk-show');a.hidden=!open;bt.classList.toggle('open',open);});set.querySelectorAll('.sk-item[data-kind=build] .sk-model').forEach(m=>m.hidden=!open);b.dataset.open=open?'1':'';b.textContent=open?'Hide all answers':'Show all answers';return;}
 if(kind==='rate'){const row=b.closest('.sk-cando');row.querySelectorAll('[data-sk="rate"]').forEach(x=>x.classList.toggle('on',x===b));try{localStorage.setItem(row.dataset.key,b.dataset.v)}catch(_){ }SK.updateSummary();return;}
 if(kind==='jump'){SK.jump(b.dataset.title);return;}
 if(kind==='print'){window.print();return;}
});
document.addEventListener('input',e=>{if(e.target.matches('.sk-own textarea')){e.target.style.height='auto';e.target.style.height=e.target.scrollHeight+'px';}});
SK.jump=title=>{const btn=[...document.querySelectorAll('#chapterNav button')].find(x=>x.dataset.t===title||x.textContent.replace(/^\s*\d+\s*/,'').trim().startsWith(title));if(btn){btn.click();window.scrollTo(0,0);}};

/* ---------------- goals / can-do / homework ---------------- */
SK.goalsPage=code=>{const L=SK.LESSONS[code],C=SK.COURSE.find(c=>c.code===code);return `<div class="sk-root">${SK.head(`Lesson ${code} · ${C.title}`,C.theme,'Lesson goals')}
<div class="sk-goals">
 <section class="sk-panel sk-learn"><div class="sk-label">What you will learn</div><ul>${L.learn.map(([pat,txt])=>`<li>${pat?`<span class="sk-pat">${SK.jp(pat)}</span>`:''}<span>${txt}</span></li>`).join('')}</ul></section>
 <section class="sk-panel sk-able"><div class="sk-label">By the end of this lesson, you will be able to…</div><ol>${L.cando.map(c=>`<li>${c.text}${c.ex?`<div class="sk-goal-ex">${SK.line(c.ex[0],c.ex[1])}</div>`:''}</li>`).join('')}</ol></section>
</div>
${L.builds?SK.panel('You will use again','From earlier lessons',`<div class="sk-recycle">${L.builds.map(([p,t])=>`<span class="sk-rc">${SK.jp(p)}<small>${t}</small></span>`).join('')}</div>`):''}
${SK.panel('How to read this material','Colour code',SK.legend()+`<p class="sk-small">Romaji is always directly under the Japanese. Turn it off with the <b>Romaji</b> button when you are ready.</p>`)}
${SK.panel('Lesson flow','',`<div class="sk-route">${['Goals','Vocabulary & Grammar','Practice','Communication','Can-do check','Homework'].map((r,i)=>`<div class="sk-step"><b>${i+1}</b><span>${r}</span></div>`).join('')}</div>`)}
</div>`;};
SK.candoPage=code=>{const L=SK.LESSONS[code];return `<div class="sk-root">${SK.head('Can-do check','Test yourself without looking. Then rate each goal honestly.','Check')}
${SK.note('Try each task <b>aloud first</b> — with romaji off if you can. Open the answer only after you try. Your ratings are saved in this browser.')}
${L.cando.map((c,k)=>{const key=`sk-cando-${code}-${k}`;let v='';try{v=localStorage.getItem(key)||''}catch(_){}return `<section class="sk-panel sk-cando" data-key="${key}" data-title="${esc(c.page||'')}"><div class="sk-label">Goal ${k+1}</div><h2 class="sk-h2">I can ${c.text.replace(/^./,m=>m.toLowerCase()).replace(/\byourself\b/g,'myself').replace(/\byour\b/g,'my').replace(/\byou\b/g,'I')}</h2><div class="sk-items">${c.test.map((t,j)=>ITEMS[t.k](t,j+1)).join('')}</div><div class="sk-rate"><span>How did it go?</span>${[['3','I can do it'],['2','With some help'],['1','Not yet']].map(([n,l])=>`<button class="sk-btn ghost${v===n?' on':''}" data-sk="rate" data-v="${n}">${l}</button>`).join('')}</div></section>`}).join('')}
<section class="sk-panel sk-summary" id="skSummary"></section>
</div>`;};
SK.updateSummary=()=>{const box=document.getElementById('skSummary');if(!box)return;const rows=[...document.querySelectorAll('.sk-cando')];const vals=rows.map(r=>{try{return localStorage.getItem(r.dataset.key)||''}catch(_){return ''}});const done=vals.filter(Boolean).length;const weak=rows.map((r,i)=>[r,vals[i]]).filter(([,v])=>v&&v!=='3');box.innerHTML=`<div class="sk-label">Your result</div><h2 class="sk-h2">${done}/${rows.length} goals rated</h2>`+(weak.length?`<p>Review these before the next lesson:</p><ul>${weak.map(([r])=>`<li>${r.querySelector('.sk-h2').textContent}${r.dataset.title?` <button class="sk-btn ghost sm" data-sk="jump" data-title="${esc(r.dataset.title)}">Go to “${esc(r.dataset.title)}”</button>`:''}</li>`).join('')}</ul>`:(done===rows.length?'<p>🌸 Great work — now do the Homework.</p>':'<p>Rate every goal to see what to review.</p>'));};
SK.homeworkPage=(code,sets,extra='')=>{const i=SK.COURSE.findIndex(c=>c.code===code),next=SK.COURSE[i+1];return `<div class="sk-root sk-hw">${SK.head(`Homework · Lesson ${code}`,'Do this after the lesson. Say every answer aloud first — no typing needed. New people and words, same grammar. Answers are hidden until you open them.','Homework')}
<div class="sk-hwbar"><span>Self-study · ${sets.reduce((a,s)=>a+s.items.length,0)} questions</span><button class="sk-btn ghost sm" data-sk="print">Print / save as PDF</button></div>
${(()=>{const L=SK.LESSONS[code];const ex=L.cando.filter(c=>c.ex&&c.ex[1]).map(c=>({k:'read',s:c.ex[0],en:c.ex[1]}));return ex.length?SK.set({stage:'1',mode:'self',label:'STEP 1 · Read aloud',title:'0 · Read each sentence aloud 3 times',intro:'Read with romaji first, then without.',items:ex}):''})()}${sets.map(s=>SK.set(Object.assign({mode:'self'},s,{label:(STAGES[s.stage]||STAGES.H)[0],items:s.items.map(it=>(it.k==='own'||it.k==='ask')?Object.assign({},it,{en:it.en.replace(/^Write/,'Say').replace(/ for your teacher/,' to ask your teacher')}):it)}))).join('')}
${extra}
<div class="sk-next">${next?`<a class="sk-btn" href="${next.file}">Next: Lesson ${next.code} · ${next.title} →</a>`:''}<a class="sk-btn ghost" href="index.html">Beginner home</a></div>
</div>`;};
new MutationObserver(()=>{const s=document.getElementById('skSummary');if(s&&!s.dataset.done){s.dataset.done=1;SK.updateSummary();}}).observe(document.documentElement,{childList:true,subtree:true});

/* ---------------- lesson shell ---------------- */
const GROUPS={goals:'Introduction',learn:'1 · Learn',practice:'2 · Practice',talk:'3 · Communication',check:'4 · Can-do check',hw:'5 · Self-study'};
SK.app=(cfg)=>{
 const {code,sections}=cfg;const C=SK.COURSE.find(c=>c.code===code);const ci=SK.COURSE.indexOf(C);
 document.title=`Lesson ${code} · ${C.title} · Sakura Japanese`;
 document.body.classList.add('sk-shell');
 document.body.innerHTML=`<header class="sk-top"><a class="sk-brand" href="index.html"><i>✿</i> Sakura Japanese</a><div class="sk-toptitle">Lesson ${code} · ${C.title}</div><div class="sk-topbtns"><button id="romajiToggle" class="sk-btn ghost" aria-pressed="true">Romaji: On</button><button id="enToggle" class="sk-btn ghost" aria-pressed="true">English: On</button><button id="guideButton" class="sk-btn ghost">Teacher guide</button></div></header>
 <div class="sk-progress"><span id="skBar"></span></div>
 <div class="sk-layout"><aside class="sk-side"><div class="sk-side-label">Lesson ${code}</div><div class="sk-side-title">${C.title}</div><nav id="chapterNav"></nav></aside>
 <main><div class="page"><nav class="sk-coursebar" aria-label="Course lessons"><a class="sk-map" href="index.html">✿ Beginner home</a>${SK.COURSE.map(c=>`<a href="${c.file}" class="${c.code===code?'on':''}" ${c.code===code?'aria-current="page"':''}>L${c.short}</a>`).join('')}</nav><div class="sk-mobile"><label for="chapterSelect">Jump to a section</label><select id="chapterSelect"></select></div><div id="lessonContent"></div>
 <div class="sk-bottom"><button id="previous" class="sk-btn ghost">← Previous</button><span id="pageCount"></span><button id="next" class="sk-btn">Next →</button></div>
 <div class="sk-lessonfoot">${ci>0?`<a href="${SK.COURSE[ci-1].file}">← Lesson ${SK.COURSE[ci-1].code}</a>`:'<span></span>'}<a href="index.html">Beginner home</a>${ci<SK.COURSE.length-1?`<a href="${SK.COURSE[ci+1].file}">Lesson ${SK.COURSE[ci+1].code} →</a>`:'<span></span>'}</div></div></main></div>
 <aside id="skGuide" class="sk-drawer" hidden><div class="sk-drawer-in"><button class="sk-btn ghost sm" id="skGuideClose">Close</button><div class="sk-label">Teacher guide</div><div id="guideContent"></div></div></aside>`;
 const nav=document.getElementById('chapterNav'),sel=document.getElementById('chapterSelect'),box=document.getElementById('lessonContent');
 let lastG='';nav.innerHTML=sections.map((s,i)=>{const g=s.g||'learn';const h=g!==lastG?`<div class="sk-navgroup g-${g}">${GROUPS[g]}</div>`:'';lastG=g;return h+`<button data-i="${i}" data-t="${esc(s.t)}" class="g-${g}"><span class="n">${String(i+1).padStart(2,'0')}</span><span>${s.t}</span></button>`}).join('');
 sel.innerHTML=sections.map((s,i)=>`<option value="${i}">${i+1} · ${GROUPS[s.g||'learn']} · ${s.t}</option>`).join('');
 let cur=0;
 const go=i=>{cur=Math.max(0,Math.min(sections.length-1,i));box.innerHTML=sections[cur].render();nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.i===cur));sel.value=cur;document.getElementById('pageCount').textContent=`${cur+1} / ${sections.length}`;document.getElementById('previous').disabled=cur===0;const nx=document.getElementById('next');nx.textContent=cur===sections.length-1?'Beginner home ✿':'Next →';document.getElementById('skBar').style.width=((cur+1)/sections.length*100)+'%';history.replaceState(null,'','#s'+(cur+1));try{localStorage.setItem('sk-page-'+code,cur)}catch(_){}if(!document.getElementById('skGuide').hidden)guide();window.scrollTo(0,0);};
 const guide=()=>{const s=sections[cur];document.getElementById('guideContent').innerHTML=`<p class="sk-small">${GROUPS[s.g||'learn']} · ${s.t}</p><p>${s.guide||'Ask for an answer aloud before opening any answer. Then ask the learner to read the model aloud.'}</p><h3>If the learner gets stuck</h3><ol><li>Point to the coloured part.</li><li>Give the first word only.</li><li>Model the sentence, hide it, ask again.</li></ol>`;};
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i);});
 sel.addEventListener('change',()=>go(+sel.value));
 document.getElementById('previous').onclick=()=>go(cur-1);
 document.getElementById('next').onclick=()=>{if(cur===sections.length-1){location.href='index.html';}else go(cur+1);};
 document.getElementById('guideButton').onclick=()=>{const d=document.getElementById('skGuide');d.hidden=!d.hidden;if(!d.hidden)guide();};
 document.getElementById('skGuideClose').onclick=()=>{document.getElementById('skGuide').hidden=true;};
 const tog=(id,key,cls,label)=>{let on=true;try{on=localStorage.getItem(key)!=='off'}catch(_){}const set=v=>{on=v;document.body.classList.toggle(cls,!on);const t=document.getElementById(id);t.textContent=label+': '+(on?'On':'Off');t.setAttribute('aria-pressed',on);try{localStorage.setItem(key,on?'on':'off')}catch(_){}};document.getElementById(id).onclick=()=>set(!on);set(on);};
 tog('romajiToggle','sk-romaji','no-romaji','Romaji');tog('enToggle','sk-english','no-english','English');
 document.addEventListener('keydown',e=>{if(e.target.closest('textarea,input,select'))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1);});
 const h=location.hash.match(/^#s(\d+)/);let start=h?+h[1]-1:0;if(!h){try{start=+(localStorage.getItem('sk-page-'+code)||0)}catch(_){}}
 go(start);
};


/* ---------------- country → nationality flip cards (from the original Lesson 1-1) ---------------- */
SK.COUNTRIES=[{"id": "jp", "country": "Japan", "jp": "にほん", "roma": "Nihon", "nat": "Japanese"}, {"id": "us", "country": "United States", "jp": "アメリカ", "roma": "Amerika", "nat": "American"}, {"id": "fr", "country": "France", "jp": "フランス", "roma": "Furansu", "nat": "French"}, {"id": "kr", "country": "South Korea", "jp": "かんこく", "roma": "Kankoku", "nat": "Korean"}, {"id": "cn", "country": "China", "jp": "ちゅうごく", "roma": "Chūgoku", "nat": "Chinese"}, {"id": "it", "country": "Italy", "jp": "イタリア", "roma": "Itaria", "nat": "Italian"}, {"id": "es", "country": "Spain", "jp": "スペイン", "roma": "Supein", "nat": "Spanish"}, {"id": "tw", "country": "Taiwan", "jp": "たいわん", "roma": "Taiwan", "nat": "Taiwanese"}, {"id": "ca", "country": "Canada", "jp": "カナダ", "roma": "Kanada", "nat": "Canadian"}, {"id": "mx", "country": "Mexico", "jp": "メキシコ", "roma": "Mekishiko", "nat": "Mexican"}, {"id": "uk", "country": "United Kingdom", "jp": "イギリス", "roma": "Igirisu", "nat": "British"}, {"id": "au", "country": "Australia", "jp": "オーストラリア", "roma": "Ōsutoraria", "nat": "Australian"}, {"id": "vn", "country": "Vietnam", "jp": "ベトナム", "roma": "Betonamu", "nat": "Vietnamese"}, {"id": "th", "country": "Thailand", "jp": "タイ", "roma": "Tai", "nat": "Thai"}, {"id": "id", "country": "Indonesia", "jp": "インドネシア", "roma": "Indoneshia", "nat": "Indonesian"}, {"id": "ph", "country": "Philippines", "jp": "フィリピン", "roma": "Firipin", "nat": "Filipino"}, {"id": "my", "country": "Malaysia", "jp": "マレーシア", "roma": "Marēshia", "nat": "Malaysian"}, {"id": "sg", "country": "Singapore", "jp": "シンガポール", "roma": "Shingapōru", "nat": "Singaporean"}, {"id": "in", "country": "India", "jp": "インド", "roma": "Indo", "nat": "Indian"}, {"id": "np", "country": "Nepal", "jp": "ネパール", "roma": "Nepāru", "nat": "Nepali"}, {"id": "bd", "country": "Bangladesh", "jp": "バングラデシュ", "roma": "Banguradeshu", "nat": "Bangladeshi"}, {"id": "pk", "country": "Pakistan", "jp": "パキスタン", "roma": "Pakisutan", "nat": "Pakistani"}, {"id": "lk", "country": "Sri Lanka", "jp": "スリランカ", "roma": "Suriranka", "nat": "Sri Lankan"}, {"id": "mm", "country": "Myanmar", "jp": "ミャンマー", "roma": "Myanmā", "nat": "Burmese"}, {"id": "kh", "country": "Cambodia", "jp": "カンボジア", "roma": "Kanbojia", "nat": "Cambodian"}, {"id": "la", "country": "Laos", "jp": "ラオス", "roma": "Raosu", "nat": "Lao"}, {"id": "mn", "country": "Mongolia", "jp": "モンゴル", "roma": "Mongoru", "nat": "Mongolian"}, {"id": "bt", "country": "Bhutan", "jp": "ブータン", "roma": "Būtan", "nat": "Bhutanese"}, {"id": "bn", "country": "Brunei", "jp": "ブルネイ", "roma": "Burunei", "nat": "Bruneian"}, {"id": "mv", "country": "Maldives", "jp": "モルディブ", "roma": "Morudibu", "nat": "Maldivian"}, {"id": "tl", "country": "Timor-Leste", "jp": "ひがしティモール", "roma": "Higashi Timōru", "nat": "Timorese"}, {"id": "kz", "country": "Kazakhstan", "jp": "カザフスタン", "roma": "Kazafusutan", "nat": "Kazakhstani"}, {"id": "uz", "country": "Uzbekistan", "jp": "ウズベキスタン", "roma": "Uzubekisutan", "nat": "Uzbekistani"}, {"id": "tr", "country": "Turkey", "jp": "トルコ", "roma": "Toruko", "nat": "Turkish"}, {"id": "ir", "country": "Iran", "jp": "イラン", "roma": "Iran", "nat": "Iranian"}, {"id": "sa", "country": "Saudi Arabia", "jp": "サウジアラビア", "roma": "Sauji Arabia", "nat": "Saudi"}, {"id": "ae", "country": "United Arab Emirates", "jp": "アラブしゅちょうこくれんぽう", "roma": "Arabu shuchōkoku renpō", "nat": "Emirati"}, {"id": "de", "country": "Germany", "jp": "ドイツ", "roma": "Doitsu", "nat": "German"}, {"id": "nl", "country": "Netherlands", "jp": "オランダ", "roma": "Oranda", "nat": "Dutch"}, {"id": "ch", "country": "Switzerland", "jp": "スイス", "roma": "Suisu", "nat": "Swiss"}, {"id": "se", "country": "Sweden", "jp": "スウェーデン", "roma": "Suwēden", "nat": "Swedish"}, {"id": "pl", "country": "Poland", "jp": "ポーランド", "roma": "Pōrando", "nat": "Polish"}, {"id": "pt", "country": "Portugal", "jp": "ポルトガル", "roma": "Porutogaru", "nat": "Portuguese"}, {"id": "ru", "country": "Russia", "jp": "ロシア", "roma": "Roshia", "nat": "Russian"}, {"id": "ua", "country": "Ukraine", "jp": "ウクライナ", "roma": "Ukuraina", "nat": "Ukrainian"}, {"id": "br", "country": "Brazil", "jp": "ブラジル", "roma": "Burajiru", "nat": "Brazilian"}, {"id": "pe", "country": "Peru", "jp": "ペルー", "roma": "Perū", "nat": "Peruvian"}, {"id": "ar", "country": "Argentina", "jp": "アルゼンチン", "roma": "Aruzenchin", "nat": "Argentinian"}, {"id": "co", "country": "Colombia", "jp": "コロンビア", "roma": "Koronbia", "nat": "Colombian"}, {"id": "nz", "country": "New Zealand", "jp": "ニュージーランド", "roma": "Nyū Jīrando", "nat": "New Zealander"}, {"id": "za", "country": "South Africa", "jp": "みなみアフリカ", "roma": "Minami Afurika", "nat": "South African"}, {"id": "eg", "country": "Egypt", "jp": "エジプト", "roma": "Ejiputo", "nat": "Egyptian"}, {"id": "ng", "country": "Nigeria", "jp": "ナイジェリア", "roma": "Naijeria", "nat": "Nigerian"}, {"id": "ke", "country": "Kenya", "jp": "ケニア", "roma": "Kenia", "nat": "Kenyan"}];
const fc=id=>id==='uk'?'gb':id;
const wbr=j=>esc(j).replace('アラブしゅちょうこくれんぽう','アラブ<wbr>しゅちょうこく<wbr>れんぽう');
SK.countryFlip=()=>{const cards=SK.COUNTRIES.map(c=>`<button class="sk-ccard" data-sk="cflip" data-id="${c.id}" data-search="${esc((c.country+' '+c.nat+' '+c.jp+' '+c.roma).toLowerCase())}"><img class="sk-flag big" src="${SK.FLAG(fc(c.id))}" alt="" loading="lazy"><span class="sk-cface"><span class="sk-j" lang="ja">${wbr(c.jp)}</span><span class="romaji sk-r">${c.roma}</span><span class="sk-ven">${c.country}</span></span><span class="sk-cback"><span class="sk-j" lang="ja">${wbr(c.jp)}<em>じん</em></span><span class="romaji sk-r">${c.roma}-jin</span><span class="sk-ven">${c.nat}</span></span></button>`).join('');
 return `<div class="sk-csearch"><label>Find your country · English, kana or romaji<input type="search" data-sk-search placeholder="Vietnam, タイ, Indo…"></label></div><div class="sk-cgrid">${cards}</div>`;};
SK.countryChange=id=>{const c=SK.COUNTRIES.find(x=>x.id===id)||SK.COUNTRIES[2];return `<div class="sk-change"><div class="sk-box"><div class="sk-label">Country</div><img class="sk-flag big" src="${SK.FLAG(fc(c.id))}" alt="">${SK.jp(c.jp+'='+c.roma)}<div class="sk-ven">${c.country}</div></div><div class="sk-bigarrow">→</div><div class="sk-box"><div class="sk-label">Add じん</div><span class="sk-chunks"><span class="sk-c"><span class="sk-j">${c.jp}</span><span class="romaji sk-r">${c.roma}</span></span><span class="sk-c sk-k"><span class="sk-j">じん</span><span class="romaji sk-r">jin</span></span></span><div class="sk-ven">${c.nat}</div></div></div>${SK.ex(`わたし=watashi は=wa/p ${c.jp}じん=${c.roma}-jin です。=desu`,`I’m ${c.nat}.`)}`;};
document.addEventListener('input',e=>{if(e.target.matches('[data-sk-search]')){const q=e.target.value.trim().toLowerCase();e.target.closest('.sk-root,.sk-panel').querySelectorAll('.sk-ccard').forEach(b=>b.hidden=!!q&&!b.dataset.search.includes(q));}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sk="cflip"]');if(!b)return;b.classList.toggle('flip');const out=document.getElementById('skChange');if(out)out.innerHTML=SK.countryChange(b.dataset.id);});

/* ---------------- person information card (from the original Lesson 1-1) ---------------- */
SK.JOBS={'がくせい':['gakusei','student'],'エンジニア':['enjinia','engineer'],'せんせい':['sensei','teacher'],'ぎんこういん':['ginkōin','bank employee'],'かいしゃいん':['kaishain','company employee'],'いしゃ':['isha','doctor']};
SK.profileCard=id=>{const p=SK.PEOPLE[id];const nat=SK.tokens(p.nat)[0],job=SK.tokens(p.jobw)[0];const c=SK.COUNTRIES.find(x=>x.id===p.flag)||{country:''};return `<div class="sk-pcard">${SK.pic(p.img,p.emoji||'🧑')}<div class="sk-pcname">${p.en}</div>${SK.jp(p.name+'さん='+p.ro+'-san')}<div class="sk-pcdiv"></div><div class="sk-pcrow"><img class="sk-flag" src="${SK.FLAG(fc(p.flag))}" alt=""><span class="sk-pclab">${c.country}</span></div>${SK.jp(nat.j+'='+nat.r)}<div class="sk-pcrow">${SK.jobPic(job.j,p.job,'sk-jobpic')}<span class="sk-pclab">${(SK.JOBS[job.j]||['',''])[1]}</span></div>${SK.jp(job.j+'='+job.r)}</div>`;};
SK.profileGrid=ids=>`<div class="sk-pgrid">${ids.map(SK.profileCard).join('')}</div>`;

/* ---------------- sentence maker: pick → see the cue → say it → check ---------------- */
SK.MK={};
SK.maker=(id,cfg)=>{SK.MK[id]=cfg;const st=cfg.slots.map(()=>0);return `<div class="sk-maker" data-mk="${id}" data-st="${st.join(',')}" data-mode="${cfg.modes?cfg.modes[0][0]:''}">${cfg.slots.map((sl,i)=>`<div class="sk-mkslot"><div class="sk-mklab">${sl.label}</div><div class="sk-mkopts">${sl.opts.map((o,k)=>`<button class="sk-mkopt${k===0?' on':''}" data-sk="mk" data-slot="${i}" data-v="${k}">${o.html}</button>`).join('')}</div></div>`).join('')}${cfg.modes?`<div class="sk-mkslot"><div class="sk-mklab">Make</div><div class="sk-mkopts">${cfg.modes.map(([m,l],k)=>`<button class="sk-mkopt mode${k===0?' on':''}" data-sk="mkmode" data-m="${m}">${l}</button>`).join('')}</div></div>`:''}<div class="sk-mkout">${SK.makerOut(id,st,cfg.modes?cfg.modes[0][0]:'')}</div></div>`;};
SK.makerOut=(id,st,mode)=>{const cfg=SK.MK[id];const sel=st.map((v,i)=>cfg.slots[i].opts[v]);const r=cfg.out(sel,mode);return `<div class="sk-mkcue">${r.cue||''}</div>${reveal('Answer',r.lines.map(([j,e])=>SK.line(j,e)).join(''))}`;};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sk="mk"],[data-sk="mkmode"]');if(!b)return;const box=b.closest('.sk-maker');const st=box.dataset.st.split(',').map(Number);
 if(b.dataset.sk==='mk'){st[+b.dataset.slot]=+b.dataset.v;box.dataset.st=st.join(',');b.parentElement.querySelectorAll('.sk-mkopt').forEach(x=>x.classList.toggle('on',x===b));}
 else{box.dataset.mode=b.dataset.m;b.parentElement.querySelectorAll('.sk-mkopt').forEach(x=>x.classList.toggle('on',x===b));}
 box.querySelector('.sk-mkout').innerHTML=SK.makerOut(box.dataset.mk,st,box.dataset.mode);});

/* =================================================================
   LESSON GOALS & CAN-DO DATA (used by lessons and the course map)
   ================================================================= */
const L={};SK.LESSONS=L;
/* ---------------- characters used across the course ---------------- */
SK.PEOPLE={
 sofia:{name:'ソフィア',ro:'Sofia',en:'Sofia',flag:'it',job:'🎓',jobw:'がくせい=gakusei',nat:'イタリアじん=Itaria-jin',age:24,img:'sofia'},
 adan:{name:'アダン',ro:'Adan',en:'Adán',flag:'es',job:'💻',jobw:'エンジニア=enjinia',nat:'スペインじん=Supein-jin',age:31,img:'adan'},
 park:{name:'パク',ro:'Paku',en:'Park',flag:'kr',job:'🧑‍🏫',jobw:'せんせい=sensei',nat:'かんこくじん=Kankoku-jin',age:32,img:'park'},
 leo:{name:'レオ',ro:'Reo',en:'Leo',flag:'fr',job:'🏦',jobw:'ぎんこういん=ginkōin',nat:'フランスじん=Furansu-jin',age:42,img:'leo'},
 kou:{name:'コウ',ro:'Kō',en:'Kou',flag:'cn',job:'💼',jobw:'かいしゃいん=kaishain',nat:'ちゅうごくじん=Chūgoku-jin',age:30,img:'kou'},
 liu:{name:'リュウ',ro:'Ryū',en:'Liu',flag:'tw',job:'💻',jobw:'エンジニア=enjinia',nat:'たいわんじん=Taiwan-jin',age:26,img:'technologist',emoji:'🧑'},
 max:{name:'マックス',ro:'Makkusu',en:'Max',flag:'ca',job:'🏦',jobw:'ぎんこういん=ginkōin',nat:'カナダじん=Kanada-jin',age:32,img:'office',emoji:'👨'},
 emma:{name:'エマ',ro:'Ema',en:'Emma',flag:'fr',job:'💻',jobw:'エンジニア=enjinia',nat:'フランスじん=Furansu-jin',age:28,img:'emma'},
 smith:{name:'スミス',ro:'Sumisu',en:'Mr. Smith',img:'smith'},
 maria:{name:'マリア',ro:'Maria',en:'Maria',img:'maria'},
 ali:{name:'アリ',ro:'Ari',en:'Ali',img:'ali'},
 /* homework characters */
 anna:{name:'アンナ',ro:'Anna',en:'Anna',flag:'de',job:'🩺',jobw:'いしゃ=isha',nat:'ドイツじん=Doitsu-jin',age:35,emoji:'👩‍⚕️'},
 lucas:{name:'ルーカス',ro:'Rūkasu',en:'Lucas',flag:'br',job:'🎓',jobw:'がくせい=gakusei',nat:'ブラジルじん=Burajiru-jin',age:20,emoji:'🧑‍🎓'},
 min:{name:'ミン',ro:'Min',en:'Minh',flag:'vn',job:'💼',jobw:'かいしゃいん=kaishain',nat:'ベトナムじん=Betonamu-jin',age:27,emoji:'👩‍💼'},
 tom:{name:'トム',ro:'Tomu',en:'Tom',flag:'us',job:'🧑‍🏫',jobw:'せんせい=sensei',nat:'アメリカじん=Amerika-jin',age:45,emoji:'👨‍🏫'},
 yuki:{name:'ゆき',ro:'Yuki',en:'Yuki',flag:'jp',job:'💻',jobw:'エンジニア=enjinia',nat:'にほんじん=Nihon-jin',age:29,emoji:'👩‍💻'}
};
SK.who=(id,opt={})=>{const p=SK.PEOPLE[id];return SK.person({img:p.img,emoji:p.emoji||'🧑',name:opt.noName?'':p.name+(opt.san===false?'':'さん'),ro:opt.noName?'':p.ro+(opt.san===false?'':'-san'),flag:opt.flag===false?'':(p.flag||''),job:opt.job===false?'':(p.job||''),jobj:p.jobw?SK.tokens(p.jobw)[0].j:'',age:opt.age?p.age:''},opt.extra||'');};

/* ---------- Lesson 1-1 ---------- */
L['1-1']={
 learn:[
  ['A=A は=wa/p B=B です=desu','“A is B” — the basic noun sentence'],
  ['フランス=Furansu じん=jin/k','Country + じん = nationality'],
  ['エマ=Ema さん=san/k','さん after other people’s names (never your own)'],
  ['じゃありません=ja_arimasen/k','“is not” (also じゃないです)'],
  ['です=desu か=ka/p','Yes/no questions, はい／いいえ'],
  ['おしごと=oshigoto は？=wa/p','Short questions: Noun + は？']],
 cando:[
  {text:'Say your name, nationality and occupation.',ex:['わたし=watashi は=wa/p エマ=Ema です。=desu','I’m Emma.'],page:'A は B です',
   test:[{k:'recall',en:'Introduce yourself: name, nationality and job (3 sentences).',a:'わたしは=watashi_wa エマです。=Ema_desu フランスじんです。=Furansu-jin_desu エンジニアです。=enjinia_desu',why:'Use your own information. You can drop わたしは after the first sentence.'}]},
  {text:'Introduce another person using さん.',ex:['ソフィアさん=Sofia-san は=wa/p がくせい=gakusei です。=desu','Sofia is a student.'],page:'Talking about others · さん',
   test:[{k:'recall',en:'Park (South Korea, teacher): say two sentences about him.',a:'パクさんは=Paku-san_wa かんこくじんです。=Kankoku-jin_desu せんせいです。=sensei_desu'}]},
  {text:'Correct wrong information with a negative sentence.',ex:['エミ=Emi じゃないです。=ja_nai_desu/k','I’m not Emi.'],page:'× Negative sentences',
   test:[{k:'trans',s:'レオさん=Reo-san は=wa/p せんせい=sensei です。=desu',en:'Leo is a teacher.',how:'Leo is a banker. Correct it.',a:'レオさんは=Reo-san_wa せんせい=sensei じゃありません。=ja_arimasen/k ぎんこういんです。=ginkōin_desu',aen:'Leo is not a teacher. He is a banker.'}]},
  {text:'Ask a yes/no question and answer it.',ex:['がくせい=gakusei です=desu か。=ka/p','Are you a student?'],page:'？ Questions & answers',
   test:[{k:'recall',en:'Ask: “Is Adán an engineer?”',a:'アダンさんは=Adan-san_wa エンジニア=enjinia です=desu か。=ka/p'},{k:'qa',q:'がくせい=gakusei です=desu か。=ka/p',en:'Are you a student?',m:[['はい、=hai がくせいです。=gakusei_desu','Yes, I am.'],['いいえ、=iie がくせい=gakusei じゃありません。=ja_arimasen','No, I’m not.']]}]},
  {text:'Greet someone for the first time and ask a question back.',ex:['さくらこさん=Sakurako-san は？=wa/p','How about you, Sakurako?'],page:'Role-play · first meeting',
   test:[{k:'recall',en:'Start a first meeting: “Nice to meet you. I’m ___. Pleased to meet you.”',a:'はじめまして。=hajimemashite ___です。=___desu よろしく=yoroshiku おねがいします。=onegai_shimasu'}]}],
 route:['See the A は B です pattern','Name → job → nationality','Talk about other people','Negative & questions','Practise, then a role-play'],
 homework:'<ul><li>Write 3 sentences about yourself and 3 about one character (name, nationality, job).</li><li>Make one sentence negative and one a question.</li><li>Read the goal conversation aloud twice — once with romaji, once without.</li></ul>'
};

/* ---------- Lesson 1-2 ---------- */
L['1-2']={
 learn:[
  ['も=mo/p','“also / too” — replaces は'],
  ['さくらだいがく=Sakura_daigaku の=no/p せんせい=sensei','の links two nouns: where you work or study'],
  ['だれ=dare/q どなた=donata/q','Who? (everyday / polite)'],
  ['なん=nan/q どこ=doko/q','What? Where? — questions for information'],
  ['なんさい=nan-sai/q','Ages: Number + さい (20 = はたち)'],
  ['そうですか=sō_desu_ka','Reacting and asking back to keep a conversation going']],
 builds:[['は=wa/p','topic'],['です=desu','ending'],['じゃありません=ja_arimasen','negative'],['ですか=desu_ka','question']],
 cando:[
  {text:'Say “me too” and “also” with も.',ex:['わたし=watashi も=mo/p がくせい=gakusei です。=desu','I’m a student too.'],page:'Say “also” · も',
   test:[{k:'trans',s:'リュウさん=Ryū-san は=wa/p エンジニア=enjinia です。=desu',en:'Liu is an engineer.',how:'Adán is an engineer too.',a:'アダンさん=Adan-san も=mo/p エンジニア=enjinia です。=desu'}]},
  {text:'Say where someone works or studies with の.',ex:['パクさん=Paku-san は=wa/p さくらだいがく=Sakura_daigaku の=no/p せんせい=sensei です。=desu','Park is a teacher at Sakura University.'],page:'Where you work or study · の',
   test:[{k:'recall',en:'“I’m a student at Sakura University.”',a:'わたしは=watashi_wa さくらだいがく=Sakura_daigaku の=no/p がくせいです。=gakusei_desu'}]},
  {text:'Ask someone’s name, job, origin, age and hobby.',ex:['しゅみ=shumi は=wa/p なん=nan/q です=desu か。=ka/p','What is your hobby?'],page:'Drill · make questions',
   test:[{k:'recall',en:'Ask: “What do you do?”',a:'おしごと=oshigoto は=wa/p なん=nan/q です=desu か。=ka/p'},{k:'recall',en:'Ask: “Where are you from?”',a:'しゅっしん=shusshin は=wa/p どこ=doko/q です=desu か。=ka/p'},{k:'recall',en:'Ask politely: “How old are you?”',a:'おいくつ=oikutsu/q です=desu か。=ka/p'}]},
  {text:'Answer those questions about yourself.',ex:['しゅみ=shumi は=wa/p りょうり=ryōri です。=desu','My hobby is cooking.'],page:'Ask & answer · profile cards',
   test:[{k:'qa',q:'しゅみ=shumi は=wa/p なん=nan/q です=desu か。=ka/p',en:'What is your hobby?',m:[['えいがです。=eiga_desu','Movies.']]},{k:'qa',q:'しゅっしん=shusshin は=wa/p どこ=doko/q です=desu か。=ka/p',en:'Where are you from?',m:[['フランスです。=Furansu_desu','I’m from France.']]}]},
  {text:'Keep a conversation going: ask back and react.',ex:['そう=sō です=desu か。=ka/p','Oh, I see.'],page:'Conversation · getting to know you',
   test:[{k:'qa',who:'Your partner says',q:'エンジニア=enjinia です。=desu',en:'I’m an engineer.',m:[['そうですか。=sō_desu_ka わたしも=watashi_mo エンジニアです。=enjinia_desu','Oh, I see. I’m an engineer too.'],['そうですか。=sō_desu_ka わたしは=watashi_wa がくせいです。=gakusei_desu','Oh, I see. I’m a student.']],tip:'React with そうですか, then add your own information.'}]}],
 route:['Add も and の','Who / what / where','Age and hobbies','Short exchanges','Whole conversation'],
 homework:'<ul><li>Write the five questions (name, job, origin, age, hobby) from memory.</li><li>Answer each one about yourself.</li><li>Practise the whole conversation, swapping roles.</li></ul>'
};

/* ---------- Lesson 2 ---------- */
L['2']={
 learn:[
  ['すし=sushi が=ga/p すき=suki です。=desu','“I like ~” — が marks the thing you like'],
  ['すきじゃないです=suki_ja_nai_desu/k','“I don’t like ~” and how strongly you feel'],
  ['すし=sushi と=to/p ラーメン=rāmen','と joins nouns: “A and B”'],
  ['ラーメン=rāmen も=mo/p','も adds one more thing you like'],
  ['にほん=Nihon の=no/p たべもの=tabemono','の: “Japanese food”, “French movies”'],
  ['なに=nani/q が=ga/p すきですか=suki_desu_ka','Ask “What do you like?” and “Do you like ~?”']],
 builds:[['です=desu ですか=desu_ka','ending & question'],['じゃないです=ja_nai_desu','negative'],['も=mo/p','also'],['の=no/p','link nouns']],
 cando:[
  {text:'Say what you like and don’t like.',ex:['ねこ=neko が=ga/p すき=suki です。=desu','I like cats.'],page:'Say “I like…” · が',
   test:[{k:'recall',en:'“I like coffee. I don’t like beer.”',a:'コーヒーが=kōhī_ga すきです。=suki_desu ビールが=bīru_ga すきじゃないです。=suki_ja_nai_desu'}]},
  {text:'Say how much you like something.',ex:['あまり=amari すきじゃないです。=suki_ja_nai_desu','I don’t like it very much.'],page:'Drill · negative sentences',
   test:[{k:'recall',en:'“I love cats.”',a:'ねこが=neko_ga だいすきです。=daisuki_desu'},{k:'recall',en:'“I don’t really like vegetables.”',a:'やさいが=yasai_ga あまり=amari すきじゃないです。=suki_ja_nai_desu'}]},
  {text:'List things with と and add more with も.',ex:['すし=sushi と=to/p ラーメン=rāmen が=ga/p すきです。=suki_desu','I like sushi and ramen.'],page:'Practice · と and も',
   test:[{k:'recall',en:'“I like dogs and rabbits. I like cats too.”',a:'いぬと=inu_to うさぎが=usagi_ga すきです。=suki_desu ねこも=neko_mo すきです。=suki_desu'}]},
  {text:'Ask what someone likes and answer.',ex:['のみもの=nomimono は=wa/p なに=nani/q が=ga/p すきですか。=suki_desu_ka','What drinks do you like?'],page:'Drill · questions & answers',
   test:[{k:'recall',en:'Ask: “What food do you like?”',a:'たべもの=tabemono は=wa/p なに=nani/q が=ga/p すきですか。=suki_desu_ka'},{k:'qa',q:'にほん=Nihon の=no/p アニメ=anime が=ga/p すきですか。=suki_desu_ka',en:'Do you like Japanese anime?',m:[['はい、=hai だいすきです。=daisuki_desu','Yes, I love it.'],['いいえ、=iie あまり=amari すきじゃないです。=suki_ja_nai_desu','No, not really.']]}]},
  {text:'Name at least 10 foods, drinks, animals or hobbies.',page:'Food & drinks',
   test:[{k:'recall',en:'Say 10 words from this lesson without looking. Then check the vocabulary pages.',a:'すし=sushi ラーメン=rāmen みず=mizu おちゃ=ocha いぬ=inu ねこ=neko えいが=eiga サッカー=sakkā …=…'}]}],
 route:['Review Lesson 1','Say “I like…”','Picture vocabulary','と · も · の','Ask and answer','Conversation'],
 homework:'<ul><li>Choose 10 words to remember (food, drinks, animals, interests).</li><li>Write 3 likes, 2 dislikes and 2 questions. Use と once and も once.</li><li>Ask someone (or your teacher) “〜はなにがすきですか” next lesson.</li></ul>'
};

/* ---------- Lesson 3-1 ---------- */
L['3-1']={
 learn:[
  ['たべます=tabemasu/k','10 everyday action verbs in the polite ます form'],
  ['パン=pan を=o/p たべます=tabemasu','を marks the thing you act on'],
  ['わたし=watashi は=wa/p パン=pan を=o/p たべます=tabemasu','Word order: Person は + Object を + Verb (verb last!)'],
  ['なに=nani/q を=o/p たべますか=tabemasu_ka','Ask “What do you eat / drink / watch?”'],
  ['テニス=tenisu を=o/p します=shimasu/k','します “do”: sports, study, games'],
  ['すき=suki が=ga/p ／ たべます=tabemasu を=o/p','が with すき, を with action verbs']],
 builds:[['は=wa/p','topic'],['が=ga/p すきです=suki_desu','likes'],['なに=nani/q','what'],['たべもの・のみもの=tabemono・nomimono','Lesson 2 words']],
 cando:[
  {text:'Use at least 10 action verbs in the ます form.',ex:['のみます=nomimasu','drink'],page:'10 action verbs',
   test:[{k:'recall',en:'Say the verbs: eat · drink · watch · listen · read · write · buy · make · speak · work',a:'たべます=tabemasu のみます=nomimasu みます=mimasu ききます=kikimasu よみます=yomimasu かきます=kakimasu かいます=kaimasu つくります=tsukurimasu はなします=hanashimasu はたらきます=hatarakimasu'}]},
  {text:'Say what you do: Person は Object を Verb.',ex:['わたし=watashi は=wa/p コーヒー=kōhī を=o/p のみます。=nomimasu','I drink coffee.'],page:'Object + を + verb',
   test:[{k:'recall',en:'“I read manga.”',a:'わたしは=watashi_wa まんが=manga を=o/p よみます。=yomimasu'},{k:'recall',en:'“Emma speaks Japanese.”',a:'エマさんは=Ema-san_wa にほんご=nihongo を=o/p はなします。=hanashimasu'}]},
  {text:'Ask what someone eats, drinks or watches, and answer.',ex:['なに=nani/q を=o/p のみますか。=nomimasu_ka','What do you drink?'],page:'Ask: なにを〜ますか',
   test:[{k:'qa',q:'なに=nani/q を=o/p みますか。=mimasu_ka',en:'What do you watch?',m:[['アニメを=anime_o みます。=mimasu','I watch anime.']]}]},
  {text:'Talk about sports and study with します.',ex:['サッカー=sakkā を=o/p します。=shimasu/k','I play soccer.'],page:'します · do',
   test:[{k:'recall',en:'“I study Japanese.”',a:'にほんご=nihongo を=o/p べんきょうします。=benkyō_shimasu'}]},
  {text:'Choose が or を correctly.',ex:['すし=sushi が=ga/p すきです。=suki_desu ／ すし=sushi を=o/p たべます。=tabemasu',''],page:'Practice · します and が／を',
   test:[{k:'mc',q:'“I like coffee.”',o:['コーヒー=kōhī が=ga/p すきです。=suki_desu','コーヒー=kōhī を=o/p すきです。=suki_desu'],a:0,why:'すき is not an action — use が.'},{k:'mc',q:'“I drink coffee.”',o:['コーヒー=kōhī が=ga/p のみます。=nomimasu','コーヒー=kōhī を=o/p のみます。=nomimasu'],a:1,why:'のみます is an action verb — use を.'}]}],
 route:['です vs ます','Verbs & nouns','Word order','Ask with なにを','します','Practise & speak'],
 homework:'<ul><li>Write 6 sentences about what you do: 2 food/drink, 2 entertainment, 1 language, 1 with します.</li><li>Make 2 なにを〜ますか questions to ask your teacher.</li><li>Say each sentence aloud without reading.</li></ul>'
};

/* ---------- Lesson 3-2 ---------- */
L['3-2']={
 learn:[
  ['たべます=tabemasu','Present / future & habits: “I eat”'],
  ['たべません=tabemasen/k','Negative: “I don’t eat”'],
  ['たべました=tabemashita/k','Past: “I ate”'],
  ['たべませんでした=tabemasen_deshita/k','Past negative: “I didn’t eat”'],
  ['たべました=tabemashita か。=ka/p','Questions and short answers: はい、たべました／いいえ、たべませんでした']],
 builds:[['を=o/p','object'],['なに=nani/q を=o/p','what?'],['が=ga/p すきです=suki_desu','likes'],['はい／いいえ=hai/iie','answers']],
 cando:[
  {text:'Change any ます verb into its four polite forms.',ex:['よみます=yomimasu → よみません=yomimasen/k → よみました=yomimashita/k → よみませんでした=yomimasen_deshita/k',''],page:'The four verb forms',
   test:[{k:'recall',en:'Give the four forms of のみます (drink).',a:'のみます=nomimasu のみません=nomimasen のみました=nomimashita のみませんでした=nomimasen_deshita'}]},
  {text:'Say what you don’t do.',ex:['ビール=bīru を=o/p のみません。=nomimasen/k','I don’t drink beer.'],page:'Negative: ません',
   test:[{k:'recall',en:'“I don’t watch TV.”',a:'テレビを=terebi_o みません。=mimasen/k'}]},
  {text:'Say what you did and didn’t do.',ex:['カレー=karē を=o/p つくりました。=tsukurimashita/k','I made curry.'],page:'Drill · past negative',
   test:[{k:'recall',en:'“I bought bread.”',a:'パンを=pan_o かいました。=kaimashita/k'},{k:'recall',en:'“I didn’t write a letter.”',a:'てがみを=tegami_o かきませんでした。=kakimasen_deshita/k'}]},
  {text:'Ask and answer yes/no questions about the present and past.',ex:['コーヒー=kōhī を=o/p のみましたか。=nomimashita_ka','Did you drink coffee?'],page:'Drill · ask and answer',
   test:[{k:'qa',q:'えいが=eiga を=o/p みましたか。=mimashita_ka',en:'Did you watch a movie?',m:[['はい、=hai みました。=mimashita','Yes, I did.'],['いいえ、=iie みませんでした。=mimasen_deshita','No, I didn’t.']]}]}],
 route:['Review Lesson 3-1','The four forms','Negative → past → past negative','Questions','Speak about yourself'],
 homework:'<ul><li>Write 2 things you do, 2 things you don’t do, 2 things you did, and 2 things you didn’t do.</li><li>Prepare 3 questions with 〜ましたか for your teacher.</li></ul>'
};

/* ---------- Lesson 4 ---------- */
L['4']={
 learn:[
  ['しちじ=shichiji ごふん=gofun','Numbers and clock times: じ, ふん／ぷん, はん, ごぜん／ごご'],
  ['しちじ=shichiji に=ni/p おきます=okimasu','Time + に: when an action happens'],
  ['まいにち=mainichi','きょう・きのう・あした・まいにち — no に'],
  ['なんじ=nanji/q に=ni/p おきますか=okimasu_ka','Ask “What time do you…?”'],
  ['おきます=okimasu ねます=nemasu','Daily routine verbs']],
 builds:[['〜ます／ました=masu/mashita','verb forms'],['を=o/p','object'],['なに=nani/q を=o/p','what?'],['か=ka/p','question']],
 cando:[
  {text:'Read and say clock times.',ex:['ごご=gogo しちじはん=shichiji_han','7:30 p.m.'],page:'Read the clock',
   test:[{k:'recall',en:'Say: 4:00 · 9:15 · 7:30 · 10:20',a:'よじ=yoji くじじゅうごふん=kuji_jūgofun しちじはん=shichiji_han じゅうじにじゅっぷん=jūji_nijuppun',why:'Watch the special readings: よじ, しちじ, くじ.'}]},
  {text:'Say when you do something with time + に.',ex:['はちじ=hachiji に=ni/p あさごはんを=asagohan_o たべます。=tabemasu','I eat breakfast at eight.'],page:'Time + に',
   test:[{k:'recall',en:'“I go to bed at 11:30.”',a:'じゅういちじはん=jūichiji_han に=ni/p ねます。=nemasu'}]},
  {text:'Use きょう・きのう・あした・まいにち with the right verb form.',ex:['きのう=kinō べんきょうしました。=benkyō_shimashita/k','I studied yesterday.'],page:'Today, yesterday, every day',
   test:[{k:'recall',en:'“Yesterday I got up at six.”',a:'きのう=kinō ろくじ=rokuji に=ni/p おきました。=okimashita/k'},{k:'mc',q:'Choose the correct sentence.',o:['あした=ashita に=ni/p はたらきます。=hatarakimasu','あした=ashita はたらきます。=hatarakimasu'],a:1,why:'No に after あした.'}]},
  {text:'Ask what time someone does something, and answer.',ex:['なんじ=nanji/q に=ni/p ねますか。=nemasu_ka','What time do you go to bed?'],page:'Drill · ask what time',
   test:[{k:'qa',q:'なんじ=nanji/q に=ni/p おきますか。=okimasu_ka',en:'What time do you get up?',m:[['ろくじはん=rokuji_han に=ni/p おきます。=okimasu','I get up at 6:30.']]}]},
  {text:'Describe your daily routine in 4–5 sentences.',page:'Interview · my day',
   test:[{k:'recall',en:'Tell your teacher about your day: get up → breakfast → work/study → dinner → bed.',a:'しちじに=shichiji_ni おきます。=okimasu しちじはんに=shichiji_han_ni あさごはんを=asagohan_o たべます。=tabemasu くじに=kuji_ni はたらきます。=hatarakimasu …=…',why:'Use your real times. Add one sentence about yesterday with 〜ました.'}]}],
 route:['Numbers','Hours & minutes','Routine verbs','Time + に','Ask なんじ','Listen & talk'],
 homework:'<ul><li>Write your real routine for today (5 sentences with times).</li><li>Write 2 sentences about yesterday (〜ました／〜ませんでした).</li><li>Prepare 2 なんじに questions for your teacher.</li></ul>'
};


/* ---------- Lesson 5 ---------- */
L['5']={
 learn:[
  ['いきます=ikimasu/k きます=kimasu/k かえります=kaerimasu/k','Go, come and return home'],
  ['えき=eki へ=e/p','Place + へ: where you go (に is also OK)'],
  ['でんしゃ=densha で=de/p','Transport + で: how you go (あるいて = on foot)'],
  ['ともだち=tomodachi と=to/p','Person + と: who with (ひとりで = alone)'],
  ['どようび=doyōbi に=ni/p','Days of the week and week words'],
  ['いつ=itsu/q どこへ=doko_e/q なんで=nan_de/q だれと=dare_to/q','Four questions about plans']],
 builds:[['〜ます／〜ました=masu/mashita','verb forms'],['しちじ=shichiji に=ni/p','time + に'],['きのう・あした=kinō・ashita','time words'],['も=mo/p','also']],
 cando:[
  {text:'Say where you go, come and return.',ex:['あした=ashita とうきょう=Tōkyō へ=e/p いきます。=ikimasu','I’m going to Tokyo tomorrow.'],page:'Place + へ',
   test:[{k:'recall',en:'“I go to school.”',a:'がっこう=gakkō へ=e/p いきます。=ikimasu'},{k:'recall',en:'“I went home at six.”',a:'ろくじ=rokuji に=ni/p うち=uchi へ=e/p かえりました。=kaerimashita'}]},
  {text:'Say how you travel.',ex:['バス=basu で=de/p いきます。=ikimasu','I go by bus.'],page:'How? Transport + で',
   test:[{k:'recall',en:'“I go to work by train.”',a:'でんしゃ=densha で=de/p かいしゃ=kaisha へ=e/p いきます。=ikimasu'},{k:'recall',en:'“I walk to the station.”',a:'えき=eki へ=e/p あるいて=aruite いきます。=ikimasu'}]},
  {text:'Say who you go with.',ex:['ともだち=tomodachi と=to/p いきました。=ikimashita','I went with a friend.'],page:'Who with? と',
   test:[{k:'recall',en:'“I went to the park with my family.”',a:'かぞく=kazoku と=to/p こうえん=kōen へ=e/p いきました。=ikimashita'},{k:'recall',en:'“I go alone.”',a:'ひとりで=hitori_de いきます。=ikimasu'}]},
  {text:'Say when, using days of the week and week words.',ex:['らいしゅう=raishū にほん=Nihon へ=e/p いきます。=ikimasu','I’m going to Japan next week.'],page:'Days & weeks',
   test:[{k:'recall',en:'“I go to the supermarket on Saturdays.”',a:'どようび=doyōbi に=ni/p スーパー=sūpā へ=e/p いきます。=ikimasu'},{k:'mc',q:'“Next week I’ll go back to my country.”',o:['らいしゅう=raishū に=ni/p くにへ=kuni_e かえります。=kaerimasu','らいしゅう=raishū くにへ=kuni_e かえります。=kaerimasu'],a:1,why:'No に after らいしゅう.'}]},
  {text:'Ask and answer where, how, who with and when.',page:'Four questions',
   test:[{k:'qa',q:'しゅうまつ=shūmatsu どこ=doko/q へ=e/p いきましたか。=ikimashita_ka',en:'Where did you go at the weekend?',m:[['こうえんへ=kōen_e いきました。=ikimashita','I went to the park.']]},{k:'qa',q:'なんで=nan_de/q いきましたか。=ikimashita_ka',en:'How did you go?',m:[['じてんしゃで=jitensha_de いきました。=ikimashita','By bicycle.']]}]}],
 route:['Review Lesson 4','Go · come · return','Places + へ','Days & weeks','で and と','Four questions','Talk about plans'],
 homework:'<ul><li>Write about last weekend: where, when, with whom, how (4 sentences).</li><li>Write your plan for next weekend (2 sentences).</li><li>Prepare 2 questions with どこへ／だれと／なんで for your teacher.</li></ul>'
};

/* ---------- Lesson 6 ---------- */
L['6']={
 learn:[
  ['うち=uchi で=de/p えいがを=eiga_o みます=mimasu','Place + で: where an action happens'],
  ['こうえん=kōen へ=e/p ／ こうえん=kōen で=de/p','へ = where you go · で = where you do it'],
  ['いっしょに=issho_ni みませんか=mimasen_ka/k','Invite: Would you like to … with me?'],
  ['いいですね=ii_desu_ne ／ ちょっと…=chotto','Say yes, or say no politely'],
  ['みましょう=mimashō/k','Let’s …!  ·  Shall we …? (〜ましょうか)'],
  ['どこで=doko_de/q あいましょうか=aimashō_ka','Decide where and when to meet']],
 builds:[['へ=e/p いきます=ikimasu','go to'],['で=de/p','by (transport)'],['と=to/p','with'],['どようび=doyōbi に=ni/p','days'],['なんじ=nanji/q に=ni/p','what time']],
 cando:[
  {text:'Say where you do things with で.',ex:['としょかん=toshokan で=de/p べんきょうします。=benkyō_shimasu','I study at the library.'],page:'Where? Place + で',
   test:[{k:'recall',en:'“I read books at the library.”',a:'としょかん=toshokan で=de/p ほんを=hon_o よみます。=yomimasu'},{k:'recall',en:'“I watched a movie at home.”',a:'うち=uchi で=de/p えいがを=eiga_o みました。=mimashita'}]},
  {text:'Choose へ or で correctly.',page:'へ or で?',
   test:[{k:'mc',q:'“I take a walk in the park.”',o:['こうえん=kōen へ=e/p さんぽします。=sanpo_shimasu','こうえん=kōen で=de/p さんぽします。=sanpo_shimasu'],a:1,why:'An action in a place → で.'},{k:'mc',q:'“I go to the park.”',o:['こうえん=kōen へ=e/p いきます。=ikimasu','こうえん=kōen で=de/p いきます。=ikimasu'],a:0,why:'Destination → へ.'}]},
  {text:'Invite someone with 〜ませんか.',ex:['いっしょに=issho_ni ひるごはんを=hirugohan_o たべませんか。=tabemasen_ka','Would you like to have lunch together?'],page:'Invite: 〜ませんか',
   test:[{k:'recall',en:'“Would you like to watch a movie together on Saturday?”',a:'どようびに=doyōbi_ni いっしょに=issho_ni えいがを=eiga_o みませんか。=mimasen_ka/k'}]},
  {text:'Accept or decline an invitation politely.',page:'Yes or no?',
   test:[{k:'qa',q:'あした=ashita いっしょに=issho_ni テニスを=tenisu_o しませんか。=shimasen_ka',en:'Would you like to play tennis tomorrow?',m:[['ええ、=ē いいですね。=ii_desu_ne しましょう。=shimashō','Sounds good. Let’s play.'],['すみません、=sumimasen あしたは=ashita_wa ちょっと…。=chotto','Sorry, tomorrow is a bit…']]}]},
  {text:'Make a plan: decide when and where to meet.',ex:['じゅうじに=jūji_ni えきで=eki_de あいましょう。=aimashō','Let’s meet at the station at ten.'],page:'Make a plan',
   test:[{k:'recall',en:'Ask: “Where shall we meet?”',a:'どこ=doko/q で=de/p あいましょうか。=aimashō_ka'},{k:'recall',en:'Suggest: “How about 2 o’clock?”',a:'にじ=niji は=wa/p どうですか。=dō_desu_ka'}]}],
 route:['Review Lesson 5','Place + で','へ or で?','Invite','Yes or no','Let’s · Shall we','Make a plan'],
 homework:'<ul><li>Write 4 sentences: where you do things (で) this week.</li><li>Write an invitation to a friend for the weekend, and two replies (yes / no).</li><li>Practise the planning conversation aloud.</li></ul>'
};

/* ---------- Lesson 7 ---------- */
L['7']={
 learn:[
  ['おいしい=oishii/k たのしい=tanoshii/k','い-adjectives: describe things'],
  ['しずか=shizuka/k ・ きれい=kirei/k','な-adjectives (きれい is a な-adjective!)'],
  ['たかくないです=takaku_nai_desu/k','Negative: 〜くないです · 〜じゃないです'],
  ['しずか=shizuka な=na/k こうえん=kōen','Adjective + noun: 〜い + noun · 〜な + noun'],
  ['たのしかったです=tanoshikatta_desu/k','Past: 〜かったです · 〜でした'],
  ['どう=dō/q でしたか=deshita_ka','How is it? How was it? with とても／あまり']],
 builds:[['すき=suki','すき is a な-adjective'],['〜へ=e/p いきました=ikimashita','went to'],['しゅうまつ=shūmatsu','weekend'],['〜ましょう=mashō','let’s']],
 cando:[
  {text:'Describe things with い- and な-adjectives.',ex:['とうきょう=Tōkyō は=wa/p にぎやか=nigiyaka です。=desu','Tokyo is lively.'],page:'い-adjectives',
   test:[{k:'recall',en:'“Japanese is interesting.”',a:'にほんご=nihongo は=wa/p おもしろいです。=omoshiroi_desu'},{k:'recall',en:'“The park is quiet.”',a:'こうえん=kōen は=wa/p しずかです。=shizuka_desu'}]},
  {text:'Say what something is not like.',ex:['あまり=amari たかくないです。=takaku_nai_desu/k','It’s not very expensive.'],page:'Not …',
   test:[{k:'recall',en:'“The ramen is not expensive.”',a:'ラーメン=rāmen は=wa/p たかくないです。=takaku_nai_desu/k'},{k:'recall',en:'“The weather is not good.”',a:'てんき=tenki は=wa/p よくないです。=yoku_nai_desu/k',why:'いい → よくないです.'}]},
  {text:'Use an adjective before a noun.',ex:['きれい=kirei な=na/k まち=machi です。=desu','It’s a beautiful town.'],page:'Adjective + noun',
   test:[{k:'recall',en:'“Kyoto is a beautiful town.”',a:'きょうと=Kyōto は=wa/p きれいな=kirei_na まちです。=machi_desu'},{k:'recall',en:'“I like quiet places.”',a:'しずかな=shizuka_na ところ=tokoro が=ga/p すきです。=suki_desu'}]},
  {text:'Say how something was in the past.',ex:['りょこう=ryokō は=wa/p たのしかったです。=tanoshikatta_desu/k','The trip was fun.'],page:'How was it? Past',
   test:[{k:'recall',en:'“The test was not difficult.”',a:'テスト=tesuto は=wa/p むずかしくなかったです。=muzukashiku_nakatta_desu/k'},{k:'recall',en:'“The hotel was quiet.”',a:'ホテル=hoteru は=wa/p しずかでした。=shizuka_deshita/k'}]},
  {text:'Ask and answer “How is it / how was it?”',page:'Conversation: How was it?',
   test:[{k:'qa',q:'しゅうまつ=shūmatsu は=wa/p どう=dō/q でしたか。=deshita_ka',en:'How was your weekend?',m:[['とても=totemo たのしかったです。=tanoshikatta_desu','It was very fun.']]}]}],
 route:['Review Lesson 6','い-adjectives','な-adjectives','Not …','Adjective + noun','Past','How was it?'],
 homework:'<ul><li>Describe your town in 3 sentences (one negative).</li><li>Write about your last weekend or trip: where you went (Lesson 5) and how it was (3 adjectives in the past).</li><li>Prepare 2 どうでしたか questions for your teacher.</li></ul>'
};


})();

SK.COURSE.push({"code": "8", "file": "lesson8.html", "short": "8", "title": "What do you want?", "theme": "ほしい · 〜たい · desires"});
SK.LESSONS["8"]={"learn": [], "cando": [{"text": "say what I want and do not want.", "ex": ["じかん=jikan が=ga/p ほしい=hoshii/k です。=desu", "I want some time."], "page": "I want a thing: ほしい", "test": [{"k": "recall", "en": "I want a big bag.", "a": [["おおきい=ōkii かばん=kaban が=ga/p ほしいです。=hoshii_desu", "I want a big bag."]], "hints": ""}]}, {"text": "say what I want to do using a verb.", "ex": ["きょねん=kyonen くるま=kuruma は=wa/p ほしくなかった=hoshiku_nakatta/k です。=desu", "Last year I did not want a car."], "page": "Past wishes: ほしかった", "test": [{"k": "recall", "en": "Last year I wanted new shoes.", "a": [["きょねん=kyonen あたらしい=atarashii くつ=kutsu が=ga/p ほしかったです。=hoshikatta_desu", "Last year I wanted new shoes."]], "hints": ""}]}, {"text": "talk about past wishes and ask someone what they want.", "ex": ["きょう=kyō は=wa/p なにも=nani_mo し=shi たくない=taku_nai/k です。=desu", "I do not want to do anything today."], "page": "I do not want to: たくない", "test": [{"k": "recall", "en": "I do not want to drink tea.", "a": [["おちゃ=ocha は=wa/p のみたくないです。=nomitaku_nai_desu", "I do not want to drink tea."]], "hints": ""}]}, {"text": "choose between wanting a thing and wanting an action.", "ex": ["この=kono かばん=kaban を=o/p ください。=kudasai", "This bag, please. (A request.)"], "page": "Choose: ほしい or たい?", "test": [{"k": "recall", "en": "Ask: What kind of car do you want?", "a": [["どんな=donna/q くるま=kuruma が=ga/p ほしいですか。=hoshii_desu_ka", "Ask: What kind of car do you want?"]], "hints": ""}]}], "builds": [], "route": ["I want a thing: ほしい", "I do not want it: ほしくない", "Ask what someone wants", "Past wishes: ほしかった", "Want to do: make the たい-form", "Build sentences with たい", "I do not want to: たくない", "Past wishes: たかった・たくなかった", "Ask about plans and wishes", "Choose: ほしい or たい?"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.COURSE.push({"code": "9", "file": "lesson9.html", "short": "9", "title": "Where is it?", "theme": "あります · います · location and possession"});
SK.LESSONS["9"]={"learn": [], "cando": [{"text": "introduce people and things in a place.", "ex": ["き=ki が=ga/p あります。=arimasu/k", "There is a tree."], "page": "There is / there are: あります and います", "test": [{"k": "recall", "en": "There is a TV in the room.", "a": [["へや=heya に=ni/p テレビ=terebi が=ga/p あります。=arimasu", "There is a TV in the room."]], "hints": ""}]}, {"text": "describe where a known person or thing is.", "ex": ["はこ=hako の=no/p なか=naka に=ni/p とけい=tokei が=ga/p あります。=arimasu", "There is a watch inside the box."], "page": "Where exactly? Position words", "test": [{"k": "recall", "en": "The cat is under the desk.", "a": [["ねこ=neko は=wa/p つくえ=tsukue の=no/p した=shita に=ni/p います。=imasu", "The cat is under the desk."]], "hints": ""}]}, {"text": "say what I have or do not have.", "ex": ["ペット=petto が=ga/p いますか。=imasu_ka", "Do you have a pet?"], "page": "Have something or someone", "test": [{"k": "recall", "en": "Ask: Who is at the station?", "a": [["えき=eki に=ni/p だれ=dare/q が=ga/p いますか。=imasu_ka", "Ask: Who is at the station?"]], "hints": ""}]}, {"text": "ask and answer location questions.", "ex": ["ここ=koko に=ni/p がっこう=gakkō が=ga/p あります。=arimasu", "There is a school here. (Existence.)"], "page": "Ask what, who and where", "test": [{"k": "recall", "en": "Ask: Where is the restroom?", "a": [["トイレ=toire は=wa/p どこ=doko/q に=ni/p ありますか。=arimasu_ka", "Ask: Where is the restroom?"]], "hints": ""}]}], "builds": [], "route": ["There is / there are: あります and います", "Introduce what is in a place", "Where exactly? Position words", "Where is a known thing or person?", "Have something or someone", "Negative and past forms", "Ask what, who and where"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.COURSE.push({"code": "10", "file": "lesson10.html", "short": "10", "title": "Which do you prefer?", "theme": "より · のほうが · どちら · いちばん"});
SK.LESSONS["10"]={"learn": [], "cando": [{"text": "compare two things using an adjective.", "ex": ["この=kono ホテル=hoteru は=wa/p あの=ano ホテル=hoteru より=yori/p しずかです。=shizuka_desu", "This hotel is quieter than that hotel."], "page": "A is more ... than B: より", "test": [{"k": "recall", "en": "A train is faster than a bicycle.", "a": [["でんしゃ=densha は=wa/p じてんしゃ=jitensha より=yori/p はやいです。=hayai_desu", "A train is faster than a bicycle."]], "hints": ""}]}, {"text": "ask and answer which of two options is preferable.", "ex": ["どちら=dochira も=mo/p すきです。=suki_desu", "I like both."], "page": "Which of two? どちら", "test": [{"k": "recall", "en": "Which do you prefer, sushi or ramen?", "a": [["すし=sushi と=to/p ラーメン=rāmen と=to/p どちら=dochira/q が=ga/p すきですか。=suki_desu_ka", "Which do you prefer, sushi or ramen?"]], "hints": ""}]}, {"text": "identify the most preferred item in a group.", "ex": ["たべもの=tabemono で=de/p なに=nani/q が=ga/p いちばん=ichiban/k すきですか。=suki_desu_ka", "What food do you like best?"], "page": "Choose a comparison pattern", "test": [{"k": "recall", "en": "What fruit do you like best?", "a": [["くだもの=kudamono で=de/p なに=nani/q が=ga/p いちばん=ichiban/k すきですか。=suki_desu_ka", "What fruit do you like best?"]], "hints": ""}]}], "builds": [], "route": ["A is more ... than B: より", "The more ... option: のほうが", "Which of two? どちら", "The most: いちばん", "Choose a comparison pattern"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.COURSE.push({"code": "11-1", "file": "lesson11_1.html", "short": "11-1", "title": "Dictionary form & ます-form", "theme": "Verb groups · Dictionary form ⇄ ます-form"});
SK.COURSE.push({"code": "11-2", "file": "lesson11_2.html", "short": "11-2", "title": "Make the te-form", "theme": "Review verb groups · て-form"});
SK.LESSONS["11"]={"learn": [], "cando": [{"text": "recognize the three verb groups.", "ex": ["する=suru → します=shimasu → して=shite/k", "do"], "page": "What is the te-form?", "test": [{"k": "recall", "en": "Make the te-form of たべます.", "a": [["たべて=tabete/k", "Make the te-form of たべます."]], "hints": ""}]}, {"text": "make the te-form of familiar verbs in each group.", "ex": ["いく=iku → いきます=ikimasu → い=i って=tte/k", "go"], "page": "Group 1: く・ぐ → いて・いで", "test": [{"k": "recall", "en": "Make the te-form of かきます.", "a": [["かいて=kaite/k", "Make the te-form of かきます."]], "hints": ""}]}, {"text": "recall te-forms without a rule chart.", "ex": ["くる=kuru → きて=kite/k", "come (Group 3)"], "page": "Mixed te-form recall", "test": [{"k": "recall", "en": "Make the te-form of いきます.", "a": [["いって=itte/k", "Make the te-form of いきます."]], "hints": ""}]}], "builds": [], "route": ["What is the te-form?", "Group 2 (ru-verbs)", "Group 1: う・つ・る → って", "Group 1: む・ぶ・ぬ → んで", "Group 1: く・ぐ → いて・いで", "Group 1: す → して", "Group 3: irregular verbs", "Mixed te-form recall"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.LESSONS["11-1"]={...SK.LESSONS["11"],builds:[],cando:[],route:[]};
SK.LESSONS["11-2"]={...SK.LESSONS["11"],builds:[],cando:[],route:[]};
SK.COURSE.push({"code": "12", "file": "lesson12.html", "short": "12", "title": "Can I do this?", "theme": "〜てください · 〜てもいいです · 〜てはいけません"});
SK.LESSONS["12"]={"learn": [], "cando": [{"text": "make polite requests using the te-form.", "ex": ["もういちど=mō_ichido いって=itte ください。=kudasai/k", "Please say it again."], "page": "Please do ...: てください", "test": [{"k": "recall", "en": "Please open the door.", "a": [["ドア=doa を=o/p あけて=akete ください。=kudasai/k", "Please open the door."]], "hints": ""}]}, {"text": "ask for and give permission.", "ex": ["ここ=koko で=de/p たばこ=tabako を=o/p すって=sutte はいけません。=wa_ikemasen/k", "You must not smoke here."], "page": "You must not ...: てはいけません", "test": [{"k": "recall", "en": "May I drink water here?", "a": [["ここ=koko で=de/p みず=mizu を=o/p のんで=nonde もいいですか。=mo_ii_desu_ka/k", "May I drink water here?"]], "hints": ""}]}, {"text": "describe rules and prohibitions.", "ex": ["ここ=koko に=ni/p すわって=suwatte はいけません。=wa_ikemasen/k", "You must not sit here."], "page": "Which phrase fits the situation?", "test": [{"k": "recall", "en": "You must not smoke here.", "a": [["ここ=koko で=de/p たばこ=tabako を=o/p すって=sutte はいけません。=wa_ikemasen/k", "You must not smoke here."]], "hints": ""}]}], "builds": [], "route": ["Please do ...: てください", "May I ...? てもいいですか", "You must not ...: てはいけません", "Which phrase fits the situation?"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.COURSE.push({"code": "13", "file": "lesson13.html", "short": "13", "title": "What are you doing?", "theme": "〜ています · ongoing actions · habits and states"});
SK.LESSONS["13"]={"learn": [], "cando": [{"text": "describe actions happening now.", "ex": ["ねこ=neko は=wa/p ねて=nete います。=imasu/k", "The cat is sleeping."], "page": "Action in progress: ています", "test": [{"k": "recall", "en": "I am eating lunch now.", "a": [["いま=ima ひるごはん=hirugohan を=o/p たべて=tabete います。=imasu", "I am eating lunch now."]], "hints": ""}]}, {"text": "ask and answer what someone is doing.", "ex": ["どこ=doko/q で=de/p べんきょうして=benkyō_shite いますか。=imasu_ka", "Where are you studying?"], "page": "Ask what someone is doing", "test": [{"k": "recall", "en": "I live in Kyoto.", "a": [["きょうと=Kyōto に=ni/p すんで=sunde います。=imasu", "I live in Kyoto."]], "hints": ""}]}, {"text": "describe habits, work and continuing states.", "ex": ["くるま=kuruma を=o/p もって=motte います。=imasu/k", "I have a car."], "page": "Continuing states", "test": [{"k": "recall", "en": "Ask: What are you reading?", "a": [["なに=nani/q を=o/p よんで=yonde いますか。=imasu_ka", "Ask: What are you reading?"]], "hints": ""}]}, {"text": "use negative and past forms of ています.", "ex": ["きのう=kinō は=wa/p はたらいて=hataraite いませんでした。=imasen_deshita/k", "I was not working yesterday."], "page": "Negative and past: ていません・ていました", "test": [{"k": "recall", "en": "Ask: What are you reading?", "a": [["なに=nani/q を=o/p よんで=yonde いますか。=imasu_ka", "Ask: What are you reading?"]], "hints": ""}]}], "builds": [], "route": ["Action in progress: ています", "Ask what someone is doing", "Habits and occupations", "Continuing states", "Negative and past: ていません・ていました"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};

SK.COURSE.push({"code": "14", "file": "lesson14.html", "short": "14", "title": "Tell me more", "theme": "Connect actions and descriptions · 〜てから"});
SK.LESSONS["14"]={"learn": [], "cando": [{"text": "connect two or more actions in order.", "ex": ["うち=uchi に=ni/p かえって=kaette/k シャワー=shawā を=o/p あびて=abite/k ねました。=nemashita", "I went home, took a shower and went to bed."], "page": "Connect actions with the te-form", "test": [{"k": "recall", "en": "I went home and read a book.", "a": [["うち=uchi に=ni/p かえって=kaette/k ほん=hon を=o/p よみました。=yomimashita", "I went home and read a book."]], "hints": ""}]}, {"text": "join adjective and noun descriptions.", "ex": ["しごと=shigoto が=ga/p おわって=owatte から=kara/k うち=uchi に=ni/p かえりました。=kaerimashita", "After work finished, I went home."], "page": "After doing A: てから", "test": [{"k": "recall", "en": "The food is cheap and delicious.", "a": [["たべもの=tabemono は=wa/p やす=yasu くて=kute/k おいしいです。=oishii_desu", "The food is cheap and delicious."]], "hints": ""}]}, {"text": "contrast ideas using ですが / でも.", "ex": ["エマさん=Ema-san は=wa/p がくせい=gakusei で=de/k フランスじんです。=Furansu-jin_desu", "Emma is a student and is French."], "page": "Connect な-adjectives and nouns", "test": [{"k": "recall", "en": "Japanese is difficult but fun.", "a": [["にほんご=nihongo は=wa/p むずかしいです=muzukashii_desu が=ga/p たのしいです。=tanoshii_desu", "Japanese is difficult but fun."]], "hints": ""}]}, {"text": "describe a routine with てから.", "ex": ["にほんご=nihongo は=wa/p むずかしいです。=muzukashii_desu でも=demo たのしいです。=tanoshii_desu", "Japanese is difficult. But it is fun."], "page": "Add or contrast? くて・で vs. ですが", "test": [{"k": "recall", "en": "Japanese is difficult but fun.", "a": [["にほんご=nihongo は=wa/p むずかしいです=muzukashii_desu が=ga/p たのしいです。=tanoshii_desu", "Japanese is difficult but fun."]], "hints": ""}]}], "builds": [], "route": ["Connect actions with the te-form", "After doing A: てから", "Connect two い-adjectives", "Connect な-adjectives and nouns", "Add or contrast? くて・で vs. ですが"], "homework": "<p>Complete the homework and practise the conversation without romaji.</p>"};



/* Lesson 15 additions: navigation and Can-do metadata. */
if(!SK.COURSE.some(c=>c.code==="15-1")) SK.COURSE.push({"code": "15-1", "file": "lesson15_1.html", "short": "15-1", "title": "Make the ta-form", "theme": "て-form → た-form · past affirmative"});
SK.LESSONS["15-1"]={"learn": [], "builds": [["のんで=nonde/k", "Lesson 11 · te-form"], ["きのう=kinō たべました。=tabemashita", "Lesson 3-2 · past tense"], ["たべる=taberu", "Lesson 11-1 · dictionary form"]], "cando": [{"text": "Make the ta-form from the te-form.", "page": "Why do we need the ta-form?", "ex": ["のんで=nonde → のんだ=nonda/k", "drink"], "test": [{"k": "own", "en": "Change のんで into the ta-form.", "a": [["のんだ=nonda/k", "drink"]]}]}, {"text": "Identify verb groups.", "page": "Recall the verb groups", "ex": ["はなす=hanasu", "speak · Group 1"], "test": [{"k": "own", "en": "Which group is べんきょうする?", "a": [["べんきょうする=benkyō_suru", "Group 3"]]}]}, {"text": "Make the ta-form from a dictionary or ます-form.", "page": "Mixed ta-form practice", "ex": ["いきます=ikimasu → いった=itta/k", "go"], "test": [{"k": "own", "en": "Make the ta-form of かえる and みます.", "a": [["かえった=kaetta/k ／ みた=mita/k", "return / watch"]]}]}]};
if(!SK.COURSE.some(c=>c.code==="15-2")) SK.COURSE.push({"code": "15-2", "file": "lesson15_2.html", "short": "15-2", "title": "Have you ever ...?", "theme": "〜たことがあります · 〜たり〜たりします · 〜たあとで"});
SK.LESSONS["15-2"]={"learn": [], "builds": [["たべた=tabeta/k", "Lesson 15-1 · ta-form"], ["あります=arimasu", "Lesson 9 · existence"], ["たべてから=tabete_kara/k", "Lesson 14 · after"], ["たべて=tabete/k ねます。=nemasu", "Lesson 14 · connecting actions"]], "cando": [{"text": "Talk about experiences and things you have never done.", "page": "Have done something · たことがあります", "ex": ["ラーメン=rāmen を=o/p たべた=tabeta/k ことがあります。=koto_ga_arimasu/k", "I have eaten ramen before."], "test": [{"k": "own", "en": "Tell me something you have done and something you have never done.", "a": [["すし=sushi を=o/p たべた=tabeta/k ことがあります。=koto_ga_arimasu/k", "Example: I have eaten sushi."]]}]}, {"text": "Ask about experiences and answer with frequency.", "page": "Have you ever ...? · Questions and answers", "ex": ["すし=sushi を=o/p つくった=tsukutta/k ことがありますか。=koto_ga_arimasu_ka/k", "Have you ever made sushi?"], "test": [{"k": "own", "en": "Ask if your partner has ever been to Japan.", "a": [["にほん=Nihon に=ni/p いった=itta/k ことがありますか。=koto_ga_arimasu_ka/k", "Have you ever been to Japan?"]]}]}, {"text": "Give examples of activities without listing everything.", "page": "Give examples · たり、たりします", "ex": ["しゅうまつ=shūmatsu は=wa/p えいが=eiga を=o/p みたり=mitari/k ほん=hon を=o/p よんだり=yondari/k します。=shimasu/k", "On weekends, I do things like watching movies and reading books."], "test": [{"k": "own", "en": "What did you do last weekend? Give two examples.", "a": [["ほん=hon を=o/p よんだり=yondari/k えいが=eiga を=o/p みたり=mitari/k しました。=shimashita", "Example: I read books and watched movies, among other things."]]}]}, {"text": "Say what happens after an action.", "page": "After doing ... · たあとで", "ex": ["あさごはん=asagohan を=o/p たべた=tabeta/k あとで、=ato_de/k コーヒー=kōhī を=o/p のみます。=nomimasu", "After eating breakfast, I drink coffee."], "test": [{"k": "own", "en": "Say what you will do after eating dinner.", "a": [["ばんごはん=bangohan を=o/p たべた=tabeta/k あとで、=ato_de/k ねます。=nemasu", "Example: After eating dinner, I go to bed."]]}]}]};


/* Lesson 16 additions */
if(!SK.COURSE.some(c=>c.code==="16-1")) SK.COURSE.push({"code": "16-1", "file": "lesson16_1.html", "short": "16-1", "title": "Make the nai-form", "theme": "ない-form · negative verbs"});
SK.LESSONS["16-1"]={"learn": [], "builds": [["たべません。=tabemasen", "Lesson 3-2 · negative"], ["たべて=tabete/k", "Lesson 11-2 · te-form"], ["たべる=taberu", "Lesson 11-1 · dictionary form"]], "cando": [{"text": "Make the nai-form.", "page": "Mixed nai-form practice", "ex": ["のまない=nomanai/k", "do not drink"], "test": [{"k": "own", "en": "Make the nai-form of のみます.", "a": [["のまない=nomanai/k", "do not drink"]]}]}, {"text": "Remember the exceptions.", "page": "Group 1 · い → わ / exception ある", "ex": ["かわない=kawanai/k ／ ない=nai/k", "do not buy / not exist"], "test": [{"k": "own", "en": "Make the nai-form of かいます and あります.", "a": [["かわない=kawanai/k ／ ない=nai/k", "do not buy / not exist"]]}]}, {"text": "Identify Group 3.", "page": "Group 3 · しない / こない", "ex": ["こない=konai/k", "do not come"], "test": [{"k": "own", "en": "Make the nai-form of きます (come).", "a": [["こない=konai/k", "do not come"]]}]}], "route": ["Mixed nai-form practice", "Group 1 · い → わ / exception ある", "Group 3 · しない / こない"]};
if(!SK.COURSE.some(c=>c.code==="16-2")) SK.COURSE.push({"code": "16-2", "file": "lesson16_2.html", "short": "16-2", "title": "Rules and obligations", "theme": "〜ないでください · 〜なければなりません · 〜なくてもいいです"});
SK.LESSONS["16-2"]={"learn": [], "builds": [["まって=matte/k ください。=kudasai", "Lesson 12 · requests"], ["たべて=tabete/k もいいです。=mo_ii_desu", "Lesson 12 · permission"], ["たべない=tabenai/k", "Lesson 16-1 · nai-form"]], "cando": [{"text": "Make a negative request.", "page": "Please do not ... · ないでください", "ex": ["しゃしん=shashin を=o/p とらない=toranai/k でください。=de_kudasai/k", "Please do not take photos."], "test": [{"k": "own", "en": "Ask someone not to take photos.", "a": [["しゃしん=shashin を=o/p とらない=toranai/k でください。=de_kudasai/k", "Please do not take photos."]]}]}, {"text": "Say what is necessary.", "page": "Have to ... · なければなりません", "ex": ["べんきょうしなければなりません。=benkyō_shinakereba_narimasen/k", "I have to study."], "test": [{"k": "own", "en": "Say that you have to study.", "a": [["べんきょうしなければなりません。=benkyō_shinakereba_narimasen/k", "I have to study."]]}]}, {"text": "Say what is optional.", "page": "Do not have to ... · なくてもいいです", "ex": ["いそがなくてもいいです。=isoganakute_mo_ii_desu/k", "You do not have to hurry."], "test": [{"k": "own", "en": "Say that someone does not have to hurry.", "a": [["いそがなくてもいいです。=isoganakute_mo_ii_desu/k", "You do not have to hurry."]]}]}, {"text": "Use deadlines.", "page": "Until or by? · まで / までに", "ex": ["あした=ashita までに=made_ni/p しゅくだい=shukudai を=o/p ださなければなりません。=dasanakereba_narimasen/k", "I have to submit my homework by tomorrow."], "test": [{"k": "own", "en": "Say you have to submit your homework by tomorrow.", "a": [["あした=ashita までに=made_ni/p しゅくだい=shukudai を=o/p ださなければなりません。=dasanakereba_narimasen/k", "I have to submit my homework by tomorrow."]]}]}], "route": ["Please do not ... · ないでください", "Have to ... · なければなりません", "Do not have to ... · なくてもいいです", "Until or by? · まで / までに"]};


/* Lesson 17 additions */
if(!SK.COURSE.some(c=>c.code==="17")) SK.COURSE.push({"code":"17","file":"lesson17.html","short":"17","title":"What can you do?","theme":"ことができます · ことがすきです · しゅみ · まえに"});
SK.LESSONS["17"]={"learn":[],"builds":[["たべる=taberu","Lesson 11-1 · dictionary form"],["すきです。=suki_desu","Lesson 2 · likes"],["たべて=tabete/k から=kara/k","Lesson 14 · after"],["たべた=tabeta/k あとで=ato_de/k","Lesson 15-2 · after"]],"cando":[{"text":"Say what you can and cannot do.","page":"Can / cannot · Verb + ことができます","ex":["ひらがな=hiragana を=o/p よむ=yomu/k こと=koto/k が=ga/p できます。=dekimasu/k","I can read hiragana."],"test":[{"k":"own","en":"I can read hiragana.","a":[["ひらがな=hiragana を=o/p よむ=yomu/k こと=koto/k が=ga/p できます。=dekimasu/k","I can read hiragana."]]}]},{"text":"Talk about what you like doing.","page":"Like doing something · ことがすきです","ex":["ほん=hon を=o/p よむ=yomu/k こと=koto/k が=ga/p すきです。=suki_desu","I like reading books."],"test":[{"k":"own","en":"I like reading books.","a":[["ほん=hon を=o/p よむ=yomu/k こと=koto/k が=ga/p すきです。=suki_desu","I like reading books."]]}]},{"text":"Describe your hobby.","page":"My hobby is ... · しゅみは","ex":["しゅみ=shumi は=wa/p えいが=eiga を=o/p みる=miru/k こと=koto/k です。=desu","My hobby is watching movies."],"test":[{"k":"own","en":"My hobby is watching movies.","a":[["しゅみ=shumi は=wa/p えいが=eiga を=o/p みる=miru/k こと=koto/k です。=desu","My hobby is watching movies."]]}]},{"text":"Talk about past abilities.","page":"Could / could not · できました","ex":["きのう=kinō べんきょうする=benkyō_suru/k こと=koto/k が=ga/p できませんでした。=dekimasen_deshita/k","Yesterday, I could not study."],"test":[{"k":"own","en":"Yesterday, I could not study.","a":[["きのう=kinō べんきょうする=benkyō_suru/k こと=koto/k が=ga/p できませんでした。=dekimasen_deshita/k","Yesterday, I could not study."]]}]},{"text":"Say what happens before an action.","page":"Before an action · まえに","ex":["ごはん=gohan を=o/p たべる=taberu/k まえに、=mae_ni/k て=te を=o/p あらいます。=araimasu","I wash my hands before eating."],"test":[{"k":"own","en":"I wash my hands before eating.","a":[["ごはん=gohan を=o/p たべる=taberu/k まえに、=mae_ni/k て=te を=o/p あらいます。=araimasu","I wash my hands before eating."]]}]}],"route":["Can / cannot · Verb + ことができます","Like doing something · ことがすきです","My hobby is ... · しゅみは","Could / could not · できました","Before an action · まえに"]};
