/*
 * THE FILM KIT (23 Dec 2026): what every film for the company's YouTube channel is drawn with. render.mjs runs it beside a film's
 * script, asks for the picture at each moment (`FILM.svg(t)`) and encodes the frames. A picture is a pure function of the time, so
 * the same film always renders the same. `measure` (a text's width) is render.mjs's.
 *
 * A film is a file in scripts/ that calls film({...}): its lines (what is said, each one spoken separately so its length is known)
 * and draw(t, at), where at("b") is the moment line b starts and at("b", "breaker") the moment it says "breaker".
 */
const W = TALL ? 1080 : 1920, H = TALL ? 1920 : 1080; // TALL: lines.mjs, from the script itself
const C = {
  ink: "#111827", muted: "#5B6472", soft: "#8A93A0", line: "#D3D9E1", bg: "#F6F7F9", wall: "#EDF1F5", floor: "#DCE3EA", card: "#FFFFFF",
  blue: "#0A78C2", navy: "#123E6B", sky: "#E7F2F9", water: "#3FA3DB", waterLight: "#9BD0EE", steel: "#B9C2CC", steelDark: "#8C97A4",
  copper: "#C98A5B", copperDark: "#A86C40", gas: "#D9A52B", gasDark: "#B28415", hot: "#D9480F", ok: "#1E8E5A",
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, p) => a + (b - a) * p;
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
/** 0 before a, 1 after a + d, smooth between. */
const go = (t, a, d = 0.6) => ease(clamp((t - a) / d));
const goOut = (t, a, d = 0.5) => easeOut(clamp((t - a) / d));
/** In at a, out at b. */
const span = (t, a, b, d = 0.4) => goOut(t, a, d) * (1 - go(t, b - d, d));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const g = (attrs, body) => `<g ${attrs}>${body}</g>`;
const rect = (x, y, w, h, fill, r = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const circle = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const path = (d, stroke, w, more = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
/** The weights the fonts folder holds. */
const heavy = (w) => (w >= 750 ? 800 : w >= 650 ? 700 : w >= 550 ? 600 : w >= 450 ? 500 : 400);
const text = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.mono ? "IBM Plex Mono" : "Inter"}" font-size="${size}" font-weight="${heavy(o.weight ?? 600)}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? "start"}" letter-spacing="${o.spacing ?? (o.mono ? 0 : -size * 0.018)}" fill-opacity="${o.opacity ?? 1}">${o.raw ? s : esc(s)}</text>`;
/** Words broken into lines that fit, by measured width. */
const widthOf = (s, size, weight = 600, mono = false) => measure(s, size, heavy(weight), mono) - (mono ? 0 : size * 0.018 * s.length);
function wrap(s, size, max, weight = 600) {
  const out = []; let line = "";
  for (const w of s.split(" ")) { const n = line ? `${line} ${w}` : w; if (line && widthOf(n, size, weight) > max) { out.push(line); line = w; } else line = n; }
  if (line) out.push(line); return out;
}
const paragraph = (x, y, s, size, max, o = {}) => wrap(s, size, max, o.weight ?? 600).map((l, i) => text(x, y + i * size * (o.lead ?? 1.22), l, size, o)).join("");

const DEFS = `<defs>
<linearGradient id="tank" x1="0" x2="1"><stop offset="0" stop-color="#C9D1DA"/><stop offset=".22" stop-color="#F4F6F9"/><stop offset=".6" stop-color="#E6EBF0"/><stop offset="1" stop-color="#B4BECA"/></linearGradient>
<linearGradient id="tankCap" x1="0" x2="1"><stop offset="0" stop-color="#9AA6B3"/><stop offset=".3" stop-color="#CBD3DC"/><stop offset="1" stop-color="#8894A2"/></linearGradient>
<linearGradient id="pipeV" x1="0" x2="1"><stop offset="0" stop-color="#A86C40"/><stop offset=".35" stop-color="#E3AC82"/><stop offset="1" stop-color="#A86C40"/></linearGradient>
<linearGradient id="gasV" x1="0" x2="1"><stop offset="0" stop-color="#B28415"/><stop offset=".35" stop-color="#EBC258"/><stop offset="1" stop-color="#B28415"/></linearGradient>
<linearGradient id="steelV" x1="0" x2="1"><stop offset="0" stop-color="#8C97A4"/><stop offset=".35" stop-color="#DDE3EA"/><stop offset="1" stop-color="#8C97A4"/></linearGradient>
<linearGradient id="steelH" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8C97A4"/><stop offset=".35" stop-color="#DDE3EA"/><stop offset="1" stop-color="#8C97A4"/></linearGradient>
<linearGradient id="gasH" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#B28415"/><stop offset=".35" stop-color="#EBC258"/><stop offset="1" stop-color="#B28415"/></linearGradient>
<radialGradient id="shade"><stop offset="0" stop-color="#1B2A3B" stop-opacity=".22"/><stop offset="1" stop-color="#1B2A3B" stop-opacity="0"/></radialGradient>
<linearGradient id="wallG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3F6F9"/><stop offset="1" stop-color="#E6EBF1"/></linearGradient>
<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#0F2238" flood-opacity=".16"/></filter>
<filter id="lift2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#0F2238" flood-opacity=".14"/></filter>
</defs>`;

// ---- Parts of a utility room, in its own coordinates ----

