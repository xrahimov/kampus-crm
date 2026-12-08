# Deploying Kampus to a single server

One small VPS runs the whole product: the web app, PostgreSQL, the background
worker, uploaded photos and the webhooks for SMS, Telegram, telephony and
FaceID. The reference setup is a **Hetzner Cloud CX23** (2 vCPU, 4 GB RAM,
40 GB disk, about 6 USD a month), Ubuntu 24.04, with the production compose file
`docker-compose.prod.yml` and Caddy for automatic HTTPS. Any Ubuntu/Debian
server with Docker works the same way.

## 1. Create the server

1. In the Hetzner Cloud console create a project, then **Add server**:
   location Falkenstein or Helsinki, image **Ubuntu 24.04**, type **CX23**
   (shared vCPU, x86). Add an **SSH key** (the public key of whoever will
   deploy). Optional but recommended: enable **Backups** (about 20 % extra).
2. Create a **Firewall** in the Hetzner console and apply it to the server:
   allow inbound TCP 22, 80 and 443, plus TCP and UDP 3478 and UDP 49160–49200
   for the video relay; nothing else. (If you prefer `ufw` on the server:
   `ufw allow 22,80,443/tcp && ufw allow 3478 && ufw allow 49160:49200/udp && ufw enable`.)
3. Point a DNS **A record** at the server's public IP, for example
   `crm.yourcenter.uz`. Without your own domain, use the free wildcard DNS
   service sslip.io: the host name `203-0-113-10.sslip.io` resolves to
   `203.0.113.10` (dashes instead of dots), and Caddy can get an HTTPS
   certificate for it.

## 2. Install Docker

```bash
ssh root@<server-ip>
apt-get update && apt-get -y upgrade
apt-get -y install unattended-upgrades && dpkg-reconfigure -f noninteractive unattended-upgrades
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
curl -fsSL https://get.docker.com | sh
docker compose version      # Docker Compose v2 is included
```

Security updates then install themselves, and the 2 GB swap file keeps the
first `docker compose build` from running out of memory on a 4 GB server.

## 3. Get the code

The repository is private. Create a read-only deploy key on the server and add
it under _GitHub → repository → Settings → Deploy keys_:

```bash
ssh-keygen -t ed25519 -N "" -f ~/.ssh/kampus_deploy -C kampus-deploy
cat ~/.ssh/kampus_deploy.pub          # paste this into GitHub as a deploy key
printf 'Host github.com\n  IdentityFile ~/.ssh/kampus_deploy\n' >> ~/.ssh/config
git clone git@github.com:xrahimov/kampus-crm.git /opt/kampus
cd /opt/kampus
```

## 4. Configure

```bash
cp .env.production.example .env
openssl rand -hex 24                   # use the output as POSTGRES_PASSWORD
nano .env
```

Fill in:

| Variable                                      | Value                                                             |
| --------------------------------------------- | ----------------------------------------------------------------- |
| `POSTGRES_PASSWORD`                           | the random string (letters and digits only)                       |
| `DOMAIN`                                      | `crm.yourcenter.uz` (or the sslip.io name); `:80` for plain http  |
| `APP_URL`                                     | `https://crm.yourcenter.uz` (must match `DOMAIN`)                 |
| `FORMER_DOMAIN`                               | only after a move: the address the server had before (section 13) |
| `BOOTSTRAP_ORG_NAME`, `BOOTSTRAP_BRANCH_NAME` | the learning centre and its first branch                          |
| `BOOTSTRAP_CEO_NAME`, `BOOTSTRAP_CEO_PHONE`   | the first login, phone in international form (`+998…`)            |
| `BOOTSTRAP_CEO_PASSWORD`                      | the first password (change it after the first login)              |

The `BOOTSTRAP_*` lines are used only when the database is empty; delete them
from `.env` after the first start.

## 5. Start

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml logs migrate   # "Created organisation …"
docker compose -f docker-compose.prod.yml ps             # app, worker, db, caddy, backup: running
```

The first build takes a few minutes. Then open `https://<DOMAIN>/`, sign in with
the CEO phone and password, and continue in **Settings**: courses, rooms,
payment methods, staff and the integrations.

The first CEO is the **site owner**. One server can host several learning
centres (A-108): the site owner opens **Settings → Organisations** and creates a
centre with its branches and its own CEO (name, phone, first password). That CEO
signs in on the same address and sees only their centre; the site owner never
sees inside it. Each centre sets up its own courses, staff and integrations.

What runs:

| Service   | Role                                                                                                                               |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `caddy`   | Ports 80/443, HTTPS certificate from Let's Encrypt, proxies to the app                                                             |
| `app`     | Next.js server                                                                                                                     |
| `worker`  | Job queue: SMS sending, AmoCRM pushes, the daily scan for auto-SMS, birthdays and debtors                                          |
| `turn`    | coturn relay for video lessons on 3478 and UDP 49160–49200 (`TURN_PUBLIC_IP`, `TURN_SECRET`)                                       |
| `migrate` | Runs once per start: `prisma migrate deploy`, then the first-start bootstrap                                                       |
| `db`      | PostgreSQL 16, data in the `db-data` volume                                                                                        |
| `backup`  | Nightly `pg_dump` into `./backups` kept `BACKUP_KEEP_DAYS` days (default 14), plus a copy of uploaded files in `./backups/uploads` |

Uploaded files live in the `uploads` volume, or in object storage (section 10).

## 6. Check that it works

```bash
curl -sI https://<DOMAIN>/api/v1/health | head -1        # HTTP/2 200
curl -s https://<DOMAIN>/en/login -o /dev/null -w '%{http_code}\n'   # 200
docker compose -f docker-compose.prod.yml logs --tail 50 app worker
```

