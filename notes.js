const Notes = (() => {
  const KEY = "notes";
  let map = null, listeners = [];
  const good = n => n && typeof n === "object" && Number.isFinite(n.at) && "v" in n;
  const clean = raw => new Map(Object.entries(raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {}).filter(([, n]) => good(n)));
  function load() {
    if (!map) {
      let raw = null;
      try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
      map = clean(raw);
    }
    return map;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(dump())); } catch (e) {}
  }
  const dump = () => Object.fromEntries(load());
  const tell = mine => listeners.forEach(f => f(mine));
  function get(key) {
    const n = load().get(key);
    return n ? n.v : null;
  }
  function all(prefix) {
    return Object.fromEntries([...load()].filter(([k, n]) => k.startsWith(prefix) && n.v !== null).map(([k, n]) => [k.slice(prefix.length), n.v]));
  }
  function set(key, v) {
    const old = load().get(key), next = v === undefined ? null : v;
    if (JSON.stringify(old ? old.v : null) === JSON.stringify(next)) return false;
    map.set(key, {at: Math.max(Date.now(), old ? old.at + 1 : 0), v: next});
    save();
    tell(true);
    return true;
  }
  function merge(remote) {
    let changed = false;
    for (const [k, n] of clean(remote)) {
      const old = load().get(k);
      if (old && old.at >= n.at) continue;
      map.set(k, {at: n.at, v: n.v});
      changed = true;
    }
    if (changed) {
      save();
      tell(false);
    }
    return changed;
  }
  function clear() {
    map = new Map();
    try { localStorage.removeItem(KEY); } catch (e) {}
    tell(false);
  }
  const forget = () => { map = null; };
  const onChange = f => { listeners.push(f); };
  return {KEY, get, all, set, merge, dump, clear, forget, onChange};
})();

if (typeof module !== "undefined") module.exports = Notes;
