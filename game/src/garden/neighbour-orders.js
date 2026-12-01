// Track timed Saigon neighbour orders and grant their seed-and-coin rewards.
export function createNeighbourOrders(initialHarvests = {}) {
  return {
    filled: 0,
    coins: 0,
    orders: [
      { name: 'CO BA', item: 'hung-que', label: 'BASIL', required: 6, due: 20, progress: 0, reward: 24000, seed: 1 },
      { name: 'CHU TU', item: 'ot', label: 'CHILI', required: 4, due: 12, progress: 0, reward: 18000, seed: 2 },
      { name: 'BE NA', item: 'muop', label: 'LUFFA', required: 1, due: 21, progress: 0, reward: 12000, seed: 4 },
      { name: 'CO BA', item: 'hung-que', label: 'BASIL', required: 4, due: 14, progress: 0, reward: 16000, seed: 1 },
      { name: 'CHU TU', item: 'ot', label: 'CHILI', required: 3, due: 17, progress: 0, reward: 14000, seed: 2 },
      { name: 'BE NA', item: 'muop', label: 'LUFFA', required: 1, due: 24, progress: 0, reward: 12000, seed: 4 },
      { name: 'CO BA', item: 'hung-que', label: 'BASIL', required: 5, due: 27, progress: 0, reward: 20000, seed: 1 },
    ],
    seen: { ...initialHarvests },
  };
}

export function updateNeighbourOrders(state, harvests, day, seeds, wallet) {
  const gainedByCrop = {};
  for (const order of state.orders) {
    if (gainedByCrop[order.item] !== undefined) continue;
    const total = harvests[order.item] ?? 0;
    gainedByCrop[order.item] = Math.max(0, total - (state.seen[order.item] ?? 0));
    state.seen[order.item] = total;
  }
  for (const order of state.orders) {
    if (!order.complete && !order.expired && day > order.due) order.expired = true;
  }
  for (const [crop, cropYield] of Object.entries(gainedByCrop)) {
    let remaining = cropYield;
    const active = state.orders
      .filter(order => order.item === crop && !order.complete && !order.expired && day <= order.due)
      .sort((left, right) => left.due - right.due);
    for (const order of active) {
      const delivered = Math.min(remaining, order.required - order.progress);
      order.progress += delivered;
      remaining -= delivered;
      if (order.progress === order.required) {
        order.complete = true;
        state.filled += 1;
        state.coins += order.reward;
        if (wallet) wallet.coins += order.reward;
        seeds[order.seed] += 1;
      }
      if (remaining === 0) break;
    }
  }
}
