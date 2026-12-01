// Draw a warm paper plate with a quiet bamboo-green inset trim.
export function drawPaperCard(ctx, x, y, width, height, radius = 12) {
  ctx.fillStyle = '#fff4d8';
  ctx.strokeStyle = '#3b2a1f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, width, height, radius); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#86a66a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + radius, y + 5);
  ctx.lineTo(x + width - radius, y + 5);
  ctx.moveTo(x + 5, y + radius);
  ctx.lineTo(x + 5, y + height - radius);
  ctx.stroke();
}
