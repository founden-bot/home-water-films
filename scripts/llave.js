/* Where the main water valve is and how it closes, in Spanish, for a phone held upright: the house of `valve` and `shutoff`, with the
 * places a home without a basement has it (outside, by the meter), where most Spanish speakers in the US live. Page: /es/tuberia-rota. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}

film({
  tall: true,
  lang: "es",
  cover: 2.0,
  lines: [
    { id: "hook", text: "¿Se rompió un tubo y no encuentras la llave del agua? Busca en estos tres lugares.", gap: 0.4 },
    { id: "spot1", text: "Uno. Si hay sótano, en la pared que da a la calle, donde entra el tubo principal.", gap: 0.4 },
    { id: "spot2", text: "Dos. Si ahí no está, mira junto al calentador de agua, o en la pared del garaje.", gap: 0.4 },
    { id: "spot3", text: "Tres. Donde casi no hiela, muchas veces está afuera, en una pared, o junto al medidor.", gap: 0.45 },
    { id: "close", text: "Si es una rueda, gírala a la derecha hasta que pare. Si es una palanca, dale un cuarto de vuelta, hasta que quede atravesada en el tubo.", gap: 0.45 },
    { id: "stuck", text: "¿No gira? No la fuerces, porque una llave vieja se puede romper. Llama a la compañía del agua: ellos pueden cerrarla desde la calle.", gap: 0.45 },
    { id: "drain", text: "Cuando el agua pare, abre la llave más baja de la casa para vaciar los tubos.", gap: 0.4 },
    { id: "page", text: "Cuánto cuesta arreglar el tubo, y un número para llamar a un plomero, están en una página en español. Mira la dirección en la pantalla: water damage repair, punto now, diagonal, llave." },
  ],
  draw(t, at) {
    const lever = t > at("close", "si es una palanca", -0.2) && t < at("stuck", "", -0.2), shut = lever ? go(t, at("close", "dale", 0.1), 1.3) : go(t, at("close", "gírala", -0.1), 1.5), live = 1 - shut, taps = t >= at("drain", "abre", -0.2) ? 1 : 0, drainWater = taps ? 1 - go(t, at("drain", "vaciar", -0.1), 1.6) : 1;
    const [cx, cy, z] = camera(t, [
      [0, 960, 640, 0.56],
      [at("spot1", "", -0.2), 740, 1080, 1.45, 1.2],
      [at("spot2", "", -0.2), 1640, 1010, 1.0, 1.2],
      [at("spot3", "", -0.2), 230, 960, 0.92, 1.3],
      [at("close", "", -0.2), 740, 1080, 1.85, 1.2],
      [at("stuck", "llama", -0.2), -90, 1060, 1.38, 1.3],
      [at("drain", "", -0.2), 1250, 1160, 1.45, 1.1],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    if (t < at("page") + 0.4) {
      let w = house({ t, live, kind: lever ? "lever" : "round", main: shut, burst: live, taps, water: drainWater, meter: t > at("stuck", "calle") ? go(t, at("stuck", "calle"), 0.8) : 0 });
      if (t > at("spot1", "pared") && t < at("spot2") - 0.1) w += ring(740, 1080, 74, t, z, C.hot) + label(goOut(t, at("spot1", "pared"), 0.4), 740, 1030, 700, 910, "Pared de la calle", z, { size: 40 });
      if (t > at("spot2") - 0.3 && t < at("spot3") + 0.6) w += path("M1790 930 V560", "#AEB8C4", 18) + path("M1790 930 V560", C.water, 12, `stroke-opacity="${live}"`) + valveSmall(1790, 800);
      if (t > at("spot2", "calentador") && t < at("spot3") - 0.1) w += ring(1535, 1200, 110, t, z) + label(goOut(t, at("spot2", "calentador"), 0.4), 1535, 1080, 1570, 985, "Junto al calentador", z, { size: 40 });
      if (t > at("spot2", "pared del garaje") && t < at("spot3") - 0.1) w += ring(1790, 800, 52, t, z) + label(goOut(t, at("spot2", "pared del garaje"), 0.4), 1790, 745, 1810, 650, "En el garaje", z, { size: 40 });
      if (t > at("spot3", "en una pared") && t < at("close") - 0.1) w += ring(552, 880, 56, t, z) + label(goOut(t, at("spot3", "en una pared"), 0.4), 552, 822, 480, 720, "En una pared de afuera", z, { size: 40 });
      if (t > at("spot3", "medidor") && t < at("close") - 0.1) w += ring(-100, 1080, 130, t, z) + label(goOut(t, at("spot3", "medidor"), 0.4), -60, 1210, 60, 1310, "Junto al medidor", z, { size: 40 });
      if (t > at("close", "gírala") && !lever && t < at("stuck") - 0.2) w += turn(740, 1080, 96, -150, 60, clamp((t - at("close", "gírala")) / 1.4), C.blue);
      if (lever && t > at("close", "dale")) w += turn(740, 1080, 158, -84, -12, clamp((t - at("close", "dale")) / 1.2), C.blue);
      if (t > at("stuck", "calle") && t < at("drain") - 0.1) w += ring(-100, 1080, 88, t, z, C.blue) + label(goOut(t, at("stuck", "calle"), 0.4), -90, 1010, 40, 880, "La cierran en la calle", z, { size: 40 });
      if (t > at("drain", "abre") && t < at("page") - 0.1) w += ring(1250, 1140, 72, t, z) + label(goOut(t, at("drain", "abre"), 0.4), 1250, 1100, 1180, 980, "La llave más baja", z, { size: 40 });
      o += world(cx, cy, z, w);
    }
    o += S(null, 0.05, at("spot1") - 0.1, "¿Se rompió un tubo?", "Encuentra la llave principal del agua");
    o += S("1", at("spot1") + 0.05, at("spot2") - 0.1, "En el sótano", "En la pared que da a la calle");
    o += S("2", at("spot2") + 0.05, at("spot3") - 0.1, "Calentador o garaje", "Si no está en el sótano");
    o += S("3", at("spot3") + 0.05, at("close") - 0.1, "Afuera de la casa", "En una pared o junto al medidor");
    o += S(null, at("close") + 0.05, at("stuck") - 0.1, t > at("close", "si es una palanca") ? "Palanca: atravesada" : "Rueda: a la derecha", t > at("close", "si es una palanca") ? "Un cuarto de vuelta, hasta que cruce el tubo" : "Gírala hasta que pare");
    o += S("!", at("stuck") + 0.05, at("drain") - 0.1, "¿No gira? No la fuerces", "La compañía del agua la cierra desde la calle");
    o += S(null, at("drain") + 0.05, at("page") - 0.1, "Vacía los tubos", "Abre la llave más baja de la casa");
    o += address("llave", during(t, at("spot1"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "mira", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 400, 128) +
        wrap("¿Tubo roto o llave atorada?", 94, 940, 800).map((l, i) => text(W / 2, 660 + i * 108, l, 94, { weight: 800, anchor: "middle" })).join("") +
        wrap("Página en español: cuánto cuesta arreglarlo y un número para llamar", 48, 860, 500).map((l, i) => text(W / 2, 890 + i * 62, l, 48, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/llave", 54, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now no es un plomero. El número te conecta con compañías locales independientes, y puede que te contesten en inglés.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
