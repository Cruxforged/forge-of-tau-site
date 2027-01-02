const W_DAY = 86400, W_WEEK = 604800, W_SHIFT = 4 * W_DAY, W_BARO = 1798380000, W_BARO_STEP = 14 * W_DAY, W_PULSES = 5;
const W_MAIN = ["Crimson", "Amber", "Azure"], W_FUSED = ["Topaz", "Violet", "Emerald"], W_ALL = [...W_MAIN, ...W_FUSED];
const W_PULSE_COST = {"Deep Archimedea": 2, "Temporal Archimedea": 2};
const wShards = (normal, tauforged, colours = W_MAIN) => [...(normal ? colours.map(c => [`${c} Archon Shard`, normal]) : []), ...(tauforged ? colours.map(c => [`Tauforged ${c} Archon Shard`, tauforged]) : [])];
const W_SORTIE = [["Ayatan Anasa Sculpture", 28], ["Melee Riven Mod", 9.8], ["Rifle Riven Mod", 7], ["Pistol Riven Mod", 7], ["Shotgun Riven Mod", 2.2], ["Zaw Riven Mod", 1], ["Kitgun Riven Mod", 1]];
const W_SORTIE_RARE = [["Affinity Booster", 3.27], ["Resource Drop Chance Booster", 3.27], ["Mod Drop Chance Booster", 3.27], ["Forma", 2.5], ["Exilus Warframe Adapter", 2.5], ["Orokin Catalyst Blueprint", 2.5], ["Orokin Reactor Blueprint", 2.5], ["Legendary Core", .19]];