Then in the browser: sign in, create a course, a room, a group and a student,
take a test payment, print its receipt, and open Settings → Logs → Actions.
As the site owner (the first CEO), open Settings → Organisations: the **Server
status** card shows the worker's last run, the job queue, the nightly backup,
disk space and server errors, and takes the Telegram chat ID that receives
alerts (sent by your own centre's bot from Settings → Integrations → Telegram).
The server checks itself every five minutes, clocked by Docker's poll of
`/api/v1/health`; that endpoint is also the one to give an external uptime
service, if you use one.
Webhook URLs for the integrations are `https://<DOMAIN>/api/v1/webhooks/telegram`,
`/telephony` and `/face-id`; the public lead form is `https://<DOMAIN>/forms/<name>`.
The URLs are the same for every organisation on the server: the secret a webhook
presents (or, for Payme and Click, the merchant key and service id) says which
centre it is for, so each centre sets its own bot, secrets and merchant
credentials in its own Settings → Integrations. Telegram is the exception: the
site owner can tick **Shared with every centre on this server** on their own
Telegram card, and centres without a bot of their own use that one.

**Sign-in (A-196).** Everyone signs in with their phone number and a password,
and the first time with a six-digit code from the bot. This needs nothing beyond
the bot above being switched on with its token and webhook (or the shared bot):
no extra keys. A person presses **Get a code in Telegram** on the sign-in page,
opens the bot, presses **Start** and **Share my number** once, and the code
arrives in that chat; afterwards Kampus offers them to choose a password. A
staff member's password opens nothing until they have signed in with Telegram
once. To check, open `https://<DOMAIN>/login`: under the form there is **Get a
code in Telegram** and the steps, with the bot's name. A phone the centre does
not have lands under **Sign-in requests** (a line at the top of Students or
Settings → Staff), where a teacher or manager lets the person in.

**The older sign-in on Telegram's own page** (optional) needs one more step in
BotFather: open the bot → **Login Widget**, switch it to **OpenID Connect** login
(one-way; the bot's old widget stops working), add the Redirect URI
`https://<DOMAIN>/api/v1/student-auth/telegram/callback` and `https://<DOMAIN>/`
as Trusted Origin, then copy the Client ID and Client Secret into Settings →
Integrations → Telegram. With the shared switch on, these keys serve every
centre without a bot of its own. If `<DOMAIN>` changes, change both addresses in
BotFather. Where the keys are saved, both sign-in pages show a small link under
the form, **Another way: sign in on Telegram's own page**; staff and students use
the same keys and the same Redirect URI.

## 7. Update to a new version

Take a dump first, so a bad update can be undone (restore is in section 8):

```bash
cd /opt/kampus
C='docker compose -f docker-compose.prod.yml'
$C exec -T db pg_dump -U kampus -d kampus --no-owner --no-privileges | gzip > backups/pre-update-$(date +%Y%m%d-%H%M).sql.gz
git pull
$C up -d --build                               # migrations run automatically
$C logs --no-color migrate | tail -12          # every migration applied, no error
$C exec -T caddy caddy reload --config /etc/caddy/Caddyfile
docker builder prune -af --keep-storage 4G     # the build cache otherwise fills the disk
```

Then repeat the checks of section 6. On a small server the build needs swap
(about 2 GB) and takes several minutes, during which the site answers slowly or
not at all. Nothing deploys by itself: merging to `main` changes the server only
when these commands are run. The image is built without the type check (A-284):
CI has done it for every commit on `main`, and on the server it needed more
memory than there is.

The update that brings a time of its own per lesson day (A-193) adds one column,
`OrgSettings.teacherCanChangeSchedule`, off for every centre: nothing changes for
anyone until a director switches on **Teachers can change the lesson days and
times of their own groups** in Settings → General. Existing groups and their
lessons are not touched by the migration.

The update that brings the teacher view and its switch (A-194) adds one nullable
column, `User.staffView`. Nobody's pages change through the migration itself:
people with a teaching role and another role get a switch in the header and stay
on everything until they press **Teacher**; teacher-only accounts get the short
menu and the new top of Today at once. The teacher view lists the groups where the
person is set as teacher, so check that each teacher-manager is on their own group.

The update that brings **Copy lesson link** in the video lesson (A-195) has no
migration and no setting. The link a teacher copies is
`<site>/student/lesson/<group id>` on the address the teacher is using, and it
works wherever students can sign in (phone and password, or a code from the
bot, A-196).

The update that brings dependable screen sharing and the mini window (A-200,
A-201) has no migration and no setting. Two things to know after it:

- Every screen share that fails in someone's browser leaves one line in the app's
  log, with the reason, the room, the person's role and their browser. Read them
  with `docker compose -f docker-compose.prod.yml logs app | grep '\[video\]'`.
- The mini window opens by itself only in Chrome and Edge on a computer, and only
  on an `https` address (the live site is one). Nothing on the server switches it
  on or off; a person can switch it off for the site in the browser.

Report, hide and remove in a group's chat (A-276) arrives with the server update that carries it:
two migrations (`20261201172249_chat_moderation`, `20261201172522_chat_report_notice`), which only
add two columns, two tables and one notice kind, so no message changes and nothing has to be set.
The site has it from that update; the app has it from its next build, and an app from before it
keeps working against the updated server without the new menu. A message removed from a chat stays
in the database with who removed it and when; nothing deletes it.

A lesson's sound that goes on while another app plays its own on iPhone and iPad, and the notice of a blocked microphone or camera (A-279), are in the app only and reach people with iPhone build 1.0.0 (7): nothing for the server.

The help on microphone and camera (A-280) arrives with the server update that carries it: no
migration and nothing to set. From then on `/microphone` (`/uz/microphone`, `/ru/microphone`,
`/en/microphone`) is open to anyone, the check before a lesson links to it, and Help has the
article. Its three videos are files like the others: copy `24-mic-iphone.mp4`,
`25-mic-android.mp4` and `26-mic-computer.mp4` of each language into `help-videos/<language>/`
(section 12). Until they are there the article shows without videos. The link on the app's check
screen comes with the app's next build.

Updates for installed apps (A-283) arrive with the server update that carries them: **one
migration** (`20261208093212_app_update_checks`, which adds the table `AppUpdateCheck` and changes
no row) and one new folder, `/opt/kampus/app-updates`, mounted read-only into the app container
(`APP_UPDATES_DIR`). Docker creates the folder empty when it is not there. With an empty folder
every app that asks is told there is nothing new, so the update itself changes nothing for
anyone. Settings → Organisations shows **App updates** to the site owner. Making and sending an
update is section 14. Only an app build made after this change asks at all.

Fault reports from the app (A-282) arrive with the server update that carries them: **one
migration** (`20261208090953_app_faults`, which adds the table `AppFault` and changes no row) and
nothing to set. From then on `POST /api/v1/public/app-faults` takes reports (30 requests per
address in ten minutes, 5,000 reports a day, kept 90 days and pruned by the monitoring pass), and
Settings → Organisations shows **App faults** to the site owner. Three or more serious faults
within an hour go to the same Telegram chat as the server's alerts. An app from before the change
reports nothing and keeps working. The privacy policy names the reports from this update on.

Kampus links that open the app (A-281) arrive with the server update that carries them: no
migration. Two addresses appear, which Apple and Google read without a sign-in:
`https://kampus.center/.well-known/apple-app-site-association` and
`https://kampus.center/.well-known/assetlinks.json`. Both must answer 200 with JSON and without a
redirect; the update line checks them. Apple's file needs nothing. Google's stays an empty list
(`[]`) until one optional setting is in `/opt/kampus/.env`: `ANDROID_APP_CERTS`, the SHA-256
fingerprint of the certificate Google Play signs the app with (Play Console, **Protected with Play**, **App signing**, at the bottom under **Digital Asset Links
JSON**; 32 pairs of letters and digits with colons). It is printed in
every installed app and is not a secret. After adding it, `docker compose -f
docker-compose.prod.yml up -d app` and read the address again: it should name
`center.kampus.app`. Several fingerprints go on one line with commas. The server update goes
before the app's build reaches people: a phone asks about the links when the app is installed or
updated, and Apple keeps its copy of the file for about a day.

The Gemini functions file's line for people (A-278) is in the Android app only. The same change makes the daily notices job (birthdays, debtors) skip a branch or a staff member removed while it runs; that part arrives with the next server update and needs nothing else.

The iPhone's floating window in every lesson, and the notice when the phone does not open it
(A-277), are in the app only and reach people with its next build: nothing for the server.

A lesson that floats over other apps as a small window (A-275) is in the app and reaches people
with its next build: no migration, no setting. One line of it is also the site's: the lesson
room in a browser now gives up a request to the server that got no answer in six seconds and asks
again, where it used to wait for as long as the browser did. That part arrives with the next
server update and needs nothing else.

The shortcuts for Siri and for Android's home screen (A-273) and the functions for Gemini (A-274)
are in the app and reach people with its next build. The update that carries them has no migration
and no setting, and one repair people see at once: a student's **Next lesson**, on the site and in
the app, no longer names a lesson that has already ended that day.

The update that brings sign-ins for app store reviewers (A-272) has one migration,
`20261126000000_review_sign_ins`: two empty date columns, on `User` and `StudentAccount`; no row
changes and there is no setting. After it the site owner finds **Sign-ins for app store reviewers**
at the foot of Settings → Organisations. Nothing is made by the update itself: until the owner adds
one, every sign-in works as before.

The App Store pictures and the two repairs they led to (A-271) are in the app only: nothing to do
on the server, no migration, no setting. They reach people with the next build of the app.

The first TestFlight build and the App Store page's texts (A-270) change nothing on the server.
The store build talks to the live site; the update that brought #167 and #168 has been on the
server since 25 November 2026.

The store accounts and the iPhone app's signing team (A-269) change nothing on the server: no
update, no migration, no setting.

The privacy policy and deleting one's own account (A-267) come with **one migration**
(`20261125140000_account_deletion`: a column on `User` and a notice kind; it adds, it changes no
row). Two public pages appear, `/privacy` and `/delete-account` under each language. One optional
setting in `/opt/kampus/.env`: `LEGAL_CONTACT_EMAIL`, the address both pages name for questions
about personal data. Without it the pages send the reader to their learning centre. After the
update, check that `https://kampus.center/en/privacy` and `https://kampus.center/en/delete-account`
open without a sign-in: Google and Apple read them before they accept the app.

Getting the app ready for Google Play (A-268) changes nothing on the server. The bundle is built on
GitHub by the **Google Play bundle** workflow; see [PLAY-STORE.md](PLAY-STORE.md).

The repairs from the simulator run of the finished app (A-266) are in the app, which needs a
new build. The site gets two small things with its next update: "1 item" instead of
"1 items" under an exercise, and the time zone label worked out in a way that also holds in
the app (the site shows the same text as before). No migration, no setting.

The rest of the student form in the app and the School filter (A-265) use the site's own calls.
No server update, no migration, no setting.

Attendance by badge in the app and a student's earned badges (A-264) use the site's own calls.
No server update, no migration, no setting. The app itself gains a camera module
(`expo-camera`), so the feature is in the app from its next build on.

A topic's content, words and exercises in the app (A-263: the blocks students read and watch, the
words for the trainer, self-check exercises on a topic and on a homework) use the calls of the
site's own plan page. No server update, no migration, no setting.

A group's lessons in the app (A-262: an extra lesson, the plan topic, note and link on a lesson,
the students' ratings, the students' own lesson links, seats offered to the waiting list) use the
calls of the site's own group page. No server update, no migration, no setting.

