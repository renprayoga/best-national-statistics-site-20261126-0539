// Canvas charts for Japan in Numbers — hand-drawn, no library, no
// network. Every chart draws from the arrays in data.js and nothing
// else, so a chart and its table below it can never disagree: the table
// is built from the same array the canvas reads.
//
// Charts are drawn at devicePixelRatio so they stay crisp on phones,
// and every canvas carries role="img" plus an aria-label naming what it
// shows, with the full numbers in the table beside it.

const INK = '#12324f';
const GRID = '#dbe4ec';
const MUTED = '#5b6b7a';
const RED = '#b3202c';
const BLUE = '#1f6fb2';
const TEAL = '#0f766e';
const AMBER = '#b45309';
const SLATE = '#64748b';

function setup(canvas, cssHeight) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = cssHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function niceMax(max) {
  // Smallest "nice" ceiling above max: steps of 1, 1.5, 2, 2.5, 3, 4, 5,
  // 6, 8, 10 per decade, so bars fill the chart instead of stopping
  // halfway (a 5.53 maximum gets 6, not 10).
  const pow = 10 ** Math.floor(Math.log10(max));
  const scaled = max / pow;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const s of steps) if (scaled <= s) return s * pow;
  return 10 * pow;
}

function axes(ctx, w, h, pad, min, max, unit, ticks = 4) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = h - pad.b - ((h - pad.t - pad.b) * i) / ticks;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(Math.abs(v) < 10 && v % 1 !== 0 ? v.toFixed(1) : String(Math.round(v * 10) / 10), pad.l - 6, y + 4);
  }
  if (unit) {
    ctx.textAlign = 'left';
    ctx.fillText(unit, pad.l, pad.t - 8);
  }
}

// Vertical bars with a value label on each bar.
export function drawBars(canvas, labels, values, { color = BLUE, unit = '', height = 220 } = {}) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 26, r: 8, b: 26, l: 44 };
  const max = niceMax(Math.max(...values) * 1.08);
  axes(ctx, w, h, pad, 0, max, unit);
  const slot = (w - pad.l - pad.r) / values.length;
  const bw = Math.min(34, slot * 0.62);
  ctx.font = '11px system-ui, sans-serif';
  values.forEach((v, i) => {
    const x = pad.l + slot * i + (slot - bw) / 2;
    const bh = ((h - pad.t - pad.b) * v) / max;
    const y = h - pad.b - bh;
    ctx.fillStyle = i === values.length - 1 ? RED : color;
    ctx.fillRect(x, y, bw, bh);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(v % 1 === 0 ? String(v) : v.toFixed(1), x + bw / 2, y - 5);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(labels[i]).slice(2), x + bw / 2, h - 8);
  });
}

// Line chart with dots and end labels; the last point is highlighted.
// When the values cluster far above zero (population 124–127, or
// unemployment 2.4–3.4) a zero baseline would flatten the line into
// invisibility, so the axis then spans the data with padding instead —
// the axis labels always say so, and the table beside it has the
// numbers either way.
export function drawLine(canvas, labels, values, { color = RED, unit = '', height = 220, decimals = 1 } = {}) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 26, r: 46, b: 26, l: 44 };
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  let min;
  let max;
  if (lo > 0 && lo / hi > 0.6) {
    const span = hi - lo || 1;
    min = Math.max(0, lo - span * 0.4);
    max = hi + span * 0.4;
  } else {
    min = Math.min(0, lo);
    max = niceMax(hi * 1.02);
    if (lo < 0) min = -niceMax(-lo * 1.05);
  }
  axes(ctx, w, h, pad, min, max, unit);
  const x = (i) => pad.l + ((w - pad.l - pad.r) * i) / (values.length - 1);
  const y = (v) => h - pad.b - ((h - pad.t - pad.b) * (v - min)) / (max - min);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.font = '11px system-ui, sans-serif';
  values.forEach((v, i) => {
    ctx.fillStyle = i === values.length - 1 ? RED : color;
    ctx.beginPath();
    ctx.arc(x(i), y(v), i === values.length - 1 ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fill();
    if (i === values.length - 1 || i === 0) {
      ctx.fillStyle = INK;
      ctx.textAlign = 'left';
      ctx.fillText(v.toFixed(decimals), x(i) + 8, y(v) + 4);
    }
    if (i % 2 === 0) {
      ctx.fillStyle = MUTED;
      ctx.textAlign = 'center';
      ctx.fillText(String(labels[i]).slice(2), x(i), h - 8);
    }
  });
}

// Donut with a legend drawn beside it in DOM (the table), so the canvas
// only needs the slices and the centre total.
export function drawDonut(canvas, parts, { height = 220 } = {}) {
  const { ctx, w, h } = setup(canvas, height);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const colors = [BLUE, RED, TEAL, AMBER, SLATE];
  let a = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.pct / 100) * Math.PI * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fill();
    a += sweep;
  });
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('100%', cx, cy - 2);
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('of value added', cx, cy + 14);
}

// Population pyramid: men left, women right, oldest on top.
export function drawPyramid(canvas, rows, { height = 340 } = {}) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 10, r: 30, b: 24, l: 30 };
  const max = niceMax(Math.max(...rows.flatMap((r) => [r.male, r.female])) * 1.05);
  const mid = (pad.l + w - pad.r) / 2;
  const half = (w - pad.l - pad.r) / 2 - 14;
  const slot = (h - pad.t - pad.b) / rows.length;
  const bh = Math.max(4, slot - 3);
  ctx.font = '11px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const y = pad.t + slot * i + (slot - bh) / 2;
    const mw = (row.male / max) * half;
    const fw = (row.female / max) * half;
    ctx.fillStyle = BLUE;
    ctx.fillRect(mid - 8 - mw, y, mw, bh);
    ctx.fillStyle = RED;
    ctx.fillRect(mid + 8, y, fw, bh);
  });
  // Band labels last, on a small white chip, so the bars never cover them.
  rows.forEach((row, i) => {
    const y = pad.t + slot * i + (slot - bh) / 2;
    const label = row.band;
    const tw = ctx.measureText(label).width + 10;
    ctx.fillStyle = '#fff';
    ctx.fillRect(mid - tw / 2, y - 1, tw, bh + 2);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'center';
    ctx.fillText(label, mid, y + bh / 2 + 4);
  });
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.fillText('Men', mid - half / 2 - 8, h - 6);
  ctx.fillText('Women', mid + half / 2 + 8, h - 6);
}
