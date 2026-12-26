/**
 * Draws one film: times the picture to its spoken lines, draws and encodes it, and writes its captions and cover.
 *
 *   node render.mjs leak stills [s ...]   one picture near the end of every line (or at the seconds given), and all of them on sheet.jpg
 *   node render.mjs leak film             film.mp4, <language>.srt, cover.jpg, times.json
 *
 * It draws without a browser (resvg). A film takes a minute or two on four processors, so it runs on GitHub's build machines, in the
 * public repository this folder is mirrored to (publish.py), and only speaking (voice.mjs) runs on the Mac.
 */
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Worker, isMainThread, workerData } from "node:worker_threads";
import { DATA, PACE, need, open, recording, said } from "./lines.mjs";

const { Resvg } = need("@resvg/resvg-js"), FF = process.env.FFMPEG ?? join(DATA, "ffmpeg");
const FPS = 30, LEAD = 0.45, TAIL = 3.2, WORKERS = Number(process.env.FILM_WORKERS ?? 2), RATE = 48000;
const FONTS = ["Inter-400", "Inter-500", "Inter-600", "Inter-700", "Inter-800", "IBMPlexMono-500", "IBMPlexMono-700"].map((f) => join(DATA, "fonts", `${f}.ttf`));
const draw = (svg) => new Resvg(svg, { font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Inter" }, background: "#F6F7F9", imageRendering: 0 }).render();

async function speak(line, lang) {
  const mp3 = recording(line, lang), raw = mp3.replace(/mp3$/, "pcm");
  if (!existsSync(mp3)) throw new Error(`"${said(line)}" is not spoken yet: run voice.mjs`);
  if (!existsSync(raw)) {
    const cut = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.05,areverse" + (PACE[lang] ? `,atempo=${PACE[lang]}` : "");
    execFileSync(FF, ["-v", "error", "-y", "-i", mp3, "-af", cut, "-ar", String(RATE), "-ac", "1", "-f", "s16le", raw]);
  }
  const pcm = readFileSync(raw); return { ...line, pcm, dur: pcm.length / 2 / RATE };
}

async function timeline(slug) {
  const { spec } = open(slug), lang = spec.lang ?? "en", lines = [];
  for (let i = 0; i < spec.lines.length; i += 4) lines.push(...(await Promise.all(spec.lines.slice(i, i + 4).map((l) => speak(l, lang)))));
  let t = LEAD;
  for (const l of lines) { l.start = t + (l.before ?? 0); t = l.start + l.dur + (l.gap ?? 0.34); }
  const times = Object.fromEntries(lines.map(({ id, start, dur, text }) => [id, { start, dur, text }]));
  return { spec, lang, lines, times, total: Math.round((t + (spec.tail ?? TAIL)) * FPS) / FPS };
}

const stamp = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace(".", ",");
function captions(lines) {
  const out = [];
  for (const l of lines) {
    const parts = []; let cur = "";
    for (const w of l.text.split(" ")) { if (cur && (cur.length + w.length + 1 > 76 || (cur.length > 34 && /[.?!:]$/.test(cur)))) { parts.push(cur); cur = w; } else cur = `${cur} ${w}`.trim(); }
    parts.push(cur); const whole = parts.join("").length; let t = l.start;
    for (const q of parts) {
      const d = (l.dur * q.length) / whole, cut = q.length > 42 ? [...q.matchAll(/ /g)].map((m) => m.index).reduce((a, b) => (Math.abs(b - q.length / 2) < Math.abs(a - q.length / 2) ? b : a)) : 0;
      out.push(`${out.length + 1}\n${stamp(t)} --> ${stamp(t + d)}\n${cut ? `${q.slice(0, cut)}\n${q.slice(cut + 1)}` : q}\n`); t += d;
    }
  }
  return out.join("\n");
}

function jpeg(FILM, t, file) { const f = `${file}.png`; writeFileSync(f, draw(FILM.svg(t)).asPng()); execFileSync(FF, ["-v", "error", "-y", "-i", f, "-q:v", "3", file]); unlinkSync(f); }

async function segment({ slug, times, total, first, count, out }) {
  const FILM = open(slug); FILM.load(times, total);
  const enc = spawn(FF, ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", FILM.size.join("x"), "-r", String(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-threads", "2", "-preset", process.env.FILM_PRESET ?? "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", out], { stdio: ["pipe", "inherit", "inherit"] });
  const ended = new Promise((ok, no) => enc.on("close", (c) => (c ? no(new Error(`encoder ${c}`)) : ok())));
  let last = "", px = null;
  for (let i = first; i < first + count; i++) {
    const svg = FILM.svg(i / FPS); if (svg !== last) { px = Buffer.from(draw(svg).pixels); last = svg; }
    if (!enc.stdin.write(px)) await new Promise((r) => enc.stdin.once("drain", r));
  }
  enc.stdin.end(); await ended;
}

if (!isMainThread) await segment(workerData);
else {
  const [slug, what, ...rest] = process.argv.slice(2), film = await timeline(slug), out = join(DATA, "out", slug); mkdirSync(out, { recursive: true });
  const { spec, lines, times, total, lang } = film;
  if (what === "stills") {
    const FILM = open(slug); FILM.load(times, total);
    console.log(`${total.toFixed(1)} s`); for (const l of lines) console.log(l.start.toFixed(1), l.id, l.text);
    for (const s of rest.length ? rest.map(Number) : lines.map((l) => Number((l.start + l.dur * 0.88).toFixed(1)))) { writeFileSync(join(out, `still-${s.toFixed(1).padStart(5, "0")}.png`), draw(FILM.svg(s)).asPng()); }
    const all = readdirSync(out).filter((f) => /^still-.*png$/.test(f)).sort(), rows = Math.ceil(all.length / 3);
    writeFileSync(join(out, "stills.txt"), all.map((f) => `file '${join(out, f)}'\nduration 1\n`).join(""));
    execFileSync(FF, ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(out, "stills.txt"), "-vf", `scale=${FILM.size[0] / 2}:-1,tile=3x${rows}:padding=10`, "-frames:v", "1", "-q:v", "4", join(out, "sheet.jpg")]);
  } else {
    const began = Date.now(), frames = Math.round(total * FPS), size = Math.ceil(frames / WORKERS), parts = [];
    await Promise.all(Array.from({ length: WORKERS }, (_, k) => { const p = join(out, `part-${k}.mp4`); parts.push(p); return new Promise((ok, no) => new Worker(fileURLToPath(import.meta.url), { workerData: { slug, times, total, first: k * size, count: Math.min(size, frames - k * size), out: p } }).on("error", no).on("exit", (c) => (c ? no(new Error(`worker ${c}`)) : ok()))); }));
    const pcm = Buffer.alloc(Math.round(total * RATE) * 2); for (const l of lines) l.pcm.copy(pcm, Math.round(l.start * RATE) * 2);
    writeFileSync(join(out, "voice.pcm"), pcm); writeFileSync(join(out, "parts.txt"), parts.map((p) => `file '${p}'\n`).join(""));
    execFileSync(FF, ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(out, "parts.txt"), "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", join(out, "voice.pcm"), "-c:v", "copy", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,volume=2.8dB,alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-movflags", "+faststart", join(out, "film.mp4")]);
    parts.forEach((p) => unlinkSync(p)); unlinkSync(join(out, "voice.pcm"));
    writeFileSync(join(out, `${lang}.srt`), captions(lines));
    writeFileSync(join(out, "times.json"), JSON.stringify({ seconds: total, lines: lines.map(({ id, start, dur, text }) => ({ id, start, dur, text })) }, null, 1));
    if (spec.cover != null) { const FILM = open(slug); FILM.load(times, total); jpeg(FILM, spec.cover, join(out, "cover.jpg")); }
    console.log(join(out, "film.mp4"), `${total.toFixed(1)} s, made in ${Math.round((Date.now() - began) / 1000)} s`);
  }
}
