// Drawings of cabs and New York for build.mjs. Plain SVG strings: the data comes from the caller.

/** Repeatable random numbers, so a rebuild gives the same city. */
const dice = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const rect = (x, y, w, h, fill, more = "") => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" fill="${fill}" ${more}/>`;

/** A yellow cab from the side, 480 wide and 160 high, wheels on the bottom edge, driving right. */
export function cab({ x = 0, y = 0, scale = 1, rider = true, spin = "" } = {}) {
  const wheel = (cx) => `<circle cx="${cx}" cy="130" r="30" fill="#0b0c0e"/><g ${spin && `class="${spin}"`}><circle cx="${cx}" cy="130" r="19" fill="#c9ccd2"/><circle cx="${cx}" cy="130" r="15" fill="#7b808a"/>
    <path d="M${cx - 15} 130h30M${cx} 115v30M${cx - 10.6} 119.4l21.2 21.2M${cx + 10.6} 119.4l-21.2 21.2" stroke="#d9dbe0" stroke-width="3"/><circle cx="${cx}" cy="130" r="5" fill="#d9dbe0"/></g>`;
  const checks = range(38).map((i) => rect(36 + i * 10.6, i % 2 ? 97 : 89, 10.6, 8, "#111")).join("");
  const head = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/><path d="M${cx - r * 1.9} ${cy + r * 3}q0-${r * 1.9} ${r * 1.9}-${r * 1.9}t${r * 1.9} ${r * 1.9}z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M203 20 209 1q.6-2 3-2h42q2.4 0 3 2l6 19z" fill="#fff6c4" stroke="#111" stroke-width="2.5"/>
    <g fill="none" stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M215 5h10M220 5v11M226 16l4.5-11 4.5 11M227.6 12.5h5.8M237 5l8 11M245 5l-8 11M250 5v11"/></g>
    <path d="M12 128Q6 122 7 104L12 88Q15 80 36 77L104 70Q112 68 121 61L161 30Q173 21 191 20.5L272 19.5Q292 19.5 306 29L353 63Q359 67.5 369 69L438 80Q463 85 468 104L471 120Q471 131 460 131L16 131Z" fill="#ffd400"/>
    <path d="M121 61 161 30Q173 21 191 20.5L272 19.5Q292 19.5 306 29L353 63 345 64 300 34Q288 26 271 26L192 27Q176 27 166 35L132 62Z" fill="#ffe867"/>
    <path d="M8 108H469L471 120Q471 131 460 131H16Q6 128 7 112Z" fill="#dba500"/>
    <path d="M137 66 170 38Q178 31.5 191 31.5H219V66Z" fill="#16233a"/><path d="M229 31.5H270Q284 31.5 294 38L333 66H229Z" fill="#16233a"/>
    <g fill="#060a12">${rider ? head(191, 45, 7) : ""}${head(270, 45, 7)}</g>
    <path d="M152 66 186 31.5H200L166 66ZM243 66 274 31.5 284 34 256 66Z" fill="#8fb4e8" opacity=".28"/>
    ${checks}
    <path d="M136 68V127M224 24V128M338 68Q344 90 336 127" fill="none" stroke="#b98a00" stroke-width="2"/>
    <rect x="200" y="75" width="16" height="4.5" rx="2" fill="#111"/><rect x="309" y="75" width="16" height="4.5" rx="2" fill="#111"/><path d="M326 58h13q4 0 4 4v7h-13z" fill="#e8b900" stroke="#111" stroke-width="1.5"/>
    <path d="M436 81Q459 85 465 101L440 98Q434 90 436 81Z" fill="#fffbe0"/><path d="M13 86 27 81V100L9 101Z" fill="#e2342b"/>
    <rect x="1" y="111" width="42" height="12" rx="5" fill="#23262c"/><rect x="432" y="111" width="46" height="12" rx="5" fill="#23262c"/>
    <path d="M69 131a37 37 0 0 1 74 0ZM343 131a37 37 0 0 1 74 0Z" fill="#0b0c0e"/>${wheel(106)}${wheel(380)}</g>`;
}

/** One building with its roof exactly at `h`. Only the ornament on top goes higher. */
function tower(x, base, w, h, { roof = 0, wall = "#1b1d2b", light = "#ffc83d", glow = 0.4, next, cell = [9, 13] }) {
  const mid = x + w / 2, top = base - h, [cw, ch] = cell, cols = Math.max(1, Math.floor((w - 6) / cw)), pad = (w - cols * cw) / 2, f = (v) => +v.toFixed(1);
  const crown = {
    1: () => rect(x + w * 0.18, top - 9, w * 0.64, 9, wall) + rect(x + w * 0.34, top - 17, w * 0.32, 8, wall), // steps
    2: () => rect(x + w * 0.2, top - 12, w * 0.6, 12, wall) + rect(x + w * 0.34, top - 24, w * 0.32, 12, wall) + rect(mid - 1.2, top - 60, 2.4, 36, wall), // steps and a mast
    3: () => `<path d="M${f(x)} ${f(top)}V${f(top - w * 0.35)}L${f(x + w)} ${f(top)}Z" fill="${wall}"/>`, // a slope
    4: () => `${rect(mid - w * 0.18, top - 8, 2, 8, wall)}${rect(mid + w * 0.13, top - 8, 2, 8, wall)}${rect(mid - w * 0.22, top - 20, w * 0.44, 13, wall)}<path d="M${f(mid - w * 0.26)} ${f(top - 20)}L${f(mid)} ${f(top - 28)}L${f(mid + w * 0.26)} ${f(top - 20)}Z" fill="${wall}"/>`, // a water tower
    5: () => `<path d="M${f(x + w * 0.1)} ${f(top)}Q${f(x + w * 0.14)} ${f(top - 26)} ${f(mid)} ${f(top - 52)}Q${f(x + w * 0.86)} ${f(top - 26)} ${f(x + w * 0.9)} ${f(top)}Z" fill="${wall}"/><path d="M${f(mid)} ${f(top - 78)}V${f(top - 48)}" stroke="${wall}" stroke-width="2.4"/>
      <path d="M${f(mid - w * 0.2)} ${f(top - 5)}q${f(w * 0.2)}-24 ${f(w * 0.4)} 0M${f(mid - w * 0.13)} ${f(top - 20)}q${f(w * 0.13)}-18 ${f(w * 0.26)} 0" fill="none" stroke="${light}" stroke-width="1.8" opacity=".8"/>`, // arches and a needle
  }[roof]?.() ?? rect(x - 1.5, top, w + 3, 3, wall);
  const panes = [];
  for (let y = top + 8; y < base - 10; y += ch) for (let c = 0; c < cols; c++) if (next() < glow) panes.push(`M${f(x + pad + c * cw + cw * 0.22)} ${f(y)}h${f(cw * 0.56)}v${f(ch * 0.52)}h-${f(cw * 0.56)}z`);
  return `${rect(x, top, w, h, wall)}${crown}<path d="${panes.join("")}" fill="${light}" opacity=".88"/>`;
}

const lamp = (x, base, h = 62, colour = "#0b0c12") => `<path d="M${x} ${base}V${base - h}q0-9 9-9h9" fill="none" stroke="${colour}" stroke-width="3"/><ellipse cx="${x + 22}" cy="${base - h - 7}" rx="7" ry="3.5" fill="#ffe9a0"/>`;
const person = (x, base, s, fill, hail) => `<g transform="translate(${x} ${base}) scale(${s})" fill="none" stroke="${fill}" stroke-linecap="round" stroke-width="7"><circle cx="0" cy="-58" r="6.5" fill="${fill}" stroke="none"/><path d="M0-45V-25" stroke-width="13"/><path d="M-3-22-5-2M3-22 6-2M-5-45-9-28"/><path d="${hail ? "M5-46 16-60 21-76" : "M5-45 9-28"}" stroke-width="5"/></g>`;
const steam = (x, base) => `${range(6).map((i) => rect(x, base - 14 * (i + 1), 24, 14, i % 2 ? "#f4f1ea" : "#ff6a1f")).join("")}<g fill="#fff" filter="url(#soft)"><ellipse cx="${x + 18}" cy="${base - 104}" rx="17" ry="14" opacity=".5"/><ellipse cx="${x + 34}" cy="${base - 134}" rx="25" ry="18" opacity=".34"/><ellipse cx="${x + 62}" cy="${base - 170}" rx="36" ry="22" opacity=".2"/></g>`;
const beam = (x, y, w, h) => `<path d="M${x} ${y}L${x + w} ${y - h * 0.35}V${y + h}L${x} ${y + 9}Z" fill="url(#beam)" filter="url(#soft)"/>`;
export const street = { lamp, person, steam, beam };

/** The banner's street: one building an hour, as tall as that hour's pickups. */
export function hourSkyline(hours, { width, base, tallest, road }) {
  const next = dice(77), max = Math.max(...hours), w = width / 24, roofs = [0, 4, 0, 1, 0, 4, 1, 3, 0, 1, 4, 0, 1, 3, 1, 0, 5, 1, 2, 1, 5, 4, 3, 0];
  const front = hours.map((v, h) => tower(h * w + 1.5, base, w - 3, (v / max) * tallest, { roof: roofs[h], wall: h % 2 ? "#14141f" : "#1e1c2b", glow: 0.2 + (0.55 * v) / max, next })).join("");
  const dash = range(16).map((i) => rect(i * 88 - 20, base + (road - base) * 0.47, 46, 4, "#ffd400", 'opacity=".75"')).join("");
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#07060f"/><stop offset=".42" stop-color="#2a1030"/><stop offset=".72" stop-color="#8c2d3c"/><stop offset="1" stop-color="#ff9a3d"/></linearGradient>
    <linearGradient id="tar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#26242e"/><stop offset="1" stop-color="#0c0c11"/></linearGradient>
    <linearGradient id="beam"><stop stop-color="#fff3b0" stop-opacity=".62"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="7"/></filter></defs>
    ${rect(0, 0, width, base, "url(#sky)")}<circle cx="${width * 0.93}" cy="96" r="34" fill="#fff4cf"/><circle cx="${width * 0.93}" cy="96" r="56" fill="#fff4cf" opacity=".1"/>${front}
    ${rect(0, base, width, 9, "#6d6874")}${rect(0, base + 9, width, road - base - 9, "url(#tar)")}${dash}`;
}

