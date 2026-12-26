/* Gas water heater blinking status light & tankless error codes, for a phone held upright.
 * Grounded in verified US maker manuals (Honeywell/Resideo WV8840, Bradford White ICON, Rheem, A. O. Smith,
 * Navien, Rinnai) compiled on /tools/water-heater-codes. Zero phone numbers; CallScaler-compliant. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}

/** Close-up of a gas control valve box with animated blinking LED. */
function gasValveBox(s) {
  const t = s.t, lit = s.lit ?? false, col = s.ledColor ?? C.blue;
  let o = rect(140, 560, 800, 720, "#39434F", 40, `filter="url(#lift)"`) + rect(170, 590, 740, 660, "#2B3440", 28);
  // Brand plate header
  o += rect(210, 626, 660, 74, "#1F2731", 14) + text(540, 675, "GAS CONTROL VALVE", 32, { mono: true, weight: 700, fill: "#C9D1DA", anchor: "middle", spacing: 2 });
  // Status LED window
  o += rect(250, 748, 220, 140, "#161D26", 18, `stroke="#566270" stroke-width="4"`);
  if (lit) {
    o += circle(360, 804, 48, col, `fill-opacity=".28"`) + circle(360, 804, 24, col);
  } else {
    o += circle(360, 804, 22, "#4B5765");
  }
  o += text(360, 868, "STATUS", 22, { mono: true, weight: 700, fill: "#AEB8C4", anchor: "middle" });
  // Temperature dial on right
  o += circle(690, 860, 118, "#1F2731", `stroke="#6B7683" stroke-width="6"`) + circle(690, 860, 92, "#39434F");
  o += rect(678, 774, 24, 90, C.hot, 10) + circle(690, 860, 22, "#1F2731");
  o += text(588, 764, "HOT", 22, { weight: 700, fill: C.hot }) + text(760, 764, "LOW", 22, { weight: 700, fill: "#C9D1DA" });
  // Status code label badge at bottom of valve
  o += rect(220, 1040, 640, 150, "#1F2731", 18, `stroke="#4B5765" stroke-width="3"`);
  o += text(540, 1106, s.badgeHead ?? "Count the flashes in each pause", 34, { weight: 750, fill: "#FFFFFF", anchor: "middle" });
  o += text(540, 1158, s.badgeSub ?? "1 flash = normal · 2+ = fault lockout", 28, { weight: 500, fill: "#AEB8C4", anchor: "middle" });
  return o;
}

