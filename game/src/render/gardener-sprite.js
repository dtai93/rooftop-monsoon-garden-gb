// Draw Co Lan in her leaf hat and green apron, always carrying the watering can.
export function drawGardener(ctx, gardener) {
  const { x, y } = gardener;
  ctx.save();
  ctx.fillStyle = '#273b31'; ctx.beginPath(); ctx.ellipse(x, y - 131, 42, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#e2aa79'; ctx.beginPath(); ctx.arc(x, y - 155, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3f754c'; ctx.beginPath(); ctx.roundRect(x - 23, y - 138, 47, 83, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e4c49b'; ctx.fillRect(x - 18, y - 54, 15, 54); ctx.fillRect(x + 7, y - 54, 15, 54);
  ctx.fillStyle = '#75a54f'; ctx.beginPath(); ctx.roundRect(x - 91, y - 87, 47, 27, 8); ctx.fill(); ctx.stroke();
  ctx.fillRect(x - 99, y - 91, 17, 7);
  ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x - 43, y - 74, 14, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#fff4d8'; ctx.font = '700 20px "Trebuchet MS", sans-serif';
  ctx.fillText('CO LAN', x - 47, y + 29);
}
