import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE International Mathematics (0607) Syllabus Notes
 * Full 10-chapter specification (1 chapter per syllabus topic) for both Core and Extended tiers.
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: 'Number (Core)',
    section: 'Topic 1',
    topic: '1.1–1.4 Number Systems, Percentages, Standard Form & Surds',
    intro: 'Topic 1 covers Core/Extended number fluency for Paper 1/2 (non-calc) and Paper 3/4 (GDC).',
    subheadings: [
    {
      title: '1.1 Types of Number, HCF/LCM & Powers/Roots',
      body: 'Classify natural numbers, integers, primes, squares, cubes, rational and irrational numbers, and compute HCF/LCM via prime factor trees.',
      groups: [{'subTitle': 'Number Classification & Prime Factors', 'bullets': ['**Sets of Numbers**: Natural ($1,2,3,\\dots$), Integers ($\\mathbb{Z}$), Primes ($2,3,5,7,11,\\dots$), Rational ($p/q$), Irrational ($\\sqrt{2}, \\pi$).', '**HCF & LCM**: Write prime factorizations; HCF = product of common lowest powers; LCM = product of all highest powers.']}],
      examinerTips: ['Remember $1$ is NOT a prime number (primes have exactly two distinct factors).'],
      commonMistakes: ['Confusing HCF (smaller, shared) with LCM (larger, multiple).'],
      recap: ['Express $360$ as a product of prime factors. [2]', 'Find the HCF and LCM of $48$ and $180$. [3]'],
    },
    {
      title: '1.2 Fractions, Decimals, Percentages, Interest & Ratio',
      body: 'Convert between fractions, decimals, and percentages; calculate percentage change, reverse percentages, simple/compound interest, and proportional ratios.',
      groups: [{'subTitle': 'Percentages & Interest', 'bullets': ['**Percentage Change**: $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$; **Reverse Percentage**: divide final amount by $(1 \\pm r)$.', '**Interest**: Simple $I = \\frac{PRT}{100}$; Compound $A = P(1 + \\frac{r}{100})^n$.']}],
      examinerTips: ['Always divide by the ORIGINAL value for percentage increase/decrease.'],
      commonMistakes: ['Taking $15\\%$ of the discounted price instead of dividing by $0.85$.'],
      recap: ['A jacket costs $\\$68$ after a $15\\%$ discount. Find the original price. [3]'],
    },
    {
      title: '1.3 Standard Form (Scientific Notation), Estimation & Limits of Accuracy',
      body: 'Write numbers as $a \\times 10^n$ ($1 \\le a < 10$), round to d.p. or s.f., and estimate non-calculator answers.',
      groups: [{'subTitle': 'Standard Form & Accuracy', 'bullets': ['**Standard Form**: $a \\times 10^n$ where $1 \\le a < 10$ and $n \\in \\mathbb{Z}$.', '**Estimation**: Round every value to 1 significant figure in non-calculator checks.']}],
      examinerTips: ['Adjust the power of 10 whenever shifting the decimal point after multiplying.'],
      commonMistakes: ['Leaving $24 \\times 10^5$ unnormalized instead of $2.4 \\times 10^6$.'],
      recap: ['Calculate $(3.2 \\times 10^4) \\times (5 \\times 10^{-2})$ in standard form. [2]'],
    }
  ],
  },
  {
    number: 2,
    title: 'Algebra (Core)',
    section: 'Topic 2',
    topic: '2.1–2.3 Expressions, Equations, Inequalities & Sequences',
    intro: 'Topic 2 builds algebraic manipulation, equation solving, and sequence patterns.',
    subheadings: [
    {
      title: '2.1 Algebraic Manipulation, Brackets & Factorisation',
      body: 'Collect like terms, expand single/double brackets, and factorize linear and quadratic expressions.',
      groups: [{'subTitle': 'Expanding & Factorising', 'bullets': ['**Common Factor & Difference of Two Squares**: $a^2 - b^2 = (a-b)(a+b)$.', '**Quadratics**: $x^2 + bx + c = (x+p)(x+q)$.']}],
      examinerTips: ['Check factorizations by mentally expanding brackets back out.'],
      commonMistakes: ['Expanding $(x+4)^2$ as $x^2+16$ instead of $x^2+8x+16$.'],
      recap: ['Factorize completely $3x^2 - 27$. [2]'],
    },
    {
      title: '2.2 Equations, Inequalities & Formulae',
      body: 'Solve linear equations, simultaneous linear equations, linear inequalities, and change the subject of a formula.',
      groups: [{'subTitle': 'Solving & Rearranging', 'bullets': ['**Simultaneous Linear**: Balance coefficients to eliminate or substitute.', '**Inequalities**: Flip sign when multiplying/dividing by a negative.']}],
      examinerTips: ['Substitute both $x$ and $y$ back into the second equation to verify.'],
      commonMistakes: ['Forgetting to reverse $<$ when dividing by $-3$.'],
      recap: ['Solve $2x + 3y = 13$ and $5x - y = 7$. [3]'],
    },
    {
      title: '2.3 Sequences & Indices',
      body: 'Find $n$-th terms of linear and quadratic/geometric sequences and apply index laws.',
      groups: [{'subTitle': 'Sequences, Indices & Proportion', 'bullets': ['**Index Laws**: $a^m a^n = a^{m+n}$, $a^0 = 1$, $a^{-n} = 1/a^n$.', '**Sequences**: Linear $dn+c$.']}],
      examinerTips: ['Check your $n$-th term formula on $n=1, 2, 3$.'],
      commonMistakes: ['Cancelling terms across $+$ signs in algebraic fractions.'],
      recap: ['Find the $n$-th term of $5, 9, 13, 17, \\dots$ [2]'],
    }
  ],
  },
  {
    number: 3,
    title: 'Functions (Core)',
    section: 'Topic 3',
    topic: '3.1–3.2 Function Notation, GDC Graphs & Transformations',
    intro: 'Topic 3 connects algebraic functions to GDC graph analysis.',
    subheadings: [
    {
      title: '3.1 Function Notation, Domain & Range',
      body: 'Evaluate $f(x)$, identify domain (valid inputs) and range (outputs), and sketch linear, quadratic, and reciprocal curves.',
      groups: [{'subTitle': 'Function Mapping', 'bullets': ['**Evaluation**: $f(3)$ substitutes $x=3$ into $f(x)$.', '**Curve Families**: Linear $mx+c$, Quadratic $ax^2+bx+c$ (parabola), Reciprocal $k/x$ (asymptotes $x=0, y=0$).']}],
      examinerTips: ['Never draw sharp V-points at parabola vertices.'],
      commonMistakes: ['Reading $f(3)$ as $3f$.'],
      recap: ['Given $f(x) = 2x^2 - 3$, find $f(-2)$. [2]'],
    }
  ],
  },
  {
    number: 4,
    title: 'Coordinate Geometry (Core)',
    section: 'Topic 4',
    topic: '4.1–4.2 Gradient, Length, Midpoint & Line Equations',
    intro: 'Topic 4 connects algebra to Cartesian straight lines.',
    subheadings: [
    {
      title: '4.1 Gradient (Slope), Length & Midpoint',
      body: 'Calculate gradient $m = \\frac{y_2-y_1}{x_2-x_1}$, segment length $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, and midpoint.',
      groups: [{'subTitle': '2D Line Properties', 'bullets': ['**Equation**: $y = mx + c$ ($m$ = gradient, $c$ = $y$-intercept).', '**Parallel Lines**: $m_1 = m_2$.']}],
      examinerTips: ['Rearrange $ax+by=c$ into $y=mx+c$ before reading off $m$.'],
      commonMistakes: ['Computing $\\Delta x / \\Delta y$ upside down.'],
      recap: ['Find the equation of the line through $(2, 5)$ parallel to $y = 3x - 1$. [3]'],
    }
  ],
  },
  {
    number: 5,
    title: 'Geometry (Core)',
    section: 'Topic 5',
    topic: '5.1–5.2 Angles, Polygons, Similarity & Circle Theorems',
    intro: 'Topic 5 develops Euclidean reasoning and geometric proof.',
    subheadings: [
    {
      title: '5.1 Angles, Polygons & Parallel Lines',
      body: 'Calculate unknown angles using straight-line, point, parallel-line (alternate, corresponding, co-interior), and polygon angle sum rules.',
      groups: [{'subTitle': 'Angle Rules', 'bullets': ['**Parallel Lines**: Alternate (Z, equal), Corresponding (F, equal), Co-interior (C, sum $180^\\circ$).', '**Polygons**: Interior sum $(n-2)\\times 180^\\circ$; Exterior sum $360^\\circ$.']}],
      examinerTips: ['Always state the exact geometric reason alongside every angle calculation.'],
      commonMistakes: ['Saying co-interior angles are equal instead of summing to $180^\\circ$.'],
      recap: ['Find the size of one interior angle of a regular octagon. [2]'],
    },
    {
      title: '5.2 Congruence, Similarity & Symmetry',
      body: 'Apply SSS/SAS/ASA/RHS congruence, similarity scale factors, and circle properties.',
      groups: [{'subTitle': 'Similarity & Circles', 'bullets': ['**Similarity**: Equal angles and proportional sides $k$.', '**Circles**: Tangent $\\perp$ radius ($90^\\circ$), angle in semicircle $= 90^\\circ$.']}],
      examinerTips: ['Spot isosceles triangles formed by two circle radii.'],
      commonMistakes: ['Forgetting to square/cube $k$ for similar areas/volumes.'],
      recap: ['Two similar cones have heights $4\\text{ cm}$ and $6\\text{ cm}$. Find their volume ratio. [2]'],
    }
  ],
  },
  {
    number: 6,
    title: 'Mensuration (Core)',
    section: 'Topic 6',
    topic: '6.1–6.2 Area, Perimeter, Surface Area & Volume',
    intro: 'Topic 6 applies 2D and 3D mensuration formulas.',
    subheadings: [
    {
      title: '6.1 Perimeter, Area, Arc Length & Sector Area',
      body: 'Calculate perimeter and area of triangles, trapeziums, circles ($\\pi r^2$), arcs ($\\frac{\\theta}{360}2\\pi r$), and sectors.',
      groups: [{'subTitle': '2D Mensuration', 'bullets': ['**Trapezium**: $\\frac{1}{2}(a+b)h$; **Circle**: $C=2\\pi r$, $A=\\pi r^2$.', '**Sectors**: Arc $= \\frac{\\theta}{360}\\times 2\\pi r$, Area $= \\frac{\\theta}{360}\\times \\pi r^2$.']}],
      examinerTips: ['Verify whether the question gives radius or diameter first.'],
      commonMistakes: ['Using diameter instead of radius in $\\pi r^2$.'],
      recap: ['Find the area of a $60^\\circ$ sector of radius $9\\text{ cm}$ in terms of $\\pi$. [2]'],
    },
    {
      title: '6.2 Volume & Surface Area of 3D Solids',
      body: 'Calculate volume and surface area of prisms, cylinders, pyramids, cones, spheres, and compound solids.',
      groups: [{'subTitle': '3D Mensuration', 'bullets': ['**Prism/Cylinder**: $V = A_{\\text{cross}} l$; Cylinder curved $SA = 2\\pi r h$.', '**Cone/Pyramid/Sphere**: $V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h$, $V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3$, $SA_{\\text{sphere}} = 4\\pi r^2$.']}],
      examinerTips: ['Include flat circular bases when asked for TOTAL surface area.'],
      commonMistakes: ['Omitting the $\\frac{1}{3}$ factor in cone or pyramid volume.'],
      recap: ['Calculate the volume of a cylinder of radius $4\\text{ cm}$ and height $10\\text{ cm}$. [2]'],
    }
  ],
  },
  {
    number: 7,
    title: 'Trigonometry (Core)',
    section: 'Topic 7',
    topic: '7.1–7.2 Pythagoras, SOHCAHTOA, Sine/Cosine Rules',
    intro: 'Topic 7 solves right-angled and oblique triangles.',
    subheadings: [
    {
      title: '7.1 Pythagoras, Right-Angled Trigonometry & Bearings',
      body: 'Solve right-angled triangles using $a^2+b^2=c^2$, SOHCAHTOA, and clockwise 3-figure bearings.',
      groups: [{'subTitle': 'Right-Angled Trig', 'bullets': ['**Pythagoras & SOHCAHTOA**: $a^2+b^2=c^2$; $\\sin=O/H, \\cos=A/H, \\tan=O/A$.', '**Bearings**: Measured clockwise from North with 3 digits ($045^\\circ$).']}],
      examinerTips: ['Keep your calculator in DEGREE mode.'],
      commonMistakes: ['Writing 2-digit bearings like $45^\\circ$ instead of $045^\\circ$.'],
      recap: ['Find the angle of elevation of a $12\\text{ m}$ mast from $20\\text{ m}$ away. [3]'],
    }
  ],
  },
  {
    number: 8,
    title: 'Transformations and Vectors (Core)',
    section: 'Topic 8',
    topic: '8.1–8.2 Transformations & Column Vectors',
    intro: 'Topic 8 covers geometric mappings and vector algebra.',
    subheadings: [
    {
      title: '8.1 Transformations & Column Vectors',
      body: 'Perform and describe translations, reflections, rotations, and enlargements/dilations, plus vector arithmetic.',
      groups: [{'subTitle': 'Transformations & Vectors', 'bullets': ['**Transformations**: Translation $\\binom{x}{y}$, Reflection (line), Rotation (angle, direction, centre), Enlargement (scale factor, centre).', '**Vectors**: Component arithmetic $\\binom{a}{b}$; $|\\mathbf{v}| = \\sqrt{a^2+b^2}$.']}],
      examinerTips: ['Always give ALL parameters when describing a single transformation.'],
      commonMistakes: ['Omitting the centre of rotation or enlargement.'],
      recap: ['Describe fully the single transformation mapping $(1,2)$ to $(-2,1)$ via $90^\\circ$ rotation about $(0,0)$. [3]'],
    }
  ],
  },
  {
    number: 9,
    title: 'Probability (Core)',
    section: 'Topic 9',
    topic: '9.1–9.2 Single, Combined & Conditional Probability',
    intro: 'Topic 9 models chance via tree and Venn diagrams.',
    subheadings: [
    {
      title: '9.1 Single, Combined & Tree Diagram Probability',
      body: 'Compute probabilities, expected frequencies, and combined AND/OR outcomes on tree diagrams.',
      groups: [{'subTitle': 'Probability Rules', 'bullets': ["**Laws**: $P(A') = 1-P(A)$; Mutually Exclusive $P(A\\text{ or }B)=P(A)+P(B)$; Independent $P(A\\text{ and }B)=P(A)\\times P(B)$."]}],
      examinerTips: ['Check branches from every node sum to $1$.'],
      commonMistakes: ['Adding probabilities along tree branches instead of multiplying.'],
      recap: ['A bag has 3 red and 5 blue balls. Two are drawn with replacement. Find $P(\\text{same colour})$. [3]'],
    }
  ],
  },
  {
    number: 10,
    title: 'Statistics (Core)',
    section: 'Topic 10',
    topic: '10.1–10.2 Averages, Spread, Scatter, Cumulative Freq & Histograms',
    intro: 'Topic 10 summarizes, visualizes, and compares datasets.',
    subheadings: [
    {
      title: '10.1 Averages, Spread, Scatter Diagrams & Charts',
      body: 'Compute mean, median, mode, range, IQR, and interpret scatter lines of best fit.',
      groups: [{'subTitle': 'Descriptive Statistics', 'bullets': ['**Centre & Spread**: Mean ($\\sum fx / \\sum f$), Median, Mode, Range, IQR ($Q_3 - Q_1$).', '**Scatter**: Positive/negative/zero correlation; line of best fit through $(\\bar{x}, \\bar{y})$.']}],
      examinerTips: ['Order data before finding median or quartiles.'],
      commonMistakes: ['Plotting cumulative frequency at midpoints instead of upper boundaries.'],
      recap: ['Explain why extrapolation beyond the data range on a scatter graph is unreliable. [1]'],
    }
  ],
  }
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: 'Number (Extended)',
    section: 'Topic 1',
    topic: '1.1–1.4 Number Systems, Percentages, Standard Form & Surds',
    intro: 'Topic 1 covers Core/Extended number fluency for Paper 1/2 (non-calc) and Paper 3/4 (GDC).',
    subheadings: [
    {
      title: '1.1 Types of Number, HCF/LCM & Powers/Roots',
      body: 'Classify natural numbers, integers, primes, squares, cubes, rational and irrational numbers, and compute HCF/LCM via prime factor trees.',
      groups: [{'subTitle': 'Number Classification & Prime Factors', 'bullets': ['**Sets of Numbers**: Natural ($1,2,3,\\dots$), Integers ($\\mathbb{Z}$), Primes ($2,3,5,7,11,\\dots$), Rational ($p/q$), Irrational ($\\sqrt{2}, \\pi$).', '**HCF & LCM**: Write prime factorizations; HCF = product of common lowest powers; LCM = product of all highest powers.']}],
      examinerTips: ['Remember $1$ is NOT a prime number (primes have exactly two distinct factors).'],
      commonMistakes: ['Confusing HCF (smaller, shared) with LCM (larger, multiple).'],
      recap: ['Express $360$ as a product of prime factors. [2]', 'Find the HCF and LCM of $48$ and $180$. [3]'],
    },
    {
      title: '1.2 Fractions, Decimals, Percentages, Interest & Ratio',
      body: 'Convert between fractions, decimals, and percentages; calculate percentage change, reverse percentages, simple/compound interest, and proportional ratios.',
      groups: [{'subTitle': 'Percentages & Interest', 'bullets': ['**Percentage Change**: $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$; **Reverse Percentage**: divide final amount by $(1 \\pm r)$.', '**Interest**: Simple $I = \\frac{PRT}{100}$; Compound $A = P(1 + \\frac{r}{100})^n$.']}],
      examinerTips: ['Always divide by the ORIGINAL value for percentage increase/decrease.'],
      commonMistakes: ['Taking $15\\%$ of the discounted price instead of dividing by $0.85$.'],
      recap: ['A jacket costs $\\$68$ after a $15\\%$ discount. Find the original price. [3]'],
    },
    {
      title: '1.3 Standard Form (Scientific Notation), Estimation & Limits of Accuracy',
      body: 'Write numbers as $a \\times 10^n$ ($1 \\le a < 10$), round to d.p. or s.f., and estimate non-calculator answers.',
      groups: [{'subTitle': 'Standard Form & Accuracy', 'bullets': ['**Standard Form**: $a \\times 10^n$ where $1 \\le a < 10$ and $n \\in \\mathbb{Z}$.', '**Estimation**: Round every value to 1 significant figure in non-calculator checks. **Upper/Lower Bounds**: Half-unit $\\pm 0.5\\text{ step}$.']}],
      examinerTips: ['Adjust the power of 10 whenever shifting the decimal point after multiplying.'],
      commonMistakes: ['Leaving $24 \\times 10^5$ unnormalized instead of $2.4 \\times 10^6$.'],
      recap: ['Calculate $(3.2 \\times 10^4) \\times (5 \\times 10^{-2})$ in standard form. [2]'],
    },
    {
      title: '1.4 Surds (Radicals) & Exact Arithmetic (Extended)',
      body: 'Simplify surds, expand surd brackets, and rationalize denominators for non-calculator papers.',
      groups: [{'subTitle': 'Surd Laws', 'bullets': ['**Simplifying**: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ (pull out largest square factor, e.g. $\\sqrt{72} = 6\\sqrt{2}$).', '**Rationalizing**: Multiply $\\frac{1}{\\sqrt{a}}$ by $\\frac{\\sqrt{a}}{\\sqrt{a}}$, or $\\frac{1}{a+\\sqrt{b}}$ by conjugate $\\frac{a-\\sqrt{b}}{a-\\sqrt{b}}$.']}],
      examinerTips: ['Simplify surds before collecting like terms.'],
      commonMistakes: ['Writing $\\sqrt{a+b} = \\sqrt{a} + \\sqrt{b}$.'],
      recap: ['Simplify $\\sqrt{50} + \\sqrt{18}$ and rationalize $\\frac{6}{3 - \\sqrt{3}}$. [4]'],
    }
  ],
  },
  {
    number: 2,
    title: 'Algebra (Extended)',
    section: 'Topic 2',
    topic: '2.1–2.3 Expressions, Equations, Inequalities & Sequences',
    intro: 'Topic 2 builds algebraic manipulation, equation solving, and sequence patterns.',
    subheadings: [
    {
      title: '2.1 Algebraic Manipulation, Brackets & Factorisation',
      body: 'Collect like terms, expand single/double brackets, and factorize linear and quadratic expressions.',
      groups: [{'subTitle': 'Expanding & Factorising', 'bullets': ['**Common Factor & Difference of Two Squares**: $a^2 - b^2 = (a-b)(a+b)$.', '**Quadratics**: $x^2 + bx + c = (x+p)(x+q)$ and $ax^2 + bx + c$ splitting middle term.']}],
      examinerTips: ['Check factorizations by mentally expanding brackets back out.'],
      commonMistakes: ['Expanding $(x+4)^2$ as $x^2+16$ instead of $x^2+8x+16$.'],
      recap: ['Factorize completely $3x^2 - 27$. [2]'],
    },
    {
      title: '2.2 Equations, Inequalities & Formulae',
      body: 'Solve linear equations, simultaneous linear equations, linear inequalities, and change the subject of a formula.',
      groups: [{'subTitle': 'Solving & Rearranging', 'bullets': ['**Simultaneous Linear**: Balance coefficients to eliminate or substitute.', '**Inequalities**: Flip sign when multiplying/dividing by a negative. **Quadratics**: Formula $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$ & completing the square.']}],
      examinerTips: ['Substitute both $x$ and $y$ back into the second equation to verify.'],
      commonMistakes: ['Forgetting to reverse $<$ when dividing by $-3$.'],
      recap: ['Solve $2x + 3y = 13$ and $5x - y = 7$. [3]'],
    },
    {
      title: '2.3 Sequences & Indices + Variation & Algebraic Fractions (Extended)',
      body: 'Find $n$-th terms of linear and quadratic/geometric sequences and apply index laws.',
      groups: [{'subTitle': 'Sequences, Indices & Proportion', 'bullets': ['**Index Laws**: $a^m a^n = a^{m+n}$, $a^0 = 1$, $a^{-n} = 1/a^n$, $a^{p/q} = (\\sqrt[q]{a})^p$.', '**Sequences**: Linear $dn+c$; quadratic $an^2+bn+c$ via 2nd differences; geometric $ar^{n-1}$.', '**Variation & Fractions**: $y = kx^n$ / $y = k/x^n$; factorize before cancelling rational expressions.']}],
      examinerTips: ['Check your $n$-th term formula on $n=1, 2, 3$.'],
      commonMistakes: ['Cancelling terms across $+$ signs in algebraic fractions.'],
      recap: ['Find the $n$-th term of $5, 9, 13, 17, \\dots$ [2]'],
    }
  ],
  },
  {
    number: 3,
    title: 'Functions (Extended)',
    section: 'Topic 3',
    topic: '3.1–3.2 Function Notation, GDC Graphs & Transformations',
    intro: 'Topic 3 connects algebraic functions to GDC graph analysis.',
    subheadings: [
    {
      title: '3.1 Function Notation, Domain & Range',
      body: 'Evaluate $f(x)$, identify domain (valid inputs) and range (outputs), and sketch linear, quadratic, and reciprocal curves.',
      groups: [{'subTitle': 'Function Mapping', 'bullets': ['**Evaluation**: $f(3)$ substitutes $x=3$ into $f(x)$.', '**Curve Families**: Linear $mx+c$, Quadratic $ax^2+bx+c$ (parabola), Reciprocal $k/x$ (asymptotes $x=0, y=0$).']}],
      examinerTips: ['Never draw sharp V-points at parabola vertices.'],
      commonMistakes: ['Reading $f(3)$ as $3f$.'],
      recap: ['Given $f(x) = 2x^2 - 3$, find $f(-2)$. [2]'],
    },
    {
      title: '3.2 Composite, Inverse Functions, Asymptotes & Transformations (Extended)',
      body: 'Form $fg(x)$, find $f^{-1}(x)$, locate asymptotes, and apply graph transformations.',
      groups: [{'subTitle': 'Extended Functions', 'bullets': ['**$fg(x)$ & $f^{-1}(x)$**: Apply $g$ first in $fg(x)$; swap $x,y$ and rearrange for $f^{-1}(x)$ (reflection in $y=x$).', '**Transformations**: $f(x)+a$ (up $a$), $f(x-a)$ (right $a$), $-f(x)$ (reflect $x$-axis), $af(x)$ (vertical stretch).']}],
      examinerTips: ['Remember inside-bracket shifts $f(x-a)$ move RIGHT, opposite to the minus sign.'],
      commonMistakes: ['Computing $fg(x)$ in reverse order $g(f(x))$.'],
      recap: ['If $f(x) = 3x - 1$ and $g(x) = x^2$, find $fg(2)$ and $f^{-1}(x)$. [4]'],
    }
  ],
  },
  {
    number: 4,
    title: 'Coordinate Geometry (Extended)',
    section: 'Topic 4',
    topic: '4.1–4.2 Gradient, Length, Midpoint & Line Equations',
    intro: 'Topic 4 connects algebra to Cartesian straight lines.',
    subheadings: [
    {
      title: '4.1 Gradient (Slope), Length & Midpoint',
      body: 'Calculate gradient $m = \\frac{y_2-y_1}{x_2-x_1}$, segment length $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, and midpoint.',
      groups: [{'subTitle': '2D Line Properties', 'bullets': ['**Equation**: $y = mx + c$ ($m$ = gradient, $c$ = $y$-intercept).', '**Parallel Lines**: $m_1 = m_2$. **Perpendicular Lines**: $m_1 m_2 = -1$.']}],
      examinerTips: ['Rearrange $ax+by=c$ into $y=mx+c$ before reading off $m$.'],
      commonMistakes: ['Computing $\\Delta x / \\Delta y$ upside down.'],
      recap: ['Find the equation of the line through $(2, 5)$ parallel to $y = 3x - 1$. [3]'],
    }
  ],
  },
  {
    number: 5,
    title: 'Geometry (Extended)',
    section: 'Topic 5',
    topic: '5.1–5.2 Angles, Polygons, Similarity & Circle Theorems',
    intro: 'Topic 5 develops Euclidean reasoning and geometric proof.',
    subheadings: [
    {
      title: '5.1 Angles, Polygons & Parallel Lines',
      body: 'Calculate unknown angles using straight-line, point, parallel-line (alternate, corresponding, co-interior), and polygon angle sum rules.',
      groups: [{'subTitle': 'Angle Rules', 'bullets': ['**Parallel Lines**: Alternate (Z, equal), Corresponding (F, equal), Co-interior (C, sum $180^\\circ$).', '**Polygons**: Interior sum $(n-2)\\times 180^\\circ$; Exterior sum $360^\\circ$.']}],
      examinerTips: ['Always state the exact geometric reason alongside every angle calculation.'],
      commonMistakes: ['Saying co-interior angles are equal instead of summing to $180^\\circ$.'],
      recap: ['Find the size of one interior angle of a regular octagon. [2]'],
    },
    {
      title: '5.2 Congruence, Similarity & Symmetry + Circle Theorems (Extended)',
      body: 'Apply SSS/SAS/ASA/RHS congruence, similarity scale factors, and circle properties.',
      groups: [{'subTitle': 'Similarity & Circles', 'bullets': ['**Similarity**: Equal angles and proportional sides $k$. Area ratio $k^2$, Volume ratio $k^3$.', '**Circles**: Tangent $\\perp$ radius ($90^\\circ$), angle in semicircle $= 90^\\circ$, angle at centre $=2\\times$ circumference, cyclic quad $=180^\\circ$, alternate segment theorem.']}],
      examinerTips: ['Spot isosceles triangles formed by two circle radii.'],
      commonMistakes: ['Forgetting to square/cube $k$ for similar areas/volumes.'],
      recap: ['Two similar cones have heights $4\\text{ cm}$ and $6\\text{ cm}$. Find their volume ratio. [2]'],
    }
  ],
  },
  {
    number: 6,
    title: 'Mensuration (Extended)',
    section: 'Topic 6',
    topic: '6.1–6.2 Area, Perimeter, Surface Area & Volume',
    intro: 'Topic 6 applies 2D and 3D mensuration formulas.',
    subheadings: [
    {
      title: '6.1 Perimeter, Area, Arc Length & Sector Area',
      body: 'Calculate perimeter and area of triangles, trapeziums, circles ($\\pi r^2$), arcs ($\\frac{\\theta}{360}2\\pi r$), and sectors.',
      groups: [{'subTitle': '2D Mensuration', 'bullets': ['**Trapezium**: $\\frac{1}{2}(a+b)h$; **Circle**: $C=2\\pi r$, $A=\\pi r^2$.', '**Sectors**: Arc $= \\frac{\\theta}{360}\\times 2\\pi r$, Area $= \\frac{\\theta}{360}\\times \\pi r^2$.']}],
      examinerTips: ['Verify whether the question gives radius or diameter first.'],
      commonMistakes: ['Using diameter instead of radius in $\\pi r^2$.'],
      recap: ['Find the area of a $60^\\circ$ sector of radius $9\\text{ cm}$ in terms of $\\pi$. [2]'],
    },
    {
      title: '6.2 Volume & Surface Area of 3D Solids',
      body: 'Calculate volume and surface area of prisms, cylinders, pyramids, cones, spheres, and compound solids.',
      groups: [{'subTitle': '3D Mensuration', 'bullets': ['**Prism/Cylinder**: $V = A_{\\text{cross}} l$; Cylinder curved $SA = 2\\pi r h$.', '**Cone/Pyramid/Sphere**: $V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h$, $V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3$, $SA_{\\text{sphere}} = 4\\pi r^2$.']}],
      examinerTips: ['Include flat circular bases when asked for TOTAL surface area.'],
      commonMistakes: ['Omitting the $\\frac{1}{3}$ factor in cone or pyramid volume.'],
      recap: ['Calculate the volume of a cylinder of radius $4\\text{ cm}$ and height $10\\text{ cm}$. [2]'],
    }
  ],
  },
  {
    number: 7,
    title: 'Trigonometry (Extended)',
    section: 'Topic 7',
    topic: '7.1–7.2 Pythagoras, SOHCAHTOA, Sine/Cosine Rules',
    intro: 'Topic 7 solves right-angled and oblique triangles.',
    subheadings: [
    {
      title: '7.1 Pythagoras, Right-Angled Trigonometry & Bearings',
      body: 'Solve right-angled triangles using $a^2+b^2=c^2$, SOHCAHTOA, and clockwise 3-figure bearings.',
      groups: [{'subTitle': 'Right-Angled Trig', 'bullets': ['**Pythagoras & SOHCAHTOA**: $a^2+b^2=c^2$; $\\sin=O/H, \\cos=A/H, \\tan=O/A$.', '**Bearings**: Measured clockwise from North with 3 digits ($045^\\circ$).']}],
      examinerTips: ['Keep your calculator in DEGREE mode.'],
      commonMistakes: ['Writing 2-digit bearings like $45^\\circ$ instead of $045^\\circ$.'],
      recap: ['Find the angle of elevation of a $12\\text{ m}$ mast from $20\\text{ m}$ away. [3]'],
    },
    {
      title: '7.2 Sine Rule, Cosine Rule, Area & 3D Trigonometry (Extended)',
      body: 'Solve non-right-angled triangles, 3D angles, and trig equations on $0^\\circ \\le x \\le 360^\\circ$.',
      groups: [{'subTitle': 'Non-Right & 3D Trig', 'bullets': ['**Sine/Cosine Rules**: $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$; $a^2=b^2+c^2-2bc\\cos A$; Area $= \\frac{1}{2}ab\\sin C$.', '**Trig Equations**: Find all solutions in $[0^\\circ, 360^\\circ]$ using quadrant symmetry.']}],
      examinerTips: ['Use Cosine Rule for SAS/SSS and Sine Rule for opposite side–angle pairs.'],
      commonMistakes: ['Missing the second solution $180^\\circ - \\theta$ when solving $\\sin x = k$.'],
      recap: ['In $\\triangle ABC$, $a=7, b=9, C=50^\\circ$. Find side $c$ and area. [4]'],
    }
  ],
  },
  {
    number: 8,
    title: 'Transformations and Vectors (Extended)',
    section: 'Topic 8',
    topic: '8.1–8.2 Transformations & Column Vectors',
    intro: 'Topic 8 covers geometric mappings and vector algebra.',
    subheadings: [
    {
      title: '8.1 Transformations & Column Vectors',
      body: 'Perform and describe translations, reflections, rotations, and enlargements/dilations, plus vector arithmetic.',
      groups: [{'subTitle': 'Transformations & Vectors', 'bullets': ['**Transformations**: Translation $\\binom{x}{y}$, Reflection (line), Rotation (angle, direction, centre), Enlargement (scale factor, centre).', '**Vectors**: Component arithmetic $\\binom{a}{b}$; $|\\mathbf{v}| = \\sqrt{a^2+b^2}$. Collinear if $\\vec{AB}=k\\vec{BC}$ sharing $B$.']}],
      examinerTips: ['Always give ALL parameters when describing a single transformation.'],
      commonMistakes: ['Omitting the centre of rotation or enlargement.'],
      recap: ['Describe fully the single transformation mapping $(1,2)$ to $(-2,1)$ via $90^\\circ$ rotation about $(0,0)$. [3]'],
    }
  ],
  },
  {
    number: 9,
    title: 'Probability (Extended)',
    section: 'Topic 9',
    topic: '9.1–9.2 Single, Combined & Conditional Probability',
    intro: 'Topic 9 models chance via tree and Venn diagrams.',
    subheadings: [
    {
      title: '9.1 Single, Combined & Tree Diagram Probability',
      body: 'Compute probabilities, expected frequencies, and combined AND/OR outcomes on tree diagrams.',
      groups: [{'subTitle': 'Probability Rules', 'bullets': ["**Laws**: $P(A') = 1-P(A)$; Mutually Exclusive $P(A\\text{ or }B)=P(A)+P(B)$; Independent $P(A\\text{ and }B)=P(A)\\times P(B)$.", '**Conditional & Venn**: $P(A\\mid B) = P(A\\cap B)/P(B)$; reduce denominators without replacement.']}],
      examinerTips: ['Check branches from every node sum to $1$.'],
      commonMistakes: ['Adding probabilities along tree branches instead of multiplying.'],
      recap: ['A bag has 3 red and 5 blue balls. Two are drawn with replacement. Find $P(\\text{same colour})$. [3]'],
    }
  ],
  },
  {
    number: 10,
    title: 'Statistics (Extended)',
    section: 'Topic 10',
    topic: '10.1–10.2 Averages, Spread, Scatter, Cumulative Freq & Histograms',
    intro: 'Topic 10 summarizes, visualizes, and compares datasets.',
    subheadings: [
    {
      title: '10.1 Averages, Spread, Scatter Diagrams & Charts',
      body: 'Compute mean, median, mode, range, IQR, and interpret scatter lines of best fit, cumulative frequency, and histograms.',
      groups: [{'subTitle': 'Descriptive Statistics', 'bullets': ['**Centre & Spread**: Mean ($\\sum fx / \\sum f$), Median, Mode, Range, IQR ($Q_3 - Q_1$).', '**Scatter**: Positive/negative/zero correlation; line of best fit through $(\\bar{x}, \\bar{y})$.', '**Extended**: Cumulative frequency at **upper boundaries**; Histogram $\\text{Frequency Density} = \\frac{\\text{Frequency}}{\\text{Width}}$.']}],
      examinerTips: ['Order data before finding median or quartiles.'],
      commonMistakes: ['Plotting cumulative frequency at midpoints instead of upper boundaries.'],
      recap: ['Explain why extrapolation beyond the data range on a scatter graph is unreliable. [1]'],
    }
  ],
  }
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
