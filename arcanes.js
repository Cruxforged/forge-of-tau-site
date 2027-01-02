(function (root) {
  const RANKED = .8, HAUL = 12, PULLS = 3;
  const RARITY = {common: ["Common", "#d0946a"], uncommon: ["Uncommon", "#c5d2da"], rare: ["Rare", "#e6bd69"], legendary: ["Legendary", "#b9a6e8"]};
  let packData = null, packState = "", packTimer = null, packTries = 0, packIdle = false, sim = {id: ""};

  function pickWeighted(weights, rng) {
    let left = rng() * weights.reduce((t, w) => t + w, 0), last = 0;
    for (let i = 0; i < weights.length; i++) {
      if (!weights[i]) continue;
      last = i;
      left -= weights[i];
      if (left < 0) break;
    }
    return last;
  }

  function drawPack(pack, rng) {
    const weights = pack.drops.map(d => d.chance);
    return Array.from({length: pack.size}, () => {
      const i = pickWeighted(weights, rng);
      if (pack.unique) weights[i] = 0;
      return i;
    });
  }

  function drawnOnce(weights, size) {
    const found = weights.map(() => 0);
    const walk = (left, total, p, deep) => {
      if (!deep || total < 1e-9) return;
      left.forEach((w, i) => {
        if (!w) return;
        const next = p * w / total;
        found[i] += next;
        walk(left.map((x, k) => k === i ? 0 : x), total - w, next, deep - 1);
      });
    };
    walk(weights, weights.reduce((t, w) => t + w, 0), 1, size);
    return found;
  }

  function packOdds(pack) {
    const weights = pack.drops.map(d => d.chance);
    if (pack.unique) return drawnOnce(weights, pack.size).map(p => ({copies: p, chance: p}));
    return weights.map(p => ({copies: pack.size * p, chance: 1 - (1 - p) ** pack.size}));
  }

  function packWorth(pack, known, value) {
    const odds = packOdds(pack);
    const drops = pack.drops.map((d, i) => ({...d, inPack: odds[i].chance, value: value(d.slug), adds: odds[i].copies * value(d.slug), known: known(d.slug)}));
    const have = drops.filter(d => d.known), ranked = have.reduce((t, d) => t + d.chance, 0) >= RANKED - 1e-6;
    const mean = drops.reduce((t, d) => t + d.adds, 0);
    return {...pack, drops, have: have.length, mean, each: ranked ? mean : null, rate: ranked ? mean * 1000 / pack.cost : null};
  }

  function priced(row) {
    return !!row && (row[0] != null || row[2] != null);
  }

  function vosforRate(packs) {
    return Math.max(0, ...packs.filter(p => p.currency === "Vosfor" && !p.unsure && p.each != null).map(p => p.each / p.cost));
  }

  function vosforRows(list, rate, known, value) {
    return list.filter(a => known(a.slug)).map(a => {
      const each = value(a.slug), melted = a.vosfor * rate;
      return {...a, value: each, melted, gain: melted - each};
    });
  }

  function shopRows(goods, known, value) {
    return goods.map(g => {
      const each = known(g.slug) ? value(g.slug) : null;
      return {...g, value: each, rate: each == null ? null : each / g.cost};
    });
  }

  const onArcanes = () => (PARENT[view.tab] || view.tab) === "arcanes";

  function retryPacks() {
    if (onArcanes()) loadPacks();
    else packIdle = true;
  }

  async function loadPacks() {
    if (packState === "busy") return;
    clearTimeout(packTimer);
    packIdle = false;
    packState = "busy";
    let fresh = null, busy = false;
    try {
      const r = await fetch(apiUrl("packs"), {signal: AbortSignal.timeout(15000)});
      if (r.ok) fresh = await r.json();
      else busy = r.status === 503 && ++packTries < 10;
    } catch (e) {}
    if (!fresh || !Array.isArray(fresh.packs) || !Array.isArray(fresh.vosfor)) fresh = null;
    if (fresh) packData = {...fresh, shops: fresh.shops || []};
    packState = fresh ? "" : busy ? "waiting" : "failed";
    if (!packData || packData.vosfor.some(a => !a.slug)) packTimer = setTimeout(retryPacks, packData ? 60000 : busy ? 3000 : 5000);
    if (onArcanes() || query()) renderMain();
  }

  function arcaneMarket() {
    const items = Object.create(data.items);
    for (const a of packData.vosfor) if (a.slug) items[a.slug] = {arcane: true};
    const ctx = {data: {items}, prices: market.prices, settings};
    const known = slug => !!slug && priced(market.prices[slug]), value = slug => Calc.itemValue(slug, ctx);
    return {known, value, packs: packData.packs.map(p => packWorth(p, known, value))};
  }

  function arcaneHits(hit) {
    if (packIdle || !packData && !packState) loadPacks();
    if (!packData) return [];
    const packs = arcaneMarket().packs, seen = new Set();
    return [...packs.filter(p => hit(p.name)).map(p => ({name: p.name, pack: p.name, thumb: arcThumb(bestDrops(p)[0]), price: p.each})),
      ...packs.flatMap(p => p.drops.filter(d => hit(d.name)).map(d => ({name: plain(d.name), pack: p.name, thumb: arcThumb(d), price: priceOf(d.slug)}))).filter(a => !seen.has(a.name) && seen.add(a.name))];
  }

  function packsMissing() {
    if (packIdle || !packData && !packState) loadPacks();
    if (packData) return false;
    put($("tbl"), packState === "failed" ? empty(offline ? "No connection to the server" : "Packs did not load") : GHOST);
    return true;
  }

  const rarity = key => Object.hasOwn(RARITY, key || "") ? `<span class="rar" style="--c:${RARITY[key][1]}">${RARITY[key][0]}</span>` : "";
  const rarityColor = key => Object.hasOwn(RARITY, key || "") ? RARITY[key][1] : "var(--gold)";
  const arcThumb = x => realThumb(x.thumb) || "icon:" + (x.slug || "arcane_");
  const arcName = x => x.slug ? marketLink(x.slug, plain(x.name)) : plainName(plain(x.name));
  const counted = v => v == null ? plat(null) : num(v, v < .1 ? 2 : v < 10 ? 1 : 0) + "p";
  const plain = name => name.replace(/ \(Veiled\)$/, "");
  const slim = text => `<span class="slim">${text}</span>`;
  const bestDrops = p => [...p.drops].sort((a, b) => b.value - a.value || b.adds - a.adds);
  const unsureNote = p => p.unsure ? '<span>odds not confirmed</span>' : "";
  const pricesNote = p => p.each == null ? `${p.have} of ${p.drops.length} prices` : "";
  const arcMatch = (...names) => { const q = Calc.fold(view.q).trim(); return !q || names.some(n => Calc.fold(n).includes(q)); };

  function sortFor(cols) {
    if (view.sort && !cols.some(c => c[0] === view.sort)) view.sort = "";
  }

  const shopNow = () => (packData.shops.find(s => s.currency === view.mode) || packData.shops[0]).currency;

  function pageArcanes() {
    put($("tools"), seg("kind", [["", "Packs"], ["dissolve", "Dissolve"], ["sell", "Sell"], ["shops", "Shops"]], view.kind, "View") + (view.kind === "shops" && packData && packData.shops.length && !query() ? select("mode", packData.shops.map(s => [s.currency, s.currency]), shopNow(), "Currency") : ""));
    if (packsMissing()) return;
    const m = arcaneMarket();
    if (view.kind !== "shops" && !vosforRate(m.packs) && market.done < market.total) return put($("tbl"), GHOST);
    put($("tbl"), view.kind === "shops" ? shopsView(m) : view.kind ? vosforView(m, view.kind === "sell") : packsView(m));
  }

  function packsView(m) {
    const cols = [["name", "Collection"], ["", "Best drops", "opt"], ["each", "Per pack", "opt"], ["rate", "Per 1,000 Vosfor"]];
    sortFor(cols);
    const found = m.packs.filter(p => arcMatch(p.name, ...p.drops.map(d => d.name)));
    const main = found.filter(p => p.currency === "Vosfor"), other = found.filter(p => p.currency !== "Vosfor");
    const max = Math.max(...main.map(p => p.rate || 0), 0), maxOther = Math.max(...other.map(p => p.each || 0), 0);
    const name = p => openButton("pack/" + p.name, p.name), best = p => p.each != null ? `best ${esc(plain(bestDrops(p)[0].name))}` : "";
    const trio = p => `<td class="opt"><div class="trio">${bestDrops(p).slice(1, 4).map(d => `<span class="well">${pic(arcThumb(d))}</span>`).join("")}</div></td>`;
    const worthCell = (v, top) => `<td class="worth">${v == null ? '<span class="dim">—</span>' : bar(v, top, fine(v) + "p")}</td>`;
    const top = p => ({thumb: arcThumb(bestDrops(p)[0]), name: name(p), meta: [best(p)], value: fine(p.rate) + "p"});
    const row = p => `<tr>${cell(arcThumb(bestDrops(p)[0]), name(p), [best(p), pricesNote(p), unsureNote(p)])}${trio(p)}<td class="opt">${p.each == null ? plat(null) : fine(p.each) + "p"}</td>${worthCell(p.rate, max)}</tr>`;
    const otherRow = p => `<tr>${cell(arcThumb(bestDrops(p)[0]), name(p), [best(p), pricesNote(p), slim(`${num(p.cost)} ${esc(p.currency)}`), unsureNote(p)])}${trio(p)}<td class="opt">${num(p.cost)} ${esc(p.currency)}</td>${worthCell(p.each, maxOther)}</tr>`;
    if (!found.length) return empty("Nothing found");
    return `<div class="even">` + (main.length ? table(cols, main, row, {sort: "rate", top, cards: true, full: true, sure: p => !p.unsure}) : "")
      + (other.length ? `<h2>Other currencies</h2><table>${head([["", "Collection"], ["", "Best drops", "opt"], ["", "Cost", "opt"], ["", "Per pack"]])}<tbody>${[...other].sort((a, b) => (b.each ?? -1) - (a.each ?? -1)).map(otherRow).join("")}</tbody></table>` : "") + "</div>";
  }

  function vosforView(m, sell) {
    const cols = [["name", "Arcane"], ["price", "Price", "opt"], ["vosfor", "Vosfor", "opt"], ["value", "Value"], ["melted", "As Vosfor", "opt"], ["gain", "Gain"]];
    sortFor(cols);
    const rare = new Map(m.packs.flatMap(p => p.drops.map(d => [d.name, d.rarity])));
    const rate = vosforRate(m.packs);
    if (!rate) return empty("No prices yet");
    const all = vosforRows(packData.vosfor, rate, m.known, m.value).map(a => ({...a, price: priceOf(a.slug), gain: sell ? -a.gain : a.gain}))
      .filter(a => a.gain >= .05 && (!sell || Math.max(a.price || 0, a.value) >= settings.minPrice));
    const list = all.filter(a => arcMatch(a.name)), max = Math.max(...list.map(a => a.gain), 0);
    const row = a => `<tr>${cell(arcThumb(a), arcName(a), [rarity(rare.get(a.name))])}<td class="opt dim">${plat(a.price)}</td><td class="opt dim">${num(a.vosfor)}</td><td class="price">${counted(a.value)}</td><td class="opt">${counted(a.melted)}</td><td class="worth">${bar(a.gain, max, "+" + counted(a.gain))}</td></tr>`;
    return list.length ? table(cols, list, row, {sort: "gain"}) : empty(all.length ? "Nothing found" : sell ? "Nothing to sell" : "Nothing to dissolve");
  }

  function shopsView(m) {
    const cols = [["name", "Item"], ["price", "Price", "opt"], ["cost", "Cost", "opt"], ["value", "Value"], ["rate", "Per unit"]];
    sortFor(cols);
    const shops = packData.shops.filter(s => query() || s.currency === shopNow()).map(s => ({...s, rows: shopRows(s.goods.filter(g => arcMatch(g.name, s.name, s.currency)), m.known, m.value).map(g => ({...g, price: priceOf(g.slug)}))})).filter(s => s.rows.length);
    if (!shops.length) return empty("Nothing found");
    return `<div class="even">${shops.map((s, i) => {
      const max = Math.max(...s.rows.map(g => g.rate || 0), 0);
      const row = g => `<tr>${cell(arcThumb(g), arcName(g), [slim(`costs ${num(g.cost)}`), g.limit ? esc(g.limit) : ""])}<td class="opt dim">${plat(g.price)}</td><td class="opt dim">${num(g.cost)}</td><td class="price">${counted(g.value)}</td><td class="worth">${g.rate == null ? '<span class="dim">—</span>' : bar(g.rate, max, num(g.rate, g.rate < 1 ? 2 : 1) + "p")}</td></tr>`;
      return `<div class="sec"><h2>${esc(s.currency)}</h2>${s.name && s.name !== s.currency ? `<span class="tally">${esc(s.name)}</span>` : ""}</div>` + table(cols, s.rows, row, {sort: "rate", full: true}).replaceAll('data-f="s-', `data-f="s-${i}-`);
    }).join("")}</div>`;
  }

  function openedPack(p) {
    if (sim.id !== p.name) sim = {id: p.name, n: 0, got: new Map(), last: [], fresh: false};
    return sim;
  }

  function pullSlots(p) {
    const s = openedPack(p);
    return Array.from({length: Math.min(PULLS, p.size)}, (_, k) => {
      const d = p.drops[s.last[k]];
      return d ? `<div class="pull ${s.fresh ? "new" : ""}" style="--i:${k};--c:${rarityColor(d.rarity)}">${art(arcThumb(d))}<span class="name">${esc(plain(d.name))}</span><b>${d.known ? counted(d.value) : plat(null)}</b></div>`
        : `<div class="pull">${art("", 0, `<svg class="i" viewBox="0 0 24 24" style="color:var(--edge)" aria-hidden="true">${ICONS.arcanes}</svg>`)}</div>`;
    }).join("");
  }

  function pullButtons(p) {
    return `<button class="plain go" data-f="a-1" data-act="a-open" data-arg="1">Open 1</button><button class="plain" data-f="a-10" data-act="a-open" data-arg="10">Open 10</button>${openedPack(p).n ? '<button class="plain" data-f="a-reset" data-act="a-reset">Reset</button>' : ""}`;
  }

  function pullTotals(p) {
    const s = openedPack(p);
    if (!s.n) return "";
    const kinds = [...s.got].map(([i, n]) => ({d: p.drops[i], n})).sort((a, b) => b.d.value * b.n - a.d.value * a.n);
    const got = kinds.reduce((t, k) => t + k.d.value * k.n, 0), diff = Math.round(got - s.n * p.mean);
    const facts = [[num(s.n), s.n === 1 ? "pack" : "packs"], [num(s.n * p.cost), esc(p.currency)], [counted(got), "got"], [diff ? `<span class="${diff < 0 ? "down" : "up"}">${diff < 0 ? "−" : "+"}${num(Math.abs(diff))}p</span>` : "0p", "against average"]];
    return factList(facts) + (s.n > 1 ? `<div class="haul">${kinds.slice(0, HAUL).map(({d, n}) => `<span style="--c:${rarityColor(d.rarity)}"><i class="well" role="img" aria-label="${esc(plain(d.name))}">${pic(arcThumb(d))}</i>${n > 1 ? "×" + num(n) : "&nbsp;"}</span>`).join("")}</div>` : "");
  }

  function packBody(p) {
    const vosfor = p.currency === "Vosfor", best = bestDrops(p)[0], value = vosfor ? p.rate : p.each;
    const about = solo({thumb: arcThumb(best), meta: [p.each != null ? `best ${esc(plain(best.name))}` : "", pricesNote(p), unsureNote(p)], value: value == null ? "—" : fine(value) + "p", unit: vosfor ? "platinum per 1,000 Vosfor" : "platinum per pack",
      facts: [...(vosfor ? [[p.each == null ? "—" : fine(p.each) + "p", "per pack"]] : []), [num(p.cost), esc(p.currency)], [p.drops.length, p.drops[0].name.includes("Riven") ? "Rivens" : "arcanes"]]});
    const cols = [["name", p.drops[0].name.includes("Riven") ? "Riven" : "Arcane"], ["price", "Price", "opt"], ["value", "Value"], ["inPack", "In a pack", "opt"], ["adds", 'Adds<span class="opt"> to a pack</span>']];
    sortFor(cols);
    const list = p.drops.filter(d => arcMatch(d.name)).map(d => ({...d, price: priceOf(d.slug), value: d.known ? d.value : null, adds: d.known ? d.adds : null}));
    const max = Math.max(...p.drops.map(d => d.adds), 0);
    const row = d => `<tr>${cell(arcThumb(d), arcName(d), [rarity(d.rarity), slim(share(d.inPack))])}<td class="opt dim">${plat(d.price)}</td><td class="price">${counted(d.value)}</td><td class="opt dim">${share(d.inPack)}</td><td class="worth">${d.adds == null ? '<span class="dim">—</span>' : bar(d.adds, max, counted(d.adds), rarityColor(d.rarity))}</td></tr>`;
    const size = Math.min(PULLS, p.size);
    return about + `<div class="sec"><h2>Open packs</h2></div><section class="bench"><div class="pulls" aria-live="polite"${size < PULLS ? ` style="grid-template-columns:repeat(${size},minmax(0,170px))"` : ""}>${pullSlots(p)}</div><div class="row">${pullButtons(p)}</div><div style="display:contents">${pullTotals(p)}</div></section>`
      + `<div class="sec"><h2>Odds</h2></div>` + (list.length ? table(cols, list, row, {sort: "adds"}) : empty("Nothing found"));
  }

  function pagePack() {
    put($("tools"), "");
    if (packsMissing()) return;
    const p = arcaneMarket().packs.find(x => x.name === view.id);
    put($("tbl"), p ? packBody(p) : empty("No such pack"));
  }

  function arcaneAction(act, arg) {
    const p = packData && data && market && arcaneMarket().packs.find(x => x.name === view.id);
    if (!p) return;
    const s = openedPack(p);
    if (act === "reset") sim = {id: ""};
    else if (act === "open") {
      const rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
      const pulled = Array.from({length: +arg}, () => drawPack(p, rng)).flat();
      for (const i of pulled) s.got.set(i, (s.got.get(i) || 0) + 1);
      s.n += +arg;
      s.last = +arg > 1 ? pulled.sort((a, b) => p.drops[b].value - p.drops[a].value).slice(0, PULLS) : pulled;
      s.fresh = true;
    }
    const [slots, buttons, totals] = $("tbl").querySelector(".bench").children, key = document.activeElement.dataset.f;
    slots.innerHTML = pullSlots(p);
    if (buttons.children.length !== (openedPack(p).n ? 3 : 2)) {
      buttons.innerHTML = pullButtons(p);
      (buttons.querySelector(`[data-f="${key}"]`) || buttons.firstElementChild).focus({preventScroll: true});
    }
    totals.innerHTML = pullTotals(p);
    sim.fresh = false;
    $("tbl")._html = packBody(p);
  }

  if (typeof module !== "undefined") module.exports = {priced, pickWeighted, drawPack, packOdds, packWorth, vosforRate, vosforRows, shopRows};
  else Object.assign(root, {pageArcanes, pagePack, arcaneHits, arcaneAction});
})(this);
