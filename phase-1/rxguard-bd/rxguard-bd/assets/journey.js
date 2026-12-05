/*
 * RxGuard BD — Medicine Journey Record walkthrough (Round 1 static mockup).
 *
 * PRESENTATION ONLY. Everything here is hardcoded sample data with a fictional patient,
 * a fictional prescription and a small hand-written comparison rule that runs on the
 * sample rows below. There is no OCR, AI/ML, database, API or network call in this file.
 * No backend, database or AI code exists in this repository before 11 Dec 2026, 12:00 PM
 * (Aethermind 2026 Rulebook §3.2, §5.3). Brand names only illustrate a realistic prescription.
 * Nothing here is verified medicine data or a verified equivalence claim.
 */
(function () {
  'use strict';

  var ID = {
    patient: 'PAT-000123', pharmacy: 'PHR-000045', user: 'USR-000078', rx: 'RX-000321',
    ver: 'VER-000321-01', dsp: 'DSP-000321-01', res: 'RES-000321-01', rcp: 'RCP-000321-01'
  };

  var STEPS = [
    { n: 1, path: '/journey',   label: 'Prescription',      stage: 0, title: 'Create the Prescription Record',
      sub: 'The original image is stored unchanged and given an ID that does not expose the patient’s name or phone number.' },
    { n: 2, path: '/journey/2', label: 'AI extraction',     stage: 0, title: 'AI extracts fields and says how sure it is',
      sub: 'Every field carries a confidence value. Low-confidence fields are highlighted for a human, never silently accepted.' },
    { n: 3, path: '/journey/3', label: 'Verification',      stage: 1, title: 'The pharmacist confirms and corrects',
      sub: 'The correction is saved next to the AI’s original reading. Neither version is overwritten.' },
    { n: 4, path: '/journey/4', label: 'Product selection', stage: 2, title: 'Compare what was prescribed with what is selected',
      sub: 'Comparison uses ingredient, strength, dosage form, route and quantity. A brand-name look-alike score is not proof of equivalence.' },
    { n: 5, path: '/journey/5', label: 'Difference review', stage: 3, title: 'A difference is not automatically an error',
      sub: 'Each detected difference is classified and routed to the right human decision. AI never declares a medication error.' },
    { n: 6, path: '/journey/6', label: 'Resolution',        stage: 3, title: 'Record how every difference was handled',
      sub: 'Outcome, reason, who decided and when. This is what makes the transaction auditable later.' },
    { n: 7, path: '/journey/7', label: 'Safety Receipt',    stage: 4, title: 'Patient Safety Receipt and the full Journey Record',
      sub: 'The patient gets a plain Bangla summary of what was verified and dispensed. The pharmacy keeps the complete record.' }
  ];

  var STAGES = [
    { k: 'Prescription Record', id: ID.rx,  d: 'Original image + AI extraction' },
    { k: 'Verification Record', id: ID.ver, d: 'Confirmed values + corrections' },
    { k: 'Dispensing Transaction', id: ID.dsp, d: 'Product actually selected' },
    { k: 'Resolution Record',   id: ID.res, d: 'Reviewed differences + outcomes' },
    { k: 'Patient Safety Receipt', id: ID.rcp, d: 'Verified summary for the patient' }
  ];

  // Sample catalogue rows (fictional comparison data, not verified medicine data).
  var ITEMS = [
    { n: 1, hand: 'Tab. Zimax 500', dir: '1+0+0 a/c × 5d', conf: 94, readAs: 'Zimax 500',
      rx:  { brand: 'Zimax 500', ing: 'Azithromycin', str: '500 mg', form: 'Tablet', route: 'Oral', qty: 5 },
      sel: { brand: 'Zimax 250', ing: 'Azithromycin', str: '250 mg', form: 'Tablet', route: 'Oral', qty: 5 },
      fix: { brand: 'Zimax 500', ing: 'Azithromycin', str: '500 mg', form: 'Tablet', route: 'Oral', qty: 5 } },
    { n: 2, hand: 'Cap. Seclo 20', dir: '1+0+1 a/c × 14d', conf: 97, readAs: 'Seclo 20',
      rx:  { brand: 'Seclo 20', ing: 'Omeprazole', str: '20 mg', form: 'Capsule', route: 'Oral', qty: 28 },
      sel: { brand: 'Proceptin 20', ing: 'Omeprazole', str: '20 mg', form: 'Capsule', route: 'Oral', qty: 28 } },
    { n: 3, hand: 'Tab. Motigvt 10', dir: '1+1+1 a/c × 7d', conf: 76, readAs: 'Motigvt 10',
      rx:  { brand: 'Motigut 10', ing: 'Domperidone', str: '10 mg', form: 'Tablet', route: 'Oral', qty: 21 },
      sel: { brand: 'Motigut 10', ing: 'Domperidone', str: '10 mg', form: 'Tablet', route: 'Oral', qty: 21 } },
    { n: 4, hand: 'Cap. Losectil 20', dir: '0+0+1 × 1 mo', conf: 91, readAs: 'Losectil 20',
      rx:  { brand: 'Losectil 20', ing: 'Omeprazole', str: '20 mg', form: 'Capsule', route: 'Oral', qty: 30 },
      sel: null },
    { n: 5, hand: 'Tab. Napa 500', dir: '1+1+1 p/c SOS', conf: 98, readAs: 'Napa 500',
      rx:  { brand: 'Napa 500', ing: 'Paracetamol', str: '500 mg', form: 'Tablet', route: 'Oral', qty: 9 },
      sel: { brand: 'Napa 500', ing: 'Paracetamol', str: '500 mg', form: 'Tablet', route: 'Oral', qty: 10 } }
  ];

  // How the demo rule classifies a prescribed/selected pair (mirrors the strategy’s response table).
  var CATS = {
    exact:       { label: 'Exact match',             tone: 'green',  resp: 'Record match' },
    equivalent:  { label: 'Potential equivalent',    tone: 'amber',  resp: 'Show for professional review' },
    strength:    { label: 'Strength difference',     tone: 'red',    resp: 'Flag for review' },
    form:        { label: 'Dosage-form difference',  tone: 'red',    resp: 'Flag for review' },
    route:       { label: 'Route difference',        tone: 'red',    resp: 'High-priority review' },
    ingredient:  { label: 'Different ingredient',    tone: 'red',    resp: 'High-priority review' },
    quantity:    { label: 'Quantity difference',     tone: 'amber',  resp: 'Flag and document' },
    duplicate:   { label: 'Duplicate ingredient',    tone: 'violet', resp: 'Alert for professional review' },
    interaction: { label: 'Interaction concern',     tone: 'amber',  resp: 'Display evidence, request professional assessment' },
    uncertain:   { label: 'Instruction uncertainty', tone: 'amber',  resp: 'Request human confirmation' }
  };

  function compare(rx, sel) {
    if (!sel) return 'duplicate';
    if (rx.ing !== sel.ing) return 'ingredient';
    if (rx.route !== sel.route) return 'route';
    if (rx.form !== sel.form) return 'form';
    if (rx.str !== sel.str) return 'strength';
    if (rx.qty !== sel.qty) return 'quantity';
    if (rx.brand !== sel.brand) return 'equivalent';
    return 'exact';
  }

  // The five differences this sample transaction raises, with the outcome the pharmacist records.
  var FLAGS = [
    { id: 'f1', n: 1, items: 'Item 1', cat: 'strength', concern: 'Possible safety concern',
      what: 'Selected Zimax 250 mg (250 mg tablet) for a prescription that says 500 mg.',
      outcome: 'Corrected data', outcomeText: 'Selection changed to Zimax 500 mg before dispensing.',
      reason: 'Strength did not match the verified prescription. Nothing had been handed over yet.' },
    { id: 'f2', n: 2, items: 'Item 2', cat: 'equivalent', concern: 'Detected difference',
      what: 'Seclo 20 prescribed; Proceptin 20 selected. Same ingredient, strength, dosage form and route.',
      outcome: 'Acceptable equivalent', outcomeText: 'Pharmacist accepted the substitution and told the patient.',
      reason: 'All compared attributes match. The pharmacist, not the software, made the call.' },
    { id: 'f3', n: 3, items: 'Items 2 and 4', cat: 'duplicate', concern: 'Possible safety concern',
      what: 'Losectil 20 and Seclo 20 both contain omeprazole 20 mg.',
      outcome: 'Prescriber clarification requested', outcomeText: 'Item 4 not dispensed until the prescriber replies.',
      reason: 'Possible duplicate therapy. Only the prescriber can decide which one to keep.' },
    { id: 'f4', n: 4, items: 'Item 5', cat: 'quantity', concern: 'Detected difference',
      what: '9 tablets prescribed; one strip of 10 selected.',
      outcome: 'Documented', outcomeText: 'Strip of 10 supplied; patient told to follow the SOS directions.',
      reason: 'Pack size. The difference is recorded so the stock record stays accurate.' },
    { id: 'f5', n: 5, items: 'Items 1 and 3', cat: 'interaction', concern: 'Possible safety concern',
      what: 'Sample interaction rule: azithromycin with domperidone (both can prolong the QT interval).',
      outcome: 'Assessed by pharmacist', outcomeText: 'Pharmacist reviewed the evidence and advised the patient to confirm with the prescriber.',
      reason: 'Decision support only. The build phase will show the data source and its licence terms.' }
  ];

  var LADDER = [
    { k: 'Detected difference',        d: 'Attributes differ. This alone is not an error.' },
    { k: 'Possible safety concern',    d: 'The difference could matter clinically.' },
    { k: 'Verified discrepancy',       d: 'A pharmacist confirmed the difference is real.' },
    { k: 'Assessed and resolved',      d: 'A qualified person decided and recorded the outcome.' },
    { k: 'Confirmed medication error', d: 'Only a qualified human can declare this. Never AI alone.' }
  ];

  var TIMES = { upload: '10:42', extract: '10:42', verify: '10:46', dispense: '10:51', resolve: '10:55', receipt: '10:57' };

  /* ---------- state ---------- */
  var J = { pick: null, verified: false, zimaxFixed: false, resolved: {}, receipt: false };
  function resolvedCount() { return FLAGS.filter(function (f) { return J.resolved[f.id]; }).length; }
  function allResolved() { return resolvedCount() === FLAGS.length; }

  /* ---------- helpers ---------- */
  var api = null; // { icon, esc, rxPaper, D }
  function esc(s) { return api.esc(s); }
  function icon(n, s) { return api.icon(n, s); }
  function badge(tone, text) { return '<span class="badge ' + tone + '">' + text + '</span>'; }
  function stepOf(path) {
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].path === path) return STEPS[i];
    return STEPS[0];
  }
  function currentSel(it) { return it.n === 1 && J.zimaxFixed ? it.fix : it.sel; }
  function cmpOf(it) { return compare(it.rx, currentSel(it)); }
  function protoNote() {
    return '<div class="jr-note">' + icon('info', 14) + '<span><b>Prototype demonstration — sample data.</b> Fictional patient and prescription. ' +
      'Extraction values, catalogue rows and times are hardcoded. Nothing on this screen is real OCR, verified medicine data or a real pharmacist decision.</span></div>';
  }
  function ribbon(stageIdx) {
    return '<ol class="jr-ribbon" aria-label="Medicine Journey Record stages">' + STAGES.map(function (s, i) {
      var cls = i < stageIdx ? 'done' : (i === stageIdx ? 'current' : '');
      return '<li class="' + cls + '"><span class="k">' + (i + 1) + ' · ' + s.k + '</span><span class="id">' + (i <= stageIdx ? s.id : '—') + '</span><span class="d">' + s.d + '</span></li>';
    }).join('') + '</ol>';
  }
  function meter(c) {
    return '<span class="conf"><span>' + c + '%</span><span class="meter' + (c < 80 ? ' low' : '') + '"><i style="width:' + c + '%"></i></span></span>';
  }
  function nav(step) {
    var prev = STEPS[step.n - 2], next = STEPS[step.n];
    return '<div class="jr-foot">' +
      (prev ? '<a class="btn btn-ghost" href="#' + prev.path + '">' + icon('arrowLeft', 18) + ' Back: ' + prev.label + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="#' + next.path + '">Next: ' + next.label + ' ' + icon('arrowRight', 18) + '</a>' :
        '<a class="btn btn-primary" href="#/about">Read how the five modules connect ' + icon('arrowRight', 18) + '</a>') + '</div>';
  }

  /* ---------- screens ---------- */
  function s1() {
    return '<div class="jr-two">' +
      '<section class="panel"><div class="row-between"><h3>Original prescription image</h3>' + badge('grey', 'stored unchanged') + '</div>' +
      '<p class="small muted">Sample handwritten prescription, as uploaded at the counter.</p><div class="jr-paper">' + api.rxPaper('') + '</div></section>' +
      '<section class="panel"><h3>New Prescription Record</h3>' +
      '<p class="small muted">Identifiers are unique and carry no personal information.</p>' +
      '<dl class="jr-dl">' +
      '<dt>Prescription</dt><dd><code>' + ID.rx + '</code></dd>' +
      '<dt>Patient reference</dt><dd><code>' + ID.patient + '</code> <span class="small muted">(no name or phone stored in the ID)</span></dd>' +
      '<dt>Pharmacy</dt><dd><code>' + ID.pharmacy + '</code> <span class="small muted">Shifa Medical Hall, a fictional pharmacy</span></dd>' +
      '<dt>Uploaded by</dt><dd><code>' + ID.user + '</code> <span class="small muted">pharmacist role, sample user</span></dd>' +
      '<dt>Items on prescription</dt><dd>5 (each item gets its own extraction, verification and outcome)</dd>' +
      '<dt>Received</dt><dd>6 Dec 2026, ' + TIMES.upload + ' <span class="small muted">sample time</span></dd></dl>' +
      '<div class="jr-callout">' + icon('shield', 16) + '<span><b>Consent first.</b> The patient agrees to a receipt and optional medicine history. Caregiver access is separate, explicit and revocable.</span></div>' +
      '</section></div>';
  }

  function s2() {
    var rows = ITEMS.map(function (it) {
      var low = it.conf < 80;
      return '<tr class="' + (low ? 'flag' : '') + '"><td><span class="pill">' + it.n + '</span></td>' +
        '<td><span class="hw">' + esc(it.hand) + '</span></td>' +
        '<td><b>' + esc(it.readAs) + '</b></td>' +
        '<td>' + esc(it.rx.str) + '</td><td>' + esc(it.rx.form) + '</td><td>' + esc(it.dir) + '</td>' +
        '<td>' + meter(it.conf) + '</td>' +
        '<td>' + (low ? badge('amber', 'Needs human confirmation') : badge('grey', 'Awaiting review')) + '</td></tr>';
    }).join('');
    return '<section class="panel"><div class="row-between"><div><h3>Extracted fields · ' + ID.rx + '</h3>' +
      '<p class="small muted">Stage 1 keeps the AI reading exactly as produced, with its confidence.</p></div>' + badge('brand', 'OCR · build phase') + '</div>' +
      '<div class="tablewrap"><table><thead><tr><th></th><th>Handwriting</th><th>AI read</th><th>Strength</th><th>Form</th><th>Directions</th><th>Confidence</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="jr-callout amber">' + icon('alert', 16) + '<span><b>Item 3 is only 76% sure.</b> “Motigvt” could be more than one medicine. The system flags it instead of guessing, and the next step puts a pharmacist in the loop.</span></div></section>';
  }

  function s3() {
    var cands = api.D.line3Candidates;
    var chosen = J.pick ? cands.filter(function (c) { return c.id === J.pick; })[0] : null;
    var list = cands.map(function (c) {
      var on = J.pick === c.id;
      return '<button class="choice' + (on ? ' on' : '') + '" data-action="j-pick" data-id="' + c.id + '" aria-pressed="' + on + '"><span><b>' + esc(c.name) + '</b><span class="gen">' + esc(c.generic) + '</span>' +
        (c.warn ? '<span class="lookalike">' + icon('alert', 12) + esc(c.warn) + '</span>' : '') + '</span><span class="score">' + c.score + '%</span></button>';
    }).join('');
    var action = J.verified
      ? '<div class="confirmed">' + icon('check', 16) + '<span>Verification Record <b>' + ID.ver + '</b> saved. 4 lines confirmed unchanged, 1 corrected.</span></div>'
      : '<button class="btn btn-primary" data-action="j-verify"' + (J.pick ? '' : ' disabled') + '>' + icon('check', 18) + ' Confirm and save Verification Record</button>' +
        (J.pick ? '' : '<span class="small muted">Choose the medicine you read first.</span>');
    var demoNote = (J.pick && J.pick !== 'motigut')
      ? '<p class="small" style="color:var(--amber)">Demo: the next screens use the sample answer, Motigut 10 mg.</p>' : '';
    return '<div class="jr-two"><section class="panel"><div class="row-between"><h3>Item 3: which medicine is it?</h3>' + badge('amber', '76% sure') + '</div>' +
      '<div class="crop-snip">Tab. Motigvt 10</div>' +
      '<p class="small muted" style="margin-top:8px">The pharmacist reads the image and the top candidates, then decides. Look-alike names are warned about.</p>' +
      '<div class="jr-choices">' + list + '</div>' + demoNote + '<div class="row gap mt12" style="flex-wrap:wrap">' + action + '</div></section>' +
      '<section class="panel"><h3>Three versions are kept, none overwritten</h3>' +
      '<div class="vers">' +
      '<div class="ver"><span class="k">Original source</span><b>Image as uploaded</b><span class="small muted">Never edited</span></div>' +
      '<div class="ver"><span class="k">AI extraction</span><b>“Motigvt 10”</b><span class="small muted">76% confidence · ' + TIMES.extract + '</span></div>' +
      '<div class="ver' + (J.verified ? ' on' : ' pending') + '"><span class="k">Pharmacist verification</span><b>' + (J.verified ? 'Motigut 10 mg' : 'Waiting for confirmation') + '</b>' +
      '<span class="small muted">' + (J.verified ? ID.user + ' · ' + TIMES.verify + ' · corrected from AI read' : 'Reviewer, time and correction will be recorded here') + '</span></div></div>' +
      '<p class="small muted" style="margin-top:12px">Why keep both? Later audits can see what the AI read, what a human changed, who changed it and when. This also lets the team measure OCR errors honestly during the pilot.</p></section></div>';
  }

  function cell(a, b) { return '<td class="' + (a !== b ? 'diff' : '') + '">' + esc(b) + '</td>'; }
  function s4() {
    var rows = ITEMS.map(function (it) {
      var sel = currentSel(it), c = cmpOf(it), cat = CATS[c];
      var rxTxt = '<b>' + esc(it.rx.brand) + '</b><div class="small muted">' + esc(it.rx.ing) + '</div>';
      if (!sel) {
        return '<tr class="flag"><td><span class="pill">' + it.n + '</span></td><td>' + rxTxt + '</td>' +
          '<td colspan="5" class="muted">No product selected yet. Active ingredient repeats item 2.</td><td>' + badge(cat.tone, cat.label) + '</td></tr>';
      }
      var fixBtn = (it.n === 1 && !J.zimaxFixed)
        ? '<button class="btn btn-sm btn-ghost" data-action="j-fix">Select Zimax 500 mg instead</button>' : '';
      return '<tr class="' + (c !== 'exact' ? 'flag' : '') + '"><td><span class="pill">' + it.n + '</span></td><td>' + rxTxt + '</td>' +
        '<td><b>' + esc(sel.brand) + '</b></td>' + cell(it.rx.ing, sel.ing) + cell(it.rx.str, sel.str) + cell(it.rx.form, sel.form) +
        '<td class="' + (it.rx.qty !== sel.qty ? 'diff' : '') + '">' + it.rx.qty + ' → ' + sel.qty + '</td>' +
        '<td>' + badge(cat.tone, cat.label) + '<div class="small muted">' + cat.resp + '</div>' + fixBtn + '</td></tr>';
    }).join('');
    return '<section class="panel"><div class="row-between"><div><h3>Prescribed vs selected · ' + ID.dsp + '</h3>' +
      '<p class="small muted">Highlighted cells differ from the verified prescription. Rows come from a small sample catalogue, not verified medicine data.</p></div>' + badge('brand', 'Rules engine · build phase') + '</div>' +
      '<div class="tablewrap"><table class="cmp"><thead><tr><th></th><th>Prescribed (verified)</th><th>Selected to dispense</th><th>Ingredient</th><th>Strength</th><th>Form</th><th>Qty</th><th>Result</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="jr-callout">' + icon('info', 16) + '<span><b>Item 2 is not flagged as an error.</b> A different brand with matching ingredient, strength, dosage form and route is a potential equivalent, so it goes to the pharmacist for review. Equivalence is never declared by a name match.</span></div></section>';
  }

  function ladderRow() {
    var detected = FLAGS.length;
    var concerns = FLAGS.filter(function (f) { return f.concern === 'Possible safety concern'; }).length;
    var resolved = resolvedCount();
    var counts = [detected, concerns, 0, resolved, 0];
    return '<ol class="ladder">' + LADDER.map(function (l, i) {
      var last = i === LADDER.length - 1;
      return '<li class="' + (last ? 'human' : '') + '"><span class="k">' + l.k + '</span><span class="n">' + (last ? '0 · human only' : counts[i]) + '</span><span class="d">' + l.d + '</span></li>';
    }).join('') + '</ol>';
  }
  function s5() {
    var rows = FLAGS.map(function (f) {
      var cat = CATS[f.cat], done = J.resolved[f.id];
      return '<div class="flagrow"><div class="fr-n">' + f.n + '</div><div class="grow">' +
        '<div class="row-between"><b>' + f.items + '</b><span>' + badge(cat.tone, cat.label) + ' ' + badge(f.concern === 'Possible safety concern' ? 'amber' : 'grey', f.concern) + '</span></div>' +
        '<p>' + esc(f.what) + '</p><div class="small muted">System response: ' + cat.resp + '. ' + (done ? 'Outcome recorded.' : 'Waiting for a pharmacist decision.') + '</div></div></div>';
    }).join('');
    return '<section class="panel"><h3>Where each difference sits on the vocabulary ladder</h3>' +
      '<p class="small muted">The five terms stay separate on screen, in the record and in the pitch. The last one is a human judgement.</p>' + ladderRow() + '</section>' +
      '<section class="panel" style="margin-top:14px"><div class="row-between"><h3>' + FLAGS.length + ' items for professional review</h3>' + badge(allResolved() ? 'green' : 'amber', resolvedCount() + ' of ' + FLAGS.length + ' resolved') + '</div>' +
      '<div class="flaglist">' + rows + '</div>' +
      '<p class="small muted" style="margin-top:10px">AI assists with interpretation. Structured data supports comparison. Qualified humans make the decisions. RxGuard does not diagnose, prescribe or authorise substitutions.</p></section>';
  }

  function s6() {
    var rows = FLAGS.map(function (f, i) {
      var done = J.resolved[f.id];
      return '<tr class="' + (done ? '' : 'flag') + '"><td><code>RES-000321-0' + (i + 1) + '</code></td><td><b>' + f.items + '</b><div class="small muted">' + CATS[f.cat].label + '</div></td>' +
        '<td><b>' + f.outcome + '</b><div class="small">' + esc(f.outcomeText) + '</div></td><td class="small">' + esc(f.reason) + '</td>' +
        '<td>' + (done ? badge('green', icon('check', 12) + ' ' + ID.user + ' · ' + TIMES.resolve) : '<button class="btn btn-sm btn-primary" data-action="j-resolve" data-id="' + f.id + '">Record outcome</button>') + '</td></tr>';
    }).join('');
    var all = allResolved();
    return '<section class="panel"><div class="row-between"><div><h3>Resolution Records · ' + ID.rx + '</h3>' +
      '<p class="small muted">Each row is the pharmacist’s decision, filled with sample text. Outcome types: acceptable equivalent, corrected data, prescriber clarification, declined substitution, other documented outcome.</p></div>' +
      (all ? badge('green', icon('check', 12) + ' All resolved') : '<button class="btn btn-sm btn-ghost" data-action="j-resolve-all">Record all ' + FLAGS.length + ' sample outcomes</button>') + '</div>' +
      '<div class="tablewrap"><table><thead><tr><th>Record</th><th>Difference</th><th>Outcome</th><th>Reason</th><th>Decided by</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      (all ? '<div class="confirmed">' + icon('check', 16) + '<span>Nothing was silently changed. Item 1’s selection correction is stored with its reason, and Item 4 is on hold pending the prescriber.</span></div>' : '') + '</section>';
  }

  function receiptCard(final) {
    var bn = function (t) { return '<div class="bn rc-bn">' + t + '</div>'; };
    return '<div class="receipt' + (final ? '' : ' draft') + '" role="region" aria-label="Sample Bangla Patient Safety Receipt">' +
      '<div class="rc-head"><div><b class="bn" style="font-size:17px">রোগীর নিরাপত্তা রসিদ</b><div class="small">Patient Safety Receipt</div></div>' +
      '<div class="rc-id"><code>' + ID.rcp + '</code>' + badge(final ? 'green' : 'amber', final ? 'Final' : 'Draft · ' + (FLAGS.length - resolvedCount()) + ' decision(s) pending') + '</div></div>' +
      '<div class="rc-meta small muted">Shifa Medical Hall (fictional) · রোগী: ' + ID.patient + ' · ৬ ডিসেম্বর ২০২৬</div>' +
      '<div class="rc-item"><b>১. জিম্যাক্স ৫০০ মি.গ্রা. ট্যাবলেট</b>' + bn('সকালে নাস্তার ১ ঘণ্টা আগে ১টি, ৫ দিন। ভালো লাগলেও পুরো কোর্স শেষ করুন।') +
      '<div class="small muted">Zimax 500 mg · 1 tablet before breakfast · 5 days · finish the full course</div></div>' +
      '<div class="rc-item"><b>২. প্রসেপ্টিন ২০ মি.গ্রা. ক্যাপসুল</b>' + bn('সেকলো ২০-এর বদলে দেওয়া হয়েছে। উপাদান, শক্তি ও ধরন একই (ওমিপ্রাজল ২০ মি.গ্রা.); ফার্মাসিস্ট যাচাই করেছেন। খাবারের আগে, সকাল ও রাতে ১টি করে।') +
      '<div class="small muted">Proceptin 20 supplied instead of Seclo 20 · same ingredient, strength and form · pharmacist-confirmed</div></div>' +
      '<div class="rc-item"><b>৩. মটিগাট ১০ মি.গ্রা. ট্যাবলেট</b>' + bn('খাবারের আগে দিনে ৩ বার ১টি করে, ৭ দিন।') +
      '<div class="small muted">Motigut 10 mg · 1 tablet three times a day before meals · 7 days</div></div>' +
      '<div class="rc-item"><b>৪. নাপা ৫০০ মি.গ্রা.</b>' + bn('জ্বর বা ব্যথা হলে খাবারের পরে ১টি। ১০টির একটি পাতা দেওয়া হয়েছে।') +
      '<div class="small muted">Napa 500 mg · only if needed after meals · one strip of 10</div></div>' +
      '<div class="rc-warn"><b>দুটি বিষয় আপনার জানা দরকার</b>' +
      bn('লসেকটিল ২০ এখন দেওয়া হয়নি, কারণ এতে সেকলো ২০-এর মতো একই উপাদান আছে। ডাক্তারের কাছ থেকে উত্তর না পাওয়া পর্যন্ত অপেক্ষা করুন।') +
      bn('জিম্যাক্স ও মটিগাট একসঙ্গে খাওয়ার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।') +
      '<div class="small muted">Losectil 20 not dispensed: repeats the ingredient of Seclo 20, waiting for the prescriber. Ask your doctor or pharmacist before taking Zimax and Motigut together.</div></div>' +
      '<div class="rc-foot small muted">Prototype demonstration — sample data. Free for patients. This receipt does not replace your doctor or pharmacist.</div></div>';
  }

  function trail() {
    var ev = [
      [TIMES.upload, 'Prescription Record created', ID.rx + ' · image stored unchanged', ID.user],
      [TIMES.extract, 'AI extraction saved', '5 items · item 3 flagged at 76%', 'system']
    ];
    if (J.verified) ev.push([TIMES.verify, 'Verification Record saved', ID.ver + ' · item 3 corrected from “Motigvt 10” to “Motigut 10 mg”', ID.user]);
    if (J.zimaxFixed) ev.push([TIMES.dispense, 'Selection corrected', 'Zimax 250 mg replaced by Zimax 500 mg before dispensing', ID.user]);
    FLAGS.forEach(function (f, i) {
      if (J.resolved[f.id]) ev.push([TIMES.resolve, 'Resolution recorded', 'RES-000321-0' + (i + 1) + ' · ' + f.outcome, ID.user]);
    });
    if (J.receipt) ev.push([TIMES.receipt, 'Safety Receipt issued', ID.rcp + ' · shared with patient', ID.user]);
    return '<ol class="trail">' + ev.map(function (e) {
      return '<li><span class="t">' + e[0] + '</span><span><b>' + e[1] + '</b><span class="small muted"> ' + esc(e[2]) + '</span></span><code>' + e[3] + '</code></li>';
    }).join('') + '</ol>';
  }

  var MODULES = [
    ['Prescription Intelligence', 'reads Prescription Record and Verification Record'],
    ['Medicine Safety & Verification', 'runs comparison rules and Resolution Records'],
    ['Medicine Access & Affordability', 'uses verified product attributes for same-ingredient alternatives'],
    ['Patient Care & Adherence', 'builds reminders from verified directions on the receipt'],
    ['Pharmacy OS', 'connects the Dispensing Transaction to stock, batch and expiry']
  ];
  function s7() {
    var all = allResolved();
    var gen = J.receipt
      ? '<div class="confirmed">' + icon('check', 16) + '<span>Receipt <b>' + ID.rcp + '</b> issued.</span></div>'
      : '<button class="btn btn-primary" data-action="j-receipt"' + (all ? '' : ' disabled') + '>' + icon('file', 18) + ' Issue receipt to patient</button>' +
        (all ? '' : '<span class="small muted">Record all outcomes in step 6 first.</span>');
    return '<div class="jr-two"><section class="panel"><div class="row-between"><h3>Bangla receipt the patient takes home</h3>' + badge('green', 'Free for patients') + '</div>' +
      receiptCard(all) + '<div class="row gap mt12" style="flex-wrap:wrap">' + gen + '</div></section>' +
      '<div class="stack1"><section class="panel"><h3>Audit trail</h3><p class="small muted">Every action is recorded with who and when. Sample times.</p>' + trail() + '</section>' +
      '<section class="panel"><h3>One record powers five modules</h3><ul class="mods">' + MODULES.map(function (m) {
        return '<li><b>' + m[0] + '</b><span class="small muted"> ' + m[1] + '</span></li>';
      }).join('') + '</ul></section></div></div>';
  }

  var VIEWS = { 1: s1, 2: s2, 3: s3, 4: s4, 5: s5, 6: s6, 7: s7 };

  /* ---------- public ---------- */
  function shell(path, a) {
    api = a;
    var step = stepOf(path);
    var side = STEPS.map(function (s) {
      return '<a href="#' + s.path + '" class="' + (s.n === step.n ? 'active' : '') + '"><span class="jr-n">' + s.n + '</span>' + s.label + '</a>';
    }).join('');
    return '<div class="pos jr"><nav class="pos-side" aria-label="Pharmacist workflow steps">' +
      '<div class="pos-store"><b>Medicine Journey</b><span>One dispensing workflow · ' + ID.rx + '</span></div>' + side +
      '<div class="pos-plan">Fictional case<br><span style="opacity:.8">Pharmacy ' + ID.pharmacy + '<br>Pharmacist ' + ID.user + '</span></div></nav>' +
      '<div class="pos-main"><div class="pos-head"><div><p class="eyebrow">Pharmacist workflow · Step ' + step.n + ' of ' + STEPS.length + '</p>' +
      '<h1 class="h1">' + step.title + '</h1><p class="sub">' + step.sub + '</p></div></div>' +
      protoNote() + ribbon(step.stage) + VIEWS[step.n]() + nav(step) + '</div></div>';
  }

  function handle(action, id, a) {
    api = a || api;
    if (action === 'j-pick') { J.pick = id; return true; }
    if (action === 'j-verify') { if (J.pick) J.verified = true; return true; }
    if (action === 'j-fix') { J.zimaxFixed = true; return true; }
    if (action === 'j-resolve') { J.resolved[id] = true; if (id === 'f1') J.zimaxFixed = true; return true; }
    if (action === 'j-resolve-all') { FLAGS.forEach(function (f) { J.resolved[f.id] = true; }); J.zimaxFixed = true; return true; }
    if (action === 'j-receipt') { if (allResolved()) J.receipt = true; return true; }
    return false;
  }

  window.RXJ = { shell: shell, handle: handle, steps: STEPS, ids: ID };
})();
