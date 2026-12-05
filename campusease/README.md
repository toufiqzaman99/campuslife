# CampusEase 🌏

**Design and Development of an Intelligent Campus Service Platform for International Students**

CampusEase is a **web-based** intelligent campus service platform for international students:
enrollment guidance & document checklists, visa/residence-permit reminders, an interactive
bilingual campus map, event notifications with personalized recommendation, an intelligent
**offline FAQ assistant**, and academic information — all in one bilingual (中文/English) website.

- Student: SAJID Muhammad (萨吉德) · ID: 2362720019 · Class: 23计算机秋 1
- Stack: HTML5 + CSS3 + JavaScript (ES6) + **Vue.js 3** + **Element Plus** + **Pinia** + **GSAP** + **Leaflet**
- Backend: **Firebase** (Authentication, Cloud Firestore, Realtime Database, Cloud Storage, FCM)
  — with a built-in **demo mode** (localStorage) so the site runs with zero setup
- PWA: service worker caching → the FAQ assistant and core content work **offline**
- Design: premium cinematic university theme (Oxford atmosphere) — deep navy,
  warm stone & ivory, bronze accents, glassmorphism cards, editorial serif type,
  kenburns collegiate scenes, parallax, pulsing pins & animated campus routes

## Highlights

| Feature | What it does |
|---|---|
| 🌙 **Dark mode** | Full “Nocturne” theme with complete Element Plus token remapping — every dialog, table, drawer and input follows the theme. Saved per browser, no flash on reload. |
| ⌘/Ctrl + K **command palette** | One search box over pages, FAQ answers, campus places and events, plus quick actions (theme, language, notifications, profile). Full keyboard support. |
| 🔔 **Notification centre** | Live inbox derived from deadlines (≤30 days), upcoming events and recent announcements; unread badge, mark-all-read and per-item read state persisted locally. |
| ⭐ **Saved events + calendar export** | Star any event, see it under the *Saved* filter, and download a standard `.ics` file for Google/Apple Calendar. |
| 🗓 **Weekly timetable + GPA calculator** | Colour-coded Mon–Fri timetable, saved grades per course and a weighted 4.0-scale GPA calculator persisted to the profile. |
| 👤 **Profile & preferences** | Account card, light/dark appearance preview, language, notification preferences, interests and a personal snapshot (checklist %, deadlines, saved events, GPA). |
| 🗺 **Smarter campus map** | Category filters, place search, walking distance/time from the dormitory, animated route, night-mode tiles and one-tap OpenStreetMap directions. |
| 🤖 **Smarter FAQ assistant** | Persistent conversation, weighted bilingual matching, read-aloud, copy-answer, voice input (where supported) and quick-question chips. |
| 📋 **Grouped enrollment checklist** | Documents grouped by category with per-group progress, deadline summaries, priority flags, add/delete reminders and reset. |
| 📱 **Responsive + installable PWA** | Slide-over mobile menu, safe touch targets, adaptive layouts and an in-app install prompt. |

## How to run

**Option A — double-click** `启动服务器.bat`
It starts the built-in server on the **first free port** and opens your browser automatically.

**Option B — command line:**
```
cd campusease
python serve.py
```
Then open the URL printed in the console (e.g. http://localhost:8000).

> If port 8000 is already used by another program, the launcher automatically
> moves to 8080, 5500, 5173, 3000 … and prints the correct URL.
> You can also force a port: `python serve.py --port 8090`.

> Use `localhost` (or https) so the PWA service worker can register.
> If an older version was open before, press **Ctrl+Shift+R** once to refresh the cache.

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Student | student@campus.edu | 123456 |
| Administrator | admin@campus.edu | admin123 |

## Keyboard shortcuts

| Keys | Action |
|---|---|
| `Ctrl / ⌘ + K` | Open the global search / command palette |
| `↑` `↓` | Move through palette results |
| `Enter` | Open the selected result |
| `Esc` | Close palette, drawer or dialog |

## Enable Firebase (optional)

1. Create a project at https://console.firebase.google.com
2. Enable **Authentication → Email/Password** and create **Cloud Firestore** (test mode)
3. Copy your web-app config into `js/config.js` (`FIREBASE_CONFIG`)
4. Reload — the app switches from demo mode to the cloud backend automatically.

## Project structure

```
campusease/
├── index.html              # SPA shell (theme bootstrap, vendored libs)
├── vendor/                 # all libraries bundled locally (works offline,
│   │                       #   no internet/CDN needed): Vue, Pinia,
│   │                       #   Element Plus, Leaflet, Firebase
├── css/style.css           # theme tokens, dark mode, responsive layout
├── js/
│   ├── config.js           # Firebase config + demo-mode switch
│   ├── db.js               # data layer (Firebase / localStorage), seed migration
│   ├── i18n.js             # bilingual dictionary (EN / 中文)
│   ├── faq-engine.js       # ★ offline weighted keyword-matching engine
│   ├── seed-data.js        # bilingual seed data (FAQ, POIs, events, courses, …)
│   ├── notifications.js    # ★ derived notification feed + read state
│   ├── utils.js            # ★ GPA maths, distances, .ics calendar export
│   ├── router.js           # hash router
│   ├── store.js            # Pinia store (session, theme, language, profile)
│   └── app.js              # app entry, route guard, scroll UI, PWA registration
├── components/             # views & shell
│   ├── navbar.js           # search trigger, theme, bell, profile, mobile menu
│   ├── command-palette.js  # ★ Ctrl/⌘+K global search
│   ├── home.js             # greeting, live snapshot, hero, feeds
│   ├── enrollment.js       # grouped checklist, visa guide, deadlines
│   ├── campus-life.js      # Leaflet map, filters, distances, directions
│   ├── events.js           # saved events, detail dialog, .ics export
│   ├── faq.js              # chat, read-aloud, copy, voice input
│   ├── academic.js         # timetable, grades, GPA calculator
│   ├── profile.js          # account, appearance, preferences, snapshot
│   ├── admin.js            # bilingual content moderation + stats
│   ├── footer.js           # site footer, PWA install, online status
│   └── auth.js             # login / registration
├── sw.js                   # service worker (offline caching)
├── manifest.json           # PWA manifest + shortcuts
├── icons/                  # app icons
├── serve.py                # ★ free-port server + auto-open browser
└── 启动服务器.bat           # one-click local launcher
```

## Modules (as specified in the proposal)

1. **Enrollment guidance** — grouped document checklist with progress, visa & residence permit guide, deadline summaries and reminders
2. **Campus life** — interactive bilingual map (Leaflet + OpenStreetMap) with POI categories, walk times and directions
3. **Events & notifications** — bilingual announcements, content-based recommendations (interests), saved events, calendar export and an in-app notification centre
4. **Intelligent FAQ assistant** — offline weighted keyword matching over a bilingual knowledge base (≥30% match = answer, ≥12% = suggestions, else contact fallback), with voice input and read-aloud
5. **Academic information** — weekly timetable, courses with grades, GPA calculator, academic calendar and downloads
6. **Administrator panel** — bilingual moderation of events, announcements and the FAQ knowledge base, user management and content statistics
7. **Personalisation** — profile, light/dark appearance, language, interests and notification preferences
