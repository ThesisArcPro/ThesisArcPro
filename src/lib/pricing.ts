// src/lib/pricing.ts
// Single source of truth for order prices.
// Change rates here. The order form and service pages both read from this file.

export const pricingConfig = {
  // Per-page rate by service (USD). PLACEHOLDER: replace with exact prices.
  services: {
    'Writing': 7,
    'Rewriting': 6,
    'Editing': 5,
    'Proofreading': 5,
    'Problem solving': 8,
    'Calculations': 8,
    'Review my work': 4,
  } as Record<string, number>,

  // Extra per page by academic level (USD)
  levels: {
    'High school': 0,
    'College': 1,
    "Bachelor's": 1,
    "Master's": 2,
    'Doctorate': 3,
  } as Record<string, number>,

  // Rush surcharge: applies when the deadline is less than maxHours away
  urgency: [
    { maxHours: 6, add: 0.5 },
    { maxHours: 12, add: 0.3 },
    { maxHours: 24, add: 0.2 },
    { maxHours: 48, add: 0.1 },
  ],

  // First-order discount. Keep this off until the site can check
  // whether a client has ordered before.
  firstOrderDiscount: 0.15,
  applyFirstOrderDiscount: false,

  minPages: 1,
  maxPages: 500,
};

export function hoursUntil(deadline: string | Date): number {
  return (new Date(deadline).getTime() - Date.now()) / 3600000;
}

export function urgencyAdd(hours: number): number {
  for (const tier of pricingConfig.urgency) {
    if (hours < tier.maxHours) return tier.add;
  }
  return 0;
}

export function calcPrice(input: {
  service: string;
  level: string;
  pages: number;
  hours: number;
  firstOrder?: boolean;
}) {
  const serviceRate = pricingConfig.services[input.service];
  if (serviceRate === undefined) {
    return { perPage: 0, urgency: 0, discount: 0, total: 0 };
  }
  const perPage = serviceRate + (pricingConfig.levels[input.level] ?? 0);
  const urgency = urgencyAdd(input.hours);
  const discount =
    input.firstOrder && pricingConfig.applyFirstOrderDiscount
      ? pricingConfig.firstOrderDiscount
      : 0;
  const raw = perPage * input.pages * (1 + urgency) * (1 - discount);
  return {
    perPage,
    urgency,
    discount,
    total: Math.round(raw * 100) / 100,
  };
}