const W_SHARD_LIST = [
  {name: "Archon Hunt", place: "Navigation", pic: "ArchonShardAmar", max: 1, shard: {pick: W_MAIN, tau: true}, unlock: "Veilbreaker", wiki: "Archon_Hunt", more: [1], turns: 1,
    rewards: [["Shard", [["Archon Shard", 80], ["Tauforged Archon Shard", 20, "+20% after each normal one"]]], ["Extra roll", [...W_SORTIE, ["8,000 Endo", 12], ["12,000 Kuva", 12], ...W_SORTIE_RARE]]]},
  {name: "Bird 3", place: "Sanctum Anatomica", reward: "30,000 Standing", pic: "ArchonShardBoreal", max: 1, buy: true, shard: {pick: W_MAIN}, unlock: "Cavia Rank 5", cost: "30,000 Cavia Standing", wiki: "Bird_3"},
  {name: "Natahgasa", place: "Tau System", pic: "ArchonShardViolet", max: 1, buy: true, shard: {pick: W_ALL, tau: true, per: 2}, unlock: "Fornax Alliance Rank 5", wiki: "Natahgasa"},
  {name: "1999 Calendar", place: "Höllvania Central Mall", pic: "ArchonShardOrange", max: 1, shard: {pick: W_ALL}, unlock: "The Hex", wiki: "1999_Calendar"},
  {name: "Descendia Steel Path", place: "Dark Refractory", pic: "DangerRoomTileDevilTowerUrielArena", photo: true, max: 1, shard: {pick: W_MAIN}, unlock: "The Old Peace, Steel Path", wiki: "The_Descendia", roll: [0], more: [1, 2, 4], turns: 8,
    rewards: [["Infernum 21", [...wShards(7.52), ["Orokin Catalyst Blueprint", 19.36], ["Orokin Reactor Blueprint", 19.36], ["Omni Forma Blueprint", 19.36], ["Eidolon Lens Blueprint", 19.36]]],
      ["Infernum 6 and 13, three copies on 20", ["Primary Bulwark", "Melee Careen", "Primary Overcharge", "Arcane Expertise", "Arcane Persistence", "Arcane Circumvent", "Secondary Irradiate", "Arcane Concentration", "Primary Debilitate"].map(n => [n, 11.11])],
      ["Infernum 4 and 11", ["Forma Blueprint", "Melee Riven Mod", "Pistol Riven Mod", "Rifle Riven Mod", "Shotgun Riven Mod", "Zaw Riven Mod", "Kitgun Riven Mod", "Primary Arcane Adapter", "Secondary Arcane Adapter", "Melee Arcane Adapter", "Amp Arcane Adapter", "3 Day Affinity Booster", "3 Day Resource Drop Chance Booster", "3 Day Mod Drop Chance Booster"].map(n => [n, 7.14])],
      ["Infernum 18", [["25 Steel Essence", 100]]], ["Infernum 2, 9 and 16", [["75 Ignia", 50], ["15 Maphica", 50]]]]},
  {name: "Netracells", place: "Sanctum Anatomica", reward: "1 pulse", pic: "ArchonShardNira", max: 5, shard: {pick: W_MAIN, tau: true}, unlock: "Whispers in the Walls", cost: "1 Search Pulse", wiki: "Netracells", roll: [0],
    rewards: [["Every run", [...wShards(17.5, 4.17), ["Melee Arcane Adapter", 15], ["Melee Crescendo", 10], ["Melee Duplicate", 10]]], ["Always", [["Entrati Lanthorn", 100], ["5,000 Cavia Standing", 100]]]]},
  {name: "Deep Archimedea", place: "Sanctum Anatomica", reward: "2 pulses", pic: "ArchonCrystal", max: 1, shard: {pick: W_MAIN, tau: true, per: 5}, unlock: "Cavia Rank 5", cost: "2 Search Pulses", wiki: "Deep_Archimedea", roll: [0, 1, 2],
    rewards: [["5 and 10 points", [...wShards(17.5, 4.17), ["Melee Arcane Adapter", 15], ["Melee Crescendo", 10], ["Melee Duplicate", 10]]],
      ["20 points, Elite 31", [...wShards(13.13, 8.54), ["Melee Crescendo", 15], ["Melee Duplicate", 15], ["Melee Arcane Adapter", 5]]],
      ["Elite 34 points", [...wShards(0, 16.67), ["Melee Crescendo", 25], ["Melee Duplicate", 25]]], ["Elite 28 and 37 points", [["20 Vosfor", 100, "28 points"], ["50 Vosfor", 100, "37 points"]]]]},
  {name: "Temporal Archimedea", place: "Höllvania Central Mall", reward: "2 pulses", pic: "ArchonShardGreen", max: 1, shard: {pick: W_ALL, tau: true, per: 5}, unlock: "The Hex Rank 5", cost: "2 Search Pulses", wiki: "Temporal_Archimedea", roll: [0, 1, 2],
    rewards: [["5 and 10 points", [...wShards(15.33, 3.65), ["Elemental Vice", 13.14], ["Arcane Universal Fallout", 8.76], ["Arcane Hot Shot", 8.76], ["Arcane Escapist", 8.76], ["Omni Forma Blueprint", 3.65]]],
      ["20 points, Elite 31", [...wShards(7.45, 4.84), ...wShards(5.59, 3.64, W_FUSED), ["Arcane Universal Fallout", 8.51], ["Arcane Hot Shot", 8.51], ["Arcane Escapist", 8.51], ["Omni Forma", 7.09], ["Elemental Vice", 2.84]]],
      ["Elite 34 points", [...wShards(0, 9.11), ...wShards(0, 6.83, W_FUSED), ["Arcane Universal Fallout", 13.66], ["Arcane Hot Shot", 13.66], ["Arcane Escapist", 13.66], ["Omni Forma", 11.2]]],
      ["Elite 28 and 37 points", [["6 Pix Chips", 100, "28 points"], ["9 Pix Chips", 100, "37 points"]]]]},
  {name: "The Icebind", place: "Yuvan Peak", reward: "Squad of 6", pic: "CryobellHoodOrnament", max: 3, hidden: true, shard: {pick: W_MAIN, per: 4}, unlock: "Angels of the Zariman, Whispers in the Walls, Elite Deep or Elite Temporal Archimedea", cost: "1 Cryobell", wiki: "The_Icebind", roll: [0, 2],
    rewards: [["Crested chest", [["Riven Splicer", 100], ...wShards(11.67), ["Melee Riven Mod", 10.5], ["Omni Forma", 10], ["Forma Bundle", 10], ["Pistol Riven Mod", 8.75], ["Rifle Riven Mod", 8.75], ["Riven Transmuter", 5], ["Veiled Riven Cipher", 5], ["Shotgun Riven Mod", 4.55], ["Archgun Riven Mod", 1.22], ["Companion Weapon Riven Mod", 1.22]]],
      ["Crested chest, Kuva", [["7,500 Kuva", 69], ["17,500 Kuva", 30], ["100,000 Kuva", 1]]],
      ["Up to 3 Frozen chests", [...wShards(3.33), ["Forma", 16.88], ["200 Vosfor", 16.88], ["Melee Riven Mod", 11.81], ["Pistol Riven Mod", 8.44], ["Rifle Riven Mod", 8.44], ["3 Day Affinity Booster", 5.63], ["3 Day Resource Drop Chance Booster", 5.63], ["3 Day Resource Booster", 5.63], ["3 Day Credit Booster", 5.63], ["Shotgun Riven Mod", 5.06]]],
      ["Frozen chests, Kuva", [["1,750 Kuva", 65], ["3,500 Kuva", 30], ["7,500 Kuva", 5]]]]},
];
const W_MISSIONS = [
  {name: "The Circuit", tiers: true, place: "Duviri", reward: "Warframe parts", pic: "DuviriArenaTown", photo: true, max: 10, unlock: "The Duviri Paradox", wiki: "The_Circuit",
    rewards: [["One Warframe of three", [["Neuroptics", "Tier 2"], ["Chassis", "Tier 5"], ["Systems", "Tier 8"], ["Blueprint", "Tier 10"]]]]},
  {name: "Steel Path Circuit", tiers: true, place: "Duviri", reward: "Incarnon Genesis", pic: "DuviriWyrmsoul", max: 10, unlock: "Steel Path", wiki: "The_Circuit",
    rewards: [["Two weapons of five", [["Incarnon Genesis", "Tier 5"], ["25 Steel Essence", "Tier 9"], ["Incarnon Genesis", "Tier 10"]]]]},
  {name: "The Descendia", loot: ["Forma Blueprint", "Primary Arcane Adapter", "Secondary Arcane Adapter", "Melee Arcane Adapter", "Amp Arcane Adapter", "Endo", "Vosfor", "Ignia", "Maphica"], place: "Dark Refractory", reward: "Arcanes, Endo", pic: "CoHResourceCommonItem", max: 1, unlock: "The Old Peace", wiki: "The_Descendia",
    rewards: [["", [["3 copies of an Eidolon arcane", "Infernum 20"], ["Eidolon arcane", "Infernum 6 and 13"], ["Forma Blueprint or Arcane Adapter", "Infernum 21"], ["Credits, Endo, Vosfor, Ignia or Maphica", "Six other floors"]]]]},
  {name: "Break Narmer", loot: ["Stock"], place: "Drifter's Camp", reward: "Stock", pic: "KahlCurrency", max: 1, unlock: "Veilbreaker", wiki: "Break_Narmer"},
  {name: "Ayatan Treasure Hunt", loot: ["Valana", "Sah", "Ayr", "Vaya", "Piv", "Orta"].map(n => `Ayatan ${n} Sculpture`), place: "Maroo's Bazaar", reward: "Ayatan Sculpture", pic: "OroFusexF", max: 1, wiki: "Ayatan_Treasures", rewards: [["", [["Ayatan Sculpture", 100]]]]},
  {name: "Help Clem", place: "Relay", reward: "Clem Clone Blueprint", pic: "GlyphClem", photo: true, max: 1, unlock: "A Man of Few Words", wiki: "Clem", rewards: [["", [["Clem Clone Blueprint", 100]]]]},
  {name: "Clan Initiatives", place: "Clan", reward: "4 rewards", pic: "ClanEmblemHolo", max: 4, buy: true, wiki: "Clan_Weekly_Initiatives"},
  {name: "Oops! All Eximus!", place: "Höllvania Central Mall", reward: "Surge Eximus Specter", pic: "AmirAccoladeGlyph", photo: true, max: 1, unlock: "Fables & Frontiers, The Hex Rank 5", wiki: "Fables_%26_Frontiers"},
  {name: "Helminth Invigorations", place: "Orbiter", reward: "7-day buffs", pic: "FeedHelminthResource", max: 3, buy: true, unlock: "Entrati Rank 5, MR 8", wiki: "Helminth"},
  {name: "Nightwave", place: "Nightwave menu", reward: "Standing", pic: "RadioLegionEmblem", max: 7, buy: true, wiki: "Nightwave"},
];
const W_SHOPS = [
  {name: "Teshin", place: "Relay", reward: "Steel Path Honors", pic: "SteelEssence", max: 1, unlock: "Steel Path", wiki: "The_Steel_Path", rewards: [["", [["Veiled Riven Cipher", "20 Steel Essence", "1 a week"], ["Relic Pack", "15 Steel Essence", "25 a week"]]]]},
  {name: "Teshin's Kuva", place: "Relay", reward: "250,000 Kuva", pic: "Kuva", max: 1, unlock: "Steel Path", cost: "375 Steel Essence", wiki: "The_Steel_Path", rewards: [["", [["10,000 Kuva", "15 Steel Essence", "25 a week"]]]]},
  {name: "Palladino", place: "Iron Wake", reward: "Riven Mod, Kuva", pic: "RivenFragment", max: 2, unlock: "Chains of Harrow", wiki: "Palladino",
    rewards: [["", [["Riven Mod", "10 Riven Slivers"], ["35,000 Kuva", "10 Riven Slivers"], ["Riven Cipher", "10 Riven Slivers"], ["Riven Transmuter", "10 Riven Slivers", "3 a week"], ["6,000 Endo", "10 Riven Slivers"], ["150,000 Credits", "5 Riven Slivers"], ["Requiem Ultimatum", "10 Riven Slivers"], ["Requiem Relic", "10 Riven Slivers", "10 of each a week"]]]]},
  {name: "Archimedean Yonta", place: "Chrysalith", reward: "35,000 Kuva", pic: "VoidAngelItem", max: 1, unlock: "Angels of the Zariman", wiki: "Archimedean_Yonta", rewards: [["", [["35,000 Kuva", "5 Voidplume Pinions"]]]]},
  {name: "Acrithis", place: "Dormizone", reward: "5 weekly wares", pic: "DuviriMainlandTown", photo: true, max: 5, unlock: "The Duviri Paradox", wiki: "Acrithis",
    rewards: [["Five of these each week", [["Orokin Catalyst Blueprint", "20 Pathos Clamps"], ["Orokin Reactor Blueprint", "20 Pathos Clamps"], ["Exilus Adapter", "20 Pathos Clamps"], ["Primary Arcane Adapter", "25 Pathos Clamps"], ["Secondary Arcane Adapter", "25 Pathos Clamps"], ["Forma Blueprint", "10 Pathos Clamps"], ["Riven Mod", "10–20 Pathos Clamps"], ["10,000 Kuva", "10 Pathos Clamps"]]]]},
  {name: "Scuttler Husks", place: "Acrithis", reward: "42,000 Kuva", pic: "DuviriMurmurItemB", max: 3, unlock: "The Hex", wiki: "Acrithis", rewards: [["", [["14,000 Kuva", "25 Scuttler Husks", "3 a week"]]]]},
  {name: "Kaya", place: "Höllvania Central Mall", reward: "3 arcanes", pic: "PixChip", max: 3, unlock: "The Hex", wiki: "Kaya_Velasco", rewards: [["", ["Arcane Universal Fallout", "Arcane Hot Shot", "Arcane Escapist"].map(n => [n, "5 Pix Chips", "1 a week"])]]},
  {name: "Flare", place: "Höllvania Central Mall", reward: "42,000 Kuva", pic: "1999ResourceDefense", max: 3, unlock: "The Hex Rank 4", wiki: "Flare", rewards: [["", [["14,000 Kuva", "100 Beating Heartstrings", "3 a week"]]]]},
  {name: "Nightcap", place: "Fortuna", reward: "Kuva, Ayatan Sculpture", pic: "NokkoResourceFergolyte", max: 4, unlock: "Nightcap Rank 3", wiki: "Nightcap",
    rewards: [["", [["14,000 Kuva", "75 Fergolyte", "3 a week"], ["Ayatan Chattraka Sculpture", "75 Fergolyte", "1 a week"], ["10 Vapor Specter Blueprints", "50 Fergolyte", "7 a week"]]]]},
  {name: "Hunhow", place: "Pontis Tower", reward: "51,000 Kuva", pic: "HunhowTrinket", max: 3, unlock: "Jade Shadows: Constellations", wiki: "Hunhow", rewards: [["", [["17,000 Kuva", "35 Crimson and 35 Emerald Talents", "3 a week"]]]]},
  {name: "Aspirant Zorba", place: "Relay", reward: "42,000 Kuva", pic: "ShadowgrapherResource", max: 7, wiki: "Aspirant_Zorba", rewards: [["", [["6,000 Kuva", "500 Atramentum", "7 a week"]]]]},
  {name: "Cephalon Melica", place: "Yuvan Peak", reward: "42,000 Kuva", pic: "EntropicKuva", max: 4, unlock: "Angels of the Zariman, Whispers in the Walls", wiki: "Cephalon_Melica", rewards: [["", [["10,500 Kuva", "150 Entropic Kuva", "4 a week"]]]]},
  {name: "Natahgasa's Kuva", place: "Tau System", reward: "100,000 Kuva, Vosfor", pic: "FactionFornaxLevel5", max: 10, unlock: "Fornax Alliance Rank 5", wiki: "Natahgasa", rewards: [["", [["20,000 Kuva", "", "5 a week"], ["Vosfor Cache", "", "5 a week"]]]]},
  {name: "Catulast", place: "World-Seeder Oasis", reward: "30 Aya", pic: "HMPeritaHub", photo: true, max: 3, unlock: "Tau", cost: "450 Distilled Lashali", wiki: "Catulast", rewards: [["", [["5 Aya", "75 Distilled Lashali", "1 a week"], ["10 Aya", "150 Distilled Lashali", "1 a week"], ["15 Aya", "225 Distilled Lashali", "1 a week"]]]]},
  {name: "Cavalero", place: "Chrysalith", reward: "Incarnon Genesis", pic: "DeraIncarnonAdapter", max: 1, unlock: "Steel Path", wiki: "Cavalero", rewards: [["", [["Incarnon Genesis", "120 platinum"]]]]},
  {name: "Nightwave Offerings", place: "Nightwave menu", reward: "Nitain, augments", pic: "Alertium", max: 1, wiki: "Nightwave", rewards: [["", [["Nitain Extract", "15 Cred"], ["Vauban Blueprint", "25 Cred"], ["Orokin Catalyst Blueprint", "75 Cred"], ["Orokin Reactor Blueprint", "75 Cred"]]]]},
].map(t => ({...t, buy: true}));
const W_DAILY = [
  {name: "Sortie", place: "Navigation", reward: "Riven Mod, Endo", pic: "Sortie", max: 1, reset: "sortie", farm: "sortie", unlock: "The War Within, MR 5", wiki: "Sortie", roll: [0],
    rewards: [["", [...W_SORTIE, ["4,000 Endo", 12], ["6,000 Kuva", 12], ...W_SORTIE_RARE]]]},
  {name: "Steel Path Incursions", place: "Navigation", reward: "30 Steel Essence", pic: "CompleteSteelPathMissions", max: 6, unlock: "Steel Path", wiki: "Incursion", rewards: [["", [["5 Steel Essence", 100, "each of 6 missions"]]]]},
  {name: "Syndicate missions", loot: ["Syndicate Medallion"], place: "Syndicate menu", reward: "Standing, medallions", pic: "FindSyndicateMedallions", max: 3, reset: "sortie", wiki: "Syndicate"},
  {name: "Syndicate Standing", place: "6 faction syndicates", reward: "16,000 + 500 per MR", pic: "ArbitersHexisAvatar", photo: true, max: 1, buy: true, wiki: "Standing"},
  {name: "Other Standing", place: "13 syndicates", pic: "FactionSigilNecraloidLevel1", max: 13, buy: true, wiki: "Standing"},
  {name: "Focus", place: "Any mission", reward: "250,000 + 5,000 per MR", pic: "FocusLens4Rank", max: 1, buy: true, wiki: "Focus"},
  {name: "Synthesis target", loot: ["Endo"], place: "Cephalon Simaris", reward: "Standing, Endo", pic: "CephalonSimarisAvatar", photo: true, max: 1, wiki: "Cephalon_Simaris"},
  {name: "Nightwave daily act", place: "Nightwave menu", reward: "1,000 Standing", pic: "BobbleheadNoraNight", max: 1, buy: true, wiki: "Nightwave"},
  {name: "The Circuit bonus", place: "Duviri", reward: "Bonus progress at stage 4", pic: "DuviriTeshinsCave", photo: true, max: 1, unlock: "The Duviri Paradox", wiki: "The_Circuit"},
  {name: "Acrithis' daily arcane", loot: [], place: "Dormizone", reward: "1 arcane", pic: "ArcaneProjectionDT", max: 1, buy: true, unlock: "Opportunity Rank 9", cost: "10–20 Pathos Clamps", wiki: "Acrithis"},
  {name: "Marie", place: "La Cathédrale", reward: "Tektolyst mods, arcanes", pic: "TwelveResourceRareItem", max: 7, buy: true, unlock: "The Old Peace", wiki: "Marie",
    rewards: [["", [["Tektolyst mod", "", "2 a day"], ["Arcane", "", "3 a day"], ["Perita resource pack", "", "1 a day"], ["Descendia resource pack", "", "1 a day"]]]]},
  {name: "Garvon", place: "Lastbloom Lounge", reward: "Fornax Standing", pic: "FactionFornaxLevel3", max: 5, buy: true, unlock: "Tau", wiki: "Garvon", rewards: [["", [["Fornax Alliance Portau card", "Tau resources", "one of each rank"]]]]},
  {name: "Mend the Family", place: "Necralisk", reward: "Family tokens", pic: "GrandmotherToken", max: 8, buy: true, wiki: "Grandmother"},
  {name: "K-Drive races", place: "Orb Vallis, Cambion Drift", reward: "Ventkids Standing", pic: "SummonHoverboard", max: 5, wiki: "K-Drive"},
  {name: "KIM chats", place: "The Hex, Devil's Triad", reward: "Chemistry", pic: "ArthurPager", max: 1, buy: true, unlock: "The Hex or The Old Peace", wiki: "Kinemantik_Instant_Messenger"},
  {name: "Railjack crew", place: "Ticker", reward: "Up to 7 crew", pic: "Complete3RailjackMissions", max: 1, buy: true, unlock: "Command Intrinsic 1", cost: "100,000–120,000 Credits or resources", wiki: "Ticker"},
  {name: "First mission", place: "Any mission", reward: "Double credits", pic: "CollectCredits", max: 1, buy: true, wiki: "Daily_Tribute"},
  {name: "Daily Tribute", loot: [], place: "Login", reward: "Random reward", pic: "LoginGlyphA", max: 1, buy: true, wiki: "Daily_Tribute"},
  {name: "Conclave", place: "Teshin", reward: "Conclave Standing", pic: "FactionSigilConclave", hidden: true, max: 0, reset: "none", every: "daily", wiki: "Conclave"},
].map(t => ({reset: "day", ...t}));
const W_ROTATIONS = [
  {name: "Baro Ki'Teer", place: "Relay", pic: "BaroKiteerAvatar", photo: true, max: 1, reset: "baro", buy: true, wiki: "Baro_Ki'Teer"},
  {name: "Varzia", place: "Maroo's Bazaar", reward: "Prime Resurgence", pic: "Aya", max: 1, reset: "varzia", buy: true, wiki: "Prime_Resurgence"},
  {name: "Coda weapons", place: "Eleanor", reward: "7 weapons", pic: "CodaHema", max: 0, reset: "fourdays", every: "4 d", buy: true, unlock: "The Hex, MR 17", cost: "10 Live Heartcells", wiki: "Coda_Weapons"},
  {name: "Tenet weapons", place: "Ergo Glast", reward: "5 weapons", pic: "CrpBigSlash", max: 0, reset: "fourdays", every: "4 d", buy: true, cost: "40 Corrupted Holokeys", wiki: "Ergo_Glast",
    rewards: [["", ["Tenet Agendus", "Tenet Exec", "Tenet Ferrox", "Tenet Grigori", "Tenet Livia"].map(n => [n, "40 Corrupted Holokeys"])]]},
  {name: "Faceoff bonus", place: "Höllvania Central Mall", reward: "Double Vosfor", pic: "DistillPoints", max: 0, reset: "none", faceoff: true, unlock: "The Hex", wiki: "Faceoff", rewards: [["Squad VS Squad, winner", [["30 Vosfor", 100], ["50 Vosfor", 100, "Steel Path"]]]]},
  {name: "Arbitration", from: "Arbitration", place: "Navigation", reward: "Vitus Essence, Endo", pic: "Elitium", max: 0, reset: "none", every: "1 h", unlock: "Pluto to Eris Junction", wiki: "Arbitrations"},
  {name: "Voidplume trades", place: "Archimedean Yonta", pic: "ZarParkHub", photo: true, max: 0, reset: "none", every: "8 h", buy: true, unlock: "Angels of the Zariman", wiki: "Archimedean_Yonta"},
  {name: "Loid commissions", place: "Sanctum Anatomica", reward: "3 trades", pic: "LoidPortrait", photo: true, max: 0, reset: "none", every: "8 h", buy: true, unlock: "Whispers in the Walls", wiki: "Loid"},
  {name: "Nightmare missions", from: "Nightmare", place: "Navigation", reward: "Dual-stat mods", pic: "NightmareMissions", max: 0, reset: "none", every: "8 h", wiki: "Nightmare_Mode"},
  {name: "Debt-Bonds", place: "Ticker", reward: "Fortuna", pic: "DebtTokenE", max: 0, reset: "none", every: "2–8 h", buy: true, wiki: "Ticker"},
];
const W_SECTIONS = [["", W_SHARD_LIST], ["Missions", W_MISSIONS], ["Shops", W_SHOPS], ["Daily", W_DAILY], ["Rotations", W_ROTATIONS]].map(([name, list]) => [name, list.map(t => ({reset: "week", place: "", reward: "", ...t}))]);
const WEEKLY = W_SECTIONS.flatMap(s => s[1]);
const SHARD_SOURCES = W_SECTIONS[0][1];
const weeklyByName = name => WEEKLY.find(t => t.name === name);

