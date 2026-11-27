// verdicts.js — the honest-tag system: what each grade means, plus the price
// arithmetic every card relies on (discounts are computed from the two
// prices, never typed by hand, so they always add up).

export const VERDICTS = {
  'new-low': {
    label: 'NEW LOW',
    rule: 'A deals source we read today reports this price at or below its tracked low — an all-time low, a best-seen price, or a fresh drop under a recent tracked deal.',
  },
  strong: {
    label: 'STRONG DEAL',
    rule: '40% or more off the store\'s usual price, with the usual price shown by the store or a named deals source.',
  },
  routine: {
    label: 'ROUTINE SALE',
    rule: '15–39% off. A real cut, but the kind that comes around often — buy it if you need it, not because it is rare.',
  },
  inflated: {
    label: 'INFLATED?',
    rule: 'The sale framing does not hold up: under 10% off the store\'s own regular price, dressed in a Sale badge.',
  },
};

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.price) / deal.usual) * 100);
}

export function savingAmount(deal) {
  return Math.round((deal.usual - deal.price) * 100) / 100;
}

export function money(amount) {
  return '$' + amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
