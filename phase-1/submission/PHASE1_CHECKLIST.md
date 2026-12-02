# Aethermind 2026: Round 1 (Phase 1) submission checklist for RxGuard BD

Today is **Wed 2 Dec 2026**.

| Deadline | What |
|---|---|
| **Fri 4 Dec** | **Team registration** (Team Leader registers all 2–4 members) |
| **Sat 5 Dec** | **Preliminary submission: 4 public links** |
| Wed 9 Dec | Top 50 announced. Team members are **locked** from this point. |
| 9 Dec 12:00 PM → 11 Dec 11:59 AM | If selected, pay **2,500 BDT** (4 members) by bKash or bank and submit the TrxID form. First 40 teams get slots. |
| 11 Dec 12:00 PM | Backend, database and AI code may be written from this point, **not before** |

---

## 0. Register the team (by 4 Dec)
- [ ] 2–4 members, all **current undergraduates** at recognised BD universities (multi-university teams are fine)
- [ ] At least **one STEM** student
- [ ] Team Leader chosen; they register the team and submit the forms
- [ ] Every coding member has their own GitHub account (needed in Round 3)

## The 4 links due on 5 Dec (all must be public)

### 1. Lean Canvas / Pitch Deck: Google Drive PDF, at most 7 slides
Draft deck (7 slides, done): https://claude.ai/artifact/T23AstEbCkVoRM3ekomwaU

Local copies in this folder:
- [`RxGuard_BD_Pitch_Deck.pdf`](RxGuard_BD_Pitch_Deck.pdf): 7 pages at 1920×1080, no placeholders left
- [`RxGuard_BD_Pitch_Deck.html`](RxGuard_BD_Pitch_Deck.html): same deck with fonts and images built in. To regenerate the PDF after an edit, open it in Edge or Chrome, press Ctrl+P, choose *Save as PDF*, set margins to *None* and turn on *Background graphics*.

- [x] Slide 1: Team Cooking Dragons · BUET · rxguard-bd.vercel.app
- [x] Slide 4: the interview-results card is removed; the slide shows market size and who pays / who uses.
- [ ] Upload to Google Drive. Share it as **"Anyone with the link: Viewer"** and test it in a private window.

### 2. Video pitch: YouTube, at most 3 minutes
Ready-made videos (2:59, 1080p, built from the mockup and the deck):
- [`RxGuard_BD_Video_Pitch.mp4`](RxGuard_BD_Video_Pitch.mp4): **upload this one.** Your own recorded narration (`video-maker/voice/narration.m4a`), synced to the screens, with captions. No AI-voice label is needed.
- Backups: [`RxGuard_BD_Video_Pitch_ai_voice.mp4`](RxGuard_BD_Video_Pitch_ai_voice.mp4) (AI voice, labelled on screen) and [`RxGuard_BD_Video_Pitch_no_voice.mp4`](RxGuard_BD_Video_Pitch_no_voice.mp4) (captions only).

To re-record: replace `video-maker/voice/narration.m4a`, update the cue times in `video-maker/voice/cues.json` and rebuild. Removing `voiceTrack` from `video_config.json` switches back to the AI voice.

The title card shows the team name, BUET and the four member photos from `video-maker/team/`. To change them, edit [`video-maker/video_config.json`](video-maker/video_config.json) and rebuild with `node video-maker/make_video.mjs`. This needs ffmpeg; `python -m pip install imageio-ffmpeg` provides one, then set `FFMPEG` to its path.

If you would rather film it yourselves:
- [ ] Follow [`VIDEO_SCRIPT.md`](VIDEO_SCRIPT.md). It is timed to the rulebook's 0:30 / 2:25 / 2:45 / 3:00 sections.
- [ ] Record on the **deployed** mockup. `…/#/results?line3=motigut` opens straight to the interaction warning.
- [ ] Upload as **Public or Unlisted** (not Private), and check the duration on YouTube is ≤ 3:00
- [ ] Label any fully AI-generated image, voice or video on screen (§7.2)

