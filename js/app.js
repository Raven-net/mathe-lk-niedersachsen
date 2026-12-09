(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { escapeHtml, showToast } = MG.latex;
  const store = MG.store;

  function updateProgressUI() {
    const prog = store.getActiveProgress();
    const fill = document.getElementById('progress-fill');
    const txt = document.getElementById('progress-text');
    if (fill) fill.style.width = prog.pct + '%';
    if (txt) {
      txt.textContent = (prog.isFocus ? '★ ' : '') + prog.done + ' / ' + prog.total + ' (' + prog.pct + '%)';
    }
  }

  function updateFocusUI() {
    const focusBtn = document.getElementById('toggle-focus');
    const badge = document.getElementById('focus-count-badge');
    const pinBtn = document.getElementById('modal-focus-pin');
    const cnt = MG.state.focusIds.size;
    if (badge) badge.textContent = cnt > 0 ? ('(' + cnt + ')') : '';
    if (focusBtn) focusBtn.classList.toggle('active', MG.state.focusOnlyFilter && cnt > 0);
    const activeId = MG.modal && MG.modal.getActiveNodeId ? MG.modal.getActiveNodeId() : null;
    if (pinBtn && activeId) {
      const pinned = store.isNodeFocused(activeId);
      pinBtn.classList.toggle('active', pinned);
      pinBtn.textContent = pinned ? '★ Im Klausur-Fokus' : '☆ Klausur-Fokus';
    }
  }

  function updateBreadcrumbBar() {
    const bar = document.getElementById('breadcrumb-bar');
    if (!bar) return;
    if (!MG.state.selectedId) {
      bar.classList.remove('visible');
      bar.innerHTML = '';
      return;
    }
    const chain = store.getAncestors(MG.state.selectedId);
    bar.innerHTML = '';
    chain.forEach(function (n, idx) {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.textContent = '›';
        bar.appendChild(sep);
      }
      const btn = document.createElement('button');
      btn.className = 'crumb-btn' + (idx === chain.length - 1 ? ' current' : '');
      btn.textContent = n.title;
      btn.addEventListener('click', function () { navigateToNode(n.id, true, true); });
      bar.appendChild(btn);
    });
    bar.classList.add('visible');
  }

  function handleNodeClick(node) {
    if (MG.state.collapsed.has(node.id)) {
      MG.state.collapsed.delete(node.id);
      MG.state.selectedId = node.id;
      updateBreadcrumbBar();
      MG.canvas.focusNodeCamera(node, false);
      showToast('Zweig „' + node.title + '“ aufgeklappt');
      return;
    }
    MG.state.selectedId = node.id;
    updateBreadcrumbBar();
    MG.canvas.focusNodeCamera(node, false);
    MG.modal.openNodeModal(node.id);
  }

  function navigateToNode(nodeId, openModalAfter, forceArc) {
    const node = store.getNode(nodeId);
    if (!node) return;
    store.expandAncestors(nodeId);
    MG.state.selectedId = nodeId;
    updateBreadcrumbBar();
    MG.canvas.focusNodeCamera(node, forceArc !== false);
    if (openModalAfter) {
      MG.modal.openNodeModal(nodeId);
    }
  }

  function applyTheme(theme, silent) {
    MG.state.theme = theme === 'light' ? 'light' : 'dark';
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', MG.state.theme);
    }
    const btn = document.getElementById('btn-theme-toggle');
    if (btn) {
      btn.textContent = MG.state.theme === 'light' ? '☾ Dunkel' : '☀ Hell';
      btn.classList.toggle('active', MG.state.theme === 'light');
    }
    store.savePersistedState();
    if (MG.modal && MG.modal.getActiveNodeId()) {
      MG.modal.renderModalBody();
    }
    if (!silent) {
      showToast(MG.state.theme === 'light' ? 'Heller Modus aktiviert' : 'Dunkler Modus aktiviert');
    }
  }

  function setCasTool(tool) {
    MG.state.casTool = tool === 'geogebra' ? 'geogebra' : 'tiNspire';
    document.querySelectorAll('#modal-cas-switch .cas-switch-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-cas') === MG.state.casTool);
    });
    store.savePersistedState();
    if (MG.modal.getActiveNodeId()) MG.modal.renderModalBody();
    showToast('Rechner-Ansicht: ' + (MG.state.casTool === 'geogebra' ? 'GeoGebra CAS' : 'TI-Nspire CAS'));
  }

  function init() {
    store.loadPersistedState();
    store.rebuildIndices();

    // URL-Fokus-Parameter (?fokus=ana-int,ana-wachstum) auslesen
    try {
      if (typeof window !== 'undefined' && window.location && typeof window.location.search === 'string') {
        const params = new URLSearchParams(window.location.search);
        const rawFocus = params.get('fokus');
        if (rawFocus) {
          const ids = rawFocus.split(',').map(s => s.trim()).filter(Boolean);
          const count = store.setFocusFromIds(ids);
          if (count > 0) {
            MG.state.focusOnlyFilter = true;
            showToast('Klausur-Fokus aus Link aktiv (' + count + ' Themen)');
          }
        }
      }
    } catch (err) {
      /* ignore URL parsing errors */
    }

    MG.layout.computeLayout(MG.state.nodes);
    applyTheme(MG.state.theme, true);
    updateFocusUI();
    updateProgressUI();

    const canvasWrap = document.getElementById('canvas-wrap');
    const canvas = document.getElementById('graph-canvas');
    MG.canvas.initCanvas(canvasWrap, canvas);

    MG.gestures.initGestures(canvas, canvasWrap, {
      onNodeTap: handleNodeClick,
      onToggleBranch: function (node) {
        if (MG.state.collapsed.has(node.id)) MG.state.collapsed.delete(node.id);
        else MG.state.collapsed.add(node.id);
        MG.canvas.focusNodeCamera(node, false);
      },
      onBackgroundTap: function () {
        MG.state.selectedId = null;
        updateBreadcrumbBar();
      }
    });

    if (MG.handTracking) MG.handTracking.init();

    /* ---------- Suche (Strg+K) mit Kameraflug ---------- */
    const searchInput = document.getElementById('search-input');
    const searchDropdown = document.getElementById('search-results');

    function updateSearchResults(query) {
      const q = (query || '').trim().toLowerCase();
      if (!q) {
        searchDropdown.classList.remove('open');
        searchDropdown.innerHTML = '';
        return;
      }
      const matches = MG.state.nodes.filter(function (n) {
        const hay = [
          n.title,
          n.subtitle,
          n.summary,
          (n.cas && n.cas.tiNspire ? n.cas.tiNspire.command + ' ' + (Array.isArray(n.cas.tiNspire.lines) ? n.cas.tiNspire.lines.map(l => l.expr).join(' ') : (n.cas.tiNspire.sampleInput || '')) : ''),
          (n.formulas || []).map(f => f.title + ' ' + f.tex).join(' ')
        ].join(' ').toLowerCase();
        return hay.includes(q);
      }).slice(0, 12);

      searchDropdown.innerHTML = '';
      if (!matches.length) {
        searchDropdown.innerHTML = '<div style="padding:10px;font-size:12px;color:var(--text-dim);">Keine passenden Themen gefunden.</div>';
      } else {
        for (const n of matches) {
          const cat = MG.CAT_META[n.category] || MG.CAT_META.root;
          const item = document.createElement('div');
          item.className = 'search-item';
          item.innerHTML =
            '<div><div class="search-item-title">' + escapeHtml(n.title) + '</div><div class="search-item-sub">' + escapeHtml(n.subtitle || '') + '</div></div>' +
            '<span class="search-item-tag" style="background:' + cat.soft + ';color:' + cat.color + ';">' + escapeHtml(cat.label.split(' ')[0]) + '</span>';
          item.addEventListener('click', function () {
            searchDropdown.classList.remove('open');
            searchInput.blur();
            navigateToNode(n.id, true, true);
          });
          searchDropdown.appendChild(item);
        }
      }
      searchDropdown.classList.add('open');
    }

    searchInput.addEventListener('input', function (e) { updateSearchResults(e.target.value); });
    searchInput.addEventListener('focus', function () { if (searchInput.value.trim()) updateSearchResults(searchInput.value); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box')) searchDropdown.classList.remove('open');
    });

    /* ---------- iPad Filter-Drawer & HUD Events ---------- */
    const filterDrawer = document.getElementById('hud-filters-drawer');
    document.getElementById('btn-toggle-filters').addEventListener('click', function (e) {
      const open = filterDrawer.classList.toggle('open');
      e.currentTarget.classList.toggle('active', open);
    });

    document.getElementById('cat-filters').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      MG.state.catFilter = btn.getAttribute('data-cat');
      document.querySelectorAll('#cat-filters .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      if (MG.state.catFilter !== 'all' && store.getNode(MG.state.catFilter)) {
        MG.canvas.focusNodeCamera(store.getNode(MG.state.catFilter), true);
      } else {
        MG.canvas.fitGraph(true);
      }
    });

    document.getElementById('toggle-ea').addEventListener('click', function (e) {
      MG.state.eaOnlyFilter = !MG.state.eaOnlyFilter;
      e.currentTarget.classList.toggle('active', MG.state.eaOnlyFilter);
    });

    document.getElementById('toggle-focus').addEventListener('click', function () {
      if (MG.state.focusIds.size === 0) {
        showToast('Noch keine Themen im Klausur-Fokus – öffne ein Kapitel oder Thema und tippe auf „☆ Klausur-Fokus“');
        return;
      }
      MG.state.focusOnlyFilter = !MG.state.focusOnlyFilter;
      updateFocusUI();
      updateProgressUI();
    });

    document.getElementById('status-filters').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-status-filter]');
      if (!btn) return;
      const key = btn.getAttribute('data-status-filter');
      if (MG.state.statusFilters.has(key)) {
        MG.state.statusFilters.delete(key);
        btn.classList.remove('active');
      } else {
        MG.state.statusFilters.add(key);
        btn.classList.add('active');
      }
    });

    document.getElementById('crosslink-mode').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cl]');
      if (!btn) return;
      MG.state.crossLinkMode = btn.getAttribute('data-cl');
      document.querySelectorAll('#crosslink-mode .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
    });

    document.getElementById('mode-discover').addEventListener('click', function (e) {
      MG.state.discoverMode = !MG.state.discoverMode;
      e.currentTarget.classList.toggle('active', MG.state.discoverMode);
      MG.state.collapsed.clear();
      if (MG.state.discoverMode) {
        for (const n of MG.state.nodes) {
          if (n.level === 2 && store.getChildren(n.id).length > 0) {
            MG.state.collapsed.add(n.id);
          }
        }
        showToast('Entdeckungsmodus: Tippe auf Unterkapitel (+N), um sie auszuklappen');
      } else {
        showToast('Vollansicht wiederhergestellt');
      }
      MG.canvas.fitGraph(true);
    });

    /* ---------- Zoom-Dock & Modal Events ---------- */
    document.getElementById('zoom-in').addEventListener('click', function () {
      MG.canvas.cancelFlight();
      MG.canvas.camera.targetScale = Math.min(2.8, MG.canvas.camera.targetScale * 1.25);
    });
    document.getElementById('zoom-out').addEventListener('click', function () {
      MG.canvas.cancelFlight();
      MG.canvas.camera.targetScale = Math.max(0.18, MG.canvas.camera.targetScale * 0.8);
    });
    document.getElementById('zoom-fit').addEventListener('click', function () { MG.canvas.fitGraph(true); });
    document.getElementById('toggle-labels').addEventListener('click', function (e) {
      MG.state.showDetailLabels = !MG.state.showDetailLabels;
      e.currentTarget.classList.toggle('active', MG.state.showDetailLabels);
    });

    document.getElementById('modal-close').addEventListener('click', MG.modal.closeNodeModal);
    document.getElementById('node-modal').addEventListener('click', function (e) {
      if (e.target.id === 'node-modal') MG.modal.closeNodeModal();
    });
    document.getElementById('modal-prev-topic').addEventListener('click', function (e) {
      const targetId = e.currentTarget.getAttribute('data-target-id');
      if (targetId) navigateToNode(targetId, true, true);
    });
    document.getElementById('modal-next-topic').addEventListener('click', function (e) {
      const targetId = e.currentTarget.getAttribute('data-target-id');
      if (targetId) navigateToNode(targetId, true, true);
    });

    document.getElementById('modal-tabs').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      MG.state.activeTab = btn.getAttribute('data-tab');
      document.querySelectorAll('#modal-tabs .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      MG.modal.renderModalBody();
    });

    document.getElementById('modal-cas-switch').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cas]');
      if (btn) setCasTool(btn.getAttribute('data-cas'));
    });

    document.getElementById('modal-status-group').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-status]');
      const activeId = MG.modal.getActiveNodeId();
      if (!btn || !activeId) return;
      MG.state.progress[activeId] = btn.getAttribute('data-status');
      document.querySelectorAll('#modal-status-group .status-btn').forEach(b => b.classList.toggle('active', b === btn));
      updateProgressUI();
      store.savePersistedState();
    });

    document.getElementById('modal-focus-pin').addEventListener('click', function () {
      const activeId = MG.modal.getActiveNodeId();
      if (!activeId) return;
      const pinned = store.toggleNodeFocus(activeId);
      updateFocusUI();
      updateProgressUI();
      showToast(pinned ? 'Zum Klausur-Fokus hinzugefügt' : 'Aus Klausur-Fokus entfernt');
    });

    document.getElementById('btn-exam-mix').addEventListener('click', function () {
      if (MG.examTrainer) MG.examTrainer.openExamModal();
    });

    document.getElementById('exam-modal-close').addEventListener('click', function () {
      if (MG.examTrainer) MG.examTrainer.closeExamModal();
    });

    document.getElementById('exam-modal').addEventListener('click', function (e) {
      if (e.target.id === 'exam-modal' && MG.examTrainer) MG.examTrainer.closeExamModal();
    });

    document.getElementById('exam-timer-toggle').addEventListener('click', function () {
      if (MG.examTrainer) MG.examTrainer.toggleTimerPause();
    });

    /* ---------- Tastaturkuerzel ---------- */
    window.addEventListener('keydown', function (e) {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === 'Escape') {
        if (MG.handTracking && MG.handTracking.isOverlayOpen()) {
          MG.handTracking.closeStartOverlayClassic();
          return;
        }
        const handHelp = document.getElementById('hand-help-popover');
        const handHelpBtn = document.getElementById('btn-hand-help');
        if (handHelp && handHelp.classList.contains('open')) {
          handHelp.classList.remove('open');
          if (handHelpBtn) handHelpBtn.classList.remove('active');
        }
        MG.modal.closeNodeModal();
        if (MG.examTrainer) MG.examTrainer.closeExamModal();
        searchDropdown.classList.remove('open');
      } else if (!isEditing && !e.ctrlKey && !e.metaKey && !e.altKey && MG.handTracking) {
        const key = e.key.toLowerCase();
        if (key === 'h') {
          MG.handTracking.toggleHandMode();
        } else if (key === 's' && MG.handTracking.isActive()) {
          MG.handTracking.toggleSkeleton();
        } else if (key === 'i' && MG.handTracking.isActive()) {
          MG.handTracking.toggleCallouts();
        }
      }
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', function () {
      applyTheme(MG.state.theme === 'light' ? 'dark' : 'light', false);
    });

    window.MatheGraphAPI = {
      getNodes: function () { return MG.state.nodes; },
      getAbiTasks: function () { return MG.state.abiTasks; },
      setCasTool,
      setTheme: applyTheme,
      startHandMode: function () { return MG.handTracking ? MG.handTracking.startHandMode() : Promise.resolve(false); },
      stopHandMode: function () { if (MG.handTracking) MG.handTracking.stopHandMode(false); },
      getInputMode: function () { return MG.state.inputMode; }
    };
  }

  MG.app = {
    init,
    navigateToNode,
    handleNodeClick,
    updateProgressUI,
    updateFocusUI,
    updateBreadcrumbBar,
    setCasTool,
    setTheme: applyTheme
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
