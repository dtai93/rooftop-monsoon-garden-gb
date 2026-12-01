// Present crop sales, order outcomes and the weather record for the finished season.
import { CROPS, CROP_ORDER } from '../garden/crop-catalog.js';

const PRICES = [6000, 8000, 12000, 10000, 20000, 20000];
const COLORS = ['#62a950', '#9970a2', '#d94a36', '#e87540', '#7b9b45', '#e0b743'];

export function calculateSeasonSales(harvests) {
  return CROP_ORDER.reduce((total, id, index) => {
    const multiplier = id === 'muop' ? 3 : id === 'cuc-vang' ? 4 : 1;
    return total + (harvests[id] ?? 0) * PRICES[index] * multiplier;
  }, 0);
}

export function drawSeasonLedger(ctx, beds, { harvests = {}, orders, weatherPlan = [] } = {}) {
  const x = 995, y = 196, w = 263, h = 467;
  const sold = CROP_ORDER.map((id, index) => {
    const multiplier = id === 'muop' ? 3 : id === 'cuc-vang' ? 4 : 1;
    return { id, value: (harvests[id] ?? 0) * PRICES[index] * multiplier, multiplier };
  });
  const maximum = Math.max(1, ...sold.map(item => item.value));
  const total = sold.reduce((sum, item) => sum + item.value, 0);
  const filled = orders?.filled ?? 0;
  const lost = beds.filter(bed => bed.dead).length;
  const best = beds.reduce((top, bed) => bed.fertility > top.fertility ? bed : top, beds[0]);
  const grade = total >= 180000 ? 'GOLD BOWL' : total >= 80000 ? 'SILVER BOWL' : 'BRONZE BOWL';
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 19px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEASON LEDGER', x + 15, y + 30);
  ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`COINS BY CROP · ${total.toLocaleString('en-US')} DONG`, x + 15, y + 52);
  sold.forEach((item, index) => {
    const yy = y + 64 + index * 29;
    const name = CROPS[item.id].name.toUpperCase();
    ctx.fillStyle = '#e9e1ce'; ctx.fillRect(x + 15, yy, 229, 20);
    ctx.fillStyle = COLORS[index]; ctx.fillRect(x + 15, yy, 229 * item.value / maximum, 20);
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 11px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${name}${item.multiplier > 1 ? ` x${item.multiplier}` : ''} · ${Math.round(item.value / 1000)}K`, x + 19, yy + 14);
  });
  const factsY = y + 249;
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`ORDERS FILLED  ${filled} / ${orders?.orders.length ?? 7}`, x + 15, factsY);
  ctx.fillText(`PLANTS LOST  ${lost}`, x + 15, factsY + 21);
  ctx.fillText(`BEST BED  ${best.id + 1} · ${best.kind.toUpperCase()}`, x + 15, factsY + 42);
  const symbols = { sun: 'S', cloud: 'C', downpour: 'R', heat: 'H' };
  ctx.font = '700 9px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('28 DAY WEATHER', x + 15, factsY + 62);
  weatherPlan.forEach((weather, index) => {
    ctx.fillStyle = weather === 'downpour' ? '#4e9db0' : weather === 'heat' ? '#d38a46' : '#76936b';
    ctx.beginPath(); ctx.roundRect(x + 15 + index * 8, factsY + 68, 7, 17, 2); ctx.fill();
    ctx.fillStyle = '#fff4d8'; ctx.fillText(symbols[weather] ?? 'C', x + 16 + index * 8, factsY + 80);
  });
  ctx.fillStyle = '#d7aa41'; ctx.beginPath(); ctx.roundRect(x + 15, y + 364, 229, 39, 9); ctx.fill();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 22px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(grade, x + 45, y + 391);
  ctx.fillStyle = '#47784b'; ctx.beginPath(); ctx.roundRect(x + 15, y + 414, 229, 37, 8); ctx.fill();
  ctx.fillStyle = '#fff4d8'; ctx.font = '700 14px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('NEW SEASON · SEED 8', x + 38, y + 438);
}
