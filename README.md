# Bargain Radar — a real Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nullurl/dealfinder-repo/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nullurl/dealfinder-repo/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A working deal finder for Black Friday &amp; Cyber Monday 2026: 18 verified
deals across 8 categories, each with its product, store, sale price, usual
price, discount, a "is it really a deal" signal, and when and where its price
was read. Search and filters by category, store and discount work; every deal
opens a detail page.

- **Honesty rule:** every price was read by the agent in this build session
  (27 Nov 2026) from a retailer announcement or deals roundup, and each deal
  names its source. Links point at the roundup where the price was read —
  product URLs are never guessed.
- **Tech:** plain static files under `app/`, no build step, no network.
  `app/index.html` opens in desktop Chrome and on a phone and works offline.

Built for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.
