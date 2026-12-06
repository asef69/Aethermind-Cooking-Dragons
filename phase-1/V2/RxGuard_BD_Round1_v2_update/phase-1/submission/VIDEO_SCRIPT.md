# RxGuard BD: 3-minute video pitch script (v2.0, Medicine Journey Record)

Timed to Rulebook §3.3: 0:00–0:30 introduction, 0:30–2:25 how it works and technology, 2:25–2:45 SDG, 2:45–3:00 future plan. Hard limit **3:00**; aim for 2:50. About 400 words at ~145 words per minute.

**Recording tips**
- Screen-record the **deployed** mockup (rxguard-bd.vercel.app) at 1920×1080. Start at `#/journey` and click Next through steps 1–7. In step 3 pick **Motigut 10 mg** and confirm; in step 4 click **Select Zimax 500 mg instead**; in step 6 click **Record all 5 sample outcomes**; in step 7 click **Issue receipt**.
- Record the voice separately in a quiet room. A real human voice avoids AI-label rules (§7.2). Label any fully AI-generated image, voice or video on screen.
- Say "prototype with sample data" once, clearly. Do not present simulated results as real OCR, real equivalence checks or real pharmacist decisions.
- Upload as Public or Unlisted, check the duration on YouTube is ≤ 3:00, open in a private window.

## 0:00 – 0:30 · Introduction: team, product, main problem

| Time | On screen | Narration |
|---|---|---|
| 0:00 | Team photos, name card: *Team Cooking Dragons · BUET* | "We're Team Cooking Dragons, and this is RxGuard BD." |
| 0:05 | Deck slide 2 (problem) | "A medicine journey doesn't end when a doctor writes a prescription. Someone must read it, verify it, dispense the right product, and make sure the patient understands. In Bangladeshi studies, 46% of 900 outpatient prescriptions were illegible, and most antibiotic buyers surveyed had no prescription. But these stages don't share one connected record." |

## 0:30 – 2:25 · How it works and the technology

| Time | On screen | Narration |
|---|---|---|
| 0:30 | Deck slide 3, Journey Record diagram | "RxGuard BD is a connected ecosystem of five modules: prescription intelligence, safety and verification, access, patient care, and pharmacy operations. Its heart is the Medicine Journey Record: prescription, verification, dispensing, resolution, and a patient receipt, all in one traceable chain." |
| 0:55 | Mockup step 1 → step 2 | "This is a prototype with sample data. A pharmacist uploads a handwritten prescription. The AI extracts each field and shows how sure it is. Item three is only 76% sure, so it is flagged." |
| 1:15 | Step 3 | "The pharmacist confirms the correction. We keep both versions, the AI's reading and the human's, with who and when. Nothing is silently overwritten." |
| 1:30 | Step 4 | "Next, we compare what was prescribed with what is selected, by ingredient, strength, form and quantity. A different strength is flagged. A different brand with matching attributes is a potential equivalent for review, not an error." |
| 1:50 | Step 5 → step 6 | "Differences are classified, never called errors by AI. Every one gets a recorded outcome from a qualified human." |
| 2:05 | Step 7, receipt | "The patient gets a clear Bangla Safety Receipt. In the build phase we'll use Next.js, FastAPI and PostgreSQL, with OCR and our own comparison rules. It is not a prompt wrapper." |

## 2:25 – 2:45 · UN SDG

| Time | On screen | Narration |
|---|---|---|
| 2:25 | Deck slide 7, SDG cards | "We target SDG 3.8, access to affordable essential medicines, and 3.d, health-risk management. Our pilot will measure patient understanding, extraction accuracy, and differences caught. We won't claim outcomes before we've tested them." |

## 2:45 – 3:00 · Future plan

| Time | On screen | Narration |
|---|---|---|
| 2:45 | Deck slide 6 (tiers) | "Pharmacies pay for daily operational value, stock, expiry and documented dispensing. Patients get safety information free. We'll start with independent pharmacies in Dhaka." |
| 2:55 | Logo + URL | "RxGuard BD. Every medicine transaction deserves a traceable journey." |

---
### Before you upload
- [ ] ≤ 3:00 on YouTube; four sections in order and inside their windows
- [ ] "prototype with sample data" is said and shown
- [ ] No real patient names or faces; AI-generated media labelled
- [ ] Public or Unlisted
