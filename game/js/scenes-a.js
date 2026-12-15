// scenes-a.js — Scene 1 Harbor Dawn (5 differences) and Scene 2 The Bakery
// Window (7). Each painter draws the original when `d` is empty and the twin
// when `d` holds the difference ids; both panels share every other pixel.

import { rng, skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, cloud, label, cat, hangingLamp } from './paint.js';

function gull(ctx, x, y, s) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = '#33506e';
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function sailboat(ctx, x, y, s, hull, striped) {
  line(ctx, x, y - 78 * s, x, y, '#5a4230', 4 * s);                       // mast
  poly(ctx, [[x + 4 * s, y - 76 * s], [x + 4 * s, y - 8 * s], [x + 44 * s, y - 8 * s]], '#fff7e8');
  if (striped) poly(ctx, [[x + 4 * s, y - 44 * s], [x + 4 * s, y - 30 * s], [x + 26 * s, y - 30 * s], [x + 17 * s, y - 44 * s]], '#e2543e');
  poly(ctx, [[x - 4 * s, y - 70 * s], [x - 4 * s, y - 8 * s], [x - 34 * s, y - 8 * s]], '#ffe3b3');
  poly(ctx, [[x - 46 * s, y], [x + 50 * s, y], [x + 36 * s, y + 18 * s], [x - 32 * s, y + 18 * s]], hull);
  rect(ctx, x - 46 * s, y - 4 * s, 96 * s, 6 * s, '#fff7e8');
}

export const harborScene = {
  id: 'harbor',
  title: 'Harbor Dawn',
  time: 90,
  diffs: [
    { id: 'lighthouse', x: 478, y: 196, r: 44, label: 'the lighthouse stripes changed colour' },
    { id: 'sail', x: 304, y: 258, r: 40, label: 'the big sail lost its red stripe' },
    { id: 'gull', x: 238, y: 54, r: 30, label: 'a gull flew away' },
    { id: 'buoy', x: 148, y: 354, r: 32, label: 'the buoy turned yellow' },
    { id: 'window', x: 80, y: 240, r: 28, label: 'a cottage window went dark' },
  ],
  paint(ctx, d) {
    skyGradient(ctx, [[0, '#7ec3ee'], [0.55, '#cdeffd'], [0.72, '#ffe9c4'], [1, '#ffd9a0']]);
    circle(ctx, 92, 84, 46, 'rgba(255,214,110,.45)');
    circle(ctx, 92, 84, 33, '#ffd23d');
    cloud(ctx, 205, 66, 0.9);
    cloud(ctx, 392, 44, 0.7);
    cloud(ctx, 505, 96, 0.55);
    gull(ctx, 178, 118, 1);
    if (!d.has('gull')) gull(ctx, 238, 54, 0.9);
    gull(ctx, 352, 96, 0.8);
    gull(ctx, 428, 140, 0.65);
    // distant headland + sea
    poly(ctx, [[0, 268], [150, 226], [300, 252], [430, 232], [560, 258], [560, 420], [0, 420]], '#8fb8a8');
    const sea = ctx.createLinearGradient(0, 272, 0, 420);
    sea.addColorStop(0, '#3d9bc4');
    sea.addColorStop(1, '#1668a0');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 272, 560, 148);
    const R = rng(4242);
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const x = 12 + R() * 536, y = 284 + R() * 124, w = 12 + R() * 22;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
    }
    ellipse(ctx, 92, 300, 40, 6, 'rgba(255,210,61,.5)');   // sun glitter path
    ellipse(ctx, 92, 326, 30, 5, 'rgba(255,210,61,.4)');
    ellipse(ctx, 92, 352, 22, 4, 'rgba(255,210,61,.35)');
    // cottages on the left shore
    const cottage = (x, y, w, wall, roof, litWindow) => {
      rect(ctx, x, y, w, 52, wall);
      poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 30]], roof);
      rect(ctx, x + w / 2 - 9, y + 22, 18, 30, '#6b4632');
      rect(ctx, x + 8, y + 12, 16, 16, litWindow ? '#ffd23d' : '#33506e');
      rect(ctx, x + w - 24, y + 12, 16, 16, '#ffd23d');
    };
    cottage(18, 222, 76, '#fff3dd', '#c2452f', !d.has('window'));
    cottage(104, 234, 62, '#ffe0e6', '#7a4a8c', true);
    rect(ctx, 0, 272, 180, 10, '#a8c69a');
    // lighthouse on its rock
    poly(ctx, [[430, 420], [452, 318], [512, 318], [540, 420]], '#7d8aa0');
    poly(ctx, [[452, 318], [512, 318], [526, 368], [440, 368]], '#93a3ba');
    const stripe = d.has('lighthouse') ? '#1f9e9a' : '#e2543e';
    poly(ctx, [[462, 318], [502, 318], [498, 262], [466, 262]], '#fff7e8');
    poly(ctx, [[464, 292], [500, 292], [498, 262], [466, 262]], stripe);
    poly(ctx, [[466, 262], [498, 262], [496, 216], [468, 216]], '#fff7e8');
    poly(ctx, [[468, 238], [496, 238], [496, 216], [468, 216]], stripe);
    poly(ctx, [[468, 216], [496, 216], [494, 176], [470, 176]], '#fff7e8');
    rect(ctx, 464, 158, 36, 18, '#33506e');
    rect(ctx, 470, 161, 24, 12, '#ffe9a8');
    poly(ctx, [[460, 158], [504, 158], [482, 134]], '#c2452f');
    circle(ctx, 482, 130, 5, '#c2452f');
    rect(ctx, 476, 292, 12, 24, '#33506e');
    // boats + buoys + dock
    sailboat(ctx, 298, 306, 1.05, '#c2452f', !d.has('sail'));
    sailboat(ctx, 196, 330, 0.62, '#1f7a9e', true);
    sailboat(ctx, 398, 344, 0.5, '#7a4a8c', false);
    const buoy = (x, y, color) => {
      poly(ctx, [[x - 13, y + 12], [x + 13, y + 12], [x + 7, y - 14], [x - 7, y - 14]], color);
      rect(ctx, x - 10, y - 2, 20, 6, '#fff7e8');
      circle(ctx, x, y - 18, 5, color);
      ellipse(ctx, x, y + 16, 18, 4, 'rgba(255,255,255,.45)');
    };
    buoy(148, 354, d.has('buoy') ? '#ffd23d' : '#e2543e');
    buoy(424, 386, '#e2543e');
    rect(ctx, 0, 392, 250, 12, '#8a6547');
    for (let x = 14; x < 250; x += 42) rect(ctx, x, 392, 9, 28, '#6b4632');
    roundRect(ctx, 34, 362, 34, 30, 3, '#c98d54');
    roundRect(ctx, 74, 370, 28, 22, 3, '#b57a42');
    circle(ctx, 128, 378, 14, '#e8b06a');
    ring(ctx, 128, 378, 9, '#c98d54', 3);
  },
};

