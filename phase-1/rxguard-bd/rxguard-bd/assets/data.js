/*
 * RxGuard BD — static frontend mockup (Aethermind 2026 Round 1)
 * ALL DATA IN THIS FILE IS HARDCODED SAMPLE DATA FOR THE UI MOCKUP.
 * No OCR, AI/ML, database, interaction engine or API exists in this repository
 * before 11 Dec 2026, 12:00 PM (Aethermind 2026 Rulebook §3.2, §5.3).
 * Prices are illustrative, not real MRPs. Pharmacy names are fictional.
 */
window.RX = {
  prescription: {
    clinic: 'Sample Medical Centre · Merul Badda, Dhaka',
    doctor: 'Dr. (Sample) — MBBS, FCPS (Medicine)',
    patient: 'Pt: Sample, 62 y, F',
    date: '28/11/26',
    lines: [
      { id: 1, hand: 'Tab. Zimax 500', dose: '1+0+0 a/c × 5d' },
      { id: 2, hand: 'Cap. Seclo 20', dose: '1+0+1 a/c × 14d' },
      { id: 3, hand: 'Tab. Motigvt 10', dose: '1+1+1 a/c × 7d' },
      { id: 4, hand: 'Cap. Losectil 20', dose: '0+0+1 × 1 mo' },
      { id: 5, hand: 'Tab. Napa 500', dose: '1+1+1 p/c SOS' }
    ]
  },

  medicines: [
    { line: 1, brand: 'Zimax 500 mg', form: 'Tablet', generic: 'Azithromycin', pattern: '1+0+0', timing: '1 hr before meal', days: 5, confidence: 94, tags: ['watch', 'interaction'] },
    { line: 2, brand: 'Seclo 20 mg', form: 'Capsule', generic: 'Omeprazole 20 mg', pattern: '1+0+1', timing: 'Before meal', days: 14, confidence: 97, tags: ['duplicate'] },
    { line: 3, brand: 'Motigut 10 mg', form: 'Tablet', generic: 'Domperidone', pattern: '1+1+1', timing: 'Before meal', days: 7, confidence: 76, tags: ['interaction'] },
    { line: 4, brand: 'Losectil 20 mg', form: 'Capsule', generic: 'Omeprazole 20 mg', pattern: '0+0+1', timing: 'Night', days: 30, confidence: 91, tags: ['duplicate'] },
    { line: 5, brand: 'Napa 500 mg', form: 'Tablet', generic: 'Paracetamol', pattern: '1+1+1', timing: 'After meal, only if fever', days: 3, confidence: 98, tags: [] }
  ],

  // Low-confidence read on line 3 -> Top-3 human-in-the-loop choice (<80% rule)
  line3Candidates: [
    { id: 'motigut', name: 'Motigut 10 mg', generic: 'Domperidone', score: 76 },
    { id: 'motival', name: 'Motival', generic: 'Flupentixol + Melitracen', score: 61, warn: 'Look-alike name: a different medicine (for anxiety / depression)' },
    { id: 'monas', name: 'Monas 10 mg', generic: 'Montelukast', score: 48 }
  ],

  // Illustrative unit prices (BDT) — build phase uses unit MRP from the BD medicine catalogue
  savings: [
    { generic: 'Azithromycin 500 mg tablet', prescribed: { brand: 'Zimax 500', price: 45 }, qty: 5,
      options: [{ brand: 'Tridosil 500', price: 35 }, { brand: 'Azithrocin 500', price: 40 }] },
    { generic: 'Omeprazole 20 mg capsule', prescribed: { brand: 'Seclo 20', price: 7 }, qty: 28,
      options: [{ brand: 'Proceptin 20', price: 5 }] },
    { generic: 'Domperidone 10 mg tablet', prescribed: { brand: 'Motigut 10', price: 3 }, qty: 21,
      options: [], note: 'Already among the lowest unit prices nearby' },
    { generic: 'Paracetamol 500 mg tablet', prescribed: { brand: 'Napa 500', price: 1.2 }, qty: 9,
      options: [{ brand: 'Ace 500', price: 1.2 }], note: 'Same price as other brands, so no need to switch' }
  ],
  duplicateCost: 180, // Losectil 20 × 30 caps at illustrative ৳6

  schedule: [
    { id: 'morning', icon: 'sunrise', bn: 'সকাল', en: 'Morning', time: '7:00 – 8:00 AM',
      doses: [
        { med: 'Zimax 500', n: 1, meal: '1 hr before breakfast', color: '#d99a1a' },
        { med: 'Seclo 20', n: 1, meal: 'Before breakfast', color: '#13897a' },
        { med: 'Motigut 10', n: 1, meal: 'Before breakfast', color: '#5b3aa8' },
        { med: 'Napa 500', n: 1, meal: 'After breakfast · if fever', color: '#9aa8a4' }
      ],
      voice: 'সকালে নাস্তার এক ঘণ্টা আগে জিম্যাক্স ৫০০ একটি। নাস্তার আগে সেকলো ২০ একটি আর মটিগাট ১০ একটি। জ্বর থাকলে নাস্তার পরে নাপা ৫০০ একটি।' },
    { id: 'noon', icon: 'sun', bn: 'দুপুর', en: 'Noon', time: '1:00 – 2:00 PM',
      doses: [
        { med: 'Motigut 10', n: 1, meal: 'Before lunch', color: '#5b3aa8' },
        { med: 'Napa 500', n: 1, meal: 'After lunch · if fever', color: '#9aa8a4' }
      ],
      voice: 'দুপুরে খাবারের আগে মটিগাট ১০ একটি। জ্বর থাকলে খাবারের পরে নাপা ৫০০ একটি।' },
    { id: 'night', icon: 'moon', bn: 'রাত', en: 'Night', time: '9:00 – 10:00 PM',
      doses: [
        { med: 'Seclo 20', n: 1, meal: 'Before dinner', color: '#13897a' },
        { med: 'Motigut 10', n: 1, meal: 'Before dinner', color: '#5b3aa8' },
        { med: 'Napa 500', n: 1, meal: 'After dinner · if fever', color: '#9aa8a4' }
      ],
      voice: 'রাতে খাবারের আগে সেকলো ২০ একটি আর মটিগাট ১০ একটি। জ্বর থাকলে খাবারের পরে নাপা ৫০০ একটি।' }
  ],

  // Fictional pharmacies; x/y are positions on the illustrative map
  pharmacies: [
    { id: 'p1', name: 'Shifa Medical Hall', dist: '0.3 km', walk: '4 min', open: 'Open till 11 PM', stock: 4, of: 4, missing: null, updated: '12 min ago', x: 186, y: 112 },
    { id: 'p2', name: 'Merul Drug House', dist: '0.6 km', walk: '8 min', open: 'Open 24 hours', stock: 3, of: 4, missing: 'Tridosil 500', updated: '40 min ago', x: 92, y: 92 },
    { id: 'p3', name: 'Badda Care Pharmacy', dist: '1.1 km', walk: '14 min', open: 'Open till 10 PM', stock: 4, of: 4, missing: null, updated: '1 hr ago', x: 268, y: 160 },
    { id: 'p4', name: 'Rampura Medicine Corner', dist: '1.8 km', walk: '23 min', open: 'Open till 9 PM', stock: 2, of: 4, missing: 'Motigut 10, Proceptin 20', updated: '3 hr ago', x: 214, y: 200 }
  ],
  reserveCode: 'RX-4821',

  // Pharmacy OS — expiry risk (sample). High risk when forecast sales before expiry < stock.
  expiry: [
    { product: 'Seclo 20 mg Cap', batch: 'SQ25H118', exp: 'Jan 2027', days: 45, stock: 340, forecast: 120, unit: 6.1, risk: 'High', action: 'Ask distributor for swap / return' },
    { product: 'Fexo 120 mg Tab', batch: 'FX25G310', exp: 'Jan 2027', days: 52, stock: 150, forecast: 40, unit: 7.8, risk: 'High', action: 'Offer to refill patients first' },
    { product: 'Zimax 500 mg Tab', batch: 'ZX25L090', exp: 'Feb 2027', days: 80, stock: 90, forecast: 62, unit: 39, risk: 'Medium', action: 'Pause re-ordering; re-check in 2 weeks' },
    { product: 'Comet 500 mg Tab', batch: 'CM25M114', exp: 'Feb 2027', days: 88, stock: 200, forecast: 170, unit: 3.4, risk: 'Medium', action: 'Pause re-ordering' },
    { product: 'Monas 10 mg Tab', batch: 'MN25J021', exp: 'Mar 2027', days: 110, stock: 60, forecast: 75, unit: 14.2, risk: 'Low', action: 'Will sell through' },
    { product: 'Napa 500 mg Tab', batch: 'NP26A501', exp: 'Aug 2027', days: 250, stock: 1200, forecast: 1900, unit: 1.02, risk: 'Low', action: 'Re-order in ~3 weeks' }
  ],

  refills: [
    { id: 'r1', who: 'R. Begum', med: 'Amlodipine 5 mg · 30 tabs', due: 'Due tomorrow' },
    { id: 'r2', who: 'M. Hossain', med: 'Metformin 500 mg · 60 tabs', due: 'Due 4 Dec' },
    { id: 'r3', who: 'S. Akter', med: 'Omeprazole 20 mg · 28 caps', due: 'Due 5 Dec' }
  ],

  stockouts: [
    { med: 'Insulin NPH 100 IU/mL vial', left: '2 left', days: '~3 days' },
    { med: 'Salbutamol inhaler 100 mcg', left: '4 left', days: '~6 days' }
  ],

  challan: {
    distributor: 'Sample Pharma Distribution Ltd.',
    depot: 'Badda Depot, Dhaka',
    no: 'CH-2026-11-4417',
    date: '30/11/2026',
    rows: [
      { product: 'Seclo 20 mg Cap', batch: 'SQ26K118', exp: '01/2027', qty: 200, tp: 6.10, conf: 98, flag: 'Short expiry · 45 days', flagType: 'red' },
      { product: 'Zimax 500 mg Tab', batch: 'ZX26J052', exp: '02/2028', qty: 60, tp: 39.00, conf: 96 },
      { product: 'Fexo 120 mg Tab', batch: 'FX26L201', exp: '10/2028', qty: 100, tp: 7.80, conf: 97 },
      { product: 'Napa 500 mg Tab', batch: 'NP26M330', exp: '08/2029', qty: 500, tp: 1.02, conf: 99 },
      { product: 'Monas 10 mg Tab', batch: 'MN26K077', exp: '03/2028', qty: 90, tp: 14.20, conf: 93 },
      { product: 'Comet 500 mg Tab', batch: 'CM26L019', exp: '0?/2028', qty: 120, tp: 3.40, conf: 71, flag: 'Check expiry month', flagType: 'amber' }
    ]
  },

  // Guide panel: what the user does + what the real system does in the build phase
  flow: [
    { route: '/', title: 'Home', user: 'The patient opens the free RxGuard BD web app (PWA). Nothing to install.', tech: 'Next.js PWA in the build phase. This mockup is static HTML.' },
    { route: '/scan', title: '1 · Scan the prescription', user: 'Take a photo of a handwritten or printed prescription.', tech: 'OpenCV straightens the photo and fixes contrast and shadows.' },
    { route: '/crop', title: '2 · Confirm medicine lines', user: 'The app draws a box around each medicine line. The user fixes a box in about 2 seconds if needed.', tech: 'Pretrained PaddleOCR / CRAFT finds the lines, and the user confirms them.' },
    { route: '/decode', title: '3 · Read the handwriting', user: 'Each line is read and matched to a registered Bangladeshi medicine.', tech: 'TrOCR fine-tuned on 4,680+ BD prescription images and 5,578 RxHandBD words, then RapidFuzz matches each read to the 21k+ BD medicine catalogue.' },
    { route: '/results', title: '4 · Safety check', user: 'Warns about drug interactions, the same medicine twice, and WHO Watch/Reserve antibiotics. If a read is under 80% sure, the user picks from the Top 3.', tech: 'Fixed database lookups (DDInter interactions, duplicate molecules, WHO AWaRe), not a chatbot, so nothing is made up.' },
    { route: '/savings', title: '5 · Cheaper same-medicine brands', user: 'Lists registered brands with the same molecule and strength, cheapest unit price first.', tech: 'Brand → generic → alternatives from MedEx / DGDA data in PostgreSQL.' },
    { route: '/schedule', title: '6 · Bangla schedule & voice', user: 'Turns 1+0+1, a/c and p/c into Morning / Noon / Night cards with Bangla voice.', tech: 'A rule-based dosage parser builds a JSON schedule, read aloud by open-source Bangla TTS.' },
    { route: '/pharmacies', title: '7 · Find it nearby', user: 'Shows nearby pharmacies with live stock and lets the patient reserve.', tech: 'PostGIS radius search over stock that pharmacies keep current in Pharmacy OS.' }
  ]
};
