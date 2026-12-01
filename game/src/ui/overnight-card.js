// Show the completed night's soil, pest and crop changes before morning resumes.
export function drawOvernightCard(ctx, report) {
  ctx.fillStyle = 'rgba(42,38,34,.64)';
  ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(104, 102, 1072, 588, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 31px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`OVERNIGHT · DAY ${report.day} → ${report.day + 1}`, 140, 151);
  ctx.font = '700 18px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${report.weather.toUpperCase()} · WATER LOST ${report.waterLost} L · SNAILS ${report.snails}`, 142, 184);
  report.beds.forEach((bed, index) => {
    const x = 145 + (index % 3) * 333, y = 214 + Math.floor(index / 3) * 111;
    ctx.fillStyle = '#f2e3bf'; ctx.beginPath(); ctx.roundRect(x, y, 300, 91, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#684b35'; ctx.beginPath(); ctx.roundRect(x + 13, y + 23, 72, 48, 7); ctx.fill();
    ctx.fillStyle = '#82a65b'; ctx.beginPath(); ctx.ellipse(x + 48, y + 55 - bed.before * 4, 10, 5, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#47784b'; ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText('BEFORE', x + 17, y + 17);
    ctx.fillStyle = '#684b35'; ctx.beginPath(); ctx.roundRect(x + 101, y + 23, 72, 48, 7); ctx.fill();
    ctx.fillStyle = bed.after > bed.before ? '#9ebc64' : '#82a65b';
    ctx.beginPath(); ctx.ellipse(x + 137, y + 55 - bed.after * 4, 10 + bed.after * 2, 5 + bed.after, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#47784b'; ctx.fillText('AFTER', x + 115, y + 17);
    ctx.fillStyle = '#3b2a1f'; ctx.font = '700 14px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`BED ${index + 1} · ${bed.moisture}% · ${bed.crop}`, x + 184, y + 36);
    ctx.fillText(bed.ready ? 'READY TO PICK' : bed.dead ? 'LOST' : 'GROWING', x + 184, y + 62);
  });
  const ready = report.ready.length ? report.ready.map(item => `BED ${item + 1}`).join(' · ') : 'NO CROPS READY';
  ctx.fillStyle = '#3b2a1f'; ctx.font = '700 16px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText(`READY: ${ready}`, 145, 574);
  ctx.fillText(`TOMORROW: D${report.day + 1} ${report.forecast.toUpperCase()}`, 145, 610);
  ctx.fillStyle = '#47784b'; ctx.beginPath(); ctx.roundRect(856, 590, 276, 54, 12); ctx.fill();
  ctx.fillStyle = '#fff4d8'; ctx.font = '700 19px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('CLICK / ENTER · MORNING', 876, 624);
}
