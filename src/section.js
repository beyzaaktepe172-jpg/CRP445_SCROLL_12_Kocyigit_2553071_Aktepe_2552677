// Section symbols use local drawing coordinates. Only the horizontal boundaries
// represent measured widths. The skyline and street furniture provide context.
function shape(g, path, fill, stroke) {
  const outline = new Path2D(path);
  if (fill) { g.fillStyle = fill; g.fill(outline); }
  if (stroke) { g.strokeStyle = stroke; g.stroke(outline); }
}

export function buildingLine(g, m, end, p) {
  g.save();
  g.translate(m.x, m.y);
  const unit = m.rise / 10;
  g.scale(unit, unit);
  g.lineWidth = .045;
  g.strokeStyle = p.accent;
  g.fillStyle = p.marking;
  g.globalAlpha = .32;
  const span = (end - m.x) / unit;
  const profile = [7, 5, 8, 6, 4, 7, 9, 6];
  for (let i = 0, x = 0; x < span; i++) {
    const bay = i % 3 === 0 ? 5 : 3.6;
    const w = span - x < bay + 1.5 ? span - x : bay;
    const h = profile[i % profile.length];
    g.fillRect(x, -h, w, h);
    g.strokeRect(x, -h, w, h);
    g.strokeRect(x, -h, w, .22);
    if (w > 2) g.strokeRect(x + .4, -h - .4, 1, .4);
    for (let floor = 2; floor < h; floor++) {
      for (let col = .35; col < w - .75; col += 1) {
        // Deterministic window rhythm; no survey or occupancy is implied.
        if ((Math.round(col * 10) + floor + i) % 4 === 0) {
          g.save();g.globalAlpha = .12;g.fillStyle = p.accent;
          g.fillRect(x + col, -floor - .55, .57, .65);g.restore();
        }
        g.strokeRect(x + col, -floor - .55, .57, .65);
      }
    }
    if (w > 1) g.strokeRect(x + .2, -1.65, w - .4, 1.65);
    x += w;
  }
  g.restore();
}

// The local symbol units are illustration conventions, not measured objects.
// Cutouts expose the background through a single solid navy silhouette.
function car(g, x, y, width, p) {
  g.save();
  g.translate(x, y);
  g.scale(width / 100, width / 100);
  const body = new Path2D(
    'M-44 -11 V-31 Q-44 -36 -38 -40 L-47 -41 Q-50 -41 -50 -45 V-48 ' +
    'Q-50 -51 -46 -51 H-40 L-36 -46 L-28 -66 Q-26 -72 -19 -72 ' +
    'H19 Q26 -72 28 -66 L36 -46 L40 -51 H46 Q50 -51 50 -48 V-45 ' +
    'Q50 -41 47 -41 L38 -40 Q44 -36 44 -31 V-11 H41 V-4 ' +
    'Q41 0 37 0 H31 Q27 0 27 -4 V-11 H-27 V-4 Q-27 0 -31 0 ' +
    'H-37 Q-41 0 -41 -4 V-11 Z M-29 -43 L-21 -64 H21 L29 -43 Z');
  for (const side of [-1, 1]) {
    body.moveTo(side * 30 + 5, -27);
    body.arc(side * 30, -27, 5, 0, Math.PI * 2);
  }
  g.fillStyle = p.ink;
  g.fill(body, 'evenodd');
  g.restore();
}

function walker(g, x, y, height, facing, p) {
  g.save();
  g.translate(x, y);
  g.scale(facing * height / 100, height / 100);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.lineWidth = 11;
  shape(g, 'M-4 -48 L-12 -22 L-27 -6 M-4 -48 L15 -30 L22 -6', null, p.ink);
  g.lineWidth = 18;
  shape(g, 'M3 -67 L-4 -46', null, p.ink);
  g.lineWidth = 8;
  shape(g, 'M-2 -69 L-20 -56 L-24 -41 M5 -67 L17 -51 L29 -46', null, p.ink);
  g.fillStyle = p.ink;
  g.beginPath(); g.arc(9, -90, 10, 0, Math.PI * 2); g.fill();
  g.restore();
}

function tree(g, x, y, height, p) {
  g.save();
  g.translate(x, y);
  g.scale(height / 100, height / 100);
  g.lineWidth = .65;
  shape(g, 'M-3 0 L-1 -59 H2 L3 0 Z', p.ink);
  shape(g, 'M-23 -52 C-37 -54 -35 -73 -25 -77 Q-29 -94 -11 -93 C-5 -105 15 -101 17 -90 Q34 -90 29 -73 C43 -59 26 -44 15 -48 Q3 -39 -8 -47 Q-22 -43 -23 -52 Z', p.green, p.ink);
  shape(g, 'M-26 -70 Q-20 -80 -11 -75 Q-10 -89 0 -90 M10 -55 Q25 -56 22 -68 M7 -86 Q17 -87 19 -78', null, p.marking);
  g.lineWidth = 1.3;
  shape(g, 'M0 -32 L0 -79 M0 -51 L-17 -66 M0 -60 L14 -76 M-9 -59 L-8 -70 M8 -69 L16 -68', null, p.ink);
  g.restore();
}

