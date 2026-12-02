// Builds the RxGuard BD Round 1 video pitch from the live mockup, the pitch deck and a narration track.
// Usage:  node make_video.mjs            (needs Microsoft Edge and ffmpeg; set FFMPEG=path\to\ffmpeg.exe if not on PATH)
// With "voiceTrack" in video_config.json (a cue file, see voice/cues.json): uses the team's recorded voice
//   -> ../RxGuard_BD_Video_Pitch.mp4
// Without it: Windows text-to-speech
//   -> ../RxGuard_BD_Video_Pitch_ai_voice.mp4 (AI voice + captions) and ../RxGuard_BD_Video_Pitch_no_voice.mp4 (captions only)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SECTIONS, VISUALS, lines as makeLines, spoken } from './storyboard.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SUB = path.resolve(HERE, '..');
const APP = path.resolve(SUB, '..', 'rxguard-bd');
const cfg = JSON.parse(fs.readFileSync(path.join(HERE, 'video_config.json'), 'utf8'));
const BUILD = process.env.VIDEO_BUILD_DIR || cfg.buildDir || path.join(os.tmpdir(), 'rxguard-video-build');
const FFMPEG = process.env.FFMPEG || cfg.ffmpeg || 'ffmpeg';
const EDGE = [cfg.edge, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => p && fs.existsSync(p));
const FPS = 30, XF = 0.5, LEAD = 0.35, MIN_GAP = 0.45, MAX_EXTRA = 2.2;
const VOICE = cfg.voiceTrack ? JSON.parse(fs.readFileSync(path.resolve(HERE, cfg.voiceTrack), 'utf8')) : null;
const OUT_VOICE = path.join(SUB, VOICE ? 'RxGuard_BD_Video_Pitch.mp4' : 'RxGuard_BD_Video_Pitch_ai_voice.mp4');
const OUT_SILENT = path.join(SUB, 'RxGuard_BD_Video_Pitch_no_voice.mp4');

const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const log = (...a) => console.log('[video]', ...a);

for (const d of ['shots', 'frames', 'audio']) fs.mkdirSync(path.join(BUILD, d), { recursive: true });
const SHOTS = path.join(BUILD, 'shots');

// ---------- static server: /app -> mockup, /deck -> submission folder, /build -> build dir
const MOUNTS = { '/app/': APP, '/deck/': SUB, '/build/': BUILD };
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const m = Object.keys(MOUNTS).find(k => u.startsWith(k));
  if (!m) { res.writeHead(404); return res.end(); }
  const base = MOUNTS[m];
  const f = path.resolve(base, '.' + u.slice(m.length - 1));
  if (!f.startsWith(base)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(b);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

// ---------- headless Edge over the DevTools protocol
const PORT = 9300 + Math.floor(Math.random() * 500);
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'rxv-edge-'));
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run',
  '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
let ver;
for (let i = 0; i < 150 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch { await sleep(200); } }
if (!ver) throw new Error('Edge did not start');
const ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let nextId = 0; const pending = new Map(); const listeners = new Set();
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
  else listeners.forEach(f => f(m));
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++nextId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const waitEvent = (method, sessionId, ms = 30000) => new Promise((res, rej) => {
  const f = m => { if (m.method === method && m.sessionId === sessionId) { clearTimeout(t); listeners.delete(f); res(m.params); } };
  const t = setTimeout(() => { listeners.delete(f); rej(new Error('timeout ' + method)); }, ms);
  listeners.add(f);
});

async function newPage() {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable'); await s('Runtime.enable');
  const page = {
    s,
    viewport: (width, height, deviceScaleFactor) => s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile: false }),
    async goto(url) { const ev = waitEvent('Page.loadEventFired', sessionId); await s('Page.navigate', { url }); await ev; await page.ready(); },
    async eval(expression) {
      const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    ready: () => page.eval('document.fonts.ready.then(() => Promise.all([...document.images].map(i => i.decode().catch(() => 0)))).then(() => 1)'),
    async shot(file, clip) {
      // wait two animation frames so the last re-render is painted; capture inside the viewport only
      await page.eval('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))');
      const r = await s('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 }, captureBeyondViewport: false });
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    },
  };
  return page;
}

