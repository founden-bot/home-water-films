/* A failed sump pump flooding a basement, for a phone held upright: 4 steps in order before stepping in.
 * Safety order follows FEMA / American Red Cross electrical flood guidance, EPA 24-48 hour drying guidance,
 * and standard HO-3 water-backup endorsement rules. Top and bottom stay clear of YouTube Shorts overlays. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}
const no = (x, y, r, p) => p <= 0 ? "" : g(`opacity="${p}"`, circle(x, y, r, "none", `stroke="${C.hot}" stroke-width="18"`) + path(`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}`, C.hot, 18));
const bolt = (x, y, s, col = C.gas) => g(`transform="translate(${x} ${y}) scale(${s})"`, `<path d="M8 -36 L-18 4 H4 L-8 38 L22 -6 H0 Z" fill="${col}" stroke="${C.hot}" stroke-width="3" stroke-linejoin="round"/>`);

/** Basement cut open with sump pit, pump, discharge pipe, wall outlet, and rising water level (0..1). */
function basement(s) {
  const t = s.t, wl = s.water ?? 0.5;
  const wy = mix(1320, 1080, wl);
  let o = rect(-400, -400, 1900, 1740, "url(#wallG)") + rect(-400, 1320, 1900, 800, "#AEB8C4");
  // Concrete foundation walls and floor slab
  o += rect(80, 380, 44, 960, "#8C97A4") + rect(956, 380, 44, 960, "#8C97A4") + rect(80, 1310, 920, 44, "#8C97A4");
  // Wall electrical panel & low wall outlet on left
  o += rect(170, 620, 150, 210, "#9AA6B3", 12) + rect(184, 636, 122, 178, "#DDE3EA", 6);
  for (let r = 0; r < 4; r++) o += rect(202, 658 + r * 36, 86, 22, "#2B3440", 4);
  o += rect(190, 1020, 74, 110, "#FFFFFF", 10, `stroke="#9AA6B3" stroke-width="4"`) + circle(227, 1054, 14, "#39434F") + circle(227, 1096, 14, "#39434F");
  // Sump pit cut into floor on right (x 640..840, y 1310..1580)
  o += rect(630, 1310, 220, 260, "#4B5765", 10) + rect(646, 1310, 188, 244, "#D3DBE4", 6);
  // Water inside sump pit
  const pitY = mix(1490, 1316, Math.min(1, wl * 1.4));
  o += rect(646, pitY, 188, 1554 - pitY, C.waterLight, 0, `fill-opacity=".9"`);
  // Sump pump housing & discharge pipe going up
  o += rect(690, 1380, 96, 154, "#2B3440", 14) + rect(704, 1396, 68, 42, C.navy, 6);
  o += path("M738 1380 V880 H956", "#AEB8C4", 26) + path("M738 1380 V880 H956", "#DCE3EA", 16);
  // Float arm + ball (stuck against wall if s.stuck)
  const fy = s.stuck ? 1430 : 1350;
  o += path(`M786 1420 L824 ${fy}`, "#6B7683", 8) + circle(822, fy, 18, s.stuck ? C.hot : C.blue);
  // GFCI outlet above sump pit
  o += rect(790, 960, 74, 110, "#FFFFFF", 10, `stroke="${s.gfci ? C.blue : "#9AA6B3"}" stroke-width="${s.gfci ? 6 : 4}"`);
  o += rect(816, 1002, 22, 16, C.hot, 3) + rect(816, 1024, 22, 16, "#2B3440", 3);
  // Power cord from pump to GFCI
  o += path("M754 1380 Q806 1220 826 1068", "#2B3440", 8);
  // Standing floodwater across basement floor
  if (wl > 0.05) {
    const wave = Math.sin(t * 2.5) * 6;
    o += `<path d="M124 ${wy} Q340 ${wy - 10 + wave} 540 ${wy + wave} T956 ${wy} V1310 H124 Z" fill="${C.water}" fill-opacity=".52"/>`;
    o += path(`M124 ${wy} Q340 ${wy - 10 + wave} 540 ${wy + wave} T956 ${wy}`, "#FFFFFF", 6, `stroke-opacity=".6"`);
  }
  // Electrical shock hazard arcs near wet outlet
  if (s.shock > 0) {
    o += g(`opacity="${s.shock}"`, circle(227, 1075, 90, C.hot, `fill-opacity=".18"`) + bolt(227, 1010, 1.35) + bolt(310, 1110, 0.95));
  }
  return o;
}

