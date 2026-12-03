(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { escapeHtml, showToast } = MG.latex;
  const store = MG.store;

  const config = {
    scope: 'all', // 'all' | 'focus' | 'unmastered' | 'custom'
    selectedChapters: new Set(),
    part: 'all', // 'all' | 'Teil A' | 'Teil B'
    taskKind: 'all', // 'all' | 'abi' | 'example'
    unsolvedOnly: false,
    count: 5,
    timerMinutes: 0
  };

  let session = null;
  let timerHandle = null;

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function resolveEligibleTopics(cfg) {
    const allTopics = store.getOrderedTopics();
    const sc = cfg.scope || 'all';
    if (sc === 'focus') {
      return allTopics.filter(t => MG.state.focusIds.has(t.id));
    }
    if (sc === 'unmastered') {
      return allTopics.filter(t => (MG.state.progress[t.id] || 'offen') !== 'sicher');
    }
    if (sc === 'custom') {
      const chSet = cfg.selectedChapters || new Set();
      if (!chSet.size) return [];
      const topicIds = new Set(store.expandToTopicIds(Array.from(chSet)));
      return allTopics.filter(t => topicIds.has(t.id));
    }
    return allTopics;
  }

  function buildTaskPool(customCfg) {
    const cfg = customCfg || config;
    const topics = resolveEligibleTopics(cfg);
    const topicSet = new Set(topics.map(t => t.id));
    const pool = [];
    const seenAbi = new Set();

    // 1. Abiturähnliche Aufgaben (dedupliziert bei Mehrfach-Zuordnung)
    if (cfg.taskKind !== 'example') {
      for (const t of topics) {
        const linked = store.getAbiTasksForNode(t.id);
        for (const task of linked) {
          const dedupeKey = task.id || task.title;
          if (seenAbi.has(dedupeKey)) continue;
          const isPartA = Boolean(task.hilfsmittelfrei || task.examPart === 'Teil A');
          if (cfg.part === 'Teil A' && !isPartA) continue;
          if (cfg.part === 'Teil B' && isPartA) continue;
          const taskKey = store.getTaskKeyForAbi(task);
          if (cfg.unsolvedOnly && store.isTaskSolved(taskKey)) continue;
          seenAbi.add(dedupeKey);
          pool.push({
            kind: 'abi',
            task,
            taskKey,
            topicNode: t,
            isPartA
          });
        }
      }
    }

    // 2. Kompakte Übungsaufgaben
    if (cfg.taskKind !== 'abi') {
      for (const t of topics) {
        if (!topicSet.has(t.id)) continue;
        const exList = t.examples || [];
        exList.forEach(function (ex, idx) {
          const isPartA = Boolean(ex.hilfsmittelfrei);
          if (cfg.part === 'Teil A' && !isPartA) return;
          if (cfg.part === 'Teil B' && isPartA) return;
          const taskKey = store.getTaskKeyForExample(t.id, idx);
          if (cfg.unsolvedOnly && store.isTaskSolved(taskKey)) return;
          pool.push({
            kind: 'example',
            example: ex,
            index: idx,
            taskKey,
            topicNode: t,
            isPartA
          });
        });
      }
    }

    return pool;
  }

  function generateMix(customCfg) {
    const cfg = customCfg || config;
    const pool = buildTaskPool(cfg);
    const picked = shuffleArray(pool).slice(0, Math.max(1, cfg.count || 5));
    return picked.map(function (entry) {
      return Object.assign({}, entry, { topicRevealed: false });
    });
  }

  function syncTimerDisplay() {
    const box = document.getElementById('exam-timer-box');
    const disp = document.getElementById('exam-timer-display');
    const toggle = document.getElementById('exam-timer-toggle');
    if (!box || !disp || !toggle) return;

    if (!session || session.mode !== 'active' || !session.totalSeconds) {
      box.style.display = 'none';
      return;
    }
    box.style.display = 'inline-flex';
    disp.textContent = formatSeconds(session.remainingSeconds);
    box.classList.toggle('warning', session.remainingSeconds <= 180);
    toggle.textContent = session.timerPaused ? '▶' : '⏸';
  }

  function startSessionTimer() {
    clearTimer();
    if (!session || !session.totalSeconds) {
      syncTimerDisplay();
      return;
    }
    syncTimerDisplay();
    timerHandle = setInterval(function () {
      if (!session || session.mode !== 'active') {
        clearTimer();
        return;
      }
      if (!session.timerPaused) {
        if (session.remainingSeconds > 0) {
          session.remainingSeconds--;
          session.elapsedSeconds++;
        } else {
          session.timerPaused = true;
          clearTimer();
          showToast('Zeit abgelaufen – du kannst deine Lösungen in Ruhe prüfen');
        }
        syncTimerDisplay();
      }
    }, 1000);
  }

  function openExamModal(presetScope) {
    if (presetScope) {
      config.scope = presetScope;
    } else if (MG.state.focusIds.size > 0 && config.scope === 'all') {
      config.scope = 'focus';
    }
    session = { mode: 'config' };
    clearTimer();
    syncTimerDisplay();
    const modal = document.getElementById('exam-modal');
    if (modal) modal.classList.add('open');
    renderExamModal();
  }

  function closeExamModal() {
    clearTimer();
    session = null;
    const modal = document.getElementById('exam-modal');
    if (modal) modal.classList.remove('open');
    syncTimerDisplay();
  }

  function renderConfigView(body) {
    const titleEl = document.getElementById('exam-modal-title');
    const subEl = document.getElementById('exam-modal-subtitle');
    const metaEl = document.getElementById('exam-header-meta');
    if (titleEl) titleEl.textContent = 'Klausur-Mix konfigurieren';
    if (subEl) subEl.textContent = 'Zufällige Aufgaben ohne Themen-Überschrift – genau wie in Klausur und Abitur.';
    if (metaEl) metaEl.textContent = 'Klausur-Mix · Ohne Themen-Spoiler';

    const focusCount = MG.state.focusIds.size;
    if (config.scope === 'focus' && focusCount === 0) {
      config.scope = 'all';
    }

    const pool = buildTaskPool(config);

    // 1. Stoffauswahl
    const secScope = document.createElement('section');
    secScope.className = 'exam-config-section';
    secScope.innerHTML =
      '<div class="section-heading"><span>1. Themenumfang wählen</span><span>Verfügbare Aufgaben: <strong style="color:var(--text-main);">' + pool.length + '</strong></span></div>' +
      '<div class="pill-group">' +
        '<button type="button" class="pill-btn' + (config.scope === 'all' ? ' active' : '') + '" data-exam-scope="all">Alle Themen (57)</button>' +
        '<button type="button" class="pill-btn' + (config.scope === 'focus' ? ' active' : '') + '" data-exam-scope="focus"' + (focusCount === 0 ? ' disabled title="Noch keine Themen im Klausur-Fokus angepinnt"' : '') + '>★ Klausur-Fokus (' + focusCount + ')</button>' +
        '<button type="button" class="pill-btn' + (config.scope === 'unmastered' ? ' active' : '') + '" data-exam-scope="unmastered">Offen &amp; In Arbeit</button>' +
        '<button type="button" class="pill-btn' + (config.scope === 'custom' ? ' active' : '') + '" data-exam-scope="custom">Kapitel auswählen</button>' +
      '</div>';

    secScope.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-exam-scope]');
      if (!btn || btn.disabled) return;
      config.scope = btn.getAttribute('data-exam-scope');
      renderExamModal();
    });
    body.appendChild(secScope);

    // Optionale Kapitelauswahl bei scope === 'custom'
    if (config.scope === 'custom') {
      const chSec = document.createElement('section');
      chSec.className = 'exam-config-section';
      const head = document.createElement('div');
      head.className = 'section-heading';
      head.innerHTML = '<span>Unterkapitel für den Mix auswählen</span><span>' + config.selectedChapters.size + ' gewählt</span>';
      chSec.appendChild(head);

      const pillWrap = document.createElement('div');
      pillWrap.className = 'pill-group';
      const chapters = MG.state.nodes.filter(n => n.level === 2);
      for (const ch of chapters) {
        const cMeta = MG.CAT_META[ch.category] || MG.CAT_META.analysis;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pill-btn' + (config.selectedChapters.has(ch.id) ? ' active' : '');
        b.innerHTML = '<span class="dot" style="background:' + cMeta.color + '"></span>' + escapeHtml(ch.title);
        b.addEventListener('click', function () {
          if (config.selectedChapters.has(ch.id)) config.selectedChapters.delete(ch.id);
          else config.selectedChapters.add(ch.id);
          renderExamModal();
        });
        pillWrap.appendChild(b);
      }
      chSec.appendChild(pillWrap);
      body.appendChild(chSec);
    }

    // 2. Prüfungsteil & Aufgabentyp
    const secFilter = document.createElement('section');
    secFilter.className = 'exam-config-section';
    secFilter.innerHTML =
      '<div class="section-heading"><span>2. Prüfungsteil &amp; Aufgabenformat</span></div>' +
      '<div class="filter-row" style="margin-bottom:8px;">' +
        '<span class="filter-label">Hilfsmittel:</span>' +
        '<div class="pill-group">' +
          '<button type="button" class="pill-btn' + (config.part === 'all' ? ' active' : '') + '" data-exam-part="all">Gemischt (A + B)</button>' +
          '<button type="button" class="pill-btn' + (config.part === 'Teil A' ? ' active' : '') + '" data-exam-part="Teil A">Teil A · Rechnerfrei</button>' +
          '<button type="button" class="pill-btn' + (config.part === 'Teil B' ? ' active' : '') + '" data-exam-part="Teil B">Teil B · Mit CAS</button>' +
        '</div>' +
      '</div>' +
      '<div class="filter-row" style="margin-bottom:8px;">' +
        '<span class="filter-label">Format:</span>' +
        '<div class="pill-group">' +
          '<button type="button" class="pill-btn' + (config.taskKind === 'all' ? ' active' : '') + '" data-exam-kind="all">Alle Aufgaben</button>' +
          '<button type="button" class="pill-btn' + (config.taskKind === 'abi' ? ' active' : '') + '" data-exam-kind="abi">Abiturähnliche Aufgaben</button>' +
          '<button type="button" class="pill-btn' + (config.taskKind === 'example' ? ' active' : '') + '" data-exam-kind="example">Kompakte Übungen</button>' +
        '</div>' +
      '</div>' +
      '<label class="sim-check" style="margin-top:4px;"><input type="checkbox" class="exam-unsolved-check"' + (config.unsolvedOnly ? ' checked' : '') + '> Nur noch nicht abgehakte Aufgaben einbeziehen</label>';

    secFilter.addEventListener('click', function (e) {
      const pBtn = e.target.closest('[data-exam-part]');
      if (pBtn) {
        config.part = pBtn.getAttribute('data-exam-part');
        renderExamModal();
        return;
      }
      const kBtn = e.target.closest('[data-exam-kind]');
      if (kBtn) {
        config.taskKind = kBtn.getAttribute('data-exam-kind');
        renderExamModal();
      }
    });
    const chk = secFilter.querySelector('.exam-unsolved-check');
    if (chk) {
      chk.addEventListener('change', function () {
        config.unsolvedOnly = chk.checked;
        renderExamModal();
      });
    }
    body.appendChild(secFilter);

    // 3. Umfang & Timer
    const secSize = document.createElement('section');
    secSize.className = 'exam-config-section';
    secSize.innerHTML =
      '<div class="section-heading"><span>3. Aufgabenanzahl &amp; Timer</span></div>' +
      '<div class="filter-row" style="margin-bottom:8px;">' +
        '<span class="filter-label">Anzahl:</span>' +
        '<div class="pill-group">' +
          [3, 5, 8].map(n => '<button type="button" class="pill-btn' + (config.count === n ? ' active' : '') + '" data-exam-count="' + n + '">' + n + ' Aufgaben</button>').join('') +
        '</div>' +
      '</div>' +
      '<div class="filter-row">' +
        '<span class="filter-label">Timer:</span>' +
        '<div class="pill-group">' +
          [0, 30, 45, 90].map(m => '<button type="button" class="pill-btn' + (config.timerMinutes === m ? ' active' : '') + '" data-exam-timer="' + m + '">' + (m === 0 ? 'Ohne Timer' : (m + ' Min')) + '</button>').join('') +
        '</div>' +
      '</div>';

    secSize.addEventListener('click', function (e) {
      const cBtn = e.target.closest('[data-exam-count]');
      if (cBtn) {
        config.count = Number(cBtn.getAttribute('data-exam-count'));
        renderExamModal();
        return;
      }
      const tBtn = e.target.closest('[data-exam-timer]');
      if (tBtn) {
        config.timerMinutes = Number(tBtn.getAttribute('data-exam-timer'));
        renderExamModal();
      }
    });
    body.appendChild(secSize);

    // Start CTA
    const startBar = document.createElement('div');
    startBar.className = 'exam-start-bar';
    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'exam-primary-btn';
    startBtn.disabled = pool.length === 0;
    startBtn.textContent = pool.length === 0
      ? 'Keine Aufgaben für diese Auswahl verfügbar'
      : ('🎯 Klausur-Mix starten (' + Math.min(pool.length, config.count) + ' Aufgaben)');
    startBtn.addEventListener('click', function () {
      const items = generateMix(config);
      if (!items.length) return;
      session = {
        mode: 'active',
        items,
        currentIndex: 0,
        totalSeconds: config.timerMinutes * 60,
        remainingSeconds: config.timerMinutes * 60,
        elapsedSeconds: 0,
        timerPaused: false
      };
      startSessionTimer();
      renderExamModal();
    });
    startBar.appendChild(startBtn);
    body.appendChild(startBar);
  }

  function renderActiveView(body) {
    const item = session.items[session.currentIndex];
    if (!item) return;

    const titleEl = document.getElementById('exam-modal-title');
    const subEl = document.getElementById('exam-modal-subtitle');
    const metaEl = document.getElementById('exam-header-meta');
    if (metaEl) metaEl.textContent = 'Aufgabe ' + (session.currentIndex + 1) + ' von ' + session.items.length + ' · Themenname verborgen';
    if (titleEl) titleEl.textContent = 'Aufgabe ' + (session.currentIndex + 1) + ' — Welches Verfahren passt?';
    if (subEl) subEl.textContent = 'Trainiere das Erkennen des Lösungsansatzes ohne Themen-Spoiler. Bei Bedarf kannst du unten das Thema als Tipp aufdecken.';

    // Progress dots + inline CAS switch
    const topStrip = document.createElement('div');
    topStrip.className = 'exam-active-strip';

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'exam-progress-dots';
    session.items.forEach(function (it, idx) {
      const dot = document.createElement('button');
      dot.type = 'button';
      const solved = store.isTaskSolved(it.taskKey);
      dot.className = 'exam-dot' + (idx === session.currentIndex ? ' current' : '') + (solved ? ' solved' : '');
      dot.textContent = String(idx + 1);
      dot.title = 'Aufgabe ' + (idx + 1) + (solved ? ' (Erledigt)' : '');
      dot.addEventListener('click', function () {
        session.currentIndex = idx;
        renderExamModal();
      });
      dotsWrap.appendChild(dot);
    });
    topStrip.appendChild(dotsWrap);

    if (!item.isPartA) {
      const casWrap = document.createElement('div');
      casWrap.className = 'cas-switch-wrap';
      ['tiNspire', 'geogebra'].forEach(function (tool) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cas-switch-btn' + (MG.state.casTool === tool ? ' active' : '');
        b.textContent = tool === 'geogebra' ? 'GeoGebra CAS' : 'TI-Nspire CAS';
        b.addEventListener('click', function () {
          MG.app.setCasTool(tool);
          renderExamModal();
        });
        casWrap.appendChild(b);
      });
      topStrip.appendChild(casWrap);
    }
    body.appendChild(topStrip);

    // Spoilerfreie Topic-Tipp-Leiste
    const hintBox = document.createElement('div');
    hintBox.className = 'exam-topic-reveal';
    if (!item.topicRevealed) {
      hintBox.innerHTML =
        '<span style="font-size:12px;color:var(--text-muted);">Thema verborgen (Klausursimulation)</span>' +
        '<button type="button" class="step-reveal-all-btn">💡 Thema als Tipp aufdecken</button>';
      hintBox.querySelector('button').addEventListener('click', function () {
        item.topicRevealed = true;
        renderExamModal();
      });
    } else {
      const cMeta = MG.CAT_META[item.topicNode.category] || MG.CAT_META.analysis;
      hintBox.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="dot" style="background:' + cMeta.color + '"></span>' +
          '<strong style="font-size:12.5px;color:var(--text-main);">' + escapeHtml(cMeta.label.split(' ')[0]) + ' › ' + escapeHtml(item.topicNode.title) + '</strong>' +
        '</div>' +
        '<button type="button" class="copy-tex-btn">Zum Thema im Graphen →</button>';
      hintBox.querySelector('button').addEventListener('click', function () {
        const tid = item.topicNode.id;
        closeExamModal();
        MG.app.navigateToNode(tid, true, true);
      });
    }
    body.appendChild(hintBox);

    // Aufgabenkarte (ohne verräterischen Titel? Nein, nur Thema verborgen – Aufgabentitel ggf. neutralisieren)
    const card = MG.modal.buildTaskCard({
      kind: item.kind,
      task: item.task,
      example: item.example,
      nodeId: item.topicNode.id,
      index: item.index,
      taskKey: item.taskKey,
      titleOverride: 'Mix-Aufgabe ' + (session.currentIndex + 1) + ' (' + (item.kind === 'abi' ? 'Abiturstil' : 'Kompaktübung') + ')',
      onSolvedChange: function () {
        renderExamModal();
      }
    });
    body.appendChild(card);

    // Navigationsleiste
    const navRow = document.createElement('div');
    navRow.className = 'exam-nav-row';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'modal-nav-btn';
    prevBtn.disabled = session.currentIndex === 0;
    prevBtn.textContent = '‹ Vorherige';
    prevBtn.addEventListener('click', function () {
      if (session.currentIndex > 0) {
        session.currentIndex--;
        renderExamModal();
      }
    });

    const finishBtn = document.createElement('button');
    finishBtn.type = 'button';
    finishBtn.className = 'step-reveal-btn';
    finishBtn.textContent = 'Auswertung & Beenden';
    finishBtn.addEventListener('click', function () {
      clearTimer();
      session.mode = 'summary';
      syncTimerDisplay();
      renderExamModal();
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'modal-nav-btn';
    nextBtn.disabled = session.currentIndex >= session.items.length - 1;
    nextBtn.textContent = 'Nächste ›';
    nextBtn.addEventListener('click', function () {
      if (session.currentIndex < session.items.length - 1) {
        session.currentIndex++;
        renderExamModal();
      }
    });

    navRow.appendChild(prevBtn);
    navRow.appendChild(finishBtn);
    navRow.appendChild(nextBtn);
    body.appendChild(navRow);
  }

  function renderSummaryView(body) {
    const titleEl = document.getElementById('exam-modal-title');
    const subEl = document.getElementById('exam-modal-subtitle');
    const metaEl = document.getElementById('exam-header-meta');
    if (metaEl) metaEl.textContent = 'Klausur-Mix · Auswertung';
    if (titleEl) titleEl.textContent = 'Auswertung deines Klausur-Mix';

    const solvedCount = session.items.filter(it => store.isTaskSolved(it.taskKey)).length;
    const hintCount = session.items.filter(it => it.topicRevealed).length;
    const timeInfo = session.totalSeconds ? (' · Benötigte Zeit: ' + formatSeconds(session.elapsedSeconds)) : '';
    if (subEl) subEl.textContent = solvedCount + ' von ' + session.items.length + ' Aufgaben als erledigt markiert · ' + hintCount + '× Themen-Tipp genutzt' + timeInfo;

    const list = document.createElement('div');
    list.className = 'grid-cards';
    session.items.forEach(function (it, idx) {
      const solved = store.isTaskSolved(it.taskKey);
      const cMeta = MG.CAT_META[it.topicNode.category] || MG.CAT_META.analysis;
      const card = document.createElement('div');
      card.className = 'def-card';
      card.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<div style="display:flex;align-items:center;gap:7px;">' +
            '<span class="dot" style="background:' + cMeta.color + '"></span>' +
            '<strong style="font-size:13px;color:var(--text-main);">' + (idx + 1) + '. ' + escapeHtml(it.topicNode.title) + '</strong>' +
          '</div>' +
          '<span class="mini-tag ' + (solved ? 'sim' : 'abi') + '">' + (solved ? '✓ Erledigt' : 'Offen') + '</span>' +
        '</div>' +
        '<div class="def-text">' + escapeHtml(it.kind === 'abi' ? it.task.title : it.example.title) + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
          '<button type="button" class="copy-tex-btn" data-act="open">Thema öffnen →</button>' +
          '<button type="button" class="copy-tex-btn" data-act="work">Als „In Arbeit“ merken</button>' +
        '</div>';

      card.querySelector('[data-act="open"]').addEventListener('click', function () {
        const tid = it.topicNode.id;
        closeExamModal();
        MG.app.navigateToNode(tid, true, true);
      });
      card.querySelector('[data-act="work"]').addEventListener('click', function (e) {
        MG.state.progress[it.topicNode.id] = 'arbeit';
        store.savePersistedState();
        MG.app.updateProgressUI();
        e.currentTarget.textContent = '✓ Status: In Arbeit';
      });
      list.appendChild(card);
    });
    body.appendChild(list);

    const startBar = document.createElement('div');
    startBar.className = 'exam-start-bar';
    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'exam-primary-btn';
    againBtn.textContent = '🎯 Neuen Klausur-Mix zusammenstellen';
    againBtn.addEventListener('click', function () {
      session = { mode: 'config' };
      renderExamModal();
    });
    startBar.appendChild(againBtn);
    body.appendChild(startBar);
  }

  function renderExamModal() {
    const body = document.getElementById('exam-modal-body');
    if (!body || !session) return;
    body.innerHTML = '';
    if (session.mode === 'config') renderConfigView(body);
    else if (session.mode === 'active') renderActiveView(body);
    else renderSummaryView(body);
  }

  function toggleTimerPause() {
    if (!session || session.mode !== 'active' || !session.totalSeconds) return;
    session.timerPaused = !session.timerPaused;
    syncTimerDisplay();
  }

  MG.examTrainer = {
    openExamModal,
    closeExamModal,
    buildTaskPool,
    generateMix,
    toggleTimerPause,
    getSession: function () { return session; }
  };
})();
