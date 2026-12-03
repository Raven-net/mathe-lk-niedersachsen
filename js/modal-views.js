(function () {
  'use strict';

  const MG = window.MatheGraph;
  const { escapeHtml, renderLatex, renderTextWithInlineMath, showToast, copyText } = MG.latex;
  const store = MG.store;

  let activeSimInstance = null;
  let activeModalNodeId = null;

  function destroyActiveSim() {
    if (activeSimInstance && typeof activeSimInstance.destroy === 'function') {
      activeSimInstance.destroy();
    }
    activeSimInstance = null;
  }

  function renderCalculatorWindow(casObj, mode) {
    if (!casObj) return null;
    const isGgb = mode === 'geogebra';
    const data = isGgb ? (casObj.geogebra || casObj.tiNspire) : (casObj.tiNspire || casObj.geogebra);
    if (!data) return null;

    const card = document.createElement('div');
    card.className = 'cas-card' + (isGgb ? ' geogebra' : '');

    const head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;';
    const titleSpan = document.createElement('span');
    titleSpan.style.cssText = 'font-size:12px;font-weight:700;color:' + (isGgb ? '#ddd6fe' : '#bae6fd') + ';';
    titleSpan.textContent = data.label || data.title || (isGgb ? 'GeoGebra CAS (vorbereitet)' : 'TI-Nspire CX II-T CAS · Eingabefenster');

    const metaBadge = document.createElement('span');
    metaBadge.style.cssText = 'font-family:var(--font-mono);font-size:10.5px;padding:2px 8px;border-radius:6px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.12);color:#94a3b8;';
    metaBadge.textContent = data.menu || 'Lösungsattribut: ' + (casObj.attribute || 'casTool');
    head.appendChild(titleSpan);
    head.appendChild(metaBadge);
    card.appendChild(head);

    const screen = document.createElement('div');
    screen.className = 'cas-screen';

    const winBar = document.createElement('div');
    winBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#64748b;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:4px;margin-bottom:2px;';
    winBar.innerHTML = '<span>' + (isGgb ? 'GeoGebra CAS · Zeile 1' : '1.1 · Calculator · RAD · CAS') + '</span><span>' + escapeHtml(data.command || 'CAS-Eingabe') + '</span>';
    screen.appendChild(winBar);

    if (Array.isArray(data.lines) && data.lines.length) {
      for (const row of data.lines) {
        const r = document.createElement('div');
        r.className = 'cas-row';
        const inSpan = document.createElement('span');
        inSpan.className = 'cas-in';
        inSpan.textContent = '▸ ' + row.expr;
        const outSpan = document.createElement('span');
        outSpan.className = 'cas-out';
        outSpan.textContent = row.res;
        r.appendChild(inSpan);
        r.appendChild(outSpan);
        screen.appendChild(r);
      }
    } else {
      const r = document.createElement('div');
      r.className = 'cas-row';
      const inSpan = document.createElement('span');
      inSpan.className = 'cas-in';
      inSpan.textContent = '▸ ' + (data.sampleInput || data.command || '');
      const outSpan = document.createElement('span');
      outSpan.className = 'cas-out';
      outSpan.textContent = data.sampleOutput || '';
      r.appendChild(inSpan);
      r.appendChild(outSpan);
      screen.appendChild(r);
    }

    card.appendChild(screen);

    const foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap;';
    const noteEl = document.createElement('span');
    noteEl.className = 'cas-meta';
    noteEl.style.marginTop = '0';
    noteEl.textContent = data.hint || data.note || (data.syntax ? 'Syntax: ' + data.syntax : '');
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-tex-btn';
    copyBtn.textContent = 'Befehl kopieren';
    copyBtn.addEventListener('click', function () {
      const toCopy = Array.isArray(data.lines) ? data.lines.map(l => l.expr).join('\n') : (data.sampleInput || data.command || '');
      copyText(toCopy, isGgb ? 'GeoGebra-Befehl' : 'TI-Nspire-Eingabe');
    });
    foot.appendChild(noteEl);
    foot.appendChild(copyBtn);
    card.appendChild(foot);
    return card;
  }

  function appendFormulaCards(body, formulas, titleText) {
    if (!formulas || !formulas.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>' + escapeHtml(titleText || 'Zentrale Merkformeln (LaTeX)') + '</span></div>';
    const grid = document.createElement('div');
    grid.className = 'grid-cards formulas-grid';

    for (const f of formulas) {
      const card = document.createElement('div');
      const isWide = (f.tex && (f.tex.length > 52 || f.tex.includes('\\begin{')));
      card.className = 'formula-card' + (isWide ? ' wide' : '');

      const head = document.createElement('div');
      head.className = 'formula-header';
      const ft = document.createElement('span');
      ft.className = 'formula-title';
      ft.textContent = f.title;
      const cp = document.createElement('button');
      cp.type = 'button';
      cp.className = 'copy-tex-btn';
      cp.textContent = 'LaTeX kopieren';
      cp.addEventListener('click', function () { copyText(f.tex, 'LaTeX-Formel'); });
      head.appendChild(ft);
      head.appendChild(cp);

      const block = document.createElement('div');
      block.className = 'latex-block';
      renderLatex(block, f.tex, true);

      card.appendChild(head);
      card.appendChild(block);
      if (f.note) {
        const note = document.createElement('div');
        note.className = 'formula-note';
        renderTextWithInlineMath(note, f.note);
        card.appendChild(note);
      }
      grid.appendChild(card);
    }
    sec.appendChild(grid);
    body.appendChild(sec);
  }

  function appendDefinitions(body, definitions, heading) {
    if (!definitions || !definitions.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>' + escapeHtml(heading || 'Definitionen & Zentrale Sätze') + '</span></div>';
    const grid = document.createElement('div');
    grid.className = 'grid-cards';
    for (const d of definitions) {
      const card = document.createElement('div');
      card.className = 'def-card';
      const term = document.createElement('div');
      term.className = 'def-term';
      term.textContent = d.term;
      const txt = document.createElement('div');
      txt.className = 'def-text';
      renderTextWithInlineMath(txt, d.text);
      card.appendChild(term);
      card.appendChild(txt);
      grid.appendChild(card);
    }
    sec.appendChild(grid);
    body.appendChild(sec);
  }

  function appendCrossLinksSection(body, nodeId) {
    const links = MG.state.crossLinks.filter(cl => cl.from === nodeId || cl.to === nodeId);
    if (!links.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>Querverbindungen in andere Themen</span></div>';
    const row = document.createElement('div');
    row.className = 'link-chip-row';

    for (const cl of links) {
      const targetId = cl.from === nodeId ? cl.to : cl.from;
      const target = store.getNode(targetId);
      if (!target) continue;
      const cMeta = MG.CAT_META[target.category] || MG.CAT_META.analysis;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jump-chip';
      btn.style.borderColor = 'rgba(251, 113, 133, 0.4)';
      btn.innerHTML = '<span style="color:#fb7185;">↔</span><span class="dot" style="background:' + cMeta.color + '"></span><div><div>' + escapeHtml(target.title) + '</div><div class="jump-chip-reason">' + escapeHtml(cl.label) + '</div></div>';
      btn.addEventListener('click', function () {
        MG.app.navigateToNode(target.id, true, true);
      });
      row.appendChild(btn);
    }
    sec.appendChild(row);
    body.appendChild(sec);
  }

  /* =========================================================================
     MASKE 1: LEVEL 0 (ROOT — CURRICULUM DASHBOARD)
     ========================================================================= */
  function renderRootDashboard(node, body) {
    const pillars = store.getChildren(node.id);
    const overall = store.getSubtreeProgress('root');

    const secTop = document.createElement('section');
    secTop.innerHTML =
      '<div class="section-heading"><span>Die drei Sachgebiete im Überblick · Gesamtfortschritt: ' + overall.done + ' / ' + overall.total + ' Themen (' + overall.pct + '%)</span></div>';

    const grid = document.createElement('div');
    grid.className = 'dashboard-pillars';

    for (const p of pillars) {
      const cMeta = MG.CAT_META[p.category] || MG.CAT_META.analysis;
      const prog = store.getSubtreeProgress(p.id);
      const chapters = store.getChildren(p.id);
      const card = document.createElement('div');
      card.className = 'pillar-card';
      card.style.borderColor = cMeta.glow;

      card.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<div style="display:flex;align-items:center;gap:8px;"><span class="dot" style="background:' + cMeta.color + ';width:10px;height:10px;"></span><strong style="font-size:15px;color:#f8fafc;">' + escapeHtml(p.title) + '</strong></div>' +
          '<span class="mini-tag">' + chapters.length + ' Kapitel</span>' +
        '</div>' +
        '<div style="font-size:12.5px;color:var(--text-muted);line-height:1.45;">' + escapeHtml(p.subtitle || '') + '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;">' +
          '<div class="progress-bar-track" style="flex:1;"><div class="progress-bar-fill" style="width:' + prog.pct + '%;background:' + cMeta.color + ';"></div></div>' +
          '<span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">' + prog.done + '/' + prog.total + '</span>' +
        '</div>';

      card.addEventListener('click', function () {
        MG.app.navigateToNode(p.id, true, true);
      });
      grid.appendChild(card);
    }

    secTop.appendChild(grid);
    body.appendChild(secTop);

    appendDefinitions(body, node.definitions, 'Niedersachsen Abiturstruktur (eA) & Anforderungsbereiche');
    appendFormulaCards(body, node.formulas, 'Leitideen & Querverbindungen');
  }

  /* =========================================================================
     MASKE 2: LEVEL 1 (SACHGEBIET — KAPITEL-LANDKARTE)
     ========================================================================= */
  function renderPillarOverview(node, body) {
    const cMeta = MG.CAT_META[node.category] || MG.CAT_META.analysis;
    const chapters = store.getChildren(node.id);

    const sec = document.createElement('section');
    sec.innerHTML =
      '<div class="section-heading"><span>Unterkapitel in ' + escapeHtml(node.title) + '</span><span>Klicke ein Kapitel oder direkt ein Einzelthema</span></div>';

    const grid = document.createElement('div');
    grid.className = 'chapter-overview-grid';

    for (const ch of chapters) {
      const topics = store.getChildren(ch.id);
      const prog = store.getSubtreeProgress(ch.id);
      const card = document.createElement('div');
      card.className = 'chapter-card';

      const head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;';
      head.innerHTML =
        '<div style="font-size:15px;font-weight:700;color:' + cMeta.color + ';">' + escapeHtml(ch.title) + '</div>' +
        '<span class="mini-tag">' + prog.done + '/' + prog.total + ' verstanden</span>';
      head.addEventListener('click', function () {
        MG.app.navigateToNode(ch.id, true, true);
      });

      const sub = document.createElement('div');
      sub.style.cssText = 'font-size:12px;color:var(--text-muted);line-height:1.45;';
      sub.textContent = ch.subtitle || ch.summary || '';

      const chips = document.createElement('div');
      chips.className = 'link-chip-row';
      chips.style.marginTop = '4px';
      for (const t of topics) {
        const hasSim = Boolean(t.simulationId && MG.simulations[t.simulationId]);
        const hasT = store.hasTasksOrAbi(t);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'jump-chip';
        chip.style.padding = '5px 9px';
        chip.style.fontSize = '11.5px';
        chip.innerHTML =
          '<span>' + escapeHtml(t.title) + '</span>' +
          (hasSim ? '<span title="Simulation" style="color:#34d399;font-size:10px;">●</span>' : '') +
          (hasT ? '<span title="Übungs-/Abituraufgaben" style="color:#38bdf8;font-size:10px;">◆</span>' : '');
        chip.addEventListener('click', function () {
          MG.app.navigateToNode(t.id, true, true);
        });
        chips.appendChild(chip);
      }

      card.appendChild(head);
      card.appendChild(sub);
      card.appendChild(chips);
      grid.appendChild(card);
    }

    sec.appendChild(grid);
    body.appendChild(sec);

    appendDefinitions(body, node.definitions, 'Fachliche Leitidee');
    appendFormulaCards(body, node.formulas, 'Kernzusammenhang');
  }

  /* =========================================================================
     MASKE 3: LEVEL 2 (UNTERKAPITEL — THEMEN-KATALOG, KEIN CAS-FENSTER)
     ========================================================================= */
  function renderChapterOverview(node, body) {
    const topics = store.getChildren(node.id);
    const prog = store.getSubtreeProgress(node.id);

    const sec = document.createElement('section');
    const head = document.createElement('div');
    head.className = 'section-heading';
    head.innerHTML = '<span>Unterthemen in ' + escapeHtml(node.title) + ' (' + prog.done + '/' + prog.total + ' verstanden)</span>';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'copy-tex-btn';
    const isCollapsed = MG.state.collapsed.has(node.id);
    toggleBtn.textContent = isCollapsed ? 'Zweig im Graphen ausklappen' : 'Zweig im Graphen einklappen';
    toggleBtn.addEventListener('click', function () {
      if (MG.state.collapsed.has(node.id)) MG.state.collapsed.delete(node.id);
      else MG.state.collapsed.add(node.id);
      toggleBtn.textContent = MG.state.collapsed.has(node.id) ? 'Zweig im Graphen ausklappen' : 'Zweig im Graphen einklappen';
    });
    head.appendChild(toggleBtn);
    sec.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'topic-catalog-grid';

    for (const t of topics) {
      const st = MG.state.progress[t.id] || 'offen';
      const stColor = st === 'sicher' ? '#10b981' : (st === 'arbeit' ? '#f59e0b' : '#64748b');
      const hasSim = Boolean(t.simulationId && MG.simulations[t.simulationId]);
      const exCount = (t.examples || []).length;
      const abiCount = store.getAbiTasksForNode(t.id).length;

      const card = document.createElement('div');
      card.className = 'topic-card';
      card.innerHTML =
        '<div class="topic-card-head">' +
          '<div class="topic-card-title">' + escapeHtml(t.title) + '</div>' +
          '<span class="dot" style="background:' + stColor + ';width:9px;height:9px;" title="Lernstand: ' + st + '"></span>' +
        '</div>' +
        '<div class="topic-card-sub">' + escapeHtml(t.subtitle || '') + '</div>' +
        '<div class="mini-tags">' +
          (hasSim ? '<span class="mini-tag sim">● Simulation</span>' : '') +
          (exCount > 0 ? '<span class="mini-tag tasks">◆ ' + exCount + ' Übung' + (exCount > 1 ? 'en' : '') + '</span>' : '') +
          (abiCount > 0 ? '<span class="mini-tag abi">' + abiCount + ' Abitur</span>' : '') +
          (t.eaOnly ? '<span class="mini-tag" style="color:#fde68a;">eA</span>' : '') +
          (t.hilfsmittelfrei ? '<span class="mini-tag" style="color:#a7f3d0;">Teil A</span>' : '') +
        '</div>';

      card.addEventListener('click', function () {
        MG.app.navigateToNode(t.id, true, true);
      });
      grid.appendChild(card);
    }

    sec.appendChild(grid);
    body.appendChild(sec);

    appendDefinitions(body, node.definitions, 'Grundlagen dieses Kapitels');
    appendFormulaCards(body, node.formulas, 'Kapitel-Überblicksformeln');
    appendCrossLinksSection(body, node.id);
  }

  /* =========================================================================
     MASKE 4: LEVEL 3+ (KONKRETES THEMA — DYNAMISCHE TABS)
     ========================================================================= */
  function renderTopicWorkspace(node, body) {
    const tab = MG.state.activeTab;

    if (tab === 'defs') {
      appendDefinitions(body, node.definitions, 'Definitionen & Zentrale Sätze');
      appendFormulaCards(body, node.formulas, 'Zentrale Merkformeln (LaTeX)');

      if (node.competencies && node.competencies.length) {
        const sec = document.createElement('section');
        sec.innerHTML = '<div class="section-heading"><span>Kompetenzen im Niedersachsen-Abitur</span></div>';
        const list = document.createElement('div');
        list.className = 'comp-list';
        for (const comp of node.competencies) {
          const chip = document.createElement('div');
          chip.className = 'comp-chip';
          renderTextWithInlineMath(chip, comp);
          list.appendChild(chip);
        }
        sec.appendChild(list);
        body.appendChild(sec);
      }

      appendCrossLinksSection(body, node.id);
      return;
    }

    if (tab === 'examples') {
      const allExamples = node.examples || [];

      // Aufgabenbezogener AFB-Filter (AFB I / II / III nur fuer Aufgaben, nicht fuers Thema)
      if (allExamples.length > 0) {
        const afbBar = document.createElement('div');
        afbBar.className = 'task-afb-bar';
        const counts = { all: allExamples.length, 1: 0, 2: 0, 3: 0 };
        allExamples.forEach(function (ex) {
          const lvl = ex.afb || 2;
          if (counts[lvl] !== undefined) counts[lvl]++;
        });

        afbBar.innerHTML =
          '<span style="font-size:12px;font-weight:600;color:var(--text-muted);">Anforderungsbereich (pro Aufgabe):</span>' +
          '<div class="pill-group">' +
            '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === 'all' ? ' active' : '') + '" data-task-afb="all">Alle (' + counts.all + ')</button>' +
            '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '1' ? ' active' : '') + '" data-task-afb="1">AFB I (' + counts[1] + ')</button>' +
            '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '2' ? ' active' : '') + '" data-task-afb="2">AFB II (' + counts[2] + ')</button>' +
            '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '3' ? ' active' : '') + '" data-task-afb="3">AFB III (' + counts[3] + ')</button>' +
          '</div>';

        afbBar.addEventListener('click', function (e) {
          const btn = e.target.closest('[data-task-afb]');
          if (!btn) return;
          MG.state.taskAfbFilter = btn.getAttribute('data-task-afb');
          renderModalBody();
        });
        body.appendChild(afbBar);
      }

      const filteredExamples = allExamples.filter(function (ex) {
        if (MG.state.taskAfbFilter === 'all') return true;
        return String(ex.afb || 2) === MG.state.taskAfbFilter;
      });

      if (filteredExamples.length) {
        for (const ex of filteredExamples) {
          const afbNum = Number(ex.afb) || 2;
          const afbLabel = afbNum === 1 ? 'AFB I' : (afbNum === 3 ? 'AFB III' : 'AFB II');
          const card = document.createElement('div');
          card.className = 'example-card';

          const head = document.createElement('div');
          head.className = 'example-head';
          head.innerHTML =
            '<div class="example-title">' + escapeHtml(ex.title) + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<span class="badge badge-afb-' + afbNum + '">' + afbLabel + '</span>' +
              (ex.hilfsmittelfrei
                ? '<span class="badge badge-hmf">Hilfsmittelfrei</span>'
                : '<span class="badge" style="background:rgba(56,189,248,0.12);border-color:rgba(56,189,248,0.35);color:#bae6fd;">CAS / Hilfsmittel</span>') +
            '</div>';
          card.appendChild(head);

          const taskEl = document.createElement('div');
          taskEl.className = 'example-task';
          renderTextWithInlineMath(taskEl, ex.task);
          card.appendChild(taskEl);

          if (ex.taskTex) {
            const tTex = document.createElement('div');
            tTex.className = 'latex-block';
            renderLatex(tTex, ex.taskTex, true);
            card.appendChild(tTex);
          }

          const solToggle = document.createElement('button');
          solToggle.type = 'button';
          solToggle.className = 'solution-toggle';
          const casName = MG.state.casTool === 'geogebra' ? 'GeoGebra' : 'TI-Nspire';
          const closedLabel = ex.casSolution ? ('Musterlösung & ' + casName + '-Eingabefenster anzeigen') : 'Musterlösung anzeigen';
          solToggle.textContent = closedLabel;

          const solPanel = document.createElement('div');
          solPanel.className = 'solution-panel';

          for (const step of (ex.steps || [])) {
            const sr = document.createElement('div');
            sr.className = 'step-row';
            const sl = document.createElement('div');
            sl.className = 'step-label';
            sl.textContent = step.label;
            const stex = document.createElement('div');
            stex.className = 'latex-block';
            renderLatex(stex, step.tex, true);
            sr.appendChild(sl);
            sr.appendChild(stex);
            solPanel.appendChild(sr);
          }

          if (ex.casSolution) {
            const casWin = renderCalculatorWindow(ex.casSolution, MG.state.casTool);
            if (casWin) solPanel.appendChild(casWin);
          }

          if (ex.answerTex) {
            const ans = document.createElement('div');
            ans.className = 'latex-block';
            ans.style.borderColor = 'rgba(52, 211, 153, 0.45)';
            renderLatex(ans, String.raw`\text{Ergebnis: }\quad ` + ex.answerTex, true);
            solPanel.appendChild(ans);
          }

          solToggle.addEventListener('click', function () {
            const open = solPanel.classList.toggle('open');
            solToggle.textContent = open ? 'Lösungsweg verbergen' : closedLabel;
            if (open && MG.latex.refreshOverflowHints) MG.latex.refreshOverflowHints(solPanel);
          });

          card.appendChild(solToggle);
          card.appendChild(solPanel);
          body.appendChild(card);
        }
      } else if (allExamples.length > 0) {
        const emptyFilter = document.createElement('div');
        emptyFilter.className = 'def-card';
        emptyFilter.innerHTML = '<div class="def-term">Keine Aufgabe für diesen AFB-Filter</div><div class="def-text">Wähle oben „Alle“, um alle vorhandenen Beispielaufgaben dieses Themas anzuzeigen.</div>';
        body.appendChild(emptyFilter);
      } else {
        const empty = document.createElement('div');
        empty.className = 'def-card';
        empty.innerHTML = '<div class="def-term">Noch keine eigene Übungsaufgabe hinterlegt</div><div class="def-text">Unten findest du passende echte Abiturklausuren aus Niedersachsen oder kannst direkt weitere Aufgaben ergänzen.</div>';
        body.appendChild(empty);
      }

      // Optional eingeklappte CAS-Befehlsreferenz (nur auf Abruf im Aufgabenkontext)
      if (node.cas) {
        const acc = document.createElement('details');
        acc.className = 'cas-accordion';
        const sum = document.createElement('summary');
        sum.textContent = (MG.state.casTool === 'geogebra' ? 'GeoGebra CAS' : 'TI-Nspire CAS') + '-Befehlsreferenz für Aufgaben dieses Themas';
        acc.appendChild(sum);
        const win = renderCalculatorWindow(node.cas, MG.state.casTool);
        if (win) acc.appendChild(win);
        body.appendChild(acc);
      }

      // Reale Niedersachsen-Abituraufgaben (2014–2025) aus Abiturklausuren/
      const abiSec = document.createElement('section');
      const allLinkedAbi = store.getAbiTasksForNode(node.id);
      const headAbi = document.createElement('div');
      headAbi.className = 'section-heading';
      headAbi.innerHTML = '<span>Niedersachsen Abiturklausuren (' + allLinkedAbi.length + ' verknüpft)</span>';

      const partGroup = document.createElement('div');
      partGroup.className = 'pill-group';
      [
        { k: 'all', label: 'Alle' },
        { k: 'Teil A', label: 'Teil A (hilfsmittelfrei)' },
        { k: 'Teil B', label: 'Teil B (CAS)' }
      ].forEach(function (opt) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pill-btn' + (MG.state.abiPartFilter === opt.k ? ' active' : '');
        b.textContent = opt.label;
        b.addEventListener('click', function () {
          MG.state.abiPartFilter = opt.k;
          renderModalBody();
        });
        partGroup.appendChild(b);
      });
      headAbi.appendChild(partGroup);
      abiSec.appendChild(headAbi);

      const filteredAbi = allLinkedAbi.filter(function (t) {
        if (MG.state.abiPartFilter === 'all') return true;
        return (t.examPart || '').includes(MG.state.abiPartFilter);
      });

      if (filteredAbi.length) {
        const listWrap = document.createElement('div');
        listWrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-height:360px;overflow-y:auto;padding-right:4px;';
        for (const abi of filteredAbi) {
          const ac = document.createElement('div');
          ac.className = 'def-card';
          const hasUrl = abi.url && abi.url.trim().length > 0;
          const hasEwh = abi.ewhUrl && abi.ewhUrl.trim().length > 0;
          ac.innerHTML =
            '<div class="example-head" style="margin-bottom:5px;">' +
              '<div class="def-term" style="margin:0;">' + escapeHtml(abi.title) + '</div>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '<span class="badge badge-ea">' + escapeHtml(abi.examPart || 'Abitur') + '</span>' +
                (abi.afbRange ? '<span class="badge badge-afb">' + escapeHtml(abi.afbRange) + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="def-text">' + escapeHtml(abi.focus || '') + '</div>' +
            ((hasUrl || hasEwh)
              ? '<div class="abi-links-row">' +
                  (hasUrl ? '<a class="abi-pdf-link" href="' + escapeHtml(encodeURI(abi.url)) + '" target="_blank" rel="noopener">↗ Aufgaben-PDF öffnen</a>' : '') +
                  (hasEwh ? '<a class="abi-pdf-link ewh" href="' + escapeHtml(encodeURI(abi.ewhUrl)) + '" target="_blank" rel="noopener">✓ Erwartungshorizont (EWH)</a>' : '') +
                '</div>'
              : '');
          listWrap.appendChild(ac);
        }
        abiSec.appendChild(listWrap);
      } else {
        const noAbi = document.createElement('div');
        noAbi.className = 'def-card';
        noAbi.innerHTML = '<div class="def-text">Für diese Auswahl liegen noch keine verknüpften Klausuren vor.</div>';
        abiSec.appendChild(noAbi);
      }

      // Schnell-Formular für eigene weitere Verknüpfungen
      const linkCard = document.createElement('div');
      linkCard.className = 'def-card';
      linkCard.style.borderStyle = 'dashed';
      linkCard.style.marginTop = '10px';
      linkCard.innerHTML =
        '<div class="def-term">+ Weitere Klausur oder PDF direkt verknüpfen</div>' +
        '<div class="form-grid" style="margin-top:8px;">' +
          '<div class="field"><label>Jahrgang &amp; Teil</label><input type="text" id="abi-q-year" placeholder="z. B. 2025 · Teil B (CAS)"></div>' +
          '<div class="field"><label>Aufgabentitel</label><input type="text" id="abi-q-title" placeholder="z. B. Aufgabe 1A · Deichprofil"></div>' +
          '<div class="field"><label>Dateipfad oder Link (PDF)</label><input type="text" id="abi-q-url" placeholder="z. B. Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf"></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:10px;"><button type="button" id="abi-q-save" class="icon-btn active">Verknüpfung speichern</button></div>';
      abiSec.appendChild(linkCard);
      body.appendChild(abiSec);

      linkCard.querySelector('#abi-q-save').addEventListener('click', function () {
        const yr = linkCard.querySelector('#abi-q-year').value.trim() || 'Abitur';
        const tt = linkCard.querySelector('#abi-q-title').value.trim();
        const url = linkCard.querySelector('#abi-q-url').value.trim();
        if (!tt) { showToast('Bitte einen Aufgabentitel eingeben.'); return; }
        MG.state.abiTasks.push({
          id: 'abi-' + Date.now(),
          nodeId: node.id,
          nodeIds: [node.id],
          year: yr,
          examPart: yr.includes('Teil A') ? 'Teil A (hilfsmittelfrei)' : 'Teil B (CAS)',
          title: tt,
          focus: 'Verknüpfte Klausuraufgabe für ' + node.title,
          url: url
        });
        store.savePersistedState();
        openNodeModal(node.id);
        showToast('Abituraufgabe verknüpft!');
      });
      return;
    }

    if (tab === 'sim') {
      const simSpec = node.simulationId && MG.simulations[node.simulationId];
      if (simSpec) {
        const titleEl = document.createElement('div');
        titleEl.className = 'section-heading';
        titleEl.innerHTML = '<span>' + escapeHtml(simSpec.title) + '</span>';
        body.appendChild(titleEl);
        const mountEl = document.createElement('div');
        body.appendChild(mountEl);
        activeSimInstance = simSpec.mount(mountEl, node);
      }
    }
  }

  function openNodeModal(nodeId) {
    const node = store.getNode(nodeId);
    if (!node) return;
    activeModalNodeId = nodeId;
    const modal = document.getElementById('node-modal');
    const cat = MG.CAT_META[node.category] || MG.CAT_META.root;

    document.getElementById('modal-accent').style.background = 'linear-gradient(90deg, ' + cat.color + ', #fbbf24)';

    const crumbEl = document.getElementById('modal-breadcrumb');
    crumbEl.innerHTML = '';
    store.getAncestors(nodeId).forEach(function (anc, i) {
      if (i > 0) crumbEl.appendChild(document.createTextNode(' › '));
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = anc.title;
      b.addEventListener('click', function () {
        MG.app.navigateToNode(anc.id, true, true);
      });
      crumbEl.appendChild(b);
    });

    const badgesEl = document.getElementById('modal-badges');
    badgesEl.innerHTML = '';
    const catBadge = document.createElement('span');
    catBadge.className = 'badge';
    catBadge.style.cssText = 'background:' + cat.soft + ';border-color:' + cat.color + ';color:' + cat.color + ';';
    catBadge.textContent = cat.label;
    badgesEl.appendChild(catBadge);

    if (node.level === 0) {
      const b = document.createElement('span');
      b.className = 'badge badge-ea';
      b.textContent = 'Kerncurriculum Niedersachsen (eA)';
      badgesEl.appendChild(b);
    } else if (node.level === 1) {
      const b = document.createElement('span');
      b.className = 'badge badge-afb';
      b.textContent = 'Sachgebiet-Überblick';
      badgesEl.appendChild(b);
    } else if (node.level === 2) {
      const b = document.createElement('span');
      b.className = 'badge badge-afb';
      b.textContent = 'Unterkapitel-Überblick';
      badgesEl.appendChild(b);
    }

    if (node.eaOnly && node.level >= 2) {
      const eaB = document.createElement('span');
      eaB.className = 'badge badge-ea';
      eaB.textContent = 'eA-Vertiefung';
      badgesEl.appendChild(eaB);
    }
    if (node.hilfsmittelfrei && node.level >= 3) {
      const hmfB = document.createElement('span');
      hmfB.className = 'badge badge-hmf';
      hmfB.textContent = 'Teil A · Hilfsmittelfrei';
      badgesEl.appendChild(hmfB);
    }

    document.getElementById('modal-title').textContent = node.title + (node.subtitle ? ' — ' + node.subtitle : '');
    renderTextWithInlineMath(document.getElementById('modal-summary'), node.summary || '');

    const statusGroup = document.getElementById('modal-status-group');
    const tabsBar = document.getElementById('modal-tabs-bar');
    const isTopic = node.level >= 3;

    statusGroup.style.display = isTopic ? 'inline-flex' : 'none';
    tabsBar.style.display = isTopic ? 'flex' : 'none';

    if (isTopic) {
      const st = MG.state.progress[nodeId] || 'offen';
      document.querySelectorAll('#modal-status-group .status-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-status') === st);
      });

      const exCount = (node.examples || []).length;
      const linkedAbiCount = store.getAbiTasksForNode(nodeId).length;
      document.getElementById('tab-examples-count').textContent = (exCount + linkedAbiCount) > 0 ? '(' + (exCount + linkedAbiCount) + ')' : '';

      const hasSim = Boolean(node.simulationId && MG.simulations[node.simulationId]);
      const simBtn = document.getElementById('tab-sim-btn');
      const simDot = document.getElementById('tab-sim-dot');
      if (simBtn) simBtn.style.display = hasSim ? 'inline-flex' : 'none';
      if (simDot) simDot.classList.toggle('available', hasSim);

      if (MG.state.activeTab === 'sim' && !hasSim) {
        MG.state.activeTab = 'defs';
      }

      document.querySelectorAll('#modal-tabs .tab-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === MG.state.activeTab);
      });

      // CAS-Switch nur im Aufgaben-Tab anzeigen!
      const casSwitch = document.getElementById('modal-cas-switch');
      if (casSwitch) casSwitch.style.display = MG.state.activeTab === 'examples' ? 'flex' : 'none';
      document.querySelectorAll('#modal-cas-switch .cas-switch-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-cas') === MG.state.casTool);
      });
    }

    modal.classList.add('open');
    renderModalBody();
  }

  function renderModalBody() {
    const node = store.getNode(activeModalNodeId);
    const body = document.getElementById('modal-body');
    if (!node || !body) return;

    destroyActiveSim();
    body.innerHTML = '';

    const casSwitch = document.getElementById('modal-cas-switch');
    if (casSwitch) {
      casSwitch.style.display = (node.level >= 3 && MG.state.activeTab === 'examples') ? 'flex' : 'none';
    }

    if (node.level === 0) renderRootDashboard(node, body);
    else if (node.level === 1) renderPillarOverview(node, body);
    else if (node.level === 2) renderChapterOverview(node, body);
    else renderTopicWorkspace(node, body);
  }

  function closeNodeModal() {
    destroyActiveSim();
    activeModalNodeId = null;
    document.getElementById('node-modal').classList.remove('open');
  }

  function getActiveNodeId() {
    return activeModalNodeId;
  }

  MG.modal = {
    openNodeModal,
    renderModalBody,
    closeNodeModal,
    renderCalculatorWindow,
    getActiveNodeId
  };
})();
