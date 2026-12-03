(function () {
  'use strict';

  const MG = window.MatheGraph;

  function computeLayout(nodesList) {
    const list = nodesList || MG.state.nodes;
    const byId = new Map(list.map(n => [n.id, n]));
    const kidsMap = new Map(list.map(n => [n.id, []]));
    for (const n of list) {
      if (n.parent && kidsMap.has(n.parent)) kidsMap.get(n.parent).push(n);
    }

    const radii = { 0: 40, 1: 27, 2: 18, 3: 11.5, 4: 9.5 };
    const ringDist = { 0: 0, 1: 280, 2: 615, 3: 945, 4: 1270 };

    const root = byId.get('root') || list[0];
    if (!root) return;

    root.ix = 0;
    root.iy = 0;
    root.x = 0;
    root.y = 0;
    root.angle = 0;
    root.radius = radii[0];

    const catBaseAngles = {
      analysis: -Math.PI / 2,
      geometrie: Math.PI / 6,
      stochastik: (5 * Math.PI) / 6
    };

    const l1Nodes = kidsMap.get(root.id) || [];
    l1Nodes.forEach(function (n, idx) {
      const fallbackAngle = -Math.PI / 2 + (idx * 2 * Math.PI) / Math.max(1, l1Nodes.length);
      const angle = catBaseAngles[n.id] !== undefined ? catBaseAngles[n.id] : fallbackAngle;
      n.angle = angle;
      n.ix = Math.cos(angle) * ringDist[1];
      n.iy = Math.sin(angle) * ringDist[1];
      n.radius = radii[1];
    });

    for (const l1 of l1Nodes) {
      const l2Nodes = kidsMap.get(l1.id) || [];
      const sectorSpan = (2 * Math.PI) / Math.max(1, l1Nodes.length) - 0.34;
      l2Nodes.forEach(function (n, idx) {
        const frac = l2Nodes.length === 1 ? 0 : idx / (l2Nodes.length - 1) - 0.5;
        const angle = l1.angle + frac * sectorSpan;
        n.angle = angle;
        n.ix = Math.cos(angle) * ringDist[2];
        n.iy = Math.sin(angle) * ringDist[2];
        n.radius = radii[2];
      });

      l2Nodes.forEach(function (l2) {
        const l3Nodes = kidsMap.get(l2.id) || [];
        const subSpan = Math.min(0.46, 0.145 * Math.max(1, l3Nodes.length - 1));
        l3Nodes.forEach(function (n, j) {
          const frac = l3Nodes.length === 1 ? 0 : j / (l3Nodes.length - 1) - 0.5;
          const angle = l2.angle + frac * subSpan;
          const r = j % 2 === 0 ? ringDist[3] : ringDist[3] + 150;
          n.angle = angle;
          n.ix = Math.cos(angle) * r;
          n.iy = Math.sin(angle) * r;
          n.radius = radii[3];
        });

        l3Nodes.forEach(function (l3) {
          const l4Nodes = kidsMap.get(l3.id) || [];
          l4Nodes.forEach(function (n, m) {
            const frac = l4Nodes.length === 1 ? 0 : m / (l4Nodes.length - 1) - 0.5;
            const angle = l3.angle + frac * 0.16;
            n.angle = angle;
            n.ix = Math.cos(angle) * (ringDist[4] + (m % 2) * 90);
            n.iy = Math.sin(angle) * (ringDist[4] + (m % 2) * 90);
            n.radius = radii[4];
          });
        });
      });
    }

    for (const n of list) {
      if (typeof n.ix !== 'number' || Number.isNaN(n.ix)) {
        const p = byId.get(n.parent) || root;
        const a = (p.angle || 0) + 0.12;
        const r = ringDist[Math.min(4, n.level || 3)] || 950;
        n.angle = a;
        n.ix = Math.cos(a) * r;
        n.iy = Math.sin(a) * r;
        n.radius = radii[Math.min(4, n.level || 3)] || 11;
      }
      n.x = n.ix;
      n.y = n.iy;
    }

    const minDist = 124;
    for (let iter = 0; iter < 45; iter++) {
      for (let i = 0; i < list.length; i++) {
        const a = list[i];
        if (a.id === 'root') continue;
        for (let j = i + 1; j < list.length; j++) {
          const b = list[j];
          if (b.id === 'root') continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.01;
          const req = minDist + (a.radius + b.radius) * 0.7;
          if (d < req) {
            const push = ((req - d) / d) * 0.34;
            a.x -= dx * push;
            a.y -= dy * push;
            b.x += dx * push;
            b.y += dy * push;
          }
        }
        a.x += (a.ix - a.x) * 0.14;
        a.y += (a.iy - a.y) * 0.14;
      }
    }

    for (const n of list) {
      const pinned = MG.state.pinnedPositions[n.id];
      if (pinned && typeof pinned.x === 'number' && typeof pinned.y === 'number') {
        n.x = pinned.x;
        n.y = pinned.y;
      }
    }
  }

  MG.layout = { computeLayout };
})();
