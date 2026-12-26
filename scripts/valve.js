/* Finding the main water shutoff valve in 60 seconds during a burst pipe, for a phone held upright.
 * Uses kit.js's cut-open house and points to the 193-city /water-shutoff-emergency-numbers directory (/valve). */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}

film({
  tall: true,
  cover: 2.0,
  lines: [
    { id: "hook", text: "Burst pipe spraying water right now and you can't find the main shutoff? Check these three places first.", gap: 0.4 },
    { id: "spot1", text: "First, look on the front basement or crawl space wall facing the street, right where the main pipe enters the foundation.", gap: 0.45 },
    { id: "spot2", text: "On a slab home, check near the water heater, inside the garage wall, or in a ground floor utility closet.", gap: 0.4 },
    { id: "close", text: "Turn a round wheel clockwise until it stops. For a lever handle, turn it a quarter turn so it sits across the pipe.", gap: 0.45 },
    { id: "stuck", text: "Valve stuck? Stop. Forcing an old valve can snap the pipe. Your city water department can shut the water off at the street curb box, day or night.", gap: 0.45 },
    { id: "drain", text: "Once the water stops, open the lowest faucet in the house to drain the pressure out of the pipes.", gap: 0.4 },
    { id: "page", text: "Need your city's emergency street shutoff number or a local plumber? Go to water damage repair dot now, slash valve." },
  ],
  draw(t, at) {
    const shut = go(t, at("close", "clockwise", -0.2), 1.5);
    const live = 1 - shut;
    const taps = t >= at("drain", "open", -0.2) ? 1 : 0;
    const drainWater = taps ? 1 - go(t, at("drain", "drain", -0.1), 1.6) : 1;
    const [cx, cy, z] = camera(t, [
      [0, 960, 860, 0.56],
      [at("spot1", "", -0.2), 740, 1080, 1.45, 1.2],
      [at("spot2", "", -0.2), 1530, 1140, 1.28, 1.2],
      [at("close", "", -0.2), 740, 1080, 1.85, 1.1],
      [at("stuck", "street", -0.2), -90, 1060, 1.38, 1.3],
      [at("drain", "", -0.2), 1250, 1160, 1.45, 1.1],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    const inPage = t > at("page") - 0.1;
    let o = "";
    if (!inPage) {
      let w = house({ t, live, main: shut, burst: live, taps, water: drainWater, meter: t > at("stuck", "curb box") ? go(t, at("stuck", "curb box"), 0.8) : 0 });
      if (t > at("spot1", "front") && t < at("spot2") - 0.1) {
        w += ring(740, 1080, 74, t, z, C.hot) + label(goOut(t, at("spot1", "front"), 0.4), 740, 1030, 710, 910, "Front basement wall", z, { size: 38 });
      }
      if (t > at("spot2", "water heater") && t < at("close") - 0.1) {
        w += ring(1535, 1180, 94, t, z) + label(goOut(t, at("spot2", "water heater"), 0.4), 1535, 1100, 1480, 970, "Near water heater", z, { size: 38 });
      }
      if (t > at("close", "clockwise") && t < at("stuck") - 0.1) {
        w += turn(740, 1080, 96, -150, 60, clamp((t - at("close", "clockwise")) / 1.4), C.blue);
      }
      if (t > at("stuck", "street") && t < at("drain") - 0.1) {
        w += ring(-100, 1080, 88, t, z, C.blue) + label(goOut(t, at("stuck", "street"), 0.4), -90, 1010, 40, 880, "Street curb box", z, { size: 42 });
      }
      if (t > at("drain", "open") && t < at("page") - 0.1) {
        w += ring(1250, 1140, 72, t, z) + label(goOut(t, at("drain", "open"), 0.4), 1250, 1100, 1180, 980, "Lowest faucet", z, { size: 38 });
      }
      o += world(cx, cy, z, w);
    }
    o += S(null, 0.05, at("spot1") - 0.1, "Burst pipe right now?", "Find your main water valve in 60 seconds");
    o += S("1", at("spot1") + 0.05, at("spot2") - 0.1, "Front wall facing the street", "Basement or crawl space where the pipe enters");
    o += S("2", at("spot2") + 0.05, at("close") - 0.1, "Near water heater or garage", "Common spots on slab-foundation homes");
    o += S("3", at("close") + 0.05, at("stuck") - 0.1, "Wheel clockwise, lever across", "Turn clockwise to close, or 90° across pipe");
    o += S("!", at("stuck") + 0.05, at("drain") - 0.1, "Stuck valve? Don't force it", "Your city utility shuts it off at the street");
    o += S("4", at("drain") + 0.05, at("page") - 0.1, "Open the lowest faucet", "Drains leftover pressure out of the pipes");
    o += address("valve", during(t, at("spot1"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 400, 128) +
        wrap("Valve stuck or pipe burst?", 94, 940, 800).map((l, i) => text(W / 2, 660 + i * 108, l, 94, { weight: 800, anchor: "middle" })).join("") +
        wrap("193 US city 24/7 street shutoff numbers and local plumbers", 48, 860, 500).map((l, i) => text(W / 2, 890 + i * 62, l, 48, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/valve", 54, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
