// Advance crop development overnight while honoring dry soil, saturation and crop schedules.
import { CROPS } from './crop-catalog.js';
import { settleMoisture } from './soil-moisture.js';
import { companionGrowthBonus } from './companion-planting.js';

export function growCrops(beds) {
  const ready = [];
  for (const bed of beds) {
    if (!bed.crop || bed.dead) continue;
    if (bed.moisture < 15) {
      bed.dryDays = (bed.dryDays ?? 0) + 1;
      if (bed.dryDays >= 2) bed.dead = true;
      continue;
    }
    bed.dryDays = 0;
    const crop = CROPS[bed.crop];
    bed.growthDays = (bed.growthDays ?? 0) + (bed.moisture > 90 ? 0.5 : 1 + companionGrowthBonus(bed, beds));
    bed.growthStage = Math.min(4, Math.floor(bed.growthDays * 4 / crop.days));
    if (bed.growthDays >= crop.days) ready.push(bed.id);
  }
  return ready;
}

export function settleSoil(beds, weather = 'sun') {
  return settleMoisture(beds, weather);
}
