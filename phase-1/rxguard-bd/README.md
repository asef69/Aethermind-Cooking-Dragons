# RxGuard BD — AI Medicine Safety & Hyperlocal Pharmacy Network

> Aethermind 2026 · The National Innovation Challenge (BUCC) · **Category 2.2 Medical & Healthcare**
> Primary SDG: **Target 3.8** (affordable essential medicines) · Secondary SDG: **Target 3.d** (health-risk reduction / AMR)

| Round 1 link | URL |
|---|---|
| Live frontend mockup | https://rxguard-bd.vercel.app |
| Pitch deck (PDF) | `<Google Drive link>` |
| Video pitch (YouTube) | `<YouTube link>` |

---

## Round 1 status: static frontend mockup + docs only

Under Rulebook §3.2 and §5.3, this repository contains **only a static frontend UI mockup and documentation**.

- No backend, database, API, OCR or AI/ML code exists here before **11 Dec 2026, 12:00 PM**.
- Every result shown in the mockup (decoded medicines, interactions, savings, stock, forecasts) is **hardcoded sample data** in [`assets/data.js`](assets/data.js).
- Prices are illustrative, and pharmacy names are fictional.
- All functional code will be written and committed during the 11–20 Dec build window.

## The problem

Bangladesh faces four linked failures between the doctor's pen and the pharmacy counter:

1. **Medicine costs push families into poverty.** Medicines are about 64.6% of out-of-pocket health spending, and patients rarely know that cheaper brands of the same molecule exist.
2. **Prescriptions are hard to read and often unsafe.** Audits find illegible handwriting on roughly half of outpatient prescriptions, along with frequent drug-drug interactions.
3. **Antibiotic resistance is accelerating.** Watch/Reserve antibiotics are sold without stewardship guidance, and patients stop courses early.
4. **Pharmacies run on paper.** Most of the country's ~2 lakh neighbourhood pharmacies keep no stock register. Patients can't see who has a medicine in stock, and shops lose money to expiry.

## The solution

A two-sided platform: **free for patients, paid for by pharmacies.**

**Patient app (free PWA)**
1. Scan a prescription photo.
2. Confirm the detected medicine lines.
3. Handwriting is read and matched to a registered BD medicine. When a read is under 80% sure, the user picks from the Top 3 instead of the app guessing.
4. Safety check: drug-drug interactions, duplicate molecules and WHO AWaRe Watch/Reserve antibiotics.
5. Cheaper same-molecule, same-strength brands, sorted by unit MRP.
6. Bangla Morning / Noon / Night schedule with voice, plus antibiotic course reminders.
7. Nearby pharmacies with live stock, and reservations.

**Pharmacy OS (B2B SaaS)**
- Photo of a distributor challan → stock, batch and expiry update with zero typing.
- Expiry-risk forecast. A batch is high risk when forecast sales before expiry are below the stock on hand.
- Refill reminders, app reservations, and a toggle for visibility on the patient map.

### Mockup routes

| Route | Screen |
|---|---|
| `#/` | Patient home |
| `#/scan` → `#/crop` → `#/decode` → `#/results` | Scan, confirm lines, decode, safety results |
| `#/savings` | Cheaper same-medicine brands |
| `#/schedule` | Bangla dose schedule and antibiotic course tracker |
| `#/pharmacies` | Nearby stock map and reservations |
| `#/pharmacy` | Pharmacy OS dashboard (expiry risk, refills, reservations) |
| `#/pharmacy/intake` | Zero-typing challan intake |
| `#/about` | Project summary, SDG mapping, compliance note |

## Planned architecture (build phase, 11–20 Dec 2026)

```
Prescription photo
 → OpenCV clean-up (deskew, CLAHE, shadow removal)
 → PaddleOCR / CRAFT line boxes + user confirms crop
 → TrOCR fine-tuned on Bangladeshi handwriting            [trained model #1]
 → RapidFuzz entity linking to BD medicine catalogue (<80% → Top-3 confirm)
 → DDInter interactions + duplicate-molecule check + WHO AWaRe lookup   [deterministic]
 → Rule-based dosage parser → Bangla schedule + open-source Bangla TTS
 → PostGIS nearby-stock search  ←  Pharmacy OS stock (challan OCR + LightGBM expiry forecast [trained model #2])
```

