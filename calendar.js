'use strict';
(function(){
const T={
 fr:{ttl:'Calendrier S5 et S6',intro:'Faculté Polydisciplinaire Sidi Bennour, année 2026-2027. Conseil d\u2019établissement du 16 novembre 2026.',
  s5:'Semestre 5',s5s:'Session d\u2019automne',s6:'Semestre 6',s6s:'Session de printemps',
  today:'Aujourd\u2019hui',done:'Terminé',now:'En cours',next:'À venir',none:'Rien pour le moment',
  inN:n=>'dans '+n+(n===1?' jour':' jours'),leftN:n=>n+(n===1?' jour restant':' jours restants'),endsToday:'se termine aujourd\u2019hui',isToday:'aujourd\u2019hui',
  started:'commencé',before:'avant le',from:'à partir du',to:'jusqu\u2019au',
  gSess:'Session en cours',gNext:'Prochaine date, dans',gExam:'Prochains examens',upNext:'Prochaine étape',plan:'À venir',prog:'Cours écoulés',hol:'Prochain jour férié',holN:'Jours fériés en vert',
  notes:'Notes sur les dates',course:'Cours',leg:'Légende',
  lg:{course:'Période de cours',stop:'Arrêt des cours (révision)',exam:'Examens, session normale',rattr:'Examens, rattrapage',delib:'Délibérations',break:'Vacances inter-semestrielles',holiday:'Jour férié'},
  courseTip:'Du début des cours à l\u2019arrêt des cours.',scrollHint:'Faites glisser pour voir toute la frise.',allDone:'Tout est passé',noHol:'Aucun',
  courseLab:{s5:'Cours S5',s6:'Cours S6'}},
 en:{ttl:'Calendar S5 and S6',intro:'Faculté Polydisciplinaire Sidi Bennour, year 2026-2027. Establishment council of 16 November 2026.',
  s5:'Semester 5',s5s:'Autumn session',s6:'Semester 6',s6s:'Spring session',
  today:'Today',done:'Done',now:'In progress',next:'Upcoming',none:'Nothing yet',
  inN:n=>'in '+n+(n===1?' day':' days'),leftN:n=>n+(n===1?' day left':' days left'),endsToday:'ends today',isToday:'today',
  started:'started',before:'before',from:'from',to:'until',
  gSess:'Current session',gNext:'Next date, in',gExam:'Next exams',upNext:'Up next',plan:'Upcoming',prog:'Classes elapsed',hol:'Next public holiday',holN:'Public holidays in green',
  notes:'Notes on dates',course:'Classes',leg:'Legend',
  lg:{course:'Classes period',stop:'Classes stop (revision)',exam:'Exams, normal session',rattr:'Exams, resit',delib:'Results',break:'Inter-semester break',holiday:'Public holiday'},
  courseTip:'From the first day of classes to the day classes stop.',scrollHint:'Swipe to see the whole timeline.',allDone:'All done',noHol:'None',
  courseLab:{s5:'S5 classes',s6:'S6 classes'}}
};
const MS=86400000;
const dn=iso=>Math.floor(Date.parse(iso+'T00:00:00Z')/MS);
const iso=n=>new Date(n*MS).toISOString().slice(0,10);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function todayN(){
  if(window.__TODAY)return dn(window.__TODAY);
  const d=new Date();return dn(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));
}
const clean=s=>s.replace(/\s*\(S\d(?:, S\d)*\)/g,'').replace(/ S2, S4, S6/,' S6').trim();
function build(list,key,L){
  const t=T[L];const vis=list.filter(e=>!e.hide);
  const start=vis.find(e=>e.k==='start'),stop=vis.find(e=>e.k==='stop');
  const out=[];
  out.push({k:'course',type:'range',f:dn(start.from),e:dn(stop.from),label:t.courseLab[key],tip:t.courseTip,note:start.note&&!/S[1-4]/.test(start.note[L])?start.note[L]:null,endLabel:true});
  vis.forEach(e=>{
    if(e.k==='start')return;
    const o={k:e.k,label:clean(e[L]),note:e.note?e.note[L]:null};
    if(e.before){o.type='point';o.f=o.e=dn(e.before)}
    else if(e.to){o.type='range';o.f=dn(e.from);o.e=dn(e.to)}
    else{o.type='open';o.f=dn(e.from);o.e=null}
    out.push(o);
  });
  return out;
}
function status(o,td){
  if(o.type==='point')return td>o.f?'done':td===o.f?'now':'next';
  if(o.type==='open')return td>=o.f?'now':'next';
  if(td>o.e+(o.endLabel?-1:0))return 'done';
  return td>=o.f?'now':'next';
}
function render(g,L){
  const t=T[L],loc=L==='en'?'en-GB':'fr-FR',td=todayN(),C=window.CAL;
  const fd=(n,o)=>new Date(n*MS).toLocaleDateString(loc,Object.assign({timeZone:'UTC'},o));
  const sd=n=>fd(n,{day:'numeric',month:'short'});
  const sdy=n=>fd(n,{day:'numeric',month:'short',year:'numeric'});
  const hol=C.holidays.map(dn);
  const sems=[
    {key:'s5',name:t.s5,sub:t.s5s,items:build(C.s5,'s5',L),a:dn('2026-09-14'),b:dn('2027-03-15')},
    {key:'s6',name:t.s6,sub:t.s6s,items:build(C.spring,'s6',L),a:dn('2027-02-01'),b:dn('2027-07-12')}
  ];
  sems.forEach(s=>s.items.forEach(o=>o.st=status(o,td)));
  const when=o=>{
    if(o.type==='point')return t.before+' '+sd(o.f);
    if(o.type==='open')return t.from+' '+sd(o.f);
    return sd(o.f)+' \u2192 '+sd(o.e);
  };
  const stText=o=>{
    if(o.st==='done')return t.done;
    if(o.st==='next')return t.inN(o.f-td);
    if(o.type==='range'){const n=o.e-td+(o.endLabel?0:1);return n<=0?t.endsToday:t.leftN(n)}
    if(o.type==='point')return t.isToday;
    return t.started;
  };
  g.textContent='';g.className='cal cal2';
  // ---- widget row
  const cur=sems.find(x=>x.items[0].st==='now')||null;
  const nextAll=[];sems.forEach(x=>x.items.forEach(o=>{if(o.k!=='course'&&o.st==='next')nextAll.push(Object.assign({sem:x.key.toUpperCase()},o))}));nextAll.sort((p,q)=>p.f-q.f);
  const nextExam=nextAll.find(o=>o.k==='exam'||o.k==='rattr');
  const wrow=el('div','gw');
  const wd=(cls,kick,big,small,tag)=>{const c=el('div','gw-c '+cls);c.appendChild(el('span','gw-blob'));c.appendChild(el('small','gw-k',kick));c.appendChild(el('b','gw-b',big));c.appendChild(el('span','gw-s',small));if(tag)c.appendChild(el('span','gw-tag',tag));wrow.appendChild(c)};
  const c0=sems[0].items[0],c1=sems[1].items[0];
  const curS=cur||(td<c0.f?sems[0]:td<c1.f?sems[1]:sems[1]);
  const ci=curS.items[0];
  wd('gw-lime',t.gSess,curS.name,ci.st==='now'?t.leftN(ci.e-td):ci.st==='next'?t.inN(ci.f-td):curS.sub,curS.sub);
  if(nextAll[0])wd('gw-orange',t.gNext,t.inN(nextAll[0].f-td).replace(/^(in|dans) /,''),nextAll[0].label,when(nextAll[0]));
  else wd('gw-orange',t.gNext,'\u2014',t.allDone);
  if(nextExam)wd('gw-cream',t.gExam,when(nextExam),nextExam.sem+' \u00b7 '+nextExam.label,stText(nextExam));
  else wd('gw-cream',t.gExam,'\u2014',t.none);
  const nh0=hol.filter(h=>h>=td).sort((a,b)=>a-b)[0];
  wd('gw-dark',t.hol,nh0?fd(nh0,{day:'numeric',month:'short'}):t.noHol,nh0?fd(nh0,{weekday:'long',year:'numeric'}):'',nh0?(nh0===td?t.isToday:t.inN(nh0-td)):'');
  g.appendChild(wrow);
  // ---- side panel
  const side=el('aside','cs');
  const hd=el('div','cs-id');const lg=document.getElementById('logo1');
  if(lg&&lg.src){const im=el('img','cs-logo');im.src=lg.src;im.alt='';im.width=56;im.height=56;hd.appendChild(im)}
  hd.appendChild(el('strong',null,'CSCN'));hd.appendChild(el('small',null,'S5 \u00b7 S6 \u00b7 2026-2027'));
  side.appendChild(hd);
  const tdy=el('div','cs-today');tdy.appendChild(el('small',null,t.today));tdy.appendChild(el('b',null,fd(td,{weekday:'long',day:'numeric',month:'long',year:'numeric'})));side.appendChild(tdy);
  const all=[];sems.forEach(s=>s.items.forEach(o=>{if(o.k!=='course'&&o.st!=='done')all.push(Object.assign({sem:s.name},o))}));
  all.sort((x,y)=>x.f-y.f);
  side.appendChild(el('h4','cs-h',t.upNext));
  const nx=all.find(o=>o.st==='next')||all[0];
  if(nx){const c=el('div','cs-next k-'+nx.k);c.appendChild(el('b',null,nx.label));c.appendChild(el('small',null,nx.sem+' \u00b7 '+when(nx)));c.appendChild(el('span','cs-chip',stText(nx)));side.appendChild(c)}
  else side.appendChild(el('p','cs-empty',t.allDone));
  side.appendChild(el('h4','cs-h',t.plan));
  const pl=all.filter(o=>o!==nx).slice(0,2);
  pl.forEach(o=>{const r=el('div','cs-plan k-'+o.k);r.appendChild(el('b',null,when(o)));r.appendChild(el('small',null,o.label));side.appendChild(r)});
  if(!pl.length)side.appendChild(el('p','cs-empty',t.none));
  side.appendChild(el('h4','cs-h',t.prog));
  const rg=el('div','cs-rings');
  sems.forEach(s=>{const c=s.items[0];const p=Math.max(0,Math.min(1,(td-c.f)/(c.e-c.f)));const w=el('div','cs-ring');
    const r=el('div','ring');r.style.setProperty('--p',Math.round(p*100));r.appendChild(el('span',null,Math.round(p*100)+'%'));w.appendChild(r);w.appendChild(el('small',null,s.key.toUpperCase()));rg.appendChild(w)});
  side.appendChild(rg);
  const nh=hol.filter(h=>h>=td).sort((a,b)=>a-b)[0];
  side.appendChild(el('h4','cs-h',t.hol));
  const hc=el('div','cs-hol');hc.appendChild(el('b',null,nh?fd(nh,{weekday:'short',day:'numeric',month:'short',year:'numeric'}):t.noHol));if(nh)hc.appendChild(el('small',null,nh===td?t.isToday:t.inN(nh-td)));side.appendChild(hc);
  {const kids=[...side.children],gr=[[],[],[]];let gi=0,hn=0;kids.forEach(k=>{if(k.tagName==='H4'){hn++;if(hn===1)gi=1;if(hn===3)gi=2}gr[gi].push(k)});
   side.textContent='';gr.forEach(a=>{const d=el('div','cs-g');a.forEach(k=>d.appendChild(k));side.appendChild(d)})}
  g.appendChild(side);
  // ---- main
  const main=el('div','cm');
  sems.forEach(s=>{
    const span=s.b-s.a+1;
    const card=el('section','gcard');
    const h=el('div','gcard-h');h.appendChild(el('h3',null,s.name));h.appendChild(el('span','gcard-sub',s.sub));card.appendChild(h);
    const sc=el('div','gt-scroll');const gt=el('div','gt');gt.style.setProperty('--wk',(7/span*100)+'%');
    const head=el('div','gt-row gt-headrow');head.appendChild(el('div','gt-lab gt-corner'));
    const ax=el('div','gt-track gt-axis');
    // months
    for(let n=s.a;n<=s.b;n++){const d=new Date(n*MS);
      if(d.getUTCDate()===1||n===s.a){
        const m=el('span','gt-m',fd(n,{month:'short'})+(d.getUTCMonth()===0?' '+d.getUTCFullYear():''));
        m.style.left=((n-s.a)/span*100)+'%';ax.appendChild(m)}}
    // week numbers (Mondays)
    for(let n=s.a;n<=s.b;n+=7){const w=el('span','gt-w',String(new Date(n*MS).getUTCDate()));w.style.left=((n-s.a)/span*100)+'%';ax.appendChild(w)}
    if(td>=s.a&&td<=s.b){const f=el('span','gt-flag',t.today);f.style.left=((td-s.a+.5)/span*100)+'%';ax.appendChild(f)}
    head.appendChild(ax);gt.appendChild(head);
    s.items.forEach(o=>{
      const row=el('div','gt-row');
      const lab=el('div','gt-lab');const pill=el('div','gt-pill k-'+o.k+' st-'+o.st);
      pill.appendChild(el('i','gt-dot'));
      const tx=el('span','gt-tx');tx.appendChild(el('strong',null,o.label));
      tx.appendChild(el('small',null,when(o)+' \u00b7 '+stText(o)));pill.appendChild(tx);lab.appendChild(pill);row.appendChild(lab);
      const tr=el('div','gt-track');
      hol.forEach(h=>{if(h>=s.a&&h<=s.b){const l=el('i','gt-hol');l.style.left=((h-s.a)/span*100)+'%';l.style.width=(100/span)+'%';tr.appendChild(l)}});
      const bar=el('div','gt-bar k-'+o.k+' ty-'+o.type+' st-'+o.st);
      bar.style.left=((o.f-s.a)/span*100)+'%';
      if(o.type==='point'){bar.style.left=((o.f-s.a+.5)/span*100)+'%'}
      else if(o.type==='range'){bar.style.width=(((o.e-o.f)+(o.endLabel?0:1))/span*100)+'%';
        const tot=o.e-o.f+(o.endLabel?0:1),el_=Math.max(0,Math.min(tot,td-o.f+(o.endLabel?0:1)));bar.style.setProperty('--fill',(el_/tot*100)+'%');
        if(o.endLabel&&tot*100/span*8>=90||false){}
        if(o.endLabel){bar.appendChild(el('span','gt-bt',o.st==='done'?t.done:o.st==='next'?t.inN(o.f-td):t.leftN(o.e-td)))}}
      else if(o.type==='open'){bar.style.width=Math.min(100-(o.f-s.a)/span*100,(14/span*100))+'%'}
      bar.title=o.label+' \u00b7 '+when(o)+(o.tip?' \u00b7 '+o.tip:'');
      tr.appendChild(bar);
      if(td>=s.a&&td<=s.b){const l=el('i','gt-now');l.style.left=((td-s.a+.5)/span*100)+'%';tr.appendChild(l)}
      row.appendChild(tr);gt.appendChild(row)});
    sc.appendChild(gt);card.appendChild(sc);
    card.appendChild(el('p','gt-hint',t.scrollHint));
    const ns=s.items.filter(o=>o.note);
    if(ns.length){const nb=el('div','gt-notes');nb.appendChild(el('b',null,t.notes));
      ns.forEach(o=>{const p=el('p',null);p.appendChild(el('strong',null,o.label+': '));p.appendChild(document.createTextNode(o.note));nb.appendChild(p)});card.appendChild(nb)}
    main.appendChild(card)});
  // legend
  const lgd=el('div','cal-leg gt-leg');
  ['course','stop','exam','rattr','delib','break','holiday'].forEach(k=>{const i=el('span','cal-key');i.appendChild(el('i','sq k-'+k));i.appendChild(document.createTextNode(t.lg[k]));lgd.appendChild(i)});
  main.appendChild(lgd);
  // status columns
  const cols=el('div','stc');
  [['done',t.done],['now',t.now],['next',t.next]].forEach(([k,title])=>{
    const col=el('section','stc-col st-'+k);const hh=el('h4','stc-h');hh.appendChild(document.createTextNode(title));
    const items=[];sems.forEach(s=>s.items.forEach(o=>{if(o.st===k)items.push(Object.assign({sem:s.key.toUpperCase()},o))}));
    items.sort((a,b)=>a.f-b.f);hh.appendChild(el('span','stc-n',String(items.length)));col.appendChild(hh);
    if(!items.length)col.appendChild(el('p','cs-empty',t.none));
    items.forEach(o=>{const c=el('div','stc-card k-'+o.k);const top=el('div','stc-top');top.appendChild(el('span','stc-s',o.sem));top.appendChild(el('small',null,stText(o)));c.appendChild(top);c.appendChild(el('b',null,o.label));c.appendChild(el('small',null,when(o)));col.appendChild(c)});
    cols.appendChild(col)});
  main.appendChild(cols);
  g.appendChild(main);
  requestAnimationFrame(()=>{g.querySelectorAll('.gt-now').forEach(n=>{const sc=n.closest('.gt-scroll');if(sc&&sc.scrollWidth>sc.clientWidth){const x=n.closest('.gt-track').offsetLeft+n.offsetLeft;sc.scrollLeft=Math.max(0,x-sc.clientWidth*0.35)}})});
}
window.renderCal=render;
window.CAL_T=T;
})();