film({
  tall: true,
  cover: 2.2,
  lines: [
    { id: "hook", text: "Sump pump stopped and water is rising in your basement? Do these four steps in order before you step in.", gap: 0.4 },
    { id: "shock", text: "First, stay out of standing water if outlets, cords, the furnace, or the breaker panel are wet. Water carries live current.", gap: 0.45 },
    { id: "check", text: "Second, only from dry ground, check if the GFCI outlet tripped, the breaker flipped, or the float switch wedged against the pit wall.", gap: 0.45 },
    { id: "stop", text: "Third, stop running the washer, dishwasher, and showers, and lift rugs and boxes off the wet floor.", gap: 0.4 },
    { id: "photos", text: "Fourth, photograph the water line on the wall before cleanup. Standard home insurance only covers sump backups if you added a water backup endorsement.", gap: 0.45 },
    { id: "dry", text: "Wet drywall and carpet need drying within twenty four to forty eight hours to stop mold.", gap: 0.4 },
    { id: "page", text: "Go to water damage repair dot now, slash sump, for flooded basement costs, coverage rules, and local drying help." },
  ],
  draw(t, at) {
    const [cx, cy, z] = camera(t, [
      [0, 540, 1060, 0.98],
      [at("shock", "", -0.2), 360, 1020, 1.32, 1.1],
      [at("check", "", -0.2), 740, 1210, 1.38, 1.2],
      [at("stop", "", -0.2), 540, 1060, 0.98, 0.9],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    const inWorld = t < at("stop") - 0.1;
    let o = "";
    if (inWorld) {
      const wl = t < at("check") ? mix(0.25, 0.72, clamp(t / (at("check") + 0.5))) : 0.68;
      const shock = during(t, at("shock", "outlets", -0.2), at("check") - 0.15);
      const gfci = t > at("check", "gfci", -0.2);
      let w = basement({ t, water: wl, shock, gfci, stuck: t > at("check", "float", -0.2) });
      if (t > at("shock", "outlets") && t < at("check") - 0.2) {
        w += ring(227, 1075, 72, t, z, C.hot) + label(goOut(t, at("shock", "outlets"), 0.4), 255, 1040, 340, 930, "Shock hazard", z, { size: 42, color: C.hot });
      }
      if (t > at("check", "gfci") && t < at("stop") - 0.2) {
        w += ring(827, 1015, 58, t, z) + label(goOut(t, at("check", "gfci"), 0.4), 790, 1015, 690, 940, "GFCI reset", z, { size: 40 });
      }
      if (t > at("check", "float") && t < at("stop") - 0.2) {
        w += ring(822, 1430, 52, t, z, C.hot) + label(goOut(t, at("check", "float"), 0.4), 800, 1430, 680, 1470, "Stuck float", z, { size: 40, color: C.hot });
      }
      o += world(cx, cy, z, w);
    }
    // Step 3: Stop adding water (clean vertical cards)
    const st = during(t, at("stop") - 0.15, at("photos") - 0.15);
    if (st > 0) {
      const items = [
        ["Stop washer & dishwasher", "washer"],
        ["Pause showers & drains", "showers"],
        ["Lift rugs & boxes off floor", "lift rugs"],
      ];
      o += g(`opacity="${st}"`, rect(0, 0, W, H, C.bg) + items.map(([lbl, word], i) => {
        const p = goOut(t, at("stop", word, -0.15), 0.4);
        if (p <= 0) return "";
        const y = 600 + i * 210;
        return g(`opacity="${p}" transform="translate(${(1 - p) * -40} 0)"`,
          rect(90, y, 900, 164, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
          circle(178, y + 82, 38, i < 2 ? C.hot : C.blue) +
          text(178, y + 98, i < 2 ? "!" : "↑", 44, { fill: "#fff", weight: 800, anchor: "middle" }) +
          text(244, y + 102, lbl, 52, { weight: 750 }));
      }).join(""));
    }
    // Step 4: Water line photo + HO-3 endorsement note
    const ph = during(t, at("photos") - 0.15, at("dry") - 0.15);
    if (ph > 0) {
      const ruleP = goOut(t, at("photos", "standard", -0.1), 0.45);
      o += g(`opacity="${ph}"`, rect(0, 0, W, H, C.bg) +
        // Wall water-line card
        rect(110, 560, 860, 400, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        rect(146, 770, 788, 154, C.waterLight, 14, `fill-opacity=".6"`) +
        path("M146 770 H934", C.blue, 8, `stroke-dasharray="18 12"`) +
        rect(200, 620, 44, 304, "#F5D042", 6, `stroke="#B28415" stroke-width="3"`) +
        [0, 1, 2, 3, 4, 5].map((i) => rect(200, 646 + i * 44, i % 2 ? 18 : 28, 4, "#39434F")).join("") +
        text(286, 706, "Photo water height first", 48, { weight: 780 }) +
        text(286, 756, "Before pumping or mopping", 36, { weight: 500, fill: C.muted }) +
        // Endorsement badge card
        (ruleP > 0 ? g(`opacity="${ruleP}" transform="translate(0 ${(1 - ruleP) * 32})"`,
          rect(110, 1000, 860, 260, C.sky, 34, `stroke="${C.blue}" stroke-width="4"`) +
          text(160, 1084, "HO-3 Policy Check", 46, { weight: 800, fill: C.navy }) +
          paragraph(160, 1146, "Sump backup needs a water-backup endorsement on most home policies.", 38, 760, { weight: 600, fill: C.ink })) : ""));
    }
    // 24-48 hour drying clock
    const dr = during(t, at("dry") - 0.15, at("page") - 0.15);
    if (dr > 0) {
      o += g(`opacity="${dr}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        circle(540, 720, 102, C.sky, `stroke="${C.blue}" stroke-width="12"`) +
        path("M540 720 V654 M540 720 L592 748", C.navy, 12) +
        text(540, 916, "24 to 48 hours", 80, { weight: 800, fill: C.hot, anchor: "middle" }) +
        text(540, 978, "EPA drying window to stop mold", 40, { weight: 600, fill: C.muted, anchor: "middle" }) +
        g(`transform="translate(360 1248) scale(0.58)"`, fan(0, 0, t, 1, -1)) +
        g(`transform="translate(720 1248) scale(0.58)"`, dryer(0, 0, t, 1)));
    }
    o += S(null, 0.05, at("shock") - 0.1, "Sump pump failed?", "4 first steps before you step into a flooded basement");
    o += S("!", at("shock") + 0.05, at("check") - 0.1, "Stay out if power is wet", "Outlets, cords, furnace, or breaker panel");
    o += S("2", at("check") + 0.05, at("stop") - 0.1, "Check from dry ground only", "GFCI outlet, breaker, and stuck float switch");
    o += S("3", at("stop") + 0.05, at("photos") - 0.1, "Stop adding water", "Pause washers and lift boxes off the floor");
    o += S("4", at("photos") + 0.05, at("dry") - 0.1, "Photo the water line first", "Check for a water-backup endorsement");
    o += S("!", at("dry") + 0.05, at("page") - 0.1, "Dry within 24 to 48 hours", "Wet drywall and carpet grow mold fast");
    o += address("sump", during(t, at("shock"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("Basement flooded?", 96, 940, 800).map((l, i) => text(W / 2, 650 + i * 110, l, 96, { weight: 800, anchor: "middle" })).join("") +
        wrap("Cleanup costs, insurance rules, and local drying help", 46, 860, 500).map((l, i) => text(W / 2, 886 + i * 60, l, 46, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/sump", 54, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber or restoration company. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
