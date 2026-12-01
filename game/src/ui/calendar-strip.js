// Show all 28 season days, highlight today, and mark weekly market stops and full moon.
import { drawPaperCard } from './paper-card.js';

export function drawCalendar(ctx, day, weatherDays = []) {
  const x = 308, y = 96, gap = 4, cellW = 76, cellH = 18;
  drawPaperCard(ctx, x, y, 584, 112, 13);
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEASON CALENDAR · 4 WEEKS', x + 12, y + 20);
  for (let index = 1; index <= 28; index += 1) {
    const column = (index - 1) % 7, row = Math.floor((index - 1) / 7);
    const tx = x + 12 + column * (cellW + gap), ty = y + 27 + row * (cellH + 3);
    const market = index === 7 || index === 14 || index === 21;
    ctx.fillStyle = index === day ? '#ef8c63' : index === 28 ? '#efcb67' : market ? '#e6d294' : '#e5eee0';
    ctx.beginPath(); ctx.roundRect(tx, ty, cellW, cellH, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3b2a1f';     const weather = weatherDays[index - 1] ?? 'cloud';
    const mark = ({ sun: 'S', cloud: 'C', downpour: 'R', heat: 'H' })[weather];
    if (index === 28) ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(index === 28 ? '28 MOON' : `${index}${market ? ' MKT' : ''}`, tx + 5, ty + 15);
    if (index === 28) ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = weather === 'downpour' ? '#368aa1' : weather === 'heat' ? '#cf593c' : '#718651';
    ctx.fillText(mark, tx + 62, ty + 15);
  }
}
