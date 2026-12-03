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
    collapsed: new Set(),
    casTool: 'tiNspire',
    theme: 'dark',
    catFilter: 'all',
    eaOnlyFilter: false,
    statusFilters: new Set(),
    taskAfbFilter: 'all', // nur im Aufgaben-Tab: 'all' | '1' | '2' | '3'
    abiPartFilter: 'all', // 'all' | 'Teil A' | 'Teil B'
    crossLinkMode: 'focus',
    showDetailLabels: true,
    discoverMode: false,
    selectedId: null,
    hoveredId: null,
    activeTab: 'defs',
    pinnedPositions: {}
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
    if (node.id === 'root') return true;
    if (state.catFilter !== 'all' && node.category !== state.catFilter) return false;
    if (state.eaOnlyFilter && !node.eaOnly && node.level >= 2) return false;
    if (state.statusFilters.size > 0) {
      if (node.level >= 3) {
        return state.statusFilters.has(state.progress[node.id] || 'offen');
      }
      const hasMatch = getSubtreeTopics(node.id).some(function (t) {
        if (state.catFilter !== 'all' && t.category !== state.catFilter) return false;
        if (state.eaOnlyFilter && !t.eaOnly) return false;
        return state.statusFilters.has(state.progress[t.id] || 'offen');
      });
      if (!hasMatch) return false;
    }
    return true;
  }

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(MG.STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.progress && typeof parsed.progress === 'object') {
        state.progress = parsed.progress;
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
    } catch (err) {
      /* ignore malformed localStorage */
    }
  }

  function savePersistedState() {
    try {
      const payload = {
        version: 4,
        casTool: state.casTool,
        theme: state.theme,
        progress: state.progress,
        pinnedPositions: state.pinnedPositions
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
    state.pinnedPositions = {};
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
    hasTasksOrAbi,
    matchesFilters,
    loadPersistedState,
    savePersistedState,
    resetToDefaults
  };
})();
