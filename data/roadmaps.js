const roadmapsData = {
  "prime-path": {
    title: "The Prime Path",
    description: "Follow the journey from basic counting to the Riemann Hypothesis, the ultimate mystery of prime numbers.",
    steps: [
      {
        id: "arithmetic",
        title: "Arithmetic",
        desc: "The study of numbers, operations, divisibility, and the properties of integers.",
        difficulty: "Beginner",
        xp: 10
      },
      {
        id: "algebra",
        title: "Algebra",
        desc: "Using variables and algebraic equations to express generalized mathematical relationships.",
        difficulty: "Beginner",
        xp: 15,
        prereqs: ["arithmetic"]
      },
      {
        id: "complex-numbers",
        title: "Complex Numbers",
        desc: "Expanding the number line into the complex plane using imaginary numbers ($i^2 = -1$).",
        difficulty: "Intermediate",
        xp: 25,
        prereqs: ["algebra"]
      },
      {
        id: "complex-analysis",
        title: "Complex Analysis",
        desc: "Applying calculus to functions of complex variables, studying holomorphy, residues, and mappings.",
        difficulty: "Advanced",
        xp: 40,
        prereqs: ["complex-numbers"]
      },
      {
        id: "analytic-number-theory",
        title: "Analytic Number Theory",
        desc: "Using calculus and complex analysis to solve questions about integers and prime distribution.",
        difficulty: "Advanced",
        xp: 50,
        prereqs: ["complex-analysis"]
      },
      {
        id: "riemann-zeta-func",
        title: "Riemann Zeta Function",
        desc: "Analyzing the complex analytic behavior, poles, and functional equation of the Zeta function.",
        difficulty: "Advanced",
        xp: 60,
        prereqs: ["analytic-number-theory"]
      },
      {
        id: "riemann-hypothesis",
        title: "Riemann Hypothesis",
        desc: "The ultimate unsolved conjecture: proving all non-trivial zeros lie on the 1/2 critical line.",
        difficulty: "Research",
        xp: 100,
        prereqs: ["riemann-zeta-func"],
        problemId: "riemann-hypothesis"
      }
    ]
  },
  "computability-path": {
    title: "The Computability Path",
    description: "Journey from logic to computational complexity, culminating in the P vs NP question.",
    steps: [
      {
        id: "propositional-logic",
        title: "Mathematical Logic",
        desc: "Truth tables, formal logic statements, proofs, and the foundation of math reasoning.",
        difficulty: "Beginner",
        xp: 10
      },
      {
        id: "algorithms",
        title: "Algorithms & Data",
        desc: "Designing step-by-step procedures for solving tasks and structuring data inside systems.",
        difficulty: "Beginner",
        xp: 20,
        prereqs: ["propositional-logic"]
      },
      {
        id: "automata-theory",
        title: "Automata & Turing Machines",
        desc: "Studying formal abstract computers, states, grammars, and Turing-complete engines.",
        difficulty: "Intermediate",
        xp: 30,
        prereqs: ["algorithms"]
      },
      {
        id: "computability",
        title: "Decidability & Halting",
        desc: "Investigating what problems can and cannot be solved by a computer (e.g. Halting Problem).",
        difficulty: "Advanced",
        xp: 45,
        prereqs: ["automata-theory"]
      },
      {
        id: "complexity-classes",
        title: "Complexity Classes (P & NP)",
        desc: "Defining resource limits: polynomial-time (P) vs non-deterministic polynomial-time (NP).",
        difficulty: "Advanced",
        xp: 60,
        prereqs: ["computability"]
      },
      {
        id: "p-vs-np",
        title: "P vs NP Problem",
        desc: "Determining whether verifying a solution is computationally equivalent to finding one.",
        difficulty: "Research",
        xp: 100,
        prereqs: ["complexity-classes"],
        problemId: "p-vs-np"
      }
    ]
  },
  "geometry-topology-path": {
    title: "The Geometry & Shape Path",
    description: "Explore the topology of spaces and complex cycles, leading to the Poincaré and Hodge Conjectures.",
    steps: [
      {
        id: "euclidean-geom",
        title: "Euclidean Geometry",
        desc: "Classic geometry of flat shapes, lines, angles, and theorems of polygons.",
        difficulty: "Beginner",
        xp: 10
      },
      {
        id: "topology-intro",
        title: "General Topology",
        desc: "The study of shapes under stretching and bending without tearing. Open sets and homeomorphism.",
        difficulty: "Intermediate",
        xp: 25,
        prereqs: ["euclidean-geom"]
      },
      {
        id: "differential-geom",
        title: "Differential Geometry",
        desc: "Studying manifolds, metrics, and curvatures using derivatives and coordinate charts.",
        difficulty: "Advanced",
        xp: 45,
        prereqs: ["topology-intro"]
      },
      {
        id: "algebraic-geometry",
        title: "Algebraic Geometry",
        desc: "Analyzing geometric shapes defined by the solutions to sets of algebraic polynomial equations.",
        difficulty: "Advanced",
        xp: 60,
        prereqs: ["differential-geom"]
      },
      {
        id: "poincare-conjecture",
        title: "Poincaré Conjecture",
        desc: "The classification of simply connected closed 3-manifolds. (Solved by Perelman).",
        difficulty: "Advanced",
        xp: 80,
        prereqs: ["differential-geom"],
        problemId: "poincare-conjecture"
      },
      {
        id: "hodge-conjecture",
        title: "Hodge Conjecture",
        desc: "Relating algebraic cycles to harmonic forms on projective algebraic varieties.",
        difficulty: "Research",
        xp: 100,
        prereqs: ["algebraic-geometry"],
        problemId: "hodge-conjecture"
      }
    ]
  },
  "fluid-path": {
    title: "The Fluid Flow Path",
    description: "Learn vector calculus and partial differential equations to unlock Navier-Stokes fluid smoothness.",
    steps: [
      {
        id: "calculus-intro",
        title: "Calculus",
        desc: "Rates of change, derivatives, integrals, and the Fundamental Theorem of Calculus.",
        difficulty: "Beginner",
        xp: 10
      },
      {
        id: "vector-calculus",
        title: "Vector Calculus",
        desc: "Extending calculus to fields: gradients, divergence, curl, line integrals, and Green's Theorem.",
        difficulty: "Intermediate",
        xp: 25,
        prereqs: ["calculus-intro"]
      },
      {
        id: "differential-eq",
        title: "Ordinary Differential Equations",
        desc: "Solving equations containing functions and their derivatives, modeling physical change.",
        difficulty: "Intermediate",
        xp: 30,
        prereqs: ["vector-calculus"]
      },
      {
        id: "pdes",
        title: "Partial Differential Equations",
        desc: "Equations involving derivatives of multivariable functions, describing waves, heat, and diffusion.",
        difficulty: "Advanced",
        xp: 50,
        prereqs: ["differential-eq"]
      },
      {
        id: "fluid-mechanics",
        title: "Theoretical Fluid Mechanics",
        desc: "Applying physics laws to continuous liquid/gas mediums, modeling conservation of momentum.",
        difficulty: "Advanced",
        xp: 65,
        prereqs: ["pdes"]
      },
      {
        id: "navier-stokes",
        title: "Navier-Stokes Smoothness",
        desc: "Proving smooth existence of 3D incompressible flow fields or finding finite-time blow-ups.",
        difficulty: "Research",
        xp: 100,
        prereqs: ["fluid-mechanics"],
        problemId: "navier-stokes"
      }
    ]
  }
};

// Export to window object for vanilla JS usage
window.roadmapsData = roadmapsData;
