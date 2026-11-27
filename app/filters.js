// filters.js — search, filter and sort state for the deal grid.
// Pure functions over the deal list: main.js owns the controls, render.js
// owns the DOM, this file owns the rules.

import { discountPct, savingAmount } from './verdicts.js';

export const FILTER_DEFAULTS = {
  query: '',
  category: 'all',
  store: 'all',
  minDiscount: 0,
  sort: 'discount',
};

const SORTERS = {
  discount: (a, b) => discountPct(b) - discountPct(a) || savingAmount(b) - savingAmount(a),
  saving: (a, b) => savingAmount(b) - savingAmount(a),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
};

export function applyFilters(deals, filters) {
  const q = filters.query.trim().toLowerCase();
  const kept = deals.filter((deal) => {
    if (filters.category !== 'all' && deal.category !== filters.category) return false;
    if (filters.store !== 'all' && deal.store !== filters.store) return false;
    if (discountPct(deal) < filters.minDiscount) return false;
    if (q && !(`${deal.name} ${deal.store} ${deal.category}`.toLowerCase().includes(q))) return false;
    return true;
  });
  const sorter = SORTERS[filters.sort] || SORTERS.discount;
  return kept.sort(sorter);
}
