// A clock written into the picture as 18 black and white squares: the page reads it back and knows how late the
// picture is, in numbers and not by eye.
const BITS = 16;
const CELLS = BITS + 2; // white, 16 bits, black

export function draw(g, x, y, w, h, ms) {
  const v = Math.floor(ms / 4) & 0xffff;
  const cell = w / CELLS;
  for (let i = 0; i < CELLS; i++) {
    const on = i === 0 ? 1 : i === CELLS - 1 ? 0 : (v >> (BITS - i)) & 1;
    g.fillStyle = on ? '#fff' : '#000';
    g.fillRect(x + i * cell, y, cell + 1, h);
  }
}

/** Milliseconds since the stamp was drawn, by [now]; null: not readable. */
export function read(g, x, y, w, h, now) {
  const cell = w / CELLS;
  const px = g.getImageData(0, Math.round(y + h / 2), g.canvas.width, 1).data;
  const light = (i) => px[Math.round(x + (i + 0.5) * cell) * 4 + 1];
  if (light(0) < 170 || light(CELLS - 1) > 90) return null;
  let v = 0;
  for (let i = 1; i <= BITS; i++) v = (v << 1) | (light(i) > 128 ? 1 : 0);
  return (((Math.floor(now / 4) & 0xffff) - v + 0x10000) & 0xffff) * 4;
}
