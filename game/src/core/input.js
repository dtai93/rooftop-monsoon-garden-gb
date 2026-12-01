// Collect keyboard and pointer intent independently of the fixed-step simulation.
export function createInput(canvas) {
  const keys = new Set();
  const keyPresses = [];
  const presses = [];
  let pointer = { x: 0, y: 0, down: false, right: false, active: false };
  function point(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1280, rect.height / 800);
    const left = rect.left + (rect.width - 1280 * scale) / 2;
    const top = rect.top + (rect.height - 800 * scale) / 2;
    return { x: (event.clientX - left) / scale, y: (event.clientY - top) / scale };
  }
  window.addEventListener('keydown', event => {
    if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) event.preventDefault();
    const key = event.key.toLowerCase();
    if (!keys.has(key)) keyPresses.push(key);
    keys.add(key);
  });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  canvas.addEventListener('pointermove', event => { pointer = { ...pointer, ...point(event), active: true }; });
  canvas.addEventListener('pointerdown', event => {
    const pos = point(event);
    pointer = { ...pointer, ...pos, down: event.button === 0, right: event.button === 2, active: true };
    presses.push({ ...pos, button: event.button });
  });
  window.addEventListener('pointerup', () => { pointer = { ...pointer, down: false, right: false }; });
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  return {
    pressed(key) { return keys.has(key.toLowerCase()); },
    takeKeys() { return keyPresses.splice(0); },
    takePresses() { return presses.splice(0); },
    pointer() { return pointer; },
    queueKey(key) { keyPresses.push(key.toLowerCase()); },
    queuePointer(x, y, button = 0) {
      pointer = { ...pointer, x, y };
      presses.push({ x, y, button });
    },
  };
}
