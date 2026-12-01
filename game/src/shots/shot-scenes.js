// Stage repeatable screenshot scenes through the game's normal tool and input queues.
export function stageShot(name, { cycle, beds, input, step, gardener, toolState, neighbourOrders }) {
  const stages = name === 'plan' ? [1, 2, 1, 1, 2, 1, 2, 1, 2] :
    name === 'storm' ? [2, 3, 4, 4, 4, 3, 4, 2, 4] :
    [1, 2, 4, 3, 3, 2, 4, 1, 3];
  for (let index = 0; index < beds.length; index += 1) beds[index].growthStage = stages[index];
  if (name === 'plan') {
    cycle.day = 4;
    beds[0].crop = null;
    beds[0].growthStage = 0;
    input.queueKey('6');
    step();
    input.queuePointer(beds[0].x + 90, beds[0].y + 50);
    step();
    gardener.x = gardener.targetX = 180;
    gardener.y = gardener.targetY = 700;
    return { soil: true, plan: true };
  }
  if (name === 'storm') {
    cycle.day = 18;
    for (const bed of beds) bed.moisture = Math.min(100, bed.moisture + 34);
    beds[1].snails = 3;
    beds[2].shadeNet = true;
    toolState.tool = 'basket';
    input.queuePointer(beds[1].x + 90, beds[1].y + 50);
    step();
    toolState.tool = 'can';
    gardener.x = gardener.targetX = 1105;
    gardener.y = gardener.targetY = 455;
    return { storm: true };
  }
  if (name === 'market') {
    cycle.day = 28;
    for (const bed of beds) bed.growthStage = 4;
    beds[0].crop = 'cuc-vang';
    beds[2].crop = 'muop';
    toolState.harvests.muop = 3;
    toolState.harvests['cuc-vang'] = 4;
    neighbourOrders.filled = 5;
    gardener.x = gardener.targetX = 180;
    gardener.y = gardener.targetY = 700;
    return { market: true };
  }
  cycle.day = 17;
  neighbourOrders.orders[0].progress = 4;
  beds[8].growthStage = 4;
  beds[2].moisture = 34;
  input.queueKey('e');
  step();
  input.queuePointer(beds[8].x + 100, beds[8].y + 50);
  step();
  input.queueKey('w');
  step();
  input.queuePointer(beds[2].x + 100, beds[2].y + 50);
  step();
  gardener.x = gardener.targetX = 1105;
  gardener.y = gardener.targetY = 455;
  return { cover: true };
}
