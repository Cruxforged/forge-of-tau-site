const SNAPSHOT = typeof document !== "undefined" && !!document.documentElement && document.documentElement.hasAttribute("data-snapshot");
const apiUrl = name => SNAPSHOT ? `api/${name}.json` : "/api/" + name;
let account = {enabled: false, password: false, user: null}, accountRead = false, syncNote = "", pushTimer = null;
let runLog = [], gone = new Set(), runRev = 0, runBorn = "", runBase = new Map(), goneBase = new Set(), runsRefused = "", runHead = null;
const FULL = "Browser storage is full, export your runs";

function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}
function validRun(r) {
  const n = v => typeof v === "number" && Number.isFinite(v);
  return r && typeof r.id === "string" && typeof r.farm === "string" && typeof r.name === "string" && n(r.minutes) && r.minutes >= 0 && n(r.value) && n(r.date) && n(r.estimate) && n(r.rounds)
    && (r.squad === 1 || r.squad === 4) && (r.build == null || typeof r.build === "string") && Array.isArray(r.loot);
}
const cleanLoot = r => r.loot.every(l => Array.isArray(l) && ["i", "r", "x"].includes(l[0]) && typeof l[1] === "string" && Number.isFinite(l[2]) && (l[3] == null || Number.isFinite(l[3])));
const listOf = v => Array.isArray(v) ? v : [];
function takeRuns() {
  const disk = listOf(readStore("runs")).filter(validRun), diskGone = new Set(listOf(readStore("runsGone"))), head = readStore("runsRev"), headText = JSON.stringify(head);
  const mine = new Map(runLog.map(r => [r.id, r])), ids = new Set(disk.map(r => r.id)), was = runBase;
  const kept = disk.flatMap(r => {
    const m = mine.get(r.id), moved = !was.has(r.id) || was.get(r.id) !== !!r.synced;
    if (!m) return moved ? [r] : [];
    return [was.has(r.id) ? (was.get(r.id) === !!m.synced ? r : m) : m.synced ? r : m];
  });
  const own = runLog.filter(r => !ids.has(r.id) && (!was.has(r.id) || was.get(r.id) && !r.synced));
  for (const id of gone) if (!goneBase.has(id)) diskGone.add(id);
  for (const id of goneBase) if (!gone.has(id)) diskGone.delete(id);
  goneBase = new Set(listOf(readStore("runsGone")));
  runBase = new Map(disk.map(r => [r.id, !!r.synced]));
  gone = diskGone;
  runLog = kept.concat(own).filter(r => !gone.has(r.id)).sort((a, b) => a.date - b.date);
  if (typeof farmCache !== "undefined") farmCache = null;
  if (headText !== runHead && head && account.user && head.id === account.user.id && Number.isInteger(head.rev)) {
    runHead = headText;
    runRev = head.rev;
    runBorn = String(head.born || "");
  }
}
function storeRuns() {
  takeRuns();
  try {
    gone.size ? localStorage.setItem("runsGone", JSON.stringify([...gone])) : localStorage.removeItem("runsGone");
    goneBase = new Set(gone);
    localStorage.setItem("runs", JSON.stringify(runLog));
    runBase = new Map(runLog.map(r => [r.id, !!r.synced]));
    if (typeof dropHeld !== "undefined") dropHeld();
    return true;
  } catch (e) { return false; }
}
const saveGone = storeRuns;
function commitRuns(rev, born) {
  const stored = storeRuns();
  runRev = rev;
  runBorn = born;
  const text = JSON.stringify({id: account.user.id, rev, born});
  try {
    if (!stored) return;
    localStorage.setItem("runsRev", text);
    runHead = text;
  } catch (e) {}
}
function saveRuns() {
  const stored = storeRuns();
  if (!stored) syncNote = FULL;
  else if (syncNote === FULL) syncNote = "";
  if (account.user) pushRuns();
  return stored;
}
function pushRuns() {
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, 400);
}
function signed(user) {
  try { return !!user && account.user === user && localStorage.getItem("runsOwner") === user.id; } catch (e) { return false; }
}
async function fetchRemote(user) {
  try {
    const r = await fetch("/api/runs", {headers: {"X-Account": user.id}});
    if (r.status === 401 && account.user === user) accountRead = false;
    const body = r.ok ? await r.json() : null;
    return body && Array.isArray(body.runs) && Number.isInteger(body.rev) ? {...body, born: String(body.born || "")} : null;
  } catch (e) { return null; }
}
async function latestRuns(user) {
  for (let tries = 0; tries < 3; tries++) {
    takeRuns();
    const rev = runRev, born = runBorn, other = (a, b) => !!a && !!b && a !== b;
    const remote = await fetchRemote(user);
    if (!remote || !signed(user)) return null;
    takeRuns();
    if (remote.rev < rev || other(born, remote.born) || !remote.rev && runLog.some(r => r.synced)) {
      if (runRev === rev && runBorn === born) return {...remote, reset: true};
    } else if (remote.rev >= runRev && !other(runBorn, remote.born)) return remote;
  }
  return null;
}
function mergeRemote(remote) {
  takeRuns();
  const ids = new Set(remote.runs.map(r => r.id));
  if (remote.reset) runLog = runLog.map(r => r.synced && !ids.has(r.id) ? {...r, synced: false} : r);
  const merged = mergeRuns(runLog, gone, remote.runs.filter(validRun));
  runLog = merged.runs;
  commitRuns(remote.rev, remote.born);
  return merged.push;
}
async function sendRuns() {
  clearTimeout(pushTimer);
  const user = account.user;
  if (!signed(user)) return false;
  let ok = false;
  for (let tries = 0; tries < 2; tries++) {
    takeRuns();
    const sent = runLog.map(r => ({...r, synced: true})), dropped = [...gone], body = JSON.stringify(sent);
    let r = null, head = null;
    if (body === runsRefused) break;
    try {
      r = await fetch("/api/runs", {method: "PUT", headers: {"Content-Type": "application/json", "X-Revision": String(runRev), "X-Born": runBorn, "X-Account": user.id}, body});
      if (r.ok) head = await r.json();
    } catch (e) { break; }
    if (!signed(user)) return false;
    if (r.status === 401) accountRead = false;
    if (r.status === 400) runsRefused = body;
    if (head && Number.isInteger(head.rev)) {
      takeRuns();
      const done = new Set(sent.map(x => x.id));
      runLog = runLog.map(x => done.has(x.id) ? {...x, synced: true} : x);
      dropped.forEach(id => gone.delete(id));
      const newer = runBorn === head.born && runRev > head.rev;
      commitRuns(newer ? runRev : head.rev, head.born || "");
      ok = true;
      if (typeof dropHeld !== "undefined") dropHeld();
      break;
    }
    if (r.status !== 409) break;
    const remote = await latestRuns(user);
    if (!remote) break;
    mergeRemote(remote);
  }
  if (!signed(user)) return false;
  syncNote = ok ? "Saved to your account" : !storeRuns() ? FULL : "Not saved to your account, kept on this device";
  weekReload();
  return ok;
}
const pushNow = oneAtATime(sendRuns);
async function pullRuns() {
  const user = account.user, before = JSON.stringify([runLog, syncNote]);
  const remote = await latestRuns(user);
  if (!remote) return false;
  if (mergeRemote(remote)) pushRuns();
  if (JSON.stringify([runLog, syncNote]) !== before) weekReload();
  return true;
}