/** Plain dark skyline for a window. */
export const farSkyline = (width, base, seed) => { const next = dice(seed); return range(34).map((i) => tower(i * (width / 34), base, width / 34 + 1, 24 + next() * 40 + 62 * Math.min(1, (Math.abs(i - 16.5) / 12) ** 3), { roof: Math.floor(next() * 6), wall: i % 2 ? "#17121f" : "#201729", glow: 0.3, next })).join(""); };

/** The view from the back seat: a skyline in the windscreen, wheel and mirror in front of it. */
export function backSeat(width, height, skyline) {
  const mid = width / 2, glass = `M150 74Q${mid} 36 ${width - 150} 74L${width - 60} 392Q${mid} 430 60 392Z`;
  return `<defs><clipPath id="glass"><path d="${glass}"/></clipPath><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0a0714"/><stop offset=".5" stop-color="#48163a"/><stop offset="1" stop-color="#ff8a3a"/></linearGradient>
    <linearGradient id="dash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#23222b"/><stop offset="1" stop-color="#08080c"/></linearGradient></defs>
    ${rect(0, 0, width, height, "#0b0b10")}<g clip-path="url(#glass)">${rect(0, 0, width, 330, "url(#dusk)")}<circle cx="${width * 0.76}" cy="118" r="32" fill="#fff4cf"/>${skyline}
    <path d="M0 322H${width}V440H0Z" fill="#1c1a24"/><path d="M${mid - 46} 322H${mid + 46}L${mid + 560} 440H${mid - 560}Z" fill="#2b2833"/>
    <path d="M${mid - 3} 326h6l3 16h-12zM${mid - 7} 352h14l4 20h-22zM${mid - 13} 384h26l7 34h-40z" fill="#ffd400"/>
    <path d="M190 40 330 40 120 440H-40ZM380 40H410L200 440H165Z" fill="#fff" opacity=".045"/></g>
    <path d="${glass}" fill="none" stroke="#2d2c36" stroke-width="10"/>
    <path d="M0 ${height}V424Q${mid} 366 ${width} 424V${height}Z" fill="url(#dash)"/><path d="M0 424Q${mid} 366 ${width} 424" fill="none" stroke="#3b3946" stroke-width="3"/>
    <g fill="none" stroke="#050507"><path d="M176 ${height + 60}a150 150 0 0 1 300 0" stroke-width="24"/><path d="M326 ${height + 10}V${height + 60}" stroke-width="44"/></g><path d="M190 ${height + 40}a138 138 0 0 1 272 0" fill="none" stroke="#33313d" stroke-width="3"/>
    <path d="M${mid} 50v26" stroke="#2d2c36" stroke-width="8"/><rect x="${mid - 104}" y="66" width="208" height="54" rx="22" fill="#15141b" stroke="#3b3946" stroke-width="4"/><path d="M${mid - 88} 104q88-44 176-6v2q0 10-12 10h-152q-12 0-12-6z" fill="#5b2440" opacity=".7"/>`;
}

