// Draw crop growth stages as compact, hand-built vector silhouettes.
import { CROPS } from '../garden/crop-catalog.js';

function ellipse(ctx, x, y, rx, ry, color, angle = 0) {
  ctx.fillStyle = color; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

export function drawCrop(ctx, crop, stage, x, y, size = 1, wilted = false) {
  const plant = CROPS[crop];
  if (!plant) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
  const green = wilted ? '#8a7950' : plant.color;
  if (stage === 0) {
    ellipse(ctx, 0, -2, 11, 5, '#c6a579');
    ctx.restore(); return;
  }
  ctx.strokeStyle = '#3f713d'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, stage === 1 ? -17 : -34); ctx.stroke();
  if (stage === 1) {
    ellipse(ctx, -8, -15, 9, 4, green, -.6); ellipse(ctx, 8, -18, 9, 4, green, .6);
  } else {
    ellipse(ctx, -10, -13, crop === 'rau-muong' ? 13 : 10, 5, green, -.55);
    ellipse(ctx, 11, -23, crop === 'rau-muong' ? 14 : 11, 6, green, .55);
    ellipse(ctx, -8, -32, 10, 5, green, -.4);
  }
  if (stage >= 3 && crop === 'hung-que') ellipse(ctx, 0, -41, 5, 11, '#865a91');
  if (stage === 4) {
    if (crop === 'ot') {
      ellipse(ctx, -10, -19, 4, 12, plant.produce, .35); ellipse(ctx, 12, -30, 4, 12, plant.produce, -.35);
    } else if (crop === 'ca-chua') {
      ctx.strokeStyle = '#8b633d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(-17, -48); ctx.moveTo(17, 0); ctx.lineTo(17, -48); ctx.stroke();
      ellipse(ctx, 0, -23, 8, 8, plant.produce); ellipse(ctx, 17, -37, 7, 7, plant.produce);
    } else if (crop === 'muop') {
      ctx.strokeStyle = green; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -35); ctx.quadraticCurveTo(22, -45, 23, -32); ctx.stroke();
      ellipse(ctx, 24, -23, 6, 14, '#7b9b45', -.15); ellipse(ctx, -5, -42, 7, 7, plant.produce);
    } else if (crop === 'cuc-vang') {
      for (let petal = 0; petal < 8; petal++) {
        const angle = petal * Math.PI / 4;
        ellipse(ctx, Math.cos(angle) * 8, -29 + Math.sin(angle) * 8, 5, 3, plant.produce, angle);
      }
      ellipse(ctx, 0, -29, 4, 4, '#a95837');
    } else {
      ellipse(ctx, 3, -31, 8, 7, plant.produce);
    }
  }
  if (wilted) { ctx.strokeStyle = '#8b5645'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-13,-3);ctx.lineTo(13,-3);ctx.stroke(); }
  ctx.restore();
}
