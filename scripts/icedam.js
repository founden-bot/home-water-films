/* An ice dam leaking through a ceiling, for a phone held upright: never chip the ice, what actually works.
 * Grounded in University of Minnesota Extension & IBHS ice-dam guidance, EPA 24-48h drying window,
 * and standard HO-3 interior water-damage coverage rules. */
function head(p, n, s, sub) {
  if (p <= 0) return "";
  const x = 70, w = W - 140, tx = n ? 126 : 48, L = wrap(s, 68, w - tx - 44, 780), S = sub ? wrap(sub, 40, w - tx - 44, 500) : [], h = 76 + L.length * 78 + (S.length ? S.length * 50 + 6 : 0) - 8;
  return g(`opacity="${p}" transform="translate(0 ${(1 - p) * -34})"`, rect(x, 190, w, h, C.card, 34, `filter="url(#lift)"`) + (n ? circle(x + 68, 190 + 74, 38, n === "!" ? C.hot : C.blue) + text(x + 68, 190 + 90, n, 44, { fill: "#fff", weight: 800, anchor: "middle" }) : "") +
    L.map((l, i) => text(x + tx, 190 + 96 + i * 78, l, 68, { weight: 780 })).join("") + S.map((l, i) => text(x + tx, 190 + 96 + L.length * 78 - 18 + i * 50, l, 40, { weight: 500, fill: C.muted })).join(""));
}
const no = (x, y, r, p) => p <= 0 ? "" : g(`opacity="${p}"`, circle(x, y, r, "none", `stroke="${C.hot}" stroke-width="18"`) + path(`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}`, C.hot, 18));

/** Roof eave, ice dam ridge, attic, and ceiling drywall dripping into a bucket. */
function roofEave(s) {
  const t = s.t;
  let o = rect(-400, -400, 1900, 1900, "#CFE4F3");
  // House exterior wall & interior room
  o += rect(220, 920, 1100, 800, "url(#wallG)") + rect(220, 920, 40, 800, "#8C97A4");
  // Ceiling drywall (sags if s.bulge > 0)
  const bulge = (s.bulge ?? 0) * 44;
  o += `<path d="M260 950 H520 Q600 ${950 + bulge} 680 950 H1200 V920 H260 Z" fill="#FFFFFF" stroke="#B9C2CC" stroke-width="4"/>`;
  // Wet stain on ceiling
  o += `<ellipse cx="600" cy="${948 + bulge * 0.6}" rx="125" ry="${14 + bulge * 0.35}" fill="${C.water}" fill-opacity=".45"/>`;
  // Attic triangle & rafters
  o += `<path d="M220 920 L980 540 L1200 540 V920 Z" fill="#E6EBF1"/>`;
  // Roof deck & shingles sloping down to eave at x=120, y=970
  o += `<path d="M100 980 L980 540 L1008 584 L128 1024 Z" fill="#41546A"/>`;
  // Snow blanket on upper roof
  o += `<path d="M310 858 L980 520 L980 468 L280 820 Z" fill="#FFFFFF"/>`;
  // Ice dam ridge at roof eave + icicles
  o += `<path d="M96 970 Q200 880 340 838 L356 876 L112 998 Z" fill="#9BD0EE" stroke="#4BA3D3" stroke-width="5"/>`;
  for (const [ix, ih] of [[116, 78], [148, 104], [182, 68], [214, 88]]) {
    o += `<path d="M${ix - 10} 992 L${ix} ${992 + ih} L${ix + 10} 992 Z" fill="#D4EEFC" stroke="#6BB6DF" stroke-width="3"/>`;
  }
  // Trapped meltwater backing up under shingles into attic
  o += path("M340 854 Q430 820 530 856 T600 946", C.water, 14, `stroke-dasharray="16 14" stroke-dashoffset="${-t * 60}"`);
  // Bucket on floor catching drips
  if (s.bucket) {
    o += drip(600, 960 + bulge, 1280, t, { every: 0.72, size: 1.25 }) + drip(600, 960 + bulge, 1280, t, { phase: 0.36, every: 0.72, size: 1.05 });
    o += `<path d="M510 1240 L530 1420 H670 L690 1240 Z" fill="${C.blue}" stroke="${C.navy}" stroke-width="6"/>`;
    o += `<ellipse cx="600" cy="1240" rx="90" ry="18" fill="${C.waterLight}" stroke="${C.navy}" stroke-width="5"/>`;
  }
  // Calcium chloride stocking melting a channel across the ridge
  if (s.sock > 0) {
    o += g(`opacity="${s.sock}"`, `<path d="M150 936 L340 842" stroke="#FFFFFF" stroke-width="32" stroke-linecap="round"/>` +
      `<path d="M150 936 L340 842" stroke="${C.ok}" stroke-width="18" stroke-linecap="round" stroke-dasharray="10 18"/>`);
  }
  return o;
}

