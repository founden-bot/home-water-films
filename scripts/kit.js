/*
 * What it costs to start a water damage restoration business: the machines for one wet room, what a day of them is billed at, the drying
 * log, the course and the license. Every figure is /start-a-restoration-business's of 24 Dec 2026 (drying-kit.json, restoration-rates.json,
 * restoration-licenses.json); list prices, because the page's codes end and a film stays.
 */
const PRICES = [["4 fans", 796, 116], ["1 dehumidifier", 799, 96], ["1 air scrubber", 497, 78]];
const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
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

const GRID = "AK0,0 ME10,0 VT9,1 NH10,1 WA0,2 ID1,2 MT2,2 ND3,2 MN4,2 IL5,2 WI6,2 MI7,2 NY8,2 RI9,2 MA10,2 OR0,3 NV1,3 WY2,3 SD3,3 IA4,3 IN5,3 OH6,3 PA7,3 NJ8,3 CT9,3 CA0,4 UT1,4 CO2,4 NE3,4 MO4,4 KY5,4 WV6,4 VA7,4 MD8,4 DE9,4 AZ1,5 NM2,5 KS3,5 AR4,5 TN5,5 NC6,5 SC7,5 DC8,5 OK3,6 LA4,6 MS5,6 AL6,6 GA7,6 HI0,7 TX3,7 FL8,7"
  .split(" ").map((s) => [s.slice(0, 2), ...s.slice(2).split(",").map(Number)]);
const LICENSE = "AL AZ AR CA DC FL GA HI MD MI MN MS MT NV NM NC ND OR TN UT VA WV".split(" "), REGISTRATION = "AK CT DE ID IA LA MA NE NJ PA RI SC SD VT WA WI".split(" ");

