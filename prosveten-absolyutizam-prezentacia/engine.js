{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const D=window.DECK,stage=$('#stage');
const esc=s=>String(s);
const P={};let pid=0;
const pop=(title,html,wide)=>{const k='p'+(pid++);P[k]=[title,html,wide];return k};
const R=(q,a,l='Проверете отговора')=>`<div class="q">${q}<br><button class="rv">${l}</button><div class="ans">${a}</div></div>`;
const QA=qa=>qa.map(x=>R(x[0],x[1],x[2])).join('');
const an=(k,d)=>`an" style="--k:${k};--d:${d}s;`;
const sc=(t,css,d=.2,k='fade')=>`<h2 class="sc abs ${an(k,d)}${css}">${t}</h2>`;
const line=(x,y,w,d=.5)=>`<div class="ln abs an" style="left:${x}px;top:${y}px;width:${w}px;--k:fade;--d:${d}s"></div>`;
const plus=(x,y,k,lab='',cls='',d=1)=>`<button class="plus ${cls} an" data-pop="${k}" style="left:${x}px;top:${y}px;--k:drop;--d:${d}s">+${lab?`<span class="lb">${lab}</span>`:''}</button>`;
const pol=(src,x,y,w,h,rot=0,cap='',d=.2,k='zoom',pos='50% 50%')=>`<div class="pol zoom an" data-img="${src}" data-cap="${cap}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);--k:${k};--d:${d}s"><img src="${src}" style="object-position:${pos}" alt="${cap}"></div>`;
const deco={
 stains:(d=.1)=>`<img class="abs an" src="stains.webp" style="left:68px;top:182px;width:452px;opacity:.9;--k:fade;--d:${d}s" alt="">`,
 splat:(d=.1)=>`<img class="abs an" src="splat.webp" style="left:60px;top:40px;width:319px;opacity:.85;--k:fade;--d:${d}s" alt="">`,
 splatR:(d=.1)=>`<img class="abs an" src="splat.webp" style="left:1030px;top:40px;width:319px;opacity:.8;transform:scaleX(-1);--k:fade;--d:${d}s" alt="">`,
 quill:(x=908,y=283,w=492,d=.6)=>`<div class="abs an" style="left:${x}px;top:${y}px;width:${w}px;--k:quill;--d:${d}s"><img class="sway" src="quill.webp" style="width:100%" alt=""></div>`,
 seal:(x=629,y=117,w=144,d=.4)=>`<img class="abs an" src="seal.webp" style="left:${x}px;top:${y}px;width:${w}px;--k:drop;--d:${d}s" alt="">`};
const T={};
T.title=s=>`${deco.splat()}${deco.stains(.2)}${deco.quill(930,330,440,.8)}
 <div class="abs an" style="left:0;right:0;top:150px;text-align:center;font-size:18px;letter-spacing:.5em;--k:down;--d:.2s">${s.over||'ИСТОРИЯ И ЦИВИЛИЗАЦИИ'}</div>
 <h1 class="sc abs an wr" style="left:150px;right:150px;top:${s.tt||300}px;text-align:center;font-size:${s.fs||104}px;--d:.4s">${s.title}</h1>
 ${line(330,488,750,1.6)}
 <div class="abs an" style="left:250px;right:250px;top:515px;text-align:center;font-size:26px;letter-spacing:.14em;line-height:1.5;--k:up;--d:1.8s">${s.sub}</div>
 <div class="abs an" style="left:0;right:0;top:640px;text-align:center;font-size:16px;letter-spacing:.2em;color:#6b5a4f;--k:fade;--d:2.2s">Елена Бургова · ЕГ „Пловдив“</div>`;
T.plan=s=>{const it=D.slides.map((x,i)=>[x.plan,i]).filter(x=>x[0]);const n=Math.ceil(it.length/2);
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc('План на урока','left:0;right:0;top:118px;text-align:center;font-size:66px')}${line(380,212,650)}
 ${it.map((x,k)=>{const c=Math.floor(k/n),r=k%n;return `<button class="pi an" data-go="${x[1]}" style="left:${150+c*590}px;top:${240+r*(460/n)}px;--k:${c?'right':'left'};--d:${.3+k*.06}s"><span class="seal">${k+1}</span>${x[0]}</button>`}).join('')}`};
T.chapter=s=>`${deco.splat()}<div class="hd an" style="--k:down">${D.head}</div>
 <h2 class="sc abs an wr" style="left:110px;top:${s.top||330}px;width:700px;font-size:${s.fs||92}px;--d:.3s">${s.title}</h2>
 ${line(115,s.ly||480,600,1.2)}
 <div class="abs an" style="left:115px;top:${(s.ly||480)+25}px;width:620px;font-size:24px;letter-spacing:.14em;line-height:1.5;--k:up;--d:1.4s">${s.sub}</div>
 ${pol(s.img,850,150,s.w||330,s.h||470,2.5,s.cap||'',.4,'right',s.pos)}`;
T.textimg=s=>{const L=s.side!=='right';const w=s.w||440,h=s.h||460;const px=L?95:1320-w,tx=L?px+w+60:110,tw=L?1310-tx:px-170;
 const pk=s.qa?pop(s.qt||'Въпроси',QA(s.qa)):null;
 const hot=(s.hot||[]).map((h,k)=>`<button class="plus sm hs an" data-pop="${pop(h[2],h[3])}" style="left:${px+16+h[0]*w-22}px;top:${(s.py||170)+16+h[1]*h_(s)-22}px;--k:drop;--d:${1+k*.12}s" title="${h[2]}">+</button>`).join('');
 return `${s.stain?deco.stains():''}<div class="hd an" style="--k:down">${D.head}</div>${pol(s.img,px,s.py||170,w,h_(s),L?-2:2,s.cap||'',.2,L?'left':'right',s.pos)}
 ${pk?plus(L?px+w-12:px-30,(s.py||170)+h_(s)-30,pk,'',  'hs',1.2):''}${hot}
 ${sc(s.title,`left:${tx}px;top:${s.ty||160}px;width:${tw}px;font-size:${s.fs||56}px`,.3,'fade')}${line(tx-10,(s.ty||160)+(s.lh||80),tw,.8)}
 <div class="abs tx an" style="left:${tx}px;top:${(s.ty||160)+(s.lh||80)+28}px;width:${tw-20}px;font-size:${s.ts||20}px;--k:up;--d:1s">${Array.isArray(s.text)?'<ul>'+s.text.map(t=>`<li>${t}</li>`).join('')+'</ul>':s.text}</div>`};
const h_=s=>s.h||460;
T.quote=s=>{const pk=s.qa?pop(s.qt||'Въпроси',QA(s.qa)):null;const I=!!s.img;
 return `${deco.stains()}<div class="hd an" style="--k:down">${D.head}</div>
 <div class="abs an" style="left:${I?150:540}px;top:180px;font-family:Scr;color:var(--red);font-size:180px;line-height:1;letter-spacing:0;--k:drop;--d:.2s">“</div>
 <div class="abs an" style="left:${I?150:160}px;top:${I?310:330}px;width:${I?640:850}px;text-align:${I?'left':'center'};font-size:${s.fs||38}px;line-height:1.4;letter-spacing:.08em;--k:up;--d:.5s">„${s.q}“</div>
 <div class="abs an" style="left:${I?150:160}px;top:${s.at||610}px;width:${I?640:850}px;text-align:${I?'left':'center'};font-size:22px;letter-spacing:.14em;--k:fade;--d:1.1s">${s.a}</div>
 ${I?pol(s.img,860,190,430,470,1.5,s.cap||'',.3,'right',s.pos):deco.quill(1000,200,330,.7)}
 ${pk?plus(I?150:555,I?680:680,pk,'Въпрос','hs',1.3):''}`};
T.numbers=s=>`${deco.stains()}<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:58px')}${line(380,205,650)}
 ${s.rows.map((r,k)=>{const y=245+k*(470/s.rows.length);return `<div class="abs an" style="left:${s.nx||180}px;top:${y}px;width:${(s.nw||300)}px;text-align:right;font-family:Scr;color:var(--red);font-size:${s.nf||64}px;line-height:1;letter-spacing:0;--k:left;--d:${.4+k*.2}s">${r[0]}</div>
 <div class="abs an" style="left:${(s.nx||180)+(s.nw||300)+30}px;top:${y+12}px;width:${880-(s.nw||300)}px;font-size:23px;letter-spacing:.12em;line-height:1.4;--k:right;--d:${.5+k*.2}s">${r[1]}</div>
 ${r[2]?plus((s.nx||180)+(s.nw||300)-62,y+(s.nf||64)+14,pop(r[2],r[3]),'','sm',.9+k*.2):''}`}).join('')}`;
T.bar=s=>{const pk=s.qa?pop(s.qt||'Въпроси',QA(s.qa)):null;
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:56px')}${line(380,205,650)}
 <div class="abs an" style="left:190px;top:235px;width:360px;text-align:right;font-family:Scr;color:var(--red);font-size:140px;line-height:1;letter-spacing:0;--k:zoom;--d:.4s">${s.num}</div>
 <div class="abs an" style="left:580px;top:290px;width:660px;font-size:24px;letter-spacing:.1em;line-height:1.45;--k:right;--d:.6s">${s.text}</div>
 <div class="bar" style="left:260px;top:445px;width:880px">${s.segs.map((g,k)=>`<i style="width:${g[0]}%;background:${g[1]};--d:${.8+k*.35}s" title="${g[2]}"></i>`).join('')}</div>
 <div class="ticks" style="left:260px;top:537px;width:880px">${Array.from({length:11},(_,k)=>`<i style="left:${k*10}%;height:${k%5?16:30}px"></i>`).join('')}</div>
 ${s.segs.map((g,k)=>{let x=s.segs.slice(0,k).reduce((a,b)=>a+b[0],0);return `<div class="abs an" style="left:${260+x*8.8}px;width:${g[0]*8.8}px;top:580px;text-align:center;font-size:18px;letter-spacing:.06em;line-height:1.3;--k:up;--d:${1.2+k*.3}s"><span style="font-family:Scr;font-size:30px;color:${g[1]};letter-spacing:0">${g[0]} %</span><br>${g[2]}</div>`}).join('')}
 ${pk?plus(674,670,pk,'Въпрос','hs',2):''}`};
