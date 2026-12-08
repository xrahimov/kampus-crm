# Kampus

CRM for learning centers: leads, teachers, groups, students, attendance, payments, exams, tests and
coins, finance and payroll, reports, integrations and a dashboard. Functionally modelled on the
reference system documented in [docs/EXPLORATION.md](docs/EXPLORATION.md); the design, name and code
are original.

## Status

All thirteen build phases of [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) are merged (PRs #1 to #12).
[docs/TRACEABILITY.md](docs/TRACEABILITY.md) maps every page of the reference to its code, tests and
assumptions, and lists the few items left out on purpose. Decisions that go beyond what was observed
are numbered in [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md); the ones still marked **OPEN** need an
answer from the product owner before the behaviour is treated as final.

Everything built since then (PRs #13 to #111, as of 2026-11-12) goes beyond the reference: video
lessons with recordings, pages and sign-in for students and parents, homework, online payments,
several organisations on one server, the round-2 items and the online-lesson tools up to lesson
packages. Each addition is one row in [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md) from A-100 onwards,
and its "Where things stand now" section gives the short version.

The phone and tablet app lives in [`mobile/`](mobile): one React Native (Expo) project for Android,
iOS and the web, on the same `/api/v1` and the same message files as the site. What it has, how to
run and build it, and what is still to come is in [docs/MOBILE-APPS.md](docs/MOBILE-APPS.md) (A-203
to A-205, A-207 to A-211 for the lesson room inside the app with its whiteboard, shown files,
polls, breakout rooms and screen sharing from Android, A-212 for homework answered in the app,
A-213 for a group's tests, materials, chat and exercises in the app, A-214 for the teacher's
side of a group: answers with their files and a spoken reply, the group chat and materials added
from the phone, A-215 for the student's course with flashcards, the class stream, news, results
and rating a lesson, A-216 for the student's schedule with booking, time zone, paying online,
Telegram, invite code and certificates, A-217 for the teacher's homework set and checked from
the phone, the class stream, the gradebook and the notes, A-218 for the teacher's course plan,
coins and tests of a group, A-219 for a group's exams, knowledge by topic, comments on students
and history, A-220 for Students on the teacher's side, A-221 for
announcements, A-222 for the whiteboard saved from the app, A-223 for screen sharing from an
iPhone or iPad, A-224 for the glass look and smooth motion, A-229 for the app's sign-in screen:
who approves a new account, its how-to video and the tiled wall, and A-230 for the office's side:
the centre's home with its figures and charts, notifications, search, the menu of every page and
"My salary", A-231 for students on the office's side: filters, a new student, a payment taken, A-232 for
leads, the day's calls, the waiting list, the inbox, sign-in requests and absences, A-233 for
groups on the office's side: new group, times, teachers, days off, the students of a group and the
timetable, A-234 for teachers, the Settings list, courses and rooms, A-235 for exams with
their grading sheet, A-236 for debtors and the cash desk, A-237 for finance and payroll, A-238 for seven of the ten reports, A-239 for the last three: graduates, staff attendance and coins, A-240 for the rest of a student's page: SMS, calls, history, parents, family and app sign-in, A-241 for a student's group cards with the lesson calendar, split fees, refunds and balance corrections, A-242 for the first settings pages: days off, schools, SMS templates, the receipt and coins, A-243 for General settings: the centre's settings, branches, payment methods, grading systems and the automatic SMS, A-244 for staff and roles, A-246 for the login log, the action log, sent SMS, calls and the payments log, A-247 for bot notifications and forms, A-248 for small repairs from the simulator run, and A-249 for integrations, amoCRM and FaceID, A-250 for tests and the question bank, A-251 for the import from the old CRM, A-252 for the manual with its videos, A-253 for the assistant: the summary and the conversation, A-254 for a group's discounts and lesson packages, A-255 for a person's photo in the staff and student forms and in the lists, A-256 for the site's Excel files on the phone, A-257 for importing from an Excel sheet on the phone, A-258 for leads boards, columns and the Sources report, A-259 for several leads ticked at once and an SMS to a column, A-260 for several students ticked at once, an SMS to the whole list and Activate, A-261 for My account, A-262 for a group's lessons, A-263 for a topic's content, words and exercises, A-264 for attendance by badge and a student's badges, A-265 for the rest of the student form and the school filter, A-266 for the repairs from the simulator run of the finished app, A-267 for the privacy policy and deleting one's own account, A-268 for the Google Play bundle and store page: [docs/PLAY-STORE.md](docs/PLAY-STORE.md), A-269 for the two store accounts and the iPhone app's signing team, A-270 for the first TestFlight build and the App Store page: [docs/APP-STORE.md](docs/APP-STORE.md), A-271 for the App Store pictures and two repairs they showed, A-272 for the sign-ins the site owner makes for the stores' reviewers, A-273 for the shortcuts said to Siri and held under the app's picture on Android, A-274 for the same three as functions Gemini can call, A-275 for a lesson that floats over other apps as a small window, A-276 for report, hide and remove in a group's chat, on the site as well, A-277 for the iPhone's floating window in every lesson and the notice when the phone does not open it, A-278 for the line for people that Google Play wants in the Gemini functions file, A-279 for a lesson's sound that goes on while another app plays its own on iPhone and iPad and for a blocked microphone that says where its switch is, A-280 for the link from the check before a lesson to the help on microphone and camera, A-281 for a student's personal page and a group's lesson link that open the app instead of the browser, A-282 for the app's own fault reports, kept on Kampus's server and read by the site owner, A-283 for small fixes that reach installed apps from Kampus's own server without a store build). The site has the same glass on
its top bar, menus, dialogs and the assistant's panel (A-225).

[docs/DEMO-GUIDE.md](docs/DEMO-GUIDE.md) is a script for showing the whole app to a centre's owner or
its teachers, stop by stop, with the manual's own screenshots.

Docs are part of every change: a change adds or edits its row in ASSUMPTIONS.md, the in-app help in
uz, ru and en when a page or a setup step changes, and [docs/DEPLOY.md](docs/DEPLOY.md) when the
server routine changes.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui-style components ·
PostgreSQL 16 · Prisma 7 · Zod 4 · next-intl (uz / ru / en) · exceljs · Vitest · Playwright · Docker ·
GitHub Actions

## Modules

| Module               | What it covers                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dashboard            | Twelve KPI cards (masked until "show numbers"), room schedule grid, finance summary, utilisation badge                                                                                                                                                                                                                                                                                                                                                 |
| Leads                | Boards and columns (Kanban), lead form, move / archive / restore, SMS to a column, add leads to a group, return a student to leads, sources report, public lead forms                                                                                                                                                                                                                                                                                  |
| Teachers and staff   | Staff with roles, branches, salary methods and photos; teacher profile; roles with a permission matrix and custom roles; sign-in with phone and password, the first time with a code from the Telegram bot (staff, students and parents alike); a waiting list for phones the centre does not have yet, approved under Sign-in requests                                                                                                                |
| Groups               | Schedule patterns and rooms with a time of its own per lesson day, changes of days and times that keep past lessons (the group's own teacher may make them where the centre allows), up to three teachers with pay shares, members with statuses, attendance, grades, notes, exams, tests, discounts, coins, comments, history                                                                                                                         |
| Students             | Profile with groups, progress, test results, comments, SMS, history, parents, calls; payments, refunds, printable receipts and badges; Excel import and export                                                                                                                                                                                                                                                                                         |
| Exams                | Group and mock exams, registrations, grading sheet with levels, finish and reopen                                                                                                                                                                                                                                                                                                                                                                      |
| Tests and coins      | Question bank, tests, staff-entered attempts, knowledge analysis; coin rules and manual reasons, group ranking, marketplace with purchase requests                                                                                                                                                                                                                                                                                                     |
| Finance              | Overview figures and charts, monthly plan, categories and ledger (expenses, incomes, advances, marketing, bonuses, fines, investments), payroll with approvals                                                                                                                                                                                                                                                                                         |
| Reports              | Payments, student payments, left students, graduates, staff attendance, coins, leads, students, center statistics; Excel on every report                                                                                                                                                                                                                                                                                                               |
| Settings             | General switches, payment methods, courses, rooms, days off, schools, grading systems, receipt layout, SMS templates and auto-SMS, logs                                                                                                                                                                                                                                                                                                                |
| Integrations         | Eskiz SMS, Telegram bot notifications, AmoCRM lead push, telephony webhook with click-to-call, FaceID webhook with staff attendance                                                                                                                                                                                                                                                                                                                    |
| Online lessons       | Video lessons in the browser with recordings and streaming copies, attendance from the call, polls, whiteboard, showing a file to everyone, a lesson link the teacher copies inside the lesson (students sign in to join), breakout rooms, hand queue, the lesson beside the call, 1:1 self-booking, no-shows and ratings; works by touch on a phone or a tablet, with a camera switch                                                                 |
| Screen and mini win. | Screen sharing that says why when it fails and keeps to Full HD; a mini window (picture-in-picture) keeps the lesson on top when you switch tabs, in Chrome and Edge on a computer                                                                                                                                                                                                                                                                     |
| Students and parents | Sign-in at `/student` with Telegram (phone match, no passwords), personal and family pages, homework and tests, self-study content with exercises and a vocabulary trainer, badges, class stream, group chat, installable app with web push                                                                                                                                                                                                            |
| Billing              | Monthly fees with discounts and instalments, or lesson packages per group (one credit per attended lesson); online payments through Payme and Click; cashier day close; debt collection                                                                                                                                                                                                                                                                |
| Organisations        | Several centres on one server with a site-owner console, a centre's own address, a Telegram bot shared with every centre or one per centre, importers for a centre moving from another CRM                                                                                                                                                                                                                                                             |
| Header               | Global search over students, leads and groups; payment button; notifications bell and page; branch and language switch; a view switch for people who teach and also hold another role (the teacher side shows only lessons, homework and their own groups and students)                                                                                                                                                                                |
| Help                 | In-app manuals in uz / ru / en for every role (CEO, branch manager, admin, cashier, teacher, student) with screenshots and a search that leads to the section; how-to videos play inside the topics and on the sign-in pages where the server has them (`HELP_VIDEOS_DIR`, docs/DEPLOY.md section 12); the article on microphone and camera for every device is also open to anyone at `/microphone` and linked from the check before a lesson (A-280) |

## Quick start (local)

```bash
cp .env.example .env            # adjust DATABASE_URL if needed
npm ci
npx prisma generate
npx prisma migrate deploy       # or: npm run db:migrate (creates migrations in dev)
npm run db:seed                 # fake demo data
npm run dev                     # http://localhost:3000
```

Sign in with the demo CEO: `+998 90 000 00 01` and the `SEED_ADMIN_PASSWORD` from `.env`
(default `Kampus!2026`). Other demo users (`…0002` admin, `…0003` cashier, `…0004` teacher,
`…0005` branch manager) share the same password. The seed is fake data only.

Background jobs (SMS sending, AmoCRM pushes, the daily scan for auto-SMS, birthdays and debtors)
run from a Postgres-backed queue. Start the worker next to the app with `npm run worker`
(`WORKER_INTERVAL_MS` sets the polling interval), or have a cron call `POST /api/v1/jobs/run`.

## Quick start (Docker)

```bash
SEED=true docker compose up --build
```

Starts PostgreSQL, runs migrations (and the demo seed when `SEED=true`), then the app and the worker
on `http://localhost:3000`.

## Deploying

[docs/DEPLOY.md](docs/DEPLOY.md) walks through a single-server deployment (Hetzner CX23 or any Ubuntu
VPS) with `docker-compose.prod.yml`: Caddy for HTTPS, the worker, nightly database dumps and a
first-start bootstrap (`npm run db:bootstrap`) that creates the organisation and the CEO login from
environment variables instead of demo data. Section 13 there moves a running server to a new
address while the old one keeps leading to it (`FORMER_DOMAIN`).

## Integrations

Provider credentials are entered in the app under Settings → Integrations (and Settings → Bot,
Calls, FaceID), never in `.env`. Each integration sits behind an interface with a fake adapter, so the
app and its tests run without any external account. Webhooks: `POST /api/v1/webhooks/telegram`,
`/webhooks/telephony` and `/webhooks/face-id`, each authorised by the secret stored in its settings.

## Scripts

| Script                     | What it does                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`              | Dev server                                                                                                                                                                                                                                                                                                                                                                                         |
| `npm run build`            | Production build (standalone output)                                                                                                                                                                                                                                                                                                                                                               |
| `npm run lint`             | ESLint                                                                                                                                                                                                                                                                                                                                                                                             |
| `npm run format:check`     | Prettier check (`npm run format` to fix)                                                                                                                                                                                                                                                                                                                                                           |
| `npm run typecheck`        | `tsc --noEmit`                                                                                                                                                                                                                                                                                                                                                                                     |
| `npm test`                 | Vitest unit + DB integration tests                                                                                                                                                                                                                                                                                                                                                                 |
| `npm run test:e2e`         | Playwright end-to-end tests (needs a database)                                                                                                                                                                                                                                                                                                                                                     |
| `npm run db:migrate`       | Create/apply a migration in development                                                                                                                                                                                                                                                                                                                                                            |
| `npm run db:deploy`        | Apply committed migrations                                                                                                                                                                                                                                                                                                                                                                         |
| `npm run db:seed`          | Load fake demo data                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run db:bootstrap`     | First-start setup from `BOOTSTRAP_*` variables                                                                                                                                                                                                                                                                                                                                                     |
| `npm run worker`           | Background job worker                                                                                                                                                                                                                                                                                                                                                                              |
| `npm run help:screenshots` | Re-takes the manual's screenshots from a seeded local run (`public/help/<locale>/`); start the server with `TELEGRAM_LOGIN_FAKE=1`                                                                                                                                                                                                                                                                 |
| `npm run help:videos`      | Records the how-to videos (one per feature, en/ru/uz, captions under the picture) from a seeded local run into `tutorial-videos/`; needs ffmpeg; `--voice` adds Azure voices (key in `AZURE_SPEECH_FILE`). `scripts/tutorial-videos/record-all.sh` records all three languages on fresh demo databases, with the demo names in each language and `https://kampus.example` as the address on screen |

## Testing and CI

- Unit and service tests (`tests/unit`) run against a real PostgreSQL database; a global setup applies
  migrations and the seed, and each file tags and removes its own rows.
- End-to-end tests (`tests/e2e`) sign in as the seeded users and drive the real UI in Chromium. Set
  `PLAYWRIGHT_CHROMIUM_PATH` to reuse an installed browser.
- `.github/workflows/ci.yml` runs lint, format check, typecheck, unit tests, the production build
  and the Playwright suite against a PostgreSQL service on every pull request and push to `main`.
- The app has its own checks in `.github/workflows/mobile.yml`, run when `mobile/`, the message files
  or the shared date helpers change: typecheck, lint, Jest tests, the web build, an Android app file
  (kept with the run for 30 days) and a start of that file on an emulated phone.

## Project layout

```
prisma/                 schema, versioned migrations, seed
messages/               uz.json, ru.json, en.json (identical key sets)
src/app/[locale]/       pages: (auth)/login, (app)/<module>, (print)/receipts and badges, (public)/forms
src/app/api/v1/         thin HTTP handlers
src/components/         ui/ (shadcn-style primitives), data/ (search, sort, paging, dialogs), layout/
src/features/<module>/  client UI per module: tables, dialogs, forms, charts
src/lib/                shared by client and server: zod schemas, rbac catalogue, api client, dates
src/server/             auth, rbac, audit, errors, http helpers, services, jobs, excel, storage, db
mobile/                 the phone and tablet app (React Native, Expo): docs/MOBILE-APPS.md
scripts/worker.ts       background job worker
scripts/import-soff-export.ts  copies a whole centre from SOFF CRM, dry run first (docs/DEPLOY.md §11)
scripts/copy-pdf-worker.mjs  copies the PDF reader's worker into public/pdfjs after a pdfjs-dist update
tests/unit, tests/e2e   Vitest and Playwright suites
docs/                   ARCHITECTURE.md, ASSUMPTIONS.md, DEMO-GUIDE.md, DEPLOY.md, EXPLORATION.md, MOBILE-APPS.md, PLAY-STORE.md, TRACEABILITY.md
```

Layering rule: UI → `/api/v1` route → `server/services` → Prisma. Components never import from
`src/server` (types excepted). Every service call is authorized with `authorize(actor, permission)`
and every create/update/delete writes an `AuditLog` row inside the same transaction.

## Security notes

- Passwords: Argon2id (`@node-rs/argon2`).
- Sessions: opaque 256-bit token in an `httpOnly` `SameSite=Lax` cookie; only its SHA-256 is stored;
  12 h sliding expiry.
- CSRF: Origin check + double-submit token (`kampus_csrf` cookie ↔ `x-csrf-token` header) on every
  mutating request; public lead forms rely on the Origin check and a per-IP limit.
- Login lockout: 5 failures per phone or IP in 15 minutes.
- Branch scope and "own groups only" for teachers are enforced in the services, not only in the UI.
- Secrets only via environment variables (`.env.example` lists them) or the integration settings
  stored in the database; nothing is committed to the repository.
