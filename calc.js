(function (root) {
  const LOADING = "Loading and extraction", FLIGHT = "Railjack flight", BETWEEN = "Loading between missions";
  const IN_WORLD = ["Bounty", "Isolation Vault", "Eidolons"];
  const OWN_MINUTES = {"m-assassination-perita-garnet": 8};
  const MODES = {
    "Capture": 3, "Exterminate": 4, "Rescue": 5, "Sabotage": 5,
    "Spy": 6, "Mobile Defense": 7, "Assassination": 5,
    "Caches": 10, "Survival": 5, "Defense": 4, "Interception": 5,
    "Excavation": 2, "Disruption": 4, "Defection": 5, "Infested Salvage": 5,
    "Skirmish": 10, "Void Storm": 10, "Rush": 5, "Pursuit": 5,
    "Sanctuary Onslaught": 5, "Void Cascade": 4, "Void Flood": 4,
    "Void Armageddon": 5, "Alchemy": 4, "Ascension": 6,
    "Eidolons": 15, "Arbitration": 5, "Orokin Vault": 7,
    "Acolytes": 6, "Sortie": 20, "Bounty": 4, "Isolation Vault": 12,
    "The Circuit": 6,
    "Shrine Defense": 8, "Legacyte Harvest": 3, "Mirror Defense": 6, "Orphix": 3, "Kuva Siphon": 8, "Granum Void": 10, "Nightmare": 6, "Kuva Flood": 10,
    "Railjack Spy": 10, "Railjack Survival": 5, "Railjack Defense": 4,
    "The Perita Rebellion": 16, "Mayhem": 8, "Racket": 8, "Convoy": 8, "Volatile": 10,
    [LOADING]: 2, [FLIGHT]: 5, [BETWEEN]: 1,
  };
  const UNKNOWN = ["Legacyte Harvest", "The Perita Rebellion", "Mayhem", "Racket", "Convoy", "Volatile", "Granum Void", "Kuva Siphon", "Kuva Flood"];
  const NEW_PLACES = /^Deepmines, |\((Perita|Fornax|Dark Refractory, Deimos)\)$/;
  const TRADE = 2, FALLBACK = 8, HARD = 1.25, FULL_SALES = 5, FARM_SALES = 1, SESSION = 120, MARKET_SHARE = 0.5;
  const TRACES = 18, TRACE_COST = [0, 25, 50, 100], LEARN_WEIGHT = 3, LEARN_LIMIT = 3, LEARN_SURE = 3;
  const TIMED = ["Survival", "Mirror Defense", "Orphix", "Railjack Survival"];
  const ENDLESS = ["Survival", "Defense", "Interception", "Excavation", "Disruption", "Defection", "Infested Salvage", "Alchemy", "Void Cascade", "Void Flood", "Void Armageddon", "Sanctuary Onslaught", "The Circuit", "Arbitration", "Mirror Defense", "Orphix", "Railjack Survival", "Railjack Defense", "Legacyte Harvest", "Convoy"];
  const ORDERS = {"Disruption": "BBCCCCCC", "Arbitration": "AABBCCCC"};
  const FISSURE_TIERS = ["Lith", "Meso", "Neo", "Axi"];

  const NO_STEEL = ["Sanctuary Onslaught", "The Circuit"], NO_ACOLYTES = /\((Perita|Fornax|Dark Refractory, Deimos)\)$/;
  const ACOLYTE_SURVIVAL = 4.5, ACOLYTE_OTHER = 5.5;
  const baseId = id => /^m-.*-sp$/.test(id) ? id.slice(0, -3) : id;
  const SOLO = /^(m-(spy|capture|exterminate|rescue|sabotage|caches|rush|pursuit|mobile-defense)-|f-[a-z]+-spy-)/, soloOnly = id => SOLO.test(id);
  const timeKey = (id, s) => s.squad === 4 && !soloOnly(id) ? id + "@4" : id;
  const hardFactor = (mode, hard) => hard && !TIMED.includes(mode) ? HARD : 1;
  const learnedOf = (mode, s) => s.learned && Object.hasOwn(s.learned, mode) ? s.learned[mode] : null;
  const usualMinutes = (mode, s, id) => s.times[mode] > 0 ? s.times[mode] : OWN_MINUTES[baseId(id || "")] || (learnedOf(mode, s) || {}).minutes || MODES[mode] || FALLBACK;
  const minutes = (mode, s, id, hard) => {
    if (s.times[timeKey(id, s)] > 0) return s.times[timeKey(id, s)];
    const normal = id && baseId(id) !== id ? s.times[timeKey(baseId(id), s)] : 0;
    return (normal > 0 ? normal : usualMinutes(mode, s, id)) * hardFactor(mode, hard);
  };
  const overhead = (f, s) => f.endless ? minutes(/^(Railjack|Orphix)/.test(f.mode) ? FLIGHT : LOADING, s) : IN_WORLD.includes(f.mode) ? 0 : minutes(BETWEEN, s);
  const runMinutes = (f, s) => f.time && !(s.times[timeKey(f.id, s)] > 0) ? f.time[s.squad === 4 ? 1 : 0] : f.rounds * minutes(f.mode, s, f.id, f.hard) + overhead(f, s);
  const killsOf = (f, s) => s.kills && s.kills[f.id] > 0 ? s.kills[f.id] : Array.isArray(f.kills) ? f.kills[s.squad === 4 ? 1 : 0] : f.kills;
  const openMinutes = s => minutes("Capture", s);

  const guessed = (f, s) => !f.time && !(s.times[timeKey(f.id, s)] > 0 || s.times[timeKey(baseId(f.id), s)] > 0 || s.times[f.mode] > 0)
    && ((f.places || []).some(p => NEW_PLACES.test(p)) || (UNKNOWN.includes(f.mode) || !Object.hasOwn(MODES, f.mode)) && !((learnedOf(f.mode, s) || {}).runs >= LEARN_SURE));

  const flow = (sales, full = FULL_SALES) => Math.min(1, sales / full);

  function soldValue(price, sales, ctx, full) {
    const half = ctx.settings.minPrice / 2;
    if (price == null) return 0;
    return price * flow(sales, full) * (half ? Math.min(1, Math.max(0, (price - half) / half)) : 1);
  }

  function relicSale(name, ctx) {
    const r = ctx.data.relics[name], p = r && ctx.prices[r.slug];
    return p ? soldValue(p[0], p[1], ctx) : 0;
  }

  function marketShare(slug, count, run, ctx) {
    const p = ctx.prices[slug], full = maxed(slug, ctx, FARM_SALES);
    const units = (full ? count / full.copies : count) * SESSION / run;
    return p ? Math.min(1, (full ? p[3] : p[1]) * MARKET_SHARE / units) : 0;
  }

  function maxed(slug, ctx, sales) {
    const p = slug && ctx.prices[slug];
    if (!p || !p[4] || !ctx.data.items[slug] || !ctx.data.items[slug].arcane) return null;
    const copies = (p[4] + 1) * (p[4] + 2) / 2, each = soldValue(p[2], p[3], ctx, sales) / copies;
    return each > soldValue(p[0], p[1], ctx, sales) ? {price: p[2], rank: p[4], copies, each} : null;
  }

  function itemValue(slug, ctx, sales) {
    const p = slug && ctx.prices[slug], full = maxed(slug, ctx, sales);
    return full ? full.each : p ? soldValue(p[0], p[1], ctx, sales) : 0;
  }

  function bestOf(rolls, n) {
    const total = rolls.reduce((t, r) => t + r[1], 0);
    if (!total) return 0;
    let seen = 0, value = 0;
    for (const [v, c] of [...rolls].sort((a, b) => a[0] - b[0])) {
      const next = seen + c / total;
      value += v * (next ** n - seen ** n);
      seen = next;
    }
    return value;
  }

  function relicValue(name, state, ctx) {
    const key = name + "|" + state;
    ctx.cache = ctx.cache || {};
    if (!(key in ctx.cache)) {
      const r = ctx.data.relics[name];
      const real = r && r.rewards.some(w => w[3][state]) ? state : 0;
      ctx.cache[key] = r ? bestOf(r.rewards.map(([slug, , qty, ch]) => [itemValue(slug, ctx) * qty, ch[real]]), ctx.settings.squad) : 0;
    }
    return ctx.cache[key];
  }

  const traceShare = s => s.state ? Math.min(1, (s.traces >= 0 ? s.traces : TRACES) / TRACE_COST[s.state]) : 1;

  function openedValue(name, own, ctx) {
    const s = ctx.settings, base = relicValue(name, own || 0, ctx);
    return own || !s.state ? base : base + traceShare(s) * (relicValue(name, s.state, ctx) - base);
  }

  function ayaRelics(ctx) {
    if (ctx.aya !== undefined) return ctx.aya;
    const v = ctx.live.varzia, now = ctx.now || Date.now() / 1000;
    const goods = v && v.goods && !(v.from > now) && !(v.until <= now) ? v.goods : [];
    const list = goods.map(g => ({aya: g.aya, name: Object.hasOwn(ctx.data.relics, g.name.replace(/ relic$/i, "")) ? g.name.replace(/ relic$/i, "") : g.slug && Object.keys(ctx.data.relics).find(k => ctx.data.relics[k].slug === g.slug)}))
      .filter(g => g.aya > 0 && g.name).map(({name, aya}) => ({name, sell: relicSale(name, ctx) / aya, open: openedValue(name, 0, ctx) / aya}));
    const top = key => list.reduce((a, b) => b[key] > a[key] ? b : a);
    return ctx.aya = list.length ? {sell: top("sell"), open: top("open")} : null;
  }

  function ayaValue(ctx) {
    const a = ayaRelics(ctx);
    return a ? Math.max(a.sell.sell, a.open.open) : 0;
  }

  function relicDucats(name, state, ctx) {
    const r = ctx.data.relics[name], total = r.rewards.reduce((t, w) => t + w[3][state], 0);
    return total ? r.rewards.reduce((t, w) => t + (w[0] && ctx.data.items[w[0]].ducats || 0) * w[2] * w[3][state], 0) / total : 0;
  }

  function farmResult(farm, tables, ctx, crack = null) {
    const s = ctx.settings, drops = new Map();
    const run = runMinutes(farm, s), open = openMinutes(s);
    const trade = s.trade >= 0 ? s.trade : TRADE;
    let value = 0, relics = 0, time = run, trades = 0;
    for (const t of tables) for (const d of t.drops) {
      const [type, ref, chance, qty, own] = d, count = t.times * chance / 100 * qty;
      const aya = type === "x" && ref === "Aya" ? ayaRelics(ctx) : null;
      const each = type === "r" ? openedValue(ref, own, ctx) : type === "i" ? itemValue(ref, ctx, FARM_SALES) : aya ? aya.open.open : 0;
      const key = type + ref + (type === "r" ? "|" + (own || 0) : ""), row = drops.get(key) || {type, ref, count: 0, miss: {}, rots: new Set(), each, total: 0, ...(aya && {aya}), ...(type === "r" && {own: own || 0})};
      row.count += count;
      if (t.rot) row.rots.add(t.rot);
      const alt = t.alt || "", share = t.share || 1, rolls = t.times / share, p = Math.min(1, chance / 100);
      const miss = row.miss[alt] = row.miss[alt] || {share, value: 1};
      miss.value *= rolls < 1 ? 1 - rolls * p : (1 - p) ** rolls;
      drops.set(key, row);
    }
    for (const row of drops.values()) {
      if (row.type === "i") row.full = maxed(row.ref, ctx, FARM_SALES);
      if (row.type === "i" && row.each) row.share = marketShare(row.ref, row.count, run, ctx);
      row.sell = row.type === "r" ? relicSale(row.ref, ctx) : 0;
      row.total = row.count * (row.type === "i" ? row.each * (row.share || 0) : row.sell);
      value += row.total;
      if (row.total > 0) trades += row.type === "i" ? row.count * row.share / (row.full || {copies: 1}).copies : row.count;
    }
    if (crack) {
      const n = crack.n;
      value += n * crack.mean;
      drops.set("crack", {type: "c", ref: crack.best, tier: crack.tier, count: n, miss: {"": {share: 1, value: 0}}, rots: new Set(), each: crack.mean, total: n * crack.mean});
      if (crack.mean > 0) trades += n;
    }
    time += trades * trade;
    for (const row of drops.values()) if (row.aya && row.aya.sell.sell * time > value * trade) {
      row.sell = row.aya.sell.sell;
      row.total = row.count * row.sell;
      value += row.total;
      time += row.count * trade;
      trades += row.count;
    }
    for (const row of [...drops.values()].filter(d => d.type === "r" || d.aya).sort((a, b) => b.each - b.sell - a.each + a.sell)) {
      const gain = row.each - row.sell, extra = row.sell > 0 ? 0 : trade;
      row.skip = gain / (open + extra) <= value / time;
      if (row.skip) continue;
      row.total = row.count * row.each;
      value += row.count * gain;
      relics += row.count;
      time += row.count * (open + extra);
      trades += extra ? row.count : 0;
    }
    for (const row of drops.values()) if (row.aya) row.relic = row.skip && row.sell ? row.aya.sell.name : row.aya.open.name;
    for (const row of drops.values()) row.chance = Object.values(row.miss).reduce((c, m) => c + m.share * (1 - m.value), 0);
    return {value, run, minutes: time, perHour: value * 60 / time, relics, trades, selling: trades * trade, drops: [...drops.values()].sort((a, b) => b.total - a.total || b.count - a.count)};
  }

  function bestRun(farm, tables, ctx, crack = null) {
    const order = !farm.time && ENDLESS.includes(farm.mode) && (crack || tables.some(t => t.rot)) && (ORDERS[farm.mode] || "AABC");
    if (!order) return {result: farmResult(farm, tables, ctx, crack)};
    const stops = [...order].map((_, i) => {
      const rounds = i + 1, rotations = order.slice(0, rounds);
      const part = tables.map(t => ({...t, times: t.rot ? rotations.split(t.rot).length - 1 : t.times * rounds / farm.rounds})).filter(t => t.times);
      return {rounds, rotations, result: farmResult({...farm, rounds, endless: true}, part, ctx, crack && {...crack, n: crack.n * rounds})};
    });
    const best = stops.reduce((a, b) => b.result.perHour >= a.result.perHour ? b : a);
    return {stops, endless: true, rounds: best.rounds, result: best.result};
  }

  function resourcePerHour(result, name) {
    const amount = ref => ref === name ? 1 : ref.endsWith(" " + name) ? +ref.slice(0, -name.length - 1).replace(/,/g, "") || 0 : 0;
    return result.drops.reduce((n, d) => n + (d.type === "x" ? d.count * amount(d.ref) : 0), 0) * 60 / result.minutes;
  }

  const MARGIN = 3;
  function fitted(f, now, worth = r => r.perHour) {
    if (!f.open || !f.until || f.kind !== "fissure" && !f.crack) return f;
    const left = (f.until - now) / 60 - MARGIN, fits = s => s.result.minutes <= left;
    if (!f.stops) return fits(f) ? f : null;
    const list = f.stops.filter(fits);
    if (!list.length) return null;
    if (list.some(s => s.rounds === f.rounds)) return f;
    const best = list.reduce((a, b) => worth(b.result) >= worth(a.result) ? b : a);
    return {...f, rounds: best.rounds, result: best.result, cut: true};
  }

  function pricesKept(was, done, at) {
    const since = was && was.done === done ? was.at : at;
    return {done, at: since, stuck: !!was && was.stuck || at - since >= 10000};
  }

  function resourceFarms(list, name) {
    return list.map(f => {
      const best = (f.stops || [f]).map(s => ({rounds: s.rounds, result: s.result, resource: resourcePerHour(s.result, name)})).reduce((a, b) => b.resource > a.resource ? b : a);
      return {...f, ...best};
    }).filter(f => f.resource > 0);
  }

  const placeKey = place => place.toLowerCase().replace("(eris mortem)", "(eris)");
  function missionAt(node, mode, ctx) {
    if (!ctx.nodes) {
      ctx.nodes = new Map();
      for (const f of ctx.data.farms) if (f.kind === "mission") for (const p of f.places) ctx.nodes.set(f.mode + "|" + placeKey(p), f);
    }
    return node ? ctx.nodes.get(mode + "|" + placeKey(node)) || ctx.nodes.get("Mirror " + mode + "|" + placeKey(node)) : undefined;
  }

  function ctxFor(id, ctx) {
    const s = ctx.settings;
    if (s.squad === 1 || !soloOnly(id)) return ctx;
    if (!ctx.solo || ctx.solo.owner !== ctx || ctx.solo.settings !== s) ctx.solo = {owner: ctx, settings: s, ctx: {...ctx, settings: {...s, squad: 1}, cache: {}, tiers: {}, aya: ctx.aya === null ? null : undefined}};
    return Object.assign(ctx.solo.ctx, {now: ctx.now});
  }

  function killTables(f, tables, ctx, scale = 1) {
    return f.kills ? tables.map(t => t.kill ? {...t, times: t.times * killsOf(f, ctx.settings) * scale} : t) : tables;
  }

  function acolyteTables(f, ctx) {
    if (!f.hard || !ENDLESS.includes(f.mode) || /^(Railjack|Orphix)/.test(f.mode) || f.places.some(p => NO_ACOLYTES.test(p))) return [];
    const source = ctx.data.farms.find(x => x.id === "acolytes");
    const met = f.rounds * minutes(f.mode, ctx.settings, f.id, true) / (f.mode === "Survival" ? ACOLYTE_SURVIVAL : ACOLYTE_OTHER);
    return source ? source.tables.map(t => ({...t, times: t.times * met})) : [];
  }

  function steelTwin(normal, f, ctx) {
    const twin = {...f, id: f.id + "-sp", hard: true, open: true, twin: f.id};
    Object.assign(twin, bestRun(twin, [...killTables(twin, f.tables, ctx, 2), ...acolyteTables(twin, ctx)], ctx));
    normal.twin = twin.id;
    (twin.result.perHour > normal.result.perHour ? normal : twin).weaker = true;
    return twin;
  }

  function tierRelics(tier, ctx) {
    return Object.keys(ctx.data.relics).filter(k => ctx.data.relics[k].tier === tier && (tier === "Requiem" || ctx.data.relics[k].farmable))
      .map(name => ({name, value: openedValue(name, 0, ctx), sell: relicSale(name, ctx)})).sort((a, b) => b.value - a.value);
  }

  function relicWeights(ctx) {
    if (ctx.weights) return ctx.weights;
    const weights = ctx.weights = {};
    const add = (tables, scale) => { for (const t of tables) for (const d of t.drops) if (d[0] === "r") weights[d[1]] = (weights[d[1]] || 0) + t.times * d[2] * d[3] * scale; };
    for (const f of ctx.data.farms) {
      if (f.kind === "method") continue;
      const sets = f.variants ? Object.values(f.variants) : [f.tables];
      for (const s of sets) add(s, (f.kind === "mission" ? f.places.length : 1) / sets.length / f.rounds);
    }
    return weights;
  }

  function pickedRequiem(list, ctx) {
    const found = list.find(r => r.name === ctx.settings.requiem) || list.find(r => ctx.data.relics[r.name].farmable) || list[0];
    return found ? found.name : "";
  }

  function relicWeight(tier, list, ctx) {
    if (tier === "Requiem") {
      const pick = pickedRequiem(list, ctx);
      return r => r.name === pick ? 1 : 0;
    }
    const weights = relicWeights(ctx), known = list.some(r => weights[r.name]);
    return r => known ? weights[r.name] || 0 : 1;
  }

  function tierOf(name, ctx) {
    ctx.tiers = ctx.tiers || {};
    if (name === "Omnia") return FISSURE_TIERS.map(t => tierOf(t, ctx)).sort((a, b) => b.mean - a.mean)[0];
    if (!ctx.tiers[name]) {
      const list = tierRelics(name, ctx), weight = relicWeight(name, list, ctx);
      const total = list.reduce((t, r) => t + weight(r), 0);
      ctx.tiers[name] = {tier: name, list, pick: name === "Requiem" ? pickedRequiem(list, ctx) : "", mean: total ? list.reduce((t, r) => t + weight(r) * Math.max(0, r.value - r.sell), 0) / total : 0};
    }
    return ctx.tiers[name];
  }

  function tierLoot(name, ctx) {
    const {tier, list} = tierOf(name, ctx), weightOf = relicWeight(tier, list, ctx), s = ctx.settings, out = new Map();
    const total = list.reduce((t, r) => t + weightOf(r), 0);
    for (const r of list) {
      const rewards = ctx.data.relics[r.name].rewards, weight = weightOf(r) / total;
      const chances = state => {
        const real = rewards.some(w => w[3][state]) ? state : 0, sum = rewards.reduce((t, w) => t + w[3][real], 0);
        return rewards.map(w => w[3][real] / sum);
      };
      const base = chances(0), better = chances(s.state), share = s.state ? traceShare(s) : 0;
      if (weight) rewards.forEach(([slug, label, qty], i) => {
        const key = slug + "|" + label + "|" + qty, row = out.get(key) || {tier, slug, name: label, qty, chance: 0, value: itemValue(slug, ctx) * qty};
        row.chance += weight * (base[i] + share * (better[i] - base[i]));
        out.set(key, row);
      });
    }
    return [...out.values()].sort((a, b) => b.chance * b.value - a.chance * a.value || b.chance - a.chance);
  }

  function crackable(farm, ctx, now) {
    return ctx.live.fissures.filter(f => f.from <= now && f.until > now && !f.storm && f.hard === farm.hard && f.mode === farm.crack.mode && (!farm.crack.tier || f.tier === farm.crack.tier))
      .map(f => ({f, use: tierOf(f.tier, ctx)})).sort((a, b) => b.use.mean - a.use.mean || b.f.until - a.f.until)[0];
  }

  function fissureFarms(ctx, now) {
    const out = new Map(), all = ctx;
    for (const f of all.live.fissures) {
      if (f.from > now || f.until <= now) continue;
      const mission = f.storm ? null : missionAt(f.node, f.mode, all);
      const mode = f.storm ? "Void Storm" : mission ? mission.mode : f.mode;
      const idOf = hard => ["f", f.tier, mode, hard ? "sp" : "n", ...(mission ? [mission.id.replace(/^m-/, "")] : [])].join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const id = idOf(f.hard), ctx = ctxFor(id, all), t = tierOf(f.tier, ctx);
      if (!t.list.length) continue;
      const old = out.get(id);
      if (old) {
        if (f.node) old.places.push(f.node);
        if (f.until > old.until) [old.since, old.until] = [f.from, f.until];
        continue;
      }
      const farm = {id, pair: idOf(!f.hard), kind: "fissure", mode, tier: f.tier, use: t.tier, hard: f.hard, places: f.node ? [f.node] : [], rounds: mission ? mission.rounds : 1, since: f.from, until: f.until, open: true, best: t.list};
      if (mission && mission.kills) Object.assign(farm, {kills: mission.kills, killed: mission.killed});
      const storm = f.storm && ctx.data.storms && ctx.data.storms[((f.node || "").match(/\((\w+)[^)]*\)$/) || [])[1]];
      const tables = mission ? [...killTables(farm, mission.tables, ctx, f.hard ? 2 : 1)] : storm ? [storm] : [];
      if (!f.storm) tables.push(...acolyteTables(farm, ctx));
      out.set(id, Object.assign(farm, bestRun(farm, tables, ctx, {n: 1, mean: t.mean, best: t.pick || t.list[0].name, tier: t.tier})));
    }
    return [...out.values()];
  }

  const NO_FISSURE = /^Railjack|^(Caches|Skirmish|Orphix|Assassination|Rush|Pursuit|Sanctuary Onslaught|The Circuit|The Perita Rebellion)$/;

  const NODELESS = ["Exterminate", "Mobile Defense", "Sabotage", "Rescue", "Hijack", "Assault", "Capture", "Spy", "Disruption"];

  function endedFissures(tier, ctx, now) {
    const at = {tier, from: now - 1, until: now + 1}, fissures = [];
    const modes = new Set([...NODELESS, ...ctx.data.farms.filter(f => f.kind === "mission" && !NO_FISSURE.test(f.mode)).map(f => f.mode), ...ctx.live.fissures.filter(f => !f.storm).map(f => f.mode)]);
    for (const hard of [false, true]) {
      for (const f of ctx.data.farms) if (f.kind === "mission" && !NO_FISSURE.test(f.mode)) for (const node of f.places) fissures.push({...at, mode: f.mode, hard, storm: false, node});
      for (const mode of modes) fissures.push({...at, mode, hard, storm: false, node: null});
      if (FISSURE_TIERS.includes(tier)) for (const planet of Object.keys(ctx.data.storms || {})) fissures.push({...at, mode: "Void Storm", hard, storm: true, node: `Void Storm (${planet} Proxima)`});
    }
    return fissureFarms({...ctx, live: {...ctx.live, fissures}}, now).map(f => ({...f, open: false, over: true, since: null, until: null, ...(!f.places.length && !NODELESS.includes(f.mode) && {bare: true})}));
  }

  function nightWindow(night, now) {
    if (!night) return null;
    const start = night + Math.floor((now - night) / 9000) * 9000;
    return now < start + 3000 ? {open: true, since: start, until: start + 3000} : {open: false, from: start + 9000};
  }

  function currentBounties(farm, ctx, now) {
    const vault = farm.mode === "Isolation Vault";
    return ctx.live.bounties.filter(b => b.syndicate === farm.syndicate && b.vault === vault && b.from <= now && b.until > now);
  }

  const hasBonus = f => Object.values(f.variants).some(v => v.some(t => t.final));

  function averageTables(variants) {
    const keys = Object.keys(variants);
    return keys.flatMap(k => variants[k].map(t => ({...t, times: t.times / keys.length, alt: k, share: 1 / keys.length})));
  }

  function allFarms(ctx, now) {
    ctx.now = now;
    const all = ctx, list = all.data.farms.flatMap(f => {
      const ctx = ctxFor(f.id, all);
      const out = {...f, hard: !!f.hard, open: true};
      let tables = killTables(f, f.tables, ctx), crack = null;
      if (f.crack) {
        const found = crackable(f, ctx, now);
        const use = found ? found.use : tierOf(f.crack.tier || "Omnia", ctx);
        crack = use.list.length ? {n: f.crack.n, mean: use.mean, best: use.pick || use.list[0].name, tier: use.tier} : null;
        if (found) Object.assign(out, {since: found.f.from, until: found.f.until, fissure: found.f.tier, places: found.f.node ? [found.f.node] : f.places});
        else Object.assign(out, {open: false, noFissure: true});
        const mission = found && !tables.some(t => t.rot) && missionAt(found.f.node, f.mode, ctx);
        if (mission) tables = [...tables, ...mission.tables.filter(t => t.rot)];
      }
      if (f.variants) {
        const jobs = currentBounties(f, ctx, now);
        const live = jobs.find(b => b.level[0] === f.level[0] && b.level[1] === f.level[1]);
        if (live) [out.since, out.until] = [live.from, live.until];
        else out.open = !jobs.length;
        out.average = !live || !f.variants[live.rot];
        if (!out.average) out.rot = live.rot;
        const bonus = ctx.settings.bonus === false ? 1 : 2;
        tables = (out.average ? averageTables(f.variants) : f.variants[live.rot]).map(t => t.final ? {...t, times: t.times * bonus} : t);
      }
      if (f.avail === "night") Object.assign(out, nightWindow(ctx.live.night, now) || {open: false});
      Object.assign(out, bestRun(f, tables, ctx, crack));
      return f.kind === "mission" && !out.hard && !NO_STEEL.includes(f.mode) ? [out, steelTwin(out, f, ctx)] : [out];
    });
    return [...list, ...fissureFarms(ctx, now)].sort((a, b) => b.result.perHour - a.result.perHour);
  }

  function relicRows(ctx) {
    const s = ctx.settings;
    return Object.entries(ctx.data.relics).map(([name, r]) => {
      const steps = [0, 1, 2, 3].map(i => relicValue(name, i, ctx));
      return {name, tier: r.tier, farmable: r.farmable, slug: r.slug, sell: relicSale(name, ctx), value: steps[s.state], steps, ducats: relicDucats(name, 0, ctx)};
    });
  }

  function ducatRows(ctx) {
    return Object.entries(ctx.data.items).filter(([slug, i]) => i.ducats && ctx.prices[slug] && ctx.prices[slug][0] != null).map(([slug, i]) => {
      const [price, sales] = ctx.prices[slug];
      return {slug, name: i.name, thumb: i.thumb, ducats: i.ducats, price, sales, rate: i.ducats / Math.max(price, 1), sell: price * flow(sales) * 10 >= i.ducats};
    });
  }

  function standingWorth(item, sale) {
    const ask = item.sell != null ? item.sell : item.buy;
    if (ask == null) return null;
    return (sale ? (sale[0] == null ? 0 : Math.min(ask, sale[0]) * flow(sale[1])) : ask) * 1000 / item.cost;
  }

  const isLoot = l => Array.isArray(l) && typeof l[1] === "string";
  function soldRun(run, totals) {
    const loot = run.loot.map((l, i) => totals[i] == null || !isLoot(l) || !(l[2] > 0) ? l : [l[0], l[1], l[2], totals[i] / l[2]]);
    return {...run, loot, value: loot.filter(isLoot).reduce((t, l) => t + (l[2] * l[3] || 0), 0) + (run.other || 0)};
  }

  const runTrades = r => (r.loot || []).filter(isLoot).reduce((t, l) => t + (l[3] > 0 ? +l[2] || 0 : 0), 0);
  const runRate = (r, trade = 0) => r.minutes > 0 ? r.value * 60 / (r.minutes + runTrades(r) * trade) : 0;

  const REQUIEM_MODS = ["fass", "jahu", "khra", "lohk", "netra", "ris", "vome", "xata"];
  function missionsOf(r) {
    if (r.missions > 0) return Math.max(1, Math.round(r.missions));
    const known = /^f-requiem-/.test(r.farm) && r.rounds === 1 && fissureRun(r.farm);
    return known && !ENDLESS.includes(known.mode) ? Math.max(1, (r.loot || []).filter(isLoot).reduce((t, l) => t + (REQUIEM_MODS.includes(l[1]) && l[2] > 0 ? Math.round(l[2]) : 0), 0)) : 1;
  }

  function runStats(runs, key, trade = 0) {
    const groups = new Map();
    for (const r of runs) {
      const k = key(r), g = groups.get(k) || {key: k, first: r, entries: 0, runs: 0, minutes: 0, selling: 0, value: 0, estimate: 0};
      g.entries++;
      g.runs += missionsOf(r);
      g.minutes += r.minutes;
      g.selling += runTrades(r) * trade;
      g.value += r.value;
      g.estimate += r.estimate || 0;
      groups.set(k, g);
    }
    return [...groups.values()].map(g => ({...g, average: g.minutes / g.runs, perHour: g.minutes ? g.value * 60 / (g.minutes + g.selling) : 0, estimate: g.estimate / g.entries}))
      .sort((a, b) => b.runs - a.runs || b.perHour - a.perHour);
  }

  const timedRun = r => r.minutes > 0 && (r.value > 0 || !r.farm.startsWith("x:"));
  const timerMinutes = seconds => Math.max(.5, Math.round(seconds / 30) / 2);
  const runDate = (when, now) => Math.round(Math.min(now, Date.parse(when) / 1000 || now));

  function findRelic(text, tier, names) {
    const bare = s => fold(s).replace(/ relic$/, "").replace(/ /g, ""), want = bare(text), of = s => names.filter(n => bare(n) === s);
    if (!want) return "";
    const found = of(want).concat(of(bare(tier) + want), tier === "Omnia" ? names.filter(n => bare(n.replace(/^\S+ /, "")) === want) : []);
    return found.length === 1 ? found[0] : "";
  }

  const amount = (v, max) => Number.isFinite(v) && v > 0 ? Math.min(max, v) : "";
  const line = (v, max) => typeof v === "string" ? v.slice(0, max) : "";
  const hasLoot = d => +d.other > 0 || Object.keys(d.loot).length > 0;
  function cleanDraft(d) {
    if (!d || typeof d !== "object") return null;
    const loot = Object.fromEntries(Object.entries(d.loot || {}).filter(([k, n]) => /^[irx]:./.test(k) && amount(n, 9999)));
    const extra = (Array.isArray(d.extra) ? d.extra : []).filter(x => x && ["i", "r", "x"].includes(x.type) && x.ref && typeof x.ref === "string").map(({type, ref}) => ({type, ref}));
    const out = {minutes: amount(+d.minutes, Infinity), rounds: amount(+d.rounds, 200), loot, extra, relic: line(d.relic, 60), other: amount(+d.other, 100000), when: line(d.when, 30), build: line(d.build, 80),
      ...([1, 4].includes(d.squad) && {squad: d.squad}), ...([0, 1, 2, 3].includes(d.state) && {state: d.state})};
    return out.minutes || out.rounds || hasLoot(out) || extra.length || out.relic || out.when || out.build || "squad" in out || "state" in out ? out : null;
  }

  function moveMinutes(from, to) {
    if (!from || !from.minutes || hasLoot(from) || to && to.minutes) return {from, minutes: to ? to.minutes : "", moved: false};
    const left = {...from, minutes: ""}, {squad, state, ...rest} = left;
    return {from: cleanDraft({...rest, build: "", rounds: ""}) ? left : null, minutes: from.minutes, moved: true};
  }

  function undoDraft(saved, present) {
    const {squad, state, relic, build, ...entry} = present || {};
    if (cleanDraft(entry)) return null;
    return {...saved, ...Object.fromEntries(Object.entries({squad, state, relic, build}).filter(([, v]) => v != null && v !== ""))};
  }

  function shortDrops(drops, got, past, worth, size, added = () => false) {
    const worthy = worth ? [...drops].sort((a, b) => worth(b) - worth(a)) : drops;
    const ranked = [...worthy.filter(past), ...worthy.filter(d => !past(d))];
    let free = Math.max(0, size - ranked.filter(d => got(d) && !added(d)).length);
    return {ranked, short: ranked.filter(d => got(d) || added(d) || free-- > 0)};
  }

  function logDrops(drops, extra) {
    const out = new Map();
    for (const d of drops) {
      const key = d.type + ":" + d.ref, old = out.get(key);
      if (!old || d.count > old.count) out.set(key, d);
    }
    for (const d of extra) if (!out.has(d.type + ":" + d.ref)) out.set(d.type + ":" + d.ref, d);
    return [...out.values()];
  }

  function dropStats(runs, known = []) {
    const drops = new Map(known.map(d => [d.type + ":" + d.ref, {type: d.type, ref: d.ref, runs: 0, total: 0, since: null}]));
    const all = runs.reduce((t, r) => t + missionsOf(r), 0);
    let nothing = 0, done = 0;
    [...runs].sort((a, b) => a.date - b.date).forEach(r => {
      const missions = missionsOf(r);
      done += missions;
      const got = r.loot.filter(l => isLoot(l) && l[2] > 0);
      if (!got.length && !(r.other > 0)) nothing += missions;
      const hits = new Map();
      for (const [type, ref, n] of got) {
        const key = type + ":" + ref, d = drops.get(key) || {type, ref, runs: 0, total: 0};
        hits.set(d, (hits.get(d) || 0) + +n);
        d.total += +n;
        d.since = all - done;
        drops.set(key, d);
      }
      for (const [d, n] of hits) d.runs += Math.min(missions, Math.ceil(n));
    });
    return {runs: all, nothing, drops: [...drops.values()].map(d => ({...d, rate: all ? d.runs / all : 0})).sort((a, b) => b.runs - a.runs || b.total - a.total)};
  }

  function ownTime(farm, runs, s) {
    const mine = runs.filter(r => r.farm === farm.id && r.minutes > 0 && (soloOnly(r.farm) || (r.squad || 1) === (s.squad || 1)));
    if (!mine.length) return null;
    const extra = overhead(farm, s);
    const rounds = mine.reduce((t, r) => t + Math.max(missionsOf(r), r.rounds > 0 ? r.rounds : farm.rounds || 1), 0);
    const total = mine.reduce((t, r) => t + Math.max(0.5 * missionsOf(r), r.minutes - extra * missionsOf(r)), 0);
    return Math.round(total / rounds * 10) / 10;
  }

  const slugged = mode => mode.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const MODE_SLUGS = new Map(Object.keys(MODES).map(m => [slugged(m), m]));

  function fissureRun(id) {
    const [, slug, type] = String(id).match(/^f-[a-z]+-(.+?)-(sp|n)(?:-|$)/) || [];
    return MODE_SLUGS.has(slug) ? {mode: MODE_SLUGS.get(slug), hard: type === "sp", crack: true} : null;
  }

  function learnTimes(runs, settings, farms) {
    const s = {...settings, learned: null}, known = new Map(farms.map(f => [f.id, f])), sums = new Map();
    for (const r of runs) {
      if (!(r.minutes > 0) || r.farm.startsWith("x:") || !soloOnly(r.farm) && (r.squad || 1) !== (s.squad || 1)) continue;
      const farm = known.get(baseId(r.farm)) || fissureRun(r.farm), mode = typeof r.mode === "string" && r.mode || farm && farm.mode;
      if (!mode || OWN_MINUTES[baseId(r.farm)] || farm && farm.time) continue;
      const endless = ENDLESS.includes(mode) && (!farm || !!farm.crack || farm.kind === "fissure" || (farm.tables || []).some(t => t.rot));
      const hard = typeof r.hard === "boolean" ? r.hard : baseId(r.farm) !== r.farm || !!(farm && farm.hard), usual = MODES[mode] || FALLBACK;
      const each = (r.minutes - overhead({mode, endless}, s) * missionsOf(r)) / Math.max(missionsOf(r), r.rounds > 0 ? r.rounds : farm && farm.rounds || 1) / hardFactor(mode, hard);
      const sum = sums.get(mode) || {total: LEARN_WEIGHT * usual, runs: 0};
      sum.total += missionsOf(r) * Math.min(usual * LEARN_LIMIT, Math.max(usual / LEARN_LIMIT, each));
      sum.runs += missionsOf(r);
      sums.set(mode, sum);
    }
    return Object.fromEntries([...sums].map(([mode, x]) => [mode, {minutes: x.total / (LEARN_WEIGHT + x.runs), runs: x.runs}]));
  }

  const CYCLES = {
    earth: [["day", 14400], ["night", 14400]],
    cetus: [["day", 6000], ["night", 3000]],
    vallis: [["warm", 400], ["cold", 1200]],
    cambion: [["fass", 6000], ["vome", 3000]],
    zariman: [["corpus", 9000], ["grineer", 9000]],
    duviri: [["joy", 7200], ["anger", 7200], ["envy", 7200], ["sorrow", 7200], ["fear", 7200]],
  };

  function cycleNow(c, now) {
    const order = CYCLES[c.key], at = order ? order.findIndex(s => s[0] === c.state) : -1;
    if (at < 0) return c.until > now ? {...c, next: null, length: 0} : null;
    let i = at, until = c.until;
    const total = order.reduce((t, s) => t + s[1], 0);
    if (now >= until) until += Math.floor((now - until) / total) * total;
    while (until <= now) {
      i = (i + 1) % order.length;
      until += order[i][1];
    }
    return {key: c.key, state: order[i][0], until, length: order[i][1], next: order[(i + 1) % order.length][0]};
  }

  const ALIASES = {
    vc: ["void cascade"], cascade: ["void cascade"], vf: ["void flood"], va: ["void armageddon"], vs: ["void storm"],
    lvl: ["level"], lv: ["level"], lc: ["level cap"], lvlcap: ["level cap"], levelcap: ["level cap"], sp: ["steel path"],
    so: ["sanctuary onslaught"], eso: ["elite sanctuary onslaught"], onslaught: ["sanctuary onslaught"],
    md: ["mobile defense"], mdef: ["mobile defense"], mird: ["mirror defense"], mirdef: ["mirror defense"], sd: ["shrine defense"],
    exterm: ["exterminate"], ext: ["exterminate"], xterm: ["exterminate"], intercept: ["interception"], excav: ["excavation"], disrupt: ["disruption"], assassinate: ["assassination"], salvage: ["infested salvage"],
    arby: ["arbitrations"], arbys: ["arbitrations"], arbies: ["arbitrations"], arbi: ["arbitrations"],
    rj: ["railjack"], poe: ["plains of eidolon", "cetus"], plains: ["plains of eidolon", "cetus"], ov: ["orb vallis", "deepmines"], vallis: ["orb vallis", "deepmines"], fortuna: ["orb vallis", "deepmines"], nokko: ["deepmines"], nightcap: ["deepmines"], cd: ["cambion drift"], necralisk: ["cambion drift"], deimos: ["cambion drift"], cetus: ["plains of eidolon"],
    eido: ["eidolons"], eidos: ["eidolons"], tri: ["eidolons"], trido: ["eidolons"], tridolon: ["eidolons"], tridolons: ["eidolons"], terry: ["eidolons"],
    kf: ["kuva flood", "kuva fortress"], ks: ["kuva siphon"], gv: ["granum void"], egv: ["extended granum void"], nm: ["nightmare"],
    iv: ["isolation vault"], iso: ["isolation vault"], av: ["arcana vault"], bounties: ["bounty"], h09: ["h 09"], "1999": ["hollvania"], hollvania: ["hollvania"],
    ah: ["archon hunt"], nc: ["netracells"], net: ["netracells"], da: ["deep archimedea"], eda: ["deep archimedea"], ta: ["temporal archimedea"], eta: ["temporal archimedea"],
    fiss: ["fissure"], fissures: ["fissure"], crack: ["fissure"], cracking: ["fissure"], acos: ["acolytes"], aco: ["acolytes"], cache: ["caches"],
  };
  const RU_KEYS = "йцукенгшщзхъфывапролджэячсмитьбю", EN_KEYS = "qwertyuiop[]asdfghjkl;'zxcvbnm,.";

  const fold = s => String(s).toLowerCase().replace(/[а-я]/g, c => EN_KEYS[RU_KEYS.indexOf(c)] || c)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }

  function wordScore(word, x, loose) {
    const has = (text, phrase) => (" " + text).includes(" " + phrase);
    const alias = Object.hasOwn(ALIASES, word) ? ALIASES[word] : [];
    if (alias.some(p => has(x.name, p))) return 7;
    if (alias.some(p => has(x.text, p))) return 6;
    if (has(x.name + " ", word + " ")) return 5;
    if (has(x.name, word)) return 4;
    if (has(x.text + " ", word + " ")) return 3;
    if (has(x.text, word)) return 2;
    if (word.length > 2 && has(x.drops, word)) return 1;
    if (loose && word.length > 3 && (x.name + " " + x.text).split(" ").some(w => [-1, 0, 1].some(d => near(word, w.slice(0, word.length + d))))) return 1;
    return 0;
  }

  function search(query, list, entry, strict = false) {
    const words = fold(query).split(" ").filter(Boolean);
    if (!words.length) return [];
    const run = loose => list.map(item => {
      const scores = words.map(w => wordScore(w, entry(item), loose));
      return {item, score: scores.every(Boolean) ? scores.reduce((a, b) => a + b, 0) : 0};
    }).filter(r => r.score);
    const exact = run(false);
    return (exact.length || strict ? exact : run(true)).sort((a, b) => b.score - a.score).map(r => r.item);
  }

  const api = {ctxFor, missionsOf, timedRun, timerMinutes, runDate, findRelic, cleanDraft, moveMinutes, undoDraft, shortDrops, soloOnly, soldRun, tierLoot, endedFissures, fitted, pricesKept, resourcePerHour, resourceFarms, fold, search, dropStats, logDrops, FARM_SALES, TRADE, TRACES, traceShare, openedValue, ayaValue, learnTimes, runTrades, runRate, timeKey, CYCLES, cycleNow, runStats, ownTime, standingWorth, relicSale, hasBonus, MODES, UNKNOWN, LOADING, FLIGHT, BETWEEN, minutes, runMinutes, killsOf, guessed, maxed, itemValue, bestOf, relicValue, relicDucats, farmResult, tierRelics, fissureFarms, nightWindow, allFarms, relicRows, ducatRows};
  if (typeof module !== "undefined") module.exports = api;
  else root.Calc = api;
})(this);