T.seals=s=>{const n=s.items.length,cols=s.cols||2,rows=Math.ceil(n/cols),I=!!s.img;const W=I?600:520,X0=I?620:150,gx=I?0:560,rh=Math.min(130,500/rows);
 return `${s.stain?deco.splatR():''}<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,I?'left:620px;top:120px;width:700px;font-size:54px':'left:0;right:0;top:118px;text-align:center;font-size:56px')}${I?line(610,200,690):line(380,205,650)}
 ${I?pol(s.img,95,185,450,520,-1.5,s.cap||'',.2,'left',s.pos):''}
 ${s.items.map((t,k)=>{const c=I?0:k%cols,r=I?k:Math.floor(k/cols);const x=X0+c*gx,y=(I?225:235)+r*rh;const rev=s.reveal;
  return `<div class="card an" style="left:${x+40}px;top:${y+8}px;width:${W-40}px;height:${rh-18}px;--k:${c?'right':'left'};--d:${.3+k*.1}s"></div>
  <div class="seal an" style="left:${x}px;top:${y+(rh-18)/2+8-44}px;--k:drop;--d:${.4+k*.1}s;${rev?'cursor:pointer':''}" ${rev?`data-rev="${k}"`:''}>${s.ic?s.ic[k]:k+1}</div>
  <div class="abs an" style="left:${x+120}px;top:${y+8}px;width:${W-140}px;height:${rh-18}px;display:flex;flex-direction:column;justify-content:center;font-size:${s.fs||19}px;letter-spacing:.07em;line-height:1.35;--k:fade;--d:${.5+k*.1}s;${rev?'cursor:pointer':''}" ${rev?`data-rev="${k}"`:''}>${rev?`<span style="color:var(--dred)">${t[0]}</span><span class="rvt" style="opacity:0;transition:opacity .4s;font-size:.9em">${t[1]}</span>`:t}</div>`}).join('')}
 ${s.qa?plus(I?470:1260,I?640:120,pop(s.qt||'Въпрос',QA(s.qa)),'','hs',1.4):''}`};
