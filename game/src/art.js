// Lantern Card Duel — all artwork is original inline SVG drawn by this code:
// keeper portraits, card illustrations, lanterns and the night-river backdrop.

export function cardArt(kind, color) {
  const glow = `<circle cx="50" cy="42" r="30" fill="${color}" opacity="0.28"/>`;
  const shapes = {
    flame: `<path d="M50 12 C62 30 72 38 66 56 C61 70 39 70 34 56 C29 42 42 34 44 22 C48 30 52 32 54 36 C56 28 54 19 50 12Z" fill="${color}"/><path d="M50 40 C56 48 58 54 53 61 C48 66 41 62 42 54 C43 47 48 45 50 40Z" fill="#ffe9a8"/>`,
    shield: `<path d="M50 10 L76 20 V44 C76 62 64 74 50 82 C36 74 24 62 24 44 V20Z" fill="${color}"/><path d="M50 20 L66 26 V44 C66 56 59 64 50 70 C41 64 34 56 34 44 V26Z" fill="#eaffea" opacity="0.85"/>`,
    wave: `<path d="M8 52 Q24 34 40 52 T72 52 T96 52" stroke="${color}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M8 68 Q24 52 40 68 T72 68" stroke="#bff3ff" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/><circle cx="70" cy="26" r="9" fill="#fff6c9"/>`,
    dart: `<path d="M18 72 L70 20 L62 46 L84 38 L40 82 L44 58Z" fill="${color}"/><circle cx="30" cy="30" r="4" fill="#fff"/><circle cx="82" cy="70" r="4" fill="#fff"/>`,
    twin: `<ellipse cx="34" cy="46" rx="17" ry="24" fill="#ffb35c"/><ellipse cx="66" cy="46" rx="17" ry="24" fill="${color}"/><path d="M34 22 V14 M66 22 V14" stroke="#ffe9a8" stroke-width="4"/><path d="M24 46 H44 M56 46 H76" stroke="#5b2a08" stroke-width="3" opacity="0.5"/>`,
    tide: `<path d="M10 70 C26 30 52 18 74 30 C92 40 88 62 72 62 C60 62 58 48 68 44" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10 82 H92" stroke="#bff3ff" stroke-width="5" stroke-linecap="round"/>`,
    moth: `<ellipse cx="50" cy="50" rx="7" ry="20" fill="#ffe9a8"/><path d="M44 38 C20 14 6 34 22 50 C32 60 42 54 45 48Z" fill="${color}"/><path d="M56 38 C80 14 94 34 78 50 C68 60 58 54 55 48Z" fill="${color}" opacity="0.75"/><circle cx="30" cy="40" r="5" fill="#fff"/><circle cx="70" cy="40" r="5" fill="#fff"/>`,
    oil: `<path d="M38 22 H62 L68 78 H32Z" fill="${color}"/><rect x="44" y="10" width="12" height="14" rx="3" fill="#ffe9a8"/><path d="M36 52 Q50 42 64 52 V72 H36Z" fill="#fff3b0" opacity="0.85"/>`,
    comet: `<circle cx="68" cy="30" r="14" fill="#fff0b0"/><path d="M58 40 L14 78 M66 46 L30 82 M50 34 L10 58" stroke="${color}" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="22" r="3" fill="#fff"/><circle cx="88" cy="66" r="3" fill="#fff"/>`,
    mirror: `<circle cx="50" cy="44" r="30" fill="${color}"/><path d="M62 22 A26 26 0 1 0 62 66 A20 20 0 1 1 62 22Z" fill="#fff6ff"/><rect x="46" y="74" width="8" height="12" fill="#ffe9a8"/>`,
    kite: `<path d="M50 8 L78 40 L50 72 L22 40Z" fill="${color}"/><path d="M50 8 V72 M22 40 H78" stroke="#123" stroke-width="3" opacity="0.35"/><path d="M50 72 Q38 84 52 90" stroke="#ffe9a8" stroke-width="4" fill="none"/>`,
    still: `<ellipse cx="50" cy="58" rx="38" ry="16" fill="${color}"/><ellipse cx="50" cy="54" rx="24" ry="9" fill="#dffaff"/><circle cx="50" cy="30" r="11" fill="#fff6c9"/><path d="M50 41 V50" stroke="#fff6c9" stroke-width="3"/>`,
    kindling: `<path d="M26 76 L70 34 M34 82 L78 40" stroke="#8a4b16" stroke-width="9" stroke-linecap="round"/><path d="M52 14 C62 28 66 34 60 44 C55 52 43 50 42 41 C41 33 49 28 52 14Z" fill="${color}"/>`,
    drum: `<ellipse cx="50" cy="30" rx="34" ry="13" fill="#ffe9c9"/><path d="M16 30 V62 C16 74 84 74 84 62 V30 C70 42 30 42 16 30Z" fill="${color}"/><path d="M24 14 L44 28 M78 10 L58 28" stroke="#ffe9a8" stroke-width="6" stroke-linecap="round"/>`,
  };
  return `<svg viewBox="0 0 100 92" class="card-art" aria-hidden="true">${glow}${shapes[kind] || shapes.flame}</svg>`;
}

