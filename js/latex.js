(function () {
  'use strict';

  const MG = (window.MatheGraph = window.MatheGraph || { data: { nodes: [], crossLinks: [], abiTasks: [] }, simulations: {} });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fallbackLatexToHtml(tex) {
    let s = escapeHtml(tex);
    s = s.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, function (_, inner) {
      return '(' + inner.replace(/\\\\/g, ', ').trim() + ')';
    });
    s = s.replace(/\\begin\{(gathered|aligned)\}|\\end\{(gathered|aligned)\}/g, '');
    s = s.replace(/\\\\(\[\d+pt\])?/g, '<br>');
    s = s.replace(/\\mathbb\{R\}/g, 'ℝ').replace(/\\mathbb\{N\}/g, 'ℕ').replace(/\\mathbb\{Z\}/g, 'ℤ').replace(/\\mathbb\{Q\}/g, 'ℚ');
    s = s.replace(/\\overrightarrow\{([^{}]+)\}/g, '$1⃗').replace(/\\vec\{([^{}]+)\}/g, '<span class="mf-vec">$1</span>');
    s = s.replace(/\\overline\{([^{}]+)\}/g, '<span style="text-decoration:overline">$1</span>');
    s = s.replace(/\\bar\{([^{}]+)\}/g, '<span style="text-decoration:overline">$1</span>');
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    s = s.replace(/\\(?:t|d)?frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="mf-frac"><span class="mf-num">$1</span><span class="mf-den">$2</span></span>');
    s = s.replace(/\\(?:t|d)?frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="mf-frac"><span class="mf-num">$1</span><span class="mf-den">$2</span></span>');
    s = s.replace(/\\binom\{([^{}]+)\}\{([^{}]+)\}/g, '($1 über $2)');
    s = s.replace(/\\int_([^{\s]+|\{[^{}]+\})\^([^{\s]+|\{[^{}]+\})/g, function (_, a, b) {
      return '∫<sub>' + a.replace(/[{}]/g, '') + '</sub><sup>' + b.replace(/[{}]/g, '') + '</sup>';
    });
    s = s.replace(/\\int/g, '∫').replace(/\\sum/g, '∑').replace(/\\lim/g, 'lim').replace(/\\ln/g, 'ln').replace(/\\sin/g, 'sin').replace(/\\cos/g, 'cos').replace(/\\tan/g, 'tan');
    s = s.replace(/\^\s*\\circ/g, '°').replace(/\\circ/g, '°').replace(/\\%/g, '%');
    s = s.replace(/\\cdot/g, ' · ').replace(/\\times/g, ' × ').replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\neq/g, '≠').replace(/\\approx/g, '≈').replace(/\\infty/g, '∞').replace(/\\hat\{=\}/g, '≙');
    s = s.replace(/\\Rightarrow|\\Longrightarrow/g, '⇒').replace(/\\Leftrightarrow|\\Longleftrightarrow/g, '⇔').replace(/\\rightarrow|\\to/g, '→').replace(/\\longleftrightarrow/g, '↔').replace(/\\in/g, '∈').replace(/\\notin/g, '∉');
    s = s.replace(/\\mid/g, '|').replace(/\\cap/g, '∩').replace(/\\cup/g, '∪').replace(/\\subset/g, '⊂').replace(/\\sphericalangle|\\angle/g, '∠').replace(/\\dots|\\ldots/g, '…');
    s = s.replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β').replace(/\\gamma/g, 'γ').replace(/\\varphi/g, 'φ').replace(/\\mu/g, 'μ').replace(/\\sigma/g, 'σ').replace(/\\pi/g, 'π').replace(/\\Delta/g, 'Δ').replace(/\\Phi/g, 'Φ').replace(/\\lambda/g, 'λ');
    s = s.replace(/\\left|\\right|\\middle|\\,|\\;|\\:|\\!|\\quad|\\qquad|\\Bigl|\\Bigr|\\bigl|\\bigr|\\Big|\\big/g, ' ');
    s = s.replace(/\\text\{([^{}]+)\}/g, '<span>$1</span>');
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9′'])/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');
    s = s.replace(/[{}]/g, '');
    return '<span class="math-fallback">' + s + '</span>';
  }

  function attachPanHandler(el) {
    if (!el || el._panBound) return;
    el._panBound = true;
    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    el.addEventListener('pointerdown', function (e) {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      dragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
    });

    el.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
    });

    const stop = function () { dragging = false; };
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointercancel', stop);
    el.addEventListener('pointerleave', stop);
  }

  function checkOverflowHint(el) {
    if (!el) return;
    const check = function () {
      const over = el.scrollWidth > el.clientWidth + 4;
      el.classList.toggle('is-overflowing', over);
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(check);
    } else {
      check();
    }
  }

  function normalizeLatex(tex) {
    return String(tex)
      .replace(/(\\,|\\;|\s)\^\s*\\circ/g, '$1\\text{°}')
      .replace(/^\^\s*\\circ/g, '\\text{°}')
      .replace(/\\widehat\{=\}/g, '\\mathrel{\\hat{=}}');
  }

  function renderLatex(el, tex, displayMode) {
    if (!el) return;
    if (!tex) { el.textContent = ''; return; }
    const cleanTex = normalizeLatex(tex);
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(cleanTex, el, { displayMode: !!displayMode, throwOnError: false, strict: false });
        attachPanHandler(el);
        checkOverflowHint(el);
        return;
      } catch (err) {
        /* fallback below */
      }
    }
    el.innerHTML = fallbackLatexToHtml(cleanTex);
    attachPanHandler(el);
    checkOverflowHint(el);
  }

  function renderTextWithInlineMath(el, text) {
    if (!el) return;
    const str = String(text || '');
    const parts = str.split(/(\$[^$]+\$)/g);
    el.innerHTML = '';
    for (const part of parts) {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const span = document.createElement('span');
        renderLatex(span, part.slice(1, -1), false);
        el.appendChild(span);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    }
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () { t.classList.remove('show'); }, 2300);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast((label || 'Text') + ' kopiert');
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast((label || 'Text') + ' kopiert');
    }
  }

  function refreshOverflowHints(rootEl) {
    if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
    rootEl.querySelectorAll('.latex-block').forEach(checkOverflowHint);
  }

  MG.latex = {
    escapeHtml,
    fallbackLatexToHtml,
    renderLatex,
    renderTextWithInlineMath,
    refreshOverflowHints,
    showToast,
    copyText
  };
})();
