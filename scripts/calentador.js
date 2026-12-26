/* The film `leak` in Spanish, for the page /es/calentador-de-agua: the same drawings, with Spanish words. Its steps are that page's. */
film({
  lang: "es",
  cover: 1.5,
  lines: [
    { id: "hook", text: "¿Sale agua por debajo del calentador? Primero cierra dos cosas. Después busca de dónde viene." },
    { id: "gas", text: "Primero, el calor. Si es de gas, gira la perilla del frente hasta apagarlo. Luego cierra la válvula del tubo de gas, hasta que quede atravesada en el tubo." },
    { id: "smell", text: "Si huele a gas, no toques ningún interruptor. Saca a todos, y llama a la compañía de gas desde afuera.", gap: 0.5 },
    { id: "electric", text: "Si es eléctrico, baja su breaker en el panel. Es uno doble, y casi siempre dice water heater." },
    { id: "wet", text: "Si para llegar al panel tienes que pisar agua, no te acerques. Llama a tu compañía de luz.", gap: 0.5 },
    { id: "cold", text: "Segundo, el agua. Busca la válvula en el tubo de agua fría, el que entra por arriba del tanque." },
    { id: "round", text: "Si es una rueda, gírala hacia la derecha hasta que pare. Si es una palanca, gírala hasta que quede atravesada en el tubo.", gap: 0.6 },
    { id: "dry", text: "Ahora seca el tanque y el piso, y fíjate por dónde vuelve a salir el agua." },
    { id: "drain", text: "Si gotea por la llave de drenaje, cerca del piso, esa llave se puede apretar o cambiar." },
    { id: "relief", text: "Si sale por el tubo del costado, la válvula de alivio se abrió, o ya no sirve. Nunca tapes ese tubo." },
    { id: "top", text: "Si baja desde arriba, la fuga está en una conexión, y se arregla.", gap: 0.5 },
    { id: "tank", text: "Pero si sale del propio tanque, el tanque ya se oxidó por dentro. Eso no se puede arreglar. Hay que cambiar el calentador.", gap: 0.5 },
    { id: "serial", text: "Antes de pagar uno nuevo, busca el número de serie en la etiqueta. Muchos tanques tienen garantía de seis años o más." },
    { id: "page", text: "Cuánto cuesta arreglarlo o cambiarlo, y un número para llamar a un plomero, están en una página en español. Mira la dirección en la pantalla: water damage repair, punto now, diagonal, calentador." },
  ],
  draw(t, at) {
    const GX = 960, EX = 3300, PX = 2560; // gas heater, electric heater, breaker panel
    const [cx, cy, z] = camera(t, [
      [0, GX - 400, 660, 1.14], [at("gas", "", -0.3), GX - 30, 690, 2.3, 1.3], [at("gas", "luego", -0.1), GX - 300, 520, 2.1, 1.1], [at("smell", "", -0.2), GX - 170, 560, 1.35, 1.1],
      [at("electric", "", -0.35), PX + 330, 520, 1.12, 1.5], [at("electric", "breaker"), PX + 165, 470, 1.9, 1.1], [at("wet", "", -0.1), PX + 330, 600, 1.15, 1],
      [at("cold", "", -0.35), EX - 60, 420, 1.05, 1.2], [at("cold", "válvula", 0.2), EX + 120, 210, 2.2, 1.2],
      [at("dry", "", -0.4), EX, 620, 1.05, 1.3], [at("drain", "", -0.1), EX + 40, 800, 2.1, 1.1], [at("relief", "", -0.1), EX + 120, 660, 1.35, 1.1], [at("top", "", -0.1), EX - 20, 290, 1.75, 1.1],
      [at("tank", "", -0.2), EX - 40, 780, 1.7, 1.2], [at("serial", "", -0.2), EX + 30, 590, 2.7, 1.3],
    ]);
    const dial = go(t, at("gas", "gira", 0.35), 1.1), brk = go(t, at("electric", "baja", 0.3), 0.35);
    const lever = t > at("round", "palanca", -0.35), shutRound = go(t, at("round", "gírala hacia", 0), 1.5), shutLever = go(t, at("round", "hasta que quede", -0.1), 0.9);
    const closed = t > at("dry") ? 1 : lever ? shutLever : shutRound;
    // Before the search the floor is wet; it is dried, then the water comes back from one place at a time
    const wetness = 1 - go(t, at("dry", "seca", 0.2), 1.6), tw = (a) => goOut(t, a, 3.2);
    const on = (id, end) => t > at(id) - 0.1 && t < end;
    const drainOn = on("drain", at("relief")), reliefOn = on("relief", at("top")), topOn = on("top", at("tank")), tankOn = t > at("tank");
    let w = rect(-900, -600, 6200, 1530, "url(#wallG)") + rect(-900, 930, 6200, 700, C.floor) + rect(-900, 918, 6200, 14, "#CBD4DD");
    for (let i = 0; i < 24; i++) w += rect(-900 + i * 260, 932, 3, 700, "rgba(27,42,59,.045)");
    // The gas heater and its water
    if (seen(cx, z, GX, 480)) w += puddle(GX + 30, 960, 330, 42, goOut(t, 0, 3) * 0.25 + 0.75) + heater(GX, { kind: "gas", dial, gasValve: go(t, at("gas", "hasta que quede", -0.5), 0.9), cold: 0, coldKind: "round" });
    if (seen(cx, z, GX, 480)) w += [[GX - 70, 0], [GX + 60, 0.5]].map(([x, ph]) => drip(x, 912, 946, t, { phase: ph, size: 0.9 })).join("");
    if (t > at("gas") - 0.2 && t < at("gas", "luego")) w += ring(GX - 46, 704, 52, t, z, C.blue) + label(span(t, at("gas", "perilla", 0.2), at("gas", "luego")), GX - 5, 730, GX + 130, 790, "Perilla del gas", z);
    // The panel, the electric heater and its water
    if (seen(cx, z, PX + 165, 200)) w += breakerPanel(PX, 240, brk);
    if (t > at("electric", "breaker", -0.2) && t < at("wet")) w += ring(PX + 109, 498, 70, t, z, C.blue);
    if (t > at("wet") - 0.3 && t < at("cold")) w += puddle(PX + 150, 965, 260, 36, goOut(t, at("wet") - 0.2, 1.4));
    w += puddle(EX + 10, 960, 330, 42, t < at("drain") ? wetness : 0);
    if (seen(cx, z, EX, 480)) w += heater(EX, { kind: "electric", cold: closed, coldKind: lever && t < at("dry") - 0.2 ? "lever" : "round" });
    w += t < at("dry", "seca", 0.4) ? [[EX - 60, 0], [EX + 70, 0.55]].map(([x, ph]) => drip(x, 912, 946, t, { phase: ph, size: 0.9 })).join("") : "";
    if (t > at("cold", "válvula") && t < at("dry") - 0.3) w += label(span(t, at("cold", "válvula", 0.2), at("round", "gírala", -0.1)), EX + 140, 170, EX + 250, 170, "Válvula del agua fría", z);
    if (!lever && t > at("round")) w += turn(EX + 80, 170, 92, -150, 60, clamp((t - at("round", "gírala")) / 1.4), C.hot);
    if (lever && t < at("dry")) w += turn(EX + 80, 170, 150, -100, -8, clamp((t - at("round", "hasta que quede", -0.2)) / 0.9), C.hot);
    // Where it comes back
    if (drainOn) w += drip(EX + 133, 874, 950, t, { every: 0.9, size: 1 }) + puddle(EX + 133, 956, 120, 18, tw(at("drain"))) + label(goOut(t, at("drain", "llave de drenaje")), EX + 142, 834, EX + 230, 780, "Llave de drenaje", z);
    if (reliefOn) w += drip(EX + 198, 886, 950, t, { every: 0.8 }) + puddle(EX + 198, 956, 130, 19, tw(at("relief"))) + label(goOut(t, at("relief", "válvula de alivio")), EX + 206, 372, EX + 290, 330, "Válvula de alivio", z) + label(goOut(t, at("relief", "tubo")), EX + 207, 700, EX + 290, 700, "Su tubo", z);
    if (topOn) {
      const run = clamp((t - at("top", "baja")) / 1.6);
      w += path(`M${EX - 80} 272 C${EX - 96} 330 ${EX - 70} 380 ${EX - 84} ${mix(300, 900, run)}`, C.water, 9, `stroke-opacity="${run > 0 ? 0.85 : 0}"`) + drip(EX - 80, 262, 330, t, { every: 0.9, size: 0.9 }) + label(goOut(t, at("top", "conexión", -0.6)), EX - 104, 276, EX - 200, 300, "Conexión que gotea", z);
    }
    if (tankOn && t < at("serial") + 1) {
      const s = goOut(t, at("tank", "sale"), 2.2);
      w += [-108, -40, 36, 96].map((d, i) => `<path d="M${EX + d} 864 q${i % 2 ? 8 : -9} 22 0 ${46 * s}" stroke="#A4552A" stroke-width="${13 - i}" stroke-linecap="round" fill="none" stroke-opacity="${0.75 * s}"/>`).join("") +
        puddle(EX, 960, 300, 38, s) + [[-60, 0], [20, 0.4], [84, 0.8]].map(([d, ph]) => drip(EX + d, 914, 948, t, { phase: ph, every: 1.1, size: 0.8 })).join("") + label(goOut(t, at("tank", "tanque ya", -0.2)), EX - 90, 880, EX - 250, 800, "El propio tanque", z, { color: C.hot });
    }
    if (t > at("serial") + 0.6) w += rect(EX + 8, 534, 120, 36, "none", 8, `stroke="${C.blue}" stroke-width="${3.5 + Math.sin(t * 5)}"`);
    let o = world(cx, cy, z, w);
    const S = (n, a, b, h, s) => step(span(t, a, b, 0.45), n, h, s);
    o += S(null, 0.25, at("gas"), "¿Tu calentador de agua gotea por abajo?", "Qué hacer primero, en uno de gas y en uno eléctrico");
    o += S("1", at("gas", "gira", -0.4), at("smell"), t > at("gas", "luego", -0.1) ? "Gas: cierra la válvula del tubo" : "Gas: perilla en OFF", t > at("gas", "luego", -0.1) ? "Atravesada en el tubo está cerrada" : "Solo con la mano. ¿No hay perilla? Usa la válvula del tubo.");
    o += S("!", at("smell"), at("electric"), "¿Huele a gas? Sal de la casa.", "No toques interruptores. Llama a la compañía de gas.");
    o += S("1", at("electric", "baja"), at("wet"), "Eléctrico: baja el breaker", "Es doble y casi siempre dice water heater");
    o += S("!", at("wet"), at("cold"), "¿Hay agua junto al panel?", "No te acerques. Llama a tu compañía de luz.");
    o += S("2", at("cold", "agua fría"), at("dry"), "Cierra la válvula del agua fría", lever ? "Palanca: atravesada está cerrada" : t > at("round") ? "Rueda: a la derecha hasta que pare" : "¿No hay válvula? Cierra la llave principal de la casa.");
    o += S("3", at("dry", "fíjate", -0.6), at("drain"), "Seca y mira por dónde vuelve", "En uno de gas puede ser condensación: para al calentarse");
    o += S(null, at("drain", "esa llave"), at("relief"), "Llave de drenaje: se arregla", "Se aprieta o se cambia, el tanque se queda");
    o += S(null, at("relief", "la válvula"), at("top"), "Válvula de alivio: que la revisen", "Agua demasiado caliente o válvula gastada. Nunca la tapes.");
    o += S(null, at("top", "la fuga"), at("tank"), "Conexión de arriba: se arregla", null);
    o += S(null, at("tank", "eso no", -0.2), at("serial"), "Tanque oxidado: cambia el calentador", null);
    o += S("4", at("serial", "busca", -0.2), at("page"), "Primero mira el número de serie", "El fabricante todavía te puede deber un tanque o piezas");
    o += address("calentador", go(t, at("gas"), 0.5) * (1 - go(t, at("page") - 0.4, 0.4)));
    return o + closing(t, at("page", "", -0.25), "calentador", "¿Arreglarlo o cambiarlo?", "Una página en español: cuánto cuesta cada cosa y un número para llamar a un plomero", "WaterDamageRepair.Now no es un plomero. El número te conecta con compañías locales independientes, y puede que te contesten en inglés.");
  },
});
