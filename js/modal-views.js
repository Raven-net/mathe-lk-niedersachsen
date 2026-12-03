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
    titleSpan.style.cssText = 'font-size:12px;font-weight:700;color:' + (isGgb ? 'var(--cas-ggb)' : 'var(--cas-ti)') + ';';
    titleSpan.textContent = data.label || data.title || (isGgb ? 'GeoGebra CAS · Eingabefenster' : 'TI-Nspire CX II-T CAS · Eingabefenster');

    const metaBadge = document.createElement('span');
    metaBadge.style.cssText = 'font-family:var(--font-mono);font-size:10.5px;padding:2px 8px;border-radius:6px;background:var(--bg-formula);border:1px solid var(--border-subtle);color:var(--text-muted);';
    metaBadge.textContent = data.menu || (isGgb ? 'CAS-Ansicht' : 'Calculator');
    head.appendChild(titleSpan);
    head.appendChild(metaBadge);
    card.appendChild(head);

    const screen = document.createElement('div');
    screen.className = 'cas-screen';

    const winBar = document.createElement('div');
    winBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:10px;color:var(--text-dim);border-bottom:1px solid var(--border-subtle);padding-bottom:4px;margin-bottom:2px;';
    const ggbHeader = Array.isArray(data.lines) && data.lines.length > 1
      ? ('GeoGebra CAS · Zeilen 1–' + data.lines.length)
      : 'GeoGebra CAS · Zeile 1';
    winBar.innerHTML = '<span>' + (isGgb ? ggbHeader : '1.1 · Calculator · RAD · CAS') + '</span><span>' + escapeHtml(data.command || 'CAS-Eingabe') + '</span>';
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

    const noteText = data.hint || data.note || (data.syntax ? 'Syntax: ' + data.syntax : '');
    if (noteText) {
      const foot = document.createElement('div');
      foot.style.cssText = 'margin-top:8px;';
      const noteEl = document.createElement('span');
      noteEl.className = 'cas-meta';
      noteEl.style.marginTop = '0';
      noteEl.textContent = noteText;
      foot.appendChild(noteEl);
      card.appendChild(foot);
    }
    return card;
  }

  function appendFormulaCards(body, formulas, titleText) {
    if (!formulas || !formulas.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>' + escapeHtml(titleText || 'Zentrale Merkformeln') + '</span></div>';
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
      head.appendChild(ft);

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

  function appendCompetencies(body, competencies, heading) {
    if (!competencies || !competencies.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>' + escapeHtml(heading || 'Kompetenzen im Niedersachsen-Abitur') + '</span></div>';
    const list = document.createElement('div');
    list.className = 'comp-list';
    for (const comp of competencies) {
      const chip = document.createElement('div');
      chip.className = 'comp-chip';
      renderTextWithInlineMath(chip, comp);
      list.appendChild(chip);
    }
    sec.appendChild(list);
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

  function appendCompetencies(body, competencies, heading) {
    if (!competencies || !competencies.length) return;
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>' + escapeHtml(heading || 'Kompetenzen im Niedersachsen-Abitur') + '</span></div>';
    const list = document.createElement('div');
    list.className = 'comp-list';
    for (const comp of competencies) {
      const chip = document.createElement('div');
      chip.className = 'comp-chip';
      renderTextWithInlineMath(chip, comp);
      list.appendChild(chip);
    }
    sec.appendChild(list);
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
          '<div style="display:flex;align-items:center;gap:8px;"><span class="dot" style="background:' + cMeta.color + ';width:10px;height:10px;"></span><strong style="font-size:15px;color:var(--text-main);">' + escapeHtml(p.title) + '</strong></div>' +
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
    appendFormulaCards(body, node.formulas, 'Leitideen & Prüfungsaufbau');
    appendCompetencies(body, node.competencies, 'Prüfungsfokus & Arbeitsweisen im eA');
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

    appendDefinitions(body, node.definitions, 'Fachliche Leitideen & Kerninhalte');
    appendFormulaCards(body, node.formulas, 'Kernzusammenhänge & Formeln');
    appendCompetencies(body, node.competencies, 'Zentrale Kompetenzen in ' + node.title);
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
          (abiCount > 0 ? '<span class="mini-tag abi">' + abiCount + ' Abitur-Training</span>' : '') +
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

    appendDefinitions(body, node.definitions, 'Kerninhalte & Entscheidungshilfen');
    appendFormulaCards(body, node.formulas, 'Überblicksformeln');
    appendCompetencies(body, node.competencies, 'Zentrale Kompetenzen dieses Kapitels');
    appendCrossLinksSection(body, node.id);
  }

  /* =========================================================================
     MASKE 4: LEVEL 3+ (KONKRETES THEMA — DYNAMISCHE TABS)
     ========================================================================= */
  function renderTopicWorkspace(node, body) {
    const tab = MG.state.activeTab;

    if (tab === 'defs') {
      appendDefinitions(body, node.definitions, 'Definitionen & Zentrale Sätze');
      appendFormulaCards(body, node.formulas, 'Zentrale Merkformeln');
      appendCompetencies(body, node.competencies, 'Kompetenzen im Niedersachsen-Abitur');
      appendCrossLinksSection(body, node.id);
      return;
    }

    if (tab === 'examples') {
      const allExamples = node.examples || [];
      const allLinkedAbi = store.getAbiTasksForNode(node.id);
      const countPartA = allLinkedAbi.filter(t => t.hilfsmittelfrei || t.examPart === 'Teil A').length
        + allExamples.filter(ex => ex.hilfsmittelfrei).length;
      const countPartB = allLinkedAbi.filter(t => !t.hilfsmittelfrei && t.examPart !== 'Teil A').length
        + allExamples.filter(ex => !ex.hilfsmittelfrei).length;
      const totalAll = allLinkedAbi.length + allExamples.length;

      // Einheitliche Filterleiste: Prüfungsteil (Teil A rechnerfrei vs. Teil B CAS) + AFB
      if (totalAll > 0) {
        const filterBar = document.createElement('div');
        filterBar.className = 'task-filter-bar';
        filterBar.innerHTML =
          '<div class="filter-row">' +
            '<span class="filter-label">Prüfungsteil:</span>' +
            '<div class="pill-group">' +
              '<button type="button" class="pill-btn' + (MG.state.abiPartFilter === 'all' ? ' active' : '') + '" data-part-filter="all">Alle (' + totalAll + ')</button>' +
              '<button type="button" class="pill-btn' + (MG.state.abiPartFilter === 'Teil A' ? ' active' : '') + '" data-part-filter="Teil A">Teil A · Rechnerfrei (' + countPartA + ')</button>' +
              '<button type="button" class="pill-btn' + (MG.state.abiPartFilter === 'Teil B' ? ' active' : '') + '" data-part-filter="Teil B">Teil B · Mit Hilfsmitteln (' + countPartB + ')</button>' +
            '</div>' +
          '</div>' +
          '<div class="filter-row">' +
            '<span class="filter-label">Anforderungsbereich:</span>' +
            '<div class="pill-group">' +
              '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === 'all' ? ' active' : '') + '" data-task-afb="all">Alle</button>' +
              '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '1' ? ' active' : '') + '" data-task-afb="1">AFB I</button>' +
              '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '2' ? ' active' : '') + '" data-task-afb="2">AFB II</button>' +
              '<button type="button" class="pill-btn' + (MG.state.taskAfbFilter === '3' ? ' active' : '') + '" data-task-afb="3">AFB III</button>' +
            '</div>' +
          '</div>';

        filterBar.addEventListener('click', function (e) {
          const partBtn = e.target.closest('[data-part-filter]');
          if (partBtn) {
            MG.state.abiPartFilter = partBtn.getAttribute('data-part-filter');
            renderModalBody();
            return;
          }
          const afbBtn = e.target.closest('[data-task-afb]');
          if (afbBtn) {
            MG.state.taskAfbFilter = afbBtn.getAttribute('data-task-afb');
            renderModalBody();
          }
        });
        body.appendChild(filterBar);
      }

      const filteredAbi = allLinkedAbi.filter(function (task) {
        if (MG.state.abiPartFilter !== 'all') {
          const isPartA = Boolean(task.hilfsmittelfrei || task.examPart === 'Teil A');
          if (MG.state.abiPartFilter === 'Teil A' && !isPartA) return false;
          if (MG.state.abiPartFilter === 'Teil B' && isPartA) return false;
        }
        if (MG.state.taskAfbFilter !== 'all') {
          const target = MG.state.taskAfbFilter;
          const matchPrimary = String(task.afb || 2) === target;
          const matchSub = Array.isArray(task.subtasks) && task.subtasks.some(s => String(s.afb) === target);
          if (!matchPrimary && !matchSub) return false;
        }
        return true;
      });

      const filteredExamples = allExamples.filter(function (ex) {
        if (MG.state.abiPartFilter === 'Teil A' && !ex.hilfsmittelfrei) return false;
        if (MG.state.abiPartFilter === 'Teil B' && ex.hilfsmittelfrei) return false;
        if (MG.state.taskAfbFilter !== 'all' && String(ex.afb || 2) !== MG.state.taskAfbFilter) return false;
        return true;
      });

      const casName = MG.state.casTool === 'geogebra' ? 'GeoGebra' : 'TI-Nspire';

      // Sektion 1: Eigenständige abiturähnliche Aufgaben (Teil A rechnerfrei / Teil B CAS)
      if (filteredAbi.length) {
        const abiHead = document.createElement('div');
        abiHead.className = 'section-heading';
        abiHead.innerHTML = '<span>Abiturähnliche Aufgaben (Niedersachsen-Stil)</span><span>' + filteredAbi.length + ' Aufgabe' + (filteredAbi.length > 1 ? 'n' : '') + '</span>';
        body.appendChild(abiHead);

        for (const task of filteredAbi) {
          const isHmf = Boolean(task.hilfsmittelfrei || task.examPart === 'Teil A');
          const card = document.createElement('div');
          card.className = 'example-card abi-task-card';

          const head = document.createElement('div');
          head.className = 'example-head';
          head.innerHTML =
            '<div class="example-title">' + escapeHtml(task.title) + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              (isHmf
                ? '<span class="badge badge-hmf">Teil A · Rechnerfrei</span>'
                : '<span class="badge badge-cas">Teil B · Mit Hilfsmitteln (CAS)</span>') +
              (task.be ? '<span class="badge badge-be">' + escapeHtml(String(task.be)) + ' BE</span>' : '') +
              (task.afbRange ? '<span class="badge badge-afb">' + escapeHtml(task.afbRange) + '</span>' : '') +
            '</div>';
          card.appendChild(head);

          if (task.intro) {
            const introEl = document.createElement('div');
            introEl.className = 'example-task';
            renderTextWithInlineMath(introEl, task.intro);
            card.appendChild(introEl);
          }

          if (task.introTex) {
            const iTex = document.createElement('div');
            iTex.className = 'latex-block';
            renderLatex(iTex, task.introTex, true);
            card.appendChild(iTex);
          }

          if (Array.isArray(task.subtasks) && task.subtasks.length) {
            const subList = document.createElement('div');
            subList.className = 'subtask-list';
            for (const st of task.subtasks) {
              const row = document.createElement('div');
              row.className = 'subtask-item';
              const lbl = document.createElement('span');
              lbl.className = 'subtask-label';
              lbl.textContent = st.label || '';
              const txt = document.createElement('div');
              txt.className = 'subtask-text';
              renderTextWithInlineMath(txt, st.text || '');
              row.appendChild(lbl);
              row.appendChild(txt);
              if (st.be) {
                const beSpan = document.createElement('span');
                beSpan.className = 'subtask-be';
                beSpan.textContent = '[' + st.be + ' BE]';
                row.appendChild(beSpan);
              }
              subList.appendChild(row);
            }
            card.appendChild(subList);
          }

          const solToggle = document.createElement('button');
          solToggle.type = 'button';
          solToggle.className = 'solution-toggle';
          const closedLabel = (!isHmf && task.casSolution)
            ? ('Erwartungshorizont & ' + casName + '-Lösung anzeigen')
            : 'Erwartungshorizont / Musterlösung anzeigen';
          solToggle.textContent = closedLabel;

          const solPanel = document.createElement('div');
          solPanel.className = 'solution-panel';

          for (const step of (task.solutionSteps || [])) {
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

          if (!isHmf && task.casSolution) {
            const casWin = renderCalculatorWindow(task.casSolution, MG.state.casTool);
            if (casWin) solPanel.appendChild(casWin);
          }

          if (task.answerTex) {
            const ans = document.createElement('div');
            ans.className = 'latex-block';
            ans.style.borderColor = 'rgba(52, 211, 153, 0.45)';
            renderLatex(ans, String.raw`\text{Ergebnis: }\quad ` + task.answerTex, true);
            solPanel.appendChild(ans);
          }

          solToggle.addEventListener('click', function () {
            const open = solPanel.classList.toggle('open');
            solToggle.textContent = open ? 'Erwartungshorizont verbergen' : closedLabel;
            if (open && MG.latex.refreshOverflowHints) MG.latex.refreshOverflowHints(solPanel);
          });

          card.appendChild(solToggle);
          card.appendChild(solPanel);
          body.appendChild(card);
        }
      }

      // Sektion 2: Kompakte Übungsaufgaben direkt zum Thema
      if (filteredExamples.length) {
        const exHead = document.createElement('div');
        exHead.className = 'section-heading';
        exHead.style.marginTop = filteredAbi.length ? '8px' : '0';
        exHead.innerHTML = '<span>Kompakte Übungsaufgaben zum Thema</span><span>' + filteredExamples.length + ' Übung' + (filteredExamples.length > 1 ? 'en' : '') + '</span>';
        body.appendChild(exHead);

        for (const ex of filteredExamples) {
          const afbNum = Number(ex.afb) || 2;
          const afbLabel = afbNum === 1 ? 'AFB I' : (afbNum === 3 ? 'AFB III' : 'AFB II');
          const isHmf = Boolean(ex.hilfsmittelfrei);
          const card = document.createElement('div');
          card.className = 'example-card';

          const head = document.createElement('div');
          head.className = 'example-head';
          head.innerHTML =
            '<div class="example-title">' + escapeHtml(ex.title) + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              (isHmf
                ? '<span class="badge badge-hmf">Teil A · Rechnerfrei</span>'
                : '<span class="badge badge-cas">Teil B · Mit Hilfsmitteln (CAS)</span>') +
              '<span class="badge badge-afb-' + afbNum + '">' + afbLabel + '</span>' +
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
          const closedLabel = (!isHmf && ex.casSolution)
            ? ('Musterlösung & ' + casName + '-Eingabefenster anzeigen')
            : 'Musterlösung anzeigen';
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

          if (!isHmf && ex.casSolution) {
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
      }

      if (filteredAbi.length === 0 && filteredExamples.length === 0) {
        const emptyFilter = document.createElement('div');
        emptyFilter.className = 'def-card';
        emptyFilter.innerHTML = '<div class="def-term">Keine Aufgaben für diese Filterauswahl</div><div class="def-text">Wähle oben „Alle“, um wieder alle Teil-A- und Teil-B-Aufgaben dieses Themas anzuzeigen.</div>';
        body.appendChild(emptyFilter);
      }

      // Optionale CAS-Befehlsreferenz (nur im Hilfsmittel-Kontext Teil B oder Alle)
      if (node.cas && MG.state.abiPartFilter !== 'Teil A') {
        const acc = document.createElement('details');
        acc.className = 'cas-accordion';
        const sum = document.createElement('summary');
        sum.textContent = (MG.state.casTool === 'geogebra' ? 'GeoGebra CAS' : 'TI-Nspire CAS') + '-Befehlsreferenz für Teil B (mit Hilfsmitteln)';
        acc.appendChild(sum);
        const win = renderCalculatorWindow(node.cas, MG.state.casTool);
        if (win) acc.appendChild(win);
        body.appendChild(acc);
      }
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

      // CAS-Switch nur im Aufgaben-Tab anzeigen, wenn nicht ausschließlich Teil A gewählt ist
      const casSwitch = document.getElementById('modal-cas-switch');
      if (casSwitch) {
        casSwitch.style.display = (MG.state.activeTab === 'examples' && MG.state.abiPartFilter !== 'Teil A') ? 'flex' : 'none';
      }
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
      casSwitch.style.display = (node.level >= 3 && MG.state.activeTab === 'examples' && MG.state.abiPartFilter !== 'Teil A') ? 'flex' : 'none';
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
