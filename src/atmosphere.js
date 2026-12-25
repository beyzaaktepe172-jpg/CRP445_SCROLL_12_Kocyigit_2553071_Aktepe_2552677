// Visual context only. Geometry and measurements remain owned by the section.
// No clock, random state, network asset or extra scroll driver.
export function field(g, m, end, palette, progress = 1, opening = false) {
  g.save();
  const top = Math.max(m.y - m.rise - 25, m.top ?? -Infinity);
  const bottom = m.y + m.height;
  g.strokeStyle = palette.ruler;
  g.lineWidth = .6;
  g.globalAlpha = opening ? .17 : .12;
  const step = Math.max(18, (end - m.x) / 24);
  g.beginPath();
  // Illustration grid, deliberately unlabelled: not another measurement axis.
  for (let x = m.x; x <= end; x += step) {
    g.moveTo(x, top); g.lineTo(x, bottom);
  }
  for (let y = top; y <= bottom; y += step) {
    g.moveTo(m.x, y); g.lineTo(end, y);
  }
  g.stroke();
  const sweep = m.x + (end - m.x) * progress;
  if (progress > 0 && progress < 1) {
    g.globalAlpha = .25;
    g.strokeStyle = palette.accent;
    g.beginPath();g.moveTo(sweep, top);g.lineTo(sweep, bottom);g.stroke();
  }
  // Cropped registration marks frame the drawing without changing its scale.
  g.globalAlpha = .45;g.strokeStyle = palette.accent;g.lineWidth = 1;
  for (const [x, sign] of [[m.x, 1], [end, -1]]) {
    g.beginPath();g.moveTo(x, top + 9);g.lineTo(x, top);g.lineTo(x + sign * 12, top);g.stroke();
  }
  g.restore();
}

export function transferBand(g, m, measured, proposed, p) {
  const start = m.x + Math.min(measured, proposed) * m.scale;
  const width = Math.abs(measured - proposed) * m.scale;
  if (width < 1) return;
  const release = proposed < measured;
  g.save();
  g.fillStyle = release ? p.green : p.accent;
  g.globalAlpha = .22;
  g.fillRect(start, m.y, width, m.height);
  g.globalAlpha = 1;
  g.strokeStyle = release ? p.ink : p.accent;
  g.lineWidth = 2;
  const y = m.y + m.height * .82;
  g.beginPath();g.moveTo(start + 2, y);g.lineTo(start + width - 2, y);g.stroke();
  if (width > 16) {
    const tip = release ? start : start + width;
    const direction = release ? 1 : -1;
    g.beginPath();g.moveTo(tip + direction * 6, y - 4);
    g.lineTo(tip + direction * 2, y);g.lineTo(tip + direction * 6, y + 4);g.stroke();
  }
  g.restore();
}