function bicycle(g, x, y, size, p, upright = false) {
  g.save();
  g.translate(x, y);
  if (!upright) g.rotate(-Math.PI / 2);
  g.scale(size / 60, size / 60);
  g.strokeStyle = p.ink;
  g.lineWidth = 3;
  for (const cx of [-18, 18]) {
    g.beginPath(); g.arc(cx, 5, 10, 0, Math.PI * 2); g.stroke();
  }
  shape(g, 'M-18 5 L-9 -10 L-2 5 Z M-2 5 L12 -9 H-9 M18 5 L10 -15 H16 M-14 -12 H-5', null, p.ink);
  g.restore();
}

// Fixed dimensions in metres. Omit an object if its footprint cannot fit.
// Only trunks occupy ground space. Crowns can extend over the clear walk.
const symbol = { car: 2.1, person: 1.75, bike: 1.85, tree: 3.6 };

export function elevation(g, m, edge, end, p) {
  const width = symbol.car * m.scale;
  if (edge - m.x >= width) car(g, (m.x + edge) / 2, m.y, width, p);
}

function asphalt(g, m, left, right, p) {
  const w = right - left;
  g.fillStyle = p.asphalt;
  g.fillRect(left, m.y, w, m.height);
  if (w > 10) {
    g.fillStyle = p.marking;
    for (const x of [left + 2, right - 4]) g.fillRect(x, m.y, 2, m.height);
  }
}

export function paintStreet(g, m, edge, end, p) {
  g.save();
  asphalt(g, m, m.x, edge, p);
  g.fillStyle = p.sidewalk;
  g.fillRect(edge, m.y, end - edge, m.height);
  // Hatching avoids asserting a sidewalk width in the measured section.
  g.beginPath();
  g.rect(edge, m.y, end - edge, m.height);
  g.clip();
  g.strokeStyle = p.asphalt;
  g.globalAlpha = .48;
  g.beginPath();
  for (let x = edge; x < end + m.height; x += 8) {
    g.moveTo(x, m.y); g.lineTo(x - m.height, m.y + m.height);
  }
  g.stroke();
  g.restore();
}

function proposedStreet(g, m, end, p, proposal) {
  const { x, scale, y, height } = m;
  const [, cycling, planting, walking] = proposal.widths;
  const roadEnd = x + proposal.edge * scale;
  const walkStart = end - walking * scale;
  const shared = Math.max(0, walkStart - roadEnd);
  const bikeEnd = roadEnd + shared * cycling / (cycling + planting || 1);
  asphalt(g, m, x, roadEnd, p);
  g.fillStyle = p.bicycle;
  g.fillRect(roadEnd, y, bikeEnd - roadEnd, height);
  g.fillStyle = p.green;
  g.fillRect(bikeEnd, y, walkStart - bikeEnd, height);
  g.fillStyle = p.sidewalk;
  g.fillRect(walkStart, y, end - walkStart, height);

  // Mark opposing directions only in the hypothetical section.
  g.save();
  g.setLineDash([5, 4]);
  g.lineWidth = 1.5;
  for (const [left, right, colour] of [[x, roadEnd, p.marking], [roadEnd, bikeEnd, p.ink]]) {
    if (right - left < 12) continue;
    const mid = (left + right) / 2;
    g.strokeStyle = colour;
    g.beginPath();
    g.moveTo(mid, y + 2); g.lineTo(mid, y + height);
    g.stroke();
  }
  g.restore();

  // All four symbols use the section scale, never a fraction of a strip.
  elevation(g, m, roadEnd, end, p);
  if (bikeEnd - roadEnd >= symbol.bike * scale) {
    const size = symbol.bike * scale;
    bicycle(g, (roadEnd + bikeEnd) / 2, y - size * .26, size, p, true);
  }
  if (walkStart - bikeEnd >= symbol.tree * scale * .06) {
    tree(g, (bikeEnd + walkStart) / 2, y, symbol.tree * scale, p);
  }
  if (walking >= symbol.person * .66) {
    walker(g, (walkStart + end) / 2, y, symbol.person * scale, -1, p);
  }
  return [roadEnd, bikeEnd, walkStart];
}

export function compare(g, m, p, measured, proposal) {
  const end = m.x + m.total * m.scale;
  g.save();
  buildingLine(g, m, end, p);
  let divisions;
  if (proposal) {
    divisions = proposedStreet(g, m, end, p, proposal);
  } else {
    const edge = m.x + measured * m.scale;
    elevation(g, m, edge, end, p);
    paintStreet(g, m, edge, end, p);
    divisions = [edge];
  }
  g.strokeStyle = p.ink;
  g.lineWidth = 1;
  g.beginPath();
  for (const x of [m.x, ...divisions, end]) {
    g.moveTo(x, m.y - 3); g.lineTo(x, m.y + m.height + 3);
  }
  g.stroke();
  g.restore();
}