film({
  tall: true,
  cover: 2.0,
  lines: [
    { id: "hook", text: "Ice dam on your roof and water dripping through the ceiling? Don't climb up and chip it. Do this instead.", gap: 0.4 },
    { id: "inside", text: "First, put a bucket underneath. If painted drywall is bulging with trapped water, poke one small drain hole at the lowest point so the ceiling doesn't collapse.", gap: 0.45 },
    { id: "never", text: "Second, never chip roof ice with a hammer or shovel, and never throw rock salt up there. Chipping punches holes in shingles, and rock salt eats gutters.", gap: 0.45 },
    { id: "safe", text: "Third, from the ground, pull snow off the lower roof edge with a roof rake, or lay a stocking filled with calcium chloride across the ice ridge to melt a drain channel.", gap: 0.45 },
    { id: "claim", text: "Fourth, photograph the wet ceiling and the ice ridge from outside. Most homeowners policies cover sudden interior water from an ice dam, even when they won't pay for ice removal.", gap: 0.45 },
    { id: "page", text: "Wet attic insulation and drywall need drying within twenty four to forty eight hours. Go to water damage repair dot now, slash ice dam, for ceiling leak costs and local help." },
  ],
  draw(t, at) {
    const [cx, cy, z] = camera(t, [
      [0, 540, 960, 0.95],
      [at("inside", "", -0.2), 590, 1110, 1.32, 1.1],
      [at("safe", "", -0.2), 340, 880, 1.28, 1.1],
    ]);
    const S = (n, a, b, h, sub) => head(span(t, a, b, 0.4), n, h, sub);
    const inNever = t > at("never") - 0.1 && t < at("safe") - 0.15;
    const inClaim = t > at("claim") - 0.1 && t < at("page") - 0.15;
    let o = "";
    if (!inNever && !inClaim && t < at("page")) {
      const sock = t > at("safe", "calcium", -0.2) ? goOut(t, at("safe", "calcium", -0.2), 0.5) : 0;
      let w = roofEave({ t, bulge: t > at("inside", "bulging", -0.2) && t < at("never") ? 1 : 0.35, bucket: t >= at("inside", "", -0.1), sock });
      if (t > at("hook", "ice dam") && t < at("inside")) {
        w += ring(230, 910, 76, t, z, C.blue) + label(goOut(t, at("hook", "ice dam"), 0.4), 260, 880, 390, 760, "Ice dam backs up water", z, { size: 42 });
      }
      if (t > at("inside", "bulging") && t < at("never") - 0.15) {
        w += ring(600, 980, 56, t, z, C.hot) + label(goOut(t, at("inside", "bulging"), 0.4), 600, 995, 700, 1080, "1 small drain hole", z, { size: 40, color: C.hot });
      }
      if (sock > 0.1 && t < at("claim")) {
        w += label(sock, 250, 886, 330, 740, "Calcium chloride sock", z, { size: 38, color: C.ok });
      }
      o += world(cx, cy, z, w);
    }
    // Never chip or use rock salt
    const nv = during(t, at("never") - 0.15, at("safe") - 0.15);
    if (nv > 0) {
      const p1 = goOut(t, at("never", "hammer", -0.1), 0.4), p2 = goOut(t, at("never", "rock salt", -0.1), 0.4);
      o += g(`opacity="${nv}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 580, 860, 330, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
        circle(236, 745, 76, "#FDECE6") +
        // Simple hammer icon
        path("M202 786 L256 732", "#8C6E2C", 18) + rect(236, 694, 52, 28, "#39434F", 6, `transform="rotate(45 256 708)"`) +
        no(236, 745, 86, p1) +
        text(354, 728, "No hammers or shovels", 50, { weight: 780 }) +
        text(354, 788, "Punches holes in roof shingles", 38, { weight: 500, fill: C.muted }) +
        (p2 > 0 ? g(`opacity="${p2}" transform="translate(0 ${(1 - p2) * 32})"`,
          rect(110, 954, 860, 330, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift2)"`) +
          circle(236, 1119, 76, "#FDECE6") +
          rect(198, 1086, 76, 68, "#CBD4DD", 10, `stroke="#6B7683" stroke-width="4"`) + text(236, 1130, "NaCl", 24, { mono: true, weight: 700, anchor: "middle" }) +
          no(236, 1119, 86, p2) +
          text(354, 1102, "No rock salt on the roof", 50, { weight: 780 }) +
          text(354, 1162, "Corrodes gutters and kills plants", 38, { weight: 500, fill: C.muted })) : ""));
    }
    // Insurance documentation card
    const cl = during(t, at("claim") - 0.15, at("page") - 0.15);
    if (cl > 0) {
      const p2 = goOut(t, at("claim", "most homeowners", -0.1), 0.45);
      o += g(`opacity="${cl}"`, rect(0, 0, W, H, C.bg) +
        rect(110, 580, 860, 300, C.card, 34, `stroke="${C.line}" stroke-width="3" filter="url(#lift)"`) +
        circle(206, 730, 48, C.blue) + path("M184 730 l15 16 l30 -32", "#fff", 10) +
        text(286, 706, "Photo inside & outside", 50, { weight: 780 }) +
        paragraph(286, 764, "Capture the wet ceiling and the roof ice ridge from ground level.", 36, 640, { weight: 500, fill: C.muted }) +
        (p2 > 0 ? g(`opacity="${p2}" transform="translate(0 ${(1 - p2) * 32})"`,
          rect(110, 920, 860, 340, C.sky, 34, `stroke="${C.blue}" stroke-width="4"`) +
          text(162, 1006, "HO-3 Ice Dam Coverage", 48, { weight: 800, fill: C.navy }) +
          paragraph(162, 1072, "Sudden interior water damage is usually covered. Ice removal on the roof usually is not.", 40, 756, { weight: 600, fill: C.ink })) : ""));
    }
    o += S(null, 0.05, at("inside") - 0.1, "Ice dam leaking inside?", "Never chip the roof — do these 4 steps");
    o += S("1", at("inside") + 0.05, at("never") - 0.1, "Catch drips & relieve bulges", "Poke 1 small drain hole at the lowest spot");
    o += S("!", at("never") + 0.05, at("safe") - 0.1, "Never chip ice or use rock salt", "Damages shingles and corrodes gutters");
    o += S("3", at("safe") + 0.05, at("claim") - 0.1, "Relieve it from the ground", "Roof rake or calcium chloride stocking");
    o += S("4", at("claim") + 0.05, at("page") - 0.1, "Photo both inside and out", "Sudden interior water is usually covered");
    o += address("icedam", during(t, at("inside"), at("page") - 0.3));
    const p = go(t, at("page") - 0.25, 0.6);
    if (p > 0) {
      const k = goOut(t, at("page", "water damage", -0.2), 0.6);
      o += g(`opacity="${p}"`, rect(0, 0, W, H, C.bg) + MARK(W / 2 - 64, 380, 128) +
        wrap("Ceiling leaking now?", 94, 940, 800).map((l, i) => text(W / 2, 650 + i * 108, l, 94, { weight: 800, anchor: "middle" })).join("") +
        wrap("Ceiling leak costs, coverage rules, and local drying help", 46, 860, 500).map((l, i) => text(W / 2, 886 + i * 60, l, 46, { weight: 500, fill: C.muted, anchor: "middle" })).join("") +
        g(`transform="translate(${W / 2} 1130) scale(${mix(0.92, 1, k)})"`, rect(-470, -80, 940, 160, C.blue, 80) + text(0, 19, "waterdamagerepair.now/icedam", 52, { fill: "#fff", weight: 750, anchor: "middle" })) +
        wrap("WaterDamageRepair.Now is not a plumber or restoration company. The number connects you to independent local companies.", 32, 820, 500).map((l, i) => text(W / 2, 1300 + i * 44, l, 32, { weight: 500, fill: C.muted, anchor: "middle" })).join(""));
    }
    return o;
  },
});
