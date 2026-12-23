/* How old a Rheem water heater is: the month and year in its serial number, and the factory letter that changes the reading. */
film({
  cover: 1.5,
  lines: [
    { id: "hook", text: "How old is your Rheem water heater? The date it was made is hidden in its serial number." },
    { id: "label", text: "Look for the label on the side of the tank, and find the line that says serial number.", gap: 0.5 },
    { id: "skip", text: "Skip the letters at the front. They are not part of the date." },
    { id: "month", text: "The first two digits are the month. 01 is January.", say: "The first two digits are the month. Zero one is January." },
    { id: "year", text: "The next two are the year. 06 is 2006.", say: "The next two are the year. Zero six is two thousand six." },
    { id: "made", text: "So this heater was made in January 2006.", say: "So this heater was made in January, two thousand six.", gap: 0.7 },
    { id: "factory", text: "Now look at this one. The extra letter right before the digits, the M, is the factory." },
    { id: "week", text: "Then the first two digits are usually the week. Week 18 of 2014 is around the start of May.", say: "Then the first two digits are usually the week. Week eighteen of twenty fourteen is around the start of May." },
    { id: "either", text: "If those two digits are 12 or less, they could be the month or the week. The year is the same either way.", say: "If those two digits are twelve or less, they could be the month or the week. The year is the same either way.", gap: 0.6 },
    { id: "ruud", text: "Ruud and Richmond heaters are read the same way.", gap: 0.6 },
    { id: "life", text: "Why does it matter? A tank usually lasts 6 to 12 years. Three out of four fail before they are 12.", say: "Why does it matter? A tank usually lasts six to twelve years. Three out of four fail before they are twelve.", gap: 0.6 },
    { id: "page", text: "Or let the page read it for you. Type your serial number in at water damage repair dot now, slash Rheem. You get the date, its age, and whether a warranty still runs." },
  ],
  draw(t, at) {
    let o = findLabel(t, at, { brand: "Rheem", number: "RHLN0106534307", next: "skip", head: "How old is your Rheem water heater?", sub: "Read it from the serial number" });
    o += reading(during(t, at("skip") - 0.2, at("factory") - 0.35), t < at("made") - 0.1 ? "Month first, then the year" : "Made in January 2006",
      [{ s: "RHLN", dim: go(t, at("skip", "letters"), 0.4) }, { s: "01", hot: go(t, at("month", "first"), 0.35) }, { s: "06", hot: go(t, at("year", "next"), 0.35), color: C.navy }, { s: "534307", dim: go(t, at("month"), 0.4) }],
      [{ i: 1, dx: -70, p: goOut(t, at("month", "month")), head: "January", sub: "month 01" }, { i: 2, dx: 70, p: goOut(t, at("year", "year")), head: "2006", sub: "year 06", color: C.navy }],
      { strike: go(t, at("skip", "skip"), 0.6) });
    const either = t > at("either") - 0.1;
    o += reading(during(t, at("factory") - 0.1, at("ruud") - 0.35), either ? "01 to 12: month or week, same year" : "One more letter: week first, then the year",
      [{ s: "RHUN", dim: 1 }, { s: "M", hot: go(t, at("factory", "extra"), 0.35), color: C.hot }, { s: "18", hot: go(t, at("week", "first"), 0.35) }, { s: "14", hot: go(t, at("week", "2014"), 0.35), color: C.navy }, { s: "01735", dim: 1 }],
      [{ i: 1, dx: -190, p: goOut(t, at("factory", "the factory", -0.2)), head: "Factory", sub: "letter M", color: C.hot }, { i: 2, dx: 20, p: goOut(t, at("week", "week")), head: "Week 18", sub: "start of May" }, { i: 3, dx: 190, p: goOut(t, at("week", "2014")), head: "2014", sub: "year 14", color: C.navy }]);
    o += step(span(t, at("either", "", 0.1), at("ruud") - 0.1, 0.4), null, "Only the year is sure then", null);
    const r = during(t, at("ruud") - 0.1, at("life") - 0.35);
    if (r > 0) o += g(`opacity="${r}"`, title(1, "Read the same way", 330) + ["Rheem", "Ruud", "Richmond"].map((b, i) => { const q = goOut(t, at("ruud") + i * 0.22, 0.5); return rect(330 + i * 440, 450 + (1 - q) * 30, 400, 180, C.card, 28, `filter="url(#lift2)"`) + text(530 + i * 440, 562 + (1 - q) * 30, b, 64, { weight: 800, fill: C.navy, anchor: "middle" }); }).join(""));
    o += lifeScene(t, at) + address("rheem", during(t, at("skip"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "rheem", file: "shot-rheem.png", lead: "Type it in, and the page reads it", small: "Not affiliated with Rheem", head: "How old is yours?", sub: "Type in the serial number: the date it was made, its age and its warranty", note: "WaterDamageRepair.Now is not affiliated with Rheem. Date codes from InterNACHI, Energy Trust of Oregon and the Building Intelligence Center." });
  },
});
