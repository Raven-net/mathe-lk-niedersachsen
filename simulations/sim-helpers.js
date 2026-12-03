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

  function isLightTheme() {
    return Boolean(MG.state && MG.state.theme === 'light');
  }

  function getSimPalette() {
    if (isLightTheme()) {
      return {
        isLight: true,
        bg: '#ffffff',
        panelBg: '#f8fafc',
        grid: 'rgba(15, 23, 42, 0.08)',
        axis: 'rgba(15, 23, 42, 0.58)',
        tick: '#475569',
        text: '#0f172a',
        muted: '#475569',
        ghost: 'rgba(100, 116, 139, 0.55)',
        blue: '#0284c7',
        blueFill: 'rgba(2, 132, 199, 0.22)',
        green: '#059669',
        greenFill: 'rgba(5, 150, 105, 0.24)',
        purple: '#7c3aed',
        purpleFill: 'rgba(124, 58, 237, 0.18)',
        amber: '#d97706',
        amberFill: 'rgba(217, 119, 6, 0.24)',
        rose: '#e11d48',
        roseFill: 'rgba(225, 29, 72, 0.22)',
        barMuted: 'rgba(100, 116, 139, 0.24)'
      };
    }
    return {
      isLight: false,
      bg: '#03050a',
      panelBg: '#060a14',
      grid: 'rgba(255, 255, 255, 0.065)',
      axis: 'rgba(226, 232, 240, 0.42)',
      tick: '#94a3b8',
      text: '#f8fafc',
      muted: '#cbd5e1',
      ghost: 'rgba(148, 163, 184, 0.55)',
      blue: '#38bdf8',
      blueFill: 'rgba(56, 189, 248, 0.26)',
      green: '#34d399',
      greenFill: 'rgba(52, 211, 153, 0.28)',
      purple: '#a78bfa',
      purpleFill: 'rgba(167, 139, 250, 0.22)',
      amber: '#fbbf24',
      amberFill: 'rgba(251, 191, 36, 0.26)',
      rose: '#fb7185',
      roseFill: 'rgba(251, 113, 133, 0.26)',
      barMuted: 'rgba(148, 163, 184, 0.25)'
    };
  }

  function niceStep(span) {
    if (span <= 0) return 1;
    const raw = span / 6;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    if (norm <= 1.2) return 1 * pow;
    if (norm <= 2.5) return 2 * pow;
    if (norm <= 5) return 5 * pow;
    return 10 * pow;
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

  function drawPlotGrid(c, pad, pw, ph, xMin, xMax, yMin, yMax, opts) {
    const pal = getSimPalette();
    const toX = x => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const toY = y => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

    c.fillStyle = pal.bg;
    c.fillRect(pad.l, pad.t, pw, ph);

    const xStep = (opts && opts.xStep) || niceStep(xMax - xMin);
    const yStep = (opts && opts.yStep) || niceStep(yMax - yMin);

    c.strokeStyle = pal.grid;
    c.lineWidth = 1;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + 1e-6; x += xStep) {
      const sx = toX(x);
      c.beginPath(); c.moveTo(sx, pad.t); c.lineTo(sx, pad.t + ph); c.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-6; y += yStep) {
      const sy = toY(y);
      c.beginPath(); c.moveTo(pad.l, sy); c.lineTo(pad.l + pw, sy); c.stroke();
    }

    c.strokeStyle = pal.axis;
    c.lineWidth = 1.3;
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toY(0);
      c.beginPath(); c.moveTo(pad.l, y0); c.lineTo(pad.l + pw, y0); c.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toX(0);
      c.beginPath(); c.moveTo(x0, pad.t); c.lineTo(x0, pad.t + ph); c.stroke();
    }

    c.fillStyle = pal.tick;
    c.font = '10px JetBrains Mono, monospace';
    c.textAlign = 'center';
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + 1e-6; x += xStep) {
      if (Math.abs(x) < 1e-6 && xMin <= 0 && xMax >= 0) continue;
      const lbl = Math.abs(xStep) < 1 ? x.toFixed(1) : String(Math.round(x * 100) / 100);
      c.fillText(lbl, toX(x), pad.t + ph + 13);
    }

    c.textAlign = 'right';
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-6; y += yStep) {
      if (Math.abs(y) < 1e-6 && yMin <= 0 && yMax >= 0) continue;
      const lblY = Math.abs(yStep) < 0.2 ? y.toFixed(2) : (Math.abs(yStep) < 1 ? y.toFixed(1) : String(Math.round(y * 100) / 100));
      c.fillText(lblY, pad.l - 6, toY(y) + 3.5);
    }

    if (xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0) {
      c.fillStyle = pal.tick;
      c.textAlign = 'right';
      c.fillText('0', Math.max(pad.l - 4, toX(0) - 4), Math.min(pad.t + ph + 11, toY(0) + 11));
    }

    return { toX, toY, pal };
  }

  function clipPlot(c, pad, pw, ph, fn) {
    c.save();
    c.beginPath();
    c.rect(pad.l, pad.t, pw, ph);
    if (typeof c.clip === 'function') c.clip();
    fn();
    c.restore();
  }

  MG.simHelpers = {
    setupHiDpiCanvas,
    isLightTheme,
    getSimPalette,
    simIntegrate,
    simNormalPdf,
    simBinomPmf,
    drawPlotGrid,
    clipPlot
  };
})();