const parkedKey = id => "parked:" + id;
function wipeAccount() {
  runLog = [];
  gone = new Set();
  runBase = new Map();
  goneBase = new Set();
  runRev = 0;
  runHead = null;
  runBorn = runsRefused = syncNote = "";
  undo = null;
  clearTimeout(pushTimer);
  Sync.reset();
  Notes.clear();
  try {
    ["runs", "runsGone", "runsRev", "runsOwner", "drafts", "profile"].forEach(k => localStorage.removeItem(k));
    if (localStorage.getItem("weekly")) localStorage.setItem("weeklyMoved", "1");
  } catch (e) {}
  if (typeof reloadDrafts !== "undefined") reloadDrafts(true);
}
const joinDrafts = (parked, present) => ({last: present && present.last || parked && parked.last || "", farms: {...(parked && parked.farms), ...(present && present.farms)}});
function parkDrafts(owner) {
  const unsaved = readStore("drafts");
  if (!unsaved || !Object.keys(unsaved.farms || {}).length) return true;
  const old = readStore(parkedKey(owner)) || {};
  try { localStorage.setItem(parkedKey(owner), JSON.stringify({runs: [], gone: [], notes: {}, ...old, drafts: joinDrafts(old.drafts, unsaved)})); } catch (e) { return false; }
  return true;
}
function parkAccount(owner) {
  takeRuns();
  freshNotes();
  if (!parkDrafts(owner)) return false;
  const old = readStore(parkedKey(owner)) || {}, notes = {...old.notes};
  for (const [k, n] of Object.entries(Notes.dump())) if (!notes[k] || notes[k].at <= n.at) notes[k] = n;
  const runs = runLog.filter(r => !r.synced);
  if (!runs.length && !gone.size && !Object.keys(notes).length) return true;
  const ids = new Set(runs.map(r => r.id));
  const text = JSON.stringify({runs: listOf(old.runs).filter(r => !ids.has(r.id) && !gone.has(r.id)).concat(runs), gone: [...new Set([...listOf(old.gone), ...gone])], notes, ...(old.drafts && {drafts: old.drafts})});
  try {
    localStorage.setItem(parkedKey(owner), text);
    return localStorage.getItem(parkedKey(owner)) === text;
  } catch (e) { return false; }
}
function unparkAccount(id) {
  const old = readStore(parkedKey(id));
  if (!old) return;
  takeRuns();
  const ids = new Set(runLog.map(r => r.id));
  runLog = runLog.concat(listOf(old.runs).filter(r => validRun(r) && !ids.has(r.id)));
  listOf(old.gone).forEach(x => gone.add(x));
  Notes.merge(old.notes);
  try { if (old.drafts) localStorage.setItem("drafts", JSON.stringify(joinDrafts(old.drafts, readStore("drafts")))); } catch (e) { return; }
  if (old.drafts) {
    const {drafts, ...rest} = old;
    try { localStorage.setItem(parkedKey(id), JSON.stringify(rest)); } catch (e) {}
    if (typeof reloadDrafts !== "undefined") reloadDrafts();
  }
  if (!storeRuns()) return;
  const saved = readStore(Notes.KEY) || {};
  if (Object.keys(old.notes || {}).every(k => Object.hasOwn(saved, k))) localStorage.removeItem(parkedKey(id));
}
async function loadAccount() {
  if (SNAPSHOT) return;
  let me = null;
  try {
    const r = await fetch("/api/me");
    me = r.ok ? await r.json() : null;
  } catch (e) {}
  if (!me) return;
  accountRead = true;
  weekStore();
  account = {enabled: !!me.enabled, password: !!me.password, user: null};
  if (!me.user) return renderQuiet();
  let owner = null;
  try { owner = localStorage.getItem("runsOwner"); } catch (e) {}
  if (owner && owner !== me.user.id) {
    if (!parkAccount(owner)) {
      syncNote = "Unsaved runs of another account are on this device";
      return renderQuiet();
    }
    wipeAccount();
  }
  account.user = me.user;
  runRev = 0;
  runHead = null;
  runBorn = "";
  try { localStorage.setItem("runsOwner", me.user.id); } catch (e) {}
  unparkAccount(me.user.id);
  Sync.reset();
  Sync.now();
  if (!await pullRuns() && account.user === me.user) syncNote = "Runs from your account did not load";
  renderQuiet();
}
const signIn = oneAtATime(loadAccount);
function syncAll() {
  if (signIn.busy()) return;
  if (!accountRead) return signIn();
  if (!account.user) return;
  Sync.now();
  pullRuns();
}
async function logOut() {
  const waiting = () => runLog.some(r => !r.synced) || gone.size > 0 || pushNow.busy();
  takeRuns();
  for (let tries = 0; waiting() || Sync.pending(); tries++) {
    if (tries < 5 && (!waiting() || await pushNow()) && (!Sync.pending() || await Sync.now())) continue;
    syncNote = "Some changes are not saved to your account yet. Try again.";
    return renderMain();
  }
  const owner = account.user && account.user.id;
  if (owner && !parkDrafts(owner)) {
    syncNote = FULL;
    return renderMain();
  }
  let out = false;
  try { out = (await fetch("/auth/logout", {method: "POST", headers: {"Content-Type": "application/json"}, body: "{}"})).ok; } catch (e) {}
  if (!out) {
    syncNote = "No connection to the server";
    return renderMain();
  }
  account = {...account, user: null};
  if (owner) parkDrafts(owner);
  wipeAccount();
  renderMain();
  accountRead = false;
  await signIn();
}
function storageMoved(key) {
  if (key === "runsOwner") {
    Notes.forget();
    takeRuns();
    let owner = null;
    try { owner = localStorage.getItem("runsOwner"); } catch (e) {}
    if (account.user && owner && owner !== account.user.id) signIn();
    return;
  }
  if (key === null || key === Notes.KEY) Notes.forget();
  if (key === null || key === "runs" || key === "runsGone") takeRuns();
  if ([null, Notes.KEY, "runs", "runsGone"].includes(key)) weekReload();
}