T.three=s=>{const P3=[[95,220,370,260,-3],[505,400,370,260,2],[930,220,370,260,-2]];
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:56px')}
 ${s.items.map((it,k)=>{const p=P3[k];return pol(it[0],p[0],p[1],p[2],p[3],p[4],it[1],.3+k*.2,'zoom',it[4])+plus(p[0]+p[2]-20,p[1]+p[3]-20,pop(it[2],it[3]),'','hs',1+k*.2)+`<div class="abs an" style="left:${p[0]}px;top:${p[1]+p[3]+38}px;width:${p[2]+30}px;text-align:center;font-size:18px;letter-spacing:.1em;--k:fade;--d:${1.2+k*.2}s">${it[1]}</div>`}).join('')}
 ${s.note?`<div class="abs an" style="left:110px;top:560px;width:360px;font-size:18px;letter-spacing:.08em;line-height:1.45;color:#5c4d44;--k:fade;--d:1.6s">${s.note}</div>`:''}`};
T.hot=s=>{const W=s.w||900,H=s.h||560,X=(1410-W)/2,Y=s.y||170;
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,`left:0;right:0;top:${Y-62}px;text-align:center;font-size:44px`)}
 <div class="pol an" style="left:${X}px;top:${Y}px;width:${W}px;height:${H}px;--k:zoom;--d:.3s"><img src="${s.img}" alt=""></div>
 ${s.hot.map((h,k)=>`<button class="plus sm hs an" data-pop="${pop(h[2],h[3])}" style="left:${X+16+h[0]*(W-32)-22}px;top:${Y+16+h[1]*(H-32)-22}px;--k:drop;--d:${.9+k*.12}s" title="${h[2]}">+</button>`).join('')}
 <button class="plus sm an" data-img="${s.img}" data-cap="${s.cap||''}" style="left:${X+W-30}px;top:${Y-14}px;--k:drop;--d:1.6s;font-size:22px" title="Увеличи">⤢</button>
 ${s.note?`<div class="abs an" style="left:0;right:0;top:${Y+H+12}px;text-align:center;font-size:17px;letter-spacing:.08em;color:#5c4d44;--k:fade;--d:1.4s">${s.note}</div>`:''}`};
