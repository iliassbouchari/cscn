'use strict';
// Official faculty calendar 2026-2027 (Conseil d'établissement du 16 novembre 2026), as given by the student.
// k: classes | rev | exam | rattr | hol. from/to are inclusive ISO dates. open = "à partir du". tbc = date to confirm.
window.CAL = {
  s5: [
    { k: 'classes', from: '2026-09-28', to: '2026-12-28', fr: 'Cours S5', en: 'S5 classes' },
    { k: 'rev', from: '2026-12-28', to: '2027-01-02', fr: 'Révision', en: 'Revision' },
    { k: 'exam', from: '2027-01-04', to: '2027-01-09', fr: 'Examens, session normale', en: 'Exams, normal session' },
    { k: 'hol', from: '2027-01-11', fr: "Manifeste de l'Indépendance", en: 'Independence Manifesto Day' },
    { k: 'hol', from: '2027-01-14', fr: 'Nouvel An amazigh', en: 'Amazigh New Year' },
    { k: 'rattr', from: '2027-02-01', to: '2027-02-06', fr: 'Examens, rattrapage', en: 'Exams, resit session' }
  ],
  s6: [
    { k: 'classes', from: '2027-02-15', to: '2027-05-17', fr: 'Cours S6', en: 'S6 classes' },
    { k: 'rev', from: '2027-05-17', to: '2027-05-22', fr: 'Révision', en: 'Revision' },
    { k: 'exam', from: '2027-05-24', open: true, fr: 'Examens, session normale', en: 'Exams, normal session' },
    { k: 'rattr', tbc: true, fr: 'Examens, rattrapage', en: 'Exams, resit session' }
  ]
};