My account in the app (A-261: the password, the Telegram sign-in code, the devices) uses the calls
of the site's own account page. No server update, no migration, no setting.

Leads boards, columns and the Sources report (A-258), several leads ticked at once with an SMS to
a column (A-259) and several students ticked at once, an SMS to the whole list and Activate
(A-260) use calls the site's own Leads and Students pages already make. No server update, no
migration, no setting.

Importing from an Excel sheet in the app (A-257) uses the site's own templates and import calls, so
the app's part needs no server update. Two small repairs of the site come with it and arrive with
the next server update: the example row of every import template says `<client name>`, `<group
name>` and so on where it showed a message key, and a skipped row whose value the server does not
know now says "Not a valid value." in the three languages. No migration, no setting.

Excel files on the phone (A-256): the app asks for the same export files the site's Excel buttons
link to. No server update, no migration, no setting.

A person's photo in the app (A-255) uses the calls the site's own photo field uses (`POST
/api/v1/uploads`, `photoUrl` on a teacher and a student): no server update, no migration, no setting.

A group's discounts and lesson packages in the app (A-254) use the calls the site's own tabs use:
no server update, no migration, no setting.

The assistant in the app (A-253) needs the server update: one new read-only call,
`GET /api/v1/assistant`, tells the app who is asking and whether the centre has a key. No
migration, no setting; the conversation and the summary use the calls the site already has. Until
the server is updated the app's Assistant page shows an error with **Try again**.

