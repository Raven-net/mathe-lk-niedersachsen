# Mathematik LK · Niedersachsen (eA) — Interaktiver Wissensgraph

Interaktive Wissenslandkarte für den **Mathematik-Leistungskurs (erhöhtes Anforderungsniveau, eA)** nach dem niedersächsischen Kerncurriculum — mit umschaltbarem **Dunkel- und Hell-Modus** und Optimierung für **Desktop, Touchscreen-Laptops und Schul-iPads**.

## Funktionen im Überblick

- **74 Themenknoten & 14 Querverbindungen**: Radial-Graph vom Zentrum *Mathematik LK* in die drei Sachgebiete **Analysis**, **Analytische Geometrie & Lineare Algebra** und **Stochastik**, inklusive kontextbezogener Querverbindungen (*Fokus / Alle / Aus*).
- **Dunkel- & Hell-Modus**: Umschalter direkt oben rechts im HUD (`☀ Hell` / `☾ Dunkel`) für Graph, Formeln, CAS-Fenster und alle Simulationen.
- **Kontextabhängige dynamische Masken**:
  - **Ebene 0 (`Mathematik LK`)**: Curriculum-Dashboard mit Fortschritt, **Klausur-Fokus-Paketen** (inkl. teilbarem `?fokus=...`-Link für Kurse), Schnellstart zum **Klausur-Mix** und Übersicht offener Unterrichtsfragen.
  - **Ebene 1 & 2 (Sachgebiete & Unterkapitel)**: Vertiefte Fachüberblicke mit Leitideen, Entscheidungsregeln, Formeln, Kompetenzen und Themen-Katalog (inkl. erledigter Aufgaben und Notiz-/Frage-Markern).
  - **Ebene 3 (Einzelthemen)**: Dynamische Tabs (*Überblick & Formeln*, *Aufgaben*, sowie *Interaktive Simulation*, sofern für das Thema vorhanden) mit Vor-/Zurück-Navigation zwischen Themen im Modal-Footer.
- **Klausurvorbereitung, schrittweises Üben & iPad-Workflow**:
  - **Klausur-Mix ohne Themen-Spoiler** (`js/exam-trainer.js`): Zufallsauswahl gemischter oder gezielt gefilterter Aufgaben mit optionalem Timer und aufdeckbarem Themen-Tipp.
  - **Schrittweise Musterlösungen & Einzelabhaken**: Alle Aufgaben lassen sich Schritt für Schritt aufdecken (`💡 Nächster Schritt`) und einzeln abhaken (`✓ Erledigt`).
  - **Apple-Pencil-Karo-Rechenfeld** (`js/scratchpad.js`): Ausklappbares Karopapier direkt unter jeder Aufgabe mit Farben, Strich-Radierer, Handballenerkennung (*Nur Apple Pencil*) und Höhenumschaltung.
  - **Lernstand-Filter & Eigene Notizen**: Im Graph direkt nach *Offen*, *In Arbeit*, *Verstanden* sowie *★ Klausur-Fokus* filtern und je Thema persönliche Notizen oder offene Fragen (`?`) festhalten.
- **Abiturähnliche Aufgaben (Teil A & Teil B) & kompakte Übungsaufgaben**:
  - **54 eigenständige, am Niedersachsen-Abitur orientierte Aufgaben** (27 × **Teil A · Rechnerfrei** ohne CAS-Hilfsmittel und 27 × **Teil B · Mit Hilfsmitteln** inklusive strukturiertem Erwartungshorizont sowie **TI-Nspire CX II-T CAS** / **GeoGebra CAS**-Eingabefenstern).
  - **82 kompakte Übungsaufgaben** direkt zu allen **57 Einzelthemen**, gemeinsam mit den Abiturtrainings filterbar nach Prüfungsteil (*Alle*, *Teil A · Rechnerfrei*, *Teil B · Mit Hilfsmitteln*) sowie *AFB I–III*.
