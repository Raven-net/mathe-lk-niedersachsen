(function () {
  'use strict';
  const MG = window.MatheGraph;
  MG.data.nodes.push(
    {
      "id": "stochastik",
      "parent": "root",
      "level": 1,
      "category": "stochastik",
      "title": "Stochastik",
      "subtitle": "Wahrscheinlichkeit, Verteilungen, Testen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Die Stochastik modelliert Zufallsexperimente, beurteilt empirische Daten und zieht statistische Schlüsse auf unbekannte Grundgesamtheiten. Im eA-Abitur sind sichere Wechsel zwischen Baumdiagramm und Vierfeldertafel, Binomial- und Normalverteilung sowie Hypothesentests und Konfidenzintervalle unverzichtbar.",
      "competencies": [
        "Mehrstufige Zufallsexperimente mit Baumdiagramm, Vierfeldertafel und Bayes auswerten",
        "Binomialverteilungen (inkl. 3M-Aufgaben) und Normalverteilungen sicher anwenden",
        "Ein- und zweiseitige Signifikanztests inklusive Fehler 1. und 2. Art durchführen",
        "Konfidenzintervalle berechnen und Verträglichkeitshypothesen beurteilen"
      ],
      "definitions": [
        {
          "term": "Beschreibende vs. Beurteilende Statistik",
          "text": "In der Wahrscheinlichkeitsrechnung ist die Trefferwahrscheinlichkeit $p$ bekannt und man berechnet Wahrscheinlichkeiten von Stichprobenergebnissen. In der beurteilenden Statistik schließt man umgekehrt aus einer beobachteten Stichprobe auf das unbekannte $p$."
        },
        {
          "term": "Diskret vs. Stetig als Grundunterscheidung",
          "text": "Zählbare Ergebnisse (Trefferanzahlen $0, 1, \\dots, n$) folgen diskreten Verteilungen wie der Binomialverteilung. Messwerte (Füllmenge, Länge, Zeit) werden durch stetige Verteilungen wie die Normalverteilung beschrieben."
        },
        {
          "term": "Abitur-Fokus Teil A vs. Teil B",
          "text": "Ohne Rechner prüft das Abitur Vierfeldertafeln, Pfadregeln, Erwartungswert-Formeln, Normierung einfacher Dichtefunktionen sowie die qualitativen Folgen von Fehlern 1. und 2. Art. Im Teil B werden binomCdf, normCdf und exakte Konfidenzgrenzen gefordert."
        }
      ],
      "formulas": [
        {
          "title": "Bernoulli, Erwartungswert & Normalverteilung",
          "tex": "\\begin{gathered} P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\qquad \\mu = n p, \\quad \\sigma = \\sqrt{n p(1-p)} \\\\[6pt] P(a\\le X\\le b) = \\int_a^b \\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}\\,dx \\end{gathered}",
          "note": "Für σ > 3 lässt sich die Binomialverteilung gut durch eine Normalverteilung (mit Stetigkeitskorrektur) annähern."
        }
      ]
    },
    {
      "id": "sto-grundlagen",
      "parent": "stochastik",
      "level": 2,
      "category": "stochastik",
      "title": "Wahrscheinlichkeit & Kombinatorik",
      "subtitle": "Pfadregeln, Bayes, Unabhängigkeit",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Das Fundament der Stochastik verbindet systematische Zählstrategien (Kombinatorik) mit mehrstufigen Zufallsexperimenten. Sicher beherrscht werden müssen Pfadregeln, das Umrechnen zwischen Baumdiagrammen und Vierfeldertafeln, der Satz von Bayes (umgekehrte Bedingung) sowie die Prüfung auf stochastische Unabhängigkeit.",
      "competencies": [
        "Baumdiagramme und Vierfeldertafeln vollständig ineinander überführen",
        "Bedingte Wahrscheinlichkeiten mit Bayes sicher berechnen und im Sachkontext unterscheiden",
        "Stochastische Unabhängigkeit rechnerisch prüfen",
        "Geeignete Zählmodelle (mit/ohne Zurücklegen, mit/ohne Reihenfolge) auswählen"
      ],
      "definitions": [
        {
          "term": "Baumdiagramm vs. Vierfeldertafel",
          "text": "In der Vierfeldertafel stehen unmittelbar die Schnittwahrscheinlichkeiten $P(A\\cap B)$ und die Randwahrscheinlichkeiten $P(A), P(B)$. Im Baumdiagramm stehen auf der 2. Stufe dagegen die bedingten Wahrscheinlichkeiten $P_A(B)$."
        },
        {
          "term": "Satz von Bayes als Pfad-Umkehrung",
          "text": "Ist $P_A(B)$ bekannt und man sucht die umgekehrte bedingte Wahrscheinlichkeit $P_B(A)$, berechnet man das Verhältnis aus günstigem Zweig und totaler Wahrscheinlichkeit: $P_B(A) = \\frac{P(A\\cap B)}{P(B)}$."
        },
        {
          "term": "Stochastische Unabhängigkeit",
          "text": "Zwei Ereignisse $A$ und $B$ heißen unabhängig, wenn $P(A\\cap B) = P(A)\\cdot P(B)$ (bzw. $P_B(A) = P(A)$) gilt – das Eintreten von $B$ ändert also die Wahrscheinlichkeit von $A$ nicht."
        }
      ],
      "formulas": [
        {
          "title": "Bedingte Wahrscheinlichkeit, Bayes & Kombinatorik",
          "tex": "\\begin{gathered} P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{P(A)\\cdot P_A(B)}{P(A)\\cdot P_A(B) + P(\\overline{A})\\cdot P_{\\overline{A}}(B)} \\\\[6pt] \\binom{n}{k} = \\frac{n!}{k!\\cdot(n-k)!} \\quad (\\text{ohne Zurücklegen, ohne Reihenfolge}) \\end{gathered}",
          "note": "Die Binomialkoeffizienten (n über k) zählen, auf wie viele Arten k aus n Elementen ohne Beachtung der Reihenfolge gezogen werden."
        }
      ]
    },
    {
      "id": "sto-binomial",
      "parent": "stochastik",
      "level": 2,
      "category": "stochastik",
      "title": "Zufallsgrößen & Binomialverteilung",
      "subtitle": "Erwartungswert, Bernoulli & 3M",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Sobald ein Zufallsexperiment aus $n$ unabhängigen Stufen mit jeweils derselben Trefferwahrscheinlichkeit $p$ besteht, liegt eine Bernoulli-Kette vor. Neben dem Berechnen von Einzel- und Intervallwahrscheinlichkeiten stehen Verteilungen allgemeiner Zufallsgrößen ($E(X), V(X)$) und 3M-Aufgaben („Mindestens wie viele …?“) im Fokus.",
      "competencies": [
        "Erwartungswert und Varianz beliebiger diskreter Zufallsgrößen (z. B. faires Spiel) berechnen",
        "Voraussetzungen einer Bernoulli-Kette im Kontext begründen oder kritisch hinterfragen",
        "Kumulierte Intervallwahrscheinlichkeiten mit binomPdf/binomCdf fehlerfrei berechnen",
        "3M-Aufgaben analytisch per Logarithmus oder mit CAS lösen"
      ],
      "definitions": [
        {
          "term": "Modellkriterien für die Binomialverteilung",
          "text": "Zwei Voraussetzungen müssen am Kontext begründet werden: 1) Es gibt genau zwei Ausgänge (Treffer/Niete), 2) die Trefferwahrscheinlichkeit $p$ bleibt auf jeder Stufe konstant (Unabhängigkeit bzw. Ziehen mit Zurücklegen / große Grundgesamtheit)."
        },
        {
          "term": "Typische Operator-Übersetzung bei Intervallen",
          "text": "„Höchstens $k$“ $\\Rightarrow X\\le k$; „weniger als $k$“ $\\Rightarrow X\\le k-1$; „mindestens $k$“ $\\Rightarrow X\\ge k = 1 - P(X\\le k-1)$; „mehr als $k$“ $\\Rightarrow X\\ge k+1$."
        },
        {
          "term": "Strategie bei 3M-Aufgaben",
          "text": "„Wie viele Versuche $n$ braucht man mindestens, damit mit mindestens $99\\,\\%$ mindestens $1$ Treffer gelingt?“ Ansatz über Gegenereignis: $1 - (1-p)^n \\ge 0{,}99 \\Leftrightarrow (1-p)^n \\le 0{,}01$, auflösen mit $\\ln$."
        }
      ],
      "formulas": [
        {
          "title": "Zufallsgröße allgemein vs. Binomialverteilung",
          "tex": "\\begin{gathered} E(X) = \\sum x_i P(X=x_i), \\qquad V(X) = \\sum (x_i - E(X))^2 P(X=x_i) \\\\[6pt] \\text{Spezialfall } B(n;p):\\;\\; \\mu = n p, \\quad \\sigma = \\sqrt{n p(1-p)}, \\quad P(X\\ge 1)=1-(1-p)^n \\end{gathered}",
          "note": "Bei einer Gleichung mit unbekanntem n oder p und k ≥ 1 bestimmt man die Lösung im Teil B über Wertetabelle oder nSolve."
        }
      ]
    },
    {
      "id": "sto-normal",
      "parent": "stochastik",
      "level": 2,
      "category": "stochastik",
      "title": "Normalverteilung",
      "subtitle": "Stetige Dichte, Gauß, Moivre-Laplace (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Stetige Zufallsgrößen nehmen Werte aus ganzen Intervallen reeller Zahlen an – etwa Füllmengen, Längen oder Reaktionszeiten. Im eA-Abitur verbinden sich hier die Gauß’sche Dichtefunktion $\\varphi_{\\mu,\\sigma}$ und Sigma-Regeln mit der Normalapproximation großer Binomialverteilungen (Satz von Moivre-Laplace inkl. Stetigkeitskorrektur).",
      "competencies": [
        "Normierungsbedingungen $\\int f(x)\\,dx = 1$ und Erwartungswert bei allgemeinen Dichten berechnen",
        "Mit normCdf, invNorm und den Sigma-Regeln Wahrscheinlichkeiten und Parameter (μ oder σ) bestimmen",
        "Laplace-Bedingung prüfen und Moivre-Laplace inklusive Stetigkeitskorrektur $\\pm 0{,}5$ anwenden"
      ],
      "definitions": [
        {
          "term": "Dichtefunktion: Fläche statt Säulenhöhe",
          "text": "Bei einer stetigen Zufallsgröße ist jede Punktwahrscheinlichkeit $P(X=c)=0$, daher gilt $P(X<c)=P(X\\le c)$. Die Wahrscheinlichkeit für ein Intervall $[a;b]$ ist der Flächeninhalt $\\int_a^b f(x)\\,dx$ unter der Dichtekurve."
        },
        {
          "term": "Einfluss von $\\mu$ und $\\sigma$ auf die Glockenkurve",
          "text": "Der Erwartungswert $\\mu$ legt die Symmetrieachse (Maximum) fest; die Wendepunkte liegen bei $\\mu \\pm \\sigma$. Ein kleineres $\\sigma$ macht die Kurve schmaler und höher, wobei der Gesamtflächeninhalt immer $1$ bleibt."
        },
        {
          "term": "Satz von Moivre-Laplace & Stetigkeitskorrektur",
          "text": "Ist bei einer Binomialverteilung die Laplace-Bedingung $\\sigma = \\sqrt{np(1-p)} > 3$ erfüllt, liefert die Normalverteilung eine gute Näherung. Für die Trefferzahl $a\\le X\\le b$ integriert man wegen der Rechteckbreite $1$ von $a-0{,}5$ bis $b+0{,}5$."
        }
      ],
      "formulas": [
        {
          "title": "Gauß-Integral, Sigma-Regeln & Stetigkeitskorrektur",
          "tex": "\\begin{gathered} P(a\\le X\\le b) = \\int_a^b \\varphi_{\\mu,\\sigma}(x)\\,dx, \\qquad P(|X-\\mu|\\le 1{,}96\\,\\sigma) \\approx 95\\,\\% \\\\[6pt] P_{\\text{Binom}}(a\\le X\\le b) \\approx \\Phi\\!\\left(\\frac{b+0{,}5-\\mu}{\\sigma}\\right) - \\Phi\\!\\left(\\frac{a-0{,}5-\\mu}{\\sigma}\\right) \\end{gathered}",
          "note": "Mit invNorm(q, μ, σ) findet man umgekehrt zu einer vorgegebenen Wahrscheinlichkeit q die passende Grenze."
        }
      ]
    },
    {
      "id": "sto-statistik",
      "parent": "stochastik",
      "level": 2,
      "category": "stochastik",
      "title": "Beurteilende Statistik",
      "subtitle": "Hypothesentests & Konfidenzintervalle (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Die beurteilende (schließende) Statistik prüft mithilfe von Stichproben Hypothesen über eine unbekannte Grundgesamtheit oder schätzt unbekannte Anteile durch Konfidenzintervalle. Entscheidend sind das präzise Aufstellen von $H_0$ und $H_1$, das Verstehen der Fehler 1. und 2. Art sowie die Interpretation von Verträglichkeitsbereichen.",
      "competencies": [
        "Ein- und zweiseitige Ablehnungsbereiche bestimmen und Entscheidungsregeln formulieren",
        "Fehler 1. und 2. Art im Kontext deuten sowie bei bekanntem $p_1$ den $\\beta$-Fehler berechnen",
        "Genäherte und exakte Konfidenzintervalle aufstellen, auf Verträglichkeit prüfen und Mindest-Stichproben planen"
      ],
      "definitions": [
        {
          "term": "Hypothesenwahl bei ein- und zweiseitigen Tests",
          "text": "Beim einseitigen Test wird das Risiko, das man besonders streng kontrollieren will („Irrtümliche Ablehnung unter $\\alpha$“), in $H_0$ formuliert (die vermutete Veränderung steht in $H_1$). Beim zweiseitigen Test $H_0: p = p_0$ teilt sich $\\alpha$ symmetrisch auf beide Ränder ($\\alpha/2$)."
        },
        {
          "term": "Fehler 1. Art ($\\alpha$) vs. Fehler 2. Art ($\\beta$)",
          "text": "Fehler 1. Art: Die Nullhypothese $H_0$ ist wahr, wird aber fälschlich verworfen ($P_{H_0}(X\\in K) \\le \\alpha$). Fehler 2. Art: $H_0$ ist falsch (es gilt $p = p_1$), wird aber nicht verworfen ($P_{p_1}(X\\notin K)$)."
        },
        {
          "term": "Konfidenzintervall und Verträglichkeit",
          "text": "Ein $95\\,\\%$-Konfidenzintervall schätzt aus einem Stichprobenanteil $h = \\frac{k}{n}$ den Bereich verträglicher wahrer Werte $p$. Eine Behauptung $p_0$ ist genau dann mit dem Stichprobenergebnis verträglich, wenn $p_0$ im Intervall liegt."
        }
      ],
      "formulas": [
        {
          "title": "Signifikanztest & 95%-Konfidenzintervall",
          "tex": "\\begin{gathered} P_{n;\\,p_0}(X \\in K) \\le \\alpha, \\qquad \\beta(p_1) = P_{n;\\,p_1}(X \\notin K) \\\\[6pt] \\text{Genähert: } h \\pm z\\sqrt{\\frac{h(1-h)}{n}}, \\qquad \\text{Exakt: } (p-h)^2 \\le z^2\\frac{p(1-p)}{n} \\end{gathered}",
          "note": "Sicherheitswerte z: 90 % -> 1,645; 95 % -> 1,960; 99 % -> 2,576. Bei der exakten Methode im CAS liefert solve() die quadratischen Grenzen."
        }
      ]
    },
    {
      "id": "sto-laplace",
      "parent": "sto-grundlagen",
      "level": 3,
      "category": "stochastik",
      "title": "Laplace & Pfadregeln",
      "subtitle": "Baumdiagramme & Gegenereignis",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Grundlegende Wahrscheinlichkeitsberechnungen bei gleichwahrscheinlichen Ergebnissen und mehrstufigen Zufallsexperimenten.",
      "competencies": [
        "Zufallsexperimente als Baumdiagramm strukturieren",
        "Gegenereignis zur Rechenabkürzung gezielt einsetzen"
      ],
      "definitions": [
        {
          "term": "Laplace-Experiment",
          "text": "Jedes Elementarereignis besitzt dieselbe Wahrscheinlichkeit $P(\\{\\omega\\}) = \\frac{1}{|\\Omega|}$."
        }
      ],
      "formulas": [
        {
          "title": "Laplace- & Gegenereignis-Formel",
          "tex": "\\begin{gathered} P(A) = \\frac{|A|}{|\\Omega|}, \\\\[6pt] P(\\overline{A}) = 1 - P(A) \\end{gathered}",
          "note": "Besonders hilfreich bei \"mindestens einmal...\"."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Standard-Arithmetik",
          "command": "1 - p_gegen^n",
          "syntax": "Exakt rechnen oder CTRL+ENTER für Dezimalwert",
          "sampleInput": "1 - (5/6)^4",
          "sampleOutput": "671/1296",
          "note": "Brüche bleiben im Exact-Modus exakt."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "1 - p_gegen^n",
          "syntax": "Exakt rechnen oder CTRL+ENTER für Dezimalwert",
          "sampleInput": "1 - (5/6)^4",
          "sampleOutput": "671/1296",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Zweimaliges Würfeln & Gegenereignis im Baumdiagramm",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Ein fairer sechsseitiger Würfel wird zweimal geworfen. Berechnen Sie die Wahrscheinlichkeiten für A: „Augensumme ist 9“ und B: „Mindestens einmal eine 6“.",
          "steps": [
            {
              "label": "Günstige Paare für Summe 9 (von 36)",
              "tex": "A = \\{(3;6),(4;5),(5;4),(6;3)\\} \\;\\Rightarrow\\; P(A) = \\frac{4}{36} = \\frac{1}{9}"
            },
            {
              "label": "Mindestens eine 6 über Gegenereignis „keine 6“",
              "tex": "P(B) = 1 - P(\\text{keine 6}) = 1 - \\left(\\frac{5}{6}\\right)^2 = 1 - \\frac{25}{36} = \\frac{11}{36}"
            }
          ],
          "answerTex": "P(A)=\\frac{1}{9},\\quad P(B)=\\frac{11}{36}"
        }
      ],
      "simulationId": "bayes"
    },
    {
      "id": "sto-kombinatorik",
      "parent": "sto-grundlagen",
      "level": 3,
      "category": "stochastik",
      "title": "Kombinatorik & nCr",
      "subtitle": "Zählprinzipien & Binomialkoeffizient",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Systematisches Bestimmen von Anzahlen möglicher Auswahlen und Anordnungen (mit/ohne Beachtung der Reihenfolge, mit/ohne Zurücklegen).",
      "competencies": [
        "Unterschied zwischen Variation ($n^k$, $nPr$) und Kombination ($\\binom{n}{k}$) erkennen",
        "Ziehen ohne Zurücklegen aus zwei Teilmengen (hypergeometrische Idee) berechnen"
      ],
      "definitions": [
        {
          "term": "Binomialkoeffizient",
          "text": "$\\binom{n}{k}$ gibt die Anzahl der Möglichkeiten an, aus $n$ unterscheidbaren Objekten $k$ Objekte ohne Beachtung der Reihenfolge auszuwählen."
        }
      ],
      "formulas": [
        {
          "title": "Binomialkoeffizient & Lottomodell",
          "tex": "\\begin{gathered} \\binom{n}{k} = \\frac{n!}{k!\\cdot(n-k)!}, \\\\[6pt] P = \\frac{\\binom{M}{k}\\cdot\\binom{N-M}{n-k}}{\\binom{N}{n}} \\end{gathered}",
          "note": "Rechts: Ziehen ohne Zurücklegen (z. B. defekte Teile in Stichprobe)."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 5: Wahrscheinlichkeit → 3: Kombinationen",
          "command": "nCr(n, k)",
          "syntax": "Binomialkoeffizient im TI-Nspire",
          "sampleInput": "nCr(10,3)*nCr(5,2)/nCr(15,5)",
          "sampleOutput": "400/1001",
          "note": "Reihenfolge wichtig? → nPr(n,k); egal? → nCr(n,k)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "nCr(n, k)",
          "syntax": "Binomialkoeffizient im TI-Nspire",
          "sampleInput": "nCr(10,3)*nCr(5,2)/nCr(15,5)",
          "sampleOutput": "400/1001",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Auswahl aus Gruppen ohne Reihenfolge (nCr)",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "In einem Kurs befinden sich $10$ Schülerinnen und $8$ Schüler. Für ein Gremium werden $3$ Personen zufällig ausgelost. Berechnen Sie die Wahrscheinlichkeit dafür, dass genau $2$ Schülerinnen und $1$ Schüler ausgewählt werden.",
          "steps": [
            {
              "label": "Günstige und mögliche Kombinationen zählen",
              "tex": "P = \\frac{\\binom{10}{2}\\cdot\\binom{8}{1}}{\\binom{18}{3}} = \\frac{45\\cdot 8}{816}"
            },
            {
              "label": "Vollständig kürzen",
              "tex": "P = \\frac{360}{816} = \\frac{15}{34} \\approx 44{,}1\\,\\%"
            }
          ],
          "answerTex": "P = \\frac{15}{34} \\approx 44{,}1\\,\\%"
        }
      ],
      "simulationId": "binomial"
    },
    {
      "id": "sto-bedingt",
      "parent": "sto-grundlagen",
      "level": 3,
      "category": "stochastik",
      "title": "Bedingte Wahrscheinlichkeit",
      "subtitle": "Vierfeldertafel & Baumdiagramm",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Berechnung von $P_A(B)$ unter der Vorinformation, dass Ereignis $A$ bereits eingetreten ist, und sicheres Ausfüllen von Vierfeldertafeln.",
      "competencies": [
        "Sprachlich zwischen $P(A \\cap B)$ („sowohl als auch“) und $P_A(B)$ („unter denen mit A“) unterscheiden",
        "Vierfeldertafel vervollständigen"
      ],
      "definitions": [
        {
          "term": "Bedingte Wahrscheinlichkeit",
          "text": "Die Wahrscheinlichkeit für $B$ unter der Bedingung $A$ entspricht dem Anteil der gemeinsamen Schnittmenge an $A$."
        }
      ],
      "formulas": [
        {
          "title": "Definitionsformel",
          "tex": "P_A(B) = P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} \\quad \\bigl(P(A) > 0\\bigr)",
          "note": "WICHTIG: Im Nenner steht immer die Wahrscheinlichkeit der BEDINGUNG (hier A)!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Standard-Bruchrechnung",
          "command": "P_AB / P_A",
          "syntax": "Vierfeldertafel als 2×2-Prozentrechnung lösen",
          "sampleInput": "0.036 / 0.05",
          "sampleOutput": "0.72",
          "note": "Vorab sauber definieren, welches Merkmal die Bedingung ist."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "P_AB / P_A",
          "syntax": "Vierfeldertafel als 2×2-Prozentrechnung lösen",
          "sampleInput": "0.036 / 0.05",
          "sampleOutput": "0.72",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Vierfeldertafel & medizinischer Schnelltest",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "2% einer Bevölkerung sind infiziert ($I$). Ein Test erkennt 95% der Infizierten korrekt positiv ($T$) und fällt bei 5% der Gesunden fälschlich positiv aus. Berechnen Sie $P(T)$ und $P_T(I)$.",
          "taskTex": "P(I)=0{,}02,\\quad P_I(T)=0{,}95,\\quad P_{\\overline{I}}(T)=0{,}05",
          "steps": [
            {
              "label": "1. Schnittwahrscheinlichkeiten berechnen",
              "tex": "\\begin{gathered} P(I\\cap T) = 0{,}02\\cdot 0{,}95 = 0{,}019, \\\\[6pt] P(\\overline{I}\\cap T) = 0{,}98\\cdot 0{,}05 = 0{,}049 \\end{gathered}"
            },
            {
              "label": "2. Totale Wahrscheinlichkeit für positives Ergebnis",
              "tex": "P(T) = 0{,}019 + 0{,}049 = 0{,}068"
            },
            {
              "label": "3. Bedingte Wahrscheinlichkeit P_T(I) (Bayes)",
              "tex": "P_T(I) = \\frac{P(I\\cap T)}{P(T)} = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 27{,}9\\,\\%"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "pI:=0.02",
                  "res": "0.02"
                },
                {
                  "expr": "pIT:=pI*0.95",
                  "res": "0.019"
                },
                {
                  "expr": "pnIT:=(1-pI)*0.05",
                  "res": "0.049"
                },
                {
                  "expr": "pT:=pIT + pnIT",
                  "res": "0.068"
                },
                {
                  "expr": "pIT / pT",
                  "res": "0.279412"
                }
              ],
              "hint": "Bei geringer Grundhäufigkeit (2%) sind trotz 95%-Test nur ca. 28% der positiv Getesteten wirklich infiziert!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "0.02*0.95 / (0.02*0.95 + 0.98*0.05)",
                  "res": "0.2794"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} P(T)=6{,}8\\,\\%, \\\\[6pt] P_T(I) = \\frac{19}{68} \\approx 27{,}9\\,\\% \\end{gathered}"
        },
        {
          "title": "Bedingte Wahrscheinlichkeit in der Qualitätskontrolle",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Aus einer Lieferung von $100$ Bauteilen sind $12$ mechanisch defekt ($M$), $10$ elektrisch defekt ($E$) und $4$ weisen beide Fehler auf. Bestimmen Sie $P_M(E)$ sowie $P(M \\cup E)$.",
          "steps": [
            {
              "label": "Bedingte Wahrscheinlichkeit",
              "tex": "P_M(E) = \\frac{P(M\\cap E)}{P(M)} = \\frac{0{,}04}{0{,}12} = \\frac{1}{3}"
            },
            {
              "label": "Additionssatz für M oder E",
              "tex": "P(M\\cup E) = P(M)+P(E)-P(M\\cap E) = 0{,}12 + 0{,}10 - 0{,}04 = 0{,}18"
            }
          ],
          "answerTex": "P_M(E)=\\frac{1}{3},\\quad P(M\\cup E)=18\\,\\%"
        }
      ],
      "simulationId": "bayes"
    },
    {
      "id": "sto-bayes",
      "parent": "sto-grundlagen",
      "level": 3,
      "category": "stochastik",
      "title": "Satz von Bayes",
      "subtitle": "Baumumkehr & Rückschluss",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Umkehrung der Bedingungsrichtung: Aus der Wahrscheinlichkeit $P_A(B)$ wird auf die umgekehrte bedingte Wahrscheinlichkeit $P_B(A)$ geschlossen.",
      "competencies": [
        "Baumdiagramm umkehren (oder über Vierfeldertafel berechnen)",
        "Ergebnisse wie beim Prävalenz-Paradoxon sachlogisch interpretieren"
      ],
      "definitions": [
        {
          "term": "Idee der Baumumkehr",
          "text": "Oft kennt man die Vorwärtswahrscheinlichkeiten (Ursache → Symptom) und fragt rückwärts nach der Ursache bei beobachtetem Symptom."
        }
      ],
      "formulas": [
        {
          "title": "Satz von Bayes",
          "tex": "P_B(A) = \\frac{P(A)\\cdot P_A(B)}{P(A)\\cdot P_A(B) + P(\\overline{A})\\cdot P_{\\overline{A}}(B)}",
          "note": "Lässt sich auch einfach über die Vierfeldertafel herleiten — Formel muss man nicht auswendig lernen!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Bruchterm",
          "command": "(pA*pAB)/(pA*pAB + (1-pA)*pnAB)",
          "syntax": "Übersichtlich über benannte Variablen berechnen",
          "sampleInput": "(0.02*0.95)/(0.02*0.95+0.98*0.05)",
          "sampleOutput": "19/68",
          "note": "In der Praxis am sichersten zuerst die Vierfeldertafel füllen."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "(pA*pAB)/(pA*pAB + (1-pA)*pnAB)",
          "syntax": "Übersichtlich über benannte Variablen berechnen",
          "sampleInput": "(0.02*0.95)/(0.02*0.95+0.98*0.05)",
          "sampleOutput": "19/68",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Umkehrung bedingter Wahrscheinlichkeiten bei Sensoren (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "In einer Fabrik treten bei $5\\,\\%$ der Werkstücke Haarrisse ($H$) auf. Ein Ultraschalltest meldet einen Riss mit $96\\,\\%$ Wahrscheinlichkeit, falls wirklich einer vorliegt, gibt aber bei rissfreien Teilen in $2\\,\\%$ der Fälle Fehlalarm ($A$). Berechnen Sie $P_A(H)$.",
          "steps": [
            {
              "label": "Totale Alarmwahrscheinlichkeit P(A)",
              "tex": "P(A) = 0{,}05\\cdot 0{,}96 + 0{,}95\\cdot 0{,}02 = 0{,}048 + 0{,}019 = 0{,}067"
            },
            {
              "label": "Satz von Bayes",
              "tex": "P_A(H) = \\frac{0{,}048}{0{,}067} = \\frac{48}{67} \\approx 71{,}64\\,\\%"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "pA:=0.05*0.96 + 0.95*0.02",
                  "res": "0.067"
                },
                {
                  "expr": "0.05*0.96 / pA",
                  "res": "0.716418"
                }
              ],
              "hint": "Bei häufigerem Defekt (5 %) und niedriger Fehlalarmrate (2 %) ist ein positiver Alarm zu knapp 72 % echt."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "pA:=0.05*0.96 + 0.95*0.02",
                  "res": "0.067"
                },
                {
                  "expr": "0.048 / pA",
                  "res": "0.7164"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "P_A(H)=\\frac{48}{67}\\approx 71{,}64\\,\\%"
        }
      ],
      "simulationId": "bayes"
    },
    {
      "id": "sto-unabh",
      "parent": "sto-grundlagen",
      "level": 3,
      "category": "stochastik",
      "title": "Stochastische Unabhängigkeit",
      "subtitle": "Multiplikationssatz P(A∩B) = P(A)·P(B)",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Prüfung, ob das Eintreten eines Ereignisses $A$ die Wahrscheinlichkeit für das Ereignis $B$ unverändert lässt.",
      "competencies": [
        "Unabhängigkeit rechnerisch beweisen oder widerlegen",
        "Fehlvorstellung „Unabhängigkeit = unvereinbar ($A\\cap B = \\emptyset$)“ vermeiden"
      ],
      "definitions": [
        {
          "term": "Unabhängig vs. Unvereinbar",
          "text": "Zwei Ereignisse sind genau dann stochastisch unabhängig, wenn $P(A\\cap B) = P(A)\\cdot P(B)$ (bzw. $P_A(B)=P(B)$) gilt."
        }
      ],
      "formulas": [
        {
          "title": "Kriterien für Unabhängigkeit",
          "tex": "P(A\\cap B) = P(A)\\cdot P(B) \\quad\\Longleftrightarrow\\quad P_A(B) = P(B)",
          "note": "Gleichheit muss exakt gelten — auch eine kleine Abweichung bedeutet Abhängigkeit!"
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Produkt- vs. Schnittvergleich",
          "command": "pAB = pA * pB",
          "syntax": "Linke und rechte Seite getrennt vergleichen",
          "sampleInput": "0.12 = 0.3 * 0.4",
          "sampleOutput": "true",
          "note": "Bei Rundungswerten aus empirischen Daten Toleranz im Kontext beachten."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "pAB = pA * pB",
          "syntax": "Linke und rechte Seite getrennt vergleichen",
          "sampleInput": "0.12 = 0.3 * 0.4",
          "sampleOutput": "true",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Vierfeldertafel auf stochastische Unabhängigkeit prüfen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "In einem Kurs belegen $60\\,\\%$ der Lernenden das Fach Physik ($P$) und $50\\,\\%$ das Fach Informatik ($I$); genau $30\\,\\%$ belegen beide Fächer. Prüfen Sie, ob $P$ und $I$ stochastisch unabhängig sind.",
          "steps": [
            {
              "label": "Produktregel prüfen",
              "tex": "P(P)\\cdot P(I) = 0{,}60 \\cdot 0{,}50 = 0{,}30 = P(P\\cap I)"
            },
            {
              "label": "Ergebnis deuten",
              "tex": "\\text{Gleichheit erfüllt } \\Rightarrow\\; P \\text{ und } I \\text{ sind stochastisch unabhängig } (P_I(P) = 0{,}60 = P(P))."
            }
          ],
          "answerTex": "0{,}6\\cdot 0{,}5 = 0{,}30 = P(P\\cap I) \\;\\Rightarrow\\; \\text{unabhängig}"
        }
      ],
      "simulationId": "bayes"
    },
    {
      "id": "sto-zufall",
      "parent": "sto-binomial",
      "level": 3,
      "category": "stochastik",
      "title": "Diskrete Zufallsgrößen",
      "subtitle": "Verteilung, Erwartungswert μ & Streuung σ",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Allgemeine Wahrscheinlichkeitsverteilungen (z. B. Glücksspiele mit Einsatz/Gewinn), Erwartungswert $\\mu = E(X)$, Fairness und Standardabweichung $\\sigma$.",
      "competencies": [
        "Wahrscheinlichkeitsverteilung tabellarisch aufstellen",
        "Faires Spiel ($E(G)=0$) prüfen und Einsatz anpassen"
      ],
      "definitions": [
        {
          "term": "Faires Spiel",
          "text": "Ein Spiel ist fair, wenn der erwartete Reingewinn (Auszahlung minus Einsatz) genau $0$ beträgt."
        }
      ],
      "formulas": [
        {
          "title": "Erwartungswert & Varianz",
          "tex": "\\begin{gathered} \\mu = E(X) = \\sum_{i} x_i \\cdot P(X=x_i), \\\\[6pt] V(X) = \\sum_{i} (x_i - \\mu)^2 \\cdot P(X=x_i) \\end{gathered}",
          "note": "Standardabweichung σ = √(V(X))."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 6: Statistik → 1: Ein-Variablen-Statistik",
          "command": "sum(xi * pi)",
          "syntax": "Listen X und P über Listen-Operationen multiplizieren",
          "note": "Elementweise Listenmultiplikation funktioniert direkt!",
          "lines": [
            {
              "expr": "x:={-2, 1, 5}",
              "res": "Fertig"
            },
            {
              "expr": "p:={0.5, 0.3, 0.2}",
              "res": "Fertig"
            },
            {
              "expr": "sum(x*p)",
              "res": "0.3"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "sum(xi * pi)",
          "syntax": "Listen X und P über Listen-Operationen multiplizieren",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "x:={-2, 1, 5}",
              "res": "Fertig"
            },
            {
              "expr": "p:={0.5, 0.3, 0.2}",
              "res": "Fertig"
            },
            {
              "expr": "sum(x*p)",
              "res": "0.3"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Erwartungswert und Varianz eines Glücksrads berechnen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Ein Glücksrad zeigt zu $50\\,\\%$ eine $0$, zu $30\\,\\%$ eine $2$ und zu $20\\,\\%$ eine $5$ (Auszahlung in €). Berechnen Sie den Erwartungswert $E(X)$ sowie die Varianz $V(X)$.",
          "steps": [
            {
              "label": "Erwartungswert E(X)",
              "tex": "E(X) = 0\\cdot 0{,}5 + 2\\cdot 0{,}3 + 5\\cdot 0{,}2 = 0{,}6 + 1{,}0 = 1{,}6\\,\\text{€}"
            },
            {
              "label": "Varianz V(X)",
              "tex": "V(X) = (-1{,}6)^2\\cdot 0{,}5 + 0{,}4^2\\cdot 0{,}3 + 3{,}4^2\\cdot 0{,}2 = 1{,}28 + 0{,}048 + 2{,}312 = 3{,}64"
            }
          ],
          "answerTex": "E(X) = 1{,}6\\,\\text{€},\\quad V(X) = 3{,}64"
        }
      ],
      "simulationId": "confidence"
    },
    {
      "id": "sto-bernoulli",
      "parent": "sto-binomial",
      "level": 3,
      "category": "stochastik",
      "title": "Bernoulli-Kette & Binomial",
      "subtitle": "Trefferanzahl bei n Versuchen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Berechnung von Einzel- und Intervallwahrscheinlichkeiten einer $B_{n;p}$-verteilten Zufallsgröße mit binomPdf und binomCdf.",
      "competencies": [
        "Wahrscheinlichkeitsaussagen („höchstens“, „mindestens“, „mehr als“, „genau“) sauber in Ungleichungen übersetzen",
        "Erwartungswert und Standardabweichung deuten"
      ],
      "definitions": [
        {
          "term": "Schlüsselwörter",
          "text": "„Höchstens $k$“: $X \\le k$; „weniger als $k$“: $X \\le k-1$; „mindestens $k$“: $X \\ge k = 1 - P(X \\le k-1)$."
        }
      ],
      "formulas": [
        {
          "title": "Bernoulli-Formel & Kumulation",
          "tex": "\\begin{gathered} P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\\\[6pt] P(k_1 \\le X \\le k_2) = \\sum_{k=k_1}^{k_2} \\binom{n}{k} p^k (1-p)^{n-k} \\end{gathered}",
          "note": "Für kleine n=2 oder n=3 ggf. auch in Teil A hilfsmittelfrei gefordert!"
        }
      ],
      "simulationId": "binomial",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 5: Wahrscheinlichkeit → 5: Verteilungen → A/B",
          "command": "binomPdf(n,p,k) / binomCdf(n,p,u,o)",
          "syntax": "Untere und obere Grenze inklusiv!",
          "sampleInput": "binomCdf(40, 0.25, 12, 40)",
          "sampleOutput": "0.2849",
          "note": "Achtung bei \"< 10\": obere Grenze ist 9!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "binomPdf(n,p,k) / binomCdf(n,p,u,o)",
          "syntax": "Untere und obere Grenze inklusiv!",
          "sampleInput": "binomCdf(40, 0.25, 12, 40)",
          "sampleOutput": "0.2849",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Erwartungswert & einzelne Bernoulli-Wahrscheinlichkeit (Teil A)",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Eine Münze wird $3$-mal geworfen ($p = 0{,}5$). Geben Sie den Erwartungswert und die Wahrscheinlichkeit für genau $2$-mal „Zahl“ an.",
          "taskTex": "X \\sim B_{3;\\,0{,}5}, \\qquad E(X),\\;\\; P(X=2)",
          "steps": [
            {
              "label": "1. Erwartungswert",
              "tex": "E(X) = n\\cdot p = 3\\cdot 0{,}5 = 1{,}5"
            },
            {
              "label": "2. Bernoulli-Formel",
              "tex": "P(X=2) = \\binom{3}{2}\\cdot 0{,}5^2 \\cdot 0{,}5^1 = 3\\cdot \\frac{1}{8} = \\frac{3}{8} = 37{,}5\\,\\%"
            }
          ],
          "answerTex": "E(X)=1{,}5, \\qquad P(X=2)=37{,}5\\,\\%"
        },
        {
          "title": "Qualitätskontrolle mit der Binomialverteilung",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Erfahrungsgemäß sind 15% der Bauteile leicht fehlerhaft. Es werden 50 Bauteile zufällig geprüft. Bestimmen Sie die Wahrscheinlichkeit für (a) genau 8 und (b) mindestens 10 fehlerhafte Bauteile.",
          "taskTex": "X \\sim B_{50;\\,0{,}15}, \\qquad P(X=8),\\;\\; P(X\\ge 10)",
          "steps": [
            {
              "label": "1. Modellierung",
              "tex": "\\begin{gathered} n=50,\\; p=0{,}15 \\;\\Longrightarrow\\; \\mu = 7{,}5, \\\\[6pt] \\sigma = \\sqrt{50\\cdot 0{,}15\\cdot 0{,}85} \\approx 2{,}52 \\end{gathered}"
            },
            {
              "label": "2. Genau 8 Treffer",
              "tex": "P(X=8) = \\binom{50}{8}\\cdot 0{,}15^8\\cdot 0{,}85^{42} \\approx 0{,}1493 = 14{,}9\\,\\%"
            },
            {
              "label": "3. Mindestens 10 Treffer",
              "tex": "P(X\\ge 10) = 1 - P(X\\le 9) \\approx 1 - 0{,}7911 = 0{,}2089 = 20{,}9\\,\\%"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "binomPdf(50, 0.15, 8)",
                  "res": "0.149302"
                },
                {
                  "expr": "binomCdf(50, 0.15, 10, 50)",
                  "res": "0.208914"
                }
              ],
              "hint": "Beim TI-Nspire kannst du bei binomCdf direkt die Grenzen 10 bis 50 eingeben."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Binomial(50, 0.15, 8, false)",
                  "res": "0.1493"
                },
                {
                  "expr": "1 - Binomial(50, 0.15, 9, true)",
                  "res": "0.2089"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} P(X=8)\\approx 14{,}9\\,\\%, \\\\[6pt] P(X\\ge 10)\\approx 20{,}9\\,\\% \\end{gathered}"
        },
        {
          "title": "Modellkritik: Binomialverteilung vs. Ziehen ohne Zurücklegen",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Aus einer Lieferung von $20$ Geräten ($3$ defekt) werden $5$ Geräte ohne Zurücklegen geprüft. Begründen Sie, warum die Binomialverteilung hier nur näherungsweise gilt, und vergleichen Sie $P_{\\text{hyper}}(X=1)$ mit $P_{B_{5;0{,}15}}(X=1)$.",
          "taskTex": "N=20,\\; M=3,\\; n=5 \\quad\\text{vs.}\\quad B_{5;\\,0{,}15}",
          "steps": [
            {
              "label": "1. Modellvoraussetzung prüfen",
              "tex": "\\text{Ohne Zurücklegen ändern sich die Trefferwahrscheinlichkeiten } \\bigl(n/N = 25\\,\\% > 5\\,\\%\\bigr)."
            },
            {
              "label": "2. Exakter vs. Binomial-Wert",
              "tex": "P_{\\text{hyper}}(X=1) = \\frac{\\binom{3}{1}\\binom{17}{4}}{\\binom{20}{5}} \\approx 46{,}0\\,\\%, \\qquad P_{\\text{Bin}}(X=1) = \\binom{5}{1}\\cdot 0{,}15\\cdot 0{,}85^4 \\approx 39{,}1\\,\\%"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "nCr(3,1)*nCr(17,4)/nCr(20,5)",
                  "res": "0.459752"
                },
                {
                  "expr": "binomPdf(5, 0.15, 1)",
                  "res": "0.391505"
                }
              ],
              "hint": "Weil die Stichprobe 25% der Grundmenge ausmacht (Faustregel > 5%), weicht die Binomial-Näherung um knapp 7%-Punkte ab."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "nCr(3,1)*nCr(17,4)/nCr(20,5)",
                  "res": "0.4598"
                },
                {
                  "expr": "Binomial(5, 0.15, 1, false)",
                  "res": "0.3915"
                }
              ],
              "hint": "Gleiche Modellierung — syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "46{,}0\\,\\% \\;\\text{vs.}\\; 39{,}2\\,\\% \\;\\text{(Faustregel } n/N \\le 5\\,\\% \\text{ verletzt)}"
        }
      ]
    },
    {
      "id": "sto-kumuliert",
      "parent": "sto-binomial",
      "level": 3,
      "category": "stochastik",
      "title": "3M-Aufgaben & Inverse Binomial",
      "subtitle": "Unbekanntes n, p oder k bestimmen",
      "eaOnly": false,
      "hilfsmittelfrei": false,
      "summary": "Bestimmung des Mindestumfangs $n$ („Wie oft muss man mindestens ziehen, damit…?“), einer Grenze $k$ oder einer Wahrscheinlichkeit $p$.",
      "competencies": [
        "3M-Gleichungen über Gegenereignis und $\\ln$ algebraisch lösen",
        "Unbekanntes $n$ oder $p$ mit CAS-Wertetabelle bzw. nSolve ermitteln"
      ],
      "definitions": [
        {
          "term": "Dreimal-Mindestens-Struktur (3M)",
          "text": "„Wie groß muss $n$ mindestens sein, damit mindestens ein Treffer mit mindestens $99\\%$ Sicherheit auftritt?“ $\\Rightarrow 1 - (1-p)^n \\ge 0{,}99$."
        }
      ],
      "formulas": [
        {
          "title": "3M-Formel (mindestens 1 Treffer)",
          "tex": "1 - (1-p)^n \\ge \\alpha \\;\\Longleftrightarrow\\; (1-p)^n \\le 1-\\alpha \\;\\Longleftrightarrow\\; n \\ge \\frac{\\ln(1-\\alpha)}{\\ln(1-p)}",
          "note": "Achtung: ln(1−p) ist negativ → Ungleichheitszeichen dreht sich bei Division um!"
        }
      ],
      "simulationId": "binomial",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "nSolve oder Graph-Tabelle",
          "command": "nSolve(1-(1-p)^n = 0.99, n)",
          "syntax": "Für allgemeine k≥2: Funktion f(n):=binomCdf(n,p,k,n) tabellieren",
          "sampleInput": "solve(1-0.8^n>=0.99, n)",
          "sampleOutput": "n >= 20.6377  ⇒  n ≥ 21",
          "note": "Immer auf die nächste ganze Zahl AUF- bzw. korrekt runden!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "nSolve(1-(1-p)^n = 0.99, n)",
          "syntax": "Für allgemeine k≥2: Funktion f(n):=binomCdf(n,p,k,n) tabellieren",
          "sampleInput": "solve(1-0.8^n>=0.99, n)",
          "sampleOutput": "n >= 20.6377  ⇒  n ≥ 21",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "3M-Aufgabe & unbekannte Trefferwahrscheinlichkeit p (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "a) Wie oft muss man einen fairen Würfel mindestens werfen, damit mit über $95\\,\\%$ Wahrscheinlichkeit mindestens einmal eine $6$ fällt? b) Bei einer $20$-stufigen Bernoulli-Kette soll die Wahrscheinlichkeit für keinen Treffer höchstens $5\\,\\%$ betragen; wie groß muss $p$ mindestens sein?",
          "steps": [
            {
              "label": "Zu a) 3M-Ansatz über Gegenereignis",
              "tex": "1 - \\left(\\frac{5}{6}\\right)^n > 0{,}95 \\Leftrightarrow \\left(\\frac{5}{6}\\right)^n < 0{,}05 \\;\\Rightarrow\\; n > \\frac{\\ln(0{,}05)}{\\ln(5/6)} \\approx 16{,}43 \\;\\Rightarrow\\; n_{\\min}=17"
            },
            {
              "label": "Zu b) Ungleichung nach p auflösen",
              "tex": "(1-p)^{20} \\le 0{,}05 \\;\\Rightarrow\\; 1 - p \\le 0{,}05^{1/20} \\approx 0{,}8609 \\;\\Rightarrow\\; p \\ge 0{,}1391\\;(13{,}91\\,\\%)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "solve((5/6)^n = 0.05, n)",
                  "res": "n = 16.431"
                },
                {
                  "expr": "solve((1-p)^20 = 0.05, p) | 0<p<1",
                  "res": "p = 0.139108"
                }
              ],
              "hint": "Bei mindestens 17 Würfen fällt mit über 95 % mindestens einmal eine 6."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Löse((5/6)^n = 0.05, n)",
                  "res": "{n = 16.43}"
                },
                {
                  "expr": "Löse((1-p)^20 = 0.05, p)",
                  "res": "{p = 0.1391}"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\text{a) } n_{\\min}=17;\\quad \\text{b) } p \\ge 13{,}91\\,\\%"
        }
      ]
    },
    {
      "id": "sto-dichte",
      "parent": "sto-normal",
      "level": 3,
      "category": "stochastik",
      "title": "Stetige Zufallsgrößen & Dichte",
      "subtitle": "Dichtefunktion φ und Verteilungsfunktion Φ (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Im Unterschied zu diskreten Größen wird bei stetigen Messgrößen (Gewicht, Länge, Zeit) die Wahrscheinlichkeit als Integral unter einer nichtnegativen Dichtefunktion $f$ berechnet.",
      "competencies": [
        "Eigenschaften einer Dichtefunktion ($f(x)\\ge 0$ und $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$) prüfen",
        "Wahrscheinlichkeiten als Flächeninhalt deuten"
      ],
      "definitions": [
        {
          "term": "Dichte-Eigenschaften",
          "text": "Eine stetige Funktion $f$ ist genau dann eine Dichtefunktion, wenn $f(x)\\ge 0$ für alle $x$ und die Gesamtfläche unter dem Graphen gleich $1$ ist."
        }
      ],
      "formulas": [
        {
          "title": "Dichte- und Verteilungsfunktion",
          "tex": "\\begin{gathered} \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1, \\\\[6pt] P(a \\le X \\le b) = \\int_a^b f(x)\\,dx \\end{gathered}",
          "note": "Bei stetigen Größen gilt stets P(X ≤ b) = P(X < b)."
        }
      ],
      "simulationId": "normal",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 4: Analysis → 3: Integral",
          "command": "integral(f(x), x, a, b)",
          "syntax": "Bei abschnittsweisen Dichten über Intervallgrenzen integrieren",
          "sampleInput": "integral(0.5*x, x, 1, 2)",
          "sampleOutput": "0.75",
          "note": "Verknüpfung zu Analysis: Erwartungswert ist ∫ x·f(x) dx."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "integral(f(x), x, a, b)",
          "syntax": "Bei abschnittsweisen Dichten über Intervallgrenzen integrieren",
          "sampleInput": "integral(0.5*x, x, 1, 2)",
          "sampleOutput": "0.75",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Dreiecks-Dichtefunktion prüfen & Intervall berechnen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Eine stetige Zufallsgröße $X$ besitzt auf $[0;\\, 4]$ die Dichte $f(x) = \\frac{1}{8}x$ (sonst $0$). Weisen Sie nach, dass $f$ normiert ist, und berechnen Sie $P(2 \\le X \\le 4)$.",
          "steps": [
            {
              "label": "Normierung (Dreiecksfläche = 1)",
              "tex": "\\int_0^4 \\frac{1}{8}x\\,dx = \\Big[\\frac{1}{16}x^2\\Big]_0^4 = \\frac{16}{16} = 1\\;\\checkmark"
            },
            {
              "label": "Intervallwahrscheinlichkeit [2; 4]",
              "tex": "P(2\\le X\\le 4) = \\Big[\\frac{1}{16}x^2\\Big]_2^4 = 1 - \\frac{4}{16} = \\frac{3}{4} = 75\\,\\%"
            }
          ],
          "answerTex": "\\int_0^4 f(x)\\,dx=1,\\quad P(2\\le X\\le 4)=75\\,\\%"
        }
      ]
    },
    {
      "id": "sto-gauss",
      "parent": "sto-normal",
      "level": 3,
      "category": "stochastik",
      "title": "Gauß’sche Glockenkurve",
      "subtitle": "Normalverteilung N(μ; σ²) (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Die wichtigste stetige Verteilung im eA: symmetrisch zu $x = \\mu$, mit Hochpunkt bei $\\mu$ und Wendepunkten exakt an den Stellen $\\mu \\pm \\sigma$.",
      "competencies": [
        "Einfluss von $\\mu$ (Verschiebung) und $\\sigma$ (Stauchung/Breite) auf die Kurve erklären",
        "Direkte und inverse Fragestellungen mit normCdf und invNorm lösen"
      ],
      "definitions": [
        {
          "term": "Form der Glockenkurve",
          "text": "Je größer $\\sigma$, desto breiter und flacher wird die Kurve (da die Gesamtfläche immer $1$ bleibt!). Die Wendepunkte liegen bei $\\mu - \\sigma$ und $\\mu + \\sigma$."
        }
      ],
      "formulas": [
        {
          "title": "Gauß-Dichtefunktion",
          "tex": "\\varphi_{\\mu,\\sigma}(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\cdot e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}",
          "note": "Symmetrieachse: x = μ; Wendestellen: x_W = μ ± σ."
        }
      ],
      "simulationId": "normal",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 5: Wahrscheinlichkeit → 5: Verteilungen → 2/3",
          "command": "normCdf(a, b, mu, sigma) / invNorm(p, mu, sigma)",
          "syntax": "Gesuchte Größe kann auch μ oder σ sein (über nSolve)!",
          "sampleInput": "normCdf(490, 515, 500, 10)",
          "sampleOutput": "0.7745",
          "note": "Um σ so zu bestimmen, dass P(X<a)=p: nSolve(normCdf(-9E99, a, mu, s)=p, s)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "normCdf(a, b, mu, sigma) / invNorm(p, mu, sigma)",
          "syntax": "Gesuchte Größe kann auch μ oder σ sein (über nSolve)!",
          "sampleInput": "normCdf(490, 515, 500, 10)",
          "sampleOutput": "0.7745",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Symmetrieachse & Wendepunkte am Graphen ablesen",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Eine Normalverteilung besitzt die Dichtefunktion $\\varphi$ mit Erwartungswert $\\mu = 120$ und Wendepunkten bei $x_1 = 112$ und $x_2 = 128$. Geben Sie $\\sigma$ an und erklären Sie die Lage von $P(X \\ge 120)$.",
          "taskTex": "\\mu = 120, \\qquad x_{W} = 120 \\pm 8",
          "steps": [
            {
              "label": "1. Standardabweichung aus Wendepunktabstand",
              "tex": "x_W = \\mu \\pm \\sigma \\;\\Longrightarrow\\; \\sigma = 128 - 120 = 8"
            },
            {
              "label": "2. Symmetrie ausnutzen",
              "tex": "\\text{Da } \\varphi \\text{ achsensymmetrisch zu } x=\\mu \\text{ ist, gilt } P(X \\ge 120) = 0{,}5 = 50\\,\\%."
            }
          ],
          "answerTex": "\\sigma = 8, \\qquad P(X \\ge 120) = 50\\,\\%"
        },
        {
          "title": "Füllmenge einer Abfüllanlage (normCdf & invNorm)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Die Füllmenge von Saftflaschen ist normalverteilt mit $\\mu = 1005\\text{ ml}$ und $\\sigma = 8\\text{ ml}$. (a) Wie viel Prozent enthalten weniger als $1000\\text{ ml}$? (b) Welcher Wert wird von $95\\%$ aller Flaschen überschritten?",
          "taskTex": "\\begin{gathered} X \\sim N(1005;\\, 8^2), \\\\[6pt] P(X<1000), \\quad P(X\\ge c)=0{,}95 \\end{gathered}",
          "steps": [
            {
              "label": "1. Linker Tail P(X < 1000)",
              "tex": "P(X < 1000) = \\text{normCdf}(-\\infty, 1000, 1005, 8) \\approx 0{,}2660 = 26{,}6\\,\\%"
            },
            {
              "label": "2. Überschreitungswahrscheinlichkeit umformen",
              "tex": "P(X \\ge c) = 0{,}95 \\;\\Longleftrightarrow\\; P(X < c) = 0{,}05"
            },
            {
              "label": "3. Quantil bestimmen (invNorm arbeitet linksseitig!)",
              "tex": "c = \\text{invNorm}(0{,}05,\\, 1005,\\, 8) \\approx 991{,}84\\text{ ml}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "normCdf(-9E99, 1000, 1005, 8)",
                  "res": "0.265986"
                },
                {
                  "expr": "invNorm(0.05, 1005, 8)",
                  "res": "991.841"
                }
              ],
              "hint": "Wichtig: invNorm(flaeche, μ, σ) erwartet stets die Fläche LINKS vom gesuchten Wert!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Normal(1005, 8, 1000)",
                  "res": "0.266"
                },
                {
                  "expr": "InversNormal(1005, 8, 0.05)",
                  "res": "991.84"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "26{,}6\\,\\%, \\qquad c \\approx 991{,}8\\text{ ml}"
        },
        {
          "title": "Unbekannte Standardabweichung σ mit CAS bestimmen",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Bei einer Abfüllanlage mit $\\mu = 500\\text{ g}$ sollen höchstens $2\\%$ der Packungen weniger als $490\\text{ g}$ wiegen. Welche maximale Standardabweichung $\\sigma$ darf die Maschine haben?",
          "taskTex": "X \\sim N(500;\\, \\sigma^2), \\qquad P(X < 490) \\le 0{,}02",
          "steps": [
            {
              "label": "1. Standardisierung über z-Quantil",
              "tex": "z = \\text{invNorm}(0{,}02,\\, 0,\\, 1) \\approx -2{,}0537"
            },
            {
              "label": "2. Nach σ auflösen",
              "tex": "\\frac{490 - 500}{\\sigma} = -2{,}0537 \\;\\Longrightarrow\\; \\sigma = \\frac{10}{2{,}0537} \\approx 4{,}87\\text{ g}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "nSolve(normCdf(-9E99, 490, 500, s) = 0.02, s) | s>0",
                  "res": "s = 4.86914"
                },
                {
                  "expr": "-10 / invNorm(0.02, 0, 1)",
                  "res": "4.86914"
                }
              ],
              "hint": "Beide Wege (nSolve direkt auf normCdf oder z-Standardisierung) führen exakt zum gleichen Ergebnis!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "(490 - 500) / InversNormal(0, 1, 0.02)",
                  "res": "4.869"
                }
              ],
              "hint": "Gleiche Modellierung — syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\sigma_{\\max} \\approx 4{,}87\\text{ g}"
        }
      ]
    },
    {
      "id": "sto-moivre",
      "parent": "sto-normal",
      "level": 3,
      "category": "stochastik",
      "title": "Moivre-Laplace & Korrektur",
      "subtitle": "Binomial → Normalverteilung (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Für große Stichproben (Laplace-Bedingung $\\sigma > 3$) lässt sich die diskrete Binomialverteilung sehr genau durch die Normalverteilung mit $\\mu=np$ und $\\sigma=\\sqrt{np(1-p)}$ annähern.",
      "competencies": [
        "Laplace-Bedingung $\\sigma > 3$ prüfen",
        "Stetigkeitskorrektur $\\pm 0{,}5$ beim Übergang von Balken auf Flächen anwenden"
      ],
      "definitions": [
        {
          "term": "Stetigkeitskorrektur",
          "text": "Da jeder Balken bei $k$ von $k-0{,}5$ bis $k+0{,}5$ reicht, nähert man $P(a \\le X \\le b)$ durch $\\int_{a-0{,}5}^{b+0{,}5} \\varphi_{\\mu,\\sigma}(x)\\,dx$."
        }
      ],
      "formulas": [
        {
          "title": "Laplace-Bedingung & Näherung",
          "tex": "\\sigma = \\sqrt{np(1-p)} > 3 \\;\\Longrightarrow\\; P(a \\le X \\le b) \\approx \\text{normCdf}(a-0{,}5,\\; b+0{,}5,\\; np,\\; \\sigma)",
          "note": "Je größer σ, desto geringer ist der Unterschied mit/ohne ±0,5."
        }
      ],
      "simulationId": "binomial",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "normCdf mit Stetigkeitskorrektur",
          "command": "normCdf(a-0.5, b+0.5, n*p, sqrt(n*p*(1-p)))",
          "syntax": "Vergleich mit exaktem binomCdf",
          "sampleInput": "normCdf(45-0.5, 55+0.5, 50, sqrt(25))",
          "sampleOutput": "0.7287",
          "note": "Exakt wäre binomCdf(100,0.5,45,55) = 0.7287 — praktisch identisch!"
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "normCdf(a-0.5, b+0.5, n*p, sqrt(n*p*(1-p)))",
          "syntax": "Vergleich mit exaktem binomCdf",
          "sampleInput": "normCdf(45-0.5, 55+0.5, 50, sqrt(25))",
          "sampleOutput": "0.7287",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Binomialverteilung mit Moivre-Laplace & Stetigkeitskorrektur (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Bei einem fairen Münzwurf ($n = 400$, $p = 0{,}5$) wird die Anzahl $X$ von „Zahl“ betrachtet. Prüfen Sie die Laplace-Bedingung und vergleichen Sie die Näherung nach Moivre-Laplace (mit Stetigkeitskorrektur) für $P(190 \\le X \\le 210)$ mit dem exakten Binomialwert.",
          "steps": [
            {
              "label": "Laplace-Bedingung prüfen",
              "tex": "\\mu = 400\\cdot 0{,}5 = 200,\\qquad \\sigma = \\sqrt{400\\cdot 0{,}5\\cdot 0{,}5} = 10 > 3\\;\\checkmark"
            },
            {
              "label": "Normalapproximation vs. binomCdf",
              "tex": "\\text{Stetigkeitskorrektur: } \\int_{189{,}5}^{210{,}5}\\varphi_{200;10}(x)\\,dx \\approx 0{,}7063 \\;\\text{ vs. }\\; B_{400;0{,}5}(190\\le X\\le 210)\\approx 0{,}7063"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "normCdf(189.5, 210.5, 200, 10)",
                  "res": "0.706282"
                },
                {
                  "expr": "binomCdf(400, 0.5, 190, 210)",
                  "res": "0.706292"
                }
              ],
              "hint": "Bei p = 0,5 ist die Binomialverteilung exakt symmetrisch; die Abweichung beträgt nur 0,001 Prozentpunkte!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Normal(200, 10, 210.5) - Normal(200, 10, 189.5)",
                  "res": "0.7063"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\text{Näherung } 70{,}63\\,\\%,\\quad \\text{Exakt } 70{,}63\\,\\%"
        }
      ]
    },
    {
      "id": "sto-sigma",
      "parent": "sto-normal",
      "level": 3,
      "category": "stochastik",
      "title": "Sigma-Regeln",
      "subtitle": "68,3% · 95,4% · 99,7%-Umgebungen",
      "eaOnly": false,
      "hilfsmittelfrei": true,
      "summary": "Schnelle Wahrscheinlichkeitsabschätzungen um den Erwartungswert $\\mu$ für Normal- und (bei $\\sigma > 3$) Binomialverteilungen ohne ausführliche Rechnung.",
      "competencies": [
        "Die drei Sigma-Werte und $95\\%$-Faktor $1{,}96\\sigma$ im Kopf parat haben",
        "Prognoseintervalle und Ausschussanteile schnell bestimmen"
      ],
      "definitions": [
        {
          "term": "Symmetrische Prognoseintervalle",
          "text": "In $[\\mu - k\\sigma;\\, \\mu + k\\sigma]$ liegt unabhängig von $\\mu$ und $\\sigma$ bei jeder Normalverteilung stets derselbe Prozentsatz."
        }
      ],
      "formulas": [
        {
          "title": "Die drei Sigma-Regeln + 95%-Regel",
          "tex": "\\begin{gathered} [\\mu\\pm 1\\sigma]\\approx 68{,}3\\,\\%, \\\\[6pt] [\\mu\\pm 1{,}96\\sigma]\\approx 95{,}0\\,\\%,\\quad [\\mu\\pm 2\\sigma]\\approx 95{,}4\\,\\%,\\quad [\\mu\\pm 3\\sigma]\\approx 99{,}7\\,\\% \\end{gathered}",
          "note": "Im hilfsmittelfreien Teil A sehr beliebt!"
        }
      ],
      "simulationId": "normal",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "normCdf(-k, k, 0, 1)",
          "command": "normCdf(mu-k*sigma, mu+k*sigma, mu, sigma)",
          "syntax": "Über Standardnormalverteilung (0,1)",
          "sampleInput": "normCdf(-2, 2, 0, 1)",
          "sampleOutput": "0.9545",
          "note": "Merke für 90%: ±1.64σ; für 95%: ±1.96σ; für 99%: ±2.58σ."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "normCdf(mu-k*sigma, mu+k*sigma, mu, sigma)",
          "syntax": "Über Standardnormalverteilung (0,1)",
          "sampleInput": "normCdf(-2, 2, 0, 1)",
          "sampleOutput": "0.9545",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Zweiseitiges 95%- und 99%-Prognoseintervall angeben",
          "afb": 1,
          "hilfsmittelfrei": true,
          "task": "Eine normalverteilte Zufallsgröße hat $\\mu = 500$ und $\\sigma = 10$. Bestimmen Sie mithilfe der Sigma-Regeln das Intervall um $\\mu$, in dem rund $95{,}4\\,\\%$ (bzw. rund $68{,}3\\,\\%$) aller Werte liegen.",
          "steps": [
            {
              "label": "1-Sigma-Umgebung (ca. 68,3 %)",
              "tex": "[\\mu - \\sigma;\\, \\mu + \\sigma] = [490;\\, 510]"
            },
            {
              "label": "2-Sigma-Umgebung (ca. 95,4 %)",
              "tex": "[\\mu - 2\\sigma;\\, \\mu + 2\\sigma] = [480;\\, 520]"
            }
          ],
          "answerTex": "68{,}3\\,\\%: [490;\\,510],\\quad 95{,}4\\,\\%: [480;\\,520]"
        }
      ]
    },
    {
      "id": "sto-test-ein",
      "parent": "sto-statistik",
      "level": 3,
      "category": "stochastik",
      "title": "Einseitiger Hypothesentest",
      "subtitle": "Links- & rechtsseitiger Signifikanztest (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Überprüfung einer gerichteten Behauptung („ist gestiegen“ bzw. „ist gesunken“) bei vorgegebenem Signifikanzniveau $\\alpha$ (meist $5\\%$ oder $1\\%$).",
      "competencies": [
        "Null- und Gegenhypothese so aufstellen, dass der Fehler 1. Art kontrolliert wird",
        "Kritischen Wert $k$ und Annahme-/Verwerfungsbereich exakt bestimmen"
      ],
      "definitions": [
        {
          "term": "Hypothesenwahl-Regel",
          "text": "Das, was „bewiesen“ oder „kritisch aufgedeckt“ werden soll, kommt in die Gegenhypothese $H_1$; der Status quo bzw. Herstellerwert bildet $H_0$."
        }
      ],
      "formulas": [
        {
          "title": "Rechts- vs. Linksseitig",
          "tex": "\\begin{gathered} \\text{Rechtsseitig } (H_1: p>p_0):\\; P_{p_0}(X \\ge k) \\le \\alpha, \\\\[6pt] \\text{Linksseitig } (H_1: p<p_0):\\; P_{p_0}(X \\le k) \\le \\alpha \\end{gathered}",
          "note": "Tatsächliche Irrtumswahrscheinlichkeit α_eff am Ende immer mitangeben!"
        }
      ],
      "simulationId": "hyptest",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "binomCdf Tabelle oder nSolve",
          "command": "f(k):=binomCdf(n, p0, 0, k)  (linksseitig)",
          "syntax": "Im Calculator Werte testen oder im Tabellenfenster suchen",
          "sampleInput": "binomCdf(200, 0.25, 0, 39)",
          "sampleOutput": "0.0439",
          "note": "Bei k=39 ist P ≤ 0.05 (0.0439), bei k=40 wäre 0.0623 > 0.05 → Verwerfungsbereich [0; 39]."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "f(k):=binomCdf(n, p0, 0, k)  (linksseitig)",
          "syntax": "Im Calculator Werte testen oder im Tabellenfenster suchen",
          "sampleInput": "binomCdf(200, 0.25, 0, 39)",
          "sampleOutput": "0.0439",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Linksseitiger Signifikanztest (Wirksamkeit)",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Bisher lag die Fehlerquote bei $p_0 = 0{,}3$. Ein neues Verfahren soll sie senken ($H_1: p < 0{,}3$). Bei $n = 100$ Teilen und $\\alpha = 5\\%$ soll der Ablehnungsbereich bestimmt werden.",
          "taskTex": "H_0: p = 0{,}3, \\quad H_1: p < 0{,}3, \\quad n=100,\\; \\alpha=0{,}05",
          "steps": [
            {
              "label": "1. Verwerfungsbereich linksseitig ansetzen",
              "tex": "K = \\{0, 1, \\dots, k\\} \\quad\\text{mit } P_{0{,}3}(X \\le k) \\le 0{,}05"
            },
            {
              "label": "2. Werte um den Erwartungswert μ = 30 tabellieren",
              "tex": "\\begin{gathered} P_{0{,}3}(X \\le 21) \\approx 0{,}0307 \\le 0{,}05, \\\\[6pt] P_{0{,}3}(X \\le 22) \\approx 0{,}0506 > 0{,}05 \\end{gathered}"
            },
            {
              "label": "3. Entscheidungsregel formulieren",
              "tex": "\\begin{gathered} K = \\{0, \\dots, 21\\}, \\quad A = \\{22, \\dots, 100\\}, \\\\[6pt] \\alpha_{\\text{eff}} \\approx 3{,}07\\,\\% \\end{gathered}"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "binomCdf(100, 0.3, 0, 21)",
                  "res": "0.030715"
                },
                {
                  "expr": "binomCdf(100, 0.3, 0, 22)",
                  "res": "0.050563"
                }
              ],
              "hint": "Da 0,0506 knapp über 0,05 liegt, gehört 22 bereits zum Annahmebereich!"
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Binomial(100, 0.3, 21, true)",
                  "res": "0.0307"
                },
                {
                  "expr": "Binomial(100, 0.3, 22, true)",
                  "res": "0.0506"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} \\text{Ablehnungsbereich } K = \\{0, \\dots, 21\\} \\\\[6pt] (\\alpha_{\\text{eff}} \\approx 3{,}1\\,\\%) \\end{gathered}"
        },
        {
          "title": "Nullhypothese und Signifikanzniveau im Kontext begründen",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Ein Online-Händler wirbt damit, dass mindestens $90\\,\\%$ seiner Pakete pünktlich ankommen. Eine Verbraucherschutz-Organisation vermutet eine niedrigere Quote ($n=50$, $\\alpha=5\\,\\%$). Formulieren Sie $H_0$ und $H_1$ und begründen Sie die Wahl von $H_0$.",
          "steps": [
            {
              "label": "Hypothesen aufstellen",
              "tex": "H_0:\\; p \\ge 0{,}90 \\quad\\text{gegen}\\quad H_1:\\; p < 0{,}90 \\;\\;(\\text{linksseitiger Test})"
            },
            {
              "label": "Begründung über Fehler 1. Art",
              "tex": "\\text{Die Behauptung der vermuteten Abweichung steht in } H_1, \\text{ damit ein fälschlicher Vorwurf (Fehler 1. Art) auf } \\le 5\\,\\% \\text{ begrenzt bleibt.}"
            }
          ],
          "answerTex": "H_0: p\\ge 0{,}90,\\quad H_1: p<0{,}90"
        }
      ]
    },
    {
      "id": "sto-test-zwei",
      "parent": "sto-statistik",
      "level": 3,
      "category": "stochastik",
      "title": "Zweiseitiger Hypothesentest",
      "subtitle": "Abweichung in beide Richtungen (α/2) (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Testen der zweiseitigen Frage, ob sich ein Parameter $p$ gegenüber $p_0$ überhaupt verändert hat ($H_1: p \\neq p_0$), mit beidseitigem Verwerfungsbereich.",
      "competencies": [
        "Signifikanzniveau $\\alpha$ symmetrisch auf $\\frac{\\alpha}{2}$ pro Rand aufteilen",
        "Beidseitigen Verwerfungsbereich bestimmen"
      ],
      "definitions": [
        {
          "term": "Aufteilung des Signifikanzniveaus",
          "text": "Sowohl der linke als auch der rechte Verwerfungsrand darf jeweils maximal $\\frac{\\alpha}{2}$ Wahrscheinlichkeit unter $H_0$ tragen."
        }
      ],
      "formulas": [
        {
          "title": "Zweiseitige Verwerfungsränder",
          "tex": "\\begin{gathered} P_{p_0}(X \\le k_1) \\le \\frac{\\alpha}{2}, \\\\[6pt] P_{p_0}(X \\ge k_2) \\le \\frac{\\alpha}{2} \\end{gathered}",
          "note": "Schnelle Vorabschätzung der Grenzen über μ ± 1,96·σ (bei α=5%)."
        }
      ],
      "simulationId": "hyptest",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "binomCdf links + rechts",
          "command": "binomCdf(n, p0, 0, k1) <= alpha/2",
          "syntax": "Startschätzung: round(n*p0 - 1.96*sqrt(n*p0*(1-p0)))",
          "sampleInput": "binomCdf(200, 0.5, 0, 85)",
          "sampleOutput": "0.0200",
          "note": "Bei symmetrischem p0=0.5 gilt k2 = n - k1 (hier 115)."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "binomCdf(n, p0, 0, k1) <= alpha/2",
          "syntax": "Startschätzung: round(n*p0 - 1.96*sqrt(n*p0*(1-p0)))",
          "sampleInput": "binomCdf(200, 0.5, 0, 85)",
          "sampleOutput": "0.0200",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Zweiseitigen Hypothesentest auf α = 5 % durchführen (CAS)",
          "afb": 2,
          "hilfsmittelfrei": false,
          "task": "Eine Maschine produziert Schrauben mit bisherigem Ausschussanteil $p_0 = 0{,}10$. Nach einer Wartung soll an $n = 200$ Schrauben zweiseitig auf $\\alpha = 5\\,\\%$ ($2{,}5\\,\\%$ pro Rand) geprüft werden, ob sich der Anteil verändert hat. Bestimmen Sie den Ablehnungsbereich.",
          "steps": [
            {
              "label": "Linken Rand k1 suchen (P ≤ 0,025)",
              "tex": "P_{200;0{,}10}(X \\le 11) \\approx 0{,}0168 \\le 0{,}025,\\qquad P(X \\le 12) \\approx 0{,}0321 > 0{,}025 \\;\\Rightarrow\\; k_1 = 11"
            },
            {
              "label": "Rechten Rand k2 suchen (P ≤ 0,025)",
              "tex": "P_{200;0{,}10}(X \\ge 29) \\approx 0{,}0271 > 0{,}025,\\qquad P(X \\ge 30) \\approx 0{,}0163 \\le 0{,}025 \\;\\Rightarrow\\; k_2 = 30"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "binomCdf(200, 0.10, 0, 11)",
                  "res": "0.01679"
                },
                {
                  "expr": "binomCdf(200, 0.10, 0, 12)",
                  "res": "0.03205"
                },
                {
                  "expr": "binomCdf(200, 0.10, 29, 200)",
                  "res": "0.02709"
                },
                {
                  "expr": "binomCdf(200, 0.10, 30, 200)",
                  "res": "0.01633"
                }
              ],
              "hint": "Der Annahmebereich von H0 lautet A = {12, ..., 29}; die tatsächliche Irrtumswahrscheinlichkeit beträgt α_real ≈ 0,0168 + 0,0163 = 3,31 %."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "Summe(Folge(Binomial(200, 0.10, k, false), k, 0, 11))",
                  "res": "0.0168"
                },
                {
                  "expr": "1 - Summe(Folge(Binomial(200, 0.10, k, false), k, 0, 29))",
                  "res": "0.0163"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "K = \\{0,\\dots,11\\} \\cup \\{30,\\dots,200\\}"
        }
      ]
    },
    {
      "id": "sto-fehler",
      "parent": "sto-statistik",
      "level": 3,
      "category": "stochastik",
      "title": "Fehler 1. & 2. Art (α / β)",
      "subtitle": "Fehlentscheidungen & ihre Konsequenzen (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Einordnung und Berechnung der Irrtumswahrscheinlichkeiten: Irrtümliche Ablehnung einer wahren $H_0$ ($\\alpha$-Fehler) vs. irrtümliche Annahme einer falschen $H_0$ ($\\beta$-Fehler).",
      "competencies": [
        "Beide Fehlerarten im Sachzusammenhang präzise benennen und bewerten",
        "$\\beta$-Fehler für ein konkretes Alternativ-$p_1$ über den Annahmebereich berechnen"
      ],
      "definitions": [
        {
          "term": "Zielkonflikt zwischen α und β",
          "text": "Verkleinert man bei festem $n$ den Fehler 1. Art $\\alpha$, wird der Annahmebereich größer und dadurch steigt der Fehler 2. Art $\\beta$! Nur größeres $n$ senkt beide gleichzeitig."
        }
      ],
      "formulas": [
        {
          "title": "Definition von α- und β-Fehler",
          "tex": "\\begin{gathered} \\alpha = P_{p_0}(X \\in K), \\\\[6pt] \\beta(p_1) = P_{p_1}(X \\in A) \\end{gathered}",
          "note": "1 − β heißt Trennschärfe (Power) des Tests bei p1."
        }
      ],
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "binomCdf(n, p1, a_min, a_max)",
          "command": "binomCdf(n, p1, a_links, a_rechts)",
          "syntax": "Annahmebereich A mit der neuen Wahrscheinlichkeit p1 auswerten",
          "sampleInput": "binomCdf(100, 0.2, 22, 100)",
          "sampleOutput": "0.3460",
          "note": "Bei p1=0.20 und Annahmebereich [22;100] beträgt der β-Fehler 34,6%."
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "binomCdf(n, p1, a_links, a_rechts)",
          "syntax": "Annahmebereich A mit der neuen Wahrscheinlichkeit p1 auswerten",
          "sampleInput": "binomCdf(100, 0.2, 22, 100)",
          "sampleOutput": "0.3460",
          "note": "Alternativer Eingabeweg für GeoGebra CAS."
        }
      },
      "examples": [
        {
          "title": "Fehler 1. und 2. Art bei gegebener Entscheidungsregel (CAS)",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "Bei einem Medikamententest ($n = 100$) prüft man $H_0: p \\le 0{,}30$ gegen $H_1: p > 0{,}30$ mit dem Ablehnungsbereich $K = \\{39, \\dots, 100\\}$. Berechnen Sie $\\alpha$ sowie den Fehler 2. Art $\\beta$, falls die wahre Heilungsquote $p_1 = 0{,}45$ beträgt.",
          "steps": [
            {
              "label": "Fehler 1. Art unter p0 = 0,30",
              "tex": "\\alpha = P_{100;\\,0{,}30}(X \\ge 39) \\approx 0{,}0340 \\;(3{,}40\\,\\%)"
            },
            {
              "label": "Fehler 2. Art unter p1 = 0,45",
              "tex": "\\beta = P_{100;\\,0{,}45}(X \\le 38) \\approx 0{,}0951 \\;(9{,}51\\,\\%)"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "binomCdf(100, 0.30, 39, 100)",
                  "res": "0.03398"
                },
                {
                  "expr": "binomCdf(100, 0.45, 0, 38)",
                  "res": "0.09514"
                }
              ],
              "hint": "Je weiter der tatsächliche Wert p1 = 0,45 vom alten Wert 0,30 entfernt liegt, desto kleiner wird der Fehler 2. Art."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "1 - Summe(Folge(Binomial(100, 0.30, k, false), k, 0, 38))",
                  "res": "0.034"
                },
                {
                  "expr": "Summe(Folge(Binomial(100, 0.45, k, false), k, 0, 38))",
                  "res": "0.0951"
                }
              ],
              "hint": "Alternativer Lösungsweg für GeoGebra CAS."
            }
          },
          "answerTex": "\\alpha \\approx 3{,}40\\,\\%,\\quad \\beta \\approx 9{,}51\\,\\%"
        }
      ],
      "simulationId": "hyptest"
    },
    {
      "id": "sto-konfidenz",
      "parent": "sto-statistik",
      "level": 3,
      "category": "stochastik",
      "title": "Konfidenzintervalle",
      "subtitle": "Intervallschätzung unbekannter p (eA)",
      "eaOnly": true,
      "hilfsmittelfrei": false,
      "summary": "Rückschluss von einer relativen Häufigkeit $h$ in einer Stichprobe der Größe $n$ auf ein Vertrauensintervall für den wahren Parameter $p$ (meist zum Konfidenzniveau $95\\%$).",
      "competencies": [
        "Konfidenzintervall berechnen und sachgerecht interpretieren",
        "Mindeststichprobenumfang $n$ für eine gewünschte Intervallbreite bestimmen"
      ],
      "definitions": [
        {
          "term": "Korrekte Interpretation",
          "text": "Das Verfahren liefert bei Wiederholung in $95\\%$ aller Stichproben ein Intervall, das den wahren unbekannten Wert $p$ überdeckt."
        }
      ],
      "formulas": [
        {
          "title": "Näherungsformel (95%-Konfidenzintervall)",
          "tex": "\\begin{gathered} \\left[h - z\\sqrt{\\frac{h(1-h)}{n}};\\; h + z\\sqrt{\\frac{h(1-h)}{n}}\\right] \\\\[6pt] (z_{95\\%}=1{,}96,\\; z_{99\\%}=2{,}58) \\end{gathered}",
          "note": "Exakte Gleichung: |p − h| ≤ z·√(p(1−p)/n) quadratisch nach p lösen!"
        },
        {
          "title": "Maximaler Fehler & Stichprobenumfang",
          "tex": "\\begin{gathered} e \\le \\frac{z}{2\\sqrt{n}} \\;\\Longrightarrow\\; n \\ge \\left(\\frac{z}{2e}\\right)^2 \\\\[6pt] (\\text{Worst Case } p=0{,}5) \\end{gathered}",
          "note": "Vierfache Stichprobe halbiert die Intervallbreite."
        }
      ],
      "simulationId": "confidence",
      "cas": {
        "attribute": "casTool",
        "tiNspire": {
          "label": "TI-Nspire CX II-T CAS",
          "menu": "Menu → 7: Statistik → 7: Konfidenzintervalle → 5: 1-Anteil-z-Intervall",
          "command": "propZInt x, n, CLevel",
          "syntax": "Sowohl Näherung (propZInt) als auch exaktes solve() möglich!",
          "note": "solve((p-h)^2 = z^2*p*(1-p)/n, p) liefert die exakten quadratischen Grenzen!",
          "lines": [
            {
              "expr": "h:=0.62",
              "res": "Fertig"
            },
            {
              "expr": "n:=400",
              "res": "Fertig"
            },
            {
              "expr": "solve((p-h)^2 = 1.96^2*p*(1-p)/n, p)",
              "res": "p=0.5716 or p=0.6661"
            }
          ]
        },
        "geogebra": {
          "label": "GeoGebra CAS",
          "menu": "CAS-Ansicht / Eingabezeile",
          "command": "propZInt x, n, CLevel",
          "syntax": "Sowohl Näherung (propZInt) als auch exaktes solve() möglich!",
          "note": "Alternativer Eingabeweg für GeoGebra CAS.",
          "lines": [
            {
              "expr": "h:=0.62",
              "res": "Fertig"
            },
            {
              "expr": "n:=400",
              "res": "Fertig"
            },
            {
              "expr": "solve((p-h)^2 = 1.96^2*p*(1-p)/n, p)",
              "res": "p=0.5716 or p=0.6661"
            }
          ]
        }
      },
      "examples": [
        {
          "title": "Wahlumfrage: 95%-Konfidenzintervall bestimmen",
          "afb": 3,
          "hilfsmittelfrei": false,
          "task": "In einer Befragung von $n = 1000$ Wahlberechtigten sprechen sich $340$ für Vorschlag X aus ($h = 0{,}34$). Bestimmen Sie das $95\\%$-Konfidenzintervall für die wahre Zustimmung $p$ und den nötigen Stichprobenumfang für maximal $\\pm 2\\%$ Fehler.",
          "taskTex": "n=1000,\\quad h=0{,}34,\\quad z=1{,}96,\\quad e_{\\max}=0{,}02",
          "steps": [
            {
              "label": "1. Näherungsintervall berechnen",
              "tex": "e = 1{,}96\\cdot\\sqrt{\\frac{0{,}34\\cdot 0{,}66}{1000}} \\approx 0{,}0294 \\;\\Longrightarrow\\; [0{,}3106;\\; 0{,}3694]"
            },
            {
              "label": "2. Interpretation",
              "tex": "\\text{Zum 95\\%-Konfidenzniveau liegt der wahre Anteil zwischen } 31{,}1\\,\\% \\text{ und } 36{,}9\\,\\%."
            },
            {
              "label": "3. Nötiger Stichprobenumfang (Worst Case p=0,5)",
              "tex": "n \\ge \\left(\\frac{1{,}96}{2\\cdot 0{,}02}\\right)^2 = 49^2 = 2401"
            }
          ],
          "casSolution": {
            "attribute": "casSolution",
            "tiNspire": {
              "title": "TI-Nspire CX II-T CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "h:=0.34",
                  "res": "0.34"
                },
                {
                  "expr": "n:=1000",
                  "res": "1000"
                },
                {
                  "expr": "e:=1.96*sqrt(h*(1-h)/n)",
                  "res": "0.029359"
                },
                {
                  "expr": "{h - e, h + e}",
                  "res": "{0.310641, 0.369359}"
                },
                {
                  "expr": "(1.96 / (2*0.02))^2",
                  "res": "2401."
                }
              ],
              "hint": "Alternativ exakte quadratische Gleichung: solve((p-0.34)^2 = 1.96^2*p*(1-p)/1000, p) → {0.3113; 0.3699}."
            },
            "geogebra": {
              "title": "GeoGebra CAS · Eingabefenster",
              "lines": [
                {
                  "expr": "h := 0.34",
                  "res": "0.34"
                },
                {
                  "expr": "n := 1000",
                  "res": "1000"
                },
                {
                  "expr": "e := 1.96*sqrt(h*(1-h)/n)",
                  "res": "0.0294"
                },
                {
                  "expr": "{h-e, h+e}",
                  "res": "{0.3106, 0.3694}"
                }
              ],
              "hint": "Gleiche Modellierung – syntaxangepasst für GeoGebra."
            }
          },
          "answerTex": "\\begin{gathered} \\text{KI}_{95\\%} \\approx [31{,}1\\,\\%;\\; 36{,}9\\,\\%], \\\\[6pt] n \\ge 2401 \\end{gathered}"
        },
        {
          "title": "Einfluss von Stichprobenumfang & Sicherheit auf die Intervallbreite",
          "afb": 2,
          "hilfsmittelfrei": true,
          "task": "Erklären Sie ohne Rechnung, wie sich die Breite eines Konfidenzintervalls verändert, wenn a) der Stichprobenumfang $n$ vervierfacht wird und b) die Sicherheitswahrscheinlichkeit von $95\\,\\%$ auf $99\\,\\%$ erhöht wird.",
          "steps": [
            {
              "label": "Zu a) Faktor 1/√n in der halben Breite e",
              "tex": "e = z\\sqrt{\\frac{h(1-h)}{n}}:\\;\\; \\text{Vervierfachung von } n \\;\\Rightarrow\\; \\sqrt{4n}=2\\sqrt{n} \\;\\Rightarrow\\; \\text{Breite halbiert sich!}"
            },
            {
              "label": "Zu b) Größeres z bei 99 %",
              "tex": "z_{99\\,\\%}\\approx 2{,}58 > 1{,}96 = z_{95\\,\\%} \\;\\Rightarrow\\; \\text{Höhere Sicherheit erfordert ein breiteres Intervall.}"
            }
          ],
          "answerTex": "\\text{a) Breite halbiert sich};\\quad \\text{b) Intervall wird breiter}"
        }
      ]
    }
  );
})();
