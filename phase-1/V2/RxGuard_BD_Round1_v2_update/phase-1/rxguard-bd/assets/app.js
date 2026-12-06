/*
 * RxGuard BD — Round 1 static UI mockup.
 * Presentation only: hash routing + rendering of hardcoded sample data (assets/data.js).
 * There is no OCR, AI/ML, safety engine, database or network call in this file.
 */
(function () {
  'use strict';

  var D = window.RX;
  var state = { line3: null, reserved: null, playing: null, intakeSaved: false, mapVisible: true, selectedPharmacy: 'p1', reminded: {}, flashInteraction: false };
  var timers = [];

  /* ---------- helpers ---------- */
  var ICONS = {
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    sunrise: '<path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    barcode: '<path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'
  };
  function icon(name, size) {
    size = size || 20;
    return '<svg class="ic" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  function taka(n) { return '৳' + Math.round(n).toLocaleString('en-IN'); }
  function taka2(n) { return '৳' + n.toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function $(s) { return document.querySelector(s); }
  function backbar(href, title) {
    return '<div class="backbar"><a href="' + href + '" aria-label="Back">' + icon('arrowLeft', 18) + '</a><span>' + title + '</span></div>';
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  /* ---------- prescription paper ---------- */
  function rxPaper(mode) {
    var p = D.prescription;
    var lines = p.lines.map(function (l) {
      var boxed = mode === 'boxes';
      var warn = boxed && l.id === 3;
      return '<div class="rx-line' + (boxed ? ' box' : '') + (warn ? ' warn' : '') + '">' +
        (boxed ? '<span class="num">' + l.id + '</span>' : '') + esc(l.hand) + '<span class="dose">' + esc(l.dose) + '</span></div>';
    }).join('');
    return '<div class="rx-paper ' + mode + '" role="img" aria-label="Sample handwritten prescription with 5 medicines">' +
      '<div class="rx-head"><b>' + esc(p.clinic) + '</b><span>' + esc(p.doctor) + '</span></div>' +
      '<div class="rx-meta"><span>' + esc(p.patient) + '</span><span>' + esc(p.date) + '</span></div>' +
      '<div class="rx-sym">℞</div><div class="rx-lines">' + lines + '</div><div class="rx-sign">Sd/-</div></div>';
  }

  /* ================= PATIENT APP ================= */
  function home() {
    return '<p class="hello bn">শুভ সকাল</p>' +
      '<h1 class="h1">Is this prescription safe?</h1>' +
      '<p class="sub">Scan it to check for dangerous combinations, find cheaper brands of the same medicine, and get a Bangla dose schedule.</p>' +
      '<a class="scan-cta" href="#/scan"><span class="scan-ic">' + icon('camera', 26) + '</span>' +
      '<span><b>Scan a prescription</b><span class="bn">প্রেসক্রিপশন স্ক্যান করুন</span></span>' + icon('arrowRight', 20) + '</a>' +
      '<div class="quick">' +
      '<a href="#/schedule">' + icon('calendar', 22) + '<span>My dose schedule</span></a>' +
      '<a href="#/pharmacies">' + icon('mapPin', 22) + '<span>Find medicine nearby</span></a>' +
      '<a href="#/savings"><span class="tk">৳</span><span>Cheaper brands</span></a>' +
      '</div>' +
      '<div class="card"><div class="row-between"><b>Today’s doses</b><span class="small muted">3 of 9 taken</span></div>' +
      '<div class="progress"><i style="width:33%"></i></div>' +
      '<p class="small muted" style="margin:8px 0 0">Next: <b style="color:var(--ink)">Motigut 10</b> before lunch · 1:00 PM</p></div>' +
      '<div class="card"><span class="badge amber">' + icon('shield', 12) + ' Antibiotic course</span>' +
      '<p style="margin:8px 0 0"><b>Zimax 500</b> — day 2 of 5. Finish the full course even if you feel better.</p></div>' +
      '<p class="disclaimer">' + icon('info', 14) + '<span>RxGuard BD helps you double-check. It does not replace your doctor or pharmacist.</span></p>';
  }

  function scan() {
    return '<div class="cam-top"><a href="#/" class="cam-x" aria-label="Close camera">' + icon('x', 16) + '</a><span>Fit the whole prescription inside the frame</span></div>' +
      '<div class="viewfinder"><div class="frame"></div>' + rxPaper('tilt') + '<div class="scanline"></div></div>' +
      '<div class="cam-bottom">' +
      '<button class="cam-side" data-action="toast" data-msg="Gallery upload comes in the build phase. This mockup uses a sample prescription." aria-label="Upload from gallery">' + icon('image', 22) + '</button>' +
      '<a class="shutter" href="#/crop" aria-label="Take photo of sample prescription"></a>' +
      '<span class="cam-side" aria-hidden="true">AUTO</span></div>' +
      '<p class="cam-hint bn">আলো ভালো রেখে ছবি তুলুন · Tap the shutter</p>';
  }

  function crop() {
    return backbar('#/scan', 'Confirm medicine lines') +
      '<p class="sub">We found <b style="color:var(--ink)">5 medicine lines</b> and straightened the photo. Line 3 is hard to read, so we’ll ask you about it next.</p>' +
      rxPaper('boxes') +
      '<div class="legend"><span><i class="sw"></i>Clear</span><span><i class="sw warn"></i>Hard to read</span></div>' +
      '<a class="btn btn-primary btn-block" href="#/decode">' + icon('shield', 18) + ' Looks right, so check my medicines</a>' +
      '<button class="btn btn-ghost btn-block mt8" data-action="toast" data-msg="In the full app you drag the box edges to adjust. Static mockup only.">Adjust a box</button>';
  }

  var DECODE_STEPS = [
    'Cleaning the photo (straighten, contrast, shadows)',
    'Reading the handwriting line by line',
    'Matching to 21,000+ registered BD medicines',
    'Checking interactions, duplicates & antibiotics'
  ];
  function decode() {
    return backbar('#/crop', 'Checking your prescription') +
      '<div class="decode-hero">' + icon('shield', 36) + '</div>' +
      '<ol class="proc">' + DECODE_STEPS.map(function (s, i) { return '<li data-i="' + i + '"><span class="dot"></span><span>' + s + '</span></li>'; }).join('') + '</ol>' +
      '<p class="small muted center">Mockup: this progress is simulated, and the results are pre-set sample data.</p>' +
      '<a class="btn btn-ghost btn-block" href="#/results">Skip to results</a>';
  }
  function runDecode() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.proc li'));
    var step = 750;
    function mark(upTo) {
      items.forEach(function (li, j) {
        li.classList.toggle('active', j === upTo);
        if (j < upTo && !li.classList.contains('done')) {
          li.classList.add('done');
          li.querySelector('.dot').innerHTML = icon('check', 13);
        }
      });
    }
    items.forEach(function (_, i) { later(function () { mark(i); }, i * step); });
    later(function () { mark(items.length); }, items.length * step);
    later(function () { location.hash = '#/results'; }, items.length * step + 450);
  }

  function results() {
    var picked = state.line3;
    var hasInteraction = picked === 'motigut';
    var count = 2 + (hasInteraction ? 1 : 0);
    var head = picked
      ? '<b>' + count + ' things to check before you buy</b>'
      : '<b>1 medicine needs your confirmation</b><div class="small muted">Plus 2 warnings below</div>';
    return backbar('#/crop', 'Your prescription') +
      '<div class="summary' + (picked ? '' : ' pending') + '"><div class="summary-ic">' + icon('alert', 22) + '</div><div>' + head +
      '<div class="chips">' + (hasInteraction ? '<span class="badge red">1 major interaction</span>' : '') +
      '<span class="badge violet">1 duplicate</span><span class="badge amber">1 Watch antibiotic</span></div></div></div>' +
      confirmCard(picked) +
      (hasInteraction ? interactionAlert() : '') +
      '<div class="alert violet"><div class="alert-h">' + icon('copy', 18) + '<b>Same medicine twice</b><span class="src">Generic match</span></div>' +
      '<p><b>Seclo 20</b> and <b>Losectil 20</b> are both <b>Omeprazole 20 mg</b>. Taking both doubles the dose.</p>' +
      '<p class="do">Ask your doctor which one to keep.</p></div>' +
      '<div class="alert amber"><div class="alert-h">' + icon('shield', 18) + '<b>WHO “Watch” antibiotic</b><span class="src">WHO AWaRe</span></div>' +
      '<p><b>Azithromycin</b> (Zimax) is in the WHO Watch group. Misuse drives drug-resistant infections.</p>' +
      '<p class="do">Take all 5 days. Don’t stop early, share, or save leftovers.</p>' +
      '<p class="bn" style="margin-top:4px">পুরো ৫ দিনের কোর্স শেষ করুন।</p></div>' +
      '<h2 class="h2">Medicines found (5)</h2>' +
      '<div class="card">' + D.medicines.map(medRow).join('') + '</div>' +
      '<a class="btn btn-primary btn-block" href="#/savings"><span>৳</span> See cheaper same-medicine brands</a>' +
      '<a class="btn btn-ghost btn-block mt8" href="#/schedule">' + icon('calendar', 18) + ' Make my Bangla schedule</a>' +
      '<p class="disclaimer">' + icon('info', 14) + '<span>Each warning shows the database it comes from. Safety checks are fixed database lookups, not AI guesses.</span></p>';
  }
  function confirmCard(picked) {
    if (picked) {
      var c = D.line3Candidates.filter(function (x) { return x.id === picked; })[0];
      return '<div class="confirmed">' + icon('check', 16) + '<span>Line 3 confirmed as <b>' + c.name + '</b> (' + c.generic + ')</span>' +
        '<button class="link" data-action="unpick">Change</button>' +
        (picked !== 'motigut' ? '<span class="demo-note">Demo: the next screens use the sample answer, Motigut 10.</span>' : '') + '</div>';
    }
    return '<div class="confirm"><div class="row-between"><b>Line 3 is hard to read</b><span class="badge amber">76% sure</span></div>' +
      '<div class="crop-snip">Tab. Motigvt 10</div>' +
      '<p class="small">Which medicine is it? We won’t guess when a mistake could hurt.</p>' +
      D.line3Candidates.map(function (c) {
        return '<button class="choice" data-action="pick" data-id="' + c.id + '"><span><b>' + c.name + '</b><span class="gen">' + c.generic + '</span>' +
          (c.warn ? '<span class="lookalike">' + icon('alert', 12) + c.warn + '</span>' : '') + '</span><span class="score">' + c.score + '%</span></button>';
      }).join('') +
      '<button class="choice ghost" data-action="toast" data-msg="The ask-a-pharmacist step comes in the build phase.">None of these — ask a pharmacist</button></div>';
  }
  function interactionAlert() {
    return '<div class="alert red' + (state.flashInteraction ? ' flash' : '') + '"><div class="alert-h">' + icon('alert', 18) + '<b>Major interaction</b><span class="src">DDInter</span></div>' +
      '<p><b>Zimax (Azithromycin)</b> + <b>Motigut (Domperidone)</b>: both can lengthen the heart’s QT interval and raise the risk of a dangerous heart rhythm.</p>' +
      '<p class="do">Show this to your doctor before taking them together.</p>' +
      '<p class="bn" style="margin-top:4px">এই দুটি ওষুধ একসাথে খাওয়ার আগে ডাক্তারকে জানান।</p></div>';
  }
  function medRow(m) {
    var name = m.brand, gen = m.generic, conf = m.confidence;
    var isLine3 = m.line === 3;
    if (isLine3 && state.line3 && state.line3 !== 'motigut') {
      var c = D.line3Candidates.filter(function (x) { return x.id === state.line3; })[0];
      name = c.name; gen = c.generic;
    }
    var tags = [];
    if (m.tags.indexOf('interaction') > -1 && state.line3 === 'motigut') tags.push('<span class="badge red">Interaction</span>');
    if (m.tags.indexOf('watch') > -1) tags.push('<span class="badge amber">Watch antibiotic</span>');
    if (m.tags.indexOf('duplicate') > -1) tags.push('<span class="badge violet">Duplicate</span>');
    if (isLine3 && !state.line3) tags.push('<span class="badge amber">Needs your confirmation</span>');
    var confLabel = isLine3 && state.line3 ? 'You ✓' : conf + '%';
    return '<div class="med"><span class="pill">' + m.line + '</span><div class="grow"><div class="name">' + name + '</div>' +
      '<div class="gen">' + gen + ' · ' + m.form + '</div>' +
      '<div class="pattern">' + m.pattern + ' · ' + m.timing + ' · ' + m.days + ' days</div>' +
      '<div class="tags">' + tags.join('') + '</div></div>' +
      '<div class="conf"><span>' + confLabel + '</span><span class="meter' + (conf < 80 && !(isLine3 && state.line3) ? ' low' : '') + '"><i style="width:' + (isLine3 && state.line3 ? 100 : conf) + '%"></i></span></div></div>';
  }

  function savingsTotals() {
    var before = 0, after = 0;
    D.savings.forEach(function (r) {
      var best = Math.min.apply(null, [r.prescribed.price].concat(r.options.map(function (o) { return o.price; })));
      before += r.prescribed.price * r.qty;
      after += best * r.qty;
    });
    return { before: before, after: after, saved: before - after, pct: Math.round((before - after) / before * 100) };
  }
  function savings() {
    var t = savingsTotals();
    return backbar('#/results', 'Cheaper same-medicine brands') +
      '<div class="save-hero"><span class="small">You could save on this prescription</span>' +
      '<div class="big">' + taka(t.saved) + ' <span class="pct">−' + t.pct + '%</span></div>' +
      '<span class="small">' + taka(t.before) + ' → ' + taka(t.after) + ' for the full course</span></div>' +
      D.savings.map(saveRow).join('') +
      '<div class="alert violet slim"><p><b>Ask your doctor about the duplicate.</b> Dropping Losectil 20 (same medicine as Seclo 20) would avoid another <b>' + taka(D.duplicateCost) + '</b>.</p></div>' +
      '<p class="disclaimer">' + icon('info', 14) + '<span>Only registered brands with the <b>same molecule and strength</b> are shown. Switch only with your doctor’s or pharmacist’s OK. Prices on this screen are illustrative sample values; the build phase uses unit MRP from the BD medicine catalogue.</span></p>' +
      '<a class="btn btn-primary btn-block" href="#/pharmacies">' + icon('mapPin', 18) + ' Find these nearby</a>';
  }
  function saveRow(r) {
    var best = null;
    r.options.forEach(function (o) { if (!best || o.price < best.price) best = o; });
    var cheaper = best && best.price < r.prescribed.price;
    var body;
    if (cheaper) {
      body = r.options.slice().sort(function (a, b) { return a.price - b.price; }).map(function (o) {
        var isBest = o === best;
        return '<div class="alt' + (isBest ? ' best' : '') + '"><span>' + (isBest ? icon('check', 14) + ' ' : '') + '<b>' + o.brand + '</b></span>' +
          '<span>' + taka2(o.price) + '/unit' + (isBest ? '<span class="save-chip">save ' + taka((r.prescribed.price - o.price) * r.qty) + '</span>' : '') + '</span></div>';
      }).join('');
    } else {
      body = '<div class="alt"><span class="muted">' + r.note + '</span></div>';
    }
    return '<div class="card"><div class="row-between"><div><div class="name">' + r.prescribed.brand + ' <span class="badge grey">prescribed</span></div>' +
      '<div class="gen">' + r.generic + ' · ' + r.qty + ' units</div></div>' +
      '<div class="right"><span class="' + (cheaper ? 'strike' : '') + '">' + taka2(r.prescribed.price) + '/unit</span></div></div>' + body + '</div>';
  }

  function schedule() {
    return backbar('#/results', 'My dose schedule') +
      '<div class="lang-row"><span class="bn">আজকের ওষুধ</span><span class="small muted">Today · Wed 2 Dec</span></div>' +
      '<div class="alert red slim" style="margin-bottom:12px"><p>' + icon('alert', 14) + ' <b>Zimax + Motigut:</b> ask your doctor before taking them together.</p></div>' +
      D.schedule.map(slotCard).join('') +
      '<div class="card"><div class="row-between"><b>Antibiotic course · Zimax 500</b><span class="badge amber">Watch</span></div>' +
      '<div class="course">' + [1, 2, 3, 4, 5].map(function (d) {
        return '<span class="' + (d < 2 ? 'done' : '') + (d === 2 ? 'today' : '') + '">' + (d < 2 ? icon('check', 14) : 'Day ' + d) + '</span>';
      }).join('') + '</div>' +
      '<p class="bn" style="margin:6px 0 0">ভালো লাগলেও পুরো ৫ দিনের কোর্স শেষ করুন।</p>' +
      '<p class="small muted" style="margin:2px 0 0">Finish all 5 days even if you feel better.</p></div>' +
      '<div class="card refill-row">' + icon('bell', 18) + '<span class="grow">Refill reminder for Seclo 20 on day 12</span>' +
      '<label class="switch"><input type="checkbox" checked aria-label="Refill reminder"><span></span></label></div>' +
      '<div class="hold">' + icon('info', 14) + '<span>Losectil 20 is on hold because it duplicates Seclo 20. Ask your doctor.</span></div>' +
      '<a class="btn btn-primary btn-block" href="#/pharmacies">' + icon('mapPin', 18) + ' Find these medicines nearby</a>';
  }
  function slotCard(s) {
    var playing = state.playing === s.id;
    return '<div class="slot ' + s.id + '"><div class="slot-head"><span class="slot-ic">' + icon(s.icon, 22) + '</span>' +
      '<div><b class="bn">' + s.bn + '</b> <span class="muted">· ' + s.en + '</span><div class="small muted">' + s.time + '</div></div>' +
      '<button class="play' + (playing ? ' on' : '') + '" data-action="play" data-id="' + s.id + '" aria-label="Play Bangla instructions for ' + s.en + '">' +
      (playing ? '<span class="wave"><i></i><i></i><i></i><i></i></span>' : icon('volume', 18)) + '</button></div>' +
      s.doses.map(function (d) {
        return '<div class="dose"><span class="pilldot" style="background:' + d.color + '"></span><span class="grow"><b>' + d.med + '</b> <span class="muted">× ' + d.n + '</span></span><span class="meal">' + d.meal + '</span></div>';
      }).join('') +
      (playing ? '<div class="caption" aria-live="polite">' + s.voice + '<small>Mockup shows the caption. Bangla voice playback is added in the build phase.</small></div>' : '') +
      '</div>';
  }

  function pharmacies() {
    var sel = state.selectedPharmacy;
    return backbar('#/savings', 'Find nearby') +
      '<div class="search">' + icon('search', 16) + '<span>4 medicines from your prescription</span></div>' +
      mapSvg(sel) +
      '<p class="small muted" style="margin:6px 2px 10px">Live stock from pharmacies using RxGuard Pharmacy OS · illustrative map</p>' +
      D.pharmacies.map(function (p) { return pharmRow(p, sel); }).join('');
  }
  function pharmRow(p, sel) {
    var full = p.stock === p.of;
    var reserved = state.reserved === p.id;
    return '<div class="ph' + (p.id === sel ? ' sel' : '') + '" data-action="selph" data-id="' + p.id + '" tabindex="0" role="button" aria-pressed="' + (p.id === sel) + '">' +
      '<div class="row-between"><b>' + p.name + '</b><span class="badge ' + (full ? 'green' : 'amber') + '">' + p.stock + '/' + p.of + ' in stock</span></div>' +
      '<div class="small muted">' + p.dist + ' · ' + p.walk + ' walk · ' + p.open + '</div>' +
      (p.missing ? '<div class="small" style="color:var(--amber)">Missing: ' + p.missing + '</div>' : '') +
      '<div class="row-between mt8"><span class="small muted">Stock updated ' + p.updated + '</span>' +
      (reserved
        ? '<span class="badge green">' + icon('check', 12) + ' Reserved · ' + D.reserveCode + '</span>'
        : '<button class="btn btn-sm ' + (full ? 'btn-primary' : 'btn-ghost') + '" data-action="reserve" data-id="' + p.id + '">Reserve</button>') +
      '</div></div>';
  }
  function mapSvg(sel) {
    var pins = D.pharmacies.map(function (p) {
      var cls = 'pin' + (p.id === sel ? ' sel' : '') + (p.stock < p.of ? ' part' : '');
      var s = p.id === sel ? 1.25 : 1;
      return '<g class="' + cls + '" data-action="selph" data-id="' + p.id + '" transform="translate(' + p.x + ' ' + p.y + ') scale(' + s + ')">' +
        '<path d="M0 0c-7-9-11-14-11-20a11 11 0 0 1 22 0c0 6-4 11-11 20z"/><text y="-16" text-anchor="middle">' + p.stock + '</text></g>';
    }).join('');
    return '<svg class="map" viewBox="0 0 350 220" role="img" aria-label="Illustrative map of nearby pharmacies around Merul Badda">' +
      '<rect width="350" height="220" fill="#e6eee8"/>' +
      '<rect x="146" y="70" width="70" height="40" rx="6" fill="#d3e5d8"/>' +
      '<path d="M268 -5 C 300 40, 340 30, 360 22 L 360 -5 Z" fill="#cfe2ef"/>' +
      '<path d="M40 -10 L 62 230" class="road thin"/>' +
      '<path d="M-10 196 L 360 206" class="road thin"/>' +
      '<path d="M-10 58 L 360 74" class="road"/>' +
      '<path d="M236 -10 L 254 230" class="road"/>' +
      '<path d="M-10 146 C 80 136, 160 124, 360 136" class="road big"/>' +
      '<path d="M124 -10 L 140 230" class="road big"/>' +
      '<text x="112" y="40" class="lbl" transform="rotate(84 112 40)">Pragati Sarani</text>' +
      '<text x="262" y="124" class="lbl">Merul Badda</text>' +
      '<text x="20" y="214" class="lbl">Rampura</text>' +
      '<g class="me" transform="translate(150 142)"><circle r="15"/><circle r="6"/></g>' +
      pins + '</svg>';
  }

  /* ================= PHARMACY OS ================= */
  function posShell(path, content) {
    var nav = [
      ['/pharmacy', 'grid', 'Dashboard'],
      ['/pharmacy/intake', 'upload', 'Stock intake'],
      [null, 'package', 'Inventory'],
      [null, 'clock', 'Expiry risk'],
      [null, 'users', 'Refill patients'],
      [null, 'bell', 'Reservations']
    ];
    return '<div class="pos"><nav class="pos-side" aria-label="Pharmacy OS">' +
      '<div class="pos-store"><b>Shifa Medical Hall</b><span>Merul Badda · sample store</span></div>' +
      nav.map(function (n) {
        if (n[0]) return '<a href="#' + n[0] + '" class="' + (n[0] === path ? 'active' : '') + '">' + icon(n[1], 18) + n[2] + '</a>';
        return '<button data-action="toast" data-msg="The ' + n[2] + ' screen comes in the build phase. The dashboard shows a preview.">' + icon(n[1], 18) + n[2] + '</button>';
      }).join('') +
      '<div class="pos-plan">Plan: <b>Pro AI</b> · ৳1,200/mo<br><span style="opacity:.75">Standard ৳500/mo</span></div>' +
      '</nav><div class="pos-main">' + content + '</div></div>';
  }
  function expiryRows() {
    return D.expiry.map(function (r) {
      var o = {}; for (var k in r) o[k] = r[k];
      o.atRisk = Math.max(0, r.stock - r.forecast) * r.unit;
      return o;
    });
  }
  function posDashboard() {
    var rows = expiryRows();
    var flagged = rows.filter(function (r) { return r.risk !== 'Low'; });
    var atRisk = flagged.reduce(function (s, r) { return s + r.atRisk; }, 0);
    var riskCls = { High: 'red', Medium: 'amber', Low: 'green' };
    var vis = state.mapVisible;
    var reservations = (state.reserved === 'p1'
      ? '<div class="list-row new"><div><b>' + D.reserveCode + '</b> · 4 items<div class="small">Just now from the RxGuard app · pick-up within 2 hrs</div></div><span class="badge green">New</span></div>'
      : '') +
      '<div class="list-row"><div><b>RX-4809</b> · 3 items<div class="small">Pick-up by 6:30 PM</div></div><span class="badge brand">Packed</span></div>' +
      '<div class="list-row"><div><b>RX-4796</b> · 2 items<div class="small">Collected 10:15 AM</div></div><span class="badge grey">Done</span></div>';

    return '<div class="pos-head"><div><p class="eyebrow">Pharmacy OS · Dashboard</p>' +
      '<h1 class="h1">Good morning. ' + flagged.length + ' batches need attention</h1>' +
      '<p class="sub">Wednesday, 2 December 2026 · stock synced from 3 distributor challans this week</p></div>' +
      '<button class="vis' + (vis ? ' on' : '') + '" data-action="mapvis" aria-pressed="' + vis + '"><span class="knob"></span>' + (vis ? 'Visible to nearby patients' : 'Hidden from patient map') + '</button></div>' +
      '<div class="kpis">' +
      kpi('412', 'Products in stock', '') +
      kpi(String(flagged.length), 'Batches at expiry risk', 'amber') +
      kpi(taka(atRisk), 'Stock value at risk', 'red') +
      kpi('37', 'Refill reminders due this week', '') +
      kpi(String(state.reserved === 'p1' ? 7 : 6), 'App reservations today', 'green') +
      '</div>' +
      '<div class="grid2"><section class="panel"><div class="row-between"><div><h3>Expiry risk forecast</h3>' +
      '<p class="small muted">A batch is high risk when forecast sales before expiry are lower than the stock on hand.</p></div>' +
      '<span class="badge brand">Forecast model · build phase</span></div>' +
      '<div class="tablewrap"><table><thead><tr><th>Product · batch</th><th>Expires</th><th class="num">Stock</th><th class="num">Forecast sales</th><th class="num">Value at risk</th><th>Risk</th><th>Suggested action</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td><b>' + r.product + '</b><div class="small muted">' + r.batch + '</div></td>' +
          '<td class="nowrap">' + r.exp + '<div class="small muted">' + r.days + ' days</div></td>' +
          '<td class="num">' + r.stock.toLocaleString('en-IN') + '</td>' +
          '<td class="num">' + r.forecast.toLocaleString('en-IN') + '</td>' +
          '<td class="num">' + (r.atRisk ? taka(r.atRisk) : '—') + '</td>' +
          '<td><span class="badge ' + riskCls[r.risk] + '">' + r.risk + '</span></td>' +
          '<td class="small">' + r.action + '</td></tr>';
      }).join('') +
      '</tbody></table></div></section>' +
      '<div class="stack">' +
      '<section class="panel"><h3>Refills due</h3><p class="small muted">Bring chronic patients back before they run out</p>' +
      D.refills.map(function (r) {
        var sent = state.reminded[r.id];
        return '<div class="list-row"><div><b>' + r.who + '</b><div class="small">' + r.med + ' · ' + r.due + '</div></div>' +
          (sent ? '<span class="badge green">' + icon('check', 12) + ' Sent</span>' : '<button class="btn btn-sm btn-ghost" data-action="remind" data-id="' + r.id + '">Remind</button>') + '</div>';
      }).join('') + '</section>' +
      '<section class="panel"><h3>Reservations from the app</h3>' + reservations + '</section>' +
      '<section class="panel"><h3>Stock-out watch</h3>' +
      D.stockouts.map(function (s) {
        return '<div class="list-row"><div><b>' + s.med + '</b><div class="small">' + s.left + ' · runs out in ' + s.days + '</div></div><span class="badge red">Re-order</span></div>';
      }).join('') + '</section>' +
      '</div></div>';
  }
  function kpi(v, l, cls) { return '<div class="kpi ' + cls + '"><div class="v">' + v + '</div><div class="l">' + l + '</div></div>'; }

  function posIntake() {
    var c = D.challan;
    var total = c.rows.reduce(function (s, r) { return s + r.qty * r.tp; }, 0);
    var saved = state.intakeSaved;
    return '<div class="pos-head"><div><p class="eyebrow">Pharmacy OS · Stock intake</p>' +
      '<h1 class="h1">Scan a distributor challan. No typing.</h1>' +
      '<p class="sub">Take a photo, the rows are read, you check them, and stock, batches and expiry dates update.</p></div>' +
      '<ol class="stepper"><li class="done">Photo</li><li class="' + (saved ? 'done' : 'current') + '">Review</li><li class="' + (saved ? 'done' : '') + '">Saved</li></ol></div>' +
      '<div class="intake"><section class="panel"><div class="row-between"><h3>Captured challan</h3><span class="small muted">photo · 30 Nov</span></div>' +
      challanPaper(c) +
      '<div class="row gap mt12"><button class="btn btn-sm btn-ghost" data-action="toast" data-msg="CSV upload comes in the build phase.">' + icon('file', 16) + ' Upload CSV</button>' +
      '<button class="btn btn-sm btn-ghost" data-action="toast" data-msg="Barcode scanning comes in the build phase.">' + icon('barcode', 16) + ' Scan barcode</button></div></section>' +
      '<section class="panel"><div class="row-between"><h3>Read from challan · ' + c.rows.length + ' items</h3><span class="badge brand">Invoice reader · build phase</span></div>' +
      '<p class="small muted">Edit any cell before saving. Rows that need a look are highlighted.</p>' +
      '<div class="tablewrap"><table class="edit"><thead><tr><th>Product</th><th>Batch</th><th>Expiry</th><th class="num">Qty</th><th class="num">Trade price</th><th>Check</th></tr></thead><tbody>' +
      c.rows.map(function (r) {
        return '<tr class="' + (r.flag ? 'flag' : '') + '">' +
          '<td><input class="w-prod" value="' + esc(r.product) + '" aria-label="Product"></td>' +
          '<td><input class="w-batch" value="' + esc(r.batch) + '" aria-label="Batch"></td>' +
          '<td><input class="w-exp" value="' + esc(r.exp) + '" aria-label="Expiry"></td>' +
          '<td class="num"><input class="w-num" value="' + r.qty + '" aria-label="Quantity"></td>' +
          '<td class="num"><input class="w-num" value="' + r.tp.toFixed(2) + '" aria-label="Trade price"></td>' +
          '<td>' + (r.flag ? '<span class="badge ' + r.flagType + '">' + r.flag + '</span>' : '<span class="badge green">' + icon('check', 12) + ' ' + r.conf + '%</span>') + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<div class="row-between mt12"><span class="small muted">Total ' + taka(total) + ' · ' + c.rows.length + ' batches</span>' +
      (saved ? '<span class="badge green">' + icon('check', 12) + ' Added to stock · patient map updated</span>' : '<button class="btn btn-primary" data-action="saveintake">Add ' + c.rows.length + ' items to stock</button>') +
      '</div></section></div>';
  }
  function challanPaper(c) {
    return '<div class="challan" role="img" aria-label="Sample printed distributor challan"><div class="co">' + c.distributor + '</div>' +
      '<div>' + c.depot + '</div><div class="row-between" style="margin-top:6px"><span>Challan: ' + c.no + '</span><span>Date: ' + c.date + '</span></div>' +
      '<table><thead><tr><th>Item</th><th>Batch</th><th>Exp</th><th class="num">Qty</th><th class="num">TP</th></tr></thead><tbody>' +
      c.rows.map(function (r) {
        return '<tr class="' + (r.flag ? 'hl' : '') + '"><td>' + r.product + '</td><td>' + r.batch + '</td><td>' + r.exp + '</td><td class="num">' + r.qty + '</td><td class="num">' + r.tp.toFixed(2) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ================= ABOUT ================= */
  function about() {
    return '<div class="about">' +
      '<div class="about-hero"><p class="eyebrow">Aethermind 2026 · Round 1 submission</p>' +
      '<h1>Every medicine transaction deserves a traceable journey</h1>' +
      '<p class="lede">RxGuard BD is a connected medicine safety, access, patient care and pharmacy management ecosystem. Its central idea is the <b>Medicine Journey Record</b>: one auditable record that links the prescription, the pharmacist’s verification, the product actually dispensed, how any difference was resolved, and what the patient was told.</p>' +
      '<div class="meta-chips"><span class="badge brand">Category 2.2 · Medical & Healthcare</span><span class="badge green">Primary: SDG Target 3.8</span><span class="badge amber">Secondary: SDG Target 3.d</span></div>' +
      '<p style="margin-top:14px"><a class="btn btn-primary" href="#/journey">' + icon('arrowRight', 18) + ' Walk through one dispensing transaction</a></p></div>' +

      '<section><h2>The problem: connected stages, disconnected records</h2>' +
      '<p class="muted" style="max-width:70ch;margin:0 0 12px">Medicine safety and access depend on a sequence of decisions: understanding the prescription, verifying the selected product, dispensing it correctly, communicating instructions and keeping reliable pharmacy records. These stages are often handled through disconnected processes. These studies support the related problems. They do not measure how often prescription-to-dispense mismatches happen.</p>' +
      '<div class="stats">' +
      stat('46%', 'of 900 outpatient prescriptions in three Bangladeshi cities had illegible handwriting (2016 survey: Rajshahi, Naogaon, Bogra)', 'Haque et al., J Appl Pharm Sci 6(6):42–46, 2016') +
      stat('56.6%', 'of surveyed antibiotic purchases were made without a prescription; 73.5% of antibiotics observed were WHO Watch group (385 customers, 1,000 dispensing events, 2024)', 'Masud et al., Explor Res Clin Soc Pharm 15:100485, 2024') +
      stat('87.9%', 'of healthcare-spending households had out-of-pocket medicine costs; the poorest spent 9.97% of household expenditure on medicines vs 5.86% for the wealthiest (46,080 households)', 'Serván-Mori et al., PLOS ONE 17(9), HIES 2016–17') +
      '<div class="stat"><div class="v">Gap</div><p>How often a dispensed product differs from what was prescribed in Bangladeshi community pharmacies has no robust national estimate that we could find. Measuring it is what our pilot is for. We do not invent a number.</p><div class="src">Evidence gap, stated openly</div></div>' +
      '</div></section>' +

      '<section><h2>The Medicine Journey Record</h2><div class="pipeline">' +
      pipe('Stage 1', 'Prescription Record', 'Original image + AI extraction with confidence. ID RX-…', '') +
      pipe('Stage 2', 'Verification Record', 'Pharmacist-confirmed values and corrections, with reviewer and time. ID VER-…', 'det') +
      pipe('Stage 3', 'Dispensing Transaction', 'Actual product, ingredient, strength, form, quantity. ID DSP-…', 'det') +
      pipe('Stage 4', 'Resolution Record', 'Outcome and reason for every difference. ID RES-…', 'det') +
      pipe('Stage 5', 'Patient Safety Receipt', 'Verified summary in Bangla for the patient. ID RCP-…', '') +
      '</div><p class="small muted" style="margin-top:10px">Three versions of the truth are kept and never silently overwritten: the original source, the AI extraction, and the pharmacist’s verification. A different brand is not automatically an error; a qualified human decides.</p></section>' +

      '<section><h2>Five modules, one record</h2><div class="two">' +
      '<div class="panel"><b>1 · Prescription Intelligence</b><ul><li>Upload, OCR, per-field confidence, pharmacist review</li></ul>' +
      '<b style="display:block;margin-top:12px">2 · Medicine Safety & Verification</b><ul><li>Attribute-based comparison and discrepancy classification</li><li>Interaction concerns shown as decision support, with the data source named</li></ul>' +
      '<b style="display:block;margin-top:12px">3 · Medicine Access & Affordability</b><ul><li>Same-ingredient alternatives and nearby availability, built on verified product attributes</li></ul></div>' +
      '<div class="panel"><b>4 · Patient Care & Adherence</b><ul><li>Bangla receipt, medicine history with consent, reminders from verified directions</li><li>Free or very low cost for patients</li></ul>' +
      '<b style="display:block;margin-top:12px">5 · Pharmacy OS (paid by pharmacies)</b><ul><li>Stock, batch and expiry tied to what was actually dispensed</li><li>Basic ৳500/mo · Professional ৳1,200/mo (planned prices, to be validated with pharmacy owners)</li></ul>' +
      '<p class="small muted" style="margin-top:12px">In this mockup: the <a href="#/journey">pharmacist journey</a> is the end-to-end demo. The <a href="#/">patient app</a> and <a href="#/pharmacy">Pharmacy OS</a> screens preview modules 3–5.</p></div>' +
      '</div></section>' +

      '<section><h2>Why not just pharmacy software?</h2>' +
      '<p class="muted" style="max-width:70ch;margin:0 0 10px">Bangladesh already has pharmacy POS and inventory products with batch and expiry tracking, and a digital pharmacy intervention (SmartAMR) has been piloted in Dhaka. RxGuard does not claim to be first. Our hypothesis, still to be tested in competitor demos and pharmacy interviews, is that few products preserve the whole chain: what was prescribed, what the system extracted and how certain it was, what the pharmacist verified, what was dispensed, which differences were reviewed, and what the patient was told. “Unknown” means not established from public information, not necessarily absent.</p></section>' +

      '<section><h2>How it will be built (11–20 Dec)</h2><div class="pipeline">' +
      pipe('AI assists', 'Read', 'OpenCV clean-up → OCR (PaddleOCR or similar) with per-field confidence', '') +
      pipe('Data', 'Match', 'Structured medicine database with source and last-verified date; brand name alone is never proof', 'det') +
      pipe('Rules', 'Compare', 'Python rules over ingredient, strength, dosage form, route and quantity', 'det') +
      pipe('Humans', 'Decide', 'Pharmacist confirms, resolves and signs every flagged difference', 'det') +
      pipe('Records', 'Trace', 'PostgreSQL with IDs, relationships, roles, consent and audit history', 'det') +
      '</div><p class="small muted" style="margin-top:10px">Planned stack: Next.js · FastAPI · PostgreSQL. Data sources (DGDA registry, MedEx, interaction and WHO AWaRe lists) are being checked for access and reuse terms before any use. AI assists with interpretation, structured data supports comparison, qualified humans make professional decisions.</p></section>' +

      '<section><h2>SDG impact we will measure</h2><div class="two">' +
      '<div class="panel"><b>Target 3.8: access to affordable essential medicines</b><ul><li>Verified same-ingredient alternatives offered, and time to find stock</li><li>Pilot measure: patient understanding of the Bangla receipt</li></ul></div>' +
      '<div class="panel"><b>Target 3.d: health-risk management</b><ul><li>Watch-group antibiotics dispensed with documented counselling</li><li>Pilot measures: extraction accuracy, differences caught, false-positive alert rate. We make no outcome claims until a pilot supports them.</li></ul></div>' +
      '</div></section>' +

      '<section class="compliance"><h2>Round 1 rule compliance</h2>' +
      '<p>This repository holds only a static frontend mockup and documentation (Rulebook §3.2, §5.3). There is no backend, database, API or AI/ML code before 11 Dec 2026, 12:00 PM. Every result on these screens is hardcoded sample data on a fictional patient. Prices are illustrative and pharmacy names are fictional. This is decision support and does not replace a doctor or pharmacist.</p></section>' +
      '</div>';
  }
  function stat(v, t, src) { return '<div class="stat"><div class="v">' + v + '</div><p>' + t + '</p><div class="src">Source: ' + src + '</div></div>'; }
  function pipe(k, t, d, cls) { return '<div class="pipe ' + cls + '"><span class="k">' + k + '</span><b>' + t + '</b>' + d + '</div>'; }

  /* ================= ROUTER ================= */
  var ROUTES = {
    '/': { mode: 'patient', view: home },
    '/scan': { mode: 'patient', view: scan, dark: true },
    '/crop': { mode: 'patient', view: crop },
    '/decode': { mode: 'patient', view: decode, after: runDecode },
    '/results': { mode: 'patient', view: results },
    '/savings': { mode: 'patient', view: savings },
    '/schedule': { mode: 'patient', view: schedule },
    '/pharmacies': { mode: 'patient', view: pharmacies },
    '/journey': { mode: 'journey' },
    '/journey/2': { mode: 'journey' },
    '/journey/3': { mode: 'journey' },
    '/journey/4': { mode: 'journey' },
    '/journey/5': { mode: 'journey' },
    '/journey/6': { mode: 'journey' },
    '/journey/7': { mode: 'journey' },
    '/pharmacy': { mode: 'pharmacy', view: posDashboard },
    '/pharmacy/intake': { mode: 'pharmacy', view: posIntake },
    '/about': { mode: 'about', view: about }
  };

  function tabbar(path) {
    var tabs = [['/', 'home', 'Home'], ['/scan', 'camera', 'Scan'], ['/schedule', 'calendar', 'Schedule'], ['/pharmacies', 'mapPin', 'Nearby']];
    return '<nav class="tabbar" aria-label="App tabs">' + tabs.map(function (t) {
      return '<a href="#' + t[0] + '" class="' + (t[0] === path ? 'active' : '') + '">' + icon(t[1], 20) + t[2] + '</a>';
    }).join('') + '</nav>';
  }
  function guide(idx) {
    var steps = D.flow.map(function (f, i) {
      return '<li class="' + (i === idx ? 'current' : '') + (i < idx ? ' done' : '') + '"><a href="#' + f.route + '">' +
        '<span class="t">' + f.title + '</span><span class="u">' + f.user + '</span>' +
        '<span class="tech"><b>Build phase:</b> ' + f.tech + '</span></a></li>';
    }).join('');
    var next = D.flow[idx + 1];
    var btn = next
      ? '<a class="btn btn-primary" href="#' + next.route + '">Next: ' + next.title.replace(/^\d+ · /, '') + ' ' + icon('arrowRight', 18) + '</a>'
      : '<a class="btn btn-primary" href="#/pharmacy">See the Pharmacy OS side ' + icon('arrowRight', 18) + '</a>';
    return '<p class="eyebrow">Core user flow · click through</p>' +
      '<h2 class="guide-title">From a messy prescription to safe, affordable medicine</h2>' +
      '<ol class="steps">' + steps + '</ol>' +
      '<div class="guide-foot">' + btn +
      '<p class="note">' + icon('info', 14) + '<span>Static Round 1 mockup. All results are pre-set sample data. No backend, database or AI code runs here (Rulebook §3.2, §5.3).</span></p></div>';
  }
  function patientShell(path, route) {
    var idx = -1;
    D.flow.forEach(function (f, i) { if (f.route === path) idx = i; });
    return '<div class="patient-layout"><div class="phone"><div class="screen' + (route.dark ? ' dark' : '') + '">' +
      '<div class="statusbar"><span>9:41</span><span class="sb-right">4G <i class="batt"></i></span></div>' +
      '<div class="app-body">' + route.view() + '</div>' +
      (route.dark ? '' : tabbar(path)) +
      '</div></div><aside class="guide" aria-label="User flow guide">' + guide(idx) + '</aside></div>';
  }

  function currentPath() { return location.hash.replace(/^#/, '').split('?')[0] || '/journey'; }

  // Demo deep link for recording, e.g. #/results?line3=motigut opens the confirmed state.
  function applyHashParams() {
    var q = location.hash.split('?')[1];
    if (!q) return;
    q.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p[0] === 'line3' && D.line3Candidates.some(function (c) { return c.id === p[1]; })) state.line3 = p[1];
    });
  }

  function render(keepScroll) {
    var path = currentPath();
    var route = ROUTES[path] || ROUTES['/journey'];
    var body = $('.app-body');
    var y = keepScroll && body ? body.scrollTop : 0;
    var wy = window.scrollY;
    clearTimers();
    if (!keepScroll) applyHashParams();
    Array.prototype.forEach.call(document.querySelectorAll('.modes a'), function (a) {
      a.classList.toggle('active', a.getAttribute('data-mode') === route.mode);
    });
    var stage = $('#stage');
    if (route.mode === 'patient') stage.innerHTML = patientShell(path, route);
    else if (route.mode === 'pharmacy') stage.innerHTML = posShell(path, route.view());
    else if (route.mode === 'journey') stage.innerHTML = window.RXJ.shell(path, { icon: icon, esc: esc, rxPaper: rxPaper, D: D });
    else stage.innerHTML = route.view();
    if (keepScroll) {
      var b2 = $('.app-body'); if (b2) b2.scrollTop = y;
      window.scrollTo(0, wy);
    } else {
      window.scrollTo(0, 0);
    }
    if (route.after) route.after();
  }

  /* ---------- interactions (event delegation) ---------- */
  function handle(el) {
    var a = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    if (a && a.indexOf('j-') === 0) { if (window.RXJ.handle(a, id, { icon: icon, esc: esc, rxPaper: rxPaper, D: D })) render(true); }
    else if (a === 'toast') toast(el.getAttribute('data-msg'));
    else if (a === 'pick') { state.line3 = id; state.flashInteraction = id === 'motigut'; render(true); state.flashInteraction = false; }
    else if (a === 'unpick') { state.line3 = null; render(true); }
    else if (a === 'play') {
      state.playing = state.playing === id ? null : id;
      render(true);
      if (state.playing) later(function () { state.playing = null; render(true); }, 6000);
    }
    else if (a === 'selph') { state.selectedPharmacy = id; render(true); }
    else if (a === 'reserve') {
      state.reserved = id; state.selectedPharmacy = id; render(true);
      var p = D.pharmacies.filter(function (x) { return x.id === id; })[0];
      toast('Reserved at ' + p.name + ' for 2 hours. Show code ' + D.reserveCode + ' at the counter.');
    }
    else if (a === 'mapvis') { state.mapVisible = !state.mapVisible; render(true); }
    else if (a === 'remind') { state.reminded[id] = true; render(true); toast('Refill reminder queued. SMS sending is added in the build phase.'); }
    else if (a === 'saveintake') { state.intakeSaved = true; render(true); toast('6 batches added. The patient map now shows the new stock (sample).'); }
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    handle(el);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target.closest('[data-action][role="button"]');
    if (!el || el.tagName === 'BUTTON') return;
    e.preventDefault();
    handle(el);
  });

  window.addEventListener('hashchange', function () { render(false); });
  render(false);
})();
