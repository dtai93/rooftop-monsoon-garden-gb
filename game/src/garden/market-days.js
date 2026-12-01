// Define weekly Saigon rooftop market demands and the season's full-moon sale.
export const MARKET_DAYS = {
  7: { wanted: ['rau-muong', 'hung-que'], multiplier: 2 },
  14: { wanted: ['ot', 'ca-chua'], multiplier: 2 },
  21: { wanted: ['muop', 'hung-que'], multiplier: 2 },
  28: { wanted: ['muop', 'cuc-vang'], multipliers: { muop: 3, 'cuc-vang': 4 } },
};

export function marketForDay(day) {
  return MARKET_DAYS[day] ?? null;
}

export function nextMarketDay(day) {
  return Object.keys(MARKET_DAYS).map(Number).find(date => date >= day) ?? null;
}

export function marketWindowForCrop(crop, day) {
  for (const date of Object.keys(MARKET_DAYS).map(Number)) {
    const market = MARKET_DAYS[date];
    if (date < day || !market.wanted.includes(crop)) continue;
    const multiplier = market.multipliers ? market.multipliers[crop] : market.multiplier;
    return { day: date, multiplier };
  }
  return null;
}
