(function () {
  'use strict';

  const MG = window.MatheGraph;
  const makeCasSol = MG.makeCasSol;

  MG.data.abiTasks = [
    /* =========================================================================
       ANALYSIS — TEIL A (RECHNERFREI, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-ana-a1',
      nodeIds: ['ana-ganzrational', 'ana-ableitung', 'ana-kurven', 'ana-stammfunktion'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Kubische Funktion, Extremstelle & Stammfunktion',
      intro: 'Gegeben ist die in $\\mathbb{R}$ definierte Funktion $f$ mit',
      introTex: String.raw`f(x) = \frac{1}{3}x^3 - 4x`,
      subtasks: [
        { label: 'a)', text: 'Zeigen Sie rechnerisch, dass $x = 2$ eine lokale Minimalstelle von $f$ ist.', be: 2, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie die Stammfunktion $F$ von $f$, deren Graph durch $P(0\\mid 5)$ verläuft, und begründen Sie ohne erneute Rechnung, dass $F$ für $x > 2\\sqrt{3}$ streng monoton steigend ist.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Ableitungen & Hinreichende Bedingung', tex: String.raw`f'(x) = x^2 - 4,\quad f'(2) = 2^2 - 4 = 0,\quad f''(x) = 2x,\quad f''(2) = 4 > 0 \;\Rightarrow\; \text{Tiefpunkt bei } x=2` },
        { label: 'Zu b) Stammfunktion & Konstante C', tex: String.raw`F(x) = \frac{1}{12}x^4 - 2x^2 + C,\quad F(0) = 5 \Rightarrow C = 5 \;\Rightarrow\; F(x) = \frac{1}{12}x^4 - 2x^2 + 5` },
        { label: 'Zu b) Monotoniebegründung über F\' = f', tex: String.raw`f(x) = \frac{1}{3}x(x^2 - 12) = 0 \Rightarrow x_1 = 0,\; x_{2,3} = \pm 2\sqrt{3}. \;\text{Für } x > 2\sqrt{3} \text{ gilt } F'(x) = f(x) > 0.` }
      ],
      casSolution: null,
      answerTex: String.raw`\text{Tiefpunkt bei } x=2;\quad F(x) = \frac{1}{12}x^4 - 2x^2 + 5,\; F'(x)=f(x)>0 \text{ für } x>2\sqrt{3}`
    },

    {
      id: 'abi-ana-a2',
      nodeIds: ['ana-exp', 'ana-regeln', 'ana-grenzwerte'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Produktfunktion mit e-Faktor: Grenzwerte & Hochpunkt',
      intro: 'Betrachtet wird die in $\\mathbb{R}$ definierte Funktion $g$ mit',
      introTex: String.raw`g(x) = (2x - 5)\cdot e^{-x}`,
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Nullstelle von $g$ sowie das Verhalten von $g(x)$ für $x \\to +\\infty$ und $x \\to -\\infty$.', be: 2, afb: 1 },
        { label: 'b)', text: 'Ermitteln Sie die Koordinaten des Hochpunkts des Graphen von $g$.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullstelle & Asymptotik', tex: String.raw`e^{-x}>0 \Rightarrow 2x-5=0 \Rightarrow x_0 = 2{,}5.\quad \lim_{x\to+\infty} g(x) = 0\;(\text{e-Faktor dominiert}),\quad \lim_{x\to-\infty} g(x) = -\infty` },
        { label: 'Zu b) Produkt- und Kettenregel', tex: String.raw`g'(x) = 2\cdot e^{-x} + (2x-5)\cdot (-e^{-x}) = (7 - 2x)\cdot e^{-x} = 0 \Rightarrow x_E = 3{,}5` },
        { label: 'Zu b) Zweite Ableitung & Hochpunkt', tex: String.raw`g''(x) = (2x - 9)e^{-x},\; g''(3{,}5) = -2e^{-3{,}5} < 0 \;\Rightarrow\; H\!\left(3{,}5 \,\middle|\, 2e^{-3{,}5}\right)` }
      ],
      casSolution: null,
      answerTex: String.raw`x_0 = 2{,}5;\;\; H\!\left(\tfrac{7}{2} \,\middle|\, 2e^{-3{,}5}\right)`
    },

    {
      id: 'abi-ana-a3',
      nodeIds: ['ana-ln', 'ana-umkehr', 'ana-regeln'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II',
      be: 5,
      title: 'Logarithmusfunktion, Umkehrfunktion & Ableitungssteigung',
      intro: 'Gegeben ist die Funktion $h$ mit $h(x) = 2\\ln(x - 1)$ für $x > 1$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Begründen Sie, dass $h$ umkehrbar ist, und bestimmen Sie die Gleichung der Umkehrfunktion $h^{-1}$ sowie deren Definitions- und Wertebereich.', be: 3, afb: 2 },
        { label: 'b)', text: 'Berechnen Sie die Tangentensteigung von $h$ an der Stelle $x = 2$ und schließen Sie ohne Ableiten von $h^{-1}$ auf den Wert $(h^{-1})\'(0)$.', be: 2, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Monotonie & Auflösen nach x', tex: String.raw`h'(x) = \frac{2}{x-1} > 0 \text{ für } x>1 \Rightarrow \text{streng monoton steigend}. \quad y = 2\ln(x-1) \Leftrightarrow e^{y/2} = x - 1 \Leftrightarrow h^{-1}(x) = e^{0{,}5x} + 1` },
        { label: 'Zu a) Definitions- und Wertebereich', tex: String.raw`D_{h^{-1}} = W_h = \mathbb{R}, \qquad W_{h^{-1}} = D_h = (1;\, \infty)` },
        { label: 'Zu b) Umkehrregel über Punktspiegelung', tex: String.raw`h(2) = 2\ln(1) = 0,\quad h'(2) = \frac{2}{2-1} = 2 \;\Rightarrow\; (h^{-1})'(0) = \frac{1}{h'(2)} = \frac{1}{2}` }
      ],
      casSolution: null,
      answerTex: String.raw`h^{-1}(x) = e^{0{,}5x}+1;\;\; (h^{-1})'(0) = \tfrac{1}{2}`
    },

    {
      id: 'abi-ana-a4',
      nodeIds: ['ana-trig', 'ana-hdi', 'ana-flaechen'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Trigonometrische Funktion, Symmetrie & exakter Flächeninhalt',
      intro: 'Gegeben ist die in $\\mathbb{R}$ definierte Funktion $p$ mit',
      introTex: String.raw`p(x) = 4\sin(2x)`,
      subtasks: [
        { label: 'a)', text: 'Geben Sie die Periode von $p$ an und begründen Sie ohne Rechnung, dass $\\int_0^\\pi p(x)\\,dx = 0$ gilt.', be: 2, afb: 2 },
        { label: 'b)', text: 'Berechnen Sie den Inhalt der Fläche, den der Graph von $p$ im Intervall $\\left[0;\\,\\frac{\\pi}{2}\\right]$ mit der $x$-Achse einschließt.', be: 3, afb: 1 }
      ],
      solutionSteps: [
        { label: 'Zu a) Periode & Punktsymmetrie', tex: String.raw`T = \frac{2\pi}{2} = \pi.\quad \text{Auf } [0;\pi] \text{ verläuft genau eine volle Periode (ober- und unterhalb gleich groß)} \Rightarrow \int_0^\pi p(x)\,dx = 0.` },
        { label: 'Zu b) Stammfunktion & Hauptsatz', tex: String.raw`P(x) = -2\cos(2x),\quad A = \int_0^{\pi/2} 4\sin(2x)\,dx = \Big[-2\cos(2x)\Big]_0^{\pi/2} = -2\cos(\pi) - (-2\cos(0)) = 2 + 2 = 4` }
      ],
      casSolution: null,
      answerTex: String.raw`T = \pi;\quad A = 4\text{ FE}`
    },

    {
      id: 'abi-ana-a5',
      nodeIds: ['ana-bestand', 'ana-integralfkt', 'ana-hdi'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Änderungsrate eines Beckens & Integralfunktion',
      intro: 'In einen anfangs leeren Wassertank fließt Wasser mit der momentanen Änderungsrate $r(t) = 6 - 2t$ (in $\\text{m}^3/\\text{h}$, $t \\ge 0$). Betrachtet wird die Integralfunktion $I_0(x) = \\int_0^x r(t)\\,dt$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Nullstelle von $r$ und erläutern Sie deren Bedeutung für den Wasserstand $I_0(x)$.', be: 2, afb: 2 },
        { label: 'b)', text: 'Berechnen Sie den Zeitpunkt $x > 0$, zu dem der Tank wieder leer ist ($I_0(x) = 0$), sowie die Wasserbilanz nach $5$ Stunden.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullstelle der Rate = Extremstelle des Bestands', tex: String.raw`r(t) = 6 - 2t = 0 \Rightarrow t = 3.\quad \text{Vorzeichenwechsel } + \to - \text{ von } I_0'(t)=r(t) \Rightarrow \text{maximaler Füllstand bei } t=3\,\text{h}.` },
        { label: 'Zu b) Integralfunktion explizit berechnen', tex: String.raw`I_0(x) = \int_0^x (6-2t)\,dt = \big[6t - t^2\big]_0^x = 6x - x^2 = x(6 - x)` },
        { label: 'Zu b) Nullstelle & Bilanz nach 5 Stunden', tex: String.raw`I_0(x)=0\;(x>0) \Rightarrow x = 6\,\text{h};\qquad I_0(5) = 30 - 25 = 5\,\text{m}^3` }
      ],
      casSolution: null,
      answerTex: String.raw`t_{\max}=3\,\text{h};\quad \text{wieder leer bei } x=6\,\text{h},\quad I_0(5)=5\,\text{m}^3`
    },

    {
      id: 'abi-ana-a6',
      nodeIds: ['ana-scharen', 'ana-steckbrief', 'ana-dgl'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 3,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Exponential-Funktionenschar: Parameter & Krümmung',
      intro: 'Gegeben ist die Schar der in $\\mathbb{R}$ definierten Funktionen $f_a$ mit $a > 0$ durch',
      introTex: String.raw`f_a(x) = a\cdot e^{2x} - 4x`,
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie den Parameter $a$ so, dass der Graph von $f_a$ an der Stelle $x = 0$ eine waagerechte Tangente besitzt.', be: 2, afb: 1 },
        { label: 'b)', text: 'Zeigen Sie, dass kein Graph der Schar eine Wendestelle besitzt, und geben Sie das Krümmungsverhalten an.', be: 3, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Bedingung für waagerechte Tangente', tex: String.raw`f_a'(x) = 2a\cdot e^{2x} - 4,\qquad f_a'(0) = 2a - 4 = 0 \;\Rightarrow\; a = 2` },
        { label: 'Zu b) Zweite Ableitung untersuchen', tex: String.raw`f_a''(x) = 4a\cdot e^{2x}.\quad \text{Da } a > 0 \text{ und } e^{2x} > 0 \text{ für alle } x\in\mathbb{R}, \text{ gilt stets } f_a''(x) > 0.` },
        { label: 'Zu b) Folgerung', tex: String.raw`f_a''(x)=0 \text{ hat keine Lösung} \Rightarrow \text{keine Wendestelle; alle Graphen sind überall streng linksgekrümmt (konvex).}` }
      ],
      casSolution: null,
      answerTex: String.raw`a = 2;\;\; f_a''(x) = 4ae^{2x} > 0 \;\forall x \in \mathbb{R}`
    },

    /* =========================================================================
       ANALYTISCHE GEOMETRIE & LINEARE ALGEBRA — TEIL A (RECHNERFREI, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-geo-a1',
      nodeIds: ['geo-grundlagen', 'geo-skalar', 'geo-lin-unabh'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 1,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Vektoren im Raum: Rechtwinkligkeit & Rechtecksergänzung',
      intro: 'Gegeben sind die Punkte $A(1\\mid 2\\mid 0)$, $B(5\\mid 2\\mid 3)$ und $C(1\\mid 6\\mid 0)$ im dreidimensionalen Koordinatensystem.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie die Seitenlängen $|\\overrightarrow{AB}|$ und $|\\overrightarrow{AC}|$ und weisen Sie nach, dass das Dreieck $ABC$ bei $A$ rechtwinklig ist.', be: 3, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie die Koordinaten eines Punkts $D$ so, dass $ABDC$ ein Rechteck ist, und berechnen Sie dessen Flächeninhalt.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Richtungsvektoren, Längen & Skalarprodukt', tex: String.raw`\overrightarrow{AB} = \begin{pmatrix}4\\0\\3\end{pmatrix},\; |\overrightarrow{AB}| = \sqrt{4^2+0^2+3^2}=5;\;\; \overrightarrow{AC} = \begin{pmatrix}0\\4\\0\end{pmatrix},\; |\overrightarrow{AC}|=4;\;\; \overrightarrow{AB}\cdot\overrightarrow{AC} = 0+0+0 = 0` },
        { label: 'Zu b) Vektoraddition & Flächeninhalt', tex: String.raw`\overrightarrow{OD} = \overrightarrow{OB} + \overrightarrow{AC} = \begin{pmatrix}5\\2\\3\end{pmatrix} + \begin{pmatrix}0\\4\\0\end{pmatrix} = \begin{pmatrix}5\\6\\3\end{pmatrix};\qquad A = |\overrightarrow{AB}|\cdot|\overrightarrow{AC}| = 5\cdot 4 = 20\text{ FE}` }
      ],
      casSolution: null,
      answerTex: String.raw`D(5\mid 6\mid 3),\quad A = 20\text{ FE}`
    },

    {
      id: 'abi-geo-a2',
      nodeIds: ['geo-geraden', 'geo-lage-gg', 'geo-lin-unabh'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Geradenschar: Punktprobe & Nachweis der Identität',
      intro: 'Für jede reelle Zahl $t \\in \\mathbb{R}$ ist die Gerade $g_t$ gegeben durch',
      introTex: String.raw`g_t:\; \vec{x} = \begin{pmatrix} 2 + t \\ -1 + 2t \\ 4 - t \end{pmatrix} + r \cdot \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}, \quad r \in \mathbb{R}`,
      subtasks: [
        { label: 'a)', text: 'Weisen Sie nach, dass der Koordinatenursprung $O(0\\mid 0\\mid 0)$ für keinen Wert von $t$ auf der Geraden $g_t$ liegt.', be: 2, afb: 2 },
        { label: 'b)', text: 'Beurteilen Sie die Behauptung: „Für je zwei Werte $t_1, t_2 \\in \\mathbb{R}$ sind die Geraden $g_{t_1}$ und $g_{t_2}$ identisch.“', be: 3, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullvektor einsetzen', tex: String.raw`\text{I: } 2+t+r = 0 \Rightarrow t+r = -2;\quad \text{III: } 4-t-r = 0 \Rightarrow t+r = 4 \quad\text{(Widerspruch!)}` },
        { label: 'Zu b) Stützvektor in Abhängigkeit von t umschreiben', tex: String.raw`\begin{pmatrix}2+t\\-1+2t\\4-t\end{pmatrix} = \begin{pmatrix}2\\-1\\4\end{pmatrix} + t\cdot\begin{pmatrix}1\\2\\-1\end{pmatrix} \in g_0` },
        { label: 'Zu b) Richtungsvektoren sind gleich', tex: String.raw`\text{Alle Geraden } g_t \text{ haben denselben Richtungsvektor } \vec{u} \text{ und denselben Aufpunkt } P_t \in g_0 \Rightarrow \text{Aussage ist wahr!}` }
      ],
      casSolution: null,
      answerTex: String.raw`\text{a) Widerspruch } t+r=-2 \text{ vs. } 4;\;\; \text{b) Wahr, alle } g_t \text{ sind identisch mit } g_0`
    },

    {
      id: 'abi-geo-a3',
      nodeIds: ['geo-normalen', 'geo-ebenen-param', 'geo-ebenen-koord'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Ebenengleichung aus drei Punkten & parallele Ursprungsebene',
      intro: 'Durch die Punkte $P(2\\mid 0\\mid 1)$, $Q(4\\mid 2\\mid 1)$ und $R(2\\mid 1\\mid 3)$ ist eine Ebene $E$ eindeutig festgelegt.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie eine Koordinatengleichung der Ebene $E$.', be: 3, afb: 1 },
        { label: 'b)', text: 'Untersuchen Sie, ob $S(5\\mid 2\\mid -1)$ in $E$ liegt, und geben Sie eine Gleichung der zu $E$ parallelen Ebene $E^*$ durch den Ursprung an.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Spannvektoren & Kreuzprodukt', tex: String.raw`\overrightarrow{PQ} = \begin{pmatrix}2\\2\\0\end{pmatrix},\; \overrightarrow{PR} = \begin{pmatrix}0\\1\\2\end{pmatrix},\; \vec{n} = \overrightarrow{PQ}\times\overrightarrow{PR} = \begin{pmatrix}4\\-4\\2\end{pmatrix} = 2\begin{pmatrix}2\\-2\\1\end{pmatrix}` },
        { label: 'Zu a) Koordinatenform über P(2|0|1)', tex: String.raw`E:\; 2x_1 - 2x_2 + x_3 = 2\cdot 2 - 2\cdot 0 + 1 = 5` },
        { label: 'Zu b) Punktprobe & Parallelebene', tex: String.raw`2\cdot 5 - 2\cdot 2 + (-1) = 10 - 4 - 1 = 5 \Rightarrow S \in E;\qquad E^*:\; 2x_1 - 2x_2 + x_3 = 0` }
      ],
      casSolution: null,
      answerTex: String.raw`E:\; 2x_1 - 2x_2 + x_3 = 5;\;\; S \in E;\;\; E^*:\; 2x_1 - 2x_2 + x_3 = 0`
    },

    {
      id: 'abi-geo-a4',
      nodeIds: ['geo-spuren', 'geo-lage-ee', 'geo-ebenen-koord'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Ebenenschar: Spurpunkte & Ausschluss der Parallelität',
      intro: 'Betrachtet wird für $a \\in \\mathbb{R}$ die Ebenenschar $E_a$:',
      introTex: String.raw`E_a:\; a x_1 + (3 - a)x_2 + 2x_3 = 6`,
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Spurpunkte von $E_3$ und beschreiben Sie die besondere Lage von $E_3$ im Koordinatensystem.', be: 2, afb: 2 },
        { label: 'b)', text: 'Weisen Sie nach, dass keine zwei verschiedenen Ebenen der Schar zueinander parallel sind.', be: 3, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Ebene E_3 einsetzen', tex: String.raw`E_3:\; 3x_1 + 2x_3 = 6 \;\Rightarrow\; S_1(2\mid 0\mid 0),\; S_3(0\mid 0\mid 3),\; \text{kein } S_2 \Rightarrow E_3 \parallel x_2\text{-Achse}.` },
        { label: 'Zu b) Normalenvektoren auf Kollinearität prüfen', tex: String.raw`\vec{n}_a = \begin{pmatrix}a\\3-a\\2\end{pmatrix},\quad \vec{n}_b = \begin{pmatrix}b\\3-b\\2\end{pmatrix}.\quad \vec{n}_a = k\cdot\vec{n}_b \;\Rightarrow\; \text{aus 3. Koord.: } 2 = 2k \Rightarrow k=1` },
        { label: 'Zu b) Folgerung', tex: String.raw`\text{Mit } k=1 \text{ folgt aus 1. Koordinate } a = b. \text{ Für } a\neq b \text{ sind } \vec{n}_a, \vec{n}_b \text{ nie kollinear} \Rightarrow \text{nie parallel.}` }
      ],
      casSolution: null,
      answerTex: String.raw`S_1(2\mid0\mid0),\; S_3(0\mid0\mid3),\; E_3 \parallel x_2\text{-Achse};\quad k=1 \Rightarrow a=b`
    },

    {
      id: 'abi-geo-a5',
      nodeIds: ['geo-abst-pe', 'geo-lage-ge', 'geo-winkel'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Hessesche Normalenform, Abstand & Lotfußpunkt',
      intro: 'Gegeben sind die Ebene $E: 2x_1 + x_2 - 2x_3 = 9$ und der Punkt $P(5\\mid 4\\mid -2)$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie mithilfe der Hesseschen Normalenform den Abstand des Punkts $P$ von der Ebene $E$.', be: 2, afb: 1 },
        { label: 'b)', text: 'Ermitteln Sie die Koordinaten des Lotfußpunkts $F$ von $P$ auf $E$.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Betrag des Normalenvektors & HNF', tex: String.raw`\vec{n} = \begin{pmatrix}2\\1\\-2\end{pmatrix},\; |\vec{n}| = \sqrt{4+1+4} = 3,\quad d(P,E) = \frac{|2\cdot 5 + 1\cdot 4 - 2\cdot(-2) - 9|}{3} = \frac{|10+4+4-9|}{3} = 3` },
        { label: 'Zu b) Lotgerade aufstellen und in E einsetzen', tex: String.raw`l:\; \vec{x} = \begin{pmatrix}5\\4\\-2\end{pmatrix} + t\begin{pmatrix}2\\1\\-2\end{pmatrix} \;\text{in } E:\; 2(5+2t)+(4+t)-2(-2-2t)=9 \Leftrightarrow 18+9t=9 \Rightarrow t=-1` },
        { label: 'Zu b) Lotfußpunkt F', tex: String.raw`\overrightarrow{OF} = \begin{pmatrix}5\\4\\-2\end{pmatrix} - \begin{pmatrix}2\\1\\-2\end{pmatrix} = \begin{pmatrix}3\\3\\0\end{pmatrix} \;\Rightarrow\; F(3\mid 3\mid 0)` }
      ],
      casSolution: null,
      answerTex: String.raw`d(P,E) = 3;\quad F(3\mid 3\mid 0)`
    },

    {
      id: 'abi-geo-a6',
      nodeIds: ['geo-gauss', 'geo-matrizen-op', 'geo-grenzmatrix'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Stochastische Matrix, Zustandsvektor & Fixvektor',
      intro: 'Ein Zustandswechsel zwischen zwei Tarifen $A$ und $B$ wird durch die Matrix $M$ und den Startvektor $\\vec{v}_0$ beschrieben:',
      introTex: String.raw`M = \begin{pmatrix} 0{,}6 & 0{,}2 \\ 0{,}4 & 0{,}8 \end{pmatrix}, \qquad \vec{v}_0 = \begin{pmatrix} 100 \\ 50 \end{pmatrix}`,
      subtasks: [
        { label: 'a)', text: 'Begründen Sie, dass $M$ eine stochastische Matrix ist, und berechnen Sie die Verteilung $\\vec{v}_1$ nach einem Schritt.', be: 2, afb: 1 },
        { label: 'b)', text: 'Ermitteln Sie mithilfe eines linearen Gleichungssystems die stationäre Grenzverteilung $\\vec{g} = \\begin{pmatrix}x\\\\y\\end{pmatrix}$ mit $x + y = 1$.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Stochastische Matrix & M * v_0', tex: String.raw`\text{Alle Einträge } \ge 0,\; \text{Spaltensummen } 0{,}6+0{,}4=1 \text{ und } 0{,}2+0{,}8=1.\quad \vec{v}_1 = M\vec{v}_0 = \begin{pmatrix}60+10\\40+40\end{pmatrix} = \begin{pmatrix}70\\80\end{pmatrix}` },
        { label: 'Zu b) Fixpunktgleichung & Gauß-Schritt', tex: String.raw`0{,}6x + 0{,}2y = x \Leftrightarrow -0{,}4x + 0{,}2y = 0 \Leftrightarrow y = 2x.\quad \text{Mit } x+y=1:\; 3x = 1 \Rightarrow x = \frac{1}{3},\; y = \frac{2}{3}` }
      ],
      casSolution: null,
      answerTex: String.raw`\vec{v}_1 = \begin{pmatrix}70\\80\end{pmatrix};\quad \vec{g} = \begin{pmatrix}\frac{1}{3}\\[4pt]\frac{2}{3}\end{pmatrix}`
    },

    /* =========================================================================
       STOCHASTIK — TEIL A (RECHNERFREI, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-sto-a1',
      nodeIds: ['sto-laplace', 'sto-kombinatorik', 'sto-zufall'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Urnenziehung ohne Zurücklegen & faires Gewinnspiel',
      intro: 'In einer Urne befinden sich $3$ rote und $5$ blaue Kugeln. Es werden nacheinander $2$ Kugeln ohne Zurücklegen gezogen.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie die Wahrscheinlichkeit dafür, dass genau eine der beiden gezogenen Kugeln rot ist.', be: 2, afb: 1 },
        { label: 'b)', text: 'Bei einem Spiel beträgt der Einsatz $3\\,\\text{€}$. Werden $2$ rote Kugeln gezogen, erhält man $a\\,\\text{€}$ Auszahlung, sonst nichts. Bestimmen Sie $a$ für ein faires Spiel.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Pfadregel (oder Hypergeometrisch)', tex: String.raw`P(\text{genau 1 rot}) = P(RB)+P(BR) = \frac{3}{8}\cdot\frac{5}{7} + \frac{5}{8}\cdot\frac{3}{7} = \frac{30}{56} = \frac{15}{28}` },
        { label: 'Zu b) Wahrscheinlichkeit für 2 rote & Erwartungswert', tex: String.raw`P(RR) = \frac{3}{8}\cdot\frac{2}{7} = \frac{6}{56} = \frac{3}{28}.\quad E(\text{Gewinn}) = a\cdot\frac{3}{28} - 3 = 0 \;\Rightarrow\; a = \frac{3\cdot 28}{3} = 28\,\text{€}` }
      ],
      casSolution: null,
      answerTex: String.raw`P(\text{genau 1 rot}) = \frac{15}{28};\quad a = 28\,\text{€}`
    },

    {
      id: 'abi-sto-a2',
      nodeIds: ['sto-bedingt', 'sto-bayes', 'sto-unabh'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Vierfeldertafel, bedingte Wahrscheinlichkeit & Unabhängigkeit',
      intro: 'Für zwei Ereignisse $A$ und $B$ eines Zufallsexperiments gilt $P(A) = 0{,}4$, $P(B) = 0{,}5$ sowie $P(A \\cap B) = 0{,}25$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Erstellen Sie eine vollständig ausgefüllte Vierfeldertafel und bestimmen Sie die bedingten Wahrscheinlichkeiten $P_B(A)$ und $P_{\\overline{B}}(A)$.', be: 3, afb: 1 },
        { label: 'b)', text: 'Untersuchen Sie, ob $A$ und $B$ stochastisch unabhängig sind, und geben Sie an, wie groß $P(A \\cap B)$ bei gleichen Randwahrscheinlichkeiten für Unabhängigkeit sein müsste.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Vierfeldertafel & bedingte Wahrscheinlichkeiten', tex: String.raw`P(A\cap\overline{B}) = 0{,}15,\; P(\overline{A}\cap B) = 0{,}25,\; P(\overline{A}\cap\overline{B}) = 0{,}35 \;\Rightarrow\; P_B(A) = \frac{0{,}25}{0{,}5} = 0{,}5,\quad P_{\overline{B}}(A) = \frac{0{,}15}{0{,}5} = 0{,}3` },
        { label: 'Zu b) Unabhängigkeitsprüfung', tex: String.raw`P(A)\cdot P(B) = 0{,}4\cdot 0{,}5 = 0{,}20 \neq 0{,}25 = P(A\cap B) \;\Rightarrow\; \text{abhängig! Für Unabhängigkeit müsste } P(A\cap B)=0{,}20 \text{ gelten.}` }
      ],
      casSolution: null,
      answerTex: String.raw`P_B(A)=0{,}5,\; P_{\overline{B}}(A)=0{,}3;\quad \text{abhängig (da } 0{,}25\neq 0{,}20\text{)}`
    },

    {
      id: 'abi-sto-a3',
      nodeIds: ['sto-bernoulli', 'sto-kombinatorik'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 3,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Parameterbestimmung einer Binomialverteilung ohne Rechner',
      intro: 'Eine Zufallsgröße $X$ ist binomialverteilt mit den Parametern $n \\in \\mathbb{N}$ und $p \\in (0;1)$. Bekannt ist, dass $P(X = 1) = 9 \\cdot P(X = 0)$ gilt und der Erwartungswert $E(X) = 6$ beträgt.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Leiten Sie aus den gegebenen Informationen her, dass $p = \\frac{1}{3}$ gilt.', be: 3, afb: 3 },
        { label: 'b)', text: 'Berechnen Sie den Parameter $n$ sowie die Varianz $V(X)$.', be: 2, afb: 1 }
      ],
      solutionSteps: [
        { label: 'Zu a) Bernoulli-Formeln einsetzen', tex: String.raw`n\cdot p\cdot (1-p)^{n-1} = 9\cdot (1-p)^n \;\Big|\; :(1-p)^{n-1} \;\Leftrightarrow\; n\cdot p = 9(1-p)` },
        { label: 'Zu a) E(X) = n·p = 6 nutzen', tex: String.raw`6 = 9(1-p) \Leftrightarrow 1 - p = \frac{6}{9} = \frac{2}{3} \;\Rightarrow\; p = \frac{1}{3}` },
        { label: 'Zu b) Stichprobenumfang n & Varianz V(X)', tex: String.raw`n\cdot \frac{1}{3} = 6 \Rightarrow n = 18;\qquad V(X) = n\cdot p\cdot (1-p) = 6\cdot \frac{2}{3} = 4` }
      ],
      casSolution: null,
      answerTex: String.raw`p = \frac{1}{3},\quad n = 18,\quad V(X) = 4`
    },

    {
      id: 'abi-sto-a4',
      nodeIds: ['sto-dichte', 'sto-gauss'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II',
      be: 5,
      title: 'Stetige Zufallsgröße: Dichtefunktion normieren & auswerten',
      intro: 'Eine stetige Zufallsgröße $X$ besitzt auf dem Intervall $[-2;\\, 2]$ die Wahrscheinlichkeitsdichte $f(x) = c\\cdot (4 - x^2)$ und außerhalb davon $f(x) = 0$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Konstante $c > 0$ so, dass $f$ eine gültige Dichtefunktion ist.', be: 3, afb: 2 },
        { label: 'b)', text: 'Begründen Sie ohne Integralrechnung, dass $E(X) = 0$ gilt, und berechnen Sie $P(-1 \\le X \\le 1)$.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Normierungsbedingung Integral = 1', tex: String.raw`\int_{-2}^{2} c(4-x^2)\,dx = 2c\Big[4x - \frac{1}{3}x^3\Big]_0^2 = 2c\left(8 - \frac{8}{3}\right) = \frac{32}{3}c = 1 \;\Rightarrow\; c = \frac{3}{32}` },
        { label: 'Zu b) Achsensymmetrie & Intervallwahrscheinlichkeit', tex: String.raw`f(-x)=f(x) \text{ (achsensymmetrisch zu } 0) \Rightarrow E(X)=0;\quad P(-1\le X\le 1) = \frac{3}{16}\Big[4x-\frac{1}{3}x^3\Big]_0^1 = \frac{3}{16}\cdot\frac{11}{3} = \frac{11}{16}` }
      ],
      casSolution: null,
      answerTex: String.raw`c = \frac{3}{32},\quad E(X)=0,\quad P(-1\le X\le 1)=\frac{11}{16}`
    },

    {
      id: 'abi-sto-a5',
      nodeIds: ['sto-sigma', 'sto-moivre', 'sto-gauss'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Normalverteilung, Sigma-Regeln & Form der Glockenkurve',
      intro: 'Eine normalverteilte Zufallsgröße $X$ hat den Erwartungswert $\\mu = 80$ und die Standardabweichung $\\sigma = 5$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Geben Sie mithilfe der Sigma-Regeln Näherungswerte für $P(75 \\le X \\le 85)$ und $P(X > 90)$ an.', be: 3, afb: 1 },
        { label: 'b)', text: 'Beschreiben Sie, wie sich der Graph der Dichtefunktion von $X$ verändert, wenn bei unverändertem $\\mu = 80$ die Standardabweichung auf $\\sigma^* = 2{,}5$ halbiert wird.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) 1-Sigma- und 2-Sigma-Umgebung', tex: String.raw`[\mu-\sigma;\,\mu+\sigma] = [75;\,85] \Rightarrow P(75\le X\le 85) \approx 68{,}3\,\%` },
        { label: 'Zu a) Oberes Tail außerhalb [70; 90]', tex: String.raw`P(\mu-2\sigma \le X \le \mu+2\sigma) \approx 95{,}4\,\% \;\Rightarrow\; P(X>90) \approx \frac{100\,\% - 95{,}4\,\%}{2} = 2{,}3\,\%` },
        { label: 'Zu b) Höhe & Breite der Gauß-Glocke', tex: String.raw`\text{Halbierung von } \sigma \Rightarrow \text{Schmalere Glocke, Maximum bei } x=80 \text{ verdoppelt sich auf } \frac{1}{2{,}5\sqrt{2\pi}} \text{ (Fläche bleibt } 1\text{).}` }
      ],
      casSolution: null,
      answerTex: String.raw`P(75\le X\le 85)\approx 68{,}3\,\%,\quad P(X>90)\approx 2{,}3\,\%`
    },

    {
      id: 'abi-sto-a6',
      nodeIds: ['sto-test-ein', 'sto-fehler', 'sto-test-zwei'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Hypothesentest: Fehler 1. & 2. Art konzeptionell deuten',
      intro: 'Ein Lieferant garantiert, dass der Ausschussanteil höchstens $20\\,\\%$ beträgt; eine Kritikerin vermutet jedoch genau den gegenteiligen Fall oder prüft bei einer anderen Produktion $H_0: p \\ge 0{,}20$ gegen $H_1: p < 0{,}20$ mit Stichprobe $n = 60$ und Ablehnungsbereich $K = \\{0, 1, \\dots, 8\\}$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Beschreiben Sie für diesen linksseitigen Test inhaltlich den Fehler 1. Art und den Fehler 2. Art am Beispiel einer Qualitätsverbesserung auf unter $20\\,\\%$ Ausschuss.', be: 3, afb: 2 },
        { label: 'b)', text: 'Begründen Sie ohne Rechnung, wie sich eine Verkleinerung des Ablehnungsbereichs auf $K^* = \\{0, 1, \\dots, 6\\}$ auf die Fehlerwahrscheinlichkeiten $\\alpha$ und $\\beta$ auswirkt.', be: 2, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Definition von α und β im Kontext', tex: String.raw`\text{Fehler 1. Art } (\alpha): H_0\;(p\ge 0{,}20) \text{ trifft zu, wird aber abgelehnt (man hält den Ausschuss fälschlich für verbessert).}` },
        { label: 'Zu a) Fehler 2. Art', tex: String.raw`\text{Fehler 2. Art } (\beta): H_0 \text{ ist falsch } (p < 0{,}20), \text{ wird aber nicht abgelehnt (echte Verbesserung bleibt unentdeckt).}` },
        { label: 'Zu b) Gegenläufigkeit von α und β', tex: String.raw`K^* \subset K \;\Rightarrow\; \text{seltener ablehnen } \Rightarrow \alpha \text{ sinkt, aber die Nichtablehnungswahrscheinlichkeit } \beta \text{ steigt.}` }
      ],
      casSolution: null,
      answerTex: String.raw`K^*\subset K \;\Rightarrow\; \alpha \text{ sinkt,}\;\; \beta \text{ steigt}`
    },

    /* =========================================================================
       ANALYSIS — TEIL B (MIT HILFSMITTELN / CAS, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-ana-b1',
      nodeIds: ['ana-ganzrational', 'ana-kurven', 'ana-extremwert', 'ana-flaechen'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Brückenbogen: Profilanalyse, Querschnitt & maximales Durchfahrtstor',
      intro: 'Das innere Bogenprofil einer modernen Fußgänger- und Radbrücke wird für $-4 \\le x \\le 4$ durch die Funktion $f$ modelliert ($x$ und $f(x)$ in Metern, $x$-Achse als Fahrbahn):',
      introTex: String.raw`f(x) = -0{,}01x^4 - 0{,}09x^2 + 4`,
      subtasks: [
        { label: 'a)', text: 'Zeigen Sie, dass der Bogen genau bei $x = -4$ und $x = 4$ auf der Fahrbahn aufsetzt, und berechnen Sie den Neigungswinkel, unter dem der Bogen dort auf die $x$-Achse trifft.', be: 4, afb: 1 },
        { label: 'b)', text: 'Berechnen Sie die Querschnittsfläche unter dem gesamten Bogen.', be: 3, afb: 2 },
        { label: 'c)', text: 'In den Bogen soll symmetrisch zur $y$-Achse ein rechteckiges Durchfahrtstor der Eckpunkte $(-u\\mid 0)$, $(u\\mid 0)$, $(u\\mid f(u))$ und $(-u\\mid f(u))$ mit $0 < u < 4$ eingepasst werden. Bestimmen Sie $u$, Breite, Höhe und den maximal möglichen Flächeninhalt dieses Tors.', be: 6, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullstellen & Schnittwinkel', tex: String.raw`f(\pm 4) = -0{,}01\cdot 256 - 0{,}09\cdot 16 + 4 = -2{,}56 - 1{,}44 + 4 = 0;\quad f'(4) = -3{,}28 \Rightarrow \alpha = \arctan(3{,}28) \approx 73{,}04^\circ` },
        { label: 'Zu b) Bestimmtes Integral', tex: String.raw`A_{\text{Bogen}} = \int_{-4}^{4} f(x)\,dx = 24{,}064\,\text{m}^2` },
        { label: 'Zu c) Zielfunktion & Maximum', tex: String.raw`R(u) = 2u\cdot f(u) = -0{,}02u^5 - 0{,}18u^3 + 8u,\quad R'(u)=0 \Rightarrow u \approx 2{,}58\,\text{m} \;\Rightarrow\; b = 2u \approx 5{,}15\,\text{m},\; h \approx 2{,}96\,\text{m},\; R_{\max} \approx 15{,}26\,\text{m}^2` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'f(x):=-0.01*x^4-0.09*x^2+4', res: 'Fertig' },
          { expr: 'solve(f(x)=0, x)', res: 'x=-4 or x=4' },
          { expr: 'integral(f(x), x, -4, 4)', res: '24.064' },
          { expr: 'R(u):=2*u*f(u)', res: 'Fertig' },
          { expr: 'fMax(R(u), u) | 0<u<4', res: 'u = 2.57738' },
          { expr: 'R(2.57738)', res: '15.2625' }
        ],
        'Das Vorzeichen von f\'(4) liefert das Gefälle; der spitze Auftreffwinkel folgt aus arctan(|f\'(4)|) ≈ 73,04°.',
        [
          { expr: 'f(x):=-0.01*x^4-0.09*x^2+4', res: 'definiert' },
          { expr: 'Löse(f(x)=0, x)', res: '{x = -4, x = 4}' },
          { expr: 'Integral(f, -4, 4)', res: '24.064' },
          { expr: 'R(u):=2*u*f(u)', res: 'definiert' },
          { expr: 'Extremum(R, 0, 4)', res: '(2.58, 15.26)' }
        ]
      ),
      answerTex: String.raw`\alpha \approx 73{,}04^\circ;\;\; A_{\text{Bogen}} = 24{,}064\,\text{m}^2;\;\; R_{\max} \approx 15{,}26\,\text{m}^2 \text{ bei } u \approx 2{,}58\,\text{m}`
    },

    {
      id: 'abi-ana-b2',
      nodeIds: ['ana-exp', 'ana-scharen', 'ana-kurven', 'ana-grenzwerte'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Medikamentenschar: Hochpunkte, Ortskurve & Wirkdauer',
      intro: 'Die Wirkstoffkonzentration eines Medikaments im Blut nach Einnahme wird für $t \\ge 0$ (in Stunden) und einen Abbauparameter $k > 0$ durch $c_k(t) = 20t\\cdot e^{-kt}$ (in $\\text{mg}/\\text{l}$) modelliert.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie den Grenzwert $\\lim_{t\\to\\infty} c_k(t)$ sowie die Koordinaten des Hochpunkts $H_k$ in Abhängigkeit von $k$.', be: 4, afb: 2 },
        { label: 'b)', text: 'Ermitteln Sie die Gleichung der Ortskurve, auf der alle Hochpunkte $H_k$ für $k > 0$ liegen.', be: 3, afb: 3 },
        { label: 'c)', text: 'Für einen Patienten gilt $k = 0{,}5$. Berechnen Sie die Wendestelle von $c_{0,5}$ sowie die Zeitspanne, in der die Konzentration mindestens $8\\,\\text{mg}/\\text{l}$ beträgt.', be: 6, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Grenzwert & Ableitung mit Parameter k', tex: String.raw`\lim_{t\to\infty} 20t e^{-kt} = 0;\quad c_k'(t) = 20(1 - kt)e^{-kt} = 0 \Rightarrow t_H = \frac{1}{k},\quad H_k\!\left(\frac{1}{k} \,\middle|\, \frac{20}{e\cdot k}\right)` },
        { label: 'Zu b) Parameter k eliminieren', tex: String.raw`x = \frac{1}{k} \Leftrightarrow k = \frac{1}{x} \;\Rightarrow\; y = \frac{20}{e\cdot (1/x)} = \frac{20}{e}\cdot x \quad (x > 0)` },
        { label: 'Zu c) Wendepunkt & Wirkintervall für k = 0,5', tex: String.raw`c_{0,5}''(t) = 20(0{,}25t - 1)e^{-0{,}5t} = 0 \Rightarrow t_W = 4\,\text{h};\quad c_{0,5}(t)=8 \Rightarrow t_1\approx 0{,}52\,\text{h},\; t_2\approx 5{,}09\,\text{h} \Rightarrow \Delta t \approx 4{,}57\,\text{h}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'c(t,k):=20*t*exp(-k*t)', res: 'Fertig' },
          { expr: 'solve(d/dt(c(t,k),t)=0, t) | k>0', res: 't = 1/k' },
          { expr: 'c(1/k, k) | k=1/x', res: '20*x*exp(-1)' },
          { expr: 'solve(d/dt(c(t,0.5),t,2)=0, t)', res: 't = 4' },
          { expr: 'solve(c(t,0.5)=8, t) | t>=0', res: 't = 0.518342 or t = 5.08528' }
        ],
        'Für k = 0,5 beträgt die maximale Konzentration ca. 14,72 mg/l bei t = 2 h; bei t = 4 h baut sich der Wirkstoff am schnellsten ab (−2,71 mg/(l·h)).',
        [
          { expr: 'c(t):=20*t*e^(-0.5*t)', res: 'definiert' },
          { expr: 'Wendepunkt(c)', res: '(4, 10.83)' },
          { expr: 'Löse(c(t)=8, t)', res: '{t = 0.52, t = 5.09}' }
        ]
      ),
      answerTex: String.raw`H_k\!\left(\frac{1}{k}\,\middle|\,\frac{20}{ek}\right);\;\; y=\frac{20}{e}x;\;\; t_W=4\,\text{h},\;\; \Delta t \approx 4{,}57\,\text{h}`
    },

    {
      id: 'abi-ana-b3',
      nodeIds: ['ana-steckbrief', 'ana-ableitung', 'ana-volumen'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Karaffenprofil: Rekonstruktion, Gefällewinkel & Fassungsvermögen',
      intro: 'Das obere Randprofil einer rotationssymmetrischen Glaskaraffe wird für $0 \\le x \\le 15$ ($x$ in $\\text{cm}$ entlang der Rotationsachse) durch eine ganzrationale Funktion 3. Grades $p(x) = ax^3 + bx^2 + cx + d$ beschrieben (Radius $p(x)$ in $\\text{cm}$). Der Boden bei $x = 0$ hat den Radius $4\\,\\text{cm}$ mit waagerechter Tangente; bei $x = 10$ liegt ein lokales Minimum mit Radius $2\\,\\text{cm}$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Funktionsgleichung von $p$. [Zur Kontrolle: $p(x) = 0{,}004x^3 - 0{,}06x^2 + 4$]', be: 4, afb: 2 },
        { label: 'b)', text: 'Ermitteln Sie die Wendestelle von $p$ und berechnen Sie dort den maximalen Gefällewinkel der Außenwand gegenüber der $x$-Achse.', be: 4, afb: 2 },
        { label: 'c)', text: 'Die Karaffe entsteht durch Rotation des Graphen von $p$ um die $x$-Achse auf $[0;\\, 15]$. Berechnen Sie das Innenvolumen in Litern ($1\\,\\text{l} = 1000\\,\\text{cm}^3$).', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Steckbriefbedingungen aufstellen', tex: String.raw`p(0)=4,\; p'(0)=0,\; p(10)=2,\; p'(10)=0 \;\Rightarrow\; d=4,\; c=0,\; a=0{,}004,\; b=-0{,}06` },
        { label: 'Zu b) Wendestelle & Steigungswinkel', tex: String.raw`p''(x)=0{,}024x - 0{,}12 = 0 \Rightarrow x_W = 5\,\text{cm},\quad p'(5) = -0{,}3 \;\Rightarrow\; \alpha = \arctan(0{,}3) \approx 16{,}70^\circ` },
        { label: 'Zu c) Rotationsvolumen um die x-Achse', tex: String.raw`V = \pi \int_0^{15} \big(p(x)\big)^2\,dx \approx 411{,}66\,\text{cm}^3 \approx 0{,}41\,\text{l}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'p(x):=a*x^3+b*x^2+c*x+d', res: 'Fertig' },
          { expr: 'dp(x):=d/dx(p(x),x)', res: 'Fertig' },
          { expr: 'linSolve({p(0)=4, dp(0)=0, p(10)=2, dp(10)=0}, {a,b,c,d})', res: '{a=0.004, b=-0.06, c=0, d=4}' },
          { expr: 'p0(x):=0.004*x^3-0.06*x^2+4', res: 'Fertig' },
          { expr: 'solve(d/dx(p0(x),x,2)=0, x)', res: 'x = 5' },
          { expr: 'approx(pi*integral((p0(x))^2, x, 0, 15))', res: '411.661' }
        ],
        '411,66 cm³ entsprechen ca. 0,41 Litern Fassungsvermögen.',
        [
          { expr: 'p(x):=a*x^3+b*x^2+c*x+d', res: 'definiert' },
          { expr: "Löse({p(0)=4, p'(0)=0, p(10)=2, p'(10)=0}, {a,b,c,d})", res: '{{a=0.004, b=-0.06, c=0, d=4}}' },
          { expr: 'p0(x):=0.004*x^3-0.06*x^2+4', res: 'definiert' },
          { expr: 'pi*Integral(p0^2, 0, 15)', res: '411.66' }
        ]
      ),
      answerTex: String.raw`p(x)=0{,}004x^3-0{,}06x^2+4;\;\; x_W=5\,\text{cm}\;(\approx 16{,}70^\circ);\;\; V \approx 411{,}66\,\text{cm}^3 \approx 0{,}41\,\text{l}`
    },

    {
      id: 'abi-ana-b4',
      nodeIds: ['ana-bestand', 'ana-hdi', 'ana-integralfkt', 'ana-flaechen'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 14,
      title: 'Photovoltaik-Speicher: Einspeiserate, Energiebilanz & CAS-Dokumentation',
      intro: 'An einem sonnigen Tag wird die momentane elektrische Einspeiseleistung einer Solaranlage für $0 \\le t \\le 12$ ($t$ in Stunden nach Messbeginn) modelliert durch',
      introTex: String.raw`e(t) = 0{,}6\cdot t^2 \cdot e^{-0{,}4t} \quad (\text{in kW})`,
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Zeitpunkt maximaler Einspeiseleistung sowie die maximale Leistung.', be: 3, afb: 1 },
        { label: 'b)', text: 'Berechnen Sie die insgesamt erzeugte Energie (in $\\text{kWh}$) sowie die mittlere Einspeiseleistung im gesamten $12$-Stunden-Zeitraum.', be: 4, afb: 2 },
        { label: 'c)', text: 'Ab $t = 2$ entnimmt ein Verbraucher konstant $1{,}2\\,\\text{kW}$. Ein Programm dokumentiert für $2 \\le t \\le 12$: (I) $F(t) = \\int_0^t e(x)\\,dx - 1{,}2\\cdot(t-2)$, (II) $F\'(t) = 0 \\Rightarrow t_1 \\approx 2{,}19,\\; t_2 \\approx 9{,}55$, (III) $F(2{,}19)\\approx 0{,}88,\\; F(9{,}55)\\approx 4{,}71$. Erläutern Sie die Schritte und geben Sie die Bedeutung von $F(9{,}55)$ im Sachkontext an.', be: 7, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Maximum der Rate e(t)', tex: String.raw`e'(t) = 0{,}6t(2 - 0{,}4t)e^{-0{,}4t} = 0 \Rightarrow t_{\max} = 5\,\text{h},\quad e(5) = 15e^{-2} \approx 2{,}03\,\text{kW}` },
        { label: 'Zu b) Gesamtenergie & Mittelwert', tex: String.raw`W = \int_0^{12} e(t)\,dt \approx 16{,}08\,\text{kWh};\qquad \bar{e} = \frac{1}{12}\int_0^{12} e(t)\,dt \approx 1{,}34\,\text{kW}` },
        { label: 'Zu c) Dokumentation im Sachkontext', tex: String.raw`F(t) \text{ ist der Speicherinhalt ab } t=2\text{ (Anfangsbestand } \int_0^2 e\,dx \approx 1{,}11\,\text{kWh}).\; \text{Zwischen } t_1\approx 2{,}19\,\text{h} \text{ und } t_2\approx 9{,}55\,\text{h} \text{ übersteigt die Solarleistung } 1{,}2\,\text{kW}; \text{ bei } t_2 \text{ erreicht der Speicher sein Maximum von ca. } 4{,}71\,\text{kWh}.` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'e(t):=0.6*t^2*exp(-0.4*t)', res: 'Fertig' },
          { expr: 'solve(d/dt(e(t),t)=0, t)', res: 't = 0 or t = 5' },
          { expr: 'approx(e(5))', res: '2.03003' },
          { expr: 'approx(integral(e(t), t, 0, 12))', res: '16.0774' },
          { expr: 'solve(e(t)=1.2, t) | 2<=t<=12', res: 't = 2.19262 or t = 9.54966' }
        ],
        'Bei t ≈ 2,19 h liegt das lokale Minimum (~0,88 kWh), bei t ≈ 9,55 h der maximale Speicherstand (~4,71 kWh).',
        [
          { expr: 'e(t):=0.6*t^2*e^(-0.4*t)', res: 'definiert' },
          { expr: 'Extremum(e, 0, 12)', res: '(5, 2.03)' },
          { expr: 'Integral(e, 0, 12)', res: '16.08' },
          { expr: 'Löse(e(t)=1.2, t)', res: '{t = 2.19, t = 9.55}' }
        ]
      ),
      answerTex: String.raw`e(5)\approx 2{,}03\,\text{kW};\;\; W\approx 16{,}08\,\text{kWh}\;(\bar{e}\approx 1{,}34\,\text{kW});\;\; F_{\max}\approx 4{,}71\,\text{kWh}`
    },

    {
      id: 'abi-ana-b5',
      nodeIds: ['ana-wachstum-exp', 'ana-wachstum-beschr', 'ana-ln', 'ana-umkehr'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Abkühlungsprozess: Beschränktes Wachstum, DGL & Umkehrfunktion',
      intro: 'Die Temperatur eines Heißwasserspeichers in einem $20\\,\\text{°C}$ warmen Technikraum wird für $t \\ge 0$ (in Stunden) beschrieben durch',
      introTex: String.raw`T(t) = 20 + 65\cdot e^{-0{,}15t} \quad (\text{in °C})`,
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie die Anfangstemperatur bei $t = 0$ sowie den Zeitpunkt, zu dem die Temperatur auf $40\\,\\text{°C}$ gesunken ist.', be: 4, afb: 1 },
        { label: 'b)', text: 'Weisen Sie rechnerisch nach, dass $T$ die Differentialgleichung des beschränkten Wachstums $T\'(t) = -0{,}15\\cdot(T(t) - 20)$ erfüllt, und interpretieren Sie dies.', be: 4, afb: 2 },
        { label: 'c)', text: 'Bestimmen Sie die Umkehrfunktion $t(T)$ für $T > 20$ sowie die mittlere Abkühlungsrate in den ersten $10$ Stunden.', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Startwert & Gleichung lösen', tex: String.raw`T(0)=85\,\text{°C};\qquad 20+65e^{-0{,}15t}=40 \Leftrightarrow e^{-0{,}15t}=\frac{20}{65} \Rightarrow t = \frac{\ln(4/13)}{-0{,}15} \approx 7{,}86\,\text{h}` },
        { label: 'Zu b) DGL-Nachweis', tex: String.raw`T'(t) = -0{,}15\cdot 65 e^{-0{,}15t} = -0{,}15\cdot (T(t)-20)\;\; (\text{Abkühlrate proportional zum Temperaturunterschied zur Umgebung}).` },
        { label: 'Zu c) Umkehrfunktion & mittlere Änderungsrate', tex: String.raw`t(T) = -\frac{1}{0{,}15}\ln\!\left(\frac{T-20}{65}\right)\; (20<T\le 85);\qquad \frac{T(10)-T(0)}{10} = \frac{34{,}50 - 85}{10} \approx -5{,}05\,\text{°C/h}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'T(t):=20+65*exp(-0.15*t)', res: 'Fertig' },
          { expr: 'solve(T(t)=40, t)', res: 't = 7.8577' },
          { expr: 'd/dt(T(t), t) + 0.15*(T(t)-20)', res: '0' },
          { expr: '(T(10)-T(0))/10', res: '-5.04965' }
        ],
        't(T) ordnet jeder gewünschten Zieltemperatur (20 < T ≤ 85 °C) exakt die benötigte Abkühlzeit zu.',
        [
          { expr: 'T(t):=20+65*e^(-0.15*t)', res: 'definiert' },
          { expr: 'Löse(T(t)=40, t)', res: '{t = 7.86}' },
          { expr: '(T(10)-T(0))/10', res: '-5.05' }
        ]
      ),
      answerTex: String.raw`t(40)\approx 7{,}86\,\text{h};\;\; t(T)=-\frac{20}{3}\ln\!\left(\frac{T-20}{65}\right);\;\; \bar{m}\approx -5{,}05\,\text{°C/h}`
    },

    {
      id: 'abi-ana-b6',
      nodeIds: ['ana-wachstum-log', 'ana-dgl', 'ana-trig'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Algenwachstum: Logistische DGL & Modellkritik bei Saisonalität',
      intro: 'Die Biomasse einer Algenkultur in einem Teichbecken (in Gramm) wird für $t \\ge 0$ (in Tagen) durch folgende Funktion beschrieben:',
      introTex: String.raw`B(t) = \frac{1200}{1 + 19\cdot e^{-0{,}5t}}`,
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie den Anfangsbestand $B(0)$, die Sättigungsgrenze $S$ sowie Zeitpunkt und Bestand am Wendepunkt.', be: 4, afb: 1 },
        { label: 'b)', text: 'Weisen Sie nach, dass $B$ eine Lösung der logistischen Differentialgleichung $B\'(t) = k\\cdot B(t)\\cdot(1200 - B(t))$ ist, und bestimmen Sie $k$ sowie die maximale Wachstumsrate.', be: 5, afb: 2 },
        { label: 'c)', text: 'Berechnen Sie den Tag, an dem $90\\,\\%$ der Kapazitätsgrenze erreicht sind, und erläutern Sie, warum eine rein logistische Funktion ohne trigonometrischen Korrekturterm langfristige jahreszeitliche Schwankungen nicht abbilden kann.', be: 4, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Kenngrößen des logistischen Wachstums', tex: String.raw`B(0)=\frac{1200}{20}=60\,\text{g},\quad S=1200\,\text{g},\quad B(t_W)=\frac{S}{2}=600\,\text{g} \Rightarrow t_W = \frac{\ln(19)}{0{,}5} \approx 5{,}89\,\text{Tage}` },
        { label: 'Zu b) DGL-Konstante k & maximale Rate', tex: String.raw`0{,}5 = k\cdot 1200 \Rightarrow k = \frac{1}{2400},\quad B'(t_W) = k\cdot 600\cdot 600 = 150\,\text{g/Tag}` },
        { label: 'Zu c) 90%-Grenze & periodisches Modell', tex: String.raw`B(t)=1080 \Rightarrow 1+19e^{-0{,}5t}=\frac{10}{9} \Rightarrow t \approx 10{,}28\,\text{Tage};\quad \text{Saisonale Zyklen benötigen z.\,B. einen } \sin/\cos\text{-Term.}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'B(t):=1200/(1+19*exp(-0.5*t))', res: 'Fertig' },
          { expr: 'solve(B(t)=600, t)', res: 't = 5.88888' },
          { expr: "d/dt(B(t),t) - (1/2400)*B(t)*(1200-B(t))", res: '0' },
          { expr: 'solve(B(t)=1080, t)', res: 't = 10.2833' }
        ],
        'Die Probe d/dt(B(t)) - k·B(t)·(1200 - B(t)) = 0 weist die logistische DGL im CAS in einer Zeile nach.',
        [
          { expr: 'B(t):=1200/(1+19*e^(-0.5*t))', res: 'definiert' },
          { expr: 'Löse(B(t)=600, t)', res: '{t = 5.89}' },
          { expr: 'Löse(B(t)=1080, t)', res: '{t = 10.28}' }
        ]
      ),
      answerTex: String.raw`B(0)=60\,\text{g},\; t_W\approx 5{,}89\,\text{d}\;(B'_{\max}=150\,\text{g/d});\;\; t_{90\%}\approx 10{,}28\,\text{d}`
    },

    /* =========================================================================
       ANALYTISCHE GEOMETRIE — TEIL B (MIT HILFSMITTELN / CAS, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-geo-b1',
      nodeIds: ['geo-grundlagen', 'geo-ebenen-param', 'geo-ebenen-koord', 'geo-winkel'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Solaranlage auf Pultdach: Rechteck, Neigungswinkel & Schattenwurf',
      intro: 'Eine rechteckige Solarmodulfläche wird durch die Eckpunkte $A(0\\mid 0\\mid 3)$, $B(6\\mid 0\\mid 3)$, $C(6\\mid 4\\mid 5)$ und $D(0\\mid 4\\mid 5)$ beschrieben ($1\\text{ LE} = 1\\,\\text{m}$, $x_1x_2$-Ebene als Erdboden).',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Zeigen Sie, dass $ABCD$ ein Rechteck ist, und berechnen Sie dessen Flächeninhalt.', be: 4, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie eine Koordinatengleichung der Dachebene $E$ sowie den Neigungswinkel der Dachfläche gegenüber dem horizontalen Erdboden.', be: 4, afb: 2 },
        { label: 'c)', text: 'Sonnenstrahlen fallen parallel zum Richtungsvektor $\\vec{v} = \\begin{pmatrix}1\\\\-1\\\\-2\\end{pmatrix}$ ein. Berechnen Sie den Auftreffwinkel auf die Solarfläche und bestimmen Sie den Schattenpunkt $M\'$ der Mastspitze $M(3\\mid 2\\mid 7)$ auf dem Erdboden ($x_3 = 0$).', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Vektoren & Flächeninhalt', tex: String.raw`\overrightarrow{AB}=\begin{pmatrix}6\\0\\0\end{pmatrix}=\overrightarrow{DC},\; \overrightarrow{AD}=\begin{pmatrix}0\\4\\2\end{pmatrix},\; \overrightarrow{AB}\cdot\overrightarrow{AD}=0 \;\Rightarrow\; A = 6\cdot\sqrt{20} = 12\sqrt{5}\approx 26{,}83\,\text{m}^2` },
        { label: 'Zu b) Koordinatenform & Dachneigung', tex: String.raw`\vec{n}=\begin{pmatrix}0\\1\\-2\end{pmatrix},\; E:\; x_2 - 2x_3 = -6;\qquad \cos(\beta)=\frac{|\vec{n}\cdot\vec{e}_3|}{|\vec{n}|}=\frac{2}{\sqrt{5}} \Rightarrow \beta \approx 26{,}57^\circ` },
        { label: 'Zu c) Auftreffwinkel & Schattenpunkt', tex: String.raw`\sin(\alpha)=\frac{|\vec{n}\cdot\vec{v}|}{|\vec{n}|\cdot|\vec{v}|}=\frac{3}{\sqrt{5}\cdot\sqrt{6}} \Rightarrow \alpha \approx 33{,}21^\circ;\quad M+r\vec{v}\text{ in } x_3=0 \Rightarrow r=3{,}5 \Rightarrow M'(6{,}5\mid -1{,}5\mid 0)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'A:=[0,0,3]', res: 'Fertig' },
          { expr: 'B:=[6,0,3]', res: 'Fertig' },
          { expr: 'D:=[0,4,5]', res: 'Fertig' },
          { expr: 'n:=crossP(B-A, D-A)', res: '[0, -12, 24]' },
          { expr: 'dotP(n,[x1,x2,x3]-A)=0', res: '-12*x2 + 24*x3 = 72' },
          { expr: 'approx(arcsin(abs(dotP([0,1,-2],[1,-1,-2]))/(norm([0,1,-2])*norm([1,-1,-2])))*180/pi)', res: '33.2109' }
        ],
        'Gekürzt durch -12 ergibt sich x2 - 2*x3 = -6. Der Schattenpunkt von M(3|2|7) liegt bei M\'(6,5 | -1,5 | 0).',
        [
          { expr: 'A:=(0,0,3)', res: 'definiert' },
          { expr: 'B:=(6,0,3)', res: 'definiert' },
          { expr: 'D:=(0,4,5)', res: 'definiert' },
          { expr: 'E:=Ebene(A, B, D)', res: 'y - 2z = -6' },
          { expr: 'Winkel((1,-1,-2), E)', res: '33.21°' }
        ]
      ),
      answerTex: String.raw`A\approx 26{,}83\,\text{m}^2;\;\; E: x_2-2x_3=-6\;(\beta\approx 26{,}57^\circ);\;\; \alpha\approx 33{,}21^\circ,\; M'(6{,}5\mid -1{,}5\mid 0)`
    },

    {
      id: 'abi-geo-b2',
      nodeIds: ['geo-geraden', 'geo-lage-gg', 'geo-abst-ww', 'geo-abst-pg'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Drohnenkorridore: Windschiefheit, Minimalabstand & Kontrollturm',
      intro: 'Zwei geradlinige Flugkorridore für Lieferdrohnen werden im Koordinatensystem ($1\\text{ LE} = 10\\,\\text{m}$) beschrieben durch',
      introTex: String.raw`g:\; \vec{x} = \begin{pmatrix}0\\2\\10\end{pmatrix} + r\begin{pmatrix}2\\1\\0\end{pmatrix}, \qquad h:\; \vec{x} = \begin{pmatrix}4\\0\\14\end{pmatrix} + s\begin{pmatrix}1\\-1\\1\end{pmatrix} \quad (r, s \in \mathbb{R})`,
      subtasks: [
        { label: 'a)', text: 'Weisen Sie rechnerisch nach, dass die beiden Flugkorridore $g$ und $h$ windschief zueinander verlaufen.', be: 4, afb: 1 },
        { label: 'b)', text: 'Berechnen Sie den geringsten Abstand zwischen den beiden Flugkorridoren in Metern.', be: 5, afb: 2 },
        { label: 'c)', text: 'Auf einem Mast befindet sich die Kontrollstation $K(6\\mid 4\\mid 15)$. Ermitteln Sie den minimalen Abstand einer auf $g$ fliegenden Drohne zur Station $K$.', be: 4, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Richtungsvektoren & Gleichsetzen', tex: String.raw`\begin{pmatrix}2\\1\\0\end{pmatrix} \neq k\begin{pmatrix}1\\-1\\1\end{pmatrix}\;(\text{nicht kollinear});\quad 10 = 14 + s \Rightarrow s = -4 \text{ liefert } r=0 \text{ (in 1.\,Koord.) vs. } r=2 \text{ (in 2.\,Koord.)}` },
        { label: 'Zu b) Gemeinsamer Normalenvektor & Abstand', tex: String.raw`\vec{n} = \begin{pmatrix}2\\1\\0\end{pmatrix}\times\begin{pmatrix}1\\-1\\1\end{pmatrix} = \begin{pmatrix}1\\-2\\-3\end{pmatrix},\quad d(g,h) = \frac{|(4,-2,4)^T\cdot \vec{n}|}{|\vec{n}|} = \frac{4}{\sqrt{14}} \approx 1{,}07\,\text{LE} \approx 10{,}69\,\text{m}` },
        { label: 'Zu c) Lotfußpunkt von K auf g', tex: String.raw`(\vec{g}(r)-\vec{K})\cdot\begin{pmatrix}2\\1\\0\end{pmatrix} = 0 \Leftrightarrow 5r - 14 = 0 \Rightarrow r = 2{,}8,\quad d(K,g) = \sqrt{25{,}8}\approx 5{,}08\,\text{LE} \approx 50{,}79\,\text{m}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'g(r):=[0,2,10]+r*[2,1,0]', res: 'Fertig' },
          { expr: 'h(s):=[4,0,14]+s*[1,-1,1]', res: 'Fertig' },
          { expr: 'linSolve(g(r)=h(s), {r,s})', res: 'Keine Lösung gefunden' },
          { expr: 'n:=crossP([2,1,0],[1,-1,1])', res: '[1, -2, -3]' },
          { expr: 'approx(abs(dotP([4,0,14]-[0,2,10], n))/norm(n))', res: '1.06904' },
          { expr: 'rK:=solve(dotP(g(r)-[6,4,15],[2,1,0])=0, r)', res: 'r = 2.8' }
        ],
        'Alle Längeneinheiten noch mit 10 m multiplizieren: d(g,h) ≈ 10,69 m und d(K,g) ≈ 50,79 m.',
        [
          { expr: 'g:=Gerade((0,2,10), Vektor((2,1,0)))', res: 'definiert' },
          { expr: 'h:=Gerade((4,0,14), Vektor((1,-1,1)))', res: 'definiert' },
          { expr: 'Abstand(g, h)', res: '1.07' },
          { expr: 'Abstand((6,4,15), g)', res: '5.08' }
        ]
      ),
      answerTex: String.raw`d(g,h) \approx 10{,}69\,\text{m};\quad d(K,g) \approx 50{,}79\,\text{m}`
    },

    {
      id: 'abi-geo-b3',
      nodeIds: ['geo-abst-pe', 'geo-lage-ge', 'geo-normalen', 'geo-spuren'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Aussichtspyramide: Seitenfläche, Seilbahn & Abstandsbedingung',
      intro: 'Eine quadratische Pyramide $ABCDS$ als Glasbauwerk hat die Grundpunkte $A(0\\mid 0\\mid 0)$, $B(8\\mid 0\\mid 0)$, $C(8\\mid 8\\mid 0)$, $D(0\\mid 8\\mid 0)$ und die Spitze $S(4\\mid 4\\mid 10)$ ($1\\text{ LE} = 1\\,\\text{m}$).',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie das Volumen der Pyramide und bestimmen Sie eine Koordinatengleichung der Seitenflächenebene $E$ durch $B$, $C$ und $S$. [Zur Kontrolle: $E: 5x_1 + 2x_3 = 40$]', be: 4, afb: 1 },
        { label: 'b)', text: 'Ein Wartungsseil verläuft entlang $g: \\vec{x} = \\begin{pmatrix}-2\\\\4\\\\1\\end{pmatrix} + t\\begin{pmatrix}4\\\\0\\\\3\\end{pmatrix}$. Bestimmen Sie den Durchstoßpunkt von $g$ durch $E$ sowie den Schnittwinkel.', be: 5, afb: 2 },
        { label: 'c)', text: 'Ermitteln Sie alle Punkte auf $g$, die von der Seitenebene $E$ genau den Abstand $d = 2\\,\\text{m}$ haben.', be: 4, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Volumen & Seitenebene BCS', tex: String.raw`V = \frac{1}{3}\cdot 8^2\cdot 10 = \frac{640}{3}\approx 213{,}33\,\text{m}^3;\quad \overrightarrow{BC}\times\overrightarrow{BS} = \begin{pmatrix}80\\0\\32\end{pmatrix} \;\Rightarrow\; E:\; 5x_1 + 2x_3 = 40` },
        { label: 'Zu b) Durchstoßpunkt & Schnittwinkel', tex: String.raw`5(-2+4t)+2(1+3t)=40 \Rightarrow 26t=48 \Rightarrow t=\frac{24}{13} \;\Rightarrow\; Q\!\left(\tfrac{70}{13}\,\middle|\,4\,\middle|\,\tfrac{85}{13}\right),\quad \sin\alpha=\frac{26}{5\sqrt{29}} \Rightarrow \alpha\approx 74{,}93^\circ` },
        { label: 'Zu c) HNF gleich 2 setzen', tex: String.raw`\frac{|5(-2+4t)+2(1+3t)-40|}{\sqrt{29}} = 2 \Leftrightarrow |26t - 48| = 2\sqrt{29} \;\Rightarrow\; t_{1,2} = \frac{24 \pm \sqrt{29}}{13} \approx 1{,}43 \;\text{bzw.}\; 2{,}26` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'g(t):=[-2,4,1]+t*[4,0,3]', res: 'Fertig' },
          { expr: 'n:=[5,0,2]', res: 'Fertig' },
          { expr: 'solve(dotP(n,g(t))=40, t)', res: 't = 24/13' },
          { expr: 'approx(arcsin(abs(dotP(n,[4,0,3]))/(norm(n)*norm([4,0,3])))*180/pi)', res: '74.9315' },
          { expr: 'approx(solve(abs(dotP(n,g(t))-40)/norm(n)=2, t))', res: 't = 1.43191 or t = 2.2604' }
        ],
        'Durch Einsetzen der beiden t-Werte in g(t) ergeben sich die gesuchten beiden Punkte auf dem Wartungsseil.',
        [
          { expr: 'E: 5x + 2z = 40', res: 'definiert' },
          { expr: 'g:=Gerade((-2,4,1), Vektor((4,0,3)))', res: 'definiert' },
          { expr: 'Schneide(g, E)', res: '(5.38, 4, 6.54)' },
          { expr: 'Winkel(g, E)', res: '74.93°' }
        ]
      ),
      answerTex: String.raw`V\approx 213{,}33\,\text{m}^3;\;\; Q\!\left(\tfrac{70}{13}\mid 4\mid \tfrac{85}{13}\right)\;(\alpha\approx 74{,}93^\circ);\;\; t_1\approx 1{,}43,\; t_2\approx 2{,}26`
    },

    {
      id: 'abi-geo-b4',
      nodeIds: ['geo-lage-ee', 'geo-gauss', 'geo-winkel', 'geo-spuren'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Dachverschneidung: Firstgerade, Schnittwinkel & Parameter-LGS',
      intro: 'Zwei Dachflächen eines Atriums liegen in den Ebenen $E_1: x_1 + 2x_2 + 2x_3 = 18$ und $E_2: -x_1 + 2x_2 + 2x_3 = 10$. Zusätzlich wird eine Stützebene $E_k: x_1 + k x_2 + x_3 = 12$ ($k \\in \\mathbb{R}$) betrachtet.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie eine Parametergleichung der gemeinsamen Schnittgeraden (Firstgerade) $s$ von $E_1$ und $E_2$.', be: 4, afb: 2 },
        { label: 'b)', text: 'Ermitteln Sie den Schnittwinkel zwischen den beiden Dachflächen $E_1$ und $E_2$.', be: 3, afb: 1 },
        { label: 'c)', text: 'Untersuchen Sie das lineare Gleichungssystem aus $E_1$, $E_2$ und $E_k$ in Abhängigkeit von $k \\in \\mathbb{R}$ auf die Anzahl gemeinsamer Schnittpunkte.', be: 6, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) LGS aus E1 und E2 lösen', tex: String.raw`E_1 - E_2:\; 2x_1 = 8 \Rightarrow x_1 = 4;\quad 2x_2+2x_3 = 14 \Rightarrow x_3 = t,\; x_2 = 7 - t \;\Rightarrow\; s:\; \vec{x} = \begin{pmatrix}4\\7\\0\end{pmatrix} + t\begin{pmatrix}0\\-1\\1\end{pmatrix}` },
        { label: 'Zu b) Winkel zwischen Normalenvektoren', tex: String.raw`\cos(\varphi) = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|} = \frac{|-1+4+4|}{3\cdot 3} = \frac{7}{9} \;\Rightarrow\; \varphi \approx 38{,}94^\circ` },
        { label: 'Zu c) Schnittgerade s in E_k einsetzen', tex: String.raw`4 + k(7-t) + t = 12 \Leftrightarrow (1-k)t = 8 - 7k.\quad \text{Für } k=1:\; 0\cdot t = 1\;(\text{keine Lösung, } s \parallel E_1^*);\quad \text{für } k\neq 1:\; \text{eindeutiger Schnittpunkt } S_k.` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'linSolve({x1+2*x2+2*x3=18, -x1+2*x2+2*x3=10}, {x1,x2,x3})', res: '{x1=4, x2=7-c1, x3=c1}' },
          { expr: 'approx(arccos(abs(dotP([1,2,2],[-1,2,2]))/(norm([1,2,2])*norm([-1,2,2])))*180/pi)', res: '38.9424' },
          { expr: 'solve(4+k*(7-t)+t=12, t)', res: 't = (7*k-8)/(k-1)' }
        ],
        'Bei k = 1 verschwindet der Nenner (k - 1 = 0), die Zählerseite ist ungleich 0: Das LGS hat dann keine Lösung.',
        [
          { expr: 'E1: x+2y+2z=18', res: 'definiert' },
          { expr: 'E2: -x+2y+2z=10', res: 'definiert' },
          { expr: 'Schneide(E1, E2)', res: 'X = (4, 7, 0) + t*(0, -1, 1)' },
          { expr: 'Winkel(E1, E2)', res: '38.94°' }
        ]
      ),
      answerTex: String.raw`s: \vec{x}=\begin{pmatrix}4\\7\\0\end{pmatrix}+t\begin{pmatrix}0\\-1\\1\end{pmatrix};\;\; \varphi\approx 38{,}94^\circ;\;\; k=1: \text{keine Lsg.},\; k\neq 1: \text{1 Punkt}`
    },

    {
      id: 'abi-geo-b5',
      nodeIds: ['geo-matrizen-op', 'geo-uebergang', 'geo-grenzmatrix'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Carsharing-Flotte: Übergangsmatrix, Rückrechnung & Grenzverteilung',
      intro: 'Eine Carsharing-Flotte aus $300$ Fahrzeugen verteilt sich auf die drei Stadtzonen Nord, Mitte und Süd. Die tägliche Übergangsmatrix $M$ und eine Startverteilung $\\vec{v}_0$ sind gegeben durch:',
      introTex: String.raw`M = \begin{pmatrix} 0{,}7 & 0{,}2 & 0{,}1 \\ 0{,}2 & 0{,}6 & 0{,}3 \\ 0{,}1 & 0{,}2 & 0{,}6 \end{pmatrix}, \qquad \vec{v}_0 = \begin{pmatrix} 100 \\ 120 \\ 80 \end{pmatrix}`,
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie die Fahrzeugverteilung $\\vec{v}_1$ nach einem Tag sowie die Verteilung $\\vec{v}_5$ nach $5$ Tagen.', be: 4, afb: 1 },
        { label: 'b)', text: 'An einem anderen Stichtag wird am Abend die Verteilung $\\vec{w}_1 = \\begin{pmatrix}105\\\\106\\\\89\\end{pmatrix}$ beobachtet. Berechnen Sie mithilfe der inversen Matrix $M^{-1}$ die Verteilung am Morgen desselben Tages.', be: 4, afb: 2 },
        { label: 'c)', text: 'Bestimmen Sie langfristige Anteile $(x;\\, y;\\, z)$ einer stationären Grenzverteilung sowie die daraus resultierenden gerundeten Fahrzeugzahlen.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Matrix-Vektor-Multiplikation', tex: String.raw`\vec{v}_1 = M\vec{v}_0 = \begin{pmatrix}102\\116\\82\end{pmatrix},\qquad \vec{v}_5 = M^5\vec{v}_0 \approx \begin{pmatrix}103{,}37\\113{,}85\\82{,}79\end{pmatrix}` },
        { label: 'Zu b) Inverse Matrix M^(-1)', tex: String.raw`\vec{w}_0 = M^{-1}\cdot \begin{pmatrix}105\\106\\89\end{pmatrix} = \begin{pmatrix}110\\90\\100\end{pmatrix}` },
        { label: 'Zu c) Stationärer Fixvektor', tex: String.raw`M\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x\\y\\z\end{pmatrix} \text{ mit } x+y+z=1 \;\Rightarrow\; \left(\tfrac{10}{29};\, \tfrac{11}{29};\, \tfrac{8}{29}\right) \approx (34{,}5\,\% ;\, 37{,}9\,\% ;\, 27{,}6\,\%)\text{ bzw. }(103;\, 114;\, 83)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'M:=[0.7,0.2,0.1; 0.2,0.6,0.3; 0.1,0.2,0.6]', res: 'Fertig' },
          { expr: 'v0:=[100; 120; 80]', res: 'Fertig' },
          { expr: 'M*v0', res: '[102; 116; 82]' },
          { expr: 'approx(M^5*v0)', res: '[103.368; 113.845; 82.7866]' },
          { expr: 'M^(-1)*[105; 106; 89]', res: '[110; 90; 100]' },
          { expr: 'linSolve(M*[x;y;z]=[x;y;z] and x+y+z=1, {x,y,z})', res: '{x=10/29, y=11/29, z=8/29}' }
        ],
        'Die Summe jeder Spalte von M ist 1, daher bleiben alle 300 Fahrzeuge stets im Gesamtsystem erhalten.',
        [
          { expr: 'M:={{0.7,0.2,0.1},{0.2,0.6,0.3},{0.1,0.2,0.6}}', res: 'definiert' },
          { expr: 'v0:={{100},{120},{80}}', res: 'definiert' },
          { expr: 'M*v0', res: '{{102},{116},{82}}' },
          { expr: 'Invertiere(M)*{{105},{106},{89}}', res: '{{110},{90},{100}}' }
        ]
      ),
      answerTex: String.raw`\vec{v}_1=(102,116,82)^T;\;\; \vec{w}_0=(110,90,100)^T;\;\; \vec{g}=\frac{1}{29}\begin{pmatrix}10\\11\\8\end{pmatrix}`
    },

    {
      id: 'abi-geo-b6',
      nodeIds: ['geo-skalar', 'geo-abst-pg', 'geo-grundlagen'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Bewegliche Lichtschiene: Minimalabstand, rechter Winkel & Ausleuchtungsmaximum',
      intro: 'An einer Deckenschiene bewegt sich ein Strahler entlang der Geraden $g: \\vec{x} = \\begin{pmatrix}0\\\\0\\\\3\\end{pmatrix} + t\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix}$ ($t \\in \\mathbb{R}$, $1\\text{ LE} = 1\\,\\text{m}$). An einer Installation sind die beiden Eckpunkte $P(1\\mid 0\\mid 2)$ und $Q(3\\mid 4\\mid 2)$ markiert.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den kleinsten Abstand, den der Strahler $L_t(t\\mid 2t\\mid 3)$ zum Punkt $P$ einnehmen kann.', be: 4, afb: 2 },
        { label: 'b)', text: 'Bestimmen Sie alle Parameterwerte $t$, für die das Dreieck $PL_tQ$ beim Strahler $L_t$ einen rechten Winkel hat.', be: 4, afb: 2 },
        { label: 'c)', text: 'Ermitteln Sie die Position des Strahlers $L_t$, von der aus der Öffnungswinkel $\\gamma(t) = \\angle(PL_tQ)$ möglichst groß ist, und geben Sie die maximale Winkelgröße an.', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Minimalabstand Punkt-Gerade', tex: String.raw`(\overrightarrow{OL_t}-\overrightarrow{OP})\cdot\begin{pmatrix}1\\2\\0\end{pmatrix} = 0 \Leftrightarrow (t-1)+4t = 0 \Rightarrow t = 0{,}2,\quad d_{\min} = \sqrt{0{,}8^2+0{,}4^2+1^2} = \sqrt{1{,}8} \approx 1{,}34\,\text{m}` },
        { label: 'Zu b) Skalarprodukt gleich Null', tex: String.raw`\overrightarrow{L_tP}\cdot\overrightarrow{L_tQ} = (1-t)(3-t) + (-2t)(4-2t) + 1 = 5t^2 - 12t + 4 = (5t-2)(t-2) = 0 \;\Rightarrow\; t_1 = 0{,}4,\; t_2 = 2` },
        { label: 'Zu c) Winkelmaximierung mit CAS', tex: String.raw`\cos\gamma(t) = \frac{5t^2-12t+4}{\sqrt{(1-t)^2+4t^2+1}\cdot\sqrt{(3-t)^2+(4-2t)^2+1}} \;\Rightarrow\; \gamma_{\max} \approx 118{,}07^\circ \text{ bei } t = 1{,}2\; \big(L_{1{,}2}(1{,}2\mid 2{,}4\mid 3)\big)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'L(t):=[t,2*t,3]', res: 'Fertig' },
          { expr: 'P:=[1,0,2]', res: 'Fertig' },
          { expr: 'Q:=[3,4,2]', res: 'Fertig' },
          { expr: 'solve(dotP(L(t)-P, [1,2,0])=0, t)', res: 't = 0.2' },
          { expr: 'solve(dotP(P-L(t), Q-L(t))=0, t)', res: 't = 0.4 or t = 2' },
          { expr: 'g(t):=arccos(dotP(P-L(t),Q-L(t))/(norm(P-L(t))*norm(Q-L(t))))*180/pi', res: 'Fertig' },
          { expr: 'fMax(g(t), t)', res: 't = 1.2' }
        ],
        'Wegen cos(γ) streng fallend auf [0; 180°] entspricht maximales γ(t) genau minimalem cos(γ(t)).',
        [
          { expr: 'L(t):=(t,2*t,3)', res: 'definiert' },
          { expr: 'P:=(1,0,2)', res: 'definiert' },
          { expr: 'Q:=(3,4,2)', res: 'definiert' },
          { expr: 'Löse((P-L(t))*(Q-L(t))=0, t)', res: '{t = 0.4, t = 2}' },
          { expr: 'Extremum(Winkel(P-L(t), Q-L(t)), -2, 5)', res: '(1.2, 118.07°)' }
        ]
      ),
      answerTex: String.raw`d_{\min}=\sqrt{1{,}8}\approx 1{,}34\,\text{m};\;\; t_1=0{,}4,\; t_2=2;\;\; \gamma_{\max}\approx 118{,}07^\circ \text{ bei } t=1{,}2`
    },

    /* =========================================================================
       STOCHASTIK — TEIL B (MIT HILFSMITTELN / CAS, 6 AUFGABEN)
       ========================================================================= */
    {
      id: 'abi-sto-b1',
      nodeIds: ['sto-bernoulli', 'sto-kumuliert', 'sto-zufall'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Qualitätskontrolle: Binomialverteilung, 1σ-Umgebung & 3M-Aufgabe',
      intro: 'Bei der Produktion von Smartphone-Akkus weisen erfahrungsgemäß $6\\,\\%$ einen Kapazitätsmangel auf. Eine Stichprobe von $n = 250$ Akkus wird zufällig entnommen; die Anzahl defekter Akkus wird als binomialverteilt angenommen.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie die Wahrscheinlichkeiten dafür, dass in der Stichprobe genau $12$ Akkus bzw. zwischen $10$ und $20$ Akkus (jeweils einschließlich) mangelhaft sind.', be: 4, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie Erwartungswert $\\mu$ und Standardabweichung $\\sigma$ der Zufallsgröße $X$ und berechnen Sie die genaue Wahrscheinlichkeit $P(\\mu - \\sigma \\le X \\le \\mu + \\sigma)$.', be: 5, afb: 2 },
        { label: 'c)', text: 'Wie viele Akkus müssen mindestens geprüft werden, damit mit mindestens $99\\,\\%$ Wahrscheinlichkeit mindestens ein defekter Akku gefunden wird?', be: 4, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) binomPdf & binomCdf', tex: String.raw`P(X=12) \approx 0{,}0833 \;(8{,}33\,\%);\qquad P(10\le X\le 20) \approx 0{,}8595 \;(85{,}95\,\%)` },
        { label: 'Zu b) Kenngrößen & exaktes Sigma-Intervall', tex: String.raw`\mu = 250\cdot 0{,}06 = 15,\quad \sigma = \sqrt{15\cdot 0{,}94}\approx 3{,}755 \;\Rightarrow\; [\mu-\sigma;\,\mu+\sigma]\cap\mathbb{N} = [12;\,18] \;\Rightarrow\; P(12\le X\le 18)\approx 64{,}95\,\%` },
        { label: 'Zu c) Mindestens-Mindestens-Mindestens (3M)', tex: String.raw`1 - 0{,}94^n \ge 0{,}99 \Leftrightarrow 0{,}94^n \le 0{,}01 \;\Rightarrow\; n \ge \frac{\ln(0{,}01)}{\ln(0{,}94)} \approx 74{,}43 \;\Rightarrow\; n_{\min} = 75` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'binomPdf(250, 0.06, 12)', res: '0.083317' },
          { expr: 'binomCdf(250, 0.06, 10, 20)', res: '0.859467' },
          { expr: 'binomCdf(250, 0.06, 12, 18)', res: '0.649513' },
          { expr: 'solve(0.94^n = 0.01, n)', res: 'n = 74.4265' }
        ],
        'Bei der 1σ-Umgebung beachten: 15 − 3,755 = 11,245 (aufrunden auf 12) und 15 + 3,755 = 18,755 (abrunden auf 18).',
        [
          { expr: 'Binomial(250, 0.06, 12, false)', res: '0.0833' },
          { expr: 'Summe(Folge(Binomial(250, 0.06, k, false), k, 10, 20))', res: '0.8595' },
          { expr: 'Löse(0.94^n = 0.01, n)', res: '{n = 74.43}' }
        ]
      ),
      answerTex: String.raw`P(X=12)\approx 8{,}33\,\%,\; P(10\le X\le 20)\approx 85{,}95\,\%,\; P(12\le X\le 18)\approx 64{,}95\,\%,\; n_{\min}=75`
    },

    {
      id: 'abi-sto-b2',
      nodeIds: ['sto-bedingt', 'sto-bayes', 'sto-unabh', 'sto-laplace'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Pendlerbefragung: Bayes-Umkehrung, Stichprobe & Unabhängigkeit',
      intro: 'In einer Stadt nutzen $40\\,\\%$ der Berufstätigen regelmäßig das Fahrrad für den Arbeitsweg ($R$); von diesen fahren $35\\,\\%$ ein E-Bike ($E$). Unter den übrigen Berufstätigen liegt der E-Bike-Anteil bei $15\\,\\%$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Stellen Sie den Sachverhalt in einer vollständig ausgefüllten Vierfeldertafel dar und berechnen Sie die Wahrscheinlichkeit $P(E)$.', be: 4, afb: 1 },
        { label: 'b)', text: 'Eine zufällig ausgewählte Person besitzt ein E-Bike. Berechnen Sie mit dem Satz von Bayes die Wahrscheinlichkeit, dass sie regelmäßig mit dem Rad pendelt.', be: 4, afb: 2 },
        { label: 'c)', text: 'Untersuchen Sie $R$ und $E$ auf stochastische Unabhängigkeit und berechnen Sie für eine Stichprobe von $80$ Berufstätigen die Wahrscheinlichkeit, genau $18$ E-Bike-Besitzende anzutreffen.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Vierfeldertafel & Gesamtwahrscheinlichkeit', tex: String.raw`P(R\cap E) = 0{,}4\cdot 0{,}35 = 0{,}14,\; P(\overline{R}\cap E) = 0{,}6\cdot 0{,}15 = 0{,}09 \;\Rightarrow\; P(E) = 0{,}23` },
        { label: 'Zu b) Bedingte Wahrscheinlichkeit nach Bayes', tex: String.raw`P_E(R) = \frac{P(R\cap E)}{P(E)} = \frac{0{,}14}{0{,}23} = \frac{14}{23} \approx 60{,}87\,\%` },
        { label: 'Zu c) Unabhängigkeit & Binomialverteilung', tex: String.raw`P(R)\cdot P(E) = 0{,}4\cdot 0{,}23 = 0{,}092 \neq 0{,}14 \Rightarrow \text{abhängig};\quad B(80;\,0{,}23;\,18) \approx 0{,}1057 \;(10{,}57\,\%)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'pE:=0.4*0.35 + 0.6*0.15', res: '0.23' },
          { expr: '0.14 / pE', res: '0.608696' },
          { expr: 'binomPdf(80, pE, 18)', res: '0.105686' }
        ],
        'Alternativ lässt sich die Vierfeldertafel über ein zweistufiges Baumdiagramm (1. Stufe R, 2. Stufe E) herleiten.',
        [
          { expr: 'pE:=0.4*0.35 + 0.6*0.15', res: '0.23' },
          { expr: '0.14 / pE', res: '0.6087' },
          { expr: 'Binomial(80, pE, 18, false)', res: '0.1057' }
        ]
      ),
      answerTex: String.raw`P(E)=23\,\%,\quad P_E(R)=\tfrac{14}{23}\approx 60{,}87\,\%,\quad P(X=18)\approx 10{,}57\,\%`
    },

    {
      id: 'abi-sto-b3',
      nodeIds: ['sto-gauss', 'sto-dichte', 'sto-sigma'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Abfüllanlage: Normalverteilung, Zielwerte & Justierung von μ und σ',
      intro: 'Eine Abfüllanlage füllt Apfelsaftflaschen mit einer normalverteilten Füllmenge $X$ (in $\\text{ml}$) mit Erwartungswert $\\mu = 1005$ und Standardabweichung $\\sigma = 4$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Ausschussanteil $P(X < 1000)$ sowie ein zu $\\mu = 1005$ symmetrisches Intervall, in dem $95\\,\\%$ aller Flaschenfüllungen liegen.', be: 4, afb: 1 },
        { label: 'b)', text: 'Durch eine höhere Soll-Füllmenge $\\mu_{\\text{neu}}$ (bei konstantem $\\sigma = 4$) soll der Anteil $P(X < 1000)$ auf höchstens $2\\,\\%$ gesenkt werden. Bestimmen Sie $\\mu_{\\text{neu}}$.', be: 4, afb: 2 },
        { label: 'c)', text: 'Alternativ bleibt $\\mu = 1005$ unverändert, doch die Abfüllung wird präziser eingestellt. Berechnen Sie die maximal zulässige Standardabweichung $\\sigma_{\\text{neu}}$, damit höchstens $1\\,\\%$ der Flaschen weniger als $1000\\,\\text{ml}$ enthalten.', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Unterschreitung & 95%-Bereich', tex: String.raw`P(X<1000)\approx 10{,}56\,\%;\qquad \mu \pm 1{,}96\cdot 4 \;\Rightarrow\; [997{,}16\,\text{ml};\; 1012{,}84\,\text{ml}]` },
        { label: 'Zu b) Erwartungswert anpassen', tex: String.raw`\frac{1000 - \mu_{\text{neu}}}{4} = \Phi^{-1}(0{,}02) \approx -2{,}0537 \;\Rightarrow\; \mu_{\text{neu}} \approx 1008{,}21\,\text{ml}` },
        { label: 'Zu c) Standardabweichung anpassen', tex: String.raw`\frac{1000 - 1005}{\sigma_{\text{neu}}} = \Phi^{-1}(0{,}01) \approx -2{,}3263 \;\Rightarrow\; \sigma_{\text{neu}} \approx 2{,}15\,\text{ml}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'normCdf(-9E99, 1000, 1005, 4)', res: '0.10565' },
          { expr: '{1005 + invNorm(0.025, 0, 4), 1005 + invNorm(0.975, 0, 4)}', res: '{997.16, 1012.84}' },
          { expr: '1000 - 4*invNorm(0.02, 0, 1)', res: '1008.21' },
          { expr: '-5 / invNorm(0.01, 0, 1)', res: '2.14929' }
        ],
        'Alternativ lassen sich μ_neu und σ_neu direkt über nSolve(normCdf(-9E99, 1000, mu, 4)=0.02, mu) bestimmen.',
        [
          { expr: 'Normal(1005, 4, 1000)', res: '0.1056' },
          { expr: '1000 - 4*InversNormal(0, 1, 0.02)', res: '1008.21' },
          { expr: '-5 / InversNormal(0, 1, 0.01)', res: '2.15' }
        ]
      ),
      answerTex: String.raw`P(X<1000)\approx 10{,}56\,\%,\;\; [997{,}16;\,1012{,}84];\;\; \mu_{\text{neu}}\approx 1008{,}21\,\text{ml};\;\; \sigma_{\text{neu}}\approx 2{,}15\,\text{ml}`
    },

    {
      id: 'abi-sto-b4',
      nodeIds: ['sto-moivre', 'sto-sigma', 'sto-bernoulli', 'sto-kumuliert'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Überbuchung beim Flugverkehr: Moivre-Laplace & Stetigkeitskorrektur',
      intro: 'Eine Fluggesellschaft verkauft für ein Flugzeug mit $200$ Sitzplätzen insgesamt $n = 210$ Tickets, da erfahrungsgemäß jede buchende Person unabhängig von anderen mit $p = 92\\,\\%$ zum Abflug erscheint.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie mithilfe der Binomialverteilung die exakte Wahrscheinlichkeit, dass alle erscheinenden Fluggäste einen Sitzplatz erhalten.', be: 3, afb: 1 },
        { label: 'b)', text: 'Prüfen Sie die Laplace-Bedingung und berechnen Sie die Wahrscheinlichkeit aus a) näherungsweise über die Normalverteilung mit Stetigkeitskorrektur. Vergleichen Sie beide Werte.', be: 5, afb: 2 },
        { label: 'c)', text: 'Bestimmen Sie, wie viele Tickets die Gesellschaft höchstens verkaufen darf, damit mit mindestens $95\\,\\%$ Wahrscheinlichkeit niemand abgewiesen werden muss.', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Exakte Binomialwahrscheinlichkeit', tex: String.raw`X \sim B(210;\,0{,}92),\qquad P(X \le 200) \approx 0{,}9756 \;(97{,}56\,\%)` },
        { label: 'Zu b) Moivre-Laplace & Stetigkeitskorrektur', tex: String.raw`\mu = 193{,}2,\; \sigma = \sqrt{210\cdot 0{,}92\cdot 0{,}08} \approx 3{,}93 > 3;\quad \Phi\!\left(\frac{200{,}5 - 193{,}2}{3{,}9314}\right) \approx 0{,}9683 \;\text{(Abweichung } \approx 0{,}7\,\%\text{-Pkt.)}` },
        { label: 'Zu c) Maximale Ticketanzahl n', tex: String.raw`P_{n;\,0{,}92}(X\le 200) \ge 0{,}95:\quad n=211 \Rightarrow 0{,}9547,\quad n=212 \Rightarrow 0{,}9226 \;\Rightarrow\; n_{\max} = 211\text{ Tickets}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'binomCdf(210, 0.92, 0, 200)', res: '0.975589' },
          { expr: 'mu:=210*0.92', res: '193.2' },
          { expr: 's:=sqrt(210*0.92*0.08)', res: '3.93141' },
          { expr: 'normCdf(-9E99, 200.5, mu, s)', res: '0.968333' },
          { expr: 'binomCdf(211, 0.92, 0, 200)', res: '0.954692' },
          { expr: 'binomCdf(212, 0.92, 0, 200)', res: '0.922607' }
        ],
        'Bei p = 0,92 ist die Binomialverteilung leicht rechtsschief/schief; deshalb weicht Moivre-Laplace hier um rund 0,7 Prozentpunkte ab.',
        [
          { expr: 'Summe(Folge(Binomial(210, 0.92, k, false), k, 0, 200))', res: '0.9756' },
          { expr: 'Normal(193.2, 3.9314, 200.5)', res: '0.9683' }
        ]
      ),
      answerTex: String.raw`\text{Exakt } 97{,}56\,\%,\;\; \text{Näherung } 96{,}83\,\%,\;\; n_{\max}=211\text{ Tickets}`
    },

    {
      id: 'abi-sto-b5',
      nodeIds: ['sto-test-ein', 'sto-test-zwei', 'sto-fehler'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Lern-App: Einseitiger vs. zweiseitiger Test & Fehler 2. Art',
      intro: 'Bisher bestanden $60\\,\\%$ der Lernenden einen Eingangstest direkt beim ersten Versuch. Ein Team testet eine neue Lern-App an $n = 100$ zufällig ausgewählten Personen auf ein Signifikanzniveau von $\\alpha = 5\\,\\%$, um eine behauptete Steigerung der Erfolgsquote zu prüfen ($H_0: p \\le 0{,}60$ gegen $H_1: p > 0{,}60$).',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie den zugehörigen Ablehnungsbereich sowie die tatsächliche Irrtumswahrscheinlichkeit 1. Art.', be: 4, afb: 2 },
        { label: 'b)', text: 'Tatsächlich erhöht die App die Bestehensquote auf $p_1 = 0{,}72$. Berechnen Sie die Wahrscheinlichkeit für einen Fehler 2. Art.', be: 4, afb: 2 },
        { label: 'c)', text: 'Wie verändert sich die Entscheidung für $69$ bestandene Tests, wenn stattdessen ein zweiseitiger Test auf $\\alpha = 5\\,\\%$ ($2{,}5\\,\\%$ pro Seite) durchgeführt wird? Begründen Sie rechnerisch.', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Rechtsseitiger Ablehnungsbereich', tex: String.raw`P_{100;\,0{,}60}(X\ge 68) \approx 0{,}0615 > 0{,}05,\quad P(X\ge 69) \approx 0{,}0399 \le 0{,}05 \;\Rightarrow\; K=\{69,\dots,100\},\; \alpha_{\text{real}}\approx 3{,}99\,\%` },
        { label: 'Zu b) Fehler 2. Art bei p_1 = 0,72', tex: String.raw`\beta = P_{100;\,0{,}72}(X\le 68) \approx 0{,}2160 \;(21{,}60\,\%)` },
        { label: 'Zu c) Zweiseitiger Test im Vergleich', tex: String.raw`P_{100;\,0{,}60}(X\le 49)\approx 0{,}0168,\; P(X\ge 70)\approx 0{,}0248 \;\Rightarrow\; K_{\text{zwei}}=\{0,\dots,49\}\cup\{70,\dots,100\}. \text{ Mit } 69 \text{ wird } H_0 \text{ nicht mehr verworfen!}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'binomCdf(100, 0.60, 68, 100)', res: '0.061501' },
          { expr: 'binomCdf(100, 0.60, 69, 100)', res: '0.039851' },
          { expr: 'binomCdf(100, 0.72, 0, 68)', res: '0.21598' },
          { expr: 'binomCdf(100, 0.60, 70, 100)', res: '0.024782' }
        ],
        'Beim zweiseitigen Test wird das Signifikanzniveau auf beide Ränder aufgeteilt; die kritische Obergrenze steigt von 69 auf 70.',
        [
          { expr: '1 - Summe(Folge(Binomial(100, 0.60, k, false), k, 0, 68))', res: '0.0399' },
          { expr: 'Summe(Folge(Binomial(100, 0.72, k, false), k, 0, 68))', res: '0.216' }
        ]
      ),
      answerTex: String.raw`K=\{69,\dots,100\}\;(\alpha\approx 3{,}99\,\%);\;\; \beta\approx 21{,}60\,\% ;\;\; K_{\text{zwei}}=\{0,\dots,49\}\cup\{70,\dots,100\}`
    },

    {
      id: 'abi-sto-b6',
      nodeIds: ['sto-konfidenz', 'sto-sigma', 'sto-bernoulli'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'ÖPNV-Umfrage: Konfidenzintervall & Stichprobenplanung',
      intro: 'Bei einer repräsentativen Umfrage unter $n = 600$ Fahrgästen befürworten $k = 348$ Personen den Ausbau eines Nachtbusnetzes ($h = 0{,}58$).',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie zur Sicherheitswahrscheinlichkeit $95\\,\\%$ ($z = 1{,}96$) sowohl das genäherte als auch das exakte Konfidenzintervall für den unbekannten Bevölkerungsanteil $p$.', be: 5, afb: 2 },
        { label: 'b)', text: 'Ein Verkehrsplaner geht von einer Zustimmung von mindestens $62\\,\\%$ aus. Beurteilen Sie anhand Ihrer Ergebnisse aus a), ob $p = 0{,}62$ mit dem Stichprobenergebnis verträglich ist.', be: 3, afb: 2 },
        { label: 'c)', text: 'Wie groß muss eine neue Stichprobe mindestens sein, damit die halbe Breite des genäherten $95\\,\\%$-Konfidenzintervalls sicher höchstens $2{,}5$ Prozentpunkte beträgt?', be: 5, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Genähertes & exaktes 95%-Konfidenzintervall', tex: String.raw`e = 1{,}96\sqrt{\frac{0{,}58\cdot 0{,}42}{600}} \approx 0{,}0395 \Rightarrow K_{\text{näh}} \approx [0{,}5405;\; 0{,}6195];\quad K_{\text{exakt}} \approx [0{,}5401;\; 0{,}6189]` },
        { label: 'Zu b) Verträglichkeitsprüfung', tex: String.raw`0{,}62 \notin [0{,}5401;\; 0{,}6189] \text{ (und } 0{,}62 \notin [0{,}5405;\; 0{,}6195]) \;\Rightarrow\; p = 0{,}62 \text{ ist auf dem } 95\,\%\text{-Niveau nicht verträglich.}` },
        { label: 'Zu c) Worst-Case-Abschätzung p(1-p) ≤ 0,25', tex: String.raw`1{,}96\cdot\sqrt{\frac{0{,}25}{n}} \le 0{,}025 \;\Rightarrow\; n \ge \left(\frac{1{,}96}{0{,}025}\right)^2\cdot 0{,}25 = 1536{,}64 \;\Rightarrow\; n_{\min} = 1537` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'h:=0.58', res: 'Fertig' },
          { expr: 'n:=600', res: 'Fertig' },
          { expr: 'e:=1.96*sqrt(h*(1-h)/n)', res: '0.039493' },
          { expr: '{h - e, h + e}', res: '{0.540507, 0.619493}' },
          { expr: 'solve((p-h)^2 = 1.96^2*p*(1-p)/n, p)', res: 'p = 0.540121 or p = 0.618861' },
          { expr: '(1.96/0.025)^2 * 0.25', res: '1536.64' }
        ],
        'Da p(1-p) bei p = 0,5 maximal (= 0,25) ist, garantiert n = 1537 die Höchstbreite unabhängig vom wahren Anteil p.',
        [
          { expr: 'h:=0.58', res: 'definiert' },
          { expr: 'e:=1.96*sqrt(h*(1-h)/600)', res: '0.0395' },
          { expr: '{h - e, h + e}', res: '{0.5405, 0.6195}' },
          { expr: '(1.96/0.025)^2 * 0.25', res: '1536.64' }
        ]
      ),
      answerTex: String.raw`K_{\text{exakt}}\approx [54{,}01\,\% ;\, 61{,}89\,\%];\;\; 0{,}62 \text{ nicht verträglich};\;\; n_{\min} = 1537`
    },

    /* =========================================================================
       ERWEITERUNGSPAKET: 9 × TEIL A (RECHNERFREI) + 9 × TEIL B (MIT HILFSMITTELN)
       ========================================================================= */
    {
      id: 'abi-ana-a7',
      nodeIds: ['ana-exp', 'ana-regeln', 'ana-ableitung'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Produktfunktion mit e^(-2x): Tangentenbedingung & allgemeiner Zusammenhang',
      intro: 'Betrachtet werden zwei in $\\mathbb{R}$ definierte differenzierbare Funktionen $f$ und $g$ mit $g(x) = f(x)\\cdot e^{-2x}$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Weisen Sie nach: Wenn der Graph von $g$ im Punkt $(a\\mid g(a))$ eine waagerechte Tangente besitzt, dann gilt $f\'(a) = 2\\cdot f(a)$.', be: 3, afb: 3 },
        { label: 'b)', text: 'Es sei nun $f(x) = 3x - 1$. Bestimmen Sie die Stelle $a$, an der der Graph von $g$ eine waagerechte Tangente hat.', be: 2, afb: 1 }
      ],
      solutionSteps: [
        { label: 'Zu a) Produktregel & Bedingung g\'(a) = 0', tex: String.raw`g'(x) = \bigl(f'(x) - 2f(x)\bigr)\cdot e^{-2x}.\quad \text{Da } e^{-2a} > 0,\text{ folgt aus } g'(a)=0:\; f'(a) - 2f(a) = 0 \;\Longleftrightarrow\; f'(a) = 2f(a).` },
        { label: 'Zu b) Konkretes f(x) = 3x - 1 einsetzen', tex: String.raw`f'(a) = 2f(a) \;\Longleftrightarrow\; 3 = 2(3a - 1) = 6a - 2 \;\Longleftrightarrow\; 6a = 5 \;\Rightarrow\; a = \frac{5}{6}` }
      ],
      casSolution: null,
      answerTex: String.raw`f'(a) = 2f(a);\quad a = \frac{5}{6}`
    },

    {
      id: 'abi-ana-a8',
      nodeIds: ['ana-umkehr', 'ana-flaechen', 'ana-hdi'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 3,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Umkehrfunktion & Flächenbeziehung im Intervall [0; 4]',
      intro: 'Gegeben sind die für $x \\ge 0$ definierte Funktion $f(x) = \\frac{1}{4}x^2$ und ihre Umkehrfunktion $g(x) = 2\\sqrt{x}$. Die Graphen $G_f$ und $G_g$ schneiden sich nur bei $x = 0$ und $x = 4$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Begründen Sie geometrisch mithilfe des Quadrats mit der Seitenlänge $4$, dass $\\int_0^4 g(x)\\,dx = 16 - \\int_0^4 f(x)\\,dx$ gilt.', be: 3, afb: 3 },
        { label: 'b)', text: 'Berechnen Sie mithilfe von a) den exakten Inhalt der Fläche zwischen $G_g$ und $G_f$ auf $[0;\\, 4]$.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Spiegelung an der Winkelhalbierenden y = x', tex: String.raw`\text{Das Quadrat } [0;4]\times[0;4] \text{ hat den Inhalt } 16.\text{ Durch Spiegelung an } y=x \text{ entspricht die Fläche unter } G_g \text{ dem Komplement der Fläche unter } G_f.` },
        { label: 'Zu b) Exaktes Integral über f', tex: String.raw`\int_0^4 \frac{1}{4}x^2\,dx = \Big[\frac{1}{12}x^3\Big]_0^4 = \frac{64}{12} = \frac{16}{3} \;\Rightarrow\; A = \int_0^4\bigl(g(x)-f(x)\bigr)\,dx = 16 - 2\cdot\frac{16}{3} = \frac{16}{3}` }
      ],
      casSolution: null,
      answerTex: String.raw`A = \frac{16}{3}\text{ FE}`
    },

    {
      id: 'abi-ana-a9',
      nodeIds: ['ana-steckbrief', 'ana-ganzrational', 'ana-kurven'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Symmetrisches Polynom 4. Grades rekonstruieren',
      intro: 'Der Graph einer ganzrationalen Funktion $f$ vierten Grades ist achsensymmetrisch zur $y$-Achse, hat bei $T(2\\mid 0)$ einen Tiefpunkt auf der $x$-Achse und schneidet die $y$-Achse bei $S_y(0\\mid 4)$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Begründen Sie, dass $f$ die Form $f(x) = a x^4 + b x^2 + 4$ besitzt, und ermitteln Sie $a$ und $b$.', be: 3, afb: 2 },
        { label: 'b)', text: 'Weisen Sie ohne weitere Ableitung begründet nach, dass $S_y(0\\mid 4)$ ein lokaler Hochpunkt von $f$ ist.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Achsensymmetrie & Tiefpunkt bei x = 2', tex: String.raw`\text{Nur gerade Exponenten, } f(0)=4 \Rightarrow c=4.\quad f(2)=16a+4b+4=0,\;\; f'(2)=32a+4b=0 \;\Rightarrow\; 16a-4=0 \Rightarrow a=\frac{1}{4},\; b=-2` },
        { label: 'Zu b) Vorzeichenargument an den Nullstellen', tex: String.raw`f(x) = \frac{1}{4}(x^2-4)^2 \text{ nimmt wegen } a>0 \text{ rechts und links von } x=0 \text{ hin zu den Tiefpunkten } (\pm 2\mid 0) \text{ ab } \Rightarrow \text{lokales Maximum bei } (0\mid 4).` }
      ],
      casSolution: null,
      answerTex: String.raw`f(x) = \frac{1}{4}x^4 - 2x^2 + 4`
    },

    {
      id: 'abi-geo-a7',
      nodeIds: ['geo-ebenen-koord', 'geo-spuren', 'geo-grundlagen'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB I–II',
      be: 5,
      title: 'Quader im Koordinatensystem: Schnittfläche & Teilvolumen',
      intro: 'Ein Quader $ABCDEFGH$ hat die Grundfläche $A(0\\mid 0\\mid 0)$, $B(6\\mid 0\\mid 0)$, $C(6\\mid 4\\mid 0)$, $D(0\\mid 4\\mid 0)$ und die Höhe $4$ ($E(0\\mid 0\\mid 4)$). Eine Ebene $K$ enthält die Punkte $A$, $B$ sowie den Mittelpunkt $M$ der Kante $\\overline{FG}$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Geben Sie die Koordinaten von $M$ an und bestimmen Sie eine Koordinatengleichung der Ebene $K$.', be: 3, afb: 2 },
        { label: 'b)', text: 'Die Ebene $K$ schneidet vom Quader ein dreiseitiges Prisma ab. Berechnen Sie das Volumen dieses kleineren Teilkörpers.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Mittelpunkt M & Normalenvektor', tex: String.raw`F(6\mid 0\mid 4),\; G(6\mid 4\mid 4) \Rightarrow M(6\mid 2\mid 4).\quad \overrightarrow{AB}=\begin{pmatrix}6\\0\\0\end{pmatrix},\; \overrightarrow{AM}=\begin{pmatrix}6\\2\\4\end{pmatrix} \;\Rightarrow\; \vec{n}=\begin{pmatrix}0\\-24\\12\end{pmatrix} \;\Rightarrow\; K:\; 2x_2 - x_3 = 0` },
        { label: 'Zu b) Dreieckiges Prisma entlang der x1-Achse', tex: String.raw`\text{Rechtwinklige Grundfläche in der } x_2x_3\text{-Ebene: } g=2,\; h=4 \;\Rightarrow\; A_{\triangle}=\frac{1}{2}\cdot 2\cdot 4=4,\quad V = 4\cdot 6 = 24\text{ VE}` }
      ],
      casSolution: null,
      answerTex: String.raw`M(6\mid 2\mid 4),\quad K:\; 2x_2 - x_3 = 0,\quad V = 24\text{ VE}`
    },

    {
      id: 'abi-geo-a8',
      nodeIds: ['geo-lage-ge', 'geo-abst-pe', 'geo-geraden'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II',
      be: 5,
      title: 'Gerade & Ebenenschar: Parallelität und konstanter Abstand',
      intro: 'Gegeben sind die Gerade $g: \\vec{x} = \\begin{pmatrix}1\\\\2\\\\4\\end{pmatrix} + r\\begin{pmatrix}2\\\\-1\\\\2\\end{pmatrix}$ sowie für $k\\in\\mathbb{R}$ die Ebenenschar $E_k: x_1 + 4x_2 + x_3 = k$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Zeigen Sie, dass die Gerade $g$ zu jeder Ebene der Schar $E_k$ parallel verläuft.', be: 2, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie alle Werte von $k$, für die die Gerade $g$ zur Ebene $E_k$ genau den Abstand $d = 3\\sqrt{2}$ hat.', be: 3, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Skalarprodukt Normalenvektor · Richtungsvektor', tex: String.raw`\vec{n}\cdot\vec{u} = \begin{pmatrix}1\\4\\1\end{pmatrix}\cdot\begin{pmatrix}2\\-1\\2\end{pmatrix} = 2 - 4 + 2 = 0 \;\Rightarrow\; g \parallel E_k \text{ für alle } k\in\mathbb{R}` },
        { label: 'Zu b) Abstand eines Geradenpunkts per HNF', tex: String.raw`|\vec{n}| = \sqrt{1+16+1} = 3\sqrt{2};\quad d(P,E_k) = \frac{|1+8+4 - k|}{3\sqrt{2}} = 3\sqrt{2} \Leftrightarrow |13 - k| = 18 \;\Rightarrow\; k_1 = -5,\; k_2 = 31` }
      ],
      casSolution: null,
      answerTex: String.raw`\vec{n}\cdot\vec{u}=0;\;\; k_1 = -5,\; k_2 = 31`
    },

    {
      id: 'abi-geo-a9',
      nodeIds: ['geo-gauss', 'geo-lage-ee'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 3,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Parameter-LGS mit dem Gauß-Verfahren untersuchen',
      intro: 'Betrachtet wird für $a \\in \\mathbb{R}$ das lineare Gleichungssystem:',
      introTex: String.raw`\begin{aligned} \text{I: }\quad x_1 + 2x_2 - x_3 &= 3 \\ \text{II: }\quad 2x_1 + 5x_2 + x_3 &= 8 \\ \text{III: }\quad x_1 + 3x_2 + (a+1)x_3 &= 6 \end{aligned}`,
      subtasks: [
        { label: 'a)', text: 'Bringen Sie das System mithilfe des Gauß-Algorithmus auf Stufenform.', be: 3, afb: 1 },
        { label: 'b)', text: 'Begründen Sie, für welchen Wert von $a$ die drei zugehörigen Ebenen keinen gemeinsamen Schnittpunkt besitzen, und lösen Sie das LGS für $a = 0$.', be: 2, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Gauß-Umformung', tex: String.raw`\text{II}-2\cdot\text{I}: x_2+3x_3=2;\quad \text{III}-\text{I}: x_2+(a+2)x_3=3 \;\Rightarrow\; \text{III}^*-\text{II}^*: (a-1)x_3 = 1` },
        { label: 'Zu b) Lösbarkeitsfall & Lösung für a = 0', tex: String.raw`a=1 \Rightarrow 0\cdot x_3=1\;(\text{keine Lösung!});\quad a=0 \Rightarrow x_3=-1,\; x_2=5,\; x_1=-8` }
      ],
      casSolution: null,
      answerTex: String.raw`a=1:\text{ keine Lösung};\quad a=0:\; (-8;\, 5;\, -1)`
    },

    {
      id: 'abi-sto-a7',
      nodeIds: ['sto-bernoulli', 'sto-zufall'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II',
      be: 5,
      title: 'Zwei Binomialverteilungen: Parameter & Streuung vergleichen',
      intro: 'Betrachtet werden zwei binomialverteilte Zufallsgrößen $X_1 \\sim B(n_1;\\, p_1)$ mit $E(X_1) = 12$ und $X_2 \\sim B(n_2;\\, p_2)$ mit $E(X_2) = 36$, wobei $n_1 = n_2$ gilt.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Weisen Sie rechnerisch nach, dass $p_2 = 3\\cdot p_1$ gilt, und geben Sie die maximal mögliche Trefferanzahl an, falls $p_2 = 0{,}75$ bekannt ist.', be: 3, afb: 2 },
        { label: 'b)', text: 'Entscheiden und begründen Sie für $n_1 = n_2 = 48$ ($p_1 = 0{,}25$, $p_2 = 0{,}75$), welche der beiden Verteilungen die größere Standardabweichung besitzt.', be: 2, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Verhältnis der Erwartungswerte', tex: String.raw`n_1 p_1 = 12,\;\; n_2 p_2 = 36 \text{ mit } n_1=n_2 \;\Rightarrow\; \frac{n_2 p_2}{n_1 p_1} = \frac{p_2}{p_1} = \frac{36}{12} = 3 \Rightarrow p_2=3p_1;\quad 48\cdot 0{,}75 = 36 \Rightarrow n=48` },
        { label: 'Zu b) Symmetrie von p(1-p)', tex: String.raw`0{,}25\cdot 0{,}75 = 0{,}75\cdot 0{,}25 \;\Rightarrow\; \sigma_1 = \sqrt{48\cdot 0{,}25\cdot 0{,}75} = 3 = \sigma_2\; (\text{beide gleich groß!})` }
      ],
      casSolution: null,
      answerTex: String.raw`p_2 = 3p_1,\; n = 48;\quad \sigma_1 = \sigma_2 = 3`
    },

    {
      id: 'abi-sto-a8',
      nodeIds: ['sto-laplace', 'sto-kombinatorik', 'sto-zufall'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 3,
      afbRange: 'AFB II–III',
      be: 5,
      title: 'Mehrfacher Würfelwurf: Produktterme verallgemeinern',
      intro: 'Ein regulärer sechsseitiger Spielwürfel (Zahlen $1$ bis $6$) wird mehrfach unabhängig geworfen.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bei zwei Würfen gibt $X$ das Produkt der Augenzahlen an. Begründen Sie, dass $P(X = 6) = 2\\cdot P(X = 8)$ gilt.', be: 2, afb: 2 },
        { label: 'b)', text: 'Der Würfel wird nun $n$-mal geworfen ($n \\ge 3$). Geben Sie einen Term für die Wahrscheinlichkeit an, dass das Produkt aller $n$ erzielten Augenzahlen genau $2$, $3$ oder $5$ ist.', be: 3, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Produktzerlegung für 6 und 8', tex: String.raw`X=6:\; \{(1;6),(6;1),(2;3),(3;2)\}\;(4\text{ Paare} \Rightarrow \tfrac{4}{36});\quad X=8:\; \{(2;4),(4;2)\}\;(2\text{ Paare} \Rightarrow \tfrac{2}{36})` },
        { label: 'Zu b) Primzahl-Produkt aus n Faktoren', tex: String.raw`\text{Produkt ist genau eine der Primzahlen } 2, 3, 5 \;\Longleftrightarrow\; \text{genau eine von } n \text{ Stellen zeigt } 2, 3 \text{ oder } 5,\text{ die anderen } n-1 \text{ zeigen } 1.` },
        { label: 'Zu b) Term aufstellen', tex: String.raw`P = n\cdot \frac{3}{6}\cdot \left(\frac{1}{6}\right)^{n-1} = \frac{3n}{6^n} = \frac{n}{2\cdot 6^{n-1}}` }
      ],
      casSolution: null,
      answerTex: String.raw`\text{a) } P(X=6)=\tfrac{4}{36}=2\cdot\tfrac{2}{36}=2\cdot P(X=8);\quad \text{b) } P = \frac{3n}{6^n}`
    },

    {
      id: 'abi-sto-a9',
      nodeIds: ['sto-konfidenz', 'sto-sigma'],
      examPart: 'Teil A',
      hilfsmittelfrei: true,
      afb: 2,
      afbRange: 'AFB II',
      be: 5,
      title: 'Stichprobenanteil & 95%-Konfidenzintervall ohne Taschenrechner abschätzen',
      intro: 'Bei einer Umfrage unter $n = 400$ Personen stimmen $256$ Personen einem Vorschlag zu ($h = 0{,}64$). Zur Berechnung eines genäherten $95\\,\\%$-Konfidenzintervalls darf mit $z \\approx 2$ gerechnet werden.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Standardfehler $\\sqrt{\\frac{h(1-h)}{n}}$ exakt als Dezimalzahl und bestimmen Sie damit das genäherte $95\\,\\%$-Konfidenzintervall.', be: 3, afb: 1 },
        { label: 'b)', text: 'Beurteilen Sie anhand des Intervalls aus a), ob eine Zustimmungsquote von $60\\,\\%$ mit der Stichprobe verträglich ist.', be: 2, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Quadratzahl unter der Wurzel erkennen!', tex: String.raw`\sqrt{\frac{0{,}64\cdot 0{,}36}{400}} = \frac{0{,}8\cdot 0{,}6}{20} = \frac{0{,}48}{20} = 0{,}024;\qquad e \approx 2\cdot 0{,}024 = 0{,}048 \;\Rightarrow\; [0{,}592;\; 0{,}688]` },
        { label: 'Zu b) Prüfung für p = 0,60', tex: String.raw`0{,}60 \in [0{,}592;\; 0{,}688] \;\Rightarrow\; \text{Ja, ein Anteil von } 60\,\% \text{ ist verträglich!}` }
      ],
      casSolution: null,
      answerTex: String.raw`\sigma_h = 0{,}024,\quad [59{,}2\,\% ;\, 68{,}8\,\%],\quad p=0{,}60 \text{ verträglich}`
    },

    /* =========================================================================
       ERWEITERUNGSPAKET: 9 × TEIL B (MIT HILFSMITTELN / CAS)
       ========================================================================= */
    {
      id: 'abi-ana-b7',
      nodeIds: ['ana-scharen', 'ana-flaechen', 'ana-ganzrational', 'ana-kurven'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Kubische Schar & Parabelschar: Flächenvergleich in Abhängigkeit von k',
      intro: 'Gegeben sind für $k > 0$ die Funktionen $f_k(x) = \\frac{1}{k}x^2(x - 3k)$ und $g_k(x) = x(x - 3k)$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Bestimmen Sie den Tiefpunkt von $f_k$ in Abhängigkeit von $k$ sowie die Nullstellen beider Funktionen.', be: 4, afb: 1 },
        { label: 'b)', text: 'Berechnen Sie den Inhalt der Fläche zwischen $G_{f_k}$ und der $x$-Achse für $k = 2$.', be: 3, afb: 2 },
        { label: 'c)', text: 'Zeigen Sie, dass $G_{f_k}$ und $G_{g_k}$ genau drei Schnittpunkte haben, und untersuchen Sie, ob der Inhalt der gesamten eingeschlossenen Fläche für alle $k > 0$ kleiner als $3k^3$ ist.', be: 6, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullstellen & Tiefpunkt', tex: String.raw`f_k(x)=0 \Rightarrow x_1=0\;\text{(doppelt)},\; x_2=3k;\qquad f_k'(x)=\frac{3x^2-6kx}{k}=0 \Rightarrow x_T=2k,\; T_k(2k\mid -4k^2)` },
        { label: 'Zu b) Fläche unter x-Achse für k = 2', tex: String.raw`A = \int_0^6 |f_2(x)|\,dx = \int_0^6 \left(-\frac{1}{2}x^3 + 3x^2\right)dx = 54\text{ FE}` },
        { label: 'Zu c) Zwei Teilflächen zwischen f_k und g_k addieren', tex: String.raw`f_k(x)=g_k(x) \Rightarrow x\in\{0,\, k,\, 3k\};\quad A(k)=\int_0^k(f_k-g_k)\,dx + \int_k^{3k}(g_k-f_k)\,dx = \frac{5}{12}k^3 + \frac{8}{3}k^3 = \frac{37}{12}k^3 > 3k^3\; (\text{Aussage falsch!})` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'f(x,k):=(1/k)*x^2*(x-3*k)', res: 'Fertig' },
          { expr: 'g(x,k):=x*(x-3*k)', res: 'Fertig' },
          { expr: 'solve(d/dx(f(x,k),x)=0, x)', res: 'x = 0 or x = 2*k' },
          { expr: 'integral(abs(f(x,2)), x, 0, 6)', res: '54' },
          { expr: 'integral(f(x,k)-g(x,k), x, 0, k) + integral(g(x,k)-f(x,k), x, k, 3*k) | k>0', res: '37*k^3/12' }
        ],
        'Da 37/12 ≈ 3,083 > 3 gilt, übersteigt der Flächeninhalt 3k³ für jedes k > 0.',
        [
          { expr: 'f(x):=0.5*x^2*(x-6)', res: 'definiert' },
          { expr: 'g(x):=x*(x-6)', res: 'definiert' },
          { expr: 'Integral(abs(f), 0, 6)', res: '54' },
          { expr: 'IntegralZwischen(f, g, 0, 2) + IntegralZwischen(g, f, 2, 6)', res: '24.67' }
        ]
      ),
      answerTex: String.raw`T_k(2k\mid -4k^2);\;\; A_{k=2}=54;\;\; A(k)=\frac{37}{12}k^3 > 3k^3\;\text{(Aussage falsch)}`
    },

    {
      id: 'abi-ana-b8',
      nodeIds: ['ana-trig', 'ana-bestand', 'ana-flaechen', 'ana-hdi'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Gezeiten-Strömung: Geschwindigkeit, maximale Beschleunigung & Gesamtweg',
      intro: 'In einem Hafenkanal wird die Strömungsgeschwindigkeit eines Messbojes für $0 \\le t \\le 12$ ($t$ in Stunden) modelliert durch ($v(t)$ in $\\text{km/h}$):',
      introTex: String.raw`v(t) = 2{,}4\cdot\sin\!\left(\frac{\pi}{6}t\right) + 0{,}6`,
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie die Zeitpunkte innerhalb eines $12$-Stunden-Zyklus, zu denen die Strömung vollständig zum Stillstand kommt ($v(t) = 0$).', be: 4, afb: 2 },
        { label: 'b)', text: 'Bestimmen Sie die maximale positive Beschleunigung $v\'(t)$ im betrachteten Zeitraum.', be: 3, afb: 2 },
        { label: 'c)', text: 'Berechnen Sie die Nettoverlagerung $\\int_0^{12} v(t)\\,dt$ sowie den insgesamt zurückgelegten Strömungsweg und erklären Sie den Unterschied.', be: 6, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Nullstellen im Intervall [0; 12]', tex: String.raw`2{,}4\sin\!\left(\tfrac{\pi}{6}t\right)=-0{,}6 \;\Rightarrow\; t_1 \approx 6{,}48\,\text{h},\quad t_2 \approx 11{,}52\,\text{h}` },
        { label: 'Zu b) Maximale Ableitung v\'(t)', tex: String.raw`v'(t) = 2{,}4\cdot\frac{\pi}{6}\cos\!\left(\tfrac{\pi}{6}t\right) = 0{,}4\pi\cos\!\left(\tfrac{\pi}{6}t\right) \;\Rightarrow\; v'_{\max} = 0{,}4\pi \approx 1{,}26\,\text{km/h}^2\; (\text{bei } t=0, 12)` },
        { label: 'Zu c) Nettoverlagerung vs. Betragsintegral', tex: String.raw`\int_0^{12} v(t)\,dt = 7{,}2\,\text{km}\;(\text{effektive Drift}),\qquad \int_0^{12} |v(t)|\,dt \approx 18{,}91\,\text{km}\;(\text{Hin- plus Rückweg bei Ebbe/Flut}).` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'v(t):=2.4*sin(pi/6*t)+0.6', res: 'Fertig' },
          { expr: 'solve(v(t)=0, t) | 0<=t<=12', res: 't = 6.48258 or t = 11.5174' },
          { expr: 'approx(0.4*pi)', res: '1.25664' },
          { expr: 'integral(v(t), t, 0, 12)', res: '7.2' },
          { expr: 'approx(integral(abs(v(t)), t, 0, 12))', res: '18.9106' }
        ],
        'Das Vorzeichen von v(t) wechselt zwischen t1 ≈ 6,48 h und t2 ≈ 11,52 h (Rückströmung); abs() summiert daher beide Wegstrecken.',
        [
          { expr: 'v(t):=2.4*sin(pi/6*t)+0.6', res: 'definiert' },
          { expr: 'Löse(v(t)=0, t)', res: '{t = 6.48, t = 11.52}' },
          { expr: 'Integral(v, 0, 12)', res: '7.2' },
          { expr: 'Integral(abs(v), 0, 12)', res: '18.91' }
        ]
      ),
      answerTex: String.raw`t_1\approx 6{,}48\,\text{h},\; t_2\approx 11{,}52\,\text{h};\;\; a_{\max}\approx 1{,}26\,\text{km/h}^2;\;\; 7{,}2\,\text{km}\text{ vs. }18{,}91\,\text{km}`
    },

    {
      id: 'abi-ana-b9',
      nodeIds: ['ana-ln', 'ana-volumen', 'ana-ableitung', 'ana-grenzwerte'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Schalltrichter: Logarithmus-Profil, Tangente & Rotationsvolumen',
      intro: 'Das innere Querschnittsprofil eines Schalltrichters wird für $0 \\le x \\le 8$ ($x$ und $r(x)$ in $\\text{cm}$) beschrieben durch',
      introTex: String.raw`r(x) = 1 + 2\cdot\ln(x + 1)`,
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Eintritts- und Austrittsradius $r(0)$ bzw. $r(8)$ sowie das Krümmungsverhalten von $r$ auf $[0;\\, 8]$.', be: 4, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie die Gleichung der Tangente an den Graphen von $r$ an der Stelle $x_0 = 3$.', be: 4, afb: 2 },
        { label: 'c)', text: 'Der Trichter entsteht durch Rotation von $r$ um die $x$-Achse auf $[0;\\, 8]$. Berechnen Sie das umschlossene Luftvolumen in $\\text{cm}^3$.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Randradien & zweite Ableitung', tex: String.raw`r(0)=1\,\text{cm},\quad r(8)=1+2\ln(9)\approx 5{,}39\,\text{cm};\quad r'(x)=\frac{2}{x+1}>0,\;\; r''(x)=-\frac{2}{(x+1)^2}<0\;(\text{streng rechtsgekrümmt})` },
        { label: 'Zu b) Tangente bei x0 = 3', tex: String.raw`r(3)=1+2\ln(4)\approx 3{,}77,\quad r'(3)=0{,}5 \;\Rightarrow\; t(x)=0{,}5(x-3)+1+2\ln(4)\approx 0{,}5x + 2{,}27` },
        { label: 'Zu c) Rotationsvolumen', tex: String.raw`V = \pi\int_0^8 \bigl(1+2\ln(x+1)\bigr)^2 dx \approx 423{,}17\,\text{cm}^3` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'r(x):=1+2*ln(x+1)', res: 'Fertig' },
          { expr: 'approx(r(8))', res: '5.39445' },
          { expr: 'approx(tangentLine(r(x), x, 3))', res: '0.5*x + 2.27259' },
          { expr: 'approx(pi*integral((r(x))^2, x, 0, 8))', res: '423.174' }
        ],
        'Da x ≥ 0 gilt, ist das Argument x + 1 stets mindestens 1 > 0 – es tritt keine Polstelle auf.',
        [
          { expr: 'r(x):=1+2*ln(x+1)', res: 'definiert' },
          { expr: 'Tangente(3, r)', res: 'y = 0.5x + 2.27' },
          { expr: 'pi*Integral(r^2, 0, 8)', res: '423.17' }
        ]
      ),
      answerTex: String.raw`r(8)\approx 5{,}39\,\text{cm}\;(\text{rechtsgekrümmt});\;\; t(x)\approx 0{,}5x+2{,}27;\;\; V\approx 423{,}17\,\text{cm}^3`
    },

    {
      id: 'abi-geo-b7',
      nodeIds: ['geo-ebenen-koord', 'geo-winkel', 'geo-abst-pe'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Abspannfläche eines Pylons: Neigungswinkel, Abstand & Lotfußpunkt',
      intro: 'Eine Schar ebener Glasfassaden eines Bahnhofsgebäudes wird für $a \\ge 0$ beschrieben durch $E_a: a x_1 + 3x_2 + 5x_3 = 30$ ($1\\text{ LE} = 1\\,\\text{m}$, Erdboden bei $x_3 = 0$). Auf einer Lichtbrücke befindet sich der Messpunkt $P(5\\mid 5\\mid 9)$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Neigungswinkel der Fassade $E_0$ gegenüber dem horizontalen Erdboden und begründen Sie die besondere Lage von $E_0$.', be: 4, afb: 1 },
        { label: 'b)', text: 'Bestimmen Sie den Parameter $a > 0$ so, dass die Fassade $E_a$ unter genau $45^\\circ$ zum Erdboden geneigt ist.', be: 4, afb: 2 },
        { label: 'c)', text: 'Berechnen Sie für $a = 4$ den Abstand des Punkts $P$ zur Fassade $E_4$ sowie den Lotfußpunkt $F$ auf $E_4$.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Neigung von E0 (3x2 + 5x3 = 30)', tex: String.raw`x_1\text{ fehlt } \Rightarrow E_0 \parallel x_1\text{-Achse};\qquad \cos(\alpha)=\frac{5}{\sqrt{34}} \;\Rightarrow\; \alpha \approx 30{,}96^\circ` },
        { label: 'Zu b) Neigungswinkel 45° bestimmen', tex: String.raw`\cos(45^\circ) = \frac{1}{\sqrt{2}} = \frac{5}{\sqrt{a^2+34}} \;\Longleftrightarrow\; a^2 + 34 = 50 \;\Rightarrow\; a = 4\; (a>0)` },
        { label: 'Zu c) HNF-Abstand & Lotfußpunkt für E4', tex: String.raw`|\vec{n}_4|=\sqrt{50}=5\sqrt{2},\quad d(P,E_4)=\frac{|20+15+45-30|}{5\sqrt{2}} = 5\sqrt{2}\approx 7{,}07\,\text{m};\quad F = P - 1\cdot\vec{n}_4 = (1\mid 2\mid 4)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'approx(arccos(5/sqrt(34))*180/pi)', res: '30.9638' },
          { expr: 'solve(5/sqrt(a^2+34)=1/sqrt(2), a) | a>0', res: 'a = 4' },
          { expr: 'approx(50/sqrt(50))', res: '7.07107' },
          { expr: 'solve(dotP([4,3,5], [5,5,9]+t*[4,3,5])=30, t)', res: 't = -1' }
        ],
        'Mit t = -1 ergibt der Lotgeradenansatz P + t·n4 direkt den exakten Lotfußpunkt F(1 | 2 | 4).',
        [
          { expr: 'Winkel(3y+5z=30, z=0)', res: '30.96°' },
          { expr: 'Löse(5/sqrt(a^2+34)=1/sqrt(2), a)', res: '{a = -4, a = 4}' },
          { expr: 'Abstand((5,5,9), 4x+3y+5z=30)', res: '7.07' }
        ]
      ),
      answerTex: String.raw`\alpha_0\approx 30{,}96^\circ;\;\; a = 4;\;\; d = 5\sqrt{2}\approx 7{,}07\,\text{m},\;\; F(1\mid 2\mid 4)`
    },

    {
      id: 'abi-geo-b8',
      nodeIds: ['geo-lage-gg', 'geo-abst-ww', 'geo-lage-ge'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 14,
      title: 'Zwei Seilbahnen: Seilabstand vs. gleichzeitige Gondel-Annäherung',
      intro: 'Die geradlinigen Tragseile zweier Bergbahnen werden im Raum ($1\\text{ LE} = 10\\,\\text{m}$) beschrieben durch $g: \\vec{x} = \\begin{pmatrix}0\\\\2\\\\12\\end{pmatrix} + t\\begin{pmatrix}3\\\\4\\\\1\\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix}12\\\\2\\\\8\\end{pmatrix} + s\\begin{pmatrix}-1\\\\4\\\\2\\end{pmatrix}$. Zwei Gondeln starten bei $t = s = 0$ gleichzeitig.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Weisen Sie nach, dass die Tragseile windschief sind, und berechnen Sie den geringsten geometrischen Abstand der beiden Seile.', be: 5, afb: 2 },
        { label: 'b)', text: 'Berechnen Sie den geringsten zeitgleichen Abstand $|\\vec{g}(t) - \\vec{h}(t)|$ der beiden fahrenden Gondeln ($s = t$) und erklären Sie, warum dieser größer ist als das Ergebnis aus a).', be: 5, afb: 3 },
        { label: 'c)', text: 'Seilbahn $g$ durchstößt eine ebene Berghangfläche $E: 2x_1 + x_2 + 2x_3 = 48$ an der Bergstation. Bestimmen Sie deren Koordinaten.', be: 4, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Windschiefheit & minimaler Seilabstand', tex: String.raw`\vec{n}=\begin{pmatrix}3\\4\\1\end{pmatrix}\times\begin{pmatrix}-1\\4\\2\end{pmatrix}=\begin{pmatrix}4\\-7\\16\end{pmatrix},\quad d(g,h)=\frac{|(12,0,-4)^T\cdot\vec{n}|}{\sqrt{321}}=\frac{16}{\sqrt{321}}\approx 0{,}893\,\text{LE}\;(8{,}93\,\text{m})` },
        { label: 'Zu b) Zeitgleicher Gondelabstand s = t minimieren', tex: String.raw`\vec{g}(t)-\vec{h}(t)=\begin{pmatrix}4t-12\\0\\4-t\end{pmatrix} \;\Rightarrow\; d(t)=\sqrt{17t^2-104t+160},\quad t_{\min}=\frac{52}{17}\approx 3{,}06,\; d_{\min}\approx 0{,}970\,\text{LE}\;(9{,}70\,\text{m})` },
        { label: 'Zu c) Durchstoßpunkt durch Bergflanke E', tex: String.raw`2(3t)+(2+4t)+2(12+t)=48 \Leftrightarrow 12t=22 \Rightarrow t=\frac{11}{6} \;\Rightarrow\; B\!\left(5{,}5\,\middle|\,\tfrac{28}{3}\,\middle|\,\tfrac{83}{6}\right)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'g(t):=[0,2,12]+t*[3,4,1]', res: 'Fertig' },
          { expr: 'h(s):=[12,2,8]+s*[-1,4,2]', res: 'Fertig' },
          { expr: 'n:=crossP([3,4,1],[-1,4,2])', res: '[4, -7, 16]' },
          { expr: 'approx(abs(dotP([12,0,-4], n))/norm(n))', res: '0.893033' },
          { expr: 't0:=fMin(norm(g(t)-h(t)), t)', res: 't = 52/17' },
          { expr: 'approx(norm(g(52/17)-h(52/17)))', res: '0.970143' }
        ],
        'Bei Teil b) müssen beide Parameter gleich (s = t) gesetzt werden; die Gondeln passieren die geometrisch nächste Engstelle nicht exakt zur selben Zeit.',
        [
          { expr: 'g:=Gerade((0,2,12), Vektor((3,4,1)))', res: 'definiert' },
          { expr: 'h:=Gerade((12,2,8), Vektor((-1,4,2)))', res: 'definiert' },
          { expr: 'Abstand(g, h)', res: '0.89' }
        ]
      ),
      answerTex: String.raw`d(g,h)\approx 8{,}93\,\text{m};\;\; d_{\text{Gondeln, min}}\approx 9{,}70\,\text{m};\;\; B\!\left(5{,}5\,\middle|\,\tfrac{28}{3}\,\middle|\,\tfrac{83}{6}\right)`
    },

    {
      id: 'abi-geo-b9',
      nodeIds: ['geo-matrizen-op', 'geo-uebergang', 'geo-grenzmatrix'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Altersstruktur-Matrix: Populationsentwicklung, Rückrechnung & Konstanz',
      intro: 'Die jährliche Entwicklung einer in drei Altersklassen (Jungtiere, Junge Erwachsene, Alt-Tiere) unterteilten Vogelpopulation wird durch die Übergangsmatrix $L$ beschrieben:',
      introTex: String.raw`L = \begin{pmatrix} 0 & 1{,}2 & 2 \\ 0{,}5 & 0 & 0 \\ 0 & 0{,}4 & 0 \end{pmatrix}`,
      subtasks: [
        { label: 'a)', text: 'Erläutern Sie die Bedeutung der Einträge $1{,}2$, $0{,}5$ und $0{,}4$ im Sachkontext und berechnen Sie für die Startpopulation $\\vec{v}_0 = \\begin{pmatrix}100\\\\40\\\\20\\end{pmatrix}$ die Bestände nach $1$ und nach $2$ Jahren.', be: 5, afb: 1 },
        { label: 'b)', text: 'In einem Jahr wird die Verteilung $\\vec{w}_1 = \\begin{pmatrix}72\\\\30\\\\12\\end{pmatrix}$ gezählt. Bestimmen Sie mithilfe von $L^{-1}$ die Populationsverteilung ein Jahr zuvor.', be: 4, afb: 2 },
        { label: 'c)', text: 'Zeigen Sie, dass sich ein Bestand im Verhältnis $5 : 2{,}5 : 1$ von Jahr zu Jahr exakt reproduziert ($L\\cdot\\vec{v}^* = \\vec{v}^*$).', be: 4, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Sachdeutung & Folgejahre', tex: String.raw`1{,}2\text{ bzw. }2:\text{ Geburtenraten pro Tier};\;\; 0{,}5\text{ bzw. }0{,}4:\text{ Überlebensraten}.\quad \vec{v}_1 = L\vec{v}_0 = \begin{pmatrix}88\\50\\16\end{pmatrix},\quad \vec{v}_2 = \begin{pmatrix}92\\44\\20\end{pmatrix}` },
        { label: 'Zu b) Vorjahr über Inverse L^(-1)', tex: String.raw`\vec{w}_0 = L^{-1}\cdot\begin{pmatrix}72\\30\\12\end{pmatrix} = \begin{pmatrix}60\\30\\18\end{pmatrix}` },
        { label: 'Zu c) Stationärer Fixvektor (Wachstumsfaktor 1)', tex: String.raw`L\cdot\begin{pmatrix}5k\\2{,}5k\\1k\end{pmatrix} = \begin{pmatrix}3k+2k\\2{,}5k\\k\end{pmatrix} = \begin{pmatrix}5k\\2{,}5k\\k\end{pmatrix}\;\checkmark` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'L:=[0,1.2,2; 0.5,0,0; 0,0.4,0]', res: 'Fertig' },
          { expr: 'v0:=[100; 40; 20]', res: 'Fertig' },
          { expr: 'L*v0', res: '[88; 50; 16]' },
          { expr: 'L^2*v0', res: '[92; 44; 20]' },
          { expr: 'L^(-1)*[72; 30; 12]', res: '[60; 30; 18]' }
        ],
        'Die Population besitzt den stationären Wachstumsfaktor r = 1 und stabilisiert sich langfristig im Verhältnis 10 : 5 : 2.',
        [
          { expr: 'L:={{0,1.2,2},{0.5,0,0},{0,0.4,0}}', res: 'definiert' },
          { expr: 'L*{{100},{40},{20}}', res: '{{88},{50},{16}}' },
          { expr: 'Invertiere(L)*{{72},{30},{12}}', res: '{{60},{30},{18}}' }
        ]
      ),
      answerTex: String.raw`\vec{v}_1=(88,50,16)^T,\; \vec{v}_2=(92,44,20)^T;\;\; \vec{w}_0=(60,30,18)^T`
    },

    {
      id: 'abi-sto-b7',
      nodeIds: ['sto-bernoulli', 'sto-test-ein', 'sto-fehler', 'sto-zufall'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Lieferdienst: Binomialverteilung, Erwartungswert & linksseitiger Test',
      intro: 'Bei einem Paketdienst kommen erfahrungsgemäß $88\\,\\%$ aller Sendungen fristgerecht innerhalb eines Werktags an. Eine Stichprobe von $n = 120$ Sendungen wird betrachtet.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Erwartungswert der fristgerechten Sendungen sowie die Wahrscheinlichkeit, dass mindestens $110$ Sendungen pünktlich eintreffen.', be: 3, afb: 1 },
        { label: 'b)', text: 'Ein Unternehmen vermutet durch ein neues Leitsystem eine Verschlechterung der Quote ($H_0: p \\ge 0{,}88$ gegen $H_1: p < 0{,}88$). Bestimmen Sie auf dem Signifikanzniveau $\\alpha = 5\\,\\%$ den zugehörigen Ablehnungsbereich.', be: 5, afb: 2 },
        { label: 'c)', text: 'Berechnen Sie den Fehler 2. Art $\\beta$, falls die wahre Quote tatsächlich auf $p_1 = 0{,}78$ gesunken ist.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Erwartungswert & binomCdf', tex: String.raw`E(X) = 120\cdot 0{,}88 = 105{,}6;\qquad P(X \ge 110) \approx 0{,}1344 \;(13{,}44\,\%)` },
        { label: 'Zu b) Linksseitiger Ablehnungsbereich', tex: String.raw`P_{120;0{,}88}(X\le 99) \approx 0{,}0487 \le 0{,}05,\quad P(X\le 100) \approx 0{,}0804 > 0{,}05 \;\Rightarrow\; K = \{0,\dots,99\}` },
        { label: 'Zu c) Fehler 2. Art unter p1 = 0,78', tex: String.raw`\beta = P_{120;\,0{,}78}(X \ge 100) \approx 0{,}0939 \;(9{,}39\,\%)` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'binomCdf(120, 0.88, 110, 120)', res: '0.13441' },
          { expr: 'binomCdf(120, 0.88, 0, 99)', res: '0.048682' },
          { expr: 'binomCdf(120, 0.88, 0, 100)', res: '0.080379' },
          { expr: 'binomCdf(120, 0.78, 100, 120)', res: '0.093923' }
        ],
        'Bei höchstens 99 pünktlichen Paketen wird die bisherige Quote von 88 % signifikant verworfen.',
        [
          { expr: '1 - Summe(Folge(Binomial(120, 0.88, k, false), k, 0, 109))', res: '0.1344' },
          { expr: 'Summe(Folge(Binomial(120, 0.88, k, false), k, 0, 99))', res: '0.0487' }
        ]
      ),
      answerTex: String.raw`E(X)=105{,}6,\;\; P(X\ge 110)\approx 13{,}44\,\% ;\;\; K=\{0,\dots,99\},\;\; \beta\approx 9{,}39\,\%`
    },

    {
      id: 'abi-sto-b8',
      nodeIds: ['sto-gauss', 'sto-moivre', 'sto-dichte', 'sto-kumuliert'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 3,
      afbRange: 'AFB I–III',
      be: 13,
      title: 'Präzisionsbolzen: Normalverteilung, Binomial & Moivre-Laplace-Vergleich',
      intro: 'Eine CNC-Maschine fertigt Bolzen mit normalverteiltem Durchmesser $X \\sim N(50;\\, 0{,}25)$ (in $\\text{mm}$). Ein Bolzen erfüllt die Toleranznorm, wenn sein Durchmesser im Intervall $[49{,}6;\\, 50{,}4]$ liegt.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Ausschussanteil $p_{\\text{def}}$ außerhalb der Toleranznorm.', be: 3, afb: 1 },
        { label: 'b)', text: 'Aus der Tagesproduktion werden $400$ Bolzen zufällig geprüft. Berechnen Sie mit einer Wahrscheinlichkeit von $p_{\\text{def}} \\approx 0{,}1096$ die exakte Wahrscheinlichkeit für mindestens $50$ Ausschuss-Bolzen sowie die Näherung nach Moivre-Laplace.', be: 6, afb: 2 },
        { label: 'c)', text: 'Gegeben ist folgende CAS-Rechnung: $\\operatorname{solve}\\!\\left((1 - 0{,}1096)^m \\le 0{,}01,\\; m\\right) \\Rightarrow m \\ge 39{,}68$. Erläutern Sie, welche Sachfrage damit beantwortet wird, und geben Sie das kleinste $m$ an.', be: 4, afb: 3 }
      ],
      solutionSteps: [
        { label: 'Zu a) Normalverteilung mit normCdf', tex: String.raw`P(49{,}6\le X\le 50{,}4) \approx 0{,}8904 \;\Rightarrow\; p_{\text{def}} = 1 - 0{,}8904 = 0{,}1096\;(10{,}96\,\%)` },
        { label: 'Zu b) Exakter Wert vs. Stetigkeitskorrektur', tex: String.raw`P(Y \ge 50) \approx 0{,}1814;\qquad \mu = 43{,}84,\; \sigma \approx 6{,}25 > 3,\; 1 - \Phi\!\left(\frac{49{,}5 - 43{,}84}{6{,}248}\right) \approx 0{,}1825` },
        { label: 'Zu c) Deutung der 3M-Rechnung', tex: String.raw`\text{Gesucht ist die Mindestanzahl } m=40 \text{ geprüfter Bolzen, damit mit mindestens } 99\,\% \text{ Wahrscheinlichkeit mindestens ein Ausschuss-Bolzen darunter ist.}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'pDef:=1 - normCdf(49.6, 50.4, 50, 0.25)', res: '0.109599' },
          { expr: 'binomCdf(400, pDef, 50, 400)', res: '0.181374' },
          { expr: 'mu:=400*pDef', res: '43.8394' },
          { expr: 's:=sqrt(400*pDef*(1-pDef))', res: '6.24778' },
          { expr: '1 - normCdf(-9E99, 49.5, mu, s)', res: '0.182464' }
        ],
        'Bei Y ≥ 50 lautet die korrigierte untere Integrationsgrenze im Satz von Moivre-Laplace 49,5.',
        [
          { expr: '1 - (Normal(50, 0.25, 50.4) - Normal(50, 0.25, 49.6))', res: '0.1096' },
          { expr: '1 - Normal(43.84, 6.248, 49.5)', res: '0.1825' }
        ]
      ),
      answerTex: String.raw`p_{\text{def}}\approx 10{,}96\,\% ;\;\; P(Y\ge 50)\approx 18{,}14\,\%\;\text{(Näherung } 18{,}25\,\%);\;\; m_{\min}=40`
    },

    {
      id: 'abi-sto-b9',
      nodeIds: ['sto-bayes', 'sto-konfidenz', 'sto-test-zwei', 'sto-unabh'],
      examPart: 'Teil B',
      hilfsmittelfrei: false,
      afb: 2,
      afbRange: 'AFB I–III',
      be: 14,
      title: 'Online-Shop-Analyse: Bayes, Konfidenzintervall & zweiseitiger Test',
      intro: 'Bei einem Online-Shop nutzen $30\\,\\%$ der Besuchenden einen Rabattcode ($K$). Mit Rabattcode lösen $60\\,\\%$ eine Bestellung aus ($B$), ohne Rabattcode sind es $20\\,\\%$.',
      introTex: '',
      subtasks: [
        { label: 'a)', text: 'Berechnen Sie den Gesamtanteil der Bestellungen $P(B)$ sowie die Wahrscheinlichkeit dafür, dass eine eingegangene Bestellung mit Rabattcode erfolgt ist ($P_B(K)$). Prüfen Sie $K$ und $B$ auf Unabhängigkeit.', be: 5, afb: 2 },
        { label: 'b)', text: 'In einer Stichprobe von $n = 800$ Besuchenden wurden $k = 240$ Bestellungen gezählt ($h = 0{,}30$). Bestimmen Sie das exakte $95\\,\\%$-Konfidenzintervall für den wahren Bestellanteil.', be: 4, afb: 2 },
        { label: 'c)', text: 'Für das neue Shop-Design wird bei $n = 200$ Besuchenden zweiseitig auf $\\alpha = 5\\,\\%$ gegen $p_0 = 0{,}32$ getestet. Bestimmen Sie den Ablehnungsbereich.', be: 5, afb: 2 }
      ],
      solutionSteps: [
        { label: 'Zu a) Totale Wahrscheinlichkeit, Bayes & Unabhängigkeit', tex: String.raw`P(B)=0{,}3\cdot 0{,}6+0{,}7\cdot 0{,}2=0{,}32,\quad P_B(K)=\frac{0{,}18}{0{,}32}=\frac{9}{16}=56{,}25\,\% ;\quad P(K)\cdot P(B)=0{,}096\neq 0{,}18\Rightarrow \text{abhängig}` },
        { label: 'Zu b) Exaktes 95%-Konfidenzintervall', tex: String.raw`\text{solve}\!\left((p-0{,}3)^2=1{,}96^2\cdot\frac{p(1-p)}{800},\;p\right) \;\Rightarrow\; [0{,}2693;\; 0{,}3326]\;\;(26{,}93\,\% \text{ bis } 33{,}26\,\%)` },
        { label: 'Zu c) Zweiseitiger Ablehnungsbereich (2,5 % pro Rand)', tex: String.raw`P_{200;0{,}32}(X\le 50)\approx 0{,}0188,\quad P(X\ge 78)\approx 0{,}0216 \;\Rightarrow\; K=\{0,\dots,50\}\cup\{78,\dots,200\}` }
      ],
      casSolution: makeCasSol(
        [
          { expr: 'pB:=0.3*0.6 + 0.7*0.2', res: '0.32' },
          { expr: '0.18 / pB', res: '0.5625' },
          { expr: 'solve((p-0.3)^2 = 1.96^2*p*(1-p)/800, p)', res: 'p = 0.269262 or p = 0.33265' },
          { expr: 'binomCdf(200, 0.32, 0, 50)', res: '0.018753' },
          { expr: 'binomCdf(200, 0.32, 78, 200)', res: '0.021623' }
        ],
        'Da p0 = 0,32 innerhalb des Intervalls [0,2693; 0,3326] liegt, ist die Quote 32 % mit dem Ergebnis aus b) verträglich.',
        [
          { expr: '0.18 / 0.32', res: '0.5625' },
          { expr: 'Summe(Folge(Binomial(200, 0.32, k, false), k, 0, 50))', res: '0.0188' },
          { expr: '1 - Summe(Folge(Binomial(200, 0.32, k, false), k, 0, 77))', res: '0.0216' }
        ]
      ),
      answerTex: String.raw`P_B(K)=56{,}25\,\% ;\;\; [26{,}93\,\% ;\, 33{,}26\,\%];\;\; K=\{0,\dots,50\}\cup\{78,\dots,200\}`
    }
  ];
})();
