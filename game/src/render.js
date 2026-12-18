// Lantern Card Duel — rendering: title, duel table, victory rewards, defeat.
import { SUITS, KEEPERS, CARDS, rarityLabel } from "./cards.js";
import { cardArt, keeperPortrait, heroLanterns, cardBack } from "./art.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

export function cardHtml(card, opts = {}) {
  const suit = SUITS[card.suit];
  const cls = ["card", `rarity-${card.rarity}`, opts.playable ? "playable" : "", opts.dim ? "dim" : "", opts.big ? "big" : ""].join(" ");
  const tag = opts.button ? "button" : "div";
  const attrs = opts.button ? `data-play="${opts.index}" ${opts.playable ? "" : "disabled"} aria-label="Play ${esc(card.name)}, cost ${card.cost} oil. ${esc(card.text)}"` : "";
  return `<${tag} class="${cls}" style="--suit:${suit.color};--deep:${suit.deep}" ${attrs}>
    <span class="cost" title="Oil cost">${card.cost}</span>
    <span class="card-name">${esc(card.name)}</span>
    <span class="card-window">${cardArt(card.art, suit.color)}</span>
    <span class="card-suit">${suit.glyph} ${suit.name} · ${rarityLabel(card.rarity)}</span>
    <span class="card-text">${esc(card.text)}</span>
    ${card.dmg ? `<span class="stat atk">⚔ ${card.dmg}${card.hits ? "×" + card.hits : ""}</span>` : ""}
    ${card.guard ? `<span class="stat grd">⛨ ${card.guard}</span>` : ""}
  </${tag}>`;
}

function hpBar(label, who, hue) {
  const pct = Math.max(0, Math.round((who.hp / who.maxHp) * 100));
  return `<div class="hpbox">
    <div class="hprow"><span>${esc(label)}</span><b>${who.hp} / ${who.maxHp} HP</b>
    ${who.guard ? `<span class="pill guard-pill">⛨ Guard ${who.guard}</span>` : ""}
    ${who.burn ? `<span class="pill burn-pill">🔥 Burn ${who.burn}</span>` : ""}
    ${who.power ? `<span class="pill power-pill">✦ +${who.power}</span>` : ""}</div>
    <div class="hpbar"><i style="width:${pct}%;background:${hue}"></i></div></div>`;
}

export function renderTitle(el, duel) {
  const ladder = KEEPERS.map((k, i) => `<div class="ladder-card ${i < duel.keeperIndex ? "cleared" : ""}">
      ${keeperPortrait(k.portrait, k.hue)}<b>${esc(k.name)}</b><span>${esc(k.title)}</span><em>${k.hp} HP</em></div>`).join("");
  const showcase = ["comet_festival", "moon_mirror", "dragon_kite"].map((id) => cardHtml(CARDS[id])).join("");
  el.innerHTML = `<div class="title-wrap">
    ${heroLanterns()}
    <h1 class="game-title">LANTERN<br><span>CARD DUEL</span></h1>
    <p class="tagline">Light the river. Outplay the three Keepers. Every card you win joins your deck.</p>
    <div class="title-cols">
      <div class="howto panel">
        <h2>How to play</h2>
        <p>🪔 Spend <b>lantern oil</b> to play cards from your hand.</p>
        <p>⚔ Damage the Keeper · ⛨ Guard blocks the next hit · 🔥 Burn ticks each turn.</p>
        <p>👁 The Keeper's <b>intent</b> is shown — plan around it, then End Turn.</p>
        <p>🏆 Win to draft 1 of 3 new cards, then face the next Keeper.</p>
        <p class="keys">Mouse: click a card · Keys: 1–9 play · E end turn · R restart</p>
        <button id="btn-start" class="cta">▶ &nbsp;Begin the Duel</button>
      </div>
      <div class="showcase">${showcase}</div>
    </div>
    <div class="ladder">${ladder}</div>
  </div>`;
}

