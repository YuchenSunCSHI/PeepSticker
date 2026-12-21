export function layer() {
  const canvas = document.createElement('canvas');
  canvas.width = 1800;
  canvas.height = 3200;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  return ctx;
}

function gradient(g, colors) {
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

function glow(ctx, x, y, rx, ry, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(rx, ry);
  ctx.fillStyle = gradient(ctx.createRadialGradient(0, 0, 0, 0, 0, 1), [color, color.slice(0, 7) + '00']);
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

function treeLine(ctx, random) {
  ctx.fillStyle = gradient(ctx.createLinearGradient(0, 0, 0, 1140),
    ['#753b16', '#af6326', '#a44a16', '#59200f', '#2d0f09']);
  ctx.fillRect(0, 0, 900, 1600);
  const trees = layer();
  for (let i = 0; i < 32; i++) {
    const x = random() * 1000;
    trees.strokeStyle = i % 3 ? '#35100977' : '#ffb32b88';
    trees.lineWidth = 20 + random() * 80;
    trees.beginPath();
    trees.moveTo(x, 1020);
    trees.lineTo(x + random() * 370 - 110, -90);
    trees.stroke();
  }
  for (let i = 0; i < 420; i++) {
    const x = random() * 1040 - 70, y = random() ** 2 * 900;
    trees.fillStyle = ['#ffc43b90', '#fee09370', '#ff790f88', '#58170588', '#451609aa'][i % 5];
    trees.beginPath();
    trees.arc(x, y, 12 + random() * 90, 0, 2 * Math.PI);
    trees.fill();
  }
  ctx.filter = 'blur(68px)';
  ctx.drawImage(trees.canvas, 0, 0, 900, 1600);
  ctx.filter = 'none';
  glow(ctx, 306, 392, 630, 640, '#592416b0');
  glow(ctx, 810, 140, 702, 990, '#ffb52bdf');
  const rays = layer();
  for (let i = 0; i < 37; i++) {
    const start = 720 + random() * 290;
    const end = start - 320 - random() * 540;
    rays.fillStyle = gradient(rays.createLinearGradient(0, 0, 0, 950), ['#fff5b22b', '#ffdd7414', '#ffdd7400']);
    rays.beginPath();
    rays.moveTo(start, -10);
    rays.lineTo(end, 1000);
    rays.lineTo(end + random() * 104, 1000);
    rays.closePath();
    rays.fill();
  }
  ctx.filter = 'blur(17px)';
  ctx.drawImage(rays.canvas, 0, 0, 900, 1600);
  ctx.filter = 'none';
  glow(ctx, 819, 54, 340, 432, '#fffac9fe');
  for (let i = 0; i < 178; i++) {
    const x = random() * 900, y = random() ** 2 * 850;
    const size = 5 + random() ** 2 * 49;
    glow(ctx, x, y, size, size, i % 2 ? '#fff9ba66' : '#ffb62970');
  }
  for (let i = 0; i < 680; i++) {
    const x = random() * 900, y = random() * 1070;
    const size = 0.6 + random() ** 6 * 3.6;
    glow(ctx, x, y, size, size, i % 5 ? '#ffe59199' : '#fff5d5ed');
  }
}

// Split each lobe into lit and shaded facets; the veins follow its midrib.
function maple(ctx, x, y, size, aspect, angle, palette, random) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size * aspect);
  ctx.strokeStyle = palette[0];
  ctx.lineWidth = .029;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(0, .42, .22, .71);
  ctx.stroke();
  for (const lobe of [-2, 2, -1, 1, 0]) {
    ctx.save();
    ctx.rotate(lobe * .87);
    const length = (1.18 - Math.abs(lobe) * .24) * (.88 + random() * .25);
    const bend = random() * .27 - .135;
    ctx.scale(length, length);
    ctx.transform(1, 0, -bend, 1, 0, 0);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      const g = ctx.createLinearGradient(.25, -1, 0, .14);
      ctx.fillStyle = gradient(g, [palette[2], palette[side === -1 ? 1 : 2], palette[0]]);
      ctx.beginPath();
      ctx.moveTo(-.008, .045);
      ctx.lineTo(.25, -.11);
      ctx.lineTo(.32, -.41);
      ctx.lineTo(.22, -.37);
      ctx.lineTo(.29, -.63);
      ctx.lineTo(.16, -.58);
      ctx.lineTo(.17, -.74);
      ctx.lineTo(.1, -.71);
      ctx.lineTo(0, -1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fff2b247';
      ctx.lineWidth = .012;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -.89);
      for (let i = 0; i < 4; i++) {
        ctx.moveTo(0, -.12 - i * .14);
        ctx.lineTo(.27 - i * .046, -.37 - i * .12);
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}

const colors = [
  ['#5b1c09', '#ca4a09', '#ff9e0c'], ['#351006', '#782009', '#b64112'],
  ['#ae4108', '#ffab09', '#ffe257'], ['#7c1907', '#e33806', '#ff8111'],
  ['#381609', '#963209', '#ed7316'], ['#3e1206', '#691c0a', '#8e2909']
];

function leaves(ctx, random, count, y0, y1, size, blur) {
  const top = Math.floor(y0 - 2 * size);
  const bed = document.createElement('canvas').getContext('2d');
  bed.canvas.width = 1800;
  bed.canvas.height = Math.ceil(2 * (y1 - top + 2 * size));
  bed.scale(2, 2);
  bed.translate(0, -top);
  for (let i = 0; i < count; i++) {
    const x = random() * 1050 - 75, y = y0 + (y1 - y0) * i / count + random() * size * .5;
    const r = (.32 + random() * .94) * size;
    const palette = colors[Math.floor(random() * colors.length)];
    glow(bed, x, y + 5, r * 1.3, r * .6, '#1e0803ef');
    maple(bed, x, y, r, .22 + random() * .68, random() * 6.28, palette, random);
  }
  if (blur) ctx.filter = `blur(${blur * 2}px)`;
  ctx.drawImage(bed.canvas, 0, top, 900, bed.canvas.height / 2);
  ctx.filter = 'none';
}

export function forest(random) {
  const ctx = layer();
  treeLine(ctx, random);
  leaves(ctx, random, 360, 929, 1110, 74, 6);
  leaves(ctx, random, 328, 1020, 1310, 75, 1.3);
  glow(ctx, 440, 1169, 418, 124, '#210902ff');
  glow(ctx, 399, 1180, 309, 89, '#280901ff');
  leaves(ctx, random, 240, 1260, 1630, 118, 2);
  glow(ctx, 790, 970, 282, 260, '#ffc13d9b');
  ctx.filter = 'blur(6px)';
  for (let i = 0; i < 45; i++) {
    maple(ctx, random() * 650 - 100, random() * 143 - 93, 35 + random() * 59,
      .8, random() * 5, colors[i % 4], random);
  }
  ctx.filter = 'none';
  for (const [x, y, size, angle, blur, tint] of [
    [689, 267, 43, 1.1, 3, 2], [202, 416, 25, -.7, .4, 2],
    [802, 712, 45, .8, .7, 0], [82, 743, 44, -1.9, 2, 3],
    [598, 550, 15, -.9, .4, 2], [26, 241, 71, -.5, 5, 0]
  ]) {
    ctx.filter = `blur(${blur * 2}px)`;
    maple(ctx, x, y, size, .9, angle, colors[tint], random);
  }
  ctx.filter = 'none';
  return ctx.canvas;
}

export function opening(ctx) {
  const color = ctx.createRadialGradient(454, 1069, 45, 450, 1041, 206);
  color.addColorStop(0, '#ffceb0');
  color.addColorStop(.72, '#fac19f');
  color.addColorStop(1, '#bf6545');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(450, 1036, 202, 146, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.shadowColor = '#81350bcd';
  ctx.shadowBlur = 38;
  ctx.shadowOffsetX = -11;
  ctx.shadowOffsetY = 16;
  ctx.lineWidth = 40;
  ctx.strokeStyle = '#81350b';
  ctx.stroke();
  ctx.restore();
}

function hand(ctx, x, side) {
  ctx.save();
  ctx.translate(x, side === 1 ? 1172 : 1166);
  ctx.scale(side, 1);
  ctx.rotate(side === 1 ? .035 : -.085);
  glow(ctx, -3, 10, 78, 60, '#611e08fb');
  glow(ctx, 7, 35, 72, 25, '#2c0b04ff');

  // The thumb is tucked behind the palm. Only the curled fingertips break the silhouette.
  const outline = new Path2D(`M -56 9
    C -55 -16 -30 -32 -4 -32 C 25 -33 49 -18 57 10
    C 62 27 48 32 40 22
    C 43 42 26 46 18 33
    C 17 48 -3 48 -7 34
    C -10 44 -27 41 -31 28
    C -43 27 -56 23 -56 9 Z`);
  ctx.fillStyle = gradient(ctx.createRadialGradient(17 * side, -10, 1, 0, 1, 60),
    ['#ffe5c9', '#ffcfaf', '#f1a282', '#a64c2d']);
  ctx.shadowColor = '#4c170bc2';
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 9;
  ctx.fill(outline);
  ctx.shadowColor = 'transparent';
  ctx.clip(outline);
  ctx.fillStyle = gradient(ctx.createLinearGradient(0, 15, 0, 46), ['#b6472300', '#ae411e57', '#6b2316c9']);
  ctx.fillRect(-60, 15, 120, 32);
  for (const [end, bottom, start, top] of [
    [-31, 28, -38, 10], [-7, 34, -17, 3], [18, 33, 8, 0], [40, 22, 30, -1]
  ]) {
    const crease = new Path2D();
    crease.moveTo(start, top);
    crease.quadraticCurveTo(end - 2, bottom - 12, end + 1, bottom + 3);
    crease.quadraticCurveTo(end - 5, bottom - 6, start, top);
    ctx.fillStyle = gradient(ctx.createLinearGradient(0, top, 0, bottom),
      ['#b44a2200', '#ae482760', '#6a2516']);
    ctx.shadowColor = '#812506ca';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 1;
    ctx.fill(crease);
    ctx.shadowColor = 'transparent';
    glow(ctx, end + 7, bottom - 15, 12, 20, '#ffddb382');
  }
  glow(ctx, side * 20, -18, 45, 26, side === 1 ? '#ffeacd83' : '#fff5d9dd');
  ctx.restore();
}

function curledLeaf(ctx, x, y, angle, width, palette) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(width / 100, 1);
  const leaf = new Path2D(`M -54 0 Q -42 -3 -32 -11 L -31 -9
    Q -12 -25 9 -13 L 7 -16 Q 28 -7 52 -12
    Q 40 1 28 4 L 31 5 Q 12 18 -5 14 L -3 16 Q -34 11 -54 0 Z`);
  ctx.fillStyle = gradient(ctx.createLinearGradient(0, -16, 0, 15), [palette[1], palette[0], palette[1]]);
  ctx.shadowColor = '#2b0702ed';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 8;
  ctx.fill(leaf);
  ctx.shadowColor = 'transparent';
  ctx.clip(leaf);
  ctx.fillStyle = gradient(ctx.createLinearGradient(-45, -5, 45, 6), [palette[0], palette[1], palette[2]]);
  ctx.fill(new Path2D('M -54 0 Q -3 7 52 -12 V 20 H -54 Z'));
  ctx.strokeStyle = '#ffe9a275';
  ctx.lineWidth = .8;
  ctx.stroke(new Path2D('M -54 0 Q -3 7 52 -12 M -16 0 L -1 -14 M 9 -2 L 30 -11 M -10 1 L 14 14'));
  ctx.restore();
}

export function foreground(random) {
  const ctx = layer();
  curledLeaf(ctx, 277, 1205, .12, 152, colors[1]);
  curledLeaf(ctx, 598, 1201, -.08, 144, colors[4]);
  hand(ctx, 303, 1);
  hand(ctx, 597, -1);
  curledLeaf(ctx, 370, 1211, -.12, 135, colors[4]);
  curledLeaf(ctx, 490, 1205, .16, 116, colors[1]);
  curledLeaf(ctx, 681, 1195, -.3, 120, colors[0]);
  // Overlapping depth slices keep a whole leaf in focus at the same distance.
  for (let i = 0; i < 8; i++) {
    const depth = i / 7;
    const y = 1228 + 54 * i;
    leaves(ctx, random, 52 - 5 * i, y, y + 54, 54 + 88 * depth, .45 + 8 * depth ** 2);
  }
  glow(ctx, 902, 1296, 358, 380, '#ffc44378');
  glow(ctx, 84, 1502, 348, 330, '#5311077d');
  return ctx.canvas;
}
