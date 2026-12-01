// Show all 28 season days, highlight today, and mark weekly market stops and full moon.
export function drawCalendar(ctx, day) {
  const x = 308, y = 96, gap = 4, cellW = 76, cellH = 25;
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, 584, 112, 13); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEASON CALENDAR · 4 WEEKS', x + 12, y + 20);
  for (let index = 1; index <= 28; index += 1) {
    const column = (index - 1) % 7, row = Math.floor((index - 1) / 7);
    const tx = x + 12 + column * (cellW + gap), ty = y + 27 + row * (cellH + 3);
    const market = index === 7 || index === 14 || index === 21;
    ctx.fillStyle = index === day ? '#ef8c63' : index === 28 ? '#efcb67' : market ? '#e6d294' : '#e5eee0';
    ctx.beginPath(); ctx.roundRect(tx, ty, cellW, cellH, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3b2a1f'; ctx.fillText(index === 28 ? '28 MOON' : `${index}${market ? ' MKT' : ''}`, tx + 5, ty + 18);
  }
}