film({
  tall: true,
  cover: 2.0,
  lines: [
    { id: "hook", text: "No hot water and the light on your gas water heater is blinking? Count the flashes before you touch the dial.", gap: 0.4 },
    { id: "gas", text: "First, sniff for gas. If you smell rotten eggs, do not touch any switch or knob — leave the house and call nine one one from outside.", gap: 0.45 },
    { id: "count", text: "No gas smell? Watch the status light on the gas valve for ten seconds and count the flashes between pauses.", gap: 0.45 },
    { id: "patterns", text: "One slow flash usually means normal standby. Two, four, five, or seven flashes point to a weak thermopile, overheat lockout, sensor fault, or failed gas valve.", gap: 0.45 },
    { id: "tankless", text: "On a tankless unit, write down the two digit code on the screen — like eleven for ignition failure or twelve for flame loss.", gap: 0.45 },
    { id: "page", text: "Match your exact flash count or error code from the maker's manual at water damage repair dot now, slash codes." },
  ],
  draw(t, at) {
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    // Hook + count scenes: animated gas control valve
    const inValve = t < at("gas") - 0.15 || (t > at("count") - 0.15 && t < at("patterns") - 0.15);
    if (inValve) {
      const counting = t >= at("count") - 0.15;
      const phase = (t % 2.2);
      const lit = counting ? (phase < 0.25 || (phase > 0.45 && phase < 0.7) || (phase > 0.9 && phase < 1.15)) : (t % 1.2 < 0.55);
      o += gasValveBox({
        t,
        lit,
        ledColor: counting ? C.hot : C.blue,
        badgeHead: counting ? "Count flashes between pauses" : "Status LED is blinking",
        badgeSub: counting ? "Example: 3 flashes · pause · 3 flashes" : "Watch for 10 seconds before resetting",
      });
    }
    // Gas smell safety card
    const gs = during(t, at("gas") - 0.15, at("count") - 0.15);
    if (gs > 0) {
      o += g(`opacity="${gs}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 580, 860, 680, "#FDECE6", 40, `stroke="${C.hot}" stroke-width="5" filter="url(#lift)"`) +
        circle(540, 770, 96, C.hot) + text(540, 804, "!", 110, { fill: "#fff", weight: 800, anchor: "middle" }) +
        text(540, 960, "Smell rotten eggs?", 66, { weight: 800, fill: C.hot, anchor: "middle" }) +
        paragraph(540, 1044, "Do NOT flip switches or turn dials. Leave the house and call 911 or your gas utility from outside.", 40, 740, { weight: 600, fill: C.ink, anchor: "middle" }));
    }
    // Flash pattern table
    const pt = during(t, at("patterns") - 0.15, at("tankless") - 0.15);
    if (pt > 0) {
      const rows = [
        ["1 flash", "Normal standby (heartbeat)", C.ok, "one slow"],
        ["2 flashes", "Weak thermopile voltage", C.blue, "two"],
        ["4–5 flashes", "Overheat or sensor fault", C.hot, "four"],
        ["7 flashes", "Gas control valve failure", C.hot, "seven"],
      ];
      o += g(`opacity="${pt}"`, rect(0, 0, W, H, C.bg) + rows.map(([cnt, desc, col, word], i) => {
        const p = goOut(t, at("patterns", word, -0.15), 0.35);
        if (p <= 0) return "";
        const y = 560 + i * 190;
        return g(`opacity="${p}" transform="translate(${(1 - p) * -32} 0)"`,
          rect(90, y, 900, 156, C.card, 30, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
          rect(126, y + 34, 240, 88, col, 44) +
          text(246, y + 92, cnt, 38, { fill: "#fff", weight: 800, anchor: "middle" }) +
          text(400, y + 92, desc, 40, { weight: 700 }));
      }).join(""));
    }
    // Tankless digital code display
    const tk = during(t, at("tankless") - 0.15, at("page") - 0.15);
    if (tk > 0) {
      const p2 = goOut(t, at("tankless", "twelve", -0.1), 0.4);
      o += g(`opacity="${tk}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 560, 860, 320, "#1F2731", 36, `stroke="#566270" stroke-width="4" filter="url(#lift)"`) +
        text(540, 646, "TANKLESS DISPLAY", 28, { mono: true, weight: 700, fill: "#AEB8C4", anchor: "middle", spacing: 2 }) +
        rect(220, 680, 260, 146, "#0F172A", 18, `stroke="${C.hot}" stroke-width="4"`) +
        text(350, 782, "11", 92, { mono: true, weight: 700, fill: C.hot, anchor: "middle" }) +
        rect(600, 680, 260, 146, "#0F172A", 18, `stroke="${C.blue}" stroke-width="4"`) +
        text(730, 782, "12", 92, { mono: true, weight: 700, fill: C.waterLight, anchor: "middle" }) +
        rect(110, 920, 860, 320, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
        text(168, 1020, "Code 11 · Ignition failure", 46, { weight: 780, fill: C.hot }) +
        text(168, 1076, "Check gas supply valve & igniter", 36, { weight: 500, fill: C.muted }) +
        (p2 > 0 ? g(`opacity="${p2}"`,
          text(168, 1158, "Code 12 · Flame loss", 46, { weight: 780, fill: C.blue }) +
          text(168, 1212, "Check venting, flame rod, or gas pressure", 36, { weight: 500, fill: C.muted })) : ""));
    }
    o += S(null, 0.05, at("gas") - 0.1, "Water heater blinking?", "Count the flashes before you touch the dial");
    o += S("!", at("gas") + 0.05, at("count") - 0.1, "Sniff for gas first", "Rotten-egg smell? Leave & call 911 outside");
    o += S("2", at("count") + 0.05, at("patterns") - 0.1, "Count flashes for 10 seconds", "Note the count between pauses");
    o += S("3", at("patterns") + 0.05, at("tankless") - 0.1, "Common gas-valve blink codes", "Honeywell, Bradford White, Rheem & A. O. Smith");
    o += S("4", at("tankless") + 0.05, at("page") - 0.1, "Tankless unit? Note the code", "Navien, Rinnai & Rheem digital fault codes");
    o += address("codes", during(t, at("gas"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("Decode your fault code", 92, 940, 800).map((l, i) => text(W / 2, 650 + i * 106, l, 92, { weight: 800, anchor: "middle" })).join("") +
        wrap("Exact maker manual charts and a local plumber if locked out", 46, 860, 500).map((l, i) => text(W / 2, 886 + i * 60, l, 46, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/codes", 52, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber or maker. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
