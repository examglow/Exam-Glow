import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE International Mathematics (0607) 2028–2030 Syllabus Notes
 * Both Core (Papers 1, 3, 5) and Extended (Papers 2, 4, 6) tiers.
 * Covers all 10 topics: Number, Algebra, Functions, Coordinate Geometry, Geometry,
 * Mensuration, Trigonometry, Transformations & Vectors, Probability, Statistics + Investigation/Modelling.
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Number & Algebra (Core)",
    section: "Topics 1 & 2 — Core",
    topic: "Number Operations, Percentages, Standard Form, Linear Equations & Inequalities",
    intro:
      "Core Topics 1 and 2 develop fluency in non-calculator arithmetic (Paper 1) and Graphic Display Calculator (GDC) problem-solving (Paper 3). Candidates master number properties, percentages, standard form, algebraic manipulation, linear/simultaneous equations, and sequences.",
    subheadings: [
      {
        title: "Number Properties, Percentages & Standard Form",
        body: "Exact arithmetic, rounding, percentages, and standard form underpin all numerical modelling.",
        groups: [
          {
            subTitle: "Core Number Essentials",
            bullets: [
              "**Number Types**: Primes, HCF/LCM via prime factor trees, squares/cubes, rational vs irrational numbers.",
              "**Fractions, Decimals, Percentages & Ratio**: Simple & compound interest ($A = P(1 + \frac{r}{100})^n$), percentage increase/decrease, reverse percentages, dividing in a ratio.",
              "**Standard Form & Estimation**: $a \times 10^n$ ($1 \le a < 10$); rounding to decimal places and significant figures (1 s.f. estimation in Paper 1).",
            ],
          },
        ],
        examinerTips: [
          "In Paper 1 (non-calculator), use 1 significant figure rounding to verify whether answers are sensible.",
          "For percentage change, always divide by the **original** value, never the new value.",
        ],
        commonMistakes: [
          "Finding 15% of the final sale price instead of reversing a percentage discount (divide by $0.85$).",
          "Leaving $a = 12.4 \times 10^3$ in non-standard form instead of $1.24 \times 10^4$.",
        ],
        recap: [
          "Accurate fraction/percentage arithmetic, reverse percentages, and standard form anchor Core Number.",
        ],
      },
      {
        title: "Algebraic Manipulation, Equations & Sequences",
        body: "Rearranging formulas and solving linear and simultaneous equations express quantitative relationships.",
        groups: [
          {
            subTitle: "Core Algebra",
            bullets: [
              "**Expressions & Indices**: Expanding single/double brackets, factorizing common factors, integer index laws ($a^m \times a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$).",
              "**Linear Equations, Inequalities & Simultaneous Equations**: Balancing linear equations, representing inequalities on number lines, solving two linear simultaneous equations by elimination/substitution.",
              "**Sequences**: Linear ($n$-th term $= dn + c$), square, cube, and triangle sequences.",
            ],
          },
        ],
        examinerTips: [
          "Check simultaneous equation solutions by substituting both $x$ and $y$ back into the second original equation.",
          "Remember to flip the inequality sign whenever multiplying or dividing both sides by a negative number.",
        ],
        commonMistakes: [
          "Expanding $(x + 3)^2$ as $x^2 + 9$ instead of $x^2 + 6x + 9$.",
          "Forgetting to flip $<$ to $>$ when dividing by $-2$.",
        ],
        recap: [
          "Index laws, bracket expansion, linear/simultaneous solving, and $n$-th term formulas form Core Algebra.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Functions & Coordinate Geometry (Core)",
    section: "Topics 3 & 4 — Core",
    topic: "Function Notation, Linear/Quadratic Graphs, Gradient, Midpoint & Distance",
    intro:
      "Core Topics 3 and 4 connect algebraic rules to graphical behaviour using both manual sketching and the Graphic Display Calculator (GDC) to inspect intercepts, gradients, and vertices.",
    subheadings: [
      {
        title: "Functions and GDC Graph Analysis",
        body: "Understanding input-output mapping and recognizing linear, quadratic, and reciprocal curve shapes.",
        groups: [
          {
            subTitle: "Core Functions & Graphs",
            bullets: [
              "**Function Notation**: $f(x) = 2x - 5$; evaluating $f(3) = 1$; domain (valid inputs $x$) and range (outputs $y$).",
              "**Graph Shapes**: Linear ($y = mx + c$), Quadratic ($y = ax^2 + bx + c$ U-shape or n-shape parabola with line of symmetry and vertex), Reciprocal ($y = k/x$ hyperbola with asymptotes).",
              "**GDC Skills**: Plotting $y = f(x)$, finding $x$-intercepts (zeros/roots), $y$-intercept, vertex, and solving $f(x) = g(x)$ by intersection.",
            ],
          },
        ],
        examinerTips: [
          "When sketching a GDC graph onto your exam paper, clearly label axes intercepts and turning points rather than drawing a rough curve.",
          "Set an appropriate viewing window (Xmin/Xmax, Ymin/Ymax) on your GDC so the vertex and all intercepts are visible.",
        ],
        commonMistakes: [
          "Evaluating $f(3)$ as $3 \times f$ instead of substituting $x = 3$ into the expression.",
          "Forgetting that a reciprocal graph $y = 1/x$ never touches the axes (asymptotes at $x=0, y=0$).",
        ],
        recap: [
          "Function evaluation and GDC intersection/vertex finding connect algebraic equations to visual graphs.",
        ],
      },
      {
        title: "Coordinate Geometry of Straight Lines",
        body: "Calculating gradients, midpoints, segment lengths, and parallel line equations on the Cartesian plane.",
        groups: [
          {
            subTitle: "Lines in 2D",
            bullets: [
              "**Gradient**: $m = \frac{y_2 - y_1}{x_2 - x_1}$; positive slopes up, negative slopes down, horizontal $m = 0$, vertical undefined.",
              "**Midpoint & Distance**: Midpoint $(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2})$; Distance $\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$.",
              "**Equation of a Line**: $y = mx + c$; **parallel lines** share the exact same gradient ($m_1 = m_2$).",
            ],
          },
        ],
        examinerTips: [
          "Always rearrange equations like $2y + 4x = 10$ into $y = -2x + 5$ before reading off the gradient ($m = -2$).",
          "Draw a quick coordinate sketch to check whether your gradient should be positive or negative.",
        ],
        commonMistakes: [
          "Computing gradient upside down as $\frac{\Delta x}{\Delta y}$ instead of $\frac{\Delta y}{\Delta x}$.",
          "Subtracting coordinates instead of adding them in the midpoint formula.",
        ],
        recap: [
          "Gradient, midpoint, distance, and $y = mx + c$ describe straight-line geometry cleanly.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Geometry & Mensuration (Core)",
    section: "Topics 5 & 6 — Core",
    topic: "Angle Properties, Polygons, Circles, Area, Volume & Surface Area",
    intro:
      "Core Topics 5 and 6 cover Euclidean angle rules, symmetry, similar triangles, circle basics, perimeter/area of 2D shapes, and surface area/volume of prisms, cylinders, and cones.",
    subheadings: [
      {
        title: "Angles, Polygons, Similarity & Circle Basics",
        body: "Geometric reasoning combines parallel-line rules, polygon sums, and similarity scale factors.",
        groups: [
          {
            subTitle: "Core Geometry",
            bullets: [
              "**Angle Rules**: Straight line ($180^\circ$), around a point ($360^\circ$), vertically opposite (equal), parallel lines (alternate Z, corresponding F, co-interior C $= 180^\circ$).",
              "**Polygons**: Interior angle sum $= (n-2)\times 180^\circ$; exterior angle sum $= 360^\circ$; regular exterior $= \frac{360^\circ}{n}$.",
              "**Similarity & Congruence**: Congruent = identical shape & size (SSS, SAS, ASA, RHS); Similar = equal angles, corresponding sides in constant ratio $k$.",
            ],
          },
        ],
        examinerTips: [
          "Always state the exact geometric reason alongside your angle calculation (e.g., 'alternate angles are equal', 'angles on a straight line sum to 180°').",
          "Use exterior angle $= 360^\circ / n$ to find the number of sides of a regular polygon quickly.",
        ],
        commonMistakes: [
          "Calling co-interior angles 'equal'—they add up to $180^\circ$.",
          "Confusing interior and exterior angles of a polygon.",
        ],
        recap: [
          "Parallel-line rules, polygon sums, and similarity scale factors underpin Core Geometry.",
        ],
      },
      {
        title: "Perimeter, Area, Volume & Surface Area",
        body: "Applying mensuration formulas accurately to compound shapes, sectors, and 3D solids.",
        groups: [
          {
            subTitle: "Core Mensuration",
            bullets: [
              "**2D Shapes**: Trapezium $\frac{1}{2}(a+b)h$; Circle $C = 2\pi r$, $A = \pi r^2$; Arc length $= \frac{\theta}{360} \times 2\pi r$; Sector area $= \frac{\theta}{360} \times \pi r^2$.",
              "**3D Solids**: Prism $V = \text{cross-sectional area} \times l$; Cylinder $V = \pi r^2 h$, curved $SA = 2\pi r h$; Pyramid/Cone $V = \frac{1}{3}Ah$; Sphere $V = \frac{4}{3}\pi r^3$, $SA = 4\pi r^2$.",
            ],
          },
        ],
        examinerTips: [
          "Check whether the question gives **diameter** or **radius** before substituting into $\pi r^2$ or $\pi r^2 h$.",
          "Leave answers in exact form ($\pi$) when asked, or round to 3 significant figures at the very end.",
        ],
        commonMistakes: [
          "Using diameter instead of radius in circle area and cylinder volume formulas.",
          "Forgetting to include the flat circular base when asked for the **total** surface area of a closed cylinder ($2\pi r h + 2\pi r^2$) or cone.",
        ],
        recap: [
          "Distinguishing radius from diameter and curved vs total surface area secures full mensuration marks.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Trigonometry, Transformations & Vectors (Core)",
    section: "Topics 7 & 8 — Core",
    topic: "Pythagoras, Right-Angled SOHCAHTOA, Bearings, Transformations & 2D Vectors",
    intro:
      "Core Topics 7 and 8 apply Pythagoras's theorem and right-angled trigonometry to lengths, angles, and three-figure bearings, alongside geometric transformations and column vectors.",
    subheadings: [
      {
        title: "Pythagoras, SOHCAHTOA & Bearings",
        body: "Right-angled triangles solve distances, heights, angles of elevation/depression, and compass bearings.",
        groups: [
          {
            subTitle: "Core Trigonometry",
            bullets: [
              "**Pythagoras's Theorem**: $a^2 + b^2 = c^2$ ($c$ = hypotenuse opposite $90^\circ$).",
              "**Right-Angled Trig**: $\sin\theta = \frac{O}{H}$, $\cos\theta = \frac{A}{H}$, $\tan\theta = \frac{O}{A}$; inverse trig ($\sin^{-1}, \cos^{-1}, \tan^{-1}$) finds angles.",
              "**Bearings**: Always measured **clockwise from North** using **3 digits** (e.g., $045^\circ$).",
            ],
          },
        ],
        examinerTips: [
          "Verify your GDC is set to **DEGREE** mode before every trigonometry question—radian mode ruins all trig answers!",
          "Draw a North arrow at the 'FROM' point when finding a bearing 'of B from A'.",
        ],
        commonMistakes: [
          "Adding squares instead of subtracting when finding a shorter side with Pythagoras ($a^2 = c^2 - b^2$).",
          "Measuring bearings anticlockwise or writing 2 digits ($45^\circ$ instead of $045^\circ$).",
        ],
        recap: [
          "Degree-mode SOHCAHTOA, Pythagoras, and clockwise 3-figure bearings solve right-angled spatial problems.",
        ],
      },
      {
        title: "Transformations & Column Vectors",
        body: "Describing geometric movements precisely and adding/scaling 2D translation vectors.",
        groups: [
          {
            subTitle: "Core Transformations & Vectors",
            bullets: [
              "**Four Transformations**: **Translation** (column vector $\binom{x}{y}$); **Reflection** (mirror line equation); **Rotation** (angle, clockwise/anticlockwise, centre); **Enlargement** (scale factor $k$, centre).",
              "**Vectors**: Column notation $\binom{a}{b}$; addition/subtraction component-wise; scalar multiplication $k\binom{a}{b}$; magnitude $|\mathbf{v}| = \sqrt{a^2 + b^2}$.",
            ],
          },
        ],
        examinerTips: [
          "When asked to *describe a single transformation*, always give ALL required details (e.g., 'Rotation, 90° clockwise, centre (1, 2)').",
          "Never write two combined transformations when the question states 'single transformation'.",
        ],
        commonMistakes: [
          "Omitting the centre of rotation or centre of enlargement.",
          "Writing a translation vector horizontally like coordinates $(3, -2)$ instead of column form $\binom{3}{-2}$.",
        ],
        recap: [
          "Complete transformation descriptions and component-wise vector arithmetic ensure full marks.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Probability & Statistics (Core)",
    section: "Topics 9 & 10 — Core",
    topic: "Single/Combined Probability, Tree Diagrams, Averages, Scatter & Cumulative Diagrams",
    intro:
      "Core Topics 9 and 10 cover theoretical and relative probability, sample space and tree diagrams, measures of central tendency and spread, scatter diagrams with lines of best fit, and interpreting statistical charts.",
    subheadings: [
      {
        title: "Probability & Tree Diagrams",
        body: "Quantifying chance from $0$ to $1$ across independent and mutually exclusive events.",
        groups: [
          {
            subTitle: "Core Probability",
            bullets: [
              "**Basic Laws**: $P(A') = 1 - P(A)$; **Mutually Exclusive (OR)** -> $P(A \text{ or } B) = P(A) + P(B)$; **Independent (AND)** -> $P(A \text{ and } B) = P(A) \times P(B)$.",
              "**Relative Frequency & Expected Frequency**: $\text{Expected} = n \times P(A)$.",
              "**Tree Diagrams**: Multiply along branches for 'AND' outcomes; add relevant final outcomes for 'OR'.",
            ],
          },
        ],
        examinerTips: [
          "Check that probabilities on every set of branches from a single node sum to exactly $1$.",
          "Write probabilities as exact fractions or decimals (never ratios like $1:4$ or words like '50-50').",
        ],
        commonMistakes: [
          "Adding probabilities along tree branches instead of multiplying.",
          "Giving expected frequency as a decimal fraction when whole-number estimates are requested, or forgetting $P(\text{at least one}) = 1 - P(\text{none})$.",
        ],
        recap: [
          "Multiply along branches (AND) and add across outcomes (OR) to solve Core probability trees cleanly.",
        ],
      },
      {
        title: "Statistics: Averages, Spread & Scatter Graphs",
        body: "Summarizing datasets and assessing bivariate correlation via GDC and hand-drawn charts.",
        groups: [
          {
            subTitle: "Core Statistics",
            bullets: [
              "**Averages & Spread**: **Mean** ($\frac{\sum x}{n}$ or $\frac{\sum fx}{\sum f}$), **Median** (middle ordered value), **Mode** (most frequent), **Range** ($\max - \min$), **Interquartile Range** ($Q_3 - Q_1$).",
              "**Scatter Diagrams**: Positive, negative, or zero correlation; line of best fit passes through $(\bar{x}, \bar{y})$ for **interpolation** (caution against **extrapolation**).",
            ],
          },
        ],
        examinerTips: [
          "In grouped frequency tables, calculate estimated mean using the **midpoint** of each class interval multiplied by its frequency.",
          "Always use **mean/median** for comparing average performance and **range/IQR** for comparing consistency.",
        ],
        commonMistakes: [
          "Dividing by the number of rows instead of total frequency $\sum f$ when finding the mean of a frequency table.",
          "Finding the median without putting the numbers in ascending order first.",
        ],
        recap: [
          "Accurate frequency-table means, IQR comparisons, and correlation analysis form Core Statistics.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Paper 5 Investigation & Exam Mastery (Core)",
    section: "Assessment — Papers 1, 3 & 5",
    topic: "Non-Calculator (P1), GDC Calculator (P3) & Investigation Skills (P5)",
    intro:
      "Core 0607 candidates sit Paper 1 (Non-Calculator, 1h 15m, 40%), Paper 3 (GDC Calculator, 1h 15m, 40%), and Paper 5 (Investigation, 1h 15m, 20%). Chapter 6 equips candidates to spot numerical patterns, generalize algebraic rules, and communicate clearly.",
    subheadings: [
      {
        title: "Mastering Paper 5 Investigation Tasks",
        body: "Paper 5 tests mathematical exploration—computing specific cases, organizing tables, spotting patterns, and writing general $n$-th term formulas.",
        groups: [
          {
            subTitle: "Investigation Workflow",
            bullets: [
              "**Step 1 — Systematic Cases**: Calculate small cases ($n=1, 2, 3, 4$) neatly in the given table.",
              "**Step 2 — Differences**: Take first differences (if constant $d$, rule is linear $dn + c$); if second differences are constant $2a$, rule is quadratic $an^2 + bn + c$.",
              "**Step 3 — Test & Communicate**: Verify your general formula on a brand-new case ($n=5$ or $6$) and explain each step clearly.",
            ],
          },
        ],
        examinerTips: [
          "Never skip writing down the early table entries—Paper 5 awards method and communication marks for clear systematic working.",
          "Test your formula against at least two values from your table before using it to predict $n=20$ or $n=100$.",
        ],
        commonMistakes: [
          "Assuming a pattern is linear without checking second differences.",
          "Writing 'add 4 each time' instead of giving an algebraic formula in terms of $n$.",
        ],
        recap: [
          "Systematic case testing, difference tables, and verification turn Paper 5 investigations into high-scoring exercises.",
        ],
      },
    ],
  },
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Number, Surds & Advanced Algebra (Extended)",
    section: "Topics 1 & 2 — Extended",
    topic: "Surds, Fractional/Negative Indices, Quadratics, Variation & Algebraic Fractions",
    intro:
      "Extended Topics 1 and 2 build beyond Core to include exact surd arithmetic, rationalizing denominators, fractional/negative indices, quadratic factorization and formula, direct/inverse variation, and algebraic fractions.",
    subheadings: [
      {
        title: "Surds, Exact Arithmetic & Variation",
        body: "Non-calculator Paper 2 tests surd simplification, while Paper 4 applies power-law variation models.",
        groups: [
          {
            subTitle: "Extended Number & Proportion",
            bullets: [
              "**Surds**: $\sqrt{ab} = \sqrt{a}\sqrt{b}$ (e.g., $\sqrt{72} = 6\sqrt{2}$); rationalizing denominators ($\frac{1}{\sqrt{a}} \times \frac{\sqrt{a}}{\sqrt{a}}$ or multiplying by conjugate $a \mp \sqrt{b}$).",
              "**Fractional & Negative Indices**: $a^{-n} = \frac{1}{a^n}$, $a^{p/q} = (\sqrt[q]{a})^p$ (e.g., $27^{-2/3} = \frac{1}{9}$).",
              "**Direct & Inverse Variation**: $y \propto x^n \implies y = kx^n$; $y \propto \frac{1}{x^n} \implies y = \frac{k}{x^n}$.",
            ],
          },
        ],
        examinerTips: [
          "In Paper 2 (non-calculator), simplify roots first by pulling out largest square factors ($4, 9, 16, 25, 36...$) before collecting like surds.",
          "For variation problems, ALWAYS find the constant $k$ explicitly first using the given pair $(x, y)$.",
        ],
        commonMistakes: [
          "Writing $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$ (invalid!).",
          "Forgetting to flip the fraction for negative fractional powers like $(8/27)^{-2/3} = 9/4$.",
        ],
        recap: [
          "Surds, fractional indices, and $k$-constant variation extend non-calculator and modelling precision.",
        ],
      },
      {
        title: "Quadratics, Algebraic Fractions & Logarithms/Exponentials",
        body: "Solving non-linear equations algebraically and simplifying rational expressions.",
        groups: [
          {
            subTitle: "Extended Algebra",
            bullets: [
              "**Quadratic Formula & Completing the Square**: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$; $a(x+p)^2 + q$ gives vertex $(-p, q)$ directly.",
              "**Algebraic Fractions**: Factorize numerators and denominators completely before cancelling common factors; use common denominators to add/subtract.",
              "**Linear & Non-Linear Inequalities**: Solve quadratic inequalities via sketch/critical values; shade feasible regions for linear programming.",
              "**Exponentials & Logs**: Solving $a^x = b$ via GDC or $x = \log_a b$; log laws ($\log(xy) = \log x + \log y$, $\log(x^k) = k\log x$).",
            ],
          },
        ],
        examinerTips: [
          "When solving $ax^2 + bx + c = 0$ by formula, bracket negative $b$ and $c$ values carefully (e.g., $(-5)^2 = +25$, not $-25$).",
          "Notice the sign of $p$ in vertex form $a(x-h)^2 + k$: the vertex is $(+h, k)$.",
        ],
        commonMistakes: [
          "Cancelling individual terms across a $+$ or $-$ sign in fractions like $\frac{x^2 + 3}{x + 3}$ (invalid; factorize first!).",
          "Writing only one root when taking $\sqrt{\dots}$ in equations like $(x-2)^2 = 9$.",
        ],
        recap: [
          "Factorization, completing the square, algebraic fractions, and log/exponential laws form Extended Algebra.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Functions, Transformations & Coordinate Geometry (Extended)",
    section: "Topics 3 & 4 — Extended",
    topic: "Inverse/Composite Functions, Asymptotes, Graph Transformations & Perpendicular Lines",
    intro:
      "Extended Topics 3 and 4 explore inverse and composite functions, domain/range restrictions, exponential/logarithmic/trigonometric graphs, horizontal/vertical asymptotes, and perpendicular line equations.",
    subheadings: [
      {
        title: "Composite, Inverse Functions & Graph Transformations",
        body: "Combining functions, reversing mappings, and shifting/stretching graphs cleanly.",
        groups: [
          {
            subTitle: "Extended Functions",
            bullets: [
              "**Composite & Inverse**: $fg(x) = f(g(x))$ (apply $g$ first, then $f$); $f^{-1}(x)$ swaps $x$ and $y$ and reflects $y = f(x)$ in $y = x$; domain of $f^{-1}$ = range of $f$.",
              "**Asymptotes**: Vertical asymptotes where denominator $= 0$; horizontal asymptotes as $x \to \pm\infty$ (e.g., $y = \frac{2x}{x-1}$ has $x=1$ and $y=2$).",
              "**Transformations of $y = f(x)$**: $f(x)+a$ (translate $\binom{0}{a}$); $f(x-a)$ (translate $\binom{a}{0}$); $af(x)$ (vertical stretch factor $a$); $f(ax)$ (horizontal stretch factor $1/a$); $-f(x)$ (reflect in $x$-axis); $f(-x)$ (reflect in $y$-axis).",
            ],
          },
        ],
        examinerTips: [
          "Remember that horizontal changes inside $f(\dots)$ act **oppositely** to intuition: $f(x - 3)$ shifts **right** by 3, and $f(2x)$ compresses horizontally by factor $\frac{1}{2}$.",
          "Use your GDC to check horizontal and vertical asymptotes visually before sketching.",
        ],
        commonMistakes: [
          "Computing $fg(x)$ in the wrong order as $g(f(x))$.",
          "Confusing $f^{-1}(x)$ (inverse function) with $\frac{1}{f(x)}$ (reciprocal).",
        ],
        recap: [
          "Composite/inverse mappings, asymptotes, and inside-vs-outside graph transformations define Extended Functions.",
        ],
      },
      {
        title: "Perpendicular Lines & Coordinate Geometry",
        body: "Finding perpendicular bisectors and normal lines via negative reciprocal gradients.",
        groups: [
          {
            subTitle: "Perpendicular Condition",
            bullets: [
              "**Perpendicular Gradients**: $m_1 \times m_2 = -1 \implies m_2 = -\frac{1}{m_1}$.",
              "**Perpendicular Bisector**: Find midpoint $M$, find gradient $m_{AB}$, take negative reciprocal $m_\perp = -1/m_{AB}$, substitute $M$ into $y = m_\perp x + c$.",
            ],
          },
        ],
        examinerTips: [
          "Always verify $m_1 \times m_2 = -1$ mentally after flipping and negating a gradient.",
          "Remember a perpendicular bisector passes through the **midpoint**, not an endpoint.",
        ],
        commonMistakes: [
          "Forgetting to negate the reciprocal (writing $+1/m$ instead of $-1/m$).",
          "Using an endpoint instead of the midpoint when finding a perpendicular bisector.",
        ],
        recap: [
          "Negative reciprocal gradients ($m_1 m_2 = -1$) solve perpendicular bisector and tangent/normal geometry.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Circle Theorems, Similar Solids & Mensuration (Extended)",
    section: "Topics 5 & 6 — Extended",
    topic: "All Circle Theorems, Alternate Segment, Similar Areas/Volumes & Frustums",
    intro:
      "Extended Topics 5 and 6 extend geometry to all circle theorems (including alternate segment theorem), similar area and volume scaling ($k^2, k^3$), and compound 3D mensuration.",
    subheadings: [
      {
        title: "Circle Theorems & Geometric Proof",
        body: "Deductive angle chasing around circles using precise Cambridge theorem statements.",
        groups: [
          {
            subTitle: "Extended Circle Theorems",
            bullets: [
              "**Centre & Semicircle**: Angle at centre $= 2 \times$ angle at circumference; angle in a semicircle $= 90^\circ$.",
              "**Same Segment & Cyclic Quad**: Angles in the same segment are equal; opposite angles of a cyclic quadrilateral sum to $180^\circ$.",
              "**Tangents**: Tangent $\perp$ radius ($90^\circ$); two tangents from an external point are equal; **Alternate Segment Theorem** (angle between tangent and chord equals angle in the alternate segment).",
            ],
          },
        ],
        examinerTips: [
          "Look for **isosceles triangles** formed by two radii from the centre—they appear in almost every circle theorem question!",
          "Always write the full theorem name when asked to give reasons (e.g., 'opposite angles of a cyclic quadrilateral sum to 180°').",
        ],
        commonMistakes: [
          "Assuming a quadrilateral is cyclic when one vertex sits at the *centre* instead of the circumference.",
          "Confusing angle at centre ($2\times$) with cyclic quadrilateral ($180^\circ$).",
        ],
        recap: [
          "All seven circle theorems plus radius-isosceles triangles unlock deductive angle proofs.",
        ],
      },
      {
        title: "Similarity Scaling ($k, k^2, k^3$) & Compound Mensuration",
        body: "Connecting linear, area, and volume scale factors and solving frustum/compound solid problems.",
        groups: [
          {
            subTitle: "Extended Mensuration",
            bullets: [
              "**Similar Solids**: Linear ratio $k \implies$ Area ratio $k^2 \implies$ Volume ratio $k^3$.",
              "**Frustums & Radians/Sectors**: Frustum volume = large cone/pyramid minus small top cone/pyramid; compound arc/chord segment area $= \text{sector area} - \frac{1}{2}r^2\sin\theta$.",
            ],
          },
        ],
        examinerTips: [
          "Given volume ratio $V_1 : V_2$, always take the **cube root** first to get $k$, then **square** $k$ to find the area ratio $k^2$.",
          "Draw a clear triangle inside a circle sector when finding segment area or chord length.",
        ],
        commonMistakes: [
          "Multiplying an area by $k$ instead of $k^2$, or a volume by $k^2$ instead of $k^3$.",
          "Subtracting radii directly instead of using similar triangles to find the height of a removed cone.",
        ],
        recap: [
          "$k : k^2 : k^3$ similarity scaling and subtracting sub-solids solve advanced mensuration cleanly.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Extended Trigonometry, 3D Geometry & Vectors (Extended)",
    section: "Topics 7 & 8 — Extended",
    topic: "Sine Rule, Cosine Rule, Area 1/2 ab sin C, 3D Trig, Trig Equations & Vector Geometry",
    intro:
      "Extended Topics 7 and 8 cover non-right-angled triangles (Sine Rule, Cosine Rule, area), 3D trigonometry, solving trigonometric equations on $0^\circ \le x \le 360^\circ$, and geometric vector proofs.",
    subheadings: [
      {
        title: "Sine Rule, Cosine Rule, 3D Trig & Trig Equations",
        body: "Solving any triangle and locating multiple solutions of periodic trigonometric functions.",
        groups: [
          {
            subTitle: "Extended Trigonometry",
            bullets: [
              "**Sine Rule**: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$ (watch for the **ambiguous case**: $\sin(180^\circ - \theta) = \sin\theta$ when finding an obtuse angle).",
              "**Cosine Rule & Area**: $a^2 = b^2 + c^2 - 2bc\cos A$; $\cos A = \frac{b^2+c^2-a^2}{2bc}$; Area $= \frac{1}{2}ab\sin C$.",
              "**3D Trigonometry & Trig Equations**: Identify the right-angled vertical plane containing the line and its projection; solve $\sin x = k, \cos x = k, \tan x = k$ on $0^\circ \le x \le 360^\circ$ using symmetry or GDC.",
            ],
          },
        ],
        examinerTips: [
          "Use **Cosine Rule** when you know 3 sides (SSS) or 2 sides + included angle (SAS); use **Sine Rule** when you know an opposite side–angle pair.",
          "In exact non-calculator Paper 2, memorize $\sin/\cos/\tan$ values for $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$.",
        ],
        commonMistakes: [
          "Giving only the acute solution to $\sin x = 0.5$ on $0^\circ \le x \le 360^\circ$ and missing $150^\circ$.",
          "Forgetting BODMAS in $a^2 = b^2 + c^2 - 2bc\cos A$ by subtracting $2bc$ from $b^2+c^2$ before multiplying by $\cos A$.",
        ],
        recap: [
          "Sine/Cosine rules, 3D projections, and quadrant symmetry solve non-right-angled and periodic problems.",
        ],
      },
      {
        title: "Vector Geometry & Matrix/Combined Transformations",
        body: "Expressing position vectors, collinearity, and parallel ratios algebraically.",
        groups: [
          {
            subTitle: "Extended Vectors",
            bullets: [
              "**Position & Relative Vectors**: $\vec{AB} = \vec{OB} - \vec{OA} = \mathbf{b} - \mathbf{a}$.",
              "**Parallel & Collinear Proofs**: Two vectors are **parallel** if $\mathbf{u} = k\mathbf{v}$; points $A, B, C$ are **collinear** if $\vec{AB} = k\vec{BC}$ (parallel AND share point $B$).",
            ],
          },
        ],
        examinerTips: [
          "To prove $A, B, C$ lie on a straight line, explicitly state BOTH: (1) $\vec{AB}$ is a scalar multiple of $\vec{BC}$ (so parallel), AND (2) they share the common point $B$.",
          "Trace vector paths carefully against arrow directions—reversing an arrow flips the sign.",
        ],
        commonMistakes: [
          "Writing $\vec{AB} = \mathbf{a} - \mathbf{b}$ instead of $\mathbf{b} - \mathbf{a}$ ('end minus start').",
          "Proving parallel vectors without mentioning the shared point for collinearity.",
        ],
        recap: [
          "Scalar multiples plus shared vertices establish parallelism and collinearity in vector geometry.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Conditional Probability, Sets & Statistics (Extended)",
    section: "Topics 9 & 10 — Extended",
    topic: "Venn Diagrams, Conditional Probability, Cumulative Frequency, Histograms & Standard Deviation",
    intro:
      "Extended Topics 9 and 10 cover set notation and Venn diagrams, conditional probability without replacement, cumulative frequency quartiles, unequal-width histograms (frequency density), and GDC linear regression / standard deviation.",
    subheadings: [
      {
        title: "Sets, Venn Diagrams & Conditional Probability",
        body: "Calculating dependent probabilities when sample spaces shrink or are conditioned on prior events.",
        groups: [
          {
            subTitle: "Extended Probability",
            bullets: [
              "**Set Notation**: $A \cap B$ (intersection), $A \cup B$ (union), $A'$ (complement), $n(A)$ (number of elements), $\in, \subset, \emptyset$.",
              "**Conditional Probability**: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$; 'without replacement' lowers both numerator and denominator on second-stage tree branches.",
            ],
          },
        ],
        examinerTips: [
          "When shading or reading Venn diagrams, fill in the **innermost intersection** ($A \cap B \cap C$) first and work outward.",
          "For 'without replacement', double-check that the denominator decreases by 1 on the second draw.",
        ],
        commonMistakes: [
          "Leaving denominators unchanged on dependent 'without replacement' tree branches.",
          "Confusing $P(A \mid B)$ (given $B$ happened) with $P(A \cap B)$.",
        ],
        recap: [
          "Inner-out Venn filling and conditional denominator adjustment keep dependent probability exact.",
        ],
      },
      {
        title: "Cumulative Frequency, Histograms & Linear Regression",
        body: "Interpreting continuous distributions via frequency density, box plots, and GDC regression.",
        groups: [
          {
            subTitle: "Extended Statistics",
            bullets: [
              "**Cumulative Frequency**: Plot at **upper class boundaries**; read Median ($50\%$), $Q_1$ ($25\%$), $Q_3$ ($75\%$), $\text{IQR} = Q_3 - Q_1$; construct box-and-whisker plots.",
              "**Histograms**: $\text{Frequency Density} = \frac{\text{Frequency}}{\text{Class Width}}$ (area of bar = frequency).",
              "**GDC Statistics**: Mean $\bar{x}$, standard deviation $\sigma$, correlation coefficient $r$, and least-squares regression line $y = ax + b$.",
            ],
          },
        ],
        examinerTips: [
          "Plot cumulative frequency points strictly at the **upper boundary** of each interval, never at the midpoint!",
          "In histograms with unequal widths, frequency equals **width × frequency density** (bar area), not bar height.",
        ],
        commonMistakes: [
          "Plotting cumulative frequency at class midpoints.",
          "Drawing bar heights equal to raw frequency when class widths vary.",
        ],
        recap: [
          "Upper-boundary cumulative curves, frequency-density histograms, and GDC regression power Extended Statistics.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Paper 6 Investigation & Modelling Strategy (Extended)",
    section: "Assessment — Papers 2, 4 & 6",
    topic: "Non-Calculator (P2), GDC (P4), Investigation & Mathematical Modelling (P6)",
    intro:
      "Extended 0607 candidates sit Paper 2 (Non-Calculator, 1h 30m, 40%), Paper 4 (GDC Calculator, 1h 30m, 40%), and Paper 6 (Investigation and Modelling, 1h 40m, 20%). Chapter 6 covers algebraic generalization and real-world function modelling on the GDC.",
    subheadings: [
      {
        title: "Paper 6: Investigation & Mathematical Modelling",
        body: "Paper 6 combines pure pattern generalization (Section A) with fitting, testing, and critiquing real-world mathematical models (Section B).",
        groups: [
          {
            subTitle: "Modelling Workflow",
            bullets: [
              "**Section A (Investigation)**: Generate cases, compute 1st/2nd/3rd differences or ratios (exponential $ar^{n-1}$), state general algebraic laws, and prove/verify.",
              "**Section B (Modelling)**: Define variables with units, fit a function (linear, quadratic, sinusoidal, exponential) using GDC regression or known boundary points, solve constraints, and **critique model limitations** (e.g., unrealistic negative values, discrete vs continuous, domain limits).",
            ],
          },
        ],
        examinerTips: [
          "In Modelling Section B, always comment on **real-world validity** when asked 'Is this model suitable for large $t$?' (e.g., an exponential population model grows infinitely without carrying capacity).",
          "Write out exact GDC regression equations rounded appropriately and state what each variable represents with units.",
        ],
        commonMistakes: [
          "Giving an abstract yes/no critique without referencing the physical context (time, height, cost, population).",
          "Skipping intermediate difference tables in Section A.",
        ],
        recap: [
          "Algebraic generalization, GDC function fitting, and contextual model critique earn top marks in Paper 6.",
        ],
      },
    ],
  },
];

export const INTERNATIONAL_MATHEMATICS_CORE: SubjectNotes = {
  id: "international-mathematics-core",
  name: "International Mathematics (0607) — Core",
  code: "0607 Core",
  color: "bg-sky-600",
  chapters: CORE_CHAPTERS,
};

export const INTERNATIONAL_MATHEMATICS_EXTENDED: SubjectNotes = {
  id: "international-mathematics",
  name: "International Mathematics (0607)",
  code: "0607",
  color: "bg-sky-600",
  chapters: EXTENDED_CHAPTERS,
};

export const INTERNATIONAL_MATHEMATICS = INTERNATIONAL_MATHEMATICS_EXTENDED;
