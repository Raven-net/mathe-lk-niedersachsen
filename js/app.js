(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { escapeHtml, showToast } = MG.latex;
  const store = MG.store;

  function updateProgressUI() {
    const prog = store.getSubtreeProgress('root');
    const fill = document.getElementById('progress-fill');
    const txt = document.getElementById('progress-text');
    if (fill) fill.style.width = prog.pct + '%';
    if (txt) txt.textContent = prog.done + ' / ' + prog.total + ' (' + prog.pct + '%)';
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

  function setCasTool(tool) {
    MG.state.casTool = tool === 'geogebra' ? 'geogebra' : 'tiNspire';
    document.querySelectorAll('#modal-cas-switch .cas-switch-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-cas') === MG.state.casTool);
    });
    store.savePersistedState();
    if (MG.modal.getActiveNodeId()) MG.modal.renderModalBody();
    showToast('Rechner-Ansicht: ' + (MG.state.casTool === 'geogebra' ? 'GeoGebra CAS (vorbereitet)' : 'TI-Nspire CX CAS'));
  }

  function init() {
    store.loadPersistedState();
    store.rebuildIndices();
    MG.layout.computeLayout(MG.state.nodes);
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
          (n.cas && n.cas.tiNspire ? n.cas.tiNspire.command + ' ' + n.cas.tiNspire.sampleInput : ''),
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

    document.getElementById('toggle-sim').addEventListener('click', function (e) {
      MG.state.simOnlyFilter = !MG.state.simOnlyFilter;
      e.currentTarget.classList.toggle('active', MG.state.simOnlyFilter);
    });

    document.getElementById('toggle-tasks').addEventListener('click', function (e) {
      MG.state.tasksOnlyFilter = !MG.state.tasksOnlyFilter;
      e.currentTarget.classList.toggle('active', MG.state.tasksOnlyFilter);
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

    /* ---------- + Knoten Editor Modal ---------- */
    function populateEditorSelects() {
      const pSel = document.getElementById('ed-parent');
      const cSel = document.getElementById('ed-cross-target');
      pSel.innerHTML = '';
      cSel.innerHTML = '<option value="">— keine Querverbindung —</option>';
      for (const n of MG.state.nodes) {
        if (n.level <= 3) {
          const opt = document.createElement('option');
          opt.value = n.id;
          opt.textContent = ('  '.repeat(n.level)) + n.title;
          pSel.appendChild(opt);
        }
        if (n.id !== 'root') {
          const opt2 = document.createElement('option');
          opt2.value = n.id;
          opt2.textContent = n.title + ' (' + (MG.CAT_META[n.category]?.label || '') + ')';
          cSel.appendChild(opt2);
        }
      }
      if (store.getNode('ana-int')) pSel.value = 'ana-int';
    }

    document.getElementById('btn-add-node').addEventListener('click', function () {
      populateEditorSelects();
      document.getElementById('editor-modal').classList.add('open');
    });
    document.getElementById('editor-close').addEventListener('click', function () {
      document.getElementById('editor-modal').classList.remove('open');
    });
    document.getElementById('editor-modal').addEventListener('click', function (e) {
      if (e.target.id === 'editor-modal') e.target.classList.remove('open');
    });

    document.getElementById('editor-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const parentId = document.getElementById('ed-parent').value;
      const parent = store.getNode(parentId) || store.getNode('root');
      const title = document.getElementById('ed-title').value.trim();
      const summary = document.getElementById('ed-summary').value.trim();
      if (!title || !summary) return;

      const newId = 'custom-' + Date.now();
      const defTerm = document.getElementById('ed-def-term').value.trim();
      const defText = document.getElementById('ed-def-text').value.trim();
      const fTitle = document.getElementById('ed-formula-title').value.trim();
      const fTex = document.getElementById('ed-formula-tex').value.trim();
      const casCmd = document.getElementById('ed-cas-cmd').value.trim();
      const casEx = document.getElementById('ed-cas-example').value.trim();
      const exTitle = document.getElementById('ed-ex-title').value.trim();
      const exAfb = Number(document.getElementById('ed-ex-afb').value) || 2;
      const exTask = document.getElementById('ed-ex-task').value.trim();
      const exSol = document.getElementById('ed-ex-solution').value.trim();
      const crossTarget = document.getElementById('ed-cross-target').value;
      const crossLabel = document.getElementById('ed-cross-label').value.trim();

      const newNode = {
        id: newId,
        parent: parent.id,
        level: Math.min(4, (parent.level || 2) + 1),
        category: parent.category === 'root' ? 'analysis' : parent.category,
        title,
        subtitle: document.getElementById('ed-subtitle').value.trim() || 'Eigenes Thema',
        eaOnly: document.getElementById('ed-ea').checked,
        hilfsmittelfrei: document.getElementById('ed-hmf').checked,
        summary,
        competencies: ['Eigene Ergänzung im Unterricht'],
        definitions: defText ? [{ term: defTerm || 'Definition', text: defText }] : [],
        formulas: fTex ? [{ title: fTitle || 'Formel', tex: fTex, note: '' }] : [],
        cas: (casCmd || casEx) ? MG.makeCas('TI-Nspire CAS (Benutzer)', casCmd || 'CAS', '', casEx || casCmd, '✓') : undefined,
        examples: exTask ? [{ title: exTitle || 'Beispielaufgabe', afb: exAfb, task: exTask, steps: exSol ? [{ label: 'Lösung', tex: exSol }] : [] }] : []
      };

      MG.state.nodes.push(newNode);
      if (crossTarget && store.getNode(crossTarget)) {
        MG.state.crossLinks.push({ id: 'cl-' + Date.now(), from: newId, to: crossTarget, label: crossLabel || 'Querverbindung' });
      }

      store.rebuildIndices();
      MG.layout.computeLayout(MG.state.nodes);
      updateProgressUI();
      store.savePersistedState();
      document.getElementById('editor-form').reset();
      document.getElementById('editor-modal').classList.remove('open');
      navigateToNode(newId, true, true);
      showToast('Knoten „' + title + '“ hinzugefügt');
    });

    /* ---------- JSON Export / Import / Reset ---------- */
    document.getElementById('btn-json-modal').addEventListener('click', function () {
      document.getElementById('json-status-msg').textContent =
        MG.state.nodes.length + ' Knoten · ' + MG.state.crossLinks.length + ' Querverbindungen · ' + MG.state.abiTasks.length + ' Abi-Aufgaben';
      document.getElementById('json-modal').classList.add('open');
    });
    document.getElementById('json-close').addEventListener('click', function () {
      document.getElementById('json-modal').classList.remove('open');
    });
    document.getElementById('json-modal').addEventListener('click', function (e) {
      if (e.target.id === 'json-modal') e.target.classList.remove('open');
    });

    document.getElementById('json-export').addEventListener('click', function () {
      const data = {
        exportedAt: new Date().toISOString(),
        curriculum: 'Niedersachsen Mathematik eA (LK)',
        casTool: MG.state.casTool,
        nodes: MG.state.nodes,
        crossLinks: MG.state.crossLinks,
        abiTasks: MG.state.abiTasks,
        progress: MG.state.progress
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mathe-lk-niedersachsen-graph.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('JSON heruntergeladen');
    });

    function applyImportedJson(rawText) {
      try {
        const obj = JSON.parse(rawText);
        if (Array.isArray(obj.nodes) && obj.nodes.length > 0) {
          MG.state.nodes = obj.nodes.map(n => { delete n.afb; return n; });
        }
        if (Array.isArray(obj.crossLinks)) MG.state.crossLinks = obj.crossLinks;
        if (Array.isArray(obj.abiTasks)) MG.state.abiTasks = obj.abiTasks;
        if (obj.progress && typeof obj.progress === 'object') MG.state.progress = obj.progress;
        store.rebuildIndices();
        MG.layout.computeLayout(MG.state.nodes);
        updateProgressUI();
        localStorage.setItem(MG.STORAGE_KEY, JSON.stringify({
          replaceAll: true,
          nodes: MG.state.nodes,
          customCrossLinks: [],
          customAbiTasks: [],
          progress: MG.state.progress,
          casTool: MG.state.casTool
        }));
        document.getElementById('json-modal').classList.remove('open');
        MG.canvas.fitGraph(true);
        showToast('Graph aus JSON geladen!');
      } catch (err) {
        document.getElementById('json-status-msg').textContent = 'Fehler: Ungültiges JSON (' + err.message + ')';
      }
    }

    document.getElementById('json-import-file').addEventListener('change', function (e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function () { applyImportedJson(String(r.result)); };
      r.readAsText(f);
    });

    document.getElementById('json-import-apply').addEventListener('click', function () {
      const txt = document.getElementById('json-import-text').value.trim();
      if (txt) applyImportedJson(txt);
    });

    document.getElementById('json-reset').addEventListener('click', function () {
      store.resetToDefaults();
      MG.layout.computeLayout(MG.state.nodes);
      updateProgressUI();
      document.getElementById('json-modal').classList.remove('open');
      MG.canvas.fitGraph(true);
      showToast('Auf Niedersachsen-Standard zurückgesetzt');
    });

    /* ---------- Tastaturkuerzel ---------- */
    window.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === 'Escape') {
        MG.modal.closeNodeModal();
        document.getElementById('editor-modal').classList.remove('open');
        document.getElementById('json-modal').classList.remove('open');
        searchDropdown.classList.remove('open');
      }
    });

    window.MatheGraphAPI = {
      getNodes: function () { return MG.state.nodes; },
      getAbiTasks: function () { return MG.state.abiTasks; },
      registerAbiTasks: function (list) {
        if (!Array.isArray(list)) return;
        const ids = new Set(MG.state.abiTasks.map(x => x.id));
        for (const item of list) {
          if (item && item.nodeId && !ids.has(item.id)) {
            MG.state.abiTasks.push(Object.assign({ id: 'abi-' + Math.random().toString(36).slice(2) }, item));
          }
        }
        store.savePersistedState();
      },
      setCasTool
    };
  }

  MG.app = {
    init,
    navigateToNode,
    handleNodeClick,
    updateProgressUI,
    updateBreadcrumbBar,
    setCasTool
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
