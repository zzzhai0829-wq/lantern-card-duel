// Lantern Card Duel — entry point: screens, input (mouse + keyboard), shot states.
// A complete original card game: draft a deck, read keeper intent, spend oil,
// guard, burn and heal across three keeper duels. No network, no libraries.
import { Duel } from "./engine.js";
import { renderTitle, renderDuel, renderEnd } from "./render.js";
import { chime } from "./audio.js";

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 18);
const duel = new Duel(seed);
let screen = "title";

const els = {
  title: document.getElementById("screen-title"),
  duel: document.getElementById("screen-duel"),
  end: document.getElementById("screen-end"),
  status: document.getElementById("status"),
};

function show(next) {
  screen = next;
  for (const [name, el] of Object.entries(els)) {
    if (el && el.classList) el.classList.toggle("hidden", name !== next);
  }
  if (next === "title") renderTitle(els.title, duel);
  if (next === "duel") renderDuel(els.duel, duel);
  if (next === "end") renderEnd(els.end, duel);
  els.status.textContent = next === "duel"
    ? `Turn ${duel.turn}. You ${duel.player.hp} HP, ${duel.keeper.name} ${duel.foe.hp} HP. ${duel.intent.label}.`
    : `Lantern Card Duel — ${next} screen.`;
}

function afterAction() {
  if (duel.phase === "won" || duel.phase === "champion") { chime("win"); show("end"); }
  else if (duel.phase === "lost") { chime("lose"); show("end"); }
  else show("duel");
}

document.addEventListener("click", (event) => {
  const t = event.target.closest("button");
  if (!t) return;
  if (t.id === "btn-start") { chime("play"); show("duel"); return; }
  if (t.id === "btn-end") { duel.endTurn(); chime("hit"); afterAction(); return; }
  if (t.id === "btn-restart" || t.id === "btn-again") { duel.restartRun(); show("duel"); return; }
  if (t.id === "btn-retry") { duel.retry(); show("duel"); return; }
  if (t.dataset.reward) { duel.claimReward(t.dataset.reward); chime("guard"); show("duel"); return; }
  if (t.dataset.play !== undefined) {
    const card = duel.playFromHand(Number(t.dataset.play));
    if (card) { chime(card.dmg ? "hit" : card.guard ? "guard" : "play"); afterAction(); }
  }
});

document.addEventListener("keydown", (event) => {
  if (screen === "title" && (event.key === "Enter" || event.key === " ")) { show("duel"); return; }
  if (screen !== "duel") return;
  if (event.key >= "1" && event.key <= "9") {
    const card = duel.playFromHand(Number(event.key) - 1);
    if (card) { chime("play"); afterAction(); }
  } else if (event.key.toLowerCase() === "e") { duel.endTurn(); afterAction(); }
  else if (event.key.toLowerCase() === "r") { duel.restartRun(); show("duel"); }
});

// Deterministic screenshot states (?shot=duel|title|victory|defeat), real game states.
function setupShot(kind) {
  if (kind === "title") { show("title"); return; }
  if (kind === "duel") {
    duel.keeperIndex = 1; duel.deckList.push("comet_festival", "tide_wall");
    duel.collection.push("comet_festival", "tide_wall"); duel.wins = 1;
    duel.resetDuel();
    duel.turn = 5; duel.player.hp = 38; duel.player.guard = 8; duel.player.maxOil = 5; duel.player.oil = 3;
    duel.player.hand = ["comet_festival", "twin_lanterns", "tide_wall", "moth_swarm", "spark_dart"];
    duel.foe.hp = 41; duel.foe.burn = 3; duel.foe.guard = 6;
    duel.intent = { kind: "charge", label: "Charging a festival blast for 18", value: 18 };
    duel.lastPlayed = { card: { id:"kindling", name:"Kindling", suit:"flame", cost:1, rarity:"rare", text:"Your next attack deals +6.", art:"kindling", power:6 }, by: "player" };
    duel.player.power = 6;
    duel.log = ["You played Kindling: next attack +6.",
      "Sui the River Serpent raises 6 Guard.",
      "Burn singes Sui the River Serpent for 3.",
      "You played Twin Lanterns: 5 damage, 5 damage."];
    show("duel"); return;
  }
  if (kind === "victory") {
    duel.keeperIndex = 0; duel.resetDuel();
    duel.foe.hp = 0; duel.player.hp = 41; duel.checkEnd(); show("end"); return;
  }
  if (kind === "defeat") {
    duel.keeperIndex = 2; duel.wins = 2; duel.resetDuel();
    duel.turn = 9; duel.player.hp = 0; duel.foe.hp = 23; duel.phase = "lost"; show("end"); return;
  }
  show("title");
}

setupShot(params.get("shot") || "title");
