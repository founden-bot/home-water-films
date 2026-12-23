/* Whether a water heater is still under its maker's warranty: how long, counted from when, for whom, and what it pays. */
film({
  cover: 0,
  lines: [
    { id: "hook", text: "Is your water heater still under warranty? Find out before you pay for a new one." },
    { id: "years", text: "Most tank heaters come with 6 or 10 years. Some have 12.", say: "Most tank heaters come with six or ten years. Some have twelve." },
    { id: "from", text: "The years start on the day it was bought or installed, if you can show the receipt." },
    { id: "serial", text: "No receipt? Then most makers count from the month it was made, and that month is in the serial number.", gap: 0.6 },
    { id: "example", text: "Take a Rheem tank made in January 2019. Rheem adds 90 days, so 6 years ran out in April 2025.", say: "Take a Rheem tank made in January, twenty nineteen. Rheem adds ninety days, so six years ran out in April, twenty twenty-five." },
    { id: "ten", text: "But the same tank with a 10 year warranty is covered until April 2029.", say: "But the same tank with a ten year warranty is covered until April, twenty twenty-nine.", gap: 0.6 },
    { id: "who", text: "Did you buy the house with the heater in it? Rheem, A. O. Smith and State cover only the first owner. Bradford White covers whoever owns the home.", gap: 0.6 },
    { id: "pays", text: "And know what you get. Usually it is a new tank or a new part. The plumber's work is usually yours to pay.", gap: 0.6 },
    { id: "page", text: "To see your own dates, type your serial number in at water damage repair dot now, slash warranty. You get the month it was made, when each warranty length ends, and where to ask the maker." },
  ],
  draw(t, at) {
    const X = 960, [cx, cy, z] = camera(t, [[0, X - 420, 620, 1.08], [at("years", "", -0.3), X - 420, 600, 1.2, 2.5]]);
    const off = go(t, at("from") - 0.3, 0.5);
    let o = off < 1 ? world(cx, cy, z, roomWith(X, t, true) + [[-60, 0], [70, 0.5]].map(([d, ph]) => drip(X + d, 912, 946, t, { phase: ph, size: 0.9 })).join("")) : "";
    o += step(span(t, 0.25, at("years") - 0.05, 0.45), null, "Is your water heater still under warranty?", "Find out before you pay for a new one");
    const y1 = t > at("years") - 0.1 && off < 1 ? ["6 years", "10 years", "12 years"].map((s, i) => { const q = goOut(t, at("years", ["6", "10", "some"][i]), 0.45), v = q * (1 - off); return g(`opacity="${v}"`, rect(120, 250 + i * 190 + (1 - q) * 30, 620, 160, C.card, 28, `filter="url(#lift)"`) + text(170, 356 + i * 190 + (1 - q) * 30, s, 76, { weight: 800, fill: C.blue }) + text(560, 352 + i * 190 + (1 - q) * 30, ["common", "common", "some tanks"][i], 34, { weight: 600, fill: C.muted, anchor: "middle" })); }).join("") : "";
    o += y1 + sheet(off);
    // What the years count from
    const f = during(t, at("from") - 0.1, at("example") - 0.35);
    if (f > 0) o += g(`opacity="${f}"`, title(1, "When do the years start?", 230) + [["With the receipt", "The day it was bought or installed", C.blue, at("from", "day")], ["Without it", "The month it was made", C.navy, at("serial", "month it was made", -0.2)]].map(([h, s, c, a], i) => { const q = goOut(t, a, 0.5), x = 130 + i * 850; return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(x, 330, 810, 400, C.card, 32, `filter="url(#lift2)"`) + rect(x, 330, 810, 16, c, 8) + text(x + 60, 450, h, 60, { weight: 800, fill: c }) + paragraph(x + 60, 530, s, 46, 690, { weight: 600 }) + (i ? g(`transform="translate(${x + 405} 660) scale(.5)"`, serial(0, 0, [{ s: "RHLN", dim: 1 }, { s: "0119", hot: 1, color: C.navy }, { s: "534307", dim: 1 }], 100).svg) : "")); }).join(""));
    // One tank on a line of years
    const e = during(t, at("example") - 0.1, at("who") - 0.35);
    if (e > 0) {
      const x0 = 250, yr = 116, X2 = (y) => x0 + (y - 2019) * yr, grow = go(t, at("example", "adds"), 1.6), g10 = go(t, at("ten", "10"), 1.4);
      o += g(`opacity="${e}"`, title(1, "A Rheem tank made in January 2019", 210) + rect(x0, 720, yr * 12.4, 6, C.steelDark, 3) + Array.from({ length: 13 }, (_, i) => rect(X2(2019 + i) - 2, 712, 4, 22, C.steelDark) + text(X2(2019 + i), 776, 2019 + i, 30, { weight: 600, anchor: "middle", fill: C.muted })).join("") +
        rect(x0, 340, yr * 6.25 * grow, 120, C.navy, 18) + (grow > 0.3 ? text(x0 + 36, 418, "6 years + 90 days", 46, { weight: 800, fill: "#fff", opacity: go(grow, 0.3, 0.3) }) : "") + (grow > 0.95 ? text(X2(2025.25) + 30, 418, "until April 2025", 50, { weight: 800, fill: C.navy, opacity: goOut(t, at("example", "ran out"), 0.4) }) : "") +
        rect(x0, 520, yr * 10.25 * g10, 120, C.blue, 18) + (g10 > 0.3 ? text(x0 + 36, 598, "10 years + 90 days", 46, { weight: 800, fill: "#fff", opacity: go(g10, 0.3, 0.3) }) : "") + (g10 > 0.95 ? text(X2(2029.25) + 30, 598, "April 2029", 50, { weight: 800, fill: C.blue, opacity: goOut(t, at("ten", "until"), 0.4) }) : ""));
    }
    const two = (a, b, head, cards) => { const p = during(t, a, b); return p <= 0 ? "" : g(`opacity="${p}"`, title(1, head, 230) + cards.map(([h, s, c, when], i) => { const q = goOut(t, when, 0.5), x = 130 + i * 850; return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(x, 340, 810, 380, C.card, 32, `filter="url(#lift2)"`) + rect(x, 340, 810, 16, c, 8) + text(x + 60, 462, h, 62, { weight: 800, fill: c }) + s.map((l, j) => text(x + 60, 548 + j * 62, l, 46, { weight: 600 })).join("")); }).join("")); };
    o += two(at("who") - 0.1, at("pays") - 0.35, "You bought the house with the heater in it?", [["First owner only", ["Rheem and Ruud", "A. O. Smith", "State"], C.hot, at("who", "Rheem")], ["Whoever owns the home", ["Bradford White"], C.ok, at("who", "Bradford")]]);
    o += two(at("pays") - 0.1, at("page") - 0.35, "What a warranty usually pays", [["You get", ["A new tank, or a new part"], C.ok, at("pays", "Usually it is")], ["You pay", ["The plumber's work", "Some pay it in the first year"], C.hot, at("pays", "The plumber")]]);
    o += address("warranty", during(t, at("from"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "warranty", file: "shot-warranty.png", lead: "Type it in, and the page counts it", small: "Not affiliated with any maker", after: 4.6, head: "Is yours still covered?", sub: "Type in the serial number: when each warranty length ends, and where to ask the maker", note: "WaterDamageRepair.Now is not affiliated with any maker. Years and rules from each maker's own warranty form for US homes, read in December 2026." });
  },
});
