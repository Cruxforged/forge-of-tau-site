(function (root) {
  const DOUBLE = ["frame", "companion", "archwing", "mech", "kdrive"], SKILL = 1500, SKILL_CAP = 10, FRESH_FOR = 600000, AGAIN = 60000, KEY = "profile", ID = "p/player";
  const SKILLS = [["Railjack", [["LPS_TACTICAL", "Tactical"], ["LPS_PILOTING", "Piloting"], ["LPS_GUNNERY", "Gunnery"], ["LPS_ENGINEERING", "Engineering"], ["LPS_COMMAND", "Command"]]],
    ["Drifter", [["LPS_DRIFT_RIDING", "Riding"], ["LPS_DRIFT_COMBAT", "Combat"], ["LPS_DRIFT_OPPORTUNITY", "Opportunity"], ["LPS_DRIFT_ENDURANCE", "Endurance"]]]];
  const capOf = i => i.c || 30, perRank = i => DOUBLE.includes(i.k) ? 200 : 100;
  const rankOf = (i, xp) => Math.min(capOf(i), Math.floor(Math.sqrt((xp[i.u] || 0) / (perRank(i) * 5))));
  const needed = rank => rank <= 30 ? 2500 * rank * rank : 2250000 + 147500 * (rank - 30);
  const cleanId = text => (String(text).toLowerCase().match(/(?:^|[^0-9a-f])([0-9a-f]{24})(?![0-9a-f])/) || [])[1] || "";

  const shortList = list => list.slice(0, 4).join(", ") + (list.length > 4 ? ` and ${list.length - 4} more` : "");
  function relicsOf(items, relics) {
    const found = new Map(), primes = items.filter(i => i.prime).map(i => i.n), first = new Map();
    for (const name of primes) first.set(name.split(" Prime")[0], name);
    for (const [relic, r] of Object.entries(relics)) if (r.farmable) for (const w of r.rewards) {
      const name = first.get(String(w[1]).split(" Prime")[0]);
      if (name && String(w[1]).startsWith(name + " ")) found.set(name, (found.get(name) || new Set()).add(relic));
    }
    return found;
  }

  const almost = rows => rows.filter(x => x.rank && !x.done && x.cap <= 30);
  function summary(catalog, profile, relics) {
    const {xp, missions, skills} = profile, areas = new Map(), drops = relics ? relicsOf(catalog.items, relics) : new Map();
    let total = 0;
    const area = name => areas.get(name) || areas.set(name, {name, groups: new Map(), items: [], left: 0, all: 0, done: 0, count: 0, chart: null}).get(name);
    const add = (a, got, all) => { a.left += all - got; a.all += all; total += got; };
    for (const i of catalog.items) {
      const a = area(i.a), rank = rankOf(i, xp), cap = capOf(i), from = i.prime && i.h === "Void Relics" ? drops.get(i.n) : null;
      const row = {i, rank, cap, done: rank >= cap, left: (cap - rank) * perRank(i), group: from ? "Dropping now" : i.g, how: from ? shortList([...from]) : i.prime && relics && i.h === "Void Relics" ? "Vaulted" : i.h};
      a.items.push(row);
      a.count++;
      if (row.done) a.done++;
      add(a, rank * perRank(i), cap * perRank(i));
    }
    for (const [planet, nodes] of Object.entries(catalog.chart)) {
      const a = area(planet), side = level => {
        const open = nodes.filter(([tag]) => (missions[tag] || 0) < level);
        return {open, count: nodes.length, left: open.reduce((n, x) => n + x[2], 0)};
      };
      a.chart = {normal: side(1), steel: side(2)};
      const all = nodes.reduce((n, x) => n + x[2], 0);
      add(a, all - a.chart.normal.left, all);
      add(a, all - a.chart.steel.left, all);
    }
    const s = area("Intrinsics");
    s.skills = SKILLS.map(([name, list]) => [name, list.map(([key, label]) => ({label, rank: Math.min(SKILL_CAP, skills[key] || 0)}))]);
    for (const x of s.skills.flatMap(g => g[1])) {
      s.count++;
      if (x.rank >= SKILL_CAP) s.done++;
      add(s, x.rank * SKILL, SKILL_CAP * SKILL);
    }
    const next = needed(profile.rank + 1);
    return {areas, total, rank: profile.rank, next, left: Math.max(0, next - total), part: Math.max(0, Math.min(1, (total - needed(profile.rank)) / (next - needed(profile.rank))))};
  }
  const byOrder = order => (a, b) => (a.left === 0) - (b.left === 0) || (order === "most" ? b.left - a.left : a.left - b.left) || a.name.localeCompare(b.name, "en");

  let catalog = null, profile = null, busy = "", failed = null, tried = null, editing = false, typed = null, problem = "", saving = false, made = null, asking = false;
  const player = () => cleanId(Notes.get(ID) || "");
  const stored = id => {
    try {
      const p = JSON.parse(localStorage.getItem(KEY));
      return p && p.id === id && p.xp && p.missions && p.skills ? p : null;
    } catch (e) { return null; }
  };
  async function loadCatalog() {
    if (SNAPSHOT || catalog || asking) return;
    asking = true;
    try {
      const r = await fetch("/api/mastery");
      if (r.ok) catalog = await r.json();
    } catch (e) {}
    asking = false;
    if (!catalog) setTimeout(loadCatalog, 5000);
    renderFree();
  }
  const DOWN = "Warframe gives no profile right now";
  async function askProfile(id) {
    try {
      const r = await fetch("/api/profile?player=" + id);
      return r.ok ? {fresh: await r.json()} : r.status === 404 ? {error: "This account ID was not found", wrong: true} : {error: DOWN};
    } catch (e) { return {error: DOWN}; }
  }
  function keep(id, fresh) {
    if (!profile || profile.id !== id || profile.at <= fresh.at) profile = {...fresh, id};
    tried = {id, at: performance.now()};
    failed = null;
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) {}
  }
  const due = (last, id, now, bad) => !last || last.id !== id || now - last.at >= (bad ? AGAIN : FRESH_FOR);
  async function loadProfile() {
    const id = player();
    if (SNAPSHOT || !id || busy === id) return;
    if (!profile || profile.id !== id) profile = stored(id);
    if (!due(tried, id, performance.now(), failed && failed.id === id)) return;
    busy = id;
    tried = {id, at: performance.now()};
    const {fresh, error} = await askProfile(id);
    if (busy === id) busy = "";
    if (player() !== id) return renderFree();
    if (fresh) keep(id, fresh);
    else failed = {id, error};
    renderFree();
  }
  const trouble = () => failed && failed.id === player() ? failed.error : "";
  function current() {
    loadProfile();
    if (!catalog || !profile || profile.id !== player()) return null;
    const relics = data && data.relics;
    if (!made || made.profile !== profile || made.relics !== relics || made.catalog !== catalog) made = {profile, relics, catalog, sum: summary(catalog, profile, relics)};
    return made.sum;
  }

  const wikiUrl = page => "https://wiki.warframe.com/w/" + page.replace(/"/g, "%22");
  const TICK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>';
  const itemPic = i => i.i ? GAME_ART + i.i : "icon:";
  const more = n => "+" + num(n);
  const PLACED = ["Open worlds", "Planets"], FACES = {"Sanctum Anatomica": "Qorvex", Tau: "Brysko", "Granum Void": "Protea", Railjack: "Pennant", Market: "Carrier", Dojo: "Ignis", "Cephalon Simaris": "Simulor", Syndicates: "Vaykor Hek", "Baro Ki'Teer": "Prisma Skana", Nightwave: "Vauban",
    Quests: "Excalibur Umbra", Assassins: "Dread", Invasions: "Sheev", Events: "Opticor Vandal", Prime: "Loki Prime", "Kuva Lich": "Kuva Bramma", "Sisters of Parvos": "Tenet Envoy", "Technocyte Coda": "Coda Hema", Intrinsics: "Sirocco"};
  const faceItem = name => { const i = catalog.items.find(x => x.n === FACES[name]); return i ? itemPic(i) : "icon:"; };
  const facePic = name => FACES[name] ? pic(faceItem(name)) : placeArt(name);
  const zone = a => `<button class="zone${a.left ? "" : " full"}" data-row="z-${esc(a.name)}" data-f="z-${esc(a.name)}" data-open="area/${esc(a.name)}"><span class="face${FACES[a.name] ? " thing" : ""}">${facePic(a.name)}</span>
    <span class="zn"><b>${esc(a.name)}</b><i>${a.count ? `${a.done} of ${a.count}` : count(a.chart.steel.open.length, "mission") + " left"}</i></span><strong>${a.left ? more(a.left) : TICK}</strong>${track(a.all ? 1 - a.left / a.all : 1)}</button>`;
  const piece = (x, place) => `<a class="piece${x.done ? " full" : ""}" data-f="p-${esc(x.i.u)}" href="${esc(wikiUrl(x.i.w))}" target="_blank" rel="noopener"><span class="well">${pic(itemPic(x.i))}</span>
    <span class="pn"><b>${esc(x.i.n)}</b><i>${esc([place ? x.i.a : "", x.how].filter(Boolean).join(": "))}</i>${x.rank && !x.done ? `<em>rank ${x.rank} of ${x.cap}</em>` : ""}</span><strong>${x.done ? TICK : more(x.left)}</strong></a>`;
  const pieces = (list, place) => `<div class="pieces">${list.map(x => piece(x, place)).join("")}</div>`;
  const byStart = (a, b) => a.done - b.done || b.rank / b.cap - a.rank / a.cap || b.left - a.left || a.i.n.localeCompare(b.i.n, "en");
  const badge = sum => `<b class="mr">${sum.rank}</b>`;

  const EDIT = '<button class="plain" data-f="player-edit" data-act="m-edit">Account ID</button>';
  function form() {
    return `<section class="player"><label>Warframe account ID<input type="text" data-player="1" data-f="player" maxlength="80" autocomplete="off" spellcheck="false" value="${esc(typed ?? player())}"></label>
      <div class="row"><button class="plain go" data-f="player-save" data-act="m-save"${saving ? " disabled" : ""}>Save</button>${player() ? '<button class="plain" data-f="player-cancel" data-act="m-edit">Cancel</button>' : ""}</div>${problem ? `<p class="warn" role="alert">${problem}</p>` : ""}</section>`;
  }
  function waiting() {
    put($("tools"), "");
    if (!player() || editing) return put($("tbl"), form()), true;
    if (current()) return false;
    if (trouble()) put($("tools"), EDIT);
    put($("tbl"), trouble() || offline ? empty(trouble() || "No connection to the server") : GHOST);
    return true;
  }
  function pageMastery() {
    if (waiting()) return;
    const sum = current(), q = query();
    put($("tools"), seg("reach", [["near", "Closest"], ["most", "Most mastery"]], filters.reach || "near", "Order") + EDIT);
    if (q) {
      const list = [...sum.areas.values()].flatMap(a => a.items).filter(x => [x.i.n, x.i.a, x.group, x.how].join(" ").toLowerCase().includes(q)).sort(byStart);
      const zones = [...sum.areas.values()].filter(a => a.name.toLowerCase().includes(q));
      return put($("tbl"), zones.length || list.length ? (zones.length ? `<div class="zones">${zones.map(zone).join("")}</div>` : "") + pieces(list.slice(0, 60), true) : empty("Nothing found"));
    }
    const all = [...sum.areas.values()], items = all.flatMap(a => a.items), started = almost(items).sort(byStart), order = byOrder(filters.reach);
    const hero = solo({inner: badge(sum), part: sum.part, name: `<div class="name">Mastery Rank ${sum.rank}</div>`, meta: [], value: num(sum.left), unit: sum.left ? `mastery to rank ${sum.rank + 1}` : `rank ${sum.rank + 1} test is open`,
      facts: [[num(sum.total), "mastery now"], [`${items.filter(x => x.done).length} of ${items.length}`, "items at full rank"], ...(sum.left ? [[Math.ceil(sum.left / 3000), "weapons to the next rank"]] : [])]});
    const parts = catalog.sections.map(([name, names], n) => {
      const list = names.map(x => sum.areas.get(x)).filter(Boolean).sort(order), shut = PLACED.includes(name), key = (shut ? "mc-" : "mo-") + name, open = shut ? !folds[key] : !!folds[key];
      return `<section>${foldHead(key, name, open)}${open ? `<div class="zones">${list.map(zone).join("")}</div>` : ""}</section>`;
    });
    put($("tbl"), hero + (started.length ? `<section><h2>Almost done</h2>${pieces(folds.mstart ? started : started.slice(0, 4), true)}${started.length > 4 ? foldMore("mstart", `${started.length - 4} more`) : ""}</section>` : "") + parts.join(""));
  }
  function missionList(name, side) {
    if (!side.count) return "";
    const key = "mn-" + name;
    return `<section>${foldHead(key, `${name}<span class="dim">${side.count - side.open.length} of ${side.count}</span>`)}${folds[key] ? side.open.length ? `<div class="nodes">${side.open.map(([, node, n]) => `<span>${esc(node)}<i>${more(n)}</i></span>`).join("")}</div>` : note("All done") : ""}</section>`;
  }
  function pageArea() {
    if (waiting()) return;
    const sum = current(), a = sum.areas.get(view.id);
    if (!a) return put($("tbl"), empty("Nothing found"));
    put($("tools"), `<a class="plain" data-f="wiki" href="${esc(wikiUrl(catalog.pages[a.name] || a.name.replace(/ /g, "_")))}" target="_blank" rel="noopener">Wiki</a>`);
    const q = query(), list = a.items.filter(x => !q || [x.i.n, x.group, x.how].join(" ").toLowerCase().includes(q)), open = list.filter(x => !x.done).sort(byStart), done = list.filter(x => x.done).sort(byStart), groups = new Map();
    if (open.some(x => x.group === "Dropping now")) groups.set("Dropping now", []);
    for (const x of open) groups.set(x.group, [...(groups.get(x.group) || []), x]);
    const hero = solo({inner: FACES[a.name] ? "" : placeArt(a.name), thumb: FACES[a.name] ? faceItem(a.name) : "", part: a.all ? 1 - a.left / a.all : 1, name: "", meta: [], value: a.left ? num(a.left) : "Done", unit: a.left ? "mastery left" : "",
      facts: [...(a.count ? [[`${a.done} of ${a.count}`, "at full rank"]] : []), ...(a.chart ? [[`${a.chart.steel.count - a.chart.steel.open.length} of ${a.chart.steel.count}`, "Steel Path missions"]] : [])]});
    const skills = (a.skills || []).map(([name, rows]) => `<section><h2>${name}</h2><div class="skills">${rows.map(x => `<div class="${x.rank >= SKILL_CAP ? "full" : ""}"><b>${x.label}</b><span>${x.rank} of ${SKILL_CAP}</span><strong>${x.rank >= SKILL_CAP ? TICK : more((SKILL_CAP - x.rank) * SKILL)}</strong>${track(x.rank / SKILL_CAP)}</div>`).join("")}</div></section>`).join("");
    const body = [...groups].map(([name, rows]) => `<section><h2>${esc(name)}</h2>${pieces(rows)}</section>`).join("") + skills + (a.chart && !q ? missionList("Missions", a.chart.normal) + missionList("Steel Path", a.chart.steel) : "")
      + (done.length ? q ? pieces(done) : `<section>${foldHead("mdone", `Done<span class="dim">${done.length}</span>`)}${folds.mdone ? pieces(done) : ""}</section>` : "");
    put($("tbl"), (q ? "" : hero) + (body || empty("Nothing found")));
  }
  async function saveId() {
    const id = cleanId(typed);
    problem = id ? "" : "An account ID has 24 characters, 0-9 and a-f";
    if (!id || saving) return renderMain();
    saving = true;
    renderMain();
    const {fresh, error, wrong} = await askProfile(id);
    saving = false;
    const later = !fresh && !wrong && (!profile || profile.id === id);
    problem = fresh || later ? "" : wrong ? error : "Warframe did not return this profile";
    if (fresh || later) {
      if (fresh) keep(id, fresh);
      else {
        tried = {id, at: performance.now()};
        failed = {id, error};
      }
      Notes.set(ID, id);
      editing = false;
      typed = null;
    }
    renderMain();
  }
  function masteryAction(act) {
    const box = $("tbl").querySelector("[data-player]");
    if (box && document.activeElement === box) box.blur();
    if (act === "save") {
      typed = box ? box.value : "";
      return saveId();
    }
    editing = !editing;
    typed = null;
    problem = "";
    renderMain();
  }
  function masteryHits(hit) {
    const sum = current();
    if (!sum) return [];
    const all = [...sum.areas.values()];
    return [...all.filter(a => hit(a.name)).map(a => ({area: a.name, name: a.name, thumb: FACES[a.name] ? faceItem(a.name) : `<span class="place">${placeArt(a.name)}</span>`, meta: a.count ? `${a.done} of ${a.count}` : "", value: a.left ? more(a.left) : "Done"})),
      ...all.flatMap(a => a.items).filter(x => hit(x.i.n)).map(x => ({name: x.i.n, link: `<a class="name" href="${esc(wikiUrl(x.i.w))}" target="_blank" rel="noopener">${esc(x.i.n)}</a>`, thumb: itemPic(x.i), meta: `${x.i.a}: ${x.how}`, value: x.done ? "Done" : more(x.left)}))];
  }
  const masteryStatus = () => trouble() || (profile && profile.id === player() ? `Profile from ${Date.now() / 1000 - profile.at < 43200 ? clock(profile.at) : day(profile.at)}` : "");

  const api = {almost, capOf, perRank, due, rankOf, needed, cleanId, relicsOf, summary, byOrder};
  if (typeof module !== "undefined") module.exports = api;
  else {
    Object.assign(root, {pageMastery, pageArea, masteryAction, masteryStatus, masteryHits});
    addEventListener("load", loadCatalog);
  }
})(typeof self !== "undefined" ? self : this);
