(function () {
  'use strict';

  const MG = window.MatheGraph;
  const strokesByKey = new Map();

  const LIGHT_INK = {
    ink: '#0f172a',
    blue: '#2563eb',
    red: '#dc2626',
    green: '#059669'
  };

  const DARK_INK = {
    ink: '#f8fafc',
    blue: '#38bdf8',
    red: '#fb7185',
    green: '#34d399'
  };

  function getStrokeCount(taskKey) {
    const arr = strokesByKey.get(String(taskKey || ''));
    return arr ? arr.length : 0;
  }

  function clearAllSessionStrokes() {
    strokesByKey.clear();
  }

  function distToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }

  function strokeHitsPoint(stroke, x, y, radius) {
    const pts = stroke.points || [];
    if (!pts.length) return false;
    if (pts.length === 1) return Math.hypot(pts[0].x - x, pts[0].y - y) <= radius;
    for (let i = 1; i < pts.length; i++) {
      if (distToSegment(x, y, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y) <= radius) {
        return true;
      }
    }
    return false;
  }

  function createScratchpad(taskKey, opts) {
    const key = String(taskKey || 'default');
    const options = opts || {};
    if (!strokesByKey.has(key)) strokesByKey.set(key, []);
    const strokes = strokesByKey.get(key);

    let tool = 'pen'; // 'pen' | 'eraser'
    let colorKey = 'blue';
    let penOnly = false;
    let paperLight = true; // Standard: echtes weisses Karopapier (wie im Heft)
    let tall = false;
    let activePointerId = null;
    let currentStroke = null;
    let destroyed = false;

    const wrap = document.createElement('div');
    wrap.className = 'scratchpad-wrap';

    // Toolbar
    const bar = document.createElement('div');
    bar.className = 'scratchpad-toolbar';

    const swatches = document.createElement('div');
    swatches.className = 'scratchpad-swatches';
    [
      { k: 'blue', label: 'Blau', bg: '#2563eb' },
      { k: 'ink', label: 'Schwarz / Weiß', bg: '#1e293b' },
      { k: 'red', label: 'Rot', bg: '#dc2626' },
      { k: 'green', label: 'Grün', bg: '#059669' }
    ].forEach(function (sw) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'scratchpad-swatch' + (sw.k === colorKey ? ' active' : '');
      b.style.background = sw.bg;
      b.title = sw.label;
      b.setAttribute('data-swatch', sw.k);
      b.addEventListener('click', function () {
        colorKey = sw.k;
        tool = 'pen';
        syncToolbar();
      });
      swatches.appendChild(b);
    });
    bar.appendChild(swatches);

    const penBtn = document.createElement('button');
    penBtn.type = 'button';
    penBtn.className = 'scratchpad-tool-btn active';
    penBtn.textContent = '✏ Stift';
    penBtn.addEventListener('click', function () {
      tool = 'pen';
      syncToolbar();
    });

    const eraserBtn = document.createElement('button');
    eraserBtn.type = 'button';
    eraserBtn.className = 'scratchpad-tool-btn';
    eraserBtn.textContent = '⌫ Radierer';
    eraserBtn.addEventListener('click', function () {
      tool = 'eraser';
      syncToolbar();
    });

    const pencilOnlyBtn = document.createElement('button');
    pencilOnlyBtn.type = 'button';
    pencilOnlyBtn.className = 'scratchpad-tool-btn';
    pencilOnlyBtn.title = 'Wenn aktiv, werden Finger-Berührungen (Handballen) beim Schreiben ignoriert';
    pencilOnlyBtn.textContent = 'Apple Pencil';
    pencilOnlyBtn.addEventListener('click', function () {
      penOnly = !penOnly;
      syncToolbar();
    });

    const paperBtn = document.createElement('button');
    paperBtn.type = 'button';
    paperBtn.className = 'scratchpad-tool-btn active';
    paperBtn.title = 'Zwischen weißem Karopapier und dunklem Raster wechseln';
    paperBtn.textContent = '📄 Karo Hell';
    paperBtn.addEventListener('click', function () {
      paperLight = !paperLight;
      syncToolbar();
      redraw();
    });

    const sizeBtn = document.createElement('button');
    sizeBtn.type = 'button';
    sizeBtn.className = 'scratchpad-tool-btn';
    sizeBtn.textContent = '↕ Groß';
    sizeBtn.addEventListener('click', function () {
      tall = !tall;
      canvas.style.height = tall ? '420px' : '240px';
      syncToolbar();
      redraw();
    });

    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'scratchpad-tool-btn';
    undoBtn.textContent = '↶ Rückgängig';
    undoBtn.addEventListener('click', function () {
      if (strokes.length) {
        strokes.pop();
        notifyStrokeCount();
        redraw();
      }
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'scratchpad-tool-btn';
    clearBtn.textContent = '🗑 Leeren';
    clearBtn.addEventListener('click', function () {
      strokes.length = 0;
      notifyStrokeCount();
      redraw();
    });

    bar.appendChild(penBtn);
    bar.appendChild(eraserBtn);
    bar.appendChild(pencilOnlyBtn);
    bar.appendChild(paperBtn);
    bar.appendChild(sizeBtn);
    bar.appendChild(undoBtn);
    bar.appendChild(clearBtn);
    wrap.appendChild(bar);

    // Karo-Canvas
    const canvasBox = document.createElement('div');
    canvasBox.className = 'scratchpad-canvas-box';
    const canvas = document.createElement('canvas');
    canvas.className = 'scratchpad-canvas';
    canvas.style.height = '240px';
    canvasBox.appendChild(canvas);
    wrap.appendChild(canvasBox);

    function notifyStrokeCount() {
      if (typeof options.onStrokeChange === 'function') {
        options.onStrokeChange(strokes.length);
      }
    }

    function syncToolbar() {
      swatches.querySelectorAll('.scratchpad-swatch').forEach(function (b) {
        b.classList.toggle('active', tool === 'pen' && b.getAttribute('data-swatch') === colorKey);
      });
      penBtn.classList.toggle('active', tool === 'pen');
      eraserBtn.classList.toggle('active', tool === 'eraser');
      pencilOnlyBtn.classList.toggle('active', penOnly);
      pencilOnlyBtn.textContent = penOnly ? '✓ Nur Apple Pencil' : 'Apple Pencil';
      paperBtn.classList.toggle('active', paperLight);
      paperBtn.textContent = paperLight ? '📄 Karo Hell' : '🌑 Karo Dunkel';
      sizeBtn.classList.toggle('active', tall);
      sizeBtn.textContent = tall ? '↕ Kompakt' : '↕ Groß';
      undoBtn.disabled = strokes.length === 0;
    }

    function getLogicalSize() {
      const rect = typeof canvas.getBoundingClientRect === 'function' ? canvas.getBoundingClientRect() : null;
      const w = Math.max(280, Math.round((rect && rect.width) || canvas.clientWidth || 640));
      const h = tall ? 420 : 240;
      return { w, h };
    }

    function redraw() {
      if (destroyed || typeof canvas.getContext !== 'function') return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { w, h } = getLogicalSize();
      const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Papier & Karo-Gitter (20px = 5mm Karo)
      ctx.fillStyle = paperLight ? '#ffffff' : '#0b1220';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = paperLight ? '#e2e8f0' : 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      const step = 20;
      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      // Dezenter Heftrand links
      ctx.strokeStyle = paperLight ? 'rgba(239, 68, 68, 0.25)' : 'rgba(251, 113, 133, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(36.5, 0);
      ctx.lineTo(36.5, h);
      ctx.stroke();

      const palette = paperLight ? LIGHT_INK : DARK_INK;

      const drawOne = function (s) {
        const pts = s.points;
        if (!pts || !pts.length) return;
        ctx.strokeStyle = palette[s.colorKey] || palette.ink;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, (s.width || 2) * 0.6, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = (pts[i].x + pts[i + 1].x) * 0.5;
          const midY = (pts[i].y + pts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
        const avgP = pts.reduce((a, b) => a + (b.p || 0.5), 0) / pts.length;
        ctx.lineWidth = (s.width || 2.1) * (0.7 + 0.6 * avgP);
        ctx.stroke();
      };

      for (const s of strokes) drawOne(s);
      if (currentStroke) drawOne(currentStroke);
    }

    function getLocalPoint(e) {
      const rect = typeof canvas.getBoundingClientRect === 'function' ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
      const p = (e.pointerType === 'pen' && typeof e.pressure === 'number' && e.pressure > 0) ? Math.min(1, e.pressure) : 0.5;
      return {
        x: (e.clientX || 0) - rect.left,
        y: (e.clientY || 0) - rect.top,
        p
      };
    }

    function eraseNear(pt) {
      let changed = false;
      for (let i = strokes.length - 1; i >= 0; i--) {
        if (strokeHitsPoint(strokes[i], pt.x, pt.y, 14)) {
          strokes.splice(i, 1);
          changed = true;
        }
      }
      if (changed) {
        notifyStrokeCount();
        syncToolbar();
        redraw();
      }
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (penOnly && e.pointerType === 'touch') return;
      if (typeof e.preventDefault === 'function') e.preventDefault();
      activePointerId = e.pointerId != null ? e.pointerId : 1;
      if (typeof canvas.setPointerCapture === 'function' && e.pointerId != null) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }
      const pt = getLocalPoint(e);
      if (tool === 'eraser') {
        eraseNear(pt);
        return;
      }
      currentStroke = { colorKey, width: 2.2, points: [pt] };
      redraw();
    });

    canvas.addEventListener('pointermove', function (e) {
      const pid = e.pointerId != null ? e.pointerId : 1;
      if (activePointerId !== pid) return;
      if (penOnly && e.pointerType === 'touch') return;
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const pt = getLocalPoint(e);
      if (tool === 'eraser') {
        eraseNear(pt);
        return;
      }
      if (!currentStroke) return;
      const last = currentStroke.points[currentStroke.points.length - 1];
      if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.5) {
        currentStroke.points.push(pt);
        redraw();
      }
    });

    const finishPointer = function (e) {
      const pid = e.pointerId != null ? e.pointerId : 1;
      if (activePointerId !== pid) return;
      activePointerId = null;
      if (currentStroke && currentStroke.points.length) {
        strokes.push(currentStroke);
        notifyStrokeCount();
        syncToolbar();
      }
      currentStroke = null;
      redraw();
    };
    canvas.addEventListener('pointerup', finishPointer);
    canvas.addEventListener('pointercancel', finishPointer);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(function () {
        if (!destroyed) redraw();
      });
      ro.observe(canvasBox);
    }

    syncToolbar();
    redraw();
    wrap._canvas = canvas;
    return wrap;
  }

  MG.scratchpad = {
    createScratchpad,
    clearAllSessionStrokes,
    getStrokeCount
  };
})();
