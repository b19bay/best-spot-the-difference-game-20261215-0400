// scenes-b.js — Scene 3 The Glasshouse (9 differences) and Scene 4 The Night
// Train (12). Same contract as scenes-a.js: empty set paints the original.

import { rng, skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, star, label, cat, hangingLamp } from './paint.js';

function leafyPlant(ctx, x, y, s, potColor) {
  poly(ctx, [[x - 20 * s, y], [x + 20 * s, y], [x + 14 * s, y + 30 * s], [x - 14 * s, y + 30 * s]], potColor);
  rect(ctx, x - 22 * s, y - 7 * s, 44 * s, 9 * s, potColor);
  const greens = ['#2e7d46', '#37975a', '#46b06c', '#2e7d46', '#37975a'];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.5;
    ellipse(ctx, x + Math.cos(a) * 26 * s, y - 12 * s + Math.sin(a) * 26 * s, 20 * s, 9 * s, greens[i], a);
  }
}

export const glasshouseScene = {
  id: 'glasshouse',
  title: 'The Glasshouse',
  time: 130,
  diffs: [
    { id: 'sunflower', x: 92, y: 148, r: 44, label: 'the sunflower turned pink' },
    { id: 'hanging', x: 302, y: 92, r: 38, label: 'a hanging plant vanished' },
    { id: 'butterfly', x: 434, y: 122, r: 32, label: 'the butterfly changed colour' },
    { id: 'can', x: 466, y: 336, r: 38, label: 'the watering can turned red' },
    { id: 'pot', x: 212, y: 372, r: 36, label: 'a pot left the row' },
    { id: 'mushroom', x: 352, y: 304, r: 30, label: 'a mushroom popped up' },
    { id: 'label', x: 152, y: 264, r: 38, label: 'the plant label is misspelled' },
    { id: 'cactus', x: 498, y: 206, r: 32, label: 'the cactus flower fell off' },
    { id: 'bird', x: 198, y: 62, r: 30, label: 'the bird on the glass flew off' },
  ],
  paint(ctx, d) {
    skyGradient(ctx, [[0, '#bfe8ff'], [0.6, '#e6f7e9'], [1, '#fdf3d8']]);
    circle(ctx, 492, 58, 30, '#ffd23d');
    circle(ctx, 492, 58, 42, 'rgba(255,210,61,.35)');
    // glass roof panes
    ctx.strokeStyle = 'rgba(70,130,150,.55)';
    ctx.lineWidth = 5;
    for (const x of [70, 160, 250, 340, 430]) line(ctx, x, 0, x - 46, 150, 'rgba(70,130,150,.55)', 5);
    line(ctx, 0, 74, 560, 34, 'rgba(70,130,150,.55)', 5);
    line(ctx, 0, 150, 560, 118, 'rgba(70,130,150,.45)', 4);
    poly(ctx, [[120, 0], [196, 0], [96, 150], [40, 150]], 'rgba(255,255,255,.20)');
    poly(ctx, [[392, 0], [438, 0], [356, 132], [322, 132]], 'rgba(255,255,255,.16)');
    if (!d.has('bird')) {
      ellipse(ctx, 198, 64, 15, 9, '#33506e', -0.3);
      circle(ctx, 212, 56, 7, '#33506e');
      poly(ctx, [[218, 56], [228, 59], [218, 62]], '#f5a623');
      poly(ctx, [[184, 68], [168, 76], [186, 74]], '#33506e');
      line(ctx, 196, 72, 196, 80, '#33506e', 2.5);
      line(ctx, 204, 72, 204, 80, '#33506e', 2.5);
    }
    // back shelf of small plants
    rect(ctx, 24, 252, 512, 10, '#8a6547');
    leafyPlant(ctx, 60, 222, 0.62, '#c46a4a');
    leafyPlant(ctx, 252, 222, 0.62, '#1f7a9e');
    leafyPlant(ctx, 340, 222, 0.62, '#c46a4a');
    leafyPlant(ctx, 428, 222, 0.62, '#7a4a8c');
    // cactus with a flower
    roundRect(ctx, 484, 196, 28, 56, 13, '#2e9e5b');
    roundRect(ctx, 466, 214, 14, 30, 7, '#2e9e5b');
    roundRect(ctx, 516, 208, 14, 34, 7, '#37b06c');
    poly(ctx, [[478, 252], [518, 252], [510, 282], [486, 282]], '#c46a4a');
    if (!d.has('cactus')) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ellipse(ctx, 498 + Math.cos(a) * 9, 192 + Math.sin(a) * 9, 8, 5, '#ff8fb3', a);
      }
      circle(ctx, 498, 192, 6, '#ffd23d');
    }
    // giant sunflower, left
    line(ctx, 92, 262, 92, 168, '#2e7d46', 7);
    ellipse(ctx, 66, 222, 24, 10, '#37975a', -0.6);
    ellipse(ctx, 120, 238, 24, 10, '#46b06c', 0.6);
    const petal = d.has('sunflower') ? '#ff8fb3' : '#ffb340';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ellipse(ctx, 92 + Math.cos(a) * 34, 148 + Math.sin(a) * 34, 17, 8, petal, a);
    }
    circle(ctx, 92, 148, 26, '#7a4a2e');
    const R = rng(99);
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, rr = R() * 20;
      circle(ctx, 92 + Math.cos(a) * rr, 148 + Math.sin(a) * rr, 2.4, '#5a3420');
    }
    // hanging plants from the roof
    const hanging = (x, y) => {
      line(ctx, x, 0, x, y - 16, '#6b4632', 3);
      poly(ctx, [[x - 22, y - 16], [x + 22, y - 16], [x + 14, y + 12], [x - 14, y + 12]], '#1f7a9e');
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * (0.15 + i * 0.14);
        ellipse(ctx, x + Math.cos(a) * 26, y - 8 + Math.sin(a) * 20, 16, 7, i % 2 ? '#37975a' : '#46b06c', a);
      }
    };
    hanging(196, 116);
    if (!d.has('hanging')) hanging(302, 96);
    hanging(404, 126);
    // butterfly
    const wing = d.has('butterfly') ? '#3d9bc4' : '#f57c2e';
    ellipse(ctx, 422, 114, 15, 10, wing, -0.6);
    ellipse(ctx, 446, 114, 15, 10, wing, 0.6);
    ellipse(ctx, 424, 130, 11, 8, wing, 0.5);
    ellipse(ctx, 444, 130, 11, 8, wing, -0.5);
    ellipse(ctx, 434, 122, 4, 13, '#33506e');
    line(ctx, 434, 110, 424, 98, '#33506e', 2.5);
    line(ctx, 434, 110, 444, 98, '#33506e', 2.5);
    // fern bench + label + mushroom
    rect(ctx, 96, 300, 300, 12, '#8a6547');
    rect(ctx, 110, 312, 12, 44, '#6b4632');
    rect(ctx, 370, 312, 12, 44, '#6b4632');
    leafyPlant(ctx, 152, 272, 0.8, '#7a4a8c');
    roundRect(ctx, 118, 248, 68, 30, 5, '#fff7e8');
    label(ctx, d.has('label') ? 'FEPN' : 'FERN', 152, 264, 19, '#33506e');
    leafyPlant(ctx, 246, 272, 0.8, '#c46a4a');
    leafyPlant(ctx, 322, 272, 0.7, '#1f7a9e');
    if (d.has('mushroom')) {
      rect(ctx, 346, 300, 12, 16, '#fff3dd');
      ctx.beginPath();
      ctx.arc(352, 302, 19, Math.PI, 0);
      ctx.fillStyle = '#e2543e';
      ctx.fill();
      circle(ctx, 344, 292, 4, '#fff7e8');
      circle(ctx, 360, 288, 3.4, '#fff7e8');
    }
    // floor + pot row + watering can
    rect(ctx, 0, 388, 560, 32, '#c9a06a');
    for (let x = 0; x < 560; x += 56) line(ctx, x, 388, x, 420, 'rgba(120,84,44,.5)', 3);
    leafyPlant(ctx, 66, 362, 0.72, '#c46a4a');
    leafyPlant(ctx, 140, 362, 0.72, '#1f7a9e');
    if (!d.has('pot')) leafyPlant(ctx, 212, 362, 0.72, '#e2a03e');
    leafyPlant(ctx, 284, 362, 0.72, '#7a4a8c');
    leafyPlant(ctx, 356, 362, 0.72, '#c46a4a');
    const can = d.has('can') ? '#e2543e' : '#1f9e9a';
    roundRect(ctx, 438, 322, 56, 42, 9, can);
    poly(ctx, [[438, 332], [408, 310], [402, 320], [436, 348]], can);
    circle(ctx, 404, 312, 9, can);
    ctx.beginPath();
    ctx.arc(494, 342, 17, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = can;
    ctx.lineWidth = 8;
    ctx.stroke();
    ellipse(ctx, 466, 322, 20, 6, 'rgba(255,255,255,.5)');
    for (const [dx, dy] of [[392, 330], [384, 346], [396, 356]]) circle(ctx, dx, dy, 3.4, '#3d9bc4');
  },
};