const weekEndOf = now => (Math.floor((now - W_SHIFT) / W_WEEK) + 1) * W_WEEK + W_SHIFT;
const dayEndOf = now => (Math.floor(now / W_DAY) + 1) * W_DAY;
function sortieEndOf(now) {
  const hour = t => +new Intl.DateTimeFormat("en-US", {timeZone: "America/Toronto", hour: "numeric", hourCycle: "h23"}).format(t * 1000);
  for (let d = Math.floor(now / W_DAY) * W_DAY; ; d += W_DAY) {
    const noon = [16, 17].map(h => d + h * 3600).find(t => hour(t) === 12);
    if (noon > now) return noon;
  }
}
function cycleOf(reset, now, live, mark) {
  if (reset === "week") return {key: "w" + weekEndOf(now) / W_DAY, end: weekEndOf(now)};
  if (reset === "day") return {key: "d" + dayEndOf(now) / W_DAY, end: dayEndOf(now)};
  if (reset === "sortie") {
    const end = live && live.sortie && live.sortie.until > now ? live.sortie.until : sortieEndOf(now);
    return {key: "s" + Math.floor(end / W_DAY), end};
  }
  if (reset === "baro") {
    const known = live && live.baro && live.baro.until > now ? live.baro.until : null;
    return {key: "b" + (known ? Math.round((known - W_BARO) / W_BARO_STEP) : Math.ceil((now + 1 - W_BARO) / W_BARO_STEP)), end: known};
  }
  if (reset === "varzia") {
    if (live && live.varzia && live.varzia.until > now) return {key: "v" + live.varzia.until, end: live.varzia.until};
    return {key: mark && +mark.key.slice(1) > now ? mark.key : "v0", end: null};
  }
  return {key: "", end: null};
}
function faceoffAt(now) {
  const at = now % 28800;
  return at < 7200 ? {on: true, left: 7200 - at} : {on: false, left: 28800 - at};
}
function cleanWeekly(raw) {
  const plain = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const s = plain(raw), names = new Set(WEEKLY.map(t => t.name));
  return {
    marks: Object.fromEntries(Object.entries(plain(s.marks)).filter(([k, m]) => names.has(k) && m && typeof m.key === "string" && Number.isInteger(m.n) && m.n > 0 && m.n < 1000).map(([k, m]) => [k, {key: m.key, n: m.n}])),
    hidden: Array.isArray(s.hidden) ? [...new Set(s.hidden.filter(n => names.has(n)))] : WEEKLY.filter(t => t.hidden).map(t => t.name),
    closed: Object.fromEntries(Object.entries(plain(s.closed)).filter(([k, v]) => names.has(k) && typeof v === "string")),
  };
}
const runLoot = run => run.loot.filter(l => Array.isArray(l) && typeof l[1] === "string");
const shardsOf = run => runLoot(run).flatMap(([type, ref, n]) => {
  const m = type === "x" && String(ref).match(/^(Tauforged )?(\w+) Archon Shard$/);
  return m && W_ALL.includes(m[2]) ? Array.from({length: Math.min(20, Math.max(0, Math.round(n) || 0))}, () => [m[2], !!m[1]]) : [];
});
const isShard = l => shardsOf({loot: [l]}).length > 0;
const dropsIn = (t, groups) => [...new Set((groups || []).flatMap(i => t.rewards[i][1]).filter(([name, chance]) => chance < 100 && !/Archon Shard$/.test(name)).map(([name]) => name))];
const rollDrops = t => t ? dropsIn(t, t.roll) : [];
const moreDrops = t => t ? dropsIn(t, t.more) : [];
const dropKey = name => String(name).toLowerCase().replace(/_/g, " ").replace(/,/g, "").replace(/ \(?veiled\)?$/, "");
const isOneOf = (l, names) => l[0] !== "r" && names.some(n => dropKey(n) === dropKey(l[1]));
const lootNames = t => t.loot || [...new Set((t.rewards || []).flatMap(g => g[1].map(x => x[0])))].filter(n => !/Archon Shard$|Standing$/.test(n));
const hasLoot = t => t.reset !== "baro" && !t.faceoff && !!(t.shard || !t.buy || t.loot);
const isPick = (l, t) => isShard(l) || isOneOf(l, [...rollDrops(t), ...moreDrops(t)]);
const picksOf = (run, t) => runLoot(run).flatMap(l => isOneOf(l, rollDrops(t)) ? Array(Math.min(20, Math.max(0, Math.round(l[2]) || 0))).fill(null) : shardsOf({loot: [l]}));
const isQuick = (run, t) => !(run.minutes > 0 || run.other > 0) && Math.abs((run.value || 0) - runLoot(run).reduce((s, l) => s + l[2] * (l[3] || 0), 0)) < .01 && runLoot(run).every(l => isPick(l, t) || t && isOneOf(l, lootNames(t)));
const canTake = (run, t) => isQuick(run, t) || runLoot(run).some(l => isPick(l, t));
function withDrop(run, [type, ref, n, value]) {
  const loot = runLoot(run).map(l => [...l]), old = loot.find(l => l[0] === type && l[1] === ref);
  const each = old ? old[3] || 0 : value;
  if (old) old[2] = +old[2] + n;
  else loot.push([type, ref, n, value]);
  return {...run, loot, value: (run.value || 0) + each * n};
}
function withoutDrop(run, t) {
  const loot = runLoot(run).map(l => [...l]), at = loot.findLastIndex(l => isPick(l, t));
  if (at < 0) return {...run, loot};
  const value = Math.max(0, (run.value || 0) - (loot[at][3] || 0));
  if (--loot[at][2] < 1) loot.splice(at, 1);
  return {...run, loot, value};
}
function shardBoard({runs, now, closed = {}, hidden = [], calendar = null}) {
  const end = weekEndOf(now), start = end - W_WEEK, rows = {};
  for (const t of SHARD_SOURCES) {
    const list = runs.filter(r => r.farm === "x:" + t.name && r.date >= start && r.date < end).sort((a, b) => a.date - b.date);
    const isCalendar = t.name === "1999 Calendar", per = t.shard.per || 1, attempts = isCalendar ? Math.max(1, calendar ?? 1) : t.max;
    const each = list.map(run => per > 1 ? picksOf(run, t) : shardsOf(run)), ended = per > 1 && list.length > 0 && closed[t.name] === list.at(-1).id, single = per > 1 && attempts === 1;
    const last = single ? each.flat() : each.at(-1) || [], none = isCalendar && calendar === 0;
    const pad = (l, over) => over ? [...l, ...Array(Math.max(0, per - l.length)).fill(null)] : l;
    rows[t.name] = {name: t.name, visible: !hidden.includes(t.name), runs: list, per, attempts, ended, none,
      open: per > 1 && list.length > 0 && !ended && last.length < per, step: last.length,
      fill: none ? each.flat() : per === 1 ? each.flatMap(l => l.length ? l : [null]) : single ? pad(last, ended) : each.flatMap((l, i) => pad(l, i < each.length - 1 || ended)),
      slots: none ? 0 : attempts * per, n: single ? Math.min(per, last.length) : list.length, m: single ? per : attempts};
  }
  const net = rows.Netracells, big = Object.keys(W_PULSE_COST).map(n => rows[n]);
  const left = Math.max(0, W_PULSES - net.runs.length - big.reduce((s, r) => s + (r.runs.length ? W_PULSE_COST[r.name] : 0), 0));
  let free = left;
  for (const r of big.filter(r => !r.runs.length)) {
    r.blocked = left < W_PULSE_COST[r.name];
    if (r.visible && free >= W_PULSE_COST[r.name]) free -= W_PULSE_COST[r.name];
    else r.slots = 0;
  }
  net.slots = net.runs.length + free;
  net.m = net.runs.length + left;
  net.blocked = !net.m;
  for (const r of Object.values(rows)) {
    r.full = !r.open && (r.n >= r.m && r.m > 0 || r.ended && r.attempts === 1);
    r.sockets = [...r.fill, ...Array(Math.max(0, r.slots - r.fill.length)).fill(undefined)];
  }
  const shown = Object.values(rows).filter(r => r.visible), got = shown.flatMap(r => r.sockets.filter(Boolean));
  return {rows, left, got: got.length, tau: got.filter(s => s[1]).length, max: shown.reduce((s, r) => s + r.sockets.length, 0)};
}

