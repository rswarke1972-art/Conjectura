const problemsData = [
  // MILLENNIUM PROBLEMS
  {
    id: "p-vs-np",
    type: "millennium",
    title: "P vs NP Problem",
    status: "unsolved",
    difficulty: "Advanced",
    difficultyStars: 4,
    category: "Computer Science & Complexity",
    formula: "P \\stackrel{?}{=} NP",
    summary: "Can every problem whose solution can be quickly verified by a computer also be solved quickly by a computer?",
    whyItMatters: "A proof that P = NP would revolutionize cryptography, optimization, medicine, and mathematics itself, as it implies that finding solutions is as easy as verifying them. A proof that P != NP would secure modern cryptographic systems.",
    eli10: "Imagine you are hosting a party. You want to know if there is a group of 10 guests who all know each other. If someone shows you a group of 10 people, you can quickly check if they all know each other (Verification). But if you have to search through hundreds of guests to find such a group, it could take you years (Search). P vs NP asks: Is searching for a solution secretly just as easy as checking one?",
    undergraduate: "The class P consists of all decision problems solvable by a deterministic Turing machine in polynomial time. The class NP consists of decision problems solvable by a non-deterministic Turing machine in polynomial time, or equivalently, problems whose positive solutions can be verified in polynomial time. The question is whether these two complexity classes are equivalent. We know that P is a subset of NP. The core of the problem lies in the existence of NP-complete problems (like 3-SAT or Hamiltonian Path), which are the hardest problems in NP; if any NP-complete problem belongs to P, then P = NP.",
    advanced: "Let $\\Sigma$ be a finite alphabet. A language $L \\subseteq \\Sigma^*$ is in $\\text{P}$ if there exists a deterministic Turing machine $M$ and a polynomial $p(n)$ such that for all $x \\in \\Sigma^*$, $M$ decides $x \\in L$ in at most $p(|x|)$ steps. A language $L$ is in $\\text{NP}$ if there exists a polynomial $q(n)$ and a polynomial-time verifier relation $R \\subseteq \\Sigma^* \\times \\Sigma^*$ such that $x \\in L \\iff \\exists y \\ (|y| \\le q(|x|) \\land (x,y) \\in R)$. The P vs NP conjecture asserts that $\\text{P} \\neq \\text{NP}$. If they are unequal, it implies the existence of NP-intermediate problems (by Ladner's Theorem) which are in $\\text{NP} \\setminus \\text{P}$ but are not $\\text{NP}$-complete.",
    famousAttempts: [
      {
        attemptName: "Relativization Obstacle (Baker-Gill-Solovay, 1975)",
        summary: "Used oracle Turing machines to test P vs NP proofs.",
        successes: "Showed that there exist oracles A and B such that $P^A = NP^A$ and $P^B \\neq NP^B$.",
        failureReason: "Proved that any proof resolving P vs NP cannot rely on standard diagonalization or simulation techniques, as these techniques relative to oracles."
      },
      {
        attemptName: "Natural Proofs Barrier (Razborov-Rudich, 1997)",
        summary: "Analyzed circuit complexity bounds to prove lower bounds on Boolean circuits.",
        successes: "Provided lower bounds for monotone circuits, proving that certain functions require exponential circuit sizes.",
        failureReason: "Showed that standard 'natural' combinatorial proofs cannot separate complexity classes without simultaneously breaking strong cryptographic pseudorandom generators."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "P is proven to be a subset of NP.",
        "Stephen Cook proved the existence of NP-Complete problems, showing that if just one is in P, all are.",
        "Circuit complexity has proven monontone circuit lower bounds, separating some classes under restrictions."
      ],
      remainingObstacles: [
        "Relativization Barrier: Diagnostic methods cannot separate classes because oracles exist for both equalities.",
        "Algebrization Barrier: Linear algebra properties cannot capture complexity bounds without new techniques.",
        "Natural Proofs: Monotone reductions cannot work without breaking cryptographic security algorithms."
      ],
      currentDirections: [
        "Geometric Complexity Theory (GCT) translating complexity constraints into algebraic group orbits.",
        "Proof Complexity: analyzing lengths of propositional logic proofs.",
        "Descriptive Complexity: formulating classes using finite model theory and relational query languages."
      ]
    },
    connections: {
      nodes: [
        { id: "p-vs-np-root", label: "P vs NP", x: 0, y: 0, desc: "Can verification efficiency match search efficiency?", type: "problem" },
        { id: "turing-machines", label: "Turing Machines", x: -140, y: -70, desc: "Formal mathematical computer model.", type: "concept", linkId: null },
        { id: "complexity-theory", label: "Complexity Theory", x: 140, y: -70, desc: "Categorizing problems by resource requirements.", type: "concept" },
        { id: "sat-problem", label: "Boolean Satisfiability (SAT)", x: -120, y: 80, desc: "The first proven NP-complete problem.", type: "concept" },
        { id: "cryptography", label: "Modern Cryptography", x: 120, y: 80, desc: "Relies on hard computational problems (e.g. RSA).", type: "concept" },
        { id: "goedel-theorems", label: "Incompleteness", x: 0, y: 150, desc: "Limits of formal axiomatic systems.", type: "theorem", linkId: "goedels-incompleteness-theorems" }
      ],
      links: [
        { source: "p-vs-np-root", target: "turing-machines" },
        { source: "p-vs-np-root", target: "complexity-theory" },
        { source: "p-vs-np-root", target: "sat-problem" },
        { source: "p-vs-np-root", target: "cryptography" },
        { source: "p-vs-np-root", target: "goedel-theorems" }
      ]
    },
    timeline: [
      { year: "1956", event: "Kurt Gödel writes a letter to John von Neumann outlining the fundamental question of computational complexity." },
      { year: "1971", event: "Stephen Cook publishes 'The Complexity of Theorem-Proving Procedures', proving the existence of NP-complete problems (Cook's Theorem)." },
      { year: "1972", event: "Richard Karp publishes his famous list of 21 NP-complete problems, showing the wide applicability of NP-completeness." },
      { year: "1975", event: "Baker, Gill, and Solovay show the Relativization Barrier." },
      { year: "2000", event: "The Clay Mathematics Institute lists P vs NP as one of the seven Millennium Prize Problems." }
    ],
    papers: [
      { title: "The Complexity of Theorem-Proving Procedures", authors: "Stephen Cook", year: "1971", link: "#" },
      { title: "Reducibility among Combinatorial Problems", authors: "Richard Karp", year: "1972", link: "#" },
      { title: "Natural Proofs", authors: "Alexander Razborov, Steven Rudich", year: "1997", link: "#" }
    ],
    visualizer: "graph-coloring"
  },
  {
    id: "riemann-hypothesis",
    type: "millennium",
    title: "Riemann Hypothesis",
    status: "unsolved",
    difficulty: "Advanced",
    difficultyStars: 5,
    category: "Number Theory",
    formula: "\\zeta(s) = 0 \\implies \\text{Re}(s) = \\frac{1}{2}",
    summary: "Do all non-trivial zeros of the Riemann Zeta function lie on the critical line of real part 1/2?",
    whyItMatters: "The Riemann Hypothesis describes the precise distribution of prime numbers. If true, it guarantees that the primes are distributed as regularly as possible, providing deep error bounds on number-theoretic functions.",
    eli10: "Prime numbers (like 2, 3, 5, 7, 11) are the building blocks of math. They seem to show up randomly. Bernhard Riemann discovered a mathematical curve (the Zeta function) that has special 'zero points' where it hits zero. He noticed that these zeros seem to align perfectly on a single line. If this is always true, it means prime numbers have a secret, beautiful harmony.",
    undergraduate: "The Riemann Zeta function is defined for $\\text{Re}(s) > 1$ by the Dirichlet series $\\zeta(s) = \\sum_{n=1}^\\infty n^{-s}$. It can be analytically continued to the entire complex plane, except for a simple pole at $s=1$. The functional equation relates $\\zeta(s)$ to $\\zeta(1-s)$. Trivial zeros occur at negative even integers ($-2, -4, -6, \\dots$). The Riemann Hypothesis asserts that all non-trivial zeros of $\\zeta(s)$ lie on the critical line $\\text{Re}(s) = 1/2$. The location of these zeros is intimately connected to the Prime Number Theorem and the error term $|\\pi(x) - \\text{Li}(x)| = O(x^{1/2}\\ln x)$.",
    advanced: "The Riemann Zeta function satisfies the functional equation $\\xi(s) = \\xi(1-s)$ where $\\xi(s) = \\frac{1}{2} s(s-1)\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$. The non-trivial zeros are the roots of $\\xi(s)$. The Riemann Hypothesis asserts that if $\\zeta(s) = 0$ and $0 \\le \\text{Re}(s) \\le 1$, then $\\text{Re}(s) = 1/2$. A key result by Levinson (1974) proved that at least 34.7% of the zeros lie on the critical line; Conrey (1989) increased this to 40%. Numerical verification has confirmed that the first $10^{13}$ zeros lie on the critical line.",
    famousAttempts: [
      {
        attemptName: "Hilbert-Pólya Conjecture",
        summary: "Proposed that the non-trivial zeros of the Zeta function correspond to eigenvalues of a self-adjoint operator on a Hilbert space.",
        successes: "Inspired Hugh Montgomery (1973) to discover the Pair Correlation Conjecture, showing that the spacing of zeros matches GUE eigenvalues.",
        failureReason: "No specific self-adjoint operator has ever been constructed or found that yields the zeta zeros."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Infinitely many zeros have been proven to lie on the critical line.",
        "Over 40% of all zeros are proven to lie strictly on the critical line (Conrey).",
        "The first 10 trillion zeros have been numerically verified to sit exactly on the line."
      ],
      remainingObstacles: [
        "No known algebraic framework can lock the zeros to a single line; analytic continuation methods are too flexible.",
        "Dirichlet series divergence: The sum diverges for $\\text{Re}(s) \\le 1$, requiring difficult contour methods."
      ],
      currentDirections: [
        "Quantum Chaos: Investigating the GUE spacing match between zeros and chaotic energy levels.",
        "Selberg Class L-functions: Generalizing the Riemann Hypothesis to wider families of L-functions.",
        "Adelic Geometry: Studying the hypothesis using non-archimedean geometry and adele rings."
      ]
    },
    connections: {
      nodes: [
        { id: "riemann-root", label: "Riemann Hypothesis", x: 0, y: 0, desc: "Do all non-trivial zeros lie on Re(s)=1/2?", type: "problem" },
        { id: "prime-number-theorem", label: "Prime Number Theorem", x: -150, y: -70, desc: "Describes the asymptotic distribution of prime numbers.", type: "concept", linkId: "goldbach-conjecture" },
        { id: "zeta-function", label: "Zeta Function", x: 150, y: -70, desc: "Complex series mapping values of s.", type: "concept", linkId: "riemann-hypothesis" },
        { id: "analytic-number-theory", label: "Analytic Number Theory", x: -120, y: 80, desc: "Math field merging analysis and integers.", type: "concept" },
        { id: "random-matrix-theory", label: "Random Matrices", x: 120, y: 80, desc: "Correlates zero spacing to quantum energy physics.", type: "concept" },
        { id: "cauchy-integral", label: "Cauchy's Theorem", x: 0, y: 150, desc: "Closed loop integration in complex variables.", type: "theorem", linkId: "cauchys-integral-theorem" }
      ],
      links: [
        { source: "riemann-root", target: "prime-number-theorem" },
        { source: "riemann-root", target: "zeta-function" },
        { source: "riemann-root", target: "analytic-number-theory" },
        { source: "riemann-root", target: "random-matrix-theory" },
        { source: "riemann-root", target: "cauchy-integral" }
      ]
    },
    timeline: [
      { year: "1859", event: "Bernhard Riemann publishes 'On the Number of Primes Less Than a Given Magnitude', defining the hypothesis." },
      { year: "1896", event: "Hadamard and de la Vallée Poussin independently prove the Prime Number Theorem by showing $\\zeta(s) \\neq 0$ on $\\text{Re}(s) = 1$." },
      { year: "1914", event: "G. H. Hardy proves that there are infinitely many zeros on the critical line." },
      { year: "1974", event: "Norman Levinson proves that at least one-third of the zeros lie on the critical line." }
    ],
    papers: [
      { title: "Über die Anzahl der Primzahlen unter einer gegebenen Grösse", authors: "Bernhard Riemann", year: "1859", link: "#" },
      { title: "The Spacing of Zeros of the Riemann Zeta-Function", authors: "Hugh Montgomery", year: "1973", link: "#" }
    ],
    visualizer: "riemann-zeta"
  },
  {
    id: "navier-stokes",
    type: "millennium",
    title: "Navier-Stokes Existence & Smoothness",
    status: "unsolved",
    difficulty: "Advanced",
    difficultyStars: 4,
    category: "Mathematical Physics",
    formula: "\\frac{\\partial \\mathbf{u}}{\\partial t} + (\\mathbf{u} \\cdot \\nabla)\\mathbf{u} = -\\frac{1}{\\rho}\\nabla p + \\nu \\nabla^2 \\mathbf{u}",
    summary: "Do smooth, physically reasonable solutions always exist for the Navier-Stokes equations in three dimensions?",
    whyItMatters: "These equations govern fluid flow (air currents, ocean waves, turbulence). Without proving existence and smoothness, we cannot guarantee that mathematical models of fluids will not break down or yield physical impossibilities like infinite velocities.",
    eli10: "If you stir a cup of coffee, the liquid moves in smooth swirls. The equations that describe this movement are very famous. But mathematicians have never been able to prove a simple question: Can these equations ever predict that the water will speed up so fast it goes to infinite speed and explodes? We need to prove that flows always remain smooth and finite.",
    undergraduate: "In 3D space, the incompressible Navier-Stokes equations are given by the acceleration equation and the incompressibility constraint $\\nabla \\cdot \\mathbf{u} = 0$, where $\\mathbf{u}$ is velocity, $p$ is pressure, $\\nu > 0$ is kinematic viscosity. Given smooth initial velocity $\\mathbf{u}_0(x)$, we seek to prove that global-in-time, smooth velocity and pressure fields exist, or that a singularity (blow-up of the gradient or velocity) occurs in finite time.",
    advanced: "Let $\\mathbf{u}_0 \\in C^\\infty(\\mathbb{R}^3)$ be a divergence-free velocity field with rapid decay at infinity. The problem asks to prove either: (1) Existence of globally smooth solutions: There exist velocity $\\mathbf{u} \\in C^\\infty(\\mathbb{R}^3 \\times [0, \\infty))$ and pressure $p \\in C^\\infty(\\mathbb{R}^3 \\times [0, \\infty))$ satisfying the Navier-Stokes equations, with bounded energy; or (2) Blow-up: There exists $\\mathbf{u}_0$ and finite time $T > 0$ such that no smooth solution exists on $\\mathbb{R}^3 \\times [0, T)$, meaning velocity or its derivatives diverge as $t \\to T$.",
    famousAttempts: [
      {
        attemptName: "Leray's Weak Solutions (1934)",
        summary: "Jean Leray introduced the concept of 'weak solutions' which satisfy the equations in an integral/distributional sense.",
        successes: "Proved that global weak solutions with bounded energy always exist in 3D.",
        failureReason: "Weak solutions are not guaranteed to be unique or smooth, and we still do not know if these weak solutions can develop singularities."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Leray proved that global weak solutions with bounded energy always exist.",
        "In 2D, Navier-Stokes is fully solved; smooth, unique solutions are proven to exist globally.",
        "Local smooth solutions are proven to exist for short times."
      ],
      remainingObstacles: [
        "Energy cascade: In 3D, energy can flow into infinitely small eddies, potentially producing infinite velocities (blow-up).",
        "Non-linear advection term: $(\\mathbf{u} \\cdot \\nabla)\\mathbf{u}$ causes turbulence that standard PDE bounds cannot control."
      ],
      currentDirections: [
        "Constructing model equations to isolate and prove blow-up scenarios.",
        "Using computer-assisted proofs to search for singular initial data structures.",
        "Applying fluid density analysis to construct bounds on velocity gradients."
      ]
    },
    connections: {
      nodes: [
        { id: "ns-root", label: "Navier-Stokes", x: 0, y: 0, desc: "Do smooth global fluid solutions exist in 3D?", type: "problem" },
        { id: "fluid-mechanics", label: "Fluid Mechanics", x: -140, y: -75, desc: "Physics of liquid and gas conservation laws.", type: "concept" },
        { id: "partial-diff-eq", label: "Partial Diff Equations", x: 140, y: -75, desc: "Equations involving rates of change of multiple variables.", type: "concept" },
        { id: "turbulence", label: "Turbulence Theory", x: -120, y: 80, desc: "Chaotic, unstable fluid motion.", type: "concept" },
        { id: "calculus", label: "Vector Calculus", x: 120, y: 80, desc: "Gradients, divergence, and curls.", type: "concept" },
        { id: "greens-theorem", label: "Green's Theorem", x: 0, y: 150, desc: "Relates line integrals to surface integrals.", type: "theorem", linkId: "greens-theorem" }
      ],
      links: [
        { source: "ns-root", target: "fluid-mechanics" },
        { source: "ns-root", target: "partial-diff-eq" },
        { source: "ns-root", target: "turbulence" },
        { source: "ns-root", target: "calculus" },
        { source: "ns-root", target: "greens-theorem" }
      ]
    },
    timeline: [
      { year: "1822", event: "Claude-Louis Navier derives the equations incorporating viscosity." },
      { year: "1845", event: "George Gabriel Stokes publishes his refinement of the equations." },
      { year: "1934", event: "Jean Leray proves the existence of global weak solutions." }
    ],
    papers: [
      { title: "Sur le mouvement d'un liquide visqueux emplissant l'espace", authors: "Jean Leray", year: "1934", link: "#" }
    ],
    visualizer: "fluid-dynamics"
  },
  {
    id: "yang-mills",
    type: "millennium",
    title: "Yang-Mills and Mass Gap",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Mathematical Physics",
    formula: "\\Delta = m > 0",
    summary: "Prove that quantum Yang-Mills theory exists mathematically, and that the lightest particle has a positive mass (mass gap).",
    whyItMatters: "Yang-Mills theory forms the foundation of the Standard Model of particle physics. Explaining the 'mass gap' mathematically explains why the nuclear force is short-range.",
    eli10: "In physics, there are particles like gluons that hold atomic nuclei together. According to the math, they should weigh nothing. But in real life, the clumps they form are heavy! This difference is called the 'mass gap'. Mathematicians want to prove the physics equations are mathematically sound and explain why these particles weigh more than zero.",
    undergraduate: "Yang-Mills theory is a gauge theory with a non-abelian gauge group $G$. The classical action is $S_{YM} = -\\frac{1}{2g^2}\\int \\text{Tr}(F \\wedge *F)$, where $F = dA + A \\wedge A$. The quantum version requires a rigorous path integral definition on $\\mathbb{R}^4$. The mass gap $\\Delta$ is the difference between the vacuum energy and the first excited energy state; we must prove $\\Delta > 0$.",
    advanced: "To solve this problem, one must construct a quantum Yang-Mills theory on $\\mathbb{R}^4$ for any compact simple gauge group $G$, satisfying the Wightman axioms. Additionally, it must be proved that there exists a constant $m > 0$ such that the spectrum of the Hamiltonian $H$ has no states between the vacuum $|0\\rangle$ (energy 0) and energy $m$.",
    famousAttempts: [
      {
        attemptName: "Lattice Gauge Theory (Kogut-Susskind, Wilson, 1974)",
        summary: "Discretized space-time onto a 4D grid (lattice) to compute path integrals numerically.",
        successes: "Demonstrated confinement and calculated mass gaps numerically via computer simulations.",
        failureReason: "Taking the continuum limit rigorously to satisfy quantum field theory axioms remains an unsolved mathematical challenge."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Mass gap is verified experimentally and through numerical lattice computations.",
        "Asymptotic freedom is proven classically, showing forces weaken at extremely short distances."
      ],
      remainingObstacles: [
        "Path Integral formulation: A mathematically rigorous definition of functional integrals over infinite-dimensional fields does not exist.",
        "Confinement mechanism: Proving quarks are strictly bound by infinite-force strings requires complex topological analysis."
      ],
      currentDirections: [
        "Formulating Yang-Mills using loop representation structures.",
        "Developing non-perturbative quantization tools for gauge connections.",
        "Investigating algebraic quantum field theory axioms."
      ]
    },
    connections: {
      nodes: [
        { id: "ym-root", label: "Yang-Mills", x: 0, y: 0, desc: "Does quantum gauge theory have a mass gap?", type: "problem" },
        { id: "gauge-theory", label: "Gauge Theory", x: -140, y: -70, desc: "Field theories invariant under local transformations.", type: "concept" },
        { id: "quantum-mechanics", label: "Quantum Fields", x: 140, y: -70, desc: "Axiomatic quantum field systems.", type: "concept" },
        { id: "lie-groups", label: "Lie Groups", x: -110, y: 80, desc: "Continuous symmetry mathematical systems.", type: "concept" },
        { id: "differential-geometry", label: "Diff Geometry", x: 110, y: 80, desc: "Manifolds and connection curvature forms.", type: "concept" },
        { id: "noethers-theorem", label: "Noether's Theorem", x: 0, y: 150, desc: "Relates continuous symmetries to conservation laws.", type: "theorem", linkId: "noethers-theorem" }
      ],
      links: [
        { source: "ym-root", target: "gauge-theory" },
        { source: "ym-root", target: "quantum-mechanics" },
        { source: "ym-root", target: "lie-groups" },
        { source: "ym-root", target: "differential-geometry" },
        { source: "ym-root", target: "noethers-theorem" }
      ]
    },
    timeline: [
      { year: "1954", event: "Chen Ning Yang and Robert Mills propose non-abelian gauge theory." },
      { year: "1973", event: "Gross, Wilczek, and Politzer discover asymptotic freedom." }
    ],
    papers: [
      { title: "Conservation of Isotopic Spin and Isotopic Gauge Invariance", authors: "C. N. Yang, R. L. Mills", year: "1954", link: "#" }
    ],
    visualizer: "topology-demo"
  },
  {
    id: "birch-swinnerton-dyer",
    type: "millennium",
    title: "Birch and Swinnerton-Dyer Conjecture",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Arithmetic Geometry",
    formula: "L(E, 1) = 0 \\iff r > 0",
    summary: "Does the rank of the group of rational points on an elliptic curve match the order of the zero of its L-series at s=1?",
    whyItMatters: "Elliptic curves are central to modern cryptography. Finding rational points on curves is extremely difficult; this conjecture provides an analytic method to determine if a curve has finitely or infinitely many rational points.",
    eli10: "Imagine you are trying to find fractions (rational numbers) that solve an equation that looks like $y^2 = x^3 + Ax + B$. These equations trace curves called elliptic curves. Finding fractions on them is like finding needles in a haystack. The conjecture says a special coding function ($L$-function) can tell us immediately if there are infinitely many points or just a few.",
    undergraduate: "Let $E$ be an elliptic curve defined over $\\mathbb{Q}$. The Mordell-Weil theorem states that the group of rational points $E(\\mathbb{Q})$ is a finitely generated abelian group, isomorphic to $\\mathbb{Z}^r \\oplus E(\\mathbb{Q})_{\\text{tors}}$, where $r$ is the algebraic rank. We associate an $L$-series $L(E, s)$ to the curve. The BSD conjecture states that the Taylor expansion of $L(E, s)$ at $s = 1$ has the form $L(E, s) = c(s - 1)^r + \\dots$ with $c \\neq 0$. Thus, the analytic rank equals the algebraic rank $r$.",
    advanced: "The Birch and Swinnerton-Dyer Conjecture states that: (1) The algebraic rank $r$ of $E(\\mathbb{Q})$ is equal to the analytic rank $\\text{ord}_{s=1} L(E, s)$. (2) The leading Taylor coefficient of $L(E, s)$ at $s=1$ is given by $\\frac{L^{(r)}(E, 1)}{r!} = \\frac{\\Omega_E R_E |\\text{Sha}(E)| \\prod_p c_p}{|E(\\mathbb{Q})_{\\text{tors}}|^2}$.",
    famousAttempts: [
      {
        attemptName: "Coates-Wiles Theorem (1977)",
        summary: "Studied elliptic curves with complex multiplication (CM).",
        successes: "Proved that if $E$ has CM and $E(\\mathbb{Q})$ is infinite (rank $r \\ge 1$), then $L(E, 1) = 0$.",
        failureReason: "Only works for curves with complex multiplication, which represent a very small, structured subset of all elliptic curves."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Fully proven for elliptic curves of analytic rank 0 and 1 (Gross-Zagier, Kolyvagin).",
        "Proven that a positive proportion of all elliptic curves satisfy the conjecture (Bhargava)."
      ],
      remainingObstacles: [
        "Finding rational points of high heights is computationally and algebraically difficult.",
        "Finiteness of Tate-Shafarevich group ($\\text{Sha}(E)$) remains unproven, which is required to balance the coefficients."
      ],
      currentDirections: [
        "Using modularity methods to investigate higher-dimensional abelian varieties.",
        "Studying Iwasawa theory of elliptic curves.",
        "Analyzing statistical distributions of elliptic ranks."
      ]
    },
    connections: {
      nodes: [
        { id: "bsd-root", label: "BSD Conjecture", x: 0, y: 0, desc: "Does algebraic rank equal analytic rank?", type: "problem" },
        { id: "elliptic-curves", label: "Elliptic Curves", x: -140, y: -70, desc: "Cubic curves of the form y^2 = x^3 + Ax + B.", type: "concept" },
        { id: "l-functions", label: "L-Functions", x: 140, y: -70, desc: "Dirichlet-style infinite series encoding arithmetic data.", type: "concept" },
        { id: "rational-points", label: "Rational Points", x: -120, y: 80, desc: "Coordinate points where x and y are fractions.", type: "concept" },
        { id: "group-theory", label: "Abelian Groups", x: 120, y: 80, desc: "Group operations over rational points.", type: "concept" },
        { id: "cauchy-theorem", label: "Cauchy's Theorem", x: 0, y: 150, desc: "Integral contour methods to establish analytic continuation.", type: "theorem", linkId: "cauchys-integral-theorem" }
      ],
      links: [
        { source: "bsd-root", target: "elliptic-curves" },
        { source: "bsd-root", target: "l-functions" },
        { source: "bsd-root", target: "rational-points" },
        { source: "bsd-root", target: "group-theory" },
        { source: "bsd-root", target: "cauchy-theorem" }
      ]
    },
    timeline: [
      { year: "1965", event: "Birch and Swinnerton-Dyer formulate the conjecture using numerical calculations." },
      { year: "1977", event: "Coates and Wiles prove partial results for CM curves." }
    ],
    papers: [
      { title: "Notes on Elliptic Curves (II)", authors: "B. J. Birch, H. P. F. Swinnerton-Dyer", year: "1965", link: "#" }
    ],
    visualizer: "riemann-zeta"
  },
  {
    id: "hodge-conjecture",
    type: "millennium",
    title: "Hodge Conjecture",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Algebraic Geometry & Topology",
    formula: "H^{p,p}(X) \\cap H^{2p}(X, \\mathbb{Q}) = [\\text{Alg. Cycles}]",
    summary: "Can complex algebraic varieties be analyzed by gluing together simpler geometric shapes called algebraic cycles?",
    whyItMatters: "It links topology (shapes and spaces) with algebraic geometry (solutions of polynomial equations).",
    eli10: "Imagine you have a complex 3D sculpture. You want to understand its shapes. Topology lets you look at the loops and holes in the sculpture. The Hodge conjecture says that if you look closely, all the complex loops and holes can actually be built by slicing and joining simpler shapes made from simple algebra equations (like circles or parabolas).",
    undergraduate: "Let $X$ be a non-singular projective algebraic variety over $\\mathbb{C}$. The cohomology group $H^k(X, \\mathbb{C})$ decomposes into a direct sum of Hodge components $\\bigoplus_{p+q=k} H^{p,q}(X)$, where $H^{p,q}(X)$ contains classes represented by harmonic $(p,q)$-forms. The Hodge conjecture states that for any $p$, the rational cohomology classes in $H^{2p}(X, \\mathbb{Q}) \\cap H^{p,p}(X)$ are linear combinations of cohomology classes of algebraic subvarieties of $X$.",
    advanced: "Let $H^{p,p}_\\mathbb{Q}(X) = H^{2p}(X, \\mathbb{Q}) \\cap H^{p,p}(X)$. Every algebraic subvariety $Y$ of codimension $p$ defines a class $[Y] \\in H^{2p}(X, \\mathbb{Q})$ which lies in $H^{p,p}(X)$. The Hodge Conjecture states that the vector space $H^{p,p}_\\mathbb{Q}(X)$ is spanned by the classes of algebraic cycles.",
    famousAttempts: [
      {
        attemptName: "Lefschetz Theorem on (1,1)-classes (1924)",
        summary: "Proved the conjecture for the case $p=1$.",
        successes: "Showed that every rational $(1,1)$-class is represented by a divisor.",
        failureReason: "Higher codimension cycles ($p > 1$) do not behave as simply as divisors."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven for codimension 1 cycles (Lefschetz (1,1)-theorem).",
        "Consistent and proven for specific families of varieties, such as abelian varieties under constraints."
      ],
      remainingObstacles: [
        "Transcendental vs Algebraic cycles: Cohomology spaces are defined using complex integration, while cycles are defined using algebraic equations. Bridges between the two are extremely sparse.",
        "Failure of integral cycle version: The integral version is false (Atiyah-Hirzebruch counterexample), forcing reliance on rational weights."
      ],
      currentDirections: [
        "Using motivic cohomology to define cycle groups algebraically.",
        "Studying variations of Hodge structures.",
        "Applying tropical geometry models to approximate algebraic cycles."
      ]
    },
    connections: {
      nodes: [
        { id: "hodge-root", label: "Hodge Conjecture", x: 0, y: 0, desc: "Are rational Hodge classes algebraic cycles?", type: "problem" },
        { id: "algebraic-variety", label: "Projective Varieties", x: -140, y: -70, desc: "Shapes defined by systems of polynomial equations.", type: "concept" },
        { id: "cohomology", label: "Cohomology Groups", x: 140, y: -70, desc: "Algebraic structures measuring shapes and holes.", type: "concept" },
        { id: "harmonic-forms", label: "Harmonic Forms", x: -120, y: 80, desc: "Solutions to Laplacians on manifolds.", type: "concept" },
        { id: "topology", label: "Manifold Topology", x: 120, y: 80, desc: "Shapes preserved under stretching.", type: "concept" },
        { id: "differential-geometry", label: "Diff Forms", x: 0, y: 150, desc: "Mathematical machinery of smooth manifold calculus.", type: "concept" }
      ],
      links: [
        { source: "hodge-root", target: "algebraic-variety" },
        { source: "hodge-root", target: "cohomology" },
        { source: "hodge-root", target: "harmonic-forms" },
        { source: "hodge-root", target: "topology" },
        { source: "hodge-root", target: "differential-geometry" }
      ]
    },
    timeline: [
      { year: "1950", event: "W. V. D. Hodge proposes the conjecture at the International Congress of Mathematicians." }
    ],
    papers: [
      { title: "The Topological Methods in Algebraic Geometry", authors: "Friedrich Hirzebruch", year: "1956", link: "#" }
    ],
    visualizer: "topology-demo"
  },
  {
    id: "poincare-conjecture",
    type: "millennium",
    title: "Poincaré Conjecture (Solved)",
    status: "solved",
    difficulty: "Advanced",
    difficultyStars: 4,
    category: "Topology",
    formula: "\\pi_1(M^3) = 0 \\implies M^3 \\cong S^3",
    summary: "Is every simply connected, closed 3-dimensional manifold homeomorphic to the 3-dimensional sphere?",
    whyItMatters: "This is the only Millennium Problem solved so far (by Grigori Perelman). It establishes the fundamental classification of 3D shapes.",
    eli10: "If you wrap a rubber band around an apple, you can slide it off without cutting it. But if you wrap it around a donut, you can't slide it off because of the hole in the middle. Shapes where the rubber band can always slide off are called 'simply connected'. The conjecture states that the only 3D shape where this is true is a 3-dimensional sphere.",
    undergraduate: "A manifold $M$ is simply connected if its fundamental group $\\pi_1(M)$ is trivial. The Poincaré Conjecture states that a compact 3-manifold $M^3$ is homeomorphic to the 3-sphere $S^3$ if and only if it is simply connected. The equivalent conjecture for dimensions $n \\ge 5$ was proved by Stephen Smale in 1961, and for $n=4$ by Michael Freedman in 1982.",
    advanced: "Grigori Perelman proved the Poincaré Conjecture and Thurston's Geometrization Conjecture using Richard Hamilton's Ricci Flow: $\\frac{\\partial g_{ij}}{\\partial t} = -2R_{ij}$ where $g_{ij}$ is the metric tensor and $R_{ij}$ is the Ricci curvature tensor. Perelman introduced a new entropy functional to control singularities and performed 'Ricci flow with surgery' to dissect the manifold.",
    famousAttempts: [
      {
        attemptName: "Ricci Flow with Surgery (Hamilton & Perelman, 2002-2003)",
        summary: "Used differential geometry and heat-like equation (Ricci flow) to smooth out manifold geometries.",
        successes: "Perelman overcame the obstacle of finite-time singularities by cutting out the singular necks and replacing them with smooth caps, completing the proof.",
        failureReason: "Succeeded! Perelman was offered the Fields Medal and the $1 million Clay Prize, both of which he declined."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven for all dimensions: $N \\ge 5$ (Smale, 1961), $N=4$ (Freedman, 1982), and $N=3$ (Perelman, 2003).",
        "Hamilton constructed the Ricci flow framework, establishing the geometric evolution equations."
      ],
      remainingObstacles: [
        "Fully resolved! The remaining challenge is translating Perelman's complex analytic methods into simpler, combinatorial proofs.",
        "Smooth 4D Poincaré Conjecture remains open: we do not know if there are 'exotic' smooth 4-spheres."
      ],
      currentDirections: [
        "Studying exotic smooth structures in dimension 4.",
        "Applying Ricci flow to solve related topology classification problems.",
        "Simplifying the surgery bounds using newer geometric flows."
      ]
    },
    connections: {
      nodes: [
        { id: "poincare-root", label: "Poincaré Conjecture", x: 0, y: 0, desc: "Is every closed simply connected 3-manifold a 3-sphere?", type: "problem" },
        { id: "topology", label: "Manifolds", x: -140, y: -70, desc: "Shapes that locally look like flat Euclidean space.", type: "concept" },
        { id: "fundamental-group", label: "Fundamental Group", x: 140, y: -70, desc: "Groups of loops measuring simple connectivity.", type: "concept" },
        { id: "ricci-flow", label: "Ricci Flow", x: -110, y: 80, desc: "Heat equation that smooths out manifold metrics.", type: "concept" },
        { id: "differential-geometry", label: "Curvature Tensors", x: 110, y: 80, desc: "Mathematical representation of space bending.", type: "concept" },
        { id: "noether-symmetry", label: "Noether's Theorem", x: 0, y: 150, desc: "Related symmetry coordinates in geometric actions.", type: "theorem", linkId: "noethers-theorem" }
      ],
      links: [
        { source: "poincare-root", target: "topology" },
        { source: "poincare-root", target: "fundamental-group" },
        { source: "poincare-root", target: "ricci-flow" },
        { source: "poincare-root", target: "differential-geometry" },
        { source: "poincare-root", target: "noether-symmetry" }
      ]
    },
    timeline: [
      { year: "1904", event: "Henri Poincaré poses the conjecture." },
      { year: "1961", event: "Stephen Smale proves the conjecture for dimensions 5 and higher." },
      { year: "1982", event: "Michael Freedman proves the conjecture for dimension 4." },
      { year: "2002", event: "Grigori Perelman uploads the first of three preprints to arXiv." }
    ],
    papers: [
      { title: "The Entropy Formula for the Ricci Flow and Its Geometric Applications", authors: "Grigori Perelman", year: "2002", link: "https://arxiv.org/abs/math/0211159" }
    ],
    visualizer: "topology-demo"
  },

  // ENCYCLOPEDIA OF UNSOLVED MATHEMATICS
  {
    id: "collatz-conjecture",
    type: "encyclopedia",
    title: "Collatz Conjecture",
    status: "unsolved",
    difficulty: "Beginner",
    difficultyStars: 2,
    category: "Number Theory / Dynamical Systems",
    formula: "f(n) = \\begin{cases} n/2 & \\text{if } n \\text{ is even} \\\\ 3n+1 & \\text{if } n \\text{ is odd} \\end{cases}",
    summary: "Does starting with any positive integer always lead to the 4-2-1 loop under the Collatz rules?",
    whyItMatters: "Despite its simple rules, it represents the difficulty of predicting behavior in simple dynamical systems.",
    eli10: "Pick any positive number. If it is even, divide it by 2. If it is odd, multiply it by 3 and add 1. Keep repeating this. The conjecture says that no matter what number you start with, you will eventually fall into a loop of: 4, then 2, then 1, and repeat. Try it with 5: 5 -> 16 -> 8 -> 4 -> 2 -> 1!",
    undergraduate: "Let $T: \\mathbb{N} \\to \\mathbb{N}$ be defined as $T(n) = n/2$ if $n \\equiv 0 \\pmod 2$, and $T(n) = (3n+1)/2$ if $n \\equiv 1 \\pmod 2$. The conjecture is that for all $n \\in \\mathbb{N}$, there exists $k$ such that the iterate $T^k(n) = 1$. The conjecture has been checked up to $2^{68}$. In 2019, Terence Tao proved that the Collatz map is close to 1 for almost all starting numbers.",
    advanced: "Let $T$ be the Collatz function. The conjecture states that the orbit $\\mathcal{O}_T(n) = \\{n, T(n), T^2(n), \\dots\\}$ contains $1$ for all $n \\ge 1$. The difficulty lies in the fact that the transition mappings have pseudorandom qualities.",
    famousAttempts: [
      {
        attemptName: "Tao's Logarithmic Distribution (2019)",
        summary: "Applied a partial differential equation (PDE) model and renewal theory to show orbits do not escape to infinity.",
        successes: "Proved that almost all orbits reach values that are arbitrarily small compared to the starting number.",
        failureReason: "Cannot rule out the existence of a single, extremely large starting number that goes to infinity or hits an isolated loop."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Verified numerically for all starting numbers up to $2^{68}$.",
        "Terence Tao proved that almost all orbits reach values that are arbitrarily small compared to the start number."
      ],
      remainingObstacles: [
        "Chaos in simple functions: The parity sequence of iterates behaves like coin tosses, offering no periodic structure to prove.",
        "Undecidability: Generalized versions of the Collatz problem are proven to be algorithmically undecidable (undecidable halting)."
      ],
      currentDirections: [
        "Studying functional equations over 2-adic integers.",
        "Analyzing statistical trajectories using random walk models.",
        "Constructing heuristic models to limit potential large cyclic loops."
      ]
    },
    connections: {
      nodes: [
        { id: "collatz-root", label: "Collatz Conjecture", x: 0, y: 0, desc: "Do all integer orbits hit the 4-2-1 loop?", type: "problem" },
        { id: "dynamical-systems", label: "Dynamical Systems", x: -140, y: -70, desc: "Study of points in motion over time.", type: "concept" },
        { id: "number-theory", label: "Number Theory", x: 140, y: -70, desc: "Arithmetic properties of integers.", type: "concept" },
        { id: "p-adic-numbers", label: "p-Adic Integers", x: -110, y: 80, desc: "Alternative arithmetic completion systems.", type: "concept" },
        { id: "turing-halting", label: "Halting Problem", x: 110, y: 80, desc: "Limits of computers predicting program completion.", type: "concept", linkId: "p-vs-np" },
        { id: "goedel-logic", label: "Logic Limits", x: 0, y: 150, desc: "Gödel's proof of unprovable truths.", type: "theorem", linkId: "goedels-incompleteness-theorems" }
      ],
      links: [
        { source: "collatz-root", target: "dynamical-systems" },
        { source: "collatz-root", target: "number-theory" },
        { source: "collatz-root", target: "p-adic-numbers" },
        { source: "collatz-root", target: "turing-halting" },
        { source: "collatz-root", target: "goedel-logic" }
      ]
    },
    timeline: [
      { year: "1937", event: "Lothar Collatz introduces the problem." },
      { year: "2019", event: "Terence Tao publishes his paper showing almost all orbits reach small values." }
    ],
    papers: [
      { title: "Almost all orbits of the Collatz map attain almost bounded values", authors: "Terence Tao", year: "2019", link: "https://arxiv.org/abs/1909.03562" }
    ],
    visualizer: "collatz-simulator"
  },
  {
    id: "goldbach-conjecture",
    type: "encyclopedia",
    title: "Goldbach Conjecture",
    status: "unsolved",
    difficulty: "Intermediate",
    difficultyStars: 3,
    category: "Number Theory",
    formula: "2n = p_1 + p_2",
    summary: "Can every even integer greater than 2 be expressed as the sum of two prime numbers?",
    whyItMatters: "It is one of the oldest unsolved problems in mathematics, relating additive structure to the multiplicative nature of primes.",
    eli10: "Every even number (like 4, 6, 8, 10) can be made by adding together two prime numbers. For example: 4 = 2 + 2, 6 = 3 + 3, 8 = 5 + 3, and 10 = 5 + 5. Mathematicians believe this works for EVERY even number, but no one has been able to prove it for all of them.",
    undergraduate: "Let $E$ be the set of even integers greater than 2. The Goldbach Conjecture asserts that for every $n \\in E$, there exist primes $p_1, p_2$ such that $n = p_1 + p_2$. In 2013, Harald Helfgott proved the Weak Goldbach Conjecture, which states that every odd number greater than 5 is the sum of three primes.",
    advanced: "The conjecture states that the Goldbach representation function $r_G(n) = \\sum_{p_1 + p_2 = n} 1$ is positive for all even $n \\ge 4$. Using the Circle Method, Hardy and Littlewood showed that under the Generalized Riemann Hypothesis, $r_G(n) \\sim \\frac{n}{\\ln^2 n} \\prod_{p|n} (1 + \\frac{1}{p-1}) \\prod_{p \\nmid n} (1 - \\frac{1}{(p-1)^2})$.",
    famousAttempts: [
      {
        attemptName: "Chen's Theorem (1966)",
        summary: "Used sieve methods to approximate Goldbach's conjecture.",
        successes: "Proved that every sufficiently large even number can be written as $p + q$, where $p$ is prime and $q$ has at most two prime factors.",
        failureReason: "The parity obstacle in sieve theory prevents separating single primes from semiprimes."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Ternary/Weak Goldbach Conjecture is fully solved: every odd number $>5$ is the sum of three primes (Helfgott, 2013).",
        "Chen proved every large even number is the sum of a prime and a semiprime (product of at most two primes)."
      ],
      remainingObstacles: [
        "The Parity Obstacle: Sieve methods cannot easily distinguish between numbers with an odd number of prime factors and an even number of prime factors.",
        "Additivity vs Multiplicativity: Primes are defined by multiplication, but Goldbach is an addition problem; merging the two is analytically difficult."
      ],
      currentDirections: [
        "Refining the circle method bounds to avoid relying on the Riemann Hypothesis.",
        "Using bilinear sum estimations to improve sieve weights.",
        "Improving numerical bounds for search verification limits."
      ]
    },
    connections: {
      nodes: [
        { id: "goldbach-root", label: "Goldbach Conjecture", x: 0, y: 0, desc: "Is every even integer > 2 the sum of two primes?", type: "problem" },
        { id: "primes", label: "Prime Numbers", x: -140, y: -70, desc: "Integers divisible only by 1 and themselves.", type: "concept" },
        { id: "circle-method", label: "Circle Method", x: 140, y: -70, desc: "Analytic number theory method using Fourier series integrals.", type: "concept" },
        { id: "additive-combinatorics", label: "Additive Combinatorics", x: -110, y: 80, desc: "Arithmetic addition properties of sets.", type: "concept" },
        { id: "sieve-theory", label: "Sieve Theory", x: 110, y: 80, desc: "Filtering numbers to isolate primes.", type: "concept" },
        { id: "riemann-hypo", label: "Riemann Hypothesis", x: 0, y: 150, desc: "Used to bound error terms in Goldbach density integrations.", type: "problem", linkId: "riemann-hypothesis" }
      ],
      links: [
        { source: "goldbach-root", target: "primes" },
        { source: "goldbach-root", target: "circle-method" },
        { source: "goldbach-root", target: "additive-combinatorics" },
        { source: "goldbach-root", target: "sieve-theory" },
        { source: "goldbach-root", target: "riemann-hypo" }
      ]
    },
    timeline: [
      { year: "1742", event: "Christian Goldbach writes a letter to Leonhard Euler." },
      { year: "2013", event: "Harald Helfgott publishes the complete proof of the Weak Goldbach Conjecture." }
    ],
    papers: [
      { title: "The Ternary Goldbach Conjecture is True", authors: "Harald Helfgott", year: "2013", link: "https://arxiv.org/abs/1312.7748" }
    ],
    visualizer: "prime-visualizer"
  },
  {
    id: "twin-prime",
    type: "encyclopedia",
    title: "Twin Prime Conjecture",
    status: "unsolved",
    difficulty: "Intermediate",
    difficultyStars: 3,
    category: "Number Theory",
    formula: "p_{n+1} - p_n = 2 \\quad \\text{infinitely often}",
    summary: "Are there infinitely many pairs of prime numbers that differ by exactly 2?",
    whyItMatters: "Like Goldbach, this explores the distribution and spacing of prime numbers, testing the boundaries of sieve theory.",
    eli10: "Primes are numbers that can only be divided by 1 and themselves. Sometimes, two primes are right next to each other, separated by just one even number. These are called twin primes (like 3 and 5, 5 and 7, 11 and 13). As numbers get larger, primes become rarer. The conjecture asks: Do we keep finding twin primes forever?",
    undergraduate: "A twin prime pair is a pair of primes $(p, p+2)$. The conjecture states that there are infinitely many such pairs. In 2013, Yitang Zhang made a massive breakthrough by proving that there are infinitely many prime pairs with a gap bounded by $70,000,000$. The Polymath Project reduced this gap to 246.",
    advanced: "The Twin Prime Conjecture states that $\\liminf_{n \\to \\infty} (p_{n+1} - p_n) = 2$. Zhang's breakthrough proved that $\\liminf_{n \\to \\infty} (p_{n+1} - p_n) \\le 7 \\times 10^7$ by modifying the GPY sieve to allow prime distributions over arithmetic progressions.",
    famousAttempts: [
      {
        attemptName: "Zhang's Bounded Prime Gaps (2013)",
        summary: "Used an extension of the GPY sieve and proved primes distribute well along arithmetic progressions.",
        successes: "Proved that the gap between consecutive primes is less than 70 million infinitely often.",
        failureReason: "The sieve methods are indirect. As the gap target is reduced to 2, the demands exceed current sieve limits."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven that there exist infinitely many prime pairs with a gap of at most 246 (Polymath 8).",
        "Under the assumption of the Elliot-Halberstam Conjecture, the prime gap bound is reduced to 6."
      ],
      remainingObstacles: [
        "The Parity Obstacle: Sieve methods are fundamentally limited in isolating single prime coordinates compared to products of two primes.",
        "No direct prime-generating formulas exist to construct twin primes explicitly."
      ],
      currentDirections: [
        "Refining sieve weights using multidimensional GPY filters.",
        "Analyzing prime distributions on arithmetic progressions over small intervals.",
        "Investigating algebraic generalizations (twin primes over polynomial rings)."
      ]
    },
    connections: {
      nodes: [
        { id: "twin-prime-root", label: "Twin Prime Conjecture", x: 0, y: 0, desc: "Are there infinitely many prime pairs (p, p+2)?", type: "problem" },
        { id: "prime-gaps", label: "Prime Gaps", x: -140, y: -70, desc: "Differences between consecutive prime numbers.", type: "concept" },
        { id: "sieve-theory", label: "Sieve Theory", x: 140, y: -70, desc: "Quantitative approximation of prime density.", type: "concept" },
        { id: "polymath", label: "Polymath Project", x: -110, y: 80, desc: "Collaborative internet mathematics research project.", type: "concept" },
        { id: "analytic-number-theory", label: "Analytic Theory", x: 110, y: 80, desc: "Primes density analysis using complex calculus.", type: "concept" },
        { id: "riemann-hypothesis", label: "Riemann Hypothesis", x: 0, y: 150, desc: "If proven, it yields tighter bounds on prime gap errors.", type: "problem", linkId: "riemann-hypothesis" }
      ],
      links: [
        { source: "twin-prime-root", target: "prime-gaps" },
        { source: "twin-prime-root", target: "sieve-theory" },
        { source: "twin-prime-root", target: "polymath" },
        { source: "twin-prime-root", target: "analytic-number-theory" },
        { source: "twin-prime-root", target: "riemann-hypothesis" }
      ]
    },
    timeline: [
      { year: "1849", event: "Alphonse de Polignac formulates the general conjecture." },
      { year: "2013", event: "Yitang Zhang proves the gap is bounded by 70 million." }
    ],
    papers: [
      { title: "Bounded gaps between primes", authors: "Yitang Zhang", year: "2013", link: "#" }
    ],
    visualizer: "ulam-spiral"
  },
  {
    id: "legendre-conjecture",
    type: "encyclopedia",
    title: "Legendre's Conjecture",
    status: "unsolved",
    difficulty: "Intermediate",
    difficultyStars: 3,
    category: "Number Theory",
    formula: "\\exists p \\in [n^2, (n+1)^2]",
    summary: "Is there always at least one prime number between consecutive perfect squares?",
    whyItMatters: "It is one of Landau's four problems. It is much stronger than the Prime Number Theorem.",
    eli10: "If you square numbers, you get squares: 1, 4, 9, 16, 25, 36... Legendre guessed that if you look at the space between any two squares next to each other (like 9 and 16), you will ALWAYS find at least one prime number. (Between 9 and 16, we have 11 and 13). Nobody has proven this always holds.",
    undergraduate: "Legendre's Conjecture states that for every $n \\ge 1$, there exists a prime $p$ such that $n^2 < p < (n+1)^2$. The gap between $n^2$ and $(n+1)^2$ is approximately $2n$. Since the largest prime gaps near $x$ are known to be much smaller on average than $2\\sqrt{x}$, the conjecture is highly plausible.",
    advanced: "Let $p_n$ denote the $n$-th prime. The conjecture requires showing that $g_n < 2\\sqrt{p_n}$ where $g_n = p_{n+1} - p_n$ is the prime gap. Under Riemann Hypothesis, the best known bound is $g_n = O(\\sqrt{p_n} \\ln p_n)$.",
    famousAttempts: [
      {
        attemptName: "Ingham's Prime Gap Bounds (1937)",
        summary: "Proved prime gaps between $x$ and $x + x^{5/8}$ contain a prime.",
        successes: "Established that prime gaps grow slower than $x^{5/8}$.",
        failureReason: "Legendre's conjecture requires a power of $x^{1/2}$ which is beyond current analytical tools."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven that there is always a prime between $n^3$ and $(n+1)^3$ for sufficiently large $n$.",
        "Checked numerically for squares up to $4 \\times 10^{18}$."
      ],
      remainingObstacles: [
        "Gap density is too small: The interval size $2n$ is too narrow to prove using classical prime counting asymptotic bounds.",
        "Exponential sum limits: Estimating the number of primes in short intervals requires bounds on exponent sums that are currently out of reach."
      ],
      currentDirections: [
        "Using sieve methods on short intervals.",
        "Refining sub-convexity bounds of Dirichlet L-functions.",
        "Studying prime-generating polynomials."
      ]
    },
    connections: {
      nodes: [
        { id: "legendre-root", label: "Legendre's Conjecture", x: 0, y: 0, desc: "Is there a prime between n^2 and (n+1)^2?", type: "problem" },
        { id: "perfect-squares", label: "Perfect Squares", x: -140, y: -70, desc: "Integers formed by squaring a number.", type: "concept" },
        { id: "prime-gaps", label: "Prime Gaps", x: 140, y: -70, desc: "Spacings between consecutive primes.", type: "concept" },
        { id: "short-intervals", label: "Short Intervals", x: -110, y: 80, desc: "Intervals of size less than x^0.5.", type: "concept" },
        { id: "analytic-theory", label: "Analytic Theory", x: 110, y: 80, desc: "Dirichlet series bounding density of primes.", type: "concept" },
        { id: "riemann-zeta", label: "Riemann Zeta", x: 0, y: 150, desc: "Zeros of Zeta function limit the errors of prime gaps.", type: "problem", linkId: "riemann-hypothesis" }
      ],
      links: [
        { source: "legendre-root", target: "perfect-squares" },
        { source: "legendre-root", target: "prime-gaps" },
        { source: "legendre-root", target: "short-intervals" },
        { source: "legendre-root", target: "analytic-theory" },
        { source: "legendre-root", target: "riemann-zeta" }
      ]
    },
    timeline: [
      { year: "1808", event: "Adrien-Marie Legendre proposes the conjecture." }
    ],
    papers: [],
    visualizer: "ulam-spiral"
  },
  {
    id: "jacobian-conjecture",
    type: "encyclopedia",
    title: "Jacobian Conjecture",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Algebraic Geometry",
    formula: "J(F) \\in \\mathbb{C}^* \\implies \\exists F^{-1}",
    summary: "If a polynomial map has a constant non-zero Jacobian determinant, must it have a polynomial inverse?",
    whyItMatters: "It sits at the boundary of algebra and calculus, testing the global invertibility of multidimensional polynomial systems.",
    eli10: "If you have algebra equations that transform coordinates (like mapping 2D points to other 2D points), you can check how much they stretch space using a grid factor (Jacobian). If this factor is a constant non-zero number, the transformation doesn't collapse any points. The conjecture asks: Can we always reverse this transformation using other simple algebra equations?",
    undergraduate: "Let $F: \\mathbb{C}^n \\to \\mathbb{C}^n$ be a polynomial map. Let $J(F) = \\det [\\partial F_i / \\partial x_j]$ be the Jacobian determinant. The Jacobian conjecture states that if $J(F)$ is a non-zero constant, then $F$ is bijective and its inverse $F^{-1}$ is also a polynomial map.",
    advanced: "The Jacobian Conjecture asserts that for any polynomial map $F = (F_1, \\dots, F_n)$ from $\\mathbb{C}^n$ to $\\mathbb{C}^n$, if the Jacobian matrix is invertible in the ring of polynomial matrices, then $F$ is an automorphism of the polynomial ring.",
    famousAttempts: [
      {
        attemptName: "Bass-Connell-Wright Cubic Reduction (1982)",
        summary: "Showed that the conjecture can be reduced to the case where the polynomials are of degree at most 3.",
        successes: "Simplified the algebraic structure required to verify the conjecture in higher dimensions.",
        failureReason: "Evaluating even cubic maps in high dimensions ($n \\ge 3$) leads to extremely complex combinatorics."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven for all polynomial maps of two variables ($n=2$) up to degree 108.",
        "Proven that a constant non-zero Jacobian implies the map is injective (global injectivity)."
      ],
      remainingObstacles: [
        "High-dimensional algebra: The reduction to cubic mappings works for any dimension, but as the dimension increases, the algebraic degrees of freedom grow exponentially.",
        "Topology of polynomial maps: Polynomial rings behave differently than smooth functions; classical analysis invertibility tools do not translate."
      ],
      currentDirections: [
        "Investigating the conjecture using the Dixmier conjecture in Weyl algebras.",
        "Studying differential operators and polynomial automorphism groups.",
        "Using tropical algebra mappings to simplify polynomial constraints."
      ]
    },
    connections: {
      nodes: [
        { id: "jacobian-root", label: "Jacobian Conjecture", x: 0, y: 0, desc: "Does constant non-zero Jacobian imply polynomial invertibility?", type: "problem" },
        { id: "polynomial-maps", label: "Polynomial Maps", x: -140, y: -70, desc: "Mappings defined by coordinate polynomials.", type: "concept" },
        { id: "jacobian-matrix", label: "Jacobian Matrix", x: 140, y: -70, desc: "Matrix of partial derivatives measuring local stretching.", type: "concept" },
        { id: "algebraic-geometry", label: "Algebraic Geometry", x: -110, y: 80, desc: "Solutions of systems of polynomial equations.", type: "concept" },
        { id: "weyl-algebra", label: "Weyl Algebra", x: 110, y: 80, desc: "Rings of differential operators.", type: "concept" },
        { id: "greens-theorem", label: "Green's Theorem", x: 0, y: 150, desc: "Used in 2D coordinate transformation derivatives.", type: "theorem", linkId: "greens-theorem" }
      ],
      links: [
        { source: "jacobian-root", target: "polynomial-maps" },
        { source: "jacobian-root", target: "jacobian-matrix" },
        { source: "jacobian-root", target: "algebraic-geometry" },
        { source: "jacobian-root", target: "weyl-algebra" },
        { source: "jacobian-root", target: "greens-theorem" }
      ]
    },
    timeline: [
      { year: "1939", event: "Ott-Heinrich Keller poses the problem in dimension 2." }
    ],
    papers: [],
    visualizer: "collatz-simulator"
  },
  {
    id: "continuum-hypothesis",
    type: "encyclopedia",
    title: "Continuum Hypothesis",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Set Theory & Logic",
    formula: "2^{\\aleph_0} = \\aleph_1",
    summary: "Is there an infinity larger than the integers but smaller than the real numbers?",
    whyItMatters: "Georg Cantor showed that infinities come in different sizes. The Continuum Hypothesis is famously undecidable within ZFC set theory.",
    eli10: "If you count numbers 1, 2, 3... there are infinitely many. If you count points on a line, there are also infinitely many, but it's a BIGGER infinity. The Continuum Hypothesis asks: Is there another size of infinity in between the two? The answer is: in standard math, you can choose to believe yes or no, and the math still works!",
    undergraduate: "Let $\\aleph_0$ be the cardinality of the integers, and let $\\mathfrak{c} = 2^{\\aleph_0}$ be the cardinality of the real numbers. The Continuum Hypothesis (CH) states that there is no cardinal number $\\kappa$ such that $\\aleph_0 < \\kappa < 2^{\\aleph_0}$. Kurt Gödel proved in 1940 that CH cannot be disproved in ZFC. Paul Cohen proved in 1963 that CH cannot be proved in ZFC.",
    advanced: "CH asserts that the cardinal equation $\\mathfrak{c} = \\aleph_1$ holds. Because $\\text{ZFC} \\not\\vdash \\text{CH}$ and $\\text{ZFC} \\not\\vdash \\neg\\text{CH}$ (independence), modern set theorists look for large cardinal axioms to determine if there is a natural extension resolving CH.",
    famousAttempts: [
      {
        attemptName: "Paul Cohen's Forcing (1963)",
        summary: "Invented the mathematical method of 'forcing' to add sets to universes.",
        successes: "Proved that the negation of CH is consistent with ZFC.",
        failureReason: "Established complete independence (undecidability) rather than a proof of CH within standard set theory."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Gödel proved CH is consistent with ZFC (it cannot be disproved).",
        "Cohen proved the negation of CH is consistent with ZFC (it cannot be proved).",
        "This establishes CH as completely independent of the standard ZFC axioms."
      ],
      remainingObstacles: [
        "Axiomatic limits: ZFC axioms are too weak to determine the exact size of the power set of integers.",
        "No consensus on new axioms: While extensions like Woodin's 'star' axioms suggest CH is false, other logic models suggest it is true."
      ],
      currentDirections: [
        "Investigating the Omega-conjecture and Woodin's large cardinal programs.",
        "Developing Inner Model Theory.",
        "Analyzing boolean-valued models of set theory."
      ]
    },
    connections: {
      nodes: [
        { id: "ch-root", label: "Continuum Hypothesis", x: 0, y: 0, desc: "Is there a cardinal infinity size between integers and reals?", type: "problem" },
        { id: "set-theory", label: "Set Theory (ZFC)", x: -140, y: -70, desc: "Standard axiomatic foundation of mathematics.", type: "concept" },
        { id: "cardinals", label: "Transfinite Cardinals", x: 140, y: -70, desc: "Mathematical measures of infinite set sizes.", type: "concept" },
        { id: "forcing", label: "Forcing Method", x: -110, y: 80, desc: " Cohen's method to append elements to set universes.", type: "concept" },
        { id: "logic", label: "Mathematical Logic", x: 110, y: 80, desc: "Formal reasoning, models, and undecidability.", type: "concept" },
        { id: "goedel-theorems", label: "Incompleteness", x: 0, y: 150, desc: "Gödel's proof of limits of mathematical proof systems.", type: "theorem", linkId: "goedels-incompleteness-theorems" }
      ],
      links: [
        { source: "ch-root", target: "set-theory" },
        { source: "ch-root", target: "cardinals" },
        { source: "ch-root", target: "forcing" },
        { source: "ch-root", target: "logic" },
        { source: "ch-root", target: "goedel-theorems" }
      ]
    },
    timeline: [
      { year: "1878", event: "Georg Cantor formulates the Continuum Hypothesis." },
      { year: "1963", event: "Paul Cohen completes the undecidability proof." }
    ],
    papers: [
      { title: "The Independence of the Continuum Hypothesis", authors: "Paul J. Cohen", year: "1963", link: "#" }
    ],
    visualizer: "probability-lab"
  },
  {
    id: "hadwiger-conjecture",
    type: "encyclopedia",
    title: "Hadwiger Conjecture",
    status: "unsolved",
    difficulty: "Advanced",
    difficultyStars: 4,
    category: "Graph Theory",
    formula: "\\chi(G) \\ge k \\implies G \\succ K_k",
    summary: "If a graph requires k colors to paint, must it contain a k-node clique minor?",
    whyItMatters: "It is a massive generalization of the Four Color Theorem, linking graph coloring with topological structural properties.",
    eli10: "If you have a network of dots connected by lines, and you want to color each dot so that no two connected dots have the same color, you need a certain number of colors. The conjecture says that if you need $k$ colors, you can always compress the network to find a smaller group of $k$ dots that are all connected to each other.",
    undergraduate: "Let $\\chi(G)$ be the chromatic number of a graph $G$. A graph $H$ is a minor of $G$ if $H$ can be obtained from $G$ by deleting edges/vertices and contracting edges. Hadwiger's Conjecture states that if $\\chi(G) \\ge k$, then $G$ has a minor isomorphic to the complete graph $K_k$.",
    advanced: "The conjecture is widely regarded as one of the deepest open problems in graph theory. The cases $k \\le 4$ are relatively easy; $k=5$ is equivalent to the Four Color Theorem; $k=6$ was proven by Robertson, Seymour, and Thomas in 1993.",
    famousAttempts: [
      {
        attemptName: "Robertson-Seymour-Thomas Proof for k=6 (1993)",
        summary: "Reduced the case $k=6$ to the Four Color Theorem using structural decompositions.",
        successes: "Proved that any minimal counterexample must contain a vertex whose removal makes the graph planar.",
        failureReason: "Method relies on planarity, which does not generalize to cases $k \\ge 7$."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven for cases $k \\le 6$.",
        "Proven that every graph with no $K_k$ minor has chromatic number bounded by $O(k \\ln^{0.5} k)$."
      ],
      remainingObstacles: [
        "Planarity limits: The Four Color Theorem resolves $k=5$ and $k=6$ due to planarity maps. Dimensions $k \\ge 7$ cannot rely on planar drawing algorithms.",
        "Structural complexity: The Graph Minor Theorem provides tools, but the classification of minors for large $k$ is combinatorially unmanageable."
      ],
      currentDirections: [
        "Using probabilistic graph theory to find bounds for random graphs.",
        "Investigating the conjecture on claw-free graphs.",
        "Refining the minor extraction structural parameters."
      ]
    },
    connections: {
      nodes: [
        { id: "hadwiger-root", label: "Hadwiger Conjecture", x: 0, y: 0, desc: "Does chromatic number constrain clique minors?", type: "problem" },
        { id: "graph-coloring", label: "Graph Coloring", x: -140, y: -70, desc: "Assigning colors to vertices such that adjacent vertices differ.", type: "concept" },
        { id: "graph-minors", label: "Graph Minors", x: 140, y: -70, desc: "Subgraphs contracted from larger graph networks.", type: "concept" },
        { id: "four-color", label: "Four Color Theorem", x: -110, y: 80, desc: "Planar graphs require at most 4 colors.", type: "concept", linkId: "hadwiger-conjecture" },
        { id: "cliques", label: "Complete Graphs (K_k)", x: 110, y: 80, desc: "Graphs where every node connects to all others.", type: "concept" },
        { id: "hadwiger-logic", label: "Hadwiger Logic", x: 0, y: 150, desc: "Formalizing minor structures.", type: "concept" }
      ],
      links: [
        { source: "hadwiger-root", target: "graph-coloring" },
        { source: "hadwiger-root", target: "graph-minors" },
        { source: "hadwiger-root", target: "four-color" },
        { source: "hadwiger-root", target: "cliques" },
        { source: "hadwiger-root", target: "hadwiger-logic" }
      ]
    },
    timeline: [
      { year: "1943", event: "Hugo Hadwiger formulates the conjecture." },
      { year: "1976", event: "Appel and Haken prove the Four Color Theorem ($k=5$)." },
      { year: "1993", event: "Robertson, Seymour, and Thomas prove Hadwiger for $k=6$." }
    ],
    papers: [
      { title: "Hadwiger's Conjecture for $K_6$-free graphs", authors: "N. Robertson, P. D. Seymour, R. Thomas", year: "1993", link: "#" }
    ],
    visualizer: "graph-coloring"
  },
  {
    id: "perfect-cuboid",
    type: "encyclopedia",
    title: "Perfect Cuboid Problem",
    status: "unsolved",
    difficulty: "Intermediate",
    difficultyStars: 3,
    category: "Diophantine Equations",
    formula: "a^2+b^2=d_1^2, \\ b^2+c^2=d_2^2, \\ a^2+c^2=d_3^2, \\ a^2+b^2+c^2=g^2",
    summary: "Does there exist a rectangular box whose edges, face diagonals, and space diagonal are all integers?",
    whyItMatters: "A seemingly simple extension of the Pythagorean Theorem, yet finding a single box where all 7 lengths are integers remains an open search challenge.",
    eli10: "Think of a simple cardboard box. Can you design it so that the width, height, depth, all the diagonals on the flat sides, AND the long diagonal that cuts through the center of the box are all whole numbers? We have found boxes where some are whole numbers, but never one where ALL of them are!",
    undergraduate: "A perfect cuboid requires finding a solution in positive integers $(a, b, c, d_1, d_2, d_3, g)$ to a system of 4 Diophantine equations: $a^2+b^2=d_1^2$, $a^2+c^2=d_2^2$, $b^2+c^2=d_3^2$, and $a^2+b^2+c^2=g^2$. Many 'Euler cuboids' exist.",
    advanced: "The search space has been swept numerically up to edge length $10^{16}$ without finding a solution. The algebraic variety defined by the equations has been studied, showing that perfect cuboids correspond to rational points on a specific high-genus algebraic variety.",
    famousAttempts: [
      {
        attemptName: "Euler's Cuboid Analysis (1770s)",
        summary: "Leonhard Euler analyzed cuboids where the face diagonals are integers.",
        successes: "Found infinite families of 'Euler cuboids' where the face diagonals are integers.",
        failureReason: "The body diagonal in his families always turns out to be the square root of a non-square integer."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Euler found infinite families of 'Euler cuboids' satisfying 3 of the 4 equations.",
        "Computer grids verified that no perfect cuboid exists with smallest edge length less than $10^{16}$."
      ],
      remainingObstacles: [
        "Variety genus: The equations define an algebraic surface of high genus. High-genus surfaces have very few or zero rational points, but proving it has EXACTLY zero points is beyond current arithmetic geometry.",
        "No algebraic obstruction has been found to rule out solutions."
      ],
      currentDirections: [
        "Searching for rational points using arithmetic geometry of curves.",
        "Searching larger grid spaces using cloud computing.",
        "Formulating modular form mappings to check algebraic obstructions."
      ]
    },
    connections: {
      nodes: [
        { id: "cuboid-root", label: "Perfect Cuboid", x: 0, y: 0, desc: "Does a cuboid exist with all edges and diagonals as integers?", type: "problem" },
        { id: "diophantine-equations", label: "Diophantine Eq", x: -140, y: -70, desc: "Equations solved strictly in integers.", type: "concept" },
        { id: "pythagoras", label: "Pythagorean Triples", x: 140, y: -70, desc: "Integer solutions to a^2 + b^2 = c^2.", type: "concept" },
        { id: "algebraic-curves", label: "High Genus Curves", x: -110, y: 80, desc: "Geometric shapes whose genus limits rational points.", type: "concept" },
        { id: "euler-cuboid", label: "Euler Cuboid", x: 110, y: 80, desc: "Cuboid satisfying face diagonals but not body diagonal.", type: "concept", linkId: "perfect-cuboid" },
        { id: "calc-ftc", label: "Calculus Limits", x: 0, y: 150, desc: "Applying integral parameters to bounding coordinate equations.", type: "theorem", linkId: "fundamental-theorem-calculus" }
      ],
      links: [
        { source: "cuboid-root", target: "diophantine-equations" },
        { source: "cuboid-root", target: "pythagoras" },
        { source: "cuboid-root", target: "algebraic-curves" },
        { source: "cuboid-root", target: "euler-cuboid" },
        { source: "cuboid-root", target: "calc-ftc" }
      ]
    },
    timeline: [
      { year: "1719", event: "Paul Halcke finds the first Euler cuboid (44, 117, 240)." }
    ],
    papers: [],
    visualizer: "collatz-simulator"
  },
  {
    id: "kakeya-conjecture",
    type: "encyclopedia",
    title: "Kakeya Conjecture",
    status: "unsolved",
    difficulty: "Advanced",
    difficultyStars: 4,
    category: "Geometric Measure Theory",
    formula: "\\dim_H(K) = n",
    summary: "What is the smallest volume of a region in n-dimensional space that allows a needle of unit length to be turned 360 degrees?",
    whyItMatters: "It links harmonic analysis, wave equations, and number theory, and holds the key to bounds in Fourier restriction theory.",
    eli10: "If you have a sewing needle that is 1 inch long, what is the smallest shape you can draw on a table such that you can rotate the needle all the way around inside it? You might think a circle. But actually, you can draw star-like shapes that have an arbitrarily tiny area! The conjecture asks: In higher dimensions, how compact can these turning spaces really be?",
    undergraduate: "A Kakeya set $K \\subset \\mathbb{R}^n$ is a set containing a unit line segment in every direction. Besicovitch proved that such a set can have Lebesgue measure (volume) equal to zero! The Kakeya Conjecture states that any Besicovitch set in $\\mathbb{R}^n$ must have Hausdorff dimension equal to $n$.",
    advanced: "The Kakeya conjecture is closely related to the restriction conjecture in Fourier analysis. For $n=2$, Davies proved the Hausdorff dimension is 2. In 1999, Thomas Wolff proved that the dimension in $\\mathbb{R}^3$ is at least 2.5.",
    famousAttempts: [
      {
        attemptName: "Dvir's Finite Field Proof (2008)",
        summary: "Formulated the Kakeya conjecture over finite fields.",
        successes: "Using a beautiful, short polynomial method, Zeev Dvir proved the finite field Kakeya conjecture in just one page.",
        failureReason: "The algebraic polynomial method relies on the finite characteristic of fields and does not translate to continuous Euclidean space."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Fully solved in dimension 2: Kakeya sets have Hausdorff dimension exactly 2 (Davies).",
        "Finite field version is fully solved in all dimensions using Dvir's polynomial method."
      ],
      remainingObstacles: [
        "Continuous overlaps: Overlapping lines in continuous Euclidean space $\\mathbb{R}^n$ behave with infinite degrees of freedom, which algebraic polynomials cannot easily bound.",
        "Besicovitch fractal behaviors: Zero-measure sets have highly complex, fractal boundary conditions."
      ],
      currentDirections: [
        "Using additive combinatorics to study multilinear restriction estimates.",
        "Refining the continuous polynomial method using algebraic geometry.",
        "Studying heat flow estimates over wave configurations."
      ]
    },
    connections: {
      nodes: [
        { id: "kakeya-root", label: "Kakeya Conjecture", x: 0, y: 0, desc: "Must any Besicovitch set have Hausdorff dimension n?", type: "problem" },
        { id: "measure-theory", label: "Measure Theory", x: -140, y: -70, desc: "Systematic mathematical sizing of volumes and sets.", type: "concept" },
        { id: "harmonic-analysis", label: "Harmonic Analysis", x: 140, y: -70, desc: "Fourier series and signal processing bounds.", type: "concept" },
        { id: "fractals", label: "Hausdorff Dimension", x: -110, y: 80, desc: "Dimension rating for highly complex fractal sets.", type: "concept", linkId: null },
        { id: "fourier-restriction", label: "Restriction Theory", x: 110, y: 80, desc: "Restricting Fourier transforms to curved surfaces.", type: "concept" },
        { id: "calc-green", label: "Green's Theorem", x: 0, y: 150, desc: "Integrals of boundaries in boundary transformations.", type: "theorem", linkId: "greens-theorem" }
      ],
      links: [
        { source: "kakeya-root", target: "measure-theory" },
        { source: "kakeya-root", target: "harmonic-analysis" },
        { source: "kakeya-root", target: "fractals" },
        { source: "kakeya-root", target: "fourier-restriction" },
        { source: "kakeya-root", target: "calc-green" }
      ]
    },
    timeline: [
      { year: "1917", event: "Soichi Kakeya poses the minimum area problem." },
      { year: "2008", event: "Zeev Dvir proves the finite field Kakeya conjecture." }
    ],
    papers: [
      { title: "On the size of Kakeya sets in finite fields", authors: "Zeev Dvir", year: "2008", link: "https://arxiv.org/abs/0803.2285" }
    ],
    visualizer: "fluid-dynamics"
  },
  {
    id: "twin-prime",
    type: "encyclopedia",
    title: "Twin Prime Conjecture",
    status: "unsolved",
    difficulty: "Beginner",
    difficultyStars: 2,
    category: "Number Theory",
    formula: "p_{n+1} - p_n = 2 \\text{ infinitely often}",
    summary: "Are there infinitely many pairs of prime numbers that differ by exactly 2 (like 3 and 5, 11 and 13)?",
    whyItMatters: "It is one of the oldest open questions in number theory, deeply connected to the distribution of primes and sieve methods.",
    eli10: "Prime numbers are numbers that can only be divided by 1 and themselves. Sometimes, two primes are close neighbors, with just one even number between them, like 3 and 5, 5 and 7, or 11 and 13. These are called 'twin primes'. As we look at larger and larger numbers, primes get rarer. The conjecture asks: Do twin primes keep appearing forever, or is there a last pair?",
    undergraduate: "The Twin Prime Conjecture states that there are infinitely many primes $p$ such that $p+2$ is also prime. In 2013, Yitang Zhang made a historic breakthrough by proving that there exists a constant $N < 70,000,000$ such that there are infinitely many pairs of primes that differ by at most $N$. The Polymath project subsequently reduced this bound to 246.",
    advanced: "Let $\\pi_2(x)$ count the number of twin primes less than or equal to $x$. The Hardy-Littlewood conjecture asserts that $\\pi_2(x) \\sim 2 C_2 \\int_2^x \\frac{dt}{\\ln^2 t}$, where $C_2 = \\prod_{p > 2} \\left(1 - \\frac{1}{(p-1)^2}\\right) \\approx 0.66016$ is the twin prime constant. Zhang's breakthrough established the existence of a finite gap $d \\le 7 \\times 10^7$ such that $\\liminf_{n \\to \\infty} (p_{n+1} - p_n) \\le d$.",
    famousAttempts: [
      {
        attemptName: "Zhang's Bounded Gaps (2013)",
        summary: "Established the first finite bound on the gap between infinitely many consecutive primes.",
        successes: "Proved that there are infinitely many pairs of primes with a gap of at most 70 million.",
        failureReason: "While a massive breakthrough, the sieve methods used are not sufficient on their own to bring the bound down to 2."
      },
      {
        attemptName: "Polymath8 Project (2014)",
        summary: "Collaborative project to optimize Zhang's techniques and reduce the gap size.",
        successes: "Successfully reduced the proven bound of prime gaps to 246, or to 6 assuming the Generalized Elliott-Halberstam Conjecture.",
        failureReason: "Sieve methods hit a parity limit that prevents reaching a gap of 2 without new ideas."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Infinitely many primes have a gap of at most 246.",
        "Brun's Theorem: The sum of the reciprocals of the twin primes converges to a finite number (Brun's constant), showing they are much sparser than the set of all primes."
      ],
      remainingObstacles: [
        "Parity Obstacle in Sieve Theory: Sieve methods cannot easily distinguish between numbers with an odd number of prime factors and an even number of prime factors.",
        "Lack of additive-multiplicative link: Primes are defined multiplicatively, but twin primes are defined additively ($p+2$); combining these structures remains extremely difficult."
      ],
      currentDirections: [
        "Applying Selberg sieve extensions to higher dimensions.",
        "Refining Elliott-Halberstam conjecture bounds in prime distribution.",
        "Studying prime gaps using bilinear form estimation in arithmetic progressions."
      ]
    },
    connections: {
      nodes: [
        { id: "twin-prime-root", label: "Twin Primes", x: 0, y: 0, desc: "Are there infinitely many prime pairs with gap 2?", type: "problem" },
        { id: "prime-numbers", label: "Prime Numbers", x: -140, y: -70, desc: "Integers divisible only by 1 and themselves.", type: "concept" },
        { id: "sieve-methods", label: "Sieve Methods", x: 140, y: -70, desc: "Mathematical filter systems to isolate primes.", type: "concept" },
        { id: "prime-gaps", label: "Prime Gaps", x: -110, y: 80, desc: "The distance between consecutive prime numbers.", type: "concept" },
        { id: "polymath", label: "Polymath Project", x: 110, y: 80, desc: "Collaborative math effort reducing prime gap bounds.", type: "concept" },
        { id: "prime-theorem", label: "Prime Theorem", x: 0, y: 150, desc: "Fundamental theorem of prime distributions.", type: "theorem", linkId: "riemann-hypothesis" }
      ],
      links: [
        { source: "twin-prime-root", target: "prime-numbers" },
        { source: "twin-prime-root", target: "sieve-methods" },
        { source: "twin-prime-root", target: "prime-gaps" },
        { source: "twin-prime-root", target: "polymath" },
        { source: "twin-prime-root", target: "prime-theorem" }
      ]
    },
    timeline: [
      { year: "300 BCE", event: "Euclid proves there are infinitely many primes." },
      { year: "1849", event: "Alphonse de Polignac conjectures that for every even number k, there are infinitely many prime gaps of size k." },
      { year: "1919", event: "Viggo Brun proves Brun's Theorem on the convergence of the sum of twin prime reciprocals." },
      { year: "2013", event: "Yitang Zhang proves that there are infinitely many prime pairs with a gap less than 70 million." }
    ],
    papers: [
      { title: "Bounded gaps between primes", authors: "Yitang Zhang", year: "2014", link: "https://annals.math.princeton.edu/2014/179-3/p07" }
    ],
    visualizer: "prime-visualizer"
  },
  {
    id: "jacobian-conjecture",
    type: "encyclopedia",
    title: "Jacobian Conjecture",
    status: "unsolved",
    difficulty: "Research",
    difficultyStars: 5,
    category: "Algebraic Geometry",
    formula: "J(f) \\in \\mathbb{C}^* \\implies f \\text{ has a polynomial inverse}",
    summary: "If a polynomial mapping has a constant non-zero Jacobian determinant, must the mapping have a polynomial inverse?",
    whyItMatters: "It is a central problem in affine algebraic geometry, connecting differential operators, algebra, and topology.",
    eli10: "Imagine you have a machine that transforms grid points on a sheet of paper to new positions using simple math formulas (polynomials). If the grid is stretched or shrunk but never flattened anywhere (meaning the Jacobian determinant is never zero), does it mean the machine is perfectly reversible, and there exists another simple math machine that can undo the transformation and bring the grid back to its exact starting shape?",
    undergraduate: "Let $F: \\mathbb{C}^n \\to \\mathbb{C}^n$ be a polynomial map. Let $J(F) = \\det\\left(\\frac{\\partial F_i}{\\partial x_j}\\right)$ be the Jacobian determinant of $F$. The Jacobian Conjecture states that if $J(F)$ is a non-zero constant in $\\mathbb{C}$, then $F$ has a polynomial inverse. It is proven for $n=2$ for degrees up to 100, but is open for all $n \\ge 2$.",
    advanced: "The Jacobian Conjecture asserts that any polynomial map $F: \\mathbb{C}^n \\to \\mathbb{C}^n$ with $J(F) \\in \\mathbb{C}^*$ is an automorphism of the polynomial ring $\\mathbb{C}[x_1, \\dots, x_n]$. Keller formulated this in 1939. By the reduction theorem of Bass, Connell, and Wright, it suffices to prove the conjecture for maps of degree 3 (cubic homogeneous maps).",
    famousAttempts: [
      {
        attemptName: "Wang's Quadratic Proof (1980)",
        summary: "Analyzed polynomial maps of degree 2 (quadratic maps).",
        successes: "Proved that the conjecture is true for all quadratic polynomial maps in any dimension.",
        failureReason: "The proof techniques do not scale to cubic maps (degree 3), which are sufficient to prove the general case."
      },
      {
        attemptName: "Bass-Connell-Wright Reduction (1982)",
        summary: "Established algebraic degree reduction techniques.",
        successes: "Proved that the general conjecture is equivalent to the case where the polynomial map is cubic homogeneous.",
        failureReason: "Even under degree reduction, analyzing the algebraic structures in arbitrary dimensions remains open."
      }
    ],
    whyUnsolved: {
      knownResults: [
        "Proven for all quadratic maps (degree 2) in any dimension.",
        "Proven for degree 3 maps in dimension 2.",
        "Proven that any such map is injective (injectivity theorem of Biały-Birula and Rosenlicht)."
      ],
      remainingObstacles: [
        "Degree Growth: Inverting polynomial maps can lead to an explosion in polynomial degree, which algebraic invariants struggle to bound.",
        "Higher Dimensions: Dimensional complexity makes classification of polynomial automorphisms extremely difficult for $n \\ge 3$."
      ],
      currentDirections: [
        "Searching for rational points using differential operators and Weyl algebras.",
        "Applying Poisson algebra structures to investigate coordinate transformations.",
        "Analyzing the formal expansion of the inverse using tree expansions."
      ]
    },
    connections: {
      nodes: [
        { id: "jacobian-root", label: "Jacobian Conjecture", x: 0, y: 0, desc: "Does J(F) in C* imply polynomial invertibility?", type: "problem" },
        { id: "polynomial-maps", label: "Polynomial Maps", x: -140, y: -70, desc: "Coordinate mappings defined by polynomials.", type: "concept" },
        { id: "jacobian-matrix", label: "Jacobian Determinant", x: 140, y: -70, desc: "Determinant of partial derivatives mapping.", type: "concept" },
        { id: "algebraic-variety", label: "Affine Varieties", x: -110, y: 80, desc: "Geometric shapes of polynomial solutions.", type: "concept" },
        { id: "weyl-algebra", label: "Weyl Algebra", x: 110, y: 80, desc: "Algebra of differential operators on polynomial rings.", type: "concept" },
        { id: "calc-ftc", label: "Calculus Links", x: 0, y: 150, desc: "Fundamental differential equations links.", type: "theorem", linkId: "fundamental-theorem-calculus" }
      ],
      links: [
        { source: "jacobian-root", target: "polynomial-maps" },
        { source: "jacobian-root", target: "jacobian-matrix" },
        { source: "jacobian-root", target: "algebraic-variety" },
        { source: "jacobian-root", target: "weyl-algebra" },
        { source: "jacobian-root", target: "calc-ftc" }
      ]
    },
    timeline: [
      { year: "1939", event: "Ott-Heinrich Keller poses the Jacobian Conjecture." },
      { year: "1980", event: "Stuart Wang proves the conjecture for quadratic polynomial maps." },
      { year: "1982", event: "Bass, Connell, and Wright publish their degree reduction paper." }
    ],
    papers: [
      { title: "The Jacobian Conjecture: Reduction of Degree and Formal Expansion of the Inverse", authors: "H. Bass, E. H. Connell, D. Wright", year: "1982", link: "https://www.ams.org/journals/bull/1982-07-02/S0273-0979-1982-15025-2/" }
    ],
    visualizer: "fractal-explorer"
  }
];

// Export to window object for vanilla JS usage
window.problemsData = problemsData;
