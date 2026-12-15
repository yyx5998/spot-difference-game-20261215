// Small canvas painting helpers shared by every scene.
// Each helper draws one recognisable thing — a cloud, a lantern, a cat —
// so the scenes in scenes.js read like a list of objects on a stage.

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, 420);
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 22], [24, -6, 27], [52, 0, 20], [26, 8, 24]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function sun(ctx, x, y, r, colour, glow) {
  const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  circle(ctx, x, y, r, colour);
}

export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function gull(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function flag(ctx, x, y, colour, flip = 1) {
  line(ctx, x, y - 34, x, y + 6, '#6b4a2f', 3);
  triangle(ctx, x, y - 34, x + 30 * flip, y - 26, x, y - 17, colour);
}

export function flower(ctx, x, y, petal, centre, scale = 1) {
  line(ctx, x, y + 16 * scale, x, y, '#3e7d44', 2.5 * scale);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    circle(ctx, x + Math.cos(a) * 7 * scale, y - 4 * scale + Math.sin(a) * 7 * scale, 5.5 * scale, petal);
  }
  circle(ctx, x, y - 4 * scale, 4.5 * scale, centre);
}

export function lantern(ctx, x, y, colour, glowColour) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, 44);
  g.addColorStop(0, glowColour);
  g.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 44, y - 44, 88, 88);
  ellipse(ctx, x, y, 15, 19, colour);
  ctx.strokeStyle = 'rgba(120,40,20,0.45)';
  ctx.lineWidth = 1.4;
  for (const dx of [-9, -4.5, 0, 4.5, 9]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(dx) + 2, 19, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - 7, y - 23, 14, 5, 2, '#7a3b1e');
  roundRect(ctx, x - 7, y + 18, 14, 5, 2, '#7a3b1e');
  line(ctx, x, y + 23, x, y + 34, '#c8552e', 2.5);
}

export function pineTree(ctx, x, y, scale, colour, snow = false) {
  roundRect(ctx, x - 4 * scale, y - 18 * scale, 8 * scale, 20 * scale, 2, '#6b4a2f');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * scale;
    const top = y - (96 - i * 26) * scale;
    triangle(ctx, x - w / 2, top + 40 * scale, x + w / 2, top + 40 * scale, x, top, colour);
    if (snow) triangle(ctx, x - w / 4, top + 20 * scale, x + w / 4, top + 20 * scale, x, top, '#f4f8fb');
  }
}

export function cat(ctx, x, y, colour, scale = 1) {
  ellipse(ctx, x, y, 17 * scale, 12 * scale, colour);
  circle(ctx, x + 15 * scale, y - 9 * scale, 9.5 * scale, colour);
  triangle(ctx, x + 8 * scale, y - 16 * scale, x + 12 * scale, y - 24 * scale, x + 15 * scale, y - 15 * scale, colour);
  triangle(ctx, x + 16 * scale, y - 17 * scale, x + 21 * scale, y - 24 * scale, x + 23 * scale, y - 14 * scale, colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 4.5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 18 * scale, y - 4 * scale, 11 * scale, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  circle(ctx, x + 18 * scale, y - 10 * scale, 1.6 * scale, '#22303c');
}

export function boat(ctx, x, y, hull, sail, scale = 1) {
  line(ctx, x, y - 58 * scale, x, y, '#6b4a2f', 3.5 * scale);
  triangle(ctx, x + 3 * scale, y - 56 * scale, x + 3 * scale, y - 8 * scale, x + 34 * scale, y - 8 * scale, sail);
  triangle(ctx, x - 3 * scale, y - 50 * scale, x - 3 * scale, y - 8 * scale, x - 26 * scale, y - 8 * scale, sail);
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 40 * scale, y);
  ctx.lineTo(x + 40 * scale, y);
  ctx.lineTo(x + 28 * scale, y + 17 * scale);
  ctx.lineTo(x - 28 * scale, y + 17 * scale);
  ctx.closePath();
  ctx.fill();
}

export function house(ctx, x, y, wall, roof, scale = 1) {
  roundRect(ctx, x - 42 * scale, y - 58 * scale, 84 * scale, 58 * scale, 3, wall);
  triangle(ctx, x - 52 * scale, y - 56 * scale, x + 52 * scale, y - 56 * scale, x, y - 96 * scale, roof);
  roundRect(ctx, x - 10 * scale, y - 34 * scale, 20 * scale, 34 * scale, 8 * scale, '#6b4a2f');
  circle(ctx, x + 5 * scale, y - 17 * scale, 2.2 * scale, '#d9a441');
}

export function windowLit(ctx, x, y, colour, scale = 1) {
  roundRect(ctx, x - 9 * scale, y - 11 * scale, 18 * scale, 22 * scale, 2, colour);
  line(ctx, x, y - 11 * scale, x, y + 11 * scale, '#6b4a2f', 2);
  line(ctx, x - 9 * scale, y, x + 9 * scale, y, '#6b4a2f', 2);
}