The manual in the app (A-252) needs the server update: the server answers the manual to the app
through two new read-only calls, `GET /api/v1/help` and `GET /api/v1/help/search`. No migration,
no setting. The pictures are the site's own files under `/help/<language>/` and the videos the
ones already in `help-videos/`; nothing is copied. Until the server is updated the app's Help page
shows an error with **Try again** in place of the manual.

The import from the old CRM in the app (A-251) sends the site's own form to
`POST /api/v1/imports/soff`: no migration, no setting, no new call. Two small changes on the site
come with the update: a row an import leaves out says why in words (**Full name: Required.**),
and a preview made for one branch is cleared when the branch is changed.

Tests and the question bank in the app (A-250) use the calls the site's pages make: no
migration, no setting, no new call. One fix on the site comes with the update: **Edit** in the
list of tests under Settings → Tests now loads the test's questions before the form opens, so
saving no longer takes them away.

Integrations, AmoCRM and FaceID in the app (A-249) use the calls the site's pages make. One
fact is added to an answer the server already gives: for Telegram, whether the person owns the
server (`state.mayShare`). No migration, no setting. Until the server is updated the app leaves
the **Shared with every centre** tick out and the owner sets it on the site; nothing else waits.

The small repairs of A-248 are in the app, except three English sentences that the site shares
("1 recipient", "1 student activated", "1 membership activated"): they change on the site with
the next update. No migration, no setting, no new call.

Bot notifications and Forms in the app (A-247) use the calls the site's pages make: nothing
to update for them.

The logs, calls and payments in the app (A-246) add one read-only call,
`GET /api/v1/logs/actors` (for `logs.view`): no migration, no setting. Until the server is
updated the app's five lists work, the Action log without its **Staff** choice and Sent SMS
with only **Sent by the system** under **Sent by**.

The fix for sheets on an iPhone and iPad (A-245: a form opened from a menu) is in the app
only: nothing to update on the server; it reaches people with the next build of the app.

Staff and Roles in the app (A-244) use the calls the site's pages make: nothing to update for
them.

General settings in the app (A-243: the centre's settings, branches, payment methods, grading
systems and the automatic SMS) uses the calls the site's page makes: nothing to update for it.

Days off, Schools, SMS templates, Receipt settings and Coin settings in the app (A-242) use
calls the server already has: nothing to update for them.

The update for a student's group cards and money in the app (A-241) adds one read-only call,
`GET /api/v1/students/:id/payment-history` (for `students.view`): no migration, no setting.
Until the server is updated the app's student page shows everything except the list
**Payments in the previous system**; refunds, balance corrections, split fees and the lesson
calendar use calls the server already has.

The rest of a student's page in the app (A-240: SMS, calls, history, parents, family, app
sign-in, extra information, blacklist) uses calls the server already has: nothing to update
for it.

The app's Graduates, Staff attendance and Coins reports (A-239) use calls the server already
has: nothing to update for them.

The update for the app's Reports pages (A-238) adds one read-only call,
`GET /api/v1/reports/churn/options` (for `reports.view`): no migration, no setting. Until the
server is updated the app's Left students report shows without its course, teacher and group
filters; everything else works on the server as it is. The same update fixes the site's
**Set up reasons** dialog: switching a "Transfer" reason off or on no longer changes its kind.

The update for the app's Finance and payroll pages (A-237) adds one read-only call,
`GET /api/v1/finance/totals` (for `finance.view`): no migration, no setting. Until the server
is updated the app's Finance page shows its Advances, Marketing, Bonuses, Fines and Cash desk
cards without their sums; everything else on it works on the server as it is.

The update for the app's Debtors and Cash desk pages (A-236) changes nothing on the server:
no migration, no setting, no new address. It reaches people with the next build of the app.

The update for the app's Exams pages (A-235) changes nothing on the server: no
migration, no new environment variable, no new call. The app's exams use the
calls the site's Exams pages already make, so they work on the server as it is.

The update for the app's Teachers, Courses and Rooms pages (A-234) has no
migration, no new environment variable and no new call. One thing changes on
the site: a page opened from the phone app arrives with a half-hour cookie,
`kampus_from_app`, and the day's summary does not open over it by itself. On an
older server the app's new pages work all the same; only the summary still
opens over a page the app asked for.

