// Storyboard for the RxGuard BD Round 1 video pitch.
// Each line is one caption + one narration sentence. Lines that share a `visual` share the same picture.
// Section windows follow Rulebook §3.3: 0:00-0:30 intro, 0:30-2:25 how it works, 2:25-2:45 SDG, 2:45-3:00 future.

export const SECTIONS = [
  { name: 'Intro', start: 0, end: 30 },
  { name: 'How it works', start: 30, end: 145 },
  { name: 'SDG impact', start: 145, end: 165 },
  { name: 'Future plan', start: 165, end: 179.4 },
];

// layout: phone | wide | title | sdg | end
// tags: [text, 'ai'?]
export const VISUALS = {
  title: { layout: 'title', shot: 'inter' },
  problem: { layout: 'wide', shot: 'slide_problem', title: 'The problem' },
  home: { layout: 'phone', shot: 'home', eyebrow: 'Introduction · patient app', title: 'Free for every patient', tags: [['Bangla + English']], mock: true },
  scan: { layout: 'phone', shot: 'scan', eyebrow: 'How it works · patient app', title: 'Step 1 · Scan the prescription', tags: [['OpenCV clean-up']], mock: true },
  crop: { layout: 'phone', shot: 'crop', eyebrow: 'How it works · patient app', title: 'Step 2 · Find each medicine line', tags: [['PaddleOCR line boxes']], mock: true },
  decode: { layout: 'phone', shot: 'decode', eyebrow: 'How it works · AI model', title: 'Step 3 · Read the handwriting', tags: [['TrOCR fine-tuned on BD handwriting', 'ai'], ['RapidFuzz → 21k+ BD medicines']], mock: true },
  pending: { layout: 'phone', shot: 'pending', eyebrow: 'How it works · human in the loop', title: 'Step 4 · Never guess', tags: [['Under 80% sure → patient picks from top 3']], mock: true },
  inter: { layout: 'phone', shot: 'inter', eyebrow: 'How it works · safety engine', title: 'Step 5 · Safety check', tags: [['DDInter interactions'], ['Duplicate molecules'], ['WHO AWaRe antibiotics'], ['Fixed lookups, not a chatbot']], mock: true },
  inter2: { layout: 'phone', shot: 'inter2', eyebrow: 'How it works · safety engine', title: 'Step 5 · Safety check', tags: [['DDInter interactions'], ['Duplicate molecules'], ['WHO AWaRe antibiotics'], ['Fixed lookups, not a chatbot']], mock: true },
  savings: { layout: 'phone', shot: 'savings', eyebrow: 'How it works · affordability', title: 'Step 6 · Pay less', tags: [['Same molecule and strength'], ['Lower unit price']], mock: true },
  schedule: { layout: 'phone', shot: 'schedule', eyebrow: 'How it works · adherence', title: 'Step 7 · Follow the doses', tags: [['Dose parser → Bangla schedule'], ['Text-to-speech']], mock: true },
  pharmacies: { layout: 'phone', shot: 'pharmacies', eyebrow: 'How it works · hyperlocal', title: 'Step 8 · Find it nearby', tags: [['PostGIS radius search'], ['Live pharmacy stock']], mock: true },
  intake: { layout: 'wide', shot: 'intake', title: 'Pharmacy OS · stock intake', tags: [['Challan photo → stock and expiry'], ['No typing']] },
  dashboard: { layout: 'wide', shot: 'dashboard', title: 'Pharmacy OS · expiry risk', tags: [['LightGBM forecast', 'ai'], ['Refill reminders']] },
  build: { layout: 'wide', shot: 'slide_build', title: 'Buildable in 10 days', tags: [['2 trained models', 'ai'], ['Safety checks are lookups']] },
  sdg: { layout: 'sdg' },
  business: { layout: 'wide', shot: 'slide_business', title: 'Business model and rollout', tags: [['Pharmacies pay'], ['Patients free']] },
  end: { layout: 'end' },
};

