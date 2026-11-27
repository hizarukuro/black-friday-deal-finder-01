// main.js — wires the controls to the ledger: search box, category / store /
// discount filters and the sort order all re-render the grid live.

import { DEALS, CATEGORIES, STORES } from './deals-data.js';
import { FILTER_DEFAULTS, applyFilters } from './filters.js';
import { renderGrid, renderCount, renderStats, renderGrading } from './render.js';

const gridEl = document.getElementById('grid');
const countEl = document.getElementById('count');
const queryEl = document.getElementById('q');
const categoryEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const minDiscountEl = document.getElementById('mindisc');
const sortEl = document.getElementById('sort');

function fillSelect(selectEl, values, allLabel) {
  const options = [`<option value="all">${allLabel}</option>`];
  for (const value of values) options.push(`<option value="${value}">${value}</option>`);
  selectEl.innerHTML = options.join('');
}

fillSelect(categoryEl, CATEGORIES, 'All categories');
fillSelect(storeEl, STORES, 'All stores');

function currentFilters() {
  return {
    query: queryEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: Number(minDiscountEl.value),
    sort: sortEl.value,
  };
}

function update() {
  const shown = applyFilters(DEALS, { ...FILTER_DEFAULTS, ...currentFilters() });
  renderGrid(gridEl, shown);
  renderCount(countEl, shown.length, DEALS.length);
}

for (const el of [queryEl, categoryEl, storeEl, minDiscountEl, sortEl]) {
  el.addEventListener('input', update);
  el.addEventListener('change', update);
}

renderStats(document.getElementById('stats'));
renderGrading(document.getElementById('grading'));
update();
