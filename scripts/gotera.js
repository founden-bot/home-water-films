/* Rain coming through the ceiling, in Spanish, for a phone held upright: what to do in what order. The steps are those of
 * /es/fuga-techo (lib/site/es-pages.ts): the light of that room off, nobody under a ceiling that sags, buckets, never on a wet roof, photos. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}

/** A room under a sloping roof in the rain. s: { t, bulge 0..1, bucket 0..1, lamp 0..1 (lit), wet 0..1 (water at the lamp), sofa 0..1 moved away }. */
function room(s) {
  const t = s.t, b = (s.bulge ?? 0) * 78, sky = "#B9C9D8";
  let o = rect(-900, -900, 2900, 3400, sky);
  for (let i = 0; i < 46; i++) { const x = -420 + ((i * 97) % 1960), k = ((t * 1.5 + i * 0.137) % 1); o += path(`M${x - k * 26} ${-120 + k * 1040} l-10 46`, "#7F9BB4", 5, `stroke-opacity=".7"`); }
  // The room, its back wall, window, floor
  o += rect(90, 900, 900, 800, "url(#wallG)") + rect(60, 900, 34, 830, "#8C97A4") + rect(986, 900, 34, 830, "#8C97A4") + rect(60, 1660, 960, 60, "#C9B79C") + rect(-900, 1716, 2900, 900, "#A9B99A");
  o += rect(690, 1080, 210, 250, "#CFE0EE", 8, `stroke="#FFFFFF" stroke-width="16"`) + rect(788, 1080, 14, 250, "#FFFFFF") + rect(676, 1322, 238, 18, "#FFFFFF", 4);
  // Attic and roof, with the hole the rain comes in by
  o += `<path d="M60 900 L540 520 L1020 900 Z" fill="#E6EBF1"/>` + `<path d="M-10 920 L540 480 L1090 920 L1050 962 L540 556 L30 962 Z" fill="#41546A"/>`;
  o += `<path d="M352 632 l44 -36 l22 26 l-46 38 Z" fill="${sky}"/>` + path("M384 628 Q392 740 420 800 T452 892", C.water, 13, `stroke-dasharray="16 14" stroke-dashoffset="${-t * 60}"`);
  // The ceiling and its wet, sagging part
  o += `<path d="M94 898 H986 V934 H620 Q470 ${934 + b * 2} 320 934 H94 Z" fill="#FFFFFF" stroke="#B9C2CC" stroke-width="4"/>` + `<ellipse cx="470" cy="${930 + b * 0.62}" rx="128" ry="${12 + b * 0.28}" fill="${C.water}" fill-opacity=".42"/>`;
  // The lamp beside it
  const L = s.lamp ?? 0;
  o += (L > 0 ? `<path d="M640 1036 L560 1290 H800 L720 1036 Z" fill="#F5D042" fill-opacity="${0.26 * L}"/>` : "") + rect(674, 934, 12, 54, "#39434F") + `<path d="M630 1040 Q636 986 680 986 Q724 986 730 1040 Z" fill="${C.navy}"/>` + `<ellipse cx="680" cy="1042" rx="26" ry="14" fill="${L > 0.5 ? "#F5D042" : "#9AA6B3"}"/>`;
  if (s.wet > 0) o += drip(680, 1056, 1650, t, { every: 0.9, size: 1.2 });
  // Sofa, bucket and what falls into it
  const sx = 200 - 420 * (s.sofa ?? 0);
  if (sx > -200) o += g(`transform="translate(${sx} 0)"`, rect(20, 1480, 380, 120, "#5E7C96", 30) + rect(0, 1530, 420, 110, "#6F8DA8", 28) + rect(30, 1636, 26, 30, "#39434F") + rect(364, 1636, 26, 30, "#39434F"));
  const B = s.bucket ?? 0, by = 1470, end = B > 0.5 ? by + 6 : 1648;
  o += drip(470, 944 + b * 0.95, end, t, { every: 0.7, size: 1.35 }) + drip(500, 944 + b * 0.9, end, t, { phase: 0.35, every: 0.7, size: 1.05 });
  if (B < 0.5) o += puddle(480, 1672, 210, 24, 1);
  if (B > 0) o += g(`transform="translate(0 ${(1 - B) * 260})"`, `<path d="M376 ${by} L398 1660 H562 L584 ${by} Z" fill="${C.blue}" stroke="${C.navy}" stroke-width="6"/>` + `<ellipse cx="480" cy="${by}" rx="104" ry="20" fill="${C.waterLight}" stroke="${C.navy}" stroke-width="5"/>`);
  return o;
}