The update for the app's Groups pages (A-233) has no migration and no new
environment variable. It adds two read-only calls the app asks for,
`GET /api/v1/groups/options` and `GET /api/v1/groups/timetable`; the site reads
the same data on its own pages and is unchanged. Until the server has this
update, the app's group form, the groups filters and its Timetable say "Not
found" (the rest of the app works).

The update that lets the phone app sign in (A-203, A-204) has one migration,
`20261123000000_app_sessions`. It only adds: a column `Session.app` (false for
every session that exists) and an empty table `WebHandoff`. Nothing changes for
browsers and there is no new environment variable. The app itself is not part of
the server: `mobile/` is left out of the Docker image, and the server update
does not build or publish it (see [MOBILE-APPS.md](MOBILE-APPS.md)).

The update that lets the server move to a new address (A-202) has no migration.
It adds one optional line to `.env`, `FORMER_DOMAIN`, and a block in
`docker/Caddyfile` that does nothing until that line is set. Section 13 has the
move itself.

The update that brings sign-in with a Telegram code (A-196) has one migration,
`20261116200000_sign_in_codes`. It only adds: three tables (`TelegramContact`,
`PhoneSignInCode`, `JoinRequest`), a few nullable columns, and it marks everyone
who has already signed in with Telegram as verified (`User.telegramVerifiedAt`),
so they can use their password again at once. What changes for people:

- The sign-in pages show phone and password with **Get a code in Telegram**
  under it. The first time someone asks for a code they open the bot and press
  **Share my number**; the page tells them how.
- The **Telegram only** switches are gone (their columns stay in the database,
  unused). Staff who have signed in with Telegram before can use a password
  again if they have one; everyone is offered to choose a password after their
  next Telegram sign-in.
- Staff who have never signed in with Telegram cannot use a password until they
  have come in with a code once.
- No new environment variable. `TELEGRAM_LOGIN_FAKE` must stay unset on a live
  server: it makes sign-in codes predictable and is for test servers only.

The `backup` service reads `docker/backup.sh` when it starts, so after an update
that changed the script, restart it once:
`docker compose -f docker-compose.prod.yml restart backup`. It takes a dump
straight away and reports it to the **Server status** card.

## 8. Backups and restore

Every 24 hours the `backup` service:

- writes a database dump to `/opt/kampus/backups/kampus-<date>.sql.gz`, keeping the
  last `BACKUP_KEEP_DAYS` days (default 14);
- copies new uploaded files and lesson recordings to `/opt/kampus/backups/uploads`.
  A file deleted in Kampus moves to `/opt/kampus/backups/uploads-deleted` and is
  dropped after `BACKUP_KEEP_DAYS` days. The copy pauses while less than 2 GB of
  disk would be left (`BACKUP_MIN_FREE_KB`) and says so in `docker compose logs backup`.

These copies live on the same disk as the app, so they protect against mistakes,
not against losing the server. For that, enable Hetzner's server backups or copy
the folder off now and then (`scp -r root@<ip>:/opt/kampus/backups .`).

Lesson recordings are deleted automatically after the number of days set in
Settings → Integrations → Video lessons (default 90; 0 keeps them forever).

Switching on **Make streaming copies of recordings** in the same card makes the
`worker` container convert every new recording with ffmpeg (included in its image)
into 360p and 720p streams for phones and weak connections. Converting takes about
as long as the lesson on a two-core server and roughly doubles the space a recording
takes, so leave it off until recordings are watched often.

To restore a dump into a fresh database:

```bash
docker compose -f docker-compose.prod.yml stop app worker
gunzip -c backups/kampus-<date>.sql.gz | docker compose -f docker-compose.prod.yml exec -T db psql -U kampus -d kampus
docker compose -f docker-compose.prod.yml start app worker
```

To put uploaded files back (all of them, or one folder such as `recordings`):

```bash
docker compose -f docker-compose.prod.yml cp backups/uploads/. app:/data/uploads/
docker compose -f docker-compose.prod.yml exec -u root app chown -R nextjs:nodejs /data/uploads
```

## 9. A centre's own address

Every centre signs in on the server's address (`DOMAIN`). A centre can also
have an address of its own, for example `kingston.kampus.uz` (A-114): the login
page then carries the centre's name and logo, and the links Kampus sends its
students (Telegram, the class-link SMS) use that address. Certificates for such
addresses are fetched by Caddy on the first visit, so nothing on the server
changes per centre.

1. At the domain's registrar, add an `A` record for the name that points at the
   server's IP. For subdomains of one domain, a single wildcard record
   (`*.kampus.uz → <server IP>`) covers every centre.
2. Wait until `dig +short kingston.kampus.uz` (or an online DNS checker) shows
   the server's IP.
3. As the site owner, open Settings → Organisations, edit the centre and enter
   the name in **Own address**: a bare host name, no `https://`, no path, one
   per centre.
4. Open `https://kingston.kampus.uz/` once. Caddy asks the app whether the name
   is known (`GET /api/v1/public/tls-ask?domain=…`, 200 for the main address
   and every claimed name, 403 otherwise) and fetches a Let's Encrypt
   certificate for it; the first page load takes a few seconds longer.

Clearing the field stops the name from being served; its certificate lapses by
itself. `DOMAIN` and `APP_URL` stay the main address: it keeps working for
every centre, and the payment and amoCRM callback URLs always use it.

## 10. Object storage

By default every uploaded file (photos, lesson materials, homework attachments,
recordings) lives in the `uploads` Docker volume on the server's disk, and the
`backup` service mirrors it. Recordings are the heavy part: an hour of video is
100–300 MB, so a 38 GB server fills up within months. Kampus can keep the files in
S3-compatible object storage instead: Hetzner Object Storage (about €5 per TB and
month), MinIO or AWS S3.

1. Create a bucket (Hetzner Cloud console → Object Storage → Create bucket, same
   location as the server, **private** visibility) and an access key pair.
