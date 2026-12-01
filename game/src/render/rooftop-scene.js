// Paint the warm tiled roof, low railing, and rain-polished concrete floor.
export function drawRooftop(ctx, weather = 'sun', hour = 16) {
  const wet = weather === 'downpour' || weather === 'rain';
  const late = hour >= 16;
  const floor = ctx.createLinearGradient(0, 265, 0, 800);
  floor.addColorStop(0, late ? '#c98e69' : '#d6a17a');
  floor.addColorStop(1, late ? '#b9795e' : '#c58a68');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 265, 1280, 535);

  ctx.fillStyle = '#5c4436';
  ctx.fillRect(0, 258, 1280, 18);
  ctx.fillStyle = '#8b634b';
  ctx.fillRect(0, 250, 1280, 10);
  ctx.fillStyle = '#513d34';
  for (let x = 0; x <= 1280; x += 205) {
    ctx.fillRect(x, 242, 12, 42);
  }
  ctx.strokeStyle = '#8e634c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 243);
  ctx.lineTo(1280, 243);
  ctx.stroke();

  ctx.lineWidth = 2;
  for (let x = -30; x < 1320; x += 70) {
    ctx.strokeStyle = x % 140 === 40 ? '#b77b5d' : '#c18462';
    ctx.beginPath();
    ctx.moveTo(x, 278);
    ctx.lineTo(x, 805);
    ctx.stroke();
  }
  for (let y = 330; y < 820; y += 90) {
    ctx.strokeStyle = '#b77b5d';
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
    for (let x = 35; x < 1280; x += 140) {
      ctx.strokeStyle = 'rgba(255,230,193,.25)';
      ctx.beginPath();
      ctx.moveTo(x, y + 3);
      ctx.lineTo(x + 24, y + 3);
      ctx.stroke();
    }
  }
  if (wet) {
    ctx.fillStyle = 'rgba(112,190,196,.16)';
    for (let i = 0; i < 13; i++) {
      const x = 35 + (i * 103) % 1200;
      const y = 303 + (i * 71) % 455;
      ctx.beginPath();
      ctx.ellipse(x, y, 22 + i % 4 * 5, 5 + i % 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,247,233,.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,244,218,.12)';
    ctx.fillRect(0, 278, 1280, 522);
  }
}