function loaf(ctx, x, y, s, crust = '#d9963f') {
  ellipse(ctx, x, y, 24 * s, 14 * s, crust);
  ctx.strokeStyle = '#fff3dd';
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath();
    ctx.moveTo(x + (dx - 5) * s, y - 8 * s);
    ctx.lineTo(x + (dx + 5) * s, y - 2 * s);
    ctx.stroke();
  }
}

function jar(ctx, x, y, fill) {
  roundRect(ctx, x - 13, y - 20, 26, 36, 6, 'rgba(255,255,255,.55)');
  roundRect(ctx, x - 10, y - 8, 20, 22, 4, fill);
  rect(ctx, x - 14, y - 26, 28, 8, '#8a6547');
}

export const bakeryScene = {
  id: 'bakery',
  title: 'The Bakery Window',
  time: 110,
  diffs: [
    { id: 'sign', x: 272, y: 50, r: 52, label: 'the sign misspells BAKERY' },
    { id: 'lamp', x: 280, y: 108, r: 38, label: 'the middle lamp went out' },
    { id: 'cherry', x: 148, y: 322, r: 34, label: 'the cake lost its cherry' },
    { id: 'jam', x: 452, y: 196, r: 32, label: 'the jam jar turned green' },
    { id: 'loaf', x: 420, y: 120, r: 36, label: 'a loaf vanished from the shelf' },
    { id: 'clock', x: 496, y: 62, r: 34, label: 'the clock hands moved' },
    { id: 'bow', x: 478, y: 330, r: 40, label: 'the cat lost its bow' },
  ],
  paint(ctx, d) {
    rect(ctx, 0, 0, 560, 420, '#f7e3c3');
    const R = rng(777);
    ctx.fillStyle = 'rgba(214,164,96,.35)';
    for (let i = 0; i < 60; i++) circle(ctx, R() * 560, R() * 330, 3, 'rgba(214,164,96,.30)');
    rect(ctx, 0, 356, 560, 64, '#b57a42');
    for (let x = 0; x < 560; x += 70) line(ctx, x, 356, x - 24, 420, 'rgba(90,58,32,.5)', 3);
    // sign + bunting
    roundRect(ctx, 168, 24, 208, 52, 14, '#7a3b2e');
    roundRect(ctx, 176, 31, 192, 38, 10, '#a34a36');
    label(ctx, d.has('sign') ? 'BAKFRY' : 'BAKERY', 272, 51, 34, '#ffe9c4');
    const bunt = ['#e2543e', '#ffd23d', '#37c978', '#3d9bc4', '#ff8fb3'];
    for (let i = 0; i < 12; i++) {
      const x = 16 + i * 46, y = 96 + Math.sin(i * 1.1) * 7;
      poly(ctx, [[x, y], [x + 30, y], [x + 15, y + 24]], bunt[i % 5]);
    }
    // window with awning, left
    roundRect(ctx, 26, 128, 128, 142, 10, '#a8dcf2');
    circle(ctx, 58, 160, 16, '#ffd23d');
    cloud(ctx, 112, 158, 0.45);
    poly(ctx, [[26, 270], [70, 218], [112, 244], [154, 216], [154, 270]], '#8fb8a8');
    rect(ctx, 84, 128, 6, 142, '#fff7e8');
    rect(ctx, 26, 194, 128, 6, '#fff7e8');
    for (let i = 0; i < 6; i++) {
      poly(ctx, [[20 + i * 23, 128], [43 + i * 23, 128], [38 + i * 23, 104], [25 + i * 23, 104]], i % 2 ? '#fff7e8' : '#e2543e');
    }
    roundRect(ctx, 40, 282, 100, 16, 6, '#8a6547');
    for (const fx of [58, 84, 110, 130]) {
      circle(ctx, fx, 278, 8, '#ff8fb3');
      circle(ctx, fx, 278, 3.4, '#ffd23d');
    }
    // wall clock
    circle(ctx, 496, 62, 30, '#fff7e8');
    ring(ctx, 496, 62, 30, '#7a3b2e', 6);
    const hourA = d.has('clock') ? -0.5 : 2.4;
    line(ctx, 496, 62, 496 + Math.cos(hourA) * 15, 62 + Math.sin(hourA) * 15, '#33506e', 5);
    line(ctx, 496, 62, 496, 62 - 21, '#33506e', 4);
    circle(ctx, 496, 62, 4, '#e2543e');
    // shelves, right
    for (const sy of [140, 216]) {
      rect(ctx, 330, sy, 210, 10, '#8a6547');
      poly(ctx, [[342, sy + 10], [358, sy + 10], [342, sy + 26]], '#6b4632');
      poly(ctx, [[512, sy + 10], [528, sy + 10], [528, sy + 26]], '#6b4632');
    }
    loaf(ctx, 362, 124, 0.95);
    if (!d.has('loaf')) loaf(ctx, 420, 124, 0.95);
    loaf(ctx, 478, 124, 0.95, '#c47f30');
    jar(ctx, 356, 200, '#e2543e');
    jar(ctx, 398, 200, '#f5a623');
    jar(ctx, 452, 200, d.has('jam') ? '#37c978' : '#c2185b');
    jar(ctx, 504, 200, '#7a4a8c');
    // hanging lamps
    hangingLamp(ctx, 196, 96, true);
    hangingLamp(ctx, 280, 96, !d.has('lamp'));
    hangingLamp(ctx, 364, 96, true, '#1f7a9e');
    // counter with cakes
    rect(ctx, 20, 348, 520, 14, '#7a3b2e');
    rect(ctx, 28, 362, 504, 58, '#a34a36');
    for (let x = 52; x < 520; x += 64) roundRect(ctx, x, 374, 44, 34, 6, 'rgba(255,233,196,.25)');
    const cake = (x, icing, cherry) => {
      ellipse(ctx, x, 348, 46, 8, '#e8ecf5');
      rect(ctx, x - 36, 316, 72, 30, '#f2c48d');
      roundRect(ctx, x - 38, 304, 76, 18, 8, icing);
      for (const dx of [-26, -9, 9, 26]) circle(ctx, x + dx, 320, 6, icing);
      if (cherry) {
        circle(ctx, x, 296, 9, '#d81b3a');
        line(ctx, x + 2, 290, x + 9, 280, '#2e7d46', 3);
        circle(ctx, x - 3, 293, 3, 'rgba(255,255,255,.8)');
      }
    };
    cake(148, '#ff8fb3', !d.has('cherry'));
    cake(268, '#7a4a2e', true);
    // croissant basket + menu board
    poly(ctx, [[330, 348], [404, 348], [394, 316], [340, 316]], '#c98d54');
    for (const [cx, cy] of [[352, 314], [380, 310], [366, 300]]) {
      ellipse(ctx, cx, cy, 17, 10, '#e0a24e', -0.4);
      ellipse(ctx, cx, cy, 10, 6, '#c47f30', -0.4);
    }
    roundRect(ctx, 196, 150, 104, 128, 8, '#33506e');
    label(ctx, 'TODAY', 248, 172, 17, '#ffd23d');
    label(ctx, 'sourdough', 248, 200, 15, '#fff7e8', 600);
    label(ctx, 'plum tart', 248, 226, 15, '#fff7e8', 600);
    label(ctx, 'hot cocoa', 248, 252, 15, '#fff7e8', 600);
    cat(ctx, 478, 332, 1.05, '#4a4f63', d.has('bow') ? null : '#e2543e');
  },
};
