// Canvas-based charts

function drawBarChart(canvas, labels, values, color = '#7c5cbf') {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { top: 20, right: 20, bottom: 40, left: 45 };
  const cW = W - pad.left - pad.right, cH = H - pad.top - pad.bottom;
  ctx.clearRect(0, 0, W, H);

  const max = Math.max(...values, 1);
  const barW = (cW / labels.length) * 0.6;
  const gap  = cW / labels.length;

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (cH / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + cW, y); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(max - (max / 4) * i), pad.left - 6, y + 4);
  }

  // Bars
  values.forEach((val, i) => {
    const bH = (val / max) * cH;
    const x = pad.left + gap * i + (gap - barW) / 2;
    const y = pad.top + cH - bH;

    const grad = ctx.createLinearGradient(0, y, 0, y + bH);
    grad.addColorStop(0, color); grad.addColorStop(1, color + '44');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bH, 4);
    ctx.fill();

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, pad.top + cH + 16);
  });
}

function drawDonutChart(canvas, slices, colors) {
  // slices: [{label, value}], colors: ['#hex']
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 20, inner = r * 0.6;
  ctx.clearRect(0, 0, W, H);

  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  let start = -Math.PI / 2;

  slices.forEach((s, i) => {
    const angle = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    start += angle;
  });

  // Donut hole
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#0f1629';
  ctx.fill();

  // Center text
  ctx.fillStyle = '#e8eaf0';
  ctx.font = `bold 20px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total, cx, cy - 8);
  ctx.font = '10px Inter, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fillText('Total', cx, cy + 12);
}

function drawLineChart(canvas, labels, values, color = '#3db9d4') {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { top: 20, right: 20, bottom: 40, left: 45 };
  const cW = W - pad.left - pad.right, cH = H - pad.top - pad.bottom;
  ctx.clearRect(0, 0, W, H);
  if (!values.length) return;

  const max = Math.max(...values, 1);
  const stepX = cW / (labels.length - 1 || 1);

  // Grid
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (cH / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + cW, y); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '10px Inter'; ctx.textAlign = 'right';
    ctx.fillText(Math.round(max - (max / 4) * i), pad.left - 6, y + 4);
  }

  // Area fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + cH);
  grad.addColorStop(0, color + '44'); grad.addColorStop(1, color + '00');
  ctx.beginPath();
  values.forEach((v, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + cH - (v / max) * cH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.lineTo(pad.left + stepX * (values.length - 1), pad.top + cH);
  ctx.lineTo(pad.left, pad.top + cH);
  ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  // Line
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath();
  values.forEach((v, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + cH - (v / max) * cH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Points
  values.forEach((v, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + cH - (v / max) * cH;
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
    ctx.fillText(labels[i], x, pad.top + cH + 16);
  });
}
