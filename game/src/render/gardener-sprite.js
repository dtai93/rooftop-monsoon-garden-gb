// Draw Co Lan in her woven leaf hat, green apron, and always-held watering can.
export function drawGardener(ctx, gardener, pose = {}) {
  const { x, y } = gardener;
  const ink = '#3b2a1f';
  ctx.save();
  ctx.fillStyle = 'rgba(58,45,34,.16)';
  ctx.beginPath(); ctx.ellipse(x - 25, y + 4, 42, 9, 0, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.fillStyle = '#e5c99e';
  ctx.fillRect(x - 21, y - 59, 15, 56); ctx.fillRect(x + 7, y - 59, 15, 56);
  ctx.strokeStyle = '#936247'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 25, y - 3); ctx.lineTo(x - 7, y - 3);
  ctx.moveTo(x + 3, y - 3); ctx.lineTo(x + 25, y - 3); ctx.stroke();
  ctx.strokeStyle = ink; ctx.lineWidth = 3;

  ctx.fillStyle = '#3f754c';
  ctx.beginPath(); ctx.roundRect(x - 28, y - 143, 56, 91, 13); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e5d3aa';
  ctx.beginPath(); ctx.roundRect(x - 23, y - 96, 46, 46, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6e9a50';
  ctx.beginPath(); ctx.roundRect(x - 13, y - 88, 26, 19, 4); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#e0bd80'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 17, y - 141); ctx.lineTo(x - 17, y - 112);
  ctx.moveTo(x + 17, y - 141); ctx.lineTo(x + 17, y - 112); ctx.stroke();

  ctx.strokeStyle = '#e2aa79'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(x - 23, y - 129); ctx.lineTo(x - 45, y - 105);
  ctx.lineTo(x - 75, y - 93); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 22, y - 128); ctx.lineTo(x + 43, y - 102);
  ctx.lineTo(x + 59, y - 99); ctx.stroke();

  ctx.fillStyle = '#e2aa79'; ctx.strokeStyle = ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y - 160, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3b2a1f';
  ctx.beginPath(); ctx.ellipse(x - 7, y - 162, 2, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 7, y - 162, 2, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#9d5545'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y - 155, 5, .15, Math.PI - .15); ctx.stroke();

  ctx.fillStyle = '#d4bd7d'; ctx.strokeStyle = ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 38, y - 170); ctx.quadraticCurveTo(x, y - 208, x + 38, y - 170);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c9a95f';
  ctx.beginPath(); ctx.ellipse(x, y - 169, 46, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8d7546'; ctx.lineWidth = 2;
  for (let line = -3; line <= 3; line++) {
    ctx.beginPath(); ctx.moveTo(x, y - 204); ctx.lineTo(x + line * 10, y - 170); ctx.stroke();
  }
  ctx.strokeStyle = '#658348'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 25, y - 173); ctx.quadraticCurveTo(x, y - 186, x + 25, y - 173); ctx.stroke();

  ctx.fillStyle = '#75a54f'; ctx.strokeStyle = ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 97, y - 92, 48, 30, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8bb85d'; ctx.beginPath(); ctx.moveTo(x - 97, y - 84);
  ctx.lineTo(x - 117, y - 76); ctx.lineTo(x - 99, y - 71); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#426b43'; ctx.beginPath(); ctx.ellipse(x - 73, y - 94, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x - 72, y - 75, 15, -1.2, 1.2); ctx.stroke();
  ctx.strokeStyle = '#e2aa79'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x - 75, y - 94); ctx.lineTo(x - 67, y - 78); ctx.stroke();
  if (pose.storm) {
    ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + 61, y - 93, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#fff4d8'; ctx.font = '700 20px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
  ctx.fillText('CO LAN', x - 46, y + 30);
  ctx.restore();
}