### 3. Code repository: public GitHub, created on or after 25 Nov
The repo content is ready in [`../rxguard-bd/`](../rxguard-bd/): static mockup, README and MIT licence.

- [ ] Fill in the README: deck and video URLs (the team table and live URL are done)
- [ ] Create a **new public repo** on GitHub named `rxguard-bd` (empty, with no README template), then push from the `rxguard-bd` folder:

```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Round 1: static frontend mockup and docs"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/<your-username>/rxguard-bd.git
```
```powershell
git push -u origin main
```

- [ ] Keep **only** frontend mockup and docs in it until 11 Dec 12:00 PM. That means no FastAPI, no SQL, no notebooks, no training scripts and no datasets. Even a Kaggle fine-tuning notebook counts as AI code.

### 4. Basic frontend mockup: publicly deployed link
- [x] Deployed: **https://rxguard-bd.vercel.app** (Vercel project `rxguard-bd`, production; opens without a login)
  - To update it after changing the mockup, run `vercel deploy --prod` inside `rxguard-bd`. Once the GitHub repo exists, you can instead connect it in the Vercel project settings, and every push to `main` will redeploy.
  - Submit this short URL, not the long `rxguard-…-asef-kabirs-projects.vercel.app` one. The long one is behind a Vercel login.
- [ ] Open the URL on a phone and a laptop and click through: Patient app → Pharmacy OS → About
- [x] URL added to the README, the deck (slide 1) and the video end card

---

## Field interviews (do these before you submit: market research is 25% of the score)

The blueprint plans **10 pharmacies and 15 patients**. Even 5 and 8 real ones beat zero. Pharmacies near BRACU (Merul Badda) and around Mitford or any clinic cluster work well.

**Pharmacy owner / attendant (5 min)**
1. How do you track stock and expiry today? (paper register / software / memory)
2. Roughly how much stock expired in the last month? (BDT)
3. How often can't you read a prescription? What do you do then?
4. Would you pay **500 BDT a month** for: photograph the challan → stock and expiry update automatically, plus expiry alerts? Yes / maybe / no. Why?
5. Would you want nearby patients to see that you have a medicine in stock?

**Patient / caregiver (3 min)**
1. Can you read your last prescription yourself? (show it, with consent)
2. Did anyone check if your medicines are safe together?
3. Did you know cheaper brands of the same medicine exist?
4. Have you ever gone to 2+ pharmacies to find one medicine?

Record answers in a sheet. If you get results in time, put the counts and **one real quote** on slide 4. Don't record names or photograph prescriptions without consent.

---

## Before you hit submit
- [ ] Deck: ≤ 7 slides, PDF, Drive link opens in a private window
- [ ] Video: ≤ 3:00, sections in rulebook order, Public or Unlisted
- [ ] GitHub: public, created ≥ 25 Nov, static frontend and docs only, MIT licence, README lists AI tools used
- [ ] Mockup URL: public and loads with no login
- [ ] **No placeholder brackets `[ ]` left** in the deck, README or video
- [ ] Category 2.2 and SDG Targets 3.8 (primary) and 3.d (secondary) are named consistently everywhere

## Points to fix in the blueprint before judges see it
1. **Source links for every statistic.** The deck uses the blueprint's numbers (64.6%, 50.67%, 55% / 93%, 216,791 pharmacies, and others). The rubric asks for "solid evidence". Keep a sheet with the URL for each number and be ready to show it. I could not check these numbers myself, so confirm each one before you submit.
2. **ROI claim left out on purpose.** The blueprint says "two expired blister packs or one chronic patient pays for the subscription three times over". That doesn't hold for a 500–1,200 BDT fee, so I left it out. Replace it with what pharmacies actually tell you about monthly expiry losses.
3. **Mockup brand names and prices.** Brands (Zimax, Seclo, Motigut, Losectil, Napa and others) only illustrate a realistic prescription. Prices are labelled illustrative and pharmacy names are fictional. Say so if asked.
4. **Round 3 commit rule.** Plan now so every coding member commits on **at least 8 of the 10 days** (11–20 Dec) from their own GitHub account.