const movedClosed = (closed, name, from, to) => closed[name] === from ? {...closed, [name]: to} : closed;
function mergeRuns(local, gone, remote) {
  const ids = new Set(remote.map(r => r.id)), extra = local.filter(r => !ids.has(r.id) && !r.synced);
  return {runs: remote.filter(r => !gone.has(r.id)).map(r => ({...r, synced: true})).concat(extra).sort((a, b) => a.date - b.date), push: extra.length > 0 || remote.some(r => gone.has(r.id))};
}
function oneAtATime(work) {
  let now = null, next = null;
  const start = () => {
    if (now) return next || (next = now.catch(() => {}).then(() => { next = null; return start(); }));
    return now = work().finally(() => { now = null; });
  };
  start.busy = () => !!now;
  return start;
}

let weekData = null, weekBase = null, weekOpen = "", weekMore = null, weekHit = "", weekEdit = false, weekFresh = false, weekSeen = 0;
function weekStore() {
  if (!weekData) {
    moveWeekly();
    const raw = {marks: Notes.all("m/"), hidden: Notes.get("hidden"), closed: Notes.all("c/")};
    weekData = cleanWeekly(raw);
    weekBase = weekNotes(weekData);
  }
  return weekData;
}
function weekNotes(s) {
  const under = (prefix, o) => Object.entries(o).map(([k, v]) => [prefix + k, v]);
  return new Map([...under("m/", s.marks), ...under("c/", s.closed), ["hidden", [...s.hidden]]]);
}
function moveWeekly() {
  try {
    const old = localStorage.getItem("weekly");
    if (!old || localStorage.getItem("weeklyMoved")) return;
    let raw = null;
    try { raw = JSON.parse(old); } catch (e) {}
    const list = weekNotes(cleanWeekly(raw));
    if (JSON.stringify(list.get("hidden")) === JSON.stringify(cleanWeekly(null).hidden)) list.delete("hidden");
    Notes.merge(Object.fromEntries([...list].map(([k, v]) => [k, {at: 1, v}])));
    const saved = JSON.parse(localStorage.getItem(Notes.KEY)) || {};
    if ([...list.keys()].every(k => Object.hasOwn(saved, k))) localStorage.setItem("weeklyMoved", "1");
  } catch (e) {}
}
function freshNotes() {
  try { if (localStorage.getItem(Notes.KEY)) Notes.forget(); } catch (e) {}
}
function saveWeek() {
  freshNotes();
  const old = weekBase, now = weekBase = weekNotes(weekStore());
  for (const k of new Set([...old.keys(), ...now.keys()])) {
    const v = now.has(k) ? now.get(k) : null;
    if (JSON.stringify(v) !== JSON.stringify(old.has(k) ? old.get(k) : null)) Notes.set(k, v);
  }
}
function weekReload() {
  weekData = null;
  weekFresh = true;
  renderQuiet();
}
const weekLive = () => market && market.live || {};
const weekFor = key => { const v = weekLive()[key]; return v && v.until > nowSec() ? v : null; };
function weekCircuit() {
  const live = weekLive();
  return live.circuit && (!live.stamp || live.stamp >= weekEndOf(nowSec()) - W_WEEK) ? live.circuit : null;
}
const weekShardsNow = () => { const c = weekFor("calendar"); return c && Array.isArray(c.shards) ? c.shards : null; };
function weekBoard() {
  const s = weekStore(), known = weekShardsNow();
  return shardBoard({runs: runLog, now: nowSec(), closed: s.closed, hidden: s.hidden, calendar: known && known.length});
}
function weekArchon() {
  const a = weekFor("archon"), name = a && (a.boss || "").replace(/^Archon /, "");
  return name && Object.hasOwn(SHARDS, name) ? {boss: a.boss, colour: SHARDS[name][0], art: "ArchonShard" + name} : null;
}
function weekColours(t) {
  const archon = t.name === "Archon Hunt" && weekArchon(), known = t.name === "1999 Calendar" && weekShardsNow() || [];
  const colours = archon ? [archon.colour] : W_ALL.filter(c => known.includes(c));
  return colours.length ? colours : t.shard.pick;
}
const weekId = t => t.farm || "x:" + t.name;
const weekRuns = (t, cycle) => {
  const length = {week: W_WEEK, day: W_DAY, sortie: W_DAY}[t.reset];
  return length && hasLoot(t) && !t.shard && !t.tiers ? runLog.filter(r => r.farm === weekId(t) && r.date >= cycle.end - length && r.date < cycle.end) : [];
};
function weekInfo(t) {
  const now = nowSec(), live = weekLive(), mark = weekStore().marks[t.name], cycle = cycleOf(t.reset, now, live, mark);
  const info = {place: t.place, reward: t.reward, pic: t.pic, max: t.max, until: t.reset === "sortie" ? cycle.end : 0, wait: 0, cycle};
  const steel = weekFor("steel"), circuit = weekCircuit(), sortie = weekFor("sortie"), clan = weekFor("clan"), baro = weekFor("baro"), archon = weekArchon(), calendar = weekFor("calendar"), varzia = weekFor("varzia");
  if (t.name === "Archon Hunt" && archon) Object.assign(info, {place: archon.boss, pic: archon.art});
  if (t.name === "1999 Calendar" && calendar) info.reward = calendar.season || "";
  if (t.name === "Teshin" && steel) info.reward = steel.reward;
  if (t.name === "The Circuit" && circuit && circuit.frames.length) info.reward = circuit.frames.join(", ");
  if (t.name === "Steel Path Circuit" && circuit && circuit.weapons.length) info.reward = circuit.weapons.join(", ");
  if (t.name === "Sortie" && sortie) info.place = sortie.boss || t.place;
  if (t.name === "Synthesis target" && live.simaris && live.simaris.target) info.reward = live.simaris.target;
  if (t.name === "Nightwave") {
    const acts = (live.wave || []).filter(w => w.kind !== "daily" && w.until > now);
    if (acts.length) Object.assign(info, {max: acts.length, reward: `${num(acts.reduce((s, w) => s + (w.standing || 0), 0))} Standing`});
  }
  if (t.name === "Clan Initiatives" && clan && clan.rewards.length) Object.assign(info, {max: clan.rewards.length, reward: clan.rewards.map(r => r.name).join(", ")});
  if (t.name === "Varzia") {
    if (varzia) info.until = varzia.until;
    if (cycle.key === "v0") info.max = 0;
  }
  if (t.name === "Baro Ki'Teer") {
    if (!baro) info.max = 0;
    else {
      info.place = baro.location || t.place;
      info[baro.from > now ? "wait" : "until"] = baro.from > now ? baro.from : baro.until;
    }
  }
  info.mark = mark && mark.key === cycle.key ? Math.min(mark.n, info.max) : 0;
  info.n = Math.min(info.mark + weekRuns(t, cycle).length, info.max);
  return info;
}
function weekRow(t, board) {
  const info = weekInfo(t), r = t.shard && board.rows[t.name];
  if (r) return {t, info, r, n: r.n, m: r.m, full: r.full, live: !r.blocked, blocked: r.blocked, minus: (r.per > 1 || r.attempts > 1) && (r.ended || r.runs.some(run => canTake(run, t)))};
  return {t, info, n: info.n, m: info.max, full: info.max > 0 && info.n >= info.max, live: info.max > 0 && !info.wait, minus: info.n > 0 && info.max > 1};
}

