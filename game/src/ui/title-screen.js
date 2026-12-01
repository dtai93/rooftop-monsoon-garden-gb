// Draw the rooftop wordmark and expose the three title-screen actions.
export function drawTitleScreen(ctx, seed, helpOpen, hasSave = false) {
  ctx.fillStyle = 'rgba(42,38,34,.68)';
  ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(335, 130, 610, 540, 28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#47784b'; ctx.font = '700 43px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('ROOFTOP MONSOON', 395, 205);
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 21px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('A SAIGON ROOFTOP · ONE RAINY SEASON', 397, 244);
  const buttons = [[hasSave ? 'RESUME GARDEN' : 'NEW SEASON', 355], [`DAILY SEED · ${seed}`, 425], ['HOW TO GROW', 495]];
  buttons.forEach(([text, y]) => {
    ctx.fillStyle = '#d7e5cd'; ctx.beginPath(); ctx.roundRect(405, y, 470, 55, 12); ctx.fill();
    ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 23px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(text, 443, y + 36);
  });
  if (helpOpen) {
    ctx.fillStyle = '#fff0c8'; ctx.beginPath(); ctx.roundRect(380, 565, 520, 80, 10); ctx.fill();
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 15px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText('1–6 SEEDS · Q TROWEL · W CAN · E BASKET · R MULCH', 395, 596);
    ctx.fillText('B REFILL · N SLEEP · V SOIL · A ASH · H SHADE · F FAST', 395, 621);
  } else {
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText('28 DAYS · 6 CROPS · 9 BEDS · 3 NEIGHBOUR ORDERS', 423, 607);
  }
}

export function titleActionAt(point) {
  if (point.x < 405 || point.x > 875) return null;
  if (point.y >= 355 && point.y <= 410) return 'new';
  if (point.y >= 425 && point.y <= 480) return 'daily';
  if (point.y >= 495 && point.y <= 550) return 'help';
  return null;
}
