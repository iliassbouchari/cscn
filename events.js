// Faculty calendar 2026-2027 (Conseil d'etablissement du 16 novembre 2026), transcribed from the official sheet.
// kind: start | stop | exam | rattr | delib | break | holiday ; from/to are ISO dates; deadline = "avant le".
window.CAL = {
  s5: [
    {k:'start', from:'2026-09-28', fr:'Début des cours S5', en:'S5 classes start', note:{fr:'S1 et S3 : 14 septembre 2026', en:'S1 and S3: 14 September 2026'}},
    {k:'stop', from:'2026-12-28', to:'2027-01-02', fr:'Arrêt des cours (S1, S3, S5), révision', en:'Classes stop (S1, S3, S5), revision week'},
    {k:'exam', from:'2027-01-04', to:'2027-01-09', fr:'Examens, session normale (S1, S3, S5)', en:'Exams, normal session (S1, S3, S5)'},
    {k:'delib', before:'2027-01-20', fr:'Délibérations des modules, session normale', en:'Module results, normal session'},
    {k:'break', from:'2027-01-25', to:'2027-01-30', fr:'Vacances inter-semestrielles', en:'Inter-semester break'},
    {k:'rattr', from:'2027-02-01', to:'2027-02-06', fr:'Examens, session de rattrapage (S1, S3, S5)', en:'Exams, resit session (S1, S3, S5)', note:{fr:'Date de début : 01/02/2027 (repères clés). La grille colore du 2 au 6 février.', en:'Start date: 01/02/2027 (key dates). The grid highlights 2 to 6 February.'}},
    {k:'delib', before:'2027-02-24', fr:'Délibérations des modules, rattrapage', en:'Module results, resit session'},
    {k:'delib', from:'2027-03-03', fr:'Délibérations de la SN et de la SR', en:'Results of normal and resit sessions'}
  ],
  spring: [
    {k:'start', from:'2027-02-15', fr:'Début des cours S2, S4, S6', en:'S2, S4, S6 classes start', note:{fr:'Repères clés : 15/02/2027. Une ligne de la grille indique « 2 février 2027 ».', en:'Key dates: 15/02/2027. One grid line says "2 February 2027".'}},
    {k:'break', from:'2027-05-10', to:'2027-05-15', fr:'Vacances inter-semestrielles', en:'Inter-semester break'},
    {k:'stop', from:'2027-05-17', to:'2027-05-22', fr:'Arrêt des cours (S2, S4, S6), session normale', en:'Classes stop (S2, S4, S6), normal session'},
    {k:'exam', from:'2027-05-24', to:'2027-05-29', fr:'Examens, session normale (S2, S4, S6)', en:'Exams, normal session (S2, S4, S6)'},
    {k:'delib', before:'2027-06-09', fr:'Délibérations des modules, session normale', en:'Module results, normal session'},
    {k:'rattr', from:'2027-06-21', fr:'Examens, session de rattrapage (S2, S4, S6)', en:'Exams, resit session (S2, S4, S6)', note:{fr:'Repères clés : à partir du 21/06/2027. La grille colore du 14 au 19 juin.', en:'Key dates: from 21/06/2027. The grid highlights 14 to 19 June.'}},
    {k:'delib', before:'2027-06-25', fr:'Délibérations des modules, rattrapage', en:'Module results, resit session'},
    {k:'delib', from:'2027-07-01', fr:'Délibérations de la SN et de la SR', en:'Results of normal and resit sessions'},
    {k:'delib', from:'2027-07-08', fr:'Délibérations des diplômes', en:'Diploma results'},
    {k:'start', from:'2027-07-03', fr:"Fin de l'année universitaire (délibérations semestres et diplômes), à partir du", en:'End of academic year (semester and diploma results), from', hide:true}
  ],
  holidays: ['2026-10-31','2026-11-06','2026-11-18','2027-01-01','2027-01-11','2027-01-14','2027-03-08','2027-03-09','2027-03-10','2027-05-01','2027-05-17']
};