/** A valve on an upright pipe. kind "round" or "lever"; p 0 open, 1 closed. */
function valve(x, y, kind, p, o = {}) {
  const body = rect(x - 26, y - 34, 52, 68, "url(#steelV)", 8) + rect(x - 32, y - 40, 64, 14, "url(#steelV)", 4) + rect(x - 32, y + 26, 64, 14, "url(#steelV)", 4);
  const col = o.color ?? C.hot;
  if (kind === "lever") {
    const a = mix(0, 90, p); // open: along the pipe; closed: across it
    return body + g(`transform="rotate(${a} ${x} ${y})"`, rect(x - 13, y - 118, 26, 132, col, 13) + rect(x - 7, y - 104, 14, 60, "rgba(255,255,255,.28)", 7)) + circle(x, y, 15, "#6B7683") + circle(x, y, 7, "#C6CED7");
  }
  const spokes = [0, 60, 120].map((d) => `<line x1="${x - 46}" y1="${y}" x2="${x + 46}" y2="${y}" stroke="${col}" stroke-width="11" transform="rotate(${d + p * 300} ${x} ${y})"/>`).join("");
  return body + circle(x, y, 50, "none", `stroke="${col}" stroke-width="17"`) + spokes + circle(x, y, 16, "#6B7683");
}
/** The same round valve, small, on a wall. */
const valveSmall = (x, y) => g(`transform="translate(${x} ${y}) scale(.42) translate(${-x} ${-y})"`, valve(x, y, "round", 0, { color: C.hot }));
/** A curved arrow that says which way to turn. */
function turn(x, y, r, from, to, p, col = C.blue) {
  if (p <= 0) return "";
  const end = mix(from, to, p), a = (d) => [x + r * Math.cos((d * Math.PI) / 180), y + r * Math.sin((d * Math.PI) / 180)];
  const [x1, y1] = a(from), [x2, y2] = a(end), large = Math.abs(end - from) > 180 ? 1 : 0, sweep = end > from ? 1 : 0;
  const head = end + (sweep ? 90 : -90);
  return path(`M${x1} ${y1} A${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`, col, 13) +
    `<path d="M-22 -26 L20 0 L-22 26 Z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round" transform="translate(${x2} ${y2}) rotate(${head})"/>`;
}
const drip = (x, y0, y1, t, o = {}) => {
  // One drop: swells, falls, gone. Period 1.3 s.
  const T = o.every ?? 1.3, k = ((t + (o.phase ?? 0)) % T) / T, swell = clamp(k / 0.45), fall = clamp((k - 0.45) / 0.4);
  if (fall >= 1) return "";
  const y = mix(y0, y1, fall * fall), s = (o.size ?? 1) * mix(0.25, 1, swell);
  return `<path d="M0 -17 C7 -5 11 1 11 7 A11 11 0 0 1 -11 7 C-11 1 -7 -5 0 -17 Z" fill="${C.water}" transform="translate(${x} ${y + 12 * s}) scale(${s})"/>`;
};
const puddle = (x, y, w, h, p) => p <= 0 ? "" :
  `<ellipse cx="${x}" cy="${y}" rx="${w * p}" ry="${h * p}" fill="${C.waterLight}" fill-opacity=".9"/><ellipse cx="${x - w * 0.12 * p}" cy="${y - h * 0.12 * p}" rx="${w * 0.72 * p}" ry="${h * 0.6 * p}" fill="${C.water}" fill-opacity=".45"/><ellipse cx="${x - w * 0.3 * p}" cy="${y - h * 0.3 * p}" rx="${w * 0.2 * p}" ry="${h * 0.12 * p}" fill="#fff" fill-opacity=".55"/>`;

/** The rating plate as it is on the tank, small. */
const plate = (x, y) => rect(x, y, 128, 150, "#FFFFFF", 5, `stroke="#C2CAD4" stroke-width="2"`) + rect(x + 12, y + 14, 70, 10, C.navy, 3) +
  [36, 52, 68, 84].map((d) => rect(x + 12, y + d, 104 - (d % 3) * 14, 6, "#C2CAD4", 3)).join("") + rect(x + 12, y + 102, 104, 20, C.sky, 3, `stroke="${C.blue}" stroke-width="2"`) + rect(x + 20, y + 109, 84, 6, C.blue, 3) + rect(x + 12, y + 132, 60, 6, "#C2CAD4", 3);

/**
 * A tank heater standing at x (its middle). s: { kind: "gas" | "electric", cold: 0..1 closed, coldKind, dial: 0..1 off, gasValve: 0..1 closed }.
 * Seen from the front: cold on the right, hot on the left. The floor is at y = 930.
 */
