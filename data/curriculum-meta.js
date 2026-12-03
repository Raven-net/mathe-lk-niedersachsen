(function () {
  'use strict';

  const MG = (window.MatheGraph = window.MatheGraph || {
    data: { nodes: [], crossLinks: [], abiTasks: [] },
    simulations: {}
  });

  MG.STORAGE_KEY = 'mathe_lk_nds_graph_v2';

  MG.CAT_META = {
    root:       { label: 'Mathematik LK', color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.55)', soft: 'rgba(251, 191, 36, 0.14)' },
    analysis:   { label: 'Analysis', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.50)', soft: 'rgba(56, 189, 248, 0.14)' },
    geometrie:  { label: 'Analytische Geometrie & Lin. Algebra', color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.50)', soft: 'rgba(167, 139, 250, 0.14)' },
    stochastik: { label: 'Stochastik', color: '#34d399', glow: 'rgba(52, 211, 153, 0.50)', soft: 'rgba(52, 211, 153, 0.14)' }
  };

  /* Anforderungsbereiche gelten je Aufgabe, niemals starr fuer ganze Kapitel. */
  MG.AFB_TASK_LABELS = {
    1: 'AFB I · Grundlagen',
    2: 'AFB II · Anwenden',
    3: 'AFB III · Transfer'
  };

  MG.makeCas = function (tiMenu, tiCmd, tiSyntax, tiIn, tiOut, tiNote, ggbCmd, ggbIn, ggbOut, ggbNote) {
    return {
      attribute: 'casTool',
      tiNspire: {
        label: 'TI-Nspire CX II-T CAS',
        menu: tiMenu,
        command: tiCmd,
        syntax: tiSyntax,
        sampleInput: tiIn,
        sampleOutput: tiOut,
        note: tiNote || 'Tipp: Funktionen mit ":=" speichern, um Folgezeilen kurz zu halten.'
      },
      geogebra: {
        label: 'GeoGebra CAS (vorbereitet)',
        menu: 'CAS-Ansicht / Eingabezeile',
        command: ggbCmd || tiCmd,
        syntax: ggbCmd || tiSyntax,
        sampleInput: ggbIn || tiIn,
        sampleOutput: ggbOut || tiOut,
        note: ggbNote || 'Vorbereitetes Lösungsattribut für den späteren Wechsel auf GeoGebra.'
      }
    };
  };

  MG.makeCasSol = function (tiLines, tiHint, ggbLines, ggbHint) {
    return {
      attribute: 'casSolution',
      tiNspire: {
        title: 'TI-Nspire CX II-T CAS · Eingabefenster',
        lines: tiLines,
        hint: tiHint || ''
      },
      geogebra: {
        title: 'GeoGebra CAS · Eingabefenster (Vorbereitung)',
        lines: ggbLines,
        hint: ggbHint || 'Gleiche Modellierung — syntaxangepasst für GeoGebra.'
      }
    };
  };

  MG.data.crossLinks = [
    { id: 'cl-1',  from: 'ana-hdi',          to: 'ana-ableitung',   label: 'Ableiten & Integrieren sind Umkehroperationen (F\' = f)' },
    { id: 'cl-2',  from: 'ana-integralfkt',  to: 'ana-kurven',      label: 'Nullstellen von f sind Extremstellen von Iₐ' },
    { id: 'cl-3',  from: 'ana-wachstum-exp', to: 'ana-exp',         label: 'Natürliche Basis e: f(t) = c·e^(kt)' },
    { id: 'cl-4',  from: 'ana-wachstum-log', to: 'ana-dgl',         label: 'Lösung der logistischen DGL f\' = k·f·(S−f)' },
    { id: 'cl-5',  from: 'ana-ln',           to: 'ana-umkehr',      label: 'ln(x) ist Umkehrfunktion der e-Funktion' },
    { id: 'cl-6',  from: 'ana-steckbrief',   to: 'geo-gauss',       label: 'Koeffizienten über LGS berechnen' },
    { id: 'cl-7',  from: 'geo-lage-gg',      to: 'geo-gauss',       label: 'Schnittpunkt über Lösen eines LGS' },
    { id: 'cl-8',  from: 'geo-skalar',       to: 'geo-winkel',      label: 'Schnittwinkel basieren auf dem Skalarprodukt' },
    { id: 'cl-9',  from: 'geo-normalen',     to: 'geo-abst-pe',     label: 'Normalenvektor bildet Basis der HNF' },
    { id: 'cl-10', from: 'geo-uebergang',    to: 'sto-bedingt',     label: 'Übergangsmatrix enthält bedingte Wahrscheinlichkeiten' },
    { id: 'cl-11', from: 'sto-dichte',       to: 'ana-hdi',         label: 'Wahrscheinlichkeit als Integral der Dichtefunktion' },
    { id: 'cl-12', from: 'sto-gauss',        to: 'ana-exp',         label: 'Glockenkurve nutzt e^(−z²/2), Wendepunkte μ ± σ' },
    { id: 'cl-13', from: 'sto-moivre',       to: 'sto-bernoulli',   label: 'Stetige Näherung der Binomialverteilung für σ > 3' },
    { id: 'cl-14', from: 'sto-konfidenz',    to: 'sto-sigma',       label: 'Vertrauensintervalle über Sigma-Umgebungen' }
  ];
})();
