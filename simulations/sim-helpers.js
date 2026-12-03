(function () {
  'use strict';

  const MG = (window.MatheGraph = window.MatheGraph || { data: { nodes: [], crossLinks: [], abiTasks: [] }, simulations: {} });

  function setupHiDpiCanvas(canvasEl) {
    const box = canvasEl.parentElement;
    const w = Math.max(280, box.clientWidth || 680);
    const h = Math.max(220, box.clientHeight || 360);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.floor(w * ratio);
    canvasEl.height = Math.floor(h * ratio);
    const c = canvasEl.getContext('2d');
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { c, w, h };
  }

  function simIntegrate(fn, a, b, steps) {
    const n = steps || 200;
    if (Math.abs(b - a) < 1e-9) return 0;
    const h = (b - a) / n;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < n; i++) {
      sum += (i % 2 === 0 ? 2 : 4) * fn(a + i * h);
    }
    return (h / 3) * sum;
  }

  function simNormalPdf(x, mu, sigma) {
    const z = (x - mu) / sigma;
    return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
  }

  function simBinomPmf(n, p, k) {
    if (k < 0 || k > n) return 0;
    let logCoeff = 0;
    for (let i = 1; i <= k; i++) {
      logCoeff += Math.log(n - k + i) - Math.log(i);
    }
    if (p <= 0) return k === 0 ? 1 : 0;
    if (p >= 1) return k === n ? 1 : 0;
    return Math.exp(logCoeff + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function drawPlotGrid(c, pad, pw, ph, xMin, xMax, yMin, yMax) {
    const toX = x => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const toY = y => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

    c.fillStyle = '#03050a';
    c.fillRect(pad.l, pad.t, pw, ph);

    const xStep = (xMax - xMin) > 12 ? 2 : 1;
    const yStep = (yMax - yMin) > 10 ? 2 : 1;

    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.lineWidth = 1;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      const sx = toX(x);
      c.beginPath(); c.moveTo(sx, pad.t); c.lineTo(sx, pad.t + ph); c.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      const sy = toY(y);
      c.beginPath(); c.moveTo(pad.l, sy); c.lineTo(pad.l + pw, sy); c.stroke();
    }

    c.strokeStyle = 'rgba(226,232,240,0.35)';
    c.lineWidth = 1.2;
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toY(0);
      c.beginPath(); c.moveTo(pad.l, y0); c.lineTo(pad.l + pw, y0); c.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toX(0);
      c.beginPath(); c.moveTo(x0, pad.t); c.lineTo(x0, pad.t + ph); c.stroke();
    }

    c.fillStyle = '#64748b';
    c.font = '10px JetBrains Mono, monospace';
    c.textAlign = 'center';
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (Math.abs(x) < 1e-6) continue;
      c.fillText(String(Number(x.toFixed(1))), toX(x), pad.t + ph + 13);
    }
    return { toX, toY };
  }

  MG.simHelpers = {
    setupHiDpiCanvas,
    simIntegrate,
    simNormalPdf,
    simBinomPmf,
    drawPlotGrid
  };
})();