export function renderDuel(el, duel) {
  const p = duel.player, f = duel.foe, k = duel.keeper;
  const foeHand = f.hand.map(() => `<div class="mini-back">${cardBack()}</div>`).join("");
  const hand = p.hand.map((id, i) => {
    const card = CARDS[id];
    return cardHtml(card, { button: true, index: i, playable: card.cost <= p.oil && duel.phase === "player", dim: card.cost > p.oil });
  }).join("");
  const oilPips = Array.from({ length: p.maxOil }, (_, i) =>
    `<span class="oil ${i < p.oil ? "full" : ""}">🪔</span>`).join("");
  const last = duel.lastPlayed ? cardHtml(duel.lastPlayed.card, { big: false }) : `<div class="played-empty">Your played card<br>appears here</div>`;
  const foeLast = duel.keeperPlayed ? cardHtml(duel.keeperPlayed) : `<div class="played-empty">Keeper's card<br>appears here</div>`;
  el.innerHTML = `<div class="duel-wrap">
    <header class="duel-top panel">
      <div class="brand">🪔 LANTERN CARD DUEL</div>
      <div class="duel-meta">Keeper ${duel.keeperIndex + 1} of 3 · Turn ${duel.turn} · Deck ${p.deck.length} · Discard ${p.discard.length} · Collection ${duel.collection.length} cards</div>
      <button id="btn-restart" class="ghost">↻ Restart run</button>
    </header>
    <section class="foe-row">
      <div class="keeper-card panel">${keeperPortrait(k.portrait, k.hue)}
        <div><h2>${esc(k.name)}</h2><p>${esc(k.title)}</p>${hpBar("Keeper", f, k.hue)}</div></div>
      <div class="intent panel"><span class="intent-label">👁 KEEPER INTENT</span>
        <b>${esc(duel.intent.label)}</b><span>Keeper hand: ${f.hand.length} cards</span>
        <div class="foe-hand">${foeHand}</div></div>
      <div class="played">${foeLast}</div>
    </section>
    <section class="mid-row">
      <div class="log panel">${duel.log.slice(0, 4).map((l, i) => `<p class="${i ? "old" : ""}">${esc(l)}</p>`).join("")}</div>
      <div class="played mine">${last}</div>
      <div class="you panel">${hpBar("You, the Lighter", p, "#ffd76a")}
        <div class="oilrow"><span>Oil</span>${oilPips}<b>${p.oil} / ${p.maxOil}</b></div>
        <button id="btn-end" class="cta small" ${duel.phase !== "player" ? "disabled" : ""}>End Turn ▸</button></div>
    </section>
    <section class="hand-row" aria-label="Your hand">${hand || `<p class="empty-hand">No cards in hand — End Turn to draw.</p>`}</section>
  </div>`;
}

export function renderEnd(el, duel) {
  const won = duel.phase === "won" || duel.phase === "champion";
  if (won) {
    const rewards = (duel.rewardChoices || []).map((id) =>
      `<div class="reward">${cardHtml(CARDS[id], { big: true })}
       <button class="cta small" data-reward="${id}">Draft this card</button></div>`).join("");
    el.innerHTML = `<div class="end-wrap win">
      ${heroLanterns()}
      <h1 class="end-title">🏆 ${duel.phase === "champion" ? "CHAMPION OF THE RIVER!" : "VICTORY!"}</h1>
      <p class="tagline">${duel.phase === "champion"
        ? "All three Keepers bow. The last lantern burns bright — you win the run!"
        : `${esc(duel.keeper.name)} bows and steps aside. Draft one card into your deck:`}</p>
      <div class="score-strip">Keepers beaten: <b>${duel.wins} / 3</b> · Your HP: <b>${duel.player.hp} / ${duel.player.maxHp}</b> · Collection: <b>${duel.collection.length} cards</b> · Deck: <b>${duel.deckList.length} cards</b></div>
      ${duel.phase === "champion"
        ? `<button id="btn-again" class="cta">▶ &nbsp;Play a new run</button>`
        : `<div class="rewards">${rewards}</div>`}
    </div>`;
  } else {
    el.innerHTML = `<div class="end-wrap lose">
      <div class="defeat-art">${keeperPortrait(duel.keeper.portrait, duel.keeper.hue)}<div class="dim-lantern">🪔</div></div>
      <h1 class="end-title">🌑 YOUR LANTERN WENT OUT</h1>
      <p class="tagline">${esc(duel.keeper.name)} keeps the bridge… this time. The river remembers brave lighters.</p>
      <div class="score-strip">Survived to turn <b>${duel.turn}</b> · Keeper HP left: <b>${duel.foe.hp} / ${duel.foe.maxHp}</b> · Keepers beaten: <b>${duel.wins} / 3</b></div>
      <div class="end-btns"><button id="btn-retry" class="cta">↻ &nbsp;Retry this Keeper</button>
      <button id="btn-again" class="ghost big-ghost">Restart the whole run</button></div>
      <div class="defeat-cards">${["paper_shield","moth_swarm","moon_mirror"].map((id) => cardHtml(CARDS[id])).join("")}</div>
      <p class="keys">Tip: Guard before a charged blast, and Burn wins long duels. Your collection of ${duel.collection.length} cards is kept for the retry.</p>
    </div>`;
  }
}
