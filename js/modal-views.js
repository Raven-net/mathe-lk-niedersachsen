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

  function appendNotesSection(body, node) {
    const note = store.getNodeNote(node.id);
    const sec = document.createElement('section');
    sec.innerHTML = '<div class="section-heading"><span>Meine Notizen &amp; Fragen für den Unterricht</span><span>Lokal im Browser gespeichert</span></div>';

    const card = document.createElement('div');
    card.className = 'topic-note-card';

    const ta = document.createElement('textarea');
    ta.className = 'topic-note-input';
    ta.placeholder = 'Eigene Merkhilfe, typischer Fehler oder Frage für die nächste Stunde notieren...';
    ta.value = note.text;

    let hasQuestion = note.hasQuestion;
    let saveTimer = null;
    const persist = function () {
      store.setNodeNote(node.id, ta.value, hasQuestion);
    };

    ta.addEventListener('input', function () {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(persist, 250);
    });
    ta.addEventListener('blur', function () {
      clearTimeout(saveTimer);
      persist();
    });

    const qBtn = document.createElement('button');
    qBtn.type = 'button';
    qBtn.className = 'note-question-btn' + (hasQuestion ? ' active' : '');
    qBtn.textContent = hasQuestion ? '❓ Offene Frage für den Unterricht (aktiv)' : '❓ Als offene Frage für den Unterricht markieren';
    qBtn.addEventListener('click', function () {
      hasQuestion = !hasQuestion;
      qBtn.classList.toggle('active', hasQuestion);
      qBtn.textContent = hasQuestion ? '❓ Offene Frage für den Unterricht (aktiv)' : '❓ Als offene Frage für den Unterricht markieren';
      persist();
    });

    card.appendChild(ta);
    card.appendChild(qBtn);
    sec.appendChild(card);
    body.appendChild(sec);
  }

  /* =========================================================================
     MASKE 1: LEVEL 0 (ROOT — CURRICULUM DASHBOARD)
     ========================================================================= */
  function renderRootDashboard(node, body) {
    const pillars = store.getChildren(node.id);
    const overall = store.getActiveProgress();

    // Klausurvorbereitung & Fokus-Pakete
    const prepSec = document.createElement('section');
    const prepCard = document.createElement('div');
    prepCard.className = 'focus-dashboard-card';
    const focusCount = MG.state.focusIds.size;
    prepCard.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<div>' +
          '<div style="font-size:14px;font-weight:700;color:var(--text-main);">Klausurvorbereitung &amp; Fokus-Pakete</div>' +
          '<div style="font-size:12px;color:var(--text-muted);">Pinne Themen für die nächste Klausur, teile einen Fokus-Link oder starte den Klausur-Mix ohne Themen-Spoiler.</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="exam-primary-btn" data-dash="mix" style="padding:7px 13px;font-size:12px;">🎯 Klausur-Mix starten</button>' +
          '<button type="button" class="step-reveal-all-btn" data-dash="share"' + (focusCount === 0 ? ' disabled' : '') + '>🔗 Fokus-Link kopieren (' + focusCount + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="pill-group">' +
        '<span class="hud-label">Schnell-Fokus:</span>' +
        '<button type="button" class="pill-btn" data-preset="ana-funktionen,ana-diff">Q1 Analysis I</button>' +
        '<button type="button" class="pill-btn" data-preset="ana-int,ana-wachstum">Q2 Analysis II</button>' +
        '<button type="button" class="pill-btn" data-preset="geometrie">Q3 Geometrie</button>' +
        '<button type="button" class="pill-btn" data-preset="stochastik">Q4 Stochastik</button>' +
        (focusCount > 0 ? '<button type="button" class="pill-btn" data-preset="clear">Fokus zurücksetzen</button>' : '') +
      '</div>';

    prepCard.querySelector('[data-dash="mix"]').addEventListener('click', function () {
      if (MG.examTrainer) {
        closeNodeModal();
        MG.examTrainer.openExamModal();
      }
    });
    prepCard.querySelector('[data-dash="share"]').addEventListener('click', function () {
      const url = store.getFocusShareUrl();
      if (typeof copyText === 'function') {
        copyText(url, 'Fokus-Link kopiert (' + MG.state.focusIds.size + ' Themen)');
      }
    });
    prepCard.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-preset');
        if (val === 'clear') {
          store.setFocusFromIds([]);
          MG.state.focusOnlyFilter = false;
          showToast('Klausur-Fokus geleert');
        } else {
          const cnt = store.setFocusFromIds(val.split(','));
          MG.state.focusOnlyFilter = cnt > 0;
          showToast('Klausur-Fokus aktiv: ' + cnt + ' Themen ausgewählt');
        }
        if (MG.app && MG.app.updateFocusUI) MG.app.updateFocusUI();
        if (MG.app && MG.app.updateProgressUI) MG.app.updateProgressUI();
        renderModalBody();
      });
    });
    prepSec.appendChild(prepCard);
    body.appendChild(prepSec);

    const openQuestions = store.getNodesWithQuestions();
    if (openQuestions.length > 0) {
      const qSec = document.createElement('section');
      qSec.innerHTML = '<div class="section-heading"><span>Offene Fragen für den Unterricht (' + openQuestions.length + ')</span></div>';
      const qRow = document.createElement('div');
      qRow.className = 'link-chip-row';
      for (const qn of openQuestions) {
        const cMeta = MG.CAT_META[qn.category] || MG.CAT_META.analysis;
        const nEntry = store.getNodeNote(qn.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jump-chip';
        btn.style.borderColor = 'rgba(244, 63, 94, 0.4)';
        btn.innerHTML =
          '<span style="color:#fb7185;">?</span>' +
          '<span class="dot" style="background:' + cMeta.color + '"></span>' +
          '<div><div>' + escapeHtml(qn.title) + '</div>' +
          (nEntry.text ? '<div class="jump-chip-reason">' + escapeHtml(nEntry.text.slice(0, 64)) + (nEntry.text.length > 64 ? '…' : '') + '</div>' : '') +
          '</div>';
        btn.addEventListener('click', function () {
          MG.app.navigateToNode(qn.id, true, true);
        });
        qRow.appendChild(btn);
      }
      qSec.appendChild(qRow);
      body.appendChild(qSec);
    }

    const secTop = document.createElement('section');
    secTop.innerHTML =
      '<div class="section-heading"><span>Die drei Sachgebiete im Überblick · ' + (overall.isFocus ? '★ Fokus-Fortschritt: ' : 'Gesamtfortschritt: ') + overall.done + ' / ' + overall.total + ' Themen (' + overall.pct + '%)</span></div>';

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
      const taskStats = store.getTopicTaskStats(t.id);
      const tNote = store.getNodeNote(t.id);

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
          (taskStats.solved > 0 ? '<span class="mini-tag sim">✓ ' + taskStats.solved + '/' + taskStats.total + ' erledigt</span>' : '') +
          (tNote.hasQuestion ? '<span class="mini-tag question">❓ Frage</span>' : (tNote.text.trim() ? '<span class="mini-tag note">📝 Notiz</span>' : '')) +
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

  function refreshExamplesTabCount(nodeId) {
    const el = document.getElementById('tab-examples-count');
    if (!el || !nodeId) return;
    const stats = store.getTopicTaskStats(nodeId);
    if (stats.total <= 0) {
      el.textContent = '';
    } else if (stats.solved > 0) {
      el.textContent = '(' + stats.solved + '/' + stats.total + ')';
    } else {
      el.textContent = '(' + stats.total + ')';
    }
  }

  /* =========================================================================
     WIEDERVERWENDBARE AUFGABENKARTE (ABITUR & KOMPAKTE UEBUNG + SCHRITTWEISE)
     ========================================================================= */
  function buildTaskCard(opts) {
    const kind = opts.kind === 'abi' ? 'abi' : 'example';
    const item = kind === 'abi' ? opts.task : opts.example;
    const nodeId = opts.nodeId || (opts.topicNode && opts.topicNode.id) || item.nodeId || '';
    const taskKey = opts.taskKey || (kind === 'abi'
      ? store.getTaskKeyForAbi(item)
      : store.getTaskKeyForExample(nodeId, opts.index || 0));
    const isHmf = kind === 'abi'
      ? Boolean(item.hilfsmittelfrei || item.examPart === 'Teil A')
      : Boolean(item.hilfsmittelfrei);
    const casName = MG.state.casTool === 'geogebra' ? 'GeoGebra' : 'TI-Nspire';
    let solved = store.isTaskSolved(taskKey);

    const card = document.createElement('div');
    card.className = 'example-card' + (kind === 'abi' ? ' abi-task-card' : '') + (solved ? ' is-solved' : '');

    // Header
    const head = document.createElement('div');
    head.className = 'example-head';
    const titleDiv = document.createElement('div');
    titleDiv.className = 'example-title';
    titleDiv.textContent = opts.titleOverride || item.title || 'Aufgabe';

    const metaWrap = document.createElement('div');
    metaWrap.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';
    metaWrap.innerHTML =
      (isHmf
        ? '<span class="badge badge-hmf">Teil A · Rechnerfrei</span>'
        : '<span class="badge badge-cas">Teil B · Mit Hilfsmitteln (CAS)</span>') +
      (kind === 'abi' && item.be ? '<span class="badge badge-be">' + escapeHtml(String(item.be)) + ' BE</span>' : '') +
      (kind === 'abi' && item.afbRange ? '<span class="badge badge-afb">' + escapeHtml(item.afbRange) + '</span>' : '') +
      (kind === 'example'
        ? '<span class="badge badge-afb-' + (Number(item.afb) || 2) + '">AFB ' + ((Number(item.afb) || 2) === 1 ? 'I' : ((Number(item.afb) || 2) === 3 ? 'III' : 'II')) + '</span>'
        : '');

    const solvedBtn = document.createElement('button');
    solvedBtn.type = 'button';
    solvedBtn.className = 'task-solved-btn' + (solved ? ' active' : '');
    solvedBtn.textContent = solved ? '✓ Erledigt' : '○ Abhaken';
    solvedBtn.addEventListener('click', function () {
      solved = store.toggleTaskSolved(taskKey);
      card.classList.toggle('is-solved', solved);
      solvedBtn.classList.toggle('active', solved);
      solvedBtn.textContent = solved ? '✓ Erledigt' : '○ Abhaken';
      if (nodeId === activeModalNodeId) refreshExamplesTabCount(nodeId);
      if (typeof opts.onSolvedChange === 'function') opts.onSolvedChange(solved, taskKey);
    });
    metaWrap.appendChild(solvedBtn);

    head.appendChild(titleDiv);
    head.appendChild(metaWrap);
    card.appendChild(head);

    // Aufgabenstellung
    if (kind === 'abi') {
      if (item.intro) {
        const introEl = document.createElement('div');
        introEl.className = 'example-task';
        renderTextWithInlineMath(introEl, item.intro);
        card.appendChild(introEl);
      }
      if (item.introTex) {
        const iTex = document.createElement('div');
        iTex.className = 'latex-block';
        renderLatex(iTex, item.introTex, true);
        card.appendChild(iTex);
      }
      if (Array.isArray(item.subtasks) && item.subtasks.length) {
        const subList = document.createElement('div');
        subList.className = 'subtask-list';
        for (const st of item.subtasks) {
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
    } else {
      const taskEl = document.createElement('div');
      taskEl.className = 'example-task';
      renderTextWithInlineMath(taskEl, item.task);
      card.appendChild(taskEl);
      if (item.taskTex) {
        const tTex = document.createElement('div');
        tTex.className = 'latex-block';
        renderLatex(tTex, item.taskTex, true);
        card.appendChild(tTex);
      }
    }

    // Aktionsleiste: Schrittweises Aufdecken + Alles anzeigen (+ optionales Rechenfeld)
    const actionBar = document.createElement('div');
    actionBar.className = 'task-action-bar';

    const solPanel = document.createElement('div');
    solPanel.className = 'solution-panel';

    const rawSteps = kind === 'abi' ? (item.solutionSteps || []) : (item.steps || []);
    const stages = [];

    for (const step of rawSteps) {
      const sr = document.createElement('div');
      sr.className = 'step-row step-stage hidden-stage';
      const sl = document.createElement('div');
      sl.className = 'step-label';
      sl.textContent = step.label || '';
      const stex = document.createElement('div');
      stex.className = 'latex-block';
      renderLatex(stex, step.tex || '', true);
      sr.appendChild(sl);
      sr.appendChild(stex);
      solPanel.appendChild(sr);
      stages.push(sr);
    }

    if (!isHmf && item.casSolution) {
      const casWin = renderCalculatorWindow(item.casSolution, MG.state.casTool);
      if (casWin) {
        casWin.classList.add('step-stage', 'hidden-stage');
        solPanel.appendChild(casWin);
        stages.push(casWin);
      }
    }

    if (item.answerTex) {
      const ans = document.createElement('div');
      ans.className = 'latex-block step-stage hidden-stage';
      ans.style.borderColor = 'rgba(52, 211, 153, 0.45)';
      renderLatex(ans, String.raw`\text{Ergebnis: }\quad ` + item.answerTex, true);
      solPanel.appendChild(ans);
      stages.push(ans);
    }

    let revealedCount = 0;
    const totalStages = stages.length;

    const nextStepBtn = document.createElement('button');
    nextStepBtn.type = 'button';
    nextStepBtn.className = 'step-reveal-btn';

    const toggleAllBtn = document.createElement('button');
    toggleAllBtn.type = 'button';
    toggleAllBtn.className = 'step-reveal-all-btn';

    function syncRevealUI() {
      for (let i = 0; i < totalStages; i++) {
        stages[i].classList.toggle('hidden-stage', i >= revealedCount);
      }
      const anyOpen = revealedCount > 0;
      solPanel.classList.toggle('open', anyOpen);

      if (totalStages === 0) {
        nextStepBtn.style.display = 'none';
        toggleAllBtn.style.display = 'none';
      } else if (revealedCount >= totalStages) {
        nextStepBtn.disabled = true;
        nextStepBtn.textContent = '✓ Alle ' + totalStages + ' Schritte sichtbar';
        toggleAllBtn.textContent = kind === 'abi' ? 'Erwartungshorizont verbergen' : 'Lösungsweg verbergen';
      } else {
        nextStepBtn.disabled = false;
        nextStepBtn.textContent = '💡 Nächster Schritt (' + revealedCount + '/' + totalStages + ')';
        toggleAllBtn.textContent = (!isHmf && item.casSolution)
          ? ('Alle + ' + casName + ' anzeigen')
          : 'Alles anzeigen';
      }
      if (anyOpen && MG.latex.refreshOverflowHints) {
        MG.latex.refreshOverflowHints(solPanel);
      }
    }

    nextStepBtn.addEventListener('click', function () {
      if (revealedCount < totalStages) {
        revealedCount++;
        syncRevealUI();
      }
    });

    toggleAllBtn.addEventListener('click', function () {
      revealedCount = revealedCount >= totalStages ? 0 : totalStages;
      syncRevealUI();
    });

    actionBar.appendChild(nextStepBtn);
    actionBar.appendChild(toggleAllBtn);

    // Optionales Apple-Pencil-Karo-Rechenfeld (wird in Phase 3 aktiv)
    let padSlot = null;
    if (MG.scratchpad && typeof MG.scratchpad.createScratchpad === 'function') {
      const padBtn = document.createElement('button');
      padBtn.type = 'button';
      padBtn.className = 'step-reveal-all-btn scratchpad-toggle-btn';
      const hasStrokes = MG.scratchpad.getStrokeCount && MG.scratchpad.getStrokeCount(taskKey) > 0;
      padBtn.textContent = hasStrokes ? '✏ Rechenfeld ●' : '✏ Rechenfeld';
      padBtn.addEventListener('click', function () {
        if (!padSlot) {
          padSlot = MG.scratchpad.createScratchpad(taskKey, {
            onStrokeChange: function (count) {
              padBtn.textContent = count > 0 ? '✏ Rechenfeld ●' : '✏ Rechenfeld';
            }
          });
          card.insertBefore(padSlot, solPanel);
          padBtn.classList.add('active');
        } else {
          const visible = padSlot.style.display !== 'none';
          padSlot.style.display = visible ? 'none' : 'flex';
          padBtn.classList.toggle('active', !visible);
        }
      });
      actionBar.appendChild(padBtn);
    }

    syncRevealUI();
    card.appendChild(actionBar);
    card.appendChild(solPanel);
    return card;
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
      appendNotesSection(body, node);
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

      // Sektion 1: Eigenständige abiturähnliche Aufgaben (Teil A rechnerfrei / Teil B CAS)
      if (filteredAbi.length) {
        const abiHead = document.createElement('div');
        abiHead.className = 'section-heading';
        abiHead.innerHTML = '<span>Abiturähnliche Aufgaben (Niedersachsen-Stil)</span><span>' + filteredAbi.length + ' Aufgabe' + (filteredAbi.length > 1 ? 'n' : '') + '</span>';
        body.appendChild(abiHead);

        for (const task of filteredAbi) {
          body.appendChild(buildTaskCard({ kind: 'abi', task, nodeId: node.id }));
        }
      }

      // Sektion 2: Kompakte Übungsaufgaben direkt zum Thema
      if (filteredExamples.length) {
        const exHead = document.createElement('div');
        exHead.className = 'section-heading';
        exHead.style.marginTop = filteredAbi.length ? '8px' : '0';
        exHead.innerHTML = '<span>Kompakte Übungsaufgaben zum Thema</span><span>' + filteredExamples.length + ' Übung' + (filteredExamples.length > 1 ? 'en' : '') + '</span>';
        body.appendChild(exHead);

        allExamples.forEach(function (ex, originalIdx) {
          if (!filteredExamples.includes(ex)) return;
          body.appendChild(buildTaskCard({ kind: 'example', example: ex, nodeId: node.id, index: originalIdx }));
        });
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
    const modalFooter = document.getElementById('modal-footer');
    const focusPinBtn = document.getElementById('modal-focus-pin');
    const isTopic = node.level >= 3;

    statusGroup.style.display = isTopic ? 'inline-flex' : 'none';
    tabsBar.style.display = isTopic ? 'flex' : 'none';
    if (modalFooter) modalFooter.style.display = isTopic ? 'flex' : 'none';
    if (focusPinBtn) {
      focusPinBtn.style.display = node.level >= 2 ? 'inline-flex' : 'none';
      const pinned = store.isNodeFocused(nodeId);
      focusPinBtn.classList.toggle('active', pinned);
      focusPinBtn.textContent = pinned ? '★ Im Klausur-Fokus' : '☆ Klausur-Fokus';
    }

    if (isTopic) {
      const st = MG.state.progress[nodeId] || 'offen';
      document.querySelectorAll('#modal-status-group .status-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-status') === st);
      });

      refreshExamplesTabCount(nodeId);

      const nav = store.getSiblingTopicNav(nodeId);
      const prevBtn = document.getElementById('modal-prev-topic');
      const nextBtn = document.getElementById('modal-next-topic');
      const navInfo = document.getElementById('modal-nav-info');
      if (prevBtn) {
        prevBtn.disabled = !nav.prev;
        prevBtn.textContent = nav.prev ? ('‹ ' + nav.prev.title) : '‹ Anfang';
        prevBtn.setAttribute('data-target-id', nav.prev ? nav.prev.id : '');
      }
      if (nextBtn) {
        nextBtn.disabled = !nav.next;
        nextBtn.textContent = nav.next ? (nav.next.title + ' ›') : 'Ende ›';
        nextBtn.setAttribute('data-target-id', nav.next ? nav.next.id : '');
      }
      if (navInfo) {
        navInfo.textContent = (nav.chapterTitle ? (nav.chapterTitle + ' · ') : '') + 'Thema ' + nav.chapterIndex + '/' + nav.chapterTotal;
      }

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
    buildTaskCard,
    getActiveNodeId
  };
})();
