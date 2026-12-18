// Lantern Card Duel — the original card pool, suits, keepers and starter deck.
// Every card is data: cost in lantern oil, a suit, an effect the engine resolves.

export const SUITS = {
  flame: { name: "Flame", glyph: "◆", color: "#ff7a3c", deep: "#7a1e08" },
  wave:  { name: "Wave",  glyph: "≈", color: "#38c8e8", deep: "#073a5e" },
  leaf:  { name: "Leaf",  glyph: "❧", color: "#7ee08a", deep: "#14502a" },
  moon:  { name: "Moon",  glyph: "☾", color: "#c9a7ff", deep: "#38206e" },
};

export const CARDS = {
  ember_strike: { id:"ember_strike", name:"Ember Strike", suit:"flame", cost:1, rarity:"common",
    text:"Deal 7 damage.", art:"flame", dmg:7 },
  paper_shield: { id:"paper_shield", name:"Paper Shield", suit:"leaf", cost:1, rarity:"common",
    text:"Gain 8 Guard.", art:"shield", guard:8 },
  river_sip: { id:"river_sip", name:"River Sip", suit:"wave", cost:1, rarity:"common",
    text:"Heal 6 HP. Draw 1.", art:"wave", heal:6, draw:1 },
  spark_dart: { id:"spark_dart", name:"Spark Dart", suit:"flame", cost:0, rarity:"common",
    text:"Deal 3 damage. Draw 1.", art:"dart", dmg:3, draw:1 },
  twin_lanterns:{ id:"twin_lanterns", name:"Twin Lanterns", suit:"moon", cost:2, rarity:"rare",
    text:"Deal 5 damage twice.", art:"twin", dmg:5, hits:2 },
  tide_wall: { id:"tide_wall", name:"Tide Wall", suit:"wave", cost:2, rarity:"rare",
    text:"Gain 14 Guard. Draw 1.", art:"tide", guard:14, draw:1 },
  moth_swarm: { id:"moth_swarm", name:"Moth Swarm", suit:"moon", cost:1, rarity:"rare",
    text:"Apply 4 Burn (damage each turn).", art:"moth", burn:4 },
  oil_refill: { id:"oil_refill", name:"Oil Refill", suit:"leaf", cost:0, rarity:"rare",
    text:"Gain 2 oil this turn.", art:"oil", oil:2 },
  comet_festival:{ id:"comet_festival", name:"Comet Festival", suit:"flame", cost:3, rarity:"epic",
    text:"Deal 16 damage. Apply 3 Burn.", art:"comet", dmg:16, burn:3 },
  moon_mirror: { id:"moon_mirror", name:"Moon Mirror", suit:"moon", cost:2, rarity:"epic",
    text:"Gain 10 Guard. Heal 8 HP.", art:"mirror", guard:10, heal:8 },
  dragon_kite: { id:"dragon_kite", name:"Dragon Kite", suit:"leaf", cost:3, rarity:"epic",
    text:"Deal 12 damage. Draw 2.", art:"kite", dmg:12, draw:2 },
  still_water: { id:"still_water", name:"Still Water", suit:"wave", cost:1, rarity:"rare",
    text:"Heal 10 HP.", art:"still", heal:10 },
  kindling: { id:"kindling", name:"Kindling", suit:"flame", cost:1, rarity:"rare",
    text:"Your next attack deals +6.", art:"kindling", power:6 },
  festival_drum:{ id:"festival_drum", name:"Festival Drum", suit:"leaf", cost:2, rarity:"epic",
    text:"Draw 3 cards. Gain 1 oil.", art:"drum", draw:3, oil:1 },
};

export const STARTER_DECK = [
  "ember_strike","ember_strike","ember_strike","ember_strike",
  "paper_shield","paper_shield","paper_shield",
  "spark_dart","spark_dart","river_sip","river_sip",
  "twin_lanterns","moth_swarm","oil_refill","kindling",
];

export const REWARD_POOL = [
  "comet_festival","moon_mirror","dragon_kite","tide_wall",
  "festival_drum","still_water","twin_lanterns","moth_swarm",
];

export const KEEPERS = [
  { name:"Pip the Paper Owl", title:"Keeper of the First Bridge", hp:54, hue:"#ffb35c",
    portrait:"owl", deck:["ember_strike","paper_shield","spark_dart","river_sip","kindling"],
    taunt:"Hoot! Mind the paper wings, little lighter." },
  { name:"Sui the River Serpent", title:"Keeper of the Jade Current", hp:74, hue:"#4fe0c0",
    portrait:"serpent", deck:["twin_lanterns","tide_wall","moth_swarm","ember_strike","still_water"],
    taunt:"The current always collects its toll…" },
  { name:"The Moon Matriarch", title:"Keeper of the Last Lantern", hp:98, hue:"#c9a7ff",
    portrait:"matriarch", deck:["comet_festival","moon_mirror","dragon_kite","twin_lanterns","festival_drum"],
    taunt:"Light my lantern, if your hand is steady." },
];

export function cardById(id) { return CARDS[id]; }
export function rarityLabel(r) { return { common:"COMMON", rare:"RARE", epic:"EPIC" }[r] || r; }
