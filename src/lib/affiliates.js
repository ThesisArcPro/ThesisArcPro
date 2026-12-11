// Affiliate program rules. Change numbers here, not in other files.

export const RATES = {
  first: 0.6,   // 60% of the first order
  repeat: 0.2,  // 20% of each later order
};

export const HOLD_DAYS = 14;        // refund window before a commission is approved
export const MIN_PAYOUT = 100;      // minimum approved balance to pay out
export const PAYOUT_DAYS = [15, 30]; // payout runs on these days of the month
export const COOKIE_NAME = 'tap_ref';
export const COOKIE_DAYS = 30;

// Returns 'first' or 'repeat' for an order, given how many paid orders the client already has.
export function orderType(previousPaidOrders) {
  return previousPaidOrders === 0 ? 'first' : 'repeat';
}

// Returns the commission amount for an order.
export function commissionFor(orderAmount, type) {
  const rate = RATES[type];
  if (rate === undefined) throw new Error(`Unknown order type: ${type}`);
  return Math.round(orderAmount * rate * 100) / 100;
}

// Returns the date a pending commission becomes approved.
export function approvalDate(createdAt) {
  const d = new Date(createdAt);
  d.setDate(d.getDate() + HOLD_DAYS);
  return d;
}