T.doc=s=>{const pk=pop(s.qt||'Анализирайте документа',QA(s.qa));
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:110px;top:118px;width:1190px;font-size:'+(s.fs||50)+'px')}${line(100,198,1200)}
 <div class="card an" style="left:110px;top:225px;width:${s.img?880:1190}px;height:${s.ch||440}px;padding:26px 34px;overflow:auto;--k:up;--d:.5s"><div class="tx doc" style="font-size:${s.ts||19}px;letter-spacing:.04em;line-height:1.55">${s.text}</div><div style="margin-top:10px;font-size:16px;letter-spacing:.1em;color:#6b5a4f">${s.src}</div></div>
 ${s.img?pol(s.img,1030,230,270,330,2,s.cap||'',.6,'right',s.pos):''}
 ${plus(110,690,pk,'Въпроси към документа','hs',1.2)}`};
T.timeline=s=>{const n=s.items.length;
 return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:56px')}
 <div class="tlw an" style="--k:fade;--d:.4s"><div class="tlr" style="width:${n*380}px"><div class="tll" style="width:${n*380}px"></div>
 ${s.items.map((it,k)=>`<div class="tli" style="left:${k*380}px"><div class="dt">${it[0]}</div><div class="ci" data-ci></div><div class="cd">${it[1]?`<img class="zoom" data-img="${it[1]}" data-cap="${it[2]}" src="${it[1]}" alt="" style="object-position:${it[3]||'50% 30%'}">`:''}<div>${it[2]}</div></div></div>`).join('')}</div></div>
 <button class="tla" data-tl="-1" style="left:60px">‹</button><button class="tla" data-tl="1" style="left:1306px">›</button>
 <div class="tlbar"><i></i></div>`};
