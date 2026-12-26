/* Water damage insurance claim proof: 5 things to photograph before cleanup starts, for a phone held upright.
 * Grounded in HO-3 policy mitigation duties, CLUE zero-payout inquiry risk, and EPA 24-48h drying guidance. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}

/** Crisp viewfinder frame around a card to evoke taking a claim photo. */
function viewfinder(x, y, w, h, col = C.blue) {
  const c = 44;
  return path(`M${x} ${y + c} V${y} H${x + c}`, col, 10) + path(`M${x + w - c} ${y} H${x + w} V${y + c}`, col, 10) +
    path(`M${x} ${y + h - c} V${y + h} H${x + c}`, col, 10) + path(`M${x + w - c} ${y + h} H${x + w} V${y + h - c}`, col, 10);
}

film({
  tall: true,
  cover: 2.0,
  lines: [
    { id: "hook", text: "Before anyone rips out wet drywall after a leak, take these five proofs — or your insurance claim can shrink fast.", gap: 0.4 },
    { id: "part", text: "One: photograph and keep the exact part that failed — the split pipe, burst supply hose, or cracked valve. Adjusters look for sudden failure.", gap: 0.45 },
    { id: "line", text: "Two: hold a tape measure against the wall and photograph the exact height of the water line before mopping.", gap: 0.4 },
    { id: "rooms", text: "Three: take wide shots of every wet room, then close-ups of baseboards, flooring, and damaged items before throwing anything out.", gap: 0.45 },
    { id: "deduct", text: "Four: compare your estimated dryout cost against your deductible before calling your insurer. Even a zero payout call can sit on your claim history.", gap: 0.45 },
    { id: "mitigate", text: "Five: start drying within twenty four to forty eight hours and save every receipt. Your policy requires you to stop further damage.", gap: 0.4 },
    { id: "page", text: "Check your local dryout cost against your deductible at water damage repair dot now, slash claim." },
  ],
  draw(t, at) {
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    // Hook overview card
    const hk = during(t, 0, at("part") - 0.15);
    if (hk > 0) {
      o += g(`opacity="${hk}"`, rect(110, 580, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        ["1. Keep the broken part", "2. Measure the water line", "3. Wide + close-up rooms", "4. Check deductible first", "5. Save drying receipts"].map((s, i) => {
          const p = goOut(t, 0.4 + i * 0.28, 0.35);
          return p <= 0 ? "" : g(`opacity="${p}" transform="translate(${(1 - p) * -28} 0)"`,
            circle(196, 684 + i * 124, 30, C.sky) + text(196, 697 + i * 124, String(i + 1), 36, { fill: C.blue, weight: 800, anchor: "middle" }) +
            text(254, 698 + i * 124, s.slice(3), 48, { weight: 700 }));
        }).join(""));
    }
    // 1. Keep the failed pipe/part
    const s1 = during(t, at("part") - 0.15, at("line") - 0.15);
    if (s1 > 0) {
      o += g(`opacity="${s1}"`, rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        viewfinder(190, 630, 700, 440, C.blue) +
        // Split copper pipe illustration
        path("M250 850 H830", "#A86C40", 54) + path("M250 850 H830", "#D79C70", 42) +
        `<ellipse cx="540" cy="850" rx="76" ry="30" fill="#D79C70" stroke="#A86C40" stroke-width="5"/>` +
        path("M484 846 l28 -14 l26 20 l28 -16 l26 12", C.hot, 11) +
        text(540, 1168, "Do NOT throw away the failed part", 46, { weight: 780, fill: C.hot, anchor: "middle" }) +
        text(540, 1226, "Proves sudden vs. gradual damage", 36, { weight: 500, fill: C.muted, anchor: "middle" }));
    }
    // 2. Tape measure + water line
    const s2 = during(t, at("line") - 0.15, at("rooms") - 0.15);
    if (s2 > 0) {
      o += g(`opacity="${s2}"`, rect(110, 560, 860, 740, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        rect(170, 620, 740, 480, "url(#wallG)", 20) +
        rect(170, 900, 740, 200, C.waterLight, 0, `fill-opacity=".68"`) +
        path("M170 900 H910", C.blue, 8, `stroke-dasharray="20 12"`) +
        rect(250, 670, 64, 430, "#F5D042", 8, `stroke="#B28415" stroke-width="4"`) +
        Array.from({ length: 8 }, (_, i) => rect(250, 700 + i * 48, i % 2 ? 26 : 42, 5, "#2B3440")).join("") +
        text(364, 864, "Water line height", 52, { weight: 800, fill: C.navy }) +
        viewfinder(196, 646, 688, 428, C.blue) +
        text(540, 1188, "Shoot before mopping or pumping", 44, { weight: 700, anchor: "middle" }));
    }
    // 3. Wide + close-up photo grid
    const s3 = during(t, at("rooms") - 0.15, at("deduct") - 0.15);
    if (s3 > 0) {
      const boxes = [
        [150, 610, 370, 280, "Wide room shot"],
        [560, 610, 370, 280, "Wet baseboards"],
        [150, 930, 370, 280, "Flooring & carpet"],
        [560, 930, 370, 280, "Damaged items"],
      ];
      o += g(`opacity="${s3}"`, boxes.map(([x, y, w, h, lbl], i) => {
        const p = goOut(t, at("rooms") + i * 0.45, 0.35);
        return p <= 0 ? "" : g(`opacity="${p}"`, rect(x, y, w, h, C.card, 26, `stroke="${C.blue}" stroke-width="4" filter="url(#lift2)"`) +
          rect(x + 24, y + 24, w - 48, h - 104, C.sky, 14) +
          circle(x + w / 2, y + 24 + (h - 104) / 2, 34, C.blue) +
          path(`M${x + w / 2 - 16} ${y + 24 + (h - 104) / 2} l11 12 l22 -24`, "#fff", 8) +
          text(x + w / 2, y + h - 30, lbl, 34, { weight: 750, anchor: "middle" }));
      }).join(""));
    }
    // 4. Deductible vs dryout cost bar
    const s4 = during(t, at("deduct") - 0.15, at("mitigate") - 0.15);
    if (s4 > 0) {
      const bar = goOut(t, at("deduct", "compare", -0.1), 0.7);
      const warn = goOut(t, at("deduct", "zero payout", -0.1), 0.45);
      o += g(`opacity="${s4}"`, rect(110, 560, 860, 420, C.card, 36, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        text(166, 650, "Your deductible", 42, { weight: 700, fill: C.muted }) +
        rect(166, 678, 748, 56, "#E6EBF1", 28) + rect(166, 678, 340 * bar, 56, C.navy, 28) +
        text(166, 816, "Estimated dryout & repair", 42, { weight: 700, fill: C.muted }) +
        rect(166, 844, 748, 56, "#E6EBF1", 28) + rect(166, 844, 650 * bar, 56, C.blue, 28) +
        (warn > 0 ? g(`opacity="${warn}" transform="translate(0 ${(1 - warn) * 30})"`,
          rect(110, 1020, 860, 250, "#FDECE6", 34, `stroke="${C.hot}" stroke-width="4"`) +
          text(164, 1102, "Avoid $0-payout inquiries", 46, { weight: 800, fill: C.hot }) +
          paragraph(164, 1164, "Even an unpaid claim inquiry can appear on your CLUE history for years.", 36, 750, { weight: 600, fill: C.ink })) : ""));
    }
    // 5. Mitigate within 24-48h + save receipts
    const s5 = during(t, at("mitigate") - 0.15, at("page") - 0.15);
    if (s5 > 0) {
      o += g(`opacity="${s5}"`, rect(110, 580, 860, 680, C.card, 40, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        circle(540, 810, 120, C.sky, `stroke="${C.blue}" stroke-width="14"`) +
        path("M540 810 V734 M540 810 L602 842", C.navy, 14) +
        text(540, 1024, "24 to 48 hours", 82, { weight: 800, fill: C.blue, anchor: "middle" }) +
        paragraph(540, 1102, "Start drying and keep every receipt to meet your policy's duty to mitigate.", 40, 760, { weight: 600, fill: C.muted, anchor: "middle" }));
    }
    o += S(null, 0.05, at("part") - 0.1, "Water damage claim?", "5 proofs to capture before cleanup starts");
    o += S("1", at("part") + 0.05, at("line") - 0.1, "Keep the broken part", "Split pipe, burst hose, or cracked valve");
    o += S("2", at("line") + 0.05, at("rooms") - 0.1, "Measure the water line", "Hold a tape measure on the wall before mopping");
    o += S("3", at("rooms") + 0.05, at("deduct") - 0.1, "Wide rooms + close-ups", "Photo baseboards, floors, and wet items first");
    o += S("4", at("deduct") + 0.05, at("mitigate") - 0.1, "Check deductible math first", "Before opening a claim on your history");
    o += S("5", at("mitigate") + 0.05, at("page") - 0.1, "Dry fast & save receipts", "24 to 48 hour window stops mold");
    o += address("claim", during(t, at("part"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 400, 128) +
        wrap("Claim or pay cash?", 102, 940, 800).map((l, i) => text(W / 2, 680 + i * 114, l, 102, { weight: 800, anchor: "middle" })).join("") +
        wrap("Compare local dryout cost vs. deductible and reach local help", 48, 860, 500).map((l, i) => text(W / 2, 820 + i * 62, l, 48, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1090) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/claim", 54, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not an insurer or restoration company. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1270 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
