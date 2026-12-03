(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { renderLatex } = MG.latex;
  const { setupHiDpiCanvas, simIntegrate, simNormalPdf, simBinomPmf, drawPlotGrid, clipPlot, getSimPalette } = MG.simHelpers;

  /* 11. BINOMIALVERTEILUNG & MOIVRE-LAPLACE (FESTE BASIS-ACHSE) */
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
        const pal = getSimPalette();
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

        const yMax = Math.max(0.32, maxP * 1.12);
        const pad = { l: 46, r: 18, t: 22, b: 28 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, -0.5, st.n + 0.5, 0, yMax, { xStep: st.n > 40 ? 10 : 5, yStep: 0.1 });

        clipPlot(c, pad, pw, ph, function () {
          const barW = pw / (st.n + 1);
          for (let k = 0; k <= st.n; k++) {
            const sy = g.toY(probs[k]);
            const sy0 = g.toY(0);
            const bh = sy0 - sy;
            const bx = pad.l + k * barW;
            const active = k >= lo && k <= hi;
            c.fillStyle = active ? pal.green : pal.barMuted;
            c.fillRect(bx + 1, sy, Math.max(1.5, barW - 2), bh);
          }

          const muX = g.toX(mu);
          c.setLineDash([5, 4]); c.strokeStyle = pal.amber; c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(muX, pad.t); c.lineTo(muX, pad.t + ph); c.stroke();
          c.setLineDash([]);
          c.fillStyle = pal.amber; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'center';
          c.fillText('μ=' + mu.toFixed(1), muX, pad.t + 12);

          if (st.moivre && sigma > 0.2) {
            c.beginPath();
            for (let i = 0; i <= 200; i++) {
              const xVal = -0.5 + (i / 200) * (st.n + 1);
              const pdf = simNormalPdf(xVal, mu, sigma);
              const sx = g.toX(xVal), sy = g.toY(pdf);
              if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
            }
            c.strokeStyle = pal.blue; c.lineWidth = 2.2; c.stroke();
          }
        });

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

  /* 12. NORMALVERTEILUNG & SIGMA-REGELN (FESTE ACHSEN x ∈ [-8; 8], y ∈ [0; 1.05]) */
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
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Feste Skalierung: Bei kleinerem σ wächst das Maximum sichtbar nach oben, während der Ursprung fest bleibt.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const xMin = -8, xMax = 8;
        const yMax = 1.05; // Feste y-Achse statt dynamischem Neuskalieren!
        const pad = { l: 44, r: 18, t: 20, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, xMin, xMax, 0, yMax, { xStep: 2, yStep: 0.2 });

        const lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b);
        clipPlot(c, pad, pw, ph, function () {
          c.beginPath();
          c.moveTo(g.toX(lo), g.toY(0));
          for (let i = 0; i <= 160; i++) {
            const x = lo + (i / 160) * (hi - lo);
            c.lineTo(g.toX(x), g.toY(simNormalPdf(x, st.mu, st.sigma)));
          }
          c.lineTo(g.toX(hi), g.toY(0));
          c.closePath();
          c.fillStyle = pal.greenFill; c.fill();

          c.beginPath();
          for (let i = 0; i <= 260; i++) {
            const x = xMin + (i / 260) * (xMax - xMin);
            const sx = g.toX(x), sy = g.toY(simNormalPdf(x, st.mu, st.sigma));
            if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
          }
          c.strokeStyle = pal.green; c.lineWidth = 2.6; c.stroke();

          [-1, 1].forEach(function (s) {
            const wx = st.mu + s * st.sigma;
            const wy = simNormalPdf(wx, st.mu, st.sigma);
            c.fillStyle = pal.amber;
            c.beginPath(); c.arc(g.toX(wx), g.toY(wy), 4.5, 0, Math.PI * 2); c.fill();
          });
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

  /* 13. NEU: BAYES-EINHEITSQUADRAT & VIERFELDERTAFEL */
  MG.simulations.bayes = {
    title: 'Bedingte Wahrscheinlichkeit, Einheitsquadrat & Satz von Bayes',
    mount(container) {
      const st = { pA: 0.25, pBgA: 0.85, pBgnA: 0.10 };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Grundanteil P(A) <span data-v="pA">0.25</span></label><input type="range" data-k="pA" min="0.02" max="0.95" step="0.01" value="0.25"></div>' +
            '<div class="sim-ctrl"><label>Bedingt P_A(B) <span data-v="pBgA">0.85</span></label><input type="range" data-k="pBgA" min="0.05" max="0.99" step="0.01" value="0.85"></div>' +
            '<div class="sim-ctrl"><label>Fehlalarm P_Ā(B) <span data-v="pBgnA">0.10</span></label><input type="range" data-k="pBgnA" min="0.01" max="0.95" step="0.01" value="0.10"></div>' +
          '</div>' +
          '<div class="sim-canvas-box" style="height:320px;"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Links: Flächiges Einheitsquadrat (Flächenanteil = Wahrscheinlichkeit) · Rechts: Live-Vierfeldertafel.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.fillStyle = pal.bg; c.fillRect(0, 0, w, h);

        const pAB = st.pA * st.pBgA;
        const pAnB = st.pA * (1 - st.pBgA);
        const pnAB = (1 - st.pA) * st.pBgnA;
        const pnAnB = (1 - st.pA) * (1 - st.pBgnA);
        const pB = pAB + pnAB;
        const pAgB = pB > 1e-6 ? pAB / pB : 0;

        const sqSize = Math.min(h - 60, w * 0.42);
        const sx = 32, sy = 30;
        const wA = sqSize * st.pA;
        const wNA = sqSize - wA;

        // A ∩ B und A ∩ B̄
        const hAB = sqSize * st.pBgA;
        c.fillStyle = pal.greenFill; c.fillRect(sx, sy, wA, hAB);
        c.fillStyle = pal.blueFill; c.fillRect(sx, sy + hAB, wA, sqSize - hAB);

        // Ā ∩ B und Ā ∩ B̄
        const hnAB = sqSize * st.pBgnA;
        c.fillStyle = pal.amberFill; c.fillRect(sx + wA, sy, wNA, hnAB);
        c.fillStyle = pal.barMuted; c.fillRect(sx + wA, sy + hnAB, wNA, sqSize - hnAB);

        c.strokeStyle = pal.axis; c.lineWidth = 1.6;
        c.strokeRect(sx, sy, sqSize, sqSize);
        c.beginPath(); c.moveTo(sx + wA, sy); c.lineTo(sx + wA, sy + sqSize); c.stroke();

        c.fillStyle = pal.text; c.font = '700 11px Inter, sans-serif'; c.textAlign = 'center';
        if (wA > 35) c.fillText('A (' + (st.pA * 100).toFixed(0) + '%)', sx + wA / 2, sy - 10);
        if (wNA > 35) c.fillText('Ā (' + ((1 - st.pA) * 100).toFixed(0) + '%)', sx + wA + wNA / 2, sy - 10);
        if (wA > 42 && hAB > 24) c.fillText('A∩B', sx + wA / 2, sy + hAB / 2 + 4);
        if (wNA > 42 && hnAB > 24) c.fillText('Ā∩B', sx + wA + wNA / 2, sy + hnAB / 2 + 4);

        // Vierfeldertafel rechts
        const tx = sx + sqSize + 34;
        const tw = Math.max(210, w - tx - 22);
        const colW = tw / 4, rowH = 38;
        const ty = sy + 24;
        const rows = [
          ['', 'A', 'Ā', 'Σ'],
          ['B', pAB.toFixed(3), pnAB.toFixed(3), pB.toFixed(3)],
          ['B̄', pAnB.toFixed(3), pnAnB.toFixed(3), (1 - pB).toFixed(3)],
          ['Σ', st.pA.toFixed(3), (1 - st.pA).toFixed(3), '1.000']
        ];
        c.font = '600 11.5px JetBrains Mono, monospace';
        for (let r = 0; r < 4; r++) {
          for (let col = 0; col < 4; col++) {
            const x = tx + col * colW, y = ty + r * rowH;
            c.fillStyle = (r === 1 && col === 1) ? pal.greenFill : ((r === 1 && col === 2) ? pal.amberFill : pal.panelBg);
            c.fillRect(x, y, colW, rowH);
            c.strokeStyle = pal.axis; c.lineWidth = 1;
            c.strokeRect(x, y, colW, rowH);
            c.fillStyle = (r === 0 || col === 0) ? pal.blue : pal.text;
            c.fillText(rows[r][col], x + colW / 2, y + rowH / 2 + 4);
          }
        }

        const indep = Math.abs(st.pBgA - st.pBgnA) < 0.015;
        renderLatex(latexEl, String.raw`\begin{gathered} P(B) = ${pAB.toFixed(3)} + ${pnAB.toFixed(3)} = ${pB.toFixed(3)} \\[4pt] P_B(A) = \frac{P(A\cap B)}{P(B)} = \frac{${pAB.toFixed(3)}}{${pB.toFixed(3)}} \approx ${(pAgB * 100).toFixed(2)}\,\% \qquad (${indep ? String.raw`A,B\text{ nahezu unabhängig}` : String.raw`A,B\text{ abhängig}`}) \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        st[k] = Number(e.target.value);
        const sp = container.querySelector('[data-v="' + k + '"]');
        if (sp) sp.textContent = st[k].toFixed(2);
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 14. NEU: SIGNIFIKANZTEST & FEHLER 1. / 2. ART (α vs. β) */
  MG.simulations.hyptest = {
    title: 'Hypothesentest: Ablehnungsbereich, α-Fehler & β-Fehler (n = 60)',
    mount(container) {
      const st = { side: 'right', p0: 0.40, p1: 0.58, crit: 31 };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Testrichtung</label><select data-k="side"><option value="right">Rechtsseitig (H₁: p > p₀)</option><option value="left">Linksseitig (H₁: p < p₀)</option></select></div>' +
            '<div class="sim-ctrl"><label>Nullhypothese p₀ <span data-v="p0">0.40</span></label><input type="range" data-k="p0" min="0.20" max="0.80" step="0.05" value="0.40"></div>' +
            '<div class="sim-ctrl"><label>Wahre Quote p₁ <span data-v="p1">0.58</span></label><input type="range" data-k="p1" min="0.15" max="0.85" step="0.01" value="0.58"></div>' +
            '<div class="sim-ctrl"><label>Kritische Grenze k <span data-v="crit">31</span></label><input type="range" data-k="crit" min="10" max="50" step="1" value="31"></div>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Feste Skala · Rot: Fehler 1. Art α unter H₀ (p₀) · Gelb: Fehler 2. Art β unter H₁ (p₁). Beachte die Gegenläufigkeit beim Verschieben von k!</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const n = 60;
        const pad = { l: 46, r: 18, t: 20, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, -0.5, n + 0.5, 0, 0.16, { xStep: 10, yStep: 0.04 });

        let alpha = 0, beta = 0;
        clipPlot(c, pad, pw, ph, function () {
          const barW = pw / (n + 1);
          for (let k = 0; k <= n; k++) {
            const pk0 = simBinomPmf(n, st.p0, k);
            const pk1 = simBinomPmf(n, st.p1, k);
            const inRej = st.side === 'right' ? (k >= st.crit) : (k <= st.crit);
            if (inRej) alpha += pk0;
            else beta += pk1;

            const bx = pad.l + k * barW;
            const sy0 = g.toY(pk0), sy1 = g.toY(pk1), base = g.toY(0);

            // H0 Verteilung (p0)
            c.fillStyle = inRej ? pal.roseFill : pal.blueFill;
            c.fillRect(bx + 1, sy0, Math.max(1.5, barW * 0.48), base - sy0);

            // H1 Verteilung (p1)
            c.fillStyle = !inRej ? pal.amberFill : pal.barMuted;
            c.fillRect(bx + 1 + barW * 0.45, sy1, Math.max(1.5, barW * 0.48), base - sy1);
          }

          const cx = g.toX(st.side === 'right' ? st.crit - 0.5 : st.crit + 0.5);
          c.strokeStyle = pal.rose; c.lineWidth = 2; c.setLineDash([5, 4]);
          c.beginPath(); c.moveTo(cx, pad.t); c.lineTo(cx, pad.t + ph); c.stroke();
          c.setLineDash([]);
        });

        const kLabel = st.side === 'right' ? String.raw`K=\{${st.crit},\dots,60\}` : String.raw`K=\{0,\dots,${st.crit}\}`;
        renderLatex(latexEl, String.raw`\begin{gathered} ${kLabel}, \qquad \alpha = P_{${st.p0.toFixed(2)}}(X\in K) = ${(alpha * 100).toFixed(2)}\,\% \\[4pt] \beta(p_1=${st.p1.toFixed(2)}) = P_{${st.p1.toFixed(2)}}(X\notin K) = ${(beta * 100).toFixed(2)}\,\% \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'side') {
          st.side = e.target.value;
          st.crit = st.side === 'right' ? 31 : 17;
          st.p1 = st.side === 'right' ? 0.58 : 0.25;
          container.querySelector('[data-k="crit"]').value = st.crit;
          container.querySelector('[data-v="crit"]').textContent = String(st.crit);
          container.querySelector('[data-k="p1"]').value = st.p1;
          container.querySelector('[data-v="p1"]').textContent = st.p1.toFixed(2);
        } else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = k === 'crit' ? String(st[k]) : st[k].toFixed(2);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 15. NEU: KONFIDENZINTERVALLE & STICHPROBEN-ÜBERDECKUNG */
  MG.simulations.confidence = {
    title: 'Konfidenzintervalle & Überdeckungswahrscheinlichkeit (25 Stichproben)',
    mount(container) {
      const st = { p: 0.45, n: 200, z: 1.96, samples: [] };

      function resample() {
        st.samples = [];
        for (let s = 0; s < 25; s++) {
          let hits = 0;
          for (let i = 0; i < st.n; i++) {
            if (Math.random() < st.p) hits++;
          }
          st.samples.push(hits / st.n);
        }
      }
      resample();

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Wahrer Anteil p <span data-v="p">0.45</span></label><input type="range" data-k="p" min="0.15" max="0.85" step="0.05" value="0.45"></div>' +
            '<div class="sim-ctrl"><label>Stichprobenumfang n <span data-v="n">200</span></label><input type="range" data-k="n" min="50" max="800" step="50" value="200"></div>' +
            '<div class="sim-ctrl"><label>Sicherheitsniveau</label><select data-k="z"><option value="1.645">90 % (z = 1,645)</option><option value="1.96" selected>95 % (z = 1,960)</option><option value="2.576">99 % (z = 2,576)</option></select></div>' +
            '<button type="button" class="icon-btn active" data-resample="1">25 neue Stichproben</button>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Jede Zeile zeigt ein zufälliges Konfidenzintervall auf [0; 1]. Grün = überdeckt den wahren Wert p; Rot = verfehlt p.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);

        const pad = { l: 38, r: 18, t: 22, b: 28 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const toX = x => pad.l + x * pw;

        c.fillStyle = pal.bg; c.fillRect(pad.l, pad.t, pw, ph);
        c.strokeStyle = pal.grid; c.lineWidth = 1;
        for (let v = 0; v <= 10; v++) {
          const sx = toX(v / 10);
          c.beginPath(); c.moveTo(sx, pad.t); c.lineTo(sx, pad.t + ph); c.stroke();
          c.fillStyle = pal.tick; c.font = '10px JetBrains Mono, monospace'; c.textAlign = 'center';
          c.fillText((v / 10).toFixed(1), sx, pad.t + ph + 14);
        }

        // Wahres p
        const pxTrue = toX(st.p);
        c.setLineDash([5, 4]); c.strokeStyle = pal.amber; c.lineWidth = 2;
        c.beginPath(); c.moveTo(pxTrue, pad.t); c.lineTo(pxTrue, pad.t + ph); c.stroke();
        c.setLineDash([]);
        c.fillStyle = pal.amber; c.font = '700 11px Inter, sans-serif';
        c.fillText('wahrer Anteil p = ' + st.p.toFixed(2), pxTrue, pad.t - 6);

        let covered = 0;
        let lastHalfW = 0;
        const rowStep = ph / 26;
        for (let i = 0; i < st.samples.length; i++) {
          const hVal = st.samples[i];
          const e = st.z * Math.sqrt((hVal * (1 - hVal)) / st.n);
          lastHalfW = e;
          const lo = Math.max(0, hVal - e), hi = Math.min(1, hVal + e);
          const ok = st.p >= lo && st.p <= hi;
          if (ok) covered++;
          const sy = pad.t + (i + 1) * rowStep;
          c.strokeStyle = ok ? pal.green : pal.rose;
          c.lineWidth = 2.2;
          c.beginPath(); c.moveTo(toX(lo), sy); c.lineTo(toX(hi), sy); c.stroke();
          c.fillStyle = ok ? pal.green : pal.rose;
          c.beginPath(); c.arc(toX(hVal), sy, 2.8, 0, Math.PI * 2); c.fill();
        }

        const pctCov = Math.round((covered / 25) * 100);
        renderLatex(latexEl, String.raw`\begin{gathered} \text{Überdeckung: } \frac{${covered}}{25} = ${pctCov}\,\%, \qquad e \approx ${st.z}\sqrt{\frac{h(1-h)}{${st.n}}} \approx \pm ${(lastHalfW * 100).toFixed(1)}\,\%\text{-Pkt.} \end{gathered}`, true);
      }

      container.addEventListener('click', function (e) {
        if (e.target.getAttribute('data-resample')) {
          resample();
          draw();
        }
      });

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        st[k] = Number(e.target.value);
        if (k === 'p' || k === 'n') resample();
        const sp = container.querySelector('[data-v="' + k + '"]');
        if (sp) sp.textContent = k === 'n' ? String(st[k]) : st[k].toFixed(2);
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };
})();