export const nightTrainScene = {
  id: 'night-train',
  title: 'The Night Train',
  time: 150,
  diffs: [
    { id: 'moon', x: 74, y: 64, r: 38, label: 'the crescent moon filled in' },
    { id: 'clock', x: 150, y: 116, r: 34, label: 'the station clock hands moved' },
    { id: 'sign', x: 342, y: 56, r: 56, label: 'the sign misspells LINE' },
    { id: 'passenger', x: 270, y: 216, r: 32, label: 'a passenger left their seat' },
    { id: 'suitcase', x: 116, y: 354, r: 36, label: 'the suitcase turned purple' },
    { id: 'signal', x: 518, y: 196, r: 30, label: 'the signal turned red' },
    { id: 'cat', x: 452, y: 332, r: 38, label: 'the bench cat wandered off' },
    { id: 'poster', x: 66, y: 226, r: 36, label: 'the poster sun became a moon' },
    { id: 'lamp', x: 222, y: 140, r: 36, label: 'a platform lamp went out' },
    { id: 'hub', x: 356, y: 320, r: 30, label: 'a wheel hub turned gold' },
    { id: 'star', x: 458, y: 58, r: 28, label: 'the brightest star blinked out' },
    { id: 'book', x: 374, y: 344, r: 30, label: 'the book left the bench' },
  ],
  paint(ctx, d) {
    skyGradient(ctx, [[0, '#101a3d'], [0.55, '#22315e'], [0.8, '#3a4470'], [1, '#4a4a72']]);
    const R = rng(2026);
    for (let i = 0; i < 90; i++) {
      const x = R() * 560, y = R() * 210, r = 0.8 + R() * 1.7;
      circle(ctx, x, y, r, `rgba(255,246,214,${0.45 + R() * 0.55})`);
    }
    if (!d.has('star')) star(ctx, 458, 58, 13, '#fff3b0');
    star(ctx, 262, 40, 8, '#ffe9a8');
    star(ctx, 528, 108, 7, '#ffe9a8');
    // moon: crescent in the original, full in the twin
    circle(ctx, 74, 64, 30, '#f7ead0');
    if (!d.has('moon')) circle(ctx, 92, 54, 26, '#16224a');
    circle(ctx, 62, 76, 6, 'rgba(200,180,140,.6)');
    circle(ctx, 84, 84, 4.4, 'rgba(200,180,140,.6)');
    // station sign
    roundRect(ctx, 238, 34, 208, 44, 12, '#f2f4ff');
    label(ctx, d.has('sign') ? 'NIGHT LINF' : 'NIGHT LINE', 342, 57, 29, '#22315e');
    line(ctx, 262, 34, 262, 8, '#93a3cf', 4);
    line(ctx, 422, 34, 422, 8, '#93a3cf', 4);
    // station building + clock tower, left
    rect(ctx, 18, 168, 118, 176, '#5a4a72');
    poly(ctx, [[8, 168], [146, 168], [77, 128]], '#3a2f52');
    rect(ctx, 122, 84, 56, 92, '#6a5a86');
    poly(ctx, [[114, 84], [186, 84], [150, 48]], '#3a2f52');
    circle(ctx, 150, 116, 27, '#fff7e8');
    ring(ctx, 150, 116, 27, '#22315e', 6);
    const minA = d.has('clock') ? 0.9 : -Math.PI / 2;
    line(ctx, 150, 116, 150 + Math.cos(minA) * 19, 116 + Math.sin(minA) * 19, '#22315e', 4);
    line(ctx, 150, 116, 138, 128, '#22315e', 5);
    circle(ctx, 150, 116, 4, '#e2543e');
    // poster on the station wall
    roundRect(ctx, 34, 188, 64, 76, 5, '#f7ead0');
    rect(ctx, 40, 194, 52, 44, '#3d9bc4');
    if (d.has('poster')) {
      circle(ctx, 66, 216, 13, '#f7ead0');
      circle(ctx, 74, 210, 11, '#3d9bc4');
    } else {
      circle(ctx, 66, 216, 13, '#ffd23d');
    }
    label(ctx, 'SEASIDE', 66, 252, 12, '#22315e');
    rect(ctx, 104, 196, 22, 30, '#ffe9a8');
    rect(ctx, 104, 240, 22, 30, '#ffe9a8');
    rect(ctx, 52, 292, 30, 52, '#3a2f52');
    circle(ctx, 76, 320, 3.4, '#ffd23d');
    // the train: two carriages
    const carriage = (x, w, body) => {
      roundRect(ctx, x, 178, w, 118, 14, body);
      rect(ctx, x, 178, w, 16, 'rgba(255,255,255,.22)');
      rect(ctx, x, 268, w, 12, '#ffd23d');
    };
    carriage(158, 196, '#1f7a9e');
    carriage(362, 178, '#256f96');
    rect(ctx, 350, 196, 16, 100, '#173f57');
    const win = (x, passenger) => {
      roundRect(ctx, x, 198, 42, 44, 8, '#ffe9a8');
      if (passenger) {
        circle(ctx, x + 21, 220, 10, '#33506e');
        ellipse(ctx, x + 21, 242, 13, 9, '#33506e');
      }
      line(ctx, x + 21, 198, x + 21, 242, 'rgba(51,80,110,.5)', 3);
    };
    win(176, true);
    win(232, !d.has('passenger'));
    win(288, false);
    win(380, true);
    win(436, false);
    win(492, true);
    label(ctx, '★ 7', 256, 262, 20, '#dff2ff');
    const wheel = (x, hub) => {
      circle(ctx, x, 320, 21, '#22242e');
      circle(ctx, x, 320, 13, '#4a4f63');
      circle(ctx, x, 320, 6, hub);
    };
    wheel(196, '#c9d4e8');
    wheel(308, '#c9d4e8');
    wheel(356, d.has('hub') ? '#ffd23d' : '#c9d4e8');
    wheel(492, '#c9d4e8');
    rect(ctx, 150, 336, 398, 7, '#93a3cf');
    for (let x = 158; x < 548; x += 30) rect(ctx, x, 343, 16, 6, '#5a4632');
    // signal gantry, right
    rect(ctx, 514, 168, 8, 168, '#4a4f63');
    roundRect(ctx, 502, 158, 32, 76, 9, '#22242e');
    circle(ctx, 518, 178, 10, d.has('signal') ? '#ff4757' : '#5a2028');
    circle(ctx, 518, 210, 10, d.has('signal') ? '#14532d' : '#2ee66b');
    // platform lamps
    hangingLamp(ctx, 222, 122, !d.has('lamp'), '#22315e');
    hangingLamp(ctx, 470, 122, true, '#22315e');
    // platform + luggage + bench
    rect(ctx, 0, 352, 560, 68, '#6a5a86');
    rect(ctx, 0, 352, 560, 9, '#ffd23d');
    for (let x = 0; x < 560; x += 64) line(ctx, x, 361, x - 18, 420, 'rgba(40,30,60,.55)', 3);
    const caseColor = d.has('suitcase') ? '#8e44ad' : '#a86a3a';
    roundRect(ctx, 84, 330, 64, 46, 8, caseColor);
    rect(ctx, 84, 348, 64, 8, 'rgba(0,0,0,.28)');
    line(ctx, 104, 330, 104, 318, '#4a3421', 5);
    line(ctx, 128, 330, 128, 318, '#4a3421', 5);
    line(ctx, 104, 318, 128, 318, '#4a3421', 5);
    roundRect(ctx, 158, 344, 44, 32, 7, '#1f9e9a');
    rect(ctx, 158, 356, 44, 6, 'rgba(0,0,0,.25)');
    // bench with book and cat
    rect(ctx, 344, 352, 168, 11, '#8a6547');
    rect(ctx, 344, 322, 168, 10, '#8a6547');
    rect(ctx, 344, 336, 168, 8, '#75543a');
    rect(ctx, 354, 363, 10, 26, '#4a3421');
    rect(ctx, 492, 363, 10, 26, '#4a3421');
    if (!d.has('book')) {
      roundRect(ctx, 358, 334, 34, 18, 3, '#e2543e');
      rect(ctx, 373, 334, 4, 18, '#fff7e8');
    }
    if (!d.has('cat')) cat(ctx, 452, 330, 0.95, '#2e3247', '#ffd23d');
    // puddle of lamplight
    ellipse(ctx, 262, 396, 74, 10, 'rgba(255,214,120,.30)');
    ellipse(ctx, 470, 396, 60, 9, 'rgba(255,214,120,.26)');
  },
};
