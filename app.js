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
        allres: 'Toutes les ressources S5',
        pngbtn: 'Voir / télécharger le PNG',
        hint: 'Utilisez le bouton Télécharger, ou appuyez longuement sur l\'image pour l\'enregistrer.',
        download: 'Télécharger l\'image',
        today: 'Aujourd\'hui',
        none: 'Aucun cours indiqué.',
        banner: 'CSCN S5 · Semaine type',
        caption: 'Document de travail · Heures du Maroc',
        link: 'Cours et TD'
    },
    en: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        eyebrow: 'Faculty of Sidi Bennour · CSCN degree, Semester 5',
        title: 'Timetable',
        effect: 'In effect from Monday, November 2, 2026',
        posted: 'Published Nov 1, 2026, 15:31',
        source: 'Source post',
        allres: 'All S5 resources',
        pngbtn: 'View / download PNG',
        hint: 'Use the Download button, or long-press the image to save it.',
        download: 'Download image',
        today: 'Today',
        none: 'No class listed.',
        banner: 'CSCN S5 · Typical week',
        caption: 'Working document · Morocco time',
        link: 'Course and tutorial'
    }
};
const $ = id => document.getElementById(id);
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
let lang = localStorage.getItem('cscn-lang') === 'en' ? 'en' : 'fr';
let showPng = false;
function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    $('eyebrow').textContent = t.eyebrow;
    $('title').textContent = t.title;
    $('effect').textContent = t.effect;
    $('posted').textContent = t.posted;
    $('source').textContent = t.source;
    $('allres').textContent = t.allres;
    $('allres').href = S5_URL;
    $('pngbtn').textContent = t.pngbtn;
    $('hint').textContent = t.hint;
    $('dl').textContent = t.download;
    $('dl').href = lang === 'fr' ? 'data:image/png;base64,' + window.TT_PNG_FR : 'data:image/png;base64,' + window.TT_PNG_EN;
    $('pngimg').src = $('dl').href;
    $('pngimg').alt = t.banner;
    $('pngimg').title = t.caption;
    $('pngbtn').setAttribute('aria-expanded', String(showPng));
    $('tt-png').hidden = !showPng;
    document.querySelectorAll('[data-lang]').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    $('theme').setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
    const today = TODAY.getDay() === 0 ? 6 : TODAY.getDay() - 1;
    let html = '';
    for (let day = 0; day < 6; day++) {
        const items = SESSIONS.filter(x => x.day === day).sort((a, b) => a.start - b.start);
        if (!items.length) continue;
        html += `<section class="day${day === today ? ' today' : ''}"><h2><span>${t.days[day]}</span>${day === today ? `<small>${t.today}</small>` : ''}</h2><ul>`;
        for (const x of items) {
            const end = x.start + 2;
            const time = `${String(x.start).padStart(2, '0')}:00 – ${String(end).padStart(2, '0')}:00`;
            const course = x.td ? `${lang === 'fr' ? 'TD ' : 'Tutorial: '}${x.course}` : x.course;
            html += `<li><time>${time}</time><strong>${course}</strong><small>${x.room} · ${x.teacher.replace(/^Pr\.\s*/, 'Pr. ')}</small><a href="${DRIVE[x.course]}" target="_blank" rel="noopener noreferrer">${t.link}</a></li>`;
        }
        html += '</ul></section>';
    }
    $('grid').innerHTML = html;
    $('pngbtn').onclick = () => { showPng = !showPng; render(); };
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem('cscn-lang', lang); render();
}));
$('theme').addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('cscn-theme', document.documentElement.dataset.theme);
    render();
});
render();
$('logo1').src = window.LOGO_CSCN;
$('logo-nav').src = window.LOGO_CSCN;
$('logo2').src = window.LOGO_FPSB;