| Layer | Planned technology |
|---|---|
| Frontend / PWA | Next.js, Tailwind CSS, Leaflet + OpenStreetMap |
| API | Python FastAPI, Pydantic, JWT |
| AI / ML | PyTorch, Hugging Face TrOCR, OpenCV, PaddleOCR, RapidFuzz, LightGBM, Bangla TTS |
| Data | PostgreSQL (Supabase / Neon) + PostGIS, pg_trgm |
| Hosting | Vercel (web), Render / Hugging Face Spaces (ML API) |

### Planned public datasets

| Use | Dataset |
|---|---|
| Handwritten BD medicine names (fine-tuning) | Doctor's Handwritten Prescription BD Dataset (Kaggle) |
| Handwritten word crops (fine-tuning) | RxHandBD (Zenodo) |
| End-to-end validation | Curated Bangladesh-based prescription images (Mendeley Data) |
| Brand ↔ generic ↔ unit MRP | All Medicine Data of Bangladesh / MedEx (Kaggle), Mendeley BD medicinal products |
| Drug-drug interactions | DDInter |
| Antibiotic stewardship | WHO AWaRe classification |
| Expiry / demand forecasting | Pharma Sales Data (Kaggle) |

We will check each dataset's licence before use and record it here.

## Business model

| Stream | Price |
|---|---|
| Pharmacy OS Standard / Pro AI | ৳500 / ৳1,200 per month |
| Refill reservations made through the app | 2–3% fulfilment fee |
| Anonymised shortage and antibiotic-demand analytics (later stage) | ৳25,000–50,000 per month per partner |

Year-1 target: 1,500 Dhaka pharmacies, onboarded in dense clusters (Mitford, Mirpur, Dhanmondi, Badda, Uttara).

## SDG impact metrics

- **3.8:** BDT and % saved per prescription. Major/Moderate interactions and duplicate medicines caught before purchase.
- **3.d:** % of Watch/Reserve antibiotics flagged with course guidance. Course-completion rate from reminder check-ins.

## Team: Cooking Dragons (BUET)

| Member | University |
|---|---|
| Kazi Asef Kabir ([asef69](https://github.com/asef69)) | BUET |
| Arib Zaman | BUET |
| Mahdiat Tarannum | BUET |
| Adiba Noor Morshed | BUET |

## Run the mockup locally

It is plain HTML, CSS and JavaScript with no build step.

```bash
python -m http.server 5173
# then open http://localhost:5173
```

Or open `index.html` directly in a browser.

**Deploy:** import this repo into Vercel (Framework preset: *Other*, no build command, output directory `.`), or enable GitHub Pages on the `main` branch root.

## AI tools, outside resources & disclosures (Rulebook §7.2)

- **AI coding assistant:** this static mockup and its documentation were drafted with help from Claude (Anthropic) and reviewed and edited by the team.
- **Fonts:** Inter, Hind Siliguri, Caveat and IBM Plex Mono via Google Fonts (SIL Open Font License).
- **Icons:** hand-written inline SVG paths in the style of Feather Icons (MIT).
- **Images:** none of the visuals are AI-generated. The prescription and challan in the mockup are rendered with HTML and CSS.
- **Video pitch:** narrated by a team member in their own voice. The screens and captions were assembled with a script (ffmpeg and headless Edge); the captions follow our written script. An offline speech-to-text model (faster-whisper) was used only to time the captions to the recording.
- Brand names appear only to illustrate how a real prescription looks. Prices are illustrative, not real MRPs.

## Medical disclaimer

RxGuard BD is a decision-support tool. It does not replace a doctor or pharmacist, and users should change or substitute medicines only with professional advice.

## License

[MIT](LICENSE)
