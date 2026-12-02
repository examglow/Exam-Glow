import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE Mathematics (US) (0444) 2025 Syllabus Notes
 * Core (Papers 1, 3: Grades C–G) and Extended (Papers 2, 4: Grades A*–E).
 * Covers all 10 US syllabus topics: Number, Algebra, Functions, Geometry, Transformations/Vectors,
 * Geometrical Measurement, Coordinate Geometry, Trigonometry, Probability, Statistics.
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Number & Algebra (Core — US 0444)",
    section: "Topics 1 & 2 — Core",
    topic: "Number Systems, Percentages, Scientific Notation, Linear Equations & Sequences",
    intro:
      "Core Topics 1 and 2 in Mathematics (US) 0444 build fluency in non-calculator Paper 1 and calculator Paper 3 skills: rational/irrational numbers, percentages, scientific notation, linear equations, inequalities, simultaneous equations, and linear sequences.",
    subheadings: [
      {
        title: "Number Operations, Percentages & Scientific Notation",
        body: "Exact arithmetic with fractions, ratios, percent change, and US Customary/metric unit awareness.",
        groups: [
          {
            subTitle: "Core Number",
            bullets: [
              "**Number Types**: Natural numbers, integers, primes, squares/cubes, rational vs irrational ($\pi, \sqrt{2}$); HCF & LCM.",
              "**Percentages & Ratios**: Percent increase/decrease, simple & compound interest $A = P(1 + r)^n$, reverse percentages, proportional sharing.",
              "**Scientific Notation & Rounding**: $a \times 10^n$ ($1 \le a < 10$); decimal places, significant figures, 1 s.f. estimation.",
            ],
          },
        ],
        examinerTips: [
          "In Paper 1 (no calculator), round values to 1 significant figure first to check reasonableness.",
          "Always divide by the **original** amount in percentage change questions.",
        ],
        commonMistakes: [
          "Calculating 20% of the sale price instead of dividing by $0.8$ to find the original price.",
          "Writing $24 \times 10^5$ instead of normalized $2.4 \times 10^6$.",
        ],
        recap: [
          "Reverse percentages, prime factorization, and normalized scientific notation anchor Core Number.",
        ],
      },
      {
        title: "Linear Algebra, Inequalities & Sequences",
        body: "Manipulating expressions, balancing equations, and finding $n$-th terms.",
        groups: [
          {
            subTitle: "Core Algebra",
            bullets: [
              "**Expressions & Exponents**: Expanding brackets, factoring common factors, integer exponent laws ($x^a x^b = x^{a+b}$, $x^0 = 1$).",
              "**Equations & Inequalities**: Multi-step linear equations, number-line inequalities, simultaneous linear equations by elimination or substitution.",
              "**Sequences**: Arithmetic $n$-th term $a_n = dn + c$; recognizing geometric/square/cube patterns.",
            ],
          },
        ],
        examinerTips: [
          "Flip the inequality sign whenever multiplying or dividing both sides by a negative number.",
          "Check simultaneous solutions in BOTH original equations.",
        ],
        commonMistakes: [
          "Expanding $(x + 5)^2$ as $x^2 + 25$ instead of $x^2 + 10x + 25$.",
          "Forgetting to flip $<$ when dividing by a negative.",
        ],
        recap: [
          "Exponent laws, simultaneous elimination, and linear $n$-th terms form Core Algebra.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Functions & Coordinate Geometry (Core — US 0444)",
    section: "Topics 3 & 7 — Core",
    topic: "Function Notation, Linear/Quadratic Graphs, Slope, Midpoint & Distance",
    intro:
      "Core Topics 3 and 7 connect algebraic rules to Cartesian graphs: evaluating $f(x)$, plotting linear/quadratic/reciprocal curves, finding slope ($m$), $y$-intercept ($b$), midpoint, and segment distance.",
    subheadings: [
      {
        title: "Functions, Slope-Intercept Form & Segment Geometry",
        body: "Interpreting $y = mx + b$ (slope and $y$-intercept) and graphing parabolas.",
        groups: [
          {
            subTitle: "Core Functions & Lines",
            bullets: [
              "**Functions**: $f(x)$ evaluation, domain & range, plotting tables of values for linear, quadratic ($ax^2+bx+c$), and reciprocal ($k/x$) graphs.",
              "**Slope & Lines**: Slope $m = \frac{y_2-y_1}{x_2-x_1}$; slope-intercept $y = mx + b$; parallel lines have equal slopes ($m_1 = m_2$).",
              "**Midpoint & Distance**: $M(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2})$; $d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$.",
            ],
          },
        ],
        examinerTips: [
          "Always rearrange $3x + 2y = 12$ into $y = -\frac{3}{2}x + 6$ before reading off slope $m$.",
          "Join quadratic table points with a smooth U-shaped curve, never straight ruler segments.",
        ],
        commonMistakes: [
          "Swapping $\Delta x$ and $\Delta y$ in the slope formula.",
          "Flattening the vertex of a parabola into a pointed V.",
        ],
        recap: [
          "Slope-intercept equations, midpoint/distance formulas, and smooth curve plotting define Core Functions & Lines.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Geometry & Geometrical Measurement (Core — US 0444)",
    section: "Topics 4 & 6 — Core",
    topic: "Angles, Polygons, Similarity, Area, Surface Area & Volume",
    intro:
      "Core Topics 4 and 6 cover parallel-line angle properties, polygon interior/exterior sums, congruent/similar figures, 2D perimeter/area (including circle sectors), and 3D prism/cylinder/cone/sphere surface area and volume.",
    subheadings: [
      {
        title: "Angles, Polygons & 2D/3D Measurement",
        body: "Applying geometric theorems and mensuration formulas with exact units.",
        groups: [
          {
            subTitle: "Core Geometry & Measurement",
            bullets: [
              "**Angles & Polygons**: Parallel lines (alternate, corresponding, co-interior $=180^\circ$); polygon interior sum $(n-2)180^\circ$, exterior sum $360^\circ$.",
              "**Similarity**: Equal angles and proportional sides (scale factor $k$); congruence (SSS, SAS, ASA, RHS).",
              "**Measurement**: Circle $C=2\pi r$, $A=\pi r^2$, sector $A = \frac{\theta}{360}\pi r^2$; Prism $V = Ah$; Cylinder $V = \pi r^2 h$; Cone $V = \frac{1}{3}\pi r^2 h$; Sphere $V = \frac{4}{3}\pi r^3$.",
            ],
          },
        ],
        examinerTips: [
          "Always check whether a circle question gives **diameter** or **radius** before substituting.",
          "State exact geometric reasons ('corresponding angles are equal') in angle problems.",
        ],
        commonMistakes: [
          "Using diameter instead of radius in $\pi r^2$.",
          "Forgetting both circular ends when finding total surface area of a closed cylinder.",
        ],
        recap: [
          "Angle reasoning, similarity ratios, and 2D/3D mensuration form Core Geometry & Measurement.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Transformations, Vectors & Trigonometry (Core — US 0444)",
    section: "Topics 5 & 8 — Core",
    topic: "Reflections, Rotations, Translations, Dilations, Column Vectors, Pythagoras & SOHCAHTOA",
    intro:
      "Core Topics 5 and 8 cover the four transformations (using US term **dilation** alongside enlargement), column vector arithmetic, Pythagoras's theorem, right-angled trigonometry, and three-figure bearings.",
    subheadings: [
      {
        title: "Transformations, Vectors & Right-Angled Trig",
        body: "Describing geometric mappings completely and solving right triangles.",
        groups: [
          {
            subTitle: "Core Transformations & Trig",
            bullets: [
              "**Transformations**: Translation $\binom{x}{y}$; Reflection (mirror line); Rotation (angle, direction, centre); **Dilation / Enlargement** (scale factor, centre).",
              "**Vectors**: Component addition/subtraction and scalar multiplication $k\binom{a}{b}$.",
              "**Pythagoras & SOHCAHTOA**: $a^2+b^2=c^2$; $\sin = O/H, \cos = A/H, \tan = O/A$; clockwise 3-digit bearings.",
            ],
          },
        ],
        examinerTips: [
          "Ensure your calculator is in **DEGREE** mode for all trigonometry questions.",
          "Include every required parameter when describing a single transformation (e.g., centre + scale factor for dilation).",
        ],
        commonMistakes: [
          "Omitting the centre of rotation or dilation.",
          "Adding squares instead of subtracting when finding a shorter leg with Pythagoras.",
        ],
        recap: [
          "Full transformation descriptions, column vectors, and degree-mode SOHCAHTOA anchor Topics 5 & 8 Core.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Probability & Statistics (Core — US 0444)",
    section: "Topics 9 & 10 — Core",
    topic: "Probability Laws, Tree Diagrams, Mean/Median/Mode, IQR & Scatter Plots",
    intro:
      "Core Topics 9 and 10 cover single and combined event probability, expected frequency, measures of centre and spread, and bivariate scatter plots with lines of best fit.",
    subheadings: [
      {
        title: "Probability & Descriptive Statistics",
        body: "Quantifying chance and summarizing univariate and bivariate datasets.",
        groups: [
          {
            subTitle: "Core Probability & Stats",
            bullets: [
              "**Probability**: $P(A') = 1 - P(A)$; mutually exclusive $P(A \text{ or } B) = P(A)+P(B)$; independent $P(A \text{ and } B) = P(A)\times P(B)$; tree diagrams.",
              "**Statistics**: Mean, median, mode, range, quartiles & IQR ($Q_3 - Q_1$); scatter plots (positive/negative/no correlation, line of best fit).",
            ],
          },
        ],
        examinerTips: [
          "Multiply along tree branches (AND) and add across matching outcomes (OR).",
          "Put data in ascending order before finding median or quartiles.",
        ],
        commonMistakes: [
          "Adding probabilities along branches.",
          "Dividing grouped frequency totals by number of groups instead of $\sum f$.",
        ],
        recap: [
          "Tree-diagram rules, ordered quartiles, and correlation lines define Core Probability & Statistics.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Papers 1 & 3 Exam Mastery (Core — US 0444)",
    section: "Assessment — Core",
    topic: "Non-Calculator Paper 1 (1h) & Calculator Paper 3 (2h) Strategy",
    intro:
      "Core 0444 candidates sit Paper 1 (1 hour, 56 marks, 35%, **no calculator**) and Paper 3 (2 hours, 104 marks, 65%, **calculator permitted**). Mastering mental checks and full method presentation secures top Core grades.",
    subheadings: [
      {
        title: "Non-Calculator vs Calculator Paper Execution",
        body: "Strategic time and working-out habits prevent avoidable mark loss.",
        groups: [
          {
            subTitle: "Papers 1 & 3 Strategy",
            bullets: [
              "**Paper 1 (Non-Calculator)**: Master fraction arithmetic, decimal place alignment, prime trees, and exact multiples of $\pi$.",
              "**Paper 3 (Calculator)**: Show intermediate unrounded steps (4+ s.f.) before rounding final answers to 3 s.f. (or 1 d.p. for angles).",
            ],
          },
        ],
        examinerTips: [
          "Always write down the calculation you type into your calculator—if you mistype one digit, clear method working still earns method marks!",
          "Check units ($\text{cm}^2, \text{cm}^3$, $, %) on every answer line.",
        ],
        commonMistakes: [
          "Premature rounding mid-calculation.",
          "Leaving blank method lines on multi-step Paper 3 problems.",
        ],
        recap: [
          "Exact non-calculator arithmetic and transparent intermediate working maximize Core 0444 scores.",
        ],
      },
    ],
  },
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Number, Radicals & Advanced Algebra (Extended — US 0444)",
    section: "Topics 1 & 2 — Extended",
    topic: "Radicals/Surds, Fractional Exponents, Quadratics, Variation & Rational Expressions",
    intro:
      "Extended Topics 1 and 2 in Mathematics (US) 0444 expand into radicals (surds), rational/negative exponents, direct and inverse variation, quadratic formula/completing the square, algebraic fractions, and exponential/linear systems.",
    subheadings: [
      {
        title: "Radicals, Fractional Exponents, Quadratics & Variation",
        body: "Exact radical manipulation and non-linear algebraic solving.",
        groups: [
          {
            subTitle: "Extended Number & Algebra",
            bullets: [
              "**Radicals & Exponents**: $\sqrt{ab}=\sqrt{a}\sqrt{b}$, rationalizing denominators; $a^{-n}=1/a^n$, $a^{p/q}=(\sqrt[q]{a})^p$.",
              "**Quadratics**: Factoring ($a\neq 1$), completing the square $a(x-h)^2+k$, quadratic formula $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$, discriminant $b^2-4ac$.",
              "**Variation & Algebraic Fractions**: $y=kx^n$, $y=k/x^n$; factoring before simplifying rational expressions.",
            ],
          },
        ],
        examinerTips: [
          "Find variation constant $k$ explicitly first from the given $(x, y)$ values.",
          "Factorize numerators and denominators completely before cancelling.",
        ],
        commonMistakes: [
          "Cancelling terms across $+$ or $-$ signs in algebraic fractions.",
          "Forgetting negative roots when taking square roots.",
        ],
        recap: [
          "Radicals, rational exponents, quadratic methods, and variation define Topics 1 & 2 Extended.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Functions & Coordinate Geometry (Extended — US 0444)",
    section: "Topics 3 & 7 — Extended",
    topic: "Composite/Inverse Functions, Exponential/Log Graphs, Transformations & Perpendicular Lines",
    intro:
      "Extended Topics 3 and 7 cover composite and inverse functions, asymptotic behaviour, graph translations/stretches/reflections, and perpendicular bisector / tangent line equations.",
    subheadings: [
      {
        title: "Inverse/Composite Functions & Perpendicular Lines",
        body: "Function composition, domain/range inversion, and orthogonal lines ($m_1 m_2 = -1$).",
        groups: [
          {
            subTitle: "Extended Functions & Lines",
            bullets: [
              "**Functions**: $f(g(x))$ (apply $g$ first); $f^{-1}(x)$ (swap $x,y$ and solve); $f(x-h)+k$ shifts.",
              "**Perpendicular Lines**: $m_\perp = -\frac{1}{m}$; perpendicular bisector passes through segment midpoint.",
            ],
          },
        ],
        examinerTips: [
          "Remember $f(x-h)$ shifts **right** by $h$, opposite to the minus sign.",
          "Always verify $m_1 \times m_2 = -1$ for perpendicular slopes.",
        ],
        commonMistakes: [
          "Computing $f(g(x))$ backwards as $g(f(x))$.",
          "Using an endpoint instead of the midpoint for a perpendicular bisector.",
        ],
        recap: [
          "Function inversions, transformations, and $m_1 m_2 = -1$ anchor Topics 3 & 7 Extended.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Circle Theorems & Similarity Scaling (Extended — US 0444)",
    section: "Topics 4 & 6 — Extended",
    topic: "All Circle Theorems, Alternate Segment, Area/Volume Scale Factors & Frustums",
    intro:
      "Extended Topics 4 and 6 apply all seven circle theorems in geometric proofs alongside linear/area/volume scaling ($k, k^2, k^3$) for similar solids and frustums.",
    subheadings: [
      {
        title: "Circle Theorems & $k : k^2 : k^3$ Similarity",
        body: "Deductive circle angle proofs and 3D dimensional scaling.",
        groups: [
          {
            subTitle: "Extended Geometry & Measurement",
            bullets: [
              "**Circle Theorems**: Angle at centre $= 2\times$ circumference; semicircle $= 90^\circ$; same segment equal; cyclic quad opposite angles $= 180^\circ$; tangent $\perp$ radius; alternate segment theorem.",
              "**Similarity**: Linear $k \implies$ Area $k^2 \implies$ Volume $k^3$; frustums and compound segments.",
            ],
          },
        ],
        examinerTips: [
          "Take the cube root of volume ratio first to find $k$, then square $k$ for area ratio.",
          "Spot isosceles triangles formed by two radii in circle proofs.",
        ],
        commonMistakes: [
          "Multiplying volume by $k$ or $k^2$ instead of $k^3$.",
          "Treating a centre-vertex quadrilateral as cyclic.",
        ],
        recap: [
          "Circle theorem proofs and $k:k^2:k^3$ scaling cover Topics 4 & 6 Extended.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Extended Trigonometry & Vector Geometry (Extended — US 0444)",
    section: "Topics 5 & 8 — Extended",
    topic: "Sine Rule, Cosine Rule, Area 1/2 ab sin C, 3D Trig, Trig Equations & Vector Proofs",
    intro:
      "Extended Topics 5 and 8 cover Sine/Cosine Rules, $\frac{1}{2}ab\sin C$, 3D right-triangle projections, solving trig equations on $0^\circ \le x \le 360^\circ$, and vector collinearity proofs.",
    subheadings: [
      {
        title: "Non-Right Trig, 3D Trig & Vector Geometry",
        body: "Solving oblique triangles, 3D angles, and proving parallel/collinear vectors.",
        groups: [
          {
            subTitle: "Extended Trig & Vectors",
            bullets: [
              "**Sine & Cosine Rules**: $\frac{a}{\sin A}=\frac{b}{\sin B}$ (watch ambiguous obtuse angle $180^\circ - \theta$); $a^2=b^2+c^2-2bc\cos A$; Area $= \frac{1}{2}ab\sin C$.",
              "**3D Trig & Equations**: Identify right-angled plane with projection; find all solutions in $[0^\circ, 360^\circ]$.",
              "**Vector Geometry**: $\vec{AB} = \mathbf{b}-\mathbf{a}$; parallel if $\mathbf{u}=k\mathbf{v}$; collinear if parallel AND share a point.",
            ],
          },
        ],
        examinerTips: [
          "Check for a second solution ($180^\circ - \theta$ for $\sin$, $360^\circ - \theta$ for $\cos$) on $0^\circ \le x \le 360^\circ$.",
          "State BOTH scalar multiple AND shared vertex to prove collinearity.",
        ],
        commonMistakes: [
          "Subtracting $2bc$ before multiplying by $\cos A$ in the Cosine Rule.",
          "Omitting the shared point in collinearity proofs.",
        ],
        recap: [
          "Sine/Cosine rules, 3D projections, and vector proofs complete Extended Trig & Vectors.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Conditional Probability & Extended Statistics (Extended — US 0444)",
    section: "Topics 9 & 10 — Extended",
    topic: "Venn Sets, Dependent Probability, Cumulative Frequency, Box Plots & Histograms",
    intro:
      "Extended Topics 9 and 10 cover Venn diagram set notation, conditional probability without replacement, cumulative frequency curves, box plots, and unequal-width frequency-density histograms.",
    subheadings: [
      {
        title: "Conditional Probability & Histograms",
        body: "Dependent probability trees and area-based histograms.",
        groups: [
          {
            subTitle: "Extended Probability & Stats",
            bullets: [
              "**Sets & Conditional**: $A\cap B, A\cup B, A', P(A\mid B) = \frac{P(A\cap B)}{P(B)}$; reduce denominators on 'without replacement' branches.",
              "**Cumulative Frequency & Histograms**: Plot at upper class boundaries; Frequency Density $= \frac{\text{Frequency}}{\text{Class Width}}$ (area $=$ frequency).",
            ],
          },
        ],
        examinerTips: [
          "Plot cumulative frequency strictly at **upper class boundaries**.",
          "Multiply bar width by frequency density to recover frequency from a histogram.",
        ],
        commonMistakes: [
          "Plotting cumulative frequency at midpoints.",
          "Forgetting to reduce denominators in 'without replacement' problems.",
        ],
        recap: [
          "Dependent trees, Venn sets, and frequency-density histograms anchor Topics 9 & 10 Extended.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Papers 2 & 4 Exam Mastery (Extended — US 0444)",
    section: "Assessment — Extended",
    topic: "Non-Calculator Paper 2 (1h 30m) & Calculator Paper 4 (2h 30m) Strategy",
    intro:
      "Extended 0444 candidates sit Paper 2 (1h 30m, 70 marks, 35%, **no calculator**) and Paper 4 (2h 30m, 130 marks, 65%, **calculator permitted**). Exact radical/$\pi$ fluency on Paper 2 and structured multi-step proofs on Paper 4 earn A*.",
    subheadings: [
      {
        title: "Papers 2 & 4 Execution",
        body: "Balancing non-calculator exactness with multi-step calculator precision.",
        groups: [
          {
            subTitle: "Extended Exam Strategy",
            bullets: [
              "**Paper 2 (Non-Calculator)**: Keep answers in exact $\pi$, fractions, or simplified radicals; memorize $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$ exact trig values.",
              "**Paper 4 (Calculator)**: Retain full GDC accuracy until final rounding; label steps cleanly in vector, circle, and probability proofs.",
            ],
          },
        ],
        examinerTips: [
          "Memorize the exact $\sin/\cos/\tan$ table for $30^\circ, 45^\circ, 60^\circ$ for Paper 2.",
          "Show every algebraic rearrangement clearly to protect method marks.",
        ],
        commonMistakes: [
          "Rounding intermediate Cosine Rule or multi-step values to 2 s.f. too early.",
          "Leaving calculators in radian mode.",
        ],
        recap: [
          "Exact non-calculator fluency and unrounded intermediate steps secure Grade A* in 0444 Extended.",
        ],
      },
    ],
  },
];

export const MATHEMATICS_US_CORE: SubjectNotes = {
  id: "mathematics-us-core",
  name: "Mathematics (US) (0444) — Core",
  code: "0444 Core",
  color: "bg-blue-500",
  chapters: CORE_CHAPTERS,
};

export const MATHEMATICS_US_EXTENDED: SubjectNotes = {
  id: "mathematics-us",
  name: "Mathematics (US) (0444)",
  code: "0444",
  color: "bg-blue-500",
  chapters: EXTENDED_CHAPTERS,
};

export const MATHEMATICS_US = MATHEMATICS_US_EXTENDED;
