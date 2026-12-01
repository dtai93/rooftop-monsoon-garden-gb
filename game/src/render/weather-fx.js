// Draw a deterministic rooftop downpour and broad puddle ripples.
export function drawDownpour(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(86,145,176,.68)'; ctx.lineWidth = 3;
  for (let index = 0; index < 54; index += 1) {
    const x = (index * 97) % 1280, y = 110 + (index * 61) % 650;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 15, y + 34); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(71,130,158,.7)'; ctx.lineWidth = 3;
  for (const [x, y] of [[320, 365], [740, 475], [1080, 445]]) {
    ctx.beginPath(); ctx.ellipse(x, y, 35, 8, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, 18, 4, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

export function drawHeatWave(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(217,150,65,.4)';
  ctx.lineWidth = 5;
  for (let x = 170; x < 1180; x += 125) {
    ctx.beginPath();
    ctx.moveTo(x, 284);
    ctx.quadraticCurveTo(x + 24, 266, x, 246);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawStormDamage(ctx, beds) {
  const trellis = beds.find(bed => bed.kind === 'timber');
  if (!trellis || !trellis.trellisDamaged) return;
  ctx.save();
  ctx.strokeStyle = '#5c432e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(trellis.x + 45, trellis.y + 14);
  ctx.lineTo(trellis.x + 177, trellis.y - 20);
  ctx.stroke();
  ctx.fillStyle = '#fff4d8';
  ctx.font = '700 13px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('TRELLIS KNOCKED · REPAIR BAMBOO', trellis.x + 8, trellis.y - 25);
  ctx.restore();
}
