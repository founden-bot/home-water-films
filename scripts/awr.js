/* The letter from American Water Resources: what it is, what the plan pays for, and what to ask first. */
film({
  cover: 1.5,
  lines: [
    { id: "hook", text: "Did you get a letter from American Water Resources about your water line? It is not a bill." },
    { id: "real", text: "The company is real. But the letter is an offer. If you ignore it, you owe nothing." },
    { id: "utility", text: "It is usually not from your water company, either. American Water Resources says it uses the American Water name under a license.", gap: 0.6 },
    { id: "pipe", text: "What it sells is a plan for the pipe buried between the street and your house. On your side, a break in that pipe is usually yours to repair." },
    { id: "price", text: "In December 2026, its site asked 5 dollars and 49 cents a month for the water line. That price is only for the first year.", say: "In December, twenty twenty-six, its site asked five dollars and forty-nine cents a month for the water line. That price is only for the first year." },
    { id: "not", text: "And it fixes the pipe, not your house. Wet floors and walls are left out. So is a leak you already had.", gap: 0.6 },
    { id: "ask", text: "So before you sign, ask your home insurer about a service line add-on. One insurer says it usually costs 20 to 50 dollars a year.", say: "So before you sign, ask your home insurer about a service line add-on. One insurer says it usually costs twenty to fifty dollars a year.", gap: 0.6 },
    { id: "page", text: "What every plan pays, what customers report, and how to cancel, are at water damage repair dot now, slash A W R." },
  ],
  draw(t, at) {
    const room = t > at("pipe") - 0.35 && t < at("ask") - 0.1; let o = "";
    // The letter
    const L = 1 - go(t, at("pipe") - 0.35, 0.4);
    if (L > 0) {
      const up = goOut(t, 0.05, 1.1), y = mix(500, 90, up), x = 1100, stampP = goOut(t, at("hook", "not a bill"), 0.3), k = mix(1.5, 1, stampP);
      o += g(`opacity="${L}"`, rect(0, 0, W, H, "#E9EEF3") + rect(x, y, 720, 930, "#fff", 10, `filter="url(#lift)"`) + text(x + 60, y + 100, "American Water Resources", 40, { weight: 800, fill: C.navy }) + rect(x + 60, y + 130, 600, 4, C.line) + text(x + 60, y + 210, "About your water line", 44, { weight: 800 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(x + 60, y + 256 + i * 40, [600, 580, 610, 420, 0, 600, 560, 300][i], 14, "#D9DFE7", 7)).join("") + rect(x + 60, y + 610, 600, 190, "#F6F7F9", 10, `stroke="${C.line}" stroke-width="3" stroke-dasharray="12 10"`) + [0, 1, 2].map((i) => rect(x + 90, y + 650 + i * 44, [300, 420, 220][i], 14, "#D9DFE7", 7)).join("") +
        (stampP > 0 ? g(`transform="translate(${x + 380} ${y + 480}) rotate(-11) scale(${k})"`, rect(-290, -78, 580, 156, "#fff", 18, `stroke="${C.hot}" stroke-width="10" fill-opacity=".94" opacity="${stampP}"`) + text(0, 28, "NOT A BILL", 84, { weight: 800, fill: C.hot, anchor: "middle", opacity: stampP, spacing: 2 })) : "") + text(x + 660, y + 900, "Illustration", 22, { weight: 500, fill: C.soft, anchor: "end" }));
      const facts = [["The company is real", at("real", "real", -0.3)], ["The letter is an offer", at("real", "an offer", -0.2)], ["Ignore it, and you owe nothing", at("real", "ignore", -0.2)], ["Usually not your water company", at("utility", "not from", -0.2)]];
      o += g(`opacity="${L}"`, facts.map(([s, a], i) => { const q = goOut(t, a, 0.5); return q <= 0 ? "" : g(`opacity="${q}" transform="translate(${(1 - q) * -40} 0)"`, circle(140, 226 + i * 130, 30, C.blue) + path(`M127 ${227 + i * 130} l9 10 l18 -20`, "#fff", 7) + text(196, 244 + i * 130, s, 50, { weight: 800 })); }).join(""));
    }
    o += step(span(t, 0.25, at("real") - 0.1, 0.45), null, "Letter from American Water Resources?", "What it is, and what to ask before you sign");
    if (room) {
      const [cx, cy, z] = camera(t, [[0, 250, 960, 0.9], [at("pipe", "", -0.3), 250, 960, 0.9, 0.1], [at("pipe", "on your side", -0.3), 420, 1060, 1.3, 1.4], [at("price", "", -0.3), 330, 960, 0.98, 1.2], [at("not", "wet", -0.5), 1000, 830, 1.1, 1.5]]);
      const lit = go(t, at("pipe", "pipe buried"), 0.6), leak = go(t, at("pipe", "a break"), 1.2);
      let w = house({ t, lit, burst: t > at("not") ? goOut(t, at("not") - 0.4, 1.2) : 0 });
      if (leak > 0) w += `<ellipse cx="400" cy="1230" rx="${120 * leak}" ry="${46 * leak}" fill="${C.water}" fill-opacity=".45"/>` + path("M388 1188 l14 12 M414 1186 l-10 26", C.hot, 7, `stroke-opacity="${leak}"`);
      if (t > at("pipe") && t < at("not", "wet")) w += label(span(t, at("pipe", "between"), at("not", "wet"), 0.5), 400, 1180, 400, 1040, "Your side of the pipe", z) + label(span(t, at("pipe", "street"), at("pipe", "on your side"), 0.5), -330, 1110, -300, 850, "The water company's side", z, { color: "#5B6472" });
      o += g(`opacity="${go(t, at("pipe") - 0.35, 0.4) * (1 - go(t, at("ask") - 0.45, 0.35))}"`, world(cx, cy, z, w));
    }
    const S = (a, b, hd, s) => step(span(t, a, b, 0.45), null, hd, s);
    o += S(at("pipe", "what", 0.2), at("pipe", "on your side"), "A plan for the buried pipe", "Between the street and your house");
    o += S(at("pipe", "on your side"), at("price") - 0.1, "A break here is usually yours to repair", null);
    o += S(at("price", "5 dollars", -0.3), at("not") - 0.1, "$5.49 a month, first year only", "Water line plan, price on its site on 23 December 2026");
    o += S(at("not", "wet", -0.2), at("ask") - 0.2, "Left out: water damage in the house", "And any leak you already had when you joined");
    const a = during(t, at("ask") - 0.1, at("page") - 0.35);
    if (a > 0) o += sheet(a) + g(`opacity="${a}"`, title(1, "Ask your home insurer first", 230) + [["Service line add-on", "$20 to $50 a year", "What it usually costs, says the insurer Hippo", C.ok, at("ask", "service line", -0.2)], ["Water line plan", "$5.49 a month", "$65.88 in the first year, then its new price", C.navy, at("ask", "one insurer", -0.4)]].map(([h, b, s, c, when], i) => { const q = goOut(t, when, 0.5), x = 130 + i * 850; return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(x, 340, 810, 400, C.card, 32, `filter="url(#lift2)"`) + rect(x, 340, 810, 16, c, 8) + text(x + 60, 450, h, 46, { weight: 700, fill: C.muted }) + text(x + 60, 560, b, 78, { weight: 800, fill: c }) + paragraph(x + 60, 640, s, 36, 690, { weight: 600 })); }).join(""));
    o += address("awr", during(t, at("pipe"), at("page") - 0.4));
    return o + closing(t, at("page", "", -0.25), "awr", "Before you sign", "What every plan pays, what customers report, and how to cancel", "WaterDamageRepair.Now is not affiliated with American Water Resources. Facts from its site, public notices and the Better Business Bureau, read 23 December 2026.");
  },
});
