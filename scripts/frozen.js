/* A frozen pipe, for a phone held upright: how to thaw it without a flood. The steps are the American Red Cross's (its page on frozen
 * pipes, read 26 Dec 2026) and the site's own first-hour list (situations.ts, frozen-pipes). The top and bottom of the picture stay
 * clear of anything that matters: YouTube lays the title and its buttons over them. */
const PIPE = "M-700 1620 H330 V1120 H640 V900";
/** The sink by an outside wall, cut open. s: { t, ice 0..1 how much is still frozen, flow 0..1, drip, split 0..1, main 0..1 closed }. */
function sink(s) {
  const t = s.t, len = 350, left = len * s.ice;
  const snow = (x0, x1, y0, y1, n) => Array.from({ length: n }, (_, i) => { const k = (t * (0.09 + (i % 5) * 0.018) + i * 0.618) % 1; return circle(mix(x0, x1, (i * 0.381) % 1) + Math.sin(t * 1.3 + i) * 9, mix(y0, y1, k), 4 + (i % 3) * 2, "#FFFFFF"); }).join("");
  let o = rect(-900, -900, 1100, 2300, "#BFDDF0") + rect(200, -900, 1700, 2300, "url(#wallG)") + rect(-900, 1330, 1100, 900, "#CFC2AC") + `<path d="M-900 1330 Q-400 1286 0 1306 T200 1312 V1372 H-900 Z" fill="#FFFFFF"/>`;
  o += rect(250, 1360, 1700, 420, "#E1E7ED") + rect(200, -900, 50, 2680, "#8C97A4") + rect(250, 1330, 1700, 30, "#8C97A4") + rect(200, 1760, 1750, 40, "#8C97A4") + rect(-900, 1800, 2900, 500, "#CFC2AC");
  o += snow(-560, 180, 240, 1310, 26);
  o += rect(290, 470, 250, 300, "#BFDDF0", 6, `stroke="#FFFFFF" stroke-width="18"`) + snow(312, 518, 490, 756, 9) + rect(408, 470, 14, 300, "#FFFFFF") + rect(276, 764, 278, 20, "#FFFFFF", 4);
  // The cabinet, its doors open, and the counter
  o += rect(286, 929, 700, 401, "#D3DBE4") + rect(302, 929, 668, 385, "#EEF2F6") + rect(970, 929, 16, 401, "#B9C2CC") + rect(262, 903, 748, 28, "#53687F", 8);
  // The pipe: steel, then what is in it
  o += path(PIPE, "#A86C40", 40) + path(PIPE, "#D79C70", 32) + path(PIPE, "#F0C9A8", 7, `stroke-opacity=".7"`);
  if (s.flow > 0) o += path(PIPE, C.water, 15, `stroke-opacity="${s.flow}"`) + path(PIPE, "#FFFFFF", 5, `stroke-dasharray="4 42" stroke-dashoffset="${-t * 110}" stroke-opacity="${0.85 * s.flow}"`);
  if (left > 1) {
    o += `<path d="M330 1300 V1120 H500" fill="none" stroke="#8FC9EA" stroke-width="50" stroke-linejoin="round" stroke-linecap="butt" stroke-dasharray="${left} 2000"/>` + path("M330 1300 V1120 H500", "#EAF7FF", 40, `stroke-dasharray="${left} 2000"`);
    [[330, 1286], [318, 1236], [344, 1190], [330, 1140], [372, 1112], [420, 1128], [474, 1114]].forEach(([x, y], i) => { if (i * 58 < left) o += [0, 60, 120].map((d) => `<line x1="${x - 17}" y1="${y}" x2="${x + 17}" y2="${y}" stroke="#4BA3D3" stroke-width="5" stroke-linecap="round" transform="rotate(${d + 15} ${x} ${y})"/>`).join(""); });
  }
  if (s.split > 0) o += `<ellipse cx="330" cy="1212" rx="${20 + 16 * s.split}" ry="54" fill="#D79C70" stroke="#A86C40" stroke-width="5"/>` + path("M326 1168 l12 22 l-18 18 l16 22 l-10 24", C.hot, 9 * s.split);
  o += valve(330, 1500, "round", s.main ?? 0, { color: C.hot });
  // Basin, drain, tap
  o += path("M790 990 V1070 Q790 1104 824 1104 H880", "#B9C2CC", 30) + rect(690, 905, 210, 88, "#AEB8C4", 18) + rect(704, 905, 182, 70, "#DDE3EA", 12) + rect(262, 903, 428, 28, "#53687F", 8) + rect(890, 903, 120, 28, "#53687F", 8);
  o += path("M640 905 V742 Q640 680 704 680 Q770 680 770 742 V758", "#7B8794", 34) + path("M640 905 V742 Q640 680 704 680 Q770 680 770 742 V758", "#C6CED7", 14) + rect(606, 884, 68, 22, "#7B8794", 8) + g(`transform="rotate(${-38 * (s.open ?? 0)} 640 812)"`, rect(556, 800, 84, 24, "#7B8794", 12)) + circle(640, 812, 20, "#5B6472");
  if (s.stream > 0) o += path("M770 772 V958", C.water, 5 + 21 * s.stream) + path("M770 772 V958", "#FFFFFF", 5, `stroke-dasharray="10 40" stroke-dashoffset="${-t * 260}" stroke-opacity=".7"`);
  else if (s.drip) o += drip(770, 768, 940, t, { every: 0.95 });
  return o;
}
/** A hair dryer whose air leaves to the left at (x, y); turned by `a` degrees. */
const hair = (x, y, a, t, p) => p <= 0 ? "" : g(`transform="translate(${x} ${y}) rotate(${a})"`, [0, 1, 2].map((i) => path(`M-14 ${-22 + i * 22} q-20 ${i === 1 ? 0 : -9} -44 0`, C.hot, 8, `stroke-dasharray="16 14" stroke-dashoffset="${t * 90 + i * 9}"`)).join("") +
  g(`transform="rotate(-12 128 20)"`, rect(104, 20, 46, 150, "#0C2C4E", 20) + rect(118, 66, 18, 34, C.hot, 7)) + rect(20, -44, 170, 88, C.navy, 42) + rect(0, -31, 44, 62, "#39434F", 8) + circle(150, 0, 25, "#0C2C4E") + circle(150, 0, 13, "#6B7683"));
