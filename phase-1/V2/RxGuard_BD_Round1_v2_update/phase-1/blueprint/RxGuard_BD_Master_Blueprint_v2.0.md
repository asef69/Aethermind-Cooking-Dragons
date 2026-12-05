# RxGuard BD — Master Blueprint v2.0

**Team Cooking Dragons · BUET · Aethermind 2026 · Category 2.2 Medical & Healthcare · SDG 3.8 (primary), 3.d (secondary)**
Status: source of truth for the deck, the mockup, the video and the build phase. Written 6 Dec 2026.

> Signature promise: **Every medicine transaction deserves a traceable journey.**

This document supersedes the Round 1 positioning ("AI medicine safety and hyperlocal pharmacy network"). The five-module product is unchanged. What changed is the identity (the Medicine Journey Record), the claims we are willing to make, and the first implementation (one complete dispensing workflow).

---

## 1. Positioning in three levels

| Level | What | Role |
|---|---|---|
| 1 · Vision | Complete five-module medicine ecosystem | Keeps the full ambition |
| 2 · Differentiator | **Medicine Journey Record** | Connects prescription, verification, dispensing, resolution and patient receipt |
| 3 · First implementation | One complete dispensing workflow | Makes the vision tangible and testable |

**The five modules (not removed, not demoted):**