film({
  cover: 1.6,
  lines: [
    { id: "hook", text: "What does it cost to start a water damage restoration business? Here are the machines, the papers, and what a day of drying is billed at.", gap: 0.5 },
    { id: "fans", text: "Take one wet room, 150 square feet. By the trade's own worksheet it takes 4 fans: one for the room, and one more for every 50 to 70 square feet.", say: "Take one wet room, a hundred and fifty square feet. By the trade's own worksheet it takes four fans: one for the room, and one more for every fifty to seventy square feet." },
    { id: "dehu", text: "One dehumidifier takes the water out of the air. An air scrubber filters the dust when you cut out wet drywall.", gap: 0.4 },
    { id: "price", text: "Together they cost about $2,100, at one US store in December 2026.", say: "Together they cost about twenty-one hundred dollars, at one U.S. store in December twenty twenty-six.", gap: 0.6 },
    { id: "bill", text: "On public bills, those same machines are charged at about $290 a day.", say: "On public bills, those same machines are charged at about two hundred ninety dollars a day." },
    { id: "days", text: "So after 8 days on jobs, they have been billed for more than they cost.", say: "So after eight days on jobs, they have been billed for more than they cost." },
    { id: "kept", text: "But billed is not kept. Wages, a van and insurance come out of it.", gap: 0.6 },
    { id: "log", text: "Write down moisture and humidity at every visit. For flood insurance, FEMA tells adjusters to leave the drying off the bill when the log is not complete.", gap: 0.6 },
    { id: "course", text: "The water course takes three days. With its exam it costs about $505 to $580.", say: "The water course takes three days. With its exam it costs about five hundred five to five hundred eighty dollars.", gap: 0.5 },
    { id: "law", text: "And check your state. 37 states and DC ask a company that repairs homes for a license or a registration.", say: "And check your state. Thirty-seven states and D C ask a company that repairs homes for a license or a registration.", gap: 0.6 },
    { id: "page", text: "To size your own kit, go to water damage repair dot now, slash kit. Pick how many homes you want to dry at once, and you see the machines, today's prices and your state's license." },
  ],
  draw(t, at) {
    const leave = go(t, at("bill") - 0.4, 0.5);
    let o = "";
    if (leave < 1) {
      const [cx, cy, z] = camera(t, [[0, 960, 580, 1.07], [at("fans") - 0.2, 960, 540, 1, 1.6]]), dry = 0.55 * go(t, at("dehu", "takes the water"), 5);
      // The whole kit stands there while the question is asked, then it comes in again piece by piece
      const all = 1 - go(t, at("fans") - 0.5, 0.45), f = (i, a) => goOut(t, a + i * 0.32, 0.5), four = at("fans", "4 fans"), d = goOut(t, at("dehu") + 0.1, 0.5), s = goOut(t, at("dehu", "An air"), 0.5), or = (p) => Math.max(all, p);
      o += world(cx, cy, z, wetRoom(dry) + dryer(900, 742, t, or(d)) + fan(330, 730, t, or(f(0, four)), -1) + fan(620, 800, t, or(f(1, four)), -1) + fan(1250, 800, t, or(f(2, four))) + scrubber(1560, 742, t, or(s)) + fan(1800, 806, t, or(f(3, four))));
      // What it adds up to
      const rows = [f(3, four), d, s], q = goOut(t, four, 0.5), sum = goOut(t, at("price") - 0.1, 0.5);
      if (q > 0) o += g(`opacity="${q}" transform="translate(0 ${(1 - q) * -30})"`, rect(1240, 60, 600, 318, C.card, 28, `filter="url(#lift)"`) +
        PRICES.map(([name, n], i) => text(1284, 128 + i * 58, name, 38, { weight: 600, opacity: rows[i] }) + text(1796, 128 + i * 58, money(n), 38, { weight: 700, anchor: "end", opacity: rows[i] })).join("") +
        rect(1284, 268, 512, 3, C.line) + text(1284, 338, "Together", 46, { weight: 800, fill: C.blue, opacity: sum }) + text(1796, 338, `about ${money(2100)}`, 46, { weight: 800, fill: C.blue, anchor: "end", opacity: sum }));
      o += step(span(t, 0.25, at("fans") - 0.05, 0.45), null, "What does it cost to start?", "A water damage restoration business, machine by machine");
      o += step(span(t, at("fans") + 0.3, at("dehu") - 0.05, 0.4), null, "One wet room: 4 fans", "One for the room, one more for every 50 to 70 square feet");
      o += step(span(t, at("dehu") + 0.1, at("price") - 0.05, 0.4), null, "One dehumidifier, one air scrubber", null, { size: 54 });
      o += step(span(t, at("price"), at("bill") - 0.3, 0.4), null, "About $2,100", "One US store, December 2026, before any discount");
    }
    o += sheet(leave);
    // Eight days on jobs against the price
    const b = during(t, at("bill") - 0.1, at("log") - 0.35);
    if (b > 0) {
      const x0 = 700, y0 = 730, h = (n) => n * 0.175, line = go(t, at("days") - 0.2, 0.7), kept = goOut(t, at("kept"), 0.5);
      o += g(`opacity="${b}"`, title(1, "What a day of drying is billed at", 170) +
        PRICES.map(([name, , day], i) => { const q = goOut(t, at("bill") + 0.5 + i * 0.35, 0.45); return text(110, 330 + i * 66, name, 40, { weight: 600, opacity: q }) + text(580, 330 + i * 66, money(day), 40, { weight: 700, anchor: "end", opacity: q }); }).join("") + rect(110, 494, 470, 3, C.line) +
        text(110, 570, "A day", 52, { weight: 800, fill: C.blue, opacity: goOut(t, at("bill", "about"), 0.4) }) + text(580, 570, money(290), 52, { weight: 800, fill: C.blue, anchor: "end", opacity: goOut(t, at("bill", "about"), 0.4) }) +
        Array.from({ length: 8 }, (_, i) => { const q = goOut(t, at("days") + 0.1 + i * 0.3, 0.5), over = i === 7, H1 = h(290 * (i + 1)) * q; return rect(x0 + i * 138, y0 - H1, 112, H1, over ? C.ok : C.blue, 12) + text(x0 + i * 138 + 56, y0 + 48, `Day ${i + 1}`, 30, { weight: 600, fill: C.muted, anchor: "middle" }); }).join("") + rect(x0 - 20, y0, 1130, 4, C.steelDark, 2) +
        (line > 0 ? path(`M${x0 - 20} ${y0 - h(2092)} H${mix(x0 - 20, x0 + 1110, line)}`, C.hot, 6, `stroke-dasharray="20 16"`) + text(x0 - 10, y0 - h(2092) - 24, "What the machines cost: about $2,100", 38, { weight: 700, fill: C.hot, opacity: line }) : ""));
      o += step(kept * b, null, "Billed is not kept", "Wages, a van and insurance come out of it", { size: 56 });
    }
    // The log, one day of it missing
    const l = during(t, at("log") - 0.1, at("course") - 0.35);
    if (l > 0) {
      const rows = [["Day 1", "38%", "71%"], ["Day 2", "27%", "55%"], ["Day 3", "", ""], ["Day 4", "14%", "42%"]], miss = goOut(t, at("log", "leave the drying"), 0.5);
      o += g(`opacity="${l}"`, title(1, "No complete log, no pay for drying", 170) + rect(330, 250, 1260, 560, C.card, 28, `filter="url(#lift)"`) + text(390, 332, "Drying log", 44, { weight: 800, fill: C.navy }) + text(960, 332, "Drywall moisture", 34, { weight: 600, fill: C.muted, anchor: "middle" }) + text(1380, 332, "Air humidity", 34, { weight: 600, fill: C.muted, anchor: "middle" }) +
        rows.map(([d, m, a], i) => { const y = 366 + i * 104, q = goOut(t, at("log", "moisture") + i * 0.35, 0.4), gone = i === 2; return rect(370, y, 1180, 88, gone && miss > 0 ? "#FBE3D9" : C.bg, 14) + text(400, y + 58, d, 40, { weight: 700 }) + (gone ? text(1170, y + 58, "Nothing written down", 40, { weight: 700, fill: C.hot, anchor: "middle", opacity: miss }) : text(960, y + 59, m, 44, { mono: true, weight: 700, anchor: "middle", opacity: q }) + text(1380, y + 59, a, 44, { mono: true, weight: 700, anchor: "middle", opacity: q })); }).join("") +
        text(W / 2, 878, "FEMA's rule for flood insurance claims. The readings are an example.", 34, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    // The course
    const c = during(t, at("course") - 0.1, at("law") - 0.35);
    if (c > 0) o += g(`opacity="${c}"`, title(1, "The water damage course", 230) + [["3 days", "In a classroom or by live video. You need no earlier course.", at("course", "three days", -0.2)], ["$505 to $580", "For the course and its exam. It is a private certificate, not a license.", at("course", "about", -0.1)]].map(([h, s, a], i) => { const q = goOut(t, a, 0.5), x = 130 + i * 850; return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(x, 330, 810, 380, C.card, 32, `filter="url(#lift2)"`) + rect(x, 330, 810, 16, C.blue, 8) + text(x + 60, 470, h, 84, { weight: 800, fill: C.blue }) + paragraph(x + 60, 560, s, 42, 690, { weight: 600 })); }).join(""));
    // The map
    const m = during(t, at("law") - 0.1, at("page") - 0.35);
    if (m > 0) {
      const x0 = 110, y0 = 262, s = 82, key = goOut(t, at("law", "37"), 0.5);
      o += g(`opacity="${m}"`, title(1, "Your state may ask for a license", 170) + GRID.map(([st, c0, r]) => { const lit = go(t, at("law", "37", (c0 + r) * 0.07), 0.4), col = LICENSE.includes(st) ? C.blue : REGISTRATION.includes(st) ? C.navy : null, x = x0 + c0 * (s + 8), y = y0 + r * (s + 4); return rect(x, y, s, s - 4, "#DCE3EA", 14) + (col ? rect(x, y, s, s - 4, col, 14, `fill-opacity="${lit}"`) : "") + text(x + s / 2, y + 51, st, 32, { weight: 700, anchor: "middle", fill: col && lit > 0.5 ? "#fff" : C.muted }); }).join("") +
        [[C.blue, "21 states and DC", "ask for a license"], [C.navy, "16 states", "ask for a registration"], ["#C5CED8", "13 states", "leave it to the city or county"]].map(([col, a, d], i) => g(`opacity="${key}"`, rect(1180, 330 + i * 150, 64, 64, col, 14) + text(1276, 362 + i * 150, a, 46, { weight: 800 }) + text(1276, 408 + i * 150, d, 36, { weight: 500, fill: C.muted }))).join("") +
        text(1180, 776, "Many ask only from a set job price.", 32, { weight: 500, fill: C.muted }) + text(1180, 820, "The states' own laws, read December 2026", 32, { weight: 500, fill: C.muted }));
    }
    o += address("kit", during(t, at("fans"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "kit", file: "shot-kit.png", from: "you see", after: 3.6, lead: "Size your own kit on the page", small: "Prices change: the page shows today's", head: "What would your kit cost?", sub: "The machines for the homes you want to dry, today's prices, and your state's license", note: "Prices from one US store in December 2026. Day rates are the middle of 27 public restoration bills and contracts. Fan count by the IICRC S500 worksheet. WaterDamageRepair.Now is not affiliated with the IICRC or FEMA." });
  },
});
