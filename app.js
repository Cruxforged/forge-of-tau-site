const SYN = {
  steel_meridian: {name: "Steel Meridian", c: "#d9733b"},
  arbiters: {name: "Arbiters of Hexis", c: "#cfc6a8"},
  suda: {name: "Cephalon Suda", c: "#4a9de0"},
  perrin: {name: "The Perrin Sequence", c: "#9b7be0"},
  red_veil: {name: "Red Veil", c: "#d9465c"},
  new_loka: {name: "New Loka", c: "#68c06a"},
  ostron: {name: "Ostron", c: "#3fb8af"},
  solaris: {name: "Solaris United", c: "#e8c547"},
  entrati: {name: "Entrati", c: "#c45fb0"},
  necraloid: {name: "Necraloid (Loid)", c: "#8fa3b5"},
  cavia: {name: "Cavia", c: "#d8a0c8"},
  holdfasts: {name: "The Holdfasts", c: "#e6d9a2"},
  hex: {name: "The Hex", c: "#b5e04a"},
  quills: {name: "The Quills", c: "#6fd3e8"},
  vox: {name: "Vox Solaris", c: "#f08a5d"},
  ventkids: {name: "Ventkids", c: "#ff6fa5"},
  simaris: {name: "Cephalon Simaris", c: "#f2b134"},
  conclave: {name: "Conclave", c: "#a8b0ff"},
};
const SECRET = ["conclave"];
const unhidden = i => i.syndicates.some(k => !SECRET.includes(k));
const KIND = {augment: "Augment", weapon_mod: "Weapon mod", mod: "Mod", arcane: "Arcane", weapon: "Weapon", part: "Part", cosmetic: "Cosmetic", other: "Other"};
const KINDS = {augment: "Augments", weapon_mod: "Weapon mods", mod: "Mods", arcane: "Arcanes", weapon: "Weapons", part: "Parts", cosmetic: "Cosmetics", other: "Other"};
const PAGES = {general: "Now", weekly: "Week", farms: "Farms", resources: "Resources", arbitrations: "Arbitrations", relics: "Relics", arcanes: "Arcanes", baro: "Baro Ki'Teer", top: "Syndicates", wishes: "Wishlist", runs: "Runs", history: "History", mastery: "Mastery", setup: "Settings"};
const NAV = {
  general: ["Now", '<circle cx="12" cy="12" r="6"/><path d="M3 15.5c2.5 2 15.5-3.5 18-7"/>'],
  farms: ["Farms", '<circle cx="12" cy="12" r="8.5"/><path d="M12 7l3 5-3 5-3-5z"/>'],
  runs: ["Runs", '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 3h5"/>'],
  weekly: ["Week", '<path d="M12 3a9 9 0 1 1-8.2 5.3"/><path d="M8 12.2l3 3 5.2-6"/>'],
  relics: ["Trade", '<path d="M4 8.5h14M14.5 5l3.5 3.5-3.5 3.5M20 15.5H6M9.5 12L6 15.5 9.5 19"/>'],
  mastery: ["Mastery", '<path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z"/><path d="M8.5 11.5L12 8.5l3.5 3M8.5 15.5l3.5-3 3.5 3"/>'],
};
const ICONS = {
  arcanes: '<path d="M12 3.5L20.5 12 12 20.5 3.5 12z"/><circle cx="12" cy="12" r="3"/>',
  baro: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 7.5h2.5a4.5 4.5 0 0 1 0 9H9.5z"/>',
};
const SUB_PAGES = {farms: [["farms", "Farms"], ["resources", "Resources"], ["arbitrations", "Arbitrations"]], runs: [["runs", "Log"], ["history", "History"]], relics: [["relics", "Relics"], ["arcanes", "Arcanes"], ["baro", "Baro"], ["top", "Syndicates"], ["wishes", "Wishlist"]]};
const RESOURCES = ["Aya", "Vitus Essence", "Endo", "Narmer Isoplast"];
const PARENT = {farm: "farms", relic: "relics", activity: "weekly", pack: "arcanes", area: "mastery"};
const LOCAL = ["weekly", "activity", "mastery", "area"];
if (SNAPSHOT) { delete NAV.mastery; delete PAGES.mastery; delete PARENT.area; }
const PHONE = matchMedia("(max-width:780px)");
const FARM_KINDS = {method: "Popular", fissure: "Fissures", mission: "Missions", bounty: "Bounties", extra: "Other"};
const FARM_COLORS = {method: "#e6bd69", fissure: "#74cfe0", mission: "#8fc6dc", bounty: "#8fcf8f", extra: "#d99ad6"};
const TIER_COLORS = {Lith: "#dc9a6e", Meso: "#d6c193", Neo: "#d3e0e6", Axi: "#f0bf69", Requiem: "#ee7d70", Omnia: "#b9a6f0", Vanguard: "#8fd18f"};
const TIER_ORDER = ["Lith", "Meso", "Neo", "Axi", "Requiem", "Vanguard"];
const STATES = ["Intact", "Exceptional", "Flawless", "Radiant"];
const MIN_SELLERS = 3, SHORT = 10, LEAD = 3;
const IMG = "https://warframe.market/static/assets/";
const $ = id => document.getElementById(id);
const FRESH = {q: "", kind: "", mode: "", sort: "", dir: -1, all: false, stop: 0};
const NO_LIVE = {fissures: [], bounties: [], night: null, baro: null, cycles: [], sortie: null, archon: null, invasions: [], alerts: [], steel: null, wave: [], deals: [], circuit: null, arbitration: null, arbitrations: [], events: []};
const GAME_ART = "https://raw.githubusercontent.com/wfcd/warframe-items/master/data/img/";
const rewardIcon = name => "icon:" + (/^credits$/i.test(name) ? "credits" : /dog tag/i.test(name) ? "dog_tag" : /blueprint/i.test(name) ? "item_blueprint" : "resource");
const SHARDS = {Amar: ["Crimson", "#e07a6e"], Nira: ["Amber", "#e8a45c"], Boreal: ["Azure", "#74cfe0"]};
const FACTION_COLORS = {Grineer: "#d9735b", Corpus: "#6fa8e8", Infested: "#8fcf8f"};

let items = [], timer = null, loading = true, seq = 0, rank = [], synStatus = "", synProgress = 0;
let data = null, dataVersion = 0, market = null, marketTimer = null, marketSeq = 0, offline = false, farmCache = null;
const REQUIEMS = ["Requiem Eterna", "Requiem I", "Requiem II", "Requiem III", "Requiem IV"];
let settings = readSettings();
let clockStart = readClock(), draft = null, runDraft = null, undo = null, renderLate = false;
let folds = {};
try { folds = {...JSON.parse(localStorage.getItem("folds"))}; } catch (e) {}
const CHEVRON = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
const foldHead = (key, name, open = !!folds[key]) => `<h2 class="fold"><button data-f="fold-${key}" data-pick="fold" data-value="${key}" aria-expanded="${open}">${name}${CHEVRON}</button></h2>`;
const fold = (key, name, body) => body ? `<section>${foldHead(key, name)}${folds[key] ? body : ""}</section>` : "";
const foldMore = (key, closed, open = "Show less") => `<button class="plain more" data-f="fold-${key}" data-pick="fold" data-value="${key}" aria-expanded="${!!folds[key]}">${folds[key] ? open : closed}</button>`;
const foldTools = (key, name, body, changed = 0) => `<button class="plain" data-f="fold-${key}" data-pick="fold" data-value="${key}" aria-expanded="${!!folds[key]}">${name}${changed ? ` <em>${changed}</em>` : ""}${CHEVRON}</button>${folds[key] ? `<div class="sub">${body}</div>` : ""}`;
let filters = {path: "", vaulted: false, baro: "ducats", hero: "", fis: ""};
let counted = null;
let view = {...FRESH, ...fromHash()};
let pressing = false, rememberTimer = null, heroShown = null;

function readSettings() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem("settings")) || {}; } catch (e) {}
  const positive = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v > 0).map(([k, v]) => [k, +v]));
  return {squad: s.squad === 4 ? 4 : 1, state: [0, 1, 2, 3].includes(s.state) ? s.state : 0, minPrice: s.minPrice >= 0 ? +s.minPrice : 5, trade: s.trade >= 0 && s.trade <= 30 ? +s.trade : Calc.TRADE, traces: s.traces >= 0 && s.traces <= 200 ? +s.traces : Calc.TRACES, times: positive(s.times), kills: positive(s.kills), bonus: s.bonus !== false, requiem: REQUIEMS.includes(s.requiem) ? s.requiem : REQUIEMS[0]};
}
function accountBox() {
  const u = account.user;
  const button = (mode, name) => `<button class="plain" data-f="sign-${mode}" data-act="sign" data-arg="${mode}">${name}</button>`;
  const login = (account.password && !signForm ? button("in", "Log in") + (u ? "" : button("new", "Create account")) : "") + (account.enabled ? '<a class="plain discord" data-f="login" href="/auth/login">Log in with Discord</a>' : "");
  if (!u) return login;
  const face = u.avatar ? `<img src="https://cdn.discordapp.com/avatars/${encodeURIComponent(u.id)}/${encodeURIComponent(u.avatar)}.png?size=64" alt="">` : "";
  return `<span class="who">${face}${esc(u.name)}</span>${u.via === "tailscale" ? login : (u.via === "password" && !signForm ? button("change", "Change password") : "") + '<button class="plain" data-f="logout" data-act="logout">Log out</button>'}`;
}
let signForm = null;
const SIGN_TEXT = {in: ["Log in", "Create account"], new: ["Create account", "Log in"], change: ["Change password", ""]};
const SIGN_ERRORS = {wrong: "Wrong name or password", name: "Name needs 3 to 20 letters, digits, _ or -", taken: "This name is taken", short: "Password needs 8 characters", long: "Password can have 128 characters at most",
  limit: "Too many attempts, try later", full: "No more accounts can be created", busy: "The server is busy, try again", "log in": "Log in again", storage: "The server could not save this, try later"};
