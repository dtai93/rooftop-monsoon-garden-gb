// Keep fertility between one and five stars as crops consume bed nutrients.
export function spendFertility(bed, stars = 1) {
  bed.fertility = Math.max(1, bed.fertility - stars);
  return bed.fertility;
}

export function restoreFertility(bed, stars = 2) {
  bed.fertility = Math.min(5, bed.fertility + stars);
  return bed.fertility;
}