2. Add to `.env`:

   ```
   STORAGE_DRIVER=s3
   S3_ENDPOINT=https://fsn1.your-objectstorage.com
   S3_REGION=fsn1
   S3_BUCKET=kampus-files
   S3_ACCESS_KEY=...
   S3_SECRET_KEY=...
   # S3_FORCE_PATH_STYLE=true   # MinIO and most self-hosted services
   ```

3. Copy the files that are already on the disk into the bucket (re-runnable, skips
   files that are already there, deletes nothing):

   ```bash
   docker compose -f docker-compose.prod.yml run --rm app npx tsx scripts/migrate-uploads.ts
   ```

4. Restart: `docker compose -f docker-compose.prod.yml up -d`.

Files are still served only through Kampus (`/api/v1/files/...`, signed in or by
a student link), never straight from the bucket, so the bucket stays private. The
worker uses the same settings for the nightly recording clean-up. The `backup`
service keeps mirroring the local folder only; with object storage, turn on the
bucket's own versioning or copy it with `rclone` if you want a second copy.

To go back to the disk, set `STORAGE_DRIVER=local` again; files uploaded while
the bucket was in use stay there and would have to be copied back by hand.

## 11. Copy a whole centre from SOFF CRM

For a centre that is moving over from SOFF CRM with everything it has (A-189). The
Excel import in Settings (A-143) brings staff, groups, students and payments;
this copy brings the rest as well: archived students, real join and leave dates,
balances, attendance, leads, finance, exams, parents and comments. It is run by
the person who runs the server, not from the browser.

**The input** is a folder with one export file per branch of the old system
(`soff-export/1` JSON, plain or `.gz`) and any supplement files. The files are the
old system's own read-only answers, saved while signed in there; they hold the
centre's real data, so keep them off the repository and delete them from the
server when the copy is done.

**What the run does**

- Everything is written in one transaction: it all lands or nothing does. Without
  `--write` the same run is rolled back at the end (a dry run), so the report is
  exactly what a real run would do.
- Records the centre already has are matched first: staff by phone, courses and
  rooms by name, students by phone and name, groups by the students they share
  (then by name, also a name the group carried before). Every copied record is
  remembered (`ImportRef`), so a second run adds only what is new and brings the
  rest up to date.
- Each student's balance equals the old system's: the old balance becomes an
  opening balance, Kampus starts charging from the old system's next payment day,
  and the charges Kampus made before that day are removed. Old payments are kept
  as history and change no balance.
- Nothing is sent: no SMS, no Telegram message, no coins, no notifications.
- Kampus records the old system does not know are left alone and counted under
  `kampusOnly` in the report.

**Steps**

1. Take a dump first (section 8).
2. Copy the export files to the server, for example to `/root/soff-import`.
3. Dry run:

   ```bash
   docker compose -f docker-compose.prod.yml run --rm --no-deps \
     -v /root/soff-import:/import:ro worker \
     npx tsx scripts/import-soff-export.ts --org "CENTRE NAME" --dir /import
   ```

   Read the report: `counts` (created, updated, unchanged, skipped, removed per
   kind), `studentMatches`, `groupMatches`, `newStaffRoles`, `kampusOnly`, `money` (owed and in credit per branch,
   the old system beside Kampus) and `notes`. The last lines must say
   `BALANCES MATCH THE OLD SYSTEM` and `DRY_RUN_DONE`.

4. The real run is the same line with `--write` at the end; it ends with
   `IMPORT_DONE`.
5. On the day the centre stops using the old system, take a fresh export after
   the last entry there and repeat steps 1 to 4.
6. Delete `/root/soff-import`.

The branches must exist in Kampus under the same names as in the old system; the
run stops before writing anything when one is missing. New staff accounts get the
role they had in the old system (teacher, support teacher, admin, marketer, branch
manager, cashier), never CEO, and no usable password: they sign in with a code
from Telegram and choose their own password then (A-196). Staff who are archived in the old system are created
archived.

## 12. How-to videos

The Help pages can play a short video in each topic, and the sign-in pages one
about signing in (A-199). The videos are not part of the code: they are recorded
from demo data with `npm run help:videos` (A-197) and copied to the server once,
into the folder `help-videos` beside `docker-compose.prod.yml`. The app reads
that folder (`HELP_VIDEOS_DIR`, mounted read-only into the app container) and
offers exactly the videos it finds there; without the folder, or for a language
that has no files, the manual looks as it did before.

The folder holds one folder per language with the files as the recorder names
them:

```
/opt/kampus/help-videos/en/01-sign-in.mp4 ... 26-mic-computer.mp4
/opt/kampus/help-videos/ru/01-sign-in.mp4 ...
/opt/kampus/help-videos/uz/01-sign-in.mp4 ...
```

Copy them from the computer that holds the recorded set (the voiced set is about
250 MB for the three languages), then make them readable for the app:

```bash
scp -r ~/Desktop/Projects/kampus-tutorial-videos/voiced/en \
       ~/Desktop/Projects/kampus-tutorial-videos/voiced/ru \
       ~/Desktop/Projects/kampus-tutorial-videos/voiced/uz \
       root@YOUR_SERVER:/opt/kampus/help-videos/
ssh root@YOUR_SERVER 'chmod -R a+rX /opt/kampus/help-videos && ls /opt/kampus/help-videos/*/ | grep -c mp4'
```

The last command prints how many videos are on the server (78 for a full set of
the site's videos: 26 in each language; the app's own videos, below, add 2 each).
New files show up in the app within a minute; nothing has to be restarted. To
replace a video, copy the new file over the old one. To take the videos away,
remove the files. The `.srt` files the recorder writes beside each video are not
used and may be copied or left out.

