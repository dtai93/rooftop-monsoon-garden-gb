// Track rain-only barrel storage and six-pour watering cans.
export const CAN_CAPACITY = 6;

export function addRainToBarrel(tools, litres) {
  tools.barrel = Math.min(100, tools.barrel + Math.max(0, litres));
  return tools.barrel;
}

export function refillFromBarrel(tools) {
  if (tools.water >= CAN_CAPACITY) return tools.message = 'CAN ALREADY FULL';
  const needed = CAN_CAPACITY - tools.water;
  if (tools.barrel < needed) return tools.message = 'RAIN BARREL NEEDS RAIN';
  tools.barrel -= needed;
  tools.water = CAN_CAPACITY;
  return tools.message = 'CAN REFILLED · 6 POURS';
}