function openSign(mode) {
  const change = mode === "change", old = signForm, form = document.createElement("form"), [name, other] = SIGN_TEXT[mode];
  const field = (key, label, type, auto) => `<label><span>${label}</span><input type="${type}" name="${key}" autocomplete="${auto}" autocapitalize="none" spellcheck="false"></label>`;
  form.innerHTML = `<div class="fields">${change ? `<input type="text" name="name" autocomplete="username" value="${esc(account.user.name)}" hidden>` + field("old", "Old password", "password", "current-password") : field("name", "Name", "text", "username")}${field("password", change ? "New password" : "Password", "password", mode === "in" ? "current-password" : "new-password")}</div>
    <p class="warn" role="alert"></p><div class="row"><button class="plain go">${name}</button>${other ? `<button type="button" class="plain" data-sign="${mode === "in" ? "new" : "in"}">${other}</button>` : ""}<button type="button" class="plain" data-sign="">Cancel</button></div>`;
  if (old && !change) for (const key of ["name", "password"]) form.elements[key].value = old.elements[key].value;
  form.onsubmit = e => { e.preventDefault(); sendSign(form, mode); };
  form.onclick = e => {
    const b = e.target.closest("[data-sign]");
    e.stopPropagation();
    if (!b) return;
    if (b.dataset.sign) return openSign(b.dataset.sign);
    signForm = null;
    renderMain();
  };
  signForm = form;
  renderMain();
  form.querySelector("input:not([hidden])").focus();
}
function placeSign(focused) {
  const box = $("tbl").querySelector("[data-signbox]");
  if (!box || !signForm || box.contains(signForm)) return;
  box.replaceChildren(signForm);
  if (signForm.contains(focused)) focused.focus({preventScroll: true});
}
async function sendSign(form, mode) {
  if (form.busy) return;
  form.busy = true;
  const say = text => { form.querySelector("p").textContent = text; }, {name, old, password} = form.elements;
  let error = "";
  say("");
  try {
    const r = await fetch({in: "/auth/signin", new: "/auth/register", change: "/auth/password"}[mode], {method: "POST", headers: {"Content-Type": "application/json", ...(mode === "change" ? {"X-Account": account.user ? account.user.id : ""} : {})},
      body: JSON.stringify(mode === "change" ? {old: old.value, password: password.value} : {name: name.value.trim(), password: password.value})});
    if (!r.ok) error = (await r.json().catch(() => ({}))).error || "other";
  } catch (e) { error = "offline"; }
  form.busy = false;
  if (error) return say(error === "offline" ? "No connection to the server" : mode === "change" && error === "wrong" ? "Wrong old password" : SIGN_ERRORS[error] || "This did not work, try again");
  if (signForm === form) signForm = null;
  if (mode === "change") signNote = "Password changed";
  else {
    accountRead = false;
    await signIn();
  }
  renderMain();
}
function readClock() {
  const t = +localStorage.getItem("clock");
  return Number.isFinite(t) ? t : 0;
}
let clockKept = true;
function saveClock(t) {
  clockStart = t;
  try {
    t ? localStorage.setItem("clock", t) : localStorage.removeItem("clock");
    clockKept = true;
  } catch (e) { clockKept = false; }
}
function freshClock() {
  if (clockKept) clockStart = readClock();
}
function readDrafts() {
  const all = readStore("drafts");
  return {last: all && typeof all.last === "string" ? all.last : "", farms: {...(all && all.farms)}};
}
function writeDrafts(all) {
  try { all.last || Object.keys(all.farms).length ? localStorage.setItem("drafts", JSON.stringify(all)) : localStorage.removeItem("drafts"); } catch (e) {}
}
const heldDrafts = new Map();
let heldClock = false;
const keptDraft = (all, id) => !heldDrafts.has(id) && Object.hasOwn(all.farms, id) ? Calc.cleanDraft(all.farms[id]) : null;
function dropHeld() {
  if (!heldDrafts.size && !heldClock) return;
  const all = readDrafts();
  for (const [id, text] of heldDrafts) if (JSON.stringify(all.farms[id]) === text) delete all.farms[id];
  heldDrafts.clear();
  writeDrafts(all);
  if (heldClock && !clockStart) saveClock(0);
  heldClock = false;
}
function storeDraft(d = draft) {
  if (!d || d.page || heldDrafts.has(d.farm) && !storeRuns()) return;
  const all = readDrafts(), kept = Calc.cleanDraft(d);
  if (kept) all.farms[d.farm] = kept;
  else delete all.farms[d.farm];
  all.last = d.farm;
  writeDrafts(all);
}
function draftsMoved(e) {
  if (e.key === "clock" || e.key === null) freshClock();
  if (e.key === "drafts" || e.key === null) {
    const of = (text, id) => { try { return JSON.stringify((JSON.parse(text).farms || {})[id]); } catch (x) {} };
    const next = d => d && !d.page && (e.key === null || of(e.oldValue, d.farm) !== of(e.newValue, d.farm)) ? freshDraft(d) : d;
    [draft, runDraft] = [next(draft), next(runDraft)];
  }
  if (view.tab === "runs" && ["clock", "drafts", null].includes(e.key)) renderQuiet();
  else if (e.key !== "drafts") renderNav();
}
const emptyDraft = (farm, f, old) => ({farm, f, minutes: "", rounds: "", build: old.build || "", loot: {}, extra: [], relic: old.relic || "", other: "", when: "", squad: "", state: ""});
function freshDraft(d) {
  const kept = keptDraft(readDrafts(), d.farm), out = {...emptyDraft(d.farm, d.f, d), ...kept};
  const at = document.activeElement, key = at && at.dataset.draft, loot = at && at.dataset.loot;
  if (!kept || d !== draft || !$("tbl").contains(at)) return out;
  if (key) out[key] = d[key];
  else if (loot && d.loot[loot]) out.loot[loot] = d.loot[loot];
  else if (loot) delete out.loot[loot];
  return out;
}
function reloadDrafts(wiped) {
  if (wiped) heldDrafts.clear();
  const next = d => !d ? d : wiped ? {...emptyDraft(d.farm, d.f, {}), ...(d.page && {page: d.page})} : d.page ? d : freshDraft(d);
  [draft, runDraft] = [next(draft), next(runDraft)];
}
function saveSettings() {
  farmCache = null;
  try { localStorage.setItem("settings", JSON.stringify(settings)); } catch (e) {}
}
function fromHash() {
  let raw = "";
  try { raw = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  const [tab, ...rest] = raw.split("/"), id = rest.join("/");
  if (Object.hasOwn(PARENT, tab) && id) return {tab, id};
  if (tab === "runs" || tab === "resources") return {tab, id};
  return {tab: Object.hasOwn(PAGES, tab) || Object.hasOwn(SYN, tab) ? tab : "general", id: ""};
}

const esc = v => String(v).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
const num = (v, d = 0) => Number(v).toLocaleString("en-US", {maximumFractionDigits: d});
const fine = v => num(v, v < 10 ? 1 : 0);
const plat = v => v == null ? '<span class="dim">—</span>' : num(v, 1) + "p";
const share = n => num(n * 100, n < .01 ? 2 : 1) + "%";
const perRun = d => d.count >= 1 ? "× " + num(d.count, 1) : share(d.chance);
const worth = v => num(v * 10, v < 1 ? 1 : 0);
const count = (n, one) => `${num(n)} ${one}${n === 1 ? "" : "s"}`;
const sellers = n => n ? count(n, "seller") : "no sellers";
const liquid = i => !i.error && !i.stale && i.per1k != null && i.sellers >= MIN_SELLERS;
const byWorth = (a, b) => (b.per1k ?? -1) - (a.per1k ?? -1) || (b.avg3 || 0) - (a.avg3 || 0) || (b.sellers || 0) - (a.sellers || 0);
const sold = (i, k) => (i.syndicates || []).includes(k);
const nowSec = () => Date.now() / 1000;
const isSyn = () => view.tab === "top" || Object.hasOwn(SYN, view.tab);
const query = () => view.q.trim().toLowerCase();
const clock = t => new Date(t * 1000).toLocaleTimeString("en-GB", {hour: "2-digit", minute: "2-digit"});
const day = t => new Date(t * 1000).toLocaleString("en-GB", {day: "numeric", month: "long", hour: "2-digit", minute: "2-digit"});
function span(sec) {
  const m = Math.max(1, Math.round(sec / 60));
  return m < 60 ? m + " min" : m < 1440 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${Math.floor(m / 1440)} d ${Math.floor(m % 1440 / 60)} h`;
}

const CALM = matchMedia("(prefers-reduced-motion:reduce)");
const EASE = {duration: 240, easing: "cubic-bezier(.2,.7,.3,1)"};
const GHOSTLY = /class="[^"]*\bghost\b/;
let shownAt = 0;
const play = (el, from, options) => { if (el && !CALM.matches) el.animate([from, {}], {...EASE, ...options}); };
const pills = el => [...(el.tagName === "NAV" ? [el] : el.querySelectorAll(".seg"))].map(s => {
  const b = s.querySelector("[aria-pressed=true], .on");
  return b && {b, group: s.getAttribute("aria-label"), key: b.dataset.f, x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight};
}).filter(Boolean);
function slidePills(before, after) {
  for (const p of after) {
    const o = before.find(x => x.group === p.group);
    if (o && o.key !== p.key && o.w) play(p.b, {transform: `translate(${o.x - p.x}px,${o.y - p.y}px)`, width: o.w + "px", height: o.h + "px"}, {pseudoElement: "::before"});
  }
}

function put(el, html, force) {
  if (el._html === html && !force) return;
  const active = el.contains(document.activeElement) ? document.activeElement : null;
  if (active && !force && (active.tagName === "SELECT" || active.type === "number")) return;
  const key = active ? active.dataset.f : null;
  const strips = [...el.querySelectorAll(".seg")].map(s => s.scrollLeft);
  const before = pills(el), flipped = [...el.querySelectorAll("input[type=checkbox][data-f]")].filter(c => c.checked !== c.defaultChecked).map(c => c.dataset.f);
  if (GHOSTLY.test(el._html || "") && !el._html.includes("<table") && !GHOSTLY.test(html)) el._at = performance.now();
  el.style.setProperty("--past", Math.round(performance.now() - Math.max(el._at || 0, shownAt)) + "ms");
  const tops = new Map([...el.querySelectorAll("[data-row]")].map(x => [x.dataset.row, x.getBoundingClientRect().top]));
  el._html = html;
  el.innerHTML = html;
  el.querySelectorAll(".seg").forEach((s, n) => {
    const b = s.querySelector("[aria-pressed=true]");
    s.scrollLeft = strips[n] || 0;
    if (b && (b.offsetLeft < s.scrollLeft || b.offsetLeft + b.offsetWidth > s.scrollLeft + s.clientWidth)) s.scrollLeft = b.offsetLeft - 20;
  });
  slidePills(before, pills(el));
  for (const f of flipped) {
    const c = el.querySelector(`input[data-f="${CSS.escape(f)}"]`);
    play(c, {transform: c && c.checked ? "none" : "translateX(16px)"}, {pseudoElement: "::before", duration: 160});
  }
  if (tops.size) for (const x of el.querySelectorAll("[data-row]")) {
    const was = tops.get(x.dataset.row), top = x.getBoundingClientRect().top;
    if (was === undefined) play(x, {opacity: 0, transform: "translateY(12px)"});
    else if (Math.abs(was - top) > 1) play(x, {transform: `translateY(${was - top}px)`}, {duration: 350});
  }
  if (key) el.querySelector(`[data-f="${CSS.escape(key)}"]`)?.focus({preventScroll: true});
  Sky.planets();
}

function farms() {
  if (!farmCache) {
    const ctx = {data, prices: market.prices, live: market.live || NO_LIVE, settings: {...settings, learned: Calc.learnTimes(runLog, settings, data.farms)}};
    farmCache = {ctx, list: Calc.allFarms(ctx, nowSec())};
  }
  return farmCache.list;
}
function resourceFarms(name) {
  const list = farms(), cache = farmCache.resources = farmCache.resources || {};
  return cache[name] = cache[name] || Calc.resourceFarms(name === "Aya" ? Calc.allFarms({...farmCache.ctx, aya: null}, nowSec()) : list, name);
}
function timing() {
  farms();
  return farmCache.ctx.settings;
}
const modeName = m => m === "Bounty" ? "Bounty stage" : m;
const typeName = f => f.kind === "bounty" ? (f.mode === "Bounty" ? "Bounty" : "Vault") : f.kind === "method" || f.kind === "extra" ? f.name : f.mode.replace(/^Railjack /, "Railjack: ");
function farmName(f) {
  if (f.kind === "fissure") return `${f.tier} fissure: ${f.mode}`;
  if (f.kind === "bounty") return `${f.mode === "Bounty" ? "Bounty" : /Arcana/.test(f.name) ? "Arcana Vault" : "Isolation Vault"}: ${f.places[0]}, level ${f.level[0] === f.level[1] ? f.level[0] : f.level.join("–")}`;
  return f.kind === "mission" ? `${f.mode}: ${f.places[0].replace(/ \(.*/, "")}` : f.name;
}
const WIKI = {"Caches": "Resource_Cache", "Rush": "Rush_(Archwing)", "Eidolons": "Eidolon_Teralyst", "Arbitration": "Arbitrations", "Orphix": "Orphix_(Mission)", "Nightmare": "Nightmare_Mode", "Railjack Spy": "Spy", "Railjack Survival": "Survival", "Railjack Defense": "Defense"};
const WIKI_BOUNTY = {"Cetus": "Cetus_Bounties_(Plains_of_Eidolon)", "Orb Vallis": "Fortuna_Bounties_(Orb_Vallis)", "Cambion Drift": "Necralisk_Bounties_(Cambion_Drift)",
  "Deepmines, Critter Liberation": "Deepmines_Bounties", "Deepmines, Corporate Restructuring": "Deepmines_Bounties", "Deepmines, Weed The Gardens": "Deepmines_Bounties"};
const wikiPage = f => f.mode === "Bounty" ? `Bounty#${WIKI_BOUNTY[f.places[0]] || ""}` : f.kind === "fissure" ? "Void_Fissure" : f.id === "h09-tank" ? "H-09_Efervon_Tank" : WIKI[f.mode] || f.mode.replace(/ /g, "_");
const dropName = d => d.type === "i" ? data.items[d.ref].name : d.type === "c" ? d.tier ? (d.tier === "Requiem" ? d.ref : d.tier) + " relics" : "Relics you crack" : d.ref;
const insideThumb = w => w.slug ? realThumb((data.items[w.slug] || {}).thumb) || "icon:" + w.slug : weekThumb(w.name);
const lootOf = tier => Calc.tierLoot(tier, farmCache.ctx);
const lootNamesOf = tier => { const list = lootOf(tier); return list.slice(0, 3).map(w => w.name).join(", ") + (list.length > 3 ? ` and ${list.length - 3} more` : ""); };
const salesOf = slug => (market.prices[slug] || [])[1];
const priceOf = slug => (market.prices[slug] || [])[0];
const askNote = slug => { const ask = (market.asks || {})[slug], price = priceOf(slug); return price != null && ask >= price + 1 && ask >= price * 1.15 ? `sellers ask ${fine(ask)}p` : ""; };
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const realThumb = t => t && !/^icon:|(^|\/)(unknown|requiem_[a-z]+_relic)\./.test(t) ? t : null;
const slugOf = t => (String(t).match(/^icon:(.*)$/) || String(t).match(/([a-z0-9_]+)\.[0-9a-f]+\.(?:128x128\.)?png$/) || String(t).match(/([a-z0-9_]+)\.(?:thumb\.)?png$/) || [])[1] || "";
const relicThumb = name => { if (/^Requiem /.test(name)) return `${GAME_ART}RelicImmortal${name === "Requiem Eterna" ? "C" : "D"}.png`; const r = data.relics[name], i = r && data.items[r.slug]; return realThumb(i && i.thumb) || "icon:" + (r ? r.slug : norm(name).replace(/ /g, "_") + "_relic"); };
const dropThumb = d => d.type === "x" ? weekThumb(d.ref) : d.type === "i" ? realThumb(data.items[d.ref].thumb) || "icon:" + d.ref : relicThumb(d.ref);
const farmThumb = f => {
  const relics = f.best ? f.best.map(r => relicThumb(r.name)) : [];
  const drops = f.result.drops.map(dropThumb);
  return [...relics, ...drops].find(realThumb) || relics[0] || drops[0] || "icon:";
};

const PLACE_ART = [[/deepmines, corporate/i, "ForwardBase"], [/deepmines, weed/i, "NutrientProcessing"], [/deepmines/i, "DeepminesLab"], [/orb vallis|fortuna/i, "VallisLandscape"], [/^cetus/i, "CetusTown"], [/plains of eidolon/i, "PlainsOfEidolonLandscape"], [/cambion|necralisk/i, "DeimosCambionDriftLandscape"],
  [/dark refractory/i, "DangerRoomTileDevilTowerUrielArena"], [/kuva fortress/i, "SteelMeridianQueensThrone"], [/zariman/i, "ZarParkHub"], [/h[oö]llvania/i, "VaniaConStreetOgres"], [/duviri/i, "DuviriMainlandTown"],
  [/deimos/i, "DeimosVault"], [/sanctuary/i, "SimarisOnslaught"], [/perita/i, "HMPeritaHub"], [/\(void\)$/i, "OrokinTowerExtraction"]];
const MODE_ART = {"Granum Void": "GranumVoidPurgatory", "Isolation Vault": "DeimosVault", "The Circuit": "DuviriMainlandTown"};
const placePhoto = (place, mode) => MODE_ART[mode] || (PLACE_ART.find(([re]) => re.test(place || "")) || [])[1];
const placeArt = (place, mode) => {
  const photo = placePhoto(place, mode);
  return photo ? `<img class="photo" src="${GAME_ART + photo}.png" alt="" loading="lazy">` : place ? Sky.globe(Sky.planetOf([place]), "still") : "";
};
const placeTile = (place, mode, icon) => { const inner = placeArt(place, mode); return `<span class="place${inner ? "" : " bare"}">${inner}<span class="badge">${icon}</span></span>`; };
const farmTile = f => f.kind === "log" ? `<span class="well">${pic(farmThumb(f))}</span>` : f.kind !== "fissure" && (f.places.length || placePhoto("", f.mode)) ? placeTile(f.places[0], f.mode, farmIcon(f)) : `<span class="place"><span class="well">${pic(farmThumb(f))}</span><span class="badge">${farmIcon(f)}</span></span>`;
const farmFace = f => ({planet: f.kind !== "fissure" && f.places.length && !placePhoto(f.places[0], f.mode) ? Sky.planetOf(f.places) : "", inner: f.kind === "fissure" ? "" : placeArt(f.places[0], f.mode), thumb: farmThumb(f), badge: farmIcon(f), part: timeLeft(f)});

const ICON_COLORS = {lith: "#d0946a", meso: "#c9b48c", neo: "#c5d2da", axi: "#e6bd69", requiem: "#e07a6e", omnia: "#b9a6e8"};
const iconCache = {};
function iconArt(slug) {
  const tier = (slug.match(/^(lith|meso|neo|axi|requiem|omnia)_/) || [])[1];
  const kind = /^credits/.test(slug) ? "credits" : /dog_tag/.test(slug) ? "tag" : /^resource/.test(slug) ? "resource" : /_relic$/.test(slug) ? "relic" : /blueprint/.test(slug) ? "print" : /prime_/.test(slug) ? "part" : /^arcane_/.test(slug) ? "arcane" : "item";
  const key = kind + (tier || "");
  if (iconCache[key]) return iconCache[key];
  const c = ICON_COLORS[tier] || "#e6bd69";
  const art = {
    relic: `<path d="M12 2.5l7.5 4.5v10L12 21.5 4.5 17V7z" fill="${c}"/><path d="M12 6.5l4 2.4v6.2L12 17.5l-4-2.4V8.9z" fill="#12262f" fill-opacity=".45"/><path d="M12 6.5v11M8 8.9l8 6.2M16 8.9l-8 6.2" stroke="#12262f" stroke-opacity=".35" stroke-width=".8"/>`,
    print: `<rect x="4" y="4" width="16" height="16" rx="3" fill="#3f7fc4"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16" stroke="#9fd0ff" stroke-opacity=".45" stroke-width=".8"/><path d="M8 16l3-7 2 4 1.5-2 2.5 5z" fill="#e8f3ff"/>`,
    part: `<path d="M12 2.5l2.6 6.9 6.9 2.6-6.9 2.6-2.6 6.9-2.6-6.9L2.5 12l6.9-2.6z" fill="#e6bd69"/><circle cx="12" cy="12" r="2.6" fill="#12262f" fill-opacity=".5"/>`,
    arcane: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="#74cfe0" stroke-width="2"/><path d="M12 5.5l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#74cfe0"/>`,
    credits: `<circle cx="12" cy="12" r="8.5" fill="#e6bd69"/><circle cx="12" cy="12" r="5.8" fill="none" stroke="#12262f" stroke-opacity=".4" stroke-width="1.2"/><path d="M14.3 9.4a3.2 3.2 0 100 5.2" fill="none" stroke="#12262f" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`,
    tag: `<path d="M8 3.5h8l2 3v12.5a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 016 19V6.5z" fill="#9db5bb"/><circle cx="12" cy="7" r="1.4" fill="#12262f" fill-opacity=".6"/><path d="M9 11.5h6M9 14.5h6M9 17.5h3.5" stroke="#12262f" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>`,
    resource: `<path d="M7 20l-2.5-6L8 6l3 6z" fill="#74cfe0" fill-opacity=".8"/><path d="M11 21l-1-8.5 5-9 4.5 9.5-3 8z" fill="#74cfe0"/><path d="M15 3.5l-1.2 9 2.7 8.5M10 12.5h9.5" stroke="#12262f" stroke-opacity=".35" stroke-width=".9" fill="none"/>`,
    item: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="#9db5bb" fill-opacity=".85"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9" stroke="#12262f" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`,
  }[kind];
  return iconCache[key] = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${art}</svg>`);
}

const icon = path => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const dot = color => `<i class="dot" style="--c:${color}"></i>`;
const pic = (thumb, big) => realThumb(thumb) ? `<img src="${/^https:\/\//.test(thumb) ? esc(thumb) : IMG + esc(big ? thumb.replace("/thumbs/", "/").replace(".128x128", "") : thumb)}" alt="" loading="lazy"${/Mythic\w*Glow\.png$/.test(thumb) ? ` style="background:url(${esc(thumb.replace(/ArchonShardMythicGreenGlow/, "ArchonShardGreen").replace("MythicGlow", ""))}) center/contain no-repeat"` : ""}>`
  : `<img class="glyph" src="${iconArt(slugOf(thumb))}" alt="">`;
const ic = thumb => `<span class="ic">${pic(thumb)}</span>`;
const art = (thumb, part = 1, inner = "", badge = "") => `<div class="art">${badge ? `<span class="badge">${badge}</span>` : ""}${part > 0 && part < 1 ? `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.25"/><circle class="on" cx="50" cy="50" r="48.25" pathLength="100" stroke-dasharray="${num(100 * part, 1)} 100"/></svg>` : ""}${inner || pic(thumb, true)}</div>`;
const marketLink = (slug, name) => `<a class="name" data-f="i-${esc(slug)}" href="https://warframe.market/items/${encodeURIComponent(slug)}" target="_blank" rel="noopener">${esc(name)}</a>`;
const openButton = (hash, name, stop = 0) => `<button class="name" data-f="o-${esc(hash)}" data-open="${esc(hash)}"${stop ? ` data-stop="${stop}"` : ""}>${esc(name)}</button>`;
const plainName = name => `<div class="name">${esc(name)}</div>`;
const metaBox = meta => `<div class="meta">${meta.filter(Boolean).map(m => m.startsWith("<") ? m : `<span>${m}</span>`).join("")}</div>`;
const cell = (thumb, name, meta, badge = "") => `<td><div class="item">${String(thumb).startsWith("<span") ? thumb : `<div class="well">${String(thumb).startsWith("<svg") ? thumb : pic(thumb)}${badge ? `<span class="badge">${badge}</span>` : ""}</div>`}<div>${name}${metaBox(meta)}</div></div></td>`;
const bar = (value, max, text, color = "var(--gold)") => `<div style="--c:${color}"><s><u style="width:${max ? Math.min(100, 100 * value / max) : 0}%"></u></s><b>${text}</b></div>`;
const empty = text => `<div class="empty">${text}</div>`;
const note = text => `<p class="note">${text}</p>`;
const sum = text => `<div class="sum">${text.replace(/p$/, "<i>p</i>")}</div>`;
const factList = facts => facts && facts.length ? `<dl class="facts">${facts.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>` : "";
const slab = x => `<section class="slab${x.extra ? " full" : ""}" style="--c:${x.color || "var(--gold)"}">${x.planet ? Sky.globe(x.planet, "big") : art(x.thumb, x.part, x.inner, x.badge)}<div>${x.name || ""}${metaBox(x.brief || x.meta)}<div class="figure">${sum(x.value)}<span class="unit">${x.unit}</span></div>${factList(x.facts)}</div>${x.extra || ""}</section>`;
const card = x => `<section class="card">${art(x.thumb, x.part, x.inner, x.badge)}<div>${x.name}${metaBox(x.meta)}</div>${sum(x.value)}</section>`;
const tops = list => `<div class="tops">${list.map(card).join("")}</div>`;
const podium = ([first, ...rest]) => `<div class="podium">${slab(first)}${rest.map(card).join("")}</div>`;
const solo = x => `<div class="solo">${slab(x)}</div>`;

function head(cols, sort, dir) {
  return `<thead><tr>${cols.map(([k, n, cls]) => {
    const on = k && sort === k;
    return `<th class="${cls || ""} ${on ? "on" : ""}" ${on ? `aria-sort="${dir > 0 ? "ascending" : "descending"}"` : ""}>${k ? `<button data-f="s-${k}" data-s="${k}">${n}${on ? (dir > 0 ? "&nbsp;↑" : "&nbsp;↓") : ""}</button>` : n}</th>`;
  }).join("")}</tr></thead>`;
}
const sortRows = (list, get, key, dir) => [...list].sort((a, b) => {
  const x = get(a, key), y = get(b, key);
  if (x == null || y == null) return (x == null) - (y == null);
  return (typeof x === "string" ? x.localeCompare(y, "en") : x - y) * dir;
});
const lootKind = d => {
  const i = d.type === "i" && data.items[d.ref];
  return !i ? d.type === "x" ? "Other" : "Relics" : i.arcane ? "Arcanes" : i.mod ? "Mods" : i.part ? "Parts" : "Other";
};
function lootTable(cols, list, row, {sort, get}) {
  const key = view.sort || sort, dir = view.sort ? view.dir : -1, groups = new Map();
  for (const d of sortRows(list, get, key, dir)) groups.set(lootKind(d), [...(groups.get(lootKind(d)) || []), d]);
  const sumOf = rows => rows.reduce((t, d) => t + d.total, 0), all = [...groups].sort((a, b) => sumOf(b[1]) - sumOf(a[1]));
  if (all.length < 2 && list.length <= 5 || query()) return `<table>${head(cols, key, dir)}<tbody>${all.flatMap(g => g[1]).map(row).join("")}</tbody></table>`;
  return `<table>${head(cols, key, dir)}<tbody>${all.map(([name, rows]) => {
    const id = "g-" + name, open = !!folds[id], seen = [...new Set([...rows].sort((a, b) => b.total - a.total).map(dropThumb))].slice(0, 5);
    return `<tr class="group"><td colspan="3"><button data-f="fold-${id}" data-pick="fold" data-value="${id}" aria-expanded="${open}"><b>${name}</b><i>${rows.length}</i>${open ? "" : `<span class="peek">${seen.map(ic).join("")}</span>`}${CHEVRON}</button></td><td class="opt"></td><td class="price">${fine(sumOf(rows))}p</td></tr>${open ? rows.map(row).join("") : ""}`;
  }).join("")}</tbody></table>`;
}
function unsold(list) {
  const groups = new Map();
  for (const d of list) {
    const [, qty, name] = d.ref.match(/^([\d,]+)x? (.+)$/i) || [0, "1", d.ref];
    groups.set(name, [...(groups.get(name) || []), {d, qty: +qty.replace(/,/g, "")}]);
  }
  return [...groups].map(([name, rows]) => `<span>${ic(dropThumb(rows[0].d))}${esc(rows.length > 1 ? name : rows[0].d.ref)}<i>${rows.length > 1 ? "about " + num(rows.reduce((t, r) => t + r.d.count * r.qty, 0), 1) : perRun(rows[0].d)}</i></span>`);
}
function table(cols, list, row, {sort, get = (x, k) => x[k], top, short = SHORT, tail = "", total = list.length, full = false, sure = () => true, last, cards = false}) {
  const key = view.sort || sort, dir = view.sort ? view.dir : -1;
  const all = sortRows(list, get, key, dir), sorted = last ? [...all.filter(x => !last(x)), ...all.filter(last)] : all;
  const best = top && !query() && key === sort && dir === -1 && sorted.length > LEAD ? sorted.filter(x => sure(x) && get(x, sort) > 0).slice(0, LEAD) : [];
  const three = best.length === LEAD ? best : [], lead = cards ? [] : three;
  const rest = sorted.filter(x => !lead.includes(x)), open = full || view.all || query(), shown = open ? rest : rest.slice(0, short - lead.length);
  return (three.length ? (cards ? tops : podium)(three.map(top)) : "")
    + `<table>${head(cols, key, dir)}<tbody>${shown.map(row).join("")}${open ? tail : ""}</tbody></table>`
    + (!open && total > shown.length + lead.length ? `<button id="more" class="plain" data-f="more">Show all ${total}</button>` : "");
}

const select = (key, options, value, label) => `<select data-f="t-${key}" data-set="${key}" aria-label="${label}">${options.map(([k, n]) => `<option value="${k}" ${String(value) === String(k) ? "selected" : ""}>${n}</option>`).join("")}</select>`;
const seg = (key, options, value, label) => `<div class="seg" role="group" aria-label="${label}">${options.map(([k, n, c]) => `<button data-f="t-${key}-${k}" data-pick="${key}" data-value="${k}" aria-pressed="${String(value) === String(k)}">${c ? (key === "kind" && KIND_ICONS[k] ? mi(KIND_ICONS[k], c) : dot(c)) : ""}${n}</button>`).join("")}</div>`;
const check = (key, text) => `<label><input type="checkbox" data-f="t-${key}" data-set="${key}" ${filters[key] ? "checked" : ""}>${text}</label>`;
const squadSelect = (f, squad = settings.squad) => f && Calc.soloOnly(f.id) ? "" : seg("squad", [[1, "Solo"], [4, "Squad"]], squad, "Squad");
const stateSelect = () => select("state", STATES.map((s, i) => [i, s + " relics"]), settings.state, "Relic refinement");
const timeInput = (id, value, label) => `<input type="number" min="0.5" max="600" step="0.5" data-time="${esc(id)}" data-f="m-${esc(id)}" value="${+value.toFixed(2)}" aria-label="${esc(label)}">`;
const DRONES = "estimated drone kills", GUESSED = "estimated time";

function section() {
  const tab = PARENT[view.tab] || (isSyn() ? "top" : view.tab);
  return {tab, main: Object.keys(SUB_PAGES).find(k => SUB_PAGES[k].some(([s]) => s === tab)) || tab};
}
function renderNav() {
  const {tab, main} = section(), here = on => on ? ' class="on" aria-current="page"' : "";
  const hits = wishBadge();
  put($("nav"), Object.entries(NAV).map(([k, [name, path]]) => `<button${here(main === k)} data-f="${k}"${k === "runs" && clockStart ? ` aria-label="${name}"` : ""}>${icon(path)}<span${k === "runs" && clockStart ? ` data-time="1"${clockStart < 0 ? ' class="held"' : ""}` : ""}>${k === "runs" && clockStart ? "" : name}</span>${k === "relics" ? hits : ""}</button>`).join(""));
  tick();
  const strip = $("sub")._html;
  $("sub").hidden = !SUB_PAGES[main];
  put($("sub"), (SUB_PAGES[main] || []).map(([k, name]) => `<button${here(tab === k)} data-f="${k}">${name}${k === "wishes" ? hits : ""}</button>`).join(""));
  const on = strip !== $("sub")._html && $("sub").querySelector(".on");
  if (on) $("sub").scrollLeft = on.offsetLeft + on.offsetWidth - $("sub").clientWidth;
  $("gear").classList.toggle("on", tab === "setup");
}
const farmColor = f => f.kind === "fissure" && TIER_COLORS[f.tier] || FARM_COLORS[f.kind];
function skyColor() {
  if (Object.hasOwn(SYN, view.tab)) return SYN[view.tab].c;
  const f = data && market && (view.tab === "farm" ? !isActivity(view.id) && runFarm(view.id) : view.tab === "general" ? heroShown : null);
  return f ? farmColor(f) : {weekly: "#ee7d70", activity: "#ee7d70", baro: "#7fd3e6", arcanes: "#b9a6f0", pack: "#b9a6f0", runs: "#8fd18f", history: "#8fd18f", wishes: "#f2b78a", mastery: "#8fc6dc", area: "#8fc6dc"}[view.tab] || "#f0bf69";
}

function renderHub() {
  if (view.tab !== "top" || query()) return put($("hub"), "");
  const good = items.filter(liquid).sort(byWorth);
  const list = Object.keys(SYN).filter(k => !SECRET.includes(k)).map(k => {
    const best = good.filter(i => sold(i, k)).slice(0, 5);
    return {k, v: best.length ? best.reduce((t, i) => t + i.per1k, 0) / best.length : null};
  }).sort((a, b) => (b.v ?? -1) - (a.v ?? -1));
  if (rank.length && $("hub").matches(":hover")) list.sort((a, b) => rank.indexOf(a.k) - rank.indexOf(b.k));
  rank = list.map(x => x.k);
  const max = Math.max(...list.map(x => x.v || 0));
  put($("hub"), note("Platinum per 10,000 standing, average of the five best items") + `<div class="tiles">${list.map(({k, v}) =>
    `<button data-f="${k}" style="--c:${SYN[k].c}"><span>${SYN[k].name}</span><b>${v == null ? '<span class="dim">—</span>' : worth(v) + "p"}</b><s><u style="width:${max ? 100 * (v || 0) / max : 0}%"></u></s></button>`).join("")}</div>${SECRET.map(k => `<button class="secret" data-f="${k}">${SYN[k].name}<span>classified</span></button>`).join("")}<h2>Best buys</h2>`);
}

const pathName = f => f.hard ? "Steel Path" : f.kind === "log" || ["Arbitration", "Sortie", "Nightmare"].includes(f.mode) ? "" : "Normal";
const pathSeg = (f, any) => {
  const twin = f && (f.twin ? farms().find(x => x.id === f.twin) : any && f.pair && runFarm(f.pair)), [plain, steel] = f && f.hard ? [twin, f] : [f, twin];
  return twin ? seg("twin", [[plain.id, "Normal"], [steel.id, "Steel Path"]], f.id, "Difficulty") : "";
};
const leftTime = (until, word = " left", late = until - nowSec() < 900) => `<span class="${late ? "warn" : "left"}">${span(until - nowSec())}${word}</span>`;
const farmLeft = (f, word) => leftTime(f.until, word, f.until - nowSec() < 900 || !fitFarm(f));
const estimatedDrones = f => f.killed === "Shield Drone" && !(settings.kills[f.id] > 0);
function farmMeta(f, places = true, timed = true) {
  const path = f.hard ? "<mark>Steel Path</mark>" : "";
  const left = f.over ? '<span class="warn">over</span>' : f.open && f.until ? farmLeft(f) : !f.open && f.from ? `in ${span(f.from - nowSec())}` : f.noFissure ? "no such fissure right now" : "";
  const where = places && f.kind === "mission" && f.places.length === 1 ? esc(f.places[0].replace(/^.*\((.*)\)$/, "$1")) : places && f.kind !== "bounty" ? esc(f.places[0] || "") + (f.places.length > 1 ? ` and ${f.places.length - 1} more` : "") : "";
  if (places && timed && PHONE.matches) return [path, where && `<span class="where">${where}</span>`, left || (Calc.guessed(f, timing()) ? GUESSED : "")];
  return [path, where && `<span class="where">${where}</span>`, f.avail === "daily" ? "once a day" : f.avail === "once" ? "once per alert" : f.avail === "nightmare" ? "once per planet every 8 h" : f.places.some(p => p.endsWith("(Fornax)")) ? "missions change every 2 h" : "", f.average ? "average of all rotations" : f.rot ? `rotation ${f.rot} now` : "", places && timed && f.stops ? `leave after ${count(f.rounds, "round")}` : "", timed || !f.open ? left : "", Calc.guessed(f, timing()) ? GUESSED : "", !places && estimatedDrones(f) ? DRONES : ""];
}
const fitFarm = f => Calc.fitted(f, nowSec());
const farmLink = f => openButton("farm/" + f.id, farmName(f), f.cut ? f.rounds : 0);
const farmTexts = new WeakMap();
function farmText(f) {
  if (!farmTexts.has(f)) farmTexts.set(f, {name: Calc.fold(farmName(f)), text: Calc.fold([typeName(f), f.mode, f.tier || "", f.hard ? "steel path" : "", ...(f.places || [])].join(" ")),
    drops: Calc.fold([...(f.best || []).map(r => r.name), ...allDrops(f).map(dropName)].join(" "))});
  return farmTexts.get(f);
}
const findFarms = (q, list) => Calc.search(q, list, farmText);
const runs = f => f.stops ? f.stops.map(s => s.result) : [f.result];
const allDrops = f => runs(f).at(-1).drops;
const timeLeft = f => !f.open ? 0 : f.until && f.until > f.since ? Math.max(0, Math.min(1, (f.until - nowSec()) / (f.until - f.since))) : 1;
const traceNote = () => settings.state ? note(`Void Traces cover ${num(Calc.traceShare(settings) * 100)}% of ${STATES[settings.state]} relics`) : "";

const sureFarm = f => !Calc.guessed(f, timing());
const pricesReady = () => !market.total || market.done >= market.total * .8 || market.done > 0 && !!counted && counted.stuck;
function payList(f, r = f.result) {
  const list = r.drops.filter(d => d.total > 0).sort((a, b) => b.total - a.total).slice(0, 4);
  const each = d => d.type === "i" ? priceOf(d.ref) : d.skip && d.sell ? d.sell : d.each;
  return list.length ? `<div class="pays"><h2>What pays<span>per run</span></h2>${list.map(d => `<div><span>${ic(dropThumb(d))}${esc(d.type === "r" ? d.ref + " relic" : dropName(d))}<i>${perRun(d)}${each(d) == null ? "" : ` at ${fine(each(d))}p`}${d.relic ? ", " + esc(d.relic) + " relic" : ""}</i>${d.type === "c" && d.tier ? `<em>${esc(lootNamesOf(d.tier))}</em>` : ""}</span><b>${fine(d.total)}p</b><s><u style="width:${(100 * d.total / list[0].total).toFixed(1)}%"></u></s></div>`).join("")}</div>` : "";
}
function roundFacts(f, rounds, r) {
  const cracked = f.kind === "fissure" && f.tier === "Requiem" ? (r.drops.find(d => d.type === "c") || {count: 1}).count : 0;
  return [...(rounds ? [[count(rounds, "round"), "leave after"]] : []), ...(cracked ? [[fine(cracked), cracked === 1 ? "relic used" : "relics used"]] : [])];
}
const farmHero = f => ({...farmFace(f), color: farmColor(f), name: farmLink(f), meta: farmMeta(f, true, false), value: fine(f.result.perHour) + "p", unit: "platinum per hour", extra: payList(f),
  facts: [[fine(f.result.value) + "p", "per run"], [fine(f.result.minutes) + " min", "run"], ...roundFacts(f, f.stops ? f.rounds : 0, f.result), ...(f.open && f.until ? [[farmLeft(f, ""), "left"]] : [])]});

const TYPED = ["", "mission", "fissure"];
const isClosed = f => !f.open || f.until <= nowSec();
const podiumFarm = f => !isClosed(f) && sureFarm(f) && fitFarm(f);
function pageFarms() {
  const q = query(), found = q && new Set(findFarms(q, farms()));
  const shown = farms().filter(f => (!view.kind || f.kind === view.kind) && (filters.path ? f.hard === (filters.path === "steel") : q || !f.weaker));
  const types = TYPED.includes(view.kind) ? [...new Set(shown.map(f => typeName(f)))].sort((a, b) => a.localeCompare(b, "en")) : [], mode = TYPED.includes(view.kind) ? view.mode : "";
  if (mode && !types.includes(mode)) types.unshift(mode);
  put($("tools"), seg("kind", [["", "All"], ...Object.entries(FARM_KINDS).map(([k, n]) => [k, n, "currentColor"])], view.kind, "Type")
    + squadSelect(mode && shown.filter(f => typeName(f) === mode).every(f => Calc.soloOnly(f.id)) && shown.find(f => typeName(f) === mode)) + foldTools("filters", "Filters", (types.length ? `<select data-f="t-mode" data-set="mode" aria-label="Mission type"><option value="">All mission types</option>${types.map(t => `<option value="${esc(t)}" ${t === mode ? "selected" : ""}>${esc(t)} (${shown.filter(f => typeName(f) === t).length})</option>`).join("")}</select>` : "")
    + stateSelect() + seg("path", [["", "All"], ["normal", "Normal"], ["steel", "Steel Path"]], filters.path, "Difficulty"), !!mode + !!settings.state + !!filters.path));
  const list = shown.filter(f => (!mode || typeName(f) === mode) && (!found || found.has(f))).map(f => fitFarm(f) || f);
  const max = Math.max(...list.map(f => f.result.perHour), 0);
  const top = f => ({...farmHero(f), part: timeLeft(f), brief: farmMeta(f, true, false), meta: farmMeta(f)});
  const row = f => `<tr>${cell(farmTile(f), farmLink(f), farmMeta(f))}
    <td class="opt">${fine(f.result.value)}p</td><td class="opt dim">${fine(f.result.minutes)}</td><td class="worth">${bar(f.result.perHour, max, fine(f.result.perHour) + "p", farmColor(f))}</td></tr>`;
  const priced = pricesReady();
  put($("tbl"), traceNote() + (list.length ? table([["name", "Farm"], ["value", "Per run", "opt"], ["minutes", "Minutes", "opt"], ["perHour", "Platinum per hour"]], list, row,
    {sort: "perHour", top: priced && top, sure: podiumFarm, last: isClosed, get: (f, k) => k === "name" ? farmName(f) : f.result[k]}) : priced || q ? empty("Nothing found") : GHOST));
}

function pageResources() {
  const q = query(), name = RESOURCES.includes(view.id) ? view.id : RESOURCES[0], all = resourceFarms(name), found = q && new Set(findFarms(q, all)), phone = PHONE.matches;
  const meta = f => [...farmMeta(f), name === "Vitus Essence" && estimatedDrones(f) ? DRONES : ""], link = f => openButton("farm/" + f.id, farmName(f), f.stops && f.rounds);
  put($("tools"), seg("resource", RESOURCES.map(r => [r, ic(weekThumb(r)) + r]), name, "Resource") + squadSelect()
    + (name === "Vitus Essence" ? '<button class="plain" data-f="schedule" data-go="arbitrations">Arbitrations</button>' : seg("path", [["", "All"], ["normal", "Normal"], ["steel", "Steel Path"]], filters.path, "Difficulty")));
  const amount = r => Calc.resourcePerHour(r, name), fit = f => { const x = Calc.fitted(f, nowSec(), amount); return !x || x === f ? f : {...x, resource: amount(x.result)}; };
  const list = all.filter(f => (!found || found.has(f)) && (name === "Vitus Essence" || !filters.path || f.hard === (filters.path === "steel"))).map(fit);
  const max = Math.max(...list.map(f => f.resource), 0), priced = pricesReady(), pays = f => f.result.perHour >= .05;
  const top = f => ({...farmHero(f), name: link(f), extra: "", part: timeLeft(f), brief: meta(f), meta: [...meta(f), pays(f) ? fine(f.result.perHour) + "p per hour" : ""], value: fine(f.resource) + ic(weekThumb(name)), unit: `${name} per hour`,
    facts: [...(pays(f) ? [[fine(f.result.perHour) + "p", "platinum per hour"]] : []), [fine(f.result.minutes) + " min", "run"]]});
  const row = f => `<tr>${cell(farmTile(f), link(f), meta(f))}
    <td class="opt dim">${fine(f.result.minutes)}</td><td>${fine(f.result.perHour)}p</td><td class="worth">${bar(f.resource, max, fine(f.resource) + ic(weekThumb(name)), farmColor(f))}</td></tr>`;
  const cols = [["name", "Farm"], ["minutes", "Minutes", "opt"], ["perHour", "Platinum per hour"], ["resource", phone ? "Per hour" : `${name} per hour`]];
  put($("tbl"), !list.length ? priced || q ? empty("Nothing found") : GHOST : (list.length === 1 && priced ? solo(top(list[0])) : table(cols, list, row,
    {sort: "resource", top: priced && top, sure: podiumFarm, last: isClosed, get: (f, k) => k === "name" ? farmName(f) : k === "resource" ? f.resource : f.result[k]})));
}

const VERDICT_COLORS = {run: "#8fd18f", good: "#8fd18f", squad: "#f0bf69", ok: "#c9d3d6", skip: "#ee7d70", "": "#8c9ba0"};
const verdictTag = v => v ? `<b style="color:${VERDICT_COLORS[v]}">${Arby.VERDICTS[v]}</b>` : "";
const inTime = from => from == null ? '<span class="dim">over 7 days</span>' : from <= nowSec() ? "now" : span(from - nowSec());
function pageArbitrations() {
  put($("tools"), "");
  put($("tbl"), arbitrations(query()) || empty("Nothing found"));
}
function arbitrations(q) {
  const rows = (market.live || NO_LIVE).arbitrations, t = nowSec(), now = Arby.current(rows, t), hit = s => !q || s.toLowerCase().includes(q);
  const slot = (s, when) => `<div class="slot">${placeTile(s.node, s.mode, modeIcon(s.mode, VERDICT_COLORS[s.verdict]))}${goal(VERDICT_COLORS[s.verdict], "", s.node, when, `${verdictTag(s.verdict)}<span>${esc(s.mode)}</span>`)}</div>`;
  const soon = Arby.next(rows, t, ["run", "good"], 3);
  const live = q || !rows || !rows.length ? "" : `<div class="slots"><div>${now ? `<h2>Arbitration now</h2>${slot(now, leftTime(now.until))}` : ""}</div><div><h2>Next worth running</h2>${soon.map(s => slot(s, "in " + span(s.from - t))).join("")}</div></div>`;
  const types = Arby.TYPES.filter(([type, , why]) => hit(type) || hit(why));
  const all = Arby.maps(rows, t).filter(m => hit(m.node + " " + m.mode)).sort((a, b) => Arby.ORDER.indexOf(b.verdict) - Arby.ORDER.indexOf(a.verdict)), maps = q || folds.maps ? all : all.filter(m => ["run", "good"].includes(m.verdict));
  return live
    + (types.length ? `<h2>Mission types</h2><table><thead><tr><th>Mission</th><th>Verdict</th></tr></thead><tbody>${types.map(([type, v, why]) => `<tr>${cell(modeIcon(type, VERDICT_COLORS[v]), plainName(type), [esc(why)])}<td>${verdictTag(v)}</td></tr>`).join("")}</tbody></table>` : "")
    + (maps.length ? `<h2>Maps</h2>${note('Vitus per full run of an experienced squad. Ratings: <a href="https://arbi.guide/" target="_blank" rel="noopener">arbi.guide</a>, schedule: <a href="https://browse.wf/arbys" target="_blank" rel="noopener">browse.wf</a>')}<table><thead><tr><th>Map</th><th class="opt">Vitus per run</th><th>Next</th><th>Verdict</th></tr></thead><tbody>${maps.map(m =>
      `<tr>${cell(placeTile(m.node, m.mode, modeIcon(m.mode, VERDICT_COLORS[m.verdict])), plainName(m.node), [m.mode, m.level && m.level.toLowerCase(), m.tip])}<td class="opt">${m.vitus.replace("-", "–") || '<span class="dim">—</span>'}</td><td>${inTime(m.from)}</td><td>${verdictTag(m.verdict)}</td></tr>`).join("")}</tbody></table>${q ? "" : foldMore("maps", `Show all ${all.length}`)}` : "");
}

function pageFarm() {
  const f = isActivity(view.id) ? null : runFarm(view.id), q = query();
  if (!f) {
    put($("tools"), "");
    return put($("tbl"), empty("This farm is over"));
  }
  const label = f.time ? "Minutes per run" : f.rounds > 1 || f.stops ? "Minutes per round" : "Minutes per mission";
  const stop = f.stops && (f.stops.find(s => s.rounds === view.stop) || f.stops.find(s => s.rounds === f.rounds));
  put($("tools"), pathSeg(f) + squadSelect(f)
    + (stop ? select("stop", f.stops.map(s => [s.rounds, `Leave after ${count(s.rounds, "round")}: ${s.rotations}${s.rounds === f.rounds ? ", best" : ""}`]), stop.rounds, "When to leave") : "")
    + `<button class="plain" data-f="log" data-go="runs/${esc(f.id)}">Log a run</button>` + (f.mode === "Arbitration" ? '<button class="plain" data-f="schedule" data-go="arbitrations">Schedule</button>' : "") + foldTools("adjust", "Adjust", stateSelect() + (f.variants && Calc.hasBonus(f) ? `<label><input type="checkbox" data-f="t-bonus" data-set="bonus" ${settings.bonus ? "checked" : ""}>All bonus objectives</label>` : "")
    + `<label>${label}${timeInput(Calc.timeKey(f.id, settings), f.time ? Calc.runMinutes(f, timing()) : Calc.minutes(f.mode, timing(), f.id, f.hard), label)}</label>`
    + (f.kills ? `<label>${esc(f.killed)} kills<input type="number" min="1" max="5000" step="1" data-kills="${esc(f.id)}" data-f="k-${esc(f.id)}" value="${Calc.killsOf(f, settings)}"></label>` : "")
    + `<a class="plain" data-f="wiki" href="https://wiki.warframe.com/w/${encodeURI(wikiPage(f))}" target="_blank" rel="noopener">Wiki</a>`));
  const r = stop ? stop.result : f.result, rounds = stop ? stop.rounds : f.rounds;
  const opening = r.minutes - r.run - r.selling, spent = [opening > 0.05 ? `${fine(opening)} opening relics` : "", r.selling > 0.05 ? `${fine(r.selling)} selling` : ""].filter(Boolean);
  const facts = [[fine(r.value) + "p", "per run"], [fine(r.minutes) + " min", spent.length ? `run, ${spent.join(", ")}` : "run"], ...(r.trades >= 0.05 ? [[fine(r.trades), "trades"]] : []), ...roundFacts(f, rounds > 1 ? rounds : 0, r)];
  const about = traceNote() + solo({...farmFace(f), color: farmColor(f), extra: payList(f, r), meta: [f.places.length ? `<span class="where">${f.places.map(esc).join(", ")}</span>` : "", ...farmMeta(f, false)], value: fine(r.perHour) + "p", unit: "platinum per hour", facts});
  let relics = "";
  if (f.best) {
    const best = relicsToOpen(f), max = Math.max(...best.map(x => x.value), 0), rows = best.filter(x => x.name.toLowerCase().includes(q));
    const row = x => `<tr>${cell(relicThumb(x.name), openButton("relic/" + x.name, x.name), [mainPrize(x.name), x.own ? `<span class="have">you have ${num(x.own)}</span>` : ""])}<td class="worth">${bar(x.value, max, fine(x.value) + "p", TIER_COLORS[f.use])}</td></tr>`;
    relics = rows.length ? `<h2>Relics to open</h2>` + table([["name", "Relic"], ["value", "Average per opening"]], rows, row, {sort: "value", short: 5, get: (x, k) => k === "value" && !view.sort && x.own ? x.value + 1e6 : x[k]}) : "";
  }
  const cracked = r.drops.find(d => d.type === "c" && d.tier), inside = cracked ? lootOf(cracked.tier).filter(w => w.name.toLowerCase().includes(q)) : [];
  const loot = inside.length ? `<div class="headrow"><h2>Inside ${esc(cracked.tier === "Requiem" ? cracked.ref : cracked.tier)} relics</h2>${cracked.tier === "Requiem" ? seg("requiem", REQUIEMS.filter(n => data.relics[n]).map(n => [n, ic(relicThumb(n)) + n.replace("Requiem ", "")]), cracked.ref, "Requiem relic") : ""}</div><div class="res">${(folds.loot || q ? inside : inside.slice(0, 8)).map(w => `<span>${ic(insideThumb(w))}${w.qty > 1 ? num(w.qty) + " " : ""}${esc(w.name)}<i>${share(w.chance)}${w.slug && priceOf(w.slug) != null ? `, ${fine(priceOf(w.slug))}p` : ""}</i></span>`).join("")}</div>${inside.length > 8 && !q ? foldMore("loot", `Show all ${inside.length}`) : ""}` : "";
  const rows = r.drops.filter(d => (d.type !== "x" || d.relic) && dropName(d).toLowerCase().includes(q));
  const rest = unsold(r.drops.filter(d => d.type === "x" && !d.relic));
  const row = d => {
    const item = d.type === "i", price = item ? priceOf(d.ref) : d.skip && d.sell ? d.sell : d.each, sales = item ? salesOf(d.ref) : null, full = d.full;
    const hint = d.type === "r" || d.relic ? (d.relic ? `${esc(d.relic)} relic, ` : "") + (!d.skip ? "value when opened" : d.sell ? "sell it unopened" : "not worth opening") : d.type === "c" ? d.tier ? esc(lootNamesOf(d.tier)) : "" : full ? `sold at rank ${full.rank} for ${num(full.price)}p, takes ${full.copies}` : price != null && price < settings.minPrice ? "cheap, counted in part" : "";
    const slow = item && d.share < .5 ? "drops faster than it sells" : "";
    const name = d.type === "r" ? openButton("relic/" + d.ref, d.ref + " relic") : item ? marketLink(d.ref, dropName(d)) : plainName(dropName(d));
    return `<tr>${cell(dropThumb(d), name, [d.rots.size ? `rotation ${[...d.rots].sort().join(", ")}` : "", item && !full ? askNote(d.ref) : "", hint, slow])}
      <td>${perRun(d)}</td><td>${plat(price)}</td><td class="opt dim">${sales == null ? "" : num(sales, 1)}</td><td class="price">${fine(d.total)}p</td></tr>`;
  };
  put($("tbl"), about + (q || !runLog.some(r => r.farm === f.id) ? "" : runBoard(f) + fold("rundrops", "Your drops", dropTable(f))) + loot + ((loot || !q && runLog.some(r => r.farm === f.id)) && rows.length ? "<h2>Drops</h2>" : "") + (rows.length ? lootTable([["name", "Drop"], ["count", "Amount"], ["each", "Price"], ["sales", "Sold per day", "opt"], ["total", "Platinum"]], rows, row,
    {sort: "total", get: (d, k) => k === "name" ? dropName(d) : k === "sales" ? salesOf(d.ref) : k === "each" && d.type === "i" ? priceOf(d.ref) : d[k]}) : relics || loot ? "" : empty("Nothing found")) + relics
    + (rest.length && !q ? `<h2>Not sold for platinum</h2><div class="res">${(folds.rest ? rest : rest.slice(0, 8)).join("")}</div>${rest.length > 8 ? foldMore("rest", `Show all ${rest.length}`) : ""}` : "") + undoBox());
}

function mainPrize(name) {
  const best = data.relics[name].rewards.map(w => ({n: w[1], v: Calc.itemValue(w[0], farmCache.ctx)})).sort((a, b) => b.v - a.v)[0];
  return best && best.v ? `${esc(best.n)}, ${fine(best.v)}p` : "nothing valuable";
}

function pageRelics() {
  const q = query();
  farms();
  const own = ownedRelics();
  put($("tools"), relicTools(own));
  const list = Calc.relicRows(farmCache.ctx).filter(r => (filters.owned ? own.shown(r.name) : filters.vaulted || r.farmable) && (!q || r.name.toLowerCase().includes(q) || data.relics[r.name].rewards.some(w => w[1].toLowerCase().includes(q))));
  const max = Math.max(...list.map(r => r.steps[3]), 0);
  const name = r => openButton("relic/" + r.name, r.name), meta = r => [mainPrize(r.name), r.farmable ? "" : "vaulted"];
  const top = r => ({thumb: relicThumb(r.name), name: name(r), meta: meta(r), value: fine(r.steps[3]) + "p"});
  const row = r => `<tr>${cell(relicThumb(r.name), name(r), meta(r))}
    <td>${ownBox(r.name)}</td><td class="opt dim">${num(r.ducats)}</td><td class="opt">${fine(r.steps[0])}p</td><td class="worth">${bar(r.steps[3], max, fine(r.steps[3]) + "p", TIER_COLORS[r.tier])}</td></tr>`;
  put($("tbl"), ownedLine(own) + (list.length ? table([["name", "Relic"], ["own", "Owned"], ["ducats", "Ducats", "opt"], ["s0", "Intact", "opt"], ["s3", "Radiant"]], list, row,
    {sort: "s3", top, cards: true, get: (r, k) => k === "s0" ? r.steps[0] : k === "s3" ? r.steps[3] : k === "name" ? TIER_ORDER.indexOf(r.tier) + r.name : k === "own" ? ownOrder(r.name) : r[k]}) : empty(filters.owned && !q ? "No owned relics" : "Nothing found")));
}

function pageRelic() {
  const relic = Object.hasOwn(data.relics, view.id) && data.relics[view.id], q = query();
  put($("tools"), relic ? squadSelect() : "");
  if (!relic) return put($("tbl"), empty("No such relic"));
  const list = farms(), values = STATES.map((s, i) => fine(Calc.relicValue(view.id, i, farmCache.ctx)) + "p");
  const about = solo({thumb: relicThumb(view.id), meta: [mainPrize(view.id), relic.farmable ? "" : "vaulted", ownBox(view.id, true)], value: values[3], unit: "average per radiant relic", facts: [...[0, 1, 2].map(i => [values[i], STATES[i].toLowerCase()]), [num(Calc.relicDucats(view.id, 0, farmCache.ctx)), "ducats"]]});
  const rewards = relic.rewards.filter(w => w[1].toLowerCase().includes(q));
  const row = w => {
    const i = data.items[w[0]], name = (w[2] > 1 ? w[2] + " × " : "") + w[1];
    return `<tr>${cell(i && i.thumb, w[0] ? marketLink(w[0], name) : plainName(name), [i && i.ducats ? count(i.ducats, "ducat") : ""])}<td>${share(w[3][0] / 100)}</td><td>${share(w[3][3] / 100)}</td><td class="price">${plat(priceOf(w[0]))}</td><td class="opt dim">${salesOf(w[0]) == null ? "" : num(salesOf(w[0]), 1)}</td></tr>`;
  };
  const where = list.filter(f => !f.best && f.open && !(f.hard && f.twin)).flatMap(f => runs(f).flatMap(r => r.drops.filter(d => d.type === "r" && d.ref === view.id).map(d => ({f, d, each: r.run / d.count}))).sort((a, b) => a.each - b.each).slice(0, 1))
    .sort((a, b) => a.each - b.each).slice(0, 8);
  put($("tbl"), about + (rewards.length ? table([["name", "Reward"], ["c0", "Intact"], ["c3", "Radiant"], ["price", "Price"], ["sales", "Sold per day", "opt"]], rewards, row,
    {sort: "price", get: (w, k) => k === "name" ? w[1] : k === "c0" ? w[3][0] : k === "c3" ? w[3][3] : k === "price" ? priceOf(w[0]) : salesOf(w[0])}) : empty("Nothing found"))
    + "<h2>Where to farm it</h2>" + (where.length ? `<table>${head([["", "Farm"], ["", "Per run"], ["", "Minutes per relic"]])}<tbody>${where.map(({f, d, each}) =>
      `<tr>${cell(farmTile(f), openButton("farm/" + f.id, farmName(f)), farmMeta(f))}<td>${perRun(d)}</td><td>${num(each)}</td></tr>`).join("")}</tbody></table>` : empty("It does not drop anywhere right now")));
}

function pageBaro() {
  farms();
  const b = farmCache.ctx.live.baro, t = nowSec(), here = b && b.from <= t && b.until > t, q = query();
  put($("tools"), seg("baro", [["ducats", "Trade for ducats"], ["sell", "Sell for platinum"], ["all", "All prime parts"]], filters.baro, "What to do with prime parts"));
  const visit = {inner: icon(ICONS.baro), name: plainName(b && b.location || "Relay")};
  const about = here ? solo({...visit, part: (b.until - t) / (b.until - b.from), meta: [`leaves ${day(b.until)}`], value: span(b.until - t), unit: "until he leaves"})
    : b && b.from > t ? solo({...visit, part: 0, meta: [`arrives ${day(b.from)}`], value: span(b.from - t), unit: "until he arrives"}) : "";
  const goods = here ? b.goods.filter(g => g.name.toLowerCase().includes(q)).sort((x, y) => (priceOf(y.slug) ?? -1) - (priceOf(x.slug) ?? -1)) : [];
  const shop = goods.length ? `<h2>What he brought</h2><table>${head([["", "Item"], ["", "Ducats"], ["", "Credits", "opt"], ["", "Market price"]])}<tbody>${goods.map(g =>
    `<tr>${cell(g.thumb, g.slug ? marketLink(g.slug, g.name) : plainName(g.name), [])}<td>${num(g.ducats || 0)}</td><td class="opt dim">${num(g.credits || 0)}</td><td class="price">${plat(priceOf(g.slug))}</td></tr>`).join("")}</tbody></table><h2>Prime parts</h2>` : "";
  const list = Calc.ducatRows(farmCache.ctx).filter(r => (filters.baro === "all" || (filters.baro === "sell") === r.sell) && r.name.toLowerCase().includes(q));
  const row = r => `<tr>${cell(r.thumb, marketLink(r.slug, r.name), [filters.baro === "all" ? (r.sell ? "sell" : "trade") : ""])}<td class="price">${plat(r.price)}</td><td class="opt dim">${num(r.sales, 1)}</td><td>${num(r.ducats)}</td><td class="opt">${num(r.rate, 1)}</td></tr>`;
  put($("tbl"), about + shop + (list.length ? table([["name", "Part"], ["price", "Price"], ["sales", "Sold per day", "opt"], ["ducats", "Ducats"], ["rate", "Ducats per platinum", "opt"]], list, row,
    {sort: filters.baro === "ducats" ? "rate" : "price", short: 20}) : empty("Nothing found")));
}

const lootKey = d => d.type + ":" + d.ref;
const SHARD_ART = {"Crimson Archon Shard": "ArchonShardAmar", "Tauforged Crimson Archon Shard": "ArchonShardAmarMythicGlow", "Amber Archon Shard": "ArchonShardNira", "Tauforged Amber Archon Shard": "ArchonShardNiraMythicGlow", "Azure Archon Shard": "ArchonShardBoreal", "Tauforged Azure Archon Shard": "ArchonShardBorealMythicGlow",
  "Topaz Archon Shard": "ArchonShardOrange", "Tauforged Topaz Archon Shard": "ArchonShardOrangeMythicGlow", "Violet Archon Shard": "ArchonShardViolet", "Tauforged Violet Archon Shard": "ArchonShardVioletMythicGlow", "Emerald Archon Shard": "ArchonShardGreen", "Tauforged Emerald Archon Shard": "ArchonShardMythicGreenGlow"};
const OTHER_ITEMS = [...Object.keys(SHARD_ART), "Forma", "Riven Sliver", "Legendary Core", "Endo", "Kuva", "Exilus Adapter", "Aya"];
const ACTIVITIES = SHARD_SOURCES.map(t => t.name);
const activityCache = new Map();
const isActivity = id => id.startsWith("x:");
function activity(id) {
  if (!activityCache.has(id)) {
    const name = id.slice(2), t = weeklyByName(name);
    activityCache.set(id, {id, kind: "log", name, mode: name, places: [], rounds: 1,
      result: {perHour: 0, value: 0, minutes: 0, get drops() { return t ? weekDrops(t) : []; }}});
  }
  return activityCache.get(id);
}
const activities = () => [...new Set([...ACTIVITIES.map(n => "x:" + n), ...runLog.map(r => r.farm).filter(isActivity)])].map(activity);
const FISSURES = ["Lith", "Meso", "Neo", "Axi", "Requiem", "Omnia"];
function endedFarms(word) {
  const tier = FISSURES.find(t => t.toLowerCase() === word), cache = farms() && (farmCache.ended = farmCache.ended || {});
  return tier ? cache[tier] = cache[tier] || Calc.endedFissures(tier, farmCache.ctx, nowSec()) : [];
}
const runFarm = id => id && isActivity(id) ? activity(id) : farms().find(f => f.id === id) || endedFarms((String(id).match(/^f-([a-z]+)-/) || [])[1]).find(f => f.id === id);
function findDrop(name) {
  const text = Calc.fold(name), slug = Object.keys(data.items).find(k => Calc.fold(data.items[k].name) === text);
  if (slug) return {type: "i", ref: slug};
  const relic = Object.keys(data.relics).find(k => [Calc.fold(k), Calc.fold(k + " relic")].includes(text));
  return relic ? {type: "r", ref: relic} : {type: "x", ref: [...OTHER_ITEMS, ...runLog.flatMap(runLoot).filter(l => l[0] === "x").map(l => l[1])].find(n => Calc.fold(n) === text) || name.trim().slice(0, 60)};
}
const crackTier = f => f.kind === "fissure" ? f.tier : f.crack ? f.crack.tier || "Omnia" : "";
const tierNames = tier => tier === "Requiem" ? REQUIEMS.filter(n => data.relics[n]) : Object.keys(data.relics).filter(n => tier === "Omnia" ? ["Lith", "Meso", "Neo", "Axi"].includes(data.relics[n].tier) : data.relics[n].tier === tier);
const relicDrops = name => data.relics[name].rewards.map(([slug, label, qty]) => slug && data.items[slug] ? {type: "i", ref: slug} : {type: "x", ref: qty > 1 ? `${num(qty)} ${label}` : label});
function crackedRelic(f) {
  const tier = crackTier(f), names = tier ? tierNames(tier) : [];
  return tier === "Requiem" ? names.find(n => n === settings.requiem) || names[0] || "" : names.includes(draft.relic) ? draft.relic : "";
}
function runDrops(f) {
  const relic = crackedRelic(f), inside = relic ? relicDrops(relic) : [];
  const counted = Object.keys(draft.loot).filter(k => draft.loot[k] > 0).map(k => ({type: k[0], ref: k.slice(2)}));
  const past = runLog.filter(r => r.farm === f.id).flatMap(r => runLoot(r).map(([type, ref]) => ({type, ref})));
  const known = d => d.type === "x" || (d.type === "i" && Object.hasOwn(data.items, d.ref)) || (d.type === "r" && Object.hasOwn(data.relics, d.ref));
  return Calc.logDrops(allDrops(f).filter(known), [...past, ...inside, ...counted, ...draft.extra].filter(known));
}
const elapsed = () => (clockStart < 0 ? -clockStart : clockStart ? Math.max(0, Date.now() - clockStart) : 0) / 1000;
const localTime = d => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
const pad = n => String(Math.floor(n)).padStart(2, "0");

function wtsLine(run) {
  const parts = runLoot(run).map(([type, ref, n]) => {
    const slug = type === "r" ? (data.relics[ref] || {}).slug : type === "i" ? ref : null, item = slug && data.items[slug], price = slug ? priceOf(slug) : null;
    const name = type === "r" ? ref + " Relic" : item && item.name;
    return name && price >= Math.max(1, settings.minPrice) ? {text: `[${name}]${n > 1 ? " x" + n : ""} ${Math.round(price)}p`, price: price * n} : null;
  }).filter(Boolean).sort((a, b) => b.price - a.price);
  let line = "WTS";
  for (const p of parts) if ((line + " " + p.text).length <= 180) line += " " + p.text;
  return line === "WTS" ? "" : line;
}

function lootValue(type, ref, own, id = "") {
  farms();
  const ctx = Calc.ctxFor(id, farmCache.ctx);
  return type === "r" ? Math.max(Calc.relicSale(ref, ctx), Calc.openedValue(ref, own, ctx)) : type === "x" && ref === "Aya" ? Calc.ayaValue(ctx) : Calc.itemValue(ref, ctx, Calc.FARM_SALES);
}
function newDraft(id, kept) {
  const f = runFarm(id) || (draft && draft.f && draft.f.id === id ? draft.f : null), old = draft || {};
  return {...emptyDraft(f ? f.id : "", f, old), ...kept};
}
function openDraft(id) {
  const f = runFarm(id) || (draft && draft.f && draft.f.id === id ? draft.f : null), to = f ? f.id : "", all = readDrafts(), old = draft && !draft.page && draft.farm !== to ? draft : null;
  const kept = keptDraft(all, to), {from, minutes, moved} = Calc.moveMinutes(f && old && Calc.cleanDraft(old), kept);
  draft = {...newDraft(to, kept), minutes};
  if (moved && !heldDrafts.has(to)) {
    from ? all.farms[old.farm] = from : delete all.farms[old.farm];
    all.farms[to] = Calc.cleanDraft({...kept, minutes});
  }
  all.last = to;
  writeDrafts(all);
}
function openTwin(id) {
  const all = readDrafts();
  if (keptDraft(all, id)) return openDraft(id);
  if (!heldDrafts.has(draft.farm)) delete all.farms[draft.farm];
  writeDrafts(all);
  draft = {...draft, farm: id, f: runFarm(id)};
  storeDraft();
}
function draftValue(f) {
  return (f ? runDrops(f) : []).reduce((t, d) => t + (draft.loot[lootKey(d)] || 0) * lootValue(d.type, d.ref, d.own, f.id), 0) + (+draft.other || 0);
}
let picks = [], pickAt = 0;

function farmPicks(q) {
  const best = farms().filter(f => q.trim() || !f.weaker).sort((a, b) => b.result.perHour - a.result.perHour);
  if (q.trim()) {
    const open = new Set(best.map(f => f.id)), ended = Calc.fold(q).split(" ").flatMap(endedFarms).filter(f => !open.has(f.id) && !f.bare);
    const found = [...findFarms(q, [...activities(), ...best]), ...findFarms(q, ended)];
    return found.some(f => Calc.fold(farmName(f)) === Calc.fold(q)) ? found.slice(0, 30) : [...found.slice(0, 30), activity("x:" + q.trim().slice(0, 60))];
  }
  const recent = [...new Set([...runLog].sort((a, b) => b.date - a.date).map(r => r.farm))].map(runFarm).filter(Boolean).slice(0, 8);
  return [...new Set([...recent, ...activities(), ...best])].slice(0, 16);
}
function pickMeta(f, q) {
  const words = Calc.fold(q).split(" ").filter(w => w.length > 1), hit = p => words.some(w => (" " + Calc.fold(p)).includes(" " + w));
  const places = [...(f.kind === "bounty" ? [] : f.places || [])].sort((a, b) => hit(b) - hit(a));
  return [pathName(f), f.over ? "over" : "", (f.kind === "mission" && places.length === 1 ? places[0].replace(/^.*\((.*)\)$/, "$1") : places.slice(0, 2).join(", ")) + (places.length > 2 ? ` and ${places.length - 2} more` : "")].filter(Boolean).join(", ");
}

function showPicks(input, q = input.value) {
  const box = $("picks");
  if (!box) return;
  picks = farmPicks(q);
  const known = new Set(activities());
  pickAt = 0;
  box.innerHTML = picks.map((f, i) => `<button type="button" role="option" data-pickfarm="${esc(f.id)}" aria-selected="${i === 0}">${farmTile(f)}<span><span>${f.kind === "log" && !known.has(f) ? `Add “${esc(f.name)}”` : esc(farmName(f))}</span><i>${esc(pickMeta(f, q))}</i></span><b>${f.kind === "log" ? "" : fine(f.result.perHour) + "p"}</b></button>`).join("");
  box.scrollTop = 0;
  box.hidden = !box.innerHTML;
  input.setAttribute("aria-expanded", String(!box.hidden));
}

function movePick(step) {
  const items = $("picks").querySelectorAll("[data-pickfarm]");
  if (!items.length) return;
  pickAt = (pickAt + step + items.length) % items.length;
  items.forEach((b, i) => b.setAttribute("aria-selected", String(i === pickAt)));
  items[pickAt].scrollIntoView({block: "nearest"});
}

const runId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function dropRun(id) {
  const run = runLog.find(r => r.id === id);
  runLog = runLog.filter(r => r.id !== id);
  if (run && (run.synced || account.user)) {
    gone.add(id);
    saveGone();
  }
  return run || null;
}
function undoClock({clock: t, farm, minutes}) {
  freshClock();
  if (!clockStart) saveClock(t);
  if (farm === undefined) return;
  if (!draft || draft.page || draft.farm !== farm) {
    const all = readDrafts(), d = Calc.cleanDraft({...all.farms[farm], minutes});
    if (d) all.farms[farm] = d;
    return writeDrafts(all);
  }
  draft.minutes = minutes;
  storeDraft();
}
function undoDrop({run, by}) {
  if (runLog.some(r => r.id === run.id)) return;
  if (by) {
    dropRun(by);
    weekMove(run.farm.slice(2), by, run.id);
  }
  runLog = runLog.concat({...run, synced: false}).sort((a, b) => a.date - b.date);
  gone.delete(run.id);
  saveGone();
  saveRuns();
}
const undoText = () => undo.text || (undo.saved ? "Run saved" : undo.sold ? "Sale saved" : undo.by ? "Drop removed" : "Run deleted");
const undoBox = () => undo ? `<div class="row undo"><span class="who">${undoText()}</span><button class="plain" data-f="r-undo" data-act="undo">Undo</button></div>` : "";
function quickLog(name, loot, farm) {
  runLog.push({id: runId(), farm: farm || "x:" + name, name, ...(farm ? {mode: name, hard: false} : {}), date: Math.round(nowSec()), minutes: 0, rounds: 1, squad: settings.squad, state: settings.state, build: "", loot, other: 0, value: loot.reduce((s, l) => s + l[2] * l[3], 0), estimate: 0});
  saveRuns();
}
function addDrop(name) {
  const d = findDrop(name), key = lootKey(d);
  draft.extra.push(d);
  draft.loot[key] = (draft.loot[key] || 0) + 1;
  $("tbl")._html = null;
  storeDraft();
}
let savedAt = -Infinity;
function saveRun() {
  const f = draft.f, typed = $("tbl").querySelector("[data-newdrop]");
  if (!f) return;
  freshClock();
  if (typed && typed.value.trim()) addDrop(typed.value.trim());
  const minutes = +draft.minutes || (clockStart && !draft.page ? Calc.timerMinutes(elapsed()) : 0);
  const loot = runDrops(f).filter(d => draft.loot[lootKey(d)] > 0).map(d => [d.type, d.ref, draft.loot[lootKey(d)], lootValue(d.type, d.ref, d.own, f.id)]);
  const g = runEstimate(f), stop = g.stops && g.stops.find(s => s.rounds === (+draft.rounds || g.rounds));
  const before = {clock: clockStart, kept: Calc.cleanDraft(draft), held: heldDrafts.has(f.id), heldTime: heldClock};
  runLog.push({id: runId(), farm: f.id, name: farmName(f), mode: f.mode, hard: !!f.hard, date: Calc.runDate(draft.when, nowSec()),
    minutes, rounds: inBatch(f) ? missionCount(f) : +draft.rounds || f.rounds, ...(inBatch(f) && {missions: missionCount(f)}), squad: runSquad(f), state: runState(f), build: draft.build.trim().slice(0, 80),
    loot, other: +draft.other || 0, value: draftValue(f), estimate: (stop ? stop.result : g.result).perHour});
  const run = runLog.at(-1), stored = saveRuns();
  savedAt = performance.now();
  if (draft.page) return;
  undo = {...before, run, saved: true};
  const all = readDrafts();
  if (stored) {
    if (clockStart) saveClock(0);
    delete all.farms[f.id];
    writeDrafts(all);
  } else {
    if (all.farms[f.id]) heldDrafts.set(f.id, JSON.stringify(all.farms[f.id]));
    if (clockStart) {
      heldClock = true;
      clockKept = false;
      clockStart = 0;
    }
  }
  draft = {...newDraft(f.id), squad: draft.squad, state: draft.state};
}
function exportRuns() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(runLog, null, 1)], {type: "application/json"}));
  const a = document.createElement("a");
  a.href = url;
  a.download = `forge-of-tau-runs-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function undoSave({run, clock: t, kept, held, heldTime}) {
  const id = run.farm, here = draft && !draft.page && draft.farm === id, away = heldDrafts.has(id) && held && !here;
  const base = Calc.undoDraft(kept, keptDraft(readDrafts(), id)), next = base && Calc.undoDraft(base, here ? draft : null);
  if (!next || away) return;
  savedAt = -Infinity;
  if (!held) heldDrafts.delete(id);
  if (heldClock && !heldTime) {
    heldClock = false;
    clockKept = true;
  }
  dropRun(run.id);
  saveRuns();
  if (t) undoClock({clock: t});
  if (here) {
    draft = {...newDraft(id), ...next};
    return storeDraft();
  }
  const all = readDrafts(), text = Calc.cleanDraft(next);
  if (text) all.farms[id] = text;
  writeDrafts(all);
}
async function importRuns(file) {
  let list = null;
  try { list = JSON.parse(await file.text()); } catch (e) {}
  const known = new Set(runLog.map(r => r.id));
  const fresh = Array.isArray(list) ? list.filter(r => validRun(r) && cleanLoot(r) && !known.has(r.id) && known.add(r.id)) : [];
  fresh.forEach(r => gone.delete(r.id));
  saveGone();
  runLog = runLog.concat(fresh.map(({synced, ...r}) => r)).sort((a, b) => a.date - b.date);
  saveRuns();
  runNote = Array.isArray(list) ? `Imported ${count(fresh.length, "run")}` : "This file has no runs";
  renderMain();
}
let runNote = "", signNote = "";

const lastRun = f => f && runLog.filter(r => r.farm === f.id).at(-1);
const runSquad = f => Calc.soloOnly(f.id) ? 1 : draft.squad || (lastRun(f) || settings).squad;
const runState = f => {
  const last = lastRun(f);
  return draft.state !== "" ? draft.state : last && crackTier(f) && STATES[last.state] ? last.state : settings.state;
};
function runEstimate(f) {
  const squad = runSquad(f), state = runState(f);
  if (f.kind === "log" || squad === settings.squad && state === settings.state) return f;
  farms();
  const {ctx} = farmCache, key = squad + "/" + state, cache = farmCache.runs = farmCache.runs || {};
  if (!cache[key]) {
    const own = {...settings, squad, state};
    cache[key] = {ctx: {...ctx, settings: {...own, learned: Calc.learnTimes(runLog, own, data.farms)}}, ended: {}};
    cache[key].list = Calc.allFarms(cache[key].ctx, nowSec());
  }
  const {list, ended} = cache[key], tier = FISSURES.find(t => f.id.startsWith("f-" + t.toLowerCase() + "-")), same = x => x.id === f.id;
  return list.find(same) || tier && (ended[tier] = ended[tier] || Calc.endedFissures(tier, cache[key].ctx, nowSec())).find(same) || f;
}
const DROPS = 8;
const inBatch = f => f.kind !== "log" && !f.stops && f.rounds === 1;
function relicsOpened(f) {
  const tier = crackTier(f);
  if (!tier) return 0;
  const base = new Set(allDrops(f).map(lootKey)), whole = new Set(tierNames(tier).flatMap(relicDrops).map(lootKey));
  return Object.entries(draft.loot).reduce((t, [key, n]) => t + (whole.has(key) && !base.has(key) ? +n || 0 : 0), 0);
}
const missionCount = f => inBatch(f) ? Math.round(+draft.rounds) || Math.min(200, relicsOpened(f)) || 1 : 1;
function lootFields(f, drops) {
  const tier = crackTier(f), relic = tier && crackedRelic(f), inside = new Set(relic ? relicDrops(relic).map(lootKey) : []);
  const base = new Set(tier ? allDrops(f).map(lootKey) : []), whole = new Set(tier ? tierNames(tier).flatMap(relicDrops).map(lootKey) : []);
  const past = new Set(runLog.filter(r => r.farm === f.id).flatMap(r => runLoot(r).map(([type, ref]) => lootKey({type, ref}))));
  const got = d => draft.loot[lootKey(d)] > 0, worthOf = d => lootValue(d.type, d.ref, d.own, f.id);
  const added = new Set(draft.extra.map(lootKey)), fromRelic = d => inside.has(lootKey(d)) || (got(d) || added.has(lootKey(d))) && whole.has(lootKey(d)) && !base.has(lootKey(d));
  const other = d => !fromRelic(d) && (base.has(lootKey(d)) || !whole.has(lootKey(d)));
  const tile = d => {
    const key = esc(lootKey(d)), name = esc(d.type === "r" ? d.ref + " relic" : dropName(d)), price = worthOf(d);
    const step = (act, sign, label) => `<button class="plus" data-f="${act[0]}-${key}" data-act="${act}" data-arg="${key}" aria-label="${label} one ${name}">${sign}</button>`;
    return `<div class="drop"><span class="well">${pic(dropThumb(d))}</span><div><b>${name}</b>${d.type === "x" && !price ? "" : `<i>${fine(price)}p${d.type === "i" && Math.abs(price / priceOf(d.ref) - 1) < .25 && askNote(d.ref) ? `, ${askNote(d.ref)}` : ""}</i>`}</div>${got(d) ? step("minus", "−", "Remove") + `<input type="number" min="0" max="9999" step="1" data-loot="${key}" data-f="l-${key}" value="${draft.loot[lootKey(d)]}" aria-label="${name}">` : ""}${step("plus", "+", "Add")}</div>`;
  };
  const tiles = list => list.length ? `<div class="drops">${list.map(tile).join("")}</div>` : "";
  const {ranked, short} = Calc.shortDrops(tier ? drops.filter(other) : drops, got, d => past.has(lootKey(d)), f.kind !== "log" && worthOf, DROPS, d => added.has(lootKey(d)));
  const mission = tiles(folds.moreloot ? ranked : short) + (ranked.length > short.length ? foldMore("moreloot", `${ranked.length - short.length} more`) : "");
  const pick = tier === "Requiem" ? seg("requiem", tierNames(tier).map(n => [n, ic(relicThumb(n)) + n.replace("Requiem ", "")]), relic, "Requiem relic")
    : tier ? `<input type="text" list="relics" data-relic="1" data-f="t-relic" value="${esc(relic)}" placeholder="Choose a relic" aria-label="Relic"><datalist id="relics">${tierNames(tier).map(n => `<option value="${esc(n)}">`).join("")}</datalist>` : "";
  return (tier ? `<div class="headrow"><h2>From the relic</h2>${pick}</div>${tiles(drops.filter(fromRelic))}${mission ? "<h2>From the mission</h2>" + mission : ""}` : mission)
    + `<div class="row"><input type="text" maxlength="60" list="items" data-newdrop="1" data-f="t-newdrop" placeholder="Other item" aria-label="Other item"><datalist id="items">${itemNames()}</datalist><button class="plain" data-f="r-newdrop" data-act="newdrop">Add</button></div>`;
}
let ratePart = null;
const rateNow = () => {
  const minutes = +draft.minutes || (clockStart && !draft.page ? Calc.timerMinutes(elapsed()) : 0);
  return minutes > 0 ? fine(Calc.runRate({...ratePart, minutes}, settings.trade)) + "p per hour" + (ratePart.missions > 1 ? `, ${fine(minutes / ratePart.missions)} min per mission` : "") : "loot value";
};
function saveBar(f, drops) {
  const log = f.kind === "log", value = draftValue(f), runs = !draft.page, entered = drops.some(d => draft.loot[lootKey(d)] > 0) || +draft.minutes > 0 || +draft.other > 0 || clockStart && runs;
  ratePart = {value, missions: missionCount(f), loot: drops.map(d => [d.type, d.ref, draft.loot[lootKey(d)] || 0, lootValue(d.type, d.ref, d.own, f.id)])};
  return `<div class="save${runs ? " stuck" : ""}">${runs && undo ? `<div class="said" role="status"><span>${undoText()}</span><button class="plain" data-f="r-undo" data-act="undo">Undo</button></div>` : `<div>${sum(fine(value) + "p")}<div class="unit"><span data-rate="1"></span>${log ? "" : `<span class="opt">estimate ${fine(runEstimate(f).result.perHour)}p per hour</span>`}</div></div>`}<button class="plain${entered ? " go" : ""}" data-f="r-save" data-act="save">${entered ? "Save run" : "Nothing dropped"}</button></div>`;
}
const roundsOf = r => Calc.missionsOf(r) > 1 ? count(Calc.missionsOf(r), "mission") + (r.minutes ? `, ${fine(r.minutes / Calc.missionsOf(r))} min each` : "") : r.rounds > 1 ? count(r.rounds, "round") : "";
const lootForm = (f, drops) => lootFields(f, drops) + saveBar(f, drops);
let restoring = true;
function pageRuns() {
  if (draft && draft.page) {
    draft = runDraft;
    runDraft = null;
  }
  if (!view.id && restoring) {
    const all = readDrafts();
    if (all.last && runFarm(all.last) && (clockStart || keptDraft(all, all.last))) {
      view.id = all.last;
      history.replaceState(history.state, "", "#runs/" + encodeURIComponent(view.id));
    }
  }
  restoring = false;
  if (!draft || view.id !== draft.farm) openDraft(view.id);
  view.id = draft.farm;
  const list = farms(), f = draft.f = runFarm(draft.farm) || draft.f;
  const shown = f ? farmName(f) + (f.kind === "log" || list.some(x => x.id === f.id) ? "" : " (over)") : "";
  put($("tools"), `<div class="farmpick"><input type="text" data-f="t-runfarm" data-farmq="1" value="${esc(shown)}" placeholder="Choose a farm or activity" aria-label="Farm or activity" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="picks"><div class="picks" id="picks" role="listbox" hidden></div></div>` + pathSeg(f, true)
    + (!f ? "" : (f.kind === "log" ? "" : squadSelect(f, runSquad(f))) + (crackTier(f) ? select("state", STATES.map((s, i) => [i, s + " relics"]), runState(f), "Relic refinement") : "")));
  if (undo && undo.saved && undo.run.farm === draft.farm && !Calc.undoDraft(null, draft)) undo = null;
  const numberIn = (key, value, max, step) => `<input type="number" min="0" max="${max}" step="${step}" data-draft="${key}" data-f="d-${key}" value="${esc(value)}" aria-label="${key}">`;
  const field = (label, html) => `<label><span>${label}</span>${html}</label>`;
  const timer = `<section class="timer"><div><div class="clock${clockStart < 0 ? " held" : ""}" data-clock="1"></div>
    <div class="row">${clockStart ? `<button class="plain go" data-f="r-stop" data-act="stop">Stop</button><button class="plain" data-f="r-pause" data-act="pause">${clockStart < 0 ? "Resume" : "Pause"}</button>` : `<button class="plain go" data-f="r-start" data-act="start">Start</button>`}${clockStart ? `<button class="plain" data-f="r-reset" data-act="reset">Reset</button>` : ""}</div></div>${f ? `<div class="fields">${field("Minutes", numberIn("minutes", draft.minutes, 600, .5))}${f.stops || f.rounds > 1 ? field("Rounds", numberIn("rounds", draft.rounds || f.rounds, 200, 1)) : inBatch(f) ? field("Missions", numberIn("rounds", missionCount(f), 200, 1)) : ""}</div>` : ""}</section>`;
  let form = "", bar = "";
  if (f) {
    const builds = [...new Set(runLog.map(r => r.build).filter(Boolean))];
    const week = f.kind === "log" && market.live && market.live.archon && SHARDS[(market.live.archon.boss || "").replace(/^Archon /, "")];
    const first = d => week && d.ref.includes(week[0] + " Archon Shard") ? 1 : 0;
    const drops = runDrops(f).sort((a, b) => f.kind === "log" ? first(b) - first(a) : lootValue(b.type, b.ref, b.own, f.id) - lootValue(a.type, a.ref, a.own, f.id) || dropName(a).localeCompare(dropName(b), "en"));
    const set = [esc(draft.build), +draft.other > 0 ? `${fine(+draft.other)}p` : "", Date.parse(draft.when) ? day(Date.parse(draft.when) / 1000) : ""].filter(Boolean).join(", ");
    form = `<div class="lootform">${crackTier(f) ? "" : "<h2>Loot</h2>"}${lootFields(f, drops)}${foldHead("runmore", "More" + (folds.runmore || !set ? "" : ` <i>${set}</i>`), !!folds.runmore)}${folds.runmore ? `<div class="fields">
      ${field("Build", `<input type="text" maxlength="80" list="builds" data-draft="build" data-f="d-build" value="${esc(draft.build)}" aria-label="Build"><datalist id="builds">${builds.map(b => `<option value="${esc(b)}">`).join("")}</datalist>`)}
      ${field("Other loot, platinum", numberIn("other", draft.other, 100000, 1))}
      ${field("When", `<input type="datetime-local" data-draft="when" data-f="d-when" value="${esc(draft.when)}" max="${localTime(new Date())}" aria-label="When">`)}</div>` : ""}</div>`;
    bar = saveBar(f, drops);
  } else form = runLog.length ? "" : empty("Choose a farm or activity to log a run");
  const typed = $("tbl")._html ? ($("tbl").querySelector("[data-newdrop]") || {}).value : "";
  put($("tbl"), `<div class="runlog">${timer}${form}${runBoard(f, true)}</div>` + notesOf([fullNote()]) + (bar || undoBox()));
  const extra = $("tbl").querySelector("[data-newdrop]");
  if (extra && typed && !extra.value) extra.value = typed;
}
const notesOf = list => [...new Set(list)].filter(Boolean).map(t => note(esc(t))).join("");
const fullNote = () => syncNote === FULL ? FULL : "";
function pageHistory() {
  put($("tools"), "");
  put($("tbl"), (runLog.length ? `<section class="board">${factList(runFacts(runLog))}</section>` + runStats() : empty("No runs yet"))
    + `<div class="row files"><button class="plain" data-f="r-export" data-act="export" ${runLog.length ? "" : "disabled"}>Export</button><button class="plain" data-f="r-import" data-act="import">Import</button><input type="file" accept=".json,application/json" data-import="1" hidden></div>` + undoBox() + notesOf([runNote, fullNote()]));
}
function tick() {
  const t = elapsed(), c = $("tbl").querySelector("[data-clock]"), nav = $("nav").querySelector("[data-time]"), rate = ratePart && draft && $("tbl").querySelector("[data-rate]");
  if (c) c.innerHTML = `<b>${pad(t / 3600)}</b><i>:</i><b>${pad(t / 60 % 60)}</b><i>:</i><b>${pad(t % 60)}</b>`;
  if (nav) nav.textContent = `${Math.floor(t / 60)}:${pad(t % 60)}`;
  if (rate) rate.textContent = rateNow();
}
let itemOptions = null;
function itemNames() {
  if (!itemOptions || itemOptions.data !== data) itemOptions = {data, html: [...new Set([...OTHER_ITEMS, ...Object.values(data.items).map(i => i.name)])].map(n => `<option value="${esc(n)}">`).join("")};
  return itemOptions.html;
}
const runPath = r => isActivity(r.farm) ? "" : pathName({mode: r.mode || (runFarm(r.farm) || {}).mode, hard: typeof r.hard === "boolean" ? r.hard : /^f-.*-sp(-|$)/.test(r.farm) || !!(runFarm(r.farm) || {}).hard});
const lootName = (type, ref) => type === "r" ? ref + " relic" : type === "i" && Object.hasOwn(data.items, ref) ? data.items[ref].name : ref;
const lootThumb = (type, ref) => type === "x" || (type === "i" ? Object.hasOwn(data.items, ref) : Object.hasOwn(data.relics, ref)) ? dropThumb({type, ref}) : "icon:";
function dropTable(f) {
  const ids = f ? [f.id] : [...new Set([...runLog].sort((a, b) => b.date - a.date).map(r => r.farm))];
  const tile = (thumb, name, n, more) => `<li${n ? "" : ' class="none"'}><span class="well">${pic(thumb)}</span><b>${num(n)}</b><span>${esc(name)}</span>${more ? `<i>${more}</i>` : ""}</li>`;
  return ids.map(id => {
    const list = runLog.filter(r => r.farm === id);
    if (!list.length) return "";
    const s = Calc.dropStats(list, isActivity(id) && list.some(r => runLoot(r).some(l => Object.hasOwn(SHARD_ART, l[1]))) ? Object.keys(SHARD_ART).filter(n => list.some(r => runLoot(r).some(l => l[1].replace("Tauforged ", "") === n.replace("Tauforged ", "")))).map(ref => ({type: "x", ref})) : []);
    const enough = s.runs >= 10, shown = f || !runLink({farm: id}) ? s.drops : s.drops.slice(0, 8);
    const more = d => !d.runs ? "" : [enough ? share(d.rate) : "", d.since && (enough || isActivity(id)) ? `${count(d.since, "run")} ago` : ""].filter(Boolean).join(", ");
    if (!shown.length && !s.nothing) return "";
    return (f ? "" : `<h3>${esc([list.at(-1).name, runPath(list.at(-1))].filter(Boolean).join(", "))} <i>${count(s.runs, "run")}</i></h3>`)
      + `<ul class="got">${shown.map(d => tile(lootThumb(d.type, d.ref), lootName(d.type, d.ref), d.total, more(d))).join("")}${s.nothing ? tile("icon:", "Nothing", s.nothing, enough ? share(s.nothing / s.runs) : "") : ""}</ul>`;
  }).join("");
}
let selling = {id: "", runs: {}};
const soldSums = id => selling.runs[id] = selling.runs[id] || {};
const runTile = r => { const f = runFarm(r.farm); return f ? farmTile(f) : placeTile("", "", modeIcon(r.mode || r.name)); };
const runPlace = r => { const f = isActivity(r.farm) ? null : runFarm(r.farm); return f && f.kind !== "bounty" && f.places.length === 1 ? `<span class="where">${esc(f.places[0])}</span>` : ""; };
const runMark = r => runPath(r) === "Steel Path" ? "<mark>Steel Path</mark>" : "";
const loots = r => runLoot(r).length ? `<span class="where">${esc(runLoot(r).slice(0, 3).map(([type, ref, n]) => (n > 1 ? num(n) + (/^\d/.test(ref) ? " × " : " ") : "") + lootName(type, ref)).join(", ")) + (runLoot(r).length > 3 ? ` and ${runLoot(r).length - 3} more` : "")}</span>` : r.other ? "" : "nothing dropped";
function runFacts(list) {
  const all = Calc.runStats(list.filter(Calc.timedRun), () => "all", settings.trade)[0], minutes = list.reduce((t, r) => t + r.minutes, 0), earned = list.reduce((t, r) => t + r.value, 0);
  const done = list.reduce((t, r) => t + Calc.missionsOf(r), 0);
  return [[num(done), done === 1 ? "run" : "runs"], ...(minutes ? [[span(minutes * 60), "played"]] : []), ...(earned || !list.every(r => isActivity(r.farm)) ? [[fine(earned) + "p", "earned"]] : []), ...(all ? [[fine(all.perHour) + "p", "per hour"]] : [])];
}
const runLink = r => isActivity(r.farm) ? weeklyByName(r.farm.slice(2)) ? "activity/" + r.farm.slice(2) : "" : runFarm(r.farm) ? "farm/" + r.farm : "";
const linkName = hash => hash.startsWith("activity/") ? "Activity page" : "Farm page";
let runOpen = "", wtsNote = {id: "", text: ""};
function runActs(r, link) {
  const act = (key, name, act, more = "") => `<button class="plain small" data-f="r-${key}-${esc(r.id)}" data-act="${act}" data-arg="${esc(r.id)}"${more}>${name}</button>`;
  return (link ? `<button class="plain small" data-f="r-page-${esc(r.id)}" data-open="${esc(link)}">${linkName(link)}</button>` : "")
    + (sellable(r) ? act("sold", "Sold for", "sold", ` aria-expanded="${selling.id === r.id}"`) : "") + (wtsLine(r) ? act("wts", "WTS", "wts", ' aria-label="Copy a WTS message"') : "") + act("del", "Delete", "delete", ' aria-label="Delete run"');
}
const runBody = (r, inner, cls = "") => PHONE.matches ? `<button class="tap ${cls}" data-f="r-row-${esc(r.id)}" data-act="row" data-arg="${esc(r.id)}" aria-expanded="${runOpen === r.id}">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
const runUnder = (r, link) => (PHONE.matches && runOpen === r.id ? `<div class="acts">${runActs(r, link)}</div>` : "") + (wtsNote.id === r.id ? `<p class="note">${esc(wtsNote.text)}</p>` : "") + (selling.id === r.id ? soldForm(r) : "");
function runBoard(f, log) {
  const mine = f ? runLog.filter(r => r.farm === f.id) : runLog, page = f && log && runLink({farm: f.id});
  if (!mine.length && !page) return "";
  const list = [...mine].sort((a, b) => b.date - a.date), rows = folds.board && f ? list : list.slice(0, 3), title = "<h2>Your runs</h2>";
  const row = r => {
    const link = f ? "" : runLink(r), name = f ? day(r.date) : esc(r.name);
    const meta = f ? [r.minutes ? fine(r.minutes) + " min" : "", roundsOf(r), r.build ? esc(r.build) : "", loots(r)] : [runMark(r), day(r.date)];
    return `<li>${runBody(r, `${f ? "" : runTile(r)}<div>${link && !PHONE.matches ? openButton(link, r.name) : `<div class="name">${name}</div>`}${metaBox(meta)}</div><b>${r.value ? fine(r.value) + "p" : ""}</b>`, "run" + (f ? " plainrun" : ""))}${PHONE.matches ? "" : `<div class="acts">${runActs(r)}</div>`}${runUnder(r, link)}</li>`;
  };
  return `<section class="board"><div class="headrow">${title}${page ? `<button class="plain small" data-f="r-page" data-open="${esc(page)}">${linkName(page)}</button>` : ""}</div>${mine.length ? factList(runFacts(mine)) + `<ul>${rows.map(row).join("")}</ul>${f && list.length > 3 ? foldMore("board", `${list.length - 3} more`) : ""}` : '<p class="dim">No runs of this farm yet</p>'}</section>`;
}
const sellable = r => runLoot(r).some(l => l[0] !== "x" && l[2] > 0);
const soldForm = r => `<div class="sold"><div class="fields">${r.loot.map((l, i) => [l, i]).filter(([l]) => runLoot(r).includes(l)).map(([[type, ref, n, each], i]) => type === "x" || !(n > 0) ? "" : `<label><span class="item"><span class="well">${pic(lootThumb(type, ref))}</span><span>${n > 1 ? num(n) + " × " : ""}${esc(lootName(type, ref))}</span></span><input type="number" min="0" max="99999" step="1" data-f="r-sum-${i}" data-sold="${i}" value="${soldSums(r.id)[i] ?? Math.round(n * (each || 0) * 10) / 10}" aria-label="Platinum for ${esc(lootName(type, ref))}"></label>`).join("")}</div><button class="plain go" data-f="r-sold-save" data-act="soldsave">Save</button></div>`;
function runRow(r) {
  const link = view.tab === "activity" ? "" : runLink(r), phone = PHONE.matches, meta = [runMark(r), runPlace(r), day(r.date), phone && r.minutes ? fine(r.minutes) + " min" : "", r.build ? esc(r.build) : "", Calc.soloOnly(r.farm) || isActivity(r.farm) && r.squad !== 4 ? "" : r.squad === 4 ? "squad" : "solo", roundsOf(r), loots(r)];
  const name = phone ? `<button class="name" data-f="r-row-${esc(r.id)}" data-act="row" data-arg="${esc(r.id)}" aria-expanded="${runOpen === r.id}">${esc(r.name)}</button>` : link ? openButton(link, r.name) : plainName(r.name), under = runUnder(r, link);
  return `<tr>${cell(runTile(r), name, meta)}<td class="opt dim">${r.minutes ? fine(r.minutes) + " min" : ""}</td><td class="price">${r.value ? fine(r.value) + "p" : ""}</td><td class="opt">${r.minutes && r.value ? fine(Calc.runRate(r, settings.trade)) + "p" : ""}</td>${phone ? "" : `<td class="acts">${runActs(r)}</td>`}</tr>${under ? `<tr class="under"><td colspan="${phone ? 2 : 5}">${under}</td></tr>` : ""}`;
}
const runTable = list => `<table>${head([["", "Run"], ["", "Minutes", "opt"], ["", "Loot"], ["", "Per hour", "opt"], ...(PHONE.matches ? [] : [["", ""]])])}<tbody>${list.map(runRow).join("")}</tbody></table>`;
function runStats() {
  const timed = runLog.filter(Calc.timedRun), byFarm = Calc.runStats(timed, r => r.farm, settings.trade), byBuild = Calc.runStats(timed.filter(r => r.build), r => r.farm + "\n" + r.build, settings.trade);
  const yours = (g, max) => bar(g.perHour, max, fine(g.perHour) + "p"), max = list => Math.max(...list.map(g => g.perHour), 0);
  const farmRow = g => {
    const f = runFarm(g.key), own = f && f.kind !== "log" && Calc.ownTime(f, runLog, settings), using = own && settings.times[Calc.timeKey(f.id, settings)] === own, link = runLink(g.first);
    const use = own ? `<button class="plain small" data-f="r-use-${esc(g.key)}" data-act="use" data-arg="${esc(g.key)}" ${using ? "disabled" : ""}>${using ? "Your time is used" : `Use my time, ${fine(own)} min`}</button>` : "";
    return `<tr>${cell(runTile(g.first), link ? openButton(link, g.first.name) : plainName(g.first.name), [runMark(g.first), runPlace(g.first), count(g.runs, "run"), fine(g.average) + " min average", use])}<td class="opt dim">${fine(g.estimate)}p</td><td class="worth">${yours(g, max(byFarm))}</td></tr>`;
  };
  const buildRow = g => `<tr>${cell(runTile(g.first), plainName(g.first.build), [`<span class="where">${esc(g.first.name)}</span>`, runMark(g.first), count(g.runs, "run"), fine(g.average) + " min average"])}<td class="worth">${yours(g, max(byBuild))}</td></tr>`;
  const recent = [...runLog].sort((a, b) => b.date - a.date).slice(0, view.all ? Infinity : 5);
  return `<h2>All runs</h2>${runTable(recent)}${runLog.length > recent.length ? `<button class="plain more" id="more" data-f="more">Show all</button>` : ""}`
    + (timed.length ? `<h2>Your farms</h2><table>${head([["", "Farm"], ["", "Estimate", "opt"], ["", "Per hour"]])}<tbody>${byFarm.map(farmRow).join("")}</tbody></table>` : "")
    + fold("builds", "Builds", byBuild.length ? `<table>${head([["", "Build"], ["", "Per hour"]])}<tbody>${byBuild.map(buildRow).join("")}</tbody></table>` : "") + fold("alldrops", "Drops", dropTable());
}
function runAction(act, arg) {
  if (act.startsWith("w-")) return weeklyAction(act.slice(2), arg);
  if (act.startsWith("t-")) return toolAction(act.slice(2), arg);
  if (act.startsWith("a-")) return arcaneAction(act.slice(2), arg);
  if (act.startsWith("m-")) return masteryAction(act.slice(2));
  if (act === "row") {
    runOpen = runOpen === arg ? "" : arg;
    return renderMain();
  }
  runNote = signNote = "";
  wtsNote = {id: "", text: ""};
  const last = undo;
  undo = null;
  if (act === "undo") {
    if (last) last.saved ? undoSave(last) : last.clock ? undoClock(last) : undoDrop(last);
    renderMain();
    if (last && last.run && view.tab === "weekly") weekFocus("w-" + last.run.name);
    return;
  }
  if (["start", "pause", "stop", "reset"].includes(act)) {
    freshClock();
    const t = clockStart;
    if (act === "start") t || saveClock(Date.now());
    else if (!t) return renderMain();
    else if (act === "pause") saveClock(t < 0 ? Date.now() + t : -Math.max(1, Date.now() - t));
    else if (act === "reset") {
      undo = {clock: t, text: "Timer reset"};
      saveClock(0);
    } else {
      if (+draft.minutes > 0) undo = {clock: t, farm: draft.farm, minutes: draft.minutes, text: "Minutes replaced"};
      draft.minutes = Calc.timerMinutes(elapsed());
      storeDraft();
      saveClock(0);
    }
  }
  else if (act === "save") {
    if (performance.now() - savedAt < 1000) {
      undo = last;
      return renderMain();
    }
    if (view.tab === "activity") weekSaveRun();
    else {
      saveRun();
      renderMain();
      const top = $("tbl").querySelector(".timer").getBoundingClientRect().top;
      if (PHONE.matches || top < 0) scrollTo({top: scrollY + top - 12, behavior: CALM.matches ? "auto" : "smooth"});
      return;
    }
  }
  else if (act === "plus") {
    draft.loot[arg] = Math.min(9999, (draft.loot[arg] || 0) + 1);
    storeDraft();
  }
  else if (act === "minus") {
    if (draft.loot[arg] > 1) draft.loot[arg]--;
    else delete draft.loot[arg];
    storeDraft();
    renderMain();
    if (!draft.loot[arg]) $("tbl").querySelector(`[data-f="p-${CSS.escape(arg)}"]`)?.focus({preventScroll: true});
    return;
  }
  else if (act === "newdrop") {
    const input = $("tbl").querySelector("[data-newdrop]"), name = input.value.trim();
    if (!name) return input.focus();
    addDrop(name);
  }
  else if (act === "sold") selling.id = selling.id === arg ? "" : arg;
  else if (act === "soldsave") {
    const run = runLog.find(r => r.id === selling.id), sums = soldSums(selling.id);
    delete selling.runs[selling.id];
    selling.id = "";
    document.activeElement?.blur();
    if (run && Object.keys(sums).length) undo = {run, by: weekReplace(run, Calc.soldRun(run, sums)), sold: true};
  }
  else if (act === "sign") return openSign(arg);
  else if (act === "logout") {
    signForm = null;
    return logOut();
  }
  else if (act === "wts") {
    const run = runLog.find(r => r.id === arg), line = run && wtsLine(run);
    if (!line) return;
    const show = text => { wtsNote = {id: arg, text}; renderMain(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(line).then(() => show("Copied: " + line), () => show(line));
    else show(line);
    return;
  }
  else if (act === "delete") {
    const run = dropRun(arg);
    undo = run && {run};
    saveRuns();
    renderMain();
    return;
  } else if (act === "export") return exportRuns();
  else if (act === "import") return $("tbl").querySelector("[data-import]").click();
  else if (act === "use") {
    const f = runFarm(arg), own = f && Calc.ownTime(f, runLog, settings);
    if (own) {
      settings.times = {...settings.times, [Calc.timeKey(f.id, settings)]: own};
      saveSettings();
    }
  }
  renderMain();
}

const WORLDS = {earth: "Earth", cetus: "Plains of Eidolon", vallis: "Orb Vallis", cambion: "Cambion Drift", zariman: "Faction", duviri: "Mood"};
const WORLD_PLACES = {cetus: "Plains of Eidolon", vallis: "Orb Vallis", cambion: "Cambion Drift", zariman: "Zariman", duviri: "Duviri"};
const PLANETS = {earth: "Earth", cetus: "Earth", vallis: "Venus", cambion: "Deimos", zariman: "Zariman", duviri: "Duviri"};
const MOODS = {day: "#e6bd69", night: "#7f9bd6", warm: "#e8a45c", cold: "#74cfe0", fass: "#e8a45c", vome: "#a98be0", corpus: "#6fa8e8", grineer: "#d9735b",
  joy: "#e6cf69", anger: "#e07a6e", envy: "#8fcf8f", sorrow: "#7f9bd6", fear: "#a98be0"};
const FISSURE_TYPES = {normal: "Normal", hard: "Steel Path", storm: "Void Storm"};
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : "";
const fissureType = x => x.storm ? "storm" : x.hard ? "hard" : "normal";

const MI = {
  eye: '<path d="M3 16c3.5-6 8-9 13-9s9.5 3 13 9c-3.5 6-8 9-13 9S6.5 22 3 16z"/><circle class="f" cx="16" cy="16" r="4"/>',
  hourglass: '<path d="M9 4h14M9 28h14M11 4c0 6.5 10 7 10 12s-10 5.5-10 12M21 4c0 6.5-10 7-10 12s10 5.5 10 12"/>',
  shield: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 14C10.5 26.5 6 22 6 15V7z"/>',
  mobile: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 14C10.5 26.5 6 22 6 15V7z"/><path d="M16 21v-9M12 15.5l4-4 4 4"/>',
  shrine: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 14C10.5 26.5 6 22 6 15V7z"/><circle class="f" cx="16" cy="15" r="3.5"/>',
  mirror: '<path d="M12 5l7 3v6c0 5-3 8.5-7 10.5C8 22.5 5 19 5 14V8zM21 8.5l6 2.5v5.5c0 4.5-2.5 8-6 10"/>',
  crosshair: '<circle cx="16" cy="16" r="9"/><path d="M16 2v7M16 23v7M2 16h7M23 16h7"/><circle class="f" cx="16" cy="16" r="1.8"/>',
  capture: '<path d="M9 5H5v22h4M23 5h4v22h-4M11 25c0-4 2.5-6 5-6s5 2 5 6"/><circle class="f" cx="16" cy="12.5" r="3.2"/>',
  rescue: '<path d="M6 28V4h12v24M3 28h18M20 16h9M25.5 12l4 4-4 4"/><circle class="f" cx="14.5" cy="16" r="1.4"/>',
  bomb: '<circle cx="14" cy="18.5" r="9"/><path d="M20.5 12l3-3M23.5 9l2 2M25 5l1-2.5M27.5 7.5l2.5-1"/>',
  skull: '<path d="M16 4C9.5 4 5 8.5 5 14.5c0 3.5 1.7 6 4 7.5V27h14v-5c2.3-1.5 4-4 4-7.5C27 8.5 22.5 4 16 4zM14 23v4M18 23v4"/><circle class="f" cx="11.5" cy="15" r="2.6"/><circle class="f" cx="20.5" cy="15" r="2.6"/>',
  towers: '<path d="M16 8v16M8 16h16"/><circle class="f" cx="16" cy="5" r="3"/><circle class="f" cx="27" cy="16" r="3"/><circle class="f" cx="16" cy="27" r="3"/><circle class="f" cx="5" cy="16" r="3"/>',
  drill: '<path d="M10 4h12l-2 8h-8zM12 12l4 15 4-15M5 28h22"/>',
  bolt: '<path d="M18 3L8 18h7l-2 11 11-16h-7z"/>',
  people: '<circle cx="11" cy="9" r="3"/><circle cx="22" cy="11" r="2.6"/><path d="M5 27c0-6 2.5-9 6-9s6 3 6 9M18 27c.5-5 2-7.5 4-7.5s4 2.5 4.5 7.5"/>',
  crate: '<path d="M5 10l11-6 11 6v12l-11 6-11-6zM5 10l11 6 11-6M16 16v12"/>',
  flask: '<path d="M12 4h8M13.5 4v8L6.5 25a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3l-7-13V4M9.5 20h13"/>',
  up: '<path d="M8 16l8-8 8 8M8 25l8-8 8 8"/>',
  chest: '<path d="M4 13h24v14H4zM4 13c0-5 4-8 12-8s12 3 12 8M14 17h4v4h-4z"/>',
  scroll: '<path d="M8 4h14l4 4v20H8zM22 4v4h4M12 13h10M12 18h10M12 23h6"/>',
  vault: '<circle cx="16" cy="16" r="11.5"/><circle cx="16" cy="16" r="4"/><path d="M16 4.5V12M16 20v7.5M4.5 16H12M20 16h7.5"/>',
  key: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L27 27M22 22l3-3M25 25l2.5-2.5"/>',
  shards: '<path class="f" d="M16 2.5l3.2 10-3.2 2.2-3.2-2.2zM28 25l-9.5-2.5-.6-3.7 3.4-2.3zM4 25l6.6-8.5 3.4 2.3-.6 3.7z"/><circle class="f" cx="16" cy="19" r="2.6"/>',
  mask: '<path d="M6 6c4 2 16 2 20 0 1 9-1 18-10 22C7 24 5 15 6 6zM10 13l4 2M22 13l-4 2M13 22h6"/>',
  scales: '<path d="M16 4v24M10 28h12M6 8h20M6 8l-3.5 8h7zM26 8l-3.5 8h7z"/>',
  star: '<path d="M16 3l3.8 7.8 8.6 1.2-6.2 6 1.5 8.5L16 22.5l-7.7 4 1.5-8.5-6.2-6 8.6-1.2z"/>',
  nightmare: '<path d="M21 4a12 12 0 1 0 7 17A9.5 9.5 0 0 1 21 4zM12 23l1.5 3 1.5-3"/><circle class="f" cx="13" cy="15" r="1.8"/>',
  loop: '<path d="M16 16c-3-4-5-6-8-6a6 6 0 0 0 0 12c3 0 5-2 8-6s5-6 8-6a6 6 0 0 1 0 12c-3 0-5-2-8-6z"/>',
  rift: '<path d="M16 3c5 6 5 20 0 26-5-6-5-20 0-26zM6 9l3 1.5M26 9l-3 1.5M6 23l3-1.5M26 23l-3-1.5"/>',
  waves: '<path d="M3 11c3-3 5-3 8 0s5 3 8 0 5-3 8 0M3 18c3-3 5-3 8 0s5 3 8 0 5-3 8 0M3 25c3-3 5-3 8 0s5 3 8 0 5-3 8 0"/>',
  burst: '<path d="M16 3l2.5 8 8-3-5 7 7 4-8.5 1 2 8-6-5.5L10 28l2-8-8.5-1 7-4-5-7 8 3z"/>',
  storm: '<path d="M9 20a5 5 0 0 1 .8-10 7 7 0 0 1 13.4 1.5A4.3 4.3 0 0 1 23 20M17 18l-3.5 5.5h4.5L15.5 29"/>',
  coin: '<circle cx="16" cy="16" r="11.5"/><path d="M10.5 20l1.5-8 4 4.5 4-4.5 1.5 8z"/>',
  ship: '<path d="M16 3l6 18-6-3.5-6 3.5zM10 21l-4 7M22 21l4 7"/>',
  orphix: '<path d="M16 3l11 6.5v13L16 29 5 22.5v-13z"/><circle class="f" cx="16" cy="16" r="4"/>',
  drop: '<path d="M16 4c4.5 7 8 11 8 16a8 8 0 0 1-16 0c0-5 3.5-9 8-16z"/>',
  siphon: '<path d="M16 4c4.5 7 8 11 8 16a8 8 0 0 1-16 0c0-5 3.5-9 8-16zM16 14v7.5M12.5 18.5l3.5 3.5 3.5-3.5"/>',
  claw: '<path d="M7 28c0-8 2-15 8-23M13 28c1-7 3-12 8.5-17M19 28c1-5 3-9 8-11"/>',
  tiers: '<path d="M3 27h26M6 27v-6h20v6M9.5 21v-6h13v6M13 15V9h6v6"/>',
  wings: '<path d="M16 10L3 6l5 9-5 3h8l5 6 5-6h8l-5-3 5-9z"/>',
  truck: '<path d="M3 9h14v11H3zM17 13h6l5 4.5V20H17"/><circle cx="8" cy="23.5" r="2.6"/><circle cx="22.5" cy="23.5" r="2.6"/>',
  dice: '<rect x="5" y="5" width="22" height="22" rx="5"/><circle class="f" cx="11" cy="11" r="2"/><circle class="f" cx="16" cy="16" r="2"/><circle class="f" cx="21" cy="21" r="2"/>',
  mayhem: '<circle cx="16" cy="16" r="6.5"/><path d="M4 4l6 6M28 4l-6 6M4 28l6-6M28 28l-6-6"/>',
  flag: '<path d="M8 28V4M8 5h16l-4 5.5 4 5.5H8"/>',
  hijack: '<path d="M3 12h17v9H3zM20 16.5h9M25 12.5l4 4-4 4"/><circle cx="7.5" cy="24.5" r="2"/><circle cx="15.5" cy="24.5" r="2"/>',
  swords: '<path d="M5 5l16 16M27 5L11 21M19 24l5-5M8 19l5 5M22 27l5 1-1-5M10 27l-5 1 1-5"/>',
  gem: '<path d="M16 4l9 9-9 15-9-15zM7 13h18"/>',
  flame: '<path class="f" d="M16 3c2 5 8 7 8 14a8 8 0 0 1-16 0c0-4 2-6 3.5-8 .5 3 2 4 3.5 4.5C14 10 14.5 6 16 3z"/>',
  compass: '<circle cx="16" cy="16" r="11.5"/><path class="f" d="M21 11l-3 7-7 3 3-7z"/>',
};
const MODE_ICONS = {
  "Spy": "eye", "Railjack Spy": "eye", "Survival": "hourglass", "Railjack Survival": "hourglass", "Defense": "shield", "Railjack Defense": "shield",
  "Shrine Defense": "shrine", "Mirror Defense": "mirror", "Mobile Defense": "mobile", "Exterminate": "crosshair", "Capture": "capture", "Rescue": "rescue",
  "Sabotage": "bomb", "Assassination": "skull", "Interception": "towers", "Excavation": "drill", "Disruption": "bolt", "Defection": "people",
  "Infested Salvage": "crate", "Alchemy": "flask", "Ascension": "up", "Caches": "chest", "Bounty": "scroll", "Isolation Vault": "vault",
  "Orokin Vault": "key", "Eidolons": "shards", "Acolytes": "mask", "Arbitration": "scales", "Sortie": "star", "Nightmare": "nightmare",
  "The Circuit": "loop", "Void Cascade": "rift", "Void Flood": "waves", "Void Armageddon": "burst", "Void Storm": "storm", "Skirmish": "ship",
  "Volatile": "gem", "Granum Void": "coin", "Orphix": "orphix", "Kuva Flood": "drop", "Kuva Siphon": "siphon", "Legacyte Harvest": "claw",
  "Sanctuary Onslaught": "tiers", "Elite Sanctuary Onslaught": "tiers", "Pursuit": "wings", "Rush": "wings", "Convoy": "truck", "Racket": "dice",
  "Mayhem": "mayhem", "The Perita Rebellion": "flag", "Hijack": "hijack", "Assault": "swords",
};
const KIND_ICONS = {method: "flame", fissure: "rift", mission: "compass", bounty: "scroll", extra: "skull"};
const mi = (name, color) => `<svg class="mi" viewBox="0 0 32 32" aria-hidden="true"${color ? ` style="color:${color}"` : ""}>${MI[name] || MI.compass}</svg>`;
const modeIcon = (mode, color) => mi(MODE_ICONS[mode] || (/^Railjack /.test(mode) ? "ship" : "compass"), color);
const farmIcon = f => modeIcon(f.kind === "bounty" ? "Bounty" : f.mode, farmColor(f));

const nodePlace = m => (m.node || "").startsWith(m.mode + " (") ? m.node.slice(m.mode.length + 2, -1) : m.node || "";
const stepList = list => `<ol class="steps">${list.map(m => `<li>${modeIcon(m.mode)}<div><b>${esc(m.mode)}</b><span class="dim">${esc(nodePlace(m))}</span>${m.modifier ? `<i>${esc(m.modifier)}</i>` : ""}</div></li>`).join("")}</ol>`;
const chipList = (circuit, list) => `<div class="chips">${list.map(n => `<span><i class="well">${pic(circuit.art && circuit.art[n] || rewardIcon(n))}</i>${esc(n)}</span>`).join("")}</div>`;
function waveColumns(acts) {
  return ["daily", "weekly", "elite"].map(k => {
    const list = acts.filter(w => w.kind === k);
    return list.length ? `<div><h4>${cap(k)} <span class="dim">${num(list.reduce((n, w) => n + (w.standing || 0), 0))}</span></h4><ul>${list.map(w => `<li><span>${esc(!w.desc || /^\[PH\]/.test(w.desc) ? w.title || "" : w.desc)}</span><b>${num(w.standing || 0)}</b></li>`).join("")}</ul></div>` : "";
  }).join("");
}

const GEMS = {Crimson: "#ee6b70", Amber: "#f0b45a", Azure: "#6db4f4", Topaz: "#f0933e", Violet: "#b98af0", Emerald: "#5ad08a"};
const track = part => `<s><u style="width:${(100 * Math.max(0, Math.min(1, part))).toFixed(1)}%"></u></s>`;
const goal = (color, open, name, when, sub, extra = "") => `<div class="goal" style="--c:${color}">${open ? openButton(open, name) : `<b>${esc(name)}</b>`}<span class="when">${when}</span>${sub ? `<div class="meta">${sub}</div>` : ""}${extra}</div>`;
function bestNow(q) {
  const t = nowSec(), found = q && new Set(findFarms(q, farms()));
  const list = farms().filter(f => f.open && !(f.until <= t) && f.result.perHour > 0 && (found ? found.has(f) : !f.weaker)).map(f => fitFarm(f) || f).sort((a, b) => b.result.perHour - a.result.perHour);
  return {list, first: list.find(f => sureFarm(f) && fitFarm(f)) || list.find(fitFarm) || q && list[0]};
}
function heroBlock(q) {
  const {list, first} = bestNow(q), rows = list.slice(0, 5), chosen = list.find(f => f.id === filters.hero), ready = pricesReady() || q || chosen;
  const f = heroShown = ready && (chosen || first) || null;
  if (!rows.length) return q ? "" : `<div class="lead">${pricesReady() ? empty("No prices yet") : GHOST}</div>`;
  if (f && !rows.includes(f)) rows[Math.min(4, rows.length)] = f;
  const max = Math.max(...rows.map(x => x.result.perHour));
  const row = x => `<button class="best${x === f ? " on" : ""}" style="--c:${farmColor(x)}" data-row="${esc(x.id)}" data-f="b-${esc(x.id)}" data-pick="hero" data-value="${esc(x.id)}" aria-pressed="${x === f}">${farmTile(x)}<span><b>${esc(farmName(x))}</b>${metaBox(farmMeta(x, true, PHONE.matches))}</span>${track(x.result.perHour / max)}<span class="r">${fine(x.result.minutes)} min</span><span class="r">${x.until ? farmLeft(x, "") : ""}</span><strong>${fine(x.result.perHour)}p</strong></button>`;
  const acts = f && `<div class="row"><button class="plain go" data-f="h-open" data-open="farm/${esc(f.id)}"${f.cut ? ` data-stop="${f.rounds}"` : ""}>All drops</button><button class="plain" data-f="h-log" data-open="runs/${esc(f.id)}">Log a run</button></div>`;
  return `<div class="lead">${f ? slab(farmHero(f)).replace("</dl></div>", `</dl>${acts}</div>`) : ready ? "" : '<div class="slab ghost" role="status" aria-label="Loading"></div>'}<h2>Best farms now</h2>
    <div class="best cols"><span></span><span>Farm</span><span></span><span class="r">Run</span><span class="r">Left</span><span class="r">Per hour</span></div>${rows.map(row).join("")}<button class="plain all" data-f="h-all" data-open="farms">All farms</button></div>`;
}
function worldList(live, t) {
  const cycles = (live.cycles || []).map(c => Calc.cycleNow(c, t)).filter(Boolean);
  const names = {zariman: "Zariman", duviri: "Duviri"};
  return cycles.length ? `<section><h2>Worlds</h2>${cycles.map(c => `<div class="world" style="--c:${MOODS[c.state] || "var(--gold)"}">${placePhoto(WORLD_PLACES[c.key]) ? `<span class="place">${placeArt(WORLD_PLACES[c.key])}</span>` : Sky.globe(PLANETS[c.key] || "Void")}<b>${esc(names[c.key] || WORLDS[c.key] || cap(c.key))}</b><em>${esc(cap(c.state))}</em>${track(c.length ? (c.until - t) / c.length : 1)}<span class="meta">${leftTime(c.until)}${c.next ? `<span>then ${esc(cap(c.next))}</span>` : ""}</span></div>`).join("")}</section>` : "";
}
function rewardLine(r) {
  const price = r.slug ? priceOf(r.slug) : null;
  return `<span>${ic(r.thumb || r.art || weekThumb(r.name))}${r.count > 1 ? num(r.count) + " " : ""}${r.slug ? marketLink(r.slug, r.name) : esc(r.name)}${price == null ? "" : ` <b class="price">${plat(price * (r.count || 1))}</b>`}</span>`;
}
function goalList(live, t) {
  const left = x => leftTime(x.until), on = x => x && x.until > t ? x : null, modes = list => `<span>${esc(list.map(m => m.mode).join(", "))}</span>`;
  const so = on(live.sortie), ar = on(live.archon), sp = on(live.steel), ab = on(live.arbitration) || Arby.current(live.arbitrations, t), b = on(live.baro), here = b && b.from <= t;
  const shard = ar && SHARDS[(ar.boss || "").replace(/^Archon /, "")], board = weekBoard();
  const goods = here ? [...b.goods].sort((x, y) => (priceOf(y.slug) ?? -1) - (priceOf(x.slug) ?? -1)).slice(0, 4) : [];
  const gems = Object.values(board.rows).filter(r => r.visible).flatMap(r => r.sockets).filter(s => s !== null).sort((x, y) => !x - !y);
  const gem = s => `<svg viewBox="0 0 16 28" style="--c:${s ? GEMS[s[0]] || "var(--gold)" : "var(--dim)"}"${s ? ' class="in"' : ""}><path d="M8 1L15 9L8 27L1 9Z"/></svg>`;
  const main = [
    wishGoal(),
    so ? goal("#f0bf69", "activity/Sortie", "Sortie", left(so), `<span>${esc([so.boss, so.faction].filter(Boolean).join(", "))}</span>`) : "",
    ar ? goal(shard ? shard[1] : "#ee7d70", "activity/Archon Hunt", "Archon Hunt", left(ar), `<span>${esc(ar.boss || "")}</span>${shard ? `<span>${ic(weekThumb(shard[0] + " Archon Shard"))}${shard[0]} Archon Shard</span>` : ""}`) : "",
    b ? goal("#7fd3e6", "baro", "Baro Ki'Teer", here ? left(b) : `in ${span(b.from - t)}`, `<span>${esc(b.location || "Relay")}</span>${here ? goods.map(rewardLine).join("") + `<span>${count(b.goods.length, "item")} in total</span>` : `<span>${esc(day(b.from))}</span>`}`) : "",
    ab ? goal("#7fd3e6", "arbitrations", "Arbitration", left(ab), `${verdictTag(Arby.verdict(ab.node, ab.mode))}${modes([ab])}<span>${esc(nodePlace(ab))}</span><span>${esc(ab.enemy || "")}</span>`) : "",
  ].filter(Boolean), acts = live.wave.filter(on), circuit = weekCircuit(), more = [
    circuit && circuit.frames.length + circuit.weapons.length ? goal("", "activity/The Circuit", "The Circuit", leftTime(weekEndOf(t)), `<span>${esc((circuit.frames.length ? circuit.frames : circuit.weapons).join(", "))}</span>`) : "",
    acts.length ? goal("", "activity/Nightwave", "Nightwave", leftTime(Math.max(...acts.map(w => w.until))), `<span>${count(acts.length, "act")}</span><span>${num(acts.reduce((n, w) => n + (w.standing || 0), 0))} Standing</span>`) : "",
    sp ? goal("#f0935f", "activity/Teshin", "Steel Path reward", left(sp), `<span>${ic(sp.art || weekThumb(sp.reward))}${esc(sp.reward)}</span>${sp.cost ? `<span>${ic(weekThumb("Steel Essence"))}${num(sp.cost)} Steel Essence</span>` : ""}`) : "",
    ...live.alerts.filter(on).map(a => goal("#f0bf69", "", a.title || "Alert", left(a), `${modes([a])}<span>${esc(nodePlace(a))}</span>${a.reward.map(rewardLine).join("")}`)),
    ...live.deals.filter(on).map(d => goal("#8fd18f", "", "Darvo's deal", left(d), `<span>${ic(d.art || weekThumb(d.item))}${esc(d.item)}</span><span><b class="price">${num(d.price)}p</b> instead of ${num(d.was)}p, −${d.off}%</span><span>${num(d.left)} left</span>`)),
    ...live.events.filter(on).map(e => goal("#f0bf69", "", e.title || "Event", left(e), "")),
    gems.length ? goal("#f4ecdc", "weekly", "Archon shards", `${board.got} of ${board.max}`, "", `<div class="gems" aria-hidden="true">${gems.map(gem).join("")}</div>`) : ""].filter(Boolean);
  return `<section><h2>Today and this week</h2>${main.join("")}${more.length && folds.today ? more.join("") : ""}${more.length ? foldMore("today", `${more.length} more`) : ""}</section>`;
}
const PINNED_FISSURES = ["Void Cascade"];
function fissureList(live, t) {
  const open = live.fissures.filter(x => x.from <= t && x.until > t), fis = farms().filter(f => f.kind === "fissure");
  const farmOf = x => fis.find(f => f.tier === x.tier && f.hard === x.hard && (x.storm ? f.mode === "Void Storm" && (!x.node || f.places.includes(x.node))
    : f.mode !== "Void Storm" && (x.node ? f.places.includes(x.node) : f.mode === x.mode && !f.places.length)));
  const words = norm(view.q || "").split(" ").filter(Boolean);
  const hit = x => { const text = norm([x.mode, x.node || "", x.tier, x.hard ? "steel path" : "", x.storm ? "void storm railjack" : ""].join(" ")); return words.every(w => text.includes(w)); };
  const rows = open.filter(x => (!filters.fis || fissureType(x) === filters.fis) && hit(x)).map(x => { const f = farmOf(x); return {x, f: f && fitFarm(f) || f}; }), order = TIER_ORDER.concat("Omnia");
  const kinds = seg("fis", [["", "All"], ...Object.entries(FISSURE_TYPES)], filters.fis, "Fissure type");
  const row = ({x, f}) => `<div class="fis" style="--c:${TIER_COLORS[x.tier] || "#b9a6f0"}"><div>${modeIcon(x.mode, TIER_COLORS[x.tier] || "#b9a6f0")}${f ? openButton("farm/" + f.id, x.mode, f.cut ? f.rounds : 0) : `<b>${esc(x.mode)}</b>`}</div><span class="when">${leftTime(x.until, "", f && x.until - t >= 900 ? !fitFarm(f) : undefined)}</span><strong>${f ? fine(f.result.perHour) + "p" : "—"}</strong><div class="spot"><span class="dim">${x.node ? esc(x.node) : "New node"}</span>${x.hard ? "<mark>Steel Path</mark>" : ""}${x.storm ? "<mark>Void Storm</mark>" : ""}</div>${track((x.until - t) / Math.max(1, x.until - x.from))}</div>`;
  const tiers = [...new Set(rows.map(r => r.x.tier))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const pinned = r => PINNED_FISSURES.includes(r.x.mode), rowsOf = tier => rows.filter(r => r.x.tier === tier).sort((a, b) => pinned(b) - pinned(a) || (b.f ? b.f.result.perHour : -1) - (a.f ? a.f.result.perHour : -1));
  const tierRows = tier => {
    const list = rowsOf(tier), short = list.filter((r, i) => i < 2 + list.filter(pinned).length), more = list.length - short.length, key = "fis-" + tier;
    return filters.fis || words.length || !more ? list.map(row).join("") : (folds[key] ? list : short).map(row).join("") + foldMore(key, `${more} more`);
  };
  if (words.length && !rows.length) return "";
  const stale = live.stamp && t - live.stamp > 1800 ? note(`Fissure data has not updated since ${clock(live.stamp)}.`) : "";
  return `<section><div class="headrow"><h2>Open fissures</h2>${kinds}</div>${stale}${rows.length ? `<div class="tiers">${tiers.map(tier => `<div><h3 style="--c:${TIER_COLORS[tier] || "#b9a6f0"}">${esc(tier)}<span>left</span><span>per hour</span></h3>${tierRows(tier)}</div>`).join("")}</div>`
    : empty(market.liveError ? "Fissures did not load" : "No fissures right now")}</section>`;
}
function invasionList(live) {
  const loot = r => {
    const price = r.slug ? priceOf(r.slug) : null;
    return `<li><span class="well">${pic(r.thumb || r.art || rewardIcon(r.name))}</span><span>${r.count > 1 ? `<em>${num(r.count)}</em> ` : ""}${r.slug ? marketLink(r.slug, r.name) : esc(r.name)}</span><b>${price == null ? "" : plat(price * r.count)}</b></li>`;
  };
  const tone = s => FACTION_COLORS[s.faction] || "var(--dim)";
  const side = (s, right) => `<div class="side${right ? " right" : ""}" style="--f:${tone(s)}"><span class="faction">${esc(s.faction || "")}</span>${s.reward.length ? `<ul class="loot">${s.reward.map(loot).join("")}</ul>` : '<p class="dim">No reward</p>'}</div>`;
  const worth = s => s.reward.reduce((n, r) => n + (r.slug && priceOf(r.slug) != null ? priceOf(r.slug) * r.count : 0), 0);
  const list = [...live.invasions].sort((x, y) => Math.max(worth(y.attacker), worth(y.defender)) - Math.max(worth(x.attacker), worth(x.defender)));
  return list.length ? fold("invasions", "Invasions", `<div class="invasions">${list.map(i => `<div class="inv"><div class="where"><b>${esc(i.node || "Unknown node")}</b><span class="dim">${esc(i.desc || "")}</span><span class="pct">${Math.round(i.done)}%</span></div>
    <div class="tug" style="--a:${tone(i.attacker)};--d:${tone(i.defender)}"><u style="width:${i.done}%"></u></div>${side(i.attacker)}${side(i.defender, true)}</div>`).join("")}</div>`) : "";
}

function pageGeneral() {
  const live = market.live || NO_LIVE, t = nowSec(), q = query(), was = heroShown;
  put($("tools"), "");
  const lead = heroBlock(q), fissures = fissureList(live, t), below = html => html && `<div class="below">${html}</div>`;
  put($("tbl"), q ? lead || fissures ? `<div class="nowpage">${lead}${below(fissures)}</div>` : empty("Nothing found")
    : `<div class="nowpage">${lead}${PHONE.matches ? `${below(fissures)}<aside>${goalList(live, t)}${worldList(live, t)}</aside>${below(invasionList(live))}` : `<aside>${worldList(live, t)}${goalList(live, t)}</aside>${below(fissures + invasionList(live))}`}</div>`);
  if (was && heroShown && was.id !== heroShown.id) countUp(was.result.perHour, heroShown.result.perHour);
}
function countUp(from, to) {
  const el = $("tbl").querySelector(".slab .sum");
  if (!el || CALM.matches) return;
  const start = performance.now(), end = el.innerHTML;
  requestAnimationFrame(function step(now) {
    const k = Math.min(1, Math.max(0, (now - start) / 500));
    if (!el.isConnected) return;
    el.innerHTML = k < 1 ? num(from + (to - from) * (1 - (1 - k) ** 3)) + "<i>p</i>" : end;
    if (k < 1) requestAnimationFrame(step);
  });
}

function pageSetup() {
  const live = (market.live || NO_LIVE).fissures.filter(f => !f.storm).map(f => f.mode), times = timing(), learned = m => times.learned[m.mode];
  const modes = [...new Set([Calc.LOADING, Calc.FLIGHT, Calc.BETWEEN, ...data.farms.map(f => f.mode), "Void Storm", ...live])].map(mode => ({mode, name: modeName(mode)}))
    .filter(m => m.name.toLowerCase().includes(query())).sort((a, b) => a.name.localeCompare(b.name, "en"));
  const own = (label, input) => `<label>${label}${input}</label>`, box = accountBox(), q = query(), focused = document.activeElement;
  const values = [own("Minimum selling price, platinum", `<input type="number" min="0" max="100" step="1" data-min="1" data-f="min" value="${settings.minPrice}">`), own("Minutes per trade", `<input type="number" min="0" max="30" step="0.5" data-trade="1" data-f="trade" value="${settings.trade}">`), own("Void Traces per relic", `<input type="number" min="0" max="200" step="1" data-traces="1" data-f="traces" value="${settings.traces}">`)];
  const notes = notesOf([signNote, syncNote]);
  put($("tools"), "");
  put($("tbl"), (q ? "" : (box || signForm || notes ? `<h2 class="first">Account</h2>${signForm ? '<div class="sign" data-signbox="1"></div>' : ""}${box ? `<div class="row">${box}</div>` : ""}${notes}` : "")
    + `<h2${box || signForm || notes ? "" : ' class="first"'}>Values</h2><div class="fields">${values.join("")}</div>`) + (q ? modes.length ? "<h2>Minutes per mission or round</h2>" : "" : foldHead("times", "Minutes per mission or round"))
    + (!q && !folds.times ? "" : modes.length ? `<div class="fields">${modes.map(m => `<label><span>${esc(m.name)}${metaBox([settings.times[m.mode] ? "your time" : learned(m) ? `from ${count(learned(m).runs, "run")}` : "", Calc.guessed(m, times) ? GUESSED : ""])}</span>${timeInput(m.mode, Calc.minutes(m.mode, times, m.mode), m.name + ", minutes")}</label>`).join("")}</div>` : empty("Nothing found"))
    + (q ? "" : `<div class="row"><button class="plain" data-f="reset" data-reset="${resetUndo() ? "undo" : "all"}">${resetUndo() ? "Undo reset" : "Reset all"}</button></div>`));
  placeSign(focused);
}

function revalue() {
  for (const i of items) i.per1k = Calc.standingWorth(i, market && market.prices[i.slug]);
}

const synKind = i => [KIND[i.kind] || "", ...(view.tab === "top" || query() ? i.syndicates.map(k => `<span>${dot(SYN[k].c)}${SYN[k].name}</span>`) : [])];
function synMeta(i) {
  const bad = i.error && !i.stale;
  return [...synKind(i),
    bad ? "" : sellers(i.sellers), !bad && i.buy != null ? `buyers pay ${num(i.buy)}p` : "", i.stale ? '<span>old price</span>' : "", bad ? "" : `<span class="slim">${num(i.cost)} standing</span>`, !bad && standing() ? `you can buy ${num(Math.floor(standing() / i.cost))}` : ""];
}
function synRow(i, max) {
  const name = cell(i.thumb, marketLink(i.slug, i.name), synMeta(i));
  if (i.error && !i.stale) return `<tr>${name}<td colspan="4" class="warn">Price did not load</td></tr>`;
  const own = Object.hasOwn(SYN, view.tab) && !query() ? view.tab : i.syndicates[0];
  const w = i.per1k == null ? '<span class="dim">—</span>' : bar(i.per1k, max, worth(i.per1k) + "p", own && SYN[own].c);
  return `<tr>${name}<td class="price">${plat(i.sell)}</td><td class="opt dim">${!market || salesOf(i.slug) == null ? "" : num(salesOf(i.slug), 1)}</td><td class="opt dim">${num(i.cost)}</td><td class="worth">${w}</td></tr>`;
}
function pageSyndicate() {
  const q = query();
  const secret = SECRET.find(k => q && SYN[k].name.toLowerCase().includes(q));
  const scope = items.filter(i => secret ? sold(i, secret) : q ? i.name.toLowerCase().includes(q) && unhidden(i) : view.tab === "top" ? unhidden(i) : sold(i, view.tab));
  const kinds = Object.keys(KINDS).filter(k => k === view.kind || scope.some(i => i.kind === k));
  put($("tools"), (kinds.length > 1 ? seg("kind", [["", "All"], ...kinds.map(k => [k, KINDS[k]])], view.kind, "Type") : "") + standingField());
  const list = scope.filter(i => !view.kind || i.kind === view.kind).sort(byWorth);
  if (!list.length) return put($("tbl"), items.length ? empty("Nothing found") : loading ? GHOST : empty("No prices yet, press Refresh"));
  const good = list.filter(liquid), rare = list.filter(i => !liquid(i));
  const max = Math.max(...good.map(i => i.per1k), .1);
  const tail = rare.length ? `<tr class="rare"><td colspan="5">Unreliable price</td></tr>${rare.map(i => synRow(i, max)).join("")}` : "";
  const top = i => ({thumb: i.thumb, name: marketLink(i.slug, i.name), meta: synKind(i), value: worth(i.per1k) + "p"});
  put($("tbl"), standingPlan(good) + table([["name", "Item"], ["sell", "Price"], ["sales", "Sold per day", "opt"], ["cost", "Standing", "opt"], ["per1k", "Per 10,000 standing"]], good, i => synRow(i, max), {sort: "per1k", top, cards: true, tail, total: list.length, full: !good.length, get: (i, k) => k === "sales" ? market && salesOf(i.slug) : i[k]}));
}

const masteryTab = () => section().tab === "mastery";
const RENDER = {general: pageGeneral, farms: pageFarms, resources: pageResources, arbitrations: pageArbitrations, farm: pageFarm, relics: pageRelics, relic: pageRelic, baro: pageBaro, runs: pageRuns, history: pageHistory, setup: pageSetup, weekly: pageWeekly, activity: pageActivity, arcanes: pageArcanes, pack: pagePack, wishes: pageWishes, mastery: pageMastery, area: pageArea};
const GHOST = '<div class="podium" role="status" aria-label="Loading"><div class="slab ghost"></div><div class="ghost"></div><div class="ghost"></div></div>';

function title() {
  if (isSyn() && query()) return "Search";
  if (Object.hasOwn(SYN, view.tab)) return SYN[view.tab].name;
  if (["relic", "activity", "pack", "area"].includes(view.tab)) return view.id;
  if (view.tab !== "farm") return PAGES[view.tab];
  const f = data && market && !isActivity(view.id) && runFarm(view.id);
  return f ? farmName(f) : "Farm";
}
function loggedOff() {
  try { return accountRead && !account.user && (account.enabled || account.password) && !!localStorage.getItem("runsOwner"); } catch (e) { return false; }
}
function renderStatus() {
  let text = synStatus, part = synProgress;
  if (!isSyn()) {
    part = market && market.done < market.total ? market.done / market.total : 0;
    text = offline ? "No connection to the server" : !market ? "Loading" : market.error && !data ? "Drop tables did not load, trying again"
      : part ? `Collecting prices, ${market.done} of ${market.total}` : market.liveError ? "Fissures did not update" : market.updated ? `Sale prices from ${clock(market.updated)}` : "";
  }
  if (LOCAL.includes(view.tab)) {
    const reset = weekEndOf(nowSec());
    part = 0;
    text = offline ? "No connection to the server" : view.tab === "weekly" ? `Resets ${new Date(reset * 1000).toLocaleDateString("en-GB", {weekday: "long"})} ${clock(reset)}` : masteryTab() ? masteryStatus() : "";
  }
  if (["runs", "history"].includes(view.tab) && loggedOff()) text = "Log in again";
  $("status").textContent = text;
  $("progress").style.width = 100 * part + "%";
}

function foundElsewhere() {
  const q = query(), here = section().tab, some = (list, row) => list.slice(0, 3).map(row).join("");
  if (q.length < 2 || !data || !market || ["runs", "history"].includes(view.tab)) return "";
  const price = v => v == null ? "" : fine(v) + "p", words = Calc.fold(q).split(" ").filter(Boolean), hit = text => words.length > 0 && words.every(w => Calc.fold(text).includes(w));
  const row = (thumb, name, meta, value) => `<tr>${cell(thumb, name, meta)}<td class="price">${value}</td></tr>`;
  const relics = () => {
    farms();
    const prize = name => data.relics[name].rewards.map(w => w[1]).find(hit);
    return Calc.relicRows(farmCache.ctx).filter(r => hit(r.name + " relic") || prize(r.name)).sort((a, b) => hit(b.name + " relic") - hit(a.name + " relic") || b.farmable - a.farmable || b.steps[3] - a.steps[3])
      .slice(0, 3).map(r => row(relicThumb(r.name), openButton("relic/" + r.name, r.name), [esc(prize(r.name) || "") || mainPrize(r.name), r.farmable ? "" : "vaulted"], price(r.steps[3]))).join("");
  };
  const week = t => { const i = weekInfo(t); return row(`<span class="well"><img${t.photo ? ' class="photo"' : ""} src="${GAME_ART}${i.pic}.png" alt="" loading="lazy"></span>`, openButton("activity/" + t.name, t.name), [esc(i.place), esc(i.reward)], ""); };
  const secret = SECRET.find(k => hit(SYN[k].name)), names = Object.keys(SYN).filter(k => hit(SYN[k].name)), goods = items.filter(i => hit(i.name) && (secret || unhidden(i))).sort(byWorth);
  const groups = [
    ["Farms", ["general", "farms"], () => some(Calc.search(q, farms().filter(f => !f.weaker), farmText, true), f => row(farmTile(f), farmLink(f), farmMeta(f), price(f.result.perHour)))],
    ["Relics", ["relics"], relics],
    ["Week", ["weekly"], () => some(Calc.search(q, WEEKLY, weekText, true).filter(t => !weekStore().hidden.includes(t.name)), week)],
    ["Arcanes", ["arcanes"], () => some(arcaneHits(hit), a => row(a.thumb, openButton("pack/" + a.pack, a.name), [a.name === a.pack ? "" : esc(a.pack)], price(a.price)))],
    ["Syndicates", ["top"], () => some([...names, ...goods], x => typeof x === "string" ? row(`<span class="well">${dot(SYN[x].c)}</span>`, openButton(x, SYN[x].name), [], "") : row(x.thumb, openButton(x.syndicates[0], x.name), [`<span>${dot(SYN[x.syndicates[0]].c)}${SYN[x.syndicates[0]].name}</span>`], price(x.sell)))],
    ["Mastery", ["mastery"], () => some(masteryHits(hit), x => row(x.thumb, x.area ? openButton("area/" + x.area, x.name) : x.link, [esc(x.meta)], x.value))],
  ].filter(([, own]) => !own.includes(here) || PARENT[view.tab]).map(([name, , list]) => [name, list()]).filter(g => g[1]);
  return groups.length ? `<div class="groups">${groups.map(([name, rows]) => `<section><h2>${name}</h2><table><tbody>${rows}</tbody></table></section>`).join("")}</div>` : "";
}
function renderFound() {
  const html = foundElsewhere();
  put($("found"), html);
  $("tbl").classList.toggle("none", !!html);
}
function renderSoon() {
  if (pressing) document.addEventListener("mouseup", () => setTimeout(renderMain), {once: true});
  else setTimeout(renderMain);
}

function typing() {
  const box = $("tbl"), at = document.activeElement, extra = box.querySelector("[data-newdrop]");
  return box.contains(at) && at.tagName === "INPUT" && ["text", "password", "number", "datetime-local"].includes(at.type) || !!extra && extra.value !== "";
}
function renderFree() {
  if (typing()) renderLate = true;
  else renderMain();
}
function renderQuiet() {
  if (pressing) document.addEventListener("mouseup", () => setTimeout(renderFree), {once: true});
  else setTimeout(renderFree);
}
function renderMain() {
  renderLate = false;
  renderNav();
  $("title").textContent = title();
  document.querySelector(".head").classList.toggle("quiet", Object.hasOwn(PAGES, view.tab) && view.tab !== "setup");
  document.title = `${title()} – Forge of Tau`;
  $("back").hidden = Object.hasOwn(PAGES, view.tab);
  $("refresh").hidden = !isSyn();
  $("q").closest(".search").style.display = ["runs", "history"].includes(view.tab) ? "none" : "";
  renderStatus();
  renderHub();
  renderPage();
  renderFound();
  tick();
  Sky.tint(skyColor());
}
function renderPage() {
  if (isSyn()) return pageSyndicate();
  if (data && market || LOCAL.includes(view.tab)) return RENDER[view.tab]();
  put($("tools"), "");
  put($("tbl"), offline ? empty("No connection to the server") : GHOST);
}
function show(state) {
  clearTimeout(rememberTimer);
  weeklyLeave();
  toolsLeave();
  signForm = null;
  if (undo && undo.saved) undo = null;
  runOpen = selling.id = "";
  const next = fromHash(), saved = state && state.view;
  view = {...FRESH, ...(saved && saved.tab === next.tab && saved.id === next.id ? saved : {}), ...next};
  $("q").value = view.q;
  if (["hub", "tools", "tbl"].some(id => $(id).contains(document.activeElement))) document.activeElement.blur();
  shownAt = performance.now();
  restoring = true;
  renderMain();
  play($("title"), {opacity: 0, transform: "translateY(8px)"}, {duration: 320});
  scrollTo(0, state && state.y || 0);
}
function remember() {
  clearTimeout(rememberTimer);
  history.replaceState({...history.state, view, y: scrollY}, "");
}
function rememberSoon() {
  clearTimeout(rememberTimer);
  rememberTimer = setTimeout(remember, 250);
}
function go(hash, stop = 0) {
  const next = "#" + hash.split("/").map(encodeURIComponent).join("/");
  if (location.hash !== next) {
    remember();
    history.pushState({inside: true}, "", next);
  }
  show(stop ? {view: {...fromHash(), stop}} : undefined);
}

async function load(force) {
  clearTimeout(timer);
  const my = ++seq;
  let s = null;
  try {
    s = await (await fetch(apiUrl("items") + (force && !SNAPSHOT ? "?refresh=1" : ""))).json();
  } catch (e) {}
  if (my !== seq) return;
  if (!s || !Array.isArray(s.items)) s = null;
  loading = !!s && s.loading;
  $("refresh").disabled = loading;
  if (s) {
    items = s.items.map(i => ({...i, syndicates: (i.syndicates || []).filter(k => Object.hasOwn(SYN, k))}));
    revalue();
    synProgress = s.loading && s.total ? s.done / s.total : 0;
    synStatus = s.error ? "Error: " + s.error : s.loading ? `Loading ${s.done} of ${s.total || "…"}` : s.updated ? "Updated at " + clock(s.updated) : "";
  } else synStatus = "No connection to the server";
  timer = setTimeout(load, !s ? 5000 : loading ? 3000 : 300000);
  renderFree();
}

async function loadMarket() {
  clearTimeout(marketTimer);
  const my = ++marketSeq;
  let fresh = null, table = null;
  try {
    fresh = await (await fetch(apiUrl("state"))).json();
    if (fresh.version && fresh.version !== dataVersion) {
      const r = await fetch(apiUrl("farms") + (SNAPSHOT ? "?v=" + fresh.version : ""));
      if (r.ok) table = await r.json();
    }
  } catch (e) {}
  if (my !== marketSeq) return;
  offline = !fresh;
  if (fresh) {
    counted = Calc.pricesKept(counted, fresh.done, performance.now());
    market = fresh;
    revalue();
  }
  if (table) {
    data = table;
    dataVersion = fresh.version;
  }
  farmCache = null;
  marketTimer = setTimeout(loadMarket, offline || !data ? 5000 : !pricesReady() ? 5000 : market.done < market.total ? 15000 : 60000);
  renderFree();
}

function setNumber(t) {
  const raw = parseFloat(t.value), v = raw > 0 ? Math.min(+t.max, Math.max(+t.min, raw)) : raw;
  if (t.dataset.min) {
    if (v >= 0) settings.minPrice = v;
  } else if (t.dataset.trade) {
    if (v >= 0) settings.trade = v;
  } else if (t.dataset.traces) {
    if (v >= 0) settings.traces = v;
  } else {
    const key = t.dataset.kills ? "kills" : "times", own = {...settings[key]};
    if (v > 0) own[t.dataset.kills || t.dataset.time] = v;
    else delete own[t.dataset.kills || t.dataset.time];
    settings[key] = own;
  }
  if (!(v > 0) || v !== raw) t.closest("#tools, #tbl")._html = null;
  saveSettings();
  renderSoon();
}
let picking = false;
function choose(key, value) {
  if ((key === "squad" || key === "state") && view.tab === "runs") {
    draft[key] = +value;
    storeDraft();
  } else if (key === "squad" || key === "state") {
    settings[key] = +value;
    saveSettings();
  } else if (key === "requiem") {
    settings.requiem = value;
    saveSettings();
  } else if (key === "bonus") {
    settings.bonus = value;
    saveSettings();
  } else if (key === "fold") {
    folds = {...folds, [value]: !folds[value]};
    try { localStorage.setItem("folds", JSON.stringify(folds)); } catch (e) {}
  } else if (key === "twin") {
    view.id = value;
    view.stop = 0;
    if (view.tab === "runs") openTwin(value);
    history.replaceState(history.state, "", `#${view.tab}/${encodeURIComponent(value)}`);
  } else if (key === "runfarm") {
    picking = true;
    if (undo && undo.saved) undo = null;
    if (document.activeElement.dataset.farmq) document.activeElement.blur();
    picking = false;
    $("tools")._html = null;
    openDraft(value);
    view.id = draft.farm;
    history.replaceState(history.state, "", "#runs" + (draft.farm ? "/" + encodeURIComponent(draft.farm) : ""));
  } else if (key === "resource") {
    Object.assign(view, {id: value, sort: "", dir: -1, all: false});
    history.replaceState(history.state, "", "#resources/" + encodeURIComponent(value));
  } else if (key === "kind") {
    view.kind = value;
    if (!TYPED.includes(value) && view.tab === "farms") view.mode = "";
    if (view.mode && !farms().some(f => (!value || f.kind === value) && typeName(f) === view.mode)) view.mode = "";
    if (view.tab === "arcanes") Object.assign(view, {sort: "", dir: -1, all: false});
  }
  else if (key === "stop") view.stop = +value;
  else if (key === "mode") view.mode = value;
  else filters[key] = value;
  if (key === "baro") view.sort = "";
  if (view.tab !== "general" && ["kind", "mode", "baro", "resource"].includes(key)) $("tbl")._at = performance.now();
  renderMain();
  rememberSoon();
}

$("nav").onclick = $("sub").onclick = $("hub").onclick = $("home").onclick = $("gear").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  const log = b.dataset.f === "runs", at = log && ($("sub").contains(b) || clockStart && view.tab === "runs") && draft && !draft.page && draft.farm;
  if (log && !at && view.tab === "runs" && data && market) choose("runfarm", "");
  go(at ? "runs/" + at : b.dataset.f);
};
document.addEventListener("keydown", e => { if (e.key === "Escape") weeklyClose(true); });
document.addEventListener("click", e => {
  if (!weekOpen || e.target.closest('.drawer, .act')) return;
  const inert = !e.target.closest("a, button, label, input");
  weeklyClose(false);
  if (inert) e.stopPropagation();
}, true);
PHONE.onchange = () => renderMain();
$("back").onclick = () => history.state && history.state.inside ? history.back() : go(PARENT[view.tab] || "top");
$("q").oninput = e => { weekOpen = ""; view.q = e.target.value; if (isSyn()) view.kind = ""; renderMain(); rememberSoon(); };
$("tools").onchange = e => {
  const t = e.target;
  if (t.form) return;
  if (t.dataset.standing) return setStanding(t);
  if (t.type === "number") return setNumber(t);
  if (t.tagName === "SELECT") t.blur();
  if (!t.dataset.set) return;
  choose(t.dataset.set, t.type === "checkbox" ? t.checked : t.value);
  if (t.tagName === "SELECT") $("tools").querySelector(`[data-f="${t.dataset.f}"]`)?.focus();
};
$("tools").onsubmit = e => { e.preventDefault(); toolAction("add"); };
$("tools").oninput = e => { if (e.target.dataset.farmq) showPicks(e.target); };
$("tools").addEventListener("focusin", e => { if (e.target.dataset.farmq) { e.target.select(); showPicks(e.target, ""); } });
$("tools").addEventListener("focusout", e => {
  const t = e.target;
  if (!t.dataset.farmq || !$("picks")) return;
  $("picks").hidden = true;
  t.setAttribute("aria-expanded", "false");
  if (picking) return;
  const clear = () => { if (t.isConnected && document.activeElement !== t && !t.value.trim() && view.id) choose("runfarm", ""); };
  if (pressing) document.addEventListener("mouseup", () => setTimeout(clear), {once: true});
  else setTimeout(clear);
});
$("tools").addEventListener("mousedown", e => { if (e.target.closest(".picks")) e.preventDefault(); });
$("tools").addEventListener("keydown", e => {
  if (!e.target.dataset.farmq) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if ($("picks").hidden) showPicks(e.target); else movePick(e.key === "ArrowDown" ? 1 : -1); }
  else if (e.key === "Enter" && !e.target.value.trim() && !pickAt && view.id) { e.preventDefault(); e.target.blur(); }
  else if (e.key === "Enter" && picks[pickAt] && !$("picks").hidden) { e.preventDefault(); choose("runfarm", picks[pickAt].id); }
  else if (e.key === "Escape") { e.target.value = e.target.defaultValue; e.target.blur(); }
});
$("tools").onclick = e => {
  const p = e.target.closest("[data-pickfarm]");
  if (p) return choose("runfarm", p.dataset.pickfarm);
  const g = e.target.closest("[data-go]");
  if (g) return go(g.dataset.go);
  const a = e.target.closest("[data-act]");
  if (a) return runAction(a.dataset.act, a.dataset.arg);
  const b = e.target.closest("[data-pick]");
  if (b) return choose(b.dataset.pick, b.dataset.value);
};
function resetSettings(r, e) {
  const before = settings;
  if (resetAgain(e)) return;
  if (r.dataset.reset === "undo") settings = resetUndo() || settings;
  else settings = {squad: 1, state: 0, minPrice: 5, trade: Calc.TRADE, traces: Calc.TRACES, times: {}, kills: {}, bonus: true, requiem: REQUIEMS[0]};
  resetDone(r.dataset.reset === "all" && before);
  saveSettings();
  $("tbl")._html = null;
  renderMain();
}
$("tbl").onchange = e => {
  const t = e.target;
  if (t.dataset.act) return runAction(t.dataset.act, t.dataset.arg);
  if (t.dataset.own) return setOwned(t);
  if (t.dataset.time || t.dataset.min || t.dataset.trade || t.dataset.traces) return setNumber(t);
  if (t.dataset.sold) return void (soldSums(selling.id)[t.dataset.sold] = Math.max(0, Math.min(99999, +t.value || 0)));
  if (t.dataset.relic) {
    const tier = crackTier(draft.f);
    draft.relic = Calc.findRelic(t.value, tier, tierNames(tier));
    $("tbl")._html = null;
    storeDraft();
    return renderSoon();
  }
  if (t.dataset.import) return t.files[0] && importRuns(t.files[0]);
  if (!draft || !(t.dataset.draft || t.dataset.loot)) return;
  editDraft(t);
  if (t.type === "number") $("tbl")._html = null;
  renderSoon();
};
function editDraft(t) {
  const max = Math.max(0, Math.min(+t.max || Infinity, +t.value || 0)), v = (t.dataset.loot ? Math.round(max) : max) || "", key = t.dataset.draft;
  if (t.dataset.loot) {
    if (v) draft.loot[t.dataset.loot] = v;
    else delete draft.loot[t.dataset.loot];
  } else draft[key] = key === "build" || key === "when" ? t.value : v;
  if (undo && undo.saved) undo = null;
  storeDraft();
}
$("tbl").oninput = e => { if (draft && (e.target.dataset.draft || e.target.dataset.loot)) editDraft(e.target); };
$("tbl").addEventListener("focusin", e => { const t = e.target; if (t.type === "number" && (t.dataset.loot || t.dataset.draft === "minutes" || t.dataset.sold)) t.select(); });
$("tbl").addEventListener("focusout", e => {
  if (!draft || e.target.dataset.draft !== "when" || !(Date.parse(draft.when) > Date.now())) return;
  draft.when = localTime(new Date());
  $("tbl")._html = null;
  storeDraft();
  renderSoon();
});
$("tbl").onkeydown = e => { if (e.key === "Enter" && e.target.dataset.player) { e.preventDefault(); masteryAction("save"); } else if (e.key === "Enter" && e.target.dataset.newdrop) { e.preventDefault(); runAction("newdrop"); } else if (e.key === "Enter" && e.target.dataset.sold) { e.preventDefault(); e.target.blur(); runAction("soldsave"); } };
$("tbl").onclick = e => {
  const b = e.target.closest("a, button, label") || (e.target.closest(".act, .drawer, .own") ? null : e.target.closest("tr, .slab, .card, .task, .goal, .fis")?.querySelector("[data-open], [data-act=row]"));
  if (!b || b.tagName !== "BUTTON") return;
  if (b.dataset.open) return go(b.dataset.open, +b.dataset.stop || 0);
  if (b.dataset.pick) {
    choose(b.dataset.pick, b.dataset.value);
    if (b.dataset.pick === "hero" && PHONE.matches) scrollTo({top: 0, behavior: CALM.matches ? "auto" : "smooth"});
    return;
  }
  if (b.dataset.act) return runAction(b.dataset.act, b.dataset.arg);
  if (b.dataset.reset) return resetSettings(b, e);
  if (b.id === "more") view.all = true;
  else {
    const now = b.closest("th").getAttribute("aria-sort");
    view.dir = now ? (now === "ascending" ? -1 : 1) : b.dataset.s === "name" ? 1 : -1;
    view.sort = b.dataset.s;
  }
  renderMain();
  rememberSoon();
};
$("found").onclick = e => {
  const b = e.target.closest("[data-open]") || e.target.closest("tr")?.querySelector("[data-open]");
  if (b) go(b.dataset.open, +b.dataset.stop || 0);
};
document.addEventListener("mousedown", () => { pressing = true; setTimeout(() => { pressing = false; }); }, true);
document.addEventListener("focusout", e => { if (e.target.type === "number") renderSoon(); else if (renderLate) renderQuiet(); });
$("refresh").onclick = () => load(true);
setInterval(() => { if (clockStart > 0) tick(); }, 1000);
setInterval(() => { if (LOCAL.includes(view.tab) || view.tab === "general" && data && market) renderMain(); }, 20000);
history.scrollRestoration = "manual";
window.onpopstate = e => show(e.state);
addEventListener("storage", e => { draftsMoved(e); storageMoved(e.key); });
Notes.onChange(mine => mine ? Sync.soon() : weekReload());
document.addEventListener("visibilitychange", () => { if (!document.hidden) { freshClock(); freshNotes(); takeRuns(); weekReload(); syncAll(); } else if (Sync.waiting()) Sync.now(); });
setInterval(() => { if (!document.hidden) syncAll(); }, 60000);
addEventListener("scroll", rememberSoon, {passive: true});
Sky.start();
show(history.state);
load();
loadMarket();
signIn();