film({
  tall: true,
  lang: "es",
  cover: 2.0,
  lines: [
    { id: "hook", text: "¿Llueve, y cae agua del techo de tu cuarto? Haz esto, en este orden.", gap: 0.4 },
    { id: "light", text: "Uno, la luz. Si el agua sale por una lámpara o cerca de ella, baja el breaker de ese cuarto. Si tienes que pisar agua para llegar al panel, no te acerques.", gap: 0.45 },
    { id: "sag", text: "Dos. Si el techo se ve inflado, que nadie se pare debajo. La tablarroca mojada pesa mucho, y puede caer de golpe.", gap: 0.45 },
    { id: "bucket", text: "Tres. Pon cubetas y aparta los muebles. Y no te subas a un techo mojado.", gap: 0.45 },
    { id: "photo", text: "Cuatro. Toma fotos antes de limpiar. El seguro suele pagar un daño repentino, no un techo gastado.", gap: 0.4 },
    { id: "rent", text: "¿Rentas? Mándale las fotos al dueño hoy mismo, por escrito.", gap: 0.45 },
    { id: "page", text: "Cuánto cuesta arreglarlo, y un número para llamar, están en una página en español. Mira la dirección en la pantalla: water damage repair, punto now, diagonal, gotera." },
  ],
  draw(t, at) {
    const [cx, cy, z] = camera(t, [
      [0, 540, 1130, 0.9],
      [at("light", "", -0.2), 600, 1060, 1.3, 1.1],
      [at("sag", "", -0.2), 480, 1040, 1.36, 1.0],
      [at("bucket", "", -0.2), 540, 1180, 0.86, 1.1],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    let o = "";
    if (t < at("photo") + 0.5) {
      const off = go(t, at("light", "baja", 0.1), 0.35);
      let w = room({ t, bulge: 0.35 + 0.65 * goOut(t, at("sag", "inflado", -0.5), 1.2), lamp: 1 - off, wet: t > at("light", "sale", -0.3) && t < at("sag") ? 1 : 0, bucket: goOut(t, at("bucket", "pon"), 0.6), sofa: go(t, at("bucket", "aparta", -0.1), 1.0) });
      if (t > at("light", "lámpara") && t < at("sag") - 0.1) w += ring(680, 1020, 76, t, z, C.hot) + label(goOut(t, at("light", "baja"), 0.4), 730, 1010, 762, 862, "Breaker abajo", z, { size: 40, color: C.hot });
      if (t > at("sag", "nadie") && t < at("bucket") - 0.1) w += label(goOut(t, at("sag", "nadie"), 0.4), 470, 1010, 620, 1180, "Nadie debajo", z, { size: 44, color: C.hot });
      if (t > at("bucket", "no te subas", -0.1)) w += g("", circle(860, 720, 62, "#FFFFFF", `fill-opacity=".9"`) + circle(860, 720, 62, "none", `stroke="${C.hot}" stroke-width="15"`) + path("M816 764 L904 676", C.hot, 15)) + label(goOut(t, at("bucket", "no te subas"), 0.4), 826, 772, 640, 830, "No te subas", z, { size: 40, color: C.hot });
      o += world(cx, cy, z, w);
    }
    // Photos, and who gets them
    const ph = during(t, at("photo") - 0.15, at("page") - 0.15);
    if (ph > 0) {
      const p2 = goOut(t, at("photo", "el seguro", -0.1), 0.45), p3 = goOut(t, at("rent", "", -0.1), 0.45);
      const card = (y, h, p, big, small, on) => (p <= 0 ? "" : g(`opacity="${p}" transform="translate(0 ${(1 - p) * 32})"`, rect(110, y, 860, h, on ? C.sky : C.card, 34, `stroke="${on ? C.blue : C.line}" stroke-width="${on ? 4 : 3}"`) + text(162, y + 88, big, 50, { weight: 780, fill: on ? C.navy : C.ink }) + paragraph(162, y + 150, small, 40, 756, { weight: 500, fill: on ? C.ink : C.muted })));
      o += g(`opacity="${ph}"`, rect(0, 0, W, H, C.bg) +
        card(520, 250, 1, "Fotos antes de limpiar", "El techo, el piso y todo lo que se mojó") + card(806, 262, p2, "Qué suele pagar el seguro", "Un daño repentino sí. Un techo gastado o sin mantenimiento, casi nunca.") + card(1104, 250, p3, "Si rentas", "Mándale las fotos al dueño hoy, por mensaje o correo", true));
    }
    o += S(null, 0.05, at("light") - 0.1, "¿Cae agua del techo?", "Qué hacer mientras llueve, en orden");
    o += S("1", at("light") + 0.05, at("sag") - 0.1, "Corta la luz del cuarto", "Si el agua sale por una lámpara o cerca");
    o += S("2", at("sag") + 0.05, at("bucket") - 0.1, "¿Techo inflado? Aléjate", "La tablarroca mojada puede caer de golpe");
    o += S("3", at("bucket") + 0.05, at("photo") - 0.1, "Pon cubetas", "Aparta los muebles. No te subas al techo.");
    o += S("4", at("photo") + 0.05, at("page") - 0.1, "Toma fotos", "Antes de limpiar nada");
    o += address("gotera", during(t, at("light"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "mira", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("¿Gotera en el techo?", 94, 940, 800).map((l, i) => text(W / 2, 650 + i * 108, l, 94, { weight: 800, anchor: "middle" })).join("") +
        wrap("Una página en español: cuánto cuesta arreglarlo y un número para llamar", 48, 860, 500).map((l, i) => text(W / 2, 886 + i * 62, l, 48, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/gotera", 52, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now no es un contratista. El número te conecta con compañías locales independientes, y puede que te contesten en inglés.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
