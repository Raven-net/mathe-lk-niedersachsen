(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { renderLatex } = MG.latex;
  const { setupHiDpiCanvas, simIntegrate, simNormalPdf, simBinomPmf, drawPlotGrid } = MG.simHelpers;

  /* 8. BINOMIALVERTEILUNG & MOIVRE-LAPLACE */
  MG.simulations.binomial = {
    title: 'Binomialverteilung B(n; p), Intervallwahrscheinlichkeit & Moivre-Laplace',
    mount(container) {
      const st = { n: 30, p: 0.4, k1: 8, k2: 15, moivre: true };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Umfang n <span data-v="n">30</span></label><input type="range" data-k="n" min="5" max="80" step="1" value="30"></div>' +
            '<div class="sim-ctrl"><label>Trefferanteil p <span data-v="p">0.40</span></label><input type="range" data-k="p" min="0.05" max="0.95" step="0.01" value="0.40"></div>' +
            '<div class="sim-ctrl"><label>Untere Grenze k₁ <span data-v="k1">8</span></label><input type="range" data-k="k1" min="0" max="80" step="1" value="8"></div>' +
            '<div class="sim-ctrl"><label>Obere Grenze k₂ <span data-v="k2">15</span></label><input type="range" data-k="k2" min="0" max="80" step="1" value="15"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="moivre" checked> Normalverteilung (Moivre-Laplace)</label>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        c.clearRect(0, 0, w, h);
        const lo = Math.max(0, Math.min(st.n, Math.min(st.k1, st.k2)));
        const hi = Math.max(0, Math.min(st.n, Math.max(st.k1, st.k2)));
        const mu = st.n * st.p;
        const sigma = Math.sqrt(st.n * st.p * (1 - st.p));

        const probs = [];
        let maxP = 0.01, sumRange = 0;
        for (let k = 0; k <= st.n; k++) {
          const pk = simBinomPmf(st.n, st.p, k);
          probs.push(pk);
          if (pk > maxP) maxP = pk;
          if (k >= lo && k <= hi) sumRange += pk;
        }

        const pad = { l: 42, r: 18, t: 22, b: 28 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        c.fillStyle = '#03050a'; c.fillRect(pad.l, pad.t, pw, ph);

        const barW = pw / (st.n + 1);
        for (let k = 0; k <= st.n; k++) {
          const bh = (probs[k] / (maxP * 1.15)) * ph;
          const bx = pad.l + k * barW;
          const by = pad.t + ph - bh;
          const active = k >= lo && k <= hi;
          c.fillStyle = active ? '#34d399' : 'rgba(148, 163, 184, 0.25)';
          c.fillRect(bx + 1, by, Math.max(1.5, barW - 2), bh);
        }

        const muX = pad.l + (mu + 0.5) * barW;
        c.setLineDash([5, 4]); c.strokeStyle = '#fbbf24'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(muX, pad.t); c.lineTo(muX, pad.t + ph); c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#fde68a'; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'center';
        c.fillText('μ=' + mu.toFixed(1), muX, pad.t + 12);

        if (st.moivre && sigma > 0.2) {
          c.beginPath();
          for (let i = 0; i <= 200; i++) {
            const xVal = -0.5 + (i / 200) * (st.n + 1);
            const pdf = simNormalPdf(xVal, mu, sigma);
            const sx = pad.l + (xVal + 0.5) * barW;
            const sy = pad.t + ph - (pdf / (maxP * 1.15)) * ph;
            if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
          }
          c.strokeStyle = '#38bdf8'; c.lineWidth = 2.2; c.stroke();
        }

        const laplaceOk = sigma > 3;
        renderLatex(latexEl, String.raw`\begin{gathered} P(${lo} \le X \le ${hi}) = ${(sumRange * 100).toFixed(2)}\,\% \\[4pt] \mu = ${mu.toFixed(2)}, \quad \sigma = ${sigma.toFixed(2)} \;\;(\sigma ${laplaceOk ? '> 3 \;\checkmark\text{ Laplace}' : '\le 3'}) \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'moivre') st.moivre = e.target.checked;
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = k === 'p' ? st[k].toFixed(2) : String(st[k]);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 9. NORMALVERTEILUNG & SIGMA-REGELN */
  MG.simulations.normal = {
    title: 'Gauß’sche Normalverteilung N(μ; σ²) & Sigma-Regeln',
    mount(container) {
      const st = { mu: 0, sigma: 1, a: -1, b: 1 };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Erwartungswert μ <span data-v="mu">0.0</span></label><input type="range" data-k="mu" min="-4" max="4" step="0.2" value="0"></div>' +
            '<div class="sim-ctrl"><label>Streuung σ <span data-v="sigma">1.0</span></label><input type="range" data-k="sigma" min="0.4" max="2.5" step="0.1" value="1"></div>' +
            '<div class="sim-ctrl"><label>Grenze a <span data-v="a">-1.0</span></label><input type="range" data-k="a" min="-8" max="8" step="0.1" value="-1"></div>' +
            '<div class="sim-ctrl"><label>Grenze b <span data-v="b">1.0</span></label><input type="range" data-k="b" min="-8" max="8" step="0.1" value="1"></div>' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap;"><button class="icon-btn" data-preset="1">±1σ</button><button class="icon-btn" data-preset="1.96">±1,96σ (95%)</button><button class="icon-btn" data-preset="2">±2σ</button><button class="icon-btn" data-preset="3">±3σ</button></div>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        c.clearRect(0, 0, w, h);
        const xMin = -8, xMax = 8;
        const peak = simNormalPdf(st.mu, st.mu, st.sigma);
        const yMax = Math.max(0.45, peak * 1.18);
        const pad = { l: 40, r: 18, t: 22, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, xMin, xMax, 0, yMax);

        const lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b);
        c.beginPath();
        c.moveTo(g.toX(lo), g.toY(0));
        for (let i = 0; i <= 140; i++) {
          const x = lo + (i / 140) * (hi - lo);
          c.lineTo(g.toX(x), g.toY(simNormalPdf(x, st.mu, st.sigma)));
        }
        c.lineTo(g.toX(hi), g.toY(0));
        c.closePath();
        c.fillStyle = 'rgba(52, 211, 153, 0.30)'; c.fill();

        c.beginPath();
        for (let i = 0; i <= 260; i++) {
          const x = xMin + (i / 260) * (xMax - xMin);
          const sx = g.toX(x), sy = g.toY(simNormalPdf(x, st.mu, st.sigma));
          if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
        }
        c.strokeStyle = '#34d399'; c.lineWidth = 2.6; c.stroke();

        [-1, 1].forEach(function (s) {
          const wx = st.mu + s * st.sigma;
          const wy = simNormalPdf(wx, st.mu, st.sigma);
          c.fillStyle = '#fbbf24';
          c.beginPath(); c.arc(g.toX(wx), g.toY(wy), 4.5, 0, Math.PI * 2); c.fill();
        });

        const prob = simIntegrate(x => simNormalPdf(x, st.mu, st.sigma), lo, hi, 220);
        renderLatex(latexEl, String.raw`P(${lo.toFixed(2)} \le X \le ${hi.toFixed(2)}) = \int_{${lo.toFixed(2)}}^{${hi.toFixed(2)}} \varphi_{${st.mu.toFixed(1)}, ${st.sigma.toFixed(1)}}(x)\,dx \approx ${(prob * 100).toFixed(2)}\,\%`, true);
      }

      container.addEventListener('click', function (e) {
        const p = e.target.getAttribute('data-preset');
        if (!p) return;
        const k = Number(p);
        st.a = Number((st.mu - k * st.sigma).toFixed(2));
        st.b = Number((st.mu + k * st.sigma).toFixed(2));
        container.querySelector('[data-k="a"]').value = st.a;
        container.querySelector('[data-k="b"]').value = st.b;
        container.querySelector('[data-v="a"]').textContent = st.a.toFixed(1);
        container.querySelector('[data-v="b"]').textContent = st.b.toFixed(1);
        draw();
      });

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        st[k] = Number(e.target.value);
        const sp = container.querySelector('[data-v="' + k + '"]');
        if (sp) sp.textContent = st[k].toFixed(1);
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };
})();
