(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { renderLatex } = MG.latex;
  const { setupHiDpiCanvas, simIntegrate, drawPlotGrid, clipPlot, getSimPalette } = MG.simHelpers;

  /* 1. FUNKTIONSKLASSEN, TRANSFORMATIONEN & UMKEHRFUNKTION */
  MG.simulations.functions = {
    title: 'Funktionsklassen, Transformationen g(x) = a·f(b(x−c)) + d & Umkehrfunktion',
    mount(container, node) {
      const classes = [
        { name: 'Natürliche e-Funktion: eˣ', tex: String.raw`e^{#}`, fn: x => Math.exp(x) },
        { name: 'Logarithmusfunktion: ln(x)', tex: String.raw`\ln(#)`, fn: x => x > 0.01 ? Math.log(x) : NaN },
        { name: 'Parabel (x ≥ 0 umkehrbar): x²', tex: String.raw`(#)^2`, fn: x => x * x },
        { name: 'Sinusfunktion: sin(x)', tex: String.raw`\sin(#)`, fn: x => Math.sin(x) }
      ];
      const defaultIdx = node && node.id === 'ana-ln' ? 1 : (node && node.id === 'ana-ganzrational' ? 2 : (node && node.id === 'ana-trig' ? 3 : 0));
      const st = { ci: defaultIdx, a: 1.0, b: 1.0, c: 0.0, d: 0.0, showInv: Boolean(node && (node.id === 'ana-umkehr' || node.id === 'ana-ln')) };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Basisfunktion f(x)</label><select data-k="ci">' + classes.map((c, i) => '<option value="' + i + '"' + (i === defaultIdx ? ' selected' : '') + '>' + c.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Streckung a <span data-v="a">1.0</span></label><input type="range" data-k="a" min="-2.5" max="2.5" step="0.1" value="1"></div>' +
            '<div class="sim-ctrl"><label>Frequenz / Stauchen b <span data-v="b">1.0</span></label><input type="range" data-k="b" min="0.4" max="2.5" step="0.1" value="1"></div>' +
            '<div class="sim-ctrl"><label>Verschiebung c (rechts) <span data-v="c">0.0</span></label><input type="range" data-k="c" min="-3" max="3" step="0.2" value="0"></div>' +
            '<div class="sim-ctrl"><label>Verschiebung d (hoch) <span data-v="d">0.0</span></label><input type="range" data-k="d" min="-3" max="3" step="0.2" value="0"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="showInv"' + (st.showInv ? ' checked' : '') + '> Spiegelung an y = x (Umkehrfunktion f⁻¹)</label>' +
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
        const cls = classes[st.ci];
        const xMin = -5, xMax = 5, yMin = -4, yMax = 4;
        const pad = { l: 42, r: 18, t: 18, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, xMin, xMax, yMin, yMax, { xStep: 1, yStep: 1 });

        clipPlot(c, pad, pw, ph, function () {
          // Basisfunktion f(x) gestrichelt
          c.setLineDash([4, 4]);
          c.beginPath();
          let pen = false;
          for (let i = 0; i <= 260; i++) {
            const x = xMin + (i / 260) * (xMax - xMin);
            const y = cls.fn(x);
            if (Number.isNaN(y) || !Number.isFinite(y) || y < yMin - 3 || y > yMax + 3) { pen = false; continue; }
            const sx = g.toX(x), sy = g.toY(y);
            if (!pen) { c.moveTo(sx, sy); pen = true; } else c.lineTo(sx, sy);
          }
          c.strokeStyle = pal.ghost; c.lineWidth = 1.6; c.stroke();
          c.setLineDash([]);

          // Transformierte Kurve g(x)
          const gx = x => st.a * cls.fn(st.b * (x - st.c)) + st.d;
          c.beginPath();
          pen = false;
          for (let i = 0; i <= 320; i++) {
            const x = xMin + (i / 320) * (xMax - xMin);
            const y = gx(x);
            if (Number.isNaN(y) || !Number.isFinite(y) || y < yMin - 4 || y > yMax + 4) { pen = false; continue; }
            const sx = g.toX(x), sy = g.toY(y);
            if (!pen) { c.moveTo(sx, sy); pen = true; } else c.lineTo(sx, sy);
          }
          c.strokeStyle = pal.blue; c.lineWidth = 2.8; c.stroke();

          if (st.showInv) {
            c.setLineDash([6, 4]);
            c.strokeStyle = pal.amber; c.lineWidth = 1.5;
            c.beginPath(); c.moveTo(g.toX(-4), g.toY(-4)); c.lineTo(g.toX(4), g.toY(4)); c.stroke();
            c.setLineDash([]);

            c.beginPath();
            pen = false;
            for (let i = 0; i <= 320; i++) {
              const t = xMin + (i / 320) * (xMax - xMin);
              const y = gx(t);
              if (Number.isNaN(y) || !Number.isFinite(y)) { pen = false; continue; }
              if (st.ci === 2 && st.b * (t - st.c) < 0) { pen = false; continue; }
              if (st.ci === 3 && Math.abs(st.b * (t - st.c)) > Math.PI / 2) { pen = false; continue; }
              if (y < xMin - 2 || y > xMax + 2 || t < yMin - 2 || t > yMax + 2) { pen = false; continue; }
              const sx = g.toX(y), sy = g.toY(t);
              if (!pen) { c.moveTo(sx, sy); pen = true; } else c.lineTo(sx, sy);
            }
            c.strokeStyle = pal.green; c.lineWidth = 2.4; c.stroke();
          }
        });

        const inner = (Math.abs(st.b - 1) < 0.05 ? '' : st.b.toFixed(1) + '\\cdot ') +
          (Math.abs(st.c) < 0.05 ? 'x' : '(x ' + (st.c > 0 ? '- ' + st.c.toFixed(1) : '+ ' + Math.abs(st.c).toFixed(1)) + ')');
        const bodyTex = cls.tex.replace('#', inner);
        const dStr = Math.abs(st.d) < 0.05 ? '' : (st.d > 0 ? ' + ' + st.d.toFixed(1) : ' - ' + Math.abs(st.d).toFixed(1));
        const aStr = Math.abs(st.a - 1) < 0.05 ? '' : st.a.toFixed(1) + '\\cdot ';
        renderLatex(latexEl, String.raw`g(x) = ${aStr}${bodyTex}${dStr}` + (st.showInv ? String.raw` \qquad (\text{Grün: Spiegelung an } y=x)` : ''), true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'ci') st.ci = Number(e.target.value);
        else if (k === 'showInv') st.showInv = e.target.checked;
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = st[k].toFixed(1);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 2. HDI & INTEGRALRECHNUNG (FESTES KOORDINATENSYSTEM OHNE ACHSEN-SPRINGEN) */
  MG.simulations.hdi = {
    title: 'Hauptsatz der Differential- und Integralrechnung (HDI) & Integralfunktion',
    mount(container) {
      const funcs = [
        { name: 'f(x) = x² − 1', tex: String.raw`x^2 - 1`, fn: x => x * x - 1, F: x => (x * x * x) / 3 - x, yMin: -2.2, yMax: 5.2, iMin: -12, iMax: 12, yStep1: 2, yStep2: 4 },
        { name: 'f(x) = sin(x)', tex: String.raw`\sin(x)`, fn: x => Math.sin(x), F: x => -Math.cos(x), yMin: -1.6, yMax: 1.6, iMin: -2.4, iMax: 2.4, yStep1: 1, yStep2: 1 },
        { name: 'f(x) = 0,25x³ − 1,5x', tex: String.raw`\frac{1}{4}x^3 - \frac{3}{2}x`, fn: x => 0.25 * x * x * x - 1.5 * x, F: x => 0.0625 * Math.pow(x, 4) - 0.75 * x * x, yMin: -3.2, yMax: 3.2, iMin: -5.5, iMax: 6.5, yStep1: 1, yStep2: 2 },
        { name: 'f(x) = 0,5·e^(0,5x) − 1', tex: String.raw`0{,}5e^{0{,}5x} - 1`, fn: x => 0.5 * Math.exp(0.5 * x) - 1, F: x => Math.exp(0.5 * x) - x, yMin: -1.6, yMax: 3.6, iMin: -4.0, iMax: 7.0, yStep1: 1, yStep2: 2 }
      ];
      const st = { fi: 0, a: -1.0, b: 2.0, n: 10, showRiemann: false };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Funktion f(x)</label><select data-k="fi">' + funcs.map((f, i) => '<option value="' + i + '">' + f.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Untere Grenze a <span data-v="a">-1.0</span></label><input type="range" data-k="a" min="-3" max="3" step="0.1" value="-1"></div>' +
            '<div class="sim-ctrl"><label>Obere Grenze b <span data-v="b">2.0</span></label><input type="range" data-k="b" min="-3" max="3" step="0.1" value="2"></div>' +
            '<div class="sim-ctrl"><label>Riemann-Streifen n <span data-v="n">10</span></label><input type="range" data-k="n" min="2" max="40" step="1" value="10"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="riemann"> Rechteck-Näherung zeigen</label>' +
          '</div>' +
          '<div class="sim-canvas-box" style="height:390px;"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Festes Koordinatensystem: Beim Verschieben von a hebt oder senkt sich der Graph von Iₐ(x), während Achsen und Ursprung (0|0) unverändert stehen bleiben.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const fObj = funcs[st.fi];
        const xMin = -3.4, xMax = 3.4;

        const padTop = { l: 44, r: 22, t: 18, b: 18 };
        const ph1 = Math.floor((h - 60) * 0.50);
        const pw = w - padTop.l - padTop.r;
        const g1 = drawPlotGrid(c, padTop, pw, ph1, xMin, xMax, fObj.yMin, fObj.yMax, { xStep: 1, yStep: fObj.yStep1 });

        const lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b), sign = st.b >= st.a ? 1 : -1;
        clipPlot(c, padTop, pw, ph1, function () {
          const steps = 160;
          for (let i = 0; i < steps; i++) {
            const x1 = lo + (i / steps) * (hi - lo);
            const x2 = lo + ((i + 1) / steps) * (hi - lo);
            const xm = 0.5 * (x1 + x2);
            const ym = fObj.fn(xm);
            const pos = (ym * sign) >= 0;
            c.fillStyle = pos ? pal.blueFill : pal.roseFill;
            const sx1 = g1.toX(x1), sx2 = g1.toX(x2), sy0 = g1.toY(0), sy = g1.toY(ym);
            c.fillRect(sx1, Math.min(sy0, sy), Math.max(1, sx2 - sx1 + 0.5), Math.abs(sy - sy0));
          }

          if (st.showRiemann && Math.abs(hi - lo) > 0.05) {
            const dx = (hi - lo) / st.n;
            for (let i = 0; i < st.n; i++) {
              const xm = lo + (i + 0.5) * dx;
              const ym = fObj.fn(xm);
              const rx1 = g1.toX(lo + i * dx), rx2 = g1.toX(lo + (i + 1) * dx);
              const ry0 = g1.toY(0), ry = g1.toY(ym);
              c.strokeStyle = pal.amber;
              c.lineWidth = 1.2;
              c.strokeRect(rx1, Math.min(ry0, ry), rx2 - rx1, Math.abs(ry - ry0));
            }
          }

          c.beginPath();
          for (let i = 0; i <= 260; i++) {
            const x = xMin + (i / 260) * (xMax - xMin);
            const px = g1.toX(x), py = g1.toY(fObj.fn(x));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.strokeStyle = pal.blue; c.lineWidth = 2.5; c.stroke();

          [st.a, st.b].forEach(function (xv, idx) {
            const sx = g1.toX(xv);
            c.strokeStyle = idx === 0 ? pal.amber : pal.green;
            c.setLineDash([4, 4]);
            c.beginPath(); c.moveTo(sx, padTop.t); c.lineTo(sx, padTop.t + ph1); c.stroke();
            c.setLineDash([]);
          });
        });

        c.fillStyle = pal.blue; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'left';
        c.fillText('f(x) — Änderungsrate', padTop.l + 8, padTop.t + 14);

        const padBot = { l: 44, r: 22, t: padTop.t + ph1 + 28, b: 22 };
        const ph2 = h - padBot.t - padBot.b;
        // Feste y-Achse für I_a(x), damit sich der Ursprung niemals verschiebt!
        const g2 = drawPlotGrid(c, padBot, pw, ph2, xMin, xMax, fObj.iMin, fObj.iMax, { xStep: 1, yStep: fObj.yStep2 });

        const ib = fObj.F(st.b) - fObj.F(st.a);
        const slope = fObj.fn(st.b);
        clipPlot(c, padBot, pw, ph2, function () {
          c.beginPath();
          for (let i = 0; i <= 240; i++) {
            const x = xMin + (i / 240) * (xMax - xMin);
            const y = fObj.F(x) - fObj.F(st.a);
            const px = g2.toX(x), py = g2.toY(y);
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.strokeStyle = pal.purple; c.lineWidth = 2.5; c.stroke();

          const tx1 = st.b - 0.85, tx2 = st.b + 0.85;
          c.beginPath();
          c.moveTo(g2.toX(tx1), g2.toY(ib + slope * (tx1 - st.b)));
          c.lineTo(g2.toX(tx2), g2.toY(ib + slope * (tx2 - st.b)));
          c.strokeStyle = pal.amber; c.lineWidth = 2.1; c.stroke();

          c.fillStyle = pal.amber; c.beginPath(); c.arc(g2.toX(st.a), g2.toY(0), 4.8, 0, Math.PI * 2); c.fill();
          c.fillStyle = pal.green; c.beginPath(); c.arc(g2.toX(st.b), g2.toY(ib), 5.5, 0, Math.PI * 2); c.fill();
        });

        c.fillStyle = pal.purple; c.textAlign = 'left';
        c.fillText('Iₐ(x) = ∫ₐˣ f(t) dt — Bestand (Tangentensteigung bei b = f(b))', padBot.l + 8, padBot.t + 14);

        const areaTotal = simIntegrate(x => Math.abs(fObj.fn(x)), lo, hi, 200);
        renderLatex(latexEl, String.raw`\begin{gathered} \int_{${st.a.toFixed(1)}}^{${st.b.toFixed(1)}} \left(${fObj.tex}\right)\,dx = ${ib.toFixed(3)}, \qquad A_{\text{ges}} = ${areaTotal.toFixed(3)} \\[4pt] I_a'(${st.b.toFixed(1)}) = f(${st.b.toFixed(1)}) = ${slope.toFixed(3)} \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'fi') st.fi = Number(e.target.value);
        else if (k === 'riemann') st.showRiemann = e.target.checked;
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = k === 'n' ? String(st[k]) : st[k].toFixed(1);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 3. 3D ROTATIONSKÖRPER IM KOORDINATENSYSTEM (FESTER URSPRUNG O) */
  MG.simulations.rotation = {
    title: '3D-Rotationskörper um die x-Achse im Koordinatensystem',
    mount(container) {
      const profiles = [
        { name: 'Paraboloid: f(x) = √x', tex: String.raw`\sqrt{x}`, fn: x => Math.sqrt(Math.max(0, x)) },
        { name: 'Kelch: f(x) = 0,25x² + 0,4', tex: String.raw`0{,}25x^2 + 0{,}4`, fn: x => 0.25 * x * x + 0.4 },
        { name: 'Vase: f(x) = 1,1 + 0,5·sin(1,6x)', tex: String.raw`1{,}1 + 0{,}5\sin(1{,}6x)`, fn: x => 1.1 + 0.5 * Math.sin(1.6 * x) },
        { name: 'Horn: f(x) = 2,2·e^(−0,35x)', tex: String.raw`2{,}2e^{-0{,}35x}`, fn: x => 2.2 * Math.exp(-0.35 * x) }
      ];
      const st = { pi: 0, a: 0.0, b: 4.0, sweep: 360, discs: 16, yaw: -0.58, pitch: 0.36 };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Randfunktion f(x)</label><select data-k="pi">' + profiles.map((p, i) => '<option value="' + i + '">' + p.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Grenze a <span data-v="a">0.0</span></label><input type="range" data-k="a" min="0" max="2.5" step="0.1" value="0"></div>' +
            '<div class="sim-ctrl"><label>Grenze b <span data-v="b">4.0</span></label><input type="range" data-k="b" min="1" max="4.5" step="0.1" value="4"></div>' +
            '<div class="sim-ctrl"><label>Drehwinkel φ <span data-v="sweep">360°</span></label><input type="range" data-k="sweep" min="30" max="360" step="10" value="360"></div>' +
            '<div class="sim-ctrl"><label>Scheiben n <span data-v="discs">16</span></label><input type="range" data-k="discs" min="6" max="28" step="1" value="16"></div>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas style="cursor:grab;"></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Fester Koordinatenursprung O(0|0|0) · Mit Finger oder Maus ziehen zum Drehen.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function project(x, y, z, cx, cy, scale) {
        const cyaw = Math.cos(st.yaw), syaw = Math.sin(st.yaw);
        const cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
        const x1 = x * cyaw - z * syaw;
        const z1 = x * syaw + z * cyaw;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const persp = 9.5 / (9.5 - z2 * 0.45);
        return { sx: cx + x1 * scale * persp, sy: cy - y2 * scale * persp, depth: z2 };
      }

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.fillStyle = pal.bg; c.fillRect(0, 0, w, h);

        const prof = profiles[st.pi];
        const a = Math.min(st.a, st.b - 0.2), b = st.b;
        const cx = w * 0.48, cy = h * 0.54, scale = Math.min(w, h) * 0.132;
        const xCenter = 2.25; // Fester Mittelpunkt der 3D-Szene – Ursprung O verschiebt sich nicht!
        const P = (x, y, z) => project(x - xCenter, y, z, cx, cy, scale);

        const axes = [
          { from: [-0.6, 0, 0], to: [5.2, 0, 0], label: 'x', col: pal.blue },
          { from: [0, -2.6, 0], to: [0, 2.7, 0], label: 'y', col: pal.tick },
          { from: [0, 0, -2.7], to: [0, 0, 2.7], label: 'z', col: pal.tick }
        ];
        for (const ax of axes) {
          const p1 = P(...ax.from), p2 = P(...ax.to);
          c.beginPath(); c.moveTo(p1.sx, p1.sy); c.lineTo(p2.sx, p2.sy);
          c.strokeStyle = ax.col; c.globalAlpha = 0.65; c.lineWidth = 1.5; c.stroke();
          c.globalAlpha = 1; c.fillStyle = ax.col; c.font = '700 12px Inter, sans-serif';
          c.fillText(ax.label, p2.sx + 6, p2.sy + 3);
        }

        const originP = P(0, 0, 0);
        c.fillStyle = pal.amber;
        c.beginPath(); c.arc(originP.sx, originP.sy, 4, 0, Math.PI * 2); c.fill();
        c.font = '600 10.5px JetBrains Mono, monospace';
        c.fillText('O', originP.sx - 12, originP.sy + 12);

        const maxPhi = (st.sweep * Math.PI) / 180;
        const segs = 32;
        const rings = [];
        for (let i = 0; i <= st.discs; i++) {
          const x = a + (i / st.discs) * (b - a);
          const r = Math.max(0.02, prof.fn(x));
          const centerP = P(x, 0, 0);
          rings.push({ x, r, depth: centerP.depth });
        }
        rings.sort((u, v) => u.depth - v.depth);

        for (const ring of rings) {
          c.beginPath();
          for (let s = 0; s <= segs; s++) {
            const ang = (s / segs) * maxPhi;
            const pt = P(ring.x, ring.r * Math.cos(ang), ring.r * Math.sin(ang));
            if (s === 0) c.moveTo(pt.sx, pt.sy); else c.lineTo(pt.sx, pt.sy);
          }
          if (st.sweep >= 359) c.closePath();
          c.fillStyle = pal.blueFill; c.fill();
          c.strokeStyle = pal.blue; c.globalAlpha = 0.55; c.lineWidth = 1.2; c.stroke();
          c.globalAlpha = 1;
        }

        [0, maxPhi].forEach(function (ang, idx) {
          c.beginPath();
          for (let i = 0; i <= 50; i++) {
            const x = a + (i / 50) * (b - a);
            const r = prof.fn(x);
            const pt = P(x, r * Math.cos(ang), r * Math.sin(ang));
            if (i === 0) c.moveTo(pt.sx, pt.sy); else c.lineTo(pt.sx, pt.sy);
          }
          c.strokeStyle = idx === 0 ? pal.amber : pal.green; c.lineWidth = 2.6; c.stroke();
        });

        const volDivPi = simIntegrate(x => Math.pow(prof.fn(x), 2), a, b, 200);
        const vol = Math.PI * volDivPi * (st.sweep / 360);
        renderLatex(latexEl, String.raw`V = \pi \int_{${a.toFixed(1)}}^{${b.toFixed(1)}} \bigl(${prof.tex}\bigr)^2\,dx \;\approx\; ${volDivPi.toFixed(2)}\pi \;\approx\; ${(Math.PI * volDivPi).toFixed(2)}\text{ VE}` + (st.sweep < 360 ? String.raw` \;\;(${st.sweep}^\circ:\; ${vol.toFixed(2)})` : ''), true);
      }

      let drag = false, lx = 0, ly = 0;
      cv.addEventListener('pointerdown', function (e) {
        drag = true; lx = e.clientX; ly = e.clientY; cv.style.cursor = 'grabbing';
        if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (err) {} }
      });
      cv.addEventListener('pointermove', function (e) {
        if (!drag) return;
        st.yaw += (e.clientX - lx) * 0.011;
        st.pitch = Math.max(-1.2, Math.min(1.2, st.pitch + (e.clientY - ly) * 0.011));
        lx = e.clientX; ly = e.clientY;
        draw();
      });
      const stopDrag = function () { drag = false; cv.style.cursor = 'grab'; };
      cv.addEventListener('pointerup', stopDrag);
      cv.addEventListener('pointercancel', stopDrag);

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        st[k] = Number(e.target.value);
        const sp = container.querySelector('[data-v="' + k + '"]');
        if (sp) sp.textContent = k === 'sweep' ? st[k] + '°' : (k === 'discs' ? String(st[k]) : st[k].toFixed(1));
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 4. ABLEITUNGSBEGRIFF & KURVENDISKUSSION */
  MG.simulations.tangent = {
    title: 'Ableitungsbegriff (Sekante → Tangente) & Funktionsgraph vs. f\'(x)',
    mount(container) {
      const funcs = [
        { name: 'f(x) = 0,25x³ − 1,5x', fn: x => 0.25 * x * x * x - 1.5 * x, df: x => 0.75 * x * x - 1.5, ddf: x => 1.5 * x },
        { name: 'f(x) = x² − 2x', fn: x => x * x - 2 * x, df: x => 2 * x - 2, ddf: () => 2 },
        { name: 'f(x) = sin(x)', fn: x => Math.sin(x), df: x => Math.cos(x), ddf: x => -Math.sin(x) },
        { name: 'f(x) = x·e^(−0,4x)', fn: x => x * Math.exp(-0.4 * x), df: x => (1 - 0.4 * x) * Math.exp(-0.4 * x), ddf: x => (-0.8 + 0.16 * x) * Math.exp(-0.4 * x) }
      ];
      const st = { fi: 0, x0: 1.0, h: 1.2, showDf: true, showDdf: false };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Funktion f(x)</label><select data-k="fi">' + funcs.map((f, i) => '<option value="' + i + '">' + f.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Stelle x₀ <span data-v="x0">1.0</span></label><input type="range" data-k="x0" min="-2.8" max="2.8" step="0.05" value="1.0"></div>' +
            '<div class="sim-ctrl"><label>Sekantenabstand h <span data-v="h">1.20</span></label><input type="range" data-k="h" min="0.02" max="2.0" step="0.02" value="1.2"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="showDf" checked> f\'(x) zeigen</label>' +
            '<label class="sim-check"><input type="checkbox" data-k="showDdf"> f\'\'(x) zeigen</label>' +
          '</div>' +
          '<div class="sim-canvas-box" style="height:385px;"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Verringere h → 0, um den Übergang von der Sekante (gelb) zur Tangente (grün) zu beobachten.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const f = funcs[st.fi];
        const xMin = -3.4, xMax = 3.4;

        const pad1 = { l: 42, r: 20, t: 18, b: 18 };
        const ph1 = Math.floor((h - 56) * 0.55);
        const pw = w - pad1.l - pad1.r;
        const g1 = drawPlotGrid(c, pad1, pw, ph1, xMin, xMax, -3.2, 3.2, { xStep: 1, yStep: 1 });

        const x0 = st.x0, x1 = st.x0 + st.h;
        const y0 = f.fn(x0), y1 = f.fn(x1);
        const ms = (y1 - y0) / st.h;
        const mt = f.df(x0);

        clipPlot(c, pad1, pw, ph1, function () {
          c.beginPath();
          for (let i = 0; i <= 240; i++) {
            const x = xMin + (i / 240) * (xMax - xMin);
            const px = g1.toX(x), py = g1.toY(f.fn(x));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.strokeStyle = pal.blue; c.lineWidth = 2.5; c.stroke();

          c.setLineDash([5, 4]);
          c.strokeStyle = pal.amber; c.lineWidth = 1.8;
          c.beginPath();
          c.moveTo(g1.toX(xMin), g1.toY(y0 + ms * (xMin - x0)));
          c.lineTo(g1.toX(xMax), g1.toY(y0 + ms * (xMax - x0)));
          c.stroke();
          c.setLineDash([]);

          c.strokeStyle = pal.green; c.lineWidth = 2.2;
          c.beginPath();
          c.moveTo(g1.toX(x0 - 1.4), g1.toY(y0 + mt * (-1.4)));
          c.lineTo(g1.toX(x0 + 1.4), g1.toY(y0 + mt * 1.4));
          c.stroke();

          c.strokeStyle = pal.amber; c.globalAlpha = 0.75;
          c.beginPath();
          c.moveTo(g1.toX(x0), g1.toY(y0));
          c.lineTo(g1.toX(x1), g1.toY(y0));
          c.lineTo(g1.toX(x1), g1.toY(y1));
          c.stroke();
          c.globalAlpha = 1;

          c.fillStyle = pal.green; c.beginPath(); c.arc(g1.toX(x0), g1.toY(y0), 5, 0, Math.PI * 2); c.fill();
          c.fillStyle = pal.amber; c.beginPath(); c.arc(g1.toX(x1), g1.toY(y1), 4.5, 0, Math.PI * 2); c.fill();
        });

        const pad2 = { l: 42, r: 20, t: pad1.t + ph1 + 26, b: 20 };
        const ph2 = h - pad2.t - pad2.b;
        const g2 = drawPlotGrid(c, pad2, pw, ph2, xMin, xMax, -3.0, 3.0, { xStep: 1, yStep: 1 });

        clipPlot(c, pad2, pw, ph2, function () {
          if (st.showDf) {
            c.beginPath();
            for (let i = 0; i <= 240; i++) {
              const x = xMin + (i / 240) * (xMax - xMin);
              const px = g2.toX(x), py = g2.toY(f.df(x));
              if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.strokeStyle = pal.purple; c.lineWidth = 2.2; c.stroke();
            c.fillStyle = pal.purple; c.beginPath(); c.arc(g2.toX(x0), g2.toY(mt), 5, 0, Math.PI * 2); c.fill();
          }

          if (st.showDdf) {
            c.beginPath();
            for (let i = 0; i <= 240; i++) {
              const x = xMin + (i / 240) * (xMax - xMin);
              const px = g2.toX(x), py = g2.toY(f.ddf(x));
              if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.strokeStyle = pal.rose; c.lineWidth = 1.6; c.stroke();
          }
        });

        c.strokeStyle = pal.green; c.globalAlpha = 0.5;
        c.setLineDash([3, 3]);
        c.beginPath(); c.moveTo(g1.toX(x0), pad1.t); c.lineTo(g2.toX(x0), pad2.t + ph2); c.stroke();
        c.setLineDash([]);
        c.globalAlpha = 1;

        const bTan = y0 - mt * x0;
        const bStr = bTan >= 0 ? '+ ' + bTan.toFixed(2) : '- ' + Math.abs(bTan).toFixed(2);
        renderLatex(latexEl, String.raw`\begin{gathered} m_{\text{Sek}} = ${ms.toFixed(3)} \;\xrightarrow{h\to 0}\; f'(${x0.toFixed(2)}) = ${mt.toFixed(3)} \\[4pt] t(x) = ${mt.toFixed(2)}x ${bStr} \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'showDf' || k === 'showDdf') st[k] = e.target.checked;
        else if (k === 'fi') st.fi = Number(e.target.value);
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = k === 'h' ? st[k].toFixed(2) : st[k].toFixed(1);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 5. WACHSTUMSMODELLE & DGL (FESTES KOORDINATENSYSTEM y ∈ [0; 180]) */
  MG.simulations.growth = {
    title: 'Wachstumsmodelle (Exponentiell, Beschränkt, Logistisch) & Richtungsfeld',
    mount(container) {
      const st = { mode: 'log', S: 100, a: 0.35, f0: 10, field: true };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Modell</label><select data-k="mode"><option value="log">Logistisches Wachstum</option><option value="beschr">Beschränktes Wachstum</option><option value="cmp">Vergleich (Exp / Beschr / Log)</option></select></div>' +
            '<div class="sim-ctrl"><label>Schranke S <span data-v="S">100</span></label><input type="range" data-k="S" min="40" max="150" step="5" value="100"></div>' +
            '<div class="sim-ctrl"><label>Wachstumsrate a <span data-v="a">0.35</span></label><input type="range" data-k="a" min="0.1" max="0.8" step="0.05" value="0.35"></div>' +
            '<div class="sim-ctrl"><label>Anfangsbestand f(0) <span data-v="f0">10</span></label><input type="range" data-k="f0" min="2" max="60" step="2" value="10"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="field" checked> Richtungsfeld (DGL)</label>' +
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
        // Feste Achsen: t ∈ [0, 18], f(t) ∈ [0, 180] – Schranke S verschiebt das System niemals!
        const tMax = 18, yMax = 180;
        const pad = { l: 46, r: 20, t: 18, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, 0, tMax, 0, yMax, { xStep: 2, yStep: 30 });

        const fLog = t => st.S / (1 + ((st.S / st.f0) - 1) * Math.exp(-st.a * t));
        const fBeschr = t => st.S - (st.S - st.f0) * Math.exp(-st.a * 0.45 * t);
        const fExp = t => st.f0 * Math.exp(st.a * 0.45 * t);

        clipPlot(c, pad, pw, ph, function () {
          if (st.field && st.mode !== 'cmp') {
            const cols = 18, rows = 11;
            c.strokeStyle = pal.ghost;
            c.lineWidth = 1.1;
            for (let i = 1; i < cols; i++) {
              for (let j = 1; j < rows; j++) {
                const t = (i / cols) * tMax;
                const y = (j / rows) * yMax;
                const dy = st.mode === 'log' ? (st.a / st.S) * y * (st.S - y) : (st.a * 0.45) * (st.S - y);
                const slopePx = -(dy * ph / yMax) / (pw / tMax);
                const ang = Math.atan(slopePx);
                const sx = g.toX(t), sy = g.toY(y), len = 8;
                c.beginPath();
                c.moveTo(sx - Math.cos(ang) * len, sy - Math.sin(ang) * len);
                c.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
                c.stroke();
              }
            }
          }

          c.setLineDash([6, 5]);
          c.strokeStyle = pal.amber;
          c.beginPath(); c.moveTo(pad.l, g.toY(st.S)); c.lineTo(pad.l + pw, g.toY(st.S)); c.stroke();
          c.setLineDash([]);
          c.fillStyle = pal.amber; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'left';
          c.fillText('S = ' + st.S, pad.l + 8, g.toY(st.S) - 7);

          const plotCurve = function (fn, col, lw) {
            c.beginPath();
            for (let i = 0; i <= 200; i++) {
              const t = (i / 200) * tMax;
              const y = fn(t);
              const sx = g.toX(t), sy = g.toY(y);
              if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
            }
            c.strokeStyle = col; c.lineWidth = lw; c.stroke();
          };

          if (st.mode === 'log' || st.mode === 'cmp') plotCurve(fLog, pal.blue, 2.6);
          if (st.mode === 'beschr' || st.mode === 'cmp') plotCurve(fBeschr, pal.green, 2.4);
          if (st.mode === 'cmp') plotCurve(fExp, pal.rose, 2.0);

          if (st.mode === 'log' && st.f0 < st.S) {
            const tw = Math.log((st.S / st.f0) - 1) / st.a;
            if (tw >= 0 && tw <= tMax) {
              c.fillStyle = pal.amber;
              c.beginPath(); c.arc(g.toX(tw), g.toY(st.S / 2), 5.5, 0, Math.PI * 2); c.fill();
              c.fillText('W(' + tw.toFixed(1) + ' | ' + (st.S / 2).toFixed(0) + ')', g.toX(tw) + 8, g.toY(st.S / 2) + 4);
            }
          }
        });

        if (st.mode === 'log' && st.f0 < st.S) {
          const tw = Math.log((st.S / st.f0) - 1) / st.a;
          renderLatex(latexEl, String.raw`\begin{gathered} f(t) = \frac{${st.S}}{1 + ${((st.S / st.f0) - 1).toFixed(2)}\,e^{-${st.a.toFixed(2)}t}} \\[4pt] t_W \approx ${tw.toFixed(2)} \;\text{bei}\; f(t_W)=\frac{S}{2}=${(st.S / 2).toFixed(0)} \end{gathered}`, true);
        } else if (st.mode === 'beschr') {
          renderLatex(latexEl, String.raw`f(t) = ${st.S} - ${st.S - st.f0}\,e^{-${(st.a * 0.45).toFixed(2)}t}, \qquad f'(t) = ${(st.a * 0.45).toFixed(2)}\cdot(${st.S}-f(t))`, true);
        } else {
          renderLatex(latexEl, String.raw`\text{Blau: Logistisch} \quad \text{Grün: Beschränkt} \quad \text{Rot: Exp. } f(t)=${st.f0}\,e^{${(st.a * 0.45).toFixed(2)}t}`, true);
        }
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'mode') st.mode = e.target.value;
        else if (k === 'field') st.field = e.target.checked;
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = k === 'a' ? st[k].toFixed(2) : String(st[k]);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 6. NEU: FUNKTIONENSCHAREN & ORTSKURVE (FESTES KOORDINATENSYSTEM) */
  MG.simulations.scharen = {
    title: 'Funktionenscharen fₜ(x) & Ortskurve der Extrempunkte',
    mount(container) {
      const fams = [
        {
          name: 'e-Schar: fₜ(x) = (x − t)·e^(0,5x)',
          fn: (x, t) => (x - t) * Math.exp(0.5 * x),
          extrema: t => [{ x: t - 2, y: -2 * Math.exp(0.5 * t - 1), kind: 'T' }],
          locus: x => -2 * Math.exp(0.5 * x),
          tex: t => String.raw`f_{${t.toFixed(1)}}(x) = (x - ${t.toFixed(1)})e^{0{,}5x}`,
          locusTex: String.raw`\text{Ortskurve: } y = -2\,e^{0{,}5x}`
        },
        {
          name: 'Parabelschar: fₜ(x) = 0,5x² − t·x + 0,5t',
          fn: (x, t) => 0.5 * x * x - t * x + 0.5 * t,
          extrema: t => [{ x: t, y: -0.5 * t * t + 0.5 * t, kind: 'T' }],
          locus: x => -0.5 * x * x + 0.5 * x,
          tex: t => String.raw`f_{${t.toFixed(1)}}(x) = 0{,}5x^2 - ${t.toFixed(1)}x + ${(0.5 * t).toFixed(2)}`,
          locusTex: String.raw`\text{Ortskurve: } y = -0{,}5x^2 + 0{,}5x`
        },
        {
          name: 'Kubische Schar: fₜ(x) = 0,25x³ − t·x (t > 0)',
          fn: (x, t) => 0.25 * x * x * x - t * x,
          extrema: t => t > 0.05 ? [
            { x: -Math.sqrt((4 * t) / 3), y: (2 * t * Math.sqrt((4 * t) / 3)) / 3, kind: 'H' },
            { x: Math.sqrt((4 * t) / 3), y: -(2 * t * Math.sqrt((4 * t) / 3)) / 3, kind: 'T' }
          ] : [],
          locus: x => -0.5 * x * x * x,
          tex: t => String.raw`f_{${t.toFixed(1)}}(x) = 0{,}25x^3 - ${t.toFixed(1)}x`,
          locusTex: String.raw`\text{Ortskurve: } y = -0{,}5x^3`
        }
      ];
      const st = { fi: 0, t: 1.5, showLocus: true, showGhosts: true };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Funktionenschar</label><select data-k="fi">' + fams.map((f, i) => '<option value="' + i + '">' + f.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Scharparameter t <span data-v="t">1.5</span></label><input type="range" data-k="t" min="0.2" max="3.2" step="0.1" value="1.5"></div>' +
            '<label class="sim-check"><input type="checkbox" data-k="showLocus" checked> Ortskurve einblenden</label>' +
            '<label class="sim-check"><input type="checkbox" data-k="showGhosts" checked> Nachbarkurven (t±1)</label>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Verändere den Scharparameter t und verfolge, wie der Extrempunkt exakt auf der gelben Ortskurve wandert.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const fam = fams[st.fi];
        const xMin = -5, xMax = 5, yMin = -5, yMax = 5;
        const pad = { l: 42, r: 18, t: 18, b: 26 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, xMin, xMax, yMin, yMax, { xStep: 1, yStep: 1 });

        const plotFn = function (fn, col, lw, dashed) {
          c.save();
          if (dashed) c.setLineDash([4, 4]);
          c.beginPath();
          let pen = false;
          for (let i = 0; i <= 280; i++) {
            const x = xMin + (i / 280) * (xMax - xMin);
            const y = fn(x);
            if (!Number.isFinite(y) || y < yMin - 6 || y > yMax + 6) { pen = false; continue; }
            const sx = g.toX(x), sy = g.toY(y);
            if (!pen) { c.moveTo(sx, sy); pen = true; } else c.lineTo(sx, sy);
          }
          c.strokeStyle = col; c.lineWidth = lw; c.stroke();
          c.restore();
        };

        clipPlot(c, pad, pw, ph, function () {
          if (st.showGhosts) {
            plotFn(x => fam.fn(x, st.t - 1), pal.ghost, 1.3, true);
            plotFn(x => fam.fn(x, st.t + 1), pal.ghost, 1.3, true);
          }
          if (st.showLocus) {
            plotFn(fam.locus, pal.amber, 2.2, true);
          }
          plotFn(x => fam.fn(x, st.t), pal.blue, 2.8, false);

          const exts = fam.extrema(st.t);
          for (const ex of exts) {
            c.fillStyle = pal.amber;
            c.beginPath(); c.arc(g.toX(ex.x), g.toY(ex.y), 5.5, 0, Math.PI * 2); c.fill();
            c.fillStyle = pal.text; c.font = '700 11px Inter, sans-serif'; c.textAlign = 'left';
            c.fillText(ex.kind + '(' + ex.x.toFixed(1) + ' | ' + ex.y.toFixed(1) + ')', g.toX(ex.x) + 8, g.toY(ex.y) - 6);
          }
        });

        const ex0 = fam.extrema(st.t)[0];
        const extTex = ex0 ? String.raw`${ex0.kind}_{${st.t.toFixed(1)}}\!\left(${ex0.x.toFixed(2)} \;\middle|\; ${ex0.y.toFixed(2)}\right)` : '';
        renderLatex(latexEl, String.raw`\begin{gathered} ${fam.tex(st.t)}, \qquad ${extTex} \\[4pt] ${fam.locusTex} \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'fi') st.fi = Number(e.target.value);
        else if (k === 'showLocus' || k === 'showGhosts') st[k] = e.target.checked;
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = st[k].toFixed(1);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 7. NEU: EXTREMWERTPROBLEM (GEOMETRIE & ZIELFUNKTION IN FESTEN ACHSEN) */
  MG.simulations.extremwert = {
    title: 'Extremwertprobleme unter Nebenbedingung: Figur & Zielfunktion A(u)',
    mount(container) {
      const shapes = [
        { name: 'Rechteck unter f(x) = 9 − x²', objLabel: 'A(u) = 2u·(9−u²)', uOpt: Math.sqrt(3), fnObj: u => 2 * u * (9 - u * u), objMax: 25, tex: u => String.raw`A(${u.toFixed(2)}) = 2\cdot ${u.toFixed(2)}\cdot(9-${u.toFixed(2)}^2) \approx ${(2 * u * (9 - u * u)).toFixed(2)}` },
        { name: 'Gleichschenkliges Dreieck (Spitze im Ursprung)', objLabel: 'A(u) = u·(9−u²)', uOpt: Math.sqrt(3), fnObj: u => u * (9 - u * u), objMax: 14, tex: u => String.raw`A(${u.toFixed(2)}) = ${u.toFixed(2)}\cdot(9-${u.toFixed(2)}^2) \approx ${(u * (9 - u * u)).toFixed(2)}` }
      ];
      const st = { si: 0, u: 1.2 };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Optimierungsfigur</label><select data-k="si">' + shapes.map((s, i) => '<option value="' + i + '">' + s.name + '</option>').join('') + '</select></div>' +
            '<div class="sim-ctrl"><label>Halbe Breite u ∈ (0; 3) <span data-v="u">1.20</span></label><input type="range" data-k="u" min="0.1" max="2.95" step="0.05" value="1.2"></div>' +
          '</div>' +
          '<div class="sim-canvas-box" style="height:370px;"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Oben: Eingeschriebene Fläche unter f(x) = 9 − x² · Unten: Zugehörige Zielfunktion A(u) mit globalem Maximum bei u = √3 ≈ 1,73.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        const pal = getSimPalette();
        c.clearRect(0, 0, w, h);
        const shp = shapes[st.si];
        const f = x => 9 - x * x;

        const padTop = { l: 44, r: 20, t: 16, b: 20 };
        const ph1 = Math.floor((h - 58) * 0.54);
        const pw = w - padTop.l - padTop.r;
        const g1 = drawPlotGrid(c, padTop, pw, ph1, -3.6, 3.6, -0.5, 10, { xStep: 1, yStep: 3 });

        clipPlot(c, padTop, pw, ph1, function () {
          const fu = f(st.u);
          c.fillStyle = pal.greenFill;
          c.strokeStyle = pal.green;
          c.lineWidth = 2;
          c.beginPath();
          if (st.si === 0) {
            c.moveTo(g1.toX(-st.u), g1.toY(0));
            c.lineTo(g1.toX(st.u), g1.toY(0));
            c.lineTo(g1.toX(st.u), g1.toY(fu));
            c.lineTo(g1.toX(-st.u), g1.toY(fu));
          } else {
            c.moveTo(g1.toX(0), g1.toY(0));
            c.lineTo(g1.toX(st.u), g1.toY(fu));
            c.lineTo(g1.toX(-st.u), g1.toY(fu));
          }
          c.closePath(); c.fill(); c.stroke();

          c.beginPath();
          for (let i = 0; i <= 200; i++) {
            const x = -3.6 + (i / 200) * 7.2;
            const px = g1.toX(x), py = g1.toY(f(x));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.strokeStyle = pal.blue; c.lineWidth = 2.5; c.stroke();

          c.fillStyle = pal.amber;
          c.beginPath(); c.arc(g1.toX(st.u), g1.toY(fu), 5, 0, Math.PI * 2); c.fill();
        });

        const padBot = { l: 44, r: 20, t: padTop.t + ph1 + 26, b: 22 };
        const ph2 = h - padBot.t - padBot.b;
        const g2 = drawPlotGrid(c, padBot, pw, ph2, 0, 3.2, 0, shp.objMax, { xStep: 0.5, yStep: st.si === 0 ? 5 : 4 });

        clipPlot(c, padBot, pw, ph2, function () {
          c.beginPath();
          for (let i = 0; i <= 160; i++) {
            const u = (i / 160) * 3.0;
            const px = g2.toX(u), py = g2.toY(shp.fnObj(u));
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.strokeStyle = pal.purple; c.lineWidth = 2.4; c.stroke();

          const optY = shp.fnObj(shp.uOpt);
          c.setLineDash([4, 4]); c.strokeStyle = pal.amber;
          c.beginPath(); c.moveTo(g2.toX(shp.uOpt), g2.toY(0)); c.lineTo(g2.toX(shp.uOpt), g2.toY(optY)); c.stroke();
          c.setLineDash([]);
          c.fillStyle = pal.amber; c.beginPath(); c.arc(g2.toX(shp.uOpt), g2.toY(optY), 4.5, 0, Math.PI * 2); c.fill();

          const curY = shp.fnObj(st.u);
          c.fillStyle = pal.green; c.beginPath(); c.arc(g2.toX(st.u), g2.toY(curY), 5.5, 0, Math.PI * 2); c.fill();
        });

        c.fillStyle = pal.purple; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'left';
        c.fillText('Zielfunktion ' + shp.objLabel + ' (Optimum bei u = √3 ≈ 1,73)', padBot.l + 8, padBot.t + 14);

        const maxVal = shp.fnObj(shp.uOpt);
        renderLatex(latexEl, String.raw`\begin{gathered} ${shp.tex(st.u)} \\[4pt] \text{Maximum: } A_{\max} = A(\sqrt{3}) \approx ${maxVal.toFixed(2)}\text{ FE} \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'si') st.si = Number(e.target.value);
        else {
          st[k] = Number(e.target.value);
          const sp = container.querySelector('[data-v="' + k + '"]');
          if (sp) sp.textContent = st[k].toFixed(2);
        }
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };
})();
