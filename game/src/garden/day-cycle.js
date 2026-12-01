// Own the season day and a 60 Hz clock; each day maps three real minutes to twelve garden hours.
import { growCrops, settleSoil } from './crop-growth.js';

export function createDayCycle(day = 1) {
  return { day, hour: 6, minute: 0, ended: false, ready: [] };
}

export function advanceClock(cycle, seconds) {
  if (cycle.ended) return false;
  const total = cycle.hour * 60 + cycle.minute + seconds * 4;
  cycle.hour = Math.floor(total / 60);
  cycle.minute = Math.floor(total % 60);
  return cycle.hour >= 18;
}

export function finishDay(cycle, beds, weather = 'sun') {
  if (cycle.ended || cycle.day >= 28) return false;
  cycle.ended = true;
  settleSoil(beds, weather);
  cycle.ready = growCrops(beds);
  cycle.day += 1;
  cycle.hour = 6;
  cycle.minute = 0;
  cycle.ended = false;
  return true;
}