- **Saubere Formeldarstellung**: Formeln über KaTeX (mit Offline-Fallback) mehrzeilig und ohne störende Scrollbalken dargestellt; mehrschrittige CAS-Lösungen stehen übersichtlich Zeile für Zeile.
- **15 Interaktive JavaScript-/Canvas-Simulationen (mit festem Koordinatenursprung)**:
  1. Funktionsklassen, Transformationen & Umkehrfunktion (`functions`)
  2. Hauptsatz (HDI) & Integralfunktion (`hdi`)
  3. 3D-Rotationskörper um die x-Achse (`rotation`)
  4. Ableitungsbegriff (Sekante → Tangente) & Kurvendiskussion (`tangent`)
  5. Wachstumsmodelle & Richtungsfeld (`growth`)
  6. Funktionenscharen & Ortskurve der Extrempunkte (`scharen`)
  7. Extremwertprobleme unter Nebenbedingung (`extremwert`)
  8. Interaktiver 3D-Vektorraum $\mathbb{R}^3$ (`vectors3d`)
  9. Übergangsmatrizen & Markow-Ketten (`matrices`)
  10. 3D-Geraden: Windschiefheit, Minimalabstand & Punkt–Gerade (`lines3d`)
  11. Binomialverteilung & Moivre-Laplace (`binomial`)
  12. Gauß’sche Normalverteilung & $\sigma$-Regeln (`normal`)
  13. Bedingte Wahrscheinlichkeit, Einheitsquadrat & Satz von Bayes (`bayes`)
  14. Signifikanztest, Ablehnungsbereich & $\alpha$-/$\beta$-Fehler (`hyptest`)
  15. Konfidenzintervalle & Stichproben-Überdeckung (`confidence`)
- **iPad- & Multi-Touch-Optimierung**: Echtes 2-Finger-Pinch-Zoom & Pan direkt im Graphen ohne Browser-Seitenzoom sowie per Finger drehbare 3D-Simulationen.
- **21-Punkte-Handgesten-Steuerung (MediaPipe)**: Optionale Eingabeauswahl zum Start (*Touch & Maus* vs. *Handgesten-Steuerung*) sowie jederzeitiger Wechsel im HUD (`✋ Handgesten` oder Taste `H`). Mit 1× Daumen-Zeigefinger-Pinch lassen sich Themen öffnen, verschieben, Listen scrollen, Schieberegler bedienen, 3D-Simulationen drehen und ins Karo-Rechenfeld zeichnen; 2× Pinch zoomt und verschiebt den Graphen (inkl. wählbarem PiP-/AR-Kamerahintergrund).

## Projektstruktur

```text
├── index.html                   # Einstiegspunkt (auch direkt per file:// nutzbar)
├── mathe-lk-niedersachsen.html  # Weiterleitung auf index.html
├── css/
│   ├── base.css                 # Obsidian-Design, HUD, iPad-Touch-Regeln
│   ├── modals.css               # Dynamische Masken, CAS-Fenster, Simulationen
│   └── hand-tracking.css        # Start-Auswahl, Hand-Dock, PiP/AR & Overlay-Styles
├── data/
│   ├── curriculum-meta.js       # Kategorien, CAS-Helfer, Querverbindungen
│   ├── analysis.js              # Root + Analysis-Knoten
│   ├── geometrie.js             # Geometrie & Lineare Algebra
│   ├── stochastik.js            # Stochastik
│   └── abitur-tasks.js          # 54 eigenständige abiturähnliche Aufgaben (Teil A / B)
├── js/
│   ├── latex.js                 # KaTeX-Renderer + Offline-Fallback
│   ├── state.js                 # Zustand, Filter & localStorage-Persistenz
│   ├── layout.js                # Radial-Sektor-Layout & Kollisionsauflösung
│   ├── graph-canvas.js          # HiDPI Canvas-Engine & Arc-Kameraflug
│   ├── gestures.js              # iPad Multi-Touch 2-Finger-Pinch & Pan
│   ├── hand-tracking.js         # MediaPipe 21-Punkte-Handtracking & Gestensteuerung
│   ├── scratchpad.js            # Apple-Pencil-Karo-Rechenfeld (Palm Rejection)
│   ├── modal-views.js           # 4 kontextabhängige Masken, Aufgabenkarten & Notizen
│   ├── exam-trainer.js          # Klausur-Mix ohne Themen-Spoiler & Timer
│   └── app.js                   # HUD, Suche, Fokus-Links & Interaktion
└── simulations/
    ├── sim-helpers.js           # HiDPI, Theme-Palette & feste Koordinatengitter
    ├── sim-analysis.js          # functions, hdi, rotation, tangent, growth, scharen, extremwert
    ├── sim-geometrie.js         # vectors3d, matrices, lines3d
    └── sim-stochastik.js        # binomial, normal, bayes, hyptest, confidence
```

## Hosting über GitHub Pages

Das Projekt benötigt keinen Build-Schritt:
1. Auf GitHub unter **Settings → Pages** als Quelle **Deploy from a branch** wählen.
2. Branch **`main`** und Ordner **`/ (root)`** auswählen und speichern.
3. Nach wenigen Sekunden ist die Seite über die GitHub-Pages-URL für alle Schülerinnen und Schüler (auch direkt auf dem iPad) erreichbar.
