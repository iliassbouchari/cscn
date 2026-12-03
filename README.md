<div align="center">

<picture>
  <source media="(max-width: 640px)" srcset="assets/cscn-banner-mobile.svg">
  <img src="assets/cscn-banner.svg" width="100%" alt="CSCN S5 timetable: an animated week grid where class blocks fade in and the current day column pulses in gold.">
</picture>

<img src="https://img.shields.io/badge/LANGUAGE-FRENCH%20%2B%20ENGLISH-fbefd5?style=for-the-badge&labelColor=7d0000" alt="French and English">
<img src="https://img.shields.io/badge/OFFLINE-SERVICE%20WORKER-ffd98a?style=for-the-badge&labelColor=7d0000" alt="Offline, service worker">
<img src="https://img.shields.io/badge/EXPORT-PNG%20%2B%20ICS-fbefd5?style=for-the-badge&labelColor=7d0000" alt="Export as PNG and ICS">
<img src="https://img.shields.io/badge/NO%20BUILD-STATIC%20FILES-ffd98a?style=for-the-badge&labelColor=7d0000" alt="No build step, static files">
<img src="https://img.shields.io/badge/SOURCE-UNOFFICIAL%20COPY-b30d0d?style=for-the-badge&labelColor=7d0000" alt="Unofficial student copy">
<a href="https://iliassbouchari.github.io/cscn/"><img src="https://img.shields.io/badge/LIVE-ILIASSBOUCHARI.GITHUB.IO%2FCSCN-ffd98a?style=for-the-badge&labelColor=7d0000" alt="Live page"></a>
<a href="https://github.com/iliassbouchari"><img src="https://img.shields.io/badge/PROFILE-ILIASSBOUCHARI-fbefd5?style=for-the-badge&labelColor=7d0000" alt="Profile"></a>

</div>

---

## About this repo

The faculty published the S5 timetable of the Licence Cyber Security and Digital Trust (CSCN) at FPSB as a picture inside a Facebook post. That is unreadable on a phone, cannot be searched, cannot be exported and cannot be added to a calendar.

This repo turns it into a static page: **one timetable in French and English, a today highlight, a next-class rule, PNG and `.ics` export, the official academic calendar, and links to the course material on Google Drive.** It installs as a PWA and keeps working offline.

Built and maintained alone, for my promotion. **Unofficial student copy**: the faculty post is the reference.

## What is on the page

| Tab | What it does |
|---|---|
| **Timetable** | Seven modules over a five-day grid, 13 sessions (7 lectures, 6 tutorials). Current day highlighted, current session marked, semester week number, next class computed from the real clock and the academic calendar. |
| **Academic calendar** | S5 and S6 as published by the conseil d'établissement of 16 November 2026: classes, revision, exams, resit, holidays (adds up to the `.ics` export when wanted). |
| **Resources & software** | Per-module Drive folder, and the software list students need for the practicals. |

Also: theme switch (light / dark), FR / EN switch, PNG export of the week, `.ics` export (weekly recurrence before revision starts on 28 December 2026), a fixed "Mis à jour le" stamp, and a small "new version available" prompt when the service worker detects a new build.

### Visual walkthrough

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="assets/wabi-motion/week-at-a-glance-static-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/wabi-motion/week-at-a-glance-static.svg">
  <source media="(max-width: 640px)" srcset="assets/wabi-motion/week-at-a-glance-mobile.svg">
  <img src="assets/wabi-motion/week-at-a-glance.svg" width="100%" alt="A stylized Monday-to-Friday timetable with a moving day outline, not a class schedule. The original WABI character runs through the week.">
</picture>

<details>
<summary>Two more visual guides</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="assets/wabi-motion/export-path-static-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/wabi-motion/export-path-static.svg">
  <source media="(max-width: 640px)" srcset="assets/wabi-motion/export-path-mobile.svg">
  <img src="assets/wabi-motion/export-path.svg" width="100%" alt="A timetable grid branches to PNG sharing and ICS calendar export. The original WABI character points to the export options.">
</picture>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="assets/wabi-motion/course-folders-static-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/wabi-motion/course-folders-static.svg">
  <source media="(max-width: 640px)" srcset="assets/wabi-motion/course-folders-mobile.svg">
  <img src="assets/wabi-motion/course-folders.svg" width="100%" alt="A folder diagram links S5 resources to module folders and practical work. The original WABI character welcomes students to resources.">
</picture>

</details>

## Repo map

| File | Role |
|---|---|
| `index.html` | The shell: header, tab bar, three views, footer, dialog |
| `style.css` | All styling, light and dark themes, module colours via `data-mod` |
| `app.js` | Rendering, routing, i18n, theme, week logic, next class, PNG and `.ics` export, service-worker registration |
| `data.js` | **Single source of truth**: build stamp, modules, sessions, Drive links, semester dates |
| `events.js` | Official 2026-2027 calendar (S5 and S6), one object per period |
| `sw.js` | Service worker: caches the static files, offline fallback, version prompt |
| `manifest.webmanifest` | PWA manifest: name, theme colour, icons, standalone display |
| `fonts/`, `img/` | Self-hosted Inter and Sora woff2, FPSB and CSCN logos, app icons |

No framework, no bundler, no dependency, no third-party request at runtime. Fonts and icons are in the repo; the only outbound links are the Drive folders and the Google Calendar link you click yourself.

## Update the timetable

The page reads everything from `data.js`, so a change is a two-file edit:

1. Edit `window.MODULES` (module name, `has: ['Cours','TD','TP']`, Drive URL) or `window.SESSIONS` (`day` with 0 = Monday, `start` / `end` in hours, `type`, `mod`, `room`).
2. Edit `window.CAL` in `events.js` for calendar changes.
3. If the dates move, update `TT_FROM`, `TT_LAST` and `SEM_START` in `data.js`. The `.ics` export uses `TT_LAST` as its inclusive cutoff.
4. **Bump the build string in both places**: `window.BUILD` in `data.js` and `VERSION` in `sw.js`. Same value, always. That is what triggers the "new version" prompt instead of leaving students on a stale cache.
5. Commit to `main`. GitHub Pages serves the repo as-is.

Run it locally with any static server, for example `python3 -m http.server 8000`.

## Scope and honesty

- **Not official.** This is a student copy of a faculty publication. When the two disagree, the faculty post and the printed notices win. The source post is linked in `data.js` (`window.SOURCE_URL`).
- The **"Mis à jour le"** stamp is written at publish time, never computed from the visitor's clock, so nobody sees a date that lies.
- Names of teachers and room names come from the published timetable. Nothing else is collected: no analytics, no cookie, no tracking, no backend.
- Session data is a static snapshot of the semester, not a live feed.

## Other repos

[CMC Infrastructure Toolkit](https://github.com/iliassbouchari/cmc-infrastructure-toolkit) · [cv-v2 portfolio](https://github.com/iliassbouchari/cv-v2) · [Online CV](https://github.com/iliassbouchari/iliassbouchari.github.io) · [Profile](https://github.com/iliassbouchari)

---

<div align="center">

<a href="https://iliassbouchari.github.io/cscn/"><img src="https://img.shields.io/badge/OPEN%20THE-CSCN%20TIMETABLE-ffd98a?style=for-the-badge&labelColor=7d0000" alt="Open the CSCN timetable"></a>
<a href="https://github.com/iliassbouchari"><img src="https://img.shields.io/badge/MORE%20WORK-GITHUB.COM%2FILIASSBOUCHARI-fbefd5?style=for-the-badge&labelColor=7d0000" alt="More work on my profile"></a>

</div>
