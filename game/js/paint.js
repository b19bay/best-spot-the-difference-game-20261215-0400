// paint.js — tiny canvas helpers shared by every scene painter.
// Panel space is 560x420 logical pixels; painters never use Math.random,
// so the original and the twin render byte-identical scenery.

export const PANEL_W = 560;
export const PANEL_H = 420;

// Deterministic pseudo-random stream, reseeded per panel draw.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// A puffy cartoon cloud centred on (x, y).
export function cloud(ctx, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, fill);
  ellipse(ctx, x - 24 * s, y + 4 * s, 22 * s, 11 * s, fill);
  ellipse(ctx, x + 25 * s, y + 4 * s, 24 * s, 12 * s, fill);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}

// A five-point star centred on (x, y).
export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

// A simple round tree: trunk plus three canopy blobs.
export function tree(ctx, x, y, s, greens = ['#2e7d46', '#37975a', '#46b06c']) {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, '#6b4632');
  circle(ctx, x, y - 58 * s, 30 * s, greens[0]);
  circle(ctx, x - 24 * s, y - 40 * s, 21 * s, greens[1]);
  circle(ctx, x + 24 * s, y - 42 * s, 22 * s, greens[2]);
}

// A sitting cat silhouette with ears, tail and optional bow.
export function cat(ctx, x, y, s, fur, bow = null) {
  ellipse(ctx, x, y, 20 * s, 16 * s, fur);                 // body
  circle(ctx, x, y - 20 * s, 14 * s, fur);                 // head
  poly(ctx, [[x - 13 * s, y - 28 * s], [x - 4 * s, y - 28 * s], [x - 11 * s, y - 42 * s]], fur);
  poly(ctx, [[x + 13 * s, y - 28 * s], [x + 4 * s, y - 28 * s], [x + 11 * s, y - 42 * s]], fur);
  ctx.beginPath();                                          // tail curl
  ctx.arc(x + 24 * s, y + 4 * s, 13 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, x - 5 * s, y - 21 * s, 1.8 * s, '#22242e');  // eyes
  circle(ctx, x + 5 * s, y - 21 * s, 1.8 * s, '#22242e');
  if (bow) {
    poly(ctx, [[x + 10 * s, y - 34 * s], [x + 20 * s, y - 40 * s], [x + 20 * s, y - 28 * s]], bow);
    poly(ctx, [[x + 10 * s, y - 34 * s], [x, y - 40 * s], [x, y - 28 * s]], bow);
    circle(ctx, x + 10 * s, y - 34 * s, 3 * s, bow);
  }
}

// A hanging lamp: cord, shade and a warm bulb glow when lit.
export function hangingLamp(ctx, x, y, lit, shade = '#e2543e') {
  line(ctx, x, 0, x, y, '#3a3f55', 3);
  poly(ctx, [[x - 24, y + 18], [x + 24, y + 18], [x + 10, y - 6], [x - 10, y - 6]], shade);
  if (lit) {
    const g = ctx.createRadialGradient(x, y + 24, 2, x, y + 24, 46);
    g.addColorStop(0, 'rgba(255,214,120,.85)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 46, y - 22, 92, 92);
    circle(ctx, x, y + 22, 7, '#ffe9a8');
  } else {
    circle(ctx, x, y + 22, 7, '#9aa3b8');
  }
}

// Bold rounded label text, centred on (x, y).
export function label(ctx, text, x, y, size, fill, weight = 800) {
  ctx.font = `${weight} ${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}