function weekStrike({t, r, n, m, full}) {
  const C = 2 * Math.PI * 21, part = C / m, gap = m > 1 && m < 7 ? 5 : 0;
  const arcs = m > 6 ? `<circle class="seg0" cx="24" cy="24" r="21"/>${n ? `<circle class="seg1 last" cx="24" cy="24" r="21" stroke-dasharray="${(part * n).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 24 24)"/>` : ""}`
    : Array.from({length: m}, (_, i) => `<circle class="seg${i < n ? 1 : 0}${i === n - 1 ? " last" : ""}" cx="24" cy="24" r="21" stroke-dasharray="${(part - gap).toFixed(2)} ${(C - part + gap).toFixed(2)}" transform="rotate(${(-90 + 360 / m * i + gap / 2 / C * 360).toFixed(2)} 24 24)"/>`).join("");
  const state = (r ? !r.none : t.roll) && !full ? `aria-expanded="${weekOpen === t.name}"` : m === 1 ? `aria-pressed="${full}"` : "";
  return `<button class="strike${full ? " full" : ""}${weekHit === t.name ? " hit" : ""}" data-f="w-${esc(t.name)}" data-act="w-strike" data-arg="${esc(t.name)}" ${state} aria-label="${esc(t.name)}, ${n} of ${m}"><svg viewBox="0 0 48 48" aria-hidden="true">${arcs}${full ? '<path class="tick" d="M16.5 24.5l5.2 5.2 10-11"/>' : ""}</svg>${!full && m > 1 ? `<b>${n}/${m}</b>` : ""}</button>`;
}
function weekDrawer(t, r) {
  const more = weekMore && weekMore.name === t.name, drops = more ? moreDrops(t) : rollDrops(t);
  const colours = more || !t.shard ? [] : weekColours(t), tau = t.shard && t.shard.tau, cols = drops.length || colours.length > 1 ? 3 : tau ? 2 : 1;
  const tile = (c, forged) => {
    const ref = `${forged ? "Tauforged " : ""}${c} Archon Shard`;
    return `<button data-f="w-pick-${ref}" data-act="w-shard" data-arg="${ref}" aria-label="${ref}">${pic(GAME_ART + SHARD_ART[ref] + ".png")}${forged ? "Tau " : ""}${c}</button>`;
  };
  const other = name => `<button data-f="w-pick-${esc(name)}" data-act="w-shard" data-arg="${esc(name)}">${pic(weekThumb(name))}${esc(name)}</button>`;
  const [step, of] = more ? [weekMore.step, t.turns] : r && r.per > 1 ? [r.open ? r.step : 0, r.per] : [0, 1];
  const none = more || of > 1 ? drops.length ? "No more drops" : "No more shards" : drops.length ? "Other drop" : "No shard";
  return `<div class="drawer" role="group" aria-label="${esc(t.name)}"${cols < 3 ? ` style="grid-template-columns:repeat(${cols},minmax(0,1fr))"` : ""}>${colours.map(c => tile(c, false)).join("")}${tau ? colours.map(c => tile(c, true)).join("") : ""}${drops.map(other).join("")}<button class="wide" data-f="w-pick-none" data-act="w-shard" data-arg="">${none}${of > 1 ? `<span class="dim">${step + 1} of ${of}</span>` : ""}</button></div>`;
}
function weekTask(row) {
  const {t, info, r, full} = row, now = nowSec(), open = weekOpen === t.name && (r || t.roll) && (!full || weekMore && weekMore.name === t.name) && !row.blocked;
  const meta = metaBox([esc(info.place), esc(info.reward), info.until ? leftTime(info.until) : ""]);
  const well = `<div class="well"><img${t.photo ? ' class="photo"' : ""} src="${GAME_ART}${info.pic}.png" alt="" loading="lazy"></div>`;
  if (weekEdit) return `<label class="task">${well}<div>${plainName(t.name)}${meta}</div><div class="act"><input type="checkbox" data-f="w-show-${esc(t.name)}" data-act="w-show" data-arg="${esc(t.name)}" aria-label="${esc(t.name)}" ${weekStore().hidden.includes(t.name) ? "" : "checked"}></div></label>`;
  const bonus = t.faceoff && faceoffAt(now);
  const text = info.wait ? `in ${span(info.wait - now)}` : row.blocked ? "No pulses left" : bonus ? (bonus.on ? leftTime(now + bonus.left) : `in ${span(bonus.left)}`) : t.every ? (t.every === "daily" ? "daily" : `every ${t.every}`) : "";
  const act = row.live ? (row.minus ? `<button class="minus" data-f="w-minus-${esc(t.name)}" data-act="w-minus" data-arg="${esc(t.name)}" aria-label="Undo ${esc(t.name)}">${icon('<path d="M6 12h12"/>')}</button>` : "") + weekStrike(row) : text ? `<span class="when">${text}</span>` : "";
  return `<div class="task${full ? " done" : ""}${info.wait || row.blocked || bonus && !bonus.on ? " wait" : ""}${open ? " open" : ""}">${well}<div>${openButton("activity/" + t.name, t.name)}${meta}</div><div class="act">${act}</div>${open ? weekDrawer(t, r) : ""}</div>`;
}
function weekSlab(board) {
  const left = weekEndOf(nowSec()) - nowSec(), archon = weekArchon();
  const socket = s => `<i class="sock in${s[1] ? " tau" : ""}"><img src="${GAME_ART + SHARD_ART[s[0] + " Archon Shard"]}.png" alt=""></i>`;
  const groups = Object.values(board.rows).filter(r => r.visible && r.sockets.length), got = groups.flatMap(r => r.sockets).filter(Boolean);
  return groups.length ? `<section class="slab week">${art(GAME_ART + (archon ? archon.art : "ArchonShardAmar") + ".png", left / W_WEEK)}<div><h2 class="name">Archon shards</h2><div class="sum">${board.got}<small>of ${board.max}</small></div>${metaBox([leftTime(weekEndOf(nowSec())), board.tau ? `${board.tau} Tauforged` : ""])}</div>
    ${got.length ? `<div class="sockets" role="img" aria-label="${esc(got.map(s => (s[1] ? "Tauforged " : "") + s[0]).join(", "))}">${got.map(socket).join("")}</div>` : ""}</section>` : "";
}
function weekText(t) {
  const i = weekInfo(t);
  return {name: Calc.fold(t.name), text: Calc.fold([i.place, i.reward, t.reward, t.shard ? "archon shard" : ""].join(" ")), drops: Calc.fold((t.rewards || []).flatMap(g => g[1].map(x => x[0])).join(" "))};
}

