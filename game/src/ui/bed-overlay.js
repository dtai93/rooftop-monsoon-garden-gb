// Show per-bed moisture as a blue meter and fertility as numbered stars.
export function drawBedOverlay(ctx, beds) {
  for (const bed of beds) {
    const x = bed.x + 113, y = bed.y + 75;
    ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, 92, 22, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#82c7df'; ctx.beginPath(); ctx.roundRect(x + 3, y + 3, 84 * bed.moisture / 100, 16, 4); ctx.fill();
    ctx.fillStyle = '#203b48'; ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${bed.moisture}% · ${'★'.repeat(bed.fertility)}`, x + 5, y + 15);
  }
}
