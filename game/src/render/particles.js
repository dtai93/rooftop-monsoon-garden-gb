// Draw deterministic water, harvest, snail, and coin effects for scene moments.
function label(ctx, value, x, y, color, size = 18) {
  ctx.font = `700 ${size}px "Trebuchet MS", "Segoe UI", Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#fff4d8';
  ctx.strokeText(value, x, y);
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
  ctx.textAlign = 'left';
}

export function drawParticles(ctx, { scene, gardener, bed, time = 0 }) {
  if (scene.cover && bed) {
    const sx = gardener.x - 83, sy = gardener.y - 78;
    const tx = bed.x + 108, ty = bed.y + 52;
    ctx.save();
    ctx.strokeStyle = 'rgba(89,190,218,.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx - 26, sy - 33, tx, ty);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const t = (i / 7 + time * 1.8) % 1;
      const u = 1 - t;
      const x = u * u * sx + 2 * u * t * (sx - 26) + t * t * tx;
      const y = u * u * sy + 2 * u * t * (sy - 33) + t * t * ty;
      ctx.fillStyle = '#b7ecf2';
      ctx.beginPath(); ctx.ellipse(x, y, 3, 5, -.2, 0, Math.PI * 2); ctx.fill();
    }
    const pulse = 1 + (Math.sin(time * 4) + 1) * 2;
    ctx.strokeStyle = 'rgba(100,205,225,.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(tx, ty + 9, 29 + pulse, 8 + pulse * .3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    const progress = Math.min(1, (time + 1.05) / 2);
    const fromX = bed.x + 116, fromY = bed.y + 45;
    const toX = 802, toY = 689;
    const x = fromX + (toX - fromX) * progress;
    const y = fromY + (toY - fromY) * progress - Math.sin(progress * Math.PI) * 95;
    label(ctx, '+4 CHILI', x, y, '#b83b32', 19);
  }
  if (scene.storm) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,244,218,.85)';
    ctx.lineWidth = 2;
    for (let ring = 0; ring < 3; ring++) {
      ctx.beginPath();
      ctx.ellipse(gardener.x + 62, gardener.y - 92, 8 + ring * 7, 4 + ring * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    label(ctx, '+1 SNAIL', gardener.x + 76, gardener.y - 112, '#7b6339', 14);
    ctx.restore();
  }
  if (scene.market) {
    ctx.save();
    ctx.fillStyle = '#ffe27b';
    for (let i = 0; i < 9; i++) {
      const x = 85 + i * 19;
      const y = 486 + Math.sin(i * 2 + time * 2) * 6;
      ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 3 : 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}
