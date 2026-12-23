/* How old a Bradford White water heater is: two letters, the twenty-year round they run in, and the count of digits that settles it. */
const YEARS = [..."ABCDEFGHJKLMNPSTWXYZ"].map((l, i) => [l, String(2004 + i), String(1984 + i)]);
film({
  cover: 1.5,
  lines: [
    { id: "hook", text: "How old is your Bradford White water heater? Two letters in the serial number tell you." },
    { id: "label", text: "Look for the label on the side of the tank, and find the line that says serial number.", gap: 0.5 },
    { id: "year", text: "The first letter is the year. M is 2015.", say: "The first letter is the year. M is twenty fifteen." },
    { id: "month", text: "The second letter is the month. A is January, B is February, and so on. F is June." },
    { id: "made", text: "So this heater was made in June 2015.", say: "So this heater was made in June, twenty fifteen.", gap: 0.7 },
    { id: "chart", text: "Here is every year letter. Pause, and find yours.", gap: 1.9 },
    { id: "round", text: "The letters start over every 20 years. A was 1984, then 2004, then 2024.", say: "The letters start over every twenty years. A was nineteen eighty-four, then two thousand four, then twenty twenty-four." },
    { id: "count", text: "So count the digits after the letters. Eight digits means December 2007 or later. Seven means it is older.", say: "So count the digits after the letters. Eight digits means December two thousand seven, or later. Seven means it is older.", gap: 0.7 },
    { id: "life", text: "Why does it matter? A tank usually lasts 6 to 12 years. Three out of four fail before they are 12.", say: "Why does it matter? A tank usually lasts six to twelve years. Three out of four fail before they are twelve.", gap: 0.6 },
    { id: "page", text: "Or let the page read it for you. Type your serial number in at water damage repair dot now, slash Bradford. You get the date, its age, and whether a warranty still runs." },
  ],
  draw(t, at) {
    let o = findLabel(t, at, { brand: "Bradford White", number: "MF12345678", next: "year", head: "How old is your Bradford White water heater?", sub: "Read it from the serial number" });
    o += reading(during(t, at("year") - 0.2, at("chart") - 0.35), t < at("made") - 0.1 ? "First letter: year. Second letter: month." : "Made in June 2015",
      [{ s: "M", hot: go(t, at("year", "first"), 0.35) }, { s: "F", hot: go(t, at("month", "second"), 0.35), color: C.navy }, { s: "12345678", dim: go(t, at("year"), 0.4) }],
      [{ i: 0, dx: -100, p: goOut(t, at("year", "M is")), head: "2015", sub: "letter M" }, { i: 1, dx: 110, p: goOut(t, at("month", "F is")), head: "June", sub: "letter F, the 6th", color: C.navy }], { size: 160 });
    o += letters(during(t, at("chart") - 0.1, at("count") - 0.35), "Bradford White: the first letter is the year", [YEARS.slice(0, 10), YEARS.slice(10)], t > at("round", "A was") ? "A" : null, t > at("round", "2024") ? "And once more from 2024: A is 2024, B is 2025, C is 2026" : "I, O, Q, R, U and V are never used");
    const c = during(t, at("count") - 0.1, at("life") - 0.35);
    if (c > 0) o += g(`opacity="${c}"`, title(1, "Count the digits after the letters", 220) + [["12345678", "8 digits", "December 2007 or later", "eight"], ["1234567", "7 digits", "Before December 2007", "seven"]].map(([d, head, sub, word], i) => {
      const q = goOut(t, at("count", word, -0.2), 0.5), y = 330 + i * 250;
      return g(`opacity="${q}" transform="translate(0 ${(1 - q) * 30})"`, rect(210, y, 1500, 216, C.card, 28, `filter="url(#lift2)"`) + serial(610, y + 108, [{ s: i ? "DG" : "MF", hot: 1, color: i ? C.navy : C.blue }, { s: d, dim: 0.25 }], 92).svg + text(1050, y + 100, head, 66, { weight: 800, fill: i ? C.navy : C.blue }) + text(1050, y + 158, sub, 42, { weight: 600 }));
    }).join(""));
    o += lifeScene(t, at) + address("bradford", during(t, at("year"), at("page") - 0.4));
    return o + pageScene(t, at, { slug: "bradford", file: "shot-bradford.png", lead: "Type it in, and the page reads it", small: "Not affiliated with Bradford White", head: "How old is yours?", sub: "Type in the serial number: the date it was made, its age and its warranty", note: "WaterDamageRepair.Now is not affiliated with Bradford White. Date codes from InterNACHI, Energy Trust of Oregon and the Building Intelligence Center." });
  },
});
