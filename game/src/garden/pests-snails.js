// Spawn and collect snails with repeatable day-based outcomes.
export function spawnSnails(beds, day, weather) {
  if (weather !== 'downpour') return 0;
  let spawned = 0;
  for (const bed of beds) {
    if (bed.ashRing || !bed.crop || bed.dead) continue;
    if ((day * 17 + bed.id * 11) % 5 < 2) {
      bed.snails = (bed.snails ?? 0) + 1;
      spawned += 1;
    }
  }
  return spawned;
}

export function pickSnail(bed) {
  if (!bed || (bed.snails ?? 0) < 1) return false;
  bed.snails -= 1;
  return true;
}

export function addAshRing(bed) {
  if (!bed || bed.ashRing) return false;
  bed.ashRing = true;
  return true;
}
