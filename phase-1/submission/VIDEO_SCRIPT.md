# RxGuard BD: 3-minute video pitch script

Timed to Rulebook §3.3. Hard limit **3:00**; aim for **2:50** to leave a margin. The narration is about 400 words, at a calm pace of ~145 words per minute.

**Recording tips**
- Record the screen with OBS or the Xbox Game Bar (Win + Alt + R) on the **deployed** mockup, not localhost. Use a 1920×1080 browser window at 110% zoom.
- Record the voice separately on a phone in a quiet room, then lay it over the screen recording in CapCut / Clipchamp.
- Show faces for the first 10 seconds (all members, or the speaker plus a team photo). It builds trust.
- **Rulebook §7.2:** if any image, voice or video is fully AI-generated, label it on screen. A real human voice avoids the issue.
- Upload to YouTube as **Unlisted** or Public, then open the link in a private window to confirm it plays without signing in.

---

## 0:00 – 0:30 · Introduction (team, product, main problem)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | Team on camera, name lower-third: *Team Cooking Dragons · Kazi Asef Kabir, Arib Zaman, Mahdiat Tarannum, Adiba Noor Morshed · `<universities>`* | "We're Team **Cooking Dragons**, and this is **RxGuard BD**." |
| 0:05 | A real messy handwritten prescription (blur any patient name) | "In Bangladesh, about half of audited prescriptions are hard to read. Interactions slip through, antibiotics get misused, and families overpay. Medicines are about two-thirds of what we pay out of pocket for health." |
| 0:20 | Mockup home screen `#/` | "RxGuard BD is a free app that makes every prescription safe and affordable, paid for by the pharmacies that use it." |

## 0:30 – 2:25 · How it works & the technology

| Time | On screen | Narration |
|---|---|---|
| 0:30 | `#/scan`: tap shutter | "A patient takes a photo of the prescription. OpenCV straightens it and cleans up shadows and contrast." |
| 0:40 | `#/crop`: five boxed lines | "Pretrained PaddleOCR finds each medicine line, and the user can fix a box in two seconds." |
| 0:50 | `#/decode` animation | "Each line goes to **our own TrOCR model, fine-tuned on over 4,600 images of Bangladeshi doctors' handwriting**. Then a fuzzy matcher links the read to more than 21,000 registered Bangladeshi medicines." |
| 1:05 | `#/results`: yellow "Line 3 is hard to read" card | "If we're under 80% sure, we never guess. Here, 'Motigut' looks like 'Motival', which is a completely different drug. The patient picks from the top three." |
| 1:18 | Tap **Motigut**; red **Major interaction** card appears | "Then the safety engine runs. It uses **fixed database lookups, not a chatbot**: DDInter for interactions, a duplicate-molecule check, and the WHO AWaRe list for antibiotics. It just caught a major heart-rhythm interaction, the same omeprazole prescribed twice, and a WHO Watch antibiotic." |
| 1:40 | `#/savings`: ৳106 / −21% | "Next, it shows registered brands with the same molecule and strength at a lower unit price. Here, that's 21% off this prescription." |
| 1:50 | `#/schedule`: tap ▶ on সকাল | "Shorthand like one-plus-zero-plus-one becomes a Bangla morning, noon and night schedule with voice, plus reminders to finish the antibiotic course." |
| 2:02 | `#/pharmacies`: tap **Reserve** | "Finally, it shows which nearby pharmacies have the medicines in stock right now, and the patient can reserve them." |
| 2:08 | Switch to `#/pharmacy/intake`, then `#/pharmacy` dashboard | "That stock comes from our **Pharmacy OS**. A shopkeeper photographs the distributor's challan, with no typing. Our second model, LightGBM trained on six years of pharmacy sales, flags batches that will expire before they sell." |
| 2:20 | `#/about` architecture strip | "Next.js, FastAPI, PostgreSQL with PostGIS. All buildable in ten days." |

## 2:25 – 2:45 · UN SDG

| Time | On screen | Narration |
|---|---|---|
| 2:25 | SDG 3.8 and 3.d tiles (`#/about` SDG section, or deck slide 7) | "We target **SDG 3.8**, affordable essential medicines, measured in taka saved and dangerous combinations caught per prescription. And **SDG 3.d**, cutting antimicrobial-resistance risk, measured by Watch antibiotics flagged and courses completed." |

## 2:45 – 3:00 · Future plan

| Time | On screen | Narration |
|---|---|---|
| 2:45 | Deck slide 5 (business model) or a simple Dhaka map with cluster dots | "Pharmacies pay 500 to 1,200 taka a month. We'll start with 1,500 shops in Dhaka clusters like Mitford and Badda, then grow nationwide. RxGuard BD: safer prescriptions, for every family." |
| 2:58 | Logo + mockup URL | (silence) |

---

### Before you upload, check that
- [ ] the video runs ≤ 3:00 (check the YouTube duration, not your editor's)
- [ ] it follows all four sections in order, inside the time windows above
- [ ] no real patient names or faces from prescriptions appear
- [ ] any AI-generated media is labelled on screen
- [ ] the visibility is Public or Unlisted (**not Private**)
