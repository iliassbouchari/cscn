'use strict';
(function(){
var $ = function(id){ return document.getElementById(id); };
var el = function(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
var TABS = ['tt', 'ev', 'rs'];
var store = {
  get: function(k){ try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: function(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
};
var lang = store.get('cscn-lang') === 'en' ? 'en' : 'fr';
var themePref = store.get('cscn-theme') === 'dark' || store.get('cscn-theme') === 'light' ? store.get('cscn-theme') : null;
var darkMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
function theme(){ return themePref || (darkMq && darkMq.matches ? 'dark' : 'light'); }
var sem = 's5', cur = null, selDay = null, mode = 'day';
var filt = { mod: 'all', prof: 'all' };
var kinds = { classes: true, rev: true, exam: true, rattr: true, hol: true };
var query = '';
var swReg = null, swState = 'unknown', swCheckedAt = null;
var MODS = {}; window.MODULES.forEach(function(m){ MODS[m.id] = m; });
var PROFS = window.MODULES.map(function(m){ return m.prof; }).sort();
function routeOf(){ var h = (location.hash || '#tt').slice(1); return TABS.indexOf(h) >= 0 ? h : null; }

var T = {
fr: {
  tt:'Horaire', ev:'Calendrier', rs:'Ressources', nav:'Navigation principale', skip:'Aller au contenu',
  eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · 2026–2027',
  today:"Aujourd'hui", week:function(n){ return 'Semaine ' + n; },
  now:'En ce moment', next:'Prochain cours', noClass:'Pas de cours', doneToday:"C'est fini pour aujourd'hui", noMore:'Plus de cours S5 programmé', noMoreD:'Les prochaines dates sont dans le calendrier.',
  nextIs:'Prochain', left:function(x){ return 'Il reste ' + x; }, inT:function(x){ return 'Dans ' + x; }, tomorrow:'Demain', at:'à',
  cours:'Cours', td:'TD', tp:'TP', room:'Salle', roomL:function(r){ return /^(Salle|Amphi)/.test(r) ? r : 'Salle ' + r; },
  eff:'En vigueur à partir du lundi 2 novembre 2026', src:'Publication source',
  filter:'Filtrer', filterT:'Filtrer les cours', fMod:'Module', fProf:'Professeur', fApply:'Afficher les cours', fClear:'Effacer', fOn:'Filtre actif', fNone:'Aucun cours ne correspond', fNoneD:'Essayez un autre module ou professeur.',
  share:'Partager', shareT:'Partager l\'emploi du temps', shLink:'Partager le lien', shPng:'Télécharger en PNG', shPdf:'Enregistrer en PDF', shPrint:'Imprimer', shIcs:'Ajouter à mon agenda (.ics)', shIcsD:'Chaque cours, du lundi au vendredi, jusqu\'au 28 décembre 2026.', remind:'Rappel 15 min avant chaque cours',
  copied:'Lien copié', copyFail:"Copiez le lien dans la barre d'adresse", pngDone:'Image téléchargée', icsDone:'Fichier .ics téléchargé', pdfHint:'Choisissez « Enregistrer au format PDF »',
  dayMode:'Jour', weekMode:'Semaine', dayList:'Cours du jour', noDay:'Pas de cours ce jour',
  pngAlt:"Emploi du temps CSCN S5 en une image",
  detail:'Détail de la séance', time:'Horaire', prof:'Professeur', resources:'Ressources', close:'Fermer', opens:' (ouvre Google Drive)',
  arch:'Anciens emplois du temps', soon:'bientôt', archN:"Les liens S3 et S4 seront ajoutés dès qu'ils existent.",
  calT:'Calendrier universitaire', calI:"Conseil d'établissement du 16 novembre 2026",
  s5:'Semestre 5', s6:'Semestre 6', semL:'Semestre', filterK:'Filtrer par type',
  k:{classes:'Cours', rev:'Révision', exam:'Examens', rattr:'Rattrapage', hol:'Jour férié'}, hols:'Jours fériés',
  done:'Terminé', nowS:'En cours', up:function(n){ return 'Dans ' + n + (n > 1 ? ' jours' : ' jour'); }, confirm:'Date à confirmer', from:'À partir du',
  addG:'Ajouter à Google Agenda', ics:'.ics', icsL:'Télécharger en .ics',
  dayClass:'Jour de cours', dSat:'Pas de cours : samedi', dSun:'Pas de cours : dimanche', dHol:function(n){ return 'Pas de cours : jour férié, ' + n; },
  dRev:'Pas de cours : révision', dExam:'Pas de cours : examens', dRattr:'Pas de cours : rattrapage', dOut:'Pas de cours : hors période de cours', dBefore:"Pas d'emploi du temps avant le 2 novembre 2026", dS6:'Cours S6 : emploi du temps non publié',
  todayIs:function(d){ return "Aujourd'hui : " + d; }, ms:{rev:'Révision', exam:'Examens', rattr:'Rattrapage', classes:'Cours'}, msIn:function(l, n){ return l + ' dans ' + n + (n > 1 ? ' jours' : ' jour'); }, msOn:function(l, d){ return l + ' le ' + d; },
  srcCal:"Source : calendrier de la faculté, Conseil d'établissement du 16 novembre 2026.", elapsed:function(a, b){ return 'Jour ' + a + ' sur ' + b; },
  rsT:'Ressources', rsI:'Dossiers Google Drive de la licence CSCN.', search:'Module ou professeur', searchL:'Rechercher', rsNone:'Aucun résultat', rsNoneD:'Essayez un autre mot.',
  all:'Toutes les ressources S5', allD:'Cours, TD et TP du semestre 5', lab:'Ressources & logiciels', labD:'Notes Cisco, ISO Linux et Windows, Proxmox, VirtualBox, VMware, Packet Tracer',
  mods:'Modules S5', few:'peu de contenu', pres:'Présentations', resNote:"Les ressources sont aussi accessibles depuis chaque cours de l'horaire.",
  footUnof:'Copie étudiante non officielle', footBy:'Créé par Iliass Bouchari', footUpd:'Mis à jour le', footSrc:'Sources & mises à jour', top:'Retour en haut',
  srcT:'Sources & mises à jour', lastData:'Dernière mise à jour des données', srcTt:'Emploi du temps', srcCalL:'Calendrier', srcPost:'Publication de la faculté', facebook:'Page Facebook de la faculté', facebookOpen:'Ouvrir la page Facebook',
  srcNote:"Les horaires et dates sont recopiés par l'auteur depuis les publications de la faculté. Le site ne vérifie pas Facebook tout seul : ouvrez la page de la faculté pour voir s'il y a du nouveau.",
  ver:'Version du site', verTitle:'Nouvelle version du site', verCheck:'Rechercher une mise à jour', verOk:function(t){ return 'Vous avez la dernière version (vérifié à ' + t + ').'; }, verNew:'Une nouvelle version est disponible.', verNone:"Les mises à jour automatiques ne sont pas disponibles sur ce navigateur.", verUnk:'Pas encore vérifié.', verBusy:'Vérification en cours…', verFail:'Vérification impossible (hors ligne ?).',
  updMsg:'Une nouvelle version est disponible.', updGo:'Actualiser',
  langBtn:'EN, English', themeBtn:function(d){ return d ? 'Passer en mode clair' : 'Passer en mode sombre'; },
  title:'CSCN S5 · Horaire', aria:{days:'Jours de la semaine', menu:'Menu'},
  dateShort:'Aujourd\'hui', dur:function(m){ var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h ' + String(r).padStart(2, '0') : r + ' min'; }
},
en: {
  tt:'Timetable', ev:'Calendar', rs:'Resources', nav:'Main navigation', skip:'Skip to content',
  eyebrow:'Faculté Polydisciplinaire de Sidi Bennour · 2026–2027',
  today:'Today', week:function(n){ return 'Week ' + n; },
  now:'Now', next:'Next class', noClass:'No classes', doneToday:'Done for today', noMore:'No more S5 classes scheduled', noMoreD:'The next dates are in the calendar.',
  nextIs:'Next', left:function(x){ return x + ' left'; }, inT:function(x){ return 'In ' + x; }, tomorrow:'Tomorrow', at:'at',
  cours:'Lecture', td:'TD', tp:'Lab', room:'Room', roomL:function(r){ return /^Amphi/.test(r) ? r : 'Room ' + r.replace(/^Salle /, ''); },
  eff:'In effect from Monday, 2 November 2026', src:'Source post',
  filter:'Filter', filterT:'Filter classes', fMod:'Module', fProf:'Professor', fApply:'Show classes', fClear:'Clear', fOn:'Filter on', fNone:'No class matches', fNoneD:'Try another module or professor.',
  share:'Share', shareT:'Share the timetable', shLink:'Share the link', shPng:'Download as PNG', shPdf:'Save as PDF', shPrint:'Print', shIcs:'Add to my calendar (.ics)', shIcsD:'Every class, Monday to Friday, until 28 December 2026.', remind:'Reminder 15 min before each class',
  copied:'Link copied', copyFail:'Copy the link from the address bar', pngDone:'Image downloaded', icsDone:'.ics file downloaded', pdfHint:'Choose "Save as PDF"',
  dayMode:'Day', weekMode:'Week', dayList:"Day's classes", noDay:'No classes this day',
  pngAlt:'The CSCN S5 timetable as one image',
  detail:'Session details', time:'Time', prof:'Professor', resources:'Resources', close:'Close', opens:' (opens Google Drive)',
  arch:'Past timetables', soon:'soon', archN:'The S3 and S4 links will be added once they exist.',
  calT:'University calendar', calI:'Establishment council of 16 November 2026',
  s5:'Semester 5', s6:'Semester 6', semL:'Semester', filterK:'Filter by type',
  k:{classes:'Classes', rev:'Revision', exam:'Exams', rattr:'Resit', hol:'Public holiday'}, hols:'Public holidays',
  done:'Done', nowS:'In progress', up:function(n){ return 'In ' + n + (n > 1 ? ' days' : ' day'); }, confirm:'Date to be confirmed', from:'From',
  addG:'Add to Google Calendar', ics:'.ics', icsL:'Download as .ics',
  dayClass:'Class day', dSat:'No classes: Saturday', dSun:'No classes: Sunday', dHol:function(n){ return 'No classes: public holiday, ' + n; },
  dRev:'No classes: revision', dExam:'No classes: exams', dRattr:'No classes: resit exams', dOut:'No classes: outside the teaching period', dBefore:'No timetable before 2 November 2026', dS6:'S6 classes: timetable not published',
  todayIs:function(d){ return 'Today is ' + d; }, ms:{rev:'Revision', exam:'Exams', rattr:'Resit', classes:'Classes'}, msIn:function(l, n){ return l + ' in ' + n + (n > 1 ? ' days' : ' day'); }, msOn:function(l, d){ return l + ' on ' + d; },
  srcCal:'Source: faculty calendar, Establishment council of 16 November 2026.', elapsed:function(a, b){ return 'Day ' + a + ' of ' + b; },
  rsT:'Resources', rsI:'Google Drive folders for the CSCN licence.', search:'Module or professor', searchL:'Search', rsNone:'No results', rsNoneD:'Try another word.',
  all:'All S5 resources', allD:'Semester 5 lectures, TDs and labs', lab:'Resources & software', labD:'Cisco notes, Linux and Windows ISOs, Proxmox, VirtualBox, VMware, Packet Tracer',
  mods:'S5 modules', few:'little content', pres:'Presentations', resNote:'Resources are also reachable from every class in the timetable.',
  footUnof:'Unofficial student copy', footBy:'Created by Iliass Bouchari', footUpd:'Updated', footSrc:'Sources & updates', top:'Back to top',
  srcT:'Sources & updates', lastData:'Data last updated', srcTt:'Timetable', srcCalL:'Calendar', srcPost:'Faculty publication', facebook:'Faculty Facebook page', facebookOpen:'Open the Facebook page',
  srcNote:"The times and dates are copied by the author from the faculty's posts. The site does not check Facebook by itself: open the faculty page to see if anything is new.",
  ver:'Site version', verTitle:'New site version', verCheck:'Check for an update', verOk:function(t){ return 'You have the latest version (checked at ' + t + ').'; }, verNew:'A new version is available.', verNone:'Automatic updates are not available on this browser.', verUnk:'Not checked yet.', verBusy:'Checking…', verFail:'Could not check (offline?).',
  updMsg:'A new version is available.', updGo:'Refresh',
  langBtn:'FR, Français', themeBtn:function(d){ return d ? 'Switch to light mode' : 'Switch to dark mode'; },
  title:'CSCN S5 · Timetable', aria:{days:'Days of the week', menu:'Menu'},
  dateShort:'Today', dur:function(m){ var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h ' + String(r).padStart(2, '0') : r + ' min'; }
}};
var DAYS = { fr: ['Lundi','Mardi','Mercredi','Jeudi','Vendredi'], en: ['Monday','Tuesday','Wednesday','Thursday','Friday'] };
var DS = { fr: ['Lun','Mar','Mer','Jeu','Ven'], en: ['Mon','Tue','Wed','Thu','Fri'] };
var SHAPE = { classes:'▶', rev:'◆', exam:'■', rattr:'▲', hol:'★' };
var PNGC = { ia:['#EDE9FE','#4C1D95','#7C3AED'], rc:['#DBEAFE','#1E3A8A','#2563EB'], asr:['#CCFBF1','#115E59','#0D9488'], vcc:['#FFEDD5','#7C2D12','#EA580C'], sec:['#FFE4E6','#881337','#E11D48'], droit:['#FEF3C7','#78350F','#D97706'], ang:['#DCFCE7','#14532D','#16A34A'] };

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
function pad(n){ return String(n).padStart(2, '0'); }
function weekNo(n){
  var s = dn(window.SEM_START), e = dn('2026-12-28');
  if (n < s || n > e) return null;
  return Math.floor((n - wd(n) - s) / 7) + 1;
}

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
  if (o.st === 'tbc') return t.confirm;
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
  if (n <= dn(window.TT_LAST)) return { kind:'class', text:t.dayClass };
  if (n >= dn('2027-02-15') && n <= dn('2027-05-16')) return { kind:'s6', text:t.dS6 };
  return { kind:'out', text:t.dOut };
}
function hasClasses(n){ return dayInfo(n).kind === 'class'; }

/* ---- now / next from the real Casablanca clock ---- */
function bySess(n){ return window.SESSIONS.filter(function(s){ return s.day === wd(n); }).sort(function(a, b){ return a.start - b.start; }); }
function nowNext(){
  var now = null, next = null;
  if (hasClasses(TD)) bySess(TD).forEach(function(s){ if (C.min >= s.start * 60 && C.min < (s.start + 2) * 60) now = s; });
  for (var n = TD; n <= TD + 70 && n <= dn(window.TT_LAST) && !next; n++){
    if (!hasClasses(n)) continue;
    var list = bySess(n);
    for (var i = 0; i < list.length; i++){ if (n === TD && list[i].start * 60 <= C.min) continue; next = { n:n, s:list[i] }; break; }
  }
  return { now:now, next:next };
}
function weekStart(){ return wd(TD) > 4 ? TD + (7 - wd(TD)) : TD - wd(TD); }

/* ---- shared bits ---- */
function modName(s){ var m = MODS[s.mod]; return m.session || m.name; }
function typeLbl(s){ var t = T[lang]; return s.type === 'td' ? '■ ' + t.td : '▶ ' + t.cours; }
function typeWord(s){ var t = T[lang]; return s.type === 'td' ? t.td : t.cours; }
function matches(s){ var m = MODS[s.mod]; return (filt.mod === 'all' || filt.mod === s.mod) && (filt.prof === 'all' || filt.prof === m.prof); }
function filtered(){ return filt.mod !== 'all' || filt.prof !== 'all'; }
function driveLink(m, label, cls){
  var t = T[lang], a = el('a', cls, label);
  a.href = m.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', label + ' : ' + (m.session || m.name) + t.opens);
  return a;
}
function ext(href, label, cls, aria){ var a = el('a', cls, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; if (aria) a.setAttribute('aria-label', aria); return a; }
function toast(msg){ var e = $('toast'); e.textContent = msg; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function(){ e.classList.remove('on'); }, 2400); }
var lastFocus = null;
function openSheet(build, mod, opener){
  var sh = $('sheet'); sh.textContent = ''; build(sh);
  if (mod) sh.dataset.mod = mod; else delete sh.dataset.mod;
  lastFocus = opener || document.activeElement;
  $('backdrop').hidden = false; document.body.style.overflow = 'hidden';
  (sh.querySelector('[data-first]') || sh.querySelector('button, a, input') || sh).focus();
}
function closeSheet(){ $('backdrop').hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} }
function btn(label, cls, fn){ var b = el('button', cls, label); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; }
function sheetTitle(sh, text, mod){ var h = el('h2', null, text); h.id = 'sheet-h'; sh.appendChild(h); return h; }

function sessEl(s, live){
  var t = T[lang], m = MODS[s.mod];
  var b = el('button', 'sess' + (live ? ' live-now' : '')); b.type = 'button'; b.dataset.mod = s.mod;
  b.setAttribute('aria-label', (live ? t.now + ', ' : '') + modName(s) + ', ' + typeWord(s) + ', ' + DAYS[lang][s.day] + ' ' + hh(s.start) + '–' + hh(s.start + 2) + ', ' + t.roomL(s.room) + ', ' + m.prof   );
  var nt = el('span', 'nowtag'); nt.appendChild(el('span', 'live')); nt.appendChild(document.createTextNode(t.now)); b.appendChild(nt);
  var tn = el('span', 'tn', modName(s)); tn.lang = 'fr'; b.appendChild(tn);
  b.appendChild(el('span', 'ty', typeLbl(s)));
  b.appendChild(el('span', 'mt', hh(s.start) + '–' + hh(s.start + 2) + ' · ' + t.roomL(s.room)));
  b.appendChild(el('span', 'mt', m.prof));
  b.addEventListener('click', function(){ showSession(s, b); });
  return b;
}
function showSession(s, opener){
  var t = T[lang], m = MODS[s.mod];
  openSheet(function(sh){
    var ty = el('span', 'sess-ty pill', typeLbl(s)); sh.appendChild(ty);
    var h = sheetTitle(sh, modName(s)); h.lang = 'fr';
    var dl = el('dl');
    [[t.time, DAYS[lang][s.day] + ' · ' + hh(s.start) + '–' + hh(s.start + 2)], [t.room, t.roomL(s.room).replace(/^(Salle|Room) /, '')], [t.prof, m.prof]].forEach(function(r){ dl.appendChild(el('dt', null, r[0])); dl.appendChild(el('dd', null, r[1])); });
    sh.appendChild(dl);
    var row = el('div', 'row'); var a = driveLink(m, t.resources, 'btn'); a.dataset.first = '1'; row.appendChild(a);
    row.appendChild(btn(t.close, 'btn ghost', closeSheet)); sh.appendChild(row);
  }, s.mod, opener);
}

/* ---- downloads ---- */
function download(blob, name){
  var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 1500);
}
function fold(line){ var out = [], b = line; while (b.length > 74){ out.push(b.slice(0, 74)); b = ' ' + b.slice(74); } out.push(b); return out.join('\r\n'); }
function esc(s){ return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function ymd(n){ var d = new Date(n * MS); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); }
function icsWrap(events){
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CSCN S5//FR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:CSCN S5'].concat(events, ['END:VCALENDAR']).map(fold).join('\r\n') + '\r\n';
}
var VTZ = ['BEGIN:VTIMEZONE', 'TZID:Africa/Casablanca', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0100', 'TZNAME:+01', 'END:STANDARD', 'END:VTIMEZONE'];
function weeklyIcs(reminder){
  var first = dn(window.TT_FROM), until = ymd(dn(window.ICS_UNTIL)) + 'T225959Z', stamp = ymd(TD) + 'T000000Z', ev = VTZ.slice();
  window.SESSIONS.forEach(function(s, i){
    var m = MODS[s.mod], d = first + ((s.day - wd(first) + 7) % 7);
    ev.push('BEGIN:VEVENT', 'UID:cscn-s5-' + s.day + '-' + s.start + '-' + s.mod + '@cscn', 'DTSTAMP:' + stamp,
      'DTSTART;TZID=Africa/Casablanca:' + ymd(d) + 'T' + pad(s.start) + '0000', 'DTEND;TZID=Africa/Casablanca:' + ymd(d) + 'T' + pad(s.start + 2) + '0000',
      'RRULE:FREQ=WEEKLY;UNTIL=' + until, 'SUMMARY:' + esc(modName(s) + ' (' + typeWord(s) + ')'), 'LOCATION:' + esc(s.room),
      'DESCRIPTION:' + esc(m.prof + ' · ' + m.url));
    if (reminder) ev.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(modName(s)), 'TRIGGER:-PT15M', 'END:VALARM');
    ev.push('END:VEVENT');
  });
  return icsWrap(ev);
}
function itemIcs(o){
  var ev = ['BEGIN:VEVENT', 'UID:cscn-' + o.k + '-' + o.f + '@cscn', 'DTSTAMP:' + ymd(TD) + 'T000000Z', 'DTSTART;VALUE=DATE:' + ymd(o.f), 'DTEND;VALUE=DATE:' + ymd((o.e == null ? o.f : o.e) + 1), 'SUMMARY:' + esc('CSCN · ' + o.label), 'DESCRIPTION:' + esc(T[lang].srcCal), 'END:VEVENT'];
  return icsWrap(ev);
}
function gcal(o){
  var z = function(n){ return ymd(n); };
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('CSCN · ' + o.label) + '&dates=' + z(o.f) + '/' + z((o.e == null ? o.f : o.e) + 1) + '&details=' + encodeURIComponent(T[lang].srcCal);
}

/* ---- timetable PNG drawn from the same data (light palette, days as columns) ---- */
function wrapText(ctx, text, x, y, w, lh, maxLines){
  var words = text.split(' '), line = '', n = 0;
  for (var i = 0; i < words.length; i++){
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > w && line){ ctx.fillText(line, x, y); y += lh; line = words[i]; n++; if (n >= maxLines) return y; }
    else line = test;
  }
  ctx.fillText(line, x, y); return y + lh;
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawPng(L){
  var t = T[lang], W = 1600, P = 40, TW = 96, HDR = 120, CH = 52, RH = 158, H = HDR + CH + RH * 5 + 90;
  var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
  var F = 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  x.fillStyle = '#F6F6F4'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#14141A'; x.font = '700 54px Sora, ' + F; var TX = P; if (L && L.c){ x.drawImage(L.c, P, 18, 84, 84); TX = P + 104; } x.fillText('CSCN S5', TX, 74);
  x.fillStyle = '#575965'; x.font = '500 22px ' + F; x.fillText(t.tt + ' · ' + t.footUnof + ' · FPSB', TX, 108);
  if (L && L.f){ var fh = 72, fw = Math.round(L.f.width * fh / L.f.height); x.drawImage(L.f, W - P - fw, 24, fw, fh); }
  var cw = (W - 2 * P - TW) / 5 - 8, gx = function(d){ return P + TW + d * (cw + 8); };
  for (var d = 0; d < 5; d++){ x.fillStyle = '#4F46E5'; rr(x, gx(d), HDR, cw, CH - 8, 14); x.fill(); x.fillStyle = '#fff'; x.font = '700 22px ' + F; x.textAlign = 'center'; x.fillText(DAYS[lang][d], gx(d) + cw / 2, HDR + 31); }
  x.textAlign = 'left';
  [8, 10, 12, 14, 16].forEach(function(h, i){
    var y = HDR + CH + i * RH;
    x.fillStyle = '#575965'; x.font = '600 18px ' + F; x.fillText(hh(h), P, y + 30); x.fillText(hh(h + 2), P, y + 54);
    for (var d2 = 0; d2 < 5; d2++){
      var s = window.SESSIONS.filter(function(z){ return z.day === d2 && z.start === h; })[0];
      if (!s){ x.strokeStyle = '#DDDDD6'; x.lineWidth = 1.5; rr(x, gx(d2), y, cw, RH - 8, 18); x.stroke(); continue; }
      var col = PNGC[s.mod];
      x.fillStyle = col[0]; rr(x, gx(d2), y, cw, RH - 8, 18); x.fill();
      x.fillStyle = col[2]; x.fillRect(gx(d2), y + 12, 6, RH - 32);
      x.fillStyle = col[1]; x.font = '700 21px ' + F; var yy = wrapText(x, modName(s), gx(d2) + 20, y + 30, cw - 32, 25, 2);
      x.font = '700 18px ' + F; x.fillText(typeLbl(s), gx(d2) + 20, yy + 2);
      x.font = '500 17px ' + F; x.fillText(t.roomL(s.room), gx(d2) + 20, yy + 24); x.fillText(MODS[s.mod].prof, gx(d2) + 20, yy + 46);
    }
  });
  x.fillStyle = '#575965'; x.font = '500 18px ' + F;
  x.fillText(t.footUnof + ' · ' + t.eff + ' · ' + t.footUpd + ' ' + window.UPDATED[lang], P, H - 40);
  return c;
}
function loadLogos(cb){
  var L = {}, n = 2, done = function(){ if (--n === 0) cb(L); };
  [['c', 'img/logo-cscn.webp'], ['f', 'img/logo-fpsb.webp']].forEach(function(p){ var i = new Image(); i.onload = function(){ L[p[0]] = i; done(); }; i.onerror = done; i.src = p[1]; });
}
function downloadPng(){
  var t = T[lang];
  var go = function(){ loadLogos(function(L){ drawPng(L).toBlob(function(b){ if (b){ download(b, 'edt-s5.png'); toast(t.pngDone); } }, 'image/png'); }); };
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 20px Sora'), document.fonts.load('500 20px Inter'), document.fonts.load('700 20px Inter')]).then(go, go); else go();
}

/* ---- share ---- */
function shareLink(){
  var t = T[lang], u = location.href.split('#')[0] + '#tt';
  var fb = function(){ var ta = document.createElement('textarea'); ta.value = u; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(ok ? t.copied : t.copyFail); };
  var copy = function(){ if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function(){ toast(t.copied); }, fb); else fb(); };
  if (navigator.share) navigator.share({ title: 'CSCN S5', text: t.tt + ' CSCN S5', url: u }).catch(function(e){ if (e && e.name !== 'AbortError') copy(); }); else copy();
}
function shareSheet(opener){
  var t = T[lang], phone = window.matchMedia && matchMedia('(max-width:899px)').matches;
  openSheet(function(sh){
    sheetTitle(sh, t.shareT);
    var o1 = btn(t.shLink, 'opt', function(){ closeSheet(); shareLink(); }); o1.dataset.first = '1'; o1.id = 'sh-link'; sh.appendChild(o1);
    var o2 = btn(t.shPng, 'opt', function(){ closeSheet(); downloadPng(); }); o2.id = 'sh-png'; sh.appendChild(o2);
    var o3 = btn(phone ? t.shPdf : t.shPrint, 'opt', function(){ closeSheet(); if (phone) toast(t.pdfHint); setTimeout(function(){ window.print(); }, phone ? 900 : 150); }); o3.id = 'sh-pdf'; sh.appendChild(o3);
    var lab = el('label', 'chk'); var cb = el('input'); cb.type = 'checkbox'; cb.id = 'ics-rem'; lab.appendChild(cb); lab.appendChild(document.createTextNode(t.remind));
    var o4 = btn(t.shIcs, 'opt', function(){ closeSheet(); download(new Blob([weeklyIcs(cb.checked)], {type:'text/calendar'}), 'cscn-s5.ics'); toast(t.icsDone); }); o4.id = 'sh-ics'; o4.appendChild(el('small', null, '.ics')); sh.appendChild(o4);
    sh.appendChild(el('p', 'note', t.shIcsD)); sh.appendChild(lab);
    var row = el('div', 'row'); row.appendChild(btn(t.close, 'btn ghost', closeSheet)); sh.appendChild(row);
  }, null, opener);
}

/* ---- filter sheet ---- */
function filterSheet(opener){
  var t = T[lang], draft = { mod: filt.mod, prof: filt.prof };
  openSheet(function(sh){
    sheetTitle(sh, t.filterT);
    sh.appendChild(el('h3', null, t.fMod));
    var g = el('div', 'fgrid'); sh.appendChild(g);
    sh.appendChild(el('h3', null, t.fProf));
    var pl = el('div'); sh.appendChild(pl);
    var paint = function(){
      g.textContent = ''; pl.textContent = '';
      window.MODULES.forEach(function(m, i){
        var b = btn('', 'opt', function(){ draft.mod = draft.mod === m.id ? 'all' : m.id; paint(); });
        b.dataset.mod = m.id; b.dataset.fm = m.id; b.setAttribute('aria-pressed', String(draft.mod === m.id));
        b.appendChild(el('i', 'dot')); var tx = el('span', null, m.session ? 'Anglais' : m.name); tx.lang = 'fr'; b.appendChild(tx); if (i === 0) b.dataset.first = '1'; g.appendChild(b);
      });
      PROFS.forEach(function(p){
        var b = btn(p, 'opt', function(){ draft.prof = draft.prof === p ? 'all' : p; paint(); }); b.dataset.fp = p; b.setAttribute('aria-pressed', String(draft.prof === p)); pl.appendChild(b);
      });
    };
    paint();
    var row = el('div', 'row');
    var ap = btn(t.fApply, 'btn', function(){ filt = draft; closeSheet(); renderTT(); }); ap.id = 'f-apply'; row.appendChild(ap);
    row.appendChild(btn(t.fClear, 'btn ghost', function(){ draft = { mod:'all', prof:'all' }; paint(); }));
    sh.appendChild(row);
  }, null, opener);
}

/* ---- TIMETABLE view ---- */
function timeLeftText(n, s){
  var t = T[lang];
  if (n === TD){ var m = s.start * 60 - C.min; return t.inT(t.dur(m)); }
  if (n === TD + 1) return t.tomorrow + ' · ' + hh(s.start);
  return cap(fd(n, {weekday:'long'})) + ' · ' + hh(s.start);
}
function heroCard(nn){
  var t = T[lang], card = el('section', 'card bento'); card.setAttribute('aria-label', t.now + ' / ' + t.next);
  var main = el('div', 'b-main'), sub = null;
  var tag = function(txt, live){ var g = el('span', 'tag'); if (live) g.appendChild(el('span', 'live')); g.appendChild(document.createTextNode(txt)); return g; };
  var info = function(s){
    var p = el('p', 'meta'); [hh(s.start) + '–' + hh(s.start + 2), t.roomL(s.room), MODS[s.mod].prof].forEach(function(x){ p.appendChild(el('span', null, x)); });
    var ty = el('span', null, typeLbl(s)); ty.style.fontWeight = '700'; p.insertBefore(ty, p.firstChild); return p;
  };
  var title = function(s){ var h = el('h2', null, modName(s)); h.lang = 'fr'; return h; };
  if (nn.now){
    main.className += ' now'; main.dataset.mod = nn.now.mod;
    main.appendChild(tag(t.now, true)); main.appendChild(title(nn.now)); main.appendChild(info(nn.now));
    main.appendChild(el('div', 'left', t.left(t.dur((nn.now.start + 2) * 60 - C.min))));
    main.appendChild(el('div')); main.lastChild.appendChild(driveLink(MODS[nn.now.mod], t.resources, 'btn'));
    if (nn.next){ var s = nn.next.s; sub = el('div', 'b-next'); sub.dataset.mod = s.mod; sub.appendChild(el('i', 'dot')); var d = el('div'); d.appendChild(el('small', null, t.next)); var st = el('strong', null, modName(s)); st.lang = 'fr'; d.appendChild(st); d.appendChild(el('span', null, timeLeftText(nn.next.n, s) + ' · ' + t.roomL(s.room) + ' · ' + typeWord(s))); sub.appendChild(d); }
  } else if (nn.next && nn.next.n === TD){
    var s1 = nn.next.s; main.dataset.mod = s1.mod;
    main.appendChild(tag(t.next, false)); main.appendChild(title(s1)); main.appendChild(info(s1));
    main.appendChild(el('div', 'left', timeLeftText(nn.next.n, s1)));
    main.appendChild(el('div')); main.lastChild.appendChild(driveLink(MODS[s1.mod], t.resources, 'btn'));
  } else if (nn.next){
    var s2 = nn.next.s, big = hasClasses(TD) ? t.doneToday : t.noClass;
    main.appendChild(tag(dayInfo(TD).text, false)); main.appendChild(el('h2', null, big));
    main.appendChild(el('p', 'meta', t.nextIs + ' : ' + timeLeftText(nn.next.n, s2)));
    main.appendChild(el('div')); main.lastChild.appendChild(driveLink(MODS[s2.mod], t.resources, 'btn'));
    sub = el('div', 'b-next'); sub.dataset.mod = s2.mod; sub.appendChild(el('i', 'dot')); var d2 = el('div'); d2.appendChild(el('small', null, t.next)); var st2 = el('strong', null, modName(s2)); st2.lang = 'fr'; d2.appendChild(st2); d2.appendChild(el('span', null, t.roomL(s2.room) + ' · ' + typeWord(s2) + ' · ' + MODS[s2.mod].prof)); sub.appendChild(d2);
  } else {
    main.appendChild(tag(dayInfo(TD).text, false)); main.appendChild(el('h2', null, t.noMore)); main.appendChild(el('p', 'meta', t.noMoreD));
    var a = el('a', 'btn', t.ev); a.href = '#ev'; main.appendChild(el('div')); main.lastChild.appendChild(a);
  }
  card.appendChild(main); if (sub) card.appendChild(sub);
  return card;
}
function visibleDays(){ var r = []; for (var d = 0; d < 5; d++) if (window.SESSIONS.some(function(s){ return s.day === d && matches(s); })) r.push(d); return r; }
function renderTT(anim){
  var t = T[lang], v = $('view-tt'), nn = nowNext(); v.textContent = '';
  var st = anim ? ' stag' : '';
  var wdT = wd(TD), thisWeek = weekStart(), vis = visibleDays();
  if (selDay == null) selDay = wdT <= 4 ? wdT : 0;
  if (vis.length && vis.indexOf(selDay) < 0) selDay = vis[0];
  var pr = el('div', 'print-only'); pr.appendChild(el('h1', null, 'CSCN S5 · ' + t.tt)); pr.appendChild(el('p', null, t.footUnof + ' · ' + t.eff + ' · ' + t.footUpd + ' ' + window.UPDATED[lang])); v.appendChild(pr);
  var row = el('div', 'hero-row' + st);
  var left = el('div', 'hero-left'); left.appendChild(el('p', 'eyebrow', t.eyebrow));
  var h1 = el('h1', 'h-big', t.tt); h1.id = 'h-tt'; left.appendChild(h1);
  var pills = el('div', 'pills');
  pills.appendChild(el('span', 'pill', cap(fd(TD, {weekday:'long', day:'numeric', month:'long'}))));
  var wn = weekNo(TD); if (wn) pills.appendChild(el('span', 'pill acc', t.week(wn)));
  left.appendChild(pills);
  row.appendChild(left); var hc = heroCard(nn); hc.id = 'hero'; row.appendChild(hc);
  /* tools */
  var tools = el('div', 'tools noprint');
  var fb = btn(t.filter, 'btn ghost', function(e){ filterSheet(e.currentTarget); }); fb.id = 'btn-filter';
  fb.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
  tools.appendChild(fb);
  var sb = btn(t.share, 'btn ghost', function(e){ shareSheet(e.currentTarget); }); sb.id = 'btn-share';
  sb.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  tools.appendChild(sb);
  var seg = el('div', 'seg view-sm grow'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', t.dayMode + ' / ' + t.weekMode);
  [['day', t.dayMode], ['week', t.weekMode]].forEach(function(p){ var b = btn(p[1], null, function(){ mode = p[0]; renderTT(); var q = document.querySelector('[data-mode="' + p[0] + '"]'); if (q) q.focus(); }); b.dataset.mode = p[0]; b.setAttribute('aria-pressed', String(mode === p[0])); seg.appendChild(b); });
  tools.appendChild(seg); row.appendChild(tools); v.appendChild(row);
  /* filter badge */
  if (filtered()){
    var fbar = el('div', 'fbar noprint'); fbar.id = 'fbar'; fbar.setAttribute('role', 'status');
    fbar.appendChild(el('span', 'lbl', t.fOn));
    if (filt.mod !== 'all'){ var bm = el('span', 'badge'); var di = el('i', 'dot'); bm.dataset.mod = filt.mod; bm.appendChild(di); bm.appendChild(document.createTextNode(MODS[filt.mod].session ? 'Anglais' : MODS[filt.mod].name)); bm.lang = 'fr'; fbar.appendChild(bm); }
    if (filt.prof !== 'all') fbar.appendChild(el('span', 'badge', filt.prof));
    var cl = btn(t.fClear, 'link-btn', function(){ filt = {mod:'all', prof:'all'}; renderTT(); }); cl.id = 'f-clear'; fbar.appendChild(cl);
    v.appendChild(fbar);
  }
  if (!vis.length){
    var em = el('div', 'empty'); em.id = 'empty'; em.appendChild(el('b', null, t.fNone)); em.appendChild(el('span', null, t.fNoneD));
    em.appendChild(el('div')); em.lastChild.appendChild(btn(t.fClear, 'btn', function(){ filt = {mod:'all', prof:'all'}; renderTT(); })); v.appendChild(em);
  } else {
    /* phone: day selector + timeline or week list */
    var sm = el('div', 'view-sm' + st);
    var dl = el('div', 'days'); dl.setAttribute('role', 'tablist'); dl.setAttribute('aria-label', t.aria.days); dl.style.gridTemplateColumns = 'repeat(' + vis.length + ',1fr)';
    vis.forEach(function(d){
      var b = el('button', 'day-btn' + (d === wdT ? ' today' : '')); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.day = d;
      b.setAttribute('aria-selected', String(mode === 'day' && selDay === d)); b.tabIndex = (mode === 'day' ? selDay === d : d === vis[0]) ? 0 : -1;
      b.setAttribute('aria-label', DAYS[lang][d] + ' ' + fd(thisWeek + d, {day:'numeric', month:'long'}) + (d === wdT ? ', ' + t.today : ''));
      b.appendChild(el('small', null, DS[lang][d])); b.appendChild(el('b', null, String(new Date((thisWeek + d) * MS).getUTCDate())));
      var td = el('span', d === wdT ? 'tdot' : ''); b.appendChild(td);
      b.addEventListener('click', function(){ mode = 'day'; selDay = d; renderTT(); var q = document.querySelector('.day-btn[data-day="' + d + '"]'); if (q) q.focus(); });
      b.addEventListener('keydown', function(e){ var i = vis.indexOf(d), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1; if (n >= 0 && n < vis.length){ e.preventDefault(); mode = 'day'; selDay = vis[n]; renderTT(); document.querySelector('.day-btn[data-day="' + vis[n] + '"]').focus(); } });
      dl.appendChild(b);
    });
    if (mode === 'day') sm.appendChild(dl);
    var line = function(d, container){
      var list = window.SESSIONS.filter(function(z){ return z.day === d && matches(z); }).sort(function(a, b){ return a.start - b.start; });
      var tl = el('div', 'tl');
      list.forEach(function(z, i){
        var r = el('div', 'tl-row'); r.style.setProperty('--i', i);
        var tt = el('div', 'tl-t', hh(z.start)); tt.appendChild(el('small', null, hh(z.start + 2))); r.appendChild(tt);
        r.appendChild(sessEl(z, d === wdT && nn.now === z)); tl.appendChild(r);
      });
      if (!list.length) tl.appendChild(el('div', 'empty', t.noDay));
      container.appendChild(tl); return tl;
    };
    if (mode === 'day'){
      var panel = el('div'); panel.id = 'day-panel'; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-label', DAYS[lang][selDay]);
      var tt = el('h2', 'day-title', DAYS[lang][selDay]); if (selDay === wdT) tt.appendChild(el('span', 'pill acc', t.today)); panel.appendChild(tt);
      var tlEl = line(selDay, panel);
      var x0 = 0, y0 = 0;
      panel.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive:true });
      panel.addEventListener('touchend', function(e){
        var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dx) > 60 && Math.abs(dy) < 45){ var i = vis.indexOf(selDay) + (dx < 0 ? 1 : -1); if (i >= 0 && i < vis.length){ selDay = vis[i]; renderTT(); } }
      }, { passive:true });
      sm.appendChild(panel);
    } else {
      vis.forEach(function(d){
        var sec = el('section', 'wk-day'); var h3 = el('h2', null, DAYS[lang][d]); if (d === wdT) h3.appendChild(el('span', 'pill acc', t.today)); sec.appendChild(h3); line(d, sec); sm.appendChild(sec);
      });
    }
    v.appendChild(sm);
    /* desktop and print: week grid */
    var gw = el('div', 'grid-wrap' + st);
    var g = el('div', 'grid'); g.style.setProperty('--cols', vis.length); g.setAttribute('role', 'group'); g.setAttribute('aria-label', t.tt);
    g.appendChild(el('div', 'hd', ''));
    vis.forEach(function(d){ var h = el('div', 'hd' + (d === wdT ? ' today' : ''), DAYS[lang][d]); if (d === wdT){ h.setAttribute('aria-current', 'date'); h.id = 'today-col'; } g.appendChild(h); });
    [8, 10, 12, 14, 16].forEach(function(h){
      g.appendChild(el('div', 'tm', hh(h) + '–' + hh(h + 2)));
      vis.forEach(function(d){
        var s = window.SESSIONS.filter(function(z){ return z.day === d && z.start === h && matches(z); })[0];
        var c = el('div', 'cell' + (d === wdT ? ' today' : '') + (s ? '' : ' none'));
        if (s) c.appendChild(sessEl(s, d === wdT && nn.now === s));
        g.appendChild(c);
      });
    });
    gw.appendChild(g); v.appendChild(gw);
  }
  /* source + archive */
  var sp = el('p', 'src noprint'); sp.appendChild(ext(window.SOURCE_URL, t.src, null)).id = 'src-link'; sp.appendChild(document.createTextNode(' · ' + t.eff)); v.appendChild(sp);
  var ar = el('details', 'arch noprint'); ar.id = 'archive'; var sm2 = el('summary', null, t.arch); ar.appendChild(sm2);
  var ai = el('div', 'arch-in');
  window.ARCHIVE.forEach(function(x){ var b = el('span', 'btn ghost', x[lang]); b.setAttribute('aria-disabled', 'true'); b.dataset.arch = x.id; b.appendChild(el('span', 'soon', '(' + t.soon + ')')); ai.appendChild(b); });
  ar.appendChild(ai); var an = el('p', 'note', t.archN); an.style.cssText = 'padding:0 16px 14px;color:var(--muted);font-size:14px'; ar.appendChild(an); v.appendChild(ar);
}