export function keeperPortrait(kind, hue) {
  const lantern = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="16" ry="21" fill="#ffb35c"/><ellipse cx="0" cy="0" rx="16" ry="21" fill="none" stroke="#7a3a08" stroke-width="2"/>
    <path d="M-16 0 H16 M0 -21 V21" stroke="#7a3a08" stroke-width="1.6" opacity="0.55"/>
    <rect x="-6" y="-27" width="12" height="6" rx="2" fill="#5b2a08"/><path d="M0 21 v10" stroke="#ffd76a" stroke-width="3"/></g>`;
  const bodies = {
    owl: `<ellipse cx="100" cy="118" rx="58" ry="66" fill="#8a5a2b"/>
      <ellipse cx="100" cy="132" rx="38" ry="44" fill="#f3ddba"/>
      <path d="M48 78 L34 34 L72 58 M152 78 L166 34 L128 58" fill="#6e451f"/>
      <circle cx="78" cy="92" r="19" fill="#fff6e0"/><circle cx="122" cy="92" r="19" fill="#fff6e0"/>
      <circle cx="78" cy="94" r="8" fill="#20130a"/><circle cx="122" cy="94" r="8" fill="#20130a"/>
      <circle cx="81" cy="90" r="2.6" fill="#fff"/><circle cx="125" cy="90" r="2.6" fill="#fff"/>
      <path d="M92 112 L108 112 L100 124Z" fill="#ff9a2e"/>
      <path d="M44 118 C20 140 26 168 48 176 M156 118 C180 140 174 168 152 176" stroke="#6e451f" stroke-width="17" fill="none" stroke-linecap="round"/>`,
    serpent: `<path d="M40 196 C30 130 78 150 92 104 C104 64 76 44 104 26 C128 11 158 30 152 56 C148 76 124 78 118 62" fill="none" stroke="#1e9e86" stroke-width="34" stroke-linecap="round"/>
      <path d="M40 196 C30 130 78 150 92 104" fill="none" stroke="#8ff5dc" stroke-width="10" stroke-linecap="round" opacity="0.7"/>
      <circle cx="132" cy="44" r="7" fill="#0a2e28"/><circle cx="134" cy="42" r="2.4" fill="#fff"/>
      <path d="M150 58 q16 4 24 -4 M150 58 q14 10 24 8" stroke="#ff6b81" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M96 30 L84 6 L112 20 M122 22 L122 -2 L140 18" fill="#ffd76a"/>`,
    matriarch: `<path d="M100 34 C58 34 44 78 52 122 L40 198 H160 L148 122 C156 78 142 34 100 34Z" fill="#4b2a86"/>
      <path d="M100 34 C74 34 62 58 66 88 C80 74 120 74 134 88 C138 58 126 34 100 34Z" fill="#2a1650"/>
      <ellipse cx="100" cy="92" rx="30" ry="36" fill="#f6e3d3"/>
      <path d="M70 78 C84 58 116 58 130 78 C118 66 82 66 70 78Z" fill="#1d1038"/>
      <circle cx="88" cy="92" r="4" fill="#241040"/><circle cx="112" cy="92" r="4" fill="#241040"/>
      <path d="M90 112 Q100 118 110 112" stroke="#b04a6a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M100 8 a20 20 0 1 0 14 34 a16 16 0 1 1 -14 -34Z" fill="#ffe9a8"/>
      <path d="M64 150 Q100 132 136 150 L142 198 H58Z" fill="#6a3fb5"/>`,
  };
  return `<svg viewBox="0 0 200 210" class="keeper-art" aria-hidden="true">
    <circle cx="100" cy="104" r="92" fill="${hue}" opacity="0.16"/>
    <circle cx="100" cy="104" r="78" fill="none" stroke="${hue}" stroke-width="2" opacity="0.55"/>
    ${bodies[kind] || bodies.owl}${lantern(28, 52, 0.85)}${lantern(174, 66, 0.7)}
  </svg>`;
}

export function heroLanterns() {
  const one = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 -90 V-26" stroke="#ffd76a" stroke-width="2" opacity="0.6"/>
    <ellipse cx="0" cy="0" rx="26" ry="34" fill="${c}"/>
    <ellipse cx="0" cy="0" rx="26" ry="34" fill="none" stroke="#5b2a08" stroke-width="2.4"/>
    <path d="M-26 0 H26 M-18 -24 Q0 -14 18 -24 M-18 24 Q0 14 18 24" stroke="#5b2a08" stroke-width="1.8" fill="none" opacity="0.5"/>
    <rect x="-9" y="-42" width="18" height="9" rx="3" fill="#5b2a08"/>
    <path d="M0 34 v16 M-7 34 v12 M7 34 v12" stroke="#ffd76a" stroke-width="3"/></g>`;
  return `<svg viewBox="0 0 640 240" class="hero-lanterns" aria-hidden="true">
    ${one(70, 108, 1.15, "#ff8a3c")}${one(170, 72, 0.8, "#ffd76a")}${one(320, 96, 1.35, "#ff6b81")}
    ${one(470, 66, 0.85, "#7ee08a")}${one(572, 112, 1.1, "#c9a7ff")}
  </svg>`;
}

export function cardBack() {
  return `<svg viewBox="0 0 100 140" class="back-art" aria-hidden="true">
    <rect x="4" y="4" width="92" height="132" rx="10" fill="#2a1650"/>
    <rect x="11" y="11" width="78" height="118" rx="8" fill="none" stroke="#ffd76a" stroke-width="2"/>
    <ellipse cx="50" cy="64" rx="22" ry="29" fill="#ffb35c"/>
    <path d="M28 64 H72 M50 35 V93" stroke="#7a3a08" stroke-width="2" opacity="0.6"/>
    <path d="M50 93 v14" stroke="#ffd76a" stroke-width="3"/>
    <circle cx="24" cy="26" r="2.4" fill="#fff"/><circle cx="78" cy="112" r="2.4" fill="#fff"/>
  </svg>`;
}
