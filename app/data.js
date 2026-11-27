// Bargain Radar — the deals. Every price below was read by the agent in
// this build session (27 Nov 2026, Black Friday) from the named roundup or
// retailer announcement. Nothing here is invented: each deal carries its
// source and check time, and the site shows both. Links point at the
// roundup where the price was read (product URLs are not guessed).
'use strict';

const CHECKED_AT = '27 Nov 2026, 20:30 CST';
const CHECKED_NOTE = 'Prices read from retailer announcements and deals roundups on Black Friday, 27 Nov 2026. Prices move fast — verify at the store before buying.';

const DEALS = [
  {
    id: 'airpods-pro-3', product: 'Apple AirPods Pro 3', store: 'Target',
    sale: 149.99, usual: 249.99, category: 'Audio',
    signal: 'new-low', signalNote: 'New low: $179 last week, $149 today.',
    source: 'TradingView / Benzinga Black Friday roundup',
    link: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
  },
  {
    id: 'macbook-air-m5', product: 'Apple MacBook Air 13-inch (M5)', store: 'Best Buy',
    sale: 1049, usual: 1299, category: 'Laptops',
    signal: 'strong', signalNote: 'Announced $250 off by Best Buy; matches Amazon.',
    source: "Best Buy announcement, via AppleScoop",
    link: 'https://applescoop.org/story/black-friday-2026-electronics-deals-dates-prices-best-buy-walmart-target-amazon',
  },
  {
    id: 'hp-omnibook-5', product: 'HP OmniBook 5 14-inch OLED touchscreen laptop', store: 'Best Buy',
    sale: 449.99, usual: 799.99, category: 'Laptops',
    signal: 'new-low', signalNote: 'Doorbuster: $350 off, the deepest laptop cut in the sale.',
    source: "Best Buy announcement, via AppleScoop",
    link: 'https://applescoop.org/story/black-friday-2026-electronics-deals-dates-prices-best-buy-walmart-target-amazon',
  },
  {
    id: 'tcl-65', product: 'TCL 65-inch 4K TV (S4, Fire TV)', store: 'Best Buy',
    sale: 229.99, usual: 469.99, category: 'TVs',
    signal: 'strong', signalNote: 'Doorbuster: $240 off the list price.',
    source: "Best Buy announcement, via AppleScoop",
    link: 'https://applescoop.org/story/black-friday-2026-electronics-deals-dates-prices-best-buy-walmart-target-amazon',
  },
  {
    id: 'hisense-65', product: 'Hisense 65-inch H5R1 4K Roku TV', store: 'Walmart',
    sale: 228, usual: 398, category: 'TVs',
    signal: 'strong', signalNote: '$170 off; the cheapest 65-inch set in the roundups.',
    source: 'TradingView / Benzinga Black Friday roundup',
    link: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
  },
  {
    id: 'beats-studio-pro', product: 'Beats Studio Pro headphones', store: 'Walmart',
    sale: 99, usual: 299, category: 'Audio',
    signal: 'new-low', signalNote: '67% off — the steepest headphone cut in the sale.',
    source: 'TradingView / Benzinga Black Friday roundup',
    link: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
  },
  {
    id: 'sony-xm5', product: 'Sony WH-1000XM5 noise-canceling headphones', store: 'Best Buy',
    sale: 169, usual: 398, category: 'Audio',
    signal: 'new-low', signalNote: 'Announced $229 off; the XM5 at its lowest advertised price.',
    source: "Best Buy announcement, via AppleScoop",
    link: 'https://applescoop.org/story/black-friday-2026-electronics-deals-dates-prices-best-buy-walmart-target-amazon',
  },
  {
    id: 'bose-qc', product: 'Bose QuietComfort headphones (1st Gen)', store: 'Amazon',
    sale: 169, usual: 359, category: 'Audio',
    signal: 'new-low', signalNote: '53% off; Mashable calls it a record low.',
    source: 'Mashable Black Friday roundup',
    link: 'https://m.haldergroup.com/tech-news/i/fe532ded73761486c755ba210e9eceec/we-found-77-best-early-black-friday-deals-save-53-bose-headphones-and-score-macbooks-legos-and-kindles-sale',
  },
  {
    id: 'sony-xm6', product: 'Sony WH-1000XM6 noise-canceling headphones', store: 'Amazon',
    sale: 348, usual: 459, category: 'Audio',
    signal: 'strong', signalNote: '$111 off the flagship; last year’s model is cheaper, this one is current.',
    source: 'Mashable Black Friday roundup',
    link: 'https://m.haldergroup.com/tech-news/i/fe532ded73761486c755ba210e9eceec/we-found-77-best-early-black-friday-deals-save-53-bose-headphones-and-score-macbooks-legos-and-kindles-sale',
  },
  {
    id: 'kindle-paperwhite', product: 'Amazon Kindle Paperwhite', store: 'Target',
    sale: 129.99, usual: 199.99, category: 'Smart Home',
    signal: 'strong', signalNote: '$70 off; the same price at Amazon.',
    source: 'TradingView / Benzinga Black Friday roundup',
    link: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
  },
  {
    id: 'fire-stick-4k', product: 'Amazon Fire TV Stick 4K (2026)', store: 'Amazon',
    sale: 19.99, usual: 59.99, category: 'Smart Home',
    signal: 'strong', signalNote: '67% off the streamer; a routine Black Friday low, still real.',
    source: 'Black Friday tech roundup, checked Nov 2026',
    link: 'https://www.petematheson.com/black-friday-tech-deals-2026/',
  },
  {
    id: 'google-home-speaker', product: 'Google Home Speaker', store: 'Best Buy',
    sale: 79.99, usual: 100, category: 'Smart Home',
    signal: 'new-low', signalNote: 'Lowest price ever, per 9to5Google.',
    source: '9to5Google deals roundup',
    link: 'https://9to5google.com/2026/11/12/deals-smarttag-3-chromebook-walmart-early-black-friday/',
  },
  {
    id: 'watch-series-12', product: 'Apple Watch Series 12 (GPS, 42mm)', store: 'Amazon',
    sale: 329, usual: 399, category: 'Wearables',
    signal: 'strong', signalNote: '$70 off; same price at Best Buy.',
    source: 'Black Friday deals roundup, checked Nov 2026',
    link: 'https://neeshu.com/news/black-friday-deals-2026.html',
  },
  {
    id: 'pixel-watch-5', product: 'Google Pixel Watch 5 (41mm)', store: 'Amazon',
    sale: 300, usual: 400, category: 'Wearables',
    signal: 'strong', signalNote: '$100 off across the Pixel Watch 5 line.',
    source: '9to5Google deals roundup',
    link: 'https://9to5google.com/2026/11/12/deals-smarttag-3-chromebook-walmart-early-black-friday/',
  },
  {
    id: 'galaxy-s26-fe', product: 'Samsung Galaxy S26 FE', store: 'Best Buy',
    sale: 499.99, usual: 699.99, category: 'Phones',
    signal: 'strong', signalNote: '$200 off the new FE phone.',
    source: "Best Buy announcement, via AppleScoop",
    link: 'https://applescoop.org/story/black-friday-2026-electronics-deals-dates-prices-best-buy-walmart-target-amazon',
  },
  {
    id: 'switch-2-bundle', product: 'Nintendo Switch 2 + Mario Kart World bundle', store: 'Amazon',
    sale: 499.99, usual: 549.99, category: 'Gaming',
    signal: 'routine', signalNote: 'Only $50 off a brand-new console — a routine sale, not a steal.',
    source: 'Black Friday deals roundup, checked Nov 2026',
    link: 'https://neeshu.com/news/black-friday-deals-2026.html',
  },
  {
    id: 'ninja-blendsense', product: 'Ninja Kitchen System with BlendSense', store: 'Amazon',
    sale: 179, usual: 249, category: 'Kitchen & Home',
    signal: 'strong', signalNote: '$70 off the blender system.',
    source: 'Black Friday deals roundup, checked Nov 2026',
    link: 'https://neeshu.com/news/black-friday-deals-2026.html',
  },
  {
    id: 'shark-vacuum', product: 'Shark PowerDetect Speed cordless vacuum', store: 'Best Buy',
    sale: 199.99, usual: 499.99, category: 'Kitchen & Home',
    signal: 'new-low', signalNote: '$300 off — the deepest home-appliance cut in the sale.',
    source: 'Black Friday deals roundup, checked Nov 2026',
    link: 'https://neeshu.com/news/black-friday-deals-2026.html',
  },
];

const CATEGORIES = ['All', 'Audio', 'Laptops', 'TVs', 'Phones', 'Wearables', 'Gaming', 'Smart Home', 'Kitchen & Home'];
const STORES = ['All', 'Amazon', 'Best Buy', 'Walmart', 'Target'];

function discountOf(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

function signalLabel(signal) {
  return { 'new-low': 'NEW LOW', 'strong': 'STRONG PRICE', 'routine': 'ROUTINE SALE' }[signal] || signal;
}
