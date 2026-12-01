// Compare all six seed schedules with the current day and full-moon sale.
import { CROPS, CROP_ORDER } from '../garden/crop-catalog.js';

export function drawSeedCatalog(ctx, day) {
  const x = 1000, y = 201, width = 258;
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, width, 460, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 20px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('PLANT-NOW PLAN', x + 15, y + 30);
  ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif'; ctx.fillText('READY DAY  ·  MARKET WINDOWS', x + 15, y + 51);
  for (let index = 0; index < CROP_ORDER.length; index += 1) {
    const crop = CROPS[CROP_ORDER[index]], rowY = y + 65 + index * 57;
    const ready = day + crop.days;
    ctx.fillStyle = crop.produce; ctx.beginPath(); ctx.arc(x + 25, rowY + 13, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${crop.name.toUpperCase()} · ${crop.days}D`, x + 42, rowY + 18);
    ctx.fillStyle = '#d9e7d4';     ctx.fillRect(x + 15, rowY + 25, 222, 10);
    ctx.fillStyle = '#5c9455'; ctx.fillRect(x + 15, rowY + 25, Math.min(222, crop.days * 12), 10);
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`PLANT NOW → READY D${ready}`, x + 15, rowY + 50);
  }
  ctx.fillStyle = '#805725'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('GOLD CHRYSANTHEMUM · ONLY D28 x4', x + 15, y + 445);
}