1. Prescription Intelligence: upload, OCR, per-field confidence, pharmacist review
2. Medicine Safety & Verification: attribute comparison, discrepancy classification, resolution
3. Medicine Access & Affordability: verified same-ingredient alternatives, availability
4. Patient Care & Adherence: Bangla receipt, consented history, reminders from verified directions
5. Pharmacy OS: stock, batch, expiry, purchases, reports (the paying customer's daily reason to use it)

**Decision (from the strategy): do not change the five-module vision again.** Spend the remaining time on originality, evidence, feasibility and viability.

## 2. What changed from the Round 1 submission

| Round 1 (submitted 2–5 Dec) | v2.0 | Why |
|---|---|---|
| Patient-first app: scan → safety check → cheaper brands | Pharmacist-centred journey record; patient and Pharmacy OS screens kept as modules 3–5 | Pharmacy pays; pharmacist is the qualified decision-maker |
| "Catches dangerous combinations" | "Detects differences and routes them to a qualified human" | AI must not declare errors or authorise substitutions |
| Four statistics (64.6%, 50.67%, 55%, 9%) plus "216,791 pharmacies" | Three verified studies plus an explicit evidence gap | Those four could not be traced to a source we could open |
| Market size TAM/SAM in BDT crore | Removed | Derived from the unverified pharmacy count |
| "Cheaper brands" as headline | Becomes module 3, built on verified product attributes | Needs a validated medicine database first |
| Claims of trained models (TrOCR fine-tune, LightGBM forecast) | Planned stack, with OCR assisting and humans deciding | Realistic for 10 days; avoids over-promising |

## 3. Evidence ledger

Every number used in the deck is in this table. Check each against the original before any public claim.

| Claim | Source | What it supports | What it does **not** prove | Verification status |
|---|---|---|---|---|
| 900 outpatient prescriptions in Rajshahi, Naogaon and Bogra: 46% illegible handwriting; directions omitted in 42%, dosage regimen 28%, dose 26%, dosage form 12.67% | Haque et al., *J Appl Pharm Sci* 6(6):42–46, 2016, DOI 10.7324/JAPS.2016.60608 | Prescription legibility and completeness are documented concerns | National dispensing-error prevalence; that RxGuard prevents errors | Abstract read via search results ✔ |
| 385 antibiotic customers, 1,000 observed dispensing events, four urban and rural areas: 56.6% bought without a prescription; 73.5% of antibiotics were WHO Watch group | Masud et al., *Explor Res Clin Soc Pharm* 15:100485, 2024, DOI 10.1016/j.rcsop.2024.100485 | Community-pharmacy antibiotic use matters for stewardship | That RxGuard reduces antimicrobial resistance | 73.5% and sample sizes confirmed in the abstract. The 56.6% appears in a related abstract; **confirm it in the full text** (a preprint lists 365 customers) |
| 46,080 households, HIES 2016–17: 87.9% of healthcare-spending households had out-of-pocket medicine costs; poorest spent 9.97% of household expenditure on medicines vs 5.86% for the wealthiest | Serván-Mori et al., *PLOS ONE* 17(9), 2022, DOI 10.1371/journal.pone.0274671 | Medicine affordability matters, especially for poorer households | Any particular saving from RxGuard | Abstract read ✔ |
| SmartAMR: digital pharmacy system (real-time records, symptom checks, telemedicine, counselling, reminders), piloted in Dhaka community pharmacies | ClinicalTrials.gov NCT06313619 (BSMMU) | A digital pharmacy intervention exists in Bangladesh | Outcomes comparable to RxGuard | Registry record read ✔ |
| 39,196 finished drug product concepts in the DGDA registered-drugs value set on the national OCL terminology server | Bangladesh Core FHIR IG (fhir.dghs.gov.bd) | A national, structured medicine source may exist | That we may reuse it commercially | **Reuse terms not verified.** Do not claim integration or endorsement |
| Listed pharmacy POS software costs a one-time ৳13,000–75,000 | BDStall buying guide | Price anchor for incumbent tools | Market size | Marketplace listing, indicative only |
| 2025 qualitative study, 10 participants: manual inventory, availability, supply chain, digital adoption themes | Cited in the strategy PDF | Operational challenges worth investigating | Any prevalence | **Not yet opened by us.** Do not use on a slide until checked |

**Evidence gap, stated openly:** we found no robust national estimate of how often a dispensed product differs from what was prescribed. The pilot's job is to measure it. **Never invent a mismatch percentage.**

## 4. Competitive landscape

Based on publicly advertised features, **not hands-on testing**. Unknown means not established from public information, not necessarily absent.

| Product / initiative | Advertised strength | What we must verify |
|---|---|---|
| MitiMed* | Pharmacy operations, stock, expiry, prescription records, pharmacist review | Prescription-to-dispense reconciliation; patient-facing records |
| MediPharma24* | Multi-branch operations, accounting, inventory, AI-assisted invoices | Whether prescription details are linked to dispensed products |
| PharmaDesk*, PharmaPOS* | POS, inventory, purchasing, accounts, batch and expiry, offline workflow | Whether a traceable clinical transaction history exists |
| MediPOS (Pulse Tech, launched Dec 2021, SaaS) | Pharmacy sales management | Same questions |
| HisabPlus | Batch and expiry tracking, billing, supplier dues | Same questions |
| SmartAMR | Records, reminders, counselling, symptom check for antibiotic stewardship | How its records, workflow and commercial model compare |

*Named in the strategy PDF; we have not independently confirmed their feature sets.

**Position to test:** RxGuard connects the clinical and operational stages of one medicine transaction. This is a hypothesis, not a proven uniqueness claim. Do not say "first". If a competitor covers part of the chain, name it and state the exact remaining gap. If one covers all of it, switch to an evidence-backed edge (Bangla usability, auditability, medicine-data quality, pharmacist workflow, affordability).

**Research tasks (before Demo Day):** visit official sites and record features; request demos or trials; check whether original extraction and pharmacist corrections are both kept; whether prescribed and dispensed products are compared; whether discrepancies are documented and resolved; whether patients get an understandable record; record price, setup, offline support, training; save screenshots as evidence.

## 5. The Medicine Journey Record (architecture)

### 5.1 Five stages

| # | Stage | Contains |
|---|---|---|
| 1 | Prescription Record | Original image, prescription reference, patient reference, extracted fields, OCR confidence |
| 2 | Verification Record | Pharmacist-confirmed values, corrections, reviewer, time, unresolved uncertainty |
| 3 | Dispensing Transaction | Selected product, ingredient, strength, dosage form, quantity, batch where relevant, identified differences |
| 4 | Resolution Record | Acceptable equivalent, corrected data, prescriber clarification, declined substitution or other outcome, with reason |
| 5 | Patient Safety Receipt | Bangla summary of what was dispensed, verified directions, warnings, pharmacy details |

### 5.2 Identifiers (unique, no personal data inside)

| Entity | Example | Entity | Example |
|---|---|---|---|
| Patient | `PAT-000123` | Dispensing | `DSP-000321-01` |
| Pharmacy | `PHR-000045` | Resolution | `RES-000321-01` |
| User | `USR-000078` | Receipt | `RCP-000321-01` |
| Prescription | `RX-000321` | Verification | `VER-000321-01` |

### 5.3 Relationships

Patient, Pharmacy, User, Prescription, Prescription Item, Verification, Dispensing, Dispensing Item, Resolution, Receipt, Consent.

One prescription has many prescription items. Each item has its own extraction, one or more verification records, dispensing items, optional resolution records, and appears on the receipt. A single prescription can therefore have several item-level outcomes.

### 5.4 Three versions of the truth, never silently replaced

| Version | Example |
|---|---|
| Original source | Image as uploaded |
| AI extraction | "Motigvt 10", confidence 76% |
| Pharmacist verification | "Motigut 10 mg", `USR-000078`, time |
| Dispensing | Product and quantity actually handed over |

### 5.5 Data model

The entities and relationships above are the data model. **Actual database tables and schemas are written on or after 11 Dec 2026, 12:00 PM, not before** (Rulebook §5.3).

## 6. Roles, privacy and consent

| Role | Access |
|---|---|
| Patient | Own receipts, instructions, consented history |
| Caregiver | Only what the patient explicitly shares; revocable |
| Pharmacist / authorised reviewer | Review, verification, dispensing |
| Pharmacy owner | Operations, inventory, business reports; not unrestricted clinical notes |
| Pharmacy staff | Only assigned operational functions |
| System administrator | Technical administration; tightly controlled access to sensitive records |

Principles: consent, purpose limitation, role-based access, append-only audit trail (view, edit, review, dispense, share), correction history (never erase silently), defined retention and secure deletion, patient rights to access and correct and to withdraw optional consent, encryption in transit and at rest, revocable caregiver access. **We demonstrate that we understand and designed around these. We do not claim they are already implemented.** Never use real medical data in a public demo. Do not assume patient records can be reused as AI training data.

## 7. Safety logic

A discrepancy is not automatically a medication error.

| Category | Example | System response |
|---|---|---|
| Exact match | Same attributes | Record match |
| Potential equivalent | Different brand, matching attributes | Show for professional review |
| Strength difference | 250 mg vs 500 mg | Flag for review |
| Dosage-form difference | Tablet vs suspension | Flag for review |
| Route difference | Oral vs topical | High-priority review |
| Quantity difference | Dispensed quantity differs | Flag and document |
| Instruction uncertainty | OCR cannot read frequency | Request human confirmation |
| Duplicate ingredient | Two products with the same active ingredient | Alert for professional review |
| Interaction concern | Structured data indicates a possible interaction | Show evidence, request professional assessment |

**Vocabulary ladder (keep these terms separate everywhere):** detected difference → possible safety concern → verified discrepancy → clinically assessed and resolved → confirmed medication error. **AI alone never declares the last one.**

Principle: AI assists with interpretation. Structured data supports comparison. Qualified humans make professional decisions. RxGuard does not diagnose, prescribe, authorise substitutions or tell a patient to change treatment. Interaction coverage depends on validated data and licence terms; it is decision support, not a guarantee.

## 8. Business model: why would a pharmacy pay?

| Pharmacy problem | Value | What to validate |
|---|---|---|
| Manual stock records | Faster inventory updates | Time spent today |
| Expired medicines | Batch and expiry monitoring | Value lost to expiry |
| Stockouts | Stock visibility | Frequency and cost |
| Manual purchase entry | Structured purchase records | Time spent |
| Hard-to-find prescription records | Searchable history | Current recordkeeping |
| Unclear dispensing documentation | Traceable transactions | Whether owners value it |

| Tier | Customer | Planned price | Features |
|---|---|---|---|
| Basic · Operations | Independent pharmacies starting digital records | ৳500/mo (to validate) | Stock, sales, purchases, batch and expiry, essential reports |
| Professional · Connected dispensing | Pharmacies adopting the Journey Record | ৳1,200/mo (to validate) | Prescription review, comparison, discrepancy records, Safety Receipts, advanced analytics |
| Enterprise · Network | Multi-branch groups | Custom | Multi-branch, role-based permissions, central reports, integrations |

Patients: essential safety information free or very low cost.
Net monthly benefit = operational savings − subscription and operating costs. Use pilot observations or label the figure an illustrative scenario. **No fictional savings.** "Good idea" from an owner is not validation; agreement to a trial, staff participation or a paid pilot is.

Removed from Round 1 materials because it does not hold up: "two expired blister packs pay for the subscription three times over", and the 2–3% reservation fee and analytics-licence lines (revisit only after pharmacy interviews).

## 9. Technical architecture (build phase only)

| Component | Responsibility | Plan |
|---|---|---|
| Pharmacist web app | Review, verify, dispense, resolve | Next.js (React) |
| Patient interface | Upload, receipt, reminders | Same app, mobile-first view |
| Backend | Workflow and business logic | Python FastAPI |
| Database | Records, relationships, audit | PostgreSQL |
| OCR | Text extraction with confidence | PaddleOCR or an OCR service |
| Medicine search | Brand and generic matching | Structured table plus trigram search |
| Rules engine | Attribute comparison and warnings | Python rules |
| Auth | Roles and permissions | Secure authentication, role checks |
| Reporting | Pharmacy and transaction views | Backend reports |

Medicine database requirements: brand, generic or active ingredient, strength, dosage form, route, release characteristics where relevant, manufacturer, **data source and last-verified date**. Distinguish exact product, different brand with matching attributes, and differences in strength, form, route or release. Check the DGDA registry, MedEx and any dataset for access, reuse rights, fields, update frequency and commercial-use terms **before** use; record the licence in the repo README.

**AI workflow:** upload → OCR → candidate medicine fields → per-field confidence → highlight low confidence → pharmacist confirms → rules compare intended vs selected → pharmacist resolves flags → record transaction → generate receipt. It is a layered application with human review, not one model.

## 10. Rulebook constraints that shape every decision

| Rule | Implication |
|---|---|
| Repo created on or after 25 Nov 2026; public; open-source licence (MIT) | Current repo and MIT licence comply. Keep it public |
| Before **11 Dec 12:00 PM**: only static mockup and documentation. All backend, database, API and AI/ML code banned | **No such code now, not even prepared locally and committed later.** Bulk-uploading pre-written code in the window means disqualification |
| Build window 11 Dec 12:00 PM – 20 Dec 11:59 PM | All backend, DB and AI written and committed here |
| Commits on **at least 8 of 10 days**; every member who writes code pushes from **their own GitHub account** | Plan a daily commit for each coder; no shared-account commits |
| Top 50 announced **9 Dec**; roster locked from then | No team changes after 9 Dec |
| Finalist fee: 2,500 BDT (4 members), bKash or bank, TrxID on the Google Form; window 9 Dec 12:00 PM – 11 Dec 11:59 AM; first 40 confirmed get slots; **no refunds** | Pay early on 9 Dec if selected |
| Demo Day 21 Dec, BRAC University: ≥ 2 members physically present | Confirm travel now |
| Code freeze 21 Dec 2:00 PM; each team gets a 20-minute slot (8 demo, 5 business, 5 Q&A, 2 transition) | Rehearse to the minute |
| AI tools and outside APIs/tools listed in README; fully AI-made media labelled | Keep README current |
| Basic AI wrapper loses marks | Our own comparison logic, data model and workflow are the product |

## 11. Build plan, 11–20 December (draft)

Owners are placeholders: assign before 11 Dec. Every coder commits every day.

| Day | Date | Goal | Done when |
|---|---|---|---|
| 1 | Fri 11 Dec (from 12:00 PM) | Repo structure, schema, auth skeleton, seed medicine table (licence-checked) | Tables created, login works |
| 2 | Sat 12 | Prescription upload + storage, record IDs | RX record created with ID |
| 3 | Sun 13 | OCR integration with per-field confidence | Fields and confidence stored |
| 4 | Mon 14 | Verification UI; keep AI and confirmed versions | Correction saved with reviewer and time |
| 5 | Tue 15 | Product search and selection; dispensing record | DSP record linked to items |
| 6 | Wed 16 | Rules engine: comparison and categories | Categories match section 7 on test cases |
| 7 | Thu 17 | Resolution records and audit trail | RES records, append-only log |
| 8 | Fri 18 | Bangla Safety Receipt | Receipt generated from verified data |
| 9 | Sat 19 | Pharmacy dashboard: stock link, expiry view | Dispensed product reduces stock |
| 10 | Sun 20 | Hardening, tests, deploy, README, demo script | Deployed; passes the demo path twice |
| Demo | Mon 21 | 10:00–12:30 setup and polish; freeze 2:00 PM | Slot rehearsed |

**Cut order if time runs short** (protect the workflow, add no screens): patient history and reminders → alternative-brand discovery → multi-branch → inventory forecasting → interaction rules. **Never cut:** upload → extraction with confidence → verification → comparison → resolution → Bangla receipt, all stored in one record with an audit trail.

## 12. Demo Day scoring map

| Criterion (weight) | What carries it |
|---|---|
| Working product (35%) | The seven-step workflow running on the deployed app, end to end, with real persistence |
| Business model, scalability, practicality (30%) | Tiers, pharmacy value, interview findings, offline-tolerant design, pilot plan |
| AI integration (15%) | OCR with confidence plus structured comparison and human-in-the-loop, beyond a prompt wrapper |
| Real problem and SDG impact (10%) | Verified Bangladesh evidence, SDG 3.8 and 3.d with measurable pilot indicators |
| Presentation (10%) | One story through one transaction; honest limits |

Tie-breakers: Working Product, then Business Model, then AI Integration.

## 13. Hard questions and answers

| Question | Answer |
|---|---|
| Why RxGuard when pharmacy software exists? | Acknowledge it. We target the connection between interpretation, verification, dispensing, resolution and patient communication, and we are validating competitor coverage |
| What if AI misreads? | Per-field confidence, pharmacist confirmation, original preserved |
| What if two brands are equivalent? | A brand difference is not an error: compare attributes, route to a pharmacist |
| Can it detect every interaction? | No. Coverage depends on validated data and licence terms. Decision support only |
| Why would a pharmacy pay? | Inventory, expiry, documented dispensing, patient return. Validated with owners |
| How will you get medicine data? | Lawful sources (DGDA, MedEx and others) after checking reuse terms; provenance on every row |
| How do you protect patients? | Consent, roles, encryption, audit history, minimisation, retention policy |
| How do you know it reduces errors? | We don't claim that. We measure extraction accuracy, differences, review outcomes and usability first |
| How will you scale? | Prove the workflow, improve data, win pharmacy adoption, then expand connected services |

## 14. Open items

1. Confirm the 56.6% figure in the Masud 2024 full text; open the 2025 qualitative study before using it.
2. Check Bangla receipt wording with a native speaker and, ideally, a pharmacist.
3. Run at least a few pharmacy and patient interviews (targets: 5–8 owners, 5–8 pharmacists, 10–15 patients). Record counts and one real quote per theme. **None done yet.**
4. Request demos of at least three competitor products and fill section 4.
5. Verify DGDA data access and reuse terms.
6. Re-record the 3-minute video to match the v2.0 story (script is ready).
7. Decide owners for each build day and for Demo Day roles.
8. Make sure the README lists every AI tool used, including Claude.

---
*Medical disclaimer: RxGuard BD is decision support. It does not replace a doctor or pharmacist.*
