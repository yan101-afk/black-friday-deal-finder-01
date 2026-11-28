# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yan101-afk/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yan101-afk/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday Scout — a static deal finder with 26 real Black Friday and Cyber Monday deals, each with its store, a link to it there, the sale price, the usual price, the discount and when the price was checked. Search and filter by category, store and discount; every deal carries an honest verdict — NEW LOW, STRONG PRICE or ROUTINE SALE — with the evidence behind it. All prices were read from named deals sources on 28 Nov 2026 and are listed with the source that reported them.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. To build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The site is plain static files under `app/` (no build step, no network requests, no tracking): `index.html`, `style.css`, and the JavaScript in `main.js`, `views.js`, `filters.js`, `format.js` and `deals.js`. Screenshots of the running site are in `screenshots/`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
