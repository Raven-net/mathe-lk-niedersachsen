(function () {
  'use strict';

  const MG = window.MatheGraph;

  const MEDIAPIPE_VISION_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs';
  const MEDIAPIPE_WASM_DIR = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
  const MODEL_ASSET_PATH = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

  const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [0, 17],
    [17, 18], [18, 19], [19, 20]
  ];

  const FINGER_SEGMENTS = [
    { a: 1, b: 2, w: 0.175, pinchFinger: true },
    { a: 2, b: 3, w: 0.148, pinchFinger: true },
    { a: 3, b: 4, w: 0.125, pinchFinger: true },
    { a: 5, b: 6, w: 0.145, pinchFinger: true },
    { a: 6, b: 7, w: 0.122, pinchFinger: true },
    { a: 7, b: 8, w: 0.102, pinchFinger: true },
    { a: 9, b: 10, w: 0.150, pinchFinger: false },
    { a: 10, b: 11, w: 0.126, pinchFinger: false },
    { a: 11, b: 12, w: 0.105, pinchFinger: false },
    { a: 13, b: 14, w: 0.138, pinchFinger: false },
    { a: 14, b: 15, w: 0.116, pinchFinger: false },
    { a: 15, b: 16, w: 0.096, pinchFinger: false },
    { a: 17, b: 18, w: 0.118, pinchFinger: false },
    { a: 18, b: 19, w: 0.098, pinchFinger: false },
    { a: 19, b: 20, w: 0.084, pinchFinger: false }
  ];

  const PALM_POLY = [0, 1, 2, 5, 9, 13, 17];
  const FINGERTIP_IDS = [4, 8, 12, 16, 20];

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function dist2D(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function clampScale(s) {
    return Math.max(0.18, Math.min(2.8, s));
  }

  /* ---------- One-Euro Adaptive Smoothing Filter ---------- */
  class LowPassFilter {
    constructor(alpha) {
      this.y = 0;
      this.s = 0;
      this.initialized = false;
      this.alpha = alpha;
    }

    filter(value, alpha) {
      this.alpha = alpha;
      if (!this.initialized) {
        this.initialized = true;
        this.s = value;
      } else {
        this.s = alpha * value + (1 - alpha) * this.s;
      }
      this.y = value;
      return this.s;
    }
  }

  class OneEuroFilter {
    constructor(minCutoff = 2.0, beta = 0.045, dCutoff = 1.0) {
      this.minCutoff = minCutoff;
      this.beta = beta;
      this.dCutoff = dCutoff;
      this.x = new LowPassFilter(1);
      this.dx = new LowPassFilter(1);
      this.lastTime = null;
    }

    alpha(cutoff, dt) {
      const tau = 1.0 / (2 * Math.PI * cutoff);
      return 1.0 / (1.0 + tau / Math.max(dt, 1e-4));
    }

    filter(value, timestampSec) {
      if (this.lastTime === null) {
        this.lastTime = timestampSec;
        this.dx.filter(0, 1);
        return this.x.filter(value, 1);
      }
      const dt = Math.max(timestampSec - this.lastTime, 1 / 240);
      this.lastTime = timestampSec;
      const dValue = (value - this.x.y) / dt;
      const edValue = this.dx.filter(dValue, this.alpha(this.dCutoff, dt));
      const cutoff = this.minCutoff + this.beta * Math.abs(edValue);
      return this.x.filter(value, this.alpha(cutoff, dt));
    }

    reset() {
      this.x.initialized = false;
      this.dx.initialized = false;
      this.lastTime = null;
    }
  }

  /* ---------- Object-fit:cover Mirrored Landmark Projection ---------- */
  function projectLandmark(lm, videoW, videoH, viewW, viewH) {
    const vw = videoW || viewW || 1280;
    const vh = videoH || viewH || 720;
    const cw = viewW || 1280;
    const ch = viewH || 720;
    const videoAspect = vw / vh;
    const viewAspect = cw / ch;

    let drawW, drawH, offsetX, offsetY;
    if (viewAspect > videoAspect) {
      drawW = cw;
      drawH = cw / videoAspect;
      offsetX = 0;
      offsetY = (ch - drawH) * 0.5;
    } else {
      drawH = ch;
      drawW = ch * videoAspect;
      offsetX = (cw - drawW) * 0.5;
      offsetY = 0;
    }

    return {
      x: offsetX + (1 - lm.x) * drawW,
      y: offsetY + lm.y * drawH
    };
  }

  function createHandSlot(slotIndex) {
    const filters = Array.from({ length: 21 }, function () {
      return {
        x: new OneEuroFilter(2.1, 0.045, 1.0),
        y: new OneEuroFilter(2.1, 0.045, 1.0)
      };
    });
    return {
      slotIndex,
      present: false,
      handedness: slotIndex === 0 ? 'Left' : 'Right',
      landmarks: [],
      handScale: 100,
      pinchPos: { x: 0, y: 0 },
      pinchRatio: 1,
      pinching: false,
      pinchStartMs: 0,
      openness: 1,
      wristPos: { x: 0, y: 0 },
      palmCenter: { x: 0, y: 0 },
      suppressUntilRelease: false,
      filters
    };
  }

  /* ---------- Runtime State & DOM References ---------- */
  const handSlots = [createHandSlot(0), createHandSlot(1)];

  let active = false;
  let starting = false;
  let initialized = false;
  let handLandmarker = null;
  let mediaStream = null;
  let rafId = null;
  let lastVideoTime = -1;
  let showSkeleton = true;
  let showCallouts = false;
  let viewW = typeof window !== 'undefined' ? window.innerWidth : 1280;
  let viewH = typeof window !== 'undefined' ? window.innerHeight : 800;
  let dpr = 1;

  // Interaction state
  let singlePinch = null; // { slotIndex, mode, startX, startY, lastX, lastY, moved, targetEl, scrollEl, pointerId }
  let twoPinchActive = false;
  let prevTwoDist = 0;
  let prevTwoMid = { x: 0, y: 0 };
  let lastPinchTapTime = 0;
  let lastPinchTapPos = { x: 0, y: 0 };
  let lastHoverEl = null;
  let handHoveredNode = false;
  const ripples = [];

  // DOM els
  let videoEl = null;
  let overlayCanvas = null;
  let overlayCtx = null;
  let pipWrapEl = null;
  let pipCanvas = null;
  let pipCtx = null;
  let startOverlayEl = null;
  let rememberCheckEl = null;
  let startStatusEl = null;
  let btnStartClassic = null;
  let btnStartHand = null;
  let btnHudHand = null;
  let handDockEl = null;
  let statusDotEl = null;
  let statusLabelEl = null;
  let btnCamMode = null;
  let btnSkeleton = null;
  let btnHelp = null;
  let btnStop = null;
  let btnDockClose = null;
  let helpPopoverEl = null;
  let hudInputHintEl = null;

  function toast(msg) {
    if (MG.latex && typeof MG.latex.showToast === 'function') {
      MG.latex.showToast(msg);
    }
  }

  function resizeOverlayCanvas() {
    if (!overlayCanvas || !overlayCtx) return;
    viewW = window.innerWidth || 1280;
    viewH = window.innerHeight || 800;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    overlayCanvas.width = Math.round(viewW * dpr);
    overlayCanvas.height = Math.round(viewH * dpr);
    overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function projectLandmarkToScreen(lm) {
    return projectLandmark(
      lm,
      videoEl ? videoEl.videoWidth : 0,
      videoEl ? videoEl.videoHeight : 0,
      viewW,
      viewH
    );
  }

  function clearHandHover() {
    if (lastHoverEl && lastHoverEl.classList) {
      lastHoverEl.classList.remove('hand-hover');
    }
    lastHoverEl = null;
    if (handHoveredNode) {
      MG.state.hoveredId = null;
      handHoveredNode = false;
    }
  }

  function isModalOrMenuOpen() {
    const nodeModal = document.getElementById('node-modal');
    const examModal = document.getElementById('exam-modal');
    const searchDrop = document.getElementById('search-results');
    if (nodeModal && nodeModal.classList.contains('open')) return true;
    if (examModal && examModal.classList.contains('open')) return true;
    if (searchDrop && searchDrop.classList.contains('open')) return true;
    return false;
  }

  function updateHudHint() {
    if (!hudInputHintEl) return;
    if (active) {
      hudInputHintEl.textContent = '1× Pinch: Thema, Ziehen & Regler · 2× Pinch: Zoom & Pan · H: Beenden';
    } else {
      hudInputHintEl.textContent = '2 Finger: Zoom & Pan · Tipp: Thema · Doppeltipp: Klappen';
    }
  }

  function updateVideoModeUI() {
    const mode = MG.state.handVideoMode || 'pip';
    const labels = { pip: 'PiP', ar: 'AR', off: 'Aus' };
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('hand-ar-active', active && mode === 'ar');
    }
    if (pipWrapEl) {
      pipWrapEl.classList.toggle('pip-hidden', !active || mode !== 'pip');
    }
    if (btnCamMode) {
      btnCamMode.textContent = labels[mode] || 'PiP';
      btnCamMode.classList.toggle('active', mode !== 'off');
      btnCamMode.title = 'Kamera-Ansicht umschalten (aktuell: ' + (labels[mode] || mode) + ')';
    }
  }

  function setVideoMode(mode) {
    if (mode !== 'pip' && mode !== 'ar' && mode !== 'off') return;
    MG.state.handVideoMode = mode;
    if (MG.store && MG.store.savePersistedState) MG.store.savePersistedState();
    updateVideoModeUI();
  }

  function cycleVideoMode() {
    const order = ['pip', 'ar', 'off'];
    const idx = order.indexOf(MG.state.handVideoMode || 'pip');
    const next = order[(idx + 1) % order.length];
    setVideoMode(next);
    const names = { pip: 'Vorschau-Fenster (PiP)', ar: 'AR-Hintergrund', off: 'Kamera-Bild ausgeblendet' };
    toast('Kamera-Ansicht: ' + names[next]);
  }

  function toggleSkeleton() {
    showSkeleton = !showSkeleton;
    if (btnSkeleton) btnSkeleton.classList.toggle('active', showSkeleton);
    toast(showSkeleton ? 'Handskelett eingeblendet' : 'Handskelett ausgeblendet');
  }

  function toggleCallouts() {
    showCallouts = !showCallouts;
    toast(showCallouts ? 'Gesten-Badges eingeblendet' : 'Gesten-Badges ausgeblendet');
  }

  function updateDockStatus() {
    if (!statusDotEl || !statusLabelEl) return;
    const presentCount = (handSlots[0].present ? 1 : 0) + (handSlots[1].present ? 1 : 0);
    const anyPinch = (handSlots[0].present && handSlots[0].pinching) || (handSlots[1].present && handSlots[1].pinching);
    statusDotEl.classList.remove('idle', 'ready', 'pinching');
    if (twoPinchActive) {
      statusDotEl.classList.add('pinching');
      statusLabelEl.textContent = '2× Pinch: Zoom & Pan';
    } else if (anyPinch) {
      statusDotEl.classList.add('pinching');
      statusLabelEl.textContent = 'Pinch aktiv';
    } else if (presentCount > 0) {
      statusDotEl.classList.add('ready');
      statusLabelEl.textContent = presentCount === 2 ? '2 Hände erkannt' : 'Hand erkannt';
    } else {
      statusDotEl.classList.add('idle');
      statusLabelEl.textContent = 'Hand in Kamera halten…';
    }
  }

  /* ---------- MediaPipe 21-Point Hand Tracking ---------- */
  async function ensureHandLandmarker(onStatus) {
    if (handLandmarker) return handLandmarker;
    if (onStatus) onStatus('Lade MediaPipe 21-Punkte-Handmodell…', false);
    const visionMod = await import(MEDIAPIPE_VISION_URL);
    const FilesetResolver = visionMod.FilesetResolver;
    const HandLandmarker = visionMod.HandLandmarker;
    const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_DIR);

    try {
      handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: MODEL_ASSET_PATH, delegate: 'GPU' },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.55,
        minHandPresenceConfidence: 0.55,
        minTrackingConfidence: 0.55
      });
    } catch (gpuErr) {
      console.warn('MediaPipe GPU delegate unavailable, falling back to CPU:', gpuErr);
      handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: MODEL_ASSET_PATH, delegate: 'CPU' },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.55,
        minHandPresenceConfidence: 0.55,
        minTrackingConfidence: 0.55
      });
    }
    return handLandmarker;
  }

  function formatCameraError(err) {
    const name = (err && err.name) || '';
    const msg = (err && err.message) || '';
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return 'Kamera-API nicht verfügbar. Bitte die Seite über HTTPS oder localhost öffnen (nicht direkt als unsicheren Kontext).';
    }
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return 'Kamerazugriff verweigert. Bitte Kamera-Berechtigung im Browser erlauben oder klassisch starten.';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return 'Keine Kamera gefunden. Bitte Webcam anschließen oder Touch/Maus verwenden.';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return 'Kamera ist bereits durch eine andere App belegt.';
    }
    return 'Handtracking konnte nicht gestartet werden: ' + (msg || name || 'Unbekannter Fehler');
  }

  function updateHandsFromMediaPipe(results, nowMs) {
    const nowSec = nowMs * 0.001;
    const detected = (results && results.landmarks) ? results.landmarks : [];
    const handednesses = (results && results.handednesses) ? results.handednesses : [];

    if (detected.length === 0) {
      for (const slot of handSlots) {
        slot.present = false;
        slot.pinching = false;
        slot.suppressUntilRelease = false;
      }
      return;
    }

    const rawHands = detected.slice(0, 2).map(function (lms, i) {
      const pts = lms.map(function (lm) {
        const scr = projectLandmarkToScreen(lm);
        return { x: scr.x, y: scr.y, z: lm.z || 0 };
      });
      const label = (handednesses[i] && handednesses[i][0] && handednesses[i][0].categoryName) || (i === 0 ? 'Left' : 'Right');
      return { pts, label };
    });

    // Nearest-wrist slot matching (prevents L/R swap jitter)
    const assignments = [null, null];
    if (rawHands.length === 1) {
      const w = rawHands[0].pts[0];
      if (handSlots[0].present && handSlots[1].present) {
        const d0 = dist2D(w, handSlots[0].wristPos);
        const d1 = dist2D(w, handSlots[1].wristPos);
        assignments[d0 <= d1 ? 0 : 1] = rawHands[0];
      } else if (handSlots[1].present && !handSlots[0].present) {
        assignments[1] = rawHands[0];
      } else {
        assignments[0] = rawHands[0];
      }
    } else {
      if (handSlots[0].present || handSlots[1].present) {
        const dKeep = (handSlots[0].present ? dist2D(rawHands[0].pts[0], handSlots[0].wristPos) : 0)
                    + (handSlots[1].present ? dist2D(rawHands[1].pts[0], handSlots[1].wristPos) : 0);
        const dSwap = (handSlots[0].present ? dist2D(rawHands[1].pts[0], handSlots[0].wristPos) : 0)
                    + (handSlots[1].present ? dist2D(rawHands[0].pts[0], handSlots[1].wristPos) : 0);
        if (dKeep <= dSwap) {
          assignments[0] = rawHands[0];
          assignments[1] = rawHands[1];
        } else {
          assignments[0] = rawHands[1];
          assignments[1] = rawHands[0];
        }
      } else {
        if (rawHands[0].pts[0].x <= rawHands[1].pts[0].x) {
          assignments[0] = rawHands[0];
          assignments[1] = rawHands[1];
        } else {
          assignments[0] = rawHands[1];
          assignments[1] = rawHands[0];
        }
      }
    }

    for (let s = 0; s < 2; s++) {
      const slot = handSlots[s];
      const raw = assignments[s];
      if (!raw) {
        slot.present = false;
        slot.pinching = false;
        slot.suppressUntilRelease = false;
        continue;
      }

      const wasPresent = slot.present;
      if (!wasPresent) {
        slot.filters.forEach(function (f) { f.x.reset(); f.y.reset(); });
      }

      slot.present = true;
      slot.handedness = raw.label;
      slot.landmarks = raw.pts.map(function (pt, idx) {
        return {
          x: slot.filters[idx].x.filter(pt.x, nowSec),
          y: slot.filters[idx].y.filter(pt.y, nowSec),
          z: pt.z
        };
      });

      const lm = slot.landmarks;
      slot.wristPos = lm[0];
      slot.palmCenter = {
        x: (lm[0].x + lm[5].x + lm[9].x + lm[13].x + lm[17].x) / 5,
        y: (lm[0].y + lm[5].y + lm[9].y + lm[13].y + lm[17].y) / 5
      };

      const palmLen = dist2D(lm[0], lm[9]);
      const palmWidth = dist2D(lm[5], lm[17]);
      const handScale = Math.max(24, (palmLen + palmWidth) * 0.5);
      slot.handScale = handScale;

      const thumbTip = lm[4];
      const indexTip = lm[8];
      slot.pinchPos = {
        x: (thumbTip.x + indexTip.x) * 0.5,
        y: (thumbTip.y + indexTip.y) * 0.5
      };

      const pinchDist = dist2D(thumbTip, indexTip);
      slot.pinchRatio = pinchDist / handScale;
      const wasPinching = slot.pinching;
      if (!wasPinching && slot.pinchRatio < 0.37) {
        slot.pinching = true;
        slot.pinchStartMs = nowMs;
      } else if (wasPinching && slot.pinchRatio > 0.52) {
        slot.pinching = false;
        slot.suppressUntilRelease = false;
      }

      const tipIds = [8, 12, 16, 20];
      let extCount = 0;
      for (const tid of tipIds) {
        if (dist2D(lm[0], lm[tid]) > dist2D(lm[0], lm[tid - 2]) * 1.08) extCount++;
      }
      slot.openness = extCount / 4;
    }
  }

  /* ---------- Synthetic Events & Gesture Dispatch ---------- */
  function dispatchSyntheticPointer(target, type, x, y, pointerId) {
    if (!target || typeof target.dispatchEvent !== 'function') return;
    try {
      const EventCtor = typeof PointerEvent === 'function' ? PointerEvent : MouseEvent;
      const ev = new EventCtor(type, {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
        pointerId: pointerId,
        pointerType: 'mouse',
        isPrimary: true,
        button: 0,
        buttons: type === 'pointerup' ? 0 : 1
      });
      target.dispatchEvent(ev);
    } catch (err) {
      /* ignore in environments without PointerEvent */
    }
  }

  function scrubRangeInput(inputEl, x, dispatchChange) {
    if (!inputEl) return;
    const rect = inputEl.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const min = inputEl.min !== '' ? Number(inputEl.min) : 0;
    const max = inputEl.max !== '' ? Number(inputEl.max) : 100;
    const step = inputEl.step && inputEl.step !== 'any' ? Number(inputEl.step) : 0;
    const ratio = clamp((x - rect.left) / rect.width, 0, 1);
    let val = min + ratio * (max - min);
    if (step > 0) {
      val = min + Math.round((val - min) / step) * step;
    }
    val = clamp(val, min, max);
    const stepStr = String(step || '');
    const decimals = stepStr.indexOf('.') >= 0 ? stepStr.split('.')[1].length : 0;
    inputEl.value = decimals > 0 ? val.toFixed(decimals) : String(val);
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    if (dispatchChange) {
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function spawnRipple(x, y, color) {
    ripples.push({
      x,
      y,
      color: color || '#38bdf8',
      startMs: performance.now(),
      duration: 460
    });
  }

  function endSinglePinch(nowMs, commitClick) {
    if (!singlePinch) return;
    const sp = singlePinch;
    singlePinch = null;

    if (sp.mode === 'canvas-sim') {
      dispatchSyntheticPointer(sp.targetEl, 'pointerup', sp.lastX, sp.lastY, sp.pointerId);
      return;
    }
    if (sp.mode === 'range') {
      scrubRangeInput(sp.targetEl, sp.lastX, true);
      return;
    }

    if (!commitClick) return;

    if (sp.mode === 'graph') {
      if (sp.moved) {
        return;
      }
      const isDoubleTap = (nowMs - lastPinchTapTime < 560) && Math.hypot(sp.lastX - lastPinchTapPos.x, sp.lastY - lastPinchTapPos.y) < 45;
      lastPinchTapTime = nowMs;
      lastPinchTapPos = { x: sp.lastX, y: sp.lastY };

      const hit = MG.canvas.hitTestNode(sp.lastX, sp.lastY, true);
      if (hit) {
        spawnRipple(sp.lastX, sp.lastY, '#38bdf8');
        if (isDoubleTap && MG.store.getChildren(hit.id).length > 0 && hit.id !== 'root') {
          if (MG.state.collapsed.has(hit.id)) MG.state.collapsed.delete(hit.id);
          else MG.state.collapsed.add(hit.id);
          MG.canvas.focusNodeCamera(hit, false);
          toast('Zweig „' + hit.title + '“ umgeschaltet');
        } else if (MG.app && MG.app.handleNodeClick) {
          MG.app.handleNodeClick(hit);
        }
      } else {
        MG.state.selectedId = null;
        if (MG.app && MG.app.updateBreadcrumbBar) MG.app.updateBreadcrumbBar();
      }
      return;
    }

    if (sp.mode === 'ui') {
      if (sp.moved) return;
      const el = sp.targetEl;
      if (!el) return;
      if (el.id === 'node-modal') {
        if (MG.modal && MG.modal.closeNodeModal) MG.modal.closeNodeModal();
        spawnRipple(sp.lastX, sp.lastY, '#94a3b8');
        return;
      }
      if (el.id === 'exam-modal') {
        if (MG.examTrainer && MG.examTrainer.closeExamModal) MG.examTrainer.closeExamModal();
        spawnRipple(sp.lastX, sp.lastY, '#94a3b8');
        return;
      }
      const clickable = el.closest('button, a, input, select, label, .search-item, .topic-card, .crumb-btn, [role="button"]') || el;
      spawnRipple(sp.lastX, sp.lastY, '#38bdf8');
      if (clickable.tagName === 'INPUT' && (clickable.type === 'text' || clickable.type === 'search')) {
        clickable.focus();
      } else if (typeof clickable.click === 'function') {
        clickable.click();
      }
    }
  }

  function updateHoverState() {
    const primary = handSlots[0].present ? handSlots[0] : (handSlots[1].present ? handSlots[1] : null);
    if (!primary || singlePinch || twoPinchActive) {
      if (!primary) clearHandHover();
      return;
    }

    const pos = primary.pinchPos;
    const el = document.elementFromPoint(pos.x, pos.y);
    const modalOpen = isModalOrMenuOpen();

    if (el && el.id === 'graph-canvas' && !modalOpen) {
      if (lastHoverEl && lastHoverEl.classList) {
        lastHoverEl.classList.remove('hand-hover');
        lastHoverEl = null;
      }
      const hit = MG.canvas.hitTestNode(pos.x, pos.y, true);
      MG.state.hoveredId = hit ? hit.id : null;
      handHoveredNode = Boolean(hit);
      return;
    }

    if (handHoveredNode) {
      MG.state.hoveredId = null;
      handHoveredNode = false;
    }

    const interactive = el
      ? el.closest('button, a, input, select, .search-item, .topic-card, .crumb-btn, [role="button"]')
      : null;

    if (interactive !== lastHoverEl) {
      if (lastHoverEl && lastHoverEl.classList) {
        lastHoverEl.classList.remove('hand-hover');
      }
      lastHoverEl = interactive;
      if (lastHoverEl && lastHoverEl.classList) {
        lastHoverEl.classList.add('hand-hover');
      }
    }
  }

  function processGestures(nowMs) {
    const h0 = handSlots[0];
    const h1 = handSlots[1];
    const p0 = h0.present && h0.pinching && !h0.suppressUntilRelease;
    const p1 = h1.present && h1.pinching && !h1.suppressUntilRelease;
    const modalOpen = isModalOrMenuOpen();

    // 1. Two-Hand Pinch Zoom & Pan on Graph (when no modal is open)
    if (h0.present && h1.present && h0.pinching && h1.pinching && !modalOpen) {
      const mDist = dist2D(h0.pinchPos, h1.pinchPos);
      const mMid = {
        x: (h0.pinchPos.x + h1.pinchPos.x) * 0.5,
        y: (h0.pinchPos.y + h1.pinchPos.y) * 0.5
      };

      if (!twoPinchActive) {
        // Cancel any 1-hand drag without triggering a click
        endSinglePinch(nowMs, false);
        twoPinchActive = true;
        prevTwoDist = mDist;
        prevTwoMid = mMid;
        MG.canvas.cancelFlight();
      } else if (prevTwoDist > 16 && mDist > 16) {
        const camera = MG.canvas.camera;
        const vp = MG.canvas.getViewportSize();
        const prevScale = camera.scale;
        const nextScale = clampScale(prevScale * (mDist / prevTwoDist));

        const worldMidX = (prevTwoMid.x - vp.width / 2) / prevScale + camera.x;
        const worldMidY = (prevTwoMid.y - vp.height / 2) / prevScale + camera.y;

        camera.scale = camera.targetScale = nextScale;
        camera.x = camera.targetX = worldMidX - (mMid.x - vp.width / 2) / nextScale;
        camera.y = camera.targetY = worldMidY - (mMid.y - vp.height / 2) / nextScale;

        prevTwoDist = mDist;
        prevTwoMid = mMid;
      }
      clearHandHover();
      return;
    }

    if (twoPinchActive) {
      twoPinchActive = false;
      if (h0.present && h0.pinching) h0.suppressUntilRelease = true;
      if (h1.present && h1.pinching) h1.suppressUntilRelease = true;
    }

    // 2. Active 1-Hand Pinch Tracking
    if (singlePinch) {
      const activeSlot = handSlots[singlePinch.slotIndex];
      const stillPinching = activeSlot && activeSlot.present && activeSlot.pinching && !activeSlot.suppressUntilRelease;
      if (!stillPinching) {
        endSinglePinch(nowMs, true);
      } else {
        const x = activeSlot.pinchPos.x;
        const y = activeSlot.pinchPos.y;
        const dx = x - singlePinch.lastX;
        const dy = y - singlePinch.lastY;

        if (singlePinch.mode === 'range') {
          scrubRangeInput(singlePinch.targetEl, x, false);
        } else if (singlePinch.mode === 'canvas-sim') {
          dispatchSyntheticPointer(singlePinch.targetEl, 'pointermove', x, y, singlePinch.pointerId);
        } else if (singlePinch.mode === 'graph') {
          if (Math.hypot(x - singlePinch.startX, y - singlePinch.startY) > 26) {
            singlePinch.moved = true;
          }
          if (singlePinch.moved) {
            const camera = MG.canvas.camera;
            MG.canvas.cancelFlight();
            camera.x -= dx / camera.scale;
            camera.y -= dy / camera.scale;
            camera.targetX = camera.x;
            camera.targetY = camera.y;
          }
        } else if (singlePinch.mode === 'ui') {
          if (singlePinch.scrollEl && Math.hypot(x - singlePinch.startX, y - singlePinch.startY) > 22) {
            singlePinch.moved = true;
          }
          if (singlePinch.moved && singlePinch.scrollEl) {
            singlePinch.scrollEl.scrollTop -= dy * 1.35;
          }
        }

        singlePinch.lastX = x;
        singlePinch.lastY = y;
        return;
      }
    }

    // 3. Start New 1-Hand Pinch
    const starter = p0 ? h0 : (p1 ? h1 : null);
    if (starter) {
      const sx = starter.pinchPos.x;
      const sy = starter.pinchPos.y;
      const startEl = document.elementFromPoint(sx, sy);

      let mode = 'ui';
      let scrollEl = null;

      if (startEl && startEl.tagName === 'INPUT' && startEl.type === 'range') {
        mode = 'range';
        scrubRangeInput(startEl, sx, false);
      } else if (
        startEl &&
        startEl.tagName === 'CANVAS' &&
        startEl.id !== 'graph-canvas' &&
        startEl.id !== 'hand-overlay-canvas' &&
        startEl.id !== 'hand-pip-canvas'
      ) {
        mode = 'canvas-sim';
        dispatchSyntheticPointer(startEl, 'pointerdown', sx, sy, 900 + starter.slotIndex);
      } else if (startEl && startEl.id === 'graph-canvas' && !modalOpen) {
        mode = 'graph';
        MG.canvas.cancelFlight();
      } else {
        mode = 'ui';
        scrollEl = startEl ? startEl.closest('#modal-body, #exam-modal-body, .search-dropdown') : null;
      }

      singlePinch = {
        slotIndex: starter.slotIndex,
        mode,
        startX: sx,
        startY: sy,
        lastX: sx,
        lastY: sy,
        moved: false,
        targetEl: startEl,
        scrollEl,
        pointerId: 900 + starter.slotIndex
      };
      clearHandHover();
      return;
    }

    // 4. Hover Feedback
    updateHoverState();
  }

  /* ---------- Canvas Rendering (4-Pass Hand Skeleton + PiP) ---------- */
  function drawCalloutPill(ctx, cx, cy, text) {
    ctx.save();
    ctx.font = '600 11px Inter, "Segoe UI", system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    const padX = 10;
    const w = tw + padX * 2;
    const h = 22;
    const x = cx - w * 0.5;
    const y = cy - h * 0.5;
    const r = 7;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function drawPipPreview() {
    if (!pipCanvas || !pipCtx || !videoEl || videoEl.readyState < 2) return;
    if ((MG.state.handVideoMode || 'pip') !== 'pip') return;
    const cw = pipCanvas.clientWidth || 204;
    const ch = pipCanvas.clientHeight || 112;
    const pipDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (pipCanvas.width !== Math.round(cw * pipDpr) || pipCanvas.height !== Math.round(ch * pipDpr)) {
      pipCanvas.width = Math.round(cw * pipDpr);
      pipCanvas.height = Math.round(ch * pipDpr);
    }
    pipCtx.setTransform(pipDpr, 0, 0, pipDpr, 0, 0);
    pipCtx.clearRect(0, 0, cw, ch);

    const vw = videoEl.videoWidth || cw;
    const vh = videoEl.videoHeight || ch;
    const vAsp = vw / vh;
    const cAsp = cw / ch;
    let dw, dh, ox, oy;
    if (cAsp > vAsp) {
      dw = cw;
      dh = cw / vAsp;
      ox = 0;
      oy = (ch - dh) * 0.5;
    } else {
      dh = ch;
      dw = ch * vAsp;
      ox = (cw - dw) * 0.5;
      oy = 0;
    }

    pipCtx.save();
    pipCtx.translate(cw, 0);
    pipCtx.scale(-1, 1);
    pipCtx.drawImage(videoEl, ox, oy, dw, dh);
    pipCtx.restore();
  }

  function drawHandsOverlay(nowMs) {
    if (!overlayCtx) return;
    const ctx = overlayCtx;
    ctx.clearRect(0, 0, viewW, viewH);

    const isLight = MG.state.theme === 'light';

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      const t = (nowMs - rp.startMs) / rp.duration;
      if (t >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const radius = 10 + t * 34;
      const alpha = (1 - t) * 0.75;
      ctx.save();
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = rp.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2.2 * (1 - t * 0.5);
      ctx.stroke();
      ctx.restore();
    }

    // Two-hand zoom bridge
    if (twoPinchActive && handSlots[0].present && handSlots[1].present) {
      const p0 = handSlots[0].pinchPos;
      const p1 = handSlots[1].pinchPos;
      const midX = (p0.x + p1.x) * 0.5;
      const midY = (p0.y + p1.y) * 0.5;
      const pct = Math.round(MG.canvas.camera.scale * 100) + '%';

      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.72)' : 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      drawCalloutPill(ctx, midX, midY - 18, 'Zoom ' + pct);
    }

    // 4-Pass Hand Skeleton + Pinch Cursor
    for (const hand of handSlots) {
      if (!hand.present || hand.landmarks.length !== 21) continue;
      const lm = hand.landmarks;
      const accentHex = hand.pinching ? (isLight ? '#0284c7' : '#38bdf8') : null;
      const s = clamp(hand.handScale, 42, 165);

      if (showSkeleton) {
        ctx.save();
        // PASS 1: Palm silhouette
        ctx.fillStyle = isLight
          ? (accentHex ? 'rgba(2, 132, 199, 0.12)' : 'rgba(15, 23, 42, 0.08)')
          : (accentHex ? 'rgba(56, 189, 248, 0.12)' : 'rgba(226, 232, 240, 0.11)');
        ctx.strokeStyle = isLight
          ? (accentHex ? 'rgba(2, 132, 199, 0.38)' : 'rgba(15, 23, 42, 0.28)')
          : (accentHex ? 'rgba(56, 189, 248, 0.38)' : 'rgba(226, 232, 240, 0.34)');
        ctx.lineWidth = clamp(s * 0.08, 4, 11);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        ctx.beginPath();
        PALM_POLY.forEach(function (idx, k) {
          if (k === 0) ctx.moveTo(lm[idx].x, lm[idx].y);
          else ctx.lineTo(lm[idx].x, lm[idx].y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // PASS 2: Tapering finger capsules
        ctx.lineCap = 'round';
        for (const seg of FINGER_SEGMENTS) {
          const pA = lm[seg.a];
          const pB = lm[seg.b];
          const capsuleW = clamp(s * seg.w, 5.5, 22);
          const highlightPinch = seg.pinchFinger && hand.pinching;

          ctx.strokeStyle = isLight
            ? (highlightPinch ? 'rgba(2, 132, 199, 0.24)' : 'rgba(15, 23, 42, 0.13)')
            : (highlightPinch ? 'rgba(56, 189, 248, 0.30)' : 'rgba(226, 232, 240, 0.18)');
          ctx.lineWidth = capsuleW;
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();
        }

        // PASS 3: Inner bone edges & 21 joints
        ctx.lineCap = 'round';
        for (const pair of HAND_CONNECTIONS) {
          const i = pair[0];
          const j = pair[1];
          const isPinchChain = (i <= 4 && j <= 4) || (i >= 5 && i <= 8 && j >= 5 && j <= 8);
          ctx.strokeStyle = isLight
            ? (isPinchChain ? 'rgba(2, 132, 199, 0.88)' : 'rgba(15, 23, 42, 0.50)')
            : (isPinchChain
                ? (hand.pinching ? 'rgba(56, 189, 248, 0.90)' : 'rgba(186, 230, 253, 0.84)')
                : 'rgba(255, 255, 255, 0.50)');
          ctx.lineWidth = isPinchChain ? 1.9 : 1.35;
          ctx.beginPath();
          ctx.moveTo(lm[i].x, lm[i].y);
          ctx.lineTo(lm[j].x, lm[j].y);
          ctx.stroke();
        }

        for (let i = 0; i < 21; i++) {
          const isPinchTip = i === 4 || i === 8;
          const isTip = FINGERTIP_IDS.indexOf(i) !== -1;
          const r = isPinchTip ? 4.2 : (isTip ? 3.2 : 2.6);

          ctx.fillStyle = isPinchTip
            ? (isLight ? '#0284c7' : '#38bdf8')
            : isLight
              ? (isTip ? '#0f172a' : 'rgba(15, 23, 42, 0.88)')
              : (isTip ? '#ffffff' : 'rgba(255, 255, 255, 0.94)');
          ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(15, 23, 42, 0.72)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(lm[i].x, lm[i].y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // PASS 4: Precision pinch cursor + proximity line
      ctx.save();
      if (!hand.pinching && hand.pinchRatio < 0.72) {
        ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.55)' : 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(lm[4].x, lm[4].y);
        ctx.lineTo(lm[8].x, lm[8].y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const r = hand.pinching ? 8.2 : 10.5;
      ctx.beginPath();
      ctx.arc(hand.pinchPos.x, hand.pinchPos.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = hand.pinching
        ? (isLight ? '#0284c7' : '#38bdf8')
        : (isLight ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.88)');
      ctx.lineWidth = hand.pinching ? 2.5 : 1.5;
      ctx.stroke();

      if (hand.pinching) {
        ctx.fillStyle = isLight ? 'rgba(2, 132, 199, 0.25)' : 'rgba(56, 189, 248, 0.28)';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(hand.pinchPos.x, hand.pinchPos.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (showCallouts) {
        const label = hand.pinching ? 'pinch' : (hand.openness >= 0.75 ? 'offen' : '21 Punkte');
        let minX = Infinity;
        let maxX = -Infinity;
        for (let i = 0; i < 21; i++) {
          if (lm[i].x < minX) minX = lm[i].x;
          if (lm[i].x > maxX) maxX = lm[i].x;
        }
        const isLeftSide = lm[0].x < viewW * 0.5;
        const pillX = isLeftSide ? minX - 44 : maxX + 44;
        const pillY = (lm[5].y + lm[17].y) * 0.5;
        drawCalloutPill(ctx, clamp(pillX, 46, viewW - 46), pillY, label);
      }
    }
  }

  /* ---------- Main Loop ---------- */
  function mainLoop(nowMs) {
    if (!active) return;
    rafId = requestAnimationFrame(mainLoop);

    if (handLandmarker && videoEl && videoEl.readyState >= 2) {
      if (videoEl.currentTime !== lastVideoTime) {
        lastVideoTime = videoEl.currentTime;
        const results = handLandmarker.detectForVideo(videoEl, nowMs);
        updateHandsFromMediaPipe(results, nowMs);
      }
    }

    processGestures(nowMs);
    updateDockStatus();
    drawPipPreview();
    drawHandsOverlay(nowMs);
  }

  /* ---------- Lifecycle: Start / Stop / Overlay ---------- */
  function setStartButtonsDisabled(disabled) {
    if (btnStartClassic) btnStartClassic.disabled = disabled;
    if (btnStartHand) btnStartHand.disabled = disabled;
  }

  function setStartStatus(msg, isError) {
    if (!startStatusEl) return;
    startStatusEl.textContent = msg || '';
    startStatusEl.classList.toggle('error', Boolean(isError));
  }

  function hideStartOverlay() {
    if (startOverlayEl) startOverlayEl.classList.add('hidden');
    setStartStatus('', false);
  }

  function closeStartOverlayClassic() {
    if (rememberCheckEl && rememberCheckEl.checked) {
      MG.state.preferredInputMode = 'classic';
      if (MG.store && MG.store.savePersistedState) MG.store.savePersistedState();
    }
    MG.state.inputMode = 'classic';
    hideStartOverlay();
    updateHudHint();
  }

  async function startHandMode() {
    if (active || starting) return true;
    starting = true;
    setStartButtonsDisabled(true);
    setStartStatus('Fordere Kamerazugriff an…', false);

    try {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Kamera-API nicht verfügbar (HTTPS/localhost erforderlich).');
      }

      let stream = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 }
          },
          audio: false
        });
      } catch (hdErr) {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        });
      }

      mediaStream = stream;
      if (videoEl) {
        videoEl.srcObject = stream;
        await videoEl.play();
      }

      await ensureHandLandmarker(setStartStatus);

      active = true;
      starting = false;
      lastVideoTime = -1;
      MG.state.inputMode = 'hand';
      if (MG.state.preferredInputMode === 'classic' && rememberCheckEl && !rememberCheckEl.checked) {
        MG.state.preferredInputMode = null;
        if (MG.store && MG.store.savePersistedState) MG.store.savePersistedState();
      }

      setStartButtonsDisabled(false);
      hideStartOverlay();

      if (overlayCanvas) overlayCanvas.classList.add('active');
      if (btnHudHand) btnHudHand.classList.add('active');
      if (handDockEl) handDockEl.classList.add('visible');
      resizeOverlayCanvas();
      updateVideoModeUI();
      updateHudHint();
      updateDockStatus();

      toast('Handgesten-Steuerung aktiv (1× Pinch = Klick/Ziehen · 2× Pinch = Zoom)');
      rafId = requestAnimationFrame(mainLoop);
      return true;
    } catch (err) {
      console.error(err);
      starting = false;
      if (mediaStream) {
        mediaStream.getTracks().forEach(function (t) { t.stop(); });
        mediaStream = null;
      }
      if (videoEl) videoEl.srcObject = null;
      setStartButtonsDisabled(false);

      const errMsg = formatCameraError(err);
      if (startOverlayEl && !startOverlayEl.classList.contains('hidden')) {
        setStartStatus(errMsg, true);
      } else {
        toast(errMsg);
      }
      return false;
    }
  }

  function stopHandMode(silent) {
    if (!active && !starting) return;
    active = false;
    starting = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    endSinglePinch(performance.now(), false);
    twoPinchActive = false;
    clearHandHover();

    for (const slot of handSlots) {
      slot.present = false;
      slot.pinching = false;
      slot.suppressUntilRelease = false;
    }

    if (mediaStream) {
      mediaStream.getTracks().forEach(function (t) { t.stop(); });
      mediaStream = null;
    }
    if (videoEl) {
      try { videoEl.pause(); } catch (err) { /* ignore */ }
      videoEl.srcObject = null;
    }
    if (overlayCtx) overlayCtx.clearRect(0, 0, viewW, viewH);
    if (overlayCanvas) overlayCanvas.classList.remove('active');
    if (btnHudHand) btnHudHand.classList.remove('active');
    if (handDockEl) handDockEl.classList.remove('visible');
    if (helpPopoverEl) helpPopoverEl.classList.remove('open');
    if (btnHelp) btnHelp.classList.remove('active');

    MG.state.inputMode = 'classic';
    updateVideoModeUI();
    updateHudHint();

    if (!silent) {
      toast('Klassische Touch-/Maus-Bedienung aktiv');
    }
  }

  function toggleHandMode() {
    if (active) {
      stopHandMode(false);
    } else {
      startHandMode();
    }
  }

  function init() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;

    videoEl = document.getElementById('hand-webcam');
    overlayCanvas = document.getElementById('hand-overlay-canvas');
    overlayCtx = overlayCanvas ? overlayCanvas.getContext('2d') : null;
    pipWrapEl = document.getElementById('hand-pip-wrap');
    pipCanvas = document.getElementById('hand-pip-canvas');
    pipCtx = pipCanvas ? pipCanvas.getContext('2d') : null;

    startOverlayEl = document.getElementById('input-mode-overlay');
    rememberCheckEl = document.getElementById('input-mode-remember');
    startStatusEl = document.getElementById('hand-start-status');
    btnStartClassic = document.getElementById('btn-start-classic');
    btnStartHand = document.getElementById('btn-start-hand');

    btnHudHand = document.getElementById('btn-hand-mode');
    handDockEl = document.getElementById('hand-dock');
    statusDotEl = document.getElementById('hand-status-dot');
    statusLabelEl = document.getElementById('hand-status-label');
    btnCamMode = document.getElementById('btn-hand-cam-mode');
    btnSkeleton = document.getElementById('btn-hand-skeleton');
    btnHelp = document.getElementById('btn-hand-help');
    btnStop = document.getElementById('btn-hand-stop');
    btnDockClose = document.getElementById('btn-hand-dock-close');
    helpPopoverEl = document.getElementById('hand-help-popover');
    hudInputHintEl = document.getElementById('hud-input-hint');

    window.addEventListener('resize', resizeOverlayCanvas);
    resizeOverlayCanvas();
    updateVideoModeUI();
    updateHudHint();

    if (btnStartClassic) {
      btnStartClassic.addEventListener('click', closeStartOverlayClassic);
    }
    if (btnStartHand) {
      btnStartHand.addEventListener('click', function () {
        startHandMode();
      });
    }
    if (btnHudHand) {
      btnHudHand.addEventListener('click', toggleHandMode);
    }
    if (btnCamMode) {
      btnCamMode.addEventListener('click', cycleVideoMode);
    }
    if (btnSkeleton) {
      btnSkeleton.addEventListener('click', toggleSkeleton);
    }
    if (btnHelp && helpPopoverEl) {
      btnHelp.addEventListener('click', function () {
        const open = helpPopoverEl.classList.toggle('open');
        btnHelp.classList.toggle('active', open);
      });
    }
    if (btnStop) {
      btnStop.addEventListener('click', function () { stopHandMode(false); });
    }
    if (btnDockClose) {
      btnDockClose.addEventListener('click', function () { stopHandMode(false); });
    }

    // Start-Auswahl anzeigen, sofern "Klassischen Modus merken" nicht gespeichert wurde
    if (startOverlayEl) {
      if (MG.state.preferredInputMode === 'classic') {
        startOverlayEl.classList.add('hidden');
      } else {
        startOverlayEl.classList.remove('hidden');
      }
    }
  }

  MG.handTracking = {
    init,
    startHandMode,
    stopHandMode,
    toggleHandMode,
    setVideoMode,
    cycleVideoMode,
    toggleSkeleton,
    toggleCallouts,
    closeStartOverlayClassic,
    isActive: function () { return active; },
    isOverlayOpen: function () {
      return Boolean(startOverlayEl && !startOverlayEl.classList.contains('hidden'));
    },
    OneEuroFilter,
    projectLandmark
  };
})();