function pageWeekly() {
  const end = weekEndOf(nowSec());
  if (weekSeen !== end) weekOpen = "";
  weekSeen = end;
  if (weekOpen && !weekFresh && $("tbl").querySelector(".drawer")) return;
  weekFresh = false;
  const q = query(), board = weekBoard(), hidden = weekStore().hidden, found = q && new Set(Calc.search(q, WEEKLY, weekText));
  put($("tools"), (weekEdit ? "" : check("hideDone", "Hide done")) + `<button class="plain push" data-f="w-edit" data-act="w-edit">${weekEdit ? "Done" : "Edit"}</button>`);
  const body = W_SECTIONS.map(([name, list]) => {
    const rows = list.filter(t => (weekEdit || !hidden.includes(t.name)) && (!q || found.has(t))).map(t => weekRow(t, board));
    const shown = rows.filter(x => weekEdit || q || !filters.hideDone || !x.full || weekOpen === x.t.name);
    const counted = rows.filter(x => x.live && !hidden.includes(x.t.name)), done = counted.filter(x => x.full).length;
    if (!rows.length) return name ? "" : undoBox();
    const folding = name && name !== "Missions" && !weekEdit && !q, open = !folding || folds["w-" + name] || rows.some(x => x.t.name === weekOpen);
    return (name ? `<div class="sec${counted.length && done === counted.length ? " full" : ""}">${folding ? foldHead("w-" + name, name, open) : `<h2>${name}</h2>`}${counted.length ? `<span class="tally">${done} of ${counted.length}</span>` : ""}${name === "Daily" ? `<span class="when">${leftTime(dayEndOf(nowSec()))}</span>` : ""}</div>` : "")
      + (open && shown.length ? `<div class="tasks">${shown.map(weekTask).join("")}</div>` : "") + (name ? "" : undoBox());
  }).join("");
  put($("tbl"), q && !body ? empty("Nothing found") : (q ? "" : weekSlab(board)) + body);
  weekHit = "";
  if (weekOpen && !$("tbl").querySelector(".drawer")) {
    const name = weekOpen;
    weekOpen = "";
    if (document.activeElement === document.body) weekFocus("w-" + name);
  }
}

