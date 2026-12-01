// Draw distinct foam, clay, and timber beds with readable soil and crop stages.
import { CROPS } from '../garden/crop-catalog.js';
import { drawCrop } from './crop-sprites.js';

function plate(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = '#3b2a1f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 11); ctx.fill(); ctx.stroke();
}

function text(ctx, value, x, y, size, color = '#3b2a1f') {
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px "Trebuchet MS", "Segoe UI", Arial, sans-serif`;
  ctx.fillText(value, x, y);
}

export function drawBed(ctx, bed, index, selected = false, breeze = 0) {
  const { x, y } = bed;
  const rim = bed.kind === 'foam' ? '#fff8e6' : bed.kind === 'clay' ? '#bd7252' : '#9b6946';
  plate(ctx, x, y, 215, 100, rim);
  plate(ctx, x + 11, y + 9, 193, 80, bed.kind === 'foam' ? '#ddd4bd' : '#744d37');

  ctx.fillStyle = bed.moisture < 15 ? '#9a7958' : bed.moisture > 90 ? '#4f443c' : '#563d2d';
  ctx.fillRect(x + 19, y + 17, 177, 64);
  if (bed.kind === 'foam') {
    ctx.strokeStyle = '#cbc4b1'; ctx.lineWidth = 2;
    for (let seam = 0; seam < 4; seam++) {
      ctx.beginPath(); ctx.moveTo(x + 20 + seam * 48, y + 11); ctx.lineTo(x + 20 + seam * 48, y + 18); ctx.stroke();
    }
  } else if (bed.kind === 'clay') {
    ctx.strokeStyle = '#e39a6f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 18, y + 12); ctx.lineTo(x + 197, y + 12); ctx.stroke();
  } else {
    ctx.strokeStyle = '#63432f'; ctx.lineWidth = 2;
    for (let plank = 0; plank < 5; plank++) {
      const px = x + 6 + plank * 41;
      ctx.beginPath(); ctx.moveTo(px, y + 8); ctx.lineTo(px, y + 92); ctx.stroke();
    }
    ctx.strokeStyle = '#c9a76b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 20, y - 9); ctx.lineTo(x + 20, y + 18);
    ctx.moveTo(x + 196, y - 9); ctx.lineTo(x + 196, y + 18);
    ctx.moveTo(x + 20, y - 7); ctx.lineTo(x + 196, y - 7); ctx.stroke();
  }
  if (bed.moisture < 15) {
    ctx.strokeStyle = '#d1b28a'; ctx.lineWidth = 2;
    for (let crack = 0; crack < 4; crack++) {
      const cx = x + 55 + crack * 38;
      ctx.beginPath(); ctx.moveTo(cx, y + 28); ctx.lineTo(cx - 4, y + 35);
      ctx.lineTo(cx + 2, y + 40); ctx.stroke();
    }
  } else if (bed.moisture > 90) {
    ctx.fillStyle = 'rgba(152,214,220,.38)';
    ctx.beginPath(); ctx.ellipse(x + 148, y + 69, 34, 5, -.08, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a5d9dc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x + 148, y + 69, 26, 3, 0, 0, Math.PI * 2); ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(255,230,179,.12)';
    ctx.beginPath(); ctx.ellipse(x + 53, y + 75, 28, 3, -.1, 0, Math.PI * 2); ctx.fill();
  }

  if (bed.crop) {
    for (let n = 0; n < 5; n++) {
      const stage = Math.max(0, Math.min(4, bed.growthStage + (n % 3) - 1));
      drawCrop(ctx, bed.crop, stage, x + 35 + n * 34, y + 74, .74, bed.dead || bed.moisture < 15, breeze);
    }
  }
  for (let n = 0; n < (bed.snails ?? 0); n++) {
    const sx = x + 151 + (n % 2) * 22, sy = y + 36 + Math.floor(n / 2) * 15;
    ctx.fillStyle = '#d9b46b'; ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 1.6); ctx.stroke();
  }
  if (bed.shadeNet) {
    ctx.strokeStyle = '#47784b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 8, y + 8); ctx.lineTo(x + 207, y + 8); ctx.stroke();
    ctx.fillStyle = 'rgba(71,120,75,.22)'; ctx.fillRect(x + 12, y + 12, 191, 8);
    text(ctx, 'SHADE NET', x + 74, y + 21, 10, '#fff4d8');
  }
  if (bed.ashRing) {
    ctx.strokeStyle = '#d5c18b'; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.ellipse(x + 107, y + 51, 80, 28, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }

  plate(ctx, x + 14, y + 78, 78, 20, '#fff5dc');
  text(ctx, `BED ${index + 1}`, x + 20, y + 94, 12);
  if (selected) {
    const days = bed.crop ? Math.max(0, Math.ceil(CROPS[bed.crop].days - (bed.growthDays ?? 0))) : 0;
    for (let dot = 0; dot < 5; dot++) {
      ctx.fillStyle = dot < bed.growthStage ? '#82a950' : '#e5d8b8';
      ctx.beginPath(); ctx.arc(x + 112 + dot * 13, y + 17, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 1; ctx.stroke();
    }
    plate(ctx, x + 146, y + 22, 57, 19, '#fff1c8');
    text(ctx, `D${days} LEFT`, x + 150, y + 36, 10, '#47784b');
    ctx.strokeStyle = '#f6d35d'; ctx.lineWidth = 5; ctx.strokeRect(x - 4, y - 4, 223, 108);
  }
}
