// Draw six recognizable crops with distinct hand-built growth-stage silhouettes.
import { CROPS } from '../garden/crop-catalog.js';

function ellipse(ctx, x, y, rx, ry, color, angle = 0, outline = '#3b2a1f') {
  ctx.fillStyle = color; ctx.strokeStyle = outline; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

function leaf(ctx, x, y, rx, ry, color, angle, vein = '#b2cf7d') {
  ellipse(ctx, x, y, rx, ry, color, angle);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = vein;
  ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-rx * .7, 0); ctx.lineTo(rx * .7, 0); ctx.stroke();
  ctx.restore();
}

export function drawCrop(ctx, crop, stage, x, y, size = 1, wilted = false, breeze = 0) {
  const plant = CROPS[crop];
  if (!plant) return;
  ctx.save(); ctx.translate(x, y);
  ctx.rotate(Math.sin(breeze + x * .025 + y * .01) * .035);
  ctx.scale(size, size);
  const green = wilted ? '#8a7950' : plant.color;
  const lean = crop === 'rau-muong' ? 1.35 : crop === 'ot' ? .74 : 1;
  if (stage === 0) {
    ellipse(ctx, 0, -3, 10, 4, '#c6a579');
    ctx.strokeStyle = '#76583e'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(8, -8); ctx.stroke();
    ctx.restore(); return;
  }
  const height = stage === 1 ? 18 : stage === 2 ? 28 : stage === 3 ? 36 : 42;
  ctx.strokeStyle = crop === 'hung-que' ? '#805686' : '#3f713d';
  ctx.lineWidth = crop === 'muop' || crop === 'ca-chua' ? 4 : 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(lean * 3, -height * .55, lean * 2, -height); ctx.stroke();
  if (stage === 1) {
    leaf(ctx, -8, -14, 8, 4, green, -.65);
    leaf(ctx, 8, -18, 8, 4, green, .65);
  } else {
    const rx = crop === 'rau-muong' ? 12 : crop === 'ot' ? 8 : crop === 'cuc-vang' ? 11 : 10;
    leaf(ctx, -10, -13, rx * lean, 5, green, -.52);
    leaf(ctx, 11, -22, rx * lean, 5, green, .55);
    leaf(ctx, -8, -31, rx * .9, 5, green, -.42);
    if (stage >= 3) {
      leaf(ctx, 15, -36, rx * .8, 5, green, .52);
      leaf(ctx, -15, -23, rx * .75, 4, green, -.7);
    }
  }
  if (crop === 'ca-chua' || crop === 'muop') {
    ctx.strokeStyle = '#94663e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(0, -height - 7);
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(13, -40, 20, -35); ctx.stroke();
  }
  if (stage >= 3 && crop === 'hung-que') {
    ellipse(ctx, 0, -height - 3, 4, 10, '#875a96');
    ellipse(ctx, 0, -height - 8, 6, 3, '#ad78a9');
  }
  if (stage >= 3 && crop === 'cuc-vang') {
    for (let p = 0; p < 8; p++) {
      const a = p * Math.PI / 4;
      ellipse(ctx, Math.cos(a) * 7, -height + Math.sin(a) * 7, 4, 2.5, '#efc83f', a);
    }
    ellipse(ctx, 0, -height, 3, 3, '#a95837');
  }
  if (stage === 4) {
    if (crop === 'ot') {
      ellipse(ctx, -10, -19, 4, 12, plant.produce, .35);
      ellipse(ctx, 12, -30, 4, 12, plant.produce, -.35);
    } else if (crop === 'ca-chua') {
      ellipse(ctx, 0, -23, 9, 9, plant.produce);
      ellipse(ctx, 17, -37, 8, 8, plant.produce);
    } else if (crop === 'muop') {
      ctx.strokeStyle = green; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(22, -44, 24, -30); ctx.stroke();
      ellipse(ctx, 24, -19, 6, 15, '#8eaa43', -.15);
    } else {
      ellipse(ctx, 3, -height + 2, 6, 6, plant.produce);
    }
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath(); ctx.ellipse(-2, -25, 2, 3, -.4, 0, Math.PI * 2); ctx.fill();
  }
  if (wilted) { ctx.strokeStyle = '#8b5645'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-13,-3);ctx.lineTo(13,-3);ctx.stroke(); }
  ctx.restore();
}