function heater(x, s) {
  const L = x - 160, top = 300, bot = 905;
  let o = `<ellipse cx="${x}" cy="928" rx="230" ry="34" fill="url(#shade)"/>`;
  // Pipes above
  o += rect(x - 92, -400, 24, top + 420, "url(#pipeV)") + rect(x + 68, -400, 24, top + 420, "url(#pipeV)");
  if (s.kind === "gas") o += rect(x - 34, -400, 68, top + 380, "url(#steelV)") + `<path d="M${x - 62} ${top} L${x - 40} ${top - 50} H${x + 40} L${x + 62} ${top} Z" fill="url(#steelV)"/>`;
  else o += rect(x - 9, 60, 18, top - 50, "url(#steelV)", 6) + rect(x - 24, top - 26, 48, 30, "#9AA6B3", 5);
  o += rect(x - 104, top - 34, 48, 22, "#7A5134", 4) + rect(x + 56, top - 34, 48, 22, "#7A5134", 4);
  // Legs and tank
  for (const d of [-120, -8, 104]) o += rect(x + d, bot - 6, 18, 30, "#7B8794", 4);
  o += rect(L, top, 320, bot - top, "url(#tank)", 34) + `<path d="M${L} ${top + 40} V${top + 32} Q${L} ${top} ${L + 34} ${top} H${L + 286} Q${L + 320} ${top} ${L + 320} ${top + 32} V${top + 40} Z" fill="url(#tankCap)"/>` + rect(L, bot - 46, 320, 12, "#AEB8C4") + `<path d="M${L} ${bot - 34} H${L + 320} V${bot - 32} Q${L + 320} ${bot} ${L + 288} ${bot} H${L + 32} Q${L} ${bot} ${L} ${bot - 32} Z" fill="url(#tankCap)"/>`;
  o += plate(x + 4, 440);
  // Relief valve and its pipe, right side
  o += rect(x + 156, 372, 30, 26, "#B08A3E", 4) + rect(x + 180, 360, 34, 50, "#C9A24B", 6) + rect(x + 188, 338, 44, 12, "#8C97A4", 4) + rect(x + 189, 404, 18, 470, "url(#pipeV)");
  if (s.kind === "gas") {
    // Gas line from the left, its shutoff, the control with the dial
    o += rect(x - 380, -400, 22, 1090, "url(#gasV)") + rect(x - 380, 690, 300, 22, "url(#gasH)", 10);
    o += valve(x - 369, 470, "lever", s.gasValve ?? 0, { color: "#D9480F" });
    o += rect(x - 112, 650, 132, 104, "#39434F", 10) + rect(x - 112, 650, 132, 12, "#566270", 6);
    const a = mix(-60, 60, s.dial ?? 0);
    o += circle(x - 46, 704, 39, "#1F2731", `stroke="#6B7683" stroke-width="3"`) + g(`transform="rotate(${a} ${x - 46} 704)"`, rect(x - 52, 666, 12, 40, C.hot, 5)) + circle(x - 46, 704, 13, "#39434F");
    o += text(x - 96, 676, "ON", 15, { fill: "#C9D1DA", weight: 700 }) + text(x - 6, 676, "OFF", 15, { fill: "#fff", weight: 800, anchor: "middle" });
    o += rect(x - 84, 792, 168, 62, "#C2CAD4", 8, `stroke="#A3AEBB" stroke-width="2"`) + [0, 1, 2, 3].map((i) => rect(x - 66 + i * 36, 812, 24, 6, "#8C97A4", 3) + rect(x - 66 + i * 36, 828, 24, 6, "#8C97A4", 3)).join("");
  } else {
    for (const y of [540 - 190, 690]) o += rect(x - 122, y, 96, 128, "#CDD5DE", 8, `stroke="#A3AEBB" stroke-width="2"`) + circle(x - 74, y + 16, 5, "#8C97A4") + circle(x - 74, y + 112, 5, "#8C97A4");
  }
  // Drain valve, low on the front
  o += rect(x + 84, 824, 46, 20, "#B08A3E", 5) + rect(x + 122, 816, 20, 36, "#C9A24B", 5) + rect(x + 96, 796, 22, 22, "#8C97A4", 5) + rect(x + 126, 850, 14, 18, "#C9A24B", 3);
  // The cold valve is drawn last: it is what the hand reaches for
  o += valve(x + 80, 170, s.coldKind ?? "round", s.cold ?? 0, { color: C.blue });
  return o;
}

/** A breaker panel, open. p: the water heater's double breaker, 0 on, 1 off. */
function breakerPanel(x, y, p) {
  let o = rect(x + 6, y + 10, 330, 470, "rgba(15,34,56,.10)", 16) + rect(x, y, 330, 470, "#A9B4C0", 14) + rect(x + 16, y + 16, 298, 438, "#DDE3EA", 8);
  o += rect(x + 100, y + 34, 130, 40, "#2B3440", 6) + rect(x + 160, y + 40, 60, 28, "#4B5765", 4);
  for (let r = 0; r < 8; r++) for (const side of [0, 1]) {
    const bx = x + 60 + side * 112, by = y + 94 + r * 42;
    if (side === 0 && (r === 3 || r === 4)) continue;
    o += rect(bx, by, 98, 34, "#2B3440", 5) + rect(bx + (side ? 8 : 48), by + 7, 42, 20, "#5C6977", 4);
  }
  const by = y + 94 + 3 * 42;
  o += rect(x + 60, by, 98, 76, "#1F2731", 6, `stroke="${C.blue}" stroke-width="4"`);
  const kx = mix(x + 108, x + 68, p);
  o += rect(kx, by + 12, 42, 52, p > 0.5 ? C.hot : "#8E9AA8", 6) + text(kx + 21, by + 45, p > 0.5 ? "OFF" : "ON", 17, { fill: "#fff", weight: 800, anchor: "middle", spacing: 0 });
  o += rect(x + 22, by + 20, 32, 6, C.steelDark, 3) + rect(x + 22, by + 34, 26, 6, C.steelDark, 3);
  return o;
}

// ---- What is laid over the picture ----

/** The camera: a view over a world, `cam(cx, cy, zoom)`, drawn as one group. */
const world = (cx, cy, z, body) => g(`transform="translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})"`, body);
/**
 * Whether something at x, `half` wide each side, is in view; what is not is left out of the drawing. resvg stops on a filter or an
 * `opacity` that lies wholly outside the picture, so things in the world fade with fill-opacity and stroke-opacity and cast no
 * filtered shadow; only what is laid over the picture uses those.
 */
