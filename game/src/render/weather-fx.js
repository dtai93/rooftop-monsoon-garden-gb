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
