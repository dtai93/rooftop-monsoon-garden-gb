// Turn harvest leftovers into compost after three overnight turns.
export function createCompostBucket() {
  return { batches: [], ready: 0 };
}

export function addCompostScraps(bucket, amount = 1) {
  for (let index = 0; index < amount; index += 1) bucket.batches.push(3);
}

export function matureCompost(bucket) {
  bucket.batches = bucket.batches.flatMap(days => {
    if (days <= 1) {
      bucket.ready += 1;
      return [];
    }
    return [days - 1];
  });
  return bucket.ready;
}

export function applyCompost(bucket, bed) {
  if (bucket.ready <= 0) return false;
  bucket.ready -= 1;
  bed.fertility = Math.min(5, bed.fertility + 2);
  return true;
}
