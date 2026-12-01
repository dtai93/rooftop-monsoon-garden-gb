// Fit a 16:10 virtual canvas into the window with a device-pixel-ratio backbuffer.
import { HEIGHT, WIDTH } from '../core/config.js';

export function setupCanvas(canvas) {
  const context = canvas.getContext('2d');
  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    const scale = Math.min(canvas.width / WIDTH, canvas.height / HEIGHT);
    const left = (canvas.width - WIDTH * scale) / 2;
    const top = (canvas.height - HEIGHT * scale) / 2;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = '#d7e5d9';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(scale, 0, 0, scale, left, top);
  }
  return { context, resize };
}