// Seven places for the strips between sections, 960 wide and standing on y = 104.
// Slate walls and yellow windows read on GitHub's light and dark pages alike.
const WALL = ["#565c6d", "#666d80", "#4a5061"], AIR = "#8f97aa", BASE = 104, SMALL = { light: "#ffd24a", glow: 0.45, cell: [6, 8.5] };
const block = (from, to, low, high, next, more = {}) => {
  let out = "", i = 0;
  for (let x = from; x < to - 12;) {
    const w = Math.min(20 + next() * 20, to - x);
    out += tower(x, BASE, w - 1.5, low + next() * (high - low), { roof: [0, 4, 1, 0, 3][Math.floor(next() * 5)], wall: WALL[i++ % 3], next, ...SMALL, ...more });
    x += w;
  }
  return out;
};
const tree = (x, r, fill) => `<path d="M${x.toFixed(0)} ${BASE}v-${(r * 1.3).toFixed(0)}" stroke="#7a5a3a" stroke-width="3"/>${[[0, 1.9, 1], [-0.6, 1.5, 0.7], [0.6, 1.5, 0.7]].map(([dx, dy, k]) => `<circle cx="${(x + r * dx).toFixed(1)}" cy="${(BASE - r * dy).toFixed(1)}" r="${(r * k).toFixed(1)}" fill="${fill}"/>`).join("")}`;
const hydrant = (x) => `<path d="M${x} ${BASE}v-9h-2v-3h2q0-4 3.5-4t3.5 4h2v3h-2v9z" fill="#e2342b"/>`;
const signal = (x) => `<path d="M${x} ${BASE}V52h16" fill="none" stroke="#3d424f" stroke-width="2.5"/><rect x="${x + 12}" y="51" width="9" height="23" rx="2" fill="#ffd400"/><circle cx="${x + 16.5}" cy="55.5" r="2.3" fill="#e2342b"/><circle cx="${x + 16.5}" cy="62.5" r="2.3" fill="#8a7000"/><circle cx="${x + 16.5}" cy="69.5" r="2.3" fill="#2fae5b"/>`;