T.quiz=s=>{return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:56px')}
 <div class="qz" data-q="0">${s.qs.map((q,i)=>`<div class="qq" style="display:${i?'none':'block'}">
 <div class="abs an" style="left:0;right:0;top:225px;text-align:center;font-size:24px;letter-spacing:.08em;--k:fade;--d:.4s">${i+1}/${s.qs.length}. ${q.q}</div>
 ${q.o.map((o,k)=>`<div class="qo an" data-k="${k}" style="left:${(1410-(q.o.length*330-30))/2+k*330}px;top:290px;width:300px;height:280px;--k:up;--d:${.5+k*.1}s"><img src="${o[0]}" alt="" style="object-position:${o[2]||'50% 25%'}"><div class="nm">${o[1]||''}</div></div>`).join('')}
 <div class="abs fb" style="left:200px;right:200px;top:625px;text-align:center;font-size:20px;letter-spacing:.06em;min-height:30px"></div></div>`).join('')}</div>
 <button class="btn an" data-send style="left:640px;top:680px;--k:up;--d:.8s">Провери</button>`};
T.drag=s=>{return `<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:112px;text-align:center;font-size:44px')}
 <div class="score an" style="left:1170px;top:120px;--k:fade;--d:.4s">0/${s.imgs.length}</div>
 <div class="dg" data-n="${s.imgs.length}">${s.imgs.map((m,k)=>{const n=s.imgs.length,w=Math.min(220,(1180-(n-1)*20)/n),x=(1410-(n*w+(n-1)*20))/2+k*(w+20);
 return `<div class="pol an" style="left:${x}px;top:300px;width:${w}px;height:${w*1.25}px;padding:10px;--k:up;--d:${.3+k*.1}s"><img src="${m[0]}" alt="" style="object-position:${m[2]||'50% 25%'}"></div><div class="slot" data-ans="${k}" style="left:${x}px;top:${300+w*1.25+18}px;width:${w}px;height:46px"></div>`}).join('')}</div>
 <div class="chips">${s.imgs.map((m,k)=>`<div class="chip" data-k="${k}">${m[1]}</div>`).join('')}</div>`};
T.table=s=>`<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:110px;top:112px;width:1190px;font-size:50px')}
 <div class="abs an" style="left:110px;top:190px;width:1190px;font-size:15px;letter-spacing:.1em;color:#6b5a4f;--k:fade;--d:.3s">Натиснете „+“ в клетката, за да видите отговора.</div>
 <div class="abs an" style="left:110px;top:222px;width:1190px;--k:up;--d:.4s"><table class="t"><tr><th></th>${s.head.map(h=>`<th>${h}</th>`).join('')}</tr>${s.rows.map(r=>`<tr><td class="h">${r[0]}</td>${r.slice(1).map(c=>`<td class="c">${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
T.chart=s=>{const mx=Math.max(...s.bars.map(b=>b[1]));const pk=s.qa?pop(s.qt||'Въпроси',QA(s.qa)):null;
 return `<div class="hd an" style="--k:down">${D.head}</div>
 <div class="abs an" style="left:170px;top:200px;width:520px;height:440px;border-left:2px solid #2f2a29;border-bottom:2px solid #2f2a29;--k:fade;--d:.2s">${s.bars.map((b,k)=>`<div class="vb" style="left:${50+k*(440/s.bars.length)}px;width:${300/s.bars.length}px;height:${b[1]/mx*380}px;--d:${.4+k*.25}s"></div><div class="abs" style="left:${50+k*(440/s.bars.length)}px;width:${300/s.bars.length}px;bottom:${b[1]/mx*380+8}px;text-align:center;font-family:Scr;color:var(--red);font-size:34px;letter-spacing:0">${b[2]}</div><div class="abs" style="left:${20+k*(440/s.bars.length)}px;width:${360/s.bars.length}px;bottom:-62px;text-align:center;font-size:17px;line-height:1.25">${b[0]}</div>`).join('')}</div>
 ${sc(s.title,'left:760px;top:190px;width:580px;font-size:'+(s.fs||44)+'px')}${line(750,275,580)}
 <div class="abs tx an" style="left:760px;top:300px;width:540px;font-size:20px;letter-spacing:.08em;--k:up;--d:.9s">${s.text}</div>
 ${pk?plus(760,660,pk,'Въпрос','hs',1.3):''}`};
T.concl=s=>`<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:112px;text-align:center;font-size:58px')}${line(380,198,650)}
 <div class="abs an" style="left:110px;top:250px;width:330px;font-size:21px;letter-spacing:.1em;line-height:1.5;--k:left;--d:.4s">${s.left}</div>
 <div class="abs an" style="left:455px;top:240px;width:2px;height:460px;background:#2f2a29;--k:fade;--d:.5s"></div>
 <div class="card an" style="left:480px;top:225px;width:840px;height:490px;padding:26px 34px;--k:up;--d:.5s"><div style="font-size:20px;letter-spacing:.1em;margin-bottom:12px">${s.lead}</div><ul class="tx" style="columns:2;column-gap:36px;font-size:17.5px;letter-spacing:.05em;line-height:1.45;margin:0;padding-left:20px">${s.items.map(x=>`<li style="break-inside:avoid;margin-bottom:10px">${x}</li>`).join('')}</ul></div>`;
T.end=s=>`${deco.stains(.1)}${deco.seal(629,117,144,.3)}${deco.quill(950,280,420,.6)}
 <h2 class="sc abs an wr" style="left:200px;right:200px;top:300px;text-align:center;font-size:92px;--d:.6s">${s.title}</h2>
 ${line(380,430,650,1.6)}
 <div class="abs an" style="left:200px;right:200px;top:455px;text-align:center;font-size:24px;letter-spacing:.14em;--k:up;--d:1.8s">${s.sub}</div>
 <button class="btn an" data-go="1" style="left:612px;top:560px;--k:up;--d:2.1s">↩ към плана</button>`;
T.slider=s=>`<div class="hd an" style="--k:down">${D.head}</div>${sc(s.title,'left:0;right:0;top:118px;text-align:center;font-size:56px')}
 <div class="cmp an" style="left:305px;top:220px;width:800px;height:500px;--k:zoom;--d:.4s"><img src="${s.b[0]}" alt="" style="object-position:${s.b[2]||'50% 40%'}"><div class="lab" style="right:0">${s.b[1]}</div><div class="tp" style="width:50%"><img src="${s.a[0]}" alt="" style="width:800px;object-position:${s.a[2]||'50% 40%'}"><div class="lab" style="left:0;width:400px">${s.a[1]}</div></div><div class="hd2" style="left:50%"></div></div>
 ${s.qa?plus(1130,640,pop(s.qt||'Сравнете',QA(s.qa)),'Сравнете','hs',1.2):''}`;
/* render */
stage.insertAdjacentHTML('afterbegin',D.slides.map((s,i)=>`<section class="s" data-i="${i}">${T[s.type](s)}</section>`).join(''));
stage.insertAdjacentHTML('beforeend',`<div id="nav"><button class="nb" id="pv" title="Назад">←</button><button class="nb" id="nx" title="Напред">→</button><button class="nb" id="hm" title="Към плана">☰ План</button><div id="cnt"></div></div>
<div id="ov"><div id="pb"><button class="plus" id="px" style="transform:rotate(45deg)" title="Затвори">+</button><div id="ph"></div><div id="pc"></div></div></div><div id="lb"><img alt=""><div></div></div>`);
function fit(){const k=Math.min(innerWidth/1410,innerHeight/797);stage.style.transform=`translate(-50%,-50%) scale(${k})`}
addEventListener('resize',fit);fit();
const S=$$('.s');let cur=0;
function go(i){i=Math.max(0,Math.min(S.length-1,i));S[cur].classList.remove('on');cur=i;const s=S[cur];void s.offsetWidth;s.classList.add('on');
 $('#cnt').textContent=(cur+1)+' / '+S.length;$('#pv').style.visibility=cur?'visible':'hidden';$('#nx').style.visibility=cur<S.length-1?'visible':'hidden';$('#hm').style.visibility=cur==1?'hidden':'visible';closePop();
 try{history.replaceState(null,'','#'+(cur+1))}catch(e){}}
window.go=go;
$('#nx').onclick=()=>go(cur+1);$('#pv').onclick=()=>go(cur-1);$('#hm').onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.key==='Escape'){closePop();closeLb();return}if($('#ov').classList.contains('on')||$('#lb').classList.contains('on'))return;
 if(e.key==='ArrowRight'||e.key==='PageDown')go(cur+1);if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1)});
