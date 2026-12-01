// Advance crop development overnight while honoring dry soil, saturation and crop schedules.
import { CROPS } from './crop-catalog.js';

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
    bed.growthDays = (bed.growthDays ?? 0) + (bed.moisture > 90 ? 0.5 : 1);
    bed.growthStage = Math.min(4, Math.floor(bed.growthDays * 4 / crop.days));
    if (bed.growthDays >= crop.days) ready.push(bed.id);
  }
  return ready;
}

export function settleSoil(beds, weather = 'sun') {
  for (const bed of beds) {
    let evaporation = weather === 'heat' ? 40 : bed.kind === 'foam' ? 32 : bed.kind === 'clay' ? 18 : 25;
    if (bed.mulched) evaporation = Math.ceil(evaporation / 2);
    const rainfall = weather === 'downpour' ? 45 : weather === 'rain' ? 20 : 0;
    bed.moisture = Math.max(0, Math.min(100, bed.moisture - evaporation + rainfall));
  }
}
