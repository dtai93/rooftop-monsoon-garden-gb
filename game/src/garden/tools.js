// Manage selected gardening tool, seed packets, harvests and finite watering-can charges.
import { CROPS, CROP_ORDER } from './crop-catalog.js';

export function createToolState() {
  return {
    tool: 'can', seed: 0, water: 6, barrel: 38,
    seeds: [4, 3, 2, 2, 2, 2],
    harvests: { 'rau-muong': 0, 'hung-que': 2, ot: 4, 'ca-chua': 1, muop: 0, 'cuc-vang': 0 },
    mulch: 3, message: 'CAN READY · 6 POURS',
  };
}

export function chooseTool(state, key) {
  state.tool = ({ q: 'trowel', w: 'can', e: 'basket', r: 'mulch' })[key] ?? state.tool;
}

export function useTool(state, bed) {
  if (!bed) return state.message;
  if (state.tool === 'can') {
    if (state.water <= 0) return state.message = 'CAN EMPTY · REFILL AT BARREL';
    bed.moisture = Math.min(100, bed.moisture + 22);
    state.water -= 1;
    return state.message = `WATERED BED ${bed.id + 1} · ${bed.moisture}%`;
  }
  if (state.tool === 'basket' && bed.crop && bed.growthStage === 4) {
    state.harvests[bed.crop] += 4;
    bed.fertility = Math.max(1, bed.fertility - 1);
    bed.growthStage = 1;
    bed.growthDays = 0;
    return state.message = `+4 ${CROPS[bed.crop].name.toUpperCase()} · INTO CRATE`;
  }
  if (state.tool === 'trowel' && (bed.crop === null || bed.dead)) {
    const crop = CROP_ORDER[state.seed];
    if (state.seeds[state.seed] <= 0) return state.message = 'PACKET EMPTY';
    bed.crop = crop;
    bed.dead = false;
    bed.growthDays = 0;
    bed.growthStage = 0;
    state.seeds[state.seed] -= 1;
    return state.message = `PLANTED ${CROPS[crop].name.toUpperCase()}`;
  }
  if (state.tool === 'mulch' && state.mulch > 0) {
    bed.mulched = true;
    state.mulch -= 1;
    return state.message = `RICE STRAW · BED ${bed.id + 1}`;
  }
  return state.message = `${state.tool.toUpperCase()} · BED ${bed.id + 1}`;
}

export function refillCan(state) {
  if (state.barrel < 6) return state.message = 'RAIN BARREL NEEDS RAIN';
  state.barrel -= 6;
  state.water = 6;
  return state.message = 'CAN REFILLED · 6 POURS';
}
