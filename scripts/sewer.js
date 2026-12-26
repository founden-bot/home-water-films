/* Sewage / basement drain backup emergency: Category 3 rules + municipal claim deadline warning, for a phone held upright.
 * Grounded in EPA/IICRC Category 3 black-water rules and 100-city + 50-state municipal claim deadlines on /city-sewer-backup-claim. */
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
    { id: "hook", text: "Dirty water backing up from a basement floor drain or toilet? Stop — this is Category three black water, and one mistake spreads it everywhere.", gap: 0.4 },
    { id: "nofans", text: "First, do not turn on fans or your furnace blower. Moving air blows sewage droplets into clean rooms and ducts. Keep kids and pets out.", gap: 0.45 },
    { id: "stop", text: "Second, stop flushing toilets, running sinks, or running the washer. Every gallon upstairs comes straight back out the lowest drain.", gap: 0.45 },
    { id: "city", text: "Third, call your city sewer department while it is happening and ask for a report number. If the blockage is in the city main, some cities pay — only if you file before their deadline.", gap: 0.45 },
    { id: "pro", text: "Fourth, photograph everything before cleanup. Porous carpet pad and wet drywall soaked in sewage must be removed, not dried.", gap: 0.45 },
    { id: "page", text: "Check your city's sewer claim deadline and reach local twenty four seven cleanup crews at water damage repair dot now, slash sewer." },
  ],
  draw(t, at) {
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    // Hook: basement floor drain backing up (Category 3)
    const hk = during(t, 0, at("nofans") - 0.15);
    if (hk > 0) {
      const wave = Math.sin(t * 3) * 8;
      o += g(`opacity="${hk}"`, rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        rect(146, 600, 788, 430, "url(#wallG)", 24) +
        `<ellipse cx="540" cy="940" rx="${260 + wave}" ry="58" fill="#8C6E4A" fill-opacity=".68"/>` +
        `<ellipse cx="540" cy="940" rx="140" ry="30" fill="#6E5334" fill-opacity=".8"/>` +
        circle(540, 940, 44, "#4B5765", `stroke="#2B3440" stroke-width="6"`) +
        [-20, 0, 20].map((dx) => rect(540 + dx - 4, 914, 8, 52, "#1F2731", 3)).join("") +
        rect(300, 1080, 480, 76, C.hot, 38) +
        text(540, 1132, "CATEGORY 3 BLACK WATER", 32, { fill: "#fff", weight: 800, anchor: "middle", spacing: 1 }) +
        text(540, 1226, "Contains pathogens — never treat like a clean leak", 34, { weight: 600, fill: C.muted, anchor: "middle" }));
    }
    // No fans / HVAC blower
    const nf = during(t, at("nofans") - 0.15, at("stop") - 0.15);
    if (nf > 0) {
      const pNo = goOut(t, at("nofans", "do not", -0.1), 0.4);
      o += g(`opacity="${nf}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        g(`transform="translate(560 920) scale(1.2)"`, fan(0, 0, t, 1, 1)) +
        no(540, 840, 210, pNo) +
        text(540, 1126, "Turn OFF fans & HVAC", 54, { weight: 800, fill: C.hot, anchor: "middle" }) +
        text(540, 1192, "Keep children and pets out of the area", 38, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    // Stop upstairs water
    const st = during(t, at("stop") - 0.15, at("city") - 0.15);
    if (st > 0) {
      const items = [
        ["Do NOT flush toilets", "flushing"],
        ["Pause sinks & showers", "sinks"],
        ["Stop washing machine", "washer"],
      ];
      o += g(`opacity="${st}"`, rect(0, 0, W, H, C.bg) + items.map(([lbl, word], i) => {
        const p = goOut(t, at("stop", word, -0.15), 0.4);
        if (p <= 0) return "";
        const y = 600 + i * 210;
        return g(`opacity="${p}" transform="translate(${(1 - p) * -40} 0)"`,
          rect(90, y, 900, 164, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
          circle(178, y + 82, 38, C.hot) + text(178, y + 98, "!", 44, { fill: "#fff", weight: 800, anchor: "middle" }) +
          text(244, y + 102, lbl, 52, { weight: 750 }));
      }).join(""));
    }
    // City sewer department + deadline card
    const ct = during(t, at("city") - 0.15, at("pro") - 0.15);
    if (ct > 0) {
      const p2 = goOut(t, at("city", "blockage", -0.1), 0.45);
      o += g(`opacity="${ct}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 330, C.card, 36, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        circle(206, 725, 48, C.blue) + path("M184 725 l15 16 l30 -32", "#fff", 10) +
        text(286, 702, "Get a city report number", 48, { weight: 800 }) +
        paragraph(286, 760, "Call the city sewer line while it is backing up so the crew logs it.", 36, 630, { weight: 500, fill: C.muted }) +
        (p2 > 0 ? g(`opacity="${p2}" transform="translate(0 ${(1 - p2) * 32})"`,
          rect(110, 930, 860, 330, "#FDECE6", 36, `stroke="${C.hot}" stroke-width="4"`) +
          text(164, 1020, "Strict city claim deadlines", 48, { weight: 800, fill: C.hot }) +
          paragraph(164, 1086, "Many US cities give 90 days or less to file a notice of claim — miss it and the claim is barred.", 38, 750, { weight: 600, fill: C.ink })) : ""));
    }
    // Category 3 tear-out card
    const pr = during(t, at("pro") - 0.15, at("page") - 0.15);
    if (pr > 0) {
      o += g(`opacity="${pr}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 580, 860, 680, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        text(540, 710, "Category 3 removal rule", 54, { weight: 800, fill: C.navy, anchor: "middle" }) +
        ["Photograph every room first", "Remove soaked carpet pad & drywall", "Disinfect & dry framing with a pro"].map((line, i) => {
          const y = 804 + i * 136;
          return rect(166, y, 748, 104, C.sky, 22) + circle(226, y + 52, 26, C.blue) +
            text(226, y + 63, String(i + 1), 32, { fill: "#fff", weight: 800, anchor: "middle" }) +
            text(276, y + 65, line, 34, { weight: 700 });
        }).join(""));
    }
    o += S(null, 0.05, at("nofans") - 0.1, "Sewage backing up inside?", "Category 3 black water — 4 urgent steps");
    o += S("!", at("nofans") + 0.05, at("stop") - 0.1, "Do NOT turn on fans", "Airflow spreads sewage mist into clean rooms");
    o += S("2", at("stop") + 0.05, at("city") - 0.1, "Stop all water upstairs", "No toilets, sinks, showers, or washers");
    o += S("3", at("city") + 0.05, at("pro") - 0.1, "Call city sewer right now", "Ask for a report number & check claim deadline");
    o += S("4", at("pro") + 0.05, at("page") - 0.1, "Photo first, then remove", "Soaked carpet pad & drywall cannot be dried");
    o += address("sewer", during(t, at("nofans"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("City sewer backup?", 96, 940, 800).map((l, i) => text(W / 2, 650 + i * 110, l, 96, { weight: 800, anchor: "middle" })).join("") +
        wrap("100-city claim deadlines and 24/7 local cleanup crews", 46, 860, 500).map((l, i) => text(W / 2, 886 + i * 60, l, 46, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/sewer", 52, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber or restoration company. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