const Sync = (() => {
  const WAIT = 800, KEEP = 90 * 86400000, PART = 150000;
  let remote = null, timer = null, refused = new Set();
  const fits = ([k, n]) => /^(hidden|[mcwrsp]\/.+)$/s.test(k) && k.length <= 160 && Number.isInteger(n.at) && JSON.stringify(n.v).length <= 4000 && (n.v !== null || n.at > Date.now() - KEEP);
  const same = (a, b) => !!a && !!b && a.at === b.at && JSON.stringify(a.v) === JSON.stringify(b.v);
  const dirty = () => Object.entries(Notes.dump()).filter(x => fits(x) && !same(remote && remote[x[0]], x[1]));
  function parts(list) {
    const out = [];
    let size = PART;
    for (const [k, n] of list) {
      const more = JSON.stringify([k, n]).length;
      if (size + more > PART) {
        out.push({});
        size = 0;
      }
      out.at(-1)[k] = n;
      size += more;
    }
    return out;
  }
  function settle(part, map) {
    const all = Notes.dump(), early = Object.keys(part).filter(k => map[k] && map[k].at < part[k].at && same(all[k], part[k]));
    if (!early.length) return;
    early.forEach(k => { delete all[k]; });
    try {
      localStorage.setItem(Notes.KEY, JSON.stringify(all));
      Notes.forget();
    } catch (e) {}
  }
  async function ask(user, part) {
    const headers = {"X-Account": user.id};
    const r = await fetch("/api/notes", part ? {method: "POST", headers: {...headers, "Content-Type": "application/json"}, body: JSON.stringify(part)} : {headers});
    const map = r.ok ? await r.json() : null;
    if (r.status === 401 && account.user === user) accountRead = false;
    if (r.status === 400 && part) refused.add(JSON.stringify(part));
    if (!map || typeof map !== "object" || !signed(user)) return false;
    remote = map;
    if (part) settle(part, map);
    Notes.merge(map);
    return true;
  }
  async function run() {
    const user = account.user;
    clearTimeout(timer);
    timer = null;
    try {
      if (!signed(user)) return false;
      freshNotes();
      const known = part => refused.has(JSON.stringify(part));
      if ((!remote || parts(dirty()).every(known)) && !await ask(user)) return false;
      let ok = true;
      for (const part of parts(dirty())) {
        if (!known(part) && await ask(user, part)) continue;
        if (!known(part)) return false;
        ok = false;
      }
      return ok;
    } catch (e) { return false; }
  }
  const now = oneAtATime(run);
  function soon() {
    if (!account.user) return;
    clearTimeout(timer);
    timer = setTimeout(now, WAIT);
  }
  function reset() {
    clearTimeout(timer);
    timer = remote = null;
    refused.clear();
  }
  return {now, soon, reset, waiting: () => !!timer, pending: () => now.busy() || dirty().length > 0};
})();
takeRuns();
