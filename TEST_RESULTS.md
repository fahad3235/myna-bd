# Test results — myna-bd (run #640, 2026-12-15)

Real runs in the factory VM, before publishing. No repairs needed.

## Unit tests — `node tests/run-tests.js`

32/32 passed. Covers: 9 species / unique ids / bilingual completeness,
6 sourced facts, 8 quiz questions, Bengali digits, search (ভাত → common,
Acridotheres → 4), kind + favourites filters, identify (common, bank,
pied, hill, jungle), checklist scores 0/60/100, real-vs-fake dates,
sighting validation (future, empty place, count bounds, bad species),
strict JSON import, quiz scoring.

## Smoke tests — `node tests/smoke.mjs`

36/36 passed (18 @ 1280px + 18 @ 390px, headless Chromium, raw CDP,
file://). Covers: title, 6 tabs, 6 fact cards, শালিক present, no
horizontal overflow, 9 species, search, identify → Common Myna, help
score 0 → 20, empty-place rejection, sighting add, 32 quiz options,
quiz score, বাংলা toggle + Bengali digits, 0 page errors,
0 http(s) network requests.