// ---------- 1. capture the mockup and deck slides
log('capturing mockup screens');
const meta = {};
const app = await newPage();
await app.viewport(1440, 1000, 2);
await app.goto(`${BASE}/app/index.html#/`);
await app.eval(`document.head.insertAdjacentHTML('beforeend', '<style>#toast{display:none!important}</style>'); 1`);
await sleep(500);
const go = async (hash, wait = 450) => { await app.eval(`location.hash = ${JSON.stringify(hash)}; 1`); await sleep(wait); await app.ready(); };
const click = sel => app.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) throw new Error('missing ' + ${JSON.stringify(sel)}); e.click(); return 1; })()`);
const scrollApp = y => app.eval(`document.querySelector('.app-body').scrollTop = ${y}; 1`);
async function phone(name) {
  const r = await app.eval(`(() => { const e = document.querySelector('.phone'); const b = e.getBoundingClientRect();
    return { x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height, radius: parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0 }; })()`);
  await app.shot(path.join(SHOTS, name + '.png'), { x: r.x, y: r.y, width: r.width, height: r.height });
  meta[name] = r;
}
await go('#/'); await phone('home');
await go('#/scan'); await phone('scan');
await go('#/crop'); await phone('crop');
await go('#/decode', 1700); await phone('decode');
await go('#/results'); await phone('pending');
await click('[data-action="pick"][data-id="motigut"]'); await sleep(500); await scrollApp(0); await phone('inter');
await scrollApp(170); await sleep(200); await phone('inter2');
await go('#/savings'); await phone('savings');
await go('#/schedule'); await click('[data-action="play"]'); await sleep(250); await phone('schedule');
await go('#/pharmacies');
await app.eval(`(() => { const b = document.querySelector('.btn-primary[data-action="reserve"]') || document.querySelector('[data-action="reserve"]'); b.click(); return 1; })()`);
await sleep(450); await phone('pharmacies');

await app.viewport(1600, 900, 1.5);
await go('#/pharmacy/intake', 600); await app.eval('scrollTo(0, 0); 1');
await app.shot(path.join(SHOTS, 'intake.png'), { x: 0, y: 0, width: 1600, height: 900 });
await go('#/pharmacy', 600); await app.eval('scrollTo(0, 0); 1');
await app.shot(path.join(SHOTS, 'dashboard.png'), { x: 0, y: 0, width: 1600, height: 900 });

log('capturing deck slides');
const deck = await newPage();
await deck.viewport(1920, 1080, 1);
await deck.goto(`${BASE}/deck/RxGuard_BD_Pitch_Deck.html`);
await deck.viewport(1920, Math.ceil(await deck.eval('document.documentElement.scrollHeight')), 1);   // every slide inside the viewport
await sleep(300);
for (const id of ['problem', 'business', 'build']) {
  const r = await deck.eval(`(() => { const b = document.getElementById(${JSON.stringify(id)}).getBoundingClientRect(); return { x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height }; })()`);
  await deck.shot(path.join(SHOTS, 'slide_' + id + '.png'), r);
}

// Reuse the deck's embedded fonts for the video frames
const deckHtml = fs.readFileSync(path.join(SUB, 'RxGuard_BD_Pitch_Deck.html'), 'utf8');
fs.writeFileSync(path.join(BUILD, 'fonts.css'), (deckHtml.match(/@font-face\s*{[^}]*}/g) || []).join('\n'));
fs.copyFileSync(path.join(HERE, 'frame.css'), path.join(BUILD, 'frame.css'));

// ---------- 2. narration (Windows text-to-speech), fitted to the rulebook's section windows
const LINES = makeLines(cfg).map((l, i) => ({ ...l, id: 'l' + String(i).padStart(2, '0') }));
function tts(items) {
  const job = path.join(BUILD, 'audio', 'tts.json');
  fs.writeFileSync(job, JSON.stringify(items.map(l => ({ text: spoken(l.text), rate: l.rate, out: path.join(BUILD, 'audio', l.id + '.wav') }))));
  const ps = `$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Speech
