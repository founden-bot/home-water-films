/* Wet floor after a leak: why household fans fail and when commercial drying equipment vs. a crew is needed.
 * Grounded in EPA 24-48h mold guidance, IICRC S500 drying rules, and 13-company US rental rate data on /drying-equipment-rental-cost. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}
const no = (x, y, r, p) => p <= 0 ? "" : g(`opacity="${p}"`, circle(x, y, r, "none", `stroke="${C.hot}" stroke-width="18"`) + path(`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}`, C.hot, 18));

film({
  tall: true,
  cover: 2.0,
  lines: [
    { id: "hook", text: "Mopped up a leak and pointed a box fan at the floor? That rarely stops mold inside drywall and subfloors.", gap: 0.4 },
    { id: "why", text: "A household fan only moves wet air around a closed room. Without pulling moisture out of the air, wood framing stays wet past forty eight hours.", gap: 0.45 },
    { id: "pair", text: "Real structural drying pairs two machines: high-velocity air movers lift water off wet walls, and a commercial LGR dehumidifier pulls gallons out of the air.", gap: 0.45 },
    { id: "when", text: "Renting or buying equipment only fits small clean water leaks caught right away. Never blow air over sewage, storm water, or wall cavities already wet for two days.", gap: 0.45 },
    { id: "meter", text: "And do not trust your hand — floors feel dry on top days before wood framing drops below fifteen percent moisture.", gap: 0.45 },
    { id: "page", text: "Compare US rental counter prices, commercial dehumidifiers, and local drying crews at water damage repair dot now, slash dryout." },
  ],
  draw(t, at) {
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    // Hook + why: household box fan trapping humid air
    const hw = during(t, 0, at("pair") - 0.15);
    if (hw > 0) {
      const spin = [0, 60, 120].map((d) => `<line x1="-70" y1="0" x2="70" y2="0" stroke="#8C97A4" stroke-width="16" stroke-linecap="round" transform="rotate(${d + t * 260})"/>`).join("");
      const xMark = t > at("why", "moves", -0.1) ? goOut(t, at("why", "moves", -0.1), 0.4) : 0;
      o += g(`opacity="${hw}"`, rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        // Box fan
        rect(360, 640, 360, 360, "#E6EBF1", 28, `stroke="#8C97A4" stroke-width="8"`) +
        circle(540, 820, 134, "#FFFFFF", `stroke="#B9C2CC" stroke-width="6"`) +
        g(`transform="translate(540 820)"`, spin) + circle(540, 820, 26, "#4B5765") +
        // Swirling moisture loops trapped in room
        path("M200 740 Q180 620 310 640", C.water, 10, `stroke-dasharray="16 14" stroke-dashoffset="${-t * 60}"`) +
        path("M880 740 Q900 620 770 640", C.water, 10, `stroke-dasharray="16 14" stroke-dashoffset="${t * 60}"`) +
        no(540, 820, 178, xMark) +
        text(540, 1110, "Box fans trap humidity indoors", 48, { weight: 800, fill: C.hot, anchor: "middle" }) +
        text(540, 1176, "Drywall & subfloors stay wet past 48 hours", 38, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    // Pair: air mover + commercial LGR dehumidifier working together
    const pr = during(t, at("pair") - 0.15, at("when") - 0.15);
    if (pr > 0) {
      const fP = goOut(t, at("pair", "air movers", -0.15), 0.45);
      const dP = goOut(t, at("pair", "dehumidifier", -0.15), 0.45);
      o += g(`opacity="${pr}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        g(`transform="translate(330 980) scale(0.82)"`, fan(0, 0, t, fP, -1)) +
        g(`transform="translate(720 1000) scale(0.82)"`, dryer(0, 0, t, dP)) +
        text(330, 1126, "1. Air mover", 44, { weight: 800, fill: C.navy, anchor: "middle" }) +
        text(330, 1178, "Lifts moisture off surfaces", 32, { weight: 500, fill: C.muted, anchor: "middle" }) +
        text(720, 1126, "2. LGR Dehumidifier", 44, { weight: 800, fill: C.blue, anchor: "middle" }) +
        text(720, 1178, "Pulls gallons from the air", 32, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    // When DIY fits vs. when to call a pro
    const wn = during(t, at("when") - 0.15, at("meter") - 0.15);
    if (wn > 0) {
      const p2 = goOut(t, at("when", "never blow", -0.1), 0.45);
      o += g(`opacity="${wn}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 320, "#EAF7F0", 34, `stroke="${C.ok}" stroke-width="4"`) +
        circle(196, 654, 34, C.ok) + path("M180 654 l11 12 l22 -24", "#fff", 8) +
        text(254, 668, "DIY drying fits:", 46, { weight: 800, fill: C.ok }) +
        paragraph(158, 742, "Small clean-water supply leaks caught right away on accessible floors.", 38, 760, { weight: 600, fill: C.ink }) +
        (p2 > 0 ? g(`opacity="${p2}" transform="translate(0 ${(1 - p2) * 32})"`,
          rect(110, 920, 860, 360, "#FDECE6", 34, `stroke="${C.hot}" stroke-width="4"`) +
          circle(196, 1014, 34, C.hot) + text(196, 1028, "!", 42, { fill: "#fff", weight: 800, anchor: "middle" }) +
          text(254, 1028, "Never DIY fans for:", 46, { weight: 800, fill: C.hot }) +
          paragraph(158, 1102, "Sewage, storm runoff, wet wall cavities, or anything wet over 48 hours.", 38, 760, { weight: 600, fill: C.ink })) : ""));
    }
    // Moisture meter check (<15% wood framing)
    const mt = during(t, at("meter") - 0.15, at("page") - 0.15);
    if (mt > 0) {
      o += g(`opacity="${mt}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 580, 860, 680, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        // Moisture meter device
        rect(390, 650, 300, 380, "#2B3440", 36) +
        rect(430, 694, 220, 128, "#0F172A", 14, `stroke="${C.ok}" stroke-width="4"`) +
        text(540, 782, "14.2%", 66, { mono: true, weight: 700, fill: C.ok, anchor: "middle" }) +
        path("M484 650 V606 M596 650 V606", "#8C97A4", 12) +
        circle(540, 916, 42, C.blue) +
        text(540, 1126, "Verify under 15% with a meter", 48, { weight: 800, fill: C.navy, anchor: "middle" }) +
        text(540, 1188, "Surfaces feel dry days before framing does", 38, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    o += S(null, 0.05, at("why") - 0.1, "Using a box fan after a leak?", "Why household fans rarely stop mold");
    o += S("!", at("why") + 0.05, at("pair") - 0.1, "Fans only move wet air", "Moisture stays trapped in drywall & studs");
    o += S("2", at("pair") + 0.05, at("when") - 0.1, "Pair air movers + LGR dryer", "Evaporate surface water and pull it out");
    o += S("3", at("when") + 0.05, at("meter") - 0.1, "Clean water caught early only", "Never blow fans over sewage or old leaks");
    o += S("4", at("meter") + 0.05, at("page") - 0.1, "Check with a moisture meter", "Dry wood framing below 15% before stopping");
    o += address("dryout", during(t, at("why"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("Rent, buy, or call a crew?", 90, 940, 800).map((l, i) => text(W / 2, 650 + i * 104, l, 90, { weight: 800, anchor: "middle" })).join("") +
        wrap("US equipment rental rates, commercial LGR units, and local crews", 46, 860, 500).map((l, i) => text(W / 2, 886 + i * 60, l, 46, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/dryout", 50, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a restoration company. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
