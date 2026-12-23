/* Water heater leaking from the bottom: what to shut off first, then where it comes from. */
film({
  cover: 1.5,
  lines: [
    { id: "hook", text: "Water under your water heater? Shut two things off first. Then find out where it comes from." },
    { id: "gas", text: "First, the heat. On a gas heater, turn the control on the front to Off. Then close the valve on the gas pipe, so it sits across the pipe." },
    { id: "smell", text: "If you smell gas, don't touch a switch. Get everyone out, and call the gas company from outside.", gap: 0.5 },
    { id: "electric", text: "On an electric heater, switch off its breaker. It's a double one, usually marked water heater." },
    { id: "wet", text: "If you would have to stand in water to reach the panel, stay away from it and call your electric company.", gap: 0.5 },
    { id: "cold", text: "Second, the water. Find the valve on the cold pipe going into the top of the tank." },
    { id: "round", text: "A round handle turns clockwise until it stops. A lever turns until it sits across the pipe.", gap: 0.6 },
    { id: "dry", text: "Now dry the tank and the floor, and watch where the water comes back." },
    { id: "drain", text: "If it drips from the drain valve near the floor, that valve can be tightened or replaced." },
    { id: "relief", text: "If it runs out of the pipe on the side, the relief valve has opened, or it has failed. Never plug that pipe." },
    { id: "top", text: "If it runs down from the top, a fitting up there is leaking.", gap: 0.5 },
    { id: "tank", text: "But if it seeps out of the tank itself, the tank has rusted through. That can't be repaired. The heater has to be replaced.", gap: 0.5 },
    { id: "serial", text: "Before you pay for a new one, read the serial number on its label. Many tanks have a warranty of six years or more." },
    { id: "page", text: "Type it in at water damage repair dot now, slash leak. You'll see how old your heater is, if the maker's warranty still runs, and a number for a local plumber." },
  ],
  draw(t, at) {
    const GX = 960, EX = 3300, PX = 2560; // gas heater, electric heater, breaker panel
    const [cx, cy, z] = camera(t, [
      [0, GX - 400, 660, 1.14], [at("gas", "", -0.3), GX - 30, 690, 2.3, 1.3], [at("gas", "then", -0.1), GX - 300, 520, 2.1, 1.1], [at("smell", "", -0.2), GX - 170, 560, 1.35, 1.1],
      [at("electric", "", -0.35), PX + 330, 520, 1.12, 1.5], [at("electric", "breaker"), PX + 165, 470, 1.9, 1.1], [at("wet", "", -0.1), PX + 330, 600, 1.15, 1],
      [at("cold", "", -0.35), EX - 60, 420, 1.05, 1.2], [at("cold", "valve", 0.2), EX + 120, 210, 2.2, 1.2],
      [at("dry", "", -0.4), EX, 620, 1.05, 1.3], [at("drain", "", -0.1), EX + 40, 800, 2.1, 1.1], [at("relief", "", -0.1), EX + 120, 660, 1.35, 1.1], [at("top", "", -0.1), EX - 20, 290, 1.75, 1.1],
      [at("tank", "", -0.2), EX - 40, 780, 1.7, 1.2], [at("serial", "", -0.2), EX + 30, 590, 2.7, 1.3],
    ]);
    const dial = go(t, at("gas", "turn", 0.35), 1.1), brk = go(t, at("electric", "switch off", 0.3), 0.35);
    const lever = t > at("round", "lever", -0.35), shutRound = go(t, at("round", "turns clockwise", 0), 1.5), shutLever = go(t, at("round", "until it sits", -0.1), 0.9);
    const closed = t > at("dry") ? 1 : lever ? shutLever : shutRound;
    // Before the search the floor is wet; it is dried, then the water comes back from one place at a time
    const wetness = 1 - go(t, at("dry", "dry", 0.2), 1.6), tw = (a) => goOut(t, a, 3.2);
    const on = (id, end) => t > at(id) - 0.1 && t < end;
    const drainOn = on("drain", at("relief")), reliefOn = on("relief", at("top")), topOn = on("top", at("tank")), tankOn = t > at("tank");
    let w = rect(-900, -600, 6200, 1530, "url(#wallG)") + rect(-900, 930, 6200, 700, C.floor) + rect(-900, 918, 6200, 14, "#CBD4DD");
    for (let i = 0; i < 24; i++) w += rect(-900 + i * 260, 932, 3, 700, "rgba(27,42,59,.045)");
    // The gas heater and its water
    if (seen(cx, z, GX, 480)) w += puddle(GX + 30, 960, 330, 42, goOut(t, 0, 3) * 0.25 + 0.75) + heater(GX, { kind: "gas", dial, gasValve: go(t, at("gas", "so it sits", -0.5), 0.9), cold: 0, coldKind: "round" });
    if (seen(cx, z, GX, 480)) w += [[GX - 70, 0], [GX + 60, 0.5]].map(([x, ph]) => drip(x, 912, 946, t, { phase: ph, size: 0.9 })).join("");
    if (t > at("gas") - 0.2 && t < at("gas", "then")) w += ring(GX - 46, 704, 52, t, z, C.blue) + label(span(t, at("gas", "control", 0.2), at("gas", "then")), GX - 5, 730, GX + 130, 790, "Gas control", z);
    // The panel, the electric heater and its water
    if (seen(cx, z, PX + 165, 200)) w += breakerPanel(PX, 240, brk);
    if (t > at("electric", "breaker", -0.2) && t < at("wet")) w += ring(PX + 109, 498, 70, t, z, C.blue);
    if (t > at("wet") - 0.3 && t < at("cold")) w += puddle(PX + 150, 965, 260, 36, goOut(t, at("wet") - 0.2, 1.4));
    w += puddle(EX + 10, 960, 330, 42, t < at("drain") ? wetness : 0);
    if (seen(cx, z, EX, 480)) w += heater(EX, { kind: "electric", cold: closed, coldKind: lever && t < at("dry") - 0.2 ? "lever" : "round" });
    w += t < at("dry", "dry", 0.4) ? [[EX - 60, 0], [EX + 70, 0.55]].map(([x, ph]) => drip(x, 912, 946, t, { phase: ph, size: 0.9 })).join("") : "";
    if (t > at("cold", "valve") && t < at("dry") - 0.3) w += label(span(t, at("cold", "valve", 0.2), at("round", "turns", -0.1)), EX + 140, 170, EX + 250, 170, "Cold water valve", z);
    if (!lever && t > at("round")) w += turn(EX + 80, 170, 92, -150, 60, clamp((t - at("round", "turns")) / 1.4), C.hot);
    if (lever && t < at("dry")) w += turn(EX + 80, 170, 150, -100, -8, clamp((t - at("round", "until it sits", -0.2)) / 0.9), C.hot);
    // Where it comes back
    if (drainOn) w += drip(EX + 133, 874, 950, t, { every: 0.9, size: 1 }) + puddle(EX + 133, 956, 120, 18, tw(at("drain"))) + label(goOut(t, at("drain", "drain valve")), EX + 142, 834, EX + 230, 780, "Drain valve", z);
    if (reliefOn) w += drip(EX + 198, 886, 950, t, { every: 0.8 }) + puddle(EX + 198, 956, 130, 19, tw(at("relief"))) + label(goOut(t, at("relief", "relief valve")), EX + 206, 372, EX + 290, 330, "Relief valve", z) + label(goOut(t, at("relief", "pipe")), EX + 207, 700, EX + 290, 700, "Its pipe", z);
    if (topOn) {
      const run = clamp((t - at("top", "runs")) / 1.6);
      w += path(`M${EX - 80} 272 C${EX - 96} 330 ${EX - 70} 380 ${EX - 84} ${mix(300, 900, run)}`, C.water, 9, `stroke-opacity="${run > 0 ? 0.85 : 0}"`) + drip(EX - 80, 262, 330, t, { every: 0.9, size: 0.9 }) + label(goOut(t, at("top", "fitting", -0.6)), EX - 104, 276, EX - 200, 300, "Leaking fitting", z);
    }
    if (tankOn && t < at("serial") + 1) {
      const s = goOut(t, at("tank", "seeps"), 2.2);
      w += [-108, -40, 36, 96].map((d, i) => `<path d="M${EX + d} 864 q${i % 2 ? 8 : -9} 22 0 ${46 * s}" stroke="#A4552A" stroke-width="${13 - i}" stroke-linecap="round" fill="none" stroke-opacity="${0.75 * s}"/>`).join("") +
        puddle(EX, 960, 300, 38, s) + [[-60, 0], [20, 0.4], [84, 0.8]].map(([d, ph]) => drip(EX + d, 914, 948, t, { phase: ph, every: 1.1, size: 0.8 })).join("") + label(goOut(t, at("tank", "tank has", -0.2)), EX - 90, 880, EX - 250, 800, "The tank itself", z, { color: C.hot });
    }
    if (t > at("serial") + 0.6) w += rect(EX + 8, 534, 120, 36, "none", 8, `stroke="${C.blue}" stroke-width="${3.5 + Math.sin(t * 5)}"`);
    let o = world(cx, cy, z, w);
    const S = (n, a, b, h, s) => step(span(t, a, b, 0.45), n, h, s);
    o += S(null, 0.25, at("gas"), "Water heater leaking from the bottom?", "What to do first, on gas and on electric");
    o += S("1", at("gas", "turn", -0.4), at("smell"), t > at("gas", "then", -0.1) ? "Gas: close the valve on the pipe" : "Gas: turn the control to OFF", t > at("gas", "then", -0.1) ? "Across the pipe is closed" : "By hand only. No knob? Use the valve on the pipe.");
    o += S("!", at("smell"), at("electric"), "Smell gas? Leave.", "Touch no switch. Call the gas company from outside.");
    o += S("1", at("electric", "switch"), at("wet"), "Electric: breaker off", "A double breaker, usually marked water heater");
    o += S("!", at("wet"), at("cold"), "Standing water by the panel?", "Stay away from it and call your electric company.");
    o += S("2", at("cold", "cold"), at("dry"), "Close the cold water valve", lever ? "Lever: across the pipe is closed" : t > at("round") ? "Round handle: clockwise until it stops" : "No valve there? Close the main one for the house.");
    o += S("3", at("dry", "watch", -0.6), at("drain"), "Dry it, then watch for new water", "On a gas heater a little can be condensation: it stops once the water is hot");
    o += S(null, at("drain", "that valve"), at("relief"), "Drain valve: repair", "Tightened or replaced, the tank stays");
    o += S(null, at("relief", "the relief"), at("top"), "Relief valve: have it checked", "Water too hot, or the valve is worn. Never plug it.");
    o += S(null, at("top", "a fitting"), at("tank"), "Fitting on top: repair", null);
    o += S(null, at("tank", "that can't", -0.2), at("serial"), "Rusted tank: replace the heater", null);
    o += S("4", at("serial", "read", -0.2), at("page"), "Read the serial number first", "The maker may still owe you a tank or parts");
    o += address("leak", go(t, at("gas"), 0.5) * (1 - go(t, at("page") - 0.4, 0.4)));
    return o + sheet(go(t, at("page") - 0.3, 0.5)) + pageScene(t, at, { slug: "leak", file: "shot-leak.png", lead: "Type it in, and the page reads it", small: "Rheem, A. O. Smith, Bradford White and more", from: "you'll see", after: 4.6, head: "How old is yours?", sub: "Its age, whether the maker's warranty still runs, and a number for a local plumber", note: "WaterDamageRepair.Now is not a plumber or a maker. The number connects you to independent local companies." });
  },
});
