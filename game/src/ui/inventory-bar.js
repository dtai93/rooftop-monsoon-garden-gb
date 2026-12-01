// Render live seed packets, harvest counts, watering charges and the selected tool.
import { CROPS, CROP_ORDER } from '../garden/crop-catalog.js';
import { drawPaperCard } from './paper-card.js';

const shortNames = ['SPINACH', 'BASIL', 'CHILI', 'TOMATO', 'LUFFA', 'GOLD'];

export function drawInventory(ctx, state) {
  const x = 495, y = 678, cell = 100;
  drawPaperCard(ctx, x, y, 730, 104, 13);
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEEDS', x + 14, y + 21);
  ctx.fillStyle = '#47784b'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`TOOL · ${state.tool.toUpperCase()}`, x + 14, y + 42);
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
    ctx.fillStyle = CROPS[CROP_ORDER[index]].produce;
    ctx.beginPath(); ctx.arc(cx + 6, y + 70, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2a1f';
    ctx.fillText(String(state.harvests[CROP_ORDER[index]]), cx + 17, y + 76);
  }
  ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`WATER ${state.water}/6 · COMPOST ${state.compost.ready} READY · ${state.coins.toLocaleString('en-US')} ₫`, x + 278, y + 96);
}