$items = Get-Content -Raw -Encoding UTF8 '${job.replace(/'/g, "''")}' | ConvertFrom-Json
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('${String(cfg.voice || 'Microsoft Zira Desktop').replace(/'/g, "''")}')
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(24000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
foreach ($it in $items) { $s.Rate = [int]$it.rate; $s.SetOutputToWaveFile([string]$it.out, $fmt); [void]$s.Speak([string]$it.text); $s.SetOutputToNull() }
$s.Dispose()`;
  execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(ps, 'utf16le').toString('base64')], { stdio: 'inherit' });
  for (const l of items) l.pcm = readWav(path.join(BUILD, 'audio', l.id + '.wav'));
}
function readWav(file) {
  const b = fs.readFileSync(file); let p = 12; let fmt, data;
  while (p < b.length - 8) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { rate: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22), ch: b.readUInt16LE(p + 10) };
    if (id === 'data') data = b.subarray(p + 8, p + 8 + size);
    p += 8 + size + (size % 2);
  }
  if (!fmt || fmt.rate !== 24000 || fmt.bits !== 16 || fmt.ch !== 1) throw new Error('unexpected wav format ' + file);
  return data;
}
const dur = l => l.pcm.length / 48000;

let segs = [], TOTAL;
if (VOICE) {
  // ---------- 2b. recorded narration: cut at the cue points (snapped to the quietest moment nearby),
  // with a short beat added where the cue says so (usually where the screen changes)
  log('using recorded narration', VOICE.file);
  const SR = 24000;
  const raw = execFileSync(FFMPEG, ['-v', 'error', '-i', path.resolve(HERE, VOICE.file), '-af', VOICE.filter || 'highpass=f=70,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 1 << 30 });
  const W10 = SR / 100, energy = [];
  for (let i = 0; (i + 1) * W10 * 2 <= raw.length; i++) { let s = 0; for (let j = i * W10; j < (i + 1) * W10; j++) { const v = raw.readInt16LE(j * 2); s += v * v; } energy.push(s / W10); }
  const snap = (t, r = VOICE.snap ?? 0.45) => {
    let best = t, bv = Infinity;
    for (let f = Math.max(2, Math.round((t - r) * 100)); f <= Math.min(energy.length - 3, Math.round((t + r) * 100)); f++) {
      const v = energy[f - 2] + energy[f - 1] + energy[f] + energy[f + 1] + energy[f + 2];
      if (v < bv) { bv = v; best = f / 100; }
    }
    return best;
  };
  const at = t => Math.round(t * SR) * 2;
  const cues = VOICE.cues.map((c, i) => ({ ...c, id: 'v' + String(i).padStart(2, '0'), from: i === 0 ? 0 : (c.exact ? c.t : snap(c.t, c.snap ?? VOICE.snap ?? 0.45)) }));
  let shift = 0;
  cues.forEach((c, i) => {
    const to = i + 1 < cues.length ? cues[i + 1].from : VOICE.end;
    segs.push({ ...c, start: c.from + shift, lead: c.pause || 0, pcm: raw.subarray(at(c.from), Math.min(at(to), raw.length)) });
    shift += c.pause || 0;
  });
  TOTAL = Math.min(VOICE.end + shift + (VOICE.tail ?? 0.4), VOICE.maxTotal ?? 179.5);
  segs.forEach((s, i) => { s.dur = (i + 1 < segs.length ? segs[i + 1].start : TOTAL) - s.start; });
} else {
log('generating narration');
LINES.forEach(l => { l.rate = cfg.rate || 0; });
tts(LINES);
for (let k = 0; k < SECTIONS.length; k++) {
  const sec = SECTIONS[k], ls = LINES.filter(l => l.section === k), W = sec.end - sec.start;
  while (ls.reduce((a, l) => a + LEAD + dur(l) + MIN_GAP, 0) > W) {
    if (ls[0].rate >= 5) throw new Error(`Section "${sec.name}" narration does not fit in ${W}s`);
    ls.forEach(l => { l.rate += 1; });
    log(`section "${sec.name}" too long, speaking faster (rate ${ls[0].rate})`);
    tts(ls);
  }
}

// Timeline: each section starts exactly on its rulebook boundary; spare time becomes pauses between lines.
for (let k = 0; k < SECTIONS.length; k++) {
  const sec = SECTIONS[k], ls = LINES.filter(l => l.section === k);
  const base = ls.map(l => LEAD + dur(l) + MIN_GAP);
  const spare = (sec.end - sec.start) - base.reduce((a, b) => a + b, 0);
  const extra = Math.min(spare / ls.length, MAX_EXTRA);
  let t = sec.start;
  ls.forEach((l, i) => {
    let d = base[i] + extra;
    if (i === ls.length - 1) d = sec.end - t;          // hold the last picture until the section boundary
    segs.push({ ...l, start: t, dur: d }); t += d;
  });
}
TOTAL = SECTIONS[SECTIONS.length - 1].end;
}

// ---------- 3. frames
log('rendering frames');
const top = k => `<div class="top"><div class="brand"><img src="/app/assets/favicon.svg" alt="">RxGuard BD</div><div class="rail">${SECTIONS.map((s, i) => `<span class="${i === k ? 'on' : i < k ? 'done' : ''}">${i + 1} · ${s.name}</span>`).join('')}</div></div>`;
const tags = v => `<div class="tags">${(v.tags || []).map(([t, kind]) => `<span class="tag ${kind || ''}">${esc(t)}</span>`).join('')}</div>`;
const team = (cfg.teamName || '').trim(), unis = (cfg.universities || '').trim(), url = (cfg.liveUrl || '').trim();
const members = (cfg.members || '').trim();
// team photos: [{ name, photo }] with photo relative to video-maker/; missing files are skipped
const photos = (cfg.teamPhotos || []).filter(p => p && p.photo && fs.existsSync(path.resolve(HERE, p.photo)));
const photoGrid = () => `<div class="tgrid">${photos.map(p =>
  `<figure><img src="/deck/video-maker/${p.photo.replace(/\\/g, '/').replace(/^\.?\//, '')}" alt=""><figcaption>${esc(p.name)}</figcaption></figure>`).join('')}</div>`;
function frameHtml(seg) {
  const v = VISUALS[seg.visual], cap = esc(seg.text);
  const head = (cls = '') => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../fonts.css"><link rel="stylesheet" href="../frame.css"></head><body class="${cls}">`;
  if (v.layout === 'phone') {
    const m = meta[v.shot], h = 928, w = Math.round(h * m.width / m.height), r = m.radius * h / m.height;
    return head() + top(seg.section) + `<div class="left"><p class="eyebrow">${esc(v.eyebrow)}</p><h2>${esc(v.title)}</h2>${tags(v)}` +
      (v.mock ? '<p class="note">Screens from our live Round 1 mockup · sample data</p>' : '') + `<div class="cap">${cap}</div></div>` +
      `<img class="phone" src="../shots/${v.shot}.png" style="width:${w}px;left:${1460 - w / 2}px;border-radius:${r}px" alt=""></body></html>`;
  }
  if (v.layout === 'wide') {
    return head() + top(seg.section) + `<div class="whead"><h2>${esc(v.title)}</h2>${tags(v)}</div>` +
      `<img class="wshot" src="../shots/${v.shot}.png" alt=""><div class="capband">${cap}</div></body></html>`;
  }
  if (v.layout === 'title') {
    const m = meta[v.shot], h = 790, r = m.radius * h / m.height;
    return head('dark') + `<div class="title"><div class="tleft"><img class="logo" src="/app/assets/favicon.svg" alt="">` +
      `<p class="eyebrow">Aethermind 2026 · Round 1 · Medical &amp; Healthcare</p><h1>RxGuard BD</h1>` +
      `<p class="tag2">AI medicine safety and a hyperlocal pharmacy network for Bangladesh</p>` +
      `<div class="pills"><span class="pill teal">SDG 3.8 · Affordable essential medicines</span><span class="pill orange">SDG 3.d · Antimicrobial-resistance risk</span></div>` +
      (team ? `<p class="team"><b class="tname">Team ${esc(team)}</b>${unis ? ' · ' + esc(unis) : ''}` +
        (members && !photos.length ? `<br>${esc(members)}` : '') + '</p>' : '') + '</div>' +
      (photos.length ? photoGrid() : `<img class="tphone" src="../shots/${v.shot}.png" style="border-radius:${r}px" alt="">`) +
      `</div><div class="capband">${cap}</div></body></html>`;
  }
  if (v.layout === 'sdg') {
    return head() + top(seg.section) + `<div class="sdghead"><p class="eyebrow">UN Sustainable Development Goal 3</p><h2>Two targets, measured from day one</h2></div>` +
      `<div class="sdgs"><div class="sdg a"><p class="k">SDG Target 3.8</p><p class="s">Affordable essential medicines</p><p class="m">We measure</p>` +
      `<ul><li>Taka and % saved per prescription</li><li>Interactions and duplicates caught before purchase</li></ul></div>` +
      `<div class="sdg b"><p class="k">SDG Target 3.d</p><p class="s">Antimicrobial-resistance risk</p><p class="m">We measure</p>` +
      `<ul><li>Watch / Reserve antibiotics flagged with guidance</li><li>Antibiotic course-completion rate</li></ul></div></div>` +
      `<div class="capband">${cap}</div></body></html>`;
  }
  if (v.layout === 'end') {
    return head('dark') + `<div class="end"><img class="logo" src="/app/assets/favicon.svg" alt=""><h1>RxGuard BD</h1>` +
      `<p class="tag2">Safer prescriptions for every family</p>` +
      `<div class="pills"><span class="pill ghost">Free for patients</span><span class="pill ghost">Paid by pharmacies</span><span class="pill teal">SDG 3.8</span><span class="pill orange">SDG 3.d</span></div>` +
      (team ? `<p class="team">Team ${esc(team)}${unis ? ' · ' + esc(unis) : ''}</p>` : '') +
      (url ? `<p class="url">Try the mockup: ${esc(url)}</p>` : '') + `</div><div class="capband">${cap}</div></body></html>`;
  }
  throw new Error('unknown layout ' + v.layout);
}
const fr = await newPage();
await fr.viewport(1920, 1080, 1);
for (const seg of segs) {
  const f = path.join(BUILD, 'frames', seg.id + '.html');
  fs.writeFileSync(f, frameHtml(seg));
  await fr.goto(`${BASE}/build/frames/${seg.id}.html`);
  await fr.shot(path.join(BUILD, 'frames', seg.id + '.png'), { x: 0, y: 0, width: 1920, height: 1080 });
}
// transparent overlay with the AI-voice disclosure (Rulebook §7.2)
fs.writeFileSync(path.join(BUILD, 'frames', 'ailabel.html'), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../fonts.css"><link rel="stylesheet" href="../frame.css"></head><body class="clear"><div class="ailabel">Narration: AI-generated voice (Windows text-to-speech)</div></body></html>`);
await fr.s('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
await fr.goto(`${BASE}/build/frames/ailabel.html`);
await fr.shot(path.join(BUILD, 'frames', 'ailabel.png'), { x: 0, y: 0, width: 1920, height: 1080 });

ws.close(); server.close();
try { execFileSync('taskkill', ['/PID', String(edge.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { edge.kill(); }
await sleep(500);
try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch { /* Edge may still hold files */ }

// ---------- 4. narration track
const sampleRate = 24000, totalBytes = Math.round(TOTAL * sampleRate) * 2;
const pcm = Buffer.alloc(totalBytes);
for (const s of segs) { const at = Math.round((s.start + (s.lead ?? LEAD)) * sampleRate) * 2; s.pcm.copy(pcm, at, 0, Math.min(s.pcm.length, totalBytes - at)); }
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + totalBytes, 4); hdr.write('WAVE', 8); hdr.write('fmt ', 12); hdr.writeUInt32LE(16, 16);
hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(sampleRate, 24); hdr.writeUInt32LE(sampleRate * 2, 28);
hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(totalBytes, 40);
const NARR = path.join(BUILD, 'audio', 'narration.wav');
fs.writeFileSync(NARR, Buffer.concat([hdr, pcm]));

// ---------- 5. encode: one short clip per segment (fading in from the previous picture), joined frame-exactly
log('encoding video');
const enc = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS)];
const q = ['-y', '-hide_banner', '-loglevel', 'error'];
const CLIPS = path.join(BUILD, 'clips'); fs.mkdirSync(CLIPS, { recursive: true });
const prep = `fps=${FPS},format=yuv420p,setsar=1`;
const list = [];
segs.forEach((s, i) => {
  const frames = Math.round((s.start + s.dur) * FPS) - Math.round(s.start * FPS), D = frames / FPS;
  const img = path.join(BUILD, 'frames', s.id + '.png'), out = path.join(CLIPS, s.id + '.mp4');
  const last = i === segs.length - 1;
  const tail = last ? `,fade=t=out:st=${(D - 0.8).toFixed(3)}:d=0.8` : '';
  const a = i === 0
    ? ['-loop', '1', '-framerate', String(FPS), '-t', (D + 0.2).toFixed(3), '-i', img, '-filter_complex', `[0:v]${prep},fade=t=in:st=0:d=0.6${tail}[v]`]
    : ['-loop', '1', '-framerate', String(FPS), '-t', (XF + 0.2).toFixed(3), '-i', path.join(BUILD, 'frames', segs[i - 1].id + '.png'),
       '-loop', '1', '-framerate', String(FPS), '-t', (D + 0.2).toFixed(3), '-i', img,
       '-filter_complex', `[0:v]${prep}[a];[1:v]${prep}[b];[a][b]xfade=transition=fade:duration=${XF}:offset=0${tail}[v]`];
  execFileSync(FFMPEG, [...q, ...a, '-map', '[v]', '-frames:v', String(frames), ...enc, '-video_track_timescale', '15360', '-an', out], { stdio: 'inherit' });
  list.push(`file '${out.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`);
});
fs.writeFileSync(path.join(CLIPS, 'list.txt'), list.join('\n'));
const silentTmp = path.join(BUILD, 'silent.mp4');
execFileSync(FFMPEG, [...q, '-f', 'concat', '-safe', '0', '-i', path.join(CLIPS, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', silentTmp], { stdio: 'inherit' });
enc.push('-movflags', '+faststart');
if (VOICE) {
  // recorded human voice: no AI-voice label needed
  execFileSync(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-i', silentTmp, '-i', NARR, '-map', '0:v', '-map', '1:a', '-t', TOTAL.toFixed(3),
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', OUT_VOICE], { stdio: 'inherit' });
} else {
// silent version gets a quiet audio track too, so every player and YouTube treat it as a normal video
execFileSync(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-i', silentTmp, '-f', 'lavfi', '-t', TOTAL.toFixed(3), '-i', 'anullsrc=r=48000:cl=stereo',
  '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', OUT_SILENT], { stdio: 'inherit' });
execFileSync(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-stats', '-i', silentTmp, '-loop', '1', '-framerate', String(FPS), '-i', path.join(BUILD, 'frames', 'ailabel.png'), '-i', NARR,
  '-filter_complex', '[0:v][1:v]overlay=0:0:shortest=1,format=yuv420p[v]', '-map', '[v]', '-map', '2:a', '-t', TOTAL.toFixed(3),
  ...enc, '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', OUT_VOICE], { stdio: 'inherit' });
}

fs.writeFileSync(path.join(BUILD, 'timeline.json'), JSON.stringify(segs.map(({ pcm, ...s }) => ({ ...s, speech: +dur({ pcm }).toFixed(2) })), null, 1));
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
log('timeline:');
for (const s of segs) log(`${fmt(s.start)}  [${SECTIONS[s.section].name}] ${s.visual.padEnd(10)} ${s.text}`);
log('done:', OUT_VOICE, VOICE ? '' : '| ' + OUT_SILENT, '| total', fmt(TOTAL));
