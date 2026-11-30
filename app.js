'use strict';
(function(){
const $ = id => document.getElementById(id);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const TABS = ['tt', 'ev', 'rs'];
const store = {
  get(k){ try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = store.get('cscn-lang') === 'en' ? 'en' : 'fr';
let theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
let sem = 's5';
let showPng = false;
const route = () => { const h = (location.hash || '#tt').slice(1); return TABS.includes(h) ? h : 'tt'; };

const T = {
fr: {
  tt:'Emploi du temps', ev:'Calendrier', rs:'Ressources', docTitle:'CSCN S5 : emploi du temps',
  unofficial:'Copie étudiante non officielle · Licence CSCN · FPSB',
  eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · Licence CSCN, Semestre 5',
  ttT:'Emploi du temps S5', eff:'En vigueur à partir du lundi 2 novembre 2026', posted:'Publié le 1 nov. 2026, 15:31', src:'Publication source', all:'Toutes les ressources S5',
  next:'Prochain cours', today:"Aujourd'hui", tomorrow:'Demain', td:'TD', cours:'Cours', noClass:'Pas de cours',
  open:'Ouvrir les ressources', openFor:'Ressources, ', opens:' (ouvre Google Drive)',
  exportPng:'Exporter en PNG', hidePng:'Masquer le PNG', dl:'Télécharger le PNG',
  hint:"Utilisez le bouton Télécharger, ou appuyez longuement sur l'image pour l'enregistrer.",
  imgAlt:"Emploi du temps CSCN, semestre 5, en une image : séances du lundi au vendredi par créneau avec cours, enseignant et salle, pas de cours le samedi.",
  nextNeutral:'Prochain cours non confirmé',
  nextNeutralWhy:"La fin des cours et les jours fériés ne sont pas confirmés pour ce calcul. La semaine type ci-dessous reste valable.",
  week:'Semaine type', weekend:'Samedi et dimanche : pas de cours.',
  glance:'À retenir', phase:'Phase en cours', mile:'Prochaine étape', exam:'Prochain examen', hol:'Prochain jour férié',
  calT:'Calendrier universitaire 2026-2027', calI:"Faculté Polydisciplinaire Sidi Bennour. Conseil d'établissement du 16 novembre 2026.",
  s5:'Semestre 5', s6:'Semestre 6', s5s:"Session d'automne", s6s:'Session de printemps', semL:'Semestre',
  done:'Terminé', now:'En cours', up:'À venir', inN:n=>'dans '+n+(n>1?' jours':' jour'), leftN:n=>n+(n>1?' jours restants':' jour restant'), lastDay:"dernier jour aujourd'hui",
  before:'Avant le', from:'À partir du', confirm:'Date à confirmer', source:"Source : calendrier de la faculté, Conseil d'établissement du 16 novembre 2026.",
  timeline:'Frise', textList:'Même information en texte', holidays:'Jours fériés',
  ph_pre:'Avant le début des cours', ph_cls:'Cours en cours', ph_stop:'Arrêt des cours, révision', ph_exam:'Examens', ph_res:'Résultats et délibérations', ph_brk:'Vacances inter-semestrielles',
  k:{start:'Début des cours',stop:'Révision',exam:'Examens',rattr:'Rattrapage',delib:'Résultats',break:'Vacances'},
  rsT:'Ressources', rsI:'Dossiers Google Drive de la licence CSCN. Ils s’ouvrent dans Drive.', gen:'Dossiers généraux', lab:'Ressources & logiciels',
  labd:'Notes Cisco, ISO Linux et Windows, Proxmox, VirtualBox, VMware, Packet Tracer', allD:'Cours, TD et TP du semestre 5', mods:'Modules',
  openDrive:'Ouvrir dans Google Drive', verified:'Dossier vérifié', pending:'Lien à venir', s6none:"Aucun module S6 dans l'emploi du temps pour l'instant.", contains:'Contient',
  langL:'Langue', themeL:'Thème', light:'Clair', dark:'Sombre', skipT:'Aller au contenu',
  foot:'Copie étudiante non officielle de l’emploi du temps CSCN, FPSB.'
},
en: {
  tt:'Timetable', ev:'Calendar', rs:'Resources', docTitle:'CSCN S5: timetable',
  unofficial:'Unofficial student copy · CSCN licence · FPSB',
  eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · CSCN licence, Semester 5',
  ttT:'S5 timetable', eff:'In effect from Monday, 2 November 2026', posted:'Posted 1 Nov 2026, 15:31', src:'Source post', all:'All S5 resources',
  next:'Next class', today:'Today', tomorrow:'Tomorrow', td:'TD', cours:'Lecture', noClass:'No classes',
  open:'Open resources', openFor:'Resources, ', opens:' (opens Google Drive)',
  exportPng:'Export PNG', hidePng:'Hide PNG', dl:'Download PNG',
  hint:'Use the Download button, or press and hold the image to save it.',
  imgAlt:'The CSCN Semester 5 timetable as one image: Monday to Friday sessions by time slot with course, teacher and room, no classes on Saturday.',
  nextNeutral:'Next class not confirmed',
  nextNeutralWhy:'The end of classes and the holidays are not confirmed for this calculation. The typical week below still applies.',
  week:'Typical week', weekend:'Saturday and Sunday: no classes.',
  glance:'At a glance', phase:'Current phase', mile:'Next milestone', exam:'Next exam', hol:'Next public holiday',
  calT:'University calendar 2026-2027', calI:'Faculté Polydisciplinaire Sidi Bennour. Establishment council of 16 November 2026.',
  s5:'Semester 5', s6:'Semester 6', s5s:'Autumn session', s6s:'Spring session', semL:'Semester',
  done:'Done', now:'In progress', up:'Upcoming', inN:n=>'in '+n+(n>1?' days':' day'), leftN:n=>n+(n>1?' days left':' day left'), lastDay:'last day today',
  before:'Before', from:'From', confirm:'Date to confirm', source:'Source: faculty calendar, Establishment council of 16 November 2026.',
  timeline:'Timeline', textList:'Same information as text', holidays:'Public holidays',
  ph_pre:'Before classes start', ph_cls:'Classes in progress', ph_stop:'Classes stopped, revision', ph_exam:'Exams', ph_res:'Results and deliberations', ph_brk:'Inter-semester break',
  k:{start:'Classes start',stop:'Revision',exam:'Exams',rattr:'Resit',delib:'Results',break:'Break'},
  rsT:'Resources', rsI:'Google Drive folders for the CSCN licence. They open in Drive.', gen:'General folders', lab:'Resources & software',
  labd:'Cisco notes, Linux and Windows ISOs, Proxmox, VirtualBox, VMware, Packet Tracer', allD:'Semester 5 lectures, TDs and labs', mods:'Modules',
  openDrive:'Open in Google Drive', verified:'Verified folder', pending:'Link coming soon', s6none:'No S6 modules in the timetable yet.', contains:'Contains',
  langL:'Language', themeL:'Theme', light:'Light', dark:'Dark', skipT:'Skip to content',
  foot:'Unofficial student copy of the CSCN timetable, FPSB.'
}};
const SHAPE = {start:'▶', stop:'◆', exam:'■', rattr:'▲', delib:'●', break:'▭'};
const CLS = {start:'course', stop:'rev', exam:'exam', rattr:'exam', delib:'res', break:''};

/* ---- dates: always the calendar date in Africa/Casablanca, never the device zone ---- */
const MS = 864e5;
const dn = iso => Math.floor(Date.parse(iso + 'T00:00:00Z') / MS);
function casa(d){
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Casablanca', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).formatToParts(d).map(x => [x.type, x.value]));
  return {date:`${p.year}-${p.month}-${p.day}`, min:(+p.hour) * 60 + (+p.minute)};
}
let C, TD;
const tick = () => { C = casa(new Date()); TD = dn(C.date); };
tick();
const loc = () => lang === 'en' ? 'en-GB' : 'fr-FR';
const fd = (n, o) => new Intl.DateTimeFormat(loc(), Object.assign({timeZone:'UTC'}, o)).format(new Date(n * MS));
const sd = (n, y) => fd(n, {day:'numeric', month:'short'}) + (y ? ' ' + new Date(n * MS).getUTCFullYear() : '');
const hh = h => String(h).padStart(2, '0') + ':00';
const teacher = s => { const m = /^(Pr\. )?(.*)$/.exec(s); return (m[1] || '') + m[2].charAt(0) + m[2].slice(1).toLowerCase(); };
const MOD = name => window.MODULES.find(m => m.name === name);
const HOL = window.CAL.holidays.map(dn);
const weekdayIdx = n => (new Date(n * MS).getUTCDay() + 6) % 7;

/* ---- calendar model (reads window.CAL from events.js, unchanged) ---- */
const SEMKEY = {s5:'s5', s6:'spring'};
function whenText(o, t){
  const long = {day:'numeric', month:'long', year:'numeric'};
  if (o.type === 'before') return t.before + ' ' + fd(o.f, long);
  if (o.type === 'from') return t.from + ' ' + fd(o.f, long);
  if (o.type === 'day') return fd(o.f, Object.assign({weekday:'long'}, long));
  const a = new Date(o.f * MS), b = new Date(o.e * MS);
  if (a.getUTCFullYear() !== b.getUTCFullYear()) return sd(o.f, 1) + ' – ' + sd(o.e, 1);
  if (a.getUTCMonth() !== b.getUTCMonth()) return sd(o.f) + ' – ' + sd(o.e, 1);
  return a.getUTCDate() + ' – ' + sd(o.e, 1);
}
function model(key){
  return window.CAL[SEMKEY[key]].filter(e => !e.hide).map(e => {
    const o = {k:e.k, label:e[lang], note:e.note ? e.note[lang] : null, warn:!!(e.note && /grille|grid/i.test(e.note.fr + e.note.en))};
    if (e.before){ o.type = 'before'; o.f = o.e = dn(e.before); }
    else if (e.to){ o.type = 'range'; o.f = dn(e.from); o.e = dn(e.to); }
    else if (e.k === 'start'){ o.type = 'day'; o.f = o.e = dn(e.from); }
    else { o.type = 'from'; o.f = dn(e.from); o.e = null; }
    o.st = o.type === 'from' ? (TD >= o.f ? 'now' : 'up') : (TD > o.e ? 'done' : TD >= o.f ? 'now' : 'up');
    return o;
  });
}
function stText(o, t){
  if (o.st === 'done') return t.done;
  if (o.st === 'up') return t.up + ', ' + t.inN(o.f - TD);
  if (o.type === 'range'){ const n = o.e - TD + 1; return n <= 1 ? t.now + ', ' + t.lastDay : t.now + ', ' + t.leftN(n); }
  return t.now;
}
function phase(t){
  const all = [...model('s5').map(o => ({o, s:5})), ...model('s6').map(o => ({o, s:6}))];
  const cur = all.filter(x => x.o.st === 'now' && x.o.type === 'range');
  if (cur.length){ const x = cur[0]; const m = {stop:t.ph_stop, exam:t.ph_exam, rattr:t.ph_exam, break:t.ph_brk}[x.o.k]; return {a:'S' + x.s + ' · ' + m, b:whenText(x.o, t)}; }
  const s5 = model('s5'), st = s5[0], stop = s5[1];
  if (TD < st.f) return {a:t.ph_pre, b:whenText(st, t)};
  if (TD < stop.f) return {a:'S5 · ' + t.ph_cls, b:t.leftN(stop.f - TD) + ' → ' + sd(stop.f, 1)};
  return {a:t.ph_res, b:''};
}

/* ---- next class: neutral unless the recurrence rule is confirmed (window.NEXT_CLASS_VERIFIED) ---- */
function nextClass(){
  if (!window.NEXT_CLASS_VERIFIED || !window.NEXT_CLASS_RULE) return null;
  const rule = window.NEXT_CLASS_RULE, from = dn(rule.from), last = dn(rule.last);
  for (let n = Math.max(TD, from); n <= last; n++){
    if (weekdayIdx(n) > 4 || HOL.includes(n)) continue;
    const list = window.SESSIONS.filter(s => s.day === weekdayIdx(n)).sort((a, b) => a.start - b.start);
    for (const s of list){ if (n === TD && s.start * 60 + 120 <= C.min) continue; return {n, s}; }
  }
  return null;
}
function driveLink(m, t, cls, label){
  const a = el('a', cls, (label || t.open) + ' ↗');
  a.href = m.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', (label || t.open) + ' : ' + m.name + t.opens);
  return a;
}
function sessCard(s, t){
  const m = MOD(s.course) || {name:s.course, url:null};
  const c = el('div', 'sess' + (s.td ? ' td' : ''));
  const tm = el('div', 't', hh(s.start)); tm.appendChild(el('small', null, hh(s.start + 2))); c.appendChild(tm);
  const n = el('div', 'n', (s.td ? 'TD ' : '') + s.course); n.lang = 'fr'; c.appendChild(n);
  c.appendChild(el('div', 'm', s.room + ' · ' + teacher(s.teacher)));
  const a = el('div', 'a');
  a.appendChild(el('span', 'chip ' + (s.td ? 'rev' : 'course'), (s.td ? '■ ' : '▶ ') + (s.td ? t.td : t.cours)));
  a.appendChild(document.createTextNode(' '));
  if (m.url) a.appendChild(driveLink(m, t, 'btn ghost sm'));
  c.appendChild(a);
  return c;
}
function renderTT(){
  const t = T[lang], v = $('view-tt'); v.textContent = '';
  v.appendChild(el('h1', null, t.ttT));
  v.appendChild(el('p', 'eyebrow', t.eyebrow));
  const sub = el('p', 'sub', t.eff + ' · ' + t.posted + ' · ');
  const sa = el('a', null, t.src); sa.href = 'https://www.facebook.com/faculte.fpsb/posts/pfbid0RRnf5MT5mJXM3UgJX2t6b7CLjnvLVx5qPft1eX9H4gDTQQCCt3yfHdqZpcCDC68ml'; sa.rel = 'noopener'; sub.appendChild(sa); v.appendChild(sub);
  const nc = nextClass(), box = el('section', 'next'); box.setAttribute('aria-labelledby', 'nx-h');
  box.appendChild(el('small', null, t.next));
  if (nc){
    const m = MOD(nc.s.course);
    const dl = nc.n === TD ? t.today : nc.n === TD + 1 ? t.tomorrow : fd(nc.n, {weekday:'long', day:'numeric', month:'long'});
    const h = el('h2', null, dl + ' · ' + hh(nc.s.start) + ' – ' + hh(nc.s.start + 2)); h.id = 'nx-h'; box.appendChild(h);
    const p = el('p', null, nc.s.course + ' · ' + (nc.s.td ? t.td : t.cours) + ' · ' + nc.s.room + ' · ' + teacher(nc.s.teacher)); p.lang = 'fr'; box.appendChild(p);
    if (m && m.url) box.appendChild(driveLink(m, t, 'btn'));
  } else {
    const h = el('h2', null, t.nextNeutral); h.id = 'nx-h'; box.appendChild(h);
    box.appendChild(el('p', null, t.nextNeutralWhy));
  }
  v.appendChild(box);
  const r = el('div', 'row');
  const a = el('a', 'btn', t.all + ' ↗'); a.href = window.S5_URL; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', t.all + t.opens); r.appendChild(a);
  const pb = el('button', 'btn ghost', showPng ? t.hidePng : t.exportPng); pb.id = 'pngbtn'; pb.type = 'button'; pb.setAttribute('aria-expanded', String(showPng)); pb.setAttribute('aria-controls', 'tt-png');
  pb.onclick = () => { showPng = !showPng; renderTT(); $('pngbtn').focus(); };
  r.appendChild(pb); v.appendChild(r);
  const pg = el('div', 'pngbox'); pg.id = 'tt-png'; pg.hidden = !showPng;
  if (showPng){
    pg.appendChild(el('p', 'hint', t.hint));
    const im = el('img'); im.id = 'pngimg'; im.src = lang === 'fr' ? window.IMG_FR : window.IMG_EN; im.alt = t.imgAlt; pg.appendChild(im);
    pg.appendChild(el('br'));
    const d = el('a', 'btn sm', t.dl); d.id = 'dl'; d.href = im.src; d.download = 'cscn-timetable-' + lang + '.png'; pg.appendChild(d);
  }
  v.appendChild(pg);
  const days = lang === 'fr' ? ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const wdToday = weekdayIdx(TD);
  v.appendChild(el('h2', null, t.week));
  const g = el('div', 'grid'); g.setAttribute('role', 'table'); g.setAttribute('aria-label', t.week);
  g.appendChild(el('div', 'hd', ''));
  days.forEach((d, i) => { const h = el('div', 'hd' + (i === wdToday ? ' today' : ''), d + (i === wdToday ? ' · ' + t.today : '')); if (i === wdToday) h.setAttribute('aria-current', 'date'); g.appendChild(h); });
  [8, 10, 12, 14, 16].forEach(h => {
    g.appendChild(el('div', 'tm', hh(h) + '–' + hh(h + 2)));
    for (let d = 0; d < 5; d++){
      const c = el('div', 'cell' + (d === wdToday ? ' today' : ''));
      const s = window.SESSIONS.find(x => x.day === d && x.start === h);
      if (s) c.appendChild(sessCard(s, t));
      g.appendChild(c);
    }
  });
  v.appendChild(g);
  /* phone agenda: today first (Mon when weekend), then the following days */
  const ag = el('div', 'agenda'); ag.setAttribute('aria-label', t.week);
  for (let i = 0; i < 5; i++){
    const d = ((wdToday > 4 ? 0 : wdToday) + i) % 5;
    const sec = el('section', 'day' + (d === wdToday ? ' today' : ''));
    const h = el('h3', null, days[d]); if (d === wdToday){ h.appendChild(el('span', 'chip today', t.today)); sec.setAttribute('aria-current', 'date'); }
    sec.appendChild(h);
    window.SESSIONS.filter(x => x.day === d).sort((a, b) => a.start - b.start).forEach(s => sec.appendChild(sessCard(s, t)));
    if (!window.SESSIONS.some(x => x.day === d)) sec.appendChild(el('p', 'noclass', t.noClass));
    ag.appendChild(sec);
  }
  v.appendChild(ag);
  v.appendChild(el('p', 'hint', t.weekend));
}
function evCard(o, t){
  const c = el('article', 'ev ' + o.st);
  const d = el('div', 'd'); d.appendChild(el('b', null, String(new Date(o.f * MS).getUTCDate()))); d.appendChild(el('span', null, fd(o.f, {month:'short'}))); c.appendChild(d);
  const b = el('div'); b.appendChild(el('span', 'chip ' + CLS[o.k], SHAPE[o.k] + ' ' + t.k[o.k]));
  b.appendChild(el('h3', null, o.label)); b.appendChild(el('div', 'w', whenText(o, t))); b.appendChild(el('div', 'st', stText(o, t)));
  if (o.note) b.appendChild(el('p', 'note', (o.warn ? '⚠ ' + t.confirm + '. ' : 'ⓘ ') + o.note));
  c.appendChild(b); return c;
}
function renderEV(){
  const t = T[lang], v = $('view-ev'); v.textContent = '';
  v.appendChild(el('h1', null, t.calT)); v.appendChild(el('p', 'sub', t.calI));
  const gh = el('h2', null, t.glance); gh.id = 'gl-h'; v.appendChild(gh);
  const gl = el('section', 'glance'); gl.setAttribute('aria-labelledby', 'gl-h');
  const all = [...model('s5').map(o => ({o, s:'S5'})), ...model('s6').map(o => ({o, s:'S6'}))];
  const cell = (k, a, b, c2) => { const c = el('div', 'card'); c.appendChild(el('small', null, k)); c.appendChild(el('b', null, a)); if (b) c.appendChild(el('span', null, b)); if (c2){ c.appendChild(el('br')); c.appendChild(el('span', null, c2)); } gl.appendChild(c); };
  const ph = phase(t); cell(t.phase, ph.a, ph.b);
  const ms = all.filter(x => x.o.st === 'up' && !['exam', 'rattr'].includes(x.o.k)).sort((a, b) => a.o.f - b.o.f)[0];
  if (ms) cell(t.mile, ms.o.label, whenText(ms.o, t), ms.s + ' · ' + t.inN(ms.o.f - TD));
  const ex = all.filter(x => x.o.st !== 'done' && ['exam', 'rattr'].includes(x.o.k)).sort((a, b) => a.o.f - b.o.f)[0];
  if (ex) cell(t.exam, whenText(ex.o, t), ex.s + ' · ' + ex.o.label, ex.o.st === 'up' ? t.inN(ex.o.f - TD) : t.now);
  const nh = HOL.filter(h => h >= TD).sort((a, b) => a - b)[0];
  if (nh && nh - TD <= 90) cell(t.hol, fd(nh, {weekday:'long', day:'numeric', month:'long', year:'numeric'}), '', nh === TD ? t.today : t.inN(nh - TD));
  v.appendChild(gl);
  const sw = el('div', 'seg sem'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t.semL);
  [['s5', t.s5, t.s5s], ['s6', t.s6, t.s6s]].forEach(([k, a, b]) => { const bt = el('button', null, a + ' · ' + b); bt.type = 'button'; bt.id = 'sem-' + k; bt.setAttribute('aria-pressed', String(sem === k)); bt.onclick = () => { sem = k; renderEV(); $('sem-' + k).focus(); }; sw.appendChild(bt); });
  v.appendChild(sw);
  const items = model(sem);
  const lg = el('div', 'legend'); ['start', 'stop', 'exam', 'rattr', 'delib', 'break'].forEach(k => lg.appendChild(el('span', 'chip ' + CLS[k], SHAPE[k] + ' ' + t.k[k]))); v.appendChild(lg);
  const a = dn(sem === 's5' ? '2026-09-21' : '2027-02-08'), b = dn(sem === 's5' ? '2027-03-08' : '2027-07-12'), span = b - a;
  const tl = el('section', 'card tl'); tl.setAttribute('aria-label', t.timeline);
  const ax = el('div', 'ax');
  for (let n = a; n <= b; n++){ const d = new Date(n * MS); if (d.getUTCDate() === 1){ const s = el('span', null, fd(n, {month:'short'}) + (d.getUTCMonth() === 0 ? ' ' + d.getUTCFullYear() : '')); s.style.left = ((n - a) / span * 100) + '%'; ax.appendChild(s); } }
  tl.appendChild(ax);
  const pct = n => Math.max(0, Math.min(100, (n - a) / span * 100));
  items.forEach(o => {
    const r = el('div', 'r'); r.appendChild(el('div', 'l', SHAPE[o.k] + ' ' + o.label)); const tr = el('div', 'tr');
    const bar = el('div', 'bar k-' + o.k), bl = el('span', 'bl', whenText(o, t).replace(/ 20\d\d$/, ''));
    if (o.type === 'range'){ bar.style.left = pct(o.f) + '%'; bar.style.width = 'max(' + (pct(o.e + 1) - pct(o.f)) + '%,12px)'; bl.style.left = 'calc(' + pct(o.e + 1) + '% + 10px)'; }
    else if (o.type === 'from'){ bar.className += ' open'; bar.style.left = pct(o.f) + '%'; bar.style.width = '7%'; bl.style.right = '0'; bl.style.left = 'auto'; bl.style.top = '9px'; bl.style.background = 'var(--surface)'; bl.style.paddingLeft = '6px'; bl.textContent = t.from + ' ' + sd(o.f, 1); }
    else { bar.className += ' pt'; bar.style.left = 'calc(' + pct(o.f) + '% - 8px)'; bl.style.left = 'calc(' + pct(o.f) + '% + 14px)'; }
    if (o.type === 'range' && pct(o.e + 1) > 80){ bl.style.left = 'auto'; bl.style.right = 'calc(' + (100 - pct(o.f)) + '% + 10px)'; }
    if (o.type !== 'range' && o.type !== 'from' && pct(o.f) > 80){ bl.style.left = 'auto'; bl.style.right = 'calc(' + (100 - pct(o.f)) + '% + 14px)'; }
    tr.appendChild(bl); tr.appendChild(bar); r.appendChild(tr); tl.appendChild(r);
  });
  { const r = el('div', 'r'); r.appendChild(el('div', 'l', '★ ' + t.holidays)); const tr = el('div', 'tr'); HOL.filter(h => h >= a && h <= b).forEach(h => { const m = el('span', 'hs', '★'); m.style.left = 'calc(' + pct(h) + '% - 6px)'; m.title = fd(h, {day:'numeric', month:'long'}); tr.appendChild(m); }); r.appendChild(tr); tl.appendChild(r); }
  if (TD >= a && TD <= b){
    const ov = document.createElement('div'); ov.style.cssText = 'position:absolute;left:230px;right:0;top:14px;bottom:0;pointer-events:none';
    const ln = el('div', 'today'); ln.style.left = pct(TD) + '%'; const fl = el('span', 'tflag', t.today); fl.style.left = pct(TD) + '%';
    ov.appendChild(ln); ov.appendChild(fl); tl.style.position = 'relative'; tl.style.paddingTop = '28px'; tl.appendChild(ov);
  }
  v.appendChild(tl);
  v.appendChild(el('h2', null, t.textList));
  const lst = el('div', 'evlist'); let lastM = '';
  items.slice().sort((x, y) => x.f - y.f).forEach(o => { const m = fd(o.f, {month:'long', year:'numeric'}); if (m !== lastM){ lst.appendChild(el('h3', 'mh', m)); lastM = m; } lst.appendChild(evCard(o, t)); });
  v.appendChild(lst);
  v.appendChild(el('p', 'src', t.source));
}
function renderRS(){
  const t = T[lang], v = $('view-rs'); v.textContent = '';
  v.appendChild(el('h1', null, t.rsT)); v.appendChild(el('p', 'sub', t.rsI));
  v.appendChild(el('h2', null, t.gen));
  const g = el('div', 'rg');
  const gc = (title, d, url) => { const c = el('div', 'rc'); c.appendChild(el('strong', null, title)); c.appendChild(el('small', null, d)); const a = el('a', 'btn', t.openDrive + ' ↗'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', t.openDrive + ' : ' + title + t.opens); c.appendChild(a); g.appendChild(c); };
  gc(t.all, t.allD, window.S5_URL); gc(t.lab, t.labd, window.LAB_URL); v.appendChild(g);
  v.appendChild(el('h2', null, t.s5 + ' · ' + t.mods));
  const mg = el('div', 'rg');
  window.MODULES.forEach(m => {
    const c = el('div', 'rc' + (m.url ? '' : ' pend')); const n = el('strong', null, m.name); n.lang = 'fr'; c.appendChild(n);
    if (m.url){
      c.appendChild(el('small', null, t.contains + ' : ' + m.has.join(' · ')));
      c.appendChild(el('div')).appendChild(el('span', 'chip hol', '✓ ' + t.verified));
      c.appendChild(driveLink(m, t, 'btn', t.openDrive));
    } else {
      c.appendChild(el('div')).appendChild(el('span', 'chip warn', '⏳ ' + t.pending));
    }
    mg.appendChild(c);
  });
  v.appendChild(mg);
  v.appendChild(el('h2', null, t.s6)); v.appendChild(el('p', 'hint', t.s6none));
}
function chrome(){
  const t = T[lang], r = route();
  document.documentElement.lang = lang; document.documentElement.dataset.theme = theme;
  const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = theme === 'dark' ? '#080A0B' : '#F6F6F6';
  $('tagline').textContent = t.unofficial;
  TABS.forEach(k => { const b = $('tab-' + k); b.textContent = t[k]; b.setAttribute('aria-selected', String(r === k)); b.tabIndex = r === k ? 0 : -1; $('view-' + k).hidden = r !== k; });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.querySelectorAll('[data-theme-set]').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)); b.setAttribute('aria-label', b.dataset.themeSet === 'dark' ? t.dark : t.light); });
  $('langbox').setAttribute('aria-label', t.langL); $('themebox').setAttribute('aria-label', t.themeL);
  document.querySelector('.skip').textContent = t.skipT;
  $('foot').textContent = t.foot;
  document.title = r === 'tt' ? t.docTitle : 'CSCN · ' + t[r];
}
function all(){ tick(); chrome(); renderTT(); renderEV(); renderRS(); }
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('cscn-lang', lang); all(); }));
document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => { theme = b.dataset.themeSet; store.set('cscn-theme', theme); chrome(); }));
TABS.forEach(k => {
  const b = $('tab-' + k);
  b.addEventListener('click', () => { if (location.hash !== '#' + k) location.hash = k; });
  b.addEventListener('keydown', e => {
    const i = TABS.indexOf(k); let n = null;
    if (e.key === 'ArrowRight') n = TABS[(i + 1) % 3]; else if (e.key === 'ArrowLeft') n = TABS[(i + 2) % 3]; else if (e.key === 'Home') n = TABS[0]; else if (e.key === 'End') n = TABS[2];
    if (n){ e.preventDefault(); location.hash = n; $('tab-' + n).focus(); }
  });
});
window.addEventListener('hashchange', () => { tick(); chrome(); renderTT(); renderEV(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden){ const was = TD; tick(); if (TD !== was) all(); } });
setInterval(() => { const was = TD; tick(); if (TD !== was) all(); }, 30000);
$('logo-nav').src = window.LOGO_CSCN; $('logo-fpsb').src = window.LOGO_FPSB;
all();
})();