/* ---- CALENDAR view ---- */
var KMS = ['classes', 'rev', 'exam', 'rattr', 'hol'];
function nextMilestones(){
  var t = T[lang], all = calItems('s5').concat(calItems('s6')).filter(function(o){ return o.k !== 'hol' && o.f != null && o.f > TD; }).sort(function(a, b){ return a.f - b.f; });
  var out = [];
  if (all[0]) out.push(t.msIn(t.ms[all[0].k], all[0].f - TD));
  if (all[1]) out.push(t.msOn(t.ms[all[1].k], sd(all[1].f)));
  return out.join(' · ');
}
function renderEV(anim){
  var t = T[lang], v = $('view-ev'); v.textContent = '';
  var st = anim ? ' stag' : '';
  var hero = el('div'); hero.appendChild(el('p', 'eyebrow', t.calI));
  var h1 = el('h1', 'h-big', t.calT); h1.id = 'h-ev'; hero.appendChild(h1); v.appendChild(hero);
  var cols = el('div', 'cal-cols' + st); var aside = el('div'), main = el('div'); cols.appendChild(aside); cols.appendChild(main);
  var sc = el('section', 'card status'); sc.setAttribute('aria-label', t.todayIs(''));
  sc.appendChild(el('div', 's1', t.todayIs(fd(TD, {weekday:'long', day:'numeric', month:'long'})))); sc.appendChild(el('div', 's2', dayInfo(TD).text));
  var ms = nextMilestones(); if (ms) sc.appendChild(el('div', 'pill acc s3', ms));
  aside.appendChild(sc);
  var sw = el('div', 'seg'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t.semL); sw.style.marginBottom = '4px';
  [['s5', t.s5], ['s6', t.s6]].forEach(function(p){ var b = btn(p[1], null, function(){ sem = p[0]; renderEV(); $('sem-' + p[0]).focus(); }); b.id = 'sem-' + p[0]; b.setAttribute('aria-pressed', String(sem === p[0])); sw.appendChild(b); });
  aside.appendChild(sw);
  var items = calItems(sem);
  var chips = el('div', 'chips'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', t.filterK);
  KMS.forEach(function(k){
    if (k === 'hol' && !items.some(function(o){ return o.k === 'hol'; })) return;
    var b = btn(SHAPE[k] + ' ' + t.k[k], 'chip-f k-' + k, function(){ kinds[k] = !kinds[k]; renderEV(); var q = document.querySelector('.chip-f.k-' + k); if (q) q.focus(); });
    b.dataset.k = k; b.setAttribute('aria-pressed', String(kinds[k])); chips.appendChild(b);
  });
  aside.appendChild(chips);
  /* one vertical timeline */
  var list = items.filter(function(o){ return o.k !== 'hol' && kinds[o.k]; }).sort(function(a, b){ return (a.f == null ? 9e9 : a.f) - (b.f == null ? 9e9 : b.f); });
  var rangeA = dn(sem === 's5' ? '2026-09-21' : '2027-02-08'), rangeB = dn(sem === 's5' ? '2027-02-13' : '2027-06-14');
  var showToday = TD >= rangeA - 7 && TD <= rangeB + 7, placed = false;
  var tl = el('div', 'tl-v');
  var marker = function(){ var r = el('div', 'today-row'); r.appendChild(el('span', null, t.today + ' · ' + sd(TD))); tl.appendChild(r); placed = true; };
  list.forEach(function(o){
    if (showToday && !placed && o.f != null && o.f > TD) marker();
    var c = el('article', 'ev k-' + o.k + (o.st === 'now' ? ' cur' : '') + (o.st === 'done' ? ' done' : '') + (o.st === 'tbc' ? ' tbc' : ''));
    c.appendChild(el('span', 'ic', SHAPE[o.k])).setAttribute('aria-hidden', 'true');
    c.appendChild(el('h2', null, o.label)); c.appendChild(el('div', 'w', whenText(o))); c.appendChild(el('div', 'st', stText(o)));
    if (o.st === 'now' && o.type === 'range'){
      var total = o.e - o.f + 1, d = Math.min(total, TD - o.f + 1);
      var pg = el('div', 'prog'); pg.setAttribute('role', 'progressbar'); pg.setAttribute('aria-valuemin', '0'); pg.setAttribute('aria-valuemax', String(total)); pg.setAttribute('aria-valuenow', String(d)); pg.setAttribute('aria-label', o.label);
      var bar = el('i'); bar.style.width = Math.round(d / total * 100) + '%'; pg.appendChild(bar); c.appendChild(pg); c.appendChild(el('div', 'prog-l', t.elapsed(d, total)));
    }
    if (o.f != null){
      var ac = el('div', 'acts'); ac.appendChild(ext(gcal(o), t.addG + ' ↗', 'btn ghost sm', t.addG + ' : ' + o.label));
      var ib = btn(t.ics, 'btn ghost sm', function(){ download(new Blob([itemIcs(o)], {type:'text/calendar'}), 'cscn-' + o.k + '-' + ymd(o.f) + '.ics'); toast(t.icsDone); }); ib.setAttribute('aria-label', t.icsL + ' : ' + o.label); ac.appendChild(ib); c.appendChild(ac);
    }
    tl.appendChild(c);
  });
  if (showToday && !placed && list.length) marker();
  if (!list.length) tl.appendChild(el('div', 'empty', t.fNone));
  main.appendChild(tl);
  var hols = items.filter(function(o){ return o.k === 'hol'; });
  if (hols.length && kinds.hol){
    main.appendChild(el('h2', 'sec', t.hols)); var hg = el('div', 'hols');
    hols.forEach(function(o){ var c = el('div', 'hol'); c.appendChild(el('b', null, fd(o.f, {day:'numeric', month:'short'}))); c.appendChild(el('span', null, o.label)); hg.appendChild(c); });
    main.appendChild(hg);
  }
  main.appendChild(el('p', 'src', t.srcCal));
  v.appendChild(cols);
}

/* ---- RESOURCES view ---- */
function norm(s){ return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function hasIcon(h){ var t = T[lang]; return h === 'Cours' ? '▶ ' + t.cours : h === 'TD' ? '■ ' + t.td : h === 'TP' ? '◆ ' + t.tp : h === 'Présentations' ? t.pres : h; }
function renderRSList(){
  var t = T[lang], box = $('rs-list'); box.textContent = ''; var q = norm(query.trim()), n = 0;
  var gen = [{ title:t.all, d:t.allD, url:window.S5_URL }, { title:t.lab, d:t.labD, url:window.LAB_URL }].filter(function(g){ return !q || norm(g.title + ' ' + g.d).indexOf(q) >= 0; });
  var mods = window.MODULES.filter(function(m){ return !q || norm(m.name + ' ' + (m.session || '') + ' ' + m.prof).indexOf(q) >= 0; });
  if (gen.length){
    var g = el('div', 'rg'); n += gen.length;
    gen.forEach(function(x){ var a = ext(x.url, '', 'rc big', x.title + ' : ' + x.d + t.opens); var hd = el('div', 'rc-h'); hd.appendChild(el('strong', null, x.title)); hd.appendChild(el('span', 'arrow', '↗')).setAttribute('aria-hidden', 'true'); a.appendChild(hd); a.appendChild(el('span', 'desc', x.d)); g.appendChild(a); });
    box.appendChild(g);
  }
  if (mods.length){
    box.appendChild(el('h2', 'sec', t.mods)); var mg = el('div', 'rg mods'); n += mods.length;
    mods.forEach(function(m){
      var a = ext(m.url, '', 'rc', m.name + ', ' + m.prof + t.opens); a.dataset.mod = m.id;
      var hd2 = el('div', 'rc-h'); var s = el('strong', null, m.name); s.lang = 'fr'; hd2.appendChild(s); hd2.appendChild(el('span', 'arrow', '↗')).setAttribute('aria-hidden', 'true'); a.appendChild(hd2); a.appendChild(el('span', 'prof', m.prof));
      var h = el('div', 'has'); m.has.forEach(function(x){ h.appendChild(el('span', null, hasIcon(x))); }); if (m.few) h.appendChild(el('span', 'few', t.few)); a.appendChild(h); mg.appendChild(a);
    });
    box.appendChild(mg);
  }
  if (!n){ var em = el('div', 'empty'); em.appendChild(el('b', null, t.rsNone)); em.appendChild(el('span', null, t.rsNoneD)); box.appendChild(em); }
  else box.appendChild(el('p', 'src', t.resNote));
}
function renderRS(anim){
  var t = T[lang], v = $('view-rs'); v.textContent = '';
  var hero = el('div'); hero.appendChild(el('p', 'eyebrow', t.rsI));
  var h1 = el('h1', 'h-big', t.rsT); h1.id = 'h-rs'; hero.appendChild(h1); v.appendChild(hero);
  var s = el('div', 'search'); s.setAttribute('role', 'search');
  s.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
  var inp = el('input'); inp.type = 'search'; inp.id = 'rs-q'; inp.placeholder = t.search; inp.value = query; inp.setAttribute('aria-label', t.searchL); inp.autocomplete = 'off';
  inp.addEventListener('input', function(){ query = inp.value; renderRSList(); }); s.appendChild(inp); v.appendChild(s);
  var box = el('div', anim ? 'stag' : ''); box.id = 'rs-list'; v.appendChild(box); renderRSList();
}

/* ---- sources & updates ---- */
function checkUpdate(done){
  if (!swReg){ done(); return; }
  swState = 'busy'; done();
  swReg.update().then(function(){ swCheckedAt = pad(Math.floor(casa(new Date()).min / 60)) + ':' + pad(casa(new Date()).min % 60); swState = swReg.waiting ? 'new' : 'ok'; if (swState === 'new') showUpdate(); done(); }, function(){ swState = 'fail'; done(); });
}
function srcSheet(opener){
  var t = T[lang];
  openSheet(function(sh){
    sheetTitle(sh, t.srcT);
    var dl = el('dl');
    var add = function(k, v){ dl.appendChild(el('dt', null, k)); var d = el('dd'); if (typeof v === 'string') d.textContent = v; else d.appendChild(v); dl.appendChild(d); };
    add(t.lastData, window.UPDATED[lang]);
    add(t.srcTt, ext(window.SOURCE_URL, t.srcPost + ' ↗', null));
    add(t.srcCalL, t.calI);
    add(t.ver, String(window.BUILD));
    sh.appendChild(dl);
    sh.appendChild(el('p', 'note', t.srcNote));
    var row = el('div', 'row'); var fb = ext(window.FACULTY_URL, t.facebookOpen + ' ↗', 'btn', t.facebook); fb.id = 'check-fb'; fb.dataset.first = '1'; row.appendChild(fb); sh.appendChild(row);
    sh.appendChild(el('h3', null, t.verTitle));
    var msg = el('p', 'note'); msg.id = 'ver-msg'; msg.setAttribute('role', 'status'); sh.appendChild(msg);
    var vr = el('div', 'row'); sh.appendChild(vr);
    var paint = function(){
      vr.textContent = '';
      var text = swState === 'none' ? t.verNone : swState === 'busy' ? t.verBusy : swState === 'ok' ? t.verOk(swCheckedAt) : swState === 'new' ? t.verNew : swState === 'fail' ? t.verFail : t.verUnk;
      msg.textContent = text;
      if (swState === 'new') vr.appendChild(btn(t.updGo, 'btn', applyUpdate));
      else if (swState !== 'none'){ var cb = btn(t.verCheck, 'btn ghost', function(){ checkUpdate(paint); }); cb.id = 'ver-check'; if (swState === 'busy') cb.setAttribute('aria-disabled', 'true'); vr.appendChild(cb); }
      vr.appendChild(btn(t.close, 'btn ghost', closeSheet));
    };
    paint();
  }, null, opener);
}
function showUpdate(){ var u = $('update'); $('update-t').textContent = T[lang].updMsg; $('update-go').textContent = T[lang].updGo; u.hidden = false; swState = 'new'; }
function applyUpdate(){ if (swReg && swReg.waiting) swReg.waiting.postMessage('SKIP_WAITING'); else location.reload(); }
function initSW(){
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')){ swState = 'none'; return; }
  navigator.serviceWorker.register('sw.js').then(function(reg){
    swReg = reg; swState = 'unknown';
    if (reg.waiting && navigator.serviceWorker.controller) showUpdate();
    reg.addEventListener('updatefound', function(){ var w = reg.installing; if (!w) return; w.addEventListener('statechange', function(){ if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(); }); });
  }, function(){ swState = 'none'; });
  var reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', function(){ if (reloaded) return; reloaded = true; location.reload(); });
}

/* ---- chrome (header, footer, nav) ---- */
function chrome(){
  var t = T[lang], r = cur, th = theme();
  document.documentElement.lang = lang; document.documentElement.dataset.theme = th;
  var tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = th === 'dark' ? '#0B0B0F' : '#F6F6F4';
  document.querySelectorAll('[data-tab]').forEach(function(a){ var k = a.dataset.tab; if (k === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); var lb = a.querySelector('[data-lbl]'); if (lb) lb.textContent = t[k]; else a.textContent = t[k]; });
  TABS.forEach(function(k){ $('view-' + k).hidden = k !== r; });
  $('lang-code').textContent = lang === 'fr' ? 'EN' : 'FR'; $('btn-lang').setAttribute('aria-label', t.langBtn); $('btn-lang').title = t.langBtn;
  $('btn-theme').setAttribute('aria-label', t.themeBtn(th === 'dark')); $('btn-theme').title = t.themeBtn(th === 'dark');
  $('tabs').setAttribute('aria-label', t.nav); $('bnav').setAttribute('aria-label', t.nav);
  document.querySelector('.skip').textContent = t.skip;
  $('foot-unof').textContent = t.footUnof; $('foot-by').textContent = t.footBy; $('foot-upd').textContent = t.footUpd + ' ' + window.UPDATED[lang].replace(/ (à|at) \d\d:\d\d$/, '');
  $('foot-src').textContent = t.footSrc; $('totop').setAttribute('aria-label', t.top);
  $('update-t').textContent = t.updMsg; $('update-go').textContent = t.updGo;
  document.title = r === 'tt' ? t.title : 'CSCN S5 · ' + t[r];
}
function renderAll(anim){ tick(); chrome(); renderTT(anim); renderEV(anim); renderRS(anim); }
function showRoute(scroll){ var h = routeOf(); if (h) cur = h; else if (!cur) cur = 'tt'; tick(); chrome(); renderTT(true); renderEV(true); renderRS(true); if (scroll) window.scrollTo(0, 0); }
$('btn-lang').addEventListener('click', function(){ lang = lang === 'fr' ? 'en' : 'fr'; store.set('cscn-lang', lang); renderAll(false); });
$('btn-theme').addEventListener('click', function(){ themePref = theme() === 'dark' ? 'light' : 'dark'; store.set('cscn-theme', themePref); chrome(); });
if (darkMq && darkMq.addEventListener) darkMq.addEventListener('change', function(){ if (!themePref) chrome(); });
$('totop').addEventListener('click', function(){ window.scrollTo({ top:0, behavior:'smooth' }); });
$('foot-src').addEventListener('click', function(e){ srcSheet(e.currentTarget); });
$('update-go').addEventListener('click', applyUpdate);
$('backdrop').addEventListener('click', function(e){ if (e.target === $('backdrop')) closeSheet(); });
document.addEventListener('keydown', function(e){
  if ($('backdrop').hidden) return;
  if (e.key === 'Escape'){ closeSheet(); return; }
  if (e.key === 'Tab'){ var f = $('sheet').querySelectorAll('button, a[href], input'), a = f[0], z = f[f.length - 1]; if (!f.length) return; if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } }
});
window.addEventListener('scroll', function(){ $('totop').hidden = window.scrollY < 400; }, { passive:true });
window.addEventListener('hashchange', function(){ if (routeOf()) showRoute(true); });
document.addEventListener('visibilitychange', function(){ if (!document.hidden){ tick(); if ($('backdrop').hidden){ chrome(); renderTT(); renderEV(); } if (swReg) swReg.update().catch(function(){}); } });
setInterval(function(){ var was = C.min, wasD = TD; tick(); if (C.min !== was || TD !== wasD){ if ($('backdrop').hidden){ var q = document.activeElement; if (!(q && q.id === 'rs-q')){ chrome(); renderTT(); renderEV(); } } } }, 30000);
cur = routeOf() || 'tt';
renderAll(true);
initSW();
})();
