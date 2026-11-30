'use strict';
// Timetable and Drive data. Values are carried over unchanged from the previous app.js (commit 0bee4d2).
window.SESSIONS = [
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
window.S5_URL = 'https://drive.google.com/drive/folders/1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY';
window.LAB_URL = 'https://drive.google.com/drive/folders/1KQs31Ee63mKGNlSj9PHKeUM2EY2_bhWx';
const F = 'https://drive.google.com/drive/folders/';
// One entry per module. `url: null` means no verified link: the UI shows "Lien à venir" and no button.
// `has` lists the sub-folders found when the folder was checked (read-only) on 30 Nov 2026.
window.MODULES = [
    { name: 'Virtualisation et Cloud Computing', url: F + '1XV7LjFOXyhm8SKYFVr94g-N_fRAIFNhk', has: ['Cours', 'TP'] },
    { name: 'Intelligence artificielle', url: F + '1oWpA0yeQukytZaGBpF7H-EoY_sp9WsXy', has: ['Cours', 'TP'] },
    { name: 'Routage et commutation', url: F + '1-UMNeJPbBXRHOFvrxfJ6irc4VMcm3gBY', has: ['Cours', 'TD', 'TP'] },
    { name: 'Introduction à la sécurité des SI', url: F + '1OY9TWBmV1rfuQwCyhmwBVc0wOIx9VVa1', has: ['Cours', 'TP'] },
    { name: 'Administration système et réseaux', url: F + '1Y29bCwftmR8Ckz2eoh7n7xRQXZY-PrWa', has: ['Cours', 'TP', 'Présentations'] },
    { name: 'Droit et transformation digitale', url: F + '1B5HziR3FlRDdci_oNsMl0XZfSWL9uQ8J', has: ['Cours', 'TD', 'TP'] },
    // Folder 1vKzCAm6O4akc9XdcIioVO5QS5uFg1Z4p opens but only holds "Photos". Hidden until real files exist (decision 3).
    { name: 'Anglais (GA + CSCN)', url: null, has: [] },
];
// Next-class card: stays neutral until the end of teaching and the holidays are confirmed for this rule.
window.NEXT_CLASS_VERIFIED = false;
