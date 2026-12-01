'use strict';
(function(){
var $ = function(id){ return document.getElementById(id); };
var el = function(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
var TABS = ['tt', 'ev', 'rs'];
var store = {
  get: function(k){ try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: function(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
};
/* one version of the site: when the build changes, stale saved view state is dropped (language and theme stay) */
if (store.get('cscn-build') !== window.BUILD){ store.set('cscn-build', window.BUILD); }
var lang = store.get('cscn-lang') === 'en' ? 'en' : 'fr';
var theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
var sem = 's5', showPng = false, cur = null, pngUrl = '';
var filt = { mod: 'all', prof: 'all' };
var MODS = {}; window.MODULES.forEach(function(m){ MODS[m.id] = m; });
var PROFS = window.MODULES.map(function(m){ return m.prof; }).sort();
function routeOf(){ var h = (location.hash || '#tt').slice(1); return TABS.indexOf(h) >= 0 ? h : null; }

var T = {
fr: {
  tt:'Emploi du temps', ev:'Calendrier', rs:'Ressources',
  tagline:'Copie étudiante non officielle · Licence CSCN · FPSB', eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · Année 2026–2027',
  skip:'Aller au contenu', langL:'Langue', themeL:'Thème', light:'Clair', dark:'Sombre',
  today:"Aujourd'hui", todayIs:function(d){ return "Aujourd'hui : " + d; }, week:function(a){ return 'Semaine du ' + a; },
  now:'En ce moment', next:'Prochain cours', noNow:'Aucun cours en ce moment', at:'à', room:'Salle', tomorrow:'Demain',
  noClassS5:'Plus de cours S5 programmé. Les prochaines dates sont dans le calendrier.', noNext:'Aucun cours à venir',
  cours:'Cours', td:'TD', eff:'En vigueur à partir du lundi 2 novembre 2026', src:'Publication source', all:'Toutes les ressources S5',
  exportPng:'Exporter en PNG', hidePng:'Masquer le PNG', dl:'Télécharger PNG', print:'Imprimer', share:'Partager', copied:'Lien copié', copyFail:'Copiez le lien dans la barre d’adresse',
  fMod:'Module', fProf:'Professeur', fAll:'Tous', fAllP:'Tous les professeurs', fNone:'Aucun cours pour ce filtre.', fClear:'Réinitialiser le filtre',
  weekT:'Semaine type', weekend:'Samedi et dimanche : pas de cours.', pngAlt:"Emploi du temps CSCN S5 en une image : jours en colonnes, de 08:00 à 18:00.",
  pngHint:"Utilisez Télécharger PNG, ou appuyez longuement sur l'image pour l'enregistrer.",
  detail:'Détail de la séance', module:'Module', type:'Type', time:'Horaire', prof:'Professeur', openRes:'Ouvrir les ressources', close:'Fermer', resShort:'Ressources', opens:' (ouvre Google Drive)',
  arch:'Anciens emplois du temps', archI:'Emplois du temps des semestres précédents, sur Drive.', archOpen:'Voir sur Drive', archNote:'Les liens S3 et S4 ouvrent le dossier « Old » du Drive.',
  calT:'Calendrier universitaire 2026–2027', calI:"Faculté Polydisciplaire de Sidi Bennour · Conseil d'établissement du 16 novembre 2026",
  s5:'Semestre 5', s6:'Semestre 6', semL:'Semestre', timeline:'Frise du semestre', list:'Même information en liste',
  k:{classes:'Cours', rev:'Révision', exam:'Examens', rattr:'Rattrapage', hol:'Jour férié'},
  done:'Terminé', nowS:'En cours', up:function(n){ return 'À venir, dans ' + n + (n > 1 ? ' jours' : ' jour'); }, tbcS:'Date à confirmer',
  from:'À partir du', confirm:'Date à confirmer', addCal:'Ouvrir le calendrier',
  dayClass:'Jour de cours', dSat:'Pas de cours : samedi', dSun:'Pas de cours : dimanche', dHol:function(n){ return 'Pas de cours : jour férié, ' + n; },
  dRev:'Pas de cours : révision', dExam:'Pas de cours : examens', dRattr:'Pas de cours : rattrapage', dOut:'Pas de cours : hors période de cours', dBefore:"Pas d'emploi du temps avant le 2 novembre 2026", dS6:"Cours S6 : emploi du temps non publié",
  srcCal:"Source : calendrier de la faculté, Conseil d'établissement du 16 novembre 2026.",
  rsT:'Ressources', rsI:'Dossiers Google Drive de la licence CSCN. Ils s’ouvrent dans Drive.', gen:'Dossiers généraux', lab:'Ressources & logiciels',
  labD:'Notes Cisco, ISO Linux et Windows, Proxmox, VirtualBox, VMware, Packet Tracer', allD:'Cours, TD et TP du semestre 5', mods:'Modules S5',
  openDrive:'Ouvrir dans Google Drive', contains:'Contient', resNote:"Les ressources sont aussi accessibles depuis chaque séance de l'emploi du temps : le bouton ouvre le dossier du module.",
  updated:'Mis à jour le', footRest:' · Source : emploi du temps officiel publié par la faculté · Créé par Iliass Bouchari pour les étudiants CSCN · Licence CSCN · FPSB',
  unof:'Copie étudiante non officielle', archL:'Anciens emplois du temps (voir sur Drive)', top:'Retour en haut',
  check:'Vérifier les mises à jour', checkT:'Vérifier les mises à jour', lastCheck:'Dernière vérification des sources', checkI:"Les dates viennent de l'emploi du temps et du calendrier publiés par la faculté. Pour voir s'il y a du nouveau, ouvrez la page Facebook de la faculté.", checkOpen:'Ouvrir la page Facebook de la faculté',
  title:'CSCN S5 · Emploi du temps'
},
en: {
  tt:'Timetable', ev:'Calendar', rs:'Resources',
  tagline:'Unofficial student copy · CSCN licence · FPSB', eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · Year 2026–2027',
  skip:'Skip to content', langL:'Language', themeL:'Theme', light:'Light', dark:'Dark',
  today:'Today', todayIs:function(d){ return 'Today is ' + d; }, week:function(a){ return 'Week of ' + a; },
  now:'Now', next:'Next class', noNow:'No class right now', at:'at', room:'Room', tomorrow:'Tomorrow',
  noClassS5:'No more S5 classes scheduled. The next dates are in the calendar.', noNext:'No upcoming class',
  cours:'Lecture', td:'TD', eff:'In effect from Monday, 2 November 2026', src:'Source post', all:'All S5 resources',
  exportPng:'Export PNG', hidePng:'Hide PNG', dl:'Download PNG', print:'Print', share:'Share', copied:'Link copied', copyFail:'Copy the link from the address bar',
  fMod:'Module', fProf:'Professor', fAll:'All', fAllP:'All professors', fNone:'No class for this filter.', fClear:'Clear filter',
  weekT:'Typical week', weekend:'Saturday and Sunday: no classes.', pngAlt:'The CSCN S5 timetable as one image: days as columns, from 08:00 to 18:00.',
  pngHint:'Use Download PNG, or press and hold the image to save it.',
  detail:'Session details', module:'Module', type:'Type', time:'Time', prof:'Professor', openRes:'Open resources', close:'Close', resShort:'Resources', opens:' (opens Google Drive)',
  arch:'Past timetables', archI:'Timetables of previous semesters, on Drive.', archOpen:'See on Drive', archNote:'The S3 and S4 links open the "Old" folder on the Drive.',
  calT:'University calendar 2026–2027', calI:'Faculté Polydisciplinaire de Sidi Bennour · Establishment council of 16 November 2026',
  s5:'Semester 5', s6:'Semester 6', semL:'Semester', timeline:'Semester timeline', list:'Same information as a list',
  k:{classes:'Classes', rev:'Revision', exam:'Exams', rattr:'Resit', hol:'Public holiday'},
  done:'Done', nowS:'In progress', up:function(n){ return 'Upcoming, in ' + n + (n > 1 ? ' days' : ' day'); }, tbcS:'Date to be confirmed',
  from:'From', confirm:'Date to be confirmed', addCal:'Open calendar',
  dayClass:'Class day', dSat:'No classes: Saturday', dSun:'No classes: Sunday', dHol:function(n){ return 'No classes: public holiday, ' + n; },
  dRev:'No classes: revision', dExam:'No classes: exams', dRattr:'No classes: resit exams', dOut:'No classes: outside the teaching period', dBefore:'No timetable before 2 November 2026', dS6:'S6 classes: timetable not published',
  srcCal:'Source: faculty calendar, Establishment council of 16 November 2026.',
  rsT:'Resources', rsI:'Google Drive folders for the CSCN licence. They open in Drive.', gen:'General folders', lab:'Resources & software',
  labD:'Cisco notes, Linux and Windows ISOs, Proxmox, VirtualBox, VMware, Packet Tracer', allD:'Semester 5 lectures, TDs and labs', mods:'S5 modules',
  openDrive:'Open in Google Drive', contains:'Contains', resNote:'Resources are also reachable from every timetable session: the button opens that module’s folder.',
  updated:'Updated', footRest:' · Source: official timetable published by the faculty · Created by Iliass Bouchari for CSCN students · CSCN Licence · FPSB',
  unof:'Unofficial student copy', archL:'Past timetables (see on Drive)', top:'Back to top',
  check:'Check for updates', checkT:'Check for updates', lastCheck:'Sources last checked', checkI:"The dates come from the timetable and calendar published by the faculty. To see if anything is new, open the faculty's Facebook page.", checkOpen:"Open the faculty's Facebook page",
  title:'CSCN S5 · Timetable'
}};
var DAYS = { fr: ['Lundi','Mardi','Mercredi','Jeudi','Vendredi'], en: ['Monday','Tuesday','Wednesday','Thursday','Friday'] };
var SHAPE = { classes:'▶', rev:'◆', exam:'■', rattr:'▲', hol:'★' };
var PNGC = { ia:['#EDE9FE','#5B21B6','#7C3AED'], rc:['#DBEAFE','#1E40AF','#2563EB'], asr:['#CCFBF1','#115E59','#0D9488'], vcc:['#FFEDD5','#9A3412','#EA580C'], sec:['#FFE4E6','#9F1239','#E11D48'], droit:['#FEF3C7','#92400E','#D97706'], ang:['#DCFCE7','#166534','#16A34A'] };

/* ---- dates: the calendar date and clock in Africa/Casablanca, never the device zone ---- */
var MS = 864e5;
function dn(iso){ return Math.floor(Date.parse(iso + 'T00:00:00Z') / MS); }
function casa(d){
  var o = {}; new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Casablanca', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).formatToParts(d).forEach(function(x){ o[x.type] = x.value; });
  return { date: o.year + '-' + o.month + '-' + o.day, min: (+o.hour) * 60 + (+o.minute) };
}
var C, TD;
function tick(){ var d = window.__NOW ? new Date(window.__NOW) : new Date(); C = casa(d); TD = dn(C.date); }
tick();
function loc(){ return lang === 'en' ? 'en-GB' : 'fr-FR'; }
function fd(n, o){ return new Intl.DateTimeFormat(loc(), Object.assign({timeZone:'UTC'}, o)).format(new Date(n * MS)); }
function sd(n, y){ return fd(n, {day:'numeric', month:'short'}) + (y ? ' ' + new Date(n * MS).getUTCFullYear() : ''); }
function hh(h){ return String(h).padStart(2, '0') + ':00'; }
function wd(n){ return (new Date(n * MS).getUTCDay() + 6) % 7; }
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
var LONG = {day:'numeric', month:'long', year:'numeric'};

/* ---- calendar model ---- */
function calItems(key){
  return window.CAL[key].map(function(e){
    var o = { k:e.k, label:e[lang], labels:e };
    if (e.tbc){ o.type = 'tbc'; o.f = o.e = null; }
    else if (e.open){ o.type = 'from'; o.f = dn(e.from); o.e = null; }
    else if (e.to){ o.type = 'range'; o.f = dn(e.from); o.e = dn(e.to); }
    else { o.type = 'day'; o.f = o.e = dn(e.from); }
    if (o.type === 'tbc') o.st = 'tbc';
    else if (o.type === 'from') o.st = TD >= o.f ? 'now' : 'up';
    else o.st = TD > o.e ? 'done' : TD >= o.f ? 'now' : 'up';
    return o;
  });
}
function whenText(o){
  var t = T[lang];
  if (o.type === 'tbc') return t.confirm;
  if (o.type === 'from') return t.from + ' ' + fd(o.f, {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  if (o.type === 'day') return cap(fd(o.f, {weekday:'long', day:'numeric', month:'long', year:'numeric'}));
  var a = new Date(o.f * MS), b = new Date(o.e * MS);
  if (a.getUTCFullYear() !== b.getUTCFullYear()) return sd(o.f, 1) + ' – ' + sd(o.e, 1);
  if (a.getUTCMonth() !== b.getUTCMonth()) return sd(o.f) + ' – ' + sd(o.e, 1);
  return a.getUTCDate() + ' – ' + sd(o.e, 1);
}
function stText(o){
  var t = T[lang];
  if (o.st === 'tbc') return t.tbcS;
  if (o.st === 'done') return t.done;
  if (o.st === 'up') return t.up(o.f - TD);
  return t.nowS;
}
var HOLS = window.CAL.s5.filter(function(e){ return e.k === 'hol'; });
function holiday(n){ for (var i = 0; i < HOLS.length; i++) if (dn(HOLS[i].from) === n) return HOLS[i]; return null; }
function inRange(n, e){ return n >= dn(e.from) && (e.to ? n <= dn(e.to) : (e.open ? true : n === dn(e.from))); }
function dayInfo(n){
  var t = T[lang], h = holiday(n);
  if (h) return { kind:'hol', text:t.dHol(h[lang]) };
  var w = wd(n);
  if (w === 6) return { kind:'sun', text:t.dSun };
  if (w === 5) return { kind:'sat', text:t.dSat };
  var all = window.CAL.s5.concat(window.CAL.s6);
  for (var i = 0; i < all.length; i++){ var e = all[i];
    if (e.tbc || e.k === 'classes' || e.k === 'hol') continue;
    if (e.k === 'rev' && n === dn(e.from) || inRange(n, e)){
      if (e.k === 'rev') return { kind:'rev', text:t.dRev };
      if (e.k === 'exam') return { kind:'exam', text:t.dExam };
      if (e.k === 'rattr') return { kind:'rattr', text:t.dRattr };
    }
  }
  if (n < dn(window.TT_FROM)) return { kind:'before', text:t.dBefore };
  if (n <= dn(window.TT_LAST)) return { kind:'class', text:t.dClass || t.dayClass };
  if (n >= dn('2027-02-15') && n <= dn('2027-05-16')) return { kind:'s6', text:t.dS6 };
  return { kind:'out', text:t.dOut };
}
function hasClasses(n){ return dayInfo(n).kind === 'class'; }

/* ---- now / next from the real Casablanca clock ---- */
function bySess(n){ return window.SESSIONS.filter(function(s){ return s.day === wd(n); }).sort(function(a, b){ return a.start - b.start; }); }
function nowNext(){
  var now = null, next = null;
  if (hasClasses(TD)){
    bySess(TD).forEach(function(s){ if (C.min >= s.start * 60 && C.min < (s.start + 2) * 60) now = s; });
  }
  for (var n = TD; n <= TD + 70 && n <= dn(window.TT_LAST) && !next; n++){
    if (!hasClasses(n)) continue;
    var list = bySess(n);
    for (var i = 0; i < list.length; i++){ if (n === TD && list[i].start * 60 <= C.min) continue; next = { n:n, s:list[i] }; break; }
  }
  return { now:now, next:next };
}
function weekStart(){ return wd(TD) > 4 ? TD + (7 - wd(TD)) : TD - wd(TD); }
function weekText(){
  var a = weekStart(), b = a + 4, A = new Date(a * MS), B = new Date(b * MS);
  var s;
  if (A.getUTCFullYear() !== B.getUTCFullYear()) s = sd(a, 1) + (lang === 'fr' ? ' au ' : ' to ') + sd(b, 1);
  else if (A.getUTCMonth() !== B.getUTCMonth()) s = sd(a) + (lang === 'fr' ? ' au ' : ' to ') + sd(b, 1);
  else s = A.getUTCDate() + (lang === 'fr' ? ' au ' : ' to ') + sd(b, 1);
  return T[lang].week(s);
}

/* ---- shared bits ---- */
function modName(s){ var m = MODS[s.mod]; return m.session || m.name; }
function openLink(m, label, cls){
  var t = T[lang], a = el('a', cls, label + ' ↗');
  a.href = m.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', label + ' : ' + (m.session || m.name) + t.opens);
  return a;
}
function toast(msg){ var e = $('toast'); e.textContent = msg; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function(){ e.classList.remove('on'); }, 2200); }
var lastFocus = null;
function openSheet(build, mod, opener){
  var sh = $('sheet'); sh.textContent = ''; build(sh);
  if (mod) sh.dataset.mod = mod; else delete sh.dataset.mod;
  lastFocus = opener || document.activeElement;
  $('backdrop').hidden = false; document.body.style.overflow = 'hidden';
  var f = sh.querySelector('button, a'); (sh.querySelector('[data-close]') || f || sh).focus();
}
function closeSheet(){ $('backdrop').hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} }
function sessEl(s, ctx){
  var t = T[lang], m = MODS[s.mod], nn = nowNext();
  var live = ctx.liveCheck && nn.now === s;
  var d = el('div', 'sess' + (live ? ' live-now' : '')); d.dataset.mod = s.mod;
  if (filt.mod !== 'all' && filt.mod !== s.mod || filt.prof !== 'all' && filt.prof !== m.prof) d.className += ' dim';
  var b = el('button', 'main'); b.type = 'button';
  b.setAttribute('aria-label', t.detail + ' : ' + modName(s) + ', ' + (s.type === 'td' ? t.td : t.cours) + ', ' + DAYS[lang][s.day] + ' ' + hh(s.start) + '–' + hh(s.start + 2));
  var pt = el('span', 'pulse-tag'); pt.appendChild(el('span', 'live')); pt.appendChild(document.createTextNode(t.now)); b.appendChild(pt);
  var tn = el('span', 'tn', modName(s)); tn.lang = 'fr'; b.appendChild(tn);
  b.appendChild(el('span', 'ty', (s.type === 'td' ? '■ ' + t.td : '▶ ' + t.cours)));
  b.appendChild(el('span', 'mt', hh(s.start) + '–' + hh(s.start + 2) + ' · ' + s.room));
  b.appendChild(el('span', 'mt', m.prof));
  b.addEventListener('click', function(){ showSession(s, b); });
  d.appendChild(b);
  d.appendChild(openLink(m, t.resShort, 'res'));
  return d;
}
function showSession(s, opener){
  var t = T[lang], m = MODS[s.mod];
  openSheet(function(sh){
    sh.appendChild(el('span', 'chip', (s.type === 'td' ? '■ ' + t.td : '▶ ' + t.cours)));
    var h = el('h2', null, modName(s)); h.id = 'sheet-h'; h.lang = 'fr'; sh.appendChild(h);
    var dl = el('dl');
    [[t.time, DAYS[lang][s.day] + ' · ' + hh(s.start) + '–' + hh(s.start + 2)], [t.room, s.room], [t.prof, m.prof], [t.type, s.type === 'td' ? t.td : t.cours]].forEach(function(r){ dl.appendChild(el('dt', null, r[0])); dl.appendChild(el('dd', null, r[1])); });
    sh.appendChild(dl);
    var row = el('div', 'row'); row.appendChild(openLink(m, t.openRes, 'btn'));
    var c = el('button', 'btn ghost', t.close); c.type = 'button'; c.dataset.close = '1'; c.onclick = closeSheet; row.appendChild(c); sh.appendChild(row);
  }, s.mod, opener);
}

/* ---- timetable PNG drawn from the same data: days as columns ---- */
function wrap(ctx, text, x, y, w, lh, maxLines){
  var words = text.split(' '), line = '', n = 0;
  for (var i = 0; i < words.length; i++){
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > w && line){ ctx.fillText(line, x, y); y += lh; line = words[i]; n++; if (n >= maxLines) return y; }
    else line = test;
  }
  ctx.fillText(line, x, y); return y + lh;
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawPng(){
  var t = T[lang], W = 1600, P = 40, TW = 96, HDR = 120, CH = 52, RH = 158, H = HDR + CH + RH * 5 + 90;
  var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
  var F = 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  x.fillStyle = '#F7F7F5'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#17171A'; x.font = '800 54px "Plus Jakarta Sans", ' + F; x.textBaseline = 'alphabetic'; x.fillText('CSCN S5', P, 74);
  x.fillStyle = '#5A5C66'; x.font = '500 22px ' + F; x.fillText(t.tt + ' · ' + t.tagline, P, 108);
  var cw = (W - 2 * P - TW) / 5 - 8, gx = function(d){ return P + TW + d * (cw + 8); };
  for (var d = 0; d < 5; d++){ x.fillStyle = '#4F46E5'; rr(x, gx(d), HDR, cw, CH - 8, 12); x.fill(); x.fillStyle = '#fff'; x.font = '700 22px ' + F; x.textAlign = 'center'; x.fillText(DAYS[lang][d], gx(d) + cw / 2, HDR + 31); }
  x.textAlign = 'left';
  [8, 10, 12, 14, 16].forEach(function(h, i){
    var y = HDR + CH + i * RH;
    x.fillStyle = '#5A5C66'; x.font = '600 18px ' + F; x.fillText(hh(h), P, y + 30); x.fillText(hh(h + 2), P, y + 54);
    for (var d2 = 0; d2 < 5; d2++){
      var s = window.SESSIONS.filter(function(z){ return z.day === d2 && z.start === h; })[0];
      if (!s){ x.strokeStyle = '#E3E3DD'; x.lineWidth = 1.5; rr(x, gx(d2), y, cw, RH - 8, 14); x.stroke(); continue; }
      var col = PNGC[s.mod];
      x.fillStyle = col[0]; rr(x, gx(d2), y, cw, RH - 8, 14); x.fill();
      x.fillStyle = col[2]; x.fillRect(gx(d2), y + 10, 6, RH - 28);
      x.fillStyle = col[1]; x.font = '700 21px ' + F; var yy = wrap(x, modName(s), gx(d2) + 20, y + 30, cw - 32, 25, 2);
      x.font = '700 18px ' + F; x.fillText((s.type === 'td' ? '■ ' + t.td : '▶ ' + t.cours), gx(d2) + 20, yy + 2);
      x.font = '500 17px ' + F; x.fillText(s.room, gx(d2) + 20, yy + 24); x.fillText(MODS[s.mod].prof, gx(d2) + 20, yy + 46);
    }
  });
  x.fillStyle = '#5A5C66'; x.font = '500 18px ' + F;
  x.fillText(t.unof + ' · ' + t.eff + ' · ' + t.updated + ' ' + window.UPDATED[lang], P, H - 40);
  return c.toDataURL('image/png');
}

/* ---- TIMETABLE view ---- */
function renderTT(){
  var t = T[lang], v = $('view-tt'), nn = nowNext(); v.textContent = '';
  var hero = el('div', 'hero');
  hero.appendChild(el('p', 'eyebrow', t.eyebrow));
  var h1 = el('h1', null, 'CSCN S5'); h1.id = 'h-tt'; hero.appendChild(h1);
  var bd = el('div', 'badges');
  var p1 = el('span', 'pill'); p1.appendChild(document.createTextNode(lang === 'fr' ? "Aujourd'hui : " : 'Today is ')); p1.appendChild(el('b', null, cap(fd(TD, {weekday:'long', day:'numeric', month:'long', year:'numeric'})))); bd.appendChild(p1);
  bd.appendChild(el('span', 'pill', weekText()));
  bd.appendChild(el('span', 'pill eff', t.eff));
  hero.appendChild(bd); v.appendChild(hero);
  /* now / next */
  var box = el('div', 'next');
  var nowC = el('section', 'card nx' + (nn.now ? '' : ' empty')); nowC.setAttribute('aria-label', t.now);
  var nsm = el('small'); if (nn.now) nsm.appendChild(el('span', 'live')); nsm.appendChild(document.createTextNode(t.now)); nowC.appendChild(nsm);
  if (nn.now){
    nowC.dataset.mod = nn.now.mod;
    var hN = el('h2', null, modName(nn.now)); hN.lang = 'fr'; nowC.appendChild(hN);
    nowC.appendChild(el('p', null, (nn.now.type === 'td' ? t.td : t.cours) + ' · ' + hh(nn.now.start) + '–' + hh(nn.now.start + 2) + ' · ' + t.room + ' ' + nn.now.room.replace(/^Salle /, '') + ' · ' + MODS[nn.now.mod].prof));
    nowC.appendChild(openLink(MODS[nn.now.mod], t.openRes, 'btn sm'));
  } else {
    nowC.appendChild(el('h2', null, t.noNow)); nowC.appendChild(el('p', null, dayInfo(TD).text));
  }
  box.appendChild(nowC);
  var nxC = el('section', 'card nx' + (nn.next ? '' : ' empty')); nxC.setAttribute('aria-label', t.next);
  nxC.appendChild(el('small', null, t.next));
  if (nn.next){
    var s = nn.next.s, m = MODS[s.mod]; nxC.dataset.mod = s.mod;
    var hx = el('h2', null, modName(s)); hx.lang = 'fr'; nxC.appendChild(hx);
    var dl = nn.next.n === TD ? t.today : nn.next.n === TD + 1 ? t.tomorrow : cap(fd(nn.next.n, {weekday:'long', day:'numeric', month:'long'}));
    var rm = /^Salle /.test(s.room) ? s.room : t.room + ' ' + s.room;
    nxC.appendChild(el('p', null, dl + ' ' + t.at + ' ' + hh(s.start) + ', ' + (lang === 'fr' ? rm : rm.replace(/^Salle /, 'Room ')) + ' · ' + (s.type === 'td' ? t.td : t.cours) + ' · ' + m.prof));
    nxC.appendChild(openLink(m, t.openRes, 'btn sm'));
  } else {
    nxC.appendChild(el('h2', null, t.noNext));
    nxC.appendChild(el('p', null, t.noClassS5));
  }
  box.appendChild(nxC); v.appendChild(box);
  /* tools */
  var tools = el('div', 'tools');
  var bt = el('button', 'btn', t.today); bt.type = 'button'; bt.id = 'btn-today'; bt.onclick = goToday; tools.appendChild(bt);
  var a = el('a', 'btn ghost', t.all + ' ↗'); a.href = window.S5_URL; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', t.all + t.opens); tools.appendChild(a);
  var pb = el('button', 'btn ghost', showPng ? t.hidePng : t.exportPng); pb.type = 'button'; pb.id = 'btn-png'; pb.setAttribute('aria-expanded', String(showPng)); pb.setAttribute('aria-controls', 'png-box');
  pb.onclick = function(){ showPng = !showPng; renderTT(); $('btn-png').focus(); }; tools.appendChild(pb);
  var pr = el('button', 'btn ghost', t.print); pr.type = 'button'; pr.id = 'btn-print'; pr.onclick = function(){ window.print(); }; tools.appendChild(pr);
  var sh = el('button', 'btn ghost', t.share); sh.type = 'button'; sh.id = 'btn-share'; sh.onclick = share; tools.appendChild(sh);
  v.appendChild(tools);
  var pg = el('div', 'card png-box'); pg.id = 'png-box'; pg.hidden = !showPng; pg.style.cssText = pg.hidden ? '' : 'padding:14px;margin:12px 0';
  if (showPng){
    pngUrl = drawPng();
    pg.appendChild(el('p', 'note', t.pngHint));
    var im = el('img'); im.id = 'png-img'; im.src = pngUrl; im.alt = t.pngAlt; im.style.cssText = 'width:100%;height:auto;border-radius:12px;display:block'; pg.appendChild(im);
    var d = el('a', 'btn sm', t.dl); d.id = 'btn-dl'; d.href = pngUrl; d.download = 'edt-s5.png'; d.style.marginTop = '12px'; pg.appendChild(d);
  }
  v.appendChild(pg);
  /* filters */
  var fl = el('div', 'filters'); fl.setAttribute('role', 'group'); fl.setAttribute('aria-label', t.fMod);
  var chips = el('div', 'chips');
  var mk = function(id, label){ var b = el('button', 'fchip'); b.type = 'button'; b.dataset.f = id; if (id !== 'all') b.dataset.mod = id; b.setAttribute('aria-pressed', String(filt.mod === id)); if (id !== 'all') b.appendChild(el('i')); b.appendChild(document.createTextNode(label)); b.onclick = function(){ filt.mod = id; filt.prof = 'all'; renderTT(); var q = document.querySelector('.fchip[data-f="' + id + '"]'); if (q) q.focus(); }; chips.appendChild(b); };
  mk('all', t.fAll); window.MODULES.forEach(function(m){ mk(m.id, m.name.replace(' et ', ' & ').replace('Introduction à la sécurité des SI', 'Sécurité SI').replace('Administration système et réseaux', 'Admin sys/réseaux').replace('Virtualisation & Cloud Computing', 'Virtualisation').replace('Droit & transformation digitale', 'Droit').replace('Intelligence artificielle', 'IA').replace('Routage & commutation', 'Routage')); });
  fl.appendChild(chips);
  var sel = el('select'); sel.id = 'f-prof'; sel.setAttribute('aria-label', t.fProf);
  var o0 = el('option', null, t.fAllP); o0.value = 'all'; sel.appendChild(o0);
  PROFS.forEach(function(p){ var o = el('option', null, p); o.value = p; sel.appendChild(o); }); sel.value = filt.prof;
  sel.onchange = function(){ filt.prof = sel.value; filt.mod = 'all'; renderTT(); $('f-prof').focus(); };
  fl.appendChild(sel);
  v.appendChild(fl);
  v.appendChild(el('h2', null, t.weekT));
  var wdT = wd(TD), hasC = hasClasses(TD) || wdT <= 4;
  /* grid */
  var g = el('div', 'grid'); g.setAttribute('role', 'table'); g.setAttribute('aria-label', t.weekT);
  g.appendChild(el('div', 'hd', ''));
  DAYS[lang].forEach(function(dname, i){ var h = el('div', 'hd' + (i === wdT ? ' today' : ''), dname + (i === wdT ? ' · ' + t.today : '')); if (i === wdT) { h.setAttribute('aria-current', 'date'); h.id = 'today-col'; } g.appendChild(h); });
  [8, 10, 12, 14, 16].forEach(function(h){
    g.appendChild(el('div', 'tm', hh(h) + '–' + hh(h + 2)));
    for (var d2 = 0; d2 < 5; d2++){
      var s2 = window.SESSIONS.filter(function(z){ return z.day === d2 && z.start === h; })[0];
      var c = el('div', 'cell' + (d2 === wdT ? ' today' : '') + (s2 ? '' : ' none'));
      if (s2) c.appendChild(sessEl(s2, { liveCheck: d2 === wdT }));
      g.appendChild(c);
    }
  });
  v.appendChild(g);
  /* phone agenda */
  var ag = el('div', 'agenda'); ag.setAttribute('aria-label', t.weekT);
  var shown = 0;
  for (var i = 0; i < 5; i++){
    var d3 = ((wdT > 4 ? 0 : wdT) + i) % 5;
    var sec = el('section', 'day'); if (d3 === wdT){ sec.id = 'today-sec'; sec.setAttribute('aria-current', 'date'); }
    var h3 = el('h3', null, DAYS[lang][d3]); if (d3 === wdT) h3.appendChild(el('span', 'tag', t.today)); sec.appendChild(h3);
    window.SESSIONS.filter(function(z){ return z.day === d3 && (filt.mod === 'all' || z.mod === filt.mod) && (filt.prof === 'all' || MODS[z.mod].prof === filt.prof); }).sort(function(a1, b1){ return a1.start - b1.start; }).forEach(function(z){
      var r = el('div', 'arow'); var at = el('div', 'at', hh(z.start)); at.appendChild(el('small', null, hh(z.start + 2))); r.appendChild(at); r.appendChild(sessEl(z, { liveCheck: d3 === wdT })); sec.appendChild(r); shown++;
    });
    if (!sec.querySelector('.arow')) sec.appendChild(el('p', 'noc', filt.mod === 'all' && filt.prof === 'all' ? (lang === 'fr' ? 'Pas de cours' : 'No classes') : t.fNone));
    ag.appendChild(sec);
  }
  v.appendChild(ag);
  v.appendChild(el('p', 'note', t.weekend));
  if (filt.mod !== 'all' || filt.prof !== 'all'){ var cl = el('button', 'btn ghost sm noprint', t.fClear); cl.type = 'button'; cl.onclick = function(){ filt = {mod:'all', prof:'all'}; renderTT(); }; v.appendChild(cl); }
  var sp = el('p', 'src'); var sa = el('a', null, t.src); sa.id = 'src-link'; sa.href = window.SOURCE_URL; sa.target = '_blank'; sa.rel = 'noopener noreferrer'; sp.appendChild(sa); sp.appendChild(document.createTextNode(' · ' + t.eff)); v.appendChild(sp);
  /* archive */
  var ar = el('section'); ar.id = 'archive'; ar.className = 'noprint'; ar.setAttribute('aria-labelledby', 'arch-h');
  var ah = el('h2', null, t.arch); ah.id = 'arch-h'; ar.appendChild(ah); ar.appendChild(el('p', 'note', t.archI));
  var al = el('div', 'arch');
  window.ARCHIVE.forEach(function(x){ var b = el('a', 'btn ghost', x[lang] + ' · ' + t.archOpen + ' ↗'); b.href = x.url; b.target = '_blank'; b.rel = 'noopener noreferrer'; b.dataset.arch = x.id; al.appendChild(b); });
  ar.appendChild(al); ar.appendChild(el('p', 'note', t.archNote)); v.appendChild(ar);
}
function goToday(){
  var t = T[lang], tgt = getComputedStyle($('today-col') || document.body).display !== 'none' && $('today-col') && $('today-col').offsetParent ? $('today-col') : $('today-sec');
  if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  toast(t.todayIs(cap(fd(TD, {weekday:'long', day:'numeric', month:'long'}))) + ' · ' + dayInfo(TD).text);
}
function share(){
  var t = T[lang], u = location.href.split('#')[0] + '#tt';
  var done = function(){ toast(t.copied); };
  if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(u).then(done, function(){ fallback(); }); } else fallback();
  function fallback(){ var ta = document.createElement('textarea'); ta.value = u; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(ok ? t.copied : t.copyFail); }
}

/* ---- CALENDAR view ---- */
function gcal(o, key){
  var f = new Date(o.f * MS), e = new Date((o.e == null ? o.f : o.e) * MS + MS);
  var z = function(d){ return d.getUTCFullYear() + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0'); };
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('CSCN · ' + o.label) + '&dates=' + z(f) + '/' + z(e) + '&details=' + encodeURIComponent(T[lang].srcCal);
}
function evCard(o, key){
  var t = T[lang], c = el('article', 'card ev ' + o.st);
  var d = el('div', 'd'); if (o.f != null){ d.appendChild(el('b', null, String(new Date(o.f * MS).getUTCDate()))); d.appendChild(el('span', null, fd(o.f, {month:'short'}))); } else { d.appendChild(el('b', null, '?')); d.appendChild(el('span', null, '…')); }
  c.appendChild(d);
  var b = el('div'); b.appendChild(el('span', 'chip k-' + o.k, SHAPE[o.k] + ' ' + t.k[o.k]));
  b.appendChild(el('h3', null, o.label)); b.appendChild(el('div', 'w', whenText(o))); b.appendChild(el('div', 'st', stText(o)));
  if (o.f != null && o.k !== 'hol' || o.k === 'hol'){ if (o.f != null){ var a = el('a', 'btn ghost sm', t.addCal + ' ↗'); a.href = gcal(o, key); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', t.addCal + ' : ' + o.label); b.appendChild(a); } }
  c.appendChild(b); return c;
}
function renderEV(){
  var t = T[lang], v = $('view-ev'); v.textContent = '';
  var hero = el('div', 'hero'); hero.appendChild(el('p', 'eyebrow', t.calI));
  var h1 = el('h1', null, t.calT); h1.id = 'h-ev'; h1.style.fontSize = 'clamp(28px,5vw,42px)'; hero.appendChild(h1); v.appendChild(hero);
  var tc = el('div', 'card today-card'); tc.appendChild(el('b', null, t.todayIs(cap(fd(TD, {weekday:'long', day:'numeric', month:'long', year:'numeric'}))))); tc.appendChild(el('span', 'chip', dayInfo(TD).text)); v.appendChild(tc);
  var sw = el('div', 'seg sem'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t.semL); sw.style.width = 'fit-content';
  [['s5', t.s5], ['s6', t.s6]].forEach(function(p){ var b = el('button', null, p[1]); b.type = 'button'; b.id = 'sem-' + p[0]; b.setAttribute('aria-pressed', String(sem === p[0])); b.onclick = function(){ sem = p[0]; renderEV(); $('sem-' + p[0]).focus(); }; sw.appendChild(b); });
  v.appendChild(sw);
  var items = calItems(sem);
  var lg = el('div', 'legend'); ['classes', 'rev', 'exam', 'rattr', 'hol'].forEach(function(k){ lg.appendChild(el('span', 'chip k-' + k, SHAPE[k] + ' ' + t.k[k])); }); v.appendChild(lg);
  var a = dn(sem === 's5' ? '2026-09-21' : '2027-02-08'), b2 = dn(sem === 's5' ? '2027-02-13' : '2027-06-14'), span = b2 - a;
  var pct = function(n){ return Math.max(0, Math.min(100, (n - a) / span * 100)); };
  var hasToday = TD >= a && TD <= b2;
  var tl = el('section', 'card tl'); tl.setAttribute('aria-label', t.timeline);
  var axr = el('div', 'tl-row ax'); axr.appendChild(el('div', 'tl-lab')); var axt = el('div', 'tl-track tl-axis');
  for (var n = a; n <= b2; n++){ var dd = new Date(n * MS); if (dd.getUTCDate() === 1){ var sp = el('span', 'tick', fd(n, {month:'short'}) + (dd.getUTCMonth() === 0 ? ' ' + dd.getUTCFullYear() : '')); sp.style.left = pct(n) + '%'; axt.appendChild(sp); } }
  if (hasToday){ var fg = el('span', 'flag', t.today); fg.style.left = pct(TD) + '%'; var pc = pct(TD); fg.style.transform = pc > 82 ? 'translateX(-100%)' : pc < 12 ? 'none' : 'translateX(-50%)'; axt.appendChild(fg); }
  axr.appendChild(axt); tl.appendChild(axr);
  var addToday = function(track){ if (hasToday){ var td = el('span', 'td'); td.style.left = pct(TD) + '%'; track.appendChild(td); } };
  var nonHol = items.filter(function(o){ return o.k !== 'hol'; }), hols = items.filter(function(o){ return o.k === 'hol'; });
  var rowFor = function(o){
    var r = el('div', 'tl-row'); var lb = el('div', 'tl-lab'); lb.appendChild(el('b', null, SHAPE[o.k] + ' ' + o.label)); lb.appendChild(el('span', null, whenText(o))); r.appendChild(lb);
    var tr = el('div', 'tl-track');
    if (o.type === 'tbc'){ tr.style.height = 'auto'; tr.appendChild(el('span', 'tbc', t.confirm)); }
    else {
      var bar = el('span', 'bar k-' + o.k);
      if (o.type === 'range'){ bar.style.left = pct(o.f) + '%'; bar.style.width = (pct(o.e + 1) - pct(o.f)) + '%'; }
      else if (o.type === 'from'){ bar.className += ' open'; bar.style.left = pct(o.f) + '%'; bar.style.width = (100 - pct(o.f)) + '%'; }
      tr.appendChild(bar); addToday(tr);
    }
    r.appendChild(tr); return r;
  };
  nonHol.forEach(function(o){ tl.appendChild(rowFor(o)); });
  if (hols.length){
    var r = el('div', 'tl-row'); var lb = el('div', 'tl-lab'); lb.appendChild(el('b', null, '★ ' + t.k.hol)); lb.appendChild(el('span', null, hols.map(function(o){ return sd(o.f) + ' ' + o.label; }).join(' · '))); r.appendChild(lb);
    var tr = el('div', 'tl-track'); hols.forEach(function(o){ var m = el('span', 'dot', '★'); m.style.left = pct(o.f) + '%'; m.title = o.label; tr.appendChild(m); }); addToday(tr); r.appendChild(tr); tl.appendChild(r);
  }
  v.appendChild(tl);
  v.appendChild(el('h2', null, t.list));
  var lst = el('div', 'evlist'), last = '';
  items.slice().sort(function(x, y){ return (x.f == null ? 9e9 : x.f) - (y.f == null ? 9e9 : y.f); }).forEach(function(o){
    var mh = o.f == null ? '' : fd(o.f, {month:'long', year:'numeric'});
    if (mh !== last && mh){ lst.appendChild(el('h3', 'mh', mh)); last = mh; }
    lst.appendChild(evCard(o, sem));
  });
  v.appendChild(lst);
  v.appendChild(el('p', 'src', t.srcCal));
}

/* ---- RESOURCES view ---- */
function renderRS(){
  var t = T[lang], v = $('view-rs'); v.textContent = '';
  var hero = el('div', 'hero'); var h1 = el('h1', null, t.rsT); h1.id = 'h-rs'; hero.appendChild(h1); hero.appendChild(el('p', 'eyebrow', t.rsI)); v.appendChild(hero);
  v.appendChild(el('h2', null, t.gen));
  var g = el('div', 'rg');
  var gc = function(title, d, url){ var c = el('div', 'card rc'); c.appendChild(el('strong', null, title)); c.appendChild(el('small', null, d)); var a = el('a', 'btn', t.openDrive + ' ↗'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', t.openDrive + ' : ' + title + t.opens); c.appendChild(a); g.appendChild(c); };
  gc(t.all, t.allD, window.S5_URL); gc(t.lab, t.labD, window.LAB_URL); v.appendChild(g);
  v.appendChild(el('h2', null, t.mods));
  var mg = el('div', 'rg');
  window.MODULES.forEach(function(m){
    var c = el('div', 'card rc'); c.dataset.mod = m.id;
    var n = el('strong', null, m.name); n.lang = 'fr'; c.appendChild(n);
    c.appendChild(el('span', 'prof', m.prof));
    c.appendChild(el('span', 'chip', t.contains + ' : ' + m.has.join(' · ')));
    c.appendChild(openLink(m, t.openDrive, 'btn')); mg.appendChild(c);
  });
  v.appendChild(mg);
  v.appendChild(el('p', 'note', t.resNote));
}

/* ---- chrome (header, footer, nav) ---- */
function chrome(){
  var t = T[lang]; var r = cur;
  document.documentElement.lang = lang; document.documentElement.dataset.theme = theme;
  var tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = theme === 'dark' ? '#121214' : '#F7F7F5';
  $('tagline').textContent = t.tagline;
  document.querySelectorAll('[data-tab]').forEach(function(a){ var k = a.dataset.tab; if (a.tagName === 'A'){ if (k === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); var lb = a.querySelector('[data-lbl]'); if (lb) lb.textContent = t[k]; else a.textContent = t[k]; } });
  TABS.forEach(function(k){ $('view-' + k).hidden = k !== r; });
  document.querySelectorAll('[data-lang]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  document.querySelectorAll('[data-theme-set]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)); b.setAttribute('aria-label', b.dataset.themeSet === 'dark' ? t.dark : t.light); });
  $('langbox').setAttribute('aria-label', t.langL); $('themebox').setAttribute('aria-label', t.themeL);
  document.querySelector('.skip').textContent = t.skip;
  $('foot-main').textContent = t.updated + ' ' + window.UPDATED[lang] + t.footRest;
  $('foot-unof').textContent = t.unof; $('foot-arch').textContent = t.archL; $('foot-top').textContent = t.top;
  var ck = $('foot-check'); if (ck) ck.textContent = t.check;
  $('totop').setAttribute('aria-label', t.top);
  document.title = r === 'tt' ? t.title : 'CSCN S5 · ' + t[r];
}
function all(){ tick(); chrome(); renderTT(); renderEV(); renderRS(); }
function showRoute(scroll){ var h = routeOf(); if (h) cur = h; else if (!cur) cur = 'tt'; tick(); chrome(); renderTT(); renderEV(); if (scroll) window.scrollTo(0, 0); }
function checkSheet(opener){
  var t = T[lang];
  openSheet(function(sh){
    var h = el('h2', null, t.checkT); h.id = 'sheet-h'; sh.appendChild(h);
    var dl = el('dl'); dl.appendChild(el('dt', null, t.lastCheck)); dl.appendChild(el('dd', null, window.UPDATED[lang])); sh.appendChild(dl);
    sh.appendChild(el('p', 'note', t.checkI));
    var row = el('div', 'row'); var a = el('a', 'btn', t.checkOpen + ' ↗'); a.href = window.FACULTY_URL; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.id = 'check-fb'; row.appendChild(a);
    var c = el('button', 'btn ghost', t.close); c.type = 'button'; c.dataset.close = '1'; c.onclick = closeSheet; row.appendChild(c); sh.appendChild(row);
  }, null, opener);
}
document.querySelectorAll('[data-lang]').forEach(function(b){ b.addEventListener('click', function(){ lang = b.dataset.lang; store.set('cscn-lang', lang); all(); }); });
document.querySelectorAll('[data-theme-set]').forEach(function(b){ b.addEventListener('click', function(){ theme = b.dataset.themeSet; store.set('cscn-theme', theme); chrome(); if (showPng) renderTT(); }); });
document.querySelectorAll('[data-top]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }); }); });
$('totop').addEventListener('click', function(){ window.scrollTo({ top:0, behavior:'smooth' }); });
$('foot-arch').addEventListener('click', function(e){ e.preventDefault(); var go = function(){ var a = $('archive'); if (a) a.scrollIntoView({ behavior:'smooth', block:'start' }); }; if (cur !== 'tt'){ location.hash = 'tt'; setTimeout(go, 120); } else go(); });
$('foot-check').addEventListener('click', function(e){ checkSheet(e.currentTarget); });
$('backdrop').addEventListener('click', function(e){ if (e.target === $('backdrop')) closeSheet(); });
document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !$('backdrop').hidden) closeSheet(); });
window.addEventListener('scroll', function(){ $('totop').hidden = window.scrollY < 400; }, { passive:true });
window.addEventListener('hashchange', function(){ if (routeOf()) showRoute(true); });
document.addEventListener('visibilitychange', function(){ if (!document.hidden) all(); });
window.addEventListener('beforeprint', function(){ tick(); });
setInterval(function(){ var was = C.min, wasD = TD; tick(); if (C.min !== was || TD !== wasD){ if ($('backdrop').hidden) { chrome(); renderTT(); renderEV(); } } }, 30000);
$('logo-nav').src = window.LOGO_FPSB; $('logo-cscn').src = window.LOGO_CSCN;
cur = routeOf() || 'tt';
all();
})();
