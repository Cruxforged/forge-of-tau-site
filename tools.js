(function (root) {
  const MOST = 999, STANDING = 999999, NAMES = 4;
  let gone = null, wishNote = "", touched = new Map(), stepping = "", wiped = null, resetAt = -Infinity, wishOptions = null;

  const goodWish = w => !!w && typeof w === "object" && Number.isFinite(w.price) && w.price > 0;
  function wishRows(wishes, priceOf) {
    return Object.entries(wishes).filter(([, w]) => goodWish(w)).map(([slug, w]) => {
      const now = priceOf(slug) ?? null, buy = !!w.buy, off = now == null ? null : buy ? now - w.price : w.price - now;
      return {slug, buy, price: w.price, now, off, reached: off != null && off <= 0};
    }).sort((a, b) => b.reached - a.reached || (a.off == null) - (b.off == null) || a.off / a.price - b.off / b.price || a.slug.localeCompare(b.slug, "en"));
  }

  const cleanCount = v => Math.min(MOST, Math.max(0, Math.floor(+v) || 0));
  const cleanStanding = v => Math.min(STANDING, Math.max(0, Math.floor(+v) || 0));

  function ownedWorth(owned, each) {
    return Object.entries(owned).reduce((t, [name, n]) => ({count: t.count + n, value: t.value + n * each(name)}), {count: 0, value: 0});
  }

  function bestBuy(items, standing) {
    const list = items.filter(i => i.cost > 0 && i.per1k > 0 && i.sales != null).map(i => ({i, cost: i.cost, worth: i.per1k * i.cost / 1000, most: Math.max(1, Math.floor(i.sales / 2))}))
      .sort((a, b) => b.i.per1k - a.i.per1k || a.cost - b.cost);
    const fill = order => {
      let left = standing, value = 0;
      const buys = new Map();
      for (const {x, most} of order) {
        const n = Math.min(most - (buys.get(x) || 0), Math.floor(left / x.cost));
        if (n <= 0) continue;
        buys.set(x, (buys.get(x) || 0) + n);
        left -= n * x.cost;
        value += n * x.worth;
      }
      return {buys, left, value};
    };
    const all = list.map(x => ({x, most: x.most}));
    const tries = [all, ...list.map(x => [{x, most: 1}, ...all]), ...list.map(x => all.filter(o => o.x !== x))];
    const best = tries.map(fill).reduce((a, b) => b.value > a.value + 1e-9 ? b : a);
    return {left: best.left, value: best.value, buys: list.filter(x => best.buys.has(x)).map(x => ({item: x.i, n: best.buys.get(x)}))};
  }

  function sellableOf(items, relics, others) {
    const all = new Map(others.filter(i => i.slug && i.name).map(i => [i.slug, {name: i.name, thumb: i.thumb}]));
    for (const [slug, i] of Object.entries(items)) all.set(slug, {name: i.name, thumb: i.thumb});
    for (const [name, r] of Object.entries(relics)) if (r.slug) all.set(r.slug, {name: name + " Relic", relic: name});
    return all;
  }
  function findSellable(name, all, fold) {
    const text = fold(name);
    for (const [slug, i] of all) if (fold(i.name) === text || i.relic && fold(i.relic) === text) return slug;
    return null;
  }

  function sellable() {
    if (!wishOptions || wishOptions.data !== data || wishOptions.items !== items) {
      const all = sellableOf(data.items, data.relics, items);
      wishOptions = {data, items, all, html: [...new Set([...all.values()].map(i => i.name))].map(n => `<option value="${esc(n)}">`).join("")};
    }
    return wishOptions;
  }
  const wishes = () => data && market ? wishRows(Notes.all("w/"), slug => Object.hasOwn(market.prices, slug) ? priceOf(slug) : null) : [];
  const wishName = slug => sellable().all.get(slug)?.name || slug.replace(/_/g, " ");
  function wishThumb(slug) {
    const i = sellable().all.get(slug);
    return i && i.relic ? relicThumb(i.relic) : i && realThumb(i.thumb) || "icon:" + slug;
  }
  const wishBadge = () => {
    const n = wishes().filter(w => w.reached).length;
    return n ? `<em class="hits">${n}</em>` : "";
  };
  function wishGoal() {
    const hit = wishes().filter(w => w.reached);
    return hit.length ? goal("#f2b78a", "wishes", "Wishlist", `${hit.length} reached`, hit.slice(0, NAMES).map(w => `<span>${esc(wishName(w.slug))}</span>`).join("") + (hit.length > NAMES ? `<span>and ${hit.length - NAMES} more</span>` : "")) : "";
  }
  function pageWishes() {
    put($("tools"), `<form class="wish" novalidate><input type="text" name="thing" maxlength="60" list="sellable" data-f="t-wish" placeholder="Item" aria-label="Item" autocomplete="off"><datalist id="sellable"></datalist><select name="buy" data-f="t-wishbuy" aria-label="Buy or sell"><option value="1">Buy below</option><option value="">Sell above</option></select><label>Platinum<input type="number" name="price" min="1" max="100000" step="1" data-f="t-wishprice"></label><button class="plain" data-f="t-wishadd">Add</button></form>`);
    const names = $("sellable"), {html} = sellable();
    if (names._html !== html) names.innerHTML = names._html = html;
    const q = query(), all = wishes(), list = all.filter(w => wishName(w.slug).toLowerCase().includes(q));
    const far = w => w.now == null ? "" : w.now === w.price ? "same price" : `${num(Math.abs(w.now - w.price), 1)}p ${w.now > w.price ? "above" : "below"}`;
    const state = w => (w.reached ? "<mark>Reached</mark>" : "") + (far(w) ? `<span>${far(w)}</span>` : '<span class="dim">—</span>');
    const row = w => `<tr class="${w.reached ? "reached" : ""}">${cell(wishThumb(w.slug), marketLink(w.slug, wishName(w.slug)), [`<span>${w.buy ? "Buy below" : "Sell above"}<b class="slim">${num(w.price, 1)}p</b></span>`, w.now == null ? "" : `<span class="slim">${state(w)}</span>`])}
      <td class="opt">${plat(w.price)}</td><td class="price">${plat(w.now)}</td><td class="opt"><span class="far">${state(w)}</span></td><td class="acts"><button class="plain small" data-f="wd-${esc(w.slug)}" data-act="t-drop" data-arg="${esc(w.slug)}" aria-label="Delete ${esc(wishName(w.slug))}">Delete</button></td></tr>`;
    put($("tbl"), (wishNote ? `<p class="note" role="status">${wishNote}</p>` : "")
      + (list.length ? `<table>${head([["", "Item"], ["", "Wanted", "opt"], ["", "Sold for"], ["", "Difference", "opt"], ["", ""]])}<tbody>${list.map(row).join("")}</tbody></table>` : empty(all.length ? "Nothing found" : "No items yet"))
      + (gone ? `<div class="row undo"><span class="who">Item deleted</span><button class="plain" data-f="wd-undo" data-act="t-undrop">Undo</button></div>` : ""));
  }
  function addWish() {
    const {thing, buy, price} = $("tools").querySelector(".wish").elements, name = thing.value.trim();
    if (!name) return thing.focus();
    const slug = findSellable(name, sellable().all, Calc.fold);
    wishNote = slug ? "" : "No such item";
    if (!slug) thing.focus();
    else if (!(+price.value > 0)) price.focus();
    else {
      Notes.set("w/" + slug, {buy: !!buy.value, price: Math.min(+price.max, Math.max(1, Math.round(+price.value * 10) / 10))});
      gone = null;
      thing.value = price.value = "";
      thing.focus();
    }
    renderMain();
  }

  const ownCount = name => cleanCount(Notes.get("r/" + name));
  function ownedRelics() {
    const now = [filters.owned, view.sort, view.dir, view.q].join();
    if (now !== stepping) touched.clear();
    stepping = now;
    const owned = Object.fromEntries(Object.entries(Notes.all("r/")).filter(([k]) => Object.hasOwn(data.relics, k)).map(([k, v]) => [k, cleanCount(v)]).filter(([, n]) => n));
    const {count: total, value} = ownedWorth(owned, name => lootValue("r", name));
    return {total, shown: name => !!owned[name] || touched.has(name), line: total ? `You have ${count(total, "relic")} worth ${fine(value)}p` : ""};
  }
  const ownOrder = name => touched.has(name) ? touched.get(name) : ownCount(name);
  const relicTools = own => (own.total ? stateSelect() : "") + check("vaulted", "Show vaulted") + check("owned", "Owned");
  const ownedLine = own => `<p class="note" data-owned="1"${own.line ? "" : " hidden"}>${own.line}</p>`;
  function ownBox(name, label) {
    const id = esc(name), n = ownCount(name);
    return `<span class="own${n ? "" : " zero"}">${label ? "<i>Owned</i>" : ""}<button class="plus" data-f="ol-${id}" data-act="t-less" data-arg="${id}" aria-label="One ${id} less">−</button><input type="number" min="0" max="${MOST}" step="1" data-own="${id}" data-f="on-${id}" value="${n}" aria-label="Owned ${id}"><button class="plus" data-f="om-${id}" data-act="t-more" data-arg="${id}" aria-label="One ${id} more">+</button></span>`;
  }
  function saveOwned(name, n) {
    if (!touched.has(name)) touched.set(name, ownCount(name));
    Notes.set("r/" + name, cleanCount(n) || null);
    for (const i of $("tbl").querySelectorAll(`[data-own="${CSS.escape(name)}"]`)) {
      i.value = ownCount(name);
      i.closest(".own").classList.toggle("zero", !ownCount(name));
    }
    $("tbl")._html = null;
    const line = $("tbl").querySelector("[data-owned]");
    if (!line) return;
    const own = ownedRelics();
    line.textContent = own.line;
    line.hidden = !own.line;
    put($("tools"), relicTools(own));
  }
  const setOwned = t => saveOwned(t.dataset.own, t.value);
  function stepOwned(name, step) {
    const top = () => document.activeElement.getBoundingClientRect().top, was = top();
    saveOwned(name, ownCount(name) + step);
    if (!ownCount(name)) document.activeElement.closest(".own")?.querySelector(".plus:last-child").focus({preventScroll: true});
    if (document.activeElement.dataset.f) scrollBy({top: top() - was, behavior: "instant"});
  }
  function relicsToOpen(f) {
    const known = new Set(f.best.map(x => x.name)), ctx = Calc.ctxFor(f.id, farmCache.ctx);
    const vaulted = Object.keys(Notes.all("r/")).filter(k => !known.has(k) && Object.hasOwn(data.relics, k) && data.relics[k].tier === f.use).map(name => ({name, value: Calc.openedValue(name, 0, ctx)}));
    return [...f.best, ...vaulted].map(x => ({...x, own: ownCount(x.name)})).filter(x => x.own || known.has(x.name));
  }

  const standing = () => Object.hasOwn(SYN, view.tab) && !query() ? cleanStanding(Notes.get("s/" + view.tab)) : 0;
  const standingField = () => Object.hasOwn(SYN, view.tab) && !query() ? `<label>Your standing<input type="number" class="wide" min="0" max="${STANDING}" step="1000" data-standing="${view.tab}" data-f="st-${view.tab}" value="${standing() || ""}"></label>` : "";
  function setStanding(t) {
    Notes.set("s/" + t.dataset.standing, cleanStanding(t.value) || null);
    t.value = cleanStanding(t.value) || "";
    $("tools")._html = null;
    renderSoon();
  }
  function standingPlan(list) {
    const have = standing();
    const known = have && market ? list.map(i => ({...i, sales: salesOf(i.slug)})).filter(i => i.sales != null) : [];
    if (!known.length) return "";
    const plan = bestBuy(known, have);
    if (!plan.buys.length && known.some(i => i.cost <= have)) return "";
    return `<section class="plan"><h2>Best purchase</h2>${plan.buys.length ? `<p>${plan.buys.map(({item, n}) => `<span>${n} ×&nbsp;<a class="name" href="https://warframe.market/items/${encodeURIComponent(item.slug)}" target="_blank" rel="noopener">${esc(item.name)}</a></span>`).join(", ")}</p>${metaBox([`<b>${fine(plan.value)}p</b>`, `${num(plan.left)} standing left`])}` : "<p>Not enough standing</p>"}</section>`;
  }

  function resetUndo() {
    if (wiped && JSON.stringify(settings) !== wiped.after) wiped = null;
    return wiped && wiped.before;
  }
  const resetAgain = e => e.detail > 1 || performance.now() - resetAt < 600;
  function resetDone(before) {
    resetAt = performance.now();
    wiped = before ? {before, after: JSON.stringify(settings)} : null;
  }

  function toolsLeave() {
    gone = wiped = null;
    wishNote = "";
    touched.clear();
  }
  function toolAction(act, arg) {
    if (act === "add") return addWish();
    if (act === "more" || act === "less") return stepOwned(arg, act === "more" ? 1 : -1);
    let next = "wd-undo";
    wishNote = "";
    if (act === "drop") {
      gone = {slug: arg, wish: Notes.get("w/" + arg)};
      Notes.set("w/" + arg, null);
    } else if (act === "undrop" && gone) {
      Notes.set("w/" + gone.slug, gone.wish);
      next = "wd-" + gone.slug;
      gone = null;
    }
    renderMain();
    $("tbl").querySelector(`[data-f="${CSS.escape(next)}"]`)?.focus({preventScroll: true});
  }

  if (typeof module !== "undefined") module.exports = {wishRows, sellableOf, findSellable, cleanCount, cleanStanding, ownedWorth, bestBuy};
  else Object.assign(root, {wishBadge, wishGoal, pageWishes, ownOrder, ownedRelics, relicTools, ownedLine, ownBox, setOwned, relicsToOpen, standing, standingField, setStanding, standingPlan, resetUndo, resetAgain, resetDone, toolsLeave, toolAction});
})(this);
