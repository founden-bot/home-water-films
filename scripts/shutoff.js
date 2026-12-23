/* How to shut off the water to a house: where the main valve is, how each kind closes, and what to do when it will not. */
film({
  cover: 1.5,
  lines: [
    { id: "hook", text: "Water running where it shouldn't? One valve stops all of it. Here is where to find it, and how to close it." },
    { id: "where", text: "It is usually where the water pipe comes into the house. In a basement or crawl space, look by the front wall." },
    { id: "garage", text: "No basement? Look in the garage, or near the water heater." },
    { id: "warm", text: "In warmer places it is often outside, on a wall, or near the water meter.", gap: 0.6 },
    { id: "round", text: "Now close it. A round handle turns clockwise until it stops. That can take several turns." },
    { id: "lever", text: "A lever needs only a quarter turn. Go slowly, until it sits across the pipe.", gap: 0.6 },
    { id: "stuck", text: "If it won't move, don't force it. Old valves can break. Call a plumber, or your water company's emergency number.", gap: 0.6 },
    { id: "meter", text: "There is often a second valve at the meter by the street, on the house side. Some water companies let you close it in an emergency. Others allow only their own crew. So ask yours before you need it.", gap: 0.6 },
    { id: "check", text: "Then open a faucet. When the water stops, you know the valve works." },
    { id: "drain", text: "To empty the pipes, open one faucet upstairs, and one at the lowest level." },
    { id: "heater", text: "If you do empty them, switch off an electric water heater at its breaker, and turn a gas one down to pilot.", gap: 0.6 },
    { id: "page", text: "Valve stuck, or leaking? What a repair costs, and a number for a local plumber, are at water damage repair dot now, slash shutoff." },
  ],
  draw(t, at) {
    const [cx, cy, z] = camera(t, [
      [0, 640, 640, 0.76], [at("where", "", -0.3), 800, 820, 0.92, 1.4], [at("where", "basement", -0.3), 830, 1090, 1.6, 1.3],
      [at("garage", "", -0.2), 1560, 880, 1.0, 1.4], [at("warm", "", -0.2), 330, 960, 1.12, 1.6],
      [at("meter", "", -0.4), -20, 1010, 1.2, 0.1], [at("check", "", -0.3), 1180, 700, 1.5, 1.7], [at("drain", "", -0.3), 1010, 660, 0.74, 1.5], [at("heater", "", -0.3), 1400, 1080, 1.35, 1.3],
    ]);
    const main = t > at("round") ? 1 : 0, kind = "round";
    const openTap = go(t, at("check", "open"), 0.3), stop = go(t, at("check", "when", 0.1), 1.2), drained = go(t, at("drain", "one faucet upstairs"), 2.6);
    const near = t < at("round") - 0.2 || t > at("meter") - 0.5; let o = "";
    if (near) {
      let w = house({ t, kind, main, live: main ? 1 - Math.max(drained, 0) : 1, still: t > at("check", "when", 1.3) ? at("check", "when", 1.3) : 0, taps: Math.max(openTap * (t < at("drain") ? 1 : 0), go(t, at("drain", "open one"), 0.4)), water: t < at("drain") ? 1 - stop : (1 - drained), burst: t < at("garage") ? goOut(t, 0, 2.5) * 0.4 + 0.6 : 0, meter: 0 });
      if (t > at("where", "where", -0.1) && t < at("garage")) w += ring(740, 1080, 78, t, z, C.blue) + label(goOut(t, at("where", "where the"), 0.5), 790, 1050, 900, 1010, "Main valve", z);
      if (t > at("garage") - 0.1 && t < at("warm")) w += ring(1790, 800, 44, t, z, C.blue) + label(goOut(t, at("garage", "garage"), 0.5), 1826, 776, 1880, 700, "In the garage", z) + ring(1535, 1200, 120, t, z, C.blue) + label(goOut(t, at("garage", "near"), 0.5), 1640, 1160, 1720, 1100, "By the water heater", z);
      if (t > at("garage") - 0.4 && t < at("warm") + 1) w += path("M1790 930 V560", "#AEB8C4", 18) + path("M1790 930 V560", C.water, 12) + valveSmall(1790, 800);
      if (t > at("warm") - 0.1 && t < at("round")) w += ring(552, 880, 52, t, z, C.blue) + label(goOut(t, at("warm", "on a wall"), 0.5), 520, 850, 440, 780, "On an outside wall", z) + ring(-100, 1080, 130, t, z, C.blue) + label(goOut(t, at("warm", "near"), 0.5), -20, 980, 90, 860, "By the meter", z);
      if (t > at("meter") - 0.2 && t < at("check")) w += label(goOut(t, at("meter", "second valve"), 0.5), 2, 1086, 90, 850, "House side: yours, if there is one", z) + label(goOut(t, at("meter", "house side", 0.4), 0.5), -206, 1086, -300, 850, "Street side: leave it alone", z, { color: "#5B6472" }) + ring(2, 1086, 44, t, z, C.blue);
      if (t > at("heater") - 0.1 && t < at("page")) w += ring(1535, 1218, 140, t, z, C.blue);
      o += world(cx, cy, z, w);
    }
    // The two handles, close up
    const h = during(t, at("round") - 0.3, at("meter") - 0.5);
    if (h > 0) {
      const lev = go(t, at("lever") - 0.35, 0.6), rot = go(t, at("round", "turns clockwise"), 2.4), q = go(t, at("lever", "go slowly", -0.2), 2.2), stuck = t > at("stuck") - 0.1, shake = stuck && t < at("stuck", "old") ? Math.sin(t * 34) * 0.012 : 0;
      const one = (x, kd, p, dim) => g(`transform="translate(${x} 440) scale(2.5)"`, rect(-15, -230, 30, 540, "url(#pipeV)") + valve(0, 0, kd, p, { color: C.hot }) + (dim > 0 ? rect(-150, -190, 300, 400, C.bg, 0, `fill-opacity="${0.72 * dim}"`) : ""));
      o += sheet(h) + g(`opacity="${h}"`, one(560, "round", stuck ? 0.18 + shake : rot * 1.2, stuck ? 0 : lev) + one(1360, "lever", stuck ? 0.1 + shake : q, stuck ? 0 : 1 - lev) + text(490, 110, "Round handle", 48, { weight: 800, anchor: "end", opacity: stuck ? 1 : 1 - 0.7 * lev }) + text(1290, 110, "Lever", 48, { weight: 800, anchor: "end", opacity: stuck ? 1 : 0.3 + 0.7 * lev }) +
        (stuck ? "" : (t > at("round", "clockwise", -0.3) && lev < 0.5 ? turn(560, 440, 205, -140, 60, clamp((t - at("round", "clockwise", -0.3)) / 1.6), C.blue) : "") + (lev > 0.5 && t > at("lever", "quarter", -0.2) ? turn(1360, 440, 350, -84, -10, clamp((t - at("lever", "quarter", -0.2)) / 1.4), C.blue) : "")));
    }
    const S = (n, a, b, hd, s) => step(span(t, a, b, 0.45), n, hd, s);
    o += S(null, 0.25, at("where") - 0.1, "How to shut off the water to your house", "One valve stops all of it");
    o += S("1", at("where", "where"), at("garage"), "Find the main valve", "Where the pipe comes in, by the front wall");
    o += S("1", at("garage", "look"), at("warm"), "No basement?", "Garage, or near the water heater");
    o += S("1", at("warm", "outside", -0.3), at("round") - 0.1, "Warm climate: look outside", "On a wall, or near the meter");
    o += S("2", at("round", "a round"), at("lever"), "Clockwise until it stops", "It can take several turns");
    o += S("2", at("lever", "quarter", -0.4), at("stuck"), "A quarter turn, slowly", "Across the pipe is closed");
    o += S("!", at("stuck"), at("meter") - 0.1, "Won't move? Don't force it.", "Call a plumber, or your water company's emergency number");
    o += S("!", at("meter", "some water"), at("check"), "At the meter: ask first", "Some companies allow it in an emergency, others only their own crew");
    o += S("3", at("check", "open"), at("drain"), "Open a faucet to check", "When the water stops, the valve works");
    o += S("4", at("drain", "open"), at("heater"), "Empty the pipes", "One faucet upstairs, one at the lowest level");
    o += S("5", at("heater", "switch"), at("page"), "Then the water heater", "Electric: breaker off. Gas: down to pilot.");
    o += address("shutoff", during(t, at("where"), at("page") - 0.4));
    return o + closing(t, at("page", "", -0.25), "shutoff", "Valve stuck, or leaking?", "What a repair costs, and a number for a local plumber", "WaterDamageRepair.Now is not a plumber. The number connects you to independent local companies. If your home has fire sprinklers, leave their pipe on.");
  },
});
