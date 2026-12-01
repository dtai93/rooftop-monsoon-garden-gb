// Create the garden's persistent container state and resolve pointer selection.
import { ROOFTOP_BEDS } from './rooftop-layout.js';
import { CROPS } from './crop-catalog.js';

export function createBeds() {
  return ROOFTOP_BEDS.map((layout, index) => {
    const crop = ['rau-muong', 'hung-que', 'ot', 'ca-chua', 'muop', 'cuc-vang'][index % 6];
    const growthStage = (index * 2 + 1) % 5;
    return {
      ...layout,
      id: index,
      moisture: [46, 61, 52, 33, 72, 48, 67, 55, 39][index],
      fertility: 3 + (index % 3),
      growthStage,
      growthDays: CROPS[crop].days * growthStage / 4,
      remainingRegrows: CROPS[crop].regrows,
      crop,
    };
  });
}

export function selectBedAt(beds, point) {
  return beds.find(bed => point.x >= bed.x && point.x <= bed.x + 215 &&
    point.y >= bed.y && point.y <= bed.y + 100) ?? null;
}
