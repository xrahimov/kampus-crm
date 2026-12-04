/**
 * The videos about microphone and camera (A-280): where a phone, a browser and
 * a computer keep the permission a lesson needs. None of that is a page of
 * Kampus, and no camera can film a phone's Settings in three languages from
 * here, so the screens are drawn, like the home screen of the app's videos:
 * the path and the words are the device's, the look is a sketch of it. The
 * words on the screens are in `words/<locale>.ts` under `screens`; what Kampus
 * itself says comes from `messages/`, so it is said the way the app says it.
 *
 * Each video is one document with all its screens in it; pressing a thing
 * marked `data-go` shows the next screen, as the device would. Nothing here
 * needs a server: `index.ts` records these without one.
 */
import type { Scene, Shoot } from "./shoot";
import { WORDS, type ScreenWords } from "./words";

const esc = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
  );

const PATHS = {
  mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  micOff:
    '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16"/>',
  cam: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5z"/><path d="M15 10.5l6-3.5v10l-6-3.5"/>',
  camOff:
    '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5z"/><path d="M15 10.5l6-3.5v10l-6-3.5M3 3l18 18"/>',
  next: '<path d="M9 6l6 6-6 6"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  tune: '<path d="M4 8h8M18 8h2M4 16h2M12 16h8"/><circle cx="15" cy="8" r="2.4"/><circle cx="9" cy="16" r="2.4"/>',
  reload: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
  phone:
    '<path d="M6 3h3l1.5 4.5L8.5 9a11 11 0 0 0 6.5 6.5l1.5-2L21 15v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  hand: '<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4.3-2.4L4 14a1.5 1.5 0 0 1 2.5-1.6z"/>',
  hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r=".6"/>',
  bluetooth: '<path d="M7 7l10 10-5 4V3l5 4L7 17"/>',
  torch: '<path d="M8 3h8v4l-2 3v10a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 7zM8 7h8"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  sound: '<path d="M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  screen: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6M12 17v4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
} as const;

const svg = (name: keyof typeof PATHS, size = 22) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`;

/** The app's own mark, as on the drawn home screen of the app's videos. */
const KAMPUS = (size: number) =>
  `<span class="kampus-icon" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.24)}px">
    <svg viewBox="0 0 32 32" width="${Math.round(size * 0.74)}" height="${Math.round(size * 0.74)}">
      <path d="M16 5.5 18.9 12l6.6-2.5L23 16l2.5 6.5L18.9 20 16 26.5 13.1 20l-6.6 2.5L9 16 6.5 9.5l6.6 2.5z" fill="#1B2452"/>
      <circle cx="16" cy="16" r="3" fill="#35c2b6"/></svg></span>`;

/** Shows one screen of the document, and lets a press lead on as the device would. */
const SCRIPT = `<script>
  function show(name) {
    for (const one of document.querySelectorAll(".screen")) one.classList.toggle("on", one.dataset.screen === name);
  }
  document.addEventListener("click", (event) => {
    const hit = event.target.closest("[data-toggle],[data-pick],[data-go],[data-media]");
    if (!hit) return;
    if (hit.hasAttribute("data-toggle")) hit.classList.toggle("on");
    if (hit.hasAttribute("data-pick"))
      for (const other of hit.parentElement.querySelectorAll("[data-pick]")) other.classList.toggle("on", other === hit);
    if (hit.dataset.media) document.body.dataset.media = hit.dataset.media;
    if (hit.dataset.go) setTimeout(() => show(hit.dataset.go), 240);
  });