/** What is said, large, at the top of an upright picture. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 70, w - tx - 44, 780), S = sub ? wrap(sub, 41, w - tx - 44, 500) : [], h = 76 + L.length * 80 + (S.length ? S.length * 52 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 98 + i * 80, l, 70, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 98 + L.length * 80 - 18 + i * 52, l, 41, { weight: 500, fill: C.muted })).join(""));
}
const no = (x, y, r, p) => p <= 0 ? "" : g(`opacity="${p}"`, circle(x, y, r, "none", `stroke="${C.hot}" stroke-width="20"`) + path(`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}`, C.hot, 20));

film({
  tall: true,
  cover: 2.2,
  lines: [
    { id: "hook", text: "Freezing outside, and only a trickle from the tap? You may have a frozen pipe. Here is how to thaw it without a flood.", gap: 0.4 },
    { id: "valve", text: "First, find your main water valve. A pipe that split only leaks once the ice melts. So if you see a crack or a bulge, close that valve now, and call a plumber.", gap: 0.45 },
    { id: "open", text: "No crack? Leave the tap open, so the melting water can run out.", gap: 0.4 },
    { id: "where", text: "Now find the cold stretch. Look along an outside wall, under the sink, and in the crawl space or basement.", gap: 0.4 },
    { id: "warm", text: "Warm it with a hair dryer. Start near the tap, and work back toward the ice.", gap: 0.5 },
    { id: "never", text: "Never use a torch, or any open flame. And use nothing with a plug near standing water.", gap: 0.4 },
    { id: "done", text: "Keep going until the water runs at full pressure. Then check the whole pipe for drips.", gap: 0.4 },
    { id: "call", text: "Can't find it, can't reach it, or it won't thaw? Call a plumber.", gap: 0.4 },
    { id: "page", text: "If water is already coming out, go to water damage repair dot now, slash frozen. It says what to do first, and has a number for a local plumber." },
  ],
  draw(t, at) {
    const crack = at("valve", "a crack"), shut = at("valve", "close that"), warm = at("warm"), melt = go(t, at("warm", "start near"), at("never") - at("warm", "start near") + 0.2), full = go(t, at("done", "the water runs", -0.3), 1.1);
    const [cx, cy, z] = camera(t, [
      [0, 640, 830, 1.3], [at("hook", "you may", -0.3), 520, 960, 1.02, 1.3], [at("valve", "main", -0.3), 430, 1470, 1.35, 1.2], [at("valve", "a pipe", -0.2), 450, 1160, 1.55, 1.3], [shut - 0.3, 430, 1470, 1.35, 1.0],
      [at("open", "leave", -0.4), 640, 850, 1.25, 1.1], [at("where", "", -0.2), 470, 1130, 0.86, 1.2], [warm - 0.2, 500, 1130, 1.45, 1.2], [at("done", "", -0.3), 580, 980, 1.02, 0.1],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    const flat = t > at("never") + 0.2 && t < at("done") - 0.1, last = t > at("call") + 0.4;
    if (!flat && !last) {
      const branch = t > at("valve", "a pipe") && t < at("open", "leave", -0.1);
      let w = sink({ t, ice: t < warm ? 1 : 1 - melt, split: branch ? goOut(t, crack - 0.2, 0.5) : 0, main: branch ? go(t, shut, 1.5) : 0, flow: full, stream: full, drip: t < at("done"), open: 1 });
      if (t > at("hook", "a frozen") && t < at("valve")) w += label(goOut(t, at("hook", "a frozen"), 0.5), 400, 1120, 470, 1250, "Ice in the pipe", z, { size: 44 });
      if (t > at("valve", "main") && t < at("valve", "a pipe")) w += ring(330, 1500, 84, t, z) + label(goOut(t, at("valve", "main"), 0.5), 400, 1470, 470, 1390, "Main water valve", z, { size: 44 });
      if (t > crack && t < shut) w += ring(330, 1212, 84, t, z, C.hot);
      if (t > shut) w += t < at("open", "leave", -0.3) ? turn(330, 1500, 104, -150, 60, clamp((t - shut) / 1.5), C.blue) : "";
      if (t > at("open", "leave") && t < at("where")) w += ring(640, 812, 58, t, z);
      if (t > at("where", "along") && t < warm) w += label(goOut(t, at("where", "along"), 0.4), 250, 1180, 390, 1020, "Outside wall", z, { size: 40 });
      if (t > at("where", "under") && t < warm) w += label(goOut(t, at("where", "under"), 0.4), 640, 1040, 700, 1180, "Under the sink", z, { size: 40 });
      if (t > at("where", "crawl") && t < warm) w += label(goOut(t, at("where", "crawl"), 0.4), 330, 1420, 440, 1500, "Crawl space or basement", z, { size: 40 });
      if (t > warm && t < at("never") + 0.3) {
        const q = melt, a = q < 0.45 ? 90 : mix(90, 0, clamp((q - 0.45) / 0.12)), x = q < 0.45 ? mix(600, 390, q / 0.45) : mix(390, 420, clamp((q - 0.45) / 0.12)), y = q < 0.45 ? 1212 : q < 0.57 ? mix(1212, 1150, (q - 0.45) / 0.12) : mix(1150, 1300, (q - 0.57) / 0.43);
        w += hair(x, y, a, t, 1);
      }
      if (t > at("done", "check") && t < at("call")) { const k = clamp((t - at("done", "check")) / 2.2), x = k < 0.5 ? mix(640, 330, k * 2) : 330, y = k < 0.5 ? 1120 : mix(1120, 1460, k * 2 - 1); w += ring(x, y, 60, t, z); }
      o += world(cx, cy, z, w);
    }
    // What never to use
    const n = during(t, at("never") - 0.15, at("done") - 0.25);
    if (n > 0) {
      const f = 1 + 0.07 * Math.sin(t * 21), plug = goOut(t, at("never", "nothing", -0.2), 0.5);
      o += g(`opacity="${n}"`, rect(0, 0, W, H, C.bg) +
        g(`transform="translate(540 780)"`, rect(20, -20, 130, 260, C.blue, 30) + rect(50, -66, 70, 52, "url(#steelV)", 8) + path("M85 -66 V-116 H-40", "#8C97A4", 26) + `<path d="M-56 -150 Q-190 -${150 * f} -${250 * f} -116 Q-190 -${84 / f} -56 -82 Z" fill="${C.hot}"/><path d="M-56 -136 Q-140 -136 -${176 * f} -116 Q-140 -98 -56 -96 Z" fill="${C.gas}"/>`) + no(500, 790, 270, goOut(t, at("never", "a torch"), 0.4)) +
        (plug > 0 ? g(`opacity="${plug}" transform="translate(0 ${(1 - plug) * 40})"`, puddle(540, 1330, 330, 46, 1) + rect(456, 1150, 168, 112, "#39434F", 26) + rect(488, 1262, 18, 58, "#8C97A4", 4) + rect(574, 1262, 18, 58, "#8C97A4", 4) + path("M540 1150 V1110 Q540 1080 580 1080 H760", "#39434F", 24)) + no(540, 1228, 176, goOut(t, at("never", "a plug"), 0.4)) : ""));
    }
    // When to stop and call
    const c = during(t, at("call") - 0.1, at("page") - 0.1);
    if (c > 0) o += g(`opacity="${c}"`, rect(0, 0, W, H, C.bg) + [["Can't find it", "can't find"], ["Can't reach it", "can't reach"], ["Won't thaw", "or it won't"]].map(([s, w], i) => { const p = goOut(t, at("call", w), 0.4); return p <= 0 ? "" : g(`opacity="${p}" transform="translate(${(1 - p) * -40} 0)"`, rect(110, 560 + i * 170, 860, 140, C.card, 34, `stroke="${C.line}" stroke-width="3"`) + circle(196, 630 + i * 170, 34, C.hot) + path(`M${184} ${618 + i * 170} l24 24 M${208} ${618 + i * 170} l-24 24`, "#fff", 9) + text(262, 653 + i * 170, s, 66, { weight: 750 })); }).join("") +
      (() => { const p = goOut(t, at("call", "call a"), 0.5); return p <= 0 ? "" : g(`opacity="${p}"`, rect(110, 1110, 860, 170, C.blue, 85) + text(540, 1220, "Call a plumber", 78, { fill: "#fff", weight: 800, anchor: "middle" })); })());
    o += S(null, 0.05, at("valve") - 0.1, "Only a trickle from the tap?", "How to thaw a frozen pipe without a flood");
    o += S("1", at("valve", "find", -0.2), at("valve", "a pipe") - 0.05, "Find your main water valve", "Before you thaw anything");
    o += S("!", at("valve", "a pipe", 0.1), at("open") - 0.1, "Crack or bulge? Close the valve", "A split pipe leaks once the ice melts");
    o += S("2", at("open", "leave", -0.2), at("where") - 0.1, "Leave the tap open", "So the melting water can run out");
    o += S("3", at("where") + 0.05, warm - 0.1, "Find the cold stretch", null);
    o += S("4", warm + 0.05, at("never") - 0.1, "Warm it with a hair dryer", "From the tap back toward the ice");
    o += S("!", at("never") + 0.05, at("done") - 0.2, "No torch, no flame, no plug near water", null);
    o += S("5", at("done") + 0.05, at("call") - 0.1, "Keep going to full pressure", "Then check the pipe for drips");
    o += address("frozen", during(t, at("valve"), at("page") - 0.3)); // the address, above the strip YouTube covers
    // The page
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 400, 128) + wrap("Water already coming out?", 104, 940, 800).map((l, i) => text(W / 2, 680 + i * 116, l, 104, { weight: 800, anchor: "middle" })).join("") +
        wrap("What to do first, and a number for a local plumber", 50, 860, 500).map((l, i) => text(W / 2, 900 + i * 64, l, 50, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/frozen", 54, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
