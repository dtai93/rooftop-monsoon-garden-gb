// Manage selected gardening tool, seed packets, harvests and finite watering-can charges.
import { CROPS, CROP_ORDER } from './crop-catalog.js';
import { refillFromBarrel } from './rain-barrel.js';
import { createCompostBucket, addCompostScraps } from './compost-bucket.js';
import { spendFertility } from './soil-fertility.js';

export function createToolState() {
  return {
    tool: 'can', seed: 0, water: 6, barrel: 38, coins: 186000, dragCooldown: 0,
    seeds: [4, 3, 2, 2, 2, 2],
    harvests: { 'rau-muong': 0, 'hung-que': 2, ot: 4, 'ca-chua': 1, muop: 0, 'cuc-vang': 0 },
    mulch: 3, message: 'CAN READY · 6 POURS',
    compost: createCompostBucket(),
  };
}

export function chooseTool(state, key) {
  state.tool = ({ q: 'trowel', w: 'can', e: 'basket', r: 'mulch' })[key] ?? state.tool;
}

export function useTool(state, bed) {
  if (!bed) return state.message;
  if (state.tool === 'basket' && bed.snails > 0) {
    bed.snails -= 1;
    return state.message = '+1 SNAIL · PICKED';
  }
  if (state.tool === 'can') {
    if (state.water <= 0) return state.message = 'CAN EMPTY · REFILL AT BARREL';
    bed.lastMoisture = bed.moisture;
    bed.moisture = Math.min(100, bed.moisture + 36);
    state.water -= 1;
    return state.message = `WATERED BED ${bed.id + 1} · ${bed.moisture}%`;
  }
  if (state.tool === 'basket' && bed.crop && bed.growthStage === 4) {
    const crop = CROPS[bed.crop];
    state.harvests[bed.crop] += 4;
    spendFertility(bed);
    addCompostScraps(state.compost);
    if (bed.remainingRegrows > 0) {
      bed.remainingRegrows -= 1;
      bed.growthStage = 1;
    } else {
      bed.crop = null;
      bed.growthStage = 0;
    }
    bed.growthDays = 0;
    return state.message = `+4 ${crop.name.toUpperCase()} · INTO CRATE`;
  }
  if (state.tool === 'trowel' && (bed.crop === null || bed.dead)) {
    const crop = CROP_ORDER[state.seed];
    if (state.seeds[state.seed] <= 0) return state.message = 'PACKET EMPTY';
    bed.crop = crop;
    bed.dead = false;
    bed.growthDays = 0;
    bed.growthStage = 0;
    bed.dryDays = 0;
    bed.remainingRegrows = CROPS[crop].regrows;
    state.seeds[state.seed] -= 1;
    return state.message = `PLANTED ${CROPS[crop].name.toUpperCase()}`;
  }
  if (state.tool === 'mulch' && state.mulch > 0 && !bed.mulched) {
    bed.mulched = true;
    state.mulch -= 1;
    return state.message = `RICE STRAW · BED ${bed.id + 1}`;
  }
  return state.message = `${state.tool.toUpperCase()} · BED ${bed.id + 1}`;
}

export function refillCan(state) {
  return refillFromBarrel(state);
}

export function buyShadeNet(state, bed) {
  if (!bed || bed.shadeNet) return state.message = 'SHADE NET ALREADY FITTED';
  if (state.coins < 8000) return state.message = 'SHADE NET COSTS 8,000 DONG';
  state.coins -= 8000;
  bed.shadeNet = true;
  return state.message = `SHADE NET · BED ${bed.id + 1}`;
}
