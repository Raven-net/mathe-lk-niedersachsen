(function () {
  'use strict';
  const MG = window.MatheGraph;

  /* Automatisch aus Abiturklausuren/ (2014-2025) verknuepfte Originalklausuren & Erwartungshorizonte */
  MG.data.abiTasks = [
  {
    "id": "abi-2025-TeilA-1",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P1",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Extremstelle",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-2",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P2",
    "focus": "Integralrechnung — Kontext: Wert, Integrals",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-3",
    "nodeId": "ana-umkehr",
    "nodeIds": [
      "ana-umkehr"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q1",
    "focus": "Kontext: Funktionen, Umkehrfunktion, Koordinatenursprung",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-4",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q2",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Weisen, Aussage",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-5",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Kontext: Schnittpunkte, Koordinatenachsen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-6",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Integralrechnung — Kontext: Funktionen, Skalieren, Achse",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-7",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kontext: Vierfeldertafel, Merkmale, Tragen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-8",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q1 (Nachschreibtermin)",
    "focus": "Kontext: Region, Tiere, Diese, Tierpopulation",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-9",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q2 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Tangente, Steigung, Funktionsgleichung, Abhängigkeit",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-10",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P1",
    "focus": "Integralrechnung — Kontext: Stammfunktion, Nullstellen",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-11",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P2",
    "focus": "Integralrechnung, Funktionenscharen — Kontext: Funktionen, Wert, Abhängigkeit, Inhalt",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-12",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q1",
    "focus": "Kurvendiskussion — Kontext: Zahl, Tangente",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-13",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q2",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Zahl, Koordinatenursprung, Tangente, Zudem",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-14",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q5",
    "focus": "Kontext: Mittelpunkte, Seitenflächen, Würfels, Oktaeders",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-15",
    "nodeId": "ana-umkehr",
    "nodeIds": [
      "ana-umkehr"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Integralrechnung — Kontext: Inhalt, Fläche, Entscheiden, Umkehrfunktion",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-16",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Ableitungsfunktion, Tiefpunkt, Kreuzen, Aussagen",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-17",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q1 (Nachschreibtermin)",
    "focus": "Kontext: Intervall",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-18",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q2 (Nachschreibtermin)",
    "focus": "Funktionenscharen — Kontext: Funktionen, Ermitteln, Anzahl, Nullstellen",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-19",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Tangente",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-20",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kontext: Funktionen, Skalieren, Achsen, Koordinatensystems",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-21",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Verkettung",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-22",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Kontext: Verteilungsfunktion, Kenngrößen",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-23",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P1",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Nullstellen, Flächenstück, Achse, Inhalt",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-24",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P2",
    "focus": "Kurvendiskussion — Kontext: Nullstelle, Tangente, Schnittpunkt, Achse",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-25",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P3",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Extrempunkte",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-26",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P4",
    "focus": "Kontext: Behälter, Kugeln, Zahl, Zweimal",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-27",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P1",
    "focus": "Kurvendiskussion — Kontext: Extremstellen, Nullstellen",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-28",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P2",
    "focus": "Integralrechnung — Kontext: Funktionen, Stammfunktion, Wert, Integrals",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-29",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P3",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Tangente, Steigung, Schnittstelle",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-30",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Jeder, Wendepunkte, Nullstellen",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-31",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kontext: Erläutern, Skizze, Bedeutung",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-32",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kontext: Funktionsgraphen",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-33",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P1",
    "focus": "Kurvendiskussion — Kontext: Zahl, Ableitungsfunktion",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-34",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P2",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Tangenten, Schnittpunkten, Achse, Koordinatenursprung",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-35",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P3",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Achse, Koordinatenursprungs, Beide",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-36",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P6",
    "focus": "Kontext: Behälter, Kugeln, Kugel, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-37",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Tangente, Stelle, Wert, Inhalt",
    "url": "Abiturklausuren/eA/2020/2020MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-38",
    "nodeId": "ana-wachstum-log",
    "nodeIds": [
      "ana-wachstum-log",
      "ana-wachstum-exp"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Wachstumsmodelle — Kontext: Wachstumsprozess, Betrachtungsbeginn, Wachstumsgeschwindigkeit",
    "url": "Abiturklausuren/eA/2020/2020MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-39",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Funktionenscharen — Kontext: Funktionenschar, Entscheiden, Betrachtung, Nullstellen",
    "url": "Abiturklausuren/eA/2020/2020MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-40",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P1",
    "focus": "Integralrechnung — Kontext: Nullstelle, Weisen, Stammfunktion",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-41",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P2",
    "focus": "Kurvendiskussion — Kontext: Weisen, Funktionen, Tangente",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-42",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P3",
    "focus": "Funktionenscharen, Kurvendiskussion — Kontext: Funktionen, Achse, Parameterwert, Koordinate",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-43",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kontext: Glücksspiel, Spieler, Einsatz, Anschließend",
    "url": "Abiturklausuren/eA/2019/2019MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-44",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Wert, Extrempunkt, Koordinate",
    "url": "Abiturklausuren/eA/2019/2019MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-45",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Kontext: Rein innermathematisch",
    "url": "Abiturklausuren/eA/2019/2019MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-46",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Extrempunkt, Tiefpunkt, Achse, Koordinate",
    "url": "Abiturklausuren/eA/2019/2019MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-47",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P3",
    "focus": "Integralrechnung — Kontext: Nullstellen, Achse, Weiterhin",
    "url": "Abiturklausuren/eA/2019/2019MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-48",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P5",
    "focus": "Kurvendiskussion — Kontext: Ableitungsfunktion, Extrempunkt",
    "url": "Abiturklausuren/eA/2019/2019MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-49",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Ableitung, Stellen, Funktionswert",
    "url": "Abiturklausuren/eA/2018/2018MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-50",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Achse, Punkten",
    "url": "Abiturklausuren/eA/2018/2018MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-51",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Intervall, Nullstellen",
    "url": "Abiturklausuren/eA/2018/2018MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-52",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P1",
    "focus": "Kurvendiskussion — Kontext: Wendepunkt, Tangente, Steigung",
    "url": "Abiturklausuren/eA/2018/2018MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-53",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P2",
    "focus": "Kurvendiskussion — Kontext: Achse, Punkten",
    "url": "Abiturklausuren/eA/2018/2018MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-54",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P3",
    "focus": "Kurvendiskussion — Kontext: Funktionen, Intervall, Nullstellen",
    "url": "Abiturklausuren/eA/2018/2018MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-55",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P1",
    "focus": "Kontext: Terme, Beschreiben, Bedeutung, Bezug",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-56",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P2",
    "focus": "Funktionenscharen — Kontext: Funktionenschar, Lösung",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-57",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P3",
    "focus": "Kurvendiskussion — Kontext: Tangente",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-58",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P5",
    "focus": "Kontext: Rohrleitung, Ursprung, Richtung, Streben",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-59",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Integralrechnung — Kontext: Stammfunktion",
    "url": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-60",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Ermitteln, Tangente",
    "url": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-61",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Ableitung, Diese, Abbildungen",
    "url": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-62",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P1",
    "focus": "Kontext: Messstation, Zeitraum, Anzahl, Pollen",
    "url": "Abiturklausuren/eA/2017/2017MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-63",
    "nodeId": "ana-ableitung",
    "nodeIds": [
      "ana-ableitung",
      "ana-kurven"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P2",
    "focus": "Kurvendiskussion — Kontext: Ermitteln, Nullstelle, Tangente, Koordinatenachsen",
    "url": "Abiturklausuren/eA/2017/2017MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-64",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P3",
    "focus": "Integralrechnung — Kontext: Nullstellen, Achse, Flächenstück, Wert",
    "url": "Abiturklausuren/eA/2017/2017MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2016-TeilA-65",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2016 · Aufgabe P1",
    "focus": "Kontext: Funktionen, Nullstellen, Wert",
    "url": "Abiturklausuren/eA/2016/2016MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2016-TeilA-66",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2016 · Aufgabe P2",
    "focus": "Kontext: Wert, Übergang, Parabel",
    "url": "Abiturklausuren/eA/2016/2016MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2016-TeilA-67",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2016 · Aufgabe P3",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Wert, Tangente, Weisen",
    "url": "Abiturklausuren/eA/2016/2016MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2016-TeilA-68",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2016 · Aufgabe P5",
    "focus": "Kontext: Würfel, Würfels, Zeichnen, Koordinatenachsen",
    "url": "Abiturklausuren/eA/2016/2016MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-69",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Funktionenscharen — Kontext: Funktionenschar, Achse, Stellen",
    "url": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-70",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Kontext: Funktionen",
    "url": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-71",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P1",
    "focus": "Kurvendiskussion — Kontext: Funktionen",
    "url": "Abiturklausuren/eA/2015/2015MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-72",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P2",
    "focus": "Funktionenscharen, Kurvendiskussion — Kontext: Wert",
    "url": "Abiturklausuren/eA/2015/2015MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-73",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P3",
    "focus": "Kontext: Wintersportart, Biathlon, Schießeinlage, Scheiben",
    "url": "Abiturklausuren/eA/2015/2015MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-74",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P5",
    "focus": "Kontext: Zeitpunkt, Anbieter, Kunden, Jahr",
    "url": "Abiturklausuren/eA/2015/2015MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2014-TeilA-75",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2014 · Aufgabe P1",
    "focus": "Kontext: Wert, Lage",
    "url": "Abiturklausuren/eA/2014/2014MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2014-TeilA-76",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2014 · Aufgabe P2",
    "focus": "Integralrechnung — Kontext: Beschreiben, Verlauf, Stammfunktion, Bereich",
    "url": "Abiturklausuren/eA/2014/2014MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2014-TeilA-77",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2014 · Aufgabe P3",
    "focus": "Integralrechnung — Kontext: Nullstellen, Stammfunktion",
    "url": "Abiturklausuren/eA/2014/2014MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2014-TeilA-78",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2014 · Aufgabe P4",
    "focus": "Integralrechnung — Kontext: Urne, Kugeln, Zufallsexperiment, Kugel",
    "url": "Abiturklausuren/eA/2014/2014MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-79",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P4",
    "focus": "Analytische Geometrie mit Ebenen, Würfel — Kontext: Würfel, Kantenlänge, Drei, Seitenflächen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-80",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q5",
    "focus": "Kontext: Zahl, Wert, Beurteilen, Aussage",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-81",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q6",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Ebenen, Koordinatenebene",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-82",
    "nodeId": "geo-lage-gg",
    "nodeIds": [
      "geo-lage-gg",
      "geo-geraden"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Geraden, Wert",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-83",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q5 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Rein innermathematisch",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-84",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q6 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Geraden, Gleichungen, Spiegelung, Schnittpunkt",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-85",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P4",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Skalarprodukt — Kontext: Parallelogramms, Diagonalen, Verschiebt, Achse",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-86",
    "nodeId": "geo-lage-gg",
    "nodeIds": [
      "geo-lage-gg",
      "geo-geraden"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q6",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Zeichenebene, Geraden",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-87",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Dreieck, Flächeninhalt, Dreiecks",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-88",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q5 (Nachschreibtermin)",
    "focus": "Abstandsberechnungen — Kontext: Lage, Folgenden",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-89",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q6 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Skalarprodukt — Kontext: Nennen, Bedeutung, Wertes, Ebenengleichung",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-90",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Winkel",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-91",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P6 (Nachschreibtermin)",
    "focus": "Pyramide — Kontext: Pyramide, Spitze, Schnittpunkt, Diagonalen",
    "url": "Abiturklausuren/eA/2023/2023MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-92",
    "nodeId": "geo-lage-gg",
    "nodeIds": [
      "geo-lage-gg",
      "geo-geraden"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P5",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Geraden",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2023-TeilA-93",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2023 · Aufgabe P6",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Dreieck, Eigenschaften, Kathete, Dreiecks",
    "url": "Abiturklausuren/eA/2023/2023MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-94",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P4",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen — Kontext: Wird, Koordinatenform",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-95",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P6",
    "focus": "Kugel — Kontext: Spiel, Behälter, Kugeln, Dafür",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-96",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Winkel im Raum — Kontext: Dreiecks, Länge, Vektors, Dreieck",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-97",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P6 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Koordinatengleichung",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-98",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P4",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Punktes",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-99",
    "nodeId": "geo-lage-ge",
    "nodeIds": [
      "geo-lage-ge",
      "geo-spuren"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P2 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Projektionen — Kontext: Sonne, Turm, Schatten, Vektor",
    "url": "Abiturklausuren/eA/2020/2020MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-100",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P5",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Lichtstrahl, Richtung, Licht, Spiegel",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-101",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe beschriebene",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Verlauf, Lichtes, Koordinatenform",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-102",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Wettersonde, Fallschirm, Bahn, Abständen",
    "url": "Abiturklausuren/eA/2019/2019MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-103",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P1",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Ebenen, Punktes",
    "url": "Abiturklausuren/eA/2019/2019MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-104",
    "nodeId": "geo-lage-gg",
    "nodeIds": [
      "geo-lage-gg",
      "geo-geraden"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P4",
    "focus": "Kontext: Parabel, Geradenschar, Geraden, Schnittpunkte",
    "url": "Abiturklausuren/eA/2019/2019MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-105",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Kontext: Rein innermathematisch",
    "url": "Abiturklausuren/eA/2018/2018MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-106",
    "nodeId": "geo-lage-gg",
    "nodeIds": [
      "geo-lage-gg",
      "geo-geraden"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P5",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Geraden, Schnittpunkts",
    "url": "Abiturklausuren/eA/2018/2018MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-107",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Winkel im Raum — Kontext: Hauswand, Fahnenstange, Stabilisierung, Länge",
    "url": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-108",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P5",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Schnittpunkt, Achse, Koordinatenursprung, Dreiecks",
    "url": "Abiturklausuren/eA/2017/2017MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-109",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Abstandsberechnungen — Kontext: Ursprung, Abstand",
    "url": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-110",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Winkel im Raum — Kontext: Prisma, Weisen, Grundfläche, Dreieck",
    "url": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-111",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P4",
    "focus": "Abstandsberechnungen — Kontext: Abstand",
    "url": "Abiturklausuren/eA/2015/2015MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2014-TeilA-112",
    "nodeId": "geo-uebergang",
    "nodeIds": [
      "geo-uebergang"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2014 · Aufgabe P5",
    "focus": "Matrizen — Kontext: Vektor, Produkt, Vektoren",
    "url": "Abiturklausuren/eA/2014/2014MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-113",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe P3",
    "focus": "Binomialverteilung, Erwartungswert — Kontext: Parametern, Wahrscheinlichkeitsverteilung, Entscheiden, Aussage",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-114",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q3",
    "focus": "Binomialverteilung, Erwartungswert — Kontext: Parametern, Erwartungswert",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-115",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q4",
    "focus": "Kontext: Würfel, Seiten, Produkt",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-116",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q3 (Nachschreibtermin)",
    "focus": "Erwartungswert — Kontext: Flächen, Würfel, Buchstaben, Fläche",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilA-117",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2025 · Aufgabe Q4 (Nachschreibtermin)",
    "focus": "Kontext: Glücksrad, Sektoren, Sektor, Zahl",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-118",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P3",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Glücksrad, Sektoren, Farbe, Blau",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-119",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q3",
    "focus": "Normalverteilung — Kontext: Wahrscheinlichkeiten, Näherungswert",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-120",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q4",
    "focus": "Kontext: Tetraeder, Seiten, Beim, Werfen",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-121",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe P3 (Nachschreibtermin)",
    "focus": "Binomialverteilung — Kontext: Klasse, Kinder, Instrument, Latein",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-122",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q3 (Nachschreibtermin)",
    "focus": "Kontext: Beim, Würfeln, Würfel, Augenzahl",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2024-TeilA-123",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2024 · Aufgabe Q4 (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Erwartungswert, Standardabweichung, Dichtefunktion",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_A_EWH.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2022-TeilA-124",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2022 · Aufgabe P5",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Dichtefunktion, Wahrscheinlichkeit, Wert, Intervall",
    "url": "Abiturklausuren/eA/2022/2022MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MathePflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-125",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Maschine, Metallstifte, Erfahrung, Stifte",
    "url": "Abiturklausuren/eA/2021/2021MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2021-TeilA-126",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2021 · Aufgabe P5",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Parametern, Erwartungswert, Standardabweichung",
    "url": "Abiturklausuren/eA/2021/2021MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-127",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P1 (Nachschreibtermin)",
    "focus": "Kontext: Küche, Kannen, Kaffee, Frühstückstisch",
    "url": "Abiturklausuren/eA/2020/2020MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2020-TeilA-128",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2020 · Aufgabe P4",
    "focus": "Kontext: Überprüfungen, Kleinstadt, Viertel, Radfahrenden",
    "url": "Abiturklausuren/eA/2020/2020MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2019-TeilA-129",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2019 · Aufgabe P2",
    "focus": "Kontext: Glücksrad, Sektoren, Einer",
    "url": "Abiturklausuren/eA/2019/2019MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-130",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Kontext: Bernoulli, Experiment, Trefferwahrscheinlichkeit, Anzahl",
    "url": "Abiturklausuren/eA/2018/2018MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachPflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-131",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P4",
    "focus": "Binomialverteilung, Erwartungswert — Kontext: Abbildungen, Wahrscheinlichkeitsverteilung",
    "url": "Abiturklausuren/eA/2018/2018MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2018-TeilA-132",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2018 · Aufgabe P4",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Dichtefunktion, Standardabweichung, Wahrscheinlichkeit, Ereignisses",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_PflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-133",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P4 (Nachschreibtermin)",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Histogramm, Versuche, Erfolgswahrscheinlichkeit, Deren",
    "url": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachPflichtEA_Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2017-TeilA-134",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2017 · Aufgabe P4",
    "focus": "Kontext: Glücksrad, Sektoren, Diese, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2017/2017MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2016-TeilA-135",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2016 · Aufgabe P4",
    "focus": "Binomialverteilung — Kontext: Basketballspieler, Freiwürfe, Anzahl, Treffer",
    "url": "Abiturklausuren/eA/2016/2016MathePflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MathePflichtEALehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2015-TeilA-136",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil A (hilfsmittelfrei)",
    "title": "2015 · Aufgabe P5 (Nachschreibtermin)",
    "focus": "Erwartungswert — Kontext: Zufallsexperiment, Wahrscheinlichkeitsverteilung, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachPflichtEA Lehrer.pdf",
    "afbRange": "AFB I–II"
  },
  {
    "id": "abi-2025-TeilB-137",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 1A",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionen, Wert, Nullstellen; Zuflussrate, Zeitraum, Intervall, Wendestellen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-138",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-hdi"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 1B",
    "focus": "Kurvendiskussion — Kontext: Einige, Häuser, Dachfenster, Form; Fenster, Fledermausgaube, Rand, Fensterscheiben",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-139",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kontext: Längsschnitt, Wesertunnels, Niedersachsen, Trogstrecken; Richtlinie, Gefälle, Fahrbahn, Tunneln",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-140",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Kontext: Videoplattform, Videokanal, Änderungsrate, Anzahl; Folgenden, Zeitpunkt, Monaten, Beobachtungsbeginn",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-141",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 1A",
    "focus": "Funktionenscharen, Kurvendiskussion — Kontext: Funktionen, Extrempunkte; Umweltschutzprojekt, Unterwasserdrohnen, Messungen, Tiefen",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-142",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 1B",
    "focus": "Kurvendiskussion — Kontext: Entwicklung, Blutalkoholkonzentration, Person, Verzehr; Hilfe, Terms, Person, Zeitpunkt",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-143",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kontext: Karte, Planung, Umgehungsstraße, Mittelpunkt; Winkel, Umgehungsstraße, Kreuzung, Ortsdurchfahrt",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-144",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Kontext: Dach, Einfamilienhauses, Photovoltaikanlage, Frühlingstag; Energie, Stelle, Laden, Ladevorgangs",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-145",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-scharen"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1A",
    "focus": "Integralrechnung — Kontext: Autobahn, Baustelle, Stau, Änderungsrate; Funktionen, Ermitteln, Flächenstücke",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-146",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-hdi"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1B",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionen, Jeder, Hochpunkt, Tiefpunkt; Schalldruckpegel, Lautstärke, Weckton, Weckers",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-147",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1C",
    "focus": "Kontext: Seitenansicht, Brücke, Pfeiler, Abstand; Seitenansicht, Pfeiler, Abspannseil, Fahrbahn",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-148",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-volumen"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kontext: Pflanzen, Kohlenstoffdioxid, Änderungsrate, Menge; Durch, Aufnahme, Abgabe, Pflanze",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-149",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Kontext: Jahr, Supersportwagen, Weltrekord, Dabei; Änderungsrate, Geschwindigkeit, Wagens, Beschleunigung",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-150",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 1C (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Ruhesessel, Seitenansicht, Längeneinheit, Dezimeter; Anbieter, Ruheliege, Seitenansicht, Funktionenschar",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-151",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 1A",
    "focus": "Integralrechnung, Funktionenscharen — Kontext: Funktionen, Koordinatenursprungs, Nullstelle; Aussagen, Verlauf, Wendestellen, Lösungen",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-152",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 1B",
    "focus": "Kontext: Grafik, Schuldenstand, Deutschlands, Euro; Jahr, Schuldenstand, Beginn, Jahres",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-153",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 1C",
    "focus": "Kontext: Geschwindigkeit; Extrempunkte",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-154",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1A",
    "focus": "Kontext: Konzentration, Medikamentenwirkstoffes, Blut, Dabei; Seite, Page, Zentralabitur, Mathematik; Vier, Einnahme, Medikament, Dosierung",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-155",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1B",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Nullstellen, Hochpunktes",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-156",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1C",
    "focus": "Kurvendiskussion — Kontext: Küstenschutz, Deich, Bedeutung, Klimadeich; Seite, Page, Zentralabitur, Mathematik; Bereich, Inhalt, Querschnitts, Kleibodenschicht",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-157",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kontext: Leistung, Windenergieanlage, Windgeschwindigkeiten, Dabei; Seite, Page, Zentralabitur, Mathematik; Unabhängig, Sachzusammenhang, Funktionenschar, Umformung",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-158",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Integralrechnung — Kontext: Graben, Rand, Querschnitts, Grabens; Seite, Page, Zentralabitur, Mathematik; Arbeiten, Brett, Graben, Grabens",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-159",
    "nodeId": "ana-wachstum-log",
    "nodeIds": [
      "ana-wachstum-log",
      "ana-wachstum-exp",
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 1C (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Entwicklung, Bakterienart, Dabei, Bakterienanzahl; Seite, Page, Zentralabitur, Mathematik; Unabhängig, Sachzusammenhang, Folgenden, Funktionenschar",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-160",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 1A",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Minigolfbahn, Hindernis, Doppelwelle, Seitenansicht; Seite, Page, Zentralabitur, Mathematik; Unabhängig, Sachzusammenhang, Funktionenschar, Wert",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-161",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-kurven"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 1B",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Beim, Lernen, Verhalten, Nervenzellen; Seite, Page, Zentralabitur, Mathematik; Erläutern, Skizze, Dreieck, Eckpunkten",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-162",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Kletterpark, Boden, Masten, Hängebrücke; Seite, Page, Zentralabitur, Mathematik; Unabhängig, Sachzusammenhang, Tiefpunkt, Koordinate",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-163",
    "nodeId": "ana-wachstum-log",
    "nodeIds": [
      "ana-wachstum-log",
      "ana-wachstum-exp",
      "ana-kurven",
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Kurvendiskussion — Kontext: Wachstumsgeschwindigkeit, Höhe, Pflanze, Dabei; Seite, Page, Zentralabitur, Mathematik; Folgenden, Sachzusammenhang, Wert, Tangente",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-164",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 1A",
    "focus": "Kurvendiskussion — Kontext: Körpertemperatur, Menschen, Temperatur, Körperinneren; Seite, Page, Zentralabitur, Mathematik; Funktionen, Temperaturverlauf, Erkrankungen, Dabei",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-165",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 1B",
    "focus": "Integralrechnung — Kontext: Gartenschau, Mathematischer, Garten, Gestaltung; Seite, Page, Zentralabitur, Mathematik; Grenze, Gartenfläche, Exponentialfunktion, Dabei",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-166",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Funktionsgleichung, Extrempunkte; Seite, Page, Zentralabitur, Mathematik; Stelle, Wert, Funktionswert",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-167",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-kurven"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Achterbahn, Entwurf, Seitenansicht, Intervall; Seite, Page, Zentralabitur, Mathematik; Entwurf, Bahn, Intervall, Sinusfunktion",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-168",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1A",
    "focus": "Integralrechnung — Kontext: Ballon, Beobachtungsbeginn, Höhe, Geschwindigkeit; Zahl, Wert, Abstände, Nullstellen",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-169",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-scharen"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1B",
    "focus": "Integralrechnung — Kontext: Hunde, Gewichtszunahme, Geburt, Schäferhund; Zerlegung, Fläche, Teilflächen, Erläutern",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-170",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-hdi",
      "ana-flaechen"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Entwurf, Profil, Kugelbahn, Modellierung; Fläche, Seitenfläche, Bahn, Dazu",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-171",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-scharen"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Sportstadion, Seite, Tribüne, Tribünendach; Unabhängig, Sachzusammenhang, Funktionenschar, Geradenschar",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-172",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1A",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Folgenden, Übertragungsvorgang, Datenmenge, Internet; Teilaufgaben, Wendepunkte, Page, Zentralabitur; Ausschnitte, Wert, Page, Zentralabitur",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-173",
    "nodeId": "ana-wachstum-log",
    "nodeIds": [
      "ana-wachstum-log",
      "ana-wachstum-exp"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 1B",
    "focus": "Funktionenscharen, Kurvendiskussion, Wachstumsmodelle — Kontext: Entwicklung, Bakterienart, Modellen, Dabei; Wachstumsintensitäten, Page, Zentralabitur, Mathematik",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-174",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 1A",
    "focus": "Kurvendiskussion — Kontext: Krankenhaus, Operationsbesteck, Definition, Erreger; Unabhängig, Sachzusammenhang, Folgenden, Funktionenschar",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-175",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-scharen"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 1B",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Entwurf, Brücke, Deren, Profil; Unabhängig, Sachzusammenhang, Funktionen, Extrempunkt",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-176",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Kontext: Radfahrerin, Trainingsstrecke, Geschwindigkeit, Start; Unabhängig, Sachzusammenhang, Funktionenschar, Ableitungsfunktion",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-177",
    "nodeId": "ana-hdi",
    "nodeIds": [
      "ana-hdi",
      "ana-flaechen",
      "ana-scharen"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Integralrechnung, Kurvendiskussion — Kontext: Sportstadion, Seite, Tribüne, Tribünendach; Unabhängig, Sachzusammenhang, Funktionenschar, Geradenschar",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-178",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven",
      "ana-scharen"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 1A",
    "focus": "Kurvendiskussion — Kontext: Betrieb, Produktionsprozess, Dazu, Leitung; Beginn, Arbeitstages, Tank, Gleichzeitig",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-179",
    "nodeId": "ana-volumen",
    "nodeIds": [
      "ana-volumen",
      "ana-scharen"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 1B",
    "focus": "Rotationskörper, Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Funktionen, Entscheiden; Funktionen, Parameter, Bedingungen, Wert",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-180",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 1A",
    "focus": "Kurvendiskussion — Kontext: Isolierkanne, Kunststoffhülle, Glaseinsatz, Kanne; Unabhängig, Sachzusammenhang, Funktionen, Grades",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-181",
    "nodeId": "ana-kurven",
    "nodeIds": [
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 1B",
    "focus": "Kurvendiskussion — Kontext: Untersuchung, Patienten, Atemstoßtest, Dazu; Grafische, Darstellung, Teilaufgaben, Messwerte",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-182",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 1A (Nachschreibtermin)",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Versickerung, Niederschlag, Garten, Mulde; Teilaufgaben, Querschnitt, Mulde, Geländes",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-183",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen",
      "ana-kurven"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 1B (Nachschreibtermin)",
    "focus": "Integralrechnung, Funktionenscharen, Kurvendiskussion — Kontext: Funktionenschar, Abbildungen, Parameter; Page, Zentralabitur, Mathematik, Nachschreibtermin",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-184",
    "nodeId": "ana-scharen",
    "nodeIds": [
      "ana-scharen"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 1A",
    "focus": "Funktionenscharen — Kontext: Sprung, Fallschirmspringers, Phasen, Phase",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-185",
    "nodeId": "ana-volumen",
    "nodeIds": [
      "ana-volumen",
      "ana-kurven"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 1B",
    "focus": "Integralrechnung, Rotationskörper, Funktionenscharen — Kontext: Holzfass, Mitte, Radius, Boden; Page, Zentralabitur, Mathematik, Schülermaterial",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-186",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Körper, Pyramide, Viereck, Rechteck",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-187",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord",
      "geo-winkel"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Häfen, Höhe, Wasserstandes, Gezeiten; Bootsdeck, Koordinatengleichung, Ermitteln, Winkelgrößen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-188",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Winkel im Raum — Kontext: Dreiecksprisma, Verpackung, Kakao, Dabei",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-189",
    "nodeId": "geo-lage-ge",
    "nodeIds": [
      "geo-lage-ge",
      "geo-spuren"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Projektionen — Kontext: Joggerin, Lauf, Parameter, Zeit",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-190",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Pyramide — Kontext: Pyramide, Eckpunkten, Grundfläche, Seitenfläche; Ebenen, Seitenfläche, Pyramide",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-191",
    "nodeId": "geo-lage-ge",
    "nodeIds": [
      "geo-lage-ge",
      "geo-spuren",
      "geo-winkel"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Projektionen — Kontext: Terrasse, Hauswänden, Rasenfläche, Ebenfalls; Oberseite, Markise, Gelenkarmen, Gelenkarm",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-192",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-ebenen-koord"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Hochseilgarten, Abfahrt, Seilrutsche, Seil; Seil, Seilrutsche, Dabei, Seils",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-193",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Zelt, Form, Pyramide, Grundfläche",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-194",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Gelände, Mast, Werbeflächen, Durchmesser; Gelände, Sportplatz, Kind, Werbefläche",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-195",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-abst-pe"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Viereck, Weisen, Seiten; Folgenden",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-196",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3C",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Körper, Normalenvektor, Koordinatenform; Kante, Dreieck, Winkel, Koordinate",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-197",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-lage-ge",
      "geo-abst-pe"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Spiegelung — Kontext: Tripelspiegel, Spiegeln, Zwei, Spiegel; Trifft, Laserstrahl, Richtung, Spiegel",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-198",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-ebenen-koord"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Flughafen, Stadt, Koordinatenebene, Strecke; Steigflug, Flugzeugs, Minute, Start",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-199",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 3C (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Spiegelung — Kontext: Körper, Spiegelpunkt, Punktes, Fläche",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-200",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-abst-pe"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Saarpolygon, Inneren, Denkmal, Erinnerung; Saarpolygon, Positionen, Abbildungen, Vektor",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-201",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Pyramiden, Mittelpunkt, Strecke; Wert, Quaders, Seitenfläche, Kontrolle",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-202",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 3C",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Projektionen — Kontext: Körper, Betonkörper, Rechteck, Deckseite; Ausnahme, Position, Positionen, Karte",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-203",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-ebenen-koord",
      "geo-winkel"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Pyramiden, Grundfläche, Schnittpunkt, Diagonalen; Seite, Page, Zentralabitur, Mathematik; Kanten, Pyramide, Punkten, Koordinate",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-204",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord",
      "geo-winkel"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen — Kontext: Rechteck, Tennisspielfeld, Alle, Längeneinheit; Seite, Page, Zentralabitur, Mathematik; Geschwindigkeit, Balles, Sekunde, Zeit",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-205",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3C",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Rein innermathematisch",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-206",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-ebenen-koord"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Winkel im Raum — Kontext: Fußballfeldes, Übertragung, Fußballspiels, Kamera; Seite, Page, Zentralabitur, Mathematik; Seil, Kamera, Befestigungspunkt, Bewegung",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-207",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-ebenen-koord",
      "geo-lage-ge",
      "geo-spuren"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Projektionen — Kontext: Boden, Theaterbühne, Rückseite, Seite; Seite, Page, Zentralabitur, Mathematik; Scheinwerfer, Schiene, Kegelspitze, Position",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-208",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 3C (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Pyramide — Kontext: Rein innermathematisch",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-209",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Stück, Papier, Dreiecksseiten",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-210",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Vektor, Normalenvektor",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-211",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Pyramide — Kontext: Würfel, Eckpunkten, Außerdem, Ebenen",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-212",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Projektionen — Kontext: Körper, Eckpunkten, Raumdiagonalen, Größe",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-213",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel",
      "geo-ebenen-koord",
      "geo-abst-pe"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Unternehmen, Strecke, Festland, Insel; Seite, Page, Zentralabitur, Mathematik; Nach, Landung, Ausweichlandeplatz, Drohne",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-214",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Körper, Grundfläche, Seitenflächen, Kanten",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-215",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum — Kontext: Baukran, Quadern, Einer, Quader",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-216",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Körpers, Oberfläche, Quadraten, Dreiecken",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-217",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Hauswand, Reklameschild, Scheinwerfer, Schilds",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-218",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen — Kontext: Geraden",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-219",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Abstandsberechnungen, Winkel im Raum, Würfel — Kontext: Würfel, Punktes, Kantenlänge, Würfels",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-220",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Pyramidenstumpf, Grundfläche, Punktes, Länge",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-221",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Entwurf, Zeltes, Punkten, Alle",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-222",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Würfel, Pyramide",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-223",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Pyramide, Alle, Seitenkanten, Länge",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-224",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Dreieck, Eckpunkten, Punktes",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-225",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-winkel"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Pyramide — Kontext: Würfel, Koordinatenform, Kontrollergebnis, Punktes",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-226",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe",
      "geo-ebenen-koord"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Mathematik, Abiturkurs, Schriftzug, Schulhof; Darstellung, Buchstabens, Schulhof",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-227",
    "nodeId": "geo-ebenen-koord",
    "nodeIds": [
      "geo-ebenen-koord"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 3A",
    "focus": "Kontext: Betrieb, Fruchtgummi, Grundsubstanz, Fruchtsaftkonzentraten; Unabhängig, Sachzusammenhang, Vektoren, Damit",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-228",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Pyramide, Dreieck, Winkel, Punktes",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-229",
    "nodeId": "geo-uebergang",
    "nodeIds": [
      "geo-uebergang"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 3A",
    "focus": "Abstandsberechnungen, Matrizen — Kontext: Jeder, Einwohner, Phantasia, Haarfarben",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-230",
    "nodeId": "geo-abst-pe",
    "nodeIds": [
      "geo-abst-pe"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 3B",
    "focus": "Analytische Geometrie mit Ebenen, Abstandsberechnungen, Winkel im Raum — Kontext: Discoraum, Ausmaße, Laser, Laserlicht",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-231",
    "nodeId": "geo-uebergang",
    "nodeIds": [
      "geo-uebergang"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 3A (Nachschreibtermin)",
    "focus": "Matrizen — Kontext: Versandhändler, Mitarbeiter, Bereichen, Kleidung",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-232",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 3B (Nachschreibtermin)",
    "focus": "Analytische Geometrie mit Ebenen, Winkel im Raum, Projektionen — Kontext: Entwurf, Klettergerüst, Dreieck, Grundfläche",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-233",
    "nodeId": "geo-uebergang",
    "nodeIds": [
      "geo-uebergang"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 3A",
    "focus": "Analytische Geometrie mit Ebenen, Matrizen — Kontext: Stehende, Gewässer, Schichtung, Wassers",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-234",
    "nodeId": "geo-winkel",
    "nodeIds": [
      "geo-winkel"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 3B",
    "focus": "Winkel im Raum — Kontext: Gruppe, Bergsteiger, Berg, Hilfe",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-235",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-gauss"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 2A",
    "focus": "Binomialverteilung — Kontext: Naturkostkette, Kundinnen, Kunden, Konto; Füllmenge, Gläser, Gramm, Bedingung",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-236",
    "nodeId": "sto-bedingt",
    "nodeIds": [
      "sto-bedingt",
      "sto-test-ein"
    ],
    "year": "2025",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 2B",
    "focus": "Binomialverteilung, Erwartungswert, Bedingte Wahrscheinlichkeit — Kontext: Touristen, Naturparks, Fahrrad, Ausflüge; Tourismusverband, Anteil, Radausflügler, Touristen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-237",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Mann, Deutschland, Intelligenzquotienten, Kenngrößen; Stichprobe, Länge, Prognoseintervalls, Anteil",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2025-TeilB-238",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-test-ein"
    ],
    "year": "2025",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2025 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Binomialverteilung — Kontext: Studie, Mobilfunknutzung, Landes, Personen; Folgestudie, Altersgruppe, Jährigen, Personen",
    "url": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2025/2025_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-239",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-test-ein"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 2A",
    "focus": "Kontext: Institut, Ernährungsforschung, Essgewohnheiten, Deutschland; Institut, Anteil, Personen, Gruppe",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-240",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-gauss"
    ],
    "year": "2024",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 2B",
    "focus": "Kontext: Erhebung, Großstadt, Haushalte, Kind; Vorderrad, Hinterradreifen, Lastenräder, Laufleistung",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-241",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Statistik, Anteil, Linkshänder, Bevölkerung; Ansatz, Berechnung, Grenze, Aufgabenstellung",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2024-TeilB-242",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2024",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2024 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Normalverteilung — Kontext: Pelletheizung, Holzstücke, Pellets, Holzresten; Durch, Transport, Pellets, Messung",
    "url": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS.pdf",
    "ewhUrl": "Abiturklausuren/eA/2024/2024_Mathe_Nach_eA_CAS_EWH.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-243",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall",
      "sto-test-ein"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2A",
    "focus": "Erwartungswert — Kontext: Sektoren, Glücksrads, Glücksrad, Wahrscheinlichkeiten; Glücksrad, Sektoren, Drehungen",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-244",
    "nodeId": "sto-bedingt",
    "nodeIds": [
      "sto-bedingt",
      "sto-zufall"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2B",
    "focus": "Bedingte Wahrscheinlichkeit — Kontext: Land, Gruppe, Personen, Jahr; Reiseunternehmen, Gewinnspiel, Jede, Person",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-245",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2023",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2C",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Unternehmen, Olivenöl, Flaschen, Laut; Unternehmen, Wahrscheinlichkeit, Flasche, Änderung",
    "url": "Abiturklausuren/eA/2023/2023MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-246",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Normalverteilung — Kontext: Tabelle, Jahrestemperaturen, Deutschland, Mittelwert; Zeitraum, Deutschland, Mittelwert, Jahrestemperaturen",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-247",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Binomialverteilung, Beurteilende Statistik/Testen, Erwartungswert — Kontext: Millionen, Personen, Deutschland, Heuschnupfen; Auswertung, Studie, Deuten, Untersuchung",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2023-TeilB-248",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein",
      "sto-zufall"
    ],
    "year": "2023",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2023 · Aufgabe 2C (Nachschreibtermin)",
    "focus": "Normalverteilung, Beurteilende Statistik/Testen, Bedingte Wahrscheinlichkeit — Kontext: Wird, Heftzwecke, Kopf, Wurf; Heftzweckensorte, Wahrscheinlichkeit, Wurf, Anzahl",
    "url": "Abiturklausuren/eA/2023/2023MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2023/2023MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-249",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-gauss"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 2A",
    "focus": "Binomialverteilung — Kontext: Telefonanbieter, Tarife, Jeder, Kunde; Wahrscheinlichkeit, Anzahl, Kunden, Tarif",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-250",
    "nodeId": "sto-bedingt",
    "nodeIds": [
      "sto-bedingt",
      "sto-bernoulli"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 2B",
    "focus": "Bedingte Wahrscheinlichkeit — Kontext: Kunden, Krankenversicherungsunternehmens, Datenschutz, Datenschutzbedenken; Zahl, Aussage, Werden, Kunden",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2022-TeilB-251",
    "nodeId": "sto-bedingt",
    "nodeIds": [
      "sto-bedingt",
      "sto-gauss"
    ],
    "year": "2022",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2022 · Aufgabe 2C",
    "focus": "Binomialverteilung, Erwartungswert, Bedingte Wahrscheinlichkeit — Kontext: Unternehmen, Tischtennisbälle, Bälle, Kugelform; Gewicht, Tischtennisballs, Gramm, Bälle",
    "url": "Abiturklausuren/eA/2022/2022MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2022/2022MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-252",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall",
      "sto-bernoulli"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2A",
    "focus": "Erwartungswert — Kontext: Land, Bevölkerungsgruppe, Erwachsenen, Anteil; Seite, Page, Zentralabitur, Mathematik; Ermitteln, Personen, Bevölkerungsgruppe, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-253",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2B",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Unternehmen, Stahlkugeln, Kugellager, Erfahrungsgemäß; Seite, Page, Zentralabitur, Mathematik; Stahlkugeln, Überprüfung, Sicherheitsgründen, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-254",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2021",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2C",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Wasserverbrauch, Waschgang, Waschmaschine, Erwartungswert; Seite, Page, Zentralabitur, Mathematik; Prüfgerät, Entscheidungen, Anzahl, Prüfungen",
    "url": "Abiturklausuren/eA/2021/2021MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-255",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-gauss"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Binomialverteilung — Kontext: Prüfung, Multiple, Choice, Test; Seite, Page, Zentralabitur, Mathematik; Unabhängig, Sachzusammenhang, Zufallsgrößen, Erwartungswert",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-256",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Fleischwarenfabrik, Wurstpackungen, Inhalt, Gewicht; Seite, Page, Zentralabitur, Mathematik; Hersteller, Wurstpackungen, Großeinheiten, Erfahrung",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2021-TeilB-257",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli",
      "sto-gauss"
    ],
    "year": "2021",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2021 · Aufgabe 2C (Nachschreibtermin)",
    "focus": "Kontext: Statistische, Erhebungen, Zusammenhang, Straßenkontrollen; Seite, Page, Zentralabitur, Mathematik; Streckenabschnitt, Geschwindigkeit, Autos",
    "url": "Abiturklausuren/eA/2021/2021MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2021/2021MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-258",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 2A",
    "focus": "Kontext: Würfelspiel, Würfel, Netz, Spieler",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-259",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2020",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 2B",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Unternehmen, Kakaopulver, Füllgewicht, Packungen",
    "url": "Abiturklausuren/eA/2020/2020MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-260",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Stadt, Umfrage, Fahrern, Streckenlängen",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2020-TeilB-261",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2020",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2020 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Binomialverteilung, Beurteilende Statistik/Testen, Erwartungswert — Kontext: Deutschland, Bevölkerung, Blutgruppe, Studie",
    "url": "Abiturklausuren/eA/2020/2020MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2020/2020MatheNachCASEALehrer.docx.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-262",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 2A",
    "focus": "Binomialverteilung — Kontext: Unternehmen, Fahrten, Ausflugsschiff, Fahrt",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-263",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2019",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 2B",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Personen, Jahreskarte, Schwimmbades, Anzahl; Seite, Page, Zentralabitur, Mathematik; Schwimmbad, Badegästen, Zeitpunkt, Eintreffen",
    "url": "Abiturklausuren/eA/2019/2019MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-264",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Binomialverteilung, Normalverteilung, Erwartungswert — Kontext: Regelmäßige, Körper, Würfel, Seitenflächen",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2019-TeilB-265",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2019",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2019 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Binomialverteilung, Beurteilende Statistik/Testen, Bedingte Wahrscheinlichkeit — Kontext: Untersuchungen, Nahverkehr, Anteil, Schwarzfahrenden",
    "url": "Abiturklausuren/eA/2019/2019MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2019/2019MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-266",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2A",
    "focus": "Normalverteilung, Beurteilende Statistik/Testen — Kontext: Pupillardistanz, Sehen, Erwachsenen, Wahrscheinlichkeit",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-267",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2B",
    "focus": "Binomialverteilung, Beurteilende Statistik/Testen, Erwartungswert — Kontext: Fabrik, Pommes, Frites, Längen",
    "url": "Abiturklausuren/eA/2018/2018MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-268",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein",
      "sto-konfidenz"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Beurteilende Statistik/Testen — Kontext: Jugendstudie, Jahr, Hinblick, Internetnutzung; Darstellung, Vertrauensintervallen, Werten, Page",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-269",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2018",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Händler, Vermarktung, Birnen, Merkmale",
    "url": "Abiturklausuren/eA/2018/2018MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-270",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-zufall"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2A",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Lauf, Hannover, Teilnehmende, Zeiten; Tabelle, Teilaufgaben, Klasse, Bereich",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2018-TeilB-271",
    "nodeId": "sto-bedingt",
    "nodeIds": [
      "sto-bedingt"
    ],
    "year": "2018",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2018 · Aufgabe 2B",
    "focus": "Bedingte Wahrscheinlichkeit — Kontext: Alle, Patienten, Krankenhauses, Verdachtsfällen",
    "url": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2018/2018Mathe_neu_CASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-272",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 2A",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Ausschnitte, Perzentilkurven, Mädchen, Alter; Teilaufgaben, Ausschnitt, Perzentilkurven, Mädchen",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-273",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall"
    ],
    "year": "2017",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 2B",
    "focus": "Erwartungswert — Kontext: Fluggesellschaft, Flugstrecke, Flugzeuge, Typs",
    "url": "Abiturklausuren/eA/2017/2017MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-274",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein",
      "sto-konfidenz"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Beurteilende Statistik/Testen — Kontext: Jugendstudie, Jahr, Hinblick, Internetnutzung; Darstellung, Vertrauensintervallen, Werten, Page",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2017-TeilB-275",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2017",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2017 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Großbäcker, Müller, Weizenbrötchen, Maschine; Bild, Ausschnitt, Funktionen, Page",
    "url": "Abiturklausuren/eA/2017/2017MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2017/2017MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-276",
    "nodeId": "sto-bernoulli",
    "nodeIds": [
      "sto-bernoulli"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 2A",
    "focus": "Kontext: Spiel, Zehn, Würfel, Seitenfläche",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2016-TeilB-277",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2016",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2016 · Aufgabe 2B",
    "focus": "Normalverteilung, Erwartungswert, Simulation — Kontext: Zusammenhang, Veröffentlichung, Spiels, Internet; Page, Zentralabitur, Mathematik, Schülermaterial",
    "url": "Abiturklausuren/eA/2016/2016MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2016/2016MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-278",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 2A",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Firma, Bolzen, Buchsen, Dabei",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-279",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2015",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 2B",
    "focus": "Binomialverteilung, Beurteilende Statistik/Testen, Erwartungswert — Kontext: Wahl, Parteien, Umfragen, Wahlberechtigten",
    "url": "Abiturklausuren/eA/2015/2015MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-280",
    "nodeId": "sto-gauss",
    "nodeIds": [
      "sto-gauss",
      "sto-bernoulli"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 2A (Nachschreibtermin)",
    "focus": "Normalverteilung, Erwartungswert — Kontext: Studie, Oberarmlängen, Frauen, Alter; Tabelle, Teilaufgaben, Klasse, Bereich",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2015-TeilB-281",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall",
      "sto-bernoulli"
    ],
    "year": "2015",
    "termin": "Nachschreibklausur",
    "examPart": "Teil B (CAS)",
    "title": "2015 · Aufgabe 2B (Nachschreibtermin)",
    "focus": "Erwartungswert — Kontext: Walter, Susanne, Glücksspiel, Spielstein; Grafische, Darstellung, Intervalle, Page",
    "url": "Abiturklausuren/eA/2015/2015MatheNachCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2015/2015MatheNachCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-282",
    "nodeId": "sto-zufall",
    "nodeIds": [
      "sto-zufall"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 2A",
    "focus": "Erwartungswert — Kontext: Glücksräder, Sektoren, Beim, Drehen",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  },
  {
    "id": "abi-2014-TeilB-283",
    "nodeId": "sto-test-ein",
    "nodeIds": [
      "sto-test-ein"
    ],
    "year": "2014",
    "termin": "Reguläre Klausur",
    "examPart": "Teil B (CAS)",
    "title": "2014 · Aufgabe 2B",
    "focus": "Normalverteilung, Beurteilende Statistik/Testen, Erwartungswert — Kontext: Zeitung, Intelligenzquotienten, Folgendes, Testperson",
    "url": "Abiturklausuren/eA/2014/2014MatheCASEA.pdf",
    "ewhUrl": "Abiturklausuren/eA/2014/2014MatheCASEALehrer.pdf",
    "afbRange": "AFB I–III"
  }
];
})();
