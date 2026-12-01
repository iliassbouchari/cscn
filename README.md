<picture>
  <source media="(max-width: 640px) and (prefers-reduced-motion: no-preference)" srcset=".github/readme-art/mobile.gif">
  <source media="(max-width: 640px)" srcset=".github/readme-art/mobile.png">
  <source media="(prefers-reduced-motion: no-preference)" srcset=".github/readme-art/desktop.gif">
  <img src=".github/readme-art/desktop.png" width="100%" alt="CSCN S5 student timetable. WABI runs alongside a five-day week.">
</picture>

# CSCN S5 timetable

**Licence Cyber Security and Digital Trust · FPSB · Unofficial student copy**

[Open the week](https://iliassbouchari.github.io/cscn/#tt) · [Academic calendar](https://iliassbouchari.github.io/cscn/#ev) · [Resources and software](https://iliassbouchari.github.io/cscn/#rs)

For one course, use the module index below. For the full collection, open the [S5 resources](https://drive.google.com/drive/folders/1xz6qdtJgDecjpajKlsqn8DGeACVyLaaY) or the [CSCN Drive root](https://drive.google.com/drive/folders/1KQs31Ee63mKGNlSj9PHKeUM2EY2_bhWx).

## Module folders

Course names and material types follow the labels in [the timetable data](data.js).

| Module | Material listed |
|---|---|
| [Intelligence artificielle](https://drive.google.com/drive/folders/1oWpA0yeQukytZaGBpF7H-EoY_sp9WsXy) | Cours · TP |
| [Routage et commutation](https://drive.google.com/drive/folders/1-UMNeJPbBXRHOFvrxfJ6irc4VMcm3gBY) | Cours · TD · TP |
| [Administration système et réseaux](https://drive.google.com/drive/folders/1Y29bCwftmR8Ckz2eoh7n7xRQXZY-PrWa) | Cours · TP · Présentations |
| [Virtualisation et Cloud Computing](https://drive.google.com/drive/folders/1XV7LjFOXyhm8SKYFVr94g-N_fRAIFNhk) | Cours · TP |
| [Introduction à la sécurité des SI](https://drive.google.com/drive/folders/1OY9TWBmV1rfuQwCyhmwBVc0wOIx9VVa1) | Cours · TP |
| [Droit et transformation digitale](https://drive.google.com/drive/folders/1B5HziR3FlRDdci_oNsMl0XZfSWL9uQ8J) | Cours · TD · TP |
| [Anglais](https://drive.google.com/drive/folders/1vKzCAm6O4akc9XdcIioVO5QS5uFg1Z4p) | Photos |

## Timetable, calendar and exports

| Tab | What it does |
|---|---|
| **Timetable** | Seven modules over a five-day grid, 13 sessions (7 lectures, 6 tutorials). Current day highlighted, current session marked, semester week number, next class computed from the real clock and the academic calendar. |
| **Academic calendar** | S5 and S6 as published by the conseil d'établissement of 16 November 2026: classes, revision, exams, resit, holidays (adds up to the `.ics` export when wanted). |
| **Resources & software** | Per-module Drive folder, and the software list students need for the practicals. |

Also: theme switch (light / dark), FR / EN switch, PNG export of the week, `.ics` export (weekly recurrence until 28 December 2026), a fixed "Mis à jour le" stamp, and a small "new version available" prompt when the service worker detects a new build.

## Why I built it

The faculty published the S5 timetable of the Licence Cyber Security and Digital Trust (CSCN) at FPSB as a picture inside a Facebook post. That is unreadable on a phone, cannot be searched, cannot be exported and cannot be added to a calendar.

This repo turns it into a static page: **one timetable in French and English, a today highlight, a next-class rule, PNG and `.ics` export, the official academic calendar, and links to the course material on Google Drive.** It installs as a PWA and keeps working offline.

Built and maintained alone, for my promotion. **Unofficial student copy**: the faculty post is the reference.

## Faculty source and dates

- **Not official.** This is a student copy of a faculty publication. When the two disagree, the faculty post and the printed notices win. The source post is linked in `data.js` (`window.SOURCE_URL`).
- The **"Mis à jour le"** stamp is written at publish time, never computed from the visitor's clock, so nobody sees a date that lies.
- Names of teachers and room names come from the published timetable. Nothing else is collected: no analytics, no cookie, no tracking, no backend.
- Session data is a static snapshot of the semester, not a live feed.

## Repository guide

| File | Role |
|---|---|
| [`index.html`](index.html) | The shell: header, tab bar, three views, footer, dialog |
| [`style.css`](style.css) | All styling, light and dark themes, module colours via `data-mod` |
| [`app.js`](app.js) | Rendering, routing, i18n, theme, week logic, next class, PNG and `.ics` export, service-worker registration |
| [`data.js`](data.js) | **Single source of truth**: build stamp, modules, sessions, Drive links, semester dates |
| [`events.js`](events.js) | Official 2026-2027 calendar (S5 and S6), one object per period |
| [`sw.js`](sw.js) | Service worker: caches the static files, offline fallback, version prompt |
| [`manifest.webmanifest`](manifest.webmanifest) | PWA manifest: name, theme colour, icons, standalone display |
| [`fonts/`](fonts/), [`img/`](img/) | Self-hosted Inter and Sora woff2, FPSB and CSCN logos, app icons |

No framework, no bundler, no dependency, no third-party request at runtime. Fonts and icons are in the repo; the only outbound links are the Drive folders and the Google Calendar link you click yourself.

## Maintainer workflow

The page reads everything from `data.js`, so a change is a two-file edit:

1. Edit `window.MODULES` (module name, `has: ['Cours','TD','TP']`, Drive URL) or `window.SESSIONS` (`day` with 0 = Monday, `start` / `end` in hours, `type`, `mod`, `room`).
2. Edit `window.CAL` in `events.js` for calendar changes.
3. If the dates move, update `TT_FROM`, `TT_LAST`, `SEM_START` and `ICS_UNTIL` in `data.js`.
4. **Bump the build string in both places**: `window.BUILD` in `data.js` and `VERSION` in `sw.js`. Same value, always. That is what triggers the "new version" prompt instead of leaving students on a stale cache.
5. Commit to `main`. GitHub Pages serves the repo as-is.

Run it locally with any static server, for example `python3 -m http.server 8000`.

## Related repositories

[CMC Infrastructure Toolkit](https://github.com/iliassbouchari/cmc-infrastructure-toolkit) · [cv-v2 portfolio](https://github.com/iliassbouchari/cv-v2) · [Online CV](https://github.com/iliassbouchari/iliassbouchari.github.io) · [Profile](https://github.com/iliassbouchari)