</script>`;

/** What every drawn screen shares. */
const BASE = `
  html, body { margin: 0; height: 100%; }
  body { font: 16px/1.3 system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif; overflow: hidden;
    color: #14161f; -webkit-font-smoothing: antialiased; }
  button { font: inherit; color: inherit; border: 0; background: none; padding: 0; text-align: inherit; cursor: pointer; }
  .screen { position: absolute; inset: 0; display: none; }
  .screen.on { display: flex; flex-direction: column; }
  /* A screen that is not shown stays away whatever its own layout says. */
  .screen:not(.on) { display: none !important; }
  .kampus-icon { display: inline-grid; place-items: center; background: #35c2b6; flex: none; }
  .switch { position: relative; flex: none; width: 50px; height: 30px; border-radius: 15px; background: #d9d9de; transition: background .2s; }
  .switch::after { content: ""; position: absolute; left: 2px; top: 2px; width: 26px; height: 26px; border-radius: 50%;
    background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / .3); transition: transform .2s; }
  .switch.on { background: #34c759; }
  .switch.on::after { transform: translateX(20px); }
`;

/* ----- the Kampus app's check screen, drawn ------------------------------------------------ */

const LOBBY_CSS = `
  .lobby { background: #0e1433; color: #fff; align-items: center; padding: 0 22px 20px; box-sizing: border-box; }
  .status { height: 34px; flex: none; align-self: stretch; display: flex; align-items: center; justify-content: space-between;
    padding: 0 6px; font-size: 14px; font-weight: 600; }
  .status .battery { width: 24px; height: 11px; border-radius: 3.5px; border: 1.5px solid currentColor; opacity: .75; position: relative; }
  .status .battery::after { content: ""; position: absolute; inset: 1.5px 5px 1.5px 1.5px; border-radius: 1.5px; background: currentColor; }
  .tile { position: relative; width: 190px; height: 190px; margin-top: 6px; border-radius: 22px; overflow: hidden; flex: none;
    background: #1b2452; display: grid; place-items: center; }
  .tile .avatar { width: 84px; height: 84px; border-radius: 50%; background: #35c2b6; color: #0e1433; font-size: 30px; font-weight: 700;
    display: grid; place-items: center; }
  .tile .person { position: absolute; inset: 0; background: linear-gradient(170deg, #4c5fb0, #24306b 70%); }
  .tile .person::before { content: ""; position: absolute; left: 50%; top: 32px; width: 66px; height: 66px; margin-left: -33px;
    border-radius: 50%; background: #f1c9a5; }
  .tile .person::after { content: ""; position: absolute; left: 50%; top: 108px; width: 150px; height: 130px; margin-left: -75px;
    border-radius: 75px 75px 0 0; background: #35c2b6; }
  .toggles { display: flex; gap: 14px; margin-top: 12px; }
  .round { width: 50px; height: 50px; border-radius: 50%; display: grid; place-items: center; background: rgb(255 255 255 / .14); }
  .round.off { background: #e5484d; }
  .lobby h2 { margin: 12px 0 0; font-size: 19px; font-weight: 700; text-align: center; }
  .lobby .who { margin: 2px 0 0; font-size: 14px; color: #aab3dc; }
  .note { margin-top: 10px; padding: 11px 13px 12px; border-radius: 14px; background: rgb(255 255 255 / .09); font-size: 13px; line-height: 1.34; }
  .note .acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; }
  .pill { padding: 7px 13px; border-radius: 999px; border: 1.5px solid rgb(255 255 255 / .34); font-size: 13px; font-weight: 600; }
  .join { margin-top: auto; align-self: stretch; height: 48px; border-radius: 24px; background: #35c2b6; color: #0e1433;
    font-weight: 700; display: grid; place-items: center; }
  .veil { position: absolute; inset: 0; background: rgb(0 0 0 / .42); }
  .callbar { position: absolute; left: 50%; top: 2px; transform: translateX(-50%); display: flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 999px; background: #30b653; color: #fff; font-size: 13px; font-weight: 600;
    box-shadow: 0 6px 18px rgb(0 0 0 / .35); white-space: nowrap; }
`;

type Lobby = "blocked" | "ok" | "waiting" | "taken";

/** The app's check screen before a lesson; `over` is drawn on top of it (the device's question, a call). */
function lobby(s: Shoot, state: Lobby, how: "allowIphone" | "allowAndroid", over = ""): string {
  const seen = state === "ok" || state === "taken";
  const heard = state === "ok";
  const note =
    state === "blocked"
      ? `<div class="note" data-testid="note">${esc(
          s.label("mobile.room.bothBlocked", { how: s.label(`mobile.room.${how}`) }),
        )}
        <div class="acts">
          <button class="pill" data-testid="open-settings" data-go="app">${esc(s.label("mobile.room.openSettings"))}</button>
          <span class="pill">${esc(s.label("video.lobby.howToAllow"))}</span>
        </div></div>`
      : "";
  return `
    <div class="status"><span>9:41</span><span class="battery"></span></div>
    <div class="tile">${seen ? '<div class="person"></div>' : '<div class="avatar">DK</div>'}</div>
    <div class="toggles">
      <span class="round ${heard ? "" : "off"}" data-testid="mic">${svg(heard ? "mic" : "micOff", 24)}</span>
      <span class="round ${seen ? "" : "off"}">${svg(seen ? "cam" : "camOff", 24)}</span>
    </div>
    <h2>${esc(s.label("video.lobby.check"))}</h2>
    <p class="who">Dilnoza Karimova</p>
    ${note}
    <div class="join" data-testid="join">${esc(s.label("video.lobby.join"))}</div>
    ${over}`;
}

/* ----- an iPhone's Settings, drawn ---------------------------------------------------------- */

const IOS_CSS = `
  .ios { background: #f2f2f7; }
  .ios .status { height: 34px; flex: none; display: flex; align-items: center; justify-content: space-between; padding: 0 28px;
    font-size: 14px; font-weight: 600; }
  .ios .battery { width: 24px; height: 11px; border-radius: 3.5px; border: 1.5px solid currentColor; opacity: .75; position: relative; }
  .ios .battery::after { content: ""; position: absolute; inset: 1.5px 5px 1.5px 1.5px; border-radius: 1.5px; background: currentColor; }
  .ios .up { display: flex; align-items: center; gap: 2px; height: 34px; padding: 0 10px; color: #0a7aff; font-size: 16px; }
  .ios h1 { margin: 2px 20px 14px; font-size: 30px; font-weight: 700; letter-spacing: -.01em; }
  .ios .head { display: flex; align-items: center; gap: 12px; margin: 0 20px 16px; font-size: 24px; font-weight: 700; }
  .ios .find { display: flex; align-items: center; gap: 8px; margin: 0 16px 16px; height: 36px; padding: 0 10px; border-radius: 10px;
    background: #e3e3e8; color: #8a8a8e; }
  .ios .about { margin: 0 32px 7px; font-size: 13px; color: #6d6d72; }
  .ios .group { margin: 0 16px 20px; border-radius: 12px; background: #fff; }
  .ios .row { display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 14px; width: 100%; box-sizing: border-box; }
  .ios .row + .row { box-shadow: inset 0 1px 0 #e6e6ea; }
  .ios .mark { width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; color: #fff; flex: none; }
  .ios .name { flex: 1; }
  .ios .value { color: #8a8a8e; }
  .ios .go { color: #c4c4c7; display: grid; }
  .ios .ghost { height: 10px; border-radius: 5px; background: #e3e3e8; flex: 1; max-width: 150px; }
  .ios .ghost-mark { width: 30px; height: 30px; border-radius: 7px; background: #dcdce2; flex: none; }
  .ask { position: absolute; left: 50%; top: 50%; width: 274px; transform: translate(-50%, -50%); border-radius: 14px;
    background: rgb(246 246 248 / .97); color: #14161f; text-align: center; overflow: hidden; }
  .ask b { display: block; padding: 18px 16px 4px; font-size: 17px; line-height: 1.25; }
  .ask p { margin: 0; padding: 0 16px 16px; font-size: 13px; line-height: 1.3; }
  .ask .answers { display: flex; border-top: 1px solid #d0d0d5; }
  .ask .answers button { flex: 1; height: 44px; text-align: center; color: #0a7aff; font-size: 17px; }
  .ask .answers button + button { border-left: 1px solid #d0d0d5; font-weight: 600; }
`;

function iosRow(mark: string, color: string, name: string, tail: string, attrs = ""): string {
  return `<div class="row" ${attrs}><span class="mark" style="background:${color}">${mark}</span><span class="name">${esc(name)}</span>${tail}</div>`;
}
const iosSwitch = (id: string) =>
  `<button class="switch" data-toggle data-testid="${id}"></button>`;
const iosGo = `<span class="go">${svg("next", 18)}</span>`;
const iosStatus = `<div class="status"><span>9:41</span><span class="battery"></span></div>`;
const iosGhost = `<div class="row"><span class="ghost-mark"></span><span class="ghost"></span></div>`;

function iphoneDocument(s: Shoot, w: ScreenWords): string {
  const question = `<div class="veil"></div>
    <div class="ask" data-testid="question">
      <b>${esc(w.iosAskMic)}</b>
      <p>${esc(s.label("mobile.permissions.microphone"))}</p>
      <div class="answers"><button>${esc(w.iosDeny)}</button><button data-testid="allow" data-go="ok">${esc(w.iosAllow)}</button></div>
    </div>`;
  const call = `<div class="callbar" data-testid="call">${svg("phone", 18)}<span>${esc(w.call)}</span><span>0:12</span></div>`;
  return `<!doctype html><meta charset="utf-8"><style>${BASE}${LOBBY_CSS}${IOS_CSS}</style>
    <section class="screen lobby on" data-screen="ask">${lobby(s, "waiting", "allowIphone", question)}</section>
    <section class="screen lobby" data-screen="ok">${lobby(s, "ok", "allowIphone")}</section>
    <section class="screen lobby" data-screen="blocked">${lobby(s, "blocked", "allowIphone")}</section>
    <section class="screen lobby" data-screen="call">${lobby(s, "taken", "allowIphone", call)}</section>

    <section class="screen ios" data-screen="app">
      ${iosStatus}
      <div class="up">${svg("back", 22)}<span>${esc(w.apps)}</span></div>
      <div class="head">${KAMPUS(44)}<span>Kampus</span></div>
      <div class="about">${esc(w.iosAccess)}</div>
      <div class="group" data-testid="access">
        ${iosRow(svg("mic", 19), "#ff9f0a", w.microphone, iosSwitch("switch-mic"))}
        ${iosRow(svg("cam", 19), "#34c759", w.camera, iosSwitch("switch-cam"))}
        ${iosRow(svg("bell", 19), "#ff3b30", w.notifications, iosGo)}
      </div>
    </section>

    <section class="screen ios" data-screen="root">
      ${iosStatus}
      <h1>${esc(w.settings)}</h1>
      <div class="find">${svg("search", 18)}<span>${esc(w.search)}</span></div>
      <div class="group">
        ${iosRow(svg("gear", 19), "#8e8e93", w.general, iosGo)}
        ${iosRow(svg("hourglass", 19), "#5856d6", w.screenTime, iosGo)}
        ${iosRow(svg("hand", 19), "#0a7aff", w.privacy, iosGo)}
      </div>
      <div class="group">
        ${iosRow(svg("grid", 19), "#5e5ce6", w.apps, iosGo, 'data-testid="apps" data-go="apps"')}
      </div>
    </section>

    <section class="screen ios" data-screen="apps">
      ${iosStatus}
      <div class="up">${svg("back", 22)}<span>${esc(w.settings)}</span></div>
      <h1>${esc(w.apps)}</h1>
      <div class="group">
        ${iosGhost}${iosGhost}
        <div class="row" data-testid="kampus" data-go="app">${KAMPUS(30)}<span class="name">Kampus</span>${iosGo}</div>
        ${iosGhost}${iosGhost}
      </div>
    </section>

    <section class="screen ios" data-screen="safari">
      ${iosStatus}
      <div class="up">${svg("back", 22)}<span>${esc(w.apps)}</span></div>
      <h1>Safari</h1>
      <div class="group">${iosGhost}${iosGhost}</div>
      <div class="about">${esc(w.websites)}</div>
      <div class="group" data-testid="websites">
        ${iosRow(svg("cam", 19), "#34c759", w.camera, `<span class="value">${esc(w.ask)}</span>${iosGo}`)}
        ${iosRow(svg("mic", 19), "#ff9f0a", w.microphone, `<span class="value">${esc(w.ask)}</span>${iosGo}`)}
      </div>
    </section>
    ${SCRIPT}`;
}

const show = (s: Shoot, name: string) =>
  s.film.offCamera(async () => {
    await s.page.evaluate((to) => (window as unknown as { show(to: string): void }).show(to), name);
    await s.page.waitForTimeout(150);
  });

const micIphone: Scene = {
  id: "mic-iphone",
  upright: true,
  drawn: true,
  async run(s) {
    const { film, page } = s;
    const w = WORDS[s.locale].screens;
    // Every screen is in the document at once: only the one shown is pressed.
    const at = (id: string) => page.locator(".screen.on").getByTestId(id);
    await film.offCamera(() => page.setContent(iphoneDocument(s, w)));
    await s.say("ask", async () => {
      await film.show(at("question"), 2.2, at("allow"));
      return async () => {
        await film.click(at("allow"));
        await film.wait(0.9);
      };
    });
    await show(s, "blocked");
    await s.say("blocked", async () => {
      await film.show(at("note"), 2.4, at("open-settings"));
      return async () => {
        await film.click(at("open-settings"));
      };
    });
    await s.say("switches", async () => {
      await film.show(at("access"), 1.4, at("switch-mic"));
      await film.click(at("switch-mic"));
      await film.click(at("switch-cam"));
    });
    await show(s, "root");
    await s.say("path", async () => {
      await film.show(at("apps"), 1.4);
      await film.click(at("apps"));
      await film.wait(0.5);
      await film.click(at("kampus"));
    });
    await show(s, "ok");
    await s.say("back", async () => {
      await film.show(at("mic"), 1.6);
      await film.show(at("join"), 1.6);
    });
    await show(s, "safari");
    await s.say("safari", async () => {
      await film.show(at("websites"), 3);
    });
    await show(s, "call");
    await s.say("call", async () => {
      await film.show(at("call"), 2, at("mic"));
    });
  },
};

/* ----- an Android phone's settings, drawn --------------------------------------------------- */

const DROID_CSS = `
  .droid { background: #f6f4f9; }
  .droid .status { height: 30px; flex: none; display: flex; align-items: center; justify-content: space-between; padding: 0 20px;
    font-size: 13px; font-weight: 600; }
  .droid .battery { width: 11px; height: 18px; border-radius: 3px; background: currentColor; opacity: .7; }
  .droid .top { display: flex; align-items: center; height: 48px; padding: 0 14px; }
  .droid h1 { margin: 10px 24px 18px; font-size: 28px; font-weight: 400; }
  .droid .who { display: grid; justify-items: center; gap: 8px; margin: 4px 0 14px; font-size: 22px; }
  .droid .acts { display: flex; justify-content: center; gap: 10px; margin-bottom: 16px; }
  .droid .acts span { padding: 9px 14px; border-radius: 20px; background: #e6e0f0; font-size: 13px; font-weight: 600; color: #3b3355; }
  .droid .row { display: flex; align-items: center; gap: 18px; width: 100%; min-height: 62px; padding: 0 24px; box-sizing: border-box; }
  .droid .row small { display: block; font-size: 13px; color: #5d5a66; }
  .droid .row .ic { color: #4a4755; display: grid; flex: none; }
  .droid .part { margin: 12px 24px 4px; font-size: 14px; font-weight: 600; color: #5b47a8; }
  .droid .none { margin: 2px 24px 8px; font-size: 14px; color: #5d5a66; }
  .droid .pick { display: flex; align-items: center; gap: 18px; width: 100%; min-height: 58px; padding: 0 24px; box-sizing: border-box; }
  .droid .pick::before { content: ""; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #5d5a66; flex: none; box-sizing: border-box; }
  .droid .pick.on::before { border: 6px solid #5b47a8; }
  .sheet { position: absolute; left: 20px; right: 20px; top: 50%; transform: translateY(-50%); padding: 22px 20px 18px; border-radius: 28px;
    background: #f3eef8; color: #1d1b22; text-align: center; }
  .sheet .ic { color: #5b47a8; display: grid; justify-content: center; margin-bottom: 10px; }
  .sheet b { display: block; font-size: 19px; font-weight: 500; line-height: 1.3; margin-bottom: 16px; }
  .sheet button { display: grid; place-items: center; width: 100%; height: 50px; margin-top: 3px; background: #e3daf5; font-size: 15px;
    font-weight: 600; color: #2c2545; border-radius: 6px; }
  .sheet button:first-of-type { border-radius: 18px 18px 6px 6px; }
  .sheet button:last-of-type { border-radius: 6px 6px 18px 18px; }
  .shade { background: #17171c; color: #e7e2ea; padding: 0 16px; box-sizing: border-box; }
  .shade .clock { margin: 26px 8px 18px; font-size: 34px; font-weight: 300; }
  .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .qs { display: flex; align-items: center; gap: 10px; height: 68px; padding: 0 16px; border-radius: 34px; background: #36363d;
    font-size: 14px; font-weight: 600; line-height: 1.2; box-sizing: border-box; transition: background .2s, color .2s; }
  .qs.on { background: #a8c7fa; color: #062e6f; }
  .chrome { background: #fff; }
  .chrome .bar { display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 12px; background: #f1f3f6; }
  .chrome .address { flex: 1; display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 6px; border-radius: 19px;
    background: #fff; font-size: 15px; }
  .chrome .site { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #e4e8ee; color: #3c4250; }
  .chrome .body { flex: 1; background: #f4f5fa; display: grid; place-items: center; }
  .chrome .card { width: 300px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 2px 10px rgb(27 36 82 / .1); }
  .chrome .card .dark { height: 150px; border-radius: 12px; background: #1b2452; display: grid; place-items: center; }
  .chrome .card .dark span { width: 60px; height: 60px; border-radius: 50%; background: #35c2b6; color: #0e1433; font-weight: 700; font-size: 22px;
    display: grid; place-items: center; }
  .chrome .card p { margin: 12px 0 0; font-size: 13px; color: #4a4f63; line-height: 1.35; }
  .drop { position: absolute; left: 0; right: 0; top: 82px; padding: 8px 0 12px; background: #fff; border-radius: 0 0 22px 22px;
    box-shadow: 0 14px 30px rgb(0 0 0 / .22); }
  .drop .site-name { padding: 8px 20px 10px; font-size: 17px; font-weight: 600; }
  .drop .line { display: flex; align-items: center; gap: 16px; min-height: 54px; padding: 0 20px; }
  .drop .line .ic { color: #4a4755; display: grid; }
  .drop .line span.name { flex: 1; }
  .drop .part { margin: 8px 20px 2px; font-size: 13px; font-weight: 600; color: #5b47a8; }
  .drop .switch.on, .droid .switch.on { background: #5b47a8; }
`;

const droidStatus = `<div class="status"><span>9:41</span><span class="battery"></span></div>`;
const droidRow = (icon: keyof typeof PATHS, name: string, sub: string, attrs = "") =>
  `<div class="row" ${attrs}><span class="ic">${svg(icon, 24)}</span><span>${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ""}</span></div>`;

function androidDocument(s: Shoot, w: ScreenWords): string {
  const question = `<div class="veil"></div>
    <div class="sheet" data-testid="question">
      <span class="ic">${svg("mic", 30)}</span>
      <b>${esc(w.andAskMic)}</b>
      <button data-testid="while" data-go="ok">${esc(w.andWhile)}</button>
      <button>${esc(w.andOnce)}</button>
      <button>${esc(w.andDeny)}</button>
    </div>`;
  const bar = `<div class="status"><span>9:41</span><span class="battery" style="width:11px;height:18px;border-radius:3px;background:currentColor;opacity:.7"></span></div>
    <div class="bar"><div class="address"><button class="site" data-testid="site" data-go="chrome-open">${svg("tune", 18)}</button><span>kampus.center</span></div></div>
    <div class="body"><div class="card"><div class="dark"><span>DK</span></div><p>${esc(s.label("video.lobby.denied"))}</p></div></div>`;
  return `<!doctype html><meta charset="utf-8"><style>${BASE}${LOBBY_CSS}${DROID_CSS}</style>
    <section class="screen lobby on" data-screen="ask">${lobby(s, "waiting", "allowAndroid", question)}</section>
    <section class="screen lobby" data-screen="ok">${lobby(s, "ok", "allowAndroid")}</section>
    <section class="screen lobby" data-screen="blocked">${lobby(s, "blocked", "allowAndroid").replace('data-go="app"', 'data-go="info"')}</section>

    <section class="screen droid" data-screen="info">
      ${droidStatus}
      <div class="top">${svg("back", 24)}</div>
      <div class="who">${KAMPUS(56)}<span>Kampus</span></div>
      <div class="acts"><span>${esc(w.open)}</span><span>${esc(w.uninstall)}</span><span>${esc(w.forceStop)}</span></div>
      ${droidRow("bell", w.notifications, "")}
      ${droidRow("lock", w.permissions, w.noneAllowed, 'data-testid="permissions" data-go="perms"')}
      ${droidRow("box", w.storage, "")}
    </section>

    <section class="screen droid" data-screen="perms">
      ${droidStatus}
      <div class="top">${svg("back", 24)}</div>
      <h1>${esc(w.permissions)}</h1>
      <div class="part">${esc(w.allowed)}</div>
      <div class="none">${esc(w.noneAllowed)}</div>
      <div class="part">${esc(w.notAllowed)}</div>
      ${droidRow("cam", w.camera, "")}
      ${droidRow("mic", w.microphone, "", 'data-testid="microphone" data-go="mic"')}
      ${droidRow("bell", w.notifications, "")}
    </section>

    <section class="screen droid" data-screen="mic">
      ${droidStatus}
      <div class="top">${svg("back", 24)}</div>
      <h1>${esc(w.micPermission)}</h1>
      <div class="who" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:12px;margin:0 24px 14px;font-size:17px">${KAMPUS(34)}<span>Kampus</span></div>
      <div data-testid="choices">
        <button class="pick" data-pick data-testid="allow-while">${esc(w.andAllowWhile)}</button>
        <button class="pick" data-pick>${esc(w.andAskEvery)}</button>
        <button class="pick on" data-pick>${esc(w.andDeny)}</button>
      </div>
    </section>

    <section class="screen shade" data-screen="panel">
      <div class="clock">9:41</div>
      <div class="tiles">
        <span class="qs on">${svg("wifi", 22)}<span>${esc(w.internet)}</span></span>
        <span class="qs">${svg("bluetooth", 22)}<span>Bluetooth</span></span>
        <span class="qs">${svg("torch", 22)}<span>${esc(w.flashlight)}</span></span>
        <button class="qs" data-toggle data-testid="mic-access">${svg("mic", 22)}<span>${esc(w.micAccess)}</span></button>
        <button class="qs on" data-testid="camera-access">${svg("cam", 22)}<span>${esc(w.cameraAccess)}</span></button>
        <span class="qs on">${svg("sound", 22)}<span>100%</span></span>
      </div>
    </section>

    <section class="screen chrome" data-screen="chrome">${bar}</section>
    <section class="screen chrome" data-screen="chrome-open">${bar}
      <div class="veil" style="top:82px"></div>
      <div class="drop" data-testid="drop">
        <div class="site-name">kampus.center</div>
        <div class="line"><span class="ic">${svg("lock", 22)}</span><span class="name">${esc(w.secure)}</span></div>
        <div class="part">${esc(w.permissions)}</div>
        <div class="line"><span class="ic">${svg("mic", 22)}</span><span class="name">${esc(w.microphone)}</span><button class="switch" data-toggle data-testid="site-mic"></button></div>
        <div class="line"><span class="ic">${svg("cam", 22)}</span><span class="name">${esc(w.camera)}</span><button class="switch" data-toggle data-testid="site-cam"></button></div>
      </div>
    </section>
    ${SCRIPT}`;
}

const micAndroid: Scene = {
  id: "mic-android",
  upright: true,
  drawn: true,
  async run(s) {
    const { film, page } = s;
    const w = WORDS[s.locale].screens;
    // Every screen is in the document at once: only the one shown is pressed.
    const at = (id: string) => page.locator(".screen.on").getByTestId(id);
    await film.offCamera(() => page.setContent(androidDocument(s, w)));
    await s.say("ask", async () => {
      await film.show(at("question"), 2.2, at("while"));
      return async () => {
        await film.click(at("while"));
        await film.wait(0.9);
      };
    });
    await show(s, "blocked");
    await s.say("blocked", async () => {
      await film.show(at("note"), 2.4, at("open-settings"));
      return async () => {
        await film.click(at("open-settings"));
      };
    });
    await s.say("info", async () => {
      await film.show(at("permissions"), 1.8);
      await film.click(at("permissions"));
      await film.wait(0.6);
      await film.click(at("microphone"));
    });
    await s.say("allow", async () => {
      await film.click(at("allow-while"));
      await film.show(at("choices"), 1.6, at("allow-while"));
    });
    await show(s, "ok");
    await s.say("back", async () => {
      await film.show(at("mic"), 1.6);
      await film.show(at("join"), 1.6);
    });
    await show(s, "panel");
    await s.say("panel", async () => {
      await film.show(at("mic-access"), 1.8);
      await film.click(at("mic-access"));
      await film.show(at("camera-access"), 1.4);
    });
    await show(s, "chrome");
    await s.say("chrome", async () => {
      await film.click(at("site"));
      await film.wait(0.5);
      await film.click(at("site-mic"));
      await film.click(at("site-cam"));
    });
  },
};

/* ----- a browser on a computer, and the computer's own settings, drawn ---------------------- */

const DESK_CSS = `
  body { background: #dfe3ee; font-size: 15px; }
  .browser { position: absolute; inset: 0; display: flex; flex-direction: column; }
  .tabs { height: 38px; display: flex; align-items: flex-end; padding: 0 12px; background: #d5dae8; }
  .tab { display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 16px; border-radius: 10px 10px 0 0; background: #f4f6fb;
    font-size: 13px; }
  .toolbar { height: 46px; display: flex; align-items: center; gap: 10px; padding: 0 14px; background: #f4f6fb; color: #4a5068; }
  .toolbar .tool { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; }
  .address { flex: 1; display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 6px; border-radius: 17px; background: #e6eaf3;
    color: #14161f; font-size: 14px; }
  .address .site { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #3c4250; }
  .page { position: relative; flex: 1; background: #f4f5fa; display: grid; place-items: center; }
  .card { width: 560px; padding: 18px; border-radius: 16px; background: #fff; box-shadow: 0 2px 14px rgb(27 36 82 / .1); }
  .view { position: relative; height: 300px; border-radius: 12px; background: #1b2452; overflow: hidden; display: grid; place-items: center;
    box-shadow: 0 0 0 3px transparent; }
  .view .avatar { width: 96px; height: 96px; border-radius: 50%; background: #35c2b6; color: #0e1433; font-size: 34px; font-weight: 700;
    display: grid; place-items: center; }
  .view .person { position: absolute; inset: 0; background: linear-gradient(170deg, #4c5fb0, #24306b 70%); display: none; }
  .view .person::before { content: ""; position: absolute; left: 50%; top: 58px; width: 92px; height: 92px; margin-left: -46px;
    border-radius: 50%; background: #f1c9a5; }
  .view .person::after { content: ""; position: absolute; left: 50%; top: 166px; width: 220px; height: 200px; margin-left: -110px;
    border-radius: 110px 110px 0 0; background: #35c2b6; }
  .view .opening { position: absolute; left: 0; right: 0; bottom: 14px; text-align: center; color: #cfd6f3; font-size: 13px; display: none; }
  .buttons { display: flex; justify-content: center; gap: 10px; margin-top: 14px; }
  .buttons span { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; border: 1px solid #d5d9e6; color: #1b2452; }
  .buttons .is-off { display: none; }
  .alert { margin-top: 14px; padding: 11px 14px; border-radius: 10px; border: 1px solid #d5d9e6; background: #f7f8fc; font-size: 13.5px;
    line-height: 1.4; color: #2a2f45; }
  .alert u { font-weight: 600; text-underline-offset: 3px; }
  .enter { margin-top: 14px; height: 42px; border-radius: 10px; background: #1b2452; color: #fff; font-weight: 600; display: grid; place-items: center; }
  body[data-media="ok"] .view { animation: heard 1.6s ease-in-out infinite; }
  body[data-media="ok"] .view .person { display: block; }
  body[data-media="ok"] .view .avatar, body[data-media="ok"] .alert { display: none; }
  body[data-media="asking"] .alert { display: none; }
  body[data-media="asking"] .view .opening { display: block; }
  body[data-media="blocked"] .buttons span, body[data-media="asking"] .buttons span { background: #eceef5; color: #6a708a; }
  body[data-media="blocked"] .is-on, body[data-media="asking"] .is-on { display: none; }
  body[data-media="blocked"] .is-off, body[data-media="asking"] .is-off { display: block; }
  @keyframes heard { 0%, 100% { box-shadow: 0 0 0 3px transparent; } 35%, 70% { box-shadow: 0 0 0 3px #35c2b6; } }
  .screen { inset: auto; }
  .screen.on { display: block; }
  .bubble { left: 96px; top: 88px; width: 330px; padding: 16px 16px 12px; border-radius: 14px; background: #fff;
    box-shadow: 0 12px 34px rgb(20 22 31 / .28); z-index: 3; }
  .bubble b { display: block; font-size: 15px; margin-bottom: 10px; }
  .bubble .want { display: flex; align-items: center; gap: 10px; padding: 4px 0; color: #3c4250; font-size: 14px; }
  .bubble button { display: grid; place-items: center; width: 100%; height: 38px; margin-top: 8px; border-radius: 19px; background: #e3e9fb;
    color: #1b3a9a; font-size: 14px; font-weight: 600; }
  .bubble .want + button { margin-top: 14px; }
  .panel { left: 96px; top: 88px; width: 330px; padding: 14px 0 10px; border-radius: 14px; background: #fff;
    box-shadow: 0 12px 34px rgb(20 22 31 / .28); z-index: 3; }
  .panel .site-name { padding: 0 18px 8px; font-weight: 600; }
  .panel .line { display: flex; align-items: center; gap: 12px; min-height: 46px; padding: 0 18px; color: #2a2f45; }
  .panel .line .name { flex: 1; }
  .panel .line + .line { box-shadow: inset 0 1px 0 #eceef4; }
  .switch.on { background: #1b63d8; }
  .cover { left: 0; top: 84px; right: 0; bottom: 0; background: rgb(20 22 31 / .36); z-index: 2; }
  .window { left: 50%; top: 106px; transform: translateX(-50%); z-index: 4; border-radius: 12px; overflow: hidden; background: #fff;
    box-shadow: 0 24px 60px rgb(20 22 31 / .4), 0 0 0 100vmax rgb(20 22 31 / .3); }
  .screen.win.on, .screen.mac.on { display: flex; flex-direction: row; }
  .others { width: 640px; padding: 22px 24px; box-sizing: border-box; }
  .others .one { display: flex; align-items: center; gap: 14px; padding: 12px 0; }
  .others .one + .one { border-top: 1px solid #eceef4; }
  .others .where { flex: 1; font-weight: 600; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; background: #e9f7ee; color: #17663a;
    font-size: 13px; font-weight: 600; margin-left: 6px; }
  .chip.no { background: #fdecec; color: #a3262a; }
  .win { width: 900px; height: 500px; display: flex; background: #f3f4f8; }
  .win .side { width: 250px; padding: 20px 10px; box-sizing: border-box; }
  .win .side b { display: block; padding: 0 12px 14px; font-size: 14px; }
  .win .item { display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 12px; border-radius: 6px; color: #2a2f45; }
  .win .item.here { background: #e3e6ef; box-shadow: inset 3px 0 0 #005fb8; }
  .win .main { flex: 1; padding: 22px 28px; }
  .win .crumbs { font-size: 24px; font-weight: 600; margin-bottom: 18px; }
  .win .crumbs span { color: #6a708a; font-weight: 400; }
  .win .opt { display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 0 18px; margin-bottom: 6px; border-radius: 8px; background: #fff;
    border: 1px solid #e3e6ef; }
  .win .opt .name { flex: 1; }
  .win .switch { width: 42px; height: 22px; border-radius: 11px; background: #fff; box-shadow: inset 0 0 0 1.5px #5d6278; }
  .win .switch::after { width: 12px; height: 12px; left: 5px; top: 5px; background: #5d6278; box-shadow: none; }
  .win .switch.on { background: #005fb8; box-shadow: none; }
  .win .switch.on::after { background: #fff; transform: translateX(20px); }
  .mac { width: 860px; height: 500px; display: flex; background: #fff; }
  .mac .side { width: 240px; padding: 14px 10px; box-sizing: border-box; background: #ecedf2; }
  .mac .dots { display: flex; gap: 8px; padding: 2px 6px 14px; }
  .mac .dots i { width: 12px; height: 12px; border-radius: 50%; background: #ff5f57; }
  .mac .dots i + i { background: #febc2e; }
  .mac .dots i + i + i { background: #28c840; }
  .mac .item { display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 10px; border-radius: 7px; font-size: 14px; }
  .mac .item.here { background: #0a7aff; color: #fff; }
  .mac .item .sq { width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; background: #8e8e93; color: #fff; flex: none; }
  .mac .main { flex: 1; padding: 20px 26px; }
  .mac .title { display: flex; align-items: center; gap: 6px; font-size: 17px; font-weight: 700; margin-bottom: 16px; color: #14161f; }
  .mac .title span { color: #8a8a8e; display: grid; }
  .mac .list { border-radius: 10px; background: #f5f5f8; border: 1px solid #e6e6ea; }
  .mac .app { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 14px; }
  .mac .app + .app { box-shadow: inset 0 1px 0 #e6e6ea; }
  .mac .app .dot { width: 26px; height: 26px; border-radius: 50%; flex: none; }
  .mac .app .name { flex: 1; }
  .mac .switch { width: 38px; height: 22px; border-radius: 11px; }
  .mac .switch::after { width: 18px; height: 18px; }
  .mac .switch.on { background: #0a7aff; }
  .mac .switch.on::after { transform: translateX(16px); }
`;

function computerDocument(s: Shoot, w: ScreenWords): string {
  return `<!doctype html><meta charset="utf-8"><style>${BASE}${DESK_CSS}</style>
    <body data-media="asking">
    <div class="browser">
      <div class="tabs"><span class="tab">${KAMPUS(18)}<span>Kampus</span></span></div>
      <div class="toolbar">
        <span class="tool">${svg("back", 20)}</span><span class="tool">${svg("next", 20)}</span>
        <button class="tool" data-testid="reload" data-media="ok" data-go="none">${svg("reload", 19)}</button>
        <div class="address"><button class="site" data-testid="site" data-go="panel">${svg("tune", 17)}</button><span>kampus.center/class/…</span></div>
      </div>
      <div class="page">
        <div class="card">
          <div class="view" data-testid="view"><div class="avatar">DK</div><div class="person"></div>
            <div class="opening">${esc(s.label("video.lobby.opening"))}</div></div>
          <div class="buttons">
            <span><i class="is-on">${svg("mic", 20)}</i><i class="is-off">${svg("micOff", 20)}</i></span>
            <span><i class="is-on">${svg("cam", 20)}</i><i class="is-off">${svg("camOff", 20)}</i></span>
          </div>
          <div class="alert" data-testid="alert">${esc(s.label("video.lobby.denied"))} <u>${esc(s.label("video.lobby.howToAllow"))}</u></div>
          <div class="enter">${esc(s.label("video.lobby.join"))}</div>
        </div>
      </div>
    </div>

    <div class="screen bubble on" data-screen="ask" data-testid="question">
      <b>${esc(w.wants)}</b>
      <div class="want">${svg("mic", 19)}<span>${esc(w.useMic)}</span></div>
      <div class="want">${svg("cam", 19)}<span>${esc(w.useCamera)}</span></div>
      <button data-testid="allow" data-media="ok" data-go="none">${esc(w.allowVisiting)}</button>
      <button>${esc(w.allowOnce)}</button>
      <button>${esc(w.never)}</button>
    </div>

    <div class="screen panel" data-screen="panel" data-testid="panel">
      <div class="site-name">kampus.center</div>
      <div class="line">${svg("lock", 19)}<span class="name">${esc(w.secure)}</span></div>
      <div class="line">${svg("mic", 19)}<span class="name">${esc(w.microphone)}</span><button class="switch" data-toggle data-testid="site-mic"></button></div>
      <div class="line">${svg("cam", 19)}<span class="name">${esc(w.camera)}</span><button class="switch" data-toggle data-testid="site-cam"></button></div>
      <div class="line">${svg("gear", 19)}<span class="name">${esc(w.siteSettings)}</span></div>
    </div>

    <div class="screen window others" data-screen="others" data-testid="others">
      <div class="one"><span class="where">${esc(w.safariMenu)}</span>
        <span><span class="chip">${svg("cam", 15)}${esc(w.iosAllow)}</span><span class="chip">${svg("mic", 15)}${esc(w.iosAllow)}</span></span></div>
      <div class="one"><span class="where">${esc(w.firefox)}</span>
        <span><span class="chip no">${svg("mic", 15)}${esc(w.blocked)} ${svg("close", 13)}</span><span class="chip no">${svg("cam", 15)}${esc(w.blocked)} ${svg("close", 13)}</span></span></div>
    </div>

    <div class="screen window win" data-screen="windows">
      <div class="side"><b>${esc(w.winSettings)}</b>
        <div class="item">${svg("screen", 18)}<span>${esc(w.winSystem)}</span></div>
        <div class="item">${svg("bluetooth", 18)}<span>Bluetooth</span></div>
        <div class="item">${svg("wifi", 18)}<span>${esc(w.deskInternet)}</span></div>
        <div class="item here">${svg("lock", 18)}<span>${esc(w.winPrivacy)}</span></div>
      </div>
      <div class="main">
        <div class="crumbs"><span>${esc(w.winPrivacy)} ›</span> ${esc(w.deskMicrophone)}</div>
        <div class="opt">${svg("mic", 20)}<span class="name">${esc(w.winMicAccess)}</span><span class="switch on"></span></div>
        <div class="opt">${svg("grid", 20)}<span class="name">${esc(w.winApps)}</span><span class="switch on"></span></div>
        <div class="opt" data-testid="desktop">${svg("screen", 20)}<span class="name">${esc(w.winDesktop)}</span><button class="switch" data-toggle data-testid="win-desktop"></button></div>
      </div>
    </div>

    <div class="screen window mac" data-screen="mac">
      <div class="side"><div class="dots"><i></i><i></i><i></i></div>
        <div class="item"><span class="sq">${svg("sound", 14)}</span><span>${esc(w.macSound)}</span></div>
        <div class="item"><span class="sq">${svg("gear", 14)}</span><span>${esc(w.deskGeneral)}</span></div>
        <div class="item here"><span class="sq" style="background:#fff;color:#0a7aff">${svg("hand", 14)}</span><span>${esc(w.deskPrivacy)}</span></div>
      </div>
      <div class="main">
        <div class="title"><span>${svg("back", 18)}</span>${esc(w.deskMicrophone)}</div>
        <div class="list">
          <div class="app"><span class="dot" style="background:conic-gradient(#ea4335 0 33%, #fbbc04 0 66%, #34a853 0)"></span><span class="name">Google Chrome</span><button class="switch" data-toggle data-testid="mac-browser"></button></div>
          <div class="app"><span class="dot" style="background:linear-gradient(#5ac8fa, #0a7aff)"></span><span class="name">Safari</span><span class="switch on"></span></div>
          <div class="app"><span class="dot" style="background:linear-gradient(#35c2b6, #1b63d8)"></span><span class="name">Microsoft Edge</span><span class="switch on"></span></div>
        </div>
      </div>
    </div>
    ${SCRIPT}</body>`;
}

const media = (s: Shoot, state: "asking" | "blocked" | "ok") =>
  s.page.evaluate((to) => {
    document.body.dataset.media = to;
  }, state);

const micComputer: Scene = {
  id: "mic-computer",
  drawn: true,
  async run(s) {
    const { film, page } = s;
    const w = WORDS[s.locale].screens;
    await film.offCamera(() => page.setContent(computerDocument(s, w)));
    await s.say("ask", async () => {
      await film.show(page.getByTestId("question"), 2.2, page.getByTestId("allow"));
      return async () => {
        await film.click(page.getByTestId("allow"));
        await film.wait(1);
      };
    });
    await film.offCamera(() => media(s, "blocked"));
    await s.say("blocked", async () => {
      await film.show(page.getByTestId("alert"), 2.4);
      await film.show(page.getByTestId("site"), 1.8);
    });
    await s.say("site", async () => {
      await film.click(page.getByTestId("site"));
      await film.wait(0.5);
      await film.click(page.getByTestId("site-mic"));
      await film.click(page.getByTestId("site-cam"));
    });
    await s.say("reload", async () => {
      await film.click(page.getByTestId("reload"));
      await film.wait(0.6);
      await film.show(page.getByTestId("view"), 2.2);
    });
    await show(s, "others");
    await s.say("others", async () => {
      await film.show(page.getByTestId("others"), 3);
    });
    await show(s, "windows");
    await s.say("windows", async () => {
      await film.show(page.getByTestId("desktop"), 1.6, page.getByTestId("win-desktop"));
      await film.click(page.getByTestId("win-desktop"));
    });
    await show(s, "mac");
    await s.say("mac", async () => {
      await film.click(page.getByTestId("mac-browser"));
    });
    await show(s, "none");
    await s.say("last", async () => {
      await film.show(page.getByTestId("view"), 2);
    });
  },
};

/** In the order of `HELP_VIDEO_IDS`, after the videos of the site's own pages. */
export const DEVICE_SCENES: Scene[] = [micIphone, micAndroid, micComputer];
