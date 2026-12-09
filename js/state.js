(function () {
  'use strict';

  const MG = window.MatheGraph;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  const DEFAULT_NODES = deepClone(MG.data.nodes);
  const DEFAULT_CROSS_LINKS = deepClone(MG.data.crossLinks);
  const DEFAULT_ABI_TASKS = deepClone(MG.data.abiTasks);

  const state = {
    nodes: deepClone(DEFAULT_NODES),
    crossLinks: deepClone(DEFAULT_CROSS_LINKS),
    abiTasks: deepClone(DEFAULT_ABI_TASKS),
    progress: {},
    solvedTasks: {},
    focusIds: new Set(),
    notes: {},
    collapsed: new Set(),
    casTool: 'tiNspire',
    theme: 'dark',
    catFilter: 'all',
    eaOnlyFilter: false,
    focusOnlyFilter: false,
    statusFilters: new Set(),
    taskAfbFilter: 'all', // nur im Aufgaben-Tab: 'all' | '1' | '2' | '3'
    abiPartFilter: 'all', // 'all' | 'Teil A' | 'Teil B'
    crossLinkMode: 'focus',
    showDetailLabels: true,
    discoverMode: false,
    selectedId: null,
    hoveredId: null,
    activeTab: 'defs',
    pinnedPositions: {},
    inputMode: 'classic',
    preferredInputMode: null,
    handVideoMode: 'pip'
  };

  let nodeById = new Map();
  let childrenMap = new Map();

  function rebuildIndices() {
    nodeById = new Map();
    childrenMap = new Map();
    for (const n of state.nodes) {
      nodeById.set(n.id, n);
      childrenMap.set(n.id, []);
    }
    for (const n of state.nodes) {
      if (n.parent && childrenMap.has(n.parent)) {
        childrenMap.get(n.parent).push(n);
      }
    }
  }

  function getNode(id) {
    return nodeById.get(id) || null;
  }

  function getChildren(id) {
    return childrenMap.get(id) || [];
  }

  function isNodeVisible(node) {
    let curr = node;
    while (curr && curr.parent) {
      if (state.collapsed.has(curr.parent)) return false;
      curr = nodeById.get(curr.parent);
    }
    return true;
  }

  function countDescendants(nodeId) {
    const kids = getChildren(nodeId);
    let total = kids.length;
    for (const k of kids) total += countDescendants(k.id);
    return total;
  }

  function getAncestors(nodeId) {
    const chain = [];
    let curr = nodeById.get(nodeId);
    const guard = new Set();
    while (curr && !guard.has(curr.id)) {
      guard.add(curr.id);
      chain.unshift(curr);
      curr = curr.parent ? nodeById.get(curr.parent) : null;
    }
    return chain;
  }

  function expandAncestors(nodeId) {
    const chain = getAncestors(nodeId);
    for (let i = 0; i < chain.length - 1; i++) {
      state.collapsed.delete(chain[i].id);
    }
  }

  function getAbiTasksForNode(nodeId) {
    return state.abiTasks.filter(function (t) {
      if (t.nodeId === nodeId) return true;
      if (Array.isArray(t.nodeIds) && t.nodeIds.includes(nodeId)) return true;
      return false;
    });
  }

  function getSubtreeTopics(rootId) {
    const out = [];
    const stack = [...getChildren(rootId)];
    const seen = new Set();
    while (stack.length) {
      const cur = stack.shift();
      if (!cur || seen.has(cur.id)) continue;
      seen.add(cur.id);
      if (cur.level >= 3) out.push(cur);
      const kids = getChildren(cur.id);
      for (const k of kids) stack.push(k);
    }
    return out;
  }

  function getSubtreeProgress(rootId) {
    const topics = rootId === 'root'
      ? state.nodes.filter(n => n.level >= 3)
      : getSubtreeTopics(rootId);
    const total = topics.length;
    const done = topics.filter(t => state.progress[t.id] === 'sicher').length;
    const working = topics.filter(t => state.progress[t.id] === 'arbeit').length;
    return { total, done, working, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function hasTasksOrAbi(node) {
    if (!node) return false;
    if (Array.isArray(node.examples) && node.examples.length > 0) return true;
    return getAbiTasksForNode(node.id).length > 0;
  }

  function matchesFilters(node) {
    if (!node || node.id === 'root') return true;
    if (state.catFilter !== 'all' && node.category !== state.catFilter) return false;
    if (state.eaOnlyFilter && !node.eaOnly && node.level >= 2) return false;
    const focusActive = state.focusOnlyFilter && state.focusIds.size > 0;
    const statusActive = state.statusFilters.size > 0;
    if (node.level >= 3) {
      if (focusActive && !state.focusIds.has(node.id)) return false;
      if (statusActive && !state.statusFilters.has(state.progress[node.id] || 'offen')) return false;
      return true;
    }
    if (focusActive || statusActive) {
      const hasMatch = getSubtreeTopics(node.id).some(function (t) {
        if (state.catFilter !== 'all' && t.category !== state.catFilter) return false;
        if (state.eaOnlyFilter && !t.eaOnly) return false;
        if (focusActive && !state.focusIds.has(t.id)) return false;
        if (statusActive && !state.statusFilters.has(state.progress[t.id] || 'offen')) return false;
        return true;
      });
      if (!hasMatch) return false;
    }
    return true;
  }

  /* ---------- Aufgaben-Fortschritt (einzeln abhaken) ---------- */
  function getTaskKeyForAbi(task) {
    return 'abi:' + String((task && (task.id || task.title)) || '');
  }

  function getTaskKeyForExample(nodeId, idx) {
    return 'ex:' + String(nodeId || '') + ':' + String(idx || 0);
  }

  function isTaskSolved(key) {
    return Boolean(key && state.solvedTasks && state.solvedTasks[key]);
  }

  function toggleTaskSolved(key) {
    if (!key) return false;
    const next = !state.solvedTasks[key];
    if (next) state.solvedTasks[key] = true;
    else delete state.solvedTasks[key];
    savePersistedState();
    return next;
  }

  function getTopicTaskStats(nodeId) {
    const node = getNode(nodeId);
    if (!node) return { solved: 0, total: 0 };
    const abiList = getAbiTasksForNode(nodeId);
    const exList = Array.isArray(node.examples) ? node.examples : [];
    let solved = 0;
    for (const t of abiList) {
      if (isTaskSolved(getTaskKeyForAbi(t))) solved++;
    }
    for (let i = 0; i < exList.length; i++) {
      if (isTaskSolved(getTaskKeyForExample(nodeId, i))) solved++;
    }
    return { solved, total: abiList.length + exList.length };
  }

  /* ---------- Themen-Reihenfolge fuer Modal Vor-/Zurueck ---------- */
  function getOrderedTopics() {
    const ordered = [];
    const pillars = getChildren('root');
    for (const p of pillars) {
      const chapters = getChildren(p.id);
      for (const ch of chapters) {
        const topics = getChildren(ch.id);
        for (const t of topics) {
          if (t.level >= 3) ordered.push(t);
        }
      }
    }
    return ordered;
  }

  function getSiblingTopicNav(nodeId) {
    const ordered = getOrderedTopics();
    const idx = ordered.findIndex(n => n.id === nodeId);
    const node = getNode(nodeId);
    const parent = node && node.parent ? getNode(node.parent) : null;
    const chapterTopics = parent ? getChildren(parent.id).filter(n => n.level >= 3) : [];
    const chapterIdx = chapterTopics.findIndex(n => n.id === nodeId);
    return {
      prev: idx > 0 ? ordered[idx - 1] : null,
      next: (idx >= 0 && idx < ordered.length - 1) ? ordered[idx + 1] : null,
      index: idx >= 0 ? idx + 1 : 0,
      total: ordered.length,
      chapterTitle: parent ? parent.title : '',
      chapterIndex: chapterIdx >= 0 ? chapterIdx + 1 : 0,
      chapterTotal: chapterTopics.length
    };
  }

  /* ---------- Klausur-Fokus & Teilbare Fokus-Links ---------- */
  function expandToTopicIds(ids) {
    const out = [];
    const seen = new Set();
    for (const rawId of (ids || [])) {
      const id = String(rawId || '').trim();
      const n = getNode(id);
      if (!n) continue;
      if (n.level >= 3) {
        if (!seen.has(n.id)) {
          seen.add(n.id);
          out.push(n.id);
        }
      } else {
        for (const t of getSubtreeTopics(n.id)) {
          if (!seen.has(t.id)) {
            seen.add(t.id);
            out.push(t.id);
          }
        }
      }
    }
    return out;
  }

  function isNodeFocused(nodeId) {
    const n = getNode(nodeId);
    if (!n) return false;
    if (n.level >= 3) return state.focusIds.has(n.id);
    const desc = getSubtreeTopics(n.id);
    return desc.length > 0 && desc.every(t => state.focusIds.has(t.id));
  }

  function toggleNodeFocus(nodeId) {
    const n = getNode(nodeId);
    if (!n) return false;
    if (n.level >= 3) {
      if (state.focusIds.has(n.id)) state.focusIds.delete(n.id);
      else state.focusIds.add(n.id);
    } else {
      const desc = getSubtreeTopics(n.id);
      const allIn = desc.length > 0 && desc.every(t => state.focusIds.has(t.id));
      for (const t of desc) {
        if (allIn) state.focusIds.delete(t.id);
        else state.focusIds.add(t.id);
      }
    }
    if (state.focusIds.size === 0) state.focusOnlyFilter = false;
    savePersistedState();
    return isNodeFocused(nodeId);
  }

  function setFocusFromIds(ids) {
    state.focusIds = new Set(expandToTopicIds(ids));
    if (state.focusIds.size === 0) state.focusOnlyFilter = false;
    savePersistedState();
    return state.focusIds.size;
  }

  function getCompactFocusIds() {
    if (!state.focusIds.size) return [];
    const compact = [];
    for (const p of getChildren('root')) {
      const pTopics = getSubtreeTopics(p.id);
      if (pTopics.length && pTopics.every(t => state.focusIds.has(t.id))) {
        compact.push(p.id);
        continue;
      }
      for (const ch of getChildren(p.id)) {
        const chTopics = getSubtreeTopics(ch.id);
        if (chTopics.length && chTopics.every(t => state.focusIds.has(t.id))) {
          compact.push(ch.id);
        } else {
          for (const t of chTopics) {
            if (state.focusIds.has(t.id)) compact.push(t.id);
          }
        }
      }
    }
    return compact;
  }

  function getFocusShareUrl() {
    const compact = getCompactFocusIds();
    const q = compact.length ? ('?fokus=' + encodeURIComponent(compact.join(','))) : '';
    try {
      if (typeof window !== 'undefined' && window.location && window.location.href) {
        const base = window.location.href.split('?')[0].split('#')[0];
        return base + q;
      }
    } catch (err) {
      /* ignore */
    }
    return q || '?fokus=';
  }

  function getActiveProgress() {
    if (state.focusOnlyFilter && state.focusIds.size > 0) {
      const topics = state.nodes.filter(n => n.level >= 3 && state.focusIds.has(n.id));
      const total = topics.length;
      const done = topics.filter(t => state.progress[t.id] === 'sicher').length;
      const working = topics.filter(t => state.progress[t.id] === 'arbeit').length;
      return { total, done, working, pct: total ? Math.round((done / total) * 100) : 0, isFocus: true };
    }
    const base = getSubtreeProgress('root');
    base.isFocus = false;
    return base;
  }

  /* ---------- Eigene Notizen & Offene Unterrichtsfragen ---------- */
  function getNodeNote(nodeId) {
    const entry = state.notes && state.notes[nodeId];
    return entry ? { text: entry.text || '', hasQuestion: Boolean(entry.hasQuestion) } : { text: '', hasQuestion: false };
  }

  function setNodeNote(nodeId, text, hasQuestion) {
    if (!nodeId) return;
    const cleanText = String(text || '');
    const flag = Boolean(hasQuestion);
    if (!cleanText.trim() && !flag) {
      delete state.notes[nodeId];
    } else {
      state.notes[nodeId] = { text: cleanText, hasQuestion: flag };
    }
    savePersistedState();
  }

  function getNodesWithQuestions() {
    return state.nodes.filter(n => n.level >= 3 && state.notes[n.id] && state.notes[n.id].hasQuestion);
  }

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(MG.STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.progress && typeof parsed.progress === 'object') {
        state.progress = parsed.progress;
      }
      if (parsed.solvedTasks && typeof parsed.solvedTasks === 'object') {
        state.solvedTasks = parsed.solvedTasks;
      }
      if (Array.isArray(parsed.focusIds)) {
        state.focusIds = new Set(parsed.focusIds.map(String));
      }
      if (parsed.notes && typeof parsed.notes === 'object') {
        state.notes = parsed.notes;
      }
      if (parsed.casTool === 'tiNspire' || parsed.casTool === 'geogebra') {
        state.casTool = parsed.casTool;
      }
      if (parsed.theme === 'light' || parsed.theme === 'dark') {
        state.theme = parsed.theme;
      }
      if (parsed.pinnedPositions && typeof parsed.pinnedPositions === 'object') {
        state.pinnedPositions = parsed.pinnedPositions;
      }
      if (parsed.preferredInputMode === 'classic') {
        state.preferredInputMode = 'classic';
      }
      if (parsed.handVideoMode === 'pip' || parsed.handVideoMode === 'ar' || parsed.handVideoMode === 'off') {
        state.handVideoMode = parsed.handVideoMode;
      }
    } catch (err) {
      /* ignore malformed localStorage */
    }
  }

  function savePersistedState() {
    try {
      const payload = {
        version: 5,
        casTool: state.casTool,
        theme: state.theme,
        progress: state.progress,
        solvedTasks: state.solvedTasks,
        focusIds: Array.from(state.focusIds),
        notes: state.notes,
        pinnedPositions: state.pinnedPositions,
        preferredInputMode: state.preferredInputMode,
        handVideoMode: state.handVideoMode
      };
      localStorage.setItem(MG.STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      /* ignore storage quota */
    }
  }

  function resetToDefaults() {
    localStorage.removeItem(MG.STORAGE_KEY);
    state.nodes = deepClone(DEFAULT_NODES);
    state.crossLinks = deepClone(DEFAULT_CROSS_LINKS);
    state.abiTasks = deepClone(DEFAULT_ABI_TASKS);
    state.progress = {};
    state.solvedTasks = {};
    state.focusIds = new Set();
    state.focusOnlyFilter = false;
    state.notes = {};
    state.pinnedPositions = {};
    state.preferredInputMode = null;
    state.handVideoMode = 'pip';
    rebuildIndices();
  }

  MG.state = state;
  MG.defaults = { DEFAULT_NODES, DEFAULT_CROSS_LINKS, DEFAULT_ABI_TASKS };
  MG.store = {
    deepClone,
    rebuildIndices,
    getNode,
    getChildren,
    isNodeVisible,
    countDescendants,
    getAncestors,
    expandAncestors,
    getAbiTasksForNode,
    getSubtreeTopics,
    getSubtreeProgress,
    getActiveProgress,
    hasTasksOrAbi,
    matchesFilters,
    getTaskKeyForAbi,
    getTaskKeyForExample,
    isTaskSolved,
    toggleTaskSolved,
    getTopicTaskStats,
    getOrderedTopics,
    getSiblingTopicNav,
    expandToTopicIds,
    isNodeFocused,
    toggleNodeFocus,
    setFocusFromIds,
    getCompactFocusIds,
    getFocusShareUrl,
    getNodeNote,
    setNodeNote,
    getNodesWithQuestions,
    loadPersistedState,
    savePersistedState,
    resetToDefaults
  };
})();