const places = {
  midtown(next) {
    return block(0, 298, 26, 62, next) + block(354, 604, 30, 62, next) + block(650, 960, 24, 58, next)
      + tower(300, BASE, 52, 34, { wall: WALL[0], next, ...SMALL }) + tower(309, BASE - 34, 34, 14, { roof: 2, wall: WALL[1], next, ...SMALL })
      + tower(606, BASE, 42, 26, { roof: 5, wall: WALL[1], next, ...SMALL }) + signal(120) + signal(820);
  },
  bridge(next) {
    const pier = (x) => `<path fill-rule="evenodd" d="M${x - 21} ${BASE}V16h-3v-6h48v6h-3v${BASE - 16}zM${x - 14} ${BASE - 14}h11V44q0-9-5.5-14-5.5 5-5.5 14zM${x + 3} ${BASE - 14}h11V44q0-9-5.5-14-5.5 5-5.5 14z" fill="#a07a58"/>`;
    const middle = (x) => { const t = (x - 270) / 420; return 18 + 264 * t * (1 - t); }, side = (d) => 18 + (d / 270) ** 0.75 * 82;
    const wires = range(27).map((i) => 285 + i * 15).map((x) => `M${x} ${middle(x).toFixed(1)}V${BASE}`).join("") + range(16).map((i) => i * 16 + 16).map((d) => `M${270 - d} ${side(d).toFixed(1)}V${BASE}M${690 + d} ${side(d).toFixed(1)}V${BASE}`).join("");
    const end = range(28).map((i) => i * 10).map((d) => side(d).toFixed(1));
    return `<g opacity=".5">${block(0, 236, 18, 46, next)}${block(724, 960, 18, 52, next)}</g><path d="${wires}" stroke="${AIR}" stroke-width=".9"/>
      <path d="M${end.map((y, i) => `${270 - i * 10} ${y}`).join("L")}M270 18Q480 150 690 18M${end.map((y, i) => `${690 + i * 10} ${y}`).join("L")}" fill="none" stroke="#7b8294" stroke-width="3"/>${pier(270)}${pier(690)}${rect(0, BASE - 5, 960, 5, "#7b8294")}`;
  },
  brownstones(next) {
    const reds = ["#8e5440", "#a0634a", "#7d4a3c", "#96604f"], pane = (p) => (next() < p ? "#ffd24a" : "#4a2e28");
    const house = (x, i) => `${rect(x, 48, 38, 56, reds[i % 4])}${rect(x - 1.5, 45, 41, 5, "#5d382e")}${[55, 71].flatMap((y) => [4, 15.5, 27].map((dx) => rect(x + dx, y, 7, 10, pane(0.55)))).join("")}${rect(x + 4, 86, 8, 11, pane(0.6))}${rect(x + 24, 84, 9, 14, "#3a2420")}<path d="M${x + 19} ${BASE}v-3h4v-3h12v6z" fill="#c9a58f"/>`;
    return block(0, 960, 52, 74, next, { glow: 0.12 }) + range(24).map((i) => house(i * 40 + 1, i)).join("") + [78, 238, 438, 638, 798].map((x) => tree(x, 11, "#4f9a5a")).join("") + hydrant(330) + hydrant(708);
  },
  timesSquare(next) {
    const board = (x, y, w, h, fill, art = "") => `${rect(x - 2, y - 2, w + 4, h + 4, "#23262f")}${rect(x, y, w, h, fill)}${art}`;
    const wave = (x, y) => `<path d="M${x} ${y}q6-12 12 0t12 0 12 0" fill="none" stroke="#fff" stroke-width="3"/>`;
    return block(0, 960, 46, 84, next)
      + board(60, 58, 44, 26, "#ff5a1f", wave(64, 72)) + board(150, 44, 46, 30, "#e5267d", `<circle cx="173" cy="59" r="9" fill="#fff"/><circle cx="173" cy="59" r="4" fill="#e5267d"/>`) + board(212, 62, 30, 34, "#19b5c9", `<path d="m220 88 7-16 7 16z" fill="#fff"/>`)
      + board(330, 36, 34, 52, "#7a3df0", `<path d="m339 74 8-24 8 24z" fill="#ffd400"/>`) + board(384, 66, 60, 26, "#ffd400", range(12).map((i) => rect(384 + i * 5, i % 2 ? 79 : 73, 5, 6, "#111")).join(""))
      + rect(476, 20, 26, 84, "#3a3f4d") + board(478, 30, 22, 20, "#ff5a1f") + board(478, 54, 22, 20, "#19b5c9") + board(478, 78, 22, 18, "#e5267d") + `<path d="M489 20V2" stroke="#3a3f4d" stroke-width="2"/><circle cx="489" cy="7" r="5" fill="#ffd400" class="blink"/>`
      + board(540, 48, 52, 32, "#2f7df0", wave(548, 66)) + board(612, 64, 34, 30, "#ff5a1f", `<circle cx="629" cy="79" r="8" fill="#ffe867"/>`) + board(720, 40, 36, 48, "#e5267d", wave(720, 64)) + board(776, 62, 56, 28, "#19b5c9", `<path d="M786 84V70l10 7 10-7v14" fill="none" stroke="#fff" stroke-width="3"/>`)
      + board(862, 48, 30, 40, "#ffd400", `<path d="m868 80 9-22 9 22z" fill="#e5267d"/>`) + [270, 520, 690, 910].map(signal).join("");
  },
  park(next) {
    const greens = ["#3f8a4c", "#57a45f", "#2f7440", "#6cb26a"], top = (x) => tower(x, BASE, 20, 76, { roof: 1, wall: WALL[1], next, ...SMALL });
    const twin = (x) => tower(x, BASE, 78, 54, { wall: WALL[1], next, ...SMALL }) + top(x + 4) + top(x + 54);
    return `<g opacity=".75">${block(0, 960, 26, 56, next)}</g>${twin(196)}${twin(700)}` + range(37).map((i) => i * 26 + 6 + next() * 8).filter((x) => x < 408 || x > 580).map((x, i) => tree(x, 8 + next() * 5, greens[i % 4])).join("")
      + `<path d="M448 ${BASE}Q490 78 532 ${BASE}Z" fill="#4f9fd0" opacity=".7"/><path d="M424 ${BASE}Q490 58 556 ${BASE}H532Q490 78 448 ${BASE}Z" fill="#c9bda6"/><path d="M424 92Q490 46 556 92" fill="none" stroke="#a89c86" stroke-width="3"/>` + lamp(404, BASE, 36, "#3d424f") + lamp(566, BASE, 36, "#3d424f");
  },
  eastVillage(next) {
    const shades = ["#7d4a3c", "#596073", "#96604f", "#6a5a70"], neon = ["#ff3d81", "#22c7dd", "#ffd400", "#8a5cff", "#3ddc84"];
    return range(19).map((i) => {
      const x = i * 50.6, h = 62 + next() * 22, top = BASE - h, floors = range(Math.floor((h - 28) / 14)), colour = neon[i % 5];
      const stairs = i % 2 ? `<path d="${floors.map((k) => `M${(x + 13).toFixed(1)} ${(top + 20 + k * 14).toFixed(1)}h24m${k % 2 ? "-22 0l20" : "-2 0l-20"} 14`).join("")}" stroke="#23262f" stroke-width="1.5" fill="none"/>` : "";
      return rect(x, top, 49, h, shades[i % 4]) + rect(x - 1, top - 3, 51, 4, "#3a2f33") + floors.flatMap((k) => [6, 21, 36].map((dx) => rect(x + dx, top + 9 + k * 14, 8, 8, next() < 0.6 ? "#ffd24a" : "#2c2a33"))).join("") + stairs
        + rect(x + 3, 84, 43, 20, "#23262f") + rect(x + 6, 90, 20, 14, "#ffe9a0") + `<path d="M${(x + 2).toFixed(1)} 90l3-7h39l3 7z" fill="${colour}"/>` + (i % 3 ? "" : `<g class="blink">${rect(x + 45, 54, 7, 24, colour, 'rx="2"')}</g>`);
    }).join("") + hydrant(256) + signal(610);
  },
  airport() {
    const plane = `<g class="fly"><path d="M0 0q-6-1-10-5l-8-13h7l12 11h34q9 1 13 6-3 3-12 3H10q-7 0-10-2z" fill="#aab1c2"/><path d="M14 0 2 15h8L30 1z" fill="#7b8294"/><path d="M12-4h26" stroke="#ffd24a" stroke-width="2" stroke-dasharray="2 3"/></g>`;
    return `<path d="M60 ${BASE}Q110 52 190 74Q250 40 310 74Q390 52 440 ${BASE}Z" fill="${WALL[1]}"/><path d="M96 ${BASE}Q130 78 186 86Q250 66 314 86Q370 78 404 ${BASE}Z" fill="#ffd24a" opacity=".85"/><path d="${range(12).map((i) => `M${120 + i * 24} 72v32`).join("")}" stroke="${WALL[1]}" stroke-width="4"/>
      ${rect(556, 34, 14, 70, WALL[0])}<path d="M544 34 540 14H586L582 34Z" fill="${WALL[1]}"/>${rect(543, 18, 40, 8, "#ffd24a")}${rect(546, 9, 34, 5, WALL[0])}<circle cx="563" cy="5" r="3" fill="#e2342b" class="blink"/>
      ${range(5).map((i) => rect(640 + i * 44, 76 + (i % 2) * 6, 40, 28 - (i % 2) * 6, WALL[i % 3])).join("")}${range(20).map((i) => rect(646 + i * 11, 88, 6, 6, "#ffd24a")).join("")}${range(14).map((i) => `<circle cx="${876 + i * 6}" cy="101" r="1.4" fill="#22c7dd"/>`).join("")}<g transform="translate(690 52)">${plane}</g>`;
  },
};

