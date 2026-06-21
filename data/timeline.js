const timelineData = [
  {
    id: "euclid-elements",
    yearVal: -300,
    yearStr: "300 BCE",
    title: "Euclid compiles The Elements",
    mathematician: "Euclid",
    category: "Antiquity",
    desc: "Euclid compiles 'The Elements', introducing the axiomatic method and establishing geometry as a rigorous, deductive system. This text contains the proof that there are infinitely many primes, which laid the foundation for modern number theory.",
    relatedProblemId: "twin-prime"
  },
  {
    id: "descartes-geometry",
    yearVal: 1637,
    yearStr: "1637",
    title: "Descartes introduces Analytic Geometry",
    mathematician: "René Descartes",
    category: "Early Modern",
    desc: "Descartes publishes 'La Géométrie', merging algebra and geometry by introducing coordinate systems (Cartesian coordinates). This allowed curves and shapes to be defined and analyzed using algebraic equations.",
    relatedProblemId: "jacobian-conjecture"
  },
  {
    id: "newton-principia",
    yearVal: 1687,
    yearStr: "1687",
    title: "Newton publishes the Principia",
    mathematician: "Isaac Newton",
    category: "Early Modern",
    desc: "Isaac Newton publishes the 'Philosophiae Naturalis Principia Mathematica', establishing the laws of motion and universal gravitation. In doing so, he invents calculus (fluxions) to solve physical and astronomical systems, changing mathematics forever.",
    relatedTheoremId: "fundamental-theorem-calculus"
  },
  {
    id: "euler-konigsberg",
    yearVal: 1736,
    yearStr: "1736",
    title: "Euler solves Seven Bridges of Königsberg",
    mathematician: "Leonhard Euler",
    category: "Enlightenment",
    desc: "Leonhard Euler publishes his solution to the Bridges of Königsberg problem, proving that no path exists crossing each of the town's seven bridges exactly once. In doing so, he invents graph theory and topology.",
    relatedProblemId: "hadwiger-conjecture"
  },
  {
    id: "euler-perfect-cuboid",
    yearVal: 1770,
    yearStr: "1770",
    title: "Euler analyzes integer cuboids",
    mathematician: "Leonhard Euler",
    category: "Enlightenment",
    desc: "Euler investigates rectangular cuboids whose edges and face diagonals are integers. He discovers infinite parameterized families of these boxes (now called Euler cuboids), but fails to find a perfect cuboid with a whole-number body diagonal.",
    relatedProblemId: "perfect-cuboid"
  },
  {
    id: "riemann-hypothesis-proposed",
    yearVal: 1859,
    yearStr: "1859",
    title: "Riemann proposes the Riemann Hypothesis",
    mathematician: "Bernhard Riemann",
    category: "Golden Age",
    desc: "In his seminal 1859 paper, Bernhard Riemann extends the Zeta function to the complex plane. He notices that all non-trivial zeros lie on a line of real part 1/2, linking their placement directly to the distribution of prime numbers.",
    relatedProblemId: "riemann-hypothesis"
  },
  {
    id: "hilbert-problems",
    yearVal: 1900,
    yearStr: "1900",
    title: "Hilbert announces his 23 Problems",
    mathematician: "David Hilbert",
    category: "Industrial Era",
    desc: "At the Paris International Congress of Mathematicians, David Hilbert presents a curated list of 23 unsolved problems. These problems, including the Riemann Hypothesis and the Continuum Hypothesis, drive mathematics research for the next century.",
    relatedProblemId: "continuum-hypothesis"
  },
  {
    id: "goedel-incompleteness",
    yearVal: 1931,
    yearStr: "1931",
    title: "Gödel proves Incompleteness",
    mathematician: "Kurt Gödel",
    category: "Modern Era",
    desc: "Kurt Gödel publishes his Incompleteness Theorems, proving that any consistent axiomatic mathematical system is incomplete. This shakes the foundations of mathematics, showing that some truths are fundamentally unprovable.",
    relatedTheoremId: "goedels-incompleteness-theorems"
  },
  {
    id: "turing-halting",
    yearVal: 1936,
    yearStr: "1936",
    title: "Turing defines computable numbers",
    mathematician: "Alan Turing",
    category: "Modern Era",
    desc: "Alan Turing introduces the theoretical concept of the 'Turing Machine' and proves that the Halting Problem is undecidable. This marks the mathematical birth of computer science and defines the absolute limits of computer algorithms.",
    relatedProblemId: "p-vs-np"
  },
  {
    id: "perelman-poincare",
    yearVal: 2003,
    yearStr: "2003",
    title: "Perelman solves the Poincaré Conjecture",
    mathematician: "Grigori Perelman",
    category: "Contemporary",
    desc: "Russian mathematician Grigori Perelman posts preprints on arXiv proving the Poincaré Conjecture and Thurston's Geometrization Conjecture. Using Ricci Flow with surgery, he successfully classifies 3D space, resolving the first Millennium Problem.",
    relatedProblemId: "poincare-conjecture"
  }
];

// Export to window object for vanilla JS usage
window.timelineData = timelineData;
