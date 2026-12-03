(function () {
  'use strict';
  const MG = window.MatheGraph;
  MG.data.nodes.push(
    {
      "id": "root",
      "parent": null,
      "level": 0,
      "category": "root",
      "title": "Mathematik LK",
      "subtitle": "Niedersachsen · eA",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Gesamtüberblick für das erhöhte Anforderungsniveau (eA) in Niedersachsen: Alle drei Kernbereiche Analysis, Analytische Geometrie & Lineare Algebra sowie Stochastik – verknüpft mit kompakten Übungsaufgaben, abiturähnlichen Trainingsaufgaben (Teil A & B) und interaktiven Simulationen.",
      "competencies": [
        "Teil A (ohne Rechner/Formelsammlung) und Teil B (mit CAS & Formelsammlung) methodisch sicher trennen",
        "Mathematische Ergebnisse stets in den gegebenen Sachkontext mit Einheiten übersetzen",
        "CAS-Befehle (solve, integral, linSolve, dotP, binomCdf, normCdf) zeilenweise sauber dokumentieren",
        "Graphische Darstellungen (Ableitungsgraphen, Baumdiagramme, Raumskizzen) zur Plausibilitätskontrolle nutzen"
      ],
      "definitions": [
        {
          "term": "Abiturstruktur Niedersachsen (eA)",
          "text": "Die schriftliche Prüfung (330 Min.) trennt strikt zwischen dem hilfsmittelfreien Pflicht-/Wahlteil (Teil A, ca. 110 Min.) und dem hilfsmittelgestützten Hauptteil (Teil B, ca. 220 Min. mit CAS/GTR und Formelsammlung)."
        },
        {
          "term": "Anforderungsbereiche (AFB I–III)",
          "text": "AFB I prüft sichere Grundfertigkeiten (Rechnen, Ablesen), AFB II das selbstständige Anwenden und Verknüpfen in Sachkontexten, AFB III komplexes Modellieren, Beweisen, Beurteilen und Parameter-Transfer."
        },
        {
          "term": "Operatoren gezielt umsetzen",
          "text": "„Geben Sie an / Nennen Sie“ erfordert keine Rechnung; „Ermitteln / Berechnen“ verlangt nachvollziehbare Zwischenschritte; „Zeigen / Begründen / Beurteilen“ verlangt eine vollständige mathematische Argumentationskette."
        },
        {
          "term": "Querverbindungen zwischen den Gebieten",
          "text": "Viele eA-Aufgaben verbinden Gebiete: Gauß-Verfahren löst Steckbriefaufgaben und Lagebeziehungen; Integrale über Dichtefunktionen verknüpfen Analysis und Stochastik; Markow-Ketten verbinden Matrizen mit bedingten Wahrscheinlichkeiten."
        }
      ],
      "formulas": [
        {
          "title": "Leitideen des Kerncurriculums",
          "tex": "\\text{Analysis} \\;\\longleftrightarrow\\; \\text{Geometrie / Lin. Algebra} \\;\\longleftrightarrow\\; \\text{Stochastik}",
          "note": "Alle drei Sachgebiete greifen im eA-Abitur durch gemeinsame Methoden (LGS, Integrale, Wahrscheinlichkeiten) ineinander."
        },
        {
          "title": "Prüfungsaufbau & Zeitorientierung (330 Min.)",
          "tex": "\\text{Teil A (rechnerfrei: Pflicht + 2 Wahlaufgaben)} \\;\\big|\\; \\text{Teil B (mit CAS: Analysis + Stochastik + Geometrie)}",
          "note": "Jedes Thema im Graphen trainiert gezielt rechnerfreie Konzepte (Teil A) und CAS-gestützte Anwendungen (Teil B)."
        }
      ]
    },
    {
      "id": "analysis",
      "parent": "root",
      "level": 1,
      "category": "analysis",
      "title": "Analysis",
      "subtitle": "Funktionen, Ableiten, Integrieren, Wachstum",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Analysis untersucht funktionale Zusammenhänge mithilfe von Änderungsraten (Differentialrechnung) und akkumulierten Beständen (Integralrechnung). Im eA-Kurs stehen neben ganzrationalen Funktionen besonders e-, ln- und trigonometrische Funktionen, Funktionenscharen sowie Wachstums- und Differentialgleichungen im Mittelpunkt.",
      "competencies": [
        "Ganzrationale, e-, ln- und trigonometrische Funktionen sicher ableiten und integrieren",
        "Änderungsraten und rekonstruierte Bestände (inkl. Anfangsbestand) im Sachkontext deuten",
        "Parameterabhängigkeiten in Funktionenscharen und Ortskurven allgemein herleiten",
        "Exponentielle, beschränkte und logistische Wachstumsprozesse über ihre DGL identifizieren"
      ],
      "definitions": [
        {
          "term": "Kernidee: Lokale Änderung vs. Gesamtbestand",
          "text": "Die Ableitung $f'(x)$ beschreibt die momentane Änderungsrate (Steigung) an einer Stelle; das bestimmte Integral $\\int_a^b f(t)\\,dt$ rekonstruiert umgekehrt die gesamte Bestandsänderung aus einer gegebenen Rate."
        },
        {
          "term": "Rechnerfreie Schwerpunkte (Teil A)",
          "text": "Im Teil A werden besonders Ableitungsregeln (Produkt-, Kettenregel), exakte Integrale einfacher Potenz-, e- und Sinusfunktionen, graphische Zusammenhänge zwischen $f$, $f'$ und $F$ sowie Parameter-Begründungen geprüft."
        },
        {
          "term": "CAS-Schwerpunkte (Teil B)",
          "text": "Im Teil B modellieren komplexe Funktionsterme reale Vorgänge (Zuflussraten, Brückenbögen, Wirkstoffkonzentrationen). Gefordert sind neben Gleichungs- und Extremwertlösungen vor allem Deutungen vorgegebener Rechenschritte im Sachzusammenhang."
        },
        {
          "term": "Typische Stolperfalle im Sachkontext",
          "text": "Sorgfältig unterscheiden: Ist $f(t)$ selbst ein Bestand (z. B. Wasserhöhe in $\\text{m}$) oder bereits eine Rate (z. B. Zufluss in $\\text{m}^3/\\text{h}$)? Davon hängt ab, ob man $f'$, $f$ oder $\\int f$ benötigt."
        }
      ],
      "formulas": [
        {
          "title": "Dualität Ableitung & Integral (Hauptsatz)",
          "tex": "\\begin{gathered} f'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h} \\\\[6pt] \\Longleftrightarrow\\quad \\int_a^b f'(x)\\,dx = f(b)-f(a) \\end{gathered}",
          "note": "Ableiten und Integrieren heben einander bis auf eine additive Konstante auf."
        },
        {
          "title": "Typische Übersetzung in Funktionsgleichungen",
          "tex": "\\begin{gathered} \\text{Maximaler Bestand: } f'(t)=0,\\; f''(t)<0 \\\\[4pt] \\text{Stärkste Abnahme/Zunahme: } f''(t)=0 \\end{gathered}",
          "note": "Bei gegebener Änderungsrate r(t) ist der maximale Bestand bereits bei r(t)=0 (Vorzeichenwechsel + nach -) erreicht!"
        }
      ]
    },
    {
      "id": "ana-funktionen",
      "parent": "analysis",
      "level": 2,
      "category": "analysis",
      "title": "Funktionsklassen",
      "subtitle": "Ganzrational, eˣ, ln(x), Trig & Umkehr",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Dieser Bereich versammelt alle im niedersächsischen eA-Abitur relevanten Funktionsklassen: ganzrationale Funktionen, $e$-Funktion, natürlichen Logarithmus $\\ln(x)$, trigonometrische Funktionen sowie Umkehrfunktionen und Grenzwertuntersuchungen. Wer ihre Eigenschaften und Transformationen sicher kennt, löst Teil-A-Aufgaben oft auf einen Blick.",
      "competencies": [
        "Globalverhalten, Symmetrie und Asymptoten direkt am Funktionsterm erkennen",
        "Transformationen algebraisch aus Termen ablesen und graphisch skizzieren",
        "Definitionsbereiche von verketteten $\\ln$- und Wurzelfunktionen exakt bestimmen",
        "Umkehrfunktionen zwischen $e^x$ und $\\ln(x)$ sowie eingeschränkten Parabeln bilden"
      ],
      "definitions": [
        {
          "term": "Allgemeine Transformation von Graphen",
          "text": "Aus $f(x)$ entsteht $g(x) = a\\cdot f(b\\cdot(x-c)) + d$ durch vertikale Streckung/Spiegelung ($a$), horizontale Stauchung/Streckung um $\\frac{1}{b}$ ($b$), Rechtsverschiebung ($c$) und Hochverschiebung ($d$)."
        },
        {
          "term": "Definitions- und Wertebereiche beachten",
          "text": "Polynome und $e^x$ sind auf ganz $\\mathbb{R}$ definiert; bei $\\ln(u(x))$ muss stets das Argument $u(x) > 0$ sein, bei gebrochenen Termen darf der Nenner nicht $0$ werden."
        },
        {
          "term": "Dominanzverhalten für $x \\to \\pm\\infty$",
          "text": "Im Unendlichen wächst jede Exponentialfunktion $e^{kx}$ ($k>0$) schneller als jede Potenzfunktion $x^n$, und jede Potenzfunktion schneller als $\\ln(x)$ („e schlägt x schlägt ln“)."
        }
      ],
      "formulas": [
        {
          "title": "Transformationsformel",
          "tex": "g(x) = a \\cdot f\\bigl(b\\cdot(x - c)\\bigr) + d",
          "note": "a: vertikal strecken (a < 0 spiegelt an x-Achse); b: mit Faktor 1/|b| horizontal strecken; c: rechts; d: hoch."
        },
        {
          "title": "Symmetrie & Umkehrprinzip",
          "tex": "\\begin{gathered} f(-x)=f(x) \\;\\text{(Achse)},\\quad f(-x)=-f(x) \\;\\text{(Ursprung)} \\\\[4pt] y = f(x) \\;\\Longleftrightarrow\\; x = f^{-1}(y) \\quad (\\text{Spiegelung an } y=x) \\end{gathered}",
          "note": "Eine Funktion ist genau dann umkehrbar, wenn sie auf ihrem Definitionsbereich streng monoton ist."
        }
      ]
    },
    {
      "id": "ana-diff",
      "parent": "analysis",
      "level": 2,
      "category": "analysis",
      "title": "Differentialrechnung",
      "subtitle": "Ableitung, Regeln, Kurven & Scharen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Differentialrechnung verbindet den geometrischen Begriff der Tangentensteigung mit vielfältigen Kurvendiskussionen und Modellierungsaufgaben. Im Fokus stehen Produkt- und Kettenregel, Extremwertprobleme unter Nebenbedingungen, Steckbriefaufgaben über lineare Gleichungssysteme sowie Funktionenscharen und Ortskurven.",
      "competencies": [
        "Produkt- und Kettenregel auch hilfsmittelfrei sicher kombinieren und vereinfachen",
        "Graphische Zusammenhänge zwischen $f$, $f'$ und $f''$ („NEW-Regel“) argumentativ nutzen",
        "Extremwertprobleme mit Nebenbedingungen und Randwertkontrolle lösen",
        "Funktionenscharen untersuchen und Ortskurven durch Parameterelimination aufstellen"
      ],
      "definitions": [
        {
          "term": "Notwendige vs. hinreichende Kriterien",
          "text": "Die Gleichung $f'(x)=0$ liefert nur mögliche Extremstellen (Kandidaten). Erst $f''(x) \\neq 0$ oder ein Vorzeichenwechsel von $f'$ entscheidet zwischen Hochpunkt, Tiefpunkt und Sattelpunkt."
        },
        {
          "term": "Entscheidungshilfe: Ableitungsregeln kombinieren",
          "text": "Bei Produkten wie $(ax+b)\\cdot e^{cx}$ zuerst Produktregel $(u\\cdot v)' = u'v + uv'$ anwenden, für $v'$ die Kettenregel nutzen und am Ende stets $e^{cx}$ ausklammern, um Nullstellen leicht abzulesen."
        },
        {
          "term": "Rezept für Extremwert- und Steckbriefaufgaben",
          "text": "Bei Extremwertproblemen: Zielfunktion aufstellen → Nebenbedingung einsetzen (1 Variable!) → Ränder prüfen. Bei Steckbriefaufgaben: jeden Punkt/Steigung/Krümmung als Gleichung in das LGS übersetzen."
        }
      ],
      "formulas": [
        {
          "title": "Ableitungsregeln & Kriterien",
          "tex": "\\begin{gathered} (u\\cdot v)' = u'\\cdot v + u\\cdot v', \\qquad \\bigl(u(v(x))\\bigr)' = u'(v(x))\\cdot v'(x) \\\\[6pt] \\text{Extremstelle: } f'(x_E)=0 \\;\\land\\; f''(x_E)\\neq 0, \\qquad \\text{Wendestelle: } f''(x_W)=0 \\;\\land\\; f'''(x_W)\\neq 0 \\end{gathered}",
          "note": "Immer auch Randwerte eines abgeschlossenen Intervalls [a; b] auf globale Maxima/Minima prüfen!"
        },
        {
          "title": "Steigungswinkel & Tangente",
          "tex": "t(x) = f'(x_0)\\cdot(x - x_0) + f(x_0), \\qquad \\tan(\\alpha) = f'(x_0)",
          "note": "Für einen spitzen Schnittwinkel mit der x-Achse gilt α = arctan(|f'(x₀)|)."
        }
      ]
    },
    {
      "id": "ana-int",
      "parent": "analysis",
      "level": 2,
      "category": "analysis",
      "title": "Integralrechnung",
      "subtitle": "Bestand, HDI, Flächen & Rotation",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Integralrechnung verknüpft die geometrische Flächenbestimmung mit der Rekonstruktion von Beständen aus Änderungsraten. Wichtige Themen im eA sind Stammfunktionen (inkl. linearer Substitution), der Hauptsatz (HDI), Integralfunktionen $I_a(x)$, Flächen zwischen zwei Graphen, Mittelwerte sowie Rotationskörper um die $x$-Achse.",
      "competencies": [
        "Stammfunktionen (inkl. linearer Substitution) hilfsmittelfrei bilden und durch Ableiten prüfen",
        "Bestimmte Integrale als Flächenbilanz und Bestandsänderung im Sachkontext interpretieren",
        "Flächen zwischen Graphen sowie Mittelwerte exakt und mit CAS berechnen",
        "Volumina von Rotationskörpern um die $x$-Achse modellieren und einheitengerecht auswerten"
      ],
      "definitions": [
        {
          "term": "Bestimmtes Integral vs. geometrischer Flächeninhalt",
          "text": "Das Integral $\\int_a^b f(x)\\,dx$ liefert die orientierte Flächenbilanz (Flächen unterhalb der $x$-Achse zählen negativ). Für den geometrischen Flächeninhalt müssen alle Nullstellen im Intervall als Trenngrenzen berücksichtigt werden."
        },
        {
          "term": "Zusammenhang zwischen Rate und Bestand",
          "text": "Ist $r(t)$ eine Änderungsrate (z. B. in $\\text{m}^3/\\text{h}$ oder $\\text{kW}$) und $B(t_0)$ ein Anfangsbestand, so gilt $B(t) = B(t_0) + \\int_{t_0}^t r(x)\\,dx$."
        },
        {
          "term": "Integralfunktion $I_a(x)$ und Stammfunktion",
          "text": "Die Integralfunktion $I_a(x) = \\int_a^x f(t)\\,dt$ ist die spezielle Stammfunktion von $f$, die an der festen Untergrenze $x = a$ den Wert $I_a(a) = 0$ annimmt; nach dem HDI gilt $I_a'(x) = f(x)$."
        }
      ],
      "formulas": [
        {
          "title": "Flächeninhalt, Mittelwert & Rotationsvolumen",
          "tex": "\\begin{gathered} A = \\int_a^b |f(x) - g(x)|\\,dx, \\qquad \\bar{m} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx \\\\[6pt] V_x = \\pi \\int_a^b \\bigl(f(x)\\bigr)^2\\,dx \\end{gathered}",
          "note": "Beim Rotationsvolumen nicht vergessen: Zuerst f(x) quadrieren, danach integrieren und mit π multiplizieren!"
        },
        {
          "title": "Hauptsatz (HDI) & Lineare Substitution",
          "tex": "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad \\int f(mx+c)\\,dx = \\frac{1}{m} F(mx+c) + C",
          "note": "Besonders wichtig für e^(kx+c), sin(bx) und (mx+c)^n im hilfsmittelfreien Teil A."
        }
      ]
    },
    {
      "id": "ana-wachstum",
      "parent": "analysis",
      "level": 2,
      "category": "analysis",
      "title": "Wachstumsmodelle & DGL",
      "subtitle": "Exponentiell, Beschränkt, Logistisch",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Wachstums- und Abklingprozesse bilden die zentrale Brücke zwischen Analysis und Naturwissenschaften. Im Leistungskurs werden exponentielles, beschränktes und logistisches Wachstum über charakteristische Differentialgleichungen (DGL) charakterisiert, gelöst und auf reale Sättigungsgrenzen oder kritische Modellannahmen geprüft.",
      "competencies": [
        "Wachstumstypen anhand von Termen, Graphen oder Verbalbeschreibungen erkennen",
        "Durch Ableiten und Einsetzen nachweisen, dass eine Funktion eine DGL löst",
        "Zeitpunkte bestimmter Bestände sowie maximale Wachstumsraten bestimmen",
        "Modellannahmen (z. B. fehlende Saisonalität oder Ressourcenbegrenzung) kritisch beurteilen"
      ],
      "definitions": [
        {
          "term": "Differentialgleichung (DGL) als Modellgesetz",
          "text": "Eine Differentialgleichung setzt eine Bestandsgröße $f(t)$ mit ihrer eigenen Änderungsrate $f'(t)$ in Beziehung. Im Abitur wird häufig gefordert, per Ableiten nachzuweisen, dass ein gegebener Term eine bestimmte DGL erfüllt."
        },
        {
          "term": "Entscheidungshilfe: Welches Wachstumsmodell liegt vor?",
          "text": "Konstante relative Änderung $\\Rightarrow$ exponentiell ($f' = k\\cdot f$). Änderungsrate proportional zur Restlücke $(S-f)$ $\\Rightarrow$ beschränkt. S-förmiger Verlauf mit Wendepunkt bei $\\frac{S}{2}$ $\\Rightarrow$ logistisch."
        },
        {
          "term": "Langzeitverhalten und Modellgrenzen",
          "text": "Unbegrenztes exponentielles Wachstum beschreibt oft nur die Anfangsphase; reale Systeme mit Ressourcenlimit gehen in beschränktes oder logistisches Wachstum mit Kapazitätsgrenze $S = \\lim_{t\\to\\infty} f(t)$ über."
        }
      ],
      "formulas": [
        {
          "title": "Die drei Wachstums-DGL und ihre Lösungen",
          "tex": "\\begin{gathered} \\text{Exponentiell: } f'=k f \\;\\Rightarrow\\; f(t)=c\\,e^{kt} \\\\[4pt] \\text{Beschränkt: } f'=k(S-f) \\;\\Rightarrow\\; f(t)=S - c\\,e^{-kt} \\\\[4pt] \\text{Logistisch: } f'=k f(S-f) \\;\\Rightarrow\\; f(t)=\\frac{S}{1+c\\,e^{-kSt}} \\end{gathered}",
          "note": "Beim logistischen Wachstum liegt das maximale Wachstum (Wendepunkt) exakt beim halben Sättigungsbestand f = S/2."
        }
      ]
    },
    {
      "id": "ana-ganzrational",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Ganzrationale Funktionen",
      "subtitle": "Polynome, Nullstellen, Symmetrie",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Polynomfunktionen vom Grad $n$, ihr Globalverhalten für $x \\to \\pm\\infty$, Achsen- und Punktsymmetrie sowie hilfsmittelfreie Nullstellenverfahren.",
      "competencies": [
        "Ausklammern, pq-Formel, Substitution und Satz vom Nullprodukt anwenden",
        "Symmetrie an Exponenten ablesen und rechnerisch beweisen"
      ],
      "definitions": [
        {
          "term": "Symmetriekriterien",
          "text": "Achsensymmetrie zur $y$-Achse ($f(-x)=f(x)$): nur gerade Exponenten. Punktsymmetrie zum Ursprung ($f(-x)=-f(x)$): nur ungerade Exponenten."
        }
      ],
      "formulas": [
        {
          "title": "Polynomdarstellung & pq-Formel",
          "tex": "\\begin{gathered} f(x) = \\sum_{i=0}^{n} a_i x^i \\\\[6pt] \\Longrightarrow \\\\[6pt] x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q} \\end{gathered}",
          "note": "Polynom mit höchstens n reellen Nullstellen und n−1 Extremstellen."
        },
        {
          "title": "Vielfachheit von Nullstellen",
          "tex": "f(x) = (x-x_0)^k \\cdot g(x)",
          "note": "k=1: Schnittpunkt, k=2: Berührpunkt (Extremum), k=3: Sattelpunkt auf x-Achse."
        }
      ],
      "simulationId": "functions",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 3: Polynomwerkzeuge",
          "command": "polyRoots / factor / expand",
          "syntax": "Nullstellen und Faktorisierung von Polynomen",
          "sampleInput": "factor(x^3-4*x)",
          "sampleOutput": "x*(x-2)*(x+2)",
          "note": "factor() zerlegt sofort in Linearfaktoren."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "polyRoots / factor / expand",
          "syntax": "Nullstellen und Faktorisierung von Polynomen",
          "sampleInput": "factor(x^3-4*x)",
          "sampleOutput": "x*(x-2)*(x+2)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Symmetrie & Nullstellen einer biquadratischen Funktion",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist $f(x) = x^4 - 5x^2 + 4$. Begründen Sie die Symmetrie des Graphen von $f$ und bestimmen Sie alle Nullstellen sowie das Verhalten für $x \\to \\pm\\infty$.",
          "steps": [
            {
              "label": "Symmetrie & Globalverhalten",
              "tex": "f(-x) = (-x)^4 - 5(-x)^2 + 4 = f(x) \\;\\Rightarrow\\; \\text{Achsensymmetrie zur y-Achse;}\\quad \\lim_{x\\to\\pm\\infty} f(x) = +\\infty"
            },
            {
              "label": "Substitution z = x² für die Nullstellen",
              "tex": "z^2 - 5z + 4 = (z-1)(z-4) = 0 \\;\\Rightarrow\\; z_1=1,\\; z_2=4 \\;\\Rightarrow\\; x \\in \\{-2,\\,-1,\\,1,\\,2\\}"
            }
          ],
          "answerTex": "\\text{Achsensymmetrisch,}\\;\\; x \\in \\{-2,-1,1,2\\},\\;\\; \\lim_{x\\to\\pm\\infty}f(x)=+\\infty"
        },
        {
          "title": "Faktorisierte Darstellung & mehrfache Nullstellen (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie die Nullstellen von $g(x) = 0{,}25x^4 - 1{,}5x^3 + 2{,}25x^2$ inklusive ihrer Vielfachheit und deuten Sie das graphische Verhalten an diesen Stellen.",
          "steps": [
            {
              "label": "Ausklammern & binomische Formel / CAS",
              "tex": "g(x) = 0{,}25x^2(x^2 - 6x + 9) = 0{,}25x^2(x - 3)^2"
            },
            {
              "label": "Deutung doppelter Nullstellen",
              "tex": "x_1=0\\;\\text{(doppelt)},\\;\\; x_2=3\\;\\text{(doppelt)} \\;\\Rightarrow\\; \\text{Graph berührt die x-Achse jeweils ohne Vorzeichenwechsel.}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g(x):=0.25*x^4-1.5*x^3+2.25*x^2",
                  "res": "Fertig"
                },
                {
                  "expr": "factor(g(x))",
                  "res": "0.25*x^2*(x-3)^2"
                },
                {
                  "expr": "solve(g(x)=0, x)",
                  "res": "x = 0 or x = 3"
                }
              ],
              "hint": "Mit factor() zeigt das CAS sofort die doppelten Nullstellen durch die Exponenten an den Klammern."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "g(x):=0.25*x^4-1.5*x^3+2.25*x^2",
                  "res": "definiert"
                },
                {
                  "expr": "Faktorisiere(g(x))",
                  "res": "1/4 x² (x - 3)²"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "x_1=0,\\; x_2=3\\;\\text{(jeweils Berührpunkte mit der x-Achse)}"
        }
      ]
    },
    {
      "id": "ana-exp",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Natürliche e-Funktion",
      "subtitle": "Basis e, Ableitung & Verkettung",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Die natürliche Exponentialfunktion $f(x)=e^x$ ist die einzige Funktion, die mit ihrer eigenen Ableitung übereinstimmt. Sie wächst schneller als jede Potenzfunktion.",
      "competencies": [
        "Exponentialgleichungen durch Logarithmieren lösen",
        "Produkte aus Polynomen und $e^{kx}$ untersuchen"
      ],
      "definitions": [
        {
          "term": "Eulersche Zahl e",
          "text": "Für $f(x)=e^x$ gilt $f'(x)=e^x$ und $f(0)=1$ mit $e \\approx 2{,}71828$. Sie besitzt für alle $x\\in\\mathbb{R}$ keine Nullstellen ($e^x > 0$)."
        }
      ],
      "formulas": [
        {
          "title": "Ableitung & Dominanzverhalten",
          "tex": "\\begin{gathered} \\left(e^{u(x)}\\right)' = u'(x)\\cdot e^{u(x)}, \\\\[6pt] \\lim_{x\\to\\infty} \\frac{x^n}{e^x} = 0 \\end{gathered}",
          "note": "Die e-Funktion dominiert jede Potenzfunktion im Unendlichen!"
        },
        {
          "title": "Satz vom Nullprodukt bei e-Produkten",
          "tex": "p(x)\\cdot e^{u(x)} = 0 \\iff p(x) = 0 \\quad (\\text{da } e^{u(x)} > 0)",
          "note": "Wichtigstes Werkzeug für hilfsmittelfreie Nullstellen."
        }
      ],
      "simulationId": "functions",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Taste [e^x] + solve",
          "command": "solve(expr = 0, x)",
          "syntax": "Exakte Lösungen mit ln()",
          "sampleInput": "solve(2*exp(0.5*x)-6=0, x)",
          "sampleOutput": "x=2*ln(3)",
          "note": "WICHTIG: Immer die dedizierte e^x-Taste nutzen, niemals Buchstabe e!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(expr = 0, x)",
          "syntax": "Exakte Lösungen mit ln()",
          "sampleInput": "solve(2*exp(0.5*x)-6=0, x)",
          "sampleOutput": "x=2*ln(3)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Exponentialgleichung ohne Taschenrechner lösen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie die genauen Nullstellen der Funktion $f(x) = 3\\cdot e^{2x-4} - 12$.",
          "steps": [
            {
              "label": "e-Term isolieren",
              "tex": "3\\,e^{2x-4} = 12 \\;\\Longleftrightarrow\\; e^{2x-4} = 4"
            },
            {
              "label": "Logarithmieren und nach x auflösen",
              "tex": "2x - 4 = \\ln(4) \\;\\Longleftrightarrow\\; x = 2 + \\frac{1}{2}\\ln(4) = 2 + \\ln(2)"
            }
          ],
          "answerTex": "x_0 = 2 + \\ln(2)"
        },
        {
          "title": "Schnittpunkte einer e-Funktion mit einer Geraden (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Untersuchen Sie, an welchen Stellen sich $f(x) = e^{0{,}5x} - 1$ und $g(x) = x + 1$ schneiden, und geben Sie die Koordinaten auf zwei Nachkommastellen an.",
          "steps": [
            {
              "label": "Schnittgleichung aufstellen",
              "tex": "e^{0{,}5x} - 1 = x + 1 \\;\\Longleftrightarrow\\; e^{0{,}5x} - x - 2 = 0"
            },
            {
              "label": "Lösungen mit CAS bestimmen",
              "tex": "x_1 \\approx -1{,}54\\; (y_1 \\approx -0{,}54),\\qquad x_2 \\approx 3{,}36\\; (y_2 \\approx 4{,}36)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=exp(0.5*x)-1",
                  "res": "Fertig"
                },
                {
                  "expr": "g(x):=x+1",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(f(x)=g(x), x)",
                  "res": "x = -1.53608 or x = 3.35669"
                }
              ],
              "hint": "Gleichungen mit e^x und linearem x lassen sich analytisch nur numerisch über das CAS lösen."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=e^(0.5*x)-1",
                  "res": "definiert"
                },
                {
                  "expr": "g(x):=x+1",
                  "res": "definiert"
                },
                {
                  "expr": "Schneide(f, g)",
                  "res": "(-1.54, -0.54), (3.36, 4.36)"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "S_1(-1{,}54\\mid -0{,}54),\\quad S_2(3{,}36\\mid 4{,}36)"
        }
      ]
    },
    {
      "id": "ana-ln",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Logarithmusfunktion ln(x)",
      "subtitle": "Definitionsbereich, Ableitung, eA-Pflicht",
      "eaOnly": true,
      "hilfsmittelfrei": true,
      "summary": "Der natürliche Logarithmus $\\ln(x)$ als eigene Funktionsklasse im eA: nur für $x > 0$ definiert, streng monoton steigend mit Polstelle bei $x=0$.",
      "competencies": [
        "Definitionsbereich $D=\\{x\\in\\mathbb{R}\\mid u(x)>0\\}$ sicher bestimmen",
        "Logarithmusgesetze und Ableitung $\\frac{1}{x}$ anwenden"
      ],
      "definitions": [
        {
          "term": "Natürlicher Logarithmus",
          "text": "Der $\\ln(x)$ beantwortet: „Mit welcher Zahl muss man $e$ potenzieren, um $x$ zu erhalten?“"
        }
      ],
      "formulas": [
        {
          "title": "Ableitung & Stammfunktion",
          "tex": "\\begin{gathered} \\bigl(\\ln(u(x))\\bigr)' = \\frac{u'(x)}{u(x)}, \\\\[6pt] \\int \\ln(x)\\,dx = x\\cdot\\ln(x) - x + C \\end{gathered}",
          "note": "Die Stammfunktion von ln(x) lohnt sich als eA-Merkformel."
        },
        {
          "title": "Logarithmusgesetze",
          "tex": "\\begin{gathered} \\ln(a\\cdot b) = \\ln(a)+\\ln(b), \\\\[6pt] \\ln(a^r) = r\\cdot\\ln(a), \\\\[6pt] \\ln(e^x)=x \\end{gathered}",
          "note": "Basis-Rechenregeln."
        }
      ],
      "simulationId": "functions",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "CTRL + [e^x] → ln()",
          "command": "solve(..., x) / d/dx(ln(x))",
          "syntax": "Definitionsbereich wird vom CAS ggf. per Zusatzbedingung eingeschränkt",
          "sampleInput": "d/dx(ln(x^2+1), x)",
          "sampleOutput": "2*x/(x^2+1)",
          "note": "Bei Gleichungen mit ln() immer auf x>0 prüfen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(..., x) / d/dx(ln(x))",
          "syntax": "Definitionsbereich wird vom CAS ggf. per Zusatzbedingung eingeschränkt",
          "sampleInput": "d/dx(ln(x^2+1), x)",
          "sampleOutput": "2*x/(x^2+1)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Definitionsbereich, Nullstelle & Ableitung einer ln-Funktion",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist $f(x) = \\ln(4 - 2x) - 1$. Bestimmen Sie den maximalen Definitionsbereich $D_f$, die Nullstelle sowie die Ableitung $f'(x)$.",
          "steps": [
            {
              "label": "Argument positiv setzen",
              "tex": "4 - 2x > 0 \\;\\Longleftrightarrow\\; x < 2 \\;\\Rightarrow\\; D_f = (-\\infty;\\, 2)"
            },
            {
              "label": "Nullstelle & Ableitung",
              "tex": "\\ln(4-2x)=1 \\Leftrightarrow 4-2x=e \\Rightarrow x_0 = 2 - \\frac{e}{2};\\qquad f'(x) = \\frac{-2}{4-2x} = \\frac{1}{x-2}"
            }
          ],
          "answerTex": "D_f = (-\\infty;\\, 2),\\quad x_0 = 2 - \\frac{e}{2},\\quad f'(x) = \\frac{1}{x-2}"
        }
      ]
    },
    {
      "id": "ana-trig",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Trigonometrische Funktionen",
      "subtitle": "Sinus & Kosinus (Bogenmaß!)",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Periodische Vorgänge (Schwingungen, Gezeiten, Atmung) modelliert mit $f(x)=a\\cdot\\sin(b(x-c))+d$ stets im Bogenmaß (RAD).",
      "competencies": [
        "Amplitude, Periode und Phasenverschiebung aus Graphen und Sachkontexten bestimmen",
        "Alle Lösungen in einem vorgegebenen Intervall finden"
      ],
      "definitions": [
        {
          "term": "Parameter der Sinusfunktion",
          "text": "Amplitude $|a|$, Periodenlänge $p = \\frac{2\\pi}{b}$, Rechtsverschiebung $c$ und Mittellage $y=d$."
        }
      ],
      "formulas": [
        {
          "title": "Ableitungskreislauf (RAD)",
          "tex": "\\sin(x) \\xrightarrow{d/dx} \\cos(x) \\xrightarrow{d/dx} -\\sin(x) \\xrightarrow{d/dx} -\\cos(x) \\xrightarrow{d/dx} \\sin(x)",
          "note": "Gilt ausschließlich im Bogenmaß (RAD)!"
        },
        {
          "title": "Periode & allgemeine Sinusform",
          "tex": "\\begin{gathered} f(x) = a\\sin\\bigl(b(x-c)\\bigr)+d, \\\\[6pt] p = \\frac{2\\pi}{|b|} \\end{gathered}",
          "note": "Extremwerte liegen bei d ± |a|."
        }
      ],
      "simulationId": "functions",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Einstellung: Bogenmaß (RAD)",
          "command": "solve(sin(x)=0.5, x) | 0<=x<=2*pi",
          "syntax": "Intervallbeschränkung mit \"|\" verhindert n1-Ausdrücke",
          "sampleInput": "solve(2*sin(pi/6*t)=1, t) | 0<=t<=12",
          "sampleOutput": "t=1 or t=5",
          "note": "Immer im Dokumentstatus oben rechts \"RAD\" prüfen!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(sin(x)=0.5, x) | 0<=x<=2*pi",
          "syntax": "Intervallbeschränkung mit \"|\" verhindert n1-Ausdrücke",
          "sampleInput": "solve(2*sin(pi/6*t)=1, t) | 0<=t<=12",
          "sampleOutput": "t=1 or t=5",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Tageslichtdauer trigonometrisch modellieren (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Die Tageslichtdauer (in Stunden) wird modelliert durch $L(t) = 12 + 4{,}2\\sin\\!\\left(\\frac{\\pi}{6}(t - 3)\\right)$ ($t$ in Monaten ab Jahresbeginn, $0\\le t\\le 12$). Berechnen Sie Minimum, Maximum und die Monate mit mindestens $14$ Stunden Licht.",
          "steps": [
            {
              "label": "Amplitude & Mittellage nutzen",
              "tex": "L_{\\max} = 12 + 4{,}2 = 16{,}2\\,\\text{h}\\; (t=6),\\qquad L_{\\min} = 12 - 4{,}2 = 7{,}8\\,\\text{h}\\; (t=0\\text{ bzw. }12)"
            },
            {
              "label": "Gleichung L(t) = 14 im Bogenmaß lösen",
              "tex": "12 + 4{,}2\\sin\\!\\left(\\tfrac{\\pi}{6}(t-3)\\right) = 14 \\;\\Rightarrow\\; t_1 \\approx 3{,}95,\\;\\; t_2 \\approx 8{,}05"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "L(t):=12+4.2*sin(pi/6*(t-3))",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(L(t)=14, t) | 0<=t<=12",
                  "res": "t = 3.95252 or t = 8.04748"
                }
              ],
              "hint": "Auf RAD (Bogenmaß) achten! Im Bereich von t ≈ 3,95 bis t ≈ 8,05 liegt die Tageslichtdauer über 14 Stunden."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "L(t):=12+4.2*sin(pi/6*(t-3))",
                  "res": "definiert"
                },
                {
                  "expr": "Löse(L(t)=14, t)",
                  "res": "{t = 3.95, t = 8.05}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "L_{\\max}=16{,}2\\,\\text{h},\\;\\; L_{\\min}=7{,}8\\,\\text{h},\\;\\; 3{,}95 \\le t \\le 8{,}05"
        }
      ]
    },
    {
      "id": "ana-umkehr",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Umkehrfunktionen",
      "subtitle": "Spiegelung an y = x, Monotonie (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": true,
      "summary": "Verbindlicher Niedersachsen-eA-Fokus: Existenz, Bildung und Eigenschaften der Umkehrfunktion $f^{-1}$ (u. a. für lineare, quadratische und $e$-Funktionen, auch hilfsmittelfrei).",
      "competencies": [
        "Umkehrbarkeit über strenge Monotonie begründen",
        "Umkehrfunktion rechnerisch durch Variablentausch bestimmen und graphisch spiegeln"
      ],
      "definitions": [
        {
          "term": "Existenz & Konstruktion",
          "text": "Eine Funktion ist genau dann auf einem Intervall $I$ umkehrbar, wenn sie dort streng monoton ist. Der Graph von $f^{-1}$ entsteht durch Spiegelung an $y=x$."
        }
      ],
      "formulas": [
        {
          "title": "Vertauschung von Definitions- & Wertemenge",
          "tex": "\\begin{gathered} D_{f^{-1}} = W_f, \\quad W_{f^{-1}} = D_f, \\\\[6pt] f\\bigl(f^{-1}(x)\\bigr) = x \\end{gathered}",
          "note": "Standardrezept: y = f(x) nach x auflösen, dann x und y tauschen."
        },
        {
          "title": "Ableitung der Umkehrfunktion",
          "tex": "\\bigl(f^{-1}\\bigr)'(y_0) = \\frac{1}{f'(x_0)} \\quad \\text{mit } f(x_0)=y_0",
          "note": "Kehrwert der Steigung am gespiegelten Punkt."
        }
      ],
      "simulationId": "functions",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 1: Löse",
          "command": "solve(y = f(x), x)",
          "syntax": "Nach x auflösen und Intervall angeben",
          "sampleInput": "solve(y = (x-2)^2 + 1, x) | x>=2",
          "sampleOutput": "x = sqrt(y-1)+2",
          "note": "Bei Parabeln Scheitelpunkt als Intervallgrenze mit \"|\" mitgeben."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(y = f(x), x)",
          "syntax": "Nach x auflösen und Intervall angeben",
          "sampleInput": "solve(y = (x-2)^2 + 1, x) | x>=2",
          "sampleOutput": "x = sqrt(y-1)+2",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Umkehrfunktion einer eingeschränkten Parabel & einer e-Funktion",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie jeweils die Gleichung der Umkehrfunktion und deren Definitionsbereich: a) $f(x) = (x + 1)^2 - 4$ für $x \\ge -1$, b) $g(x) = 3e^x + 2$ für $x \\in \\mathbb{R}$.",
          "steps": [
            {
              "label": "Zu a) Nach x auflösen (Wurzel ≥ 0 wegen x ≥ -1)",
              "tex": "y + 4 = (x+1)^2 \\;\\Rightarrow\\; x = \\sqrt{y+4} - 1 \\;\\Rightarrow\\; f^{-1}(x) = \\sqrt{x+4} - 1,\\;\\; D_{f^{-1}} = [-4;\\,\\infty)"
            },
            {
              "label": "Zu b) Nach x auflösen mit ln",
              "tex": "y - 2 = 3e^x \\Leftrightarrow e^x = \\frac{y-2}{3} \\;\\Rightarrow\\; g^{-1}(x) = \\ln\\!\\left(\\frac{x-2}{3}\\right),\\;\\; D_{g^{-1}} = (2;\\,\\infty)"
            }
          ],
          "answerTex": "f^{-1}(x)=\\sqrt{x+4}-1\\;([-4;\\infty));\\;\\; g^{-1}(x)=\\ln\\!\\left(\\frac{x-2}{3}\\right)\\;((2;\\infty))"
        }
      ]
    },
    {
      "id": "ana-grenzwerte",
      "parent": "ana-funktionen",
      "level": 3,
      "category": "analysis",
      "title": "Grenzwerte & Asymptoten",
      "subtitle": "Globalverhalten, Polstellen & Lücken",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Untersuchung des Verhaltens für $x \\to \\pm\\infty$ sowie an Definitionslücken (waagerechte, schiefe und senkrechte Asymptoten).",
      "competencies": [
        "Verhalten an Intervallrändern und Polstellen exakt beschreiben",
        "Asymptotengleichungen bestimmen"
      ],
      "definitions": [
        {
          "term": "Waagerechte Asymptote",
          "text": "Nähert sich $f(x)$ für $x \\to \\pm\\infty$ einer Zahl $c$, so ist $y=c$ eine waagerechte Asymptote."
        }
      ],
      "formulas": [
        {
          "title": "Grenzwerte gegen ±∞",
          "tex": "\\lim_{x\\to\\infty} f(x) = c \\;\\Longrightarrow\\; \\text{waagerechte Asymptote } y=c",
          "note": "Bei x·e^(-x) wächst e^x im Nenner stärker ⇒ Grenzwert 0."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 4: Grenzwert",
          "command": "limit(f(x), x, ∞)",
          "syntax": "Unendlich über Symbolpalette (CTRL+Katalog)",
          "sampleInput": "limit(x^2*exp(-x), x, ∞)",
          "sampleOutput": "0",
          "note": "Einseitige Grenzwerte mit limit(f(x),x,0,1) für x→0+."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "limit(f(x), x, ∞)",
          "syntax": "Unendlich über Symbolpalette (CTRL+Katalog)",
          "sampleInput": "limit(x^2*exp(-x), x, ∞)",
          "sampleOutput": "0",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Asymptoten bei e-Funktionen und gebrochenen Termen bestimmen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Untersuchen Sie das Verhalten von a) $f(x) = (4x^2 - 1)\\cdot e^{-x}$ für $x \\to \\pm\\infty$ und b) $g(x) = 3 + \\frac{2}{x-1}$ für $x \\to \\pm\\infty$ sowie nahe der Definitionslücke $x = 1$.",
          "steps": [
            {
              "label": "Zu a) Dominanz der e-Funktion",
              "tex": "\\lim_{x\\to+\\infty} (4x^2-1)e^{-x} = 0\\;(\\text{waagerechte Asymptote } y=0);\\qquad \\lim_{x\\to-\\infty} (4x^2-1)e^{-x} = +\\infty"
            },
            {
              "label": "Zu b) Waagerechte & senkrechte Asymptote",
              "tex": "\\lim_{x\\to\\pm\\infty} g(x) = 3\\;(y=3);\\qquad \\lim_{x\\to 1^+} g(x) = +\\infty,\\;\\; \\lim_{x\\to 1^-} g(x) = -\\infty\\;\\text{ (Polstelle mit VZW bei } x=1\\text{)}"
            }
          ],
          "answerTex": "\\text{a) } y=0 \\text{ für } x\\to+\\infty;\\quad \\text{b) } y=3 \\text{ und Polstelle } x=1"
        }
      ],
      "simulationId": "scharen"
    },
    {
      "id": "ana-ableitung",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Ableitungsbegriff & Tangente",
      "subtitle": "Differenzen- vs. Differentialquotient",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Vom Sekantenanstieg (mittlere Änderungsrate) über den Grenzwert $h \\to 0$ zur Tangentensteigung (momentane Änderungsrate $f'(x_0)$).",
      "competencies": [
        "Mittlere und momentane Änderungsrate im Sachkontext unterscheiden",
        "Tangenten- und Normalengleichung aufstellen"
      ],
      "definitions": [
        {
          "term": "Differenzenquotient",
          "text": "Beschreibt die mittlere Änderungsrate auf $[a;b]$ bzw. die Sekantensteigung zwischen zwei Kurvenpunkten."
        },
        {
          "term": "Differentialquotient",
          "text": "Der Grenzwert des Differenzenquotienten für $h \\to 0$ heißt Ableitung $f'(x_0)$ und gibt die Tangentensteigung an."
        }
      ],
      "formulas": [
        {
          "title": "Differenzen- und Differentialquotient",
          "tex": "\\begin{gathered} m_s = \\frac{f(x_0+h)-f(x_0)}{h}, \\\\[6pt] f'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h} \\end{gathered}",
          "note": "Steigung der Sekante geht über in die Steigung der Tangente."
        },
        {
          "title": "Tangentengleichung an der Stelle x₀",
          "tex": "t(x) = f'(x_0)\\cdot(x - x_0) + f(x_0)",
          "note": "Für die Normale gilt Steigung m_N = -1 / f'(x_0)."
        }
      ],
      "simulationId": "tangent",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 9: Tangente",
          "command": "tangentLine(f(x), x, x0)",
          "syntax": "Direkte Tangentengleichung an der Stelle x0",
          "note": "Alternativ manuell: f'(2)*(x-2)+f(2).",
          "lines": [
            {
              "expr": "f(x):=0.25*x^3-1.5*x",
              "res": "Fertig"
            },
            {
              "expr": "tangentLine(f(x), x, 2)",
              "res": "1.5*x - 4"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "tangentLine(f(x), x, x0)",
          "syntax": "Direkte Tangentengleichung an der Stelle x0",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x):=0.25*x^3-1.5*x",
              "res": "Fertig"
            },
            {
              "expr": "tangentLine(f(x), x, 2)",
              "res": "1.5*x - 4"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Sekanten- und Tangentengleichung bestimmen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist $f(x) = \\frac{1}{4}x^3 - \\frac{3}{2}x$. Bestimmen Sie die mittlere Änderungsrate im Intervall $[0; 2]$ sowie die Gleichung der Tangente an der Stelle $x_0 = 2$.",
          "taskTex": "\\begin{gathered} f(x) = \\frac{1}{4}x^3 - \\frac{3}{2}x, \\\\[6pt] I = [0; 2], \\quad x_0 = 2 \\end{gathered}",
          "steps": [
            {
              "label": "1. Mittlere Änderungsrate (Sekantensteigung)",
              "tex": "m_s = \\frac{f(2)-f(0)}{2-0} = \\frac{(2-3) - 0}{2} = -\\frac{1}{2}"
            },
            {
              "label": "2. Ableitung bilden & Tangentensteigung berechnen",
              "tex": "f'(x) = \\frac{3}{4}x^2 - \\frac{3}{2} \\;\\Longrightarrow\\; m_t = f'(2) = 3 - \\frac{3}{2} = \\frac{3}{2}"
            },
            {
              "label": "3. Tangentengleichung mit Punkt P(2 | -1)",
              "tex": "t(x) = \\frac{3}{2}(x-2) - 1 = \\frac{3}{2}x - 4"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=0.25*x^3-1.5*x",
                  "res": "Fertig"
                },
                {
                  "expr": "(f(2)-f(0))/(2-0)",
                  "res": "-0.5"
                },
                {
                  "expr": "tangentLine(f(x), x, 2)",
                  "res": "1.5*x - 4"
                }
              ],
              "hint": "tangentLine liefert direkt den Funktionsterm der Tangente."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := 0.25*x^3 - 1.5*x",
                  "res": "f(x) = 1/4 x³ - 3/2 x"
                },
                {
                  "expr": "(f(2)-f(0))/2",
                  "res": "-0.5"
                },
                {
                  "expr": "Tangente(2, f)",
                  "res": "y = 1.5x - 4"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "m_s = -0{,}5, \\qquad t(x) = 1{,}5x - 4"
        },
        {
          "title": "Tangente an einem vorgegebenen Punkt aufstellen (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Gegeben ist $f(x) = \\frac{4}{x^2+1}$. Bestimmen Sie die Gleichung der Tangente an den Graphen von $f$ an der Stelle $x_0 = 1$ sowie ihren Schnittpunkt mit der $x$-Achse.",
          "steps": [
            {
              "label": "Funktionswert & Steigung an x0 = 1",
              "tex": "f(1) = \\frac{4}{2} = 2,\\qquad f'(x) = \\frac{-8x}{(x^2+1)^2} \\;\\Rightarrow\\; f'(1) = \\frac{-8}{4} = -2"
            },
            {
              "label": "Tangentengleichung & Nullstelle",
              "tex": "t(x) = -2(x - 1) + 2 = -2x + 4,\\qquad t(x)=0 \\;\\Rightarrow\\; N(2\\mid 0)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=4/(x^2+1)",
                  "res": "Fertig"
                },
                {
                  "expr": "tangentLine(f(x), x, 1)",
                  "res": "-2*x + 4"
                },
                {
                  "expr": "solve(-2*x+4=0, x)",
                  "res": "x = 2"
                }
              ],
              "hint": "Mit tangentLine() bestimmt das CAS die fertige Tangentengleichung in einem Schritt."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=4/(x^2+1)",
                  "res": "definiert"
                },
                {
                  "expr": "Tangente(1, f)",
                  "res": "y = -2x + 4"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "t(x) = -2x + 4,\\quad N(2\\mid 0)"
        }
      ]
    },
    {
      "id": "ana-regeln",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Ableitungsregeln",
      "subtitle": "Produkt-, Ketten- & Quotientenregel",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Systematisches Ableiten zusammengesetzter Funktionen ohne Taschenrechner: Produktregel, Kettenregel und (im Bedarfsfall) Quotientenregel.",
      "competencies": [
        "Innere und äußere Funktion bei Verkettungen identifizieren",
        "Produkte aus Polynom und Exponentialfunktion ableiten und faktorisieren"
      ],
      "definitions": [
        {
          "term": "Kombination Produkt- & Kettenregel",
          "text": "Bei $f(x) = (2x+1)\\cdot e^{-0{,}5x}$ zuerst die Produktregel ansetzen und bei $v'(x)$ die Kettenregel anwenden, danach $e^{-0{,}5x}$ ausklammern!"
        }
      ],
      "formulas": [
        {
          "title": "Produktregel",
          "tex": "\\bigl(u(x)\\cdot v(x)\\bigr)' = u'(x)\\cdot v(x) + u(x)\\cdot v'(x)",
          "note": "Unverzichtbar für e-Funktion-Produkte."
        },
        {
          "title": "Kettenregel (äußere · innere Ableitung)",
          "tex": "\\bigl(u(v(x))\\bigr)' = u'\\bigl(v(x)\\bigr) \\cdot v'(x)",
          "note": "Beispiel: (sin(3x))' = cos(3x)·3."
        },
        {
          "title": "Quotientenregel",
          "tex": "\\left(\\frac{u(x)}{v(x)}\\right)' = \\frac{u'(x)\\cdot v(x) - u(x)\\cdot v'(x)}{\\bigl(v(x)\\bigr)^2}",
          "note": "Für gebrochenrationale Ausdrücke."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 1: Ableitung",
          "command": "d/dx(u*v) / factor(...)",
          "syntax": "Ableiten und anschließend sauber ausklammern",
          "sampleInput": "factor(d/dx((2*x+1)*exp(-0.5*x), x))",
          "sampleOutput": "-(2x-3)*e^(-0.5x)/2",
          "note": "Mit factor() fasst der TI-Nspire den Term genau wie per Hand zusammen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "d/dx(u*v) / factor(...)",
          "syntax": "Ableiten und anschließend sauber ausklammern",
          "sampleInput": "factor(d/dx((2*x+1)*exp(-0.5*x), x))",
          "sampleOutput": "-(2x-3)*e^(-0.5x)/2",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Produkt- und Kettenregel hilfsmittelfrei kombinieren",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie die erste Ableitung von $f(x) = (4x - 2)\\cdot e^{-0{,}5x}$ und vereinfachen Sie so weit wie möglich.",
          "taskTex": "f(x) = (4x - 2)\\cdot e^{-0{,}5x}",
          "steps": [
            {
              "label": "1. Faktoren wählen",
              "tex": "\\begin{gathered} u(x)=4x-2 \\;\\Rightarrow\\; u'(x)=4, \\\\[6pt] v(x)=e^{-0{,}5x} \\;\\Rightarrow\\; v'(x)=-0{,}5 e^{-0{,}5x} \\end{gathered}"
            },
            {
              "label": "2. Produktregel anwenden",
              "tex": "f'(x) = 4\\cdot e^{-0{,}5x} + (4x-2)\\cdot (-0{,}5)\\cdot e^{-0{,}5x}"
            },
            {
              "label": "3. e-Term ausklammern & zusammenfassen",
              "tex": "f'(x) = e^{-0{,}5x}\\cdot\\bigl(4 - 2x + 1\\bigr) = (-2x + 5)\\cdot e^{-0{,}5x}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=(4*x-2)*exp(-0.5*x)",
                  "res": "Fertig"
                },
                {
                  "expr": "factor(d/dx(f(x), x))",
                  "res": "-(2*x-5)*e^(-0.5*x)"
                }
              ],
              "hint": "In Teil A per Hand vorrechnen; in Teil B mit factor() kontrollieren."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := (4x-2)*e^(-0.5x)",
                  "res": "f(x) = (4x-2)e^(-0.5x)"
                },
                {
                  "expr": "Faktorisiere(Ableitung(f))",
                  "res": "(-2x+5)*e^(-0.5x)"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "f'(x) = (-2x + 5)\\cdot e^{-0{,}5x}"
        },
        {
          "title": "Verkettung mit ln und Wurzel ableiten",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bilden Sie die erste Ableitung von $f(x) = \\ln(x^2 + 3)$ und von $g(x) = (2x - 1)^4$ mithilfe der Kettenregel.",
          "steps": [
            {
              "label": "Kettenregel bei ln(u(x))",
              "tex": "f'(x) = \\frac{1}{x^2+3}\\cdot 2x = \\frac{2x}{x^2+3}"
            },
            {
              "label": "Kettenregel bei Potenzfunktion",
              "tex": "g'(x) = 4(2x-1)^3\\cdot 2 = 8(2x-1)^3"
            }
          ],
          "answerTex": "f'(x)=\\frac{2x}{x^2+3},\\quad g'(x)=8(2x-1)^3"
        }
      ],
      "simulationId": "tangent"
    },
    {
      "id": "ana-kurven",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Kurvendiskussion",
      "subtitle": "Monotonie, Extrema, Wendepunkte",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Vollständige analytische Charakterisierung eines Graphen mithilfe der ersten drei Ableitungen (Nullstellen, Extrema, Wendepunkte, Krümmung).",
      "competencies": [
        "Kriterien für Monotonie und Krümmung sicher anwenden",
        "Graphische Zusammenhänge zwischen $f$, $f'$ und $f''$ (NEW-Regel) deuten"
      ],
      "definitions": [
        {
          "term": "NEW-Zusammenhang",
          "text": "Nullstelle von $f'$ $\\leftrightarrow$ Extremstelle von $f$; Extremstelle von $f'$ $\\leftrightarrow$ Wendestelle von $f$."
        }
      ],
      "formulas": [
        {
          "title": "Extremwertkriterium",
          "tex": "\\begin{gathered} f'(x_E) = 0 \\;\\wedge\\; f''(x_E) < 0 \\;\\Longrightarrow\\; \\text{Hochpunkt} \\\\[6pt] (f''(x_E) > 0 \\Rightarrow \\text{Tiefpunkt}) \\end{gathered}",
          "note": "Falls f''(x_E)=0: Vorzeichenwechsel von f' prüfen!"
        },
        {
          "title": "Wendepunktkriterium",
          "tex": "f''(x_W) = 0 \\;\\wedge\\; f'''(x_W) \\neq 0 \\;\\Longrightarrow\\; \\text{Wendepunkt}",
          "note": "Stelle stärkster Zu- oder Abnahme."
        }
      ],
      "simulationId": "tangent",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 1: Löse",
          "command": "solve(d/dx(f(x),x)=0, x)",
          "syntax": "Extrema über f'(x)=0, danach f''(x) und f(x) auswerten",
          "note": "Im Graph-Fenster auch via Menu → 6: Graph analysieren → Maximum/Minimum.",
          "lines": [
            {
              "expr": "f(x):=x^3-3*x",
              "res": "Fertig"
            },
            {
              "expr": "solve(d/dx(f(x),x)=0, x)",
              "res": "x=-1 or x=1"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(d/dx(f(x),x)=0, x)",
          "syntax": "Extrema über f'(x)=0, danach f''(x) und f(x) auswerten",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x):=x^3-3*x",
              "res": "Fertig"
            },
            {
              "expr": "solve(d/dx(f(x),x)=0, x)",
              "res": "x=-1 or x=1"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Extrem- und Wendepunkte einer e-Produktfunktion",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie die Koordinaten des Extrempunktes und des Wendepunktes von $f(x) = x\\cdot e^{-0{,}5x}$.",
          "taskTex": "f(x) = x\\cdot e^{-0{,}5x}",
          "steps": [
            {
              "label": "1. Ableitungen bilden",
              "tex": "\\begin{gathered} f'(x) = (1-0{,}5x)e^{-0{,}5x}, \\\\[6pt] f''(x) = (0{,}25x - 1)e^{-0{,}5x} \\end{gathered}"
            },
            {
              "label": "2. Extrempunkt bestimmen",
              "tex": "\\begin{gathered} f'(x)=0 \\Rightarrow x_E = 2, \\\\[6pt] f''(2) = -0{,}5e^{-1} < 0 \\;\\Rightarrow\\; H\\bigl(2 \\mid 2e^{-1}\\bigr) \\end{gathered}"
            },
            {
              "label": "3. Wendepunkt bestimmen",
              "tex": "\\begin{gathered} f''(x)=0 \\Rightarrow x_W = 4, \\\\[6pt] f'''(4) \\neq 0 \\;\\Rightarrow\\; W\\bigl(4 \\mid 4e^{-2}\\bigr) \\end{gathered}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=x*exp(-0.5*x)",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(d/dx(f(x),x)=0, x)",
                  "res": "x=2"
                },
                {
                  "expr": "solve(d/dx(f(x),x,2)=0, x)",
                  "res": "x=4"
                },
                {
                  "expr": "{f(2), f(4)}",
                  "res": "{0.7358, 0.5413}"
                }
              ],
              "hint": "Mit {f(2), f(4)} mehrere Funktionswerte in einer Liste abrufen."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := x*e^(-0.5*x)",
                  "res": "f(x) = x e^(-0.5x)"
                },
                {
                  "expr": "Extremum(f)",
                  "res": "(2, 0.74)"
                },
                {
                  "expr": "Wendepunkt(f)",
                  "res": "(4, 0.54)"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "H(2 \\mid 0{,}74), \\qquad W(4 \\mid 0{,}54)"
        },
        {
          "title": "Graphisches Zuordnen zwischen f und Ableitung f'",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Eine in $\\mathbb{R}$ definierte Funktion $f$ hat eine Ableitung $f'$, die an den Stellen $x_1 = -1$ und $x_2 = 3$ Nullstellen hat. Für $x < -1$ ist $f'(x) > 0$, zwischen $-1$ und $3$ gilt $f'(x) < 0$ (Minimum bei $x = 1$) und für $x > 3$ wieder $f'(x) > 0$. Bestimmen Sie Extrem- und Wendestellen von $f$.",
          "steps": [
            {
              "label": "Extremstellen über VZW von f'",
              "tex": "x_1=-1\\;(\\text{VZW } +\\to -)\\;\\Rightarrow\\; \\text{Hochpunkt};\\qquad x_2=3\\;(\\text{VZW } -\\to +)\\;\\Rightarrow\\; \\text{Tiefpunkt}"
            },
            {
              "label": "Wendestelle über Extremstelle von f'",
              "tex": "f' \\text{ hat bei } x=1 \\text{ ein Minimum} \\;\\Rightarrow\\; f''(1)=0 \\text{ mit VZW } -\\to + \\;\\Rightarrow\\; \\text{Wendestelle } x_W=1"
            }
          ],
          "answerTex": "\\text{HP bei } x=-1,\\;\\; \\text{TP bei } x=3,\\;\\; \\text{WP bei } x=1"
        }
      ]
    },
    {
      "id": "ana-extremwert",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Extremwertprobleme",
      "subtitle": "Zielfunktion, Nebenbedingung & Ränder",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Optimierung geometrischer oder ökonomischer Größen unter Nebenbedingungen inklusive Randwertbetrachtung im Definitionsbereich.",
      "competencies": [
        "Haupt- und Nebenbedingung aufstellen und zur Zielfunktion verknüpfen",
        "Globales Maximum/Minimum unter Beachtung der Intervallränder bestimmen"
      ],
      "definitions": [
        {
          "term": "4-Schritt-Strategie",
          "text": "1. Zielfunktion $Z$ formulieren · 2. Nebenbedingung einsetzen · 3. Extrema von $Z(x)$ auf $D$ bestimmen · 4. Randwerte von $D$ vergleichen!"
        }
      ],
      "formulas": [
        {
          "title": "Typisches Rechteck unter Graph",
          "tex": "A(u) = 2u \\cdot f(u) \\quad \\text{oder} \\quad A(u) = (b-u)\\cdot f(u)",
          "note": "Nach A'(u)=0 auch A(rand) überprüfen!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 7: Funktionsminimum/-maximum",
          "command": "fMax(Z(u), u) | a<=u<=b",
          "syntax": "Findet direkt die Maximalstelle im zulässigen Intervall",
          "sampleInput": "fMax(u*(9-u^2), u) | 0<=u<=3",
          "sampleOutput": "u = sqrt(3)",
          "note": "Sehr hilfreich zur schnellen Verifikation in Teil B."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "fMax(Z(u), u) | a<=u<=b",
          "syntax": "Findet direkt die Maximalstelle im zulässigen Intervall",
          "sampleInput": "fMax(u*(9-u^2), u) | 0<=u<=3",
          "sampleOutput": "u = sqrt(3)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Flächenmaximales Rechteck unter einer Parabel (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Zwischen der Parabel $f(x) = 9 - x^2$ und der $x$-Achse liegt achsensymmetrisch ein Rechteck mit den Eckpunkten $(-u\\mid 0)$, $(u\\mid 0)$, $(u\\mid f(u))$ und $(-u\\mid f(u))$ ($0 < u < 3$). Bestimmen Sie $u$ und den maximalen Flächeninhalt exakt.",
          "steps": [
            {
              "label": "Zielfunktion A(u) aufstellen",
              "tex": "A(u) = 2u\\cdot f(u) = 2u(9 - u^2) = 18u - 2u^3 \\qquad (0 < u < 3)"
            },
            {
              "label": "Ableiten & globales Maximum prüfen",
              "tex": "A'(u) = 18 - 6u^2 = 0 \\Rightarrow u = \\sqrt{3} \\approx 1{,}73,\\quad A''(\\sqrt{3}) = -12\\sqrt{3} < 0 \\;\\Rightarrow\\; A_{\\max} = 12\\sqrt{3} \\approx 20{,}78"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A(u):=2*u*(9-u^2)",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(d/du(A(u),u)=0, u) | 0<u<3",
                  "res": "u = sqrt(3)"
                },
                {
                  "expr": "A(sqrt(3))",
                  "res": "12*sqrt(3)"
                }
              ],
              "hint": "An beiden Intervallrändern gilt A(0)=0 und A(3)=0, also ist das lokale Maximum bei u = √3 auch global."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "A(u):=2*u*(9-u^2)",
                  "res": "definiert"
                },
                {
                  "expr": "Extremum(A, 0, 3)",
                  "res": "(1.73, 20.78)"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "u = \\sqrt{3} \\approx 1{,}73,\\quad A_{\\max} = 12\\sqrt{3} \\approx 20{,}78\\text{ FE}"
        }
      ],
      "simulationId": "extremwert"
    },
    {
      "id": "ana-steckbrief",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Rekonstruktion (Steckbrief)",
      "subtitle": "Funktionsgleichung aus Bedingungen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Bestimmung unbekannter Parameter einer Funktion aus vorgegebenen Punkten, Steigungen, Extrem- oder Wendestellen über ein LGS.",
      "competencies": [
        "Textliche Eigenschaften in Gleichungen ($f, f', f''$) übersetzen",
        "Lineares Gleichungssystem aufstellen und lösen"
      ],
      "definitions": [
        {
          "term": "Standard-Übersetzungen",
          "text": "„Berührt die $x$-Achse bei $x_0$“ $\\Rightarrow f(x_0)=0$ und $f'(x_0)=0$. „Wendetangente bei $x_0$ hat Steigung $m$“ $\\Rightarrow f''(x_0)=0$ und $f'(x_0)=m$."
        }
      ],
      "formulas": [
        {
          "title": "Ansatz Polynom 3. Grades",
          "tex": "f(x)=ax^3+bx^2+cx+d, \\qquad f'(x)=3ax^2+2bx+c",
          "note": "4 Unbekannte erfordern 4 unabhängige Bedingungen."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 7: Gleichungssystem lösen",
          "command": "linSolve({gl1, gl2, gl3, gl4}, {a,b,c,d})",
          "syntax": "Löst das komplette LGS in einem Schritt",
          "note": "Vorher f(x) allgemein definieren, dann f'(x) als d/dx(f(x),x) nutzen.",
          "lines": [
            {
              "expr": "f(x):=a*x^3+b*x^2+c*x+d",
              "res": "Fertig"
            },
            {
              "expr": "linSolve({f(0)=0,f(2)=4,f'(2)=0,f''(1)=0},{a,b,c,d})",
              "res": "{a=-1,b=3,c=0,d=0}"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "linSolve({gl1, gl2, gl3, gl4}, {a,b,c,d})",
          "syntax": "Löst das komplette LGS in einem Schritt",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x):=a*x^3+b*x^2+c*x+d",
              "res": "Fertig"
            },
            {
              "expr": "linSolve({f(0)=0,f(2)=4,f'(2)=0,f''(1)=0},{a,b,c,d})",
              "res": "{a=-1,b=3,c=0,d=0}"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Polynom 3. Grades aus Punkt, Hochpunkt und Wendestelle (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Der Graph einer ganzrationalen Funktion $f$ dritten Grades verläuft durch $O(0\\mid 0)$, hat bei $H(2\\mid 4)$ einen Hochpunkt und bei $x = 1$ eine Wendestelle. Bestimmen Sie den Funktionsterm.",
          "steps": [
            {
              "label": "Vier Bedingungen übersetzen",
              "tex": "f(x)=ax^3+bx^2+cx+d:\\quad f(0)=0\\Rightarrow d=0,\\quad f(2)=4,\\quad f'(2)=0,\\quad f''(1)=0"
            },
            {
              "label": "LGS lösen",
              "tex": "f''(1)=6a+2b=0 \\Rightarrow b=-3a;\\quad 8a+4b+2c=4,\\; 12a+4b+c=0 \\;\\Rightarrow\\; a=-1,\\; b=3,\\; c=0"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=a*x^3+b*x^2+c*x+d",
                  "res": "Fertig"
                },
                {
                  "expr": "df(x):=d/dx(f(x),x)",
                  "res": "Fertig"
                },
                {
                  "expr": "d2f(x):=d/dx(df(x),x)",
                  "res": "Fertig"
                },
                {
                  "expr": "linSolve({f(0)=0, f(2)=4, df(2)=0, d2f(1)=0}, {a,b,c,d})",
                  "res": "{a=-1, b=3, c=0, d=0}"
                }
              ],
              "hint": "Hilfsfunktionen df(x) und d2f(x) machen die Eingabe von Ableitungsbedingungen im linSolve-Befehl besonders übersichtlich."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=a*x^3+b*x^2+c*x+d",
                  "res": "definiert"
                },
                {
                  "expr": "Löse({f(0)=0, f(2)=4, f'(2)=0, f''(1)=0}, {a,b,c,d})",
                  "res": "{{a=-1, b=3, c=0, d=0}}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "f(x) = -x^3 + 3x^2"
        }
      ],
      "simulationId": "scharen"
    },
    {
      "id": "ana-scharen",
      "parent": "ana-diff",
      "level": 3,
      "category": "analysis",
      "title": "Funktionenscharen",
      "subtitle": "Parameterabhängigkeit & Ortskurven (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Klassischer eA-Schwerpunkt: Gemeinsame Punkte einer Kurvenschar $f_t$, Fallunterscheidungen nach Parameter $t$ sowie Berechnung von Ortskurven.",
      "competencies": [
        "Parameter $t$ wie eine Konstante beim Ableiten behandeln",
        "Ortskurven von Extrem- und Wendepunkten herleiten",
        "Gemeinsame Schnittpunkte aller Scharkurven nachweisen"
      ],
      "definitions": [
        {
          "term": "Ortskurve",
          "text": "Die Kurve $y = g(x)$, auf der alle Extrempunkte $E_t(x(t) \\mid y(t))$ (bzw. Wendepunkte) einer Schar liegen."
        },
        {
          "term": "Gemeinsame Punkte (Büschelpunkte)",
          "text": "Punkte, durch die jede Scharkurve verläuft: Ansatz $f_{t_1}(x) = f_{t_2}(x)$ für $t_1 \\neq t_2$."
        }
      ],
      "formulas": [
        {
          "title": "Elimination des Parameters t (Ortskurve)",
          "tex": "x = x(t) \\;\\xrightarrow{\\text{umstellen}}\\; t = t(x) \\;\\xrightarrow{\\text{einsetzen}}\\; y_{\\text{Ort}}(x) = y\\bigl(t(x)\\bigr)",
          "note": "Gültigen Definitionsbereich von x beachten!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 1: Löse",
          "command": "solve(d/dx(f(x,t),x)=0, x) | t>0",
          "syntax": "Parameter t als 2. Variable in f(x,t) aufnehmen!",
          "note": "Mit \"|\" (z. B. t>0) verhinderst du unübersichtliche Fallunterscheidungen.",
          "lines": [
            {
              "expr": "f(x,t):=x^2-t*x",
              "res": "Fertig"
            },
            {
              "expr": "solve(d/dx(f(x,t),x)=0, x)",
              "res": "x = t/2"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(d/dx(f(x,t),x)=0, x) | t>0",
          "syntax": "Parameter t als 2. Variable in f(x,t) aufnehmen!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x,t):=x^2-t*x",
              "res": "Fertig"
            },
            {
              "expr": "solve(d/dx(f(x,t),x)=0, x)",
              "res": "x = t/2"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Parameterwert t einsetzen & Ableitung bilden",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Gegeben ist $f_t(x) = (x - t)\\cdot e^x$. Bestimmen Sie für $t = 2$ den Schnittpunkt mit der $y$-Achse, die Nullstelle sowie die erste Ableitung $f_2'(x)$.",
          "taskTex": "f_2(x) = (x - 2)\\cdot e^x",
          "steps": [
            {
              "label": "1. Schnittpunkt mit der y-Achse (x = 0)",
              "tex": "f_2(0) = (0 - 2)\\cdot e^0 = -2 \\;\\Longrightarrow\\; S_y(0 \\mid -2)"
            },
            {
              "label": "2. Nullstelle (Satz vom Nullprodukt)",
              "tex": "(x - 2)\\cdot e^x = 0 \\;\\Longleftrightarrow\\; x - 2 = 0 \\;\\Longrightarrow\\; x_0 = 2"
            },
            {
              "label": "3. Erste Ableitung nach Produktregel",
              "tex": "f_2'(x) = 1\\cdot e^x + (x - 2)\\cdot e^x = (x - 1)\\cdot e^x"
            }
          ],
          "answerTex": "S_y(0\\mid -2),\\quad x_0 = 2,\\quad f_2'(x) = (x-1)e^x"
        },
        {
          "title": "Extrempunkte in Abhängigkeit vom Parameter t",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bestimmen Sie die Koordinaten des Tiefpunkts $T_t$ der Schar $f_t(x) = (x - t)\\cdot e^x$ in Abhängigkeit von $t \\in \\mathbb{R}$.",
          "taskTex": "f_t(x) = (x - t)\\cdot e^x \\quad (t \\in \\mathbb{R})",
          "steps": [
            {
              "label": "1. Allgemeine Ableitungen (t bleibt konstant)",
              "tex": "f_t'(x) = (x - t + 1)e^x, \\qquad f_t''(x) = (x - t + 2)e^x"
            },
            {
              "label": "2. Notwendige & hinreichende Bedingung",
              "tex": "f_t'(x) = 0 \\Rightarrow x_E = t - 1, \\quad f_t''(t - 1) = e^{t-1} > 0 \\;\\text{(Tiefpunkt)}"
            },
            {
              "label": "3. Funktionswert bestimmen",
              "tex": "f_t(t - 1) = (t - 1 - t)\\cdot e^{t-1} = -e^{t-1} \\;\\Longrightarrow\\; T_t\\bigl(t - 1 \\mid -e^{t-1}\\bigr)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x,t):=(x-t)*exp(x)",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(d/dx(f(x,t),x)=0, x)",
                  "res": "x = t - 1"
                },
                {
                  "expr": "f(t-1, t)",
                  "res": "-e^(t-1)"
                }
              ],
              "hint": "Für festen Parameter t einfach t als zweites Argument von f(x,t) mitführen."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := (x - t)*e^x",
                  "res": "definiert"
                },
                {
                  "expr": "Löse(Ableitung(f, x)=0, x)",
                  "res": "{x = t - 1}"
                }
              ],
              "hint": "Gleiche Modellierung — syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "T_t\\bigl(t - 1 \\mid -e^{t-1}\\bigr)"
        },
        {
          "title": "Ortskurve der Tiefpunkte einer e-Schar",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Gegeben ist $f_t(x) = (x - t)\\cdot e^x$ mit $t \\in \\mathbb{R}$. Bestimmen Sie die Extrempunkte in Abhängigkeit von $t$ sowie die Gleichung der Ortskurve aller Tiefpunkte.",
          "taskTex": "f_t(x) = (x - t)\\cdot e^x",
          "steps": [
            {
              "label": "1. Ableitungen nach x (t ist konstant)",
              "tex": "\\begin{gathered} f_t'(x) = (x - t + 1)e^x, \\\\[6pt] f_t''(x) = (x - t + 2)e^x \\end{gathered}"
            },
            {
              "label": "2. Extrempunkt E_t berechnen",
              "tex": "\\begin{gathered} f_t'(x)=0 \\Rightarrow x_E = t-1, \\\\[6pt] f_t''(t-1)=e^{t-1} > 0 \\;\\Rightarrow\\; T_t(t-1 \\mid -e^{t-1}) \\end{gathered}"
            },
            {
              "label": "3. Parameter t eliminieren",
              "tex": "x = t-1 \\Rightarrow t = x+1 \\;\\Longrightarrow\\; y_{\\text{Ort}}(x) = -e^{(x+1)-1} = -e^x"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x,t):=(x-t)*exp(x)",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(d/dx(f(x,t),x)=0, x)",
                  "res": "x = t - 1"
                },
                {
                  "expr": "f(t-1, t)",
                  "res": "-e^(t-1)"
                },
                {
                  "expr": "f(t-1, t) | t=x+1",
                  "res": "-e^x"
                }
              ],
              "hint": "Der Einsetzungsoperator \"|\" überführt y(t) sofort in die Ortskurve y(x)."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := (x-t)*e^x",
                  "res": "Schieberegler t erstellen"
                },
                {
                  "expr": "Löse(Ableitung(f, x)=0, x)",
                  "res": "{x = t - 1}"
                },
                {
                  "expr": "Ersetze(f(t-1), t, x+1)",
                  "res": "-e^x"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} T_t\\bigl(t-1 \\mid -e^{t-1}\\bigr), \\\\[6pt] y_{\\text{Ort}}(x) = -e^x \\end{gathered}"
        }
      ],
      "simulationId": "scharen"
    },
    {
      "id": "ana-bestand",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Änderungsrate & Bestand",
      "subtitle": "Orientierte Flächen & Sachkontext",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Interpretation des bestimmten Integrals als Gesamtänderung eines Bestands (z. B. Zuflussrate in Wasservolumen, Geschwindigkeit in zurückgelegte Strecke).",
      "competencies": [
        "Einheit des Integrals aus Achsen-Einheiten bestimmen",
        "Anfangsbestand $B(a)$ zum Integral addieren"
      ],
      "definitions": [
        {
          "term": "Bestandsrekonstruktion",
          "text": "Ist $f(t)$ eine Zufluss-/Änderungsrate, dann gibt $\\int_a^b f(t)\\,dt$ die Bestandsänderung im Zeitraum $[a;b]$ an."
        }
      ],
      "formulas": [
        {
          "title": "Bestand zum Zeitpunkt b",
          "tex": "B(b) = B(a) + \\int_a^b f(t)\\,dt",
          "note": "Vergiss nie einen gegebenen Anfangsbestand B(a)!"
        }
      ],
      "simulationId": "hdi",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "B0 + integral(rate(t), t, a, b)",
          "syntax": "Anfangsbestand direkt vor das Integral setzen",
          "sampleInput": "120 + integral(15*sin(0.2*t), t, 0, 10)",
          "sampleOutput": "226.21",
          "note": "Einheitenkontrolle: Einheit(f) · Einheit(x) = Einheit(Bestand)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "B0 + integral(rate(t), t, a, b)",
          "syntax": "Anfangsbestand direkt vor das Integral setzen",
          "sampleInput": "120 + integral(15*sin(0.2*t), t, 0, 10)",
          "sampleOutput": "226.21",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Bestand aus linearer Änderungsrate & Anfangsbestand berechnen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Zu Beginn ($t = 0$) befinden sich $10\\,\\text{m}^3$ Wasser in einem Becken. Für $0 \\le t \\le 8$ (in Stunden) gilt die Zuflussrate $r(t) = 4 - t$ (in $\\text{m}^3/\\text{h}$). Bestimmen Sie den maximalen Wasserbestand sowie den Bestand nach $8$ Stunden.",
          "steps": [
            {
              "label": "Zeitpunkt des Maximums über r(t) = 0",
              "tex": "r(t)=4-t=0 \\;\\Rightarrow\\; t=4\\text{ (VZW }+\\to -\\text{)},\\quad B(4)=10+\\int_0^4(4-t)\\,dt = 10 + 8 = 18\\,\\text{m}^3"
            },
            {
              "label": "Bestand nach 8 Stunden (Flächenbilanz = 0)",
              "tex": "\\int_0^8 (4-t)\\,dt = \\Big[4t - 0{,}5t^2\\Big]_0^8 = 32 - 32 = 0 \\;\\Rightarrow\\; B(8) = 10\\,\\text{m}^3"
            }
          ],
          "answerTex": "B_{\\max} = B(4) = 18\\,\\text{m}^3,\\quad B(8) = 10\\,\\text{m}^3"
        }
      ]
    },
    {
      "id": "ana-stammfunktion",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Stammfunktionen",
      "subtitle": "Aufleiten & lineare Substitution",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Bestimmung einer Stammfunktion $F$ mit $F'(x)=f(x)$ für Potenzen, Sinus/Kosinus sowie linear verkettete Ausdrücke $f(mx+b)$.",
      "competencies": [
        "Grundintegrale hilfsmittelfrei bilden",
        "Lineare Substitution $\\frac{1}{m}F(mx+b)$ fehlerfrei ausführen"
      ],
      "definitions": [
        {
          "term": "Lineare Substitution",
          "text": "Ist $F$ eine Stammfunktion zu $f$, so besitzt $g(x)=f(mx+b)$ die Stammfunktion $G(x) = \\frac{1}{m} F(mx+b)$."
        }
      ],
      "formulas": [
        {
          "title": "Potenz-, e- und Trig-Stammfunktionen",
          "tex": "\\begin{gathered} \\int x^n\\,dx = \\frac{1}{n+1}x^{n+1}, \\\\[6pt] \\int e^{mx+b}\\,dx = \\frac{1}{m}e^{mx+b} \\end{gathered}",
          "note": "Immer durch Ableiten von F(x) gegenprüfen!"
        },
        {
          "title": "Kehrwert-Stammfunktion",
          "tex": "\\int \\frac{1}{x}\\,dx = \\ln(|x|) + C \\quad (x\\neq 0)",
          "note": "Besonderheit für n = −1."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "integral(f(x), x)",
          "syntax": "Unbestimmtes Integral liefert F(x) ohne +C",
          "sampleInput": "integral(exp(-2*x+1), x)",
          "sampleOutput": "-0.5*e^(-2x+1)",
          "note": "Konstante +C bei Nebenbedingungen (z. B. F(0)=5) ergänzen!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "integral(f(x), x)",
          "syntax": "Unbestimmtes Integral liefert F(x) ohne +C",
          "sampleInput": "integral(exp(-2*x+1), x)",
          "sampleOutput": "-0.5*e^(-2x+1)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Stammfunktionen mit linearer Substitution & Nebenbedingung",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie jeweils eine Stammfunktion $F$ zu $f_1(x) = 3e^{0{,}5x - 1}$ und $f_2(x) = \\cos(2x)$, sowie bei $f_1$ die spezielle Stammfunktion mit $F(2) = 8$.",
          "steps": [
            {
              "label": "Lineare Substitution: Faktor 1/m nicht vergessen",
              "tex": "F_1(x) = \\frac{3}{0{,}5}e^{0{,}5x-1} + C = 6e^{0{,}5x-1} + C,\\qquad F_2(x) = \\frac{1}{2}\\sin(2x)"
            },
            {
              "label": "Konstante C aus F1(2) = 8",
              "tex": "F_1(2) = 6e^{0} + C = 8 \\;\\Rightarrow\\; C = 2 \\;\\Rightarrow\\; F_1(x) = 6e^{0{,}5x-1} + 2"
            }
          ],
          "answerTex": "F_1(x) = 6e^{0{,}5x-1} + 2,\\quad F_2(x) = \\frac{1}{2}\\sin(2x)"
        }
      ],
      "simulationId": "hdi"
    },
    {
      "id": "ana-hdi",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Hauptsatz (HDI)",
      "subtitle": "Verbindung von Ableitung & Integral",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Der Hauptsatz der Differential- und Integralrechnung (HDI) schlägt die Brücke zwischen lokalem Ableiten und globalem Integrieren: Jedes bestimmte Integral lässt sich exakt über Stammfunktionen berechnen.",
      "competencies": [
        "HDI in Teil A hilfsmittelfrei exakt auswerten",
        "Zusammenhang $I_a'(x) = f(x)$ graphisch und rechnerisch erklären"
      ],
      "definitions": [
        {
          "term": "HDI — Teil 1 (Integralfunktion)",
          "text": "Für eine stetige Funktion $f$ ist $I_a(x) = \\int_a^x f(t)\\,dt$ differenzierbar und es gilt $I_a'(x) = f(x)$."
        },
        {
          "term": "HDI — Teil 2 (Auswertungssatz)",
          "text": "Für jede beliebige Stammfunktion $F$ von $f$ gilt $\\int_a^b f(x)\\,dx = \\bigl[F(x)\\bigr]_a^b = F(b) - F(a)$."
        }
      ],
      "formulas": [
        {
          "title": "Hauptsatz der Differential- und Integralrechnung",
          "tex": "\\begin{gathered} \\int_a^b f(x)\\,dx = \\Bigl[F(x)\\Bigr]_a^b = F(b) - F(a) \\\\[6pt] \\text{mit } F'(x)=f(x) \\end{gathered}",
          "note": "Die Integrationskonstante C hebt sich bei F(b) − F(a) auf."
        },
        {
          "title": "Ableitung der Integralfunktion",
          "tex": "\\frac{d}{dx} \\int_a^x f(t)\\,dt = f(x)",
          "note": "Integrieren und Ableiten heben sich gegenseitig auf."
        }
      ],
      "simulationId": "hdi",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "integral(f(x), x, a, b)",
          "syntax": "Exakte symbolische Auswertung über Stammfunktion",
          "note": "Mit CTRL+ENTER erhältst du den Dezimalwert, ENTER liefert den exakten Bruch.",
          "lines": [
            {
              "expr": "f(x):=x^2-1",
              "res": "Fertig"
            },
            {
              "expr": "integral(f(x), x, 0, 3)",
              "res": "6"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "integral(f(x), x, a, b)",
          "syntax": "Exakte symbolische Auswertung über Stammfunktion",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x):=x^2-1",
              "res": "Fertig"
            },
            {
              "expr": "integral(f(x), x, 0, 3)",
              "res": "6"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Bestimmtes Integral direkt berechnen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Berechnen Sie den Wert des bestimmten Integrals $\\int_1^3 (3x^2 - 2x)\\,dx$ ohne Taschenrechner.",
          "taskTex": "\\int_1^3 (3x^2 - 2x)\\,dx",
          "steps": [
            {
              "label": "1. Stammfunktion bestimmen",
              "tex": "F(x) = x^3 - x^2"
            },
            {
              "label": "2. Hauptsatz F(3) − F(1) auswerten",
              "tex": "\\Bigl[x^3 - x^2\\Bigr]_1^3 = (27 - 9) - (1 - 1) = 18"
            }
          ],
          "answerTex": "\\int_1^3 (3x^2 - 2x)\\,dx = 18"
        },
        {
          "title": "HDI hilfsmittelfrei & Parameter im Integral",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Bestimmen Sie $k > 0$ so, dass $\\int_0^k (3x^2 - 6x)\\,dx = 0$ gilt, und berechnen Sie anschließend $\\int_0^2 |3x^2 - 6x|\\,dx$.",
          "taskTex": "\\int_0^k (3x^2 - 6x)\\,dx = 0 \\quad (k > 0)",
          "steps": [
            {
              "label": "1. Stammfunktion bestimmen & HDI ansetzen",
              "tex": "\\Bigl[x^3 - 3x^2\\Bigr]_0^k = k^3 - 3k^2 - 0 = k^2(k-3) = 0 \\;\\Longrightarrow\\; k = 3"
            },
            {
              "label": "2. Vorzeichenwechsel auf [0;2] beachten",
              "tex": "3x^2-6x = 3x(x-2) \\le 0 \\text{ auf } [0;2] \\;\\Longrightarrow\\; \\int_0^2 |3x^2-6x|\\,dx = -\\int_0^2 (3x^2-6x)\\,dx"
            },
            {
              "label": "3. Betrag auswerten",
              "tex": "-\\Bigl[x^3 - 3x^2\\Bigr]_0^2 = -(8 - 12) = 4"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=3*x^2-6*x",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(integral(f(x),x,0,k)=0, k) | k>0",
                  "res": "k = 3"
                },
                {
                  "expr": "integral(abs(f(x)), x, 0, 2)",
                  "res": "4"
                }
              ],
              "hint": "Unbekannte Integralgrenzen löst der TI-Nspire direkt über solve(integral(...)=..., k)."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := 3x^2 - 6x",
                  "res": "f(x) = 3x² - 6x"
                },
                {
                  "expr": "Löse(Integral(f, 0, k)=0, k)",
                  "res": "{k = 0, k = 3}"
                },
                {
                  "expr": "Integral(abs(f), 0, 2)",
                  "res": "4"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "k = 3, \\qquad \\int_0^2 |3x^2-6x|\\,dx = 4"
        },
        {
          "title": "Flächenausgleich an der Integralfunktion begründen",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Gegeben ist $I_0(x) = \\int_0^x (t^2 - 4)\\,dt$. Begründen Sie ohne ausführliches Integrieren die Monotonie von $I_0$ auf $[0; 3]$ und bestimmen Sie die positive Nullstelle von $I_0$.",
          "taskTex": "I_0(x) = \\int_0^x (t^2 - 4)\\,dt \\quad (x > 0)",
          "steps": [
            {
              "label": "1. Zusammenhang I_0'(x) = f(x) nutzen",
              "tex": "I_0'(x) = x^2 - 4 < 0 \\text{ auf } [0;2) \\Rightarrow I_0 \\text{ fällt}, \\quad x>2 \\Rightarrow I_0 \\text{ steigt (TP bei } x=2\\text{)}"
            },
            {
              "label": "2. Nullstelle von I_0(x) bestimmen",
              "tex": "\\frac{1}{3}x^3 - 4x = 0 \\;\\Longleftrightarrow\\; x\\left(\\frac{1}{3}x^2 - 4\\right) = 0 \\;\\Longrightarrow\\; x = \\sqrt{12} \\approx 3{,}46"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "I0(x):=integral(t^2-4, t, 0, x)",
                  "res": "x^3/3 - 4*x"
                },
                {
                  "expr": "solve(I0(x)=0, x) | x>0",
                  "res": "x = 2*sqrt(3)"
                }
              ],
              "hint": "Bei x = 2·√3 heben sich die Flächen unterhalb und oberhalb der x-Achse exakt auf."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "I0(x) := Integral(t^2 - 4, 0, x)",
                  "res": "1/3 x³ - 4x"
                },
                {
                  "expr": "Löse(I0(x)=0, x)",
                  "res": "{x = 3.46}"
                }
              ],
              "hint": "Gleiche Modellierung — syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\text{Tiefpunkt bei } x=2, \\qquad \\text{Nullstelle } x = 2\\sqrt{3} \\approx 3{,}46"
        }
      ]
    },
    {
      "id": "ana-integralfkt",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Integralfunktionen",
      "subtitle": "Eigenschaften von Iₐ(x) (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Im eA-Kurs wird die Integralfunktion $I_a(x) = \\int_a^x f(t)\\,dt$ als eigenständige Funktion mit Nullstellen, Extrema und Wendestellen untersucht.",
      "competencies": [
        "Graph von $I_a(x)$ aus dem Graphen von $f(x)$ skizzieren (Anti-NEW-Regel)",
        "Nullstellen von $I_a$ als Flächenausgleich deuten"
      ],
      "definitions": [
        {
          "term": "Eigenschaften von Iₐ(x)",
          "text": "Immer gilt $I_a(a) = 0$. Jede Nullstelle von $f$ mit VZW ist eine Extremstelle von $I_a$; jedes Extremum von $f$ eine Wendestelle von $I_a$."
        }
      ],
      "formulas": [
        {
          "title": "Integralfunktion & Vorzeichenwechsel",
          "tex": "I_a(x) = \\int_a^x f(t)\\,dt \\;\\Longrightarrow\\; I_a(a)=0,\\;\\; I_a'(x)=f(x),\\;\\; I_a''(x)=f'(x)",
          "note": "Für x < a dreht sich das Vorzeichen der orientierten Fläche um!"
        }
      ],
      "simulationId": "hdi",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "Ia(x):=integral(f(t), t, a, x)",
          "syntax": "Integrationsvariable t statt x verwenden!",
          "note": "Tipp: Bei Integralfunktionen eine andere Laufvariable (t) im Integranden wählen!",
          "lines": [
            {
              "expr": "f(x):=x^2-1",
              "res": "Fertig"
            },
            {
              "expr": "Ia(x):=integral(f(t), t, -1, x)",
              "res": "Fertig"
            },
            {
              "expr": "Ia(2)",
              "res": "0"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "Ia(x):=integral(f(t), t, a, x)",
          "syntax": "Integrationsvariable t statt x verwenden!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(x):=x^2-1",
              "res": "Fertig"
            },
            {
              "expr": "Ia(x):=integral(f(t), t, -1, x)",
              "res": "Fertig"
            },
            {
              "expr": "Ia(2)",
              "res": "0"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Nullstellen und Extremstellen einer Integralfunktion",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Gegeben ist die Integralfunktion $I_{-1}(x) = \\int_{-1}^x (t^2 - 1)\\,dt$. Bestimmen Sie den Funktionsterm von $I_{-1}(x)$ sowie sämtliche Null- und Extremstellen von $I_{-1}$.",
          "steps": [
            {
              "label": "Term explizit integrieren",
              "tex": "I_{-1}(x) = \\Big[\\frac{1}{3}t^3 - t\\Big]_{-1}^x = \\frac{1}{3}x^3 - x - \\left(-\\frac{1}{3} + 1\\right) = \\frac{1}{3}x^3 - x - \\frac{2}{3}"
            },
            {
              "label": "Null- & Extremstellen bestimmen",
              "tex": "I_{-1}'(x) = x^2 - 1 = 0 \\Rightarrow x_H = -1,\\; x_T = 1;\\qquad I_{-1}(x)=0 \\Rightarrow x_1=-1\\;\\text{(doppelt)},\\; x_2=2"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Ia(x):=integral(t^2-1, t, -1, x)",
                  "res": "Fertig"
                },
                {
                  "expr": "expand(Ia(x))",
                  "res": "x^3/3 - x - 2/3"
                },
                {
                  "expr": "solve(Ia(x)=0, x)",
                  "res": "x = -1 or x = 2"
                }
              ],
              "hint": "Bei x = -1 liegt sowohl eine Nullstelle (Untergrenze!) als auch ein Hochpunkt (da f(-1)=0 mit VZW + nach -)."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Ia(x):=Integral(t^2-1, -1, x)",
                  "res": "definiert"
                },
                {
                  "expr": "Löse(Ia(x)=0, x)",
                  "res": "{x = -1, x = 2}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "I_{-1}(x) = \\frac{1}{3}x^3-x-\\frac{2}{3};\\;\\; x_0 \\in \\{-1, 2\\};\\;\\; \\text{HP bei }-1,\\; \\text{TP bei }1"
        }
      ]
    },
    {
      "id": "ana-flaechen",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Flächen & Mittelwert",
      "subtitle": "Zwischen zwei Graphen & Mittelwertsatz",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Berechnung von Flächeninhalten zwischen Graph und $x$-Achse oder zwischen zwei sich schneidenden Graphen $f$ und $g$ sowie des mittleren Funktionswerts.",
      "competencies": [
        "Schnittstellen von $f$ und $g$ bestimmen und teilintervallweise integrieren",
        "Durchschnittswert einer stetigen Größe berechnen"
      ],
      "definitions": [
        {
          "term": "Fläche zwischen zwei Kurven",
          "text": "Auf jedem Teilintervall zwischen benachbarten Schnittstellen wird das Integral der Differenz $|f(x)-g(x)|$ gebildet."
        }
      ],
      "formulas": [
        {
          "title": "Fläche zwischen f und g",
          "tex": "A = \\int_a^b |f(x) - g(x)|\\,dx = \\sum_i \\left|\\int_{x_i}^{x_{i+1}} \\bigl(f(x)-g(x)\\bigr)\\,dx\\right|",
          "note": "Schnittstellen x_i zuvor über f(x)=g(x) berechnen."
        },
        {
          "title": "Mittelwert einer Funktion auf [a;b]",
          "tex": "\\bar{f} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx",
          "note": "Fläche des Rechtecks mit Höhe f̄ entspricht der Integralfläche."
        }
      ],
      "simulationId": "hdi",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "integral(abs(f(x)-g(x)), x, a, b)",
          "syntax": "Schnittpunkte mit solve(f(x)=g(x),x) bestimmen",
          "note": "Für den Mittelwert einfach Ergebnis durch (b-a) teilen.",
          "lines": [
            {
              "expr": "solve(x^2=x+2, x)",
              "res": "x=-1 or x=2"
            },
            {
              "expr": "integral(abs(x^2-(x+2)), x, -1, 2)",
              "res": "4.5"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "integral(abs(f(x)-g(x)), x, a, b)",
          "syntax": "Schnittpunkte mit solve(f(x)=g(x),x) bestimmen",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "solve(x^2=x+2, x)",
              "res": "x=-1 or x=2"
            },
            {
              "expr": "integral(abs(x^2-(x+2)), x, -1, 2)",
              "res": "4.5"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Fläche zwischen Parabel und Gerade",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Berechnen Sie den Inhalt der Fläche, die von $f(x) = -x^2 + 4x$ und $g(x) = x$ vollständig eingeschlossen wird.",
          "taskTex": "f(x)=-x^2+4x, \\qquad g(x)=x",
          "steps": [
            {
              "label": "1. Schnittstellen bestimmen",
              "tex": "-x^2+4x = x \\;\\Longleftrightarrow\\; -x^2+3x = 0 \\;\\Longrightarrow\\; x_1=0,\\; x_2=3"
            },
            {
              "label": "2. Differenzfunktion integrieren",
              "tex": "A = \\int_0^3 \\bigl((-x^2+4x)-x\\bigr)\\,dx = \\int_0^3 (-x^2+3x)\\,dx"
            },
            {
              "label": "3. Stammfunktion auswerten",
              "tex": "A = \\left[-\\frac{1}{3}x^3 + \\frac{3}{2}x^2\\right]_0^3 = -9 + \\frac{27}{2} = 4{,}5"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=-x^2+4*x",
                  "res": "Fertig"
                },
                {
                  "expr": "g(x):=x",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(f(x)=g(x), x)",
                  "res": "x=0 or x=3"
                },
                {
                  "expr": "integral(abs(f(x)-g(x)), x, 0, 3)",
                  "res": "4.5"
                }
              ],
              "hint": "Mit abs(...) vermeidet man Vorzeichenfehler bei vertauschtem f und g."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=-x^2+4x",
                  "res": "definiert"
                },
                {
                  "expr": "g(x):=x",
                  "res": "definiert"
                },
                {
                  "expr": "Schneide(f, g)",
                  "res": "(0,0), (3,3)"
                },
                {
                  "expr": "IntegralZwischen(f, g, 0, 3)",
                  "res": "4.5"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "A = 4{,}5\\text{ FE}"
        },
        {
          "title": "Fläche zwischen Graph und x-Achse bei Vorzeichenwechsel",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Berechnen Sie den gesamten geometrischen Flächeninhalt, den $f(x) = x^2 - 4$ im Intervall $[0;\\, 3]$ mit der $x$-Achse einschließt.",
          "steps": [
            {
              "label": "Nullstelle im Intervall [0; 3] finden",
              "tex": "x^2 - 4 = 0 \\;\\Rightarrow\\; x = 2 \\in [0;\\,3]"
            },
            {
              "label": "Teilintegrale betragsmäßig addieren",
              "tex": "A = \\left|\\int_0^2(x^2-4)\\,dx\\right| + \\int_2^3(x^2-4)\\,dx = \\left|-\\frac{16}{3}\\right| + \\left(-3 - \\left(-\\frac{16}{3}\\right)\\right) = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}"
            }
          ],
          "answerTex": "A = \\frac{23}{3}\\text{ FE}"
        }
      ]
    },
    {
      "id": "ana-volumen",
      "parent": "ana-int",
      "level": 3,
      "category": "analysis",
      "title": "Rotationskörper & Volumen",
      "subtitle": "Rotation um die x-Achse (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Berechnung des Volumens von Körpern (Vasen, Gläser, Kugeln), die durch Rotation eines Graphen um die $x$-Achse entstehen.",
      "competencies": [
        "Rotationsformel sicher anwenden (Quadrat & $\\pi$ nicht vergessen)",
        "Hohlkörper als Differenz zweier Rotationsvolumina modellieren"
      ],
      "definitions": [
        {
          "term": "Scheiben-Idee",
          "text": "Der Körper wird in unendlich dünne Kreiszylinder mit Radius $r = f(x)$ und Höhe $dx$ zerlegt."
        }
      ],
      "formulas": [
        {
          "title": "Rotationsvolumen um die x-Achse",
          "tex": "V = \\pi \\cdot \\int_a^b \\bigl(f(x)\\bigr)^2 \\, dx",
          "note": "Bei Hohlkörpern zwischen f und g: π·∫((f(x))² − (g(x))²) dx."
        }
      ],
      "simulationId": "rotation",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "pi * integral((f(x))^2, x, a, b)",
          "syntax": "Klammerung von (f(x))^2 unbedingt beachten!",
          "sampleInput": "pi*integral((sqrt(x))^2, x, 0, 4)",
          "sampleOutput": "8*pi",
          "note": "Für Hohlkörper oder Wandstärke äußeres minus inneres Volumen rechnen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "pi * integral((f(x))^2, x, a, b)",
          "syntax": "Klammerung von (f(x))^2 unbedingt beachten!",
          "sampleInput": "pi*integral((sqrt(x))^2, x, 0, 4)",
          "sampleOutput": "8*pi",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Volumen eines Paraboloid-Pokals um die x-Achse",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Der Graph von $f(x) = \\sqrt{x}$ rotiert im Intervall $[0; 4]$ um die $x$-Achse. Berechnen Sie das exakte Volumen des Rotationskörpers.",
          "taskTex": "f(x) = \\sqrt{x}, \\qquad I = [0;\\, 4]",
          "steps": [
            {
              "label": "1. Rotationsformel ansetzen",
              "tex": "V = \\pi \\int_0^4 \\bigl(\\sqrt{x}\\bigr)^2\\,dx = \\pi \\int_0^4 x\\,dx"
            },
            {
              "label": "2. Stammfunktion auswerten",
              "tex": "V = \\pi \\cdot \\left[\\frac{1}{2}x^2\\right]_0^4 = \\pi \\cdot 8 = 8\\pi \\approx 25{,}13\\text{ VE}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x):=sqrt(x)",
                  "res": "Fertig"
                },
                {
                  "expr": "pi * integral((f(x))^2, x, 0, 4)",
                  "res": "8*π"
                }
              ],
              "hint": "Mit CTRL+ENTER erhältst du den Dezimalwert 25.1327 VE."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(x) := sqrt(x)",
                  "res": "f(x) = √x"
                },
                {
                  "expr": "pi * Integral(f(x)^2, 0, 4)",
                  "res": "8π"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "V = 8\\pi \\approx 25{,}13\\text{ VE}"
        },
        {
          "title": "Rotationskegel durch Integration verifizieren",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Eine Gerade $f(x) = \\frac{1}{2}x$ rotiert für $0 \\le x \\le 6$ um die $x$-Achse. Zeigen Sie mithilfe des Rotationsintegrals, dass das Volumen exakt dem Kegelvolumen $V = \\frac{1}{3}\\pi r^2 h$ mit $r = f(6) = 3$ und $h = 6$ entspricht.",
          "steps": [
            {
              "label": "Rotationsintegral auswerten",
              "tex": "V = \\pi\\int_0^6 \\left(\\frac{1}{2}x\\right)^2 dx = \\pi\\Big[\\frac{1}{12}x^3\\Big]_0^6 = \\pi\\cdot \\frac{216}{12} = 18\\pi"
            },
            {
              "label": "Vergleich mit Kegelformel",
              "tex": "\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 6 = 18\\pi \\quad (\\text{stimmt exakt überein!})"
            }
          ],
          "answerTex": "V = 18\\pi \\approx 56{,}55\\text{ VE}"
        }
      ]
    },
    {
      "id": "ana-wachstum-exp",
      "parent": "ana-wachstum",
      "level": 3,
      "category": "analysis",
      "title": "Exponentielles Wachstum",
      "subtitle": "Konstante relative Änderungsrate",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Wachstums- oder Zerfallsprozess, bei dem die Änderungsrate proportional zum aktuellen Bestand ist ($f'(t) = k\\cdot f(t)$).",
      "competencies": [
        "Verdopplungs- und Halbwertszeiten berechnen",
        "Basiswechsel $a^t = e^{\\ln(a)\\cdot t}$ anwenden"
      ],
      "definitions": [
        {
          "term": "Charakteristik",
          "text": "In gleichen Zeitspannen verändert sich der Bestand stets um denselben prozentualen Faktor."
        }
      ],
      "formulas": [
        {
          "title": "Funktionsgleichung & DGL",
          "tex": "\\begin{gathered} f(t) = f(0)\\cdot e^{k\\cdot t}, \\\\[6pt] f'(t) = k\\cdot f(t) \\end{gathered}",
          "note": "k > 0: Wachstum; k < 0: Zerfall. Halbwertszeit: T = ln(0,5)/k."
        }
      ],
      "simulationId": "growth",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 3: Algebra → 1: Löse",
          "command": "solve(f(0)*exp(k*t) = ziel, t)",
          "syntax": "Wachstumsfaktor k und Zeitpunkte exakt bestimmen",
          "sampleInput": "solve(100*exp(k*5)=250, k)",
          "sampleOutput": "k = 0.183258",
          "note": "Verdopplungszeit unabhängig von f(0): T = ln(2)/k."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "solve(f(0)*exp(k*t) = ziel, t)",
          "syntax": "Wachstumsfaktor k und Zeitpunkte exakt bestimmen",
          "sampleInput": "solve(100*exp(k*5)=250, k)",
          "sampleOutput": "k = 0.183258",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Halbwertszeit & Funktionsgleichung aufstellen (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Zu Beginn ($t = 0$) sind $120\\,\\text{mg}$ eines Medikaments im Körper; alle $4$ Stunden halbiert sich die Menge. Stellen Sie die Exponentialfunktion $f(t) = c\\cdot e^{k t}$ auf und berechnen Sie, wann noch $15\\,\\text{mg}$ vorhanden sind.",
          "steps": [
            {
              "label": "Wachstums-/Zerfallskonstante k aus f(4) = 60",
              "tex": "120 e^{4k} = 60 \\Leftrightarrow e^{4k} = 0{,}5 \\Rightarrow k = \\frac{\\ln(0{,}5)}{4} \\approx -0{,}1733"
            },
            {
              "label": "Zeitpunkt für 15 mg (3 Halbwertszeiten)",
              "tex": "120\\cdot 0{,}5^{t/4} = 15 \\Leftrightarrow 0{,}5^{t/4} = \\frac{1}{8} = 0{,}5^3 \\;\\Rightarrow\\; t = 12\\,\\text{h}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "solve(120*exp(4*k)=60, k)",
                  "res": "k = -0.173287"
                },
                {
                  "expr": "f(t):=120*exp(-0.173287*t)",
                  "res": "Fertig"
                },
                {
                  "expr": "solve(f(t)=15, t)",
                  "res": "t = 12"
                }
              ],
              "hint": "Bei Halbwertszeit 4 h sinkt 120 mg → 60 mg (4 h) → 30 mg (8 h) → 15 mg (12 h)."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Löse(120*e^(4*k)=60, k)",
                  "res": "{k = -0.1733}"
                },
                {
                  "expr": "Löse(120*e^(-0.1733*t)=15, t)",
                  "res": "{t = 12}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "f(t)\\approx 120e^{-0{,}1733t},\\quad t = 12\\,\\text{h}"
        }
      ]
    },
    {
      "id": "ana-wachstum-beschr",
      "parent": "ana-wachstum",
      "level": 3,
      "category": "analysis",
      "title": "Beschränktes Wachstum",
      "subtitle": "Annäherung an Sättigungsgrenze S",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Änderungsrate ist proportional zum verbleibenden Sättigungsmanko $S - f(t)$ (z. B. Abkühlung nach Newton, Lernkurven).",
      "competencies": [
        "Sättigungsgrenze $S$ und Konstante $k$ im Sachkontext bestimmen",
        "Grenzwert $\\lim_{t\\to\\infty} f(t)=S$ nachweisen"
      ],
      "definitions": [
        {
          "term": "Abkühlung & Sättigung",
          "text": "Am Anfang ändert sich der Bestand am schnellsten; je näher $f(t)$ an $S$ liegt, desto kleiner wird $f'(t)$."
        }
      ],
      "formulas": [
        {
          "title": "Beschränktes Wachstum & DGL",
          "tex": "\\begin{gathered} f(t) = S - (S - f(0))\\cdot e^{-k\\cdot t}, \\\\[6pt] f'(t) = k\\cdot\\bigl(S - f(t)\\bigr) \\end{gathered}",
          "note": "Typisch: Abkühlen eines Getränks auf Raumtemperatur S."
        }
      ],
      "simulationId": "growth",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Define + solve",
          "command": "f(t):=S-(S-f0)*exp(-k*t)",
          "syntax": "Konstante k aus einem Messpunkt bestimmen",
          "sampleInput": "solve(80-(80-20)*exp(-k*10)=50, k)",
          "sampleOutput": "k = 0.069315",
          "note": "Für k > 0 konvergiert f(t) gegen S."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "f(t):=S-(S-f0)*exp(-k*t)",
          "syntax": "Konstante k aus einem Messpunkt bestimmen",
          "sampleInput": "solve(80-(80-20)*exp(-k*10)=50, k)",
          "sampleOutput": "k = 0.069315",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Erwärmung bis zur Sättigungsgrenze modellieren",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Eine zunächst $5\\,\\text{°C}$ kalte Flüssigkeit wird in ein $25\\,\\text{°C}$ warmes Labor gestellt. Ihre Temperatur folgt $T(t) = 25 - a\\cdot e^{-0{,}2t}$ ($t$ in Minuten). Bestimmen Sie $a$ und weisen Sie nach, dass $T'(t) = 0{,}2\\cdot(25 - T(t))$ gilt.",
          "steps": [
            {
              "label": "Parameter a aus Anfangstemperatur T(0) = 5",
              "tex": "5 = 25 - a\\cdot e^0 \\;\\Rightarrow\\; a = 20 \\;\\Rightarrow\\; T(t) = 25 - 20e^{-0{,}2t}"
            },
            {
              "label": "Differentialgleichung prüfen",
              "tex": "T'(t) = -20\\cdot(-0{,}2)e^{-0{,}2t} = 0{,}2\\cdot 20e^{-0{,}2t} = 0{,}2\\cdot(25 - T(t))"
            }
          ],
          "answerTex": "a = 20,\\quad T'(t) = 0{,}2\\cdot(25-T(t))"
        }
      ]
    },
    {
      "id": "ana-wachstum-log",
      "parent": "ana-wachstum",
      "level": 3,
      "category": "analysis",
      "title": "Logistisches Wachstum",
      "subtitle": "S-Kurve, Wendepunkt S/2 (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Verbindet zu Beginn nahezu exponentielles Wachstum mit späterer Sättigung an der Kapazitätsgrenze $S$ — charakteristische S-Kurve im eA.",
      "competencies": [
        "Wendepunkt bei $f(t_W) = \\frac{S}{2}$ als maximale Wachstumsgeschwindigkeit nachweisen",
        "Parameter aus Daten und DGL bestimmen"
      ],
      "definitions": [
        {
          "term": "Logistisches Gesetz",
          "text": "Die Wachstumsrate ist gleichzeitig proportional zum vorhandenen Bestand $f(t)$ UND zum noch freien Spielraum $(S - f(t))$."
        }
      ],
      "formulas": [
        {
          "title": "Logistische Funktion & DGL",
          "tex": "\\begin{gathered} f(t) = \\frac{S}{1 + \\left(\\frac{S}{f(0)}-1\\right)\\cdot e^{-k\\cdot S\\cdot t}}, \\\\[6pt] f'(t) = k\\cdot f(t)\\cdot\\bigl(S - f(t)\\bigr) \\end{gathered}",
          "note": "Achtung: In der Literatur wird teilweise a = k·S als Wachstumskonstante im Exponenten geschrieben!"
        },
        {
          "title": "Wendestelle (maximale Zuwachsrate)",
          "tex": "\\begin{gathered} f(t_W) = \\frac{S}{2}, \\\\[6pt] f'_{\\max} = \\frac{k\\cdot S^2}{4} \\end{gathered}",
          "note": "Symmetrischer Wendepunkt exakt auf halber Schrankenhöhe."
        }
      ],
      "simulationId": "growth",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "deSolve oder f(t):=...",
          "command": "f(t):=S/(1+c*exp(-a*t))",
          "syntax": "Maximale Wachstumsrate mit fMax finden",
          "note": "Bei f(t)=S/2 liegt immer das Maximum der Ableitung f'(t)!",
          "lines": [
            {
              "expr": "f(t):=100/(1+9*exp(-0.4*t))",
              "res": "Fertig"
            },
            {
              "expr": "solve(f(t)=50, t)",
              "res": "t = 5.493"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "f(t):=S/(1+c*exp(-a*t))",
          "syntax": "Maximale Wachstumsrate mit fMax finden",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "f(t):=100/(1+9*exp(-0.4*t))",
              "res": "Fertig"
            },
            {
              "expr": "solve(f(t)=50, t)",
              "res": "t = 5.493"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Wendepunkt & DGL beim logistischen Wachstum",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Eine Population wächst logistisch nach $f(t) = \\frac{500}{1 + 9\\cdot e^{-0{,}25t}}$ ($t$ in Wochen). Zeigen Sie, dass $f$ die DGL $f'(t) = 0{,}0005\\cdot f(t)\\cdot(500 - f(t))$ erfüllt, und bestimmen Sie den Zeitpunkt des stärksten Wachstums.",
          "taskTex": "f(t) = \\frac{500}{1 + 9e^{-0{,}25t}}",
          "steps": [
            {
              "label": "1. Nachweis der DGL durch Einsetzen",
              "tex": "f'(t) = \\frac{500\\cdot 9\\cdot 0{,}25 e^{-0{,}25t}}{(1+9e^{-0{,}25t})^2} = 0{,}0005\\cdot \\frac{500}{1+9e^{-0{,}25t}}\\cdot\\left(500 - \\frac{500}{1+9e^{-0{,}25t}}\\right)"
            },
            {
              "label": "2. Maximalstelle von f' liegt bei halber Kapazität S/2 = 250",
              "tex": "\\frac{500}{1+9e^{-0{,}25t_W}} = 250 \\;\\Longleftrightarrow\\; 1 + 9e^{-0{,}25t_W} = 2 \\;\\Longleftrightarrow\\; 9e^{-0{,}25t_W} = 1"
            },
            {
              "label": "3. Nach t_W auflösen",
              "tex": "t_W = \\frac{\\ln(1/9)}{-0{,}25} = 4\\cdot\\ln(9) \\approx 8{,}79\\text{ Wochen}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(t):=500/(1+9*exp(-0.25*t))",
                  "res": "Fertig"
                },
                {
                  "expr": "simplify(d/dx(f(t),t) - 0.0005*f(t)*(500-f(t)))",
                  "res": "0"
                },
                {
                  "expr": "solve(f(t)=250, t)",
                  "res": "t = 8.7889"
                }
              ],
              "hint": "Differenz linke minus rechte Seite = 0 beweist die DGL im CAS elegant!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "f(t) := 500/(1+9*e^(-0.25*t))",
                  "res": "definiert"
                },
                {
                  "expr": "Vereinfache(Ableitung(f,t) - 0.0005*f(t)*(500-f(t)))",
                  "res": "0"
                },
                {
                  "expr": "Löse(f(t)=250, t)",
                  "res": "t ≈ 8.79"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} t_W \\approx 8{,}79\\text{ Wochen}, \\\\[6pt] f'_{\\max} = 31{,}25\\text{ Indiv./Woche} \\end{gathered}"
        }
      ]
    },
    {
      "id": "ana-dgl",
      "parent": "ana-wachstum",
      "level": 3,
      "category": "analysis",
      "title": "Differentialgleichungen",
      "subtitle": "Richtungsfelder & Verifikation (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Einsetzprobe zur Überprüfung vorgegebener Lösungskurven sowie qualitatives Skizzieren von Lösungskurven in Richtungsfeldern.",
      "competencies": [
        "Durch Ableiten und Einsetzen prüfen, ob $f$ Lösung einer DGL ist",
        "Richtungsfelder interpretieren und Gleichgewichtslösungen ablesen"
      ],
      "definitions": [
        {
          "term": "Richtungsfeld",
          "text": "Jedem Punkt $(t \\mid y)$ der Ebene wird die durch die DGL festgelegte Steigung $y' = F(t, y)$ als kleines Linienelement zugeordnet."
        }
      ],
      "formulas": [
        {
          "title": "Verifikationsprinzip",
          "tex": "\\begin{gathered} \\text{Linke Seite: } f'(t) \\\\[6pt] \\stackrel{!}{=} \\quad \\text{Rechte Seite: } F\\bigl(t, f(t)\\bigr) \\end{gathered}",
          "note": "Im Abitur meist durch Einsetzen zu zeigen, seltener direkt zu lösen."
        }
      ],
      "simulationId": "growth",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → D: Differentialgleichung",
          "command": "deSolve(y'=..., t, y)",
          "syntax": "Anfangswertbedingung mit \"and y(0)=...\" anhängen",
          "sampleInput": "deSolve(y'=0.5*(20-y) and y(0)=2, t, y)",
          "sampleOutput": "y = 20 - 18*e^(-0.5t)",
          "note": "Lösungsprobe alternativ mit simplify(d/dx(f(t),t) - rechteSeite)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "deSolve(y'=..., t, y)",
          "syntax": "Anfangswertbedingung mit \"and y(0)=...\" anhängen",
          "sampleInput": "deSolve(y'=0.5*(20-y) and y(0)=2, t, y)",
          "sampleOutput": "y = 20 - 18*e^(-0.5t)",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "DGL-Probe & Anfangsbedingung bei Exponentialfunktion",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Zeigen Sie, dass $y(x) = c\\cdot e^{3x} + 2$ für jede Konstante $c\\in\\mathbb{R}$ eine Lösung der Differentialgleichung $y'(x) = 3y(x) - 6$ ist, und bestimmen Sie $c$ so, dass $y(0) = 5$ gilt.",
          "steps": [
            {
              "label": "Ableiten und in rechte Seite einsetzen",
              "tex": "\\text{LS: } y'(x) = 3c\\,e^{3x};\\qquad \\text{RS: } 3(c\\,e^{3x} + 2) - 6 = 3c\\,e^{3x} + 6 - 6 = 3c\\,e^{3x}\\;\\checkmark"
            },
            {
              "label": "Anfangswertbedingung y(0) = 5",
              "tex": "y(0) = c\\cdot 1 + 2 = 5 \\;\\Rightarrow\\; c = 3 \\;\\Rightarrow\\; y(x) = 3e^{3x} + 2"
            }
          ],
          "answerTex": "c = 3 \\;\\Rightarrow\\; y(x) = 3e^{3x} + 2"
        }
      ]
    }
  );
})();
