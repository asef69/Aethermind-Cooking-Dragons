# RxGuard BD — a traceable medicine journey for Bangladesh

> Aethermind 2026 · The National Innovation Challenge (BUCC) · **Category 2.2 Medical & Healthcare**
> Primary SDG: **Target 3.8** (affordable essential medicines) · Secondary SDG: **Target 3.d** (health-risk management)

| Round 1 link | URL |
|---|---|
| Live frontend mockup | https://rxguard-bd.vercel.app |
| Pitch deck (PDF) | `<Google Drive link>` |
| Video pitch (YouTube) | `<YouTube link>` |

---

## Round 1 status: static frontend mockup + docs only

Under Rulebook §3.2 and §5.3, this repository contains **only a static frontend UI mockup and documentation**.

- No backend, database, API, OCR or AI/ML code exists here before **11 Dec 2026, 12:00 PM**.
- Every result in the mockup is **hardcoded sample data** ([`assets/data.js`](assets/data.js), [`assets/journey.js`](assets/journey.js)) about a fictional patient and a fictional prescription. Screens are labelled "Prototype demonstration — sample data".
- Prices are illustrative, and pharmacy names are fictional.
- All functional code will be written and committed during the 11–20 Dec build window.

## The idea

RxGuard BD is a connected medicine safety, access, patient care and pharmacy management ecosystem. Its central structure is the **Medicine Journey Record**: one auditable record linking five stages.

1. **Prescription Record**: original image plus AI extraction with per-field confidence
2. **Verification Record**: pharmacist-confirmed values and corrections (reviewer, time)
3. **Dispensing Transaction**: the product actually selected, compared with what was prescribed
4. **Resolution Record**: outcome and reason for every difference
5. **Patient Safety Receipt**: a plain Bangla summary for the patient

Three versions are kept and never silently overwritten: original source, AI extraction, pharmacist verification. A different brand is not automatically an error: AI assists with interpretation, structured data supports comparison, and qualified humans make professional decisions. RxGuard does not diagnose, prescribe or authorise substitutions.

The five modules built on this record: Prescription Intelligence · Medicine Safety & Verification · Medicine Access & Affordability · Patient Care & Adherence · Pharmacy OS. Full detail: [`../blueprint/RxGuard_BD_Master_Blueprint_v2.0.md`](../blueprint/RxGuard_BD_Master_Blueprint_v2.0.md).

### Mockup routes

| Route | Screen |
|---|---|
| `#/journey` … `#/journey/7` | Pharmacist journey: upload, AI extraction, verification, product selection, difference review, resolution, Bangla Safety Receipt |
| `#/` and patient routes | Patient app preview (modules 3 and 4) |
| `#/pharmacy`, `#/pharmacy/intake` | Pharmacy OS preview (module 5) |
| `#/about` | Problem evidence, Journey Record, modules, SDG mapping, compliance |

## Evidence we rely on

| Finding | Source |
|---|---|
| 46% of 900 outpatient prescriptions in three Bangladeshi cities illegible (2016) | Haque et al., *J Appl Pharm Sci* 6(6):42–46 |
| 56.6% of surveyed antibiotic purchases without prescription; 73.5% of antibiotics observed were WHO Watch (385 customers, 1,000 dispensing events, 2024) | Masud et al., *Explor Res Clin Soc Pharm* 15:100485 |
| 87.9% of healthcare-spending households had out-of-pocket medicine costs (46,080 households, HIES 2016–17) | Serván-Mori et al., *PLOS ONE* 17(9) |

These support the related problems. **No robust national estimate of prescription-to-dispense mismatch was found; measuring it is what the pilot is for.** We do not claim RxGuard reduces errors, saves a given amount, or reduces antimicrobial resistance until a pilot shows it.

## Planned architecture (build phase, 11–20 Dec 2026)

| Layer | Plan |
|---|---|
| Web app (pharmacist and patient views) | Next.js (React) |
| API | Python FastAPI |
| Database | PostgreSQL: records, relationships, append-only audit history |
| OCR | PaddleOCR or an OCR service, with per-field confidence |
| Medicine data | Structured table with source and last-verified date |
| Comparison | Python rules over ingredient, strength, dosage form, route, quantity |

Medicine data sources (DGDA registry, MedEx, interaction and WHO AWaRe lists, public handwriting datasets) will be checked for access, reuse rights and commercial-use terms before use. Licences will be recorded here.

## Business model (planned, to be validated with pharmacy owners)

| Tier | Planned price |
|---|---|
| Basic · Operations | ৳500 per month |
| Professional · Connected dispensing | ৳1,200 per month |
| Enterprise · Pharmacy network | Custom |

Patients get essential safety information free.

## SDG impact we will measure

- **3.8:** verified same-ingredient alternatives offered; time to find stock; patient understanding of the Bangla receipt.
- **3.d:** Watch-group antibiotics dispensed with documented counselling; extraction accuracy, differences caught and false-positive alert rate in the pilot.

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

- **AI coding assistant:** this static mockup, the pitch deck, the Master Blueprint and the other documentation were drafted with help from Claude (Anthropic), including web research on the cited studies, and reviewed and edited by the team. The Bangla receipt text should be checked by a native speaker.
- **Fonts:** Inter, Hind Siliguri, Caveat and IBM Plex Mono via Google Fonts (SIL Open Font License).
- **Icons:** hand-written inline SVG paths in the style of Feather Icons (MIT).
- **Images:** none of the visuals are AI-generated. The prescription, challan and receipt in the mockup are rendered with HTML and CSS.
- **Video pitch:** to be narrated by a team member in their own voice. Any fully AI-generated voice, image or video will be labelled on screen.
- Brand names appear only to illustrate how a real prescription looks. Prices are illustrative, not real MRPs.

## Medical disclaimer

RxGuard BD is a decision-support tool. It does not replace a doctor or pharmacist, and users should change or substitute medicines only with professional advice.

## License

[MIT](LICENSE)