/** A strip between two sections: a place in the city, one cab, and a road of checkers coloured by `hours`. */
export function strip(place, hours, max, seed) {
  const road = hours.map((v, h) => `<path fill-opacity="${(0.14 + (0.86 * v) / max).toFixed(2)}" d="${range(4).map((c) => `M${(h * 4 + c) * 10} ${BASE + (c % 2) * 10}h10v10h-10z`).join("")}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ${BASE + 20}"><style>
.cab{animation:ride 24s linear -${3 + ((seed * 5) % 19)}s infinite;transform:translateX(430px)}.turn{animation:turn .9s linear infinite;transform-box:fill-box;transform-origin:center}.blink{animation:blink 2.4s step-end infinite}.fly{animation:fly 24s linear -14s infinite}
@keyframes ride{from{transform:translateX(-90px)}to{transform:translateX(970px)}}@keyframes turn{to{transform:rotate(1turn)}}@keyframes blink{50%{opacity:.25}}@keyframes fly{from{transform:translate(-160px,22px)}to{transform:translate(290px,-60px)}}
@media(prefers-reduced-motion:reduce){.cab,.turn,.blink,.fly{animation:none}}</style>${places[place](dice(seed))}<g fill="#f5b400">${road}</g><g class="cab">${cab({ y: BASE - 25, scale: 0.17, spin: "turn" })}</g></svg>\n`;
}

/** Small scenes for the three things that break a habit, 400 by 220. */
export const scenes = {
  holiday() {
    const next = dice(5), star = "M200 42l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z", balls = [[188, 92], [210, 104], [180, 124], [218, 134], [198, 144], [168, 160], [230, 160], [204, 120]];
    return `${rect(0, 0, 400, 220, "#0d1230")}<circle cx="330" cy="44" r="18" fill="#fff4cf"/>${range(11).map((i) => tower(i * 37 - 4, 172, 36, 46 + next() * 58, { roof: [0, 4, 1][i % 3], wall: i % 2 ? "#1d2550" : "#232c5e", glow: 0.07, next })).join("")}
      <path d="M200 58 226 98H216L240 132H226L252 172H148L174 132H160L184 98H174Z" fill="#1f7a45"/><path d="${star}" fill="#ffd400"/>${balls.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${["#ff4d4d", "#ffd400", "#58c7ff"][i % 3]}"/>`).join("")}
      ${rect(0, 172, 400, 48, "#e8edf7")}<path d="M0 196h400" stroke="#c3ccdf" stroke-width="8" stroke-dasharray="26 18"/>${cab({ x: 22, y: 148, scale: 0.32, rider: false })}${range(46).map(() => `<circle cx="${(next() * 400).toFixed(0)}" cy="${(next() * 200).toFixed(0)}" r="${(1 + next() * 1.8).toFixed(1)}" fill="#fff" opacity=".85"/>`).join("")}`;
  },
  meter: (miles) => `${rect(0, 0, 400, 220, "#1c1a24")}${range(20).map((i) => rect(i * 20, i % 2 ? 10 : 0, 20, 10, "#ffd400")).join("")}
      <rect x="34" y="44" width="248" height="140" rx="14" fill="#0a0a0e" stroke="#4a4756" stroke-width="5"/><text x="54" y="77" fill="#a9a6b5" font-size="18">Miles</text><rect x="50" y="88" width="216" height="54" rx="6" fill="#250608"/><text x="256" y="129" text-anchor="end" fill="#ff4336" font-size="41" font-weight="700">${miles}</text>
      <path d="M160 46l-10 34 22 16-16 30 18 16-8 40" fill="none" stroke="#6b6879" stroke-width="3" stroke-linejoin="round"/>${[56, 94].map((x) => `<rect x="${x}" y="156" width="28" height="14" rx="4" fill="#33313d"/>`).join("")}<circle cx="256" cy="163" r="7" fill="#ff4336"/>
      <path d="M300 60h72v122l-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8z" fill="#f7f3e8"/><path d="M310 82h40M310 96h52M310 110h30M310 124h46M310 138h36" stroke="#8d8879" stroke-width="4"/>`,
  quiet() {
    const next = dice(9), house = (x, i) => `<path d="M${x} 172V122L${x + 27} 98 ${x + 54} 122V172Z" fill="${i % 2 ? "#2a3350" : "#333d5e"}"/>${rect(x + 9, 130, 12, 14, "#1a2138")}${rect(x + 33, 130, 12, 14, i === 3 ? "#ffd24a" : "#1a2138")}${rect(x + 21, 150, 12, 22, "#1a2138")}`;
    return `${rect(0, 0, 400, 220, "#101728")}<path d="M356 26a22 22 0 1 0 22 32 18 18 0 0 1-22-32z" fill="#fff4cf"/>${range(24).map(() => `<circle cx="${(next() * 400).toFixed(0)}" cy="${(next() * 80).toFixed(0)}" r="1.2" fill="#fff" opacity=".7"/>`).join("")}<g opacity=".6">${range(12).map((i) => tower(i * 13 + 6, 122, 12, 14 + next() * 44, { wall: "#39446a", light: "#ffd24a", glow: 0.7, next, cell: [4, 6] })).join("")}</g>
      ${range(7).map((i) => house(i * 60 - 6, i)).join("")}${rect(0, 172, 400, 48, "#1a1d27")}<path d="M0 198h400" stroke="#ffd400" stroke-width="4" stroke-dasharray="26 22" opacity=".8"/>
      <path d="M290 178V92" stroke="#aab1c2" stroke-width="4"/><rect x="256" y="56" width="68" height="46" rx="6" fill="#ffd400" stroke="#111" stroke-width="3"/><g text-anchor="middle" font-size="16" font-weight="800" fill="#111"><text x="290" y="76">Taxi</text><text x="290" y="93">stand</text></g>`;
  },
};