const ov=$('#ov'),pb=$('#pb');
function openPop(k){const p=P[k];if(!p)return;$('#ph').innerHTML=p[0];$('#pc').innerHTML=p[1];pb.classList.toggle('wide',!!p[2]);pb.style.animation='none';void pb.offsetWidth;pb.style.animation='';ov.classList.add('on');$('#pc').scrollTop=0}
function closePop(){ov.classList.remove('on')}
$('#px').onclick=closePop;ov.onclick=e=>{if(e.target===ov)closePop()};
const lb=$('#lb');function closeLb(){lb.classList.remove('on')}lb.onclick=closeLb;
document.addEventListener('click',e=>{const t=e.target;
 const g=t.closest('[data-go]');if(g){go(+g.dataset.go);return}
 const p=t.closest('[data-pop]');if(p){openPop(p.dataset.pop);return}
 const r=t.closest('.rv');if(r){r.nextElementSibling.classList.toggle('on');return}
 const c=t.closest('td.c');if(c){c.classList.toggle('o');return}
 const rv=t.closest('[data-rev]');if(rv){const s=rv.closest('.s');$$(`[data-rev="${rv.dataset.rev}"] .rvt`,s).forEach(x=>x.style.opacity=x.style.opacity=='1'?'0':'1');return}
 const tl=t.closest('[data-tl]');if(tl){const w=$('.tlw',tl.closest('.s'));w.scrollLeft+= +tl.dataset.tl*380;return}
 const ci=t.closest('[data-ci]');if(ci){ci.classList.toggle('on');const cd=ci.nextElementSibling;cd.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});return}
 const qo=t.closest('.qo');if(qo){$$('.qo',qo.parentElement).forEach(x=>x.classList.remove('sel','ok','no'));qo.classList.add('sel');return}
 const sd=t.closest('[data-send]');if(sd){quiz(sd.closest('.s'));return}
 const z=t.closest('[data-img]');if(z){lb.querySelector('img').src=z.dataset.img;lb.querySelector('div').textContent=z.dataset.cap||'';lb.classList.add('on');return}
});
$$('.tlw').forEach(w=>w.addEventListener('scroll',()=>{const b=$('.tlbar i',w.closest('.s'));const f=w.clientWidth/w.scrollWidth;b.style.width=f*100+'%';b.style.marginLeft=(w.scrollLeft/w.scrollWidth*100)+'%'}));
function quiz(s){const z=$('.qz',s),i=+z.dataset.q,data=D.slides[+s.dataset.i].qs,q=$$('.qq',z)[i],sel=$('.qo.sel',q),fb=$('.fb',q),b=$('[data-send]',s);
 if(b.dataset.next){b.removeAttribute('data-next');q.style.display='none';const n=(i+1)%data.length;z.dataset.q=n;const nq=$$('.qq',z)[n];nq.style.display='block';$$('.qo',nq).forEach(x=>x.classList.remove('sel','ok','no'));$('.fb',nq).textContent='';b.textContent='Провери';return}
 if(!sel){fb.textContent='Изберете отговор.';return}
 const ok=+sel.dataset.k===data[i].ok;sel.classList.add(ok?'ok':'no');if(!ok)$$('.qo',q)[data[i].ok].classList.add('ok');
 fb.innerHTML=(ok?'<span style="color:#2e7d32">Вярно!</span> ':'<span style="color:var(--red)">Не съвсем.</span> ')+data[i].e;b.dataset.next=1;b.textContent=i<data.length-1?'Следващ въпрос →':'Отначало ↻'}
