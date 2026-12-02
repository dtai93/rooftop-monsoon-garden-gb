// Compose the cover as a compact rooftop market poster around four showcase beds.
import { drawBed } from './bed-sprites.js';
import { drawGardener } from './gardener-sprite.js';
import { drawParticles } from './particles.js';
import { drawCanCursor } from './can-cursor.js';

const ink = '#3b2a1f', cream = '#fff4d8';

function plate(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 13); ctx.fill(); ctx.stroke();
}

function text(ctx, value, x, y, size, color = ink) {
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px "Trebuchet MS", "Segoe UI", Arial, sans-serif`;
  ctx.fillText(value, x, y);
}

export function drawCoverPoster(ctx, { beds, gardener, elapsed, toolState, input, width, height }) {
  plate(ctx, 22, 16, 520, 62, cream);
  text(ctx, 'ROOFTOP MONSOON', 39, 55, 24);
  text(ctx, 'D17 / 28', 338, 55, 23);
  plate(ctx, 554, 16, 704, 62, '#f2d16d');
  text(ctx, 'D28 · FULL-MOON MARKET', 583, 55, 27);

  const showcase = [
    { index: 2, crop: 'ot', stage: 4, title: 'RIPE · OT CHILI' },
    { index: 3, crop: 'ca-chua', stage: 4, title: 'RIPE · CA CHUA' },
    { index: 4, crop: 'muop', stage: 4, title: 'RIPE · MUOP' },
    { index: 1, crop: 'hung-que', stage: 1, title: 'GROWING · HUNG QUE' },
  ];
  const positions = [[26, 180], [519, 180], [26, 420], [519, 420]];
  const scale = 2.25;
  const particleBed = { ...beds[2], x: 875, y: 430 };
  showcase.forEach((item, slot) => {
    const [x, y] = positions[slot], source = beds[item.index];
    const shown = { ...source, x: 0, y: 0, crop: item.crop, growthStage: item.stage, dead: false };
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); drawBed(ctx, shown, item.index); ctx.restore();
    if (item.stage === 4) {
      ctx.strokeStyle = '#f2c842'; ctx.lineWidth = 8;
      ctx.strokeRect(x - 5, y - 5, 215 * scale + 10, 100 * scale + 10);
    }
    plate(ctx, x + 13, y + 9, 320, 38, item.stage === 4 ? '#f2d16d' : '#e1efcf');
    text(ctx, item.title, x + 25, y + 37, 25);
  });

  ctx.fillStyle = '#4e9db0'; ctx.beginPath(); ctx.roundRect(1018, 554, 90, 106, 22); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#72bfd0'; ctx.beginPath(); ctx.ellipse(1063, 555, 46, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f2d16d'; ctx.beginPath(); ctx.arc(1082, 157, 69, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#dfba53';
  ctx.beginPath(); ctx.arc(1060, 139, 9, 0, Math.PI * 2); ctx.arc(1105, 177, 12, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(1033, 312); ctx.rotate(-.08);
  plate(ctx, -8, -56, 245, 111, '#fff0bd');
  text(ctx, 'FULL-MOON PAYDAY', 8, -19, 22, '#785522');
  text(ctx, '574,000 đ', 8, 29, 34, '#b83b32');
  ctx.restore();

  gardener.x = gardener.targetX = 1164;
  gardener.y = gardener.targetY = 660;
  drawGardener(ctx, gardener);
  drawParticles(ctx, { scene: { cover: true }, gardener, bed: particleBed, time: elapsed });

  plate(ctx, 22, 680, 1236, 98, cream);
  text(ctx, `SEEDS  SP${toolState.seeds[0]} BAS${toolState.seeds[1]} OT${toolState.seeds[2]} CA${toolState.seeds[3]} MU${toolState.seeds[4]} CV${toolState.seeds[5]}`, 42, 716, 22, '#315e3d');
  text(ctx, `CRATE  SP${toolState.harvests['rau-muong']} BAS${toolState.harvests['hung-que']} OT${toolState.harvests.ot} CA${toolState.harvests['ca-chua']} MU${toolState.harvests.muop} CV${toolState.harvests['cuc-vang']}`, 42, 753, 22);
  text(ctx, 'CO LAN · WATERING CAN', 1014, 737, 22, '#315e3d');
  drawCanCursor(ctx, input.pointer(), toolState.water, width, height);
}
