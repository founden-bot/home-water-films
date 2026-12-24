/*
 * What it costs to start a water damage restoration business: the machines for one wet room, what a day of them is billed at, the drying
 * log, the course and the license. Every figure is /start-a-restoration-business's of 24 Dec 2026 (drying-kit.json, restoration-rates.json,
 * restoration-licenses.json); list prices, because the page's codes end and a film stays.
 */
const PRICES = [["4 fans", 796, 116], ["1 dehumidifier", 799, 96], ["1 air scrubber", 497, 78]];
const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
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
    { id: "course", text: "The water course takes three days. With its exam it costs about $430 to $580.", say: "The water course takes three days. With its exam it costs about four hundred thirty to five hundred eighty dollars.", gap: 0.5 },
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
    if (c > 0) o += g(`opacity="${c}"`, title(1, "The water damage course", 230) + [["3 days", "In a classroom or by live video. You need no earlier course.", at("course", "three days", -0.2)], ["$430 to $580", "For the course and its exam. It is a private certificate, not a license.", at("course", "about", -0.1)]].map(([h, s, a], i) => { const q = goOut(t, a, 0.5), x = 130 + i * 850; return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(x, 330, 810, 380, C.card, 32, `filter="url(#lift2)"`) + rect(x, 330, 810, 16, C.blue, 8) + text(x + 60, 470, h, 84, { weight: 800, fill: C.blue }) + paragraph(x + 60, 560, s, 42, 690, { weight: 600 })); }).join(""));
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
