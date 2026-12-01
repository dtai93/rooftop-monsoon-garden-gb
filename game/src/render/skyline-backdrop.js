// Draw layered Saigon rooftops, wires, water tanks, and bougainvillea.
export function drawSkyline(ctx, mood = 'day') {
  const night = mood === 'night';
  const storm = mood === 'storm';
  const sky = ctx.createLinearGradient(0, 0, 0, 275);
  sky.addColorStop(0, night ? '#29394a' : storm ? '#71828a' : '#a9d8df');
  sky.addColorStop(1, night ? '#6d7480' : storm ? '#b5c5bd' : '#d6e5cb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 280);

  const buildings = [
    [-24, 178, 116, 87, '#d7a977'], [154, 171, 105, 94, '#ca8667'],
    [300, 193, 128, 72, '#dec99e'], [501, 177, 108, 88, '#d29a6d'],
    [676, 189, 113, 76, '#c7b38c'], [856, 174, 106, 91, '#d9bc8d'],
    [1028, 184, 112, 81, '#ca8768'], [1194, 171, 111, 94, '#d6ad7d'],
  ];
  for (const [x, y, w, h, color] of buildings) {
    ctx.fillStyle = '#725446';
    ctx.fillRect(x - 5, y - 7, w + 10, 9);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#f1d4a0';
    for (let wx = x + 17; wx < x + w - 8; wx += 35) {
      ctx.fillRect(wx, y + 23, 16, 20);
      ctx.fillStyle = '#7aa4a1';
      ctx.fillRect(wx + 2, y + 25, 12, 16);
      ctx.fillStyle = '#f1d4a0';
    }
    ctx.fillStyle = '#536e68';
    ctx.beginPath();
    ctx.roundRect(x + w * .56, y - 17, 38, 22, 7);
    ctx.fill();
    ctx.strokeStyle = '#3b2a1f';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.strokeStyle = '#403b38';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const y = 110 + i * 18;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.bezierCurveTo(300, y + 28, 730, y - 32, 1300, y + 10);
    ctx.stroke();
  }
  for (let x = 70; x < 1280; x += 196) {
    ctx.beginPath();
    ctx.moveTo(x, 105);
    ctx.lineTo(x + 16, 164);
    ctx.stroke();
  }

  for (let i = 0; i < 24; i++) {
    const x = (i * 61 + 17) % 1280;
    const y = 250 + (i % 3) * 9;
    ctx.fillStyle = i % 3 === 0 ? '#d34f72' : i % 3 === 1 ? '#ef7b85' : '#f2c56a';
    ctx.beginPath();
    ctx.ellipse(x, y, 7, 4, -.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#34704b';
    ctx.beginPath();
    ctx.ellipse(x + 7, y + 7, 9, 4, .4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,230,174,.22)';
  if (!night && !storm) {
    ctx.beginPath();
    ctx.moveTo(930, 0);
    ctx.lineTo(1150, 0);
    ctx.lineTo(790, 263);
    ctx.lineTo(705, 263);
    ctx.closePath();
    ctx.fill();
  }
}
