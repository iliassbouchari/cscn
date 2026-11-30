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
  $('ev-title').textContent=window.CAL_T[lang()].ttl;$('ev-intro').textContent=window.CAL_T[lang()].intro;
  window.renderCal($('ev-grid'),lang());
  $('rs-title').textContent=t.rsT;$('rs-intro').textContent=t.rsI;
  const r=$('rs-grid');r.textContent='';
  r.appendChild(card(window.S5_URL||'https://drive.google.com/drive/folders/1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY',t.s5,t.s5d,t.open));
  r.appendChild(card(LAB,t.lab,t.labd,t.open));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;history.replaceState(null,'','#'+tab);render()});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
})();