const seen = (cx, z, x, half) => Math.abs(x - cx) < W / 2 / z + half;
/** A camera path: [[time, cx, cy, zoom], ...]; it arrives at each stop over `d` seconds starting at its time. */
function camera(t, stops, d = 1.1) {
  let c = stops[0].slice(1);
  for (let i = 1; i < stops.length; i++) { const p = go(t, stops[i][0], stops[i][4] ?? d); c = c.map((v, k) => (k === 2 ? Math.exp(mix(Math.log(v), Math.log(stops[i][3]), p)) : mix(v, stops[i][k + 1], p))); }
  return c;
}
/** A numbered step, bottom left. */
function step(p, n, head, sub, o = {}) {
  if (p <= 0) return "";
  const size = o.size ?? 62, max = 1010, lines = wrap(head, size, max, 750), subs = sub ? wrap(sub, 34, max, 500) : [];
  const w = Math.max(...lines.map((l) => widthOf(l, size, 750)), ...subs.map((l) => widthOf(l, 34, 500))) + (n ? 176 : 96), h = 74 + lines.length * size * 1.14 + subs.length * 45 - (subs.length ? 0 : 12);
  const y = H - 92 - h + (1 - p) * 40, x = 80;
  return g(`opacity="${p}"`, rect(x, y, w, h, C.card, 26, `filter="url(#lift)"`) +
    (n ? circle(x + 72, y + 37 + size * 0.5, 36, C.blue) + text(x + 72, y + 37 + size * 0.5 + 15, n, 42, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    lines.map((l, i) => text(x + (n ? 130 : 48), y + 40 + size * 0.86 + i * size * 1.14, l, size, { weight: 750 })).join("") +
    subs.map((l, i) => text(x + (n ? 130 : 48), y + 40 + lines.length * size * 1.14 + 36 + i * 45, l, 34, { weight: 500, fill: C.muted })).join(""));
}
/** A label with a line to a point, in screen units inside a world group: give the zoom so it stays readable. */
function label(p, x, y, tx, ty, s, z, o = {}) {
  if (p <= 0) return "";
  const size = (o.size ?? 34) / z, w = widthOf(s, size, 700) + 44 / z, h = size * 1.9, right = tx > x;
  const col = o.color ?? C.navy;
  const see = `fill-opacity="${p}" stroke-opacity="${p}"`;
  return path(`M${x} ${y} L${mix(x, tx, p)} ${mix(y, ty, p)}`, col, 5 / z, see) + circle(x, y, 11 / z, col, `stroke="#fff" stroke-width="${4 / z}" ${see}`) +
    rect(right ? tx : tx - w, ty - h / 2, w, h, col, h / 2, see) + text(right ? tx + w / 2 : tx - w / 2, ty + size * 0.36, s, size, { fill: "#fff", weight: 700, anchor: "middle", opacity: p });
}
const ring = (x, y, r, t, z, col = C.blue) => { const k = (t % 1.4) / 1.4; return circle(x, y, r + 18 * k / z, "none", `stroke="${col}" stroke-width="${7 / z}" stroke-opacity="${1 - k}"`) + circle(x, y, r, "none", `stroke="${col}" stroke-width="${6 / z}"`); };

const MARK = (x, y, s) => g(`transform="translate(${x} ${y}) scale(${s / 64})"`, `<rect width="64" height="64" rx="14" fill="#E7F2F9"/><circle cx="32" cy="32" r="20.5" stroke="#0A78C2" stroke-width="5" fill="none"/><path fill="#0A78C2" d="M13.81 37.5H50.19A19 19 0 0 1 13.81 37.5Z"/><path d="M32 19V32H42" stroke="#0A78C2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);
/** The address of the film's page, bottom right on wide films and above YouTube Shorts' bottom strip on upright ones. */
function address(slug, p = 1) {
  if (p <= 0) return "";
  const s = `waterdamagerepair.now/${slug}`;
  if (TALL) {
    const w = widthOf(s, 38, 650) + 124;
    return g(`opacity="${p}"`, rect(W / 2 - w / 2, 1440, w, 78, C.card, 39, `filter="url(#lift2)"`) + MARK(W / 2 - w / 2 + 14, 1453, 52) + text(W / 2 - w / 2 + 84, 1493, s, 38, { weight: 650 }));
  }
  const w = widthOf(s, 30, 650) + 104;
  return g(`opacity="${p}"`, rect(W - w - 80, H - 156, w, 64, C.card, 32, `filter="url(#lift2)"`) + MARK(W - w - 68, H - 146, 44) + text(W - w - 10, H - 114, s, 30, { weight: 650 }));
}
/** The closing picture: what the page does, and its address in letters big enough to copy from across a room. */
function closing(t, a, slug, head, sub, note) {
  const p = go(t, a, 0.7); if (p <= 0) return "";
  const hs = wrap(head, 84, 1500, 780), ss = wrap(sub, 42, 1380, 500), y0 = 300 - (hs.length - 1) * 46;
  const addr = `waterdamagerepair.now/${slug}`, aw = widthOf(addr, 76, 750) + 130, y1 = y0 + hs.length * 96 + ss.length * 58 + 76;
  return g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 44, y0 - 196, 88) +
    hs.map((l, i) => text(W / 2, y0 + i * 96, l, 84, { weight: 780, anchor: "middle" })).join("") +
    ss.map((l, i) => text(W / 2, y0 + hs.length * 96 - 14 + i * 58, l, 42, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
    g(`transform="translate(${W / 2} ${y1 + 66}) scale(${mix(0.94, 1, goOut(t, a + 0.35, 0.6))})"`, rect(-aw / 2, -66, aw, 132, C.blue, 66, `filter="url(#lift)"`) + text(0, 27, addr, 76, { fill: "#fff", weight: 750, anchor: "middle" })) +
    (note ? wrap(note, 28, 1500, 500).map((l, i) => text(W / 2, y1 + 206 + i * 40, l, 28, { weight: 500, fill: C.muted, anchor: "middle" })).join("") : ""));
}

// ---- Letters and digits ----

/** A serial number in big cells. parts: [{ s, hot: 0..1, color }] in order. Returns { svg, cells } with each part's middle x. */
function serial(cx, y, parts, size = 150) {
  const cw = size * 0.68, gap = size * 0.05, n = parts.reduce((k, q) => k + q.s.length, 0), w = n * (cw + gap) - gap;
  let x = cx - w / 2, svg = ""; const mid = [];
  for (const q of parts) {
    const x0 = x;
    for (const ch of q.s) {
      const h = q.hot ?? 0, c = q.color ?? C.blue;
      svg += rect(x, y - size * 0.62, cw, size * 1.24, "#fff", size * 0.1, `stroke="${C.line}" stroke-width="3"`) + (h > 0 ? rect(x, y - size * 0.62, cw, size * 1.24, c, size * 0.1, `opacity="${h}"`) : "");
      const dim = q.dim ?? 0;
      svg += text(x + cw / 2, y + size * 0.3, ch, size * 0.86, { mono: true, weight: 700, anchor: "middle", fill: C.ink, opacity: (1 - h) * (1 - 0.68 * dim) }) + (h > 0 ? text(x + cw / 2, y + size * 0.3, ch, size * 0.86, { mono: true, weight: 700, anchor: "middle", fill: "#fff", opacity: h }) : "");
      x += cw + gap;
    }
    mid.push({ x: (x0 + x - gap) / 2, left: x0, right: x - gap });
  }
  return { svg, mid, width: w };
}
/** Under a part of the serial: a bracket and what it means. */
function meaning(p, m, y, head, sub, color = C.blue) {
  if (p <= 0) return "";
  const mid = m.x;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * 24})"`, path(`M${m.left + 6} ${y} V${y + 22} H${m.right - 6} V${y}`, color, 7) + path(`M${(m.left + m.right) / 2} ${y + 22} L${mid} ${y + 54}`, color, 7) +
    text(mid, y + 128, head, 72, { weight: 780, anchor: "middle", fill: color }) + (sub ? text(mid, y + 178, sub, 34, { weight: 500, anchor: "middle", fill: C.muted }) : ""));
}

/** The rating label as it is on a tank, big: grey lines for what does not matter here, and the serial number's row. */
function bigLabel(p, brand, number, lit) {
  if (p <= 0) return "";
  const x = 380, y = 170, w = 1160, h = 640;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * 50})"`, rect(x, y, w, h, C.card, 22, `filter="url(#lift)"`) + rect(x + 26, y + 26, w - 52, h - 52, "none", 12, `stroke="${C.line}" stroke-width="4"`) +
    text(x + 70, y + 128, brand, 66, { weight: 800, fill: C.navy }) + [0, 1, 2].map((i) => rect(x + 760, y + 84 + i * 26, 320 - i * 60, 12, C.line, 6)).join("") +
    rect(x + 70, y + 170, w - 140, 4, C.line) + [["MODEL NUMBER", 330], ["CAPACITY", 210]].map(([k, l], i) => text(x + 70 + i * 520, y + 236, k, 26, { weight: 600, fill: C.muted, spacing: 1 }) + rect(x + 70 + i * 520, y + 258, l, 18, C.line, 9)).join("") +
    (lit > 0 ? rect(x + 50, y + 318, w - 100, 160, C.sky, 16, `stroke="${C.blue}" stroke-width="5" fill-opacity="${lit}" stroke-opacity="${lit}"`) : "") +
    text(x + 80, y + 370, "SERIAL NUMBER", 26, { weight: 700, fill: lit > 0.5 ? C.blue : C.muted, spacing: 1 }) + text(x + 80, y + 446, number, 74, { mono: true, weight: 700 }) +
    [0, 1].map((i) => rect(x + 70, y + 530 + i * 28, 900 - i * 260, 12, C.line, 6)).join(""));
}
/** A phone showing one of the site's own pages (a picture in images/). `up` scrolls it, 0 to 1. */
function phone(p, x, y, h, file, up = 0, from = 0) {
  if (p <= 0) return "";
  const w = h * 0.485, r = w * 0.13, iw = w - 28, ih = iw * 2.15, room = Math.max(0, ih - (h - 28));
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * 60})"`, rect(x, y, w, h, "#111827", r, `filter="url(#lift)"`) + `<clipPath id="screen"><rect x="${x + 14}" y="${y + 14}" width="${iw}" height="${h - 28}" rx="${r - 12}"/></clipPath>` +
    g(`clip-path="url(#screen)"`, `<image href="${image(file)}" x="${x + 14}" y="${y + 14 - from * ih - up * room}" width="${iw}" height="${ih}"/>`));
}
/** A tank's life, year by year: 6 to 12 is when tanks usually wear out. `age` years are filled as p goes to 1. */
function life(p, y, age, words) {
  if (p <= 0) return "";
  const n = 16, cw = 88, gap = 10, x0 = (W - n * (cw + gap) + gap) / 2; let o = "";
  for (let i = 0; i < n; i++) {
    const on = clamp(p * 1.4 * n - i * 1.0), zone = i >= 6 && i < 12, x = x0 + i * (cw + gap);
    o += rect(x, y, cw, 70, zone ? "#F9D9C8" : "#E1E6EC", 16) + (i < age ? rect(x, y, cw, 70, i >= 12 ? C.hot : C.blue, 16, `fill-opacity="${on}"`) : "") + text(x + cw / 2, y + 116, i + 1, 28, { weight: 600, fill: C.muted, anchor: "middle" });
  }
  const zx = x0 + 6 * (cw + gap), zw = 6 * (cw + gap) - gap, q = go(p, 0.35, 0.4);
  return o + g(`opacity="${q}"`, path(`M${zx + 6} ${y - 24} V${y - 44} H${zx + zw - 6} V${y - 24}`, C.hot, 7) + text(zx + zw / 2, y - 72, "Years 6 to 12: when tanks usually wear out", 40, { weight: 750, fill: C.hot, anchor: "middle" })) + (words ? text(W / 2, y + 200, words, 40, { weight: 600, anchor: "middle", opacity: go(p, 0.6, 0.4) }) : "");
}
/** A soft page behind letters and digits. */
const sheet = (p) => (p <= 0 ? "" : `<rect width="${W}" height="${H}" fill="${C.bg}" fill-opacity="${p}"/>`);
const title = (p, s, y = 190, size = 74) => (p <= 0 ? "" : wrap(s, size, 1560, 800).map((l, i) => text(W / 2, y + i * size * 1.16 + (1 - p) * 26, l, size, { weight: 800, anchor: "middle", opacity: p })).join(""));
/** The room with one electric heater, for the films about its label. */
const roomWith = (x, t, leak) => rect(-900, -600, 4200, 1530, "url(#wallG)") + rect(-900, 930, 4200, 700, C.floor) + rect(-900, 918, 4200, 14, "#CBD4DD") + (leak ? puddle(x + 10, 960, 300, 38, 1) : "") + heater(x, { kind: "gas", cold: 0, coldKind: "round" });