function weekFocus(key) {
  const el = $("tbl").querySelector(`[data-f="${CSS.escape(key)}"]`);
  if (el) el.focus({preventScroll: true});
}
function weekShow() {
  const box = $("tbl").querySelector(".drawer");
  box.scrollIntoView({block: "nearest"});
  box.querySelector("button").focus({preventScroll: true});
}
function weekRender() {
  weekFresh = true;
  renderMain();
}
function weeklyLeave() {
  weekOpen = "";
  weekEdit = false;
}
function weeklyClose(focus) {
  if (!weekOpen) return;
  const name = weekOpen;
  weekOpen = "";
  weekRender();
  if (focus) weekFocus("w-" + name);
}
function weekMove(name, from, to) {
  weekStore().closed = movedClosed(weekStore().closed, name, from, to);
  saveWeek();
}
function weekReplace(run, next) {
  dropRun(run.id);
  const {synced, ...rest} = next, id = runId();
  runLog.push({...rest, id});
  runLog.sort((a, b) => a.date - b.date);
  weekMove(run.farm.slice(2), run.id, id);
  saveRuns();
  return id;
}
function weekDrop(name) {
  const ref = name.replace(/,/g, "");
  if (!data) return {type: "x", ref};
  const veiled = findDrop(ref + " (Veiled)");
  return veiled.type === "i" ? veiled : findDrop(ref);
}
let weekLists = null;
function weekDrops(t) {
  const circuit = weekCircuit();
  if (!weekLists || weekLists.data !== data || weekLists.circuit !== circuit) weekLists = {data, circuit, lists: new Map()};
  if (!weekLists.lists.has(t.name)) {
    const shards = t.shard ? [...wShards(1, 0, t.shard.pick), ...(t.shard.tau ? wShards(0, 1, t.shard.pick) : [])].map(s => s[0]) : [];
    const names = !circuit || !t.tiers ? lootNames(t) : t.name === "The Circuit" ? circuit.frames.flatMap(f => ["Neuroptics", "Chassis", "Systems", "Blueprint"].map(p => `${f} ${p}`)) : [...circuit.weapons.map(w => w + " Incarnon Genesis"), "25 Steel Essence"];
    const table = t.from && data ? data.farms.filter(f => f.mode === t.from).flatMap(f => f.tables.flatMap(x => x.drops)).map(([type, ref]) => ({type, ref})) : [];
    weekLists.lists.set(t.name, [...new Map([...[...shards, ...names].map(weekDrop), ...table].map(d => [lootKey(d), d])).values()]);
  }
  return weekLists.lists.get(t.name);
}
function weekLoot(name) {
  const d = weekDrop(name);
  return [d.type, d.ref, 1, d.type === "x" ? 0 : lootValue(d.type, d.ref)];
}
function weekShard(t, r, ref) {
  if (weekMore) {
    const run = ref && runLog.find(x => x.id === weekMore.id);
    if (!run) return true;
    weekMore = {...weekMore, id: weekReplace(run, withDrop(run, weekLoot(ref))), step: weekMore.step + 1};
    return weekMore.step >= t.turns;
  }
  if (!r) {
    quickLog(t.name, ref ? [weekLoot(ref)] : [], t.farm);
    return true;
  }
  if (r.open && ref) weekReplace(r.runs.at(-1), withDrop(r.runs.at(-1), weekLoot(ref)));
  else if (!r.open) quickLog(t.name, ref ? [weekLoot(ref)] : []);
  if (t.more) {
    weekMore = {name: t.name, id: runLog.at(-1).id, step: 0};
    return false;
  }
  const row = weekBoard().rows[t.name];
  if (!ref && r.per > 1) {
    weekStore().closed[t.name] = row.runs.at(-1).id;
    saveWeek();
  }
  return !ref || !row.open;
}
function weekMinus(t, r) {
  const last = r.runs.at(-1), run = r.runs.findLast(x => canTake(x, t));
  if (r.ended && !(isQuick(last, t) && !last.loot.length)) {
    delete weekStore().closed[t.name];
    return saveWeek();
  }
  if (!run) return go("runs/x:" + t.name);
  if (!isQuick(run, t) || r.per > 1 && picksOf(run, t).length > 1) undo = {run, by: weekReplace(run, withoutDrop(run, t))};
  else {
    undo = {run: dropRun(run.id)};
    saveRuns();
  }
}
function weeklyAction(act, arg) {
  const store = weekStore();
  undo = null;
  if (act === "edit") {
    weekOpen = "";
    weekEdit = !weekEdit;
    return weekRender();
  }
  if (act === "show") {
    store.hidden = store.hidden.includes(arg) ? store.hidden.filter(n => n !== arg) : [...store.hidden, arg];
    saveWeek();
    return weekRender();
  }
  if (weekSeen !== weekEndOf(nowSec())) return weekRender();
  const t = weeklyByName(act === "shard" ? weekOpen : arg);
  if (!t) return;
  const row = weekRow(t, weekBoard()), r = row.r;
  if (act === "shard") {
    const first = !weekMore, over = weekShard(t, r, arg);
    if (over) {
      weekHit = t.name;
      weekOpen = "";
      weekMore = null;
    }
    weekRender();
    if (over) weekFocus("w-" + t.name);
    else if (first && weekMore) weekShow();
    return;
  }
  const mark = n => {
    if (n > 0) store.marks[t.name] = {key: row.info.cycle.key, n};
    else delete store.marks[t.name];
    saveWeek();
  };
  const less = () => {
    if (row.info.mark) return mark(row.info.mark - 1);
    const run = weekRuns(t, row.info.cycle).at(-1);
    if (!run) return;
    if (run.minutes > 0) return go("runs/" + weekId(t));
    undo = {run: dropRun(run.id)};
    saveRuns();
  };
  const same = weekOpen === t.name, adding = same && weekMore;
  weekOpen = "";
  weekMore = null;
  if (adding) {
    weekRender();
    return weekFocus("w-" + t.name);
  }
  if (!row.live) return weekRender();
  if (act === "minus") {
    if (r && r.runs.length) weekMinus(t, r);
    else if (!r) less();
  } else if (row.full) {
    if (row.minus) return weekRender();
    if (r) weekMinus(t, r);
    else less();
  } else if (r ? !r.none : t.roll) {
    if (!same) weekOpen = t.name;
    weekRender();
    if (!same) weekShow();
    return;
  } else {
    if (r) quickLog(t.name, []);
    else mark(row.info.mark + 1);
    weekHit = t.name;
  }
  if (view.tab !== "weekly") return;
  weekRender();
  weekFocus("w-" + t.name);
}

const W_ART = [[/riven mod/i, "OmegaMod"], [/riven cipher/i, "RivenCipher"], [/riven splicer/i, "RivenSplicer"], [/requiem ultimatum/i, "NemesisBait"], [/transmuter/i, "SentientSecretItem"], [/umbra forma/i, "FormaUmbra"], [/omni forma/i, "OmegaForma"], [/forma/i, "GenericComponent"], [/kuva/i, "Kuva"], [/vosfor/i, "DistillPoints"], [/endo\b/i, "EndoIconRenderLarge"], [/steel essence/i, "SteelEssence"],
  [/melee arcane adapter/i, "WeaponsArcaneMelee"], [/arcane adapter/i, "WeaponsArcanePrimary"], [/melee crescendo/i, "ArcaneProjectionDB"], [/melee duplicate/i, "ArcaneProjectionCW"], [/universal fallout/i, "ArcaneProjectionDT"], [/hot shot/i, "ArcaneProjectionDS"], [/escapist/i, "ArcaneProjectionDR"], [/elemental vice/i, "ValenceAdapterClosed"],
  [/chattraka/i, "OroFusexI"], [/ayatan/i, "OroFusexF"], [/catalyst/i, "ComponentCatalyst"], [/reactor/i, "ComponentReactor"], [/lens/i, "FocusLens3Rank"], [/ignia/i, "CoHResourceCommonItem"], [/maphica/i, "CoHResourceRareItem"], [/lanthorn/i, "ZarimanMiscItemB"], [/\baya\b/i, "Aya"], [/nitain/i, "Alertium"], [/pix chip/i, "PixChip"], [/clem/i, "BallSpawnerClem"], [/vapor specter/i, "SpecterBronze"],
  [/incarnon/i, "DeraIncarnonAdapter"], [/fieldron/i, "CorpusComponent"], [/tenet agendus/i, "CrpHammerShield"], [/tenet exec/i, "CrpBigSlash"], [/tenet livia/i, "CrpBriefcase2HKatana"], [/tenet grigori/i, "CrpBriefcaseScythe"]];
