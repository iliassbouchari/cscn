'use strict';
(function(){
const R = {
  fr:{tt:'Emploi du temps',ev:'Calendrier',rs:'Ressources',
    evT:'Calendrier universitaire',evI:'Faculté Polydisciplinaire Sidi Bennour, année 2026-2027. Conseil d\u2019établissement du 16 novembre 2026.',gS5:'Semestre 5, session d\u2019automne',gSp:'Semestres 2, 4 et 6, session de printemps',gH:'Jours fériés',gHn:'Jours fériés nationaux et religieux, en vert sur le calendrier officiel.',leg:'Légende',src:'Calendrier officiel (image)',srcD:'Touchez pour ouvrir et zoomer.',before:'avant le',from:'à partir du',
    rsT:'Ressources',rsI:'Tous les dossiers Google Drive de la licence CSCN. Ils s\u2019ouvrent dans Drive.',open:'Ouvrir',
    s5:'Ressources S5',s5d:'Cours, TD et TP du semestre 5',
    lab:'Ressources & logiciels',labd:'Notes Cisco, ISO Linux et Windows, Proxmox, VirtualBox, VMware, Packet Tracer',
    bycourse:'Par module'},
  en:{tt:'Timetable',ev:'Calendar',rs:'Resources',
    evT:'University calendar',evI:'Faculté Polydisciplinaire Sidi Bennour, year 2026-2027. Establishment council of 16 November 2026.',gS5:'Semester 5, autumn session',gSp:'Semesters 2, 4 and 6, spring session',gH:'Public holidays',gHn:'National and religious holidays, in green on the official calendar.',leg:'Legend',src:'Official calendar (image)',srcD:'Tap to open and zoom.',before:'before',from:'from',
    rsT:'Resources',rsI:'All Google Drive folders for the CSCN licence. They open in Drive.',open:'Open',
    s5:'S5 resources',s5d:'Semester 5 lectures, TDs and labs',
    lab:'Resources & software',labd:'Cisco notes, Linux and Windows ISOs, Proxmox, VirtualBox, VMware, Packet Tracer',
    bycourse:'By module'}
};
const LAB='https://drive.google.com/drive/folders/1KQs31Ee63mKGNlSj9PHKeUM2EY2_bhWx';
const $=id=>document.getElementById(id);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function card(href,title,desc,open){const a=el('a','rs-card');a.href=href;a.target='_blank';a.rel='noopener noreferrer';
  a.appendChild(el('span','rs-ico'));const b=el('span','rs-body');b.appendChild(el('strong',null,title));if(desc)b.appendChild(el('small',null,desc));a.appendChild(b);a.appendChild(el('span','rs-go',open+' \u2197'));return a}
let tab=(location.hash.slice(1)||'tt');if(!['tt','ev','rs'].includes(tab))tab='tt';
function lang(){return document.documentElement.lang==='en'?'en':'fr'}
function render(){
  const t=R[lang()];
  ['tt','ev','rs'].forEach(k=>{const b=$('tab-'+k);b.textContent=t[k];b.setAttribute('aria-selected',String(k===tab));b.tabIndex=k===tab?0:-1;$('view-'+k).hidden=k!==tab});
  $('ev-title').textContent=t.evT;$('ev-intro').textContent=t.evI;
  const g=$('ev-grid');g.textContent='';g.className='cal';
  const L=lang(),loc=L==='en'?'en-GB':'fr-FR';
  const fd=(iso,o)=>new Date(iso+'T12:00:00Z').toLocaleDateString(loc,Object.assign({timeZone:'UTC'},o));
  const range=e=>{if(e.before)return t.before+' '+fd(e.before,{day:'numeric',month:'long',year:'numeric'});
    if(e.to){const a=new Date(e.from+'T12:00:00Z'),b=new Date(e.to+'T12:00:00Z');
      return a.getUTCMonth()===b.getUTCMonth()?a.getUTCDate()+' \u2013 '+fd(e.to,{day:'numeric',month:'long',year:'numeric'}):fd(e.from,{day:'numeric',month:'short'})+' \u2013 '+fd(e.to,{day:'numeric',month:'short',year:'numeric'})}
    return fd(e.from,{day:'numeric',month:'long',year:'numeric'})};
  const grp=(title,items)=>{const sec=el('section','cal-grp');sec.appendChild(el('h3','cal-h',title));
    items.filter(e=>!e.hide).forEach(e=>{const c=el('article','cal-item k-'+e.k);c.appendChild(el('div','cal-when',range(e)));
      const bd=el('div','cal-what');bd.appendChild(el('strong',null,e[L]));if(e.note)bd.appendChild(el('small',null,e.note[L]));c.appendChild(bd);sec.appendChild(c)});return sec};
  const C=window.CAL;
  g.appendChild(grp(t.gS5,C.s5));g.appendChild(grp(t.gSp,C.spring));
  const hs=el('section','cal-grp');hs.appendChild(el('h3','cal-h',t.gH));hs.appendChild(el('p','tt-note',t.gHn));
  const hl=el('div','cal-hol');C.holidays.forEach(h=>hl.appendChild(el('span','cal-chip',fd(h,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))));hs.appendChild(hl);g.appendChild(hs);
  const lg=el('section','cal-grp');lg.appendChild(el('h3','cal-h',t.leg));const ll=el('div','cal-leg');
  [['holiday',L==='en'?'Public holidays':'Jours fériés'],['stop',L==='en'?'Classes stop (revision)':'Arrêt des cours (révision)'],['exam',L==='en'?'Exam weeks':"Semaines d'examens"],['break',L==='en'?'Inter-semester break':'Vacances inter-semestrielles'],['delib',L==='en'?'Results':'Délibérations']].forEach(x=>{const i=el('span','cal-key');i.appendChild(el('i','sq k-'+x[0]));i.appendChild(document.createTextNode(x[1]));ll.appendChild(i)});
  lg.appendChild(ll);g.appendChild(lg);
  $('rs-title').textContent=t.rsT;$('rs-intro').textContent=t.rsI;
  const r=$('rs-grid');r.textContent='';
  r.appendChild(card(window.S5_URL||'https://drive.google.com/drive/folders/1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY',t.s5,t.s5d,t.open));
  r.appendChild(card(LAB,t.lab,t.labd,t.open));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;history.replaceState(null,'','#'+tab);render()});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
})();
