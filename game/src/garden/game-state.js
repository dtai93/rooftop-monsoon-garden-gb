// Hold persistent menu, seed and season progression for the rooftop game.
export function createGameState(seed = 7) {
  return { seed, season: 1, started: false, bestDay: 1, snapshot: null };
}

export function acceptSavedGame(value) {
  if (!value || typeof value !== 'object' ||
      !Number.isInteger(value.seed) || !Number.isInteger(value.season) ||
      typeof value.started !== 'boolean' || !Number.isInteger(value.bestDay)) {
    throw new Error('Saved Rooftop Monsoon season has an invalid format.');
  }
  const snapshot = value.snapshot ?? null;
  if (snapshot !== null && (typeof snapshot !== 'object' ||
      !Number.isInteger(snapshot.day) || snapshot.day < 1 || snapshot.day > 28 ||
      !Number.isInteger(snapshot.hour) || !Array.isArray(snapshot.beds) || snapshot.beds.length !== 9 ||
      snapshot.beds.some(bed => !bed || typeof bed !== 'object') ||
      !snapshot.tools || !Array.isArray(snapshot.tools.seeds) || snapshot.tools.seeds.length !== 6 ||
      !snapshot.tools.seeds.every(Number.isInteger) ||
      !snapshot.orders || !Array.isArray(snapshot.orders.orders) || snapshot.orders.orders.length !== 7 ||
      !snapshot.orders.orders.every(order => order && typeof order.item === 'string' && Number.isInteger(order.due)) ||
      !snapshot.gardener || typeof snapshot.gardener.x !== 'number' || typeof snapshot.gardener.y !== 'number' ||
      (snapshot.selectedBed !== undefined &&
        (!Number.isInteger(snapshot.selectedBed) || snapshot.selectedBed < 0 || snapshot.selectedBed > 8)) ||
      typeof snapshot.seasonEnded !== 'boolean')) {
    throw new Error('Saved Rooftop Monsoon garden snapshot has an invalid format.');
  }
  return { seed: value.seed, season: value.season, started: value.started, bestDay: value.bestDay, snapshot };
}
