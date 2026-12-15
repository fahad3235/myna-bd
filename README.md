# Myna BD — শালিক

An offline, bilingual (English / বাংলা) field guide to the mynas and
starlings of Bangladesh. Factory run **#640** (2026-12-15, 11:00 slot).

**Live:** https://fahad3235.github.io/myna-bd/
**Repo:** https://github.com/fahad3235/myna-bd

## Problem

Every rooftop in Bangladesh has a শালিক, but most people cannot tell the
ভাত শালিক from the ঝুঁটি, গাঙ or গো-শালিক — and there is no simple
Bangla-first guide to the nine resident species, how to help them, or how
to keep a sightings list.

## Features

1. **Guide** — 6 source-labelled fact cards (12 species in Bangladesh per
   Banglapedia; common myna 23–26 cm / 82–143 g; clutch, incubation,
   lifespan and pair bonds per IUCN GISD).
2. **Species** — the 9 resident species (ভাত, ঝুঁটি, গাঙ, গো, কাঠ, বামন,
   পাহাড়ি ময়না, কালো ও সাদা-পেট শালিক) with EN/বাংলা/scientific search,
   myna/starling filter, favourites and size bars.
3. **Identify** — eye-patch, pattern and place weighed into a ranked
   shortlist, labelled a shortlist, not a certainty.
4. **Help them** — 5-point coexistence checklist (0–100) with a fix for
   every gap: nest box, clean water, fruit trees, no spraying, no cages.
5. **Sightings** — validated log (real calendar dates, no future dates,
   counts 1–10,000) with totals; JSON export / strict import /
   typed-DELETE erase. Ships empty.
6. **Quiz** — 8 questions from the verified facts, with explanations and
   a persisted best score.
7. **EN/বাংলা toggle** persisted, with Bengali digits; zero network
   requests; all data in `localStorage` only.

## Stack

Vanilla HTML/CSS/JavaScript. No dependencies, no build step, no backend.
Pure logic lives in `js/core.js` (shared by the page and the Node tests).

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/myna-bd.git
cd myna-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 32 unit tests
node tests/smoke.mjs      # 36 headless-Chromium smoke checks (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

GitHub Pages from `main` / root. Any static host works — there is no
server code.

## Limitations

- The Identify tool returns a shortlist; rare species (e.g. pale-bellied
  myna) still need careful checking against a full field guide.
- Species sizes are typical adult lengths, not measurements of any
  individual bird.
- Sightings never leave the browser unless you export them yourself.

## Status

PUBLISHED_AND_VERIFIED — see the factory ledger. Never cage a wild myna;
the hill myna belongs in the hill forest.
