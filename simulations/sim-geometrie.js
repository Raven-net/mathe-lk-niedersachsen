(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { renderLatex } = MG.latex;
  const { setupHiDpiCanvas, drawPlotGrid } = MG.simHelpers;

  /* 6. INTERAKTIVER 3D-RAUM ℝ³ (VEKTOREN, WINKEL, EBENE & HNF — iPad Touch-Drehung) */
  MG.simulations.vectors3d = {
    title: '3D-Vektorraum ℝ³ — Drehbar mit Finger oder Maus',
    mount(container, node) {
      const isPlaneNode = node && ['geo-ebenen-param', 'geo-ebenen-koord', 'geo-lage-ge', 'geo-winkel', 'geo-abst-pe', 'geo-normalen'].includes(node.id);
      const st = {
        mode: isPlaneNode ? 'plane' : 'dot',
        yaw: 0.65,
        pitch: 0.42,
        ax: 2, ay: 1, az: 1,
        bx: -1, by: 2, bz: 0,
        dPlane: 2.0,
        px: 1.2, py: 2.2, pz: 2.0
      };

      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>3D-Modus</label><select data-k="mode"><option value="dot"' + (st.mode === 'dot' ? ' selected' : '') + '>Skalarprodukt &amp; Winkel</option><option value="plane"' + (st.mode === 'plane' ? ' selected' : '') + '>Ebene, Normalenvektor &amp; Abstand (HNF)</option></select></div>' +
            '<div class="sim-ctrl" data-grp="dot"><label>Vektor a (x₁ / x₂ / x₃) <span data-v="avec">(2 | 1 | 1)</span></label><div style="display:flex;gap:4px;"><input type="range" data-k="ax" min="-3" max="3" step="0.5" value="2"><input type="range" data-k="ay" min="-3" max="3" step="0.5" value="1"><input type="range" data-k="az" min="-3" max="3" step="0.5" value="1"></div></div>' +
            '<div class="sim-ctrl" data-grp="dot"><label>Vektor b (x₁ / x₂ / x₃) <span data-v="bvec">(-1 | 2 | 0)</span></label><div style="display:flex;gap:4px;"><input type="range" data-k="bx" min="-3" max="3" step="0.5" value="-1"><input type="range" data-k="by" min="-3" max="3" step="0.5" value="2"><input type="range" data-k="bz" min="-3" max="3" step="0.5" value="0"></div></div>' +
            '<div class="sim-ctrl" data-grp="plane"><label>Ebenenparameter d <span data-v="dPlane">2.0</span></label><input type="range" data-k="dPlane" min="-2" max="4" step="0.5" value="2"></div>' +
            '<div class="sim-ctrl" data-grp="plane"><label>Punkt P (x₃-Höhe) <span data-v="pz">2.0</span></label><input type="range" data-k="pz" min="-2" max="4" step="0.2" value="2"></div>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas style="cursor:grab;"></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div><div class="formula-note" style="text-align:center;">Mit dem Finger oder der Maus im Koordinatensystem ziehen, um den ℝ³-Raum frei zu drehen.</div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function syncModeVisibility() {
        container.querySelectorAll('[data-grp]').forEach(function (el) {
          el.style.display = el.getAttribute('data-grp') === st.mode ? 'flex' : 'none';
        });
      }

      function proj(x1, x2, x3, cx, cy, sc) {
        const mx = x2, my = x3, mz = x1;
        const cyw = Math.cos(st.yaw), syw = Math.sin(st.yaw);
        const cph = Math.cos(st.pitch), sph = Math.sin(st.pitch);
        const rx = mx * cyw - mz * syw;
        const rz = mx * syw + mz * cyw;
        const ry2 = my * cph - rz * sph;
        const rz2 = my * sph + rz * cph;
        const f = 10 / (10 - rz2 * 0.45);
        return { sx: cx + rx * sc * f, sy: cy - ry2 * sc * f };
      }

      function drawArrow(c, p0, p1, col, label) {
        c.beginPath(); c.moveTo(p0.sx, p0.sy); c.lineTo(p1.sx, p1.sy);
        c.strokeStyle = col; c.lineWidth = 2.6; c.stroke();
        const ang = Math.atan2(p1.sy - p0.sy, p1.sx - p0.sx);
        c.beginPath();
        c.moveTo(p1.sx, p1.sy);
        c.lineTo(p1.sx - 10 * Math.cos(ang - 0.35), p1.sy - 10 * Math.sin(ang - 0.35));
        c.lineTo(p1.sx - 10 * Math.cos(ang + 0.35), p1.sy - 10 * Math.sin(ang + 0.35));
        c.closePath(); c.fillStyle = col; c.fill();
        if (label) {
          c.fillStyle = col; c.font = '700 12px Inter, sans-serif';
          c.fillText(label, p1.sx + 8, p1.sy - 4);
        }
      }

      function draw() {
        syncModeVisibility();
        const { c, w, h } = setupHiDpiCanvas(cv);
        c.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.56, sc = Math.min(w, h) * 0.115;
        const P = (x1, x2, x3) => proj(x1, x2, x3, cx, cy, sc);

        c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
        for (let k = -3; k <= 3; k++) {
          const a = P(k, -3, 0), b = P(k, 3, 0), c1 = P(-3, k, 0), d1 = P(3, k, 0);
          c.beginPath(); c.moveTo(a.sx, a.sy); c.lineTo(b.sx, b.sy); c.stroke();
          c.beginPath(); c.moveTo(c1.sx, c1.sy); c.lineTo(d1.sx, d1.sy); c.stroke();
        }

        const O = P(0, 0, 0);
        drawArrow(c, O, P(3.6, 0, 0), 'rgba(148,163,184,0.6)', 'x₁');
        drawArrow(c, O, P(0, 3.6, 0), 'rgba(148,163,184,0.6)', 'x₂');
        drawArrow(c, O, P(0, 0, 3.6), 'rgba(148,163,184,0.6)', 'x₃');

        if (st.mode === 'dot') {
          const a = [st.ax, st.ay, st.az], b = [st.bx, st.by, st.bz];
          const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
          const la = Math.hypot(...a), lb = Math.hypot(...b);
          const cosA = (la > 0 && lb > 0) ? Math.max(-1, Math.min(1, dot / (la * lb))) : 0;
          const deg = (Math.acos(cosA) * 180) / Math.PI;
          const ortho = Math.abs(dot) < 1e-6 && la > 0 && lb > 0;

          drawArrow(c, O, P(...a), '#38bdf8', 'a');
          drawArrow(c, O, P(...b), ortho ? '#34d399' : '#a78bfa', 'b');

          renderLatex(latexEl, String.raw`\begin{gathered} \vec{a}\cdot\vec{b} = ${dot.toFixed(1)}, \qquad |\vec{a}|=${la.toFixed(2)},\;\; |\vec{b}|=${lb.toFixed(2)} \\[4pt] \alpha = ${deg.toFixed(1)}^\circ` + (ortho ? String.raw`\;\;(\vec{a}\perp\vec{b}\;\checkmark)` : '') + String.raw` \end{gathered}`, true);
        } else {
          const n = [1, 1, 2], nLen = Math.hypot(...n);
          const zAt = (x1, x2) => (st.dPlane - x1 - x2) / 2;
          const corners = [P(-2.2, -2.2, zAt(-2.2, -2.2)), P(2.2, -2.2, zAt(2.2, -2.2)), P(2.2, 2.2, zAt(2.2, 2.2)), P(-2.2, 2.2, zAt(-2.2, 2.2))];
          c.beginPath();
          corners.forEach(function (pt, idx) { if (idx === 0) c.moveTo(pt.sx, pt.sy); else c.lineTo(pt.sx, pt.sy); });
          c.closePath();
          c.fillStyle = 'rgba(167, 139, 250, 0.22)'; c.fill();
          c.strokeStyle = 'rgba(167, 139, 250, 0.78)'; c.lineWidth = 1.6; c.stroke();

          const baseE = [0, 0, st.dPlane / 2];
          drawArrow(c, P(...baseE), P(baseE[0] + 0.8, baseE[1] + 0.8, baseE[2] + 1.6), '#fbbf24', 'n');

          const Pt = [st.px, st.py, st.pz];
          const tLot = (st.dPlane - (n[0] * Pt[0] + n[1] * Pt[1] + n[2] * Pt[2])) / (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
          const F = [Pt[0] + tLot * n[0], Pt[1] + tLot * n[1], Pt[2] + tLot * n[2]];
          const pS = P(...Pt), fS = P(...F);
          c.setLineDash([4, 4]); c.strokeStyle = '#34d399'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(pS.sx, pS.sy); c.lineTo(fS.sx, fS.sy); c.stroke();
          c.setLineDash([]);
          c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(pS.sx, pS.sy, 5, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#34d399'; c.beginPath(); c.arc(fS.sx, fS.sy, 4.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#bae6fd'; c.fillText('P', pS.sx + 7, pS.sy - 4);
          c.fillStyle = '#a7f3d0'; c.fillText('F', fS.sx + 7, fS.sy + 10);

          const dist = Math.abs(n[0] * Pt[0] + n[1] * Pt[1] + n[2] * Pt[2] - st.dPlane) / nLen;
          renderLatex(latexEl, String.raw`\begin{gathered} E:\; x_1 + x_2 + 2x_3 = ${st.dPlane.toFixed(1)}, \qquad P(${Pt[0]}|${Pt[1]}|${Pt[2].toFixed(1)}) \\[4pt] d(P,E) = \frac{|${(Pt[0] + Pt[1] + 2 * Pt[2] - st.dPlane).toFixed(1)}|}{\sqrt{6}} \approx ${dist.toFixed(2)}\text{ LE} \end{gathered}`, true);
        }
      }

      let drag = false, lx = 0, ly = 0;
      cv.addEventListener('pointerdown', function (e) {
        drag = true; lx = e.clientX; ly = e.clientY; cv.style.cursor = 'grabbing';
        if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (err) {} }
      });
      cv.addEventListener('pointermove', function (e) {
        if (!drag) return;
        st.yaw += (e.clientX - lx) * 0.011;
        st.pitch = Math.max(-1.15, Math.min(1.15, st.pitch + (e.clientY - ly) * 0.011));
        lx = e.clientX; ly = e.clientY;
        draw();
      });
      const stopDrag = function () { drag = false; cv.style.cursor = 'grab'; };
      cv.addEventListener('pointerup', stopDrag);
      cv.addEventListener('pointercancel', stopDrag);

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        if (k === 'mode') st.mode = e.target.value;
        else st[k] = Number(e.target.value);
        const av = container.querySelector('[data-v="avec"]');
        const bv = container.querySelector('[data-v="bvec"]');
        const dv = container.querySelector('[data-v="dPlane"]');
        const pv = container.querySelector('[data-v="pz"]');
        if (av) av.textContent = '(' + st.ax + ' | ' + st.ay + ' | ' + st.az + ')';
        if (bv) bv.textContent = '(' + st.bx + ' | ' + st.by + ' | ' + st.bz + ')';
        if (dv) dv.textContent = st.dPlane.toFixed(1);
        if (pv) pv.textContent = st.pz.toFixed(1);
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };

  /* 7. ÜBERGANGSMATRIZEN & MARKOW-KETTEN (NEU) */
  MG.simulations.matrices = {
    title: 'Mehrstufige Prozesse (Übergangsmatrizen Mⁿ · v₀ → Fixvektor v*)',
    mount(container) {
      const st = { aStay: 0.8, bStay: 0.7, v0A: 70, steps: 12 };
      container.innerHTML =
        '<div class="sim-wrapper">' +
          '<div class="sim-controls">' +
            '<div class="sim-ctrl"><label>Verbleib in A (m₁₁) <span data-v="aStay">0.80</span></label><input type="range" data-k="aStay" min="0.1" max="0.95" step="0.05" value="0.8"></div>' +
            '<div class="sim-ctrl"><label>Verbleib in B (m₂₂) <span data-v="bStay">0.70</span></label><input type="range" data-k="bStay" min="0.1" max="0.95" step="0.05" value="0.7"></div>' +
            '<div class="sim-ctrl"><label>Startanteil A (%) <span data-v="v0A">70%</span></label><input type="range" data-k="v0A" min="0" max="100" step="5" value="70"></div>' +
            '<div class="sim-ctrl"><label>Zeitschritte n <span data-v="steps">12</span></label><input type="range" data-k="steps" min="3" max="25" step="1" value="12"></div>' +
          '</div>' +
          '<div class="sim-canvas-box"><canvas></canvas></div>' +
          '<div class="sim-readout"><div class="latex-block"></div></div>' +
        '</div>';

      const cv = container.querySelector('canvas');
      const latexEl = container.querySelector('.latex-block');

      function draw() {
        const { c, w, h } = setupHiDpiCanvas(cv);
        c.clearRect(0, 0, w, h);

        const m11 = st.aStay, m21 = 1 - st.aStay;
        const m22 = st.bStay, m12 = 1 - st.bStay;

        const seqA = [st.v0A];
        const seqB = [100 - st.v0A];
        for (let t = 1; t <= st.steps; t++) {
          const prevA = seqA[t - 1], prevB = seqB[t - 1];
          seqA.push(m11 * prevA + m12 * prevB);
          seqB.push(m21 * prevA + m22 * prevB);
        }

        // Fixvektor: (1-m11) a = m12 b und a+b=100 -> a* = 100*m12 / (m21 + m12)
        const denom = m21 + m12;
        const fixA = denom > 1e-6 ? (100 * m12) / denom : 50;
        const fixB = 100 - fixA;

        const pad = { l: 44, r: 22, t: 24, b: 28 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const g = drawPlotGrid(c, pad, pw, ph, 0, st.steps, 0, 105);

        // Fixvektor-Linien
        c.setLineDash([5, 4]);
        c.strokeStyle = 'rgba(167, 139, 250, 0.55)';
        c.beginPath(); c.moveTo(pad.l, g.toY(fixA)); c.lineTo(pad.l + pw, g.toY(fixA)); c.stroke();
        c.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        c.beginPath(); c.moveTo(pad.l, g.toY(fixB)); c.lineTo(pad.l + pw, g.toY(fixB)); c.stroke();
        c.setLineDash([]);

        const plotSeq = function (arr, col, label) {
          c.beginPath();
          arr.forEach(function (val, idx) {
            const sx = g.toX(idx), sy = g.toY(val);
            if (idx === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
          });
          c.strokeStyle = col; c.lineWidth = 2.6; c.stroke();
          arr.forEach(function (val, idx) {
            c.fillStyle = col;
            c.beginPath(); c.arc(g.toX(idx), g.toY(val), 3.6, 0, Math.PI * 2); c.fill();
          });
          c.fillStyle = col; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'right';
          c.fillText(label + ': ' + arr[arr.length - 1].toFixed(1) + '%', pad.l + pw - 6, g.toY(arr[arr.length - 1]) - 9);
        };

        plotSeq(seqA, '#a78bfa', 'Zustand A');
        plotSeq(seqB, '#34d399', 'Zustand B');

        renderLatex(latexEl, String.raw`\begin{gathered} M = \begin{pmatrix}${m11.toFixed(2)} & ${m12.toFixed(2)}\\ ${m21.toFixed(2)} & ${m22.toFixed(2)}\end{pmatrix}, \qquad \vec{v}_{${st.steps}} \approx \begin{pmatrix}${seqA[st.steps].toFixed(1)}\% \\ ${seqB[st.steps].toFixed(1)}\%\end{pmatrix} \\[4pt] \text{Fixvektor: }\;\vec{v}^* \approx \begin{pmatrix}${fixA.toFixed(1)}\% \\ ${fixB.toFixed(1)}\%\end{pmatrix} \end{gathered}`, true);
      }

      container.addEventListener('input', function (e) {
        const k = e.target.getAttribute('data-k');
        if (!k) return;
        st[k] = Number(e.target.value);
        const sp = container.querySelector('[data-v="' + k + '"]');
        if (sp) sp.textContent = k === 'v0A' ? st[k] + '%' : (k === 'steps' ? String(st[k]) : st[k].toFixed(2));
        draw();
      });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
      if (ro) ro.observe(cv.parentElement);
      draw();
      return { destroy() { if (ro) ro.disconnect(); } };
    }
  };
})();
