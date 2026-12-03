# Mathematik LK · Niedersachsen (eA) — Interaktiver Wissensgraph

Interaktive, dunkel gestaltete Wissenslandkarte für den **Mathematik-Leistungskurs (erhöhtes Anforderungsniveau, eA)** nach dem niedersächsischen Kerncurriculum — optimiert für **Desktop, Touchscreen-Laptops und Schul-iPads**.

## Funktionen im Überblick

- **74 Themenknoten & 14 Querverbindungen**: Radial-Graph vom Zentrum *Mathematik LK* in die drei Sachgebiete **Analysis**, **Analytische Geometrie & Lineare Algebra** und **Stochastik**, inklusive kontextbezogener Querverbindungen (*Fokus / Alle / Aus*).
- **Kontextabhängige dynamische Masken**:
  - **Ebene 0 (`Mathematik LK`)**: Curriculum-Dashboard mit Fortschritt je Sachgebiet.
  - **Ebene 1 & 2 (Sachgebiete & Unterkapitel)**: Strukturierte Kapitel- und Themen-Kataloge mit Status-, Simulations- und Aufgaben-Markern.
  - **Ebene 3 (Einzelthemen)**: Dynamische Tabs (*Überblick & Formeln*, *Aufgaben & CAS*, sowie *Interaktive Simulation*, sofern für das Thema vorhanden).
- **Flexible Anforderungsbereiche (AFB I–III)**: AFB-Niveaus sind direkt den einzelnen Übungsaufgaben zugeordnet (nicht starr ganzen Kapiteln) und im Aufgaben-Tab filterbar.
- **Sauberes LaTeX & TI-Nspire CAS / GeoGebra**: Formeln über KaTeX (mit Offline-Fallback) mehrzeilig und ohne störende Scrollbalken dargestellt; Aufgabenlösungen zeigen ein visuelles **TI-Nspire CX II-T CAS Eingabefenster** (auf vorbereitetes **GeoGebra CAS** umschaltbar).
- **9 Interaktive JavaScript-/Canvas-Simulationen**:
  1. Funktionsklassen, Transformationen & Umkehrfunktion (`functions`)
  2. Hauptsatz (HDI) & Integralfunktion (`hdi`)
  3. 3D-Rotationskörper um die x-Achse (`rotation`)
  4. Ableitungsbegriff (Sekante → Tangente) & Kurvendiskussion (`tangent`)
  5. Wachstumsmodelle & Richtungsfeld (`growth`)
  6. Interaktiver 3D-Vektorraum $\mathbb{R}^3$ (`vectors3d`)
  7. Übergangsmatrizen & Markow-Ketten (`matrices`)
  8. Binomialverteilung & Moivre-Laplace (`binomial`)
  9. Gauß’sche Normalverteilung & $\sigma$-Regeln (`normal`)
- **iPad- & Multi-Touch-Optimierung**: Echtes 2-Finger-Pinch-Zoom & Pan direkt im Graphen ohne Browser-Seitenzoom sowie per Finger drehbare 3D-Simulationen.
- **Erweiterbar**: Integrierter `+ Knoten`-Editor (`localStorage`), Lernfortschrittsbalken sowie JSON-Export/-Import.

## Projektstruktur

```text
├── index.html                   # Einstiegspunkt (auch direkt per file:// nutzbar)
├── mathe-lk-niedersachsen.html  # Weiterleitung auf index.html
├── css/
│   ├── base.css                 # Obsidian-Design, HUD, iPad-Touch-Regeln
│   └── modals.css               # Dynamische Masken, CAS-Fenster, Simulationen
├── data/
│   ├── curriculum-meta.js       # Kategorien, CAS-Helfer, Querverbindungen
│   ├── analysis.js              # Root + Analysis-Knoten
│   ├── geometrie.js             # Geometrie & Lineare Algebra
│   ├── stochastik.js            # Stochastik
│   └── abitur-index.js          # Schnittstelle für Abituraufgaben-Verknüpfungen
├── js/
│   ├── latex.js                 # KaTeX-Renderer + Offline-Fallback
│   ├── state.js                 # Zustand, Filter & localStorage-Persistenz
│   ├── layout.js                # Radial-Sektor-Layout & Kollisionsauflösung
│   ├── graph-canvas.js          # HiDPI Canvas-Engine & Arc-Kameraflug
│   ├── gestures.js              # iPad Multi-Touch 2-Finger-Pinch & Pan
│   ├── modal-views.js           # 4 kontextabhängige Modal-Ansichten
│   └── app.js                   # HUD, Suche (Strg+K), Editor & JSON-Manager
└── simulations/
    ├── sim-helpers.js           # HiDPI & mathematische Hilfsfunktionen
    ├── sim-analysis.js          # functions, hdi, rotation, tangent, growth
    ├── sim-geometrie.js         # vectors3d, matrices
    └── sim-stochastik.js        # binomial, normal
```

## Hosting über GitHub Pages

Das Projekt benötigt keinen Build-Schritt:
1. Auf GitHub unter **Settings → Pages** als Quelle **Deploy from a branch** wählen.
2. Branch **`main`** und Ordner **`/ (root)`** auswählen und speichern.
3. Nach wenigen Sekunden ist die Seite über die GitHub-Pages-URL für alle Schülerinnen und Schüler (auch direkt auf dem iPad) erreichbar.

## Hinweis zu `Abiturklausuren/`

Aus Urheberrechtsgründen ist der Ordner `Abiturklausuren/` (offizielle Prüfungsaufgaben und Erwartungshorizonte) über `.gitignore` vom öffentlichen Repository ausgeschlossen. Lokal oder auf einem geschützten Schulserver können die PDFs im Verzeichnis `Abiturklausuren/` abgelegt werden, um die verknüpften PDF-Links in `data/abitur-index.js` direkt zu öffnen.
