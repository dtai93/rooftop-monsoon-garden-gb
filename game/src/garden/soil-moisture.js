// Settle container moisture overnight and report the rain and water lost.
const EVAPORATION = { foam: 32, clay: 18, timber: 25 };
const RAINFALL = { sun: 0, cloud: 0, heat: 0, downpour: 45 };

export function settleMoisture(beds, weather = 'sun') {
  let lost = 0;
  for (const bed of beds) {
    let evaporation = weather === 'heat' ? (bed.shadeNet ? 20 : 40) : (EVAPORATION[bed.kind] ?? 25);
    if (bed.mulched) evaporation = Math.ceil(evaporation / 2);
    const rain = RAINFALL[weather] ?? 0;
    const before = bed.moisture;
    bed.moisture = Math.max(0, Math.min(100, before - evaporation + rain));
    lost += Math.max(0, before - bed.moisture);
  }
  return { lost, rain: RAINFALL[weather] ?? 0 };
}

export function moistureStatus(bed) {
  if (bed.moisture < 15) return 'wilting';
  if (bed.moisture > 90) return 'waterlogged';
  return 'healthy';
}