export function lines(cfg) {
  const team = (cfg.teamName || '').trim();
  return [
    // ---- Intro
    { section: 0, visual: 'title', text: team
        ? `We're Team ${team}, and this is RxGuard BD: AI medicine safety and a hyperlocal pharmacy network for Bangladesh.`
        : 'This is RxGuard BD: AI medicine safety and a hyperlocal pharmacy network for Bangladesh.' },
    { section: 0, visual: 'problem', text: 'In Bangladesh, about half of audited prescriptions are hard to read.' },
    { section: 0, visual: 'problem', text: 'Dangerous combinations slip through, antibiotics get misused, and medicines take nearly two-thirds of what families pay out of pocket for health.' },
    { section: 0, visual: 'home', text: 'RxGuard BD is a free app that makes every prescription safer and cheaper, paid for by the pharmacies that use it.' },
    // ---- How it works
    { section: 1, visual: 'scan', text: 'A patient photographs the prescription. OpenCV straightens it and cleans up shadows.' },
    { section: 1, visual: 'crop', text: 'PaddleOCR boxes each medicine line, and the patient can fix a box in seconds.' },
    { section: 1, visual: 'decode', text: "Each line is read by our own TrOCR model, fine-tuned on Bangladeshi doctors' handwriting." },
    { section: 1, visual: 'decode', text: 'A fuzzy matcher then links each reading to more than 21,000 registered medicines in Bangladesh.' },
    { section: 1, visual: 'pending', text: 'When we are less than 80% sure, we never guess.' },
    { section: 1, visual: 'pending', text: 'Motigut looks like Motival, a completely different drug, so the patient picks from the top three.' },
    { section: 1, visual: 'inter', text: 'Then the safety engine runs fixed database lookups, not a chatbot: DDInter for interactions, a duplicate check, and the WHO AWaRe antibiotic list.' },
    { section: 1, visual: 'inter2', text: 'Here it caught a major heart-rhythm interaction, the same medicine prescribed twice, and a WHO Watch antibiotic.' },
    { section: 1, visual: 'savings', text: 'Next, it finds registered brands with the same molecule and strength at a lower price: 21% off this prescription.' },
    { section: 1, visual: 'schedule', text: 'Shorthand like 1+0+1 becomes a Bangla morning, noon and night schedule, read aloud.' },
    { section: 1, visual: 'schedule', text: 'Reminders help patients finish the full antibiotic course.' },
    { section: 1, visual: 'pharmacies', text: 'Finally, it shows nearby pharmacies with the medicines in stock right now, and the patient can reserve them.' },
    { section: 1, visual: 'intake', text: "That stock comes from our Pharmacy OS. The shopkeeper photographs the distributor's challan, with no typing." },
    { section: 1, visual: 'dashboard', text: 'Our second model, LightGBM trained on six years of pharmacy sales, flags batches likely to expire before they sell.' },
    { section: 1, visual: 'build', text: 'It runs on Next.js, FastAPI and PostgreSQL with PostGIS, and it is buildable in our ten-day sprint.' },
    // ---- SDG
    { section: 2, visual: 'sdg', text: 'We target SDG 3.8, affordable essential medicines, measured in taka saved and dangerous combinations caught.' },
    { section: 2, visual: 'sdg', text: 'And SDG 3.d, antimicrobial-resistance risk, measured by Watch antibiotics flagged and courses completed.' },
    // ---- Future
    { section: 3, visual: 'business', text: 'Pharmacies pay 500 to 1,200 taka a month.' },
    { section: 3, visual: 'business', text: 'We start with 1,500 Dhaka shops, then go nationwide.' },
    { section: 3, visual: 'end', text: 'RxGuard BD: safer prescriptions for every family.' },
  ];
}

// How the text-to-speech voice should pronounce brand and technical names.
const SAY = [
  [/RxGuard BD/g, 'R X Guard B D'], [/\bTrOCR\b/g, 'T R O C R'], [/PaddleOCR/g, 'Paddle O C R'],
  [/OpenCV/g, 'Open C V'], [/DDInter/g, 'D D Inter'], [/AWaRe/g, 'Aware'], [/PostGIS/g, 'Post G I S'],
  [/PostgreSQL/g, 'Postgres'], [/LightGBM/g, 'Light G B M'], [/Next\.js/g, 'Next J S'], [/FastAPI/g, 'Fast A P I'],
  [/SDG 3\.8/g, 'S D G 3 point 8'], [/SDG 3\.d/g, 'S D G 3 D'], [/1\+0\+1/g, 'one plus zero plus one'],
  [/Motigut/g, 'Moti-gut'], [/Motival/g, 'Moti-val'], [/challan/g, 'chalan'], [/1,200/g, 'twelve hundred'],
  [/1,500/g, 'fifteen hundred'], [/WHO/g, 'W H O'], [/\bRapidFuzz\b/g, 'Rapid Fuzz'],
];
export function spoken(t) { return SAY.reduce((s, [re, r]) => s.replace(re, r), t); }