/** In at a, out at b. */
const during = (t, a, b) => go(t, a, 0.5) * (1 - go(t, b, 0.4));
/** One serial number taken apart: its title, its cells and what each part means. notes: [{ i: which part, p, head, sub, color, dx }]. */
function reading(p, head, parts, notes, o = {}) {
  if (p <= 0) return "";
  const S = serial(W / 2, 480, parts, o.size ?? 138), y = o.strike ? S.mid[0] : null;
  return g(`opacity="${p}"`, title(1, head, 220) + S.svg + (y && o.strike < 1.01 ? path(`M${y.left} 482 H${mix(y.left, y.right, o.strike)}`, C.hot, 10) : "") +
    notes.map((n) => meaning(n.p, { ...S.mid[n.i], x: (S.mid[n.i].left + S.mid[n.i].right) / 2 + (n.dx ?? 0) }, 590, n.head, n.sub, n.color)).join(""));
}
/** Letters and what each stands for, in rows. rows: [[letter, line, second line?], ...][]; lit: the letter that is lit up. */
function letters(p, head, rows, lit, note) {
  if (p <= 0) return "";
  const n = Math.max(...rows.map((r) => r.length)), cw = Math.min(170, 1680 / n - 14), ch = rows[0][0][2] ? 226 : 186, y0 = rows.length > 1 ? 330 : 400;
  return g(`opacity="${p}"`, title(1, head, 220) + rows.map((r, j) => r.map(([l, a, b], i) => {
    const x = W / 2 - (r.length * (cw + 14) - 14) / 2 + i * (cw + 14), y = y0 + j * (ch + 22), on = l === lit, q = goOut(p, 0.2 + i * 0.03, 0.4);
    return rect(x, y, cw, ch, on ? C.blue : C.card, 20, `stroke="${on ? C.blue : C.line}" stroke-width="3" fill-opacity="${q}" stroke-opacity="${q}"`) + text(x + cw / 2, y + 96, l, 78, { mono: true, weight: 700, anchor: "middle", fill: on ? "#fff" : C.ink, opacity: q }) +
      text(x + cw / 2, y + 148, a, b ? 36 : 40, { weight: 700, anchor: "middle", fill: on ? "#fff" : C.blue, opacity: q }) + (b ? text(x + cw / 2, y + 192, b, 36, { weight: 700, anchor: "middle", fill: on ? "#fff" : C.muted, opacity: q }) : "");
  }).join("")).join("") + (note ? text(W / 2, y0 + rows.length * (ch + 22) + 52, note, 40, { weight: 600, anchor: "middle", fill: C.muted }) : ""));
}
/** The start of an age film: the heater, then its label with the serial number lit. `lines` are its hook, its label line and what follows. */
function findLabel(t, at, o) {
  const X = 960, [cx, cy, z] = camera(t, [[0, X - 420, 620, 1.08], [at("label", "", -0.2), X + 68, 515, 3.4, 1.8]]);
  const lab = go(t, at("label", "side", 0.1), 0.6), big = lab * (1 - go(t, at(o.next) - 0.35, 0.4));
  return (lab < 1 ? world(cx, cy, z, roomWith(X, t)) : "") + sheet(lab) + bigLabel(big, o.brand, o.number, go(t, at("label", "serial", -0.1), 0.5)) + step(span(t, 0.25, at("label") + 0.2, 0.45), null, o.head, o.sub);
}
/** How long a tank lasts, for the lines "life" and "page". */
const lifeScene = (t, at) => { const l = during(t, at("life") - 0.1, at("page") - 0.35); return l <= 0 ? "" : g(`opacity="${l}"`, title(1, "How long a tank lasts", 210) + life(clamp((t - at("life", "usually")) / 2.6), 480, 12, null) + title(goOut(t, at("life", "three out")), "3 out of 4 fail before they are 12", 800, 64)); };
/** The page that does it for you: its picture on a phone with its address, then the closing picture. */
function pageScene(t, at, o) {
  const p = go(t, at("page") - 0.2, 0.5), from = o.from ?? "you get", end = at("page", from, o.after ?? 3.2);
  return (p > 0 && t < end + 0.8 ? phone(p, 1180, 80, 920, o.file, go(t, at("page", from, -0.2), 1.6)) + g(`opacity="${p}"`, wrap(o.lead, 80, 900, 800).map((q, i) => text(130, 360 + i * 94, q, 80, { weight: 800 })).join("") + (() => { const a = `waterdamagerepair.now/${o.slug}`, w = widthOf(a, 46, 750) + 110; return rect(130, 600, w, 116, C.blue, 58) + text(130 + w / 2, 676, a, 46, { fill: "#fff", weight: 750, anchor: "middle" }); })() + text(130, 790, o.small, 30, { weight: 500, fill: C.muted })) : "") +
    closing(t, end, o.slug, o.head, o.sub, o.note);
}

