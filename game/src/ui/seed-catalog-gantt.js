// Compare all six seed schedules with the current day and full-moon sale.
import { CROPS, CROP_ORDER } from '../garden/crop-catalog.js';
import { marketWindowForCrop } from '../garden/market-days.js';

export function drawSeedCatalog(ctx, day, selectedSeed = -1) {
  const x = 1000, y = 201, width = 258;
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, width, 460, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 20px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('PLANT-NOW PLAN', x + 15, y + 30);
  ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif'; ctx.fillText('READY DAY  ·  MARKET WINDOWS', x + 15, y + 51);
  for (let index = 0; index < CROP_ORDER.length; index += 1) {
    const crop = CROPS[CROP_ORDER[index]], rowY = y + 65 + index * 57;
    const ready = day + crop.days;
    const x0 = x + 15, trackWidth = 222;
    ctx.fillStyle = crop.produce; ctx.beginPath(); ctx.arc(x + 25, rowY + 13, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${crop.name.toUpperCase()} · ${crop.days}D`, x + 42, rowY + 18);
    if (selectedSeed === index) {
      ctx.strokeStyle = '#e2a83c'; ctx.lineWidth = 3; ctx.strokeRect(x + 5, rowY - 5, 245, 55);
    }
    ctx.fillStyle = '#d9e7d4'; ctx.fillRect(x0, rowY + 25, trackWidth, 10);
    for (const marketDay of [7, 14, 21, 28]) {
      const markerX = x0 + marketDay / 28 * trackWidth;
      ctx.fillStyle = marketDay === 28 ? '#d9a83b' : '#9a7954';
      ctx.fillRect(markerX, rowY + 23, 2, 14);
    }
    const startX = x0 + Math.min(day, 28) / 28 * trackWidth;
    const endX = x0 + Math.min(ready, 28) / 28 * trackWidth;
    ctx.fillStyle = '#5c9455'; ctx.fillRect(startX, rowY + 25, Math.max(4, endX - startX), 10);
    ctx.fillStyle = '#3b2a1f'; ctx.beginPath(); ctx.arc(endX, rowY + 30, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    const market = marketWindowForCrop(CROP_ORDER[index], ready);
    const sale = index === 5 ? 'ONLY D28 x4' : market ? `MKT D${market.day} x${market.multiplier}` : 'BASE PRICE';
    ctx.fillText(`PLANT NOW → READY D${ready} · ${sale}`, x + 15, rowY + 50);
  }
  ctx.fillStyle = '#805725'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('GOLD CHRYSANTHEMUM · ONLY D28 x4', x + 15, y + 445);
}
