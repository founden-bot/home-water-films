/**
 * A film's script, its folder and the recording of each of its sentences: what speaking (voice.mjs) and drawing (render.mjs) share.
 * FILM_HOME holds what is heavy: fonts/, images/, voice/ (one mp3 per sentence, named by voice and words, so only a changed sentence is
 * spoken again) and out/<film>/.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url));
export const DATA = process.env.FILM_HOME ?? join(homedir(), ".founden-data", "film");
const own = join(DATA, "node", "package.json");
/** The two libraries: opentype.js measures text, @resvg/resvg-js draws. */
export const need = createRequire(existsSync(own) ? own : import.meta.url);
/** The synthetic voices (Deepgram Aura) by language; every description says the voice is one. The Spanish one speaks Mexican Spanish and
 *  says English words in it, such as our address, as English (heard back 26 Dec 2026; "nestor", from Spain, garbled them). */
export const VOICE = { en: "aura-2-arcas-en", es: "aura-2-javier-es" };
/** How much faster than recorded a language is played: the Spanish voice takes its time. */
export const PACE = { es: 1.12 };
export const said = (line) => line.say ?? line.text;
export const recording = (line, lang) => join(DATA, "voice", `${createHash("sha1").update(`${VOICE[lang]}|${said(line)}`).digest("hex").slice(0, 16)}.mp3`);

let opentype;
/** The film as the kit holds it: FILM.spec, FILM.load(times, total), FILM.svg(t). */
export function open(slug) {
  const face = {}, nearest = (w, mono) => (mono ? (w >= 600 ? 700 : 500) : [400, 500, 600, 700, 800].reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a)));
  const measure = (s, size, weight, mono) => {
    const f = `${mono ? "IBMPlexMono" : "Inter"}-${nearest(weight, mono)}`;
    opentype ??= need("opentype.js"); face[f] ??= opentype.parse(new Uint8Array(readFileSync(join(DATA, "fonts", `${f}.ttf`))).buffer);
    return face[f].getAdvanceWidth(String(s), size);
  };
  const image = (file) => `data:image/${file.endsWith("png") ? "png" : "jpeg"};base64,${readFileSync(join(DATA, "images", file)).toString("base64")}`;
  const script = readFileSync(join(HERE, "scripts", `${slug}.js`), "utf8");
  // A script that starts film({ tall: true, ... is an upright film for a phone (YouTube Shorts): 1080 wide, 1920 high
  const box = vm.createContext({ measure, image, Math, console, TALL: /^film\(\{\s*tall: true/m.test(script) });
  vm.runInContext(readFileSync(join(HERE, "kit.js"), "utf8") + "\n" + script + "\n;globalThis.FILM = FILM;", box, { filename: slug });
  return box.FILM;
}
