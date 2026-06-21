const theoremsData = [
  {
    id: "fundamental-theorem-calculus",
    title: "Fundamental Theorem of Calculus",
    formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)",
    eli10: "Imagine you are driving a car. If you keep track of your exact speed at every second (the derivative), you can calculate exactly how far you've traveled (the integral). This theorem is the bridge connecting how fast things change with how much they build up over time.",
    formalStatement: "Let $f$ be a continuous real-valued function defined on a closed interval $[a, b]$. If $F$ is defined by $F(x) = \\int_a^x f(t)\\,dt$, then $F$ is differentiable on $(a, b)$ and $F'(x) = f(x)$. Furthermore, if $F$ is any antiderivative of $f$, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
    description: "The theorem establishes that differentiation and integration are inverse operations. Part 1 states that the definite integral of a function can be used to construct its antiderivative. Part 2 provides a practical method for evaluating definite integrals by computing the difference in values of any antiderivative at the boundaries.",
    whyItMatters: "It forms the foundation of mathematical analysis, enabling the closed-form calculation of areas, volumes, and physics equations (like velocity and distance models) without relying on infinite Riemann sums.",
    relatedProblems: ["navier-stokes"]
  },
  {
    id: "noethers-theorem",
    title: "Noether's Theorem",
    formula: "\\delta S = 0 \\implies dJ = 0",
    eli10: "If the rules of physics don't change whether you do an experiment today or tomorrow (Time Symmetry), it means energy must be conserved. If the rules don't change if you move your experiment to another room (Space Symmetry), momentum is conserved. For every symmetry in nature, there is a conserved quantity that stays constant.",
    formalStatement: "Every differentiable symmetry of the action of a physical system has a corresponding conservation law. Formally, if the Lagrangian $L(q, \\dot{q}, t)$ of a system is invariant under a one-parameter group of continuous transformations $\\delta q$, then there exists a conserved current $J^\\mu$ satisfying $\\partial_\\mu J^\\mu = 0$.",
    description: "Formulated by Emmy Noether in 1915, this theorem connects classical mechanics and quantum field theory by proving that conservation laws (like conservation of energy, momentum, and electric charge) are not arbitrary rules, but mathematical consequences of symmetries in space and time.",
    whyItMatters: "It is the central guiding principle in modern particle physics and gauge theory, providing the mathematical justification for the structure of the Standard Model and theories like quantum electrodynamics and Yang-Mills.",
    relatedProblems: ["yang-mills"]
  },
  {
    id: "cauchys-integral-theorem",
    title: "Cauchy's Integral Theorem",
    formula: "\\oint_\\gamma f(z)\\,dz = 0",
    eli10: "Imagine walking in a complete loop on a smooth, flat ice rink. If there are no holes in the ice, your total altitude change when you return to where you started is exactly zero. In complex numbers, if a function is perfectly smooth, integrating it in a loop yields zero.",
    formalStatement: "Let $U$ be a simply connected open subset of the complex plane $\\mathbb{C}$, and let $f: U \\to \\mathbb{C}$ be a holomorphic (complex-differentiable) function. For any closed rectifiable path $\\gamma$ in $U$, the line integral along $\\gamma$ vanishes: $\\oint_\\gamma f(z)\\,dz = 0$.",
    description: "A cornerstone of complex analysis, Cauchy's theorem asserts that the contour integral of a holomorphic function along a closed loop is zero, provided the interior of the loop contains no singularities (holes or poles). This leads to Cauchy's Integral Formula, which allows one to determine any holomorphic function's values inside a contour purely from its boundary values.",
    whyItMatters: "It enables the computation of complex integrals via residues, provides the machinery for analytic continuation, and is vital for analyzing the Riemann Zeta function and the placement of its zeros.",
    relatedProblems: ["riemann-hypothesis", "birch-swinnerton-dyer"]
  },
  {
    id: "greens-theorem",
    title: "Green's Theorem",
    formula: "\\oint_C (L\\,dx + M\\,dy) = \\iint_D \\left(\\frac{\\partial M}{\\partial x} - \\frac{\\partial L}{\\partial y}\\right)dx\\,dy",
    eli10: "If you walk along the border of a field and calculate the wind pushing you sideways, that total push is exactly equal to sum of the tiny wind eddies spinning in circles all across the field's grass. It connects a boundary loop to the flat area inside it.",
    formalStatement: "Let $C$ be a positively oriented, piecewise smooth, simple closed curve in a plane, and let $D$ be the region bounded by $C$. If $L$ and $M$ are functions of $(x, y)$ defined on an open region containing $D$ and have continuous partial derivatives, then the line integral along $C$ equals the double integral of the curl over $D$.",
    description: "Green's Theorem is a 2D specialization of Stokes' Theorem. It relates a line integral around a simple closed curve $C$ to a double integral over the plane region $D$ bounded by $C$. It is commonly used to compute areas of shapes by integrating along their boundaries, and to evaluate vector field circulations.",
    whyItMatters: "It is fundamental in electromagnetism, thermodynamics, and fluid dynamics, providing the core mathematics to transform boundary fluid drag into interior pressure and velocity gradients (essential in Navier-Stokes).",
    relatedProblems: ["navier-stokes"]
  },
  {
    id: "goedels-incompleteness-theorems",
    title: "Gödel's Incompleteness Theorems",
    formula: "\\text{ZFC} \\vdash G_T \\iff \\text{ZFC} \\not\\vdash G_T",
    eli10: "No matter how perfect you try to make your rules of math, there will always be true statements that you can never prove using those rules. In fact, you can never even prove that your rules don't contradict themselves. Math is and will always remain incomplete.",
    formalStatement: "First Theorem: Any consistent formal system $F$ within which a certain amount of elementary arithmetic can be carried out is incomplete; i.e., there are statements in the language of $F$ which can neither be proved nor disproved in $F$. Second Theorem: If such a formal system $F$ is consistent, then its consistency cannot be proved within $F$ itself.",
    description: "Published by Kurt Gödel in 1931, the theorems shattered David Hilbert's dream of formalizing all mathematics into a single, complete, and consistent axiomatic system. Gödel constructed a mathematical statement (the Gödel sentence) that asserts 'I am not provable'; if it is provable, the system is inconsistent; if it is not, it is a true statement that cannot be proven.",
    whyItMatters: "It set absolute limits on mathematical logic and computability, directly inspiring Alan Turing's work on undecidable problems and leading to the discovery of independent statements like the Continuum Hypothesis.",
    relatedProblems: ["continuum-hypothesis", "p-vs-np"]
  }
];

// Export to window object for vanilla JS usage
window.theoremsData = theoremsData;
