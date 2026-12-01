// Draw illustrated neighbour portraits and their living order progress.
export function drawOrderCards(ctx, state, day) {
  const x = 998, y = 96, w = 254, row = 49;
  state.orders.filter(order => !order.expired).slice(0, 3).forEach((order, index) => {
    const yy = y + index * row;
    ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, yy, w, 44, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ['#d58f6e', '#e1c17c', '#9cbb83'][index];
    ctx.beginPath(); ctx.arc(x + 22, yy + 21, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3b2a1f'; ctx.beginPath(); ctx.arc(x + 18, yy + 20, 1.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 26, yy + 20, 1.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 22, yy + 25, 4, 0, Math.PI); ctx.stroke();
    ctx.font = '700 12px "Trebuchet MS", "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#3b2a1f';
    const status = order.complete ? 'PAID' : order.expired || day > order.due ? 'EXPIRED' : `${order.progress}/${order.required}`;
    ctx.fillText(`${order.name} · ${order.required} ${order.label} BY D${order.due}`, x + 42, yy + 17);
    ctx.fillStyle = order.complete ? '#47784b' : order.expired ? '#a64b3c' : '#395f78';
    ctx.fillText(`${status} · +${Math.round(order.reward / 1000)}K DONG`, x + 42, yy + 34);
    if (!order.expired && !order.complete) {
      ctx.fillStyle = '#e0e6d6'; ctx.fillRect(x + 42, yy + 38, 199, 4);
      ctx.fillStyle = '#6b9b58'; ctx.fillRect(x + 42, yy + 38, 199 * order.progress / order.required, 4);
    }
  });
}