// ---- A house cut open, from the street to the attic ----

/**
 * The front of the house is its left wall at x = 600; the street is further left. s: { t, live: is water in the pipes 0..1, main: 0..1 closed,
 * street: 0..1 (the pipe before the main valve; stays live), meter: 0..1 closed, taps: 0..1 (both open), burst: 0..1, lit: the buried pipe lit up }.
 */
function house(s) {
  const soil = "#D8C9B2", wall = "#FFFFFF", slab = "#8C97A4", t = s.t, moves = s.still ? s.still : t, live = s.live ?? 1, street = s.street ?? 1;
  const pipe = (d, on, w = 20) => path(d, "#AEB8C4", w + 6) + path(d, "#D5DBE2", w) + (on > 0 ? path(d, C.water, w, `stroke-opacity="${on}"`) + path(d, "#FFFFFF", 5, `stroke-dasharray="3 47" stroke-dashoffset="${-moves * 90}" stroke-opacity="${0.75 * on}"`) : "");
  const tap = (x, y, open) => rect(x - 130, y, 260, 142, "#C8D2DD", 8) + rect(x - 142, y - 14, 284, 18, "#8FA0B2", 6) + rect(x - 126, y + 14, 120, 114, "#DCE4EC", 6) + rect(x + 6, y + 14, 120, 114, "#DCE4EC", 6) + path(`M${x - 30} ${y - 16} V${y - 74} Q${x - 30} ${y - 100} ${x} ${y - 100} Q${x + 26} ${y - 100} ${x + 26} ${y - 76}`, "#7B8794", 15) + (open > 0 ? path(`M${x + 26} ${y - 66} V${y - 18}`, C.water, 10 * open + 1, `stroke-opacity="${open}"`) : "");
  let o = rect(-2400, -1200, 6400, 2140, "url(#wallG)") + rect(-2400, 930, 6400, 1500, soil) + rect(-2400, 930, 3000, 24, "#8DB27A") + rect(2190, 930, 1900, 24, "#8DB27A") + rect(-2400, 918, 1520, 40, "#6B7683", 4) + [0, 1, 2, 3, 4, 5].map((i) => rect(-2300 + i * 260, 934, 120, 7, "#E8ECF1")).join("");
  // Garage, house, basement, roof
  o += rect(1700, 540, 490, 396, wall, 0, `stroke="${slab}" stroke-width="14"`) + `<path d="M1690 540 L2216 540 L2130 440 L1700 440 Z" fill="#53687F"/>` + [0, 1, 2, 3].map((i) => rect(2080, 610 + i * 76, 92, 68, "#DCE4EC", 4, `stroke="#B9C2CC" stroke-width="3"`)).join("");
  o += rect(600, 200, 1100, 736, wall) + rect(600, 936, 1100, 410, "#E6EBF1") + `<path d="M520 214 L1150 -110 L1780 214 Z" fill="#41546A"/>` + rect(592, 200, 18, 1156, slab) + rect(1690, 200, 18, 1156, slab) + rect(600, 556, 1100, 16, slab) + rect(600, 922, 1100, 18, slab) + rect(592, 1340, 1116, 20, slab);
  for (const [x, y] of [[960, 290], [1480, 290], [960, 650]]) o += rect(x, y, 130, 150, "#DCEBF6", 6, `stroke="#B9C2CC" stroke-width="8"`) + rect(x + 61, y, 8, 150, "#B9C2CC") + rect(x, y + 71, 130, 8, "#B9C2CC");
  // The meter box by the street, cut open
  o += rect(-250, 940, 300, 250, "#5E6C7B", 10) + rect(-236, 950, 272, 230, "#EEF1F5", 6) + rect(-262, 924, 324, 20, "#39434F", 8);
  // The pipe from the street, through the meter, to the main valve
  o += pipe("M-2400 1110 H-20", street) + pipe("M-20 1110 H160 V1200 H740 V1080", street * (1 - (s.meter ?? 0)));
  if (s.lit) o += path("M160 1200 H600", C.hot, 34, `stroke-opacity="${0.28 * s.lit}"`) + path("M160 1200 H600", C.hot, 8, `stroke-opacity="${s.lit}" stroke-dasharray="22 20"`);
  o += circle(-100, 1100, 52, "#C9A24B", `stroke="#8C6E2C" stroke-width="6"`) + circle(-100, 1100, 36, "#fff") + path(`M-100 1100 L${-100 + 24 * Math.cos(moves * 1.6)} ${1100 + 24 * Math.sin(moves * 1.6)}`, C.hot, 5);
  for (const [x, c, q] of [[-206, "#8C97A4", 0], [2, C.blue, s.meter ?? 0]]) o += rect(x - 22, 1092, 44, 36, "url(#steelH)", 6) + g(`transform="rotate(${90 * q} ${x} 1086)"`, rect(x - 26, 1078, 52, 14, c, 7));
  // Up through the house, and to each tap and the heater
  o += pipe("M740 1080 V990 H820 V470 H1250 V424", live) + pipe("M820 850 H1250 V790", live) + pipe("M820 990 H1535 V1090", live) + pipe("M1250 990 V1208", live) + pipe("M740 990 H610", live, 14);
  o += path("M592 880 H560", "#7B8794", 14) + path("M610 990 V880 H592", "#AEB8C4", 14) + rect(536, 868, 34, 24, "#C9A24B", 5) + rect(544, 888, 14, 20, "#C9A24B", 3) + circle(560, 862, 12, C.blue);
  o += tap(1250, 780, (s.taps ?? 0) * (s.water ?? 1)) + tap(1250, 414, (s.taps ?? 0) * (s.water ?? 1)) + tap(1250, 1198, (s.taps ?? 0) * (s.water ?? 1));
  o += rect(1470, 1100, 130, 236, "url(#tank)", 18) + `<path d="M1470 1124 V1118 Q1470 1100 1488 1100 H1582 Q1600 1100 1600 1118 V1124 Z" fill="url(#tankCap)"/>` + rect(1470, 1312, 130, 24, "url(#tankCap)", 8) + rect(1500, 1160, 70, 60, "#fff", 4, `stroke="#C2CAD4" stroke-width="2"`) + rect(1510, 1172, 40, 7, C.navy, 3) + rect(1510, 1188, 50, 5, "#C2CAD4", 2) + rect(1510, 1200, 50, 5, "#C2CAD4", 2);
  o += valve(740, 1080, s.kind ?? "round", s.main ?? 0, { color: C.hot });
  // A pipe that has burst in the kitchen ceiling
  if (s.burst > 0) o += path("M812 640 l16 14 M826 634 l-12 26", C.hot, 7) + [0, 0.22, 0.44, 0.66].map((ph, i) => drip(834 + i * 17, 650, 900, t, { phase: ph, every: 0.88, size: 1.15 })).join("") + puddle(890, 910, 210, 20, s.burst);
  return o;
}

