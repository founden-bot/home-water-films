/* How old an A. O. Smith water heater is: year and week since about 2008, a month letter and the year before that. */
const MONTHS = [..."ABCDEFGHJKLM"].map((l, i) => [l, ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]]);
film({
  cover: 0,
  lines: [
    { id: "hook", text: "How old is your A. O. Smith water heater? The date it was made is in its serial number." },
    { id: "label", text: "Look for the label on the side of the tank, and find the line that says serial number.", gap: 0.5 },
    { id: "year", text: "Since about 2008, the first two digits are the year. 18 is 2018.", say: "Since about two thousand eight, the first two digits are the year. Eighteen is twenty eighteen." },
    { id: "week", text: "The next two are the week. Week 36 is early September.", say: "The next two are the week. Week thirty-six is early September." },
    { id: "made", text: "So this heater was made in September 2018.", say: "So this heater was made in September, twenty eighteen.", gap: 0.7 },
    { id: "old", text: "Older tanks have a letter first. That letter is the month, and the two digits after it are the year." },
    { id: "may", text: "E 07 is May 2007.", say: "E, zero seven, is May, two thousand seven.", gap: 0.5 },
    { id: "two", text: "Two letters? Then the second one is the month. A F 04 is June 2004.", say: "Two letters? Then the second one is the month. A, F, zero four, is June, two thousand four." },
    { id: "chart", text: "Here are all twelve. The letter I is left out.", gap: 1.5 },
    { id: "brands", text: "State, American, Reliance and Whirlpool tanks use the same year and week code, and so do many Kenmore ones.", gap: 0.6 },
    { id: "life", text: "Why does it matter? A tank usually lasts 6 to 12 years. Three out of four fail before they are 12.", say: "Why does it matter? A tank usually lasts six to twelve years. Three out of four fail before they are twelve.", gap: 0.6 },
    { id: "page", text: "Or let the page read it for you. Type your serial number in at water damage repair dot now, slash A O Smith. You get the date, its age, and whether a warranty still runs." },
  ],
  draw(t, at) {
    let o = findLabel(t, at, { brand: "A. O. Smith", number: "1836111786352", next: "year", head: "How old is your A. O. Smith water heater?", sub: "Read it from the serial number" });
    o += reading(during(t, at("year") - 0.2, at("old") - 0.35), t < at("made") - 0.1 ? "Year first, then the week" : "Made in September 2018",
      [{ s: "18", hot: go(t, at("year", "first"), 0.35) }, { s: "36", hot: go(t, at("week", "next"), 0.35), color: C.navy }, { s: "111786352", dim: go(t, at("year"), 0.4) }],
      [{ i: 0, dx: -60, p: goOut(t, at("year", "year")), head: "2018", sub: "year 18" }, { i: 1, dx: 110, p: goOut(t, at("week", "week")), head: "Week 36", sub: "early September", color: C.navy }]);
    o += reading(during(t, at("old") - 0.1, at("two") - 0.35), "Before about 2008: month letter, then the year",
      [{ s: "E", hot: go(t, at("old", "that letter"), 0.35) }, { s: "07", hot: go(t, at("old", "two digits"), 0.35), color: C.navy }, { s: "A135491", dim: 1 }],
      [{ i: 0, dx: -80, p: goOut(t, at("may") - 0.1), head: "May", sub: "letter E, the 5th" }, { i: 1, dx: 90, p: goOut(t, at("may", "07")), head: "2007", sub: "year 07", color: C.navy }]);
    o += reading(during(t, at("two") - 0.1, at("chart") - 0.35), "Two letters: the second one is the month",
      [{ s: "A", hot: go(t, at("two"), 0.35), color: "#8C97A4" }, { s: "F", hot: go(t, at("two", "second"), 0.35) }, { s: "04", hot: go(t, at("two", "04", -0.2), 0.35), color: C.navy }, { s: "A093001", dim: 1 }],
      [{ i: 0, dx: -190, p: goOut(t, at("two", "second")), head: "Factory", sub: "letter A", color: "#6B7683" }, { i: 1, dx: 10, p: goOut(t, at("two", "June")), head: "June", sub: "letter F" }, { i: 2, dx: 140, p: goOut(t, at("two", "2004")), head: "2004", sub: "year 04", color: C.navy }]);
    o += letters(during(t, at("chart") - 0.1, at("brands") - 0.35), "The month letters on older tanks", [MONTHS.slice(0, 6), MONTHS.slice(6)], null, "A letter in front of a newer code (year, then week) is not a date: skip it");
    const b = during(t, at("brands") - 0.1, at("life") - 0.35);
    if (b > 0) o += g(`opacity="${b}"`, title(1, "Same code: year, then week", 300) + ["State", "American", "Reliance", "Whirlpool", "Kenmore, many"].map((n, i) => { const q = goOut(t, at("brands") + i * 0.35, 0.5), x = 260 + (i % 3) * 480 + (i > 2 ? 240 : 0), y = 420 + Math.floor(i / 3) * 210; return rect(x, y + (1 - q) * 30, 440, 170, C.card, 28, `filter="url(#lift2)" opacity="${q}"`) + text(x + 220, y + 104 + (1 - q) * 30, n, 54, { weight: 800, fill: C.navy, anchor: "middle", opacity: q }); }).join(""));
    o += lifeScene(t, at) + address("aosmith", during(t, at("year"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "aosmith", file: "shot-aosmith.png", lead: "Type it in, and the page reads it", small: "Not affiliated with A. O. Smith", head: "How old is yours?", sub: "Type in the serial number: the date it was made, its age and its warranty", note: "WaterDamageRepair.Now is not affiliated with A. O. Smith. Date codes from InterNACHI, Energy Trust of Oregon and the Building Intelligence Center." });
  },
});