The videos are open to anyone who has the address
(`/api/v1/help-videos/<language>/<name>`), because the sign-in pages show one to
people who are not signed in. Record them from demo data only, as the recorder
does; never put a recording of a real centre's pages there.

The last three videos, `24-mic-iphone`, `25-mic-android` and `26-mic-computer`
(A-280), show where a phone, a browser and a computer keep the permission for
the microphone and the camera. Their screens are drawn by the recorder, so they
need no running Kampus and no database:

```bash
npx tsx scripts/tutorial-videos/index.ts en ru uz \
    --only=mic-iphone,mic-android,mic-computer --out=<out-folder> --voice
```

The first two are upright (1080x1920) and filmed with the headless shell, as
the app's videos below. The article they belong to is also open to anyone at
`/microphone`.

The phone and tablet app has its own two videos, recorded in the app itself
(A-229): `<language>/app/01-sign-in.mp4` for staff and
`<language>/app/02-student.mp4` for students and parents, beside the site's
videos of that language and served from the same address under the names
`app-sign-in` and `app-student`. The app does not show the site's videos, which
say there is nothing to install. A language whose file is missing simply shows
no video row on the app's sign-in screen.

They are recorded with the same recorder as the site's videos, from the app's
browser build:

```bash
cd mobile && npm ci && npm run export:web && cd ..
npx prisma generate && npm run build
scripts/tutorial-videos/record-all.sh <out-folder> --app --voice
```

The phone's page is narrower than a Chromium window may be on a Mac, so the
recorder films it with Playwright's headless shell (it comes with
`npx playwright install chromium`). If `PLAYWRIGHT_CHROMIUM_PATH` is set, point
it at the headless shell there, not at the full browser.

That writes `<out-folder>/<language>/app/01-sign-in.mp4` and
`app/02-student.mp4` (1080x1920, upright). Copy each language's `app` folder
into `help-videos/<language>/` on the server; nothing has to be restarted, the
app finds a new file within a few minutes.

The first time, the folder has to exist before the app starts with this
version, or Docker creates it empty by itself (owned by root, which is fine).
The folder is ignored by git and left out of the Docker build.

## 13. Move the server to a new address

The server can change its main address, for example from the sslip.io name to a
domain of its own (A-202), without breaking what people already have: pages
opened under the old name lead to the same page under the new one, and `/api`
keeps answering under the old name, so webhooks registered there still arrive.

1. At the registrar of the new domain, add an `A` record for the name that
   points at the server's IP. With Cloudflare, set the record to **DNS only**
   (grey cloud): Caddy fetches the certificate itself and the video relay needs
   a direct line to the server. A second record for `www` is optional.
2. Wait until `dig +short <new name>` shows the server's IP. Caddy cannot fetch
   a certificate before that.
3. In `/opt/kampus/.env` set the new address and name the old one:

   ```bash
   DOMAIN=kampus.example
   APP_URL=https://kampus.example
   FORMER_DOMAIN=203-0-113-10.sslip.io, www.kampus.example
   ```

   `FORMER_DOMAIN` takes one name, or several separated by a comma and a space.
   Every name in it must point at this server, because Caddy fetches a
   certificate for each. A `www` name belongs here too, so it leads to the
   address without `www`.

4. Check the configuration, then restart with it (no rebuild is needed when only
   `.env` changed):

   ```bash
   cd /opt/kampus
   C='docker compose -f docker-compose.prod.yml'
   $C run --rm --no-deps caddy caddy validate --config /etc/caddy/Caddyfile
   $C up -d
   curl -s -o /dev/null -w '%{http_code}\n' https://kampus.example/api/v1/health          # 200
   curl -s -o /dev/null -w '%{http_code}\n' https://203-0-113-10.sslip.io/api/v1/health   # 200
   curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://203-0-113-10.sslip.io/en/login
   # 302 https://kampus.example/en/login
   ```

   The first request to the new name takes a few seconds while the certificate
   is fetched.

What changes for people:

- Everyone signs in once more, on the new address: a browser keeps the sign-in
  per address. Phone and password work as before.
- Links Kampus sends from now on (Telegram, lesson links, receipts) carry the
  new address. Links sent earlier still open, through the old name.
- Someone who added Kampus to their phone's home screen, or allowed
  notifications in the browser, does that again on the new address.
- A centre's own address (section 9) is not touched.

Then, without hurry, because the old name keeps working:

- **The older sign-in on Telegram's own page** (section 6) stops working on the
  new address until BotFather knows it: add the Redirect URI
  `https://<new name>/api/v1/student-auth/telegram/callback` and
  `https://<new name>/` as Trusted Origin. Sign-in with a code from the bot is
  not affected.
- **Telegram webhook:** the bot still calls the old name, which answers. Point
  it at `https://<new name>/api/v1/webhooks/telegram` with the same secret when
  convenient.
- **Payme, Click, telephony, FaceID:** give the new address wherever a callback
  URL was entered in their cabinets.

Keep `FORMER_DOMAIN` for as long as old links may be around. Removing the line
(and running `up -d`) stops the old name from being served.

## 14. Updates for installed apps

A small fix in the phone app can reach the apps people already have, without a new build in the
App Store or Google Play (A-283). An update is the app's JavaScript and pictures, built again on
the Mac from a commit of `main` and copied into the folder `app-updates` beside
`docker-compose.prod.yml`. Every start of the app asks the server
(`GET /api/v1/app-updates/manifest`); a phone that is offered an update downloads it behind the
scenes and runs it from its next start, or when the person comes back to the app after ten
minutes away and is not in a lesson. Nobody but Kampus's own server takes part.

**What an update can change.** Screens, words, the logic of the app, pictures. **What it
cannot:** anything native. A new library with native code, a permission, the icon, a change in
`mobile/app.config.ts` or in `mobile/plugins` or `mobile/modules` gives the build another
**runtime version**, and those changes need a store build as before. A phone whose build has
another runtime version than the update is told there is nothing new and keeps working.

