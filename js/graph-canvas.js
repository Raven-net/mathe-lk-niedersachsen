(function () {
  'use strict';

  const MG = window.MatheGraph;
  const store = MG.store;

  let canvasWrap = null;
  let canvas = null;
  let ctx = null;

  const camera = {
    x: 0,
    y: 0,
    scale: 0.42,
    targetX: 0,
    targetY: 0,
    targetScale: 0.42
  };

  let flight = null;
  let viewW = typeof window !== 'undefined' ? window.innerWidth : 1280;
  let viewH = typeof window !== 'undefined' ? window.innerHeight : 800;
  let dpr = 1;
  let animPhase = 0;

  function resizeCanvas() {
    if (!canvas || !canvasWrap) return;
    viewW = canvasWrap.clientWidth || window.innerWidth;
    viewH = canvasWrap.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function worldToScreen(wx, wy) {
    return {
      x: (wx - camera.x) * camera.scale + viewW / 2,
      y: (wy - camera.y) * camera.scale + viewH / 2
    };
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - viewW / 2) / camera.scale + camera.x,
      y: (sy - viewH / 2) / camera.scale + camera.y
    };
  }

  function getViewportSize() {
    return { width: viewW, height: viewH };
  }

  function cancelFlight() {
    flight = null;
  }

  function updateZoomBadge() {
    const badge = document.getElementById('zoom-level');
    if (badge) badge.textContent = Math.round(camera.scale * 100) + '%';
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function flyTo(worldX, worldY, targetScale, forceArc) {
    const dx = worldX - camera.x;
    const dy = worldY - camera.y;
    const dist = Math.hypot(dx, dy);

    if (forceArc || dist > 320) {
      const overviewScale = Math.max(0.24, Math.min(camera.scale, targetScale, 820 / Math.max(dist, 950)));
      flight = {
        active: true,
        startTime: performance.now(),
        duration: Math.min(1050, Math.max(620, 480 + dist * 0.25)),
        sx: camera.x,
        sy: camera.y,
        ss: camera.scale,
        mx: (camera.x + worldX) * 0.5,
        my: (camera.y + worldY) * 0.5,
        ms: overviewScale,
        tx: worldX,
        ty: worldY,
        ts: targetScale
      };
    } else {
      flight = null;
      camera.targetX = worldX;
      camera.targetY = worldY;
      camera.targetScale = targetScale;
    }
  }

  function fitGraph(animate) {
    const visible = MG.state.nodes.filter(store.isNodeVisible);
    if (!visible.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of visible) {
      minX = Math.min(minX, n.x - 130);
      maxX = Math.max(maxX, n.x + 130);
      minY = Math.min(minY, n.y - 90);
      maxY = Math.max(maxY, n.y + 90);
    }
    const spanW = Math.max(400, maxX - minX);
    const spanH = Math.max(400, maxY - minY);
    const s = Math.max(0.22, Math.min(1.05, Math.min((viewW - 90) / spanW, (viewH - 150) / spanH)));
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5 - 12;

    if (animate) {
      flight = null;
      camera.targetX = cx;
      camera.targetY = cy;
      camera.targetScale = s;
    } else {
      flight = null;
      camera.x = camera.targetX = cx;
      camera.y = camera.targetY = cy;
      camera.scale = camera.targetScale = s;
      updateZoomBadge();
    }
  }

  function focusNodeCamera(node, forceArc) {
    if (!node) return;
    const scaleByLevel = { 0: 0.46, 1: 0.66, 2: 0.88, 3: 1.12, 4: 1.24 };
    const targetScale = scaleByLevel[node.level] || 1.05;
    flyTo(node.x, node.y, targetScale, !!forceArc);
  }

  function hitTestNode(screenX, screenY, isTouch) {
    const w = screenToWorld(screenX, screenY);
    const visible = MG.state.nodes.filter(store.isNodeVisible);
    const extraPx = isTouch ? 22 : 12;
    for (let i = visible.length - 1; i >= 0; i--) {
      const n = visible[i];
      const hitR = (n.radius || 12) + extraPx / Math.max(0.45, camera.scale);
      if (Math.hypot(w.x - n.x, w.y - n.y) <= hitR) {
        return n;
      }
    }
    return null;
  }

  function drawRoundedPill(cx, cy, text, font, textColor, borderColor, bgAlpha) {
    ctx.font = font;
    const m = ctx.measureText(text);
    const padX = 8;
    const h = 20;
    const w = m.width + padX * 2;
    const x = cx - w / 2;
    const y = cy - h / 2;
    const r = 10;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = (MG.state.theme === 'light')
      ? ('rgba(255, 255, 255, ' + (bgAlpha !== undefined ? Math.max(0.92, bgAlpha) : 0.94) + ')')
      : ('rgba(3, 5, 10, ' + (bgAlpha !== undefined ? bgAlpha : 0.86) + ')');
    ctx.fill();
    if (borderColor) {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
  }

  function getHighlightSet(focusId) {
    const set = new Set();
    if (!focusId) return set;
    set.add(focusId);
    for (const a of store.getAncestors(focusId)) set.add(a.id);
    for (const k of store.getChildren(focusId)) set.add(k.id);
    for (const cl of MG.state.crossLinks) {
      if (cl.from === focusId) set.add(cl.to);
      if (cl.to === focusId) set.add(cl.from);
    }
    return set;
  }

  function drawGraph(now) {
    if (!ctx) return;
    animPhase = (now || 0) * 0.001;
    const isLight = MG.state.theme === 'light';
    const lightCatColors = { root: '#d97706', analysis: '#0284c7', geometrie: '#7c3aed', stochastik: '#059669' };

    if (flight && flight.active) {
      const rawT = Math.min(1, (now - flight.startTime) / flight.duration);
      const t = easeInOutCubic(rawT);
      const u = 1 - t;
      camera.x = u * u * flight.sx + 2 * u * t * flight.mx + t * t * flight.tx;
      camera.y = u * u * flight.sy + 2 * u * t * flight.my + t * t * flight.ty;
      camera.scale = u * u * flight.ss + 2 * u * t * flight.ms + t * t * flight.ts;
      camera.targetX = camera.x;
      camera.targetY = camera.y;
      camera.targetScale = camera.scale;
      if (rawT >= 1) flight.active = false;
    } else {
      camera.x += (camera.targetX - camera.x) * 0.18;
      camera.y += (camera.targetY - camera.y) * 0.18;
      camera.scale += (camera.targetScale - camera.scale) * 0.18;
    }
    updateZoomBadge();

    ctx.clearRect(0, 0, viewW, viewH);
    const arBackdrop = MG.state.inputMode === 'hand' && MG.state.handVideoMode === 'ar';
    if (arBackdrop) {
      ctx.fillStyle = isLight ? 'rgba(241, 245, 249, 0.58)' : 'rgba(5, 9, 18, 0.56)';
      ctx.fillRect(0, 0, viewW, viewH);
    } else {
      const bgGrad = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, 40, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.78);
      if (isLight) {
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(0.55, '#f1f5f9');
        bgGrad.addColorStop(1, '#e2e8f0');
      } else {
        bgGrad.addColorStop(0, '#090d18');
        bgGrad.addColorStop(0.55, '#030408');
        bgGrad.addColorStop(1, '#000000');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    ctx.save();
    ctx.translate(viewW / 2, viewH / 2);
    ctx.scale(camera.scale, camera.scale);
    ctx.translate(-camera.x, -camera.y);

    const step = 64;
    const worldLeft = camera.x - (viewW / 2) / camera.scale - step;
    const worldRight = camera.x + (viewW / 2) / camera.scale + step;
    const worldTop = camera.y - (viewH / 2) / camera.scale - step;
    const worldBottom = camera.y + (viewH / 2) / camera.scale + step;

    if (camera.scale > 0.25) {
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(148, 163, 184, 0.12)';
      const startX = Math.floor(worldLeft / step) * step;
      const startY = Math.floor(worldTop / step) * step;
      for (let gx = startX; gx <= worldRight; gx += step) {
        for (let gy = startY; gy <= worldBottom; gy += step) {
          ctx.fillRect(gx - 1, gy - 1, 2, 2);
        }
      }
    }

    [280, 615, 945].forEach(function (r, idx) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = isLight
        ? (idx === 0 ? 'rgba(217, 119, 6, 0.14)' : 'rgba(15, 23, 42, 0.06)')
        : (idx === 0 ? 'rgba(251, 191, 36, 0.08)' : 'rgba(255, 255, 255, 0.035)');
      ctx.lineWidth = 1 / camera.scale;
      ctx.stroke();
    });

    const st = MG.state;
    const activeFocus = st.hoveredId || st.selectedId;
    const highlightSet = getHighlightSet(activeFocus);
    const visibleNodes = st.nodes.filter(store.isNodeVisible);
    const visibleSet = new Set(visibleNodes.map(n => n.id));

    // Hierarchische Kanten
    for (const n of visibleNodes) {
      if (!n.parent || !visibleSet.has(n.parent)) continue;
      const p = store.getNode(n.parent);
      if (!p) continue;
      const cat = MG.CAT_META[n.category] || MG.CAT_META.analysis;
      const match = store.matchesFilters(n) && store.matchesFilters(p);
      const inFocus = !activeFocus || (highlightSet.has(n.id) && highlightSet.has(p.id));
      const alpha = !match ? 0.08 : (inFocus ? (n.level <= 2 ? 0.65 : 0.42) : 0.14);

      const mx = (p.x + n.x) * 0.5;
      const my = (p.y + n.y) * 0.5;
      const dx = n.x - p.x;
      const dy = n.y - p.y;
      const ctrlX = mx - dy * 0.06;
      const ctrlY = my + dx * 0.06;

      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.quadraticCurveTo(ctrlX, ctrlY, n.x, n.y);
      ctx.strokeStyle = isLight ? (lightCatColors[n.category] || cat.color) : cat.color;
      ctx.globalAlpha = !match ? 0.1 : (inFocus ? (n.level <= 2 ? (isLight ? 0.78 : 0.65) : (isLight ? 0.55 : 0.42)) : (isLight ? 0.2 : 0.14));
      ctx.lineWidth = (n.level === 1 ? 3.2 : (n.level === 2 ? 2.1 : 1.35)) / Math.max(0.55, Math.min(1.2, camera.scale));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Querverbindungen
    if (st.crossLinkMode !== 'off') {
      for (const cl of st.crossLinks) {
        if (!visibleSet.has(cl.from) || !visibleSet.has(cl.to)) continue;
        const a = store.getNode(cl.from);
        const b = store.getNode(cl.to);
        if (!a || !b) continue;
        const isTouched = activeFocus && (cl.from === activeFocus || cl.to === activeFocus);
        if (st.crossLinkMode === 'focus' && !isTouched) continue;

        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const normLen = Math.hypot(mx, my) || 1;
        const arcPull = Math.min(220, Math.hypot(b.x - a.x, b.y - a.y) * 0.25);
        const cx = mx * 0.72 - (my / normLen) * arcPull * 0.35;
        const cy = my * 0.72 + (mx / normLen) * arcPull * 0.35;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, isLight ? (lightCatColors[a.category] || '#0284c7') : (MG.CAT_META[a.category] || MG.CAT_META.analysis).color);
        grad.addColorStop(0.5, isLight ? '#e11d48' : '#fb7185');
        grad.addColorStop(1, isLight ? (lightCatColors[b.category] || '#059669') : (MG.CAT_META[b.category] || MG.CAT_META.stochastik).color);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.setLineDash([7 / camera.scale, 6 / camera.scale]);
        ctx.lineDashOffset = -(animPhase * 18) / camera.scale;
        ctx.strokeStyle = grad;
        ctx.globalAlpha = isTouched ? 0.92 : (isLight ? 0.42 : 0.3);
        ctx.lineWidth = (isTouched ? 2.3 : 1.3) / Math.max(0.55, camera.scale);
        ctx.stroke();
        ctx.restore();

        if (isTouched && cl.label) {
          const lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
          const ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
          drawRoundedPill(
            lx,
            ly,
            '↔ ' + cl.label,
            '600 ' + Math.round(11 / Math.min(1, camera.scale * 1.1)) + 'px Inter, Segoe UI, sans-serif',
            isLight ? '#9f1239' : '#fecdd3',
            isLight ? 'rgba(225, 29, 72, 0.45)' : 'rgba(251, 113, 133, 0.55)',
            0.94
          );
        }
      }
    }

    // Knoten & Erkennbarkeits-Indikatoren (Simulation / Uebungs- & Abituraufgaben / eA)
    for (const n of visibleNodes) {
      const cat = MG.CAT_META[n.category] || MG.CAT_META.root;
      const strokeCat = isLight ? (lightCatColors[n.category] || cat.color) : cat.color;
      const match = store.matchesFilters(n);
      const inFocus = !activeFocus || highlightSet.has(n.id);
      const isHovered = st.hoveredId === n.id;
      const isSelected = st.selectedId === n.id;
      const status = st.progress[n.id] || 'offen';
      const r = n.radius || 12;

      ctx.save();
      ctx.globalAlpha = !match ? 0.16 : (inFocus ? 1 : (isLight ? 0.38 : 0.28));

      if (isHovered || isSelected || n.level <= 1) {
        const glowR = r * (isHovered ? 2.6 : 2.1);
        const g = ctx.createRadialGradient(n.x, n.y, r * 0.4, n.x, n.y, glowR);
        g.addColorStop(0, isLight ? strokeCat + '44' : cat.glow);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? (n.id === 'root' ? '#fef3c7' : '#ffffff') : (n.id === 'root' ? '#171206' : '#080c16');
      ctx.fill();
      ctx.lineWidth = isHovered || isSelected ? 3 : (n.level <= 2 ? 2.3 : 1.7);
      ctx.strokeStyle = isSelected ? (isLight ? '#0f172a' : '#ffffff') : strokeCat;
      ctx.stroke();

      // Lernstatus-Ring (nur Themenebene)
      if (n.level >= 3 && (status === 'sicher' || status === 'arbeit')) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 4.5, -Math.PI * 0.5, Math.PI * 1.5);
        ctx.strokeStyle = status === 'sicher' ? '#10b981' : '#f59e0b';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Klausur-Fokus Gold-Ring (Themenebene)
      if (n.level >= 3 && st.focusIds && st.focusIds.has(n.id)) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 7.5, -Math.PI * 0.35, Math.PI * 1.35);
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = isLight ? '#d97706' : '#fbbf24';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      const indBorder = isLight ? '#ffffff' : '#020307';

      // 1. Gruener Simulations-Indikator (oben rechts)
      if (n.level >= 3 && n.simulationId && MG.simulations[n.simulationId]) {
        ctx.beginPath();
        ctx.arc(n.x + r * 0.82, n.y - r * 0.82, 4.4, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#059669' : '#34d399';
        ctx.fill();
        ctx.strokeStyle = indBorder;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // 2. Cyan-Raute fuer Uebungs- & Abituraufgaben (unten rechts)
      if (n.level >= 3 && store.hasTasksOrAbi(n)) {
        const dx = n.x + r * 0.84;
        const dy = n.y + r * 0.78;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 4.4);
        ctx.lineTo(dx + 4.4, dy);
        ctx.lineTo(dx, dy + 4.4);
        ctx.lineTo(dx - 4.4, dy);
        ctx.closePath();
        ctx.fillStyle = isLight ? '#0284c7' : '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = indBorder;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 3. Goldener eA-Punkt (oben links)
      if (n.eaOnly && n.level >= 2) {
        ctx.beginPath();
        ctx.arc(n.x - r * 0.82, n.y - r * 0.82, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#d97706' : '#fbbf24';
        ctx.fill();
      }

      // 4. Notiz- / Offene-Frage-Indikator (unten links, Themenebene)
      const noteEntry = n.level >= 3 && st.notes ? st.notes[n.id] : null;
      if (noteEntry && noteEntry.hasQuestion) {
        const qx = n.x - r * 0.84;
        const qy = n.y + r * 0.78;
        ctx.beginPath();
        ctx.arc(qx, qy, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#e11d48' : '#fb7185';
        ctx.fill();
        ctx.strokeStyle = indBorder;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 8.5px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', qx, qy + 0.5);
      } else if (noteEntry && noteEntry.text && noteEntry.text.trim()) {
        ctx.beginPath();
        ctx.arc(n.x - r * 0.84, n.y + r * 0.78, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#0284c7' : '#38bdf8';
        ctx.fill();
      }

      // Einklapp-Badge (+N)
      if (st.collapsed.has(n.id)) {
        const cnt = store.countDescendants(n.id);
        if (cnt > 0) {
          drawRoundedPill(n.x, n.y + r + 13, '+' + cnt, '700 10px JetBrains Mono, monospace', isLight ? '#92400e' : '#fde68a', isLight ? 'rgba(217, 119, 6, 0.45)' : 'rgba(251, 191, 36, 0.55)', 0.94);
        }
      }

      const showLabel = n.level <= 2 || isHovered || isSelected || (st.showDetailLabels && camera.scale >= 0.39);
      if (showLabel) {
        const offsetY = st.collapsed.has(n.id) ? r + 32 : r + 16;
        const fontSize = n.level === 0 ? 15 : (n.level === 1 ? 13.5 : (n.level === 2 ? 12 : 11));
        const fontWeight = n.level <= 2 ? '700' : '600';
        const border = isHovered || isSelected ? strokeCat : (isLight ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.12)');
        drawRoundedPill(n.x, n.y + offsetY, n.title, fontWeight + ' ' + fontSize + 'px Inter, Segoe UI, sans-serif', isLight ? '#0f172a' : '#f8fafc', border, 0.9);
      }

      ctx.restore();
    }

    ctx.restore();
    requestAnimationFrame(drawGraph);
  }

  function initCanvas(wrapEl, canvasEl) {
    canvasWrap = wrapEl;
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    resizeCanvas();
    fitGraph(false);
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(drawGraph);
  }

  MG.canvas = {
    camera,
    initCanvas,
    resizeCanvas,
    worldToScreen,
    screenToWorld,
    getViewportSize,
    cancelFlight,
    flyTo,
    fitGraph,
    focusNodeCamera,
    hitTestNode
  };
})();
