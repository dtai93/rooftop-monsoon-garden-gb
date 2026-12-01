// Render live seed packets, harvest counts, watering charges and the selected tool.
import { CROPS, CROP_ORDER } from '../garden/crop-catalog.js';

const shortNames = ['SPINACH', 'BASIL', 'CHILI', 'TOMATO', 'LUFFA', 'GOLD'];
function plate(ctx, x, y, w, h) {
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 13); ctx.fill(); ctx.stroke();
}

export function drawInventory(ctx, state) {
  const x = 495, y = 678, cell = 100;
  plate(ctx, x, y, 730, 104);
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEEDS', x + 14, y + 21);
  ctx.fillText('HARVEST', x + 14, y + 71);
  for (let index = 0; index < CROP_ORDER.length; index += 1) {
    const cx = x + 112 + index * cell;
    const selected = state.tool === 'trowel' && state.seed === index;
    if (selected) {
      ctx.fillStyle = '#dcebcf'; ctx.beginPath(); ctx.roundRect(cx - 5, y + 4, 95, 38, 7); ctx.fill();
    }
    ctx.fillStyle = CROPS[CROP_ORDER[index]].produce;
    ctx.beginPath(); ctx.arc(cx + 6, y + 21, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 14px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(shortNames[index], cx + 17, y + 25);
    ctx.font = '700 20px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(String(state.seeds[index]), cx + 72, y + 25);
    ctx.font = '700 18px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(String(state.harvests[CROP_ORDER[index]]), cx + 17, y + 76);
  }
  ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`WATER ${state.water}/6 · COMPOST ${state.compost.ready} READY · ${state.coins.toLocaleString('en-US')} ₫`, x + 278, y + 96);
}
