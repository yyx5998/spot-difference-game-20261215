// The four scenes. Each scene paints itself twice: once plain, and once
// with a set of difference ids switched on. A difference is one small,
// fair change — a colour swapped, an object missing, a flag flipped —
// and its x/y/r is where a player's click has to land.

import {
  skyGradient, circle, ellipse, roundRect, triangle, line, cloud, sun,
  star, gull, flag, flower, lantern, pineTree, cat, boat, house, windowLit,
} from './paint.js';

function harbourAtDawn(ctx, alt) {
  skyGradient(ctx, [[0, '#f7c98b'], [0.45, '#f9e3bb'], [0.62, '#bfe0da'], [1, '#7fb8ad']]);
  sun(ctx, alt.has('sun') ? 446 : 478, 86, 30, alt.has('sun') ? '#ff9e45' : '#ffd98a', alt.has('sun') ? 'rgba(255,150,70,0.6)' : 'rgba(255,205,120,0.55)');
  cloud(ctx, 52, 58, 1, 'rgba(255,246,230,0.92)');
  cloud(ctx, 238, 40, 0.75, 'rgba(255,246,230,0.85)');
  if (!alt.has('cloud')) cloud(ctx, 372, 118, 0.6, 'rgba(255,246,230,0.8)');
  gull(ctx, 150, 104, 1, '#4a5a63');
  gull(ctx, 196, 128, 0.8, '#4a5a63');
  if (!alt.has('gull')) gull(ctx, 322, 84, 0.9, '#4a5a63');

  // distant headland and sea
  ellipse(ctx, 60, 268, 190, 34, '#8fb8a4');
  ctx.fillStyle = '#5d9c96';
  ctx.fillRect(0, 262, 560, 158);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.5;
  for (const [x, y, w] of [[40, 300, 46], [150, 330, 60], [300, 306, 52], [430, 344, 64], [90, 368, 54], [360, 384, 70]]) {
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.55);
    ctx.stroke();
  }

  // lighthouse on the point
  const lx = 96;
  triangle(ctx, lx - 52, 286, lx + 58, 286, lx + 6, 238, '#7d9b8a');
  for (let i = 0; i < 4; i++) {
    const w = 34 - i * 3;
    roundRect(ctx, lx - w / 2, 238 - i * 30, w, 30, 2, i % 2 === 0 ? '#f4ede0' : (alt.has('stripe') && i === 1 ? '#2e7d8c' : '#c8552e'));
  }
  roundRect(ctx, lx - 21, 116, 42, 7, 3, '#33424e');
  roundRect(ctx, lx - 15, 92, 30, 25, 3, '#33424e');
  circle(ctx, lx, 104, 8, '#ffe9a8');
  triangle(ctx, lx - 20, 93, lx + 20, 93, lx, 70, '#c8552e');
  // sun glitter and boat reflections on the water
  ctx.fillStyle = 'rgba(255,217,138,0.35)';
  for (const [x, y, w] of [[452, 286, 34], [466, 306, 44], [448, 328, 38], [470, 352, 48]]) {
    ellipse(ctx, x, y, w / 2, 3.5, 'rgba(255,217,138,0.35)');
  }
  ellipse(ctx, 268, 348, 34, 5, 'rgba(60,80,90,0.30)');
  ellipse(ctx, 428, 314, 24, 4, 'rgba(60,80,90,0.28)');
  flag(ctx, lx, 76, alt.has('flag') ? '#2e7d8c' : '#d9a441');

  // boats
  boat(ctx, 268, 322, '#8a5a34', alt.has('sail') ? '#e2703a' : '#fdf6e9', 1);
  boat(ctx, 428, 296, '#5d7d8c', '#fdf6e9', 0.72);
  if (!alt.has('boat')) boat(ctx, 512, 348, '#a4442c', '#f3d9b8', 0.55);

  // quay, crates, barrels, cat
  ctx.fillStyle = '#c9b18c';
  ctx.fillRect(0, 384, 560, 36);
  ctx.fillStyle = '#b89a6e';
  for (let x = 8; x < 560; x += 56) ctx.fillRect(x, 384, 3, 36);
  roundRect(ctx, 178, 356, 34, 30, 3, '#a97c50');
  roundRect(ctx, 184, 330, 28, 27, 3, '#bc8a5a');
  line(ctx, 184, 330, 212, 357, '#8a6238', 2.5);
  line(ctx, 212, 330, 184, 357, '#8a6238', 2.5);
  ellipse(ctx, 238, 372, 13, 16, '#7d5a3a');
  ellipse(ctx, 238, 358, 13, 5, '#97744c');
  if (!alt.has('cat')) cat(ctx, 330, 384, '#3c4650', 1);
  flower(ctx, 470, 384, '#e2703a', '#ffd98a', 1.1);
  flower(ctx, 496, 388, '#d96a8a', '#fff3d6', 0.95);
  if (!alt.has('flower')) flower(ctx, 522, 384, '#7d6fc4', '#ffd98a', 1.05);
}

