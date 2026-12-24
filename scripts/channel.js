/* The channel's banner (no film: channel.mjs draws it). YouTube shows a phone only its middle: x 380 to 1540, y 381 to 699. */
film({
  lines: [],
  draw() {
    const name = "WaterDamageRepair.Now", size = 78, w = widthOf(name, size, 800), x = W / 2 - (w + 116) / 2;
    return world(W / 2, H / 2, 1, rect(-900, -600, 4200, 1530, "url(#wallG)") + rect(-900, 930, 4200, 700, C.floor) + rect(-900, 918, 4200, 14, "#CBD4DD") + heater(1700, { kind: "electric", cold: 0, coldKind: "round" }) + rect(166, -40, 28, 1200, "url(#pipeV)") + valve(180, 540, "round", 0)) +
      MARK(x, 440, 92) + text(x + 116, 512, name, size, { weight: 800 }) +
      text(W / 2, 604, "Leaks, shutoffs and water heaters,", 46, { weight: 600, fill: C.muted, anchor: "middle" }) + text(W / 2, 664, "explained in about a minute", 46, { weight: 600, fill: C.muted, anchor: "middle" });
  },
});
