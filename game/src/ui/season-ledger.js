// Present the full-moon sale, crop earnings, season record and replay action.
export function drawSeasonLedger(ctx, beds) {
  const x = 995, y = 196, w = 263, h = 467;
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 20px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('SEASON LEDGER', x + 15, y + 30);
  ctx.font = '700 14px "Trebuchet MS", "Segoe UI", Arial, sans-serif'; ctx.fillText('COINS BY CROP · DONG', x + 15, y + 55);
  const crops = [['CHILI', 58, '#d94a36'], ['BASIL', 77, '#9970a2'], ['TOMATO', 103, '#e87540'], ['LUFFA x3', 154, '#7b9b45'], ['GOLD x4', 193, '#e0b743']];
  crops.forEach(([name, amount, color], index) => {
    const yy = y + 73 + index * 36;
    ctx.fillStyle = '#e9e1ce'; ctx.fillRect(x + 15, yy, 229, 18);
    ctx.fillStyle = color; ctx.fillRect(x + 15, yy, amount, 18);
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(name, x + 19, yy + 14);
  });
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 14px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('ORDERS FILLED  5 / 7', x + 15, y + 274);
  ctx.fillText('PLANTS LOST  2', x + 15, y + 298);
  ctx.fillText(`BEST BED  ${beds[4].id + 1} · CLAY`, x + 15, y + 322);
  ctx.fillText('28 DAYS · RAIN / SUN / HEAT ✓', x + 15, y + 348);
  ctx.fillStyle = '#d7aa41'; ctx.beginPath(); ctx.roundRect(x + 15, y + 367, 229, 42, 9); ctx.fill();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 23px "Trebuchet MS", "Segoe UI", Arial, sans-serif'; ctx.fillText('GOLD BOWL', x + 55, y + 396);
  ctx.fillStyle = '#47784b'; ctx.beginPath(); ctx.roundRect(x + 15, y + 418, 229, 36, 8); ctx.fill();
  ctx.fillStyle = '#fff4d8'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif'; ctx.fillText('NEW SEASON · SEED 8', x + 38, y + 442);
}
