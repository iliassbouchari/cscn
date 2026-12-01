'use strict';
// Single source of truth for the timetable, modules and Drive links (Phase 3 rebuild).
window.BUILD = '20261201-phase4';
// Fixed "Mis à jour le" stamp: written at publish time, never computed from the visitor's clock.
window.UPDATED = { fr: '1 décembre 2026 à 01:27', en: '1 December 2026 at 01:27' };
window.SOURCE_URL = 'https://www.facebook.com/faculte.fpsb/posts/pfbid0RRnf5MT5mJXM3UgJX2t6b7CLjnvLVx5qPft1eX9H4gDTQQCCt3yfHdqZpcCDC68ml';
window.FACULTY_URL = 'https://www.facebook.com/faculte.fpsb';
const F = 'https://drive.google.com/drive/folders/';
window.S5_URL = F + '1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY';
window.LAB_URL = F + '1KQs31Ee63mKGNlSj9PHKeUM2EY2_bhWx';
// Timetable effective date and the last teaching day used for the "next class" rule.
window.TT_FROM = '2026-11-02';
window.TT_LAST = '2026-12-27'; // last day used for "next class": 28 Dec is also the first revision day, so it counts as revision
// First day of semester week 1 (Monday of the week of the first class, 28 Sep 2026).
window.SEM_START = '2026-09-28';
// Last day of the weekly .ics recurrence (as requested: until 28 Dec 2026, inclusive).
window.ICS_UNTIL = '2026-12-28';
// One entry per module. Colours are set in style.css through data-mod.
window.MODULES = [
  { id: 'ia', name: 'Intelligence artificielle', prof: 'Pr. Eddaoudi', url: F + '1oWpA0yeQukytZaGBpF7H-EoY_sp9WsXy', has: ['Cours', 'TP'] },
  { id: 'rc', name: 'Routage et commutation', prof: 'Pr. Ghazouani', url: F + '1-UMNeJPbBXRHOFvrxfJ6irc4VMcm3gBY', has: ['Cours', 'TD', 'TP'] },
  { id: 'asr', name: 'Administration système et réseaux', prof: 'Pr. Fakih', url: F + '1Y29bCwftmR8Ckz2eoh7n7xRQXZY-PrWa', has: ['Cours', 'TP', 'Présentations'] },
  { id: 'vcc', name: 'Virtualisation et Cloud Computing', prof: 'Pr. Bessate', url: F + '1XV7LjFOXyhm8SKYFVr94g-N_fRAIFNhk', has: ['Cours', 'TP'] },
  { id: 'sec', name: 'Introduction à la sécurité des SI', prof: 'Pr. Lahmidi', url: F + '1OY9TWBmV1rfuQwCyhmwBVc0wOIx9VVa1', has: ['Cours', 'TP'] },
  { id: 'droit', name: 'Droit et transformation digitale', prof: 'Pr. Nourelain', url: F + '1B5HziR3FlRDdci_oNsMl0XZfSWL9uQ8J', has: ['Cours', 'TD', 'TP'] },
  { id: 'ang', name: 'Anglais', session: 'Anglais (GA + CSCN)', prof: 'Pr. Ouchlikh', url: F + '1vKzCAm6O4akc9XdcIioVO5QS5uFg1Z4p', has: ['Photos'], few: true }
];
// 13 sessions: 7 Cours, 6 TD. day: 0 = Monday. start/end are hours.
window.SESSIONS = [
  { day: 0, start: 10, type: 'td', mod: 'ia', room: 'Info 4' },
  { day: 0, start: 12, type: 'cours', mod: 'droit', room: 'Amphi FLSH-Taouhidi' },
  { day: 0, start: 14, type: 'cours', mod: 'ia', room: 'Salle 6' },
  { day: 0, start: 16, type: 'td', mod: 'droit', room: 'Info 4' },
  { day: 1, start: 8, type: 'cours', mod: 'rc', room: 'Info 3' },
  { day: 1, start: 10, type: 'td', mod: 'rc', room: 'Info 3' },
  { day: 1, start: 12, type: 'cours', mod: 'asr', room: 'Info 3' },
  { day: 1, start: 14, type: 'td', mod: 'asr', room: 'Info 3' },
  { day: 2, start: 12, type: 'td', mod: 'sec', room: 'Info 2' },
  { day: 3, start: 12, type: 'cours', mod: 'sec', room: 'Info 2' },
  { day: 3, start: 14, type: 'cours', mod: 'ang', room: 'Salle F4' },
  { day: 4, start: 8, type: 'cours', mod: 'vcc', room: 'Info 3' },
  { day: 4, start: 10, type: 'td', mod: 'vcc', room: 'Info 3' }
];
// Past timetables. No S4/S3 timetable file was found in the Drive; both open the "Old" folder until exact links are given.
window.ARCHIVE = [
  { id: 's4', fr: 'S4 · 2025–2026', en: 'S4 · 2025–2026', url: F + '1hSZqNsqg0GFVcuP36mNbMEUXEsdB5FYG' },
  { id: 's3', fr: 'S3 · 2025–2026', en: 'S3 · 2025–2026', url: F + '1hSZqNsqg0GFVcuP36mNbMEUXEsdB5FYG' }
];
