// Link adjacent basil beds to chili and tomato crops for faster development.
const partners = new Set(['ot', 'ca-chua']);

export function companionPairs(beds) {
  const pairs = [];
  for (const basil of beds) {
    if (basil.crop !== 'hung-que') continue;
    for (const offset of [1, 3]) {
      const neighbor = beds.find(bed => bed.id === basil.id + offset);
      if (!neighbor || (offset === 1 && basil.id % 3 === 2)) continue;
      if (partners.has(neighbor.crop)) pairs.push([basil, neighbor]);
    }
  }
  return pairs;
}

export function companionGrowthBonus(bed, beds) {
  return companionPairs(beds).some(([, cropBed]) => cropBed.id === bed.id) ? 1 : 0;
}