function gardenTeaParty(ctx, alt) {
  skyGradient(ctx, [[0, '#bfe3f2'], [0.55, '#e8f4dc'], [1, '#cfe8b8']]);
  sun(ctx, 76, 70, 27, '#ffe29a', 'rgba(255,225,150,0.5)');
  cloud(ctx, 300, 52, 0.9, 'rgba(255,255,255,0.95)');
  if (!alt.has('cloud')) cloud(ctx, 452, 92, 0.65, 'rgba(255,255,255,0.9)');

  // lawn and path
  ctx.fillStyle = '#8fc97a';
  ctx.fillRect(0, 268, 560, 152);
  ellipse(ctx, 280, 420, 330, 74, '#7cb968');
  ctx.fillStyle = '#e8d9b0';
  ctx.beginPath();
  ctx.moveTo(238, 420);
  ctx.lineTo(286, 300);
  ctx.lineTo(322, 300);
  ctx.lineTo(392, 420);
  ctx.closePath();
  ctx.fill();

  // fence
  ctx.fillStyle = '#f4ede0';
  for (let x = 6; x < 560; x += 34) {
    if (x > 250 && x < 340) continue;
    ctx.beginPath();
    ctx.moveTo(x, 292);
    ctx.lineTo(x + 7, 278);
    ctx.lineTo(x + 14, 292);
    ctx.lineTo(x + 14, 322);
    ctx.lineTo(x, 322);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillRect(0, 298, 560, 6);

  // apple tree
  roundRect(ctx, 96, 210, 17, 96, 7, '#7d5a3a');
  line(ctx, 104, 232, 66, 196, '#7d5a3a', 8);
  line(ctx, 106, 224, 146, 190, '#7d5a3a', 8);
  for (const [x, y, r] of [[104, 148, 62], [58, 182, 42], [152, 182, 44], [104, 196, 48]]) {
    circle(ctx, x, y, r, '#5da354');
  }
  for (const [x, y, r] of [[86, 132, 40], [132, 160, 36]]) circle(ctx, x, y, r, '#6fb463');
  const apples = [[70, 150], [118, 122], [150, 178], [88, 196], [134, 206], [52, 196]];
  apples.forEach(([x, y], i) => {
    if (alt.has('apple') && i === 1) return;
    circle(ctx, x, y, 7, alt.has('apple-colour') && i === 3 ? '#f2c94c' : '#d64541');
    line(ctx, x, y - 7, x + 2, y - 12, '#5d7d3a', 2);
  });

  // tea table
  ellipse(ctx, 392, 322, 96, 20, 'rgba(60,90,50,0.25)');
  roundRect(ctx, 384, 322, 14, 52, 4, '#8a6238');
  ellipse(ctx, 391, 318, 104, 24, '#fdf6e9');
  ellipse(ctx, 391, 312, 104, 24, alt.has('cloth') ? '#f6c9d4' : '#ffffff');
  // teapot
  ellipse(ctx, 356, 292, 27, 21, alt.has('teapot') ? '#2e7d8c' : '#c8552e');
  circle(ctx, 356, 272, 6, '#8a3b1e');
  triangle(ctx, 380, 292, 404, 278, 382, 302, alt.has('teapot') ? '#2e7d8c' : '#c8552e');
  ctx.strokeStyle = alt.has('teapot') ? '#2e7d8c' : '#c8552e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(328, 292, 13, Math.PI * 0.55, Math.PI * 1.5);
  ctx.stroke();
  // cups and cake
  for (const [x, c] of [[420, '#7d6fc4'], [452, '#d96a8a']]) {
    roundRect(ctx, x - 12, 300, 24, 14, 4, c);
    ellipse(ctx, x, 300, 12, 4, '#6b4a2f');
  }
  if (!alt.has('cake')) {
    roundRect(ctx, 388, 296, 34, 16, 3, '#f6c9d4');
    roundRect(ctx, 388, 290, 34, 8, 3, '#ffffff');
    circle(ctx, 405, 286, 5, '#d64541');
  }
  // chairs
  for (const x of [282, 496]) {
    roundRect(ctx, x - 20, 330, 40, 10, 4, '#a97c50');
    roundRect(ctx, x - 20, 292, 8, 44, 3, '#a97c50');
    roundRect(ctx, x + 12, 292, 8, 44, 3, '#a97c50');
    roundRect(ctx, x - 20, 292, 40, 9, 4, '#bc8a5a');
    line(ctx, x - 16, 340, x - 16, 378, '#8a6238', 5);
    line(ctx, x + 16, 340, x + 16, 378, '#8a6238', 5);
  }

  // bunting strung from the tree to the fence corner
  ctx.strokeStyle = 'rgba(90,70,50,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 168);
  ctx.quadraticCurveTo(340, 226, 536, 252);
  ctx.stroke();
  const buntColours = ['#e2703a', '#f2c94c', '#7d6fc4', '#d96a8a', '#2e7d8c'];
  for (let i = 0; i < 9; i++) {
    const t = 0.06 + i * 0.11;
    const x = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 340 + t * t * 536;
    const y = (1 - t) * (1 - t) * 168 + 2 * (1 - t) * t * 226 + t * t * 252;
    triangle(ctx, x - 10, y, x + 10, y + 2, x, y + 22, buntColours[i % buntColours.length]);
  }

  // flowers, butterfly, watering can, cat
  const blooms = [[36, 368, '#e2703a'], [66, 392, '#d96a8a'], [150, 376, '#7d6fc4'], [196, 398, '#f2c94c'], [470, 396, '#e2703a'], [520, 372, '#d96a8a']];
  blooms.forEach(([x, y, c], i) => {
    if (alt.has('flower') && i === 2) return;
    flower(ctx, x, y, c, '#fff3d6', 1.1);
  });
  if (!alt.has('butterfly')) {
    ellipse(ctx, 226, 150, 13, 8, '#7d6fc4');
    ellipse(ctx, 252, 150, 13, 8, '#9a8ad4');
    ellipse(ctx, 239, 156, 4, 11, '#3c4650');
  }
  roundRect(ctx, 206, 352, 30, 24, 5, alt.has('can') ? '#d64541' : '#2e7d8c');
  triangle(ctx, 236, 358, 258, 344, 238, 370, alt.has('can') ? '#d64541' : '#2e7d8c');
  cat(ctx, 128, 392, '#e8e2d4', 0.95);
}

function nightMarket(ctx, alt) {
  skyGradient(ctx, [[0, '#1d2440'], [0.6, '#33406b'], [1, '#5a4a72']]);
  const stars = [[40, 40], [110, 76], [180, 34], [250, 64], [330, 30], [420, 58], [500, 36], [70, 120], [520, 110], [290, 100]];
  stars.forEach(([x, y], i) => {
    if (alt.has('star') && i === 4) return;
    star(ctx, x, y, i % 3 === 0 ? 6 : 4, '#ffe9a8');
  });
  circle(ctx, 486, 66, 26, '#f7ead0');
  if (!alt.has('moon')) circle(ctx, 474, 58, 23, '#232c4c');

  // rooftops silhouette
  ctx.fillStyle = '#252d4a';
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(70, 168); ctx.lineTo(140, 210); ctx.lineTo(210, 176);
  ctx.lineTo(300, 210); ctx.lineTo(380, 164); ctx.lineTo(460, 210);
  ctx.lineTo(520, 180); ctx.lineTo(560, 206); ctx.lineTo(560, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  // string of lanterns
  ctx.strokeStyle = 'rgba(20,16,30,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, 96);
  ctx.quadraticCurveTo(280, 168, 566, 88);
  ctx.stroke();
  const stringLanterns = [[70, 118], [150, 134], [232, 142], [316, 140], [398, 128], [478, 108]];
  stringLanterns.forEach(([x, y], i) => {
    if (alt.has('lantern') && i === 2) return;
    lantern(ctx, x, y + 20, i % 2 ? '#e2703a' : '#d64541', 'rgba(255,170,80,0.35)');
  });

  // stalls
  const stall = (x, awning, goods) => {
    roundRect(ctx, x - 78, 300, 156, 92, 4, '#4a3550');
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#f4ede0' : awning;
      ctx.beginPath();
      ctx.moveTo(x - 88 + i * 30, 262);
      ctx.lineTo(x - 58 + i * 30, 262);
      ctx.lineTo(x - 50 + i * 30, 292);
      ctx.lineTo(x - 80 + i * 30, 292);
      ctx.closePath();
      ctx.fill();
    }
    roundRect(ctx, x - 84, 330, 168, 12, 3, '#7d5a3a');
    goods(x);
  };
  stall(118, '#c8552e', (x) => {
    for (let i = 0; i < 5; i++) circle(ctx, x - 52 + i * 26, 322, 11, ['#f2c94c', '#e2703a', '#d64541', '#f2c94c', '#e2703a'][i]);
    for (let i = 0; i < 4; i++) circle(ctx, x - 39 + i * 26, 306, 10, '#f6a83c');
    roundRect(ctx, x - 62, 352, 34, 30, 3, '#8a6238');
    if (!alt.has('crate')) roundRect(ctx, x + 26, 352, 34, 30, 3, '#97744c');
  });
  stall(400, alt.has('awning') ? '#2e7d8c' : '#7d6fc4', (x) => {
    for (let i = 0; i < 4; i++) {
      ellipse(ctx, x - 54 + i * 36, 320, 15, 9, '#f4ede0');
      ellipse(ctx, x - 54 + i * 36, 317, 12, 5, '#c8552e');
    }
    lantern(ctx, x - 66, 300, '#d9a441', 'rgba(255,190,90,0.4)');
    if (!alt.has('lamp')) lantern(ctx, x + 66, 300, '#d96a8a', 'rgba(255,150,170,0.35)');
    cat(ctx, x + 8, 378, '#2c3242', 0.9);
  });

  // sign board and bunting
  roundRect(ctx, 238, 238, 84, 34, 5, alt.has('sign') ? '#2e7d8c' : '#c8552e');
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(alt.has('sign-text') ? 'TEA' : 'EAT', 280, 261);
  line(ctx, 252, 238, 252, 214, '#1c2138', 3);
  line(ctx, 308, 238, 308, 214, '#1c2138', 3);

  ctx.fillStyle = '#3a3050';
  ctx.fillRect(0, 392, 560, 28);
  ellipse(ctx, 150, 406, 90, 8, 'rgba(255,190,110,0.18)');
  ellipse(ctx, 410, 406, 90, 8, 'rgba(255,190,110,0.18)');
}

function snowyVillage(ctx, alt) {
  skyGradient(ctx, [[0, '#a8c6e0'], [0.55, '#d8e8f2'], [1, '#f2f6f9']]);
  sun(ctx, 492, 64, 24, '#fff0c0', 'rgba(255,240,190,0.5)');
  cloud(ctx, 60, 56, 0.9, 'rgba(255,255,255,0.95)');
  if (!alt.has('cloud')) cloud(ctx, 268, 38, 0.7, 'rgba(255,255,255,0.9)');

  // hills
  ellipse(ctx, 90, 330, 260, 90, '#eef4f8');
  ellipse(ctx, 480, 340, 280, 96, '#e4eef5');
  ctx.fillStyle = '#f7fafc';
  ctx.fillRect(0, 348, 560, 72);

  // houses
  house(ctx, 118, 330, '#f0dcc0', '#a4442c', 1);
  windowLit(ctx, 92, 296, '#ffd98a');
  windowLit(ctx, 146, 296, alt.has('window') ? '#5a6a72' : '#ffd98a');
  roundRect(ctx, 150, 214, 16, 34, 2, '#8a5a4a');
  if (!alt.has('smoke')) {
    circle(ctx, 158, 196, 9, 'rgba(255,255,255,0.85)');
    circle(ctx, 166, 178, 12, 'rgba(255,255,255,0.7)');
    circle(ctx, 178, 158, 15, 'rgba(255,255,255,0.55)');
  }
  triangle(ctx, 60, 276, 176, 276, 118, 232, '#ffffff');

  house(ctx, 330, 322, '#d8e4ee', alt.has('roof') ? '#2e7d8c' : '#5d7d8c', 0.88);
  windowLit(ctx, 330, 290, '#ffd98a', 0.9);
  if (!alt.has('roof')) triangle(ctx, 278, 274, 382, 274, 330, 236, '#ffffff');

  house(ctx, 478, 336, '#f6e3d4', '#7d6fc4', 0.78);
  windowLit(ctx, 478, 308, '#ffd98a', 0.8);
  triangle(ctx, 434, 292, 522, 292, 478, 260, '#ffffff');

  // pines
  pineTree(ctx, 228, 344, 1.05, '#3e6b57', true);
  pineTree(ctx, 268, 352, 0.8, '#487a63', true);
  if (!alt.has('pine')) pineTree(ctx, 44, 356, 0.9, '#3e6b57', true);
  pineTree(ctx, 536, 352, 0.95, '#487a63', true);

  // snowman
  ellipse(ctx, 196, 398, 30, 7, 'rgba(140,170,200,0.35)');
  circle(ctx, 196, 382, 21, '#ffffff');
  circle(ctx, 196, 350, 15, '#ffffff');
  circle(ctx, 196, 326, 11, '#ffffff');
  triangle(ctx, 196, 326, 216, 330, 196, 332, '#e2703a');
  circle(ctx, 192, 322, 1.8, '#22303c');
  circle(ctx, 200, 322, 1.8, '#22303c');
  roundRect(ctx, 184, 306, 24, 6, 2, alt.has('hat') ? '#d64541' : '#33424e');
  roundRect(ctx, 188, 290, 16, 17, 2, alt.has('hat') ? '#d64541' : '#33424e');
  line(ctx, 184, 348, 158, 330, '#7d5a3a', 4);
  if (!alt.has('arm')) line(ctx, 208, 348, 234, 328, '#7d5a3a', 4);
  circle(ctx, 196, 348, 2.6, '#33424e');
  circle(ctx, 196, 358, 2.6, '#33424e');
  if (!alt.has('scarf')) {
    roundRect(ctx, 183, 334, 26, 8, 4, '#c8552e');
    roundRect(ctx, 202, 340, 9, 20, 3, '#c8552e');
  }

  // sled and lantern post
  ctx.strokeStyle = '#a4442c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(360, 396);
  ctx.lineTo(440, 396);
  ctx.quadraticCurveTo(456, 396, 452, 382);
  ctx.stroke();
  roundRect(ctx, 368, 378, 66, 9, 4, '#c46a4a');
  line(ctx, 378, 387, 378, 396, '#8a5a3a', 4);
  line(ctx, 422, 387, 422, 396, '#8a5a3a', 4);
  if (!alt.has('gift')) {
    roundRect(ctx, 388, 352, 30, 27, 3, '#2e7d8c');
    line(ctx, 403, 352, 403, 379, '#f2c94c', 4);
    line(ctx, 388, 365, 418, 365, '#f2c94c', 4);
  }
  line(ctx, 84, 402, 84, 336, '#33424e', 5);
  lantern(ctx, 84, 322, '#d9a441', 'rgba(255,200,100,0.45)');

  // falling snow
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  const flakes = [[30, 130], [90, 170], [150, 110], [210, 150], [270, 120], [330, 170], [390, 110], [450, 150], [520, 180], [120, 220], [420, 220], [240, 210]];
  flakes.forEach(([x, y], i) => {
    if (alt.has('flake') && i === 5) return;
    circle(ctx, x, y, 3, 'rgba(255,255,255,0.92)');
  });
}

export const SCENES = [
  {
    name: 'Harbour at Dawn',
    note: 'Gulls, sails and one very patient cat.',
    draw: harbourAtDawn,
    diffs: [
      { id: 'sun', x: 465, y: 86, r: 44, label: 'the sun turned orange' },
      { id: 'cloud', x: 398, y: 118, r: 40, label: 'a cloud vanished' },
      { id: 'gull', x: 322, y: 84, r: 30, label: 'a gull flew off' },
      { id: 'stripe', x: 96, y: 223, r: 30, label: 'a lighthouse stripe changed colour' },
      { id: 'flag', x: 110, y: 62, r: 32, label: 'the flag changed colour' },
      { id: 'sail', x: 282, y: 296, r: 42, label: 'a sail turned orange' },
      { id: 'cat', x: 330, y: 378, r: 34, label: 'the cat slipped away' },
    ],
  },
  {
    name: 'Garden Tea Party',
    note: 'Tea is poured. Something is off with the cake.',
    draw: gardenTeaParty,
    diffs: [
      { id: 'cloud', x: 478, y: 92, r: 38, label: 'a cloud vanished' },
      { id: 'apple', x: 118, y: 122, r: 26, label: 'an apple was picked' },
      { id: 'apple-colour', x: 88, y: 196, r: 26, label: 'an apple turned gold' },
      { id: 'cloth', x: 391, y: 312, r: 30, label: 'the tablecloth turned pink' },
      { id: 'teapot', x: 356, y: 290, r: 32, label: 'the teapot changed colour' },
      { id: 'cake', x: 405, y: 298, r: 26, label: 'the cake was eaten' },
      { id: 'butterfly', x: 239, y: 152, r: 34, label: 'the butterfly fluttered off' },
    ],
  },
  {
    name: 'Night Market',
    note: 'Lanterns, dumplings and a sign that lies.',
    draw: nightMarket,
    diffs: [
      { id: 'moon', x: 486, y: 66, r: 38, label: 'the moon filled in' },
      { id: 'star', x: 330, y: 30, r: 24, label: 'a star went out' },
      { id: 'lantern', x: 232, y: 162, r: 36, label: 'a lantern went missing' },
      { id: 'awning', x: 400, y: 276, r: 52, label: 'an awning changed colour' },
      { id: 'sign-text', x: 280, y: 255, r: 40, label: 'the sign changed its mind' },
      { id: 'crate', x: 161, y: 367, r: 32, label: 'a crate vanished' },
      { id: 'lamp', x: 466, y: 300, r: 36, label: 'a pink lamp disappeared' },
    ],
  },
  {
    name: 'Snowy Village',
    note: 'Smoke, snowmen and one missing scarf.',
    draw: snowyVillage,
    diffs: [
      { id: 'smoke', x: 166, y: 178, r: 40, label: 'the chimney smoke stopped' },
      { id: 'window', x: 146, y: 296, r: 28, label: 'a window went dark' },
      { id: 'roof', x: 330, y: 252, r: 44, label: 'the snow slid off a roof' },
      { id: 'pine', x: 44, y: 306, r: 42, label: 'a pine tree vanished' },
      { id: 'hat', x: 196, y: 300, r: 30, label: 'the snowman changed hats' },
      { id: 'scarf', x: 196, y: 344, r: 32, label: 'the scarf blew away' },
      { id: 'gift', x: 403, y: 365, r: 34, label: 'the gift fell off the sled' },
    ],
  },
];
