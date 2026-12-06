# Round 1 resubmission checklist (v2.0)

**Today is Sun 6 Dec 2026. Round 1 submission deadline: today, 11:59 AM.** Top 50 announced Wed 9 Dec. Backend, database and AI code are allowed only from **11 Dec 12:00 PM**.

## 1. Deploy the updated mockup (Vercel, ~5 min)
- [ ] From `rxguard-bd/`: `vercel deploy --prod` (or push to the repo connected to the Vercel project)
- [ ] Open https://rxguard-bd.vercel.app in a **private window**. It should land on "Pharmacist journey" with no login
- [ ] Click through steps 1–7: pick Motigut → Confirm → Select Zimax 500 → Record all outcomes → Issue receipt
- [ ] Check on a phone too

## 2. Deck (Google Drive PDF, ≤ 7 slides)
- [ ] Upload `submission/RxGuard_BD_Pitch_Deck.pdf` to Drive; share **Anyone with the link: Viewer**; replace the old file's link or update the submission form
- [ ] Open the link in a private window

## 3. Video (YouTube, ≤ 3:00, Public or Unlisted)
- [ ] The old videos (patient-first story) are in `submission/previous-version-1/`. They no longer match the deck or mockup
- [ ] Record to `VIDEO_SCRIPT.md` (about 2:10 of speech; you can slow down). Screen-record the live mockup
- [ ] If there is no time to re-record: the old video still satisfies the rules but tells a different story from the deck. Decide deliberately
- [ ] Upload, confirm duration ≤ 3:00 **on YouTube**, open in a private window

## 4. Repository (public GitHub, created ≥ 25 Nov)
- [ ] Fill the two `<link>` placeholders in `rxguard-bd/README.md` with the Drive and YouTube URLs
- [ ] Commit and push **only** static mockup and documentation. No FastAPI, no SQL or schema files, no notebooks, no model or training code, no datasets
- [ ] Public, MIT licence present, README lists AI tools used

## 5. Before you hit submit
- [ ] All four links open without sign-in
- [ ] No `[ ]` or `<...>` placeholders left in deck, README or video
- [ ] Category 2.2 and SDG Targets 3.8 and 3.d named consistently
- [ ] A Bangla speaker has read the receipt text (step 7)

## Field interviews (market research is 25% of the Round 1 score)
None are recorded yet. Even a few real ones help. If done before the deadline, add counts and **one real quote** to slide 5. Do not claim interviews that did not happen.

**Pharmacy owner or pharmacist (5 min):** How do you record stock, expiry and prescriptions today, and with what software? How often can't you read a prescription, and what do you do? When you substitute a brand, how do you document it? Would you use something linking verification and dispensing? What would you realistically pay per month? Would you pay for a trial?
**Patient or caregiver (3 min):** Can you read your last prescription? Did the pharmacy tell you anything about your medicines you could understand? Would a Bangla receipt help? No names, no photos of prescriptions without consent.

## After selection (if Top 50)
- 9 Dec 12:00 PM → 11 Dec 11:59 AM: pay 2,500 BDT (4 members) by bKash or bank, submit the TrxID form. First 40 confirmed get slots. No refunds. Team locked from 9 Dec
- 11 Dec 12:00 PM: coding starts. Every coder commits from their own GitHub account on at least 8 of 10 days
- 21 Dec: at least 2 members on campus; code freeze 2:00 PM
- Full plan: `blueprint/RxGuard_BD_Master_Blueprint_v2.0.md` sections 10–11
