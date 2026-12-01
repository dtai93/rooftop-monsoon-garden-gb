// Keep a named neighbor request and its progress visible above the garden.
export function drawOrderCard(ctx, compact = false) {
  const x = 1000, y = 99, w = 247, h = 90;
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 13); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(compact ? 'CO BA · BASIL ORDER' : 'CO BA · 6 BASIL BY D20', x + 14, y + 28);
  ctx.fillStyle = '#47784b'; ctx.font = '700 19px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('ORDER  4 / 6', x + 14, y + 59);
  ctx.fillStyle = '#d9e7d4'; ctx.fillRect(x + 14, y + 69, 216, 8);
  ctx.fillStyle = '#6b9b58'; ctx.fillRect(x + 14, y + 69, 144, 8);
}
