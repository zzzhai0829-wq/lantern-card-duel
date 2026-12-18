// Lantern Card Duel — turn engine: decks, oil, guard, burn, win and loss.
import { CARDS, KEEPERS, STARTER_DECK, REWARD_POOL } from "./cards.js";

export function makeRng(seed) {
  let s = (seed >>> 0) || 123456789;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function shuffled(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export class Duel {
  constructor(seed = 7) {
    this.rng = makeRng(seed);
    this.keeperIndex = 0;
    this.deckList = [...STARTER_DECK];
    this.collection = [...new Set(STARTER_DECK)];
    this.wins = 0;
    this.resetDuel();
  }
  resetDuel() {
    const k = KEEPERS[this.keeperIndex];
    this.keeper = k;
    this.turn = 1;
    this.phase = "player"; // player | keeper | won | lost | champion
    this.log = [`${k.name} bars the bridge. ${k.taunt}`];
    this.lastPlayed = null;
    this.keeperPlayed = null;
    this.player = { hp: 52, maxHp: 52, guard: 0, burn: 0, power: 0,
      oil: 3, maxOil: 3, hand: [], deck: shuffled(this.deckList, this.rng), discard: [] };
    this.foe = { hp: k.hp, maxHp: k.hp, guard: 0, burn: 0, power: 0,
      hand: [], deck: shuffled([...k.deck, ...k.deck, ...k.deck], this.rng), discard: [] };
    this.drawCards(this.player, 5);
    this.drawCards(this.foe, 4);
    this.intent = this.planIntent();
  }
  drawCards(who, n) {
    for (let i = 0; i < n; i++) {
      if (!who.deck.length) { who.deck = shuffled(who.discard, this.rng); who.discard = []; }
      if (who.deck.length && who.hand.length < 9) who.hand.push(who.deck.pop());
    }
  }
  planIntent() {
    const r = this.rng();
    const scale = this.keeperIndex;
    if (this.turn % 4 === 0) return { kind:"charge", label:"Charging a festival blast", value: 13 + scale * 5 };
    if (r < 0.55) return { kind:"attack", label:`Will attack for ${9 + scale * 4 + Math.floor(this.rng() * 4)}`, value: 9 + scale * 4 };
    if (r < 0.8) return { kind:"guard", label:"Will raise Guard", value: 9 + scale * 3 };
    return { kind:"burn", label:"Will scatter embers (Burn)", value: 3 + scale };
  }
  hurt(target, amount, source) {
    let left = amount;
    const blocked = Math.min(target.guard, left);
    target.guard -= blocked; left -= blocked;
    target.hp = Math.max(0, target.hp - left);
    return { blocked, dealt: left };
  }
  applyCard(card, actor, target) {
    const notes = [];
    const hits = card.hits || 1;
    if (card.dmg) for (let h = 0; h < hits; h++) {
      const bonus = h === 0 ? actor.power : 0; actor.power = h === 0 ? 0 : actor.power;
      const r = this.hurt(target, card.dmg + bonus, actor);
      notes.push(`${card.dmg + bonus} damage${r.blocked ? ` (${r.blocked} guarded)` : ""}`);
    }
    if (card.guard) { actor.guard += card.guard; notes.push(`+${card.guard} Guard`); }
    if (card.heal) { actor.hp = Math.min(actor.maxHp, actor.hp + card.heal); notes.push(`healed ${card.heal}`); }
    if (card.burn) { target.burn += card.burn; notes.push(`+${card.burn} Burn`); }
    if (card.power) { actor.power += card.power; notes.push(`next attack +${card.power}`); }
    if (card.oil && actor === this.player) { actor.oil += card.oil; notes.push(`+${card.oil} oil`); }
    if (card.draw) { this.drawCards(actor, card.draw); notes.push(`drew ${card.draw}`); }
    return notes.join(", ");
  }
  playFromHand(index) {
    if (this.phase !== "player") return null;
    const id = this.player.hand[index];
    const card = CARDS[id];
    if (!card || card.cost > this.player.oil) return null;
    this.player.oil -= card.cost;
    this.player.hand.splice(index, 1);
    this.player.discard.push(id);
    const note = this.applyCard(card, this.player, this.foe);
    this.lastPlayed = { card, by: "player" };
    this.log.unshift(`You played ${card.name}: ${note}.`);
    this.checkEnd();
    return card;
  }
  endTurn() {
    if (this.phase !== "player") return;
    this.phase = "keeper";
    // Burn ticks at the start of the keeper's turn.
    if (this.foe.burn > 0) {
      const r = this.hurt(this.foe, this.foe.burn, this.player);
      this.log.unshift(`Burn singes ${this.keeper.name} for ${r.dealt}.`);
      this.foe.burn = Math.max(0, this.foe.burn - 1);
      if (this.checkEnd()) return;
    }
    this.foe.guard = 0;
    const intent = this.intent;
    const foeCardId = this.foe.hand.length ? this.foe.hand.splice(Math.floor(this.rng() * this.foe.hand.length), 1)[0] : null;
    if (foeCardId) { this.foe.discard.push(foeCardId); this.keeperPlayed = CARDS[foeCardId]; }
    if (intent.kind === "attack" || intent.kind === "charge") {
      const r = this.hurt(this.player, intent.value, this.foe);
      this.log.unshift(`${this.keeper.name} strikes for ${intent.value}${r.blocked ? ` — ${r.blocked} guarded` : ""}.`);
    } else if (intent.kind === "guard") {
      this.foe.guard += intent.value;
      this.log.unshift(`${this.keeper.name} raises ${intent.value} Guard.`);
    } else {
      this.player.burn += intent.value;
      this.log.unshift(`${this.keeper.name} scatters embers: +${intent.value} Burn on you.`);
    }
    this.drawCards(this.foe, 1);
    if (this.checkEnd()) return;
    // New player turn: burn ticks, guard fades, oil refills and grows.
    this.turn += 1;
    if (this.player.burn > 0) {
      const r = this.hurt(this.player, this.player.burn, this.foe);
      this.log.unshift(`Burn singes you for ${r.dealt}.`);
      this.player.burn = Math.max(0, this.player.burn - 1);
      if (this.checkEnd()) return;
    }
    this.player.guard = 0;
    this.player.maxOil = Math.min(6, 3 + Math.floor((this.turn - 1) / 2));
    this.player.oil = this.player.maxOil;
    this.drawCards(this.player, 2);
    this.intent = this.planIntent();
    this.phase = "player";
  }
  checkEnd() {
    if (this.foe.hp <= 0) {
      this.wins += 1;
      this.phase = this.keeperIndex >= KEEPERS.length - 1 ? "champion" : "won";
      this.rewardChoices = shuffled(REWARD_POOL, this.rng).slice(0, 3);
      return true;
    }
    if (this.player.hp <= 0) { this.phase = "lost"; return true; }
    return false;
  }
  claimReward(cardId) {
    if (cardId) { this.deckList.push(cardId); if (!this.collection.includes(cardId)) this.collection.push(cardId); }
    this.keeperIndex = Math.min(KEEPERS.length - 1, this.keeperIndex + 1);
    this.resetDuel();
  }
  retry() { this.resetDuel(); }
  restartRun() {
    this.keeperIndex = 0; this.deckList = [...STARTER_DECK];
    this.collection = [...new Set(STARTER_DECK)]; this.wins = 0; this.resetDuel();
  }
}