**Know the builds' runtime versions.** Each store build carries one, a 40-character name worked
out from its native code:

- Android: the **Google Play bundle** run prints it in the step **The bundle's runtime version**
  and on the run's summary page.
- iPhone and iPad: after archiving,
  `cat ~/Desktop/kampus-ios/Kampus-buildN.xcarchive/Products/Applications/Kampus.app/EXUpdates.bundle/fingerprint`.

Settings → Organisations, **App updates**, lists the builds that asked in the last seven days by
the first eight characters of the same name.

The first builds that take updates, both made from `main` a74dcc9 on 8 December 2026:

| Build                                    | Runtime version                            |
| ---------------------------------------- | ------------------------------------------ |
| iPhone and iPad 1.0.0 (8)                | `7f54f596b1d98ae7dc5750b1068e6067734b5aa4` |
| Android bundle `kampus-play-37` (run 37) | `bf1cc19774a82f5d9f1decea845f150f50528801` |

An update made with `make-update.mjs` from a commit with the same native code works out the same
two names by itself; the table is for checking.

**Make an update** on the Mac, in a clean checkout of the commit to send, with no
`EXPO_PUBLIC_API_URL` set:

```bash
cd ~/Desktop/Projects/kampus-crm && git checkout main && git pull
cd mobile && npm ci
node scripts/make-update.mjs --message "The gradebook's header no longer overlaps" \
  --for-ios <the iPhone build's runtime version> --for-android <the Android build's>
```

The script stops when the checkout has uncommitted changes, and when the code would give another
runtime version than the ones named (then the change needs a store build). It writes one folder,
`~/Desktop/kampus-updates/<update id>/`, of about 25 MB, and prints its name.

**Send it** (the folder's name in place of `<update id>` in the first line):

```bash
U=<update id>
tar -C ~/Desktop/kampus-updates -cf - $U | ssh -i ~/.ssh/kampus_hetzner root@YOUR_SERVER \
  "set -e; cd /opt/kampus/app-updates; mkdir -p .in; tar -xf - --no-same-owner -C .in; chmod -R a+rX .in/$U; mv .in/$U .; ls"
```

The update is unpacked beside the others and moved into place when it is whole. Nothing is
restarted: the server looks into the folder twice a minute, and passes over a folder whose
`update.json` is not readable, names another update, or lists a file that is not there. The newest update
made for a build is the one its phones get. **App updates** on Settings → Organisations then
shows the update and, as phones start, how many starts ran it.

**Take an update back.** Two ways:

- Delete its folder on the server (`rm -r /opt/kampus/app-updates/<update id>`). Phones that have
  not taken it yet never will; phones that have keep running it until something newer comes.
- Send a roll-back: `node scripts/make-update.mjs --roll-back --message "Back to the store build"`
  and copy its folder the same way. It carries no code; phones that run an update return to the
  code their store build came with at their next start. A newer update made later is offered
  again.

A phone on which an update fails at its very start goes back to the code it had by itself; that
part is the library's (`expo-updates`).

**Keep the folder small.** Updates older than the newest one for each build are never offered
and may be deleted. A new store build with other native code has another runtime version: the
old updates stay for the people who have not updated the app yet.

**What is counted.** One number per day, platform, runtime version and update: how often apps
asked. No person, no device and no address is kept with it; counts go after 30 days.

**Not signed.** An update is trusted because it comes from `kampus.center` over https, like the
site itself. Signing updates with a key of your own (so that even the server could not hand out
other code) is possible later; the key would be kai's to create, and turning it on needs a store
build.

**Try one before it goes to anyone.** Build a test app that asks a server on the desk
(`EXPO_PUBLIC_API_URL=http://<mac>:3000 KAMPUS_UPDATES_URL=http://<mac>:3000/api/v1/app-updates/manifest`
at build time, a **release** build: a development build never asks), make the update with the
same two settings and `--test-server --out <folder>`, and start the site with
`APP_UPDATES_DIR=<folder>`.

## Troubleshooting

- **The update stops in the build with "JavaScript heap out of memory"** (after "Running
  TypeScript"): the server's copy of the code is older than 8 December 2026. Since then the
  image is built without the type check (A-284), which CI has already done for every commit on
  `main`. `git pull` and run the update again; the site kept running the version it had, because
  a build that fails restarts nothing.
- **No certificate / browser warning:** the DNS record does not point at the
  server yet, or port 80/443 is blocked by the firewall. `docker compose -f docker-compose.prod.yml logs caddy`.
- **Login works, then logs out at once:** `APP_URL` does not match the address in
  the browser, or you use plain http without `COOKIE_SECURE=false`.
- **Nobody can get a sign-in code** (the bot's token was revoked, the webhook is
  not set, Telegram is unreachable): people who already have a password and have
  signed in with Telegram before still come in with it. For everyone else add
  `STAFF_PASSWORD_LOGIN=on` to `/opt/kampus/.env` and run
  `docker compose -f docker-compose.prod.yml up -d app`: a staff password is then
  accepted even from someone who has never signed in with Telegram. Fix the bot
  (section 6), then remove the line and run the same command. The rule is also
  off by itself wherever the centre's bot has no token.
- **The code never arrives for one person:** they have not shared their number
  with the bot, shared a different number than the one they typed, or blocked
  the bot. Have them open the bot, press **Start** and **Share my number**; the
  code of the sign-in they started comes at once.
- **`migrate` failed:** `docker compose -f docker-compose.prod.yml logs migrate`;
  fix `.env` and run `up -d --build` again. Bootstrap errors name the missing variable.
- **Disk full:** `docker system df`, then `docker image prune -af`; the dumps in
  `./backups` can be deleted once copied elsewhere.
