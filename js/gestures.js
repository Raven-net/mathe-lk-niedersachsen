(function () {
  'use strict';

  const MG = window.MatheGraph;

  function clampScale(s) {
    return Math.max(0.18, Math.min(2.8, s));
  }

  function initGestures(canvas, canvasWrap, callbacks) {
    const cvApi = MG.canvas;
    const camera = cvApi.camera;
    const activePointers = new Map();

    let dragNode = null;
    let moved = false;
    let wasPinch = false;
    let prevDist = 0;
    let prevMid = { x: 0, y: 0 };
    let lastTapTime = 0;
    let lastTapPos = { x: 0, y: 0 };

    function getTwoPointers() {
      const vals = Array.from(activePointers.values());
      return vals.length >= 2 ? [vals[0], vals[1]] : null;
    }

    function computePinchMetrics(p1, p2) {
      return {
        dist: Math.hypot(p2.x - p1.x, p2.y - p1.y),
        mid: { x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 }
      };
    }

    // Safari iOS Multi-Touch Browser-Zoom verhindern
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (evName) {
      canvas.addEventListener(evName, function (e) {
        e.preventDefault();
      }, { passive: false });
      canvasWrap.addEventListener(evName, function (e) {
        e.preventDefault();
      }, { passive: false });
    });

    canvas.addEventListener('pointerdown', function (e) {
      cvApi.cancelFlight();
      activePointers.set(e.pointerId, {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        type: e.pointerType || 'mouse'
      });

      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore in mock */ }
      }

      if (activePointers.size === 1) {
        moved = false;
        wasPinch = false;
        dragNode = cvApi.hitTestNode(e.clientX, e.clientY, e.pointerType === 'touch');
        canvasWrap.classList.add('grabbing');
      } else if (activePointers.size >= 2) {
        // Übergang in 2-Finger-Pinch & Pan
        wasPinch = true;
        moved = true;
        dragNode = null;
        const pair = getTwoPointers();
        if (pair) {
          const m = computePinchMetrics(pair[0], pair[1]);
          prevDist = m.dist;
          prevMid = m.mid;
        }
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      const p = activePointers.get(e.pointerId);
      if (!p) {
        // Hover ohne gedrueckte Maustaste
        if (e.pointerType !== 'touch') {
          const hit = cvApi.hitTestNode(e.clientX, e.clientY, false);
          const newHover = hit ? hit.id : null;
          if (newHover !== MG.state.hoveredId) {
            MG.state.hoveredId = newHover;
            canvasWrap.classList.toggle('hovering-node', !!hit);
          }
        }
        return;
      }

      p.x = e.clientX;
      p.y = e.clientY;

      if (activePointers.size >= 2) {
        const pair = getTwoPointers();
        if (!pair) return;
        const m = computePinchMetrics(pair[0], pair[1]);
        if (prevDist > 8 && m.dist > 8) {
          const vp = cvApi.getViewportSize();
          const prevScale = camera.scale;
          const nextScale = clampScale(prevScale * (m.dist / prevDist));

          // Weltpunkt unter dem vorherigen Mittelpunkt exakt unter dem neuen Mittelpunkt fixieren
          const worldMidX = (prevMid.x - vp.width / 2) / prevScale + camera.x;
          const worldMidY = (prevMid.y - vp.height / 2) / prevScale + camera.y;

          camera.scale = camera.targetScale = nextScale;
          camera.x = camera.targetX = worldMidX - (m.mid.x - vp.width / 2) / nextScale;
          camera.y = camera.targetY = worldMidY - (m.mid.y - vp.height / 2) / nextScale;
        }
        prevDist = m.dist;
        prevMid = m.mid;
        p.lastX = e.clientX;
        p.lastY = e.clientY;
        return;
      }

      // Ein-Finger / Maus-Ziehen
      const dx = e.clientX - p.lastX;
      const dy = e.clientY - p.lastY;
      const threshold = p.type === 'touch' ? 9 : 5;
      if (Math.hypot(e.clientX - p.startX, e.clientY - p.startY) > threshold) {
        moved = true;
      }

      if (moved) {
        if (dragNode && dragNode.id !== 'root') {
          dragNode.x += dx / camera.scale;
          dragNode.y += dy / camera.scale;
          MG.state.pinnedPositions[dragNode.id] = { x: dragNode.x, y: dragNode.y };
        } else {
          camera.x -= dx / camera.scale;
          camera.y -= dy / camera.scale;
          camera.targetX = camera.x;
          camera.targetY = camera.y;
        }
      }
      p.lastX = e.clientX;
      p.lastY = e.clientY;
    });

    function handlePointerEnd(e) {
      const p = activePointers.get(e.pointerId);
      activePointers.delete(e.pointerId);

      // Wenn ein Finger nach 2-Finger-Geste auf dem Display bleibt, Position sauber neu verankern
      if (activePointers.size === 1) {
        const rem = Array.from(activePointers.values())[0];
        rem.lastX = rem.x;
        rem.lastY = rem.y;
        dragNode = null;
        return;
      }

      canvasWrap.classList.remove('grabbing');

      if (wasPinch) {
        wasPinch = false;
        dragNode = null;
        return;
      }

      if (moved && dragNode) {
        MG.store.savePersistedState();
        dragNode = null;
        return;
      }

      dragNode = null;
      if (!moved && p) {
        const now = performance.now();
        const isDoubleTap = (now - lastTapTime < 320) && Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y) < 30;
        lastTapTime = now;
        lastTapPos = { x: e.clientX, y: e.clientY };

        const hit = cvApi.hitTestNode(e.clientX, e.clientY, p.type === 'touch');
        if (hit) {
          if (isDoubleTap && MG.store.getChildren(hit.id).length > 0 && hit.id !== 'root') {
            if (callbacks.onToggleBranch) callbacks.onToggleBranch(hit);
          } else if (callbacks.onNodeTap) {
            callbacks.onNodeTap(hit);
          }
        } else if (callbacks.onBackgroundTap) {
          callbacks.onBackgroundTap();
        }
      }
    }

    canvas.addEventListener('pointerup', handlePointerEnd);
    canvas.addEventListener('pointercancel', handlePointerEnd);

    // Trackpad-Pinch (e.ctrlKey) & Mausrad-Zoom zum Cursor
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      cvApi.cancelFlight();
      const factor = e.ctrlKey
        ? Math.exp(-e.deltaY * 0.012)
        : (e.deltaY < 0 ? 1.13 : 0.885);

      const nextScale = clampScale(camera.targetScale * factor);
      const worldBefore = cvApi.screenToWorld(e.clientX, e.clientY);
      camera.targetScale = nextScale;
      camera.scale = e.ctrlKey ? nextScale : (camera.scale + (nextScale - camera.scale) * 0.5);
      const worldAfter = cvApi.screenToWorld(e.clientX, e.clientY);
      camera.x += worldBefore.x - worldAfter.x;
      camera.y += worldBefore.y - worldAfter.y;
      camera.targetX = camera.x;
      camera.targetY = camera.y;
    }, { passive: false });
  }

  MG.gestures = { initGestures };
})();
