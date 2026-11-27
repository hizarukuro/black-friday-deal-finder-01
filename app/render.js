// render.js — turns deals into cards, and builds the stats strip and the
// "How we grade deals" section from the same data, so what the page claims
// always matches what the ledger holds.

import { DEALS, CHECKED_WHEN } from './deals-data.js';
import { VERDICTS, discountPct, savingAmount, money } from './verdicts.js';

function esc(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const verdict = VERDICTS[deal.verdict];
  return `
  <article class="deal-card">
    <div class="card-top">
      <span class="cat-kicker">${esc(deal.category)}</span>
      <span class="store-chip">${esc(deal.store)}</span>
    </div>
    <h3 class="deal-name">${esc(deal.name)}</h3>
    <div class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct-badge">−${pct}%</span>
    </div>
    <p class="saving">You save ${money(savingAmount(deal))} at ${esc(deal.store)}</p>
    <p class="verdict-line">
      <span class="verdict-chip verdict-${deal.verdict}">${verdict.label}</span>
    </p>
    <p class="basis">${esc(deal.basis)}</p>
    <p class="meta">Checked ${CHECKED_WHEN} · Source: ${esc(deal.source)}</p>
    <a class="view-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
  </article>`;
}

export function renderGrid(gridEl, deals) {
  if (deals.length === 0) {
    gridEl.innerHTML = '<p class="empty">No deals match those filters. Loosen the discount floor or clear the search to see the full ledger.</p>';
    return;
  }
  gridEl.innerHTML = deals.map(dealCard).join('');
}

export function renderCount(countEl, shown, total) {
  countEl.textContent = shown === total
    ? `Showing all ${total} deals`
    : `Showing ${shown} of ${total} deals`;
}

export function renderStats(statsEl) {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const categories = new Set(DEALS.map((d) => d.category)).size;
  const newLows = DEALS.filter((d) => d.verdict === 'new-low').length;
  const biggest = Math.max(...DEALS.map(discountPct));
  statsEl.innerHTML = [
    `<strong>${DEALS.length}</strong> deals checked`,
    `<strong>${stores}</strong> stores`,
    `<strong>${categories}</strong> categories`,
    `<strong>${newLows}</strong> new lows`,
    `biggest cut <strong>${biggest}%</strong>`,
  ].join('<span class="dot">·</span>');
}

const GRADE_EXAMPLES = {
  'new-low': (d) => `${d.name} — ${money(d.price)} at ${d.store}`,
  strong: (d) => `${d.name} — ${money(d.price)} at ${d.store}, ${discountPct(d)}% off`,
  routine: (d) => `${d.name} — ${money(d.price)} at ${d.store}, ${discountPct(d)}% off`,
  inflated: (d) => `${d.name} — ${money(d.price)} at ${d.store}, only ${discountPct(d)}% off`,
};

export function renderGrading(gradingEl) {
  const cards = Object.entries(VERDICTS).map(([key, verdict]) => {
    const example = DEALS.find((d) => d.verdict === key);
    return `
    <div class="grade-card">
      <span class="verdict-chip verdict-${key}">${verdict.label}</span>
      <p class="grade-rule">${esc(verdict.rule)}</p>
      <p class="grade-example">In this ledger: ${esc(GRADE_EXAMPLES[key](example))}</p>
    </div>`;
  }).join('');
  gradingEl.innerHTML = `
    <h2>How we grade deals</h2>
    <p class="grade-intro">Every deal carries an honest tag, graded on the evidence named on its
    card — a tracked low, or the discount depth where that is all the evidence there is.
    A big percentage off a padded "usual" price earns no trust here.</p>
    <div class="grade-grid">${cards}</div>`;
}
