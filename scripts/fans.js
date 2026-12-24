/*
 * How many air movers and dehumidifiers a wet room needs: the IICRC S500 worksheets worked out for one living room, 12 by 15 feet with all
 * its carpet wet. The same sums as /tools/air-mover-calculator (lib/site/equipment-count.ts); when to keep fans off is the EPA's.
 */
film({
  cover: 1.6,
  lines: [
    { id: "hook", text: "How many air movers and dehumidifiers does a wet room need? The trade has a worksheet for it. Here it is, with one room as the example.", gap: 0.5 },
    { id: "room", text: "This living room is 12 by 15 feet. That is 180 square feet, and all of the carpet is wet.", say: "This living room is twelve by fifteen feet. That is a hundred and eighty square feet, and all of the carpet is wet." },
    { id: "one", text: "Start with one air mover for the room.", gap: 0.4 },
    { id: "floor", text: "Then add one for every 50 to 70 square feet of wet floor. Here that is 3 to 4 more, so 4 to 5 in all.", say: "Then add one for every fifty to seventy square feet of wet floor. Here that is three to four more, so four to five in all.", gap: 0.6 },
    { id: "walls", text: "Did the water come through the ceiling? Then count the wet ceiling too, and the walls above 2 feet. Add one more for every 100 to 150 square feet.", say: "Did the water come through the ceiling? Then count the wet ceiling too, and the walls above two feet. Add one more for every hundred to hundred and fifty square feet.", gap: 0.6 },
    { id: "air", text: "Now the dehumidifier. Multiply the floor by the ceiling height: 180 times 8 is 1,440 cubic feet.", say: "Now the dehumidifier. Multiply the floor by the ceiling height: a hundred and eighty times eight is fourteen hundred and forty cubic feet." },
    { id: "divide", text: "With the whole floor wet, divide by 50. That is 29 pints a day.", say: "With the whole floor wet, divide by fifty. That is twenty-nine pints a day." },
    { id: "pick", text: "A mid-size restoration dehumidifier takes out 70 to 109 pints a day, so one is enough here.", say: "A mid-size restoration dehumidifier takes out seventy to a hundred and nine pints a day, so one is enough here.", gap: 0.6 },
    { id: "stop", text: "Leave the fans off if the water came from a drain or a sewer, or if you see mold. Clean first. Moving air can spread it.", gap: 0.5 },
    { id: "daily", text: "And the count is only the start. Read the moisture every day, and take machines away as the room dries.", gap: 0.6 },
    { id: "page", text: "To count your own job, go to water damage repair dot now, slash fans. Type in the wet floor, and you see the count, how it was worked out, and what the machines cost." },
  ],
  draw(t, at) {
    const leave = go(t, at("walls") - 0.4, 0.5), back = during(t, at("pick") - 0.1, at("stop") - 0.35);
    /** The room and what stands in it: the first fan, the three after it (the low count) and the dehumidifier. */
    const place = (z, dry, one, more, dehu) => world(960, z > 1 ? 580 : 540, z, wetRoom(dry) + dryer(960, 742, t, dehu) + fan(330, 730, t, one, -1) + fan(620, 800, t, more(0), -1) + fan(1290, 800, t, more(1)) + fan(1620, 750, t, more(2)));
    let o = "";
    if (leave < 1) {
      const all = 1 - go(t, at("room") - 0.4, 0.45), or = (p) => Math.max(all, p), one = goOut(t, at("one"), 0.5), three = at("floor", "3 to 4");
      o += place(1 + 0.06 * (1 - go(t, at("room") - 0.4, 1.4)), 0, or(one), (i) => or(goOut(t, three + i * 0.3, 0.5)), all);
      // The tally
      const q = goOut(t, at("room", "180") - 0.1, 0.5), a = goOut(t, three, 0.5), s = goOut(t, at("floor", "4 to 5"), 0.5);
      if (q > 0) o += g(`opacity="${q}" transform="translate(0 ${(1 - q) * -30})"`, rect(1130, 60, 710, 348, C.card, 28, `filter="url(#lift)"`) + text(1176, 130, "12 × 15 feet = 180 square feet", 38, { weight: 700 }) + rect(1176, 160, 618, 3, C.line) +
        text(1176, 222, "For the room", 38, { opacity: one }) + text(1794, 222, "1", 38, { weight: 700, anchor: "end", opacity: one }) + text(1176, 282, "180 ÷ 70, or 180 ÷ 50", 38, { opacity: a }) + text(1794, 282, "3 to 4", 38, { weight: 700, anchor: "end", opacity: a }) + rect(1176, 306, 618, 3, C.line) +
        text(1176, 370, "Air movers", 46, { weight: 800, fill: C.blue, opacity: s }) + text(1794, 370, "4 to 5", 46, { weight: 800, fill: C.blue, anchor: "end", opacity: s }));
      o += step(span(t, 0.25, at("room") - 0.05, 0.45), null, "How many air movers?", "And how many dehumidifiers, for one wet room");
      o += step(span(t, at("one"), at("floor") - 0.05, 0.4), 1, "One for the room", null);
      o += step(span(t, at("floor") + 0.1, at("walls") - 0.3, 0.4), 2, "One more for every 50 to 70 square feet", "Of wet floor. Round up", { size: 54 });
    }
    o += sheet(leave);
    // From above: the ceiling and the walls over 2 feet
    const w = during(t, at("walls") - 0.1, at("air") - 0.35);
    if (w > 0) {
      const c = go(t, at("walls", "wet ceiling"), 0.6), u = go(t, at("walls", "the walls"), 0.6), r = goOut(t, at("walls", "Add one"), 0.5), x = 130, y = 290, X = 900, Y = 520;
      o += g(`opacity="${w}"`, title(1, "Water through the ceiling: count more", 170) + rect(x, y, X, Y, "#FFFFFF", 6) + `<path d="M${x} ${y + 120} V${y} H${x + X} V${y + 120} Z" fill="${C.water}" fill-opacity="${0.75 * c}"/>` + rect(x, y + 120, X, Y - 240, C.waterLight, 0, `fill-opacity="${0.7 * u}"`) + rect(x, y + Y - 120, X, 120, "#EDF1F5") + rect(x, y + Y - 4, X, 26, "#D9CDBB") + path(`M${x} ${y + Y - 120} H${x + X}`, C.hot, 5, `stroke-dasharray="18 14"`) +
        text(x + X / 2, y + 76, "Wet ceiling", 40, { weight: 700, anchor: "middle", fill: c > 0.5 ? "#fff" : C.muted }) + text(x + X / 2, y + 274, "Wet walls above 2 feet", 40, { weight: 700, anchor: "middle", fill: u > 0.5 ? C.navy : C.muted }) + text(x + X / 2, y + Y - 46, "The lowest 2 feet are in the floor's count", 34, { weight: 600, anchor: "middle", fill: C.muted }) + [0, 1, 2, 3, 4].map((i) => drip(x + 120 + i * 165, y + 126, y + Y - 10, t, { phase: i * 0.21, every: 1.1, size: 1 })).join("") +
        g(`opacity="${r}" transform="translate(0 ${(1 - r) * 40})"`, rect(1110, 330, 690, 400, C.card, 32, `filter="url(#lift2)"`) + rect(1110, 330, 690, 16, C.blue, 8) + text(1170, 480, "+1 air mover", 84, { weight: 800, fill: C.blue }) + paragraph(1170, 566, "for every 100 to 150 square feet of wet ceiling and wall", 42, 580, { weight: 600 })));
    }
    // The dehumidifier's sum
    const a = during(t, at("air") - 0.1, at("pick") - 0.35);
    if (a > 0) {
      const p = (id, word, more = -0.1) => goOut(t, at(id, word, more), 0.5), box = (x, y, wide, big, small, q, col = C.ink) => g(`opacity="${q}" transform="translate(0 ${(1 - q) * 30})"`, rect(x, y, wide, 210, C.card, 28, `filter="url(#lift2)"`) + text(x + wide / 2, y + 112, big, 88, { weight: 800, anchor: "middle", fill: col }) + text(x + wide / 2, y + 168, small, 34, { weight: 500, anchor: "middle", fill: C.muted }));
      const sign = (x, y, s, q) => text(x, y, s, 84, { weight: 700, anchor: "middle", fill: C.muted, opacity: q });
      o += g(`opacity="${a}"`, title(1, "How much water must leave the air?", 170) + box(130, 270, 460, "180", "square feet of floor", p("air", "180")) + sign(660, 404, "×", p("air", "times")) + box(730, 270, 380, "8", "feet to the ceiling", p("air", "times")) + sign(1180, 404, "=", p("air", "1,440")) + box(1250, 270, 540, "1,440", "cubic feet", p("air", "1,440")) +
        box(130, 570, 460, "1,440", "cubic feet", p("divide")) + sign(660, 704, "÷", p("divide", "divide")) + box(730, 570, 380, "50", "the whole floor is wet", p("divide", "divide")) + sign(1180, 704, "=", p("divide", "29")) + box(1250, 570, 540, "29", "pints a day", p("divide", "29"), C.blue));
    }
    // Back in the room, the dehumidifier among the fans, and the floor drying
    if (back > 0) o += g(`opacity="${back}"`, place(1, 0.55 * go(t, at("pick") + 0.4, 5), 1, () => 1, goOut(t, at("pick") + 0.1, 0.6)) + step(goOut(t, at("pick") + 0.4, 0.5), null, "One dehumidifier is enough here", "Mid-size restoration models take out 70 to 109 pints a day, by their AHAM rating", { size: 54 }));
    // No fans, and the daily reading
    const s = during(t, at("stop") - 0.1, at("page") - 0.35);
    if (s > 0) {
      const q = goOut(t, at("daily"), 0.5), cross = go(t, at("stop", "a drain"), 0.6);
      o += g(`opacity="${s}"`, title(1, "Before you switch them on", 170) + rect(130, 270, 810, 560, C.card, 32, `filter="url(#lift2)"`) + rect(130, 270, 810, 16, C.hot, 8) + g(`transform="translate(535 500) scale(.92) translate(-20 -500)"`, fan(20, 590, t * (1 - cross), 1)) + (cross > 0 ? circle(535, 484, 132, "none", `stroke="${C.hot}" stroke-width="16" stroke-opacity="${cross}"`) + path(`M${535 - 93 * cross} ${484 - 93 * cross} L${535 + 93 * cross} ${484 + 93 * cross}`, C.hot, 16) : "") +
        text(535, 700, "Drain, sewer or mold: no fans", 46, { weight: 800, anchor: "middle" }) + text(535, 762, "Clean first. The EPA says so too.", 36, { weight: 500, anchor: "middle", fill: C.muted }) +
        g(`opacity="${q}" transform="translate(0 ${(1 - q) * 40})"`, rect(980, 270, 810, 560, C.card, 32, `filter="url(#lift2)"`) + rect(980, 270, 810, 16, C.blue, 8) + [["Day 1", 0.86, 5], ["Day 2", 0.6, 4], ["Day 3", 0.32, 2]].map(([d, wet, n], i) => { const k = goOut(t, at("daily", "Read") + i * 0.5, 0.5), y = 340 + i * 92; return g(`opacity="${k}"`, text(1030, y + 42, d, 38, { weight: 700 }) + rect(1170, y + 8, 330, 44, C.bg, 22) + rect(1170, y + 8, 330 * wet * k, 44, C.water, 22) + text(1530, y + 42, `${n} fans`, 38, { weight: 600, fill: C.muted })); }).join("") +
          text(1385, 700, "Read the moisture every day", 46, { weight: 800, anchor: "middle" }) + text(1385, 762, "Take machines away as the room dries. An example.", 34, { weight: 500, anchor: "middle", fill: C.muted })));
    }
    o += address("fans", during(t, at("room"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "fans", file: "shot-fans.png", from: "you see", after: 3.6, lead: "Count your own job on the page", small: "Nothing you type is sent to us", head: "How many machines for your job?", sub: "The count, how it was worked out, and what the machines cost", note: "Air movers by the IICRC S500 worksheet, revision 7.1.22. Dehumidifiers by its chart, revision 3.1.22, for low grain refrigerant models. WaterDamageRepair.Now is not affiliated with the IICRC or the EPA." });
  },
});