/* drag */
$$('.s').forEach(s=>{const chips=$$('.chip',s);if(!chips.length)return;const n=chips.length,sc_=$('.score',s);
 const order=[...chips.keys()].sort(()=>Math.random()-.5);let x=0;const widths=[];
 
 const place=()=>{let tot=0;const ws=chips.map(c=>c.offsetWidth+16);tot=ws.reduce((a,b)=>a+b,0)-16;let xx=(1410-tot)/2;order.forEach(k=>{const c=chips[k];if(c.classList.contains('ok'))return;c.style.left=xx+'px';c.style.top='205px';c.dataset.hx=xx;xx+=ws[k]})};
 s._place=place;
 chips.forEach(c=>{c.addEventListener('pointerdown',e=>{if(c.classList.contains('ok'))return;c.setPointerCapture(e.pointerId);c.classList.add('dragging');const r=stage.getBoundingClientRect(),k=r.width/1410;const ox=e.clientX/k-parseFloat(c.style.left),oy=e.clientY/k-parseFloat(c.style.top);
  const mv=ev=>{c.style.left=(ev.clientX/k-ox)+'px';c.style.top=(ev.clientY/k-oy)+'px'};
  const up=ev=>{c.removeEventListener('pointermove',mv);c.removeEventListener('pointerup',up);c.classList.remove('dragging');
   const cx=parseFloat(c.style.left)+c.offsetWidth/2,cy=parseFloat(c.style.top)+c.offsetHeight/2;let hit=null;
   $$('.slot',s).forEach(sl=>{const L=parseFloat(sl.style.left),T=parseFloat(sl.style.top),W=parseFloat(sl.style.width),H=parseFloat(sl.style.height);if(cx>L-20&&cx<L+W+20&&cy>T-30&&cy<T+H+30)hit=sl});
   if(hit&&hit.dataset.ans===c.dataset.k&&!hit.dataset.done){hit.dataset.done=1;c.classList.add('ok');c.style.left=(parseFloat(hit.style.left)+parseFloat(hit.style.width)/2-c.offsetWidth/2)+'px';c.style.top=(parseFloat(hit.style.top)+2)+'px';hit.style.border='0';hit.style.outline='0';hit.style.background='none';
    const d=$$('.chip.ok',s).length;sc_.textContent=d+'/'+n;if(d===n)sc_.style.color='#2e7d32'}
   else{c.style.transition='left .3s,top .3s';c.style.left=c.dataset.hx+'px';c.style.top='205px';setTimeout(()=>c.style.transition='',320)}};
  c.addEventListener('pointermove',mv);c.addEventListener('pointerup',up)})})});
/* slider */
$$('.cmp').forEach(c=>{const tp=$('.tp',c),h=$('.hd2',c);const set=e=>{const r=c.getBoundingClientRect();let f=(e.clientX-r.left)/r.width;f=Math.max(0,Math.min(1,f));tp.style.width=f*100+'%';h.style.left=f*100+'%'};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);set(e);const mv=ev=>set(ev);c.addEventListener('pointermove',mv);c.addEventListener('pointerup',()=>c.removeEventListener('pointermove',mv),{once:true})})});
let tx0=null;stage.addEventListener('touchstart',e=>tx0=e.touches[0].clientX,{passive:true});
stage.addEventListener('touchend',e=>{if(tx0==null)return;const d=e.changedTouches[0].clientX-tx0;if(Math.abs(d)>80&&!ov.classList.contains('on')&&!e.target.closest('.chip,.cmp,.tlw'))go(cur+(d<0?1:-1));tx0=null});
document.fonts.ready.then(()=>$$('.s').forEach(s=>s._place&&s._place()));
const h=parseInt((location.hash||'').slice(1));go(h>0?h-1:0);
}
