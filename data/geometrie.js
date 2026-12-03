(function () {
  'use strict';
  const MG = window.MatheGraph;
  MG.data.nodes.push(
    {
      "id": "geometrie",
      "parent": "root",
      "level": 1,
      "category": "geometrie",
      "title": "Geometrie & Lin. Algebra",
      "subtitle": "Vektoren, Geraden, Ebenen, Matrizen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Analytische Geometrie und Lineare Algebra verbindet räumliches Vorstellungsvermögen in $\\mathbb{R}^3$ mit algebraischer Präzision durch Vektoren, Geraden, Ebenen und Matrizen. Im eA-Abitur reichen die Aufgaben von der Beschreibung realer Bauwerke und Flugbahnen bis hin zur Analyse von Markow-Prozessen und Parameter-LGS.",
      "competencies": [
        "Geometrische Figuren im $\\mathbb{R}^3$ (Rechteck, Pyramide, Prisma) vektoriell nachweisen und vermessen",
        "Geraden- und Ebenengleichungen flexibel zwischen Parameter- und Koordinatenform umwandeln",
        "Lagebeziehungen, Schnittwinkel und Abstände (Punkt, Gerade, Ebene) zielgerichtet berechnen",
        "Mehrstufige Prozesse mithilfe von Übergangsmatrizen, Inversen und Fixvektoren analysieren"
      ],
      "definitions": [
        {
          "term": "Räumliche Objekte vs. Koordinatengleichungen",
          "text": "Geraden werden im Raum stets als Parametergleichung angegeben; Ebenen lassen sich sowohl in Parameterform (über Punkt + zwei Richtungen) als auch kompakt als Koordinatengleichung über den Normalenvektor $\\vec{n}$ beschreiben."
        },
        {
          "term": "Schwerpunkte im Teil A vs. Teil B",
          "text": "Rechnerfrei (Teil A) stehen Kollinearität, Skalarprodukt-Nachweise, Spurpunkte, Ebenenscharen und einfache HNF-Abstände im Fokus. Im Teil B kommen Kreuzprodukt, Schnittwinkel, Lotfußpunkte, windschiefe Geraden und $3\\times 3$-Matrizen hinzu."
        },
        {
          "term": "Matrizen als Beschreibung von Übergangsprozessen",
          "text": "Stochastische Matrizen und Altersmatrizen (Leslie-Matrizen) modellieren Populationen, Kundenwanderungen oder Fahrradflotten über mehrere Zeitschritte per Matrixmultiplikation und lösen Rückwärts- sowie Gleichgewichtsfragen per LGS."
        }
      ],
      "formulas": [
        {
          "title": "Zentrale Raumwerkzeuge (Skalar- & Kreuzprodukt)",
          "tex": "\\begin{gathered} \\vec{a}\\cdot\\vec{b} = 0 \\;\\Longleftrightarrow\\; \\vec{a}\\perp\\vec{b}, \\qquad \\vec{n} = \\vec{u}\\times\\vec{v} \\perp \\vec{u},\\vec{v} \\\\[6pt] E:\\; n_1 x_1 + n_2 x_2 + n_3 x_3 = d, \\qquad \\vec{v}_{k+1} = M\\cdot\\vec{v}_k \\end{gathered}",
          "note": "Mit dem Normalenvektor n werden Ebenen-, Schnittwinkel- und Abstandsberechnungen besonders elegant."
        }
      ]
    },
    {
      "id": "geo-vektoren",
      "parent": "geometrie",
      "level": 2,
      "category": "geometrie",
      "title": "Vektoren im ℝ³",
      "subtitle": "Linearkombination, Betrag & Skalarprodukt",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Vektoren sind das Fundament der analytischen Geometrie: Sie beschreiben Punkte (Ortsvektoren) und Verschiebungen (Richtungsvektoren), testen über lineare Unabhängigkeit räumliche Strukturen und liefern über Skalar- und Kreuzprodukt Längen, Rechte Winkel und Normalenvektoren.",
      "competencies": [
        "Abstände, Mittelpunkte und fehlende Eckpunkte geometrischer Körper vektoriell berechnen",
        "Lineare Abhängigkeit und Unabhängigkeit von zwei oder drei Vektoren prüfen",
        "Orthogonalität nachweisen und Normalenvektoren mittels Kreuzprodukt konstruieren"
      ],
      "definitions": [
        {
          "term": "Ortsvektor vs. Verbindungsvektor",
          "text": "Der Ortsvektor $\\overrightarrow{OP}$ zeigt vom Ursprung $(0\\mid 0\\mid 0)$ zum Punkt $P$; der Verbindungsvektor $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$ beschreibt die Verschiebung von $A$ nach $B$ („Spitze minus Fuß“)."
        },
        {
          "term": "Entscheidungshilfe: Skalarprodukt oder Kreuzprodukt?",
          "text": "Das Skalarprodukt $\\vec{a}\\cdot\\vec{b}$ liefert eine Zahl und prüft auf Orthogonalität ($=0$). Das Kreuzprodukt $\\vec{a}\\times\\vec{b}$ liefert einen Vektor, der zu beiden senkrecht steht – perfekt für Ebenengleichungen und Flächeninhalte."
        },
        {
          "term": "Kollinearität & Komplanarität",
          "text": "Zwei Vektoren sind kollinear (parallel), wenn $\\vec{b} = k\\cdot\\vec{a}$ gilt. Drei Vektoren sind linear unabhängig (nicht in einer Ebene), wenn $\\lambda_1\\vec{a}+\\lambda_2\\vec{b}+\\lambda_3\\vec{c}=\\vec{0}$ nur die triviale Lösung hat."
        }
      ],
      "formulas": [
        {
          "title": "Länge, Skalarprodukt & Vektorprodukt",
          "tex": "\\begin{gathered} |\\vec{v}| = \\sqrt{v_1^2+v_2^2+v_3^2}, \\qquad \\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 \\\\[6pt] |\\vec{a}\\times\\vec{b}| = A_{\\text{Parallelogramm}}, \\qquad A_{\\triangle} = \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}| \\end{gathered}",
          "note": "Ein rechtwinkliges Dreieck prüft man am schnellsten über das Skalarprodukt gleich 0."
        }
      ]
    },
    {
      "id": "geo-objekte",
      "parent": "geometrie",
      "level": 2,
      "category": "geometrie",
      "title": "Geraden & Ebenen",
      "subtitle": "Parameter-, Normalen- & Koordinatenform",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Geraden und Ebenen im $\\mathbb{R}^3$ bilden die Grundbausteine für räumliche Konstruktionen wie Dächer, Lichtstrahlen, Flugbahnen oder Schnittflächen in Körpern. Neben der Parameterform spielt im Abitur besonders die Koordinatenform und die schnelle Visualisierung über Spurpunkte eine zentrale Rolle.",
      "competencies": [
        "Geraden- und Ebenengleichungen aus Punkten oder Sachangaben aufstellen",
        "Ebenen sicher zwischen Parameter-, Normalen- und Koordinatenform umrechnen",
        "Spurpunkte, Spurgeraden und besondere Lagen zu Koordinatenachsen/-ebenen bestimmen"
      ],
      "definitions": [
        {
          "term": "Geradengleichung & Streckenbedingung",
          "text": "Die Gerade $g: \\vec{x} = \\vec{p} + r\\cdot\\vec{u}$ erfasst für $r \\in \\mathbb{R}$ alle Punkte der unbegrenzten Geraden; schränkt man auf $0 \\le r \\le 1$ ein (mit $\\vec{u}=\\overrightarrow{AB}$), beschreibt man genau die Strecke $\\overline{AB}$."
        },
        {
          "term": "Parameterform vs. Koordinatenform einer Ebene",
          "text": "Die Parameterform nutzt einen Stützpunkt und zwei nicht kollineare Spannvektoren. Die Koordinatenform $n_1 x_1 + n_2 x_2 + n_3 x_3 = d$ liest direkt den Normalenvektor ab und macht Punktproben und Schnitte extrem einfach."
        },
        {
          "term": "Spurpunkte & besondere Lagen im Koordinatensystem",
          "text": "Fehlt in der Koordinatenform eine Variable (z. B. $3x_1 + 2x_3 = 6$), so ist die Ebene parallel zur fehlenden Koordinatenachse (hier $x_2$-Achse). Gilt $d = 0$, verläuft die Ebene durch den Ursprung."
        }
      ],
      "formulas": [
        {
          "title": "Darstellungsformen von Gerade & Ebene",
          "tex": "\\begin{gathered} g:\\; \\vec{x} = \\vec{p} + r\\,\\vec{u}, \\qquad E:\\; \\vec{x} = \\vec{p} + r\\,\\vec{u} + s\\,\\vec{v} \\\\[6pt] E:\\; \\vec{n}\\cdot\\vec{x} = \\vec{n}\\cdot\\vec{p} \\;\\Longleftrightarrow\\; n_1 x_1 + n_2 x_2 + n_3 x_3 = d \\end{gathered}",
          "note": "Umwandlung Parameter -> Koordinatenform in 2 Schritten: 1) n = u x v berechnen, 2) d = n · p bestimmen."
        }
      ]
    },
    {
      "id": "geo-lage",
      "parent": "geometrie",
      "level": 2,
      "category": "geometrie",
      "title": "Lagebeziehungen",
      "subtitle": "Schnitt, Parallelität & Windschiefheit",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Lagebeziehungen untersuchen, wie Geraden und Ebenen im Raum zueinander liegen – ob sie sich schneiden, parallel verlaufen, identisch sind oder aneinander vorbeilaufen (windschief). Das sichere Unterscheiden der Fälle anhand von Richtungs-, Normalenvektoren und LGS spart in Prüfungen wertvolle Zeit.",
      "competencies": [
        "Lagebeziehungen zweier Geraden (inkl. Windschiefheit) systematisch begründen",
        "Durchstoßpunkte von Geraden und Strahlen durch Ebenen (Schattenwurf, Seilbahnen) berechnen",
        "Schnittgeraden zweier Ebenen mithilfe des Gauß-Verfahrens bzw. CAS bestimmen"
      ],
      "definitions": [
        {
          "term": "Vier Fälle bei Gerade – Gerade",
          "text": "Schritt 1: Sind die Richtungsvektoren kollinear? Falls ja $\\Rightarrow$ Punktprobe unterscheidet zwischen identisch und echt parallel. Falls nein $\\Rightarrow$ Gleichsetzen unterscheidet zwischen Schnittpunkt und windschief."
        },
        {
          "term": "Drei Fälle bei Gerade – Ebene (mit Koordinatenform)",
          "text": "Die Parametergleichung $g(r)$ zeilenweise in die Koordinatengleichung $E$ einsetzen: Eindeutiges $r$ $\\Rightarrow$ Durchstoßpunkt; $0\\cdot r = c\\; (c\\neq 0)$ $\\Rightarrow$ echt parallel; $0\\cdot r = 0$ $\\Rightarrow$ Gerade liegt in $E$."
        },
        {
          "term": "Drei Fälle bei Ebene – Ebene",
          "text": "Sind die Normalenvektoren $\\vec{n}_1, \\vec{n}_2$ kollinear, sind die Ebenen parallel (oder identisch, falls Gleichungen Vielfache sind). Sind sie nicht kollinear, entsteht stets eine Schnittgerade (z. B. Dachfirst)."
        }
      ],
      "formulas": [
        {
          "title": "Schnelltest über Normalen- & Richtungsvektor",
          "tex": "\\begin{gathered} g \\parallel E \\;\\Longleftrightarrow\\; \\vec{n}\\cdot\\vec{u} = 0, \\qquad g \\perp E \\;\\Longleftrightarrow\\; \\vec{u} = k\\cdot\\vec{n} \\\\[6pt] E_1 \\parallel E_2 \\;\\Longleftrightarrow\\; \\vec{n}_1 = k\\cdot\\vec{n}_2 \\end{gathered}",
          "note": "Bei Gerade–Ebene genügt oft schon das Skalarprodukt n · u, um Parallelität oder Orthogonalität sofort zu entscheiden."
        }
      ]
    },
    {
      "id": "geo-metrik",
      "parent": "geometrie",
      "level": 2,
      "category": "geometrie",
      "title": "Winkel & Abstände",
      "subtitle": "Schnittwinkel & HNF / Lotfußpunkt (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Winkel und Abstände quantifizieren räumliche Situationen: Wie steil fällt Sonnenlicht auf ein Solardach? Wie nah kommen sich zwei Drohnen auf windschiefen Kursen? Im eA-Kurs gehören besonders die Hessesche Normalenform (HNF), Lotfußpunkt-Verfahren und der Abstand windschiefer Geraden zum Pflichtrepertoire.",
      "competencies": [
        "Alle drei Schnittwinkel-Fälle ohne Verwechslung von $\\sin$ und $\\cos$ berechnen",
        "Abstand Punkt–Ebene mit HNF anwenden und den Lotfußpunkt explizit bestimmen",
        "Minimalabstände Punkt–Gerade und zwischen windschiefen Geraden sicher berechnen"
      ],
      "definitions": [
        {
          "term": "Kosinus vs. Sinus bei Schnittwinkeln (wichtige Falle!)",
          "text": "Gerade–Gerade und Ebene–Ebene nutzen beide den Kosinus (Richtungs- bzw. Normalenvektoren). Nur bei Gerade–Ebene nutzt man den Sinus, weil der Normalenvektor senkrecht auf der Ebene steht (Ergänzungswinkel zu $90^\\circ$)."
        },
        {
          "term": "Welches Abstandsverfahren wann wählen?",
          "text": "Punkt–Ebene: HNF direkt (oder Lotgerade, falls auch der Lotfußpunkt gesucht ist). Punkt–Gerade: Orthogonalitätsbedingung $(g(r)-P)\\cdot\\vec{u}=0$ oder CAS-Minimierung fMin. Windschiefe Geraden: Hilfsebene / gemeinsamer Normalenvektor $\\vec{n}=\\vec{u}\\times\\vec{v}$."
        },
        {
          "term": "Schnittwinkel stets spitz angeben",
          "text": "Durch den Betrag im Zähler ($|\\vec{a}\\cdot\\vec{b}|$) liefert die Formel immer einen Winkel zwischen $0^\\circ$ und $90^\\circ$ – genau wie im Abitur für Schnittwinkel definiert."
        }
      ],
      "formulas": [
        {
          "title": "Schnittwinkel & HNF-Abstandsformeln",
          "tex": "\\begin{gathered} \\cos(\\alpha) = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}|\\cdot|\\vec{v}|} \\;\\;(\\text{G–G / E–E}), \\qquad \\sin(\\alpha) = \\frac{|\\vec{n}\\cdot\\vec{u}|}{|\\vec{n}|\\cdot|\\vec{u}|} \\;\\;(\\text{G–E}) \\\\[6pt] d(P, E) = \\frac{|\\vec{n}\\cdot\\vec{p} - d|}{|\\vec{n}|}, \\qquad d(g, h) = \\frac{|(\\vec{p}_2-\\vec{p}_1)\\cdot(\\vec{u}\\times\\vec{v})|}{|\\vec{u}\\times\\vec{v}|} \\end{gathered}",
          "note": "Mit dem HNF-Term lassen sich im CAS auch alle Punkte einer Geraden mit festem Abstand zu einer Ebene bestimmen!"
        }
      ]
    },
    {
      "id": "geo-matrizen",
      "parent": "geometrie",
      "level": 2,
      "category": "geometrie",
      "title": "LGS & Matrizen / Prozesse",
      "subtitle": "Gauß, Übergangsmatrizen & Markow (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Lineare Gleichungssysteme (LGS) und Matrizen beschreiben algebraische Lösungsräume ebenso wie dynamische Übergangs- und Verflechtungsprozesse (eA). Im Mittelpunkt stehen der Gauß-Algorithmus mit Parametern, Matrix-Vektor-Operationen, Inverse Matrizen für Rückrechnungen sowie Fixvektoren stationärer Grenzverteilungen.",
      "competencies": [
        "LGS (auch mit Parameter) mit Gauß in Stufenform überführen und Lösungsfälle deuten",
        "Prozessdiagramme in Übergangsmatrizen übersetzen und Folge- sowie Vorzustände berechnen",
        "Stationäre Verteilungen / Fixvektoren über Gleichungssysteme bestimmen und deuten"
      ],
      "definitions": [
        {
          "term": "Lösungsvielfalt beim Gauß-Algorithmus",
          "text": "Entsteht in der letzten Zeile der Stufenform $0\\cdot z = b$ mit $b\\neq 0$, existiert keine Lösung; bei $0\\cdot z = 0$ gibt es unendlich viele Lösungen (ein freier Parameter); sonst ist die Lösung eindeutig."
        },
        {
          "term": "Stochastische Matrix vs. Populationsmatrix",
          "text": "Bei stochastischen Übergangsmatrizen (Markow-Ketten) hat jede Spalte die Summe $1$, sodass der Gesamtbestand konstant bleibt. Bei Alters- bzw. Leslie-Matrizen können Populationen dagegen wachsen, schrumpfen oder stagnieren."
        },
        {
          "term": "Rückwärtsrechnen mit der Inversen $M^{-1}$",
          "text": "Gilt $\\vec{v}_{n+1} = M\\cdot\\vec{v}_n$ und ist $M$ invertierbar, so erhält man den Zustand einen Schritt zuvor durch $\\vec{v}_n = M^{-1}\\cdot\\vec{v}_{n+1}$."
        }
      ],
      "formulas": [
        {
          "title": "Mehrstufige Prozesse, Rückrechnung & Fixvektor",
          "tex": "\\begin{gathered} \\vec{v}_n = M^n \\cdot \\vec{v}_0, \\qquad \\vec{v}_0 = M^{-1}\\cdot\\vec{v}_1 \\\\[6pt] M \\cdot \\vec{v}^* = \\vec{v}^* \\quad\\text{mit Nebenbedingung z.\\,B. }\\sum v_i^* = 1 \\end{gathered}",
          "note": "Bei Matrixprodukten im TI-Nspire immer das normale Malzeichen „*“ verwenden, nicht dotP!"
        }
      ]
    },
    {
      "id": "geo-grundlagen",
      "parent": "geo-vektoren",
      "level": 3,
      "category": "geometrie",
      "title": "Ortsvektoren & Betrag",
      "subtitle": "Punkte, Strecken, geometrische Figuren",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Grundlagen des dreidimensionalen Koordinatensystems: Ortsvektoren, Verbindungsvektoren, Streckenlängen und Nachweis spezieller Vierecke oder Dreiecke.",
      "competencies": [
        "Fehlende Eckpunkte von Parallelogrammen oder Quadern bestimmen",
        "Dreiecksarten (gleichschenklig, gleichseitig, rechtwinklig) nachweisen"
      ],
      "definitions": [
        {
          "term": "Parallelogramm-Bedingung",
          "text": "Vier Punkte $A,B,C,D$ bilden genau dann ein Parallelogramm, wenn $\\overrightarrow{AB} = \\overrightarrow{DC}$ (und $A,B,C$ nicht auf einer Geraden liegen)."
        }
      ],
      "formulas": [
        {
          "title": "Betrag & Mittelpunkt",
          "tex": "\\begin{gathered} |\\overrightarrow{AB}| = \\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}, \\\\[6pt] \\vec{m}_{AB} = \\frac{1}{2}(\\vec{a}+\\vec{b}) \\end{gathered}",
          "note": "Schnittpunkt der Raumdiagonalen oder Schwerpunkt: S = ⅓(a+b+c)."
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Matrix & Vektor",
          "command": "norm(B - A)",
          "syntax": "Abstand zweier Punkte A und B",
          "note": "Speichere wichtige Punkte A, B, C am Anfang der Aufgabe mit \":=\".",
          "lines": [
            {
              "expr": "A:=[1,2,0]",
              "res": "Fertig"
            },
            {
              "expr": "B:=[4,6,0]",
              "res": "Fertig"
            },
            {
              "expr": "norm(B-A)",
              "res": "5"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "norm(B - A)",
          "syntax": "Abstand zweier Punkte A und B",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "A:=[1,2,0]",
              "res": "Fertig"
            },
            {
              "expr": "B:=[4,6,0]",
              "res": "Fertig"
            },
            {
              "expr": "norm(B-A)",
              "res": "5"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Mittelpunkt, Abstand & Parallelogramm-Vektorrechnung",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben sind $A(2\\mid -1\\mid 3)$, $B(6\\mid 2\\mid 3)$ und $C(6\\mid 2\\mid 7)$. Berechnen Sie die Seitenlängen $|\\overrightarrow{AB}|$ und $|\\overrightarrow{BC}|$, den Mittelpunkt $M$ der Strecke $\\overline{AC}$ sowie den vierten Punkt $D$ des Parallelogramms $ABCD$.",
          "steps": [
            {
              "label": "Verbindungsvektoren & Längen",
              "tex": "\\overrightarrow{AB}=\\begin{pmatrix}4\\\\3\\\\0\\end{pmatrix}\\Rightarrow |\\overrightarrow{AB}|=5,\\qquad \\overrightarrow{BC}=\\begin{pmatrix}0\\\\0\\\\4\\end{pmatrix}\\Rightarrow |\\overrightarrow{BC}|=4"
            },
            {
              "label": "Mittelpunkt & Punkt D",
              "tex": "M\\!\\left(\\tfrac{2+6}{2}\\,\\middle|\\,\\tfrac{-1+2}{2}\\,\\middle|\\,\\tfrac{3+7}{2}\\right) = M(4\\mid 0{,}5\\mid 5);\\qquad \\overrightarrow{OD} = \\overrightarrow{OA} + \\overrightarrow{BC} = \\begin{pmatrix}2\\\\-1\\\\7\\end{pmatrix}"
            }
          ],
          "answerTex": "|\\overrightarrow{AB}|=5,\\; |\\overrightarrow{BC}|=4,\\; M(4\\mid 0{,}5\\mid 5),\\; D(2\\mid -1\\mid 7)"
        }
      ]
    },
    {
      "id": "geo-lin-unabh",
      "parent": "geo-vektoren",
      "level": 3,
      "category": "geometrie",
      "title": "Lineare Unabhängigkeit",
      "subtitle": "Kollinearität & Komplanarität",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Untersuchung, ob Vektoren Vielfache voneinander sind (kollinear) oder ob drei Vektoren in einer gemeinsamen Ebene liegen (komplanar).",
      "competencies": [
        "Kollinearität zweier Vektoren schnell durch Quotientenvergleich prüfen",
        "Lineare Abhängigkeit von drei Vektoren mit Nullvektor-Ansatz entscheiden"
      ],
      "definitions": [
        {
          "term": "Lineare Unabhängigkeit",
          "text": "Vektoren $\\vec{v}_1, \\dots, \\vec{v}_k$ heißen linear unabhängig, wenn $r_1\\vec{v}_1 + \\dots + r_k\\vec{v}_k = \\vec{0}$ nur die triviale Lösung $r_1=\\dots=r_k=0$ hat."
        }
      ],
      "formulas": [
        {
          "title": "Kollinearität & Komplanarität",
          "tex": "\\begin{gathered} \\vec{a} \\parallel \\vec{b} \\iff \\vec{a} = r\\cdot\\vec{b}, \\\\[6pt] r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0} \\;\\text{nur für } r=s=t=0 \\end{gathered}",
          "note": "Nicht-komplanare Vektoren bilden eine Basis des ℝ³."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "rref([v1, v2, v3])",
          "command": "rref([[a1,b1,c1],[a2,b2,c2],[a3,b3,c3]])",
          "syntax": "Einheitsmatrix = linear unabhängig; Nullzeile = abhängig!",
          "sampleInput": "rref([1,0,1; 0,1,1; 0,0,0])",
          "sampleOutput": "[1,0,1; 0,1,1; 0,0,0]",
          "note": "Alternativ det([v1;v2;v3]) ≠ 0 prüfen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "rref([[a1,b1,c1],[a2,b2,c2],[a3,b3,c3]])",
          "syntax": "Einheitsmatrix = linear unabhängig; Nullzeile = abhängig!",
          "sampleInput": "rref([1,0,1; 0,1,1; 0,0,0])",
          "sampleOutput": "[1,0,1; 0,1,1; 0,0,0]",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Lineare Unabhängigkeit dreier Raumvektoren prüfen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Untersuchen Sie, ob die Vektoren $\\vec{a}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}$, $\\vec{b}=\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}$ und $\\vec{c}=\\begin{pmatrix}2\\\\3\\\\1\\end{pmatrix}$ linear unabhängig sind.",
          "steps": [
            {
              "label": "Homogenes LGS aufstellen",
              "tex": "r\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+s\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}+t\\begin{pmatrix}2\\\\3\\\\1\\end{pmatrix}=\\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix} \\;\\Rightarrow\\; \\text{I: }r=-2t,\\;\\; \\text{II: }s=-3t"
            },
            {
              "label": "In III einsetzen",
              "tex": "2(-2t) - (-3t) + t = -4t + 3t + t = 0 \\;\\text{(für alle } t \\in \\mathbb{R}\\text{!)} \\;\\Rightarrow\\; \\text{linear abhängig } (2\\vec{a}+3\\vec{b}=\\vec{c})"
            }
          ],
          "answerTex": "\\text{Linear abhängig } (\\vec{c} = 2\\vec{a} + 3\\vec{b})"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-skalar",
      "parent": "geo-vektoren",
      "level": 3,
      "category": "geometrie",
      "title": "Skalarprodukt & Orthogonalität",
      "subtitle": "Rechte Winkel nachweisen",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Das Skalarprodukt ordnet zwei Vektoren eine reelle Zahl zu und ist das zentrale Werkzeug für Orthogonalität, Winkel und das Bestimmen senkrechter Vektoren.",
      "competencies": [
        "Rechte Winkel und Orthogonalkriterien hilfsmittelfrei nachweisen",
        "Unbekannte Koordinate für senkrechte Vektoren berechnen"
      ],
      "definitions": [
        {
          "term": "Orthogonalitätskriterium",
          "text": "Zwei vom Nullvektor verschiedene Vektoren stehen genau dann senkrecht aufeinander ($\\vec{a} \\perp \\vec{b}$), wenn ihr Skalarprodukt $0$ ist."
        }
      ],
      "formulas": [
        {
          "title": "Skalarprodukt (Koordinaten- & Winkelform)",
          "tex": "\\begin{gathered} \\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\vec{a}|\\cdot|\\vec{b}|\\cdot\\cos(\\alpha) \\\\[6pt] \\vec{a}\\perp\\vec{b} \\iff \\vec{a}\\cdot\\vec{b}=0 \\end{gathered}",
          "note": "Ergebnis ist stets ein Skalar (eine Zahl), kein Vektor!"
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Matrix & Vektor → C: Vektor → 3: Skalarprodukt",
          "command": "dotP(a, b)",
          "syntax": "Skalarprodukt zweier Vektoren",
          "sampleInput": "solve(dotP([2, -1, k], [1, 4, 1]) = 0, k)",
          "sampleOutput": "k = 2",
          "note": "Mit solve(dotP(...)=0, k) sofort unbekannte Parameter für 90° finden."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "dotP(a, b)",
          "syntax": "Skalarprodukt zweier Vektoren",
          "sampleInput": "solve(dotP([2, -1, k], [1, 4, 1]) = 0, k)",
          "sampleOutput": "k = 2",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Rechtwinkligkeit und fehlende Koordinate bestimmen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben sind $A(1|2|0)$, $B(3|0|2)$ und $C_k(2|3|k)$. Bestimmen Sie $k$ so, dass das Dreieck $ABC_k$ am Punkt $A$ rechtwinklig ist.",
          "taskTex": "\\overrightarrow{AB} \\perp \\overrightarrow{AC_k}",
          "steps": [
            {
              "label": "1. Richtungsvektoren von A aus bilden",
              "tex": "\\overrightarrow{AB} = \\begin{pmatrix}2\\\\-2\\\\2\\end{pmatrix}, \\qquad \\overrightarrow{AC_k} = \\begin{pmatrix}1\\\\1\\\\k\\end{pmatrix}"
            },
            {
              "label": "2. Skalarprodukt gleich Null setzen",
              "tex": "\\overrightarrow{AB}\\cdot\\overrightarrow{AC_k} = 2\\cdot 1 + (-2)\\cdot 1 + 2\\cdot k = 2k = 0 \\;\\Longrightarrow\\; k = 0"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A:=[1,2,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "B:=[3,0,2]",
                  "res": "Fertig"
                },
                {
                  "expr": "C:=[2,3,k]",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(dotP(B-A, C-A)=0, k)",
                  "res": "k = 0"
                }
              ],
              "hint": "Auf die gemeinsame Ecke A achten: Vektoren AB und AC verwenden!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A:=(1,2,0)",
                  "res": "definiert"
                },
                {
                  "expr": "B:=(3,0,2)",
                  "res": "definiert"
                },
                {
                  "expr": "C:=(2,3,k)",
                  "res": "definiert"
                },
                {
                  "expr": "Löse(Skalarprodukt(B-A, C-A)=0, k)",
                  "res": "{k = 0}"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "k = 0 \\quad\\text{(also } C(2|3|0)\\text{)}"
        },
        {
          "title": "Orthogonalen Vektor zu einer Geraden im Raum finden",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie den Parameter $t$, sodass der Vektor $\\vec{v}_t = \\begin{pmatrix}2+t\\\\4-2t\\\\1\\end{pmatrix}$ senkrecht auf $\\vec{u} = \\begin{pmatrix}1\\\\3\\\\-2\\end{pmatrix}$ steht.",
          "steps": [
            {
              "label": "Skalarprodukt gleich 0 setzen",
              "tex": "(2+t)\\cdot 1 + (4-2t)\\cdot 3 + 1\\cdot(-2) = 0 \\Leftrightarrow 2+t + 12 - 6t - 2 = 0"
            },
            {
              "label": "Nach t auflösen",
              "tex": "12 - 5t = 0 \\;\\Rightarrow\\; t = 2{,}4"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "solve(dotP([2+t, 4-2*t, 1], [1, 3, -2]) = 0, t)",
                  "res": "t = 2.4"
                }
              ],
              "hint": "Bei orthogonalen Vektoren ist das Skalarprodukt dotP immer 0."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Löse((2+t)*1 + (4-2*t)*3 - 2 = 0, t)",
                  "res": "{t = 2.4}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "t = 2{,}4"
        }
      ]
    },
    {
      "id": "geo-normalen",
      "parent": "geo-vektoren",
      "level": 3,
      "category": "geometrie",
      "title": "Normalenvektor & Kreuzprodukt",
      "subtitle": "Orthogonaler Vektor zu zwei Richtungen",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Berechnung eines orthogonalen Vektors ($\\vec{n}\\cdot\\vec{u}=0,\\; \\vec{n}\\cdot\\vec{v}=0$) mithilfe des Vektorprodukts.",
      "competencies": [
        "Normalenvektor hilfsmittelfrei via Gleichungssystem oder Kreuzprodukt bestimmen",
        "Dreiecks- und Parallelogrammflächen über $|\\vec{u}\\times\\vec{v}|$ berechnen"
      ],
      "definitions": [
        {
          "term": "Hinweis zu Niedersachsen",
          "text": "Das Kreuzprodukt wird im Kerncurriculum nicht zwingend vorausgesetzt (LGS via Skalarprodukt genügt immer), ist aber als schnelles Werkzeug und für Flächen nützlich."
        }
      ],
      "formulas": [
        {
          "title": "LGS-Ansatz & Kreuzprodukt",
          "tex": "\\begin{cases}\\vec{n}\\cdot\\vec{u}=0\\\\\\vec{n}\\cdot\\vec{v}=0\\end{cases} \\qquad \\vec{u}\\times\\vec{v} = \\begin{pmatrix}u_2 v_3 - u_3 v_2\\\\ u_3 v_1 - u_1 v_3\\\\ u_1 v_2 - u_2 v_1\\end{pmatrix}",
          "note": "Fläche des Parallelogramms: A = |u × v|; Dreieck: ½|u × v|."
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Matrix & Vektor → C: Vektor → 2: Kreuzprodukt",
          "command": "crossP(u, v)",
          "syntax": "Liefert direkt einen Normalenvektor zu u und v",
          "sampleInput": "crossP([1,2,-1], [0,1,3])",
          "sampleOutput": "[7, -3, 1]",
          "note": "Nach crossP ggf. durch gemeinsamen Teiler kürzen, um einfache Zahlen zu erhalten."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "crossP(u, v)",
          "syntax": "Liefert direkt einen Normalenvektor zu u und v",
          "sampleInput": "crossP([1,2,-1], [0,1,3])",
          "sampleOutput": "[7, -3, 1]",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Normalenvektor & Dreiecksfläche mithilfe des Kreuzprodukts (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Gegeben ist das Dreieck $ABC$ mit $A(1\\mid 0\\mid 2)$, $B(4\\mid 2\\mid 2)$ und $C(1\\mid 3\\mid 5)$. Bestimmen Sie einen Normalenvektor $\\vec{n}$ der Dreiecksebene sowie den Flächeninhalt des Dreiecks.",
          "steps": [
            {
              "label": "Spannvektoren & Kreuzprodukt",
              "tex": "\\overrightarrow{AB}=\\begin{pmatrix}3\\\\2\\\\0\\end{pmatrix},\\quad \\overrightarrow{AC}=\\begin{pmatrix}0\\\\3\\\\3\\end{pmatrix} \\;\\Rightarrow\\; \\vec{n} = \\overrightarrow{AB}\\times\\overrightarrow{AC} = \\begin{pmatrix}6\\\\-9\\\\9\\end{pmatrix}"
            },
            {
              "label": "Halber Betrag als Dreiecksfläche",
              "tex": "A_{\\triangle} = \\frac{1}{2}|\\vec{n}| = \\frac{1}{2}\\sqrt{36+81+81} = \\frac{1}{2}\\sqrt{198} \\approx 7{,}04\\text{ FE}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "AB:=[3,2,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "AC:=[0,3,3]",
                  "res": "Fertig"
                },
                {
                  "expr": "n:=crossP(AB, AC)",
                  "res": "[6, -9, 9]"
                },
                {
                  "expr": "approx(0.5*norm(n))",
                  "res": "7.03562"
                }
              ],
              "hint": "Für eine Koordinatenform darf der Normalenvektor beliebig gekürzt werden (z. B. [2, -3, 3]); für die Dreiecksfläche muss jedoch der ursprüngliche Betrag |AB × AC| genutzt werden!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "n:=Kreuzprodukt((3,2,0), (0,3,3))",
                  "res": "(6, -9, 9)"
                },
                {
                  "expr": "0.5*Länge(n)",
                  "res": "7.04"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\vec{n}=\\begin{pmatrix}6\\\\-9\\\\9\\end{pmatrix},\\quad A_{\\triangle}\\approx 7{,}04\\text{ FE}"
        }
      ]
    },
    {
      "id": "geo-geraden",
      "parent": "geo-objekte",
      "level": 3,
      "category": "geometrie",
      "title": "Geraden in Parameterform",
      "subtitle": "Stützvektor, Richtungsvektor & Punktprobe",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Beschreibung räumlicher Geraden durch einen Stützvektor und einen Richtungsvektor sowie Punktproben und Streckenbegrenzung ($0 \\le r \\le 1$).",
      "competencies": [
        "Geradengleichung durch zwei Punkte aufstellen",
        "Punktproben durchführen und Parameter auf Strecken eingrenzen"
      ],
      "definitions": [
        {
          "term": "Strecke vs. Gerade",
          "text": "Die Gerade $\\vec{x}=\\vec{a}+r(\\vec{b}-\\vec{a})$ beschreibt für $0\\le r\\le 1$ genau die Strecke $\\overline{AB}$."
        }
      ],
      "formulas": [
        {
          "title": "Parameterform einer Geraden",
          "tex": "g:\\;\\vec{x} = \\vec{p} + r\\cdot\\vec{u} \\quad (r \\in \\mathbb{R})",
          "note": "Bewegungsgleichung im Kontext: p = Startort, u = Geschwindigkeitsvektor, r = Zeit t."
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "linSolve(P = p + r*u, r)",
          "command": "solve([x1,x2,x3] = p + r*u, r)",
          "syntax": "Schnelle Punktprobe mit Parameterwert",
          "sampleInput": "solve([5,4,1] = [1,2,3]+r*[2,1,-1], r)",
          "sampleOutput": "r = 2",
          "note": "Gibt es ein eindeutiges r, liegt der Punkt auf g."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve([x1,x2,x3] = p + r*u, r)",
          "syntax": "Schnelle Punktprobe mit Parameterwert",
          "sampleInput": "solve([5,4,1] = [1,2,3]+r*[2,1,-1], r)",
          "sampleOutput": "r = 2",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Punktprobe auf einer Strecke prüfen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben sind $A(1\\mid 4\\mid -2)$ und $B(5\\mid 0\\mid 6)$. Stellen Sie eine Gleichung der Geraden $g$ durch $A$ und $B$ auf und prüfen Sie, ob $P(3\\mid 2\\mid 2)$ auf der Strecke $\\overline{AB}$ liegt.",
          "steps": [
            {
              "label": "Parametergleichung aufstellen",
              "tex": "g:\\; \\vec{x} = \\begin{pmatrix}1\\\\4\\\\-2\\end{pmatrix} + r\\begin{pmatrix}4\\\\-4\\\\8\\end{pmatrix}"
            },
            {
              "label": "Punktprobe & Parameterbereich prüfen",
              "tex": "\\begin{pmatrix}1+4r\\\\4-4r\\\\-2+8r\\end{pmatrix} = \\begin{pmatrix}3\\\\2\\\\2\\end{pmatrix} \\;\\Rightarrow\\; r = 0{,}5 \\text{ in allen 3 Zeilen}. \\text{ Da } 0\\le 0{,}5\\le 1 \\Rightarrow P \\in \\overline{AB}."
            }
          ],
          "answerTex": "r = 0{,}5 \\in [0;1] \\;\\Rightarrow\\; P \\text{ liegt genau in der Mitte von } \\overline{AB}"
        }
      ]
    },
    {
      "id": "geo-ebenen-param",
      "parent": "geo-objekte",
      "level": 3,
      "category": "geometrie",
      "title": "Ebenen in Parameterform",
      "subtitle": "Stützpunkt und zwei Spannvektoren",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Darstellung einer Ebene durch drei nicht auf einer Geraden liegende Punkte mittels Stützvektor und zwei linear unabhängigen Spannvektoren.",
      "competencies": [
        "Parameterform aus drei Punkten, Gerade+Punkt oder zwei Geraden aufstellen",
        "Begrenzte Flächenstücke (z. B. Dreiecke/Parallelogramme) über $r,s$-Bedingungen beschreiben"
      ],
      "definitions": [
        {
          "term": "Dreiecksbereich",
          "text": "Bei $E: \\vec{x}=\\vec{a}+r\\overrightarrow{AB}+s\\overrightarrow{AC}$ liegen genau die Punkte im Dreieck $ABC$, für die $r\\ge 0$, $s\\ge 0$ und $r+s\\le 1$ gilt."
        }
      ],
      "formulas": [
        {
          "title": "Ebenengleichung aus A, B, C",
          "tex": "\\begin{gathered} E:\\;\\vec{x} = \\vec{a} + r\\cdot\\overrightarrow{AB} + s\\cdot\\overrightarrow{AC} \\\\[6pt] (r,s \\in \\mathbb{R}) \\end{gathered}",
          "note": "Vorab prüfen, dass AB und AC nicht kollinear sind!"
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "linSolve(P = a + r*u + s*v, {r,s})",
          "command": "linSolve([x1,x2,x3] = E(r,s), {r,s})",
          "syntax": "Punktprobe auf Ebene und ggf. im Dreieck (r≥0, s≥0, r+s≤1)",
          "sampleInput": "linSolve([3,2,1]=[1,0,0]+r*[2,1,0]+s*[0,1,1], {r,s})",
          "sampleOutput": "{r=1, s=1}",
          "note": "Für die weitere Rechnung empfiehlt sich Umwandlung in Koordinatenform."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "linSolve([x1,x2,x3] = E(r,s), {r,s})",
          "syntax": "Punktprobe auf Ebene und ggf. im Dreieck (r≥0, s≥0, r+s≤1)",
          "sampleInput": "linSolve([3,2,1]=[1,0,0]+r*[2,1,0]+s*[0,1,1], {r,s})",
          "sampleOutput": "{r=1, s=1}",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Parameterform einer Ebene & Kontrolle eines vierten Punkts",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Stellen Sie eine Parametergleichung der Ebene $E$ durch $A(1\\mid 2\\mid 0)$, $B(3\\mid 2\\mid 1)$ und $C(1\\mid 5\\mid 2)$ auf und prüfen Sie, ob $D(3\\mid 5\\mid 3)$ in $E$ liegt.",
          "steps": [
            {
              "label": "Parametergleichung mit Stützpunkt A",
              "tex": "E:\\; \\vec{x} = \\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix} + r\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix} + s\\begin{pmatrix}0\\\\3\\\\2\\end{pmatrix}"
            },
            {
              "label": "Punkt D einsetzen",
              "tex": "1+2r=3 \\Rightarrow r=1;\\quad 2+3s=5 \\Rightarrow s=1;\\quad 0+1+2 = 3\\;\\checkmark \\;\\Rightarrow\\; D \\in E"
            }
          ],
          "answerTex": "E:\\;\\vec{x}=\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix}+r\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}+s\\begin{pmatrix}0\\\\3\\\\2\\end{pmatrix},\\quad D\\in E"
        }
      ]
    },
    {
      "id": "geo-ebenen-koord",
      "parent": "geo-objekte",
      "level": 3,
      "category": "geometrie",
      "title": "Normalen- & Koordinatenform",
      "subtitle": "Effizienteste Form im eA-Abitur",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Die Koordinaten- und Normalenform ermöglicht extrem schnelle Punktproben, Durchstoßpunkte, Schnittwinkel und Abstände (HNF).",
      "competencies": [
        "Ebenen von Parameter- in Normalen- und Koordinatenform umwandeln",
        "Besondere Lagen (parallel zu Koordinatenachsen/-ebenen) sofort erkennen"
      ],
      "definitions": [
        {
          "term": "Normalen- vs. Koordinatenform",
          "text": "Aus $\\vec{n}\\cdot(\\vec{x}-\\vec{p})=0$ entsteht durch Ausmultiplizieren unmittelbar $n_1 x_1 + n_2 x_2 + n_3 x_3 = d$ mit $d = \\vec{n}\\cdot\\vec{p}$."
        }
      ],
      "formulas": [
        {
          "title": "Normalenform → Koordinatenform",
          "tex": "\\begin{gathered} \\vec{n}\\cdot(\\vec{x}-\\vec{p}) = 0 \\;\\Longleftrightarrow\\; n_1 x_1 + n_2 x_2 + n_3 x_3 = d \\\\[6pt] (d = \\vec{n}\\cdot\\vec{p}) \\end{gathered}",
          "note": "Fehlt eine Variable (z. B. 2x₁+3x₃=6), ist E parallel zur entsprechenden Achse (x₂-Achse)."
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "crossP + dotP",
          "command": "crossP & dotP",
          "syntax": "Parameterform in 2 Befehlen in Koordinatenform umwandeln",
          "note": "Erzeugt sofort die fertige Koordinatengleichung!",
          "lines": [
            {
              "expr": "n:=crossP([1,0,2],[0,1,-1])",
              "res": "[-2, 1, 1]"
            },
            {
              "expr": "dotP(n,[x1,x2,x3]-[1,2,0])=0",
              "res": "-2*x1 + x2 + x3 = 0"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "crossP & dotP",
          "syntax": "Parameterform in 2 Befehlen in Koordinatenform umwandeln",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "n:=crossP([1,0,2],[0,1,-1])",
              "res": "[-2, 1, 1]"
            },
            {
              "expr": "dotP(n,[x1,x2,x3]-[1,2,0])=0",
              "res": "-2*x1 + x2 + x3 = 0"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Normalenvektor ablesen & Punktprobe durchführen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist die Ebene $E: 2x_1 - x_2 + 3x_3 = 9$. Geben Sie einen Normalenvektor $\\vec{n}$ an und prüfen Sie, ob $P(2|1|2)$ in $E$ liegt.",
          "taskTex": "E:\\; 2x_1 - x_2 + 3x_3 = 9, \\qquad P(2\\mid 1\\mid 2)",
          "steps": [
            {
              "label": "1. Normalenvektor ablesen",
              "tex": "\\vec{n} = \\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}"
            },
            {
              "label": "2. Punktprobe",
              "tex": "2\\cdot 2 - 1\\cdot 1 + 3\\cdot 2 = 4 - 1 + 6 = 9 \\;\\checkmark \\;\\Longrightarrow\\; P \\in E"
            }
          ],
          "answerTex": "\\vec{n} = \\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}, \\qquad P \\in E"
        },
        {
          "title": "Umwandlung Parameterform → Koordinatenform",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie eine Koordinatengleichung der Ebene $E$ durch $A(2|0|1)$, $B(4|1|1)$ und $C(2|2|2)$.",
          "taskTex": "E:\\;\\vec{x} = \\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix} + r\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix} + s\\begin{pmatrix}0\\\\2\\\\1\\end{pmatrix}",
          "steps": [
            {
              "label": "1. Normalenvektor bestimmen (LGS oder Kreuzprodukt)",
              "tex": "\\vec{n} = \\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}\\times\\begin{pmatrix}0\\\\2\\\\1\\end{pmatrix} = \\begin{pmatrix}1\\\\-2\\\\4\\end{pmatrix}"
            },
            {
              "label": "2. Konstante d mit Stützpunkt A berechnen",
              "tex": "d = \\vec{n}\\cdot\\vec{a} = 1\\cdot 2 + (-2)\\cdot 0 + 4\\cdot 1 = 6"
            },
            {
              "label": "3. Koordinatenform notieren & Punktprobe",
              "tex": "E:\\; x_1 - 2x_2 + 4x_3 = 6 \\quad (\\text{Probe } B: 4-2+4=6\\;\\checkmark)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A:=[2,0,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "u:=[2,1,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "v:=[0,2,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "n:=crossP(u, v)",
                  "res": "[1, -2, 4]"
                },
                {
                  "expr": "dotP(n, [x1,x2,x3]) = dotP(n, A)",
                  "res": "x1 - 2*x2 + 4*x3 = 6"
                }
              ],
              "hint": "Genial einfach: dotP(n, [x1,x2,x3]) = dotP(n, A) liefert sofort die saubere Gleichung."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A:=(2,0,1)",
                  "res": "definiert"
                },
                {
                  "expr": "B:=(4,1,1)",
                  "res": "definiert"
                },
                {
                  "expr": "C:=(2,2,2)",
                  "res": "definiert"
                },
                {
                  "expr": "Ebene(A, B, C)",
                  "res": "x - 2y + 4z = 6"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "E:\\; x_1 - 2x_2 + 4x_3 = 6"
        }
      ]
    },
    {
      "id": "geo-spuren",
      "parent": "geo-objekte",
      "level": 3,
      "category": "geometrie",
      "title": "Spurpunkte & Spurgeraden",
      "subtitle": "Schnitt mit Koordinatenachsen & -ebenen",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Schnittpunkte von Geraden und Ebenen mit den Koordinatenachsen bzw. Koordinatenebenen zum anschaulichen Zeichnen im Schrägbild.",
      "competencies": [
        "Achsenabschnitte einer Ebene sofort ablesen ($x_2=x_3=0$ etc.)",
        "Spurdreieck einer Ebene im Koordinatensystem zeichnen"
      ],
      "definitions": [
        {
          "term": "Spurpunkte einer Ebene",
          "text": "Die Durchstoßpunkte $S_1(s_1|0|0)$, $S_2(0|s_2|0)$, $S_3(0|0|s_3)$ durch die drei Koordinatenachsen."
        }
      ],
      "formulas": [
        {
          "title": "Achsenabschnittsform",
          "tex": "\\begin{gathered} \\frac{x_1}{s_1} + \\frac{x_2}{s_2} + \\frac{x_3}{s_3} = 1 \\\\[6pt] \\text{mit } S_1(s_1|0|0),\\, S_2(0|s_2|0),\\, S_3(0|0|s_3) \\end{gathered}",
          "note": "Aus Koordinatenform einfach durch Division durch d."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "solve(...)",
          "command": "solve(2*x1+3*x2+6*x3=12 and x2=0 and x3=0, x1)",
          "syntax": "Jeweils zwei Koordinaten Null setzen",
          "sampleInput": "solve({2*x1+3*x2+6*x3=12, x2=0, x3=0}, {x1,x2,x3})",
          "sampleOutput": "{x1=6, x2=0, x3=0}",
          "note": "Für Spurgerade in der x1-x2-Ebene einfach x3=0 in E einsetzen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(2*x1+3*x2+6*x3=12 and x2=0 and x3=0, x1)",
          "syntax": "Jeweils zwei Koordinaten Null setzen",
          "sampleInput": "solve({2*x1+3*x2+6*x3=12, x2=0, x3=0}, {x1,x2,x3})",
          "sampleOutput": "{x1=6, x2=0, x3=0}",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Spurpunkte & Spurgeraden einer Ebene berechnen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist die Ebene $E: 3x_1 + 2x_2 + 6x_3 = 12$. Bestimmen Sie die drei Spurpunkte von $E$ sowie eine Gleichung der Spurgeraden in der $x_1x_2$-Ebene.",
          "steps": [
            {
              "label": "Jeweils zwei Koordinaten gleich 0 setzen",
              "tex": "S_1(4\\mid 0\\mid 0),\\qquad S_2(0\\mid 6\\mid 0),\\qquad S_3(0\\mid 0\\mid 2)"
            },
            {
              "label": "Spurgerade durch S1 und S2",
              "tex": "g_{12}:\\; \\vec{x} = \\begin{pmatrix}4\\\\0\\\\0\\end{pmatrix} + r\\begin{pmatrix}-4\\\\6\\\\0\\end{pmatrix}"
            }
          ],
          "answerTex": "S_1(4\\mid 0\\mid 0),\\; S_2(0\\mid 6\\mid 0),\\; S_3(0\\mid 0\\mid 2)"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-lage-gg",
      "parent": "geo-lage",
      "level": 3,
      "category": "geometrie",
      "title": "Gerade – Gerade",
      "subtitle": "Identisch, parallel, Schnitt, windschief",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Vollständige Fallunterscheidung zweier Geraden im $\\mathbb{R}^3$: Erst Richtungsvektoren auf Kollinearität prüfen, dann Gleichungssystem aufstellen.",
      "competencies": [
        "Alle 4 Lagefälle zweifelsfrei unterscheiden",
        "Begegnung vs. Bahnkreuzung bei Bewegungsgleichungen unterscheiden (gleicher Parameter $t$ vs. $r, s$)"
      ],
      "definitions": [
        {
          "term": "Kollision vs. Schnittpunkt",
          "text": "Schneiden sich zwei Bahnen (verschiedene Zeiten $r \\neq s$), gibt es einen Schnittpunkt der Geraden; eine Kollision tritt nur bei $r = s = t$ auf!"
        }
      ],
      "formulas": [
        {
          "title": "4-Fälle-Schema",
          "tex": "\\vec{u} = k\\vec{v} \\;\\text{?}\\begin{cases}\\text{Ja: Punktprobe}\\;\\to\\;\\text{identisch / echt parallel}\\\\\\text{Nein: LGS }\\vec{p}_1+r\\vec{u}=\\vec{p}_2+s\\vec{v}\\;\\to\\;\\text{Schnittpunkt / windschief}\\end{cases}",
          "note": "Merke: Im ℝ³ können Geraden windschief sein!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "linSolve(g(r) = h(s), {r,s})",
          "command": "linSolve(p1+r*u = p2+s*v, {r,s})",
          "syntax": "Achtung: Zwei unterschiedliche Parameternamen (r und s) nutzen!",
          "sampleInput": "linSolve([1,0,2]+r*[1,2,-1] = [4,3,0]+s*[1,-1,0], {r,s})",
          "sampleOutput": "{r=2, s=-1}",
          "note": "Danach r=2 in g(r) einsetzen, um den Schnittpunkt S zu erhalten."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "linSolve(p1+r*u = p2+s*v, {r,s})",
          "syntax": "Achtung: Zwei unterschiedliche Parameternamen (r und s) nutzen!",
          "sampleInput": "linSolve([1,0,2]+r*[1,2,-1] = [4,3,0]+s*[1,-1,0], {r,s})",
          "sampleOutput": "{r=2, s=-1}",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Windschiefheit zweier Geraden nachweisen",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Untersuchen Sie die gegenseitige Lage der Geraden $g:\\vec{x}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+r\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}$ und $h:\\vec{x}=\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}+s\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$.",
          "taskTex": "\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+r\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix} = \\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}+s\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}",
          "steps": [
            {
              "label": "1. Richtungsvektoren prüfen",
              "tex": "\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix} \\neq k\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix} \\quad\\text{(nicht kollinear } \\Rightarrow \\text{ Schnitt oder windschief)}"
            },
            {
              "label": "2. LGS lösen",
              "tex": "\\text{II: } r = 1, \\quad \\text{III: } 2 = 1 + s \\Rightarrow s = 1 \\;\\xrightarrow{\\text{Probe in I}}\\; 1+2(1)=3 \\neq 0+1=1"
            },
            {
              "label": "3. Schlussfolgerung",
              "tex": "\\text{Widerspruch in Zeile I} \\;\\Longrightarrow\\; g \\text{ und } h \\text{ sind windschief.}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g(r):=[1,0,2]+r*[2,1,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "h(s):=[0,1,1]+s*[1,0,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "linSolve(g(r)=h(s), {r,s})",
                  "res": "Keine Lösung gefunden"
                },
                {
                  "expr": "solve([2,1,0]=k*[1,0,1], k)",
                  "res": "false"
                }
              ],
              "hint": "Keine Lösung + Richtungsvektoren nicht kollinear (false) ⇒ sicher windschief."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g: X=(1,0,2)+r*(2,1,0)",
                  "res": "definiert"
                },
                {
                  "expr": "h: X=(0,1,1)+s*(1,0,1)",
                  "res": "definiert"
                },
                {
                  "expr": "Schneide(g, h)",
                  "res": "undefiniert"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "g \\text{ und } h \\text{ sind windschief.}"
        },
        {
          "title": "Schnittpunkt zweier Geraden im Raum berechnen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Weisen Sie nach, dass sich die Geraden $g: \\vec{x}=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}+r\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}$ und $h: \\vec{x}=\\begin{pmatrix}5\\\\-2\\\\3\\end{pmatrix}+s\\begin{pmatrix}-1\\\\1\\\\2\\end{pmatrix}$ schneiden, und berechnen Sie den Schnittpunkt.",
          "steps": [
            {
              "label": "Aus Zeile I und III r und s bestimmen",
              "tex": "\\text{I: } 1+r = 5-s \\Rightarrow r+s=4;\\qquad \\text{III: } 3+2r = 3+2s \\Rightarrow r=s \\;\\Rightarrow\\; r=2,\\; s=2"
            },
            {
              "label": "Probe in Zeile II & Schnittpunkt S",
              "tex": "\\text{II: } 2-2 = 0,\\; -2+2 = 0\\;\\checkmark \\;\\Rightarrow\\; S(3\\mid 0\\mid 7)"
            }
          ],
          "answerTex": "r=2,\\; s=2 \\;\\Rightarrow\\; S(3\\mid 0\\mid 7)"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-lage-ge",
      "parent": "geo-lage",
      "level": 3,
      "category": "geometrie",
      "title": "Gerade – Ebene",
      "subtitle": "Durchstoßpunkt berechnen",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Einsetzen der Geradengleichung in die Koordinatenform der Ebene liefert in einem Zug, ob die Gerade schneidet, parallel verläuft oder in $E$ liegt.",
      "competencies": [
        "Durchstoßpunkt durch Einsetzen in Koordinatenform schnell berechnen",
        "Schattenwürfe auf Ebenen (z. B. Boden oder Dachfläche) modellieren"
      ],
      "definitions": [
        {
          "term": "Lösungsfälle",
          "text": "Eindeutiges $r$: Durchstoßpunkt $S$; wahre Aussage ($0=0$): $g \\subset E$; Widerspruch ($0=5$): $g \\parallel E$."
        }
      ],
      "formulas": [
        {
          "title": "Einsetzverfahren in Koordinatenform",
          "tex": "n_1(p_1+r u_1) + n_2(p_2+r u_2) + n_3(p_3+r u_3) = d \\;\\Longrightarrow\\; r_S",
          "note": "Alternative über Normalenvektor: n·u = 0 ⇔ g parallel zu E oder g in E."
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "solve(E(g(r)), r)",
          "command": "solve(dotP(n, p+r*u)=d, r)",
          "syntax": "Durchstoßparameter r sofort ermitteln und in g(r) einsetzen",
          "note": "Danach g(2) liefert den Durchstoßpunkt (1|4|0).",
          "lines": [
            {
              "expr": "g(r):=[1,2,4]+r*[0,1,-2]",
              "res": "Fertig"
            },
            {
              "expr": "solve(dotP([1,1,1],g(r))=5, r)",
              "res": "r = 2"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(dotP(n, p+r*u)=d, r)",
          "syntax": "Durchstoßparameter r sofort ermitteln und in g(r) einsetzen",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "g(r):=[1,2,4]+r*[0,1,-2]",
              "res": "Fertig"
            },
            {
              "expr": "solve(dotP([1,1,1],g(r))=5, r)",
              "res": "r = 2"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Durchstoßpunkt einer Flugbahn durch eine Ebene (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie den Durchstoßpunkt der Geraden $g: \\vec{x} = \\begin{pmatrix}2\\\\1\\\\5\\end{pmatrix} + r\\begin{pmatrix}1\\\\-2\\\\-1\\end{pmatrix}$ durch die Ebene $E: 2x_1 - x_2 + 3x_3 = 10$.",
          "steps": [
            {
              "label": "g(r) in die Koordinatengleichung einsetzen",
              "tex": "2(2+r) - (1-2r) + 3(5-r) = 10 \\Leftrightarrow 4 + 2r - 1 + 2r + 15 - 3r = 10 \\Leftrightarrow r + 18 = 10"
            },
            {
              "label": "Parameter r = -8 in g einsetzen",
              "tex": "r = -8 \\;\\Rightarrow\\; D(2-8\\mid 1+16\\mid 5+8) = D(-6\\mid 17\\mid 13)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g(r):=[2,1,5]+r*[1,-2,-1]",
                  "res": "Fertig"
                },
                {
                  "expr": "r0:=solve(dotP([2,-1,3], g(r))=10, r)",
                  "res": "r = -8"
                },
                {
                  "expr": "g(-8)",
                  "res": "[-6, 17, 13]"
                }
              ],
              "hint": "Mit dem Skalarprodukt dotP([2,-1,3], g(r)) = 10 prüft man den Schnitt von Gerade und Ebene in einer Gleichung."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g:=Gerade((2,1,5), Vektor((1,-2,-1)))",
                  "res": "definiert"
                },
                {
                  "expr": "E: 2x - y + 3z = 10",
                  "res": "definiert"
                },
                {
                  "expr": "Schneide(g, E)",
                  "res": "(-6, 17, 13)"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "D(-6\\mid 17\\mid 13)"
        }
      ]
    },
    {
      "id": "geo-lage-ee",
      "parent": "geo-lage",
      "level": 3,
      "category": "geometrie",
      "title": "Ebene – Ebene",
      "subtitle": "Schnittgerade bestimmen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Zwei Ebenen sind entweder identisch, echt parallel (kollineare Normalenvektoren) oder schneiden sich in einer Schnittgeraden $g$.",
      "competencies": [
        "Parallelität anhand der Normalenvektoren prüfen",
        "Schnittgerade zweier Koordinatenformen mit freiem Parameter $t$ berechnen"
      ],
      "definitions": [
        {
          "term": "Schnittgeraden-Rezept",
          "text": "Beide Koordinatengleichungen als unterbestimmtes LGS (2 Gleichungen, 3 Unbekannte) lösen: Eine Variable als Parameter $x_3 = t$ wählen."
        }
      ],
      "formulas": [
        {
          "title": "Normalenvektor-Test",
          "tex": "\\vec{n}_1 = k\\cdot\\vec{n}_2 \\;\\Longrightarrow\\; E_1 \\parallel E_2 \\text{ oder } E_1 = E_2",
          "note": "Sonst existiert immer eine Schnittgerade!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "linSolve({E1, E2}, {x1,x2,x3})",
          "command": "linSolve({2*x1+x2-x3=4, x1-x2+2*x3=5}, {x1,x2,x3})",
          "syntax": "CAS gibt direkt Parameterdarstellung mit c1 aus!",
          "sampleInput": "linSolve({2*x1+x2-x3=4, x1-x2+2*x3=5}, {x1,x2,x3})",
          "sampleOutput": "{x1=(3-c1)/3, x2=(c1+6)/3, x3=c1}",
          "note": "Die Konstante c1 kann in der Niederschrift einfach r oder t genannt werden."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "linSolve({2*x1+x2-x3=4, x1-x2+2*x3=5}, {x1,x2,x3})",
          "syntax": "CAS gibt direkt Parameterdarstellung mit c1 aus!",
          "sampleInput": "linSolve({2*x1+x2-x3=4, x1-x2+2*x3=5}, {x1,x2,x3})",
          "sampleOutput": "{x1=(3-c1)/3, x2=(c1+6)/3, x3=c1}",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Schnittgerade zweier Ebenen bestimmen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie eine Parametergleichung der Schnittgeraden $s$ der beiden Ebenen $E_1: x_1 + x_2 + x_3 = 6$ und $E_2: x_1 - x_2 + 3x_3 = 2$.",
          "steps": [
            {
              "label": "Additionsverfahren: E1 + E2 und E1 - E2",
              "tex": "\\text{I+II: } 2x_1 + 4x_3 = 8 \\Rightarrow x_1 = 4 - 2x_3;\\qquad \\text{I-II: } 2x_2 - 2x_3 = 4 \\Rightarrow x_2 = 2 + x_3"
            },
            {
              "label": "x3 = t wählen",
              "tex": "s:\\; \\vec{x} = \\begin{pmatrix}4\\\\2\\\\0\\end{pmatrix} + t\\begin{pmatrix}-2\\\\1\\\\1\\end{pmatrix},\\quad t \\in \\mathbb{R}"
            }
          ],
          "answerTex": "s:\\; \\vec{x}=\\begin{pmatrix}4\\\\2\\\\0\\end{pmatrix}+t\\begin{pmatrix}-2\\\\1\\\\1\\end{pmatrix}"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-winkel",
      "parent": "geo-metrik",
      "level": 3,
      "category": "geometrie",
      "title": "Schnittwinkel",
      "subtitle": "Gerade–Gerade, Gerade–Ebene, Ebene–Ebene",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Berechnung spitzer Schnittwinkel ($0^\\circ \\le \\alpha \\le 90^\\circ$) mittels Betrag im Zähler der Kosinus- bzw. Sinusformel.",
      "competencies": [
        "Betragsstriche im Zähler für spitze Winkel stets setzen",
        "Besonderheit $\\sin(\\alpha)$ bei Gerade–Ebene erklären (Komplementärwinkel zu $\\vec{n}$!)"
      ],
      "definitions": [
        {
          "term": "Warum Sinus bei Gerade–Ebene?",
          "text": "Der Normalenvektor $\\vec{n}$ steht senkrecht auf der Ebene. Der Winkel $\\varphi$ zwischen $\\vec{u}$ und $\\vec{n}$ ergänzt den Schnittwinkel $\\alpha$ zu $90^\\circ$, also $\\sin(\\alpha) = \\cos(90^\\circ-\\alpha)$."
        }
      ],
      "formulas": [
        {
          "title": "Gerade–Gerade & Ebene–Ebene (cos)",
          "tex": "\\begin{gathered} \\cos(\\alpha) = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}|\\cdot|\\vec{v}|} \\\\[6pt] \\text{bzw.}\\quad \\cos(\\alpha) = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\cdot|\\vec{n}_2|} \\end{gathered}",
          "note": "Beide arbeiten mit cosinus!"
        },
        {
          "title": "Gerade–Ebene (sin)",
          "tex": "\\sin(\\alpha) = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\cdot|\\vec{n}|}",
          "note": "Klassische Fehlerquelle im Abitur — hier steht SINUS!"
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Trig-Menü (DEG-Modus!)",
          "command": "sin^-1(abs(dotP(u,n))/(norm(u)*norm(n)))",
          "syntax": "Achtung: Winkelmodus muss auf DEG stehen",
          "sampleInput": "sin^-1(abs(dotP([1,2,2],[0,0,1]))/(norm([1,2,2])*norm([0,0,1])))",
          "sampleOutput": "41.81°",
          "note": "Ergebnis für spitze Schnittwinkel muss zwischen 0° und 90° liegen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "sin^-1(abs(dotP(u,n))/(norm(u)*norm(n)))",
          "syntax": "Achtung: Winkelmodus muss auf DEG stehen",
          "sampleInput": "sin^-1(abs(dotP([1,2,2],[0,0,1]))/(norm([1,2,2])*norm([0,0,1])))",
          "sampleOutput": "41.81°",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Schnittwinkel Gerade–Ebene vs. Ebene–Ebene (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Gegeben sind die Ebene $E: 2x_1 + x_2 - 2x_3 = 7$ und die Gerade $g: \\vec{x}=\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}+r\\begin{pmatrix}1\\\\4\\\\1\\end{pmatrix}$. Berechnen Sie den Schnittwinkel zwischen $g$ und $E$ sowie den Schnittwinkel von $E$ mit der $x_1x_2$-Ebene.",
          "steps": [
            {
              "label": "Winkel Gerade–Ebene mit Sinus",
              "tex": "\\sin(\\alpha) = \\frac{|\\vec{n}\\cdot\\vec{u}|}{|\\vec{n}|\\cdot|\\vec{u}|} = \\frac{|2+4-2|}{3\\cdot\\sqrt{18}} = \\frac{4}{9\\sqrt{2}} \\;\\Rightarrow\\; \\alpha \\approx 18{,}32^\\circ"
            },
            {
              "label": "Winkel Ebene–Ebene mit Kosinus",
              "tex": "\\cos(\\beta) = \\frac{|\\vec{n}\\cdot\\vec{e}_3|}{|\\vec{n}|\\cdot 1} = \\frac{2}{3} \\;\\Rightarrow\\; \\beta \\approx 48{,}19^\\circ"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "n:=[2,1,-2]",
                  "res": "Fertig"
                },
                {
                  "expr": "u:=[1,4,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "approx(arcsin(abs(dotP(n,u))/(norm(n)*norm(u)))*180/pi)",
                  "res": "18.3168"
                },
                {
                  "expr": "approx(arccos(2/3)*180/pi)",
                  "res": "48.1897"
                }
              ],
              "hint": "Gerade–Ebene nutzt arcsin(), Ebene–Ebene hingegen arccos()!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "E: 2x + y - 2z = 7",
                  "res": "definiert"
                },
                {
                  "expr": "g:=Gerade((0,0,1), Vektor((1,4,1)))",
                  "res": "definiert"
                },
                {
                  "expr": "Winkel(g, E)",
                  "res": "18.32°"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\alpha \\approx 18{,}32^\\circ,\\quad \\beta \\approx 48{,}19^\\circ"
        }
      ]
    },
    {
      "id": "geo-abst-pe",
      "parent": "geo-metrik",
      "level": 3,
      "category": "geometrie",
      "title": "Abstand Punkt – Ebene (HNF)",
      "subtitle": "Hessesche Normalenform & Lotfußpunkt (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": true,
      "summary": "Schnellste Abstandsberechnung im Raum über die Hessesche Normalenform (HNF) oder alternativ über den Lotfußpunkt (auch für die Höhe von Pyramiden).",
      "competencies": [
        "HNF sicher aufstellen und Punktkoordinaten einsetzen",
        "Lotfußpunkt $F$ bestimmen (z. B. für Spiegelpunkt $P' = P + 2\\overrightarrow{PF}$ oder Pyramidenhöhe)"
      ],
      "definitions": [
        {
          "term": "Lotfußpunktverfahren",
          "text": "Hilfsgerade $l: \\vec{x} = \\vec{p} + t\\cdot\\vec{n}$ mit $E$ schneiden liefert Fußpunkt $F$, der Abstand ist $|\\overrightarrow{PF}|$."
        }
      ],
      "formulas": [
        {
          "title": "Hessesche Normalenform (HNF)",
          "tex": "d(P, E) = \\frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - d|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}",
          "note": "Im Zähler nicht vergessen, d mit Minus rüberzuziehen!"
        }
      ],
      "simulationId": "vectors3d",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "abs(...) / norm(n)",
          "command": "abs(dotP(n, P) - d) / norm(n)",
          "syntax": "Direkte HNF-Auswertung in einer Zeile",
          "sampleInput": "abs(dotP([2,-1,2], [5,3,4]) - 7) / norm([2,-1,2])",
          "sampleOutput": "8/3",
          "note": "Liefert denselben Wert wie das Lotfußpunktverfahren, benötigt aber keinen Fußpunkt."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "abs(dotP(n, P) - d) / norm(n)",
          "syntax": "Direkte HNF-Auswertung in einer Zeile",
          "sampleInput": "abs(dotP([2,-1,2], [5,3,4]) - 7) / norm([2,-1,2])",
          "sampleOutput": "8/3",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Abstand direkt mit gegebener HNF berechnen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Berechnen Sie den Abstand des Punktes $P(4|-2|5)$ zur Ebene $E: 2x_1 + 2x_2 - x_3 = 6$.",
          "taskTex": "E:\\; 2x_1 + 2x_2 - x_3 = 6, \\qquad P(4\\mid -2\\mid 5)",
          "steps": [
            {
              "label": "1. Länge des Normalenvektors",
              "tex": "|\\vec{n}| = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3"
            },
            {
              "label": "2. Einsetzen in die HNF",
              "tex": "d(P,E) = \\frac{|2\\cdot 4 + 2\\cdot(-2) - 5 - 6|}{3} = \\frac{|-7|}{3} = \\frac{7}{3}"
            }
          ],
          "answerTex": "d(P,E) = \\frac{7}{3}\\text{ LE}"
        },
        {
          "title": "Pyramidenhöhe mit HNF & Lotfußpunkt bestimmen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Die Grundfläche einer Pyramide liegt in der Ebene $E: 2x_1 - x_2 + 2x_3 = 4$. Die Spitze ist $S(5|1|6)$. Berechnen Sie die Höhe $h$ der Pyramide.",
          "taskTex": "E:\\; 2x_1 - x_2 + 2x_3 = 4, \\qquad S(5|1|6)",
          "steps": [
            {
              "label": "1. Normalenvektor und Länge bilden",
              "tex": "\\vec{n} = \\begin{pmatrix}2\\\\-1\\\\2\\end{pmatrix}, \\qquad |\\vec{n}| = \\sqrt{2^2+(-1)^2+2^2} = \\sqrt{9} = 3"
            },
            {
              "label": "2. In HNF einsetzen",
              "tex": "h = d(S, E) = \\frac{|2\\cdot 5 - 1\\cdot 1 + 2\\cdot 6 - 4|}{3} = \\frac{|10 - 1 + 12 - 4|}{3} = \\frac{17}{3}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "n:=[2,-1,2]",
                  "res": "Fertig"
                },
                {
                  "expr": "d:=4",
                  "res": "Fertig"
                },
                {
                  "expr": "S:=[5,1,6]",
                  "res": "Fertig"
                },
                {
                  "expr": "abs(dotP(n, S) - d) / norm(n)",
                  "res": "17/3"
                }
              ],
              "hint": "Ergebnis als exakter Bruch 17/3 ≈ 5,67 LE."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "E: 2x - y + 2z = 4",
                  "res": "definiert"
                },
                {
                  "expr": "S := (5,1,6)",
                  "res": "definiert"
                },
                {
                  "expr": "Abstand(S, E)",
                  "res": "5.67"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "h = \\frac{17}{3}\\text{ LE} \\approx 5{,}67\\text{ LE}"
        },
        {
          "title": "Punkte auf einer Geraden mit festem Abstand d = 6 zur Ebene",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie alle Punkte $Q_r$ auf der Geraden $g: \\vec{x} = \\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix} + r\\begin{pmatrix}2\\\\1\\\\2\\end{pmatrix}$, die von der Ebene $E: 2x_1 - x_2 + 2x_3 = 4$ den Abstand $d = 6$ haben.",
          "taskTex": "d(Q_r, E) = 6",
          "steps": [
            {
              "label": "1. Laufenden Geradenpunkt in HNF einsetzen",
              "tex": "\\frac{|2(1+2r) - (r) + 2(1+2r) - 4|}{3} = \\frac{|7r|}{3} = 6"
            },
            {
              "label": "2. Betragsgleichung auflösen",
              "tex": "|7r| = 18 \\;\\Longrightarrow\\; r_1 = \\frac{18}{7},\\;\\; r_2 = -\\frac{18}{7}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "q(r):=[1,0,1]+r*[2,1,2]",
                  "res": "Fertig"
                },
                {
                  "expr": "n:=[2,-1,2]",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(abs(dotP(n, q(r))-4)/norm(n) = 6, r)",
                  "res": "r = -18/7 or r = 18/7"
                },
                {
                  "expr": "{q(18/7), q(-18/7)}",
                  "res": "Punkte Q1 und Q2"
                }
              ],
              "hint": "Betragsgleichung liefert zwei symmetrische Punkte auf beiden Seiten der Ebene!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Löse(Abstand((1+2r, r, 1+2r), E) = 6, r)",
                  "res": "{r = -18/7, r = 18/7}"
                }
              ],
              "hint": "Gleiche Modellierung — syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "r_{1,2} = \\pm \\frac{18}{7}"
        }
      ]
    },
    {
      "id": "geo-abst-pg",
      "parent": "geo-metrik",
      "level": 3,
      "category": "geometrie",
      "title": "Abstand Punkt – Gerade",
      "subtitle": "Lotfußpunktverfahren & Extremwert (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Bestimmung des kürzesten Abstands eines Punktes $P$ zu einer Geraden $g$ über einen laufenden Geradenpunkt $G_r$ und Orthogonalität $\\overrightarrow{PG_r} \\perp \\vec{u}$.",
      "competencies": [
        "Lotfußpunkt auf $g$ mittels $\\overrightarrow{PG_r}\\cdot\\vec{u}=0$ bestimmen",
        "Alternativ Abstandsquadrat $d^2(r)$ mit Analysis minimieren (schöne Verknüpfung!)"
      ],
      "definitions": [
        {
          "term": "Lotfußpunkt auf Geraden",
          "text": "Der Verbindungsvektor vom Punkt $P$ zum gesuchten Lotfußpunkt $F = G_{r_0}$ auf $g$ steht senkrecht auf dem Richtungsvektor $\\vec{u}$."
        }
      ],
      "formulas": [
        {
          "title": "Orthogonalitätsbedingung auf g",
          "tex": "\\bigl(\\vec{p}_{\\text{Gerade}} + r\\vec{u} - \\vec{P}\\bigr)\\cdot \\vec{u} = 0 \\;\\Longrightarrow\\; r_F \\;\\Longrightarrow\\; d = |\\overrightarrow{PF}|",
          "note": "Funktioniert immer auch ohne Hilfsebene!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "solve(dotP(...)=0, r)",
          "command": "dotP & solve & norm",
          "syntax": "Alternative über Analysis: fMin(norm(g(r)-P), r)",
          "note": "Einfach den laufenden Punkt g(r) minus P mit dem Richtungsvektor skalar multiplizieren.",
          "lines": [
            {
              "expr": "g(r):=[1,0,2]+r*[2,1,-2]",
              "res": "Fertig"
            },
            {
              "expr": "P:=[4,3,0]",
              "res": "Fertig"
            },
            {
              "expr": "solve(dotP(g(r)-P,[2,1,-2])=0, r)",
              "res": "r = 13/9"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "dotP & solve & norm",
          "syntax": "Alternative über Analysis: fMin(norm(g(r)-P), r)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "g(r):=[1,0,2]+r*[2,1,-2]",
              "res": "Fertig"
            },
            {
              "expr": "P:=[4,3,0]",
              "res": "Fertig"
            },
            {
              "expr": "solve(dotP(g(r)-P,[2,1,-2])=0, r)",
              "res": "r = 13/9"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Abstand eines Punkts von einer Geraden über das Lot (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Berechnen Sie den minimalen Abstand des Punkts $P(4\\mid 3\\mid 0)$ von der Geraden $g: \\vec{x}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+r\\begin{pmatrix}2\\\\1\\\\-2\\end{pmatrix}$ sowie den Lotfußpunkt $F$.",
          "steps": [
            {
              "label": "Lotbedingung auf Richtungsvektor",
              "tex": "(\\vec{g}(r)-\\overrightarrow{OP})\\cdot\\begin{pmatrix}2\\\\1\\\\-2\\end{pmatrix} = 0 \\Leftrightarrow 2(2r-3)+1(r-3)-2(2-2r)=0 \\Leftrightarrow 9r-13=0 \\Rightarrow r=\\frac{13}{9}"
            },
            {
              "label": "Lotfußpunkt & Abstand",
              "tex": "F\\!\\left(\\tfrac{35}{9}\\,\\middle|\\,\\tfrac{13}{9}\\,\\middle|\\,-\\tfrac{8}{9}\\right),\\qquad d(P,g) = |\\overrightarrow{PF}| = \\frac{\\sqrt{29}}{3} \\approx 1{,}80\\text{ LE}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g(r):=[1,0,2]+r*[2,1,-2]",
                  "res": "Fertig"
                },
                {
                  "expr": "P:=[4,3,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "r0:=solve(dotP(g(r)-P, [2,1,-2])=0, r)",
                  "res": "r = 13/9"
                },
                {
                  "expr": "approx(norm(g(13/9)-P))",
                  "res": "1.79505"
                }
              ],
              "hint": "Alternativ liefert fMin(norm(g(r)-P), r) ohne Skalarprodukt denselben Parameter r = 13/9."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g:=Gerade((1,0,2), Vektor((2,1,-2)))",
                  "res": "definiert"
                },
                {
                  "expr": "Abstand((4,3,0), g)",
                  "res": "1.80"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "F\\!\\left(\\tfrac{35}{9}\\,\\middle|\\,\\tfrac{13}{9}\\,\\middle|\\,-\\tfrac{8}{9}\\right),\\quad d(P,g) \\approx 1{,}80\\text{ LE}"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-abst-ww",
      "parent": "geo-metrik",
      "level": 3,
      "category": "geometrie",
      "title": "Abstand windschiefer Geraden",
      "subtitle": "Hilfsebene & gemeinsame Normale (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Spezielles eA-Kernthema: Berechnung des kürzesten Abstands zweier windschiefer Geraden im Raum (inklusive möglicher Bestimmung der beiden Lotfußpunkte $F_g, F_h$).",
      "competencies": [
        "Gemeinsamen Normalenvektor $\\vec{n}$ zu beiden Richtungsvektoren bestimmen",
        "Abstand über HNF der Hilfsebene oder direkte Projektionsformel berechnen"
      ],
      "definitions": [
        {
          "term": "Hilfsebenen-Methode",
          "text": "Man spannt eine Ebene $E$ mit Stützpunkt $P_g$ und beiden Richtungsvektoren $\\vec{u}, \\vec{v}$ auf (so dass $g \\subset E$ und $h \\parallel E$) und bestimmt dann $d(P_h, E)$."
        }
      ],
      "formulas": [
        {
          "title": "Projektionsformel (schnellster Weg)",
          "tex": "\\begin{gathered} d(g,h) = \\frac{\\bigl|(\\vec{p}_h - \\vec{p}_g)\\cdot \\vec{n}\\bigr|}{|\\vec{n}|} \\\\[6pt] \\text{mit } \\vec{n}\\perp\\vec{u},\\;\\vec{n}\\perp\\vec{v} \\end{gathered}",
          "note": "Beide Geraden liegen parallel zu dieser Normalenrichtung."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "crossP + dotP + norm",
          "command": "crossP, dotP & norm",
          "syntax": "Berechnet in 2 Zeilen den exakten Minimalabstand!",
          "note": "Falls die Lotfußpunkte F_g und F_h selbst gefragt sind: linSolve(g(r)+t*n = h(s), {r,s,t}).",
          "lines": [
            {
              "expr": "n:=crossP([2,1,0],[1,0,1])",
              "res": "[1, -2, -1]"
            },
            {
              "expr": "abs(dotP([0,1,1]-[1,0,2], n))/norm(n)",
              "res": "2/sqrt(6)"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "crossP, dotP & norm",
          "syntax": "Berechnet in 2 Zeilen den exakten Minimalabstand!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "n:=crossP([2,1,0],[1,0,1])",
              "res": "[1, -2, -1]"
            },
            {
              "expr": "abs(dotP([0,1,1]-[1,0,2], n))/norm(n)",
              "res": "2/sqrt(6)"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Minimalabstand zweier Flugbahnen (windschief)",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie den Minimalabstand der windschiefen Geraden $g:\\vec{x}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+r\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}$ und $h:\\vec{x}=\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}+s\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$.",
          "taskTex": "\\begin{gathered} g:\\; \\vec{p}_g + r\\vec{u}, \\\\[6pt] h:\\; \\vec{p}_h + s\\vec{v} \\end{gathered}",
          "steps": [
            {
              "label": "1. Gemeinsamen Normalenvektor n bestimmen",
              "tex": "\\vec{n} = \\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}\\times\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix} = \\begin{pmatrix}1\\\\-2\\\\-1\\end{pmatrix}, \\qquad |\\vec{n}|=\\sqrt{1+4+1}=\\sqrt{6}"
            },
            {
              "label": "2. Verbindungsvektor der Stützpunkte bilden",
              "tex": "\\vec{p}_h - \\vec{p}_g = \\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix} - \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} = \\begin{pmatrix}-1\\\\1\\\\-1\\end{pmatrix}"
            },
            {
              "label": "3. Projektionsformel auswerten",
              "tex": "d(g,h) = \\frac{\\left|\\begin{pmatrix}-1\\\\1\\\\-1\\end{pmatrix}\\cdot\\begin{pmatrix}1\\\\-2\\\\-1\\end{pmatrix}\\right|}{\\sqrt{6}} = \\frac{|-1 - 2 + 1|}{\\sqrt{6}} = \\frac{2}{\\sqrt{6}} \\approx 0{,}82\\text{ LE}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "p1:=[1,0,2]",
                  "res": "Fertig"
                },
                {
                  "expr": "u:=[2,1,0]",
                  "res": "Fertig"
                },
                {
                  "expr": "p2:=[0,1,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "v:=[1,0,1]",
                  "res": "Fertig"
                },
                {
                  "expr": "n:=crossP(u,v)",
                  "res": "[1, -2, -1]"
                },
                {
                  "expr": "abs(dotP(p2-p1, n))/norm(n)",
                  "res": "sqrt(6)/3"
                }
              ],
              "hint": "sqrt(6)/3 ist mathematisch exakt gleich 2/sqrt(6) ≈ 0,8165."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g: X=(1,0,2)+r*(2,1,0)",
                  "res": "definiert"
                },
                {
                  "expr": "h: X=(0,1,1)+s*(1,0,1)",
                  "res": "definiert"
                },
                {
                  "expr": "Abstand(g, h)",
                  "res": "0.82"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "d(g,h) = \\frac{2}{\\sqrt{6}}\\text{ LE} \\approx 0{,}82\\text{ LE}"
        }
      ],
      "simulationId": "lines3d"
    },
    {
      "id": "geo-gauss",
      "parent": "geo-matrizen",
      "level": 3,
      "category": "geometrie",
      "title": "Gauß-Algorithmus & LGS",
      "subtitle": "Stufenform & Parameter-Lösbarkeit",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Systematische Lösung linearer Gleichungssysteme durch elementare Zeilenumformungen bis zur Zeilenstufenform (auch mit Parameter $a$ in der letzten Zeile).",
      "competencies": [
        "Erweiterte Koeffizientenmatrix auf Dreiecksform bringen",
        "Unter- und überbestimmte LGS sowie Parameter-Fälle ($0\\cdot z = b$) analysieren"
      ],
      "definitions": [
        {
          "term": "Erlaubte Umformungen",
          "text": "Zeilen vertauschen, eine Zeile mit $c\\neq 0$ multiplizieren und ein Vielfaches einer Zeile zu einer anderen addieren."
        }
      ],
      "formulas": [
        {
          "title": "Letzte Zeile in Stufenform",
          "tex": "\\begin{gathered} 0\\cdot x_3 = 0 \\;\\Rightarrow\\; \\infty\\text{ Lösungen}, \\\\[6pt] 0\\cdot x_3 = b\\neq 0 \\;\\Rightarrow\\; \\text{keine Lösung} \\end{gathered}",
          "note": "Basis für Rekonstruktion, Lagebeziehungen & Übergangsprozesse."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Matrix & Vektor → 5: Red. Zeilenstufenform",
          "command": "rref(A) / linSolve(...)",
          "syntax": "rref führt Gauß-Jordan komplett aus",
          "sampleInput": "rref([1,1,1,6; 2,-1,1,3; 1,2,-1,2])",
          "sampleOutput": "[1,0,0,1; 0,1,0,2; 0,0,1,3]",
          "note": "Lösung direkt ablesen: (1; 2; 3)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "rref(A) / linSolve(...)",
          "syntax": "rref führt Gauß-Jordan komplett aus",
          "sampleInput": "rref([1,1,1,6; 2,-1,1,3; 1,2,-1,2])",
          "sampleOutput": "[1,0,0,1; 0,1,0,2; 0,0,1,3]",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Lösbarkeit eines LGS mit Parameter a",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Untersuchen Sie, für welche Werte von $a \\in \\mathbb{R}$ das Gleichungssystem keine, genau eine bzw. unendlich viele Lösungen besitzt: $x+y+z=3$, $2x+3y+z=5$, $x+2y+az=b$ mit $b=2$.",
          "taskTex": "\\left(\\begin{array}{ccc|c}1 & 1 & 1 & 3\\\\ 2 & 3 & 1 & 5\\\\ 1 & 2 & a & 2\\end{array}\\right)",
          "steps": [
            {
              "label": "1. Spalte unter der 1 eliminieren (II−2·I, III−I)",
              "tex": "\\left(\\begin{array}{ccc|c}1 & 1 & 1 & 3\\\\ 0 & 1 & -1 & -1\\\\ 0 & 1 & a-1 & -1\\end{array}\\right)"
            },
            {
              "label": "2. Dritte Zeile bereinigen (III − II)",
              "tex": "\\left(\\begin{array}{ccc|c}1 & 1 & 1 & 3\\\\ 0 & 1 & -1 & -1\\\\ 0 & 0 & a & 0\\end{array}\\right)"
            },
            {
              "label": "3. Fallunterscheidung für a",
              "tex": "\\begin{gathered} a \\neq 0 \\Rightarrow \\text{eindeutig } (z=0,\\,y=-1,\\,x=4); \\\\[6pt] a = 0 \\Rightarrow 0\\cdot z = 0 \\Rightarrow \\infty\\text{ Lösungen} \\end{gathered}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "rref([1,1,1,3; 2,3,1,5; 1,2,a,2])",
                  "res": "Stufenform / Lösung für a≠0"
                },
                {
                  "expr": "linSolve({x+y+z=3, 2*x+3*y+z=5, x+2*y+0*z=2}, {x,y,z})",
                  "res": "{x=4+2*c1, y=-1-c1, z=c1}"
                }
              ],
              "hint": "Bei Parametern im LGS lohnt es sich, den Sonderfall (hier a=0) einzeln einzusetzen!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Treppennormalform({{1,1,1,3},{2,3,1,5},{1,2,a,2}})",
                  "res": "Einheitsmatrix (a≠0)"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} a \\neq 0:\\;\\text{eindeutig } (4|-1|0); \\\\[6pt] a = 0:\\;\\infty\\text{ viele Lösungen} \\end{gathered}"
        },
        {
          "title": "Parameter-LGS eindeutig / unendlich / nicht lösbar",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist ein lineares Gleichungssystem nach Anwendung des Gauß-Algorithmus in Stufenform: $(1)\\; x+y+z=4$, $(2)\\; y-z=1$, $(3)\\; (k-2)z = k^2 - 4$. Für welche Werte von $k\\in\\mathbb{R}$ besitzt das LGS keine, eine oder unendlich viele Lösungen?",
          "steps": [
            {
              "label": "Koeffizienten vor z untersuchen",
              "tex": "k-2 = 0 \\Leftrightarrow k = 2.\\quad \\text{Für } k=2 \\text{ entsteht } 0\\cdot z = 4 - 4 = 0 \\;\\Rightarrow\\; \\text{unendlich viele Lösungen!}"
            },
            {
              "label": "Fall k ≠ 2",
              "tex": "z = \\frac{k^2-4}{k-2} = k + 2 \\text{ ist eindeutig bestimmt} \\;\\Rightarrow\\; \\text{für alle } k\\neq 2 \\text{ genau eine Lösung; „keine Lösung“ tritt hier nie auf.}"
            }
          ],
          "answerTex": "k=2: \\infty\\text{ Lsg.};\\quad k\\neq 2: \\text{1 Lsg.}"
        }
      ]
    },
    {
      "id": "geo-matrizen-op",
      "parent": "geo-matrizen",
      "level": 3,
      "category": "geometrie",
      "title": "Matrizenrechnung & Inverse",
      "subtitle": "Produktionsprozesse & Matrix-Vektor",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Rechnen mit Matrizen (Addition, Skalarprodukt, Matrizenmultiplikation nach Falk-Schema), zweistufige Verflechtungen ($A \\cdot B$) und Rückwärtsrechnung per Inverser $M^{-1}$.",
      "competencies": [
        "Dimensionsverträglichkeit („Zeile mal Spalte“) sicher beachten",
        "Inverse Matrix zur Bestandsrückrechnung $v_{k-1} = M^{-1} v_k$ nutzen"
      ],
      "definitions": [
        {
          "term": "Nicht-Kommutativität",
          "text": "Im Allgemeinen gilt $A \\cdot B \\neq B \\cdot A$! Die Reihenfolge zweier Prozessschritte darf nicht vertauscht werden."
        }
      ],
      "formulas": [
        {
          "title": "Inverse & Prozessverknüpfung",
          "tex": "\\begin{gathered} M \\cdot M^{-1} = E, \\\\[6pt] \\vec{v}_1 = M\\cdot\\vec{v}_0 \\iff \\vec{v}_0 = M^{-1}\\cdot\\vec{v}_1 \\end{gathered}",
          "note": "Eine Matrix ist genau dann invertierbar, wenn det(M) ≠ 0."
        }
      ],
      "simulationId": "matrices",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Matrix-Vorlage + ^(-1)",
          "command": "M^(-1) * v1",
          "syntax": "Achtung: Normales \"*\" verwenden, niemals dotP für Matrizen!",
          "note": "Für n-te Matrixpotenz einfach M^5 eingeben.",
          "lines": [
            {
              "expr": "M:=[0.8,0.3; 0.2,0.7]",
              "res": "Fertig"
            },
            {
              "expr": "M^(-1)*[55;45]",
              "res": "[50; 50]"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "M^(-1) * v1",
          "syntax": "Achtung: Normales \"*\" verwenden, niemals dotP für Matrizen!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "M:=[0.8,0.3; 0.2,0.7]",
              "res": "Fertig"
            },
            {
              "expr": "M^(-1)*[55;45]",
              "res": "[50; 50]"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Matrixmultiplikation & inverse Rückrechnung (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Gegeben sind $M = \\begin{pmatrix}0{,}8 & 0{,}3\\\\ 0{,}2 & 0{,}7\\end{pmatrix}$ und $\\vec{v}_1 = \\begin{pmatrix}55\\\\ 45\\end{pmatrix}$. Berechnen Sie $\\vec{v}_2 = M\\cdot\\vec{v}_1$ sowie die Vorverteilung $\\vec{v}_0 = M^{-1}\\cdot\\vec{v}_1$.",
          "steps": [
            {
              "label": "Folgeverteilung v2 = M · v1",
              "tex": "\\vec{v}_2 = \\begin{pmatrix}0{,}8\\cdot 55 + 0{,}3\\cdot 45 \\\\ 0{,}2\\cdot 55 + 0{,}7\\cdot 45\\end{pmatrix} = \\begin{pmatrix}57{,}5 \\\\ 42{,}5\\end{pmatrix}"
            },
            {
              "label": "Vorverteilung v0 = M^(-1) · v1",
              "tex": "M^{-1} = \\frac{1}{0{,}5}\\begin{pmatrix}0{,}7 & -0{,}3 \\\\ -0{,}2 & 0{,}8\\end{pmatrix} \\;\\Rightarrow\\; \\vec{v}_0 = \\begin{pmatrix}50 \\\\ 50\\end{pmatrix}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "M:=[0.8,0.3; 0.2,0.7]",
                  "res": "Fertig"
                },
                {
                  "expr": "v1:=[55; 45]",
                  "res": "Fertig"
                },
                {
                  "expr": "M*v1",
                  "res": "[57.5; 42.5]"
                },
                {
                  "expr": "M^(-1)*v1",
                  "res": "[50; 50]"
                }
              ],
              "hint": "Die Kontrolle M*[50; 50] liefert sofort [0,8·50 + 0,3·50 ; 0,2·50 + 0,7·50] = [55; 45]."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "M:={{0.8,0.3},{0.2,0.7}}",
                  "res": "definiert"
                },
                {
                  "expr": "M*{{55},{45}}",
                  "res": "{{57.5},{42.5}}"
                },
                {
                  "expr": "Invertiere(M)*{{55},{45}}",
                  "res": "{{50},{50}}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\vec{v}_2=\\begin{pmatrix}57{,}5\\\\42{,}5\\end{pmatrix},\\quad \\vec{v}_0=\\begin{pmatrix}50\\\\50\\end{pmatrix}"
        }
      ]
    },
    {
      "id": "geo-uebergang",
      "parent": "geo-matrizen",
      "level": 3,
      "category": "geometrie",
      "title": "Übergangsmatrizen & Markow",
      "subtitle": "Mehrstufige Entwicklungsprozesse (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Modellierung von Populationen, Kundenwanderungen oder Zustandswechseln über diskrete Zeitschritte mittels Übergangsdiagramm und Matrix $M$.",
      "competencies": [
        "Übergangsmatrix aus Graph oder Text (Spalte = „von“, Zeile = „nach“) fehlerfrei ablesen",
        "Verteilungen nach $n$ Schritten und Vorjahresverteilungen berechnen"
      ],
      "definitions": [
        {
          "term": "Leserichtung Spalte → Zeile",
          "text": "Der Eintrag $m_{ij}$ (Zeile $i$, Spalte $j$) gibt den Anteil bzw. die Wahrscheinlichkeit an, von Zustand $j$ in Zustand $i$ zu wechseln."
        }
      ],
      "formulas": [
        {
          "title": "Zustandsübergang nach n Schritten",
          "tex": "\\begin{gathered} \\vec{v}_{n} = M^n \\cdot \\vec{v}_0, \\\\[6pt] \\sum_{i} m_{ij} = 1 \\;\\text{(stochastisch)} \\end{gathered}",
          "note": "Kontrolle: Jede Spalte in einer Verteilungsmatrix muss sich zu 1 addieren!"
        }
      ],
      "simulationId": "matrices",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Matrix & Vektor",
          "command": "M^n * v0",
          "syntax": "Verteilung nach n Schritten in einem Befehl",
          "note": "approx(...) liefert Dezimalwerte statt riesiger Brüche.",
          "lines": [
            {
              "expr": "M:=[0.7,0.2; 0.3,0.8]",
              "res": "Fertig"
            },
            {
              "expr": "v0:=[100;200]",
              "res": "Fertig"
            },
            {
              "expr": "approx(M^4 * v0)",
              "res": "[120.25; 179.75]"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "M^n * v0",
          "syntax": "Verteilung nach n Schritten in einem Befehl",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "M:=[0.7,0.2; 0.3,0.8]",
              "res": "Fertig"
            },
            {
              "expr": "v0:=[100;200]",
              "res": "Fertig"
            },
            {
              "expr": "approx(M^4 * v0)",
              "res": "[120.25; 179.75]"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Kundenwanderung mit Übergangsmatrix",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Zwischen Anbieter A und B wechseln monatlich Kunden: 80% bleiben bei A (20% zu B), 70% bleiben bei B (30% zu A). Startverteilung: $v_0 = (600; 400)^T$. Berechnen Sie die Verteilung nach 2 Monaten.",
          "taskTex": "M = \\begin{pmatrix}0{,}8 & 0{,}3\\\\ 0{,}2 & 0{,}7\\end{pmatrix}, \\qquad \\vec{v}_0 = \\begin{pmatrix}600\\\\400\\end{pmatrix}",
          "steps": [
            {
              "label": "1. Nach 1 Monat",
              "tex": "\\vec{v}_1 = \\begin{pmatrix}0{,}8 & 0{,}3\\\\ 0{,}2 & 0{,}7\\end{pmatrix}\\begin{pmatrix}600\\\\400\\end{pmatrix} = \\begin{pmatrix}480+120\\\\120+280\\end{pmatrix} = \\begin{pmatrix}600\\\\400\\end{pmatrix}"
            },
            {
              "label": "2. Besonderheit hier",
              "tex": "\\vec{v}_0 \\text{ ist bereits stabil: } \\vec{v}_2 = M^2\\vec{v}_0 = \\begin{pmatrix}600\\\\400\\end{pmatrix}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "M:=[0.8,0.3; 0.2,0.7]",
                  "res": "Fertig"
                },
                {
                  "expr": "v0:=[600;400]",
                  "res": "Fertig"
                },
                {
                  "expr": "M^2 * v0",
                  "res": "[600; 400]"
                }
              ],
              "hint": "Hier stimmt v0 bereits exakt mit der Grenzverteilung (3:2) überein!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "M := {{0.8,0.3},{0.2,0.7}}",
                  "res": "definiert"
                },
                {
                  "expr": "v0 := {{600},{400}}",
                  "res": "definiert"
                },
                {
                  "expr": "M^2 * v0",
                  "res": "{{600},{400}}"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\vec{v}_2 = \\begin{pmatrix}600\\\\400\\end{pmatrix}"
        },
        {
          "title": "Übergangsdiagramm in Matrixform übersetzen & Startzustand prüfen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Bei einem Leihradsystem mit Stationen $A$ und $B$ verbleiben täglich $75\\,\\%$ der Räder an $A$ ($25\\,\\%$ wechseln zu $B$), während an $B$ täglich $60\\,\\%$ bleiben ($40\\,\\%$ wechseln zu $A$). Stellen Sie $M$ auf und berechnen Sie $\\vec{v}_1$ für $\\vec{v}_0 = \\begin{pmatrix}100\\\\100\\end{pmatrix}$.",
          "steps": [
            {
              "label": "Spalte 1 (von A) und Spalte 2 (von B)",
              "tex": "M = \\begin{pmatrix}0{,}75 & 0{,}40 \\\\ 0{,}25 & 0{,}60\\end{pmatrix}"
            },
            {
              "label": "Multiplikation mit Startvektor",
              "tex": "\\vec{v}_1 = M\\cdot\\begin{pmatrix}100\\\\100\\end{pmatrix} = \\begin{pmatrix}75+40\\\\25+60\\end{pmatrix} = \\begin{pmatrix}115\\\\85\\end{pmatrix}"
            }
          ],
          "answerTex": "M=\\begin{pmatrix}0{,}75&0{,}4\\\\0{,}25&0{,}6\\end{pmatrix},\\quad \\vec{v}_1=\\begin{pmatrix}115\\\\85\\end{pmatrix}"
        }
      ]
    },
    {
      "id": "geo-grenzmatrix",
      "parent": "geo-matrizen",
      "level": 3,
      "category": "geometrie",
      "title": "Grenzverteilung & Fixvektor",
      "subtitle": "Langfristiges Gleichgewicht (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Bestimmung des stationären Zustands $\\vec{v}^*$ eines Markow-Prozesses ($M\\vec{v}^*=\\vec{v}^*$) sowie zyklischer/Grenzmatrizen für $n \\to \\infty$.",
      "competencies": [
        "Fixvektor-Gleichung $(M - E)\\vec{v} = \\vec{0}$ zusammen mit Normierungsbedingung lösen",
        "Zwischen stabilen Grenzverteilungen und zyklischen Prozessen unterscheiden"
      ],
      "definitions": [
        {
          "term": "Stationäre Verteilung (Fixvektor)",
          "text": "Ein Vektor $\\vec{v}^*$, der sich bei Multiplikation mit $M$ nicht mehr verändert ($M\\cdot\\vec{v}^* = \\vec{v}^*$)."
        }
      ],
      "formulas": [
        {
          "title": "Fixvektor-System",
          "tex": "\\begin{gathered} M\\cdot\\vec{v}^* = \\vec{v}^* \\\\[6pt] \\wedge\\quad v_1^* + v_2^* + v_3^* = 1\\;\\text{(bzw. Gesamtzahl }N\\text{)} \\end{gathered}",
          "note": "Eine Gleichung des Systems Mv=v ist redundant → durch Summenbedingung ersetzen!"
        }
      ],
      "simulationId": "matrices",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "linSolve(M*v=v and sum, vars)",
          "command": "linSolve(M*[x;y;z]=[x;y;z] and x+y+z=1, {x,y,z})",
          "syntax": "Summenbedingung direkt mit \"and\" hinzufügen!",
          "note": "Schnelle Plausibilitätskontrolle: M^50 * [1;0] auswerten.",
          "lines": [
            {
              "expr": "M:=[0.8,0.3;0.2,0.7]",
              "res": "Fertig"
            },
            {
              "expr": "linSolve(M*[x;y]=[x;y] and x+y=1, {x,y})",
              "res": "{x=0.6, y=0.4}"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "linSolve(M*[x;y;z]=[x;y;z] and x+y+z=1, {x,y,z})",
          "syntax": "Summenbedingung direkt mit \"and\" hinzufügen!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "M:=[0.8,0.3;0.2,0.7]",
              "res": "Fertig"
            },
            {
              "expr": "linSolve(M*[x;y]=[x;y] and x+y=1, {x,y})",
              "res": "{x=0.6, y=0.4}"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Grenzverteilung einer 2×2-Markow-Kette bestimmen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie zur Übergangsmatrix $M = \\begin{pmatrix}0{,}75 & 0{,}40\\\\ 0{,}25 & 0{,}60\\end{pmatrix}$ den normierten Fixvektor $\\vec{g} = \\begin{pmatrix}x\\\\y\\end{pmatrix}$ mit $x + y = 1$.",
          "steps": [
            {
              "label": "Fixvektorgleichung M·g = g ansetzen",
              "tex": "0{,}75x + 0{,}40y = x \\;\\Longleftrightarrow\\; -0{,}25x + 0{,}40y = 0 \\;\\Longleftrightarrow\\; 5x = 8y"
            },
            {
              "label": "Normierung x + y = 1 einsetzen",
              "tex": "y = 1 - x \\;\\Rightarrow\\; 5x = 8(1-x) \\Leftrightarrow 13x = 8 \\;\\Rightarrow\\; x = \\frac{8}{13} \\approx 61{,}5\\,\\%,\\;\\; y = \\frac{5}{13} \\approx 38{,}5\\,\\%"
            }
          ],
          "answerTex": "\\vec{g} = \\begin{pmatrix}\\tfrac{8}{13}\\\\[4pt]\\tfrac{5}{13}\\end{pmatrix}"
        }
      ]
    }
  );
})();
