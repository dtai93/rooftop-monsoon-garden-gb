// Draw a compact watering-can cursor with the remaining pour count.
export function drawCanCursor(ctx, pointer, water, width, height) {
  if (!pointer.active) return;
  const x = Math.min(width - 76, pointer.x + 14);
  const y = Math.min(height - 33, pointer.y + 14);
  ctx.fillStyle = '#fff4d8';
  ctx.strokeStyle = '#3b2a1f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, 62, 25, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#579252';
  ctx.beginPath(); ctx.roundRect(x + 5, y + 6, 24, 13, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 28, y + 8); ctx.lineTo(x + 36, y + 4); ctx.lineTo(x + 39, y + 7); ctx.lineTo(x + 30, y + 12); ctx.fill();
  ctx.fillStyle = '#3b2a1f';
  ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${water}/6`, x + 42, y + 18);
}
