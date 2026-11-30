'use strict';
const SESSIONS = [
    { day: 0, start: 10, td: true, course: 'Intelligence artificielle', teacher: 'EDDAOUDI', room: 'Info 4' },
    { day: 0, start: 12, course: 'Droit et transformation digitale', teacher: 'Pr. NOURELAIN', room: 'Amphi FLSH-Taouhidi' },
    { day: 0, start: 14, course: 'Intelligence artificielle', teacher: 'Pr. EDDAOUDI', room: 'Salle 6' },
    { day: 0, start: 16, td: true, course: 'Droit et transformation digitale', teacher: 'NOURELAIN', room: 'Info 4' },
    { day: 1, start: 8, course: 'Routage et commutation', teacher: 'Pr. GHAZOUANI', room: 'Info 3' },
    { day: 1, start: 10, td: true, course: 'Routage et commutation', teacher: 'GHAZOUANI', room: 'Info 3' },
    { day: 1, start: 12, course: 'Administration système et réseaux', teacher: 'Pr. FAKIH', room: 'Info 3' },
    { day: 1, start: 14, td: true, course: 'Administration système et réseaux', teacher: 'FAKIH', room: 'Info 3' },
    { day: 2, start: 12, td: true, course: 'Introduction à la sécurité des SI', teacher: 'LAHMIDI', room: 'Info 2' },
    { day: 3, start: 12, course: 'Introduction à la sécurité des SI', teacher: 'Pr. LAHMIDI', room: 'Info 2' },
    { day: 3, start: 14, course: 'Anglais (GA + CSCN)', teacher: 'Pr. OUCHLIKH', room: 'Salle F4' },
    { day: 4, start: 8, course: 'Virtualisation et Cloud Computing', teacher: 'Pr. BESSATE', room: 'Info 3' },
    // Moved by the student from Wednesday 14:00-16:00 (not in the faculty's post).
    { day: 4, start: 10, td: true, course: 'Virtualisation et Cloud Computing', teacher: 'BESSATE', room: 'Info 3' },
];
const S5_URL = 'https://drive.google.com/drive/folders/1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY';
// One verified Drive folder per module, shared by lectures and TDs in both languages.
const DRIVE = {
    'Virtualisation et Cloud Computing': 'https://drive.google.com/drive/folders/1XV7LjFOXyhm8SKYFVr94g-N_fRAIFNhk',
    'Intelligence artificielle': 'https://drive.google.com/drive/folders/1oWpA0yeQukytZaGBpF7H-EoY_sp9WsXy',
    'Routage et commutation': 'https://drive.google.com/drive/folders/1-UMNeJPbBXRHOFvrxfJ6irc4VMcm3gBY',
    'Introduction à la sécurité des SI': 'https://drive.google.com/drive/folders/1OY9TWBmV1rfuQwCyhmwBVc0wOIx9VVa1',
    'Administration système et réseaux': 'https://drive.google.com/drive/folders/1Y29bCwftmR8Ckz2eoh7n7xRQXZY-PrWa',
    'Droit et transformation digitale': 'https://drive.google.com/drive/folders/1B5HziR3FlRDdci_oNsMl0XZfSWL9uQ8J',
    'Anglais (GA + CSCN)': 'https://drive.google.com/drive/folders/1vKzCAm6O4akc9XdcIioVO5QS5uFg1Z4p',
};
const T = {
    fr: {
        days: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
        eyebrow: 'Faculté Polydisciplinaire de Sidi Bennour · Licence CSCN, Semestre 5',
        title: 'Emploi du temps',
        effect: 'En vigueur à partir du lundi 2 novembre 2026',
        posted: 'Publié le 1 nov. 2026, 15:31',
        source: 'Publication source',
        today: "Aujourd'hui",
        res: 'Cours et TD', allRes: 'Toutes les ressources S5', resFor: 'Cours et TD, ', opens: ' (ouvre Google Drive)',
        none: 'Pas de cours',
        session: 'séance', sessions: 'séances',
        room: 'Salle', teacher: 'Enseignant', time: 'Horaire', course: 'Cours',
        exportPng: 'Exporter en PNG', hidePng: 'Masquer le PNG',
        dl: 'Télécharger le PNG',
        hint: "Utilisez le bouton Télécharger, ou appuyez longuement sur l'image pour l'enregistrer.",
        imgAlt: "Emploi du temps CSCN, semestre 5, en une image : séances du lundi au vendredi par créneau avec cours, enseignant et salle, pas de cours le samedi.",
        note1: 'TD : travaux dirigés. Le cours d’anglais du jeudi est commun aux groupes GA et CSCN. Heures du Maroc.',
        note2: "La publication de la faculté ne donne pas de date de début : le 2 novembre 2026 est le premier lundi après sa publication, donc c'est une déduction. Aucun nouvel emploi du temps CSCN S5 trouvé jusqu'au dimanche 29 novembre 2026.",
        note3: "Cette page contient une modification de l'étudiant : le TD Virtualisation et Cloud Computing est déplacé du mercredi 14:00 – 16:00 au vendredi 10:00 – 12:00. Elle ne figure pas dans la publication de la faculté.",
        closing: "Copie non officielle faite par un étudiant. La publication de la faculté fait foi, sauf pour la modification ci-dessus.",
        langLabel: 'Langue', themeLabel: 'Mode clair / sombre',
    },
    en: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        eyebrow: 'Faculté Polydisciplinaire de Sidi Bennour · Licence CSCN, Semester 5',
        title: 'Class timetable',
        effect: 'In effect from Monday, 2 November 2026',
        posted: 'Posted 1 Nov 2026, 15:31',
        source: 'Source post',
        today: 'Today',
        res: 'Course materials', allRes: 'All S5 resources', resFor: 'Course materials, ', opens: ' (opens Google Drive)',
        none: 'No classes',
        session: 'session', sessions: 'sessions',
        room: 'Room', teacher: 'Teacher', time: 'Time', course: 'Course',
        exportPng: 'Export PNG', hidePng: 'Hide PNG',
        dl: 'Download PNG',
        hint: 'Use the Download button, or press and hold the image to save it.',
        imgAlt: 'The CSCN Semester 5 timetable as one image: Monday to Friday sessions by time slot with course, teacher and room, no classes on Saturday.',
        note1: 'TD means travaux dirigés, the tutorial session for a course. The Thursday English class is shared with the GA group. Times are Morocco time.',
        note2: "The faculty's post gives no start date: 2 Nov 2026 is the first Monday after it was posted, so it is inferred. No newer CSCN S5 timetable was found up to Sun 29 Nov 2026.",
        note3: "This page includes one change made by the student: the TD Virtualisation et Cloud Computing moved from Wednesday 14:00 – 16:00 to Friday 10:00 – 12:00. It is not in the faculty's post.",
        closing: "Unofficial copy made by a student. The faculty's post is the reference, except for the change above.",
        langLabel: 'Language', themeLabel: 'Light / dark mode',
    },
};
const WEEKDAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const hh = h => String(h).padStart(2,'0') + ':00';
const $ = id => document.getElementById(id);
let lang = 'fr', showPng = false;
function todayIndex(){
  const n = new Intl.DateTimeFormat('en-GB',{weekday:'long',timeZone:'Africa/Casablanca'}).format(new Date());
  return WEEKDAYS.indexOf(n);
}
function el(tag, cls, text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined) e.textContent=text; return e; }
function teacher(s){ const m=/^(Pr\. )?(.*)$/.exec(s); return (m[1]||'')+m[2].charAt(0)+m[2].slice(1).toLowerCase(); }
function render(){
  const t = T[lang], today = todayIndex();
  document.documentElement.lang = lang;
  document.title = lang==='fr' ? 'CSCN S5 : emploi du temps' : 'CSCN S5 : timetable';
  $('langbox').setAttribute('aria-label', t.langLabel);
  $('theme').setAttribute('aria-label', t.themeLabel + ' : ' + (document.documentElement.dataset.theme==='dark' ? (lang==='fr'?'sombre':'dark') : (lang==='fr'?'clair':'light')));
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang===lang)));
  $('eyebrow').textContent=t.eyebrow; $('title').textContent=t.title; $('effect').textContent=t.effect;
  $('posted').textContent=t.posted; $('source').textContent=t.source;
  ['note1','note2','note3','closing'].forEach(k => $(k).textContent=t[k]);
  const ar=$('allres'); ar.href=S5_URL; ar.setAttribute('aria-label', t.allRes+t.opens); ar.textContent=t.allRes+' \u2197\uFE0F';
  const grid=$('grid'); grid.textContent='';
  t.days.forEach((name,i)=>{
    const sec=el('section', i===today?'tt-day is-today':'tt-day');
    if(i===today) sec.setAttribute('aria-current','date');
    const h=el('h2','tt-dayname'); h.appendChild(el('span',null,name));
    if(i===today) h.appendChild(el('span','tt-badge',t.today));
    sec.appendChild(h);
    const list=SESSIONS.filter(s=>s.day===i).sort((a,b)=>a.start-b.start);
    if(!list.length) sec.appendChild(el('p','tt-none',t.none));
    else {
      const ul=el('ul','tt-list');
      list.forEach(s=>{
        const li=el('li','tt-item');
        li.appendChild(el('div','tt-time',hh(s.start)+' – '+hh(s.start+2)));
        const c=el('div','tt-course',(s.td?'TD ':'')+s.course); c.lang='fr'; li.appendChild(c);
        li.appendChild(el('div','tt-meta',s.room+' · '+teacher(s.teacher)));
        if(DRIVE[s.course]){
          const l=el('a','tt-link'); l.href=DRIVE[s.course]; l.target='_blank'; l.rel='noopener noreferrer';
          l.setAttribute('aria-label', t.resFor+(s.td?'TD ':'')+s.course+t.opens);
          l.appendChild(document.createTextNode(t.res+' ')); const ar=el('span',null,'\u2197\uFE0F'); ar.setAttribute('aria-hidden','true'); l.appendChild(ar);
          li.appendChild(l);
        }
        ul.appendChild(li);
      });
      sec.appendChild(ul);
    }
    grid.appendChild(sec);
  });
  $('pngbtn').textContent = showPng ? t.hidePng : t.exportPng;
  $('pngbtn').setAttribute('aria-expanded', String(showPng));
  $('tt-png').hidden = !showPng;
  $('hint').textContent=t.hint;
  const img = lang==='fr' ? window.IMG_FR : window.IMG_EN;
  $('pngimg').src=img; $('pngimg').alt=t.imgAlt;
  $('dl').href=img; $('dl').download='cscn-timetable-'+lang+'.png'; $('dl').textContent=t.dl;
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;render();}));
$('theme').addEventListener('click',()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;try{localStorage.setItem('cscn-theme',d)}catch(e){}$('theme').setAttribute('aria-pressed',String(d==='dark'));document.querySelector('meta[name=theme-color]').content=d==='dark'?'#18191d':'#f4efe6';render();});
$('theme').setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'));
$('pngbtn').addEventListener('click',()=>{showPng=!showPng;render();});
render();
$('logo1').src=window.LOGO_CSCN; $('logo2').src=window.LOGO_FPSB;
