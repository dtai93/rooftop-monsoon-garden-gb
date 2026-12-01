// Move Co Lan smoothly toward the walkway beside the bed the player is tending.
export function createGardener() {
  return { x: 1110, y: 705, targetX: 1110, targetY: 705, walking: false };
}

export function walkToBed(gardener, bed) {
  if (!bed) return;
  gardener.targetX = bed.x + 215;
  gardener.targetY = Math.min(650, bed.y + 120);
  gardener.walking = true;
}

export function updateGardener(gardener, seconds) {
  const speed = Math.min(1, seconds * 5);
  gardener.x += (gardener.targetX - gardener.x) * speed;
  gardener.y += (gardener.targetY - gardener.y) * speed;
  gardener.walking = Math.abs(gardener.targetX - gardener.x) + Math.abs(gardener.targetY - gardener.y) > 2;
}
