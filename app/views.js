// Bargain Radar — routing and the single-deal page.
// One clear job: #/deal/<id> shows one deal in full; anything else is the list.
'use strict';

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { renderList(); return; }
  app.innerHTML = '<div class="detail">'
    + '<a class="back" href="#">← All deals</a>'
    + '<span class="signal ' + d.signal + '">' + signalLabel(d.signal) + '</span>'
    + '<h2>' + escapeHtml(d.product) + '</h2>'
    + '<p class="store">' + escapeHtml(d.store) + ' · ' + escapeHtml(d.category) + '</p>'
    + '<p class="prices"><span class="sale">' + money(d.sale) + '</span>'
    + '<span class="usual">' + money(d.usual) + '</span>'
    + '<span class="off">-' + discountOf(d) + '% · save ' + money(d.usual - d.sale) + '</span></p>'
    + '<dl>'
    + '<dt>Why it is a deal</dt><dd>' + escapeHtml(d.signalNote) + '</dd>'
    + '<dt>Price checked</dt><dd>' + CHECKED_AT + '</dd>'
    + '<dt>Source</dt><dd>' + escapeHtml(d.source) + '</dd>'
    + '<dt>Price source</dt><dd><a href="' + d.link + '" target="_blank" rel="noopener">Open the roundup where this price was read</a></dd>'
    + '<dt>Store</dt><dd>Shop at ' + escapeHtml(d.store) + ' — search for the product name there; Bargain Radar never invents product links.</dd>'
    + '</dl>'
    + '<p class="meta">' + CHECKED_NOTE + '</p>'
    + '</div>';
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
}

addEventListener('hashchange', route);
route();
