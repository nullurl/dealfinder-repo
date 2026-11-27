// Bargain Radar — list rendering, search, filters and sorting.
// One clear job: turn DEALS + the toolbar state into the deal grid.
'use strict';

const app = document.getElementById('app');
const state = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'biggest' };

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function filteredDeals() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountOf(d) < state.minOff) return false;
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'biggest') list.sort((a, b) => discountOf(b) - discountOf(a));
  if (state.sort === 'price-low') list.sort((a, b) => a.sale - b.sale);
  if (state.sort === 'price-high') list.sort((a, b) => b.sale - a.sale);
  if (state.sort === 'saving') list.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  return list;
}

function cardHtml(d) {
  return '<article class="card">'
    + '<span class="signal ' + d.signal + '">' + signalLabel(d.signal) + '</span>'
    + '<h2><a href="#/deal/' + d.id + '">' + escapeHtml(d.product) + '</a></h2>'
    + '<p class="store">' + escapeHtml(d.store) + ' · ' + escapeHtml(d.category) + '</p>'
    + '<p class="prices"><span class="sale">' + money(d.sale) + '</span>'
    + '<span class="usual">' + money(d.usual) + '</span>'
    + '<span class="off">-' + discountOf(d) + '%</span></p>'
    + '<p class="signal-note">' + escapeHtml(d.signalNote) + '</p>'
    + '<p class="meta">Checked ' + CHECKED_AT + ' · ' + escapeHtml(d.source) + '</p>'
    + '</article>';
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderList() {
  const list = filteredDeals();
  const best = DEALS.slice().sort((a, b) => discountOf(b) - discountOf(a))[0];
  app.innerHTML = '<div class="toolbar">'
    + '<input type="search" id="q" placeholder="Search deals, stores, categories…" value="' + escapeHtml(state.q) + '">'
    + '<select id="cat">' + CATEGORIES.map((c) => '<option' + (c === state.category ? ' selected' : '') + '>' + c + '</option>').join('') + '</select>'
    + '<select id="store">' + STORES.map((s) => '<option' + (s === state.store ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>'
    + '<select id="minoff">'
    + [[0, 'Any discount'], [20, '20% off or more'], [40, '40% off or more'], [50, '50% off or more']].map(([v, l]) => '<option value="' + v + '"' + (state.minOff === v ? ' selected' : '') + '>' + l + '</option>').join('')
    + '</select>'
    + '<select id="sort">'
    + [['biggest', 'Biggest % off'], ['saving', 'Biggest $ saving'], ['price-low', 'Price: low to high'], ['price-high', 'Price: high to low']].map(([v, l]) => '<option value="' + v + '"' + (state.sort === v ? ' selected' : '') + '>' + l + '</option>').join('')
    + '</select></div>'
    + '<p class="count">Showing <strong>' + list.length + '</strong> of ' + DEALS.length + ' verified deals · Deepest cut: '
    + escapeHtml(best.product) + ' at ' + escapeHtml(best.store) + ', -' + discountOf(best) + '%</p>'
    + (list.length ? '<div class="grid">' + list.map(cardHtml).join('') + '</div>'
      : '<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>');

  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; renderListKeepFocus(); });
  document.getElementById('cat').addEventListener('change', (e) => { state.category = e.target.value; renderList(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; renderList(); });
  document.getElementById('minoff').addEventListener('change', (e) => { state.minOff = Number(e.target.value); renderList(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; renderList(); });
}

// Re-render after typing without stealing the caret from the search box.
function renderListKeepFocus() {
  const pos = document.getElementById('q').selectionStart;
  renderList();
  const q = document.getElementById('q');
  q.focus();
  q.setSelectionRange(pos, pos);
}

document.getElementById('checked-badge').textContent = 'Prices checked ' + CHECKED_AT;
document.getElementById('method').textContent = CHECKED_NOTE + ' Deal signal: NEW LOW means the lowest advertised price in the roundups; STRONG PRICE means a large, well-evidenced cut; ROUTINE SALE means a modest cut on a new product.';