// ---- The drying machines and the wet room they stand in (the films kit and fans) ----

/** A carpet fan from the side, its nozzle to the left (dir 1) or right (-1), standing on y. */
function fan(x, y, t, p, dir = 1) {
  if (p <= 0) return "";
  const spin = [0, 45, 90, 135].map((d) => `<line x1="-38" y1="0" x2="38" y2="0" stroke="#C9D1DA" stroke-width="6" transform="rotate(${d + t * 420})"/>`).join("");
  const air = [0, 1, 2].map((i) => path(`M-150 ${34 + i * 20} H-${250 - i * 18}`, C.water, 6, `stroke-dasharray="26 22" stroke-dashoffset="${t * 160 + i * 14}" stroke-opacity=".75"`)).join("");
  return g(`opacity="${p}" transform="translate(${x} ${y - 88 - (1 - p) * 50}) scale(${dir} 1)"`, `<ellipse cx="-20" cy="90" rx="130" ry="14" fill="url(#shade)"/>` + (p > 0.95 ? air : "") +
    `<path d="M-142 24 H-60 L-30 -60 A78 78 0 1 1 20 86 H-142 Q-150 86 -150 78 V32 Q-150 24 -142 24 Z" fill="${C.navy}"/>` + rect(-150, 24, 16, 62, "#0C2C4E", 5) +
    circle(18, 6, 56, "#0C2C4E") + g(`transform="translate(18 6)"`, spin) + circle(18, 6, 56, "none", `stroke="#6B7683" stroke-width="7"`) + circle(18, 6, 13, "#8C97A4") + path("M-12 -70 Q18 -112 52 -66", "#39434F", 13));
}
/** The dehumidifier, from the front, its hose running off. */
function dryer(x, y, t, p) {
  if (p <= 0) return "";
  return g(`opacity="${p}" transform="translate(${x} ${y - (1 - p) * 50})"`, `<ellipse cx="0" cy="2" rx="170" ry="20" fill="url(#shade)"/>` + path("M104 -46 Q190 -40 210 -6 T330 4", C.steelDark, 12) + path("M104 -46 Q190 -40 210 -6 T330 4", C.water, 5, `stroke-dasharray="10 26" stroke-dashoffset="${-t * 70}"`) +
    path("M-92 -300 V-372 H92 V-300", "#39434F", 15) + rect(-116, -312, 232, 296, C.blue, 24) + rect(-116, -312, 232, 74, "#0862A0", 24) + rect(-74, -294, 148, 40, "#0F2238", 8) + text(0, -264, "DRYING", 25, { mono: true, weight: 700, anchor: "middle", fill: C.waterLight }) +
    Array.from({ length: 7 }, (_, i) => rect(-84, -212 + i * 23, 168, 10, "#0862A0", 5)).join("") + circle(-78, -14, 26, "#2B3440") + circle(78, -14, 26, "#2B3440") + circle(-78, -14, 10, C.steel) + circle(78, -14, 10, C.steel));
}
/** The air scrubber: air in at the round filter, clean air out on top. */
function scrubber(x, y, t, p) {
  if (p <= 0) return "";
  const dust = p > 0.95 ? [0, 1, 2, 3, 4].map((i) => { const k = (t * 0.45 + i * 0.2) % 1; return circle(mix(-250, -92, k), -96 + Math.sin(i * 2.4) * 74 * (1 - k), 7, C.steelDark, `fill-opacity="${0.8 * Math.min(1, k * 5) * (1 - k * 0.5)}"`); }).join("") : "";
  return g(`opacity="${p}" transform="translate(${x} ${y - (1 - p) * 50})"`, `<ellipse cx="0" cy="2" rx="160" ry="18" fill="url(#shade)"/>` + rect(-120, -206, 240, 196, "#5B6472", 20) + rect(-120, -206, 240, 40, "#39434F", 20) + circle(-26, -92, 66, "#2B3440") + circle(-26, -92, 54, C.card) +
    Array.from({ length: 5 }, (_, i) => rect(-68, -130 + i * 17, 84, 7, C.line, 3)).join("") + rect(60, -140, 40, 12, C.ok, 6) + rect(60, -116, 40, 12, C.steel, 6) + rect(-96, -14, 44, 16, "#2B3440", 5) + rect(52, -14, 44, 16, "#2B3440", 5) + dust);
}
/** The wet room, cut open: `dry` 0..1 pulls the water back. */
const wetRoom = (dry) => rect(-400, -300, 2800, 920, "url(#wallG)") + rect(-400, 596, 2800, 34, "#FFFFFF", 0, `stroke="${C.line}" stroke-width="3"`) + rect(-400, 630, 2800, 900, "#D9CDBB") +
  rect(160, 130, 300, 330, "#DCEBF6", 8, `stroke="#FFFFFF" stroke-width="18"`) + rect(301, 130, 18, 330, "#FFFFFF") + rect(150, 452, 320, 22, "#FFFFFF", 4) +
  `<path d="M-400 596 V${560 + 30 * dry} Q200 ${520 + 70 * dry} 700 ${552 + 40 * dry} T1500 ${540 + 50 * dry} T2400 ${560 + 30 * dry} V596 Z" fill="${C.waterLight}" fill-opacity="${0.55 * (1 - dry)}"/>` +
  `<ellipse cx="960" cy="800" rx="${1160 - 500 * dry}" ry="${150 - 60 * dry}" fill="${C.water}" fill-opacity="${0.42 * (1 - 0.6 * dry)}"/><ellipse cx="820" cy="770" rx="${700 - 300 * dry}" ry="${70 - 30 * dry}" fill="${C.waterLight}" fill-opacity="${0.6 * (1 - 0.7 * dry)}"/>`;

// ---- The film ----

const FILM = { spec: null, times: {}, total: 0, size: [W, H] };
function film(spec) { FILM.spec = spec; }
/** render.mjs hands over each line's start and length once they are spoken. */
FILM.load = (times, total) => { FILM.times = times; FILM.total = total; };
const at = (id, word, more = 0) => {
  const l = FILM.times[id]; if (!l) throw new Error(`no line ${id}`);
  if (!word) return l.start + more;
  const s = l.text.toLowerCase(), i = s.indexOf(word.toLowerCase()); if (i < 0) throw new Error(`line ${id} does not say ${word}`);
  return l.start + (l.dur * i) / s.length + more;
};
FILM.svg = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${rect(0, 0, W, H, C.bg)}${FILM.spec.draw(t, at)}</svg>`;
