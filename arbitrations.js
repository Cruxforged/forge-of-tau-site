(function (root) {
  const MAPS = {
    "Callisto (Jupiter)": ["Interception", "S", "Hard", "800-1,000", "do not loot past the big door alone"],
    "Alator (Mars)": ["Interception", "S", "Hard", "800-1,000"],
    "Cytherean (Venus)": ["Interception", "S", "Very hard", "800-1,000"],
    "Xini (Eris)": ["Interception", "S", "Very hard", "800-1,000"],
    "Tyana Pass (Mars)": ["Mirror Defense", "S", "Hard", "700-1,000"],
    "Munio (Deimos)": ["Mirror Defense", "S", "Hard", "600-900", "Vitus disappears fast"],
    "Cinxia (Ceres)": ["Interception", "A", "Easy", "600-800"],
    "Casta (Ceres)": ["Defense", "A", "Easy", "450-550"],
    "Seimeni (Ceres)": ["Defense", "A", "Easy", "450-550"],
    "Sinai (Jupiter)": ["Defense", "A", "Very hard", "400-500"],
    "Hyf (Deimos)": ["Defense", "B", "Easy", "450-600", "keep the doors open with specters"],
    "Larzac (Europa)": ["Defense", "B", "Easy", "450-550"],
    "Sechura (Pluto)": ["Defense", "B", "Easy", "450-550"],
    "Akkad (Eris)": ["Defense", "B", "Easy", "450-550", "Vitus disappears fast"],
    "Kala-azar (Eris)": ["Defense", "B", "Easy", "450-550", "Vitus disappears fast"],
    "Taranis (Void)": ["Defense", "B", "Medium", "450-550"],
    "Belenus (Void)": ["Defense", "B", "Medium", "450-550"],
    "Oestrus (Eris)": ["Infested Salvage", "B", "Hard", "500-700"],
    "Kadesh (Mars)": ["Defense", "B", "Hard", "450-550"],
    "Spear (Mars)": ["Defense", "B", "Hard", "450-550"],
    "Coba (Earth)": ["Defense", "B", "Hard", "400-550", "huge map"],
    "Lith (Earth)": ["Defense", "B", "Hard", "400-550", "huge map"],
    "Mithra (Void)": ["Interception", "C", "Easy", "600-750"],
    "Ose (Europa)": ["Interception", "C", "Easy", "600-800"],
    "Odin (Mercury)": ["Interception", "C", "Easy", "500-700"],
    "Hydron (Sedna)": ["Defense", "C", "Easy", "400-550"],
    "Helene (Saturn)": ["Defense", "C", "Easy", "400-550"],
    "Paimon (Europa)": ["Defense", "C", "Easy", "450-550"],
    "Tessera (Venus)": ["Defense", "C", "Easy", "450-550"],
    "Outer Terminus (Pluto)": ["Defense", "C", "Easy", "450-550"],
    "Stephano (Uranus)": ["Defense", "C", "Easy", "450-550"],
    "Rhea (Saturn)": ["Interception", "", "Very easy", "550-625", "few enemies, slow"],
    "Sangeru (Sedna)": ["Defense", "", "Very easy", "550-625", "few enemies, slow"],
    "Io (Jupiter)": ["Defense", "C", "Very hard", "400-500"],
    "Gulliver (Phobos)": ["Defense", "C", "Very hard", "400-500"],
    "Romula (Venus)": ["Defense", "C", "Very hard", "400-500"],
    "Proteus (Neptune)": ["Defense", "C", "Very hard", "400-500"],
    "Umbriel (Uranus)": ["Interception", "D", "Hard", "400-700"],
    "Cerberus (Pluto)": ["Interception", "D", "Easy", "450-550"],
    "Gaia (Earth)": ["Interception", "D", "Easy", "400-500"],
    "Stöfler (Lua)": ["Defense", "D", "Very hard", "400-500", "the map changes twice"],
    "Berehynia (Sedna)": ["Interception", "D", "Easy", "200-400"],
    "Lares (Mercury)": ["Defense", "D", "", ""],
  };
  const TYPES = [
    ["Interception", "good", "Most Vitus per run. Start with Cinxia, avoid Umbriel, Cerberus, Gaia, Berehynia"],
    ["Mirror Defense", "squad", "As much Vitus as Interception, but both maps are hard"],
    ["Defense", "good", "The easiest start: Casta, Seimeni, Hyf, Larzac"],
    ["Infested Salvage", "ok", "One map, Oestrus: many enemies, hard to hold"],
    ["Survival", "squad", "Big maps, little Vitus without voice chat. Best on Terrorem, then Void"],
    ["Disruption", "squad", "Big maps, little Vitus without voice chat"],
    ["Excavation, Defection, Alchemy, Zariman", "", ""],
  ];
  const VERDICTS = {run: "Run it", squad: "Strong squad only", good: "Good", ok: "OK", skip: "Skip", "": "Not rated"};
  const ORDER = ["", "skip", "ok", "squad", "good", "run"];
  const HOUR = 3600;

  function verdict(node, mode) {
    const map = Object.hasOwn(MAPS, node) ? MAPS[node] : null;
    if (!map) return mode === "Survival" || mode === "Disruption" ? "squad" : "";
    if (map[1] === "S") return "squad";
    const score = ({A: 3, B: 2, C: 1, "": 1})[map[1]] || 0;
    return ["skip", "ok", "good", "run"][Math.max(0, score - ({"Hard": 1, "Very hard": 2}[map[2]] || 0))];
  }

  const slot = ([from, node, mode]) => ({from, until: from + HOUR, node, mode, verdict: verdict(node, mode)});
  const current = (rows, now) => (rows || []).filter(r => r[0] <= now && r[0] + HOUR > now).map(slot)[0] || null;
  const next = (rows, now, wanted, limit) => (rows || []).filter(r => r[0] > now).map(slot).filter(s => wanted.includes(s.verdict)).slice(0, limit);
  const maps = (rows, now) => Object.entries(MAPS).map(([node, [mode, tier, level, vitus, tip]]) => {
    const row = (rows || []).find(r => r[1] === node && r[0] + HOUR > now);
    return {node, mode, tier, level, vitus, tip: tip || "", verdict: verdict(node, mode), from: row ? row[0] : null};
  });

  const api = {MAPS, TYPES, VERDICTS, ORDER, verdict, current, next, maps};
  if (typeof module !== "undefined") module.exports = api;
  else root.Arby = api;
})(this);