function weekThumb(name) {
  if (Object.hasOwn(SHARD_ART, name)) return GAME_ART + SHARD_ART[name] + ".png";
  const hit = W_ART.find(([re]) => re.test(name)), own = !hit && data && data.art && Object.hasOwn(data.art, name) && data.art[name];
  if (own) return GAME_ART + own;
  return hit ? GAME_ART + hit[1] + ".png" : /arcane|bulwark|careen|overcharge|irradiate|debilitate/i.test(name) ? "icon:arcane_" : /relic/i.test(name) ? "icon:axi_relic" : rewardIcon(/credits( cache)?$/i.test(name) ? "credits" : name);
}
const weekMods = list => `<ul class="mods">${list.filter(x => x && x.name).map(x => `<li><b>${esc(x.name)}</b>${x.desc ? `<span>${esc(x.desc)}</span>` : ""}</li>`).join("")}</ul>`;
const weekTable = (cols, rows) => `<table>${head(cols.map(n => ["", n]))}<tbody>${rows.join("")}</tbody></table>`;
function weekRewards(t, q) {
  const archon = t.name === "Archon Hunt" && weekArchon(), steel = t.name === "Teshin" && weekFor("steel");
  let groups = t.rewards || [];
  if (archon) groups = groups.map(([title, list]) => [title, list.map(([n, ...rest]) => [n.replace(/Archon Shard$/, archon.colour + " Archon Shard"), ...rest])]);
  if (steel) groups = [["", [[steel.reward, steel.cost ? `${num(steel.cost)} Steel Essence` : "", "this week"], ...groups[0][1]]]];
  groups = groups.map(([title, list]) => [title, list.filter(x => x[0].toLowerCase().includes(q))]).filter(g => g[1].length);
  if (!groups.length) return "";
  const values = groups.flatMap(g => g[1].map(x => x[1])), last = values.some(v => typeof v === "number") ? "Chance" : t.buy && values.some(Boolean) ? "Price" : "";
  const row = ([name, value, extra]) => `<tr>${cell(weekThumb(name), plainName(name), [extra || ""])}<td>${typeof value === "number" ? `${num(value, 2)}%` : esc(value)}</td></tr>`;
  return `<h2>${t.buy ? "Goods" : "Rewards"}</h2>` + weekTable([t.buy ? "Item" : "Reward", last], groups.map(([title, list]) => (title ? `<tr class="rare"><td colspan="2">${esc(title)}</td></tr>` : "") + list.map(row).join("")));
}
function weekLiveBlock(t) {
  const live = weekLive(), now = nowSec(), is = name => t.name === name;
  const circuit = weekCircuit(), calendar = weekFor("calendar"), varzia = weekFor("varzia"), clan = weekFor("clan"), hunt = is("Archon Hunt") ? weekFor("archon") : is("Sortie") ? weekFor("sortie") : null;
  if (hunt) return `<h2>Missions</h2><section class="panel flat">${stepList(hunt.missions)}</section>`;
  if (circuit && (is("The Circuit") || is("Steel Path Circuit"))) {
    const lists = [["Warframes", circuit.frames], ["Incarnon weapons", circuit.weapons]].filter(([, list]) => list.length);
    return lists.length ? `<h2>This week</h2><div class="circuit">${(is("The Circuit") ? lists : lists.reverse()).map(([name, list]) => `<div><h3>${name}</h3>${chipList(circuit, list)}</div>`).join("")}</div>` : "";
  }
  if (is("Deep Archimedea") || is("Temporal Archimedea")) {
    const a = live.archimedea && live.archimedea[is("Deep Archimedea") ? "deep" : "temporal"];
    return a && a.until > now ? `<h2>This week</h2><div class="today">${a.missions.map(m => `<section class="panel flat"><div class="ph"><span class="emblem">${modeIcon(m.mode)}</span><h3>${esc(m.mode)}</h3></div>${weekMods([m.deviation, ...(m.risks || [])])}</section>`).join("")}</div>`
      + (a.personal && a.personal.length ? `<h2>Personal modifiers</h2><section class="panel flat cols">${weekMods(a.personal)}</section>` : "") : "";
  }
  if (is("1999 Calendar") && calendar) {
    const kinds = {task: "Task", prize: "Prize", buff: "Override"};
    return `<h2>This week</h2>` + weekTable(["Choice", "Day"], calendar.days.map(d => `<tr><td>${plainName(d.options.join(d.options.length > 2 ? ", " : " or "))}${metaBox([kinds[d.kind] || ""])}</td><td>${esc(d.day)}</td></tr>`));
  }
  if (is("Varzia") && varzia && varzia.goods.length)
    return "<h2>Goods</h2>" + weekTable(["Item", "Price"], varzia.goods.map(g => `<tr>${cell(g.thumb || g.art || "icon:" + (g.slug || (/relic/i.test(g.name) ? g.name.toLowerCase().replace(/ /g, "_") : "item")), g.slug ? marketLink(g.slug, g.name) : plainName(g.name), [])}<td>${g.regal ? `${num(g.regal)} Regal Aya` : g.aya ? `${num(g.aya)} Aya` : ""}</td></tr>`));
  if (is("Clan Initiatives") && clan && clan.rewards.length)
    return "<h2>This week</h2>" + weekTable(["Reward", "Points"], clan.rewards.map(r => `<tr>${cell(weekThumb(r.name), plainName((r.count > 1 ? num(r.count) + " " : "") + r.name), [])}<td>${num(r.points)}</td></tr>`));
  if (is("Nightwave") || is("Nightwave daily act")) {
    const acts = (live.wave || []).filter(w => w.until > now && (is("Nightwave") || w.kind === "daily"));
    return acts.length ? `<h2>Acts</h2><section class="wave">${waveColumns(acts)}</section>` : "";
  }
  return "";
}
function weekSaveRun() {
  const t = weeklyByName(view.id), {info, full} = weekRow(t, weekBoard());
  if (!t.shard && full && info.mark) {
    if (info.mark > 1) weekStore().marks[t.name] = {key: info.cycle.key, n: info.mark - 1};
    else delete weekStore().marks[t.name];
    saveWeek();
  }
  saveRun();
  draft = null;
}
function weekForm(t, row) {
  const f = runFarm(weekId(t));
  if (!f || row.blocked || row.full && !row.info.mark) return "";
  if (!draft || draft.page !== t.name) {
    if (draft && !draft.page) runDraft = draft;
    draft = {...newDraft(f.id), build: "", page: t.name};
  }
  draft.f = f;
  return `<h2>What dropped</h2>${lootForm(f, runDrops(f))}`;
}
function pageActivity() {
  const t = weeklyByName(view.id), q = query();
  if (!t) {
    put($("tools"), "");
    return put($("tbl"), empty("No such activity"));
  }
  const now = nowSec(), row = weekRow(t, weekBoard()), {info} = row, id = weekId(t), bonus = t.faceoff && faceoffAt(now), baro = t.reset === "baro";
  const log = hasLoot(t);
  put($("tools"), (baro ? '<button class="plain" data-f="w-baro" data-go="baro">Goods</button>' : log ? `<button class="plain" data-f="w-log" data-go="runs/${esc(id)}">Log a run</button>` : "")
    + `<a class="plain" data-f="wiki" href="https://wiki.warframe.com/w/${esc(t.wiki)}" target="_blank" rel="noopener">Wiki</a>`);
  const end = info.wait || info.until || info.cycle.end, whole = {week: W_WEEK, day: W_DAY, sortie: W_DAY}[t.reset];
  const term = baro ? weekFor("baro") : t.reset === "varzia" ? weekFor("varzia") : null;
  const [value, unit] = bonus ? [span(bonus.left), bonus.on ? "until the bonus ends" : "until the bonus"] : t.every === "daily" ? ["1 d", "between resets"] : t.every ? [t.every, "between resets"]
    : end ? [span(end - now), baro ? (info.wait ? "until he arrives" : "until he leaves") : t.reset === "varzia" ? "until she leaves" : "until reset"] : ["—", baro ? "until he arrives" : "until she leaves"];
  const facts = [...(row.live ? [[`${row.n} of ${row.m}`, row.r && row.r.per > 1 && row.r.attempts === 1 ? (t.roll ? "drops" : "shards") : "done"]] : []), ...(t.cost ? [[esc(t.cost), "cost"]] : []), ...(t.unlock ? [[esc(t.unlock), "unlock"]] : [])];
  const about = solo({thumb: GAME_ART + info.pic + ".png", part: info.wait ? 0 : term ? (term.until - now) / (term.until - term.from) : whole ? (end - now) / whole : 1, meta: [esc(info.place), t.shard && info.reward === t.reward ? "" : esc(info.reward)], value, unit, facts});
  const rewards = weekRewards(t, q), mine = runLog.filter(r => r.farm === id), known = mine.length && (data || mine.every(r => runLoot(r).every(l => l[0] === "x")));
  const form = log && !q && data && market ? weekForm(t, row) : "", typed = $("tbl")._html ? ($("tbl").querySelector("[data-newdrop]") || {}).value : "";
  const logged = data && market && mine.length ? "<h2>Your runs</h2>" + runTable([...mine].sort((a, b) => b.date - a.date).slice(0, 5)) : "";
  put($("tbl"), `<div class="about${t.photo ? " photo" : ""}">${about}</div>` + (q ? rewards || empty("Nothing found") : form + undoBox() + logged + weekLiveBlock(t) + rewards + (known ? "<h2>Drops</h2>" + dropTable({id}) : "")));
  const field = $("tbl").querySelector("[data-newdrop]");
  if (field && typed && !field.value) field.value = typed;
}

if (typeof module !== "undefined") module.exports = {W_SECTIONS, WEEKLY, SHARD_SOURCES, weekEndOf, dayEndOf, sortieEndOf, cycleOf, faceoffAt, cleanWeekly, shardsOf, rollDrops, moreDrops, lootNames, hasLoot, withDrop, withoutDrop, isQuick, canTake, shardBoard, movedClosed, mergeRuns, oneAtATime, weekStore, saveWeek, weekReload};
