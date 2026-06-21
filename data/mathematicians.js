const mathematiciansData = [
  {
    id: "bernhard-riemann",
    name: "Bernhard Riemann",
    years: "1826 – 1866",
    image: "riemann",
    nationality: "German",
    researchAreas: ["Number Theory", "Differential Geometry", "Complex Analysis"],
    bio: "Bernhard Riemann was a revolutionary German mathematician who made pathbreaking contributions to analysis, number theory, and differential geometry, laying the mathematical foundation for Albert Einstein's theory of general relativity.",
    contributions: "Developed the Riemann Zeta function and the Riemann Hypothesis. Formulated Riemannian Geometry, introducing the concept of manifolds, metric tensors, and curvature, which generalized Euclidean geometry to higher dimensions.",
    papers: [
      { title: "Über die Anzahl der Primzahlen unter einer gegebenen Grösse", year: "1859" },
      { title: "Ueber die Hypothesen, welche der Geometrie zu Grunde liegen", year: "1854" }
    ],
    relatedProblems: ["riemann-hypothesis"],
    timeline: [
      { year: "1851", event: "Earns his PhD under Carl Friedrich Gauss at the University of Göttingen." },
      { year: "1854", event: "Delivers his famous Habilitation lecture, defining Riemannian Geometry." },
      { year: "1859", event: "Proposes the Riemann Hypothesis in his only paper on number theory." }
    ]
  },
  {
    id: "david-hilbert",
    name: "David Hilbert",
    years: "1862 – 1943",
    image: "hilbert",
    nationality: "German",
    researchAreas: ["Mathematical Physics", "Mathematical Logic", "Functional Analysis"],
    bio: "David Hilbert was one of the most influential and universal mathematicians of the 19th and early 20th centuries. He discovered and developed a broad range of fundamental ideas in many areas of mathematics.",
    contributions: "Created Hilbert Space theory, which forms the mathematical basis of quantum mechanics. Proposed the list of 23 'Hilbert Problems' in 1900, which set the research agenda for the entire 20th century. Advocated for a rigorous formalization of all mathematics (Hilbert's Program).",
    papers: [
      { title: "Mathematical Problems (Lectures)", year: "1900" },
      { title: "Grundlagen der Geometrie", year: "1899" }
    ],
    relatedProblems: ["continuum-hypothesis", "riemann-hypothesis"],
    timeline: [
      { year: "1895", event: "Appointed Professor of Mathematics at the University of Göttingen, the global center of math." },
      { year: "1900", event: "Presents his list of 23 unsolved problems at the Paris Congress of the ICM." },
      { year: "1928", event: "Formulates the Entscheidungsproblem (Decision Problem), challenging logic." }
    ]
  },
  {
    id: "alan-turing",
    name: "Alan Turing",
    years: "1912 – 1954",
    image: "turing",
    nationality: "British",
    researchAreas: ["Computer Science", "Mathematical Logic", "Mathematical Biology"],
    bio: "Alan Turing was a pioneering British mathematician, logician, and cryptanalyst. He is widely considered the father of theoretical computer science and artificial intelligence.",
    contributions: "Defined the Universal Turing Machine and the Halting Problem, proving that certain mathematical questions are undecidable. Led the codebreaking efforts at Bletchley Park during WWII, deciphering the German Enigma machine. Formulated the Turing Test for AI and modeled morphogenesis in biology.",
    papers: [
      { title: "On Computable Numbers, with an Application to the Entscheidungsproblem", year: "1936" },
      { title: "The Chemical Basis of Morphogenesis", year: "1952" }
    ],
    relatedProblems: ["p-vs-np"],
    timeline: [
      { year: "1936", event: "Publishes his landmark paper defining the Turing Machine and computability." },
      { year: "1939", event: "Joins Bletchley Park and designs the Bombe machine to crack the Enigma code." },
      { year: "1950", event: "Proposes the Turing Test in 'Computing Machinery and Intelligence'." }
    ]
  },
  {
    id: "kurt-goedel",
    name: "Kurt Gödel",
    years: "1906 – 1978",
    image: "goedel",
    nationality: "Austrian-American",
    researchAreas: ["Mathematical Logic", "Set Theory"],
    bio: "Kurt Gödel was a legendary logician and mathematician, regarded as the most significant logician since Aristotle. His work fundamentally altered our understanding of truth, proof, and limits in mathematics.",
    contributions: "Proved the Incompleteness Theorems: any consistent axiomatic system capable of arithmetic contains true statements that cannot be proven, and the system cannot prove its own consistency. Proved the consistency of the Continuum Hypothesis with ZFC set theory.",
    papers: [
      { title: "Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I", year: "1931" },
      { title: "The Consistency of the Axiom of Choice and of the Generalized Continuum-Hypothesis with the Axioms of Set Theory", year: "1940" }
    ],
    relatedProblems: ["continuum-hypothesis"],
    timeline: [
      { year: "1931", event: "Publishes the Incompleteness Theorems at age 25, shocking the mathematical world." },
      { year: "1940", event: "Flees Nazi-controlled Austria for Princeton, joining the Institute for Advanced Study." },
      { year: "1949", event: "Finds the 'Gödel metric' in General Relativity, proving the theoretical possibility of time travel." }
    ]
  },
  {
    id: "john-nash",
    name: "John Nash",
    years: "1928 – 2015",
    image: "nash",
    nationality: "American",
    researchAreas: ["Game Theory", "Partial Differential Equations", "Differential Geometry"],
    bio: "John Nash was an American mathematician whose breakthrough work in game theory, algebraic geometry, and differential equations earned him the 1994 Nobel Prize in Economics and the 2015 Abel Prize.",
    contributions: "Developed the Nash Equilibrium, which revolutionized economics and social sciences. Proved the Nash Embedding Theorem in differential geometry. Contributed to non-linear partial differential equations.",
    papers: [
      { title: "Non-Cooperative Games", year: "1951" },
      { title: "The Imbedding Theorem for C^n Manifolds", year: "1956" }
    ],
    relatedProblems: ["navier-stokes"],
    timeline: [
      { year: "1950", event: "Completes his 28-page PhD thesis on non-cooperative games at Princeton." },
      { year: "1994", event: "Awarded the Nobel Memorial Prize in Economic Sciences." },
      { year: "2015", event: "Receives the Abel Prize for his achievements in partial differential equations." }
    ]
  },
  {
    id: "andrew-wiles",
    name: "Andrew Wiles",
    years: "1953 – Present",
    image: "wiles",
    nationality: "British",
    researchAreas: ["Algebraic Number Theory", "Arithmetic Geometry"],
    bio: "Sir Andrew Wiles is an English mathematician best known for proving Fermat's Last Theorem, a problem that had remained unsolved for 358 years.",
    contributions: "Proved the Modularity Theorem for semistable elliptic curves, which established Fermat's Last Theorem as a corollary. Contributed major breakthroughs to the Iwasawa theory of elliptic curves.",
    papers: [
      { title: "Modular elliptic curves and Fermat's Last Theorem", year: "1995" }
    ],
    relatedProblems: ["birch-swinnerton-dyer"],
    timeline: [
      { year: "1986", event: "Decides to work in complete secrecy at home on Fermat's Last Theorem after Ken Ribet links it to modularity." },
      { year: "1993", event: "Announces his proof in Cambridge, but a subtle error is later found in the Euler system." },
      { year: "1994", event: "Resolves the error with the help of Richard Taylor, completing the proof." }
    ]
  },
  {
    id: "grigori-perelman",
    name: "Grigori Perelman",
    years: "1966 – Present",
    image: "perelman",
    nationality: "Russian",
    researchAreas: ["Geometric Topology", "Riemannian Geometry"],
    bio: "Grigori Perelman is a brilliant Russian mathematician who solved the Poincaré Conjecture, one of the Millennium Problems, and Thurston's Geometrization Conjecture.",
    contributions: "Utilized Ricci Flow with surgery to smooth out and decompose 3-dimensional manifolds, proving that simply connected 3-manifolds are homeomorphic to the 3-sphere. Made major contributions to comparison geometry.",
    papers: [
      { title: "The Entropy Formula for the Ricci Flow and Its Geometric Applications", year: "2002" },
      { title: "Finite Extinction Time for the Solutions to the Ricci Flow on Certain Three-Manifolds", year: "2003" }
    ],
    relatedProblems: ["poincare-conjecture"],
    timeline: [
      { year: "1994", event: "Proves the Soul Conjecture in Riemannian geometry." },
      { year: "2002", event: "Publishes his preprints on arXiv outlining the proof of Poincaré." },
      { year: "2006", event: "Declines the Fields Medal, stating that his contribution was no greater than Hamilton's." }
    ]
  },
  {
    id: "terence-tao",
    name: "Terence Tao",
    years: "1975 – Present",
    image: "tao",
    nationality: "Australian-American",
    researchAreas: ["Harmonic Analysis", "Additive Combinatorics", "Partial Differential Equations"],
    bio: "Terence Tao is a world-renowned mathematician, often described as a 'universal genius'. He won the Fields Medal in 2006 for his contributions to partial differential equations, combinatorics, and harmonic analysis.",
    contributions: "Proved the Green-Tao Theorem: prime numbers contain arbitrarily long arithmetic progressions. Made major partial breakthroughs on the Twin Prime Conjecture, Collatz Conjecture, and Navier-Stokes equations.",
    papers: [
      { title: "Primes contain arbitrarily long arithmetic progressions", year: "2008" },
      { title: "Almost all orbits of the Collatz map attain almost bounded values", year: "2019" }
    ],
    relatedProblems: ["collatz-conjecture", "twin-prime", "navier-stokes", "kakeya-conjecture"],
    timeline: [
      { year: "1996", event: "Completes his PhD at Princeton at age 21 under Elias Stein." },
      { year: "1999", event: "Appointed full professor at UCLA at age 24, the youngest ever in the department." },
      { year: "2006", event: "Awarded the Fields Medal for his work on primes and partial differential equations." }
    ]
  },
  {
    id: "srinivasa-ramanujan",
    name: "Srinivasa Ramanujan",
    years: "1887 – 1920",
    image: "ramanujan",
    nationality: "Indian",
    researchAreas: ["Number Theory", "Infinite Series", "Continued Fractions"],
    bio: "Srinivasa Ramanujan was a self-taught Indian mathematical genius who, with almost no formal training, made extraordinary contributions to mathematical analysis, number theory, infinite series, and continued fractions.",
    contributions: "Discovered thousands of novel identities, mock theta functions, and the partition formula. Formulated the Ramanujan prime bounds and investigated the properties of early modular forms that inspired modern physics.",
    papers: [
      { title: "Highly Composite Numbers", year: "1915" },
      { title: "Asymptotic Formulae in Combinatory Analysis", year: "1918" }
    ],
    relatedProblems: ["riemann-hypothesis", "birch-swinnerton-dyer"],
    timeline: [
      { year: "1913", event: "Sends a famous letter containing 120 theorems to G. H. Hardy at Cambridge." },
      { year: "1914", event: "Arrives in England, starting a legendary partnership with Hardy." },
      { year: "1918", event: "Elected a Fellow of the Royal Society, one of the youngest ever, and a Fellow of Trinity College." }
    ]
  },
  {
    id: "emmy-noether",
    name: "Emmy Noether",
    years: "1882 – 1935",
    image: "noether",
    nationality: "German",
    researchAreas: ["Abstract Algebra", "Theoretical Physics"],
    bio: "Emmy Noether was a brilliant German mathematician whose groundbreaking work revolutionized abstract algebra and theoretical physics. Albert Einstein described her as the most significant creative mathematical genius since the higher education of women began.",
    contributions: "Proved Noether's Theorem, which links physical symmetries directly to conservation laws (e.g., time symmetry implies energy conservation). Formulated the theories of rings, fields, and algebras, introducing Noetherian rings.",
    papers: [
      { title: "Invarianten beliebiger Differentialformen", year: "1918" },
      { title: "Idealtheorie in Ringbereichen", year: "1921" }
    ],
    relatedProblems: ["yang-mills"],
    timeline: [
      { year: "1915", event: "Invited by Hilbert and Klein to Göttingen, where she proves Noether's Theorem." },
      { year: "1919", event: "Allowed to habilitate after years of opposition due to her gender." },
      { year: "1933", event: "Dismissed by the Nazi government because of her Jewish heritage, she emigrates to Bryn Mawr College in the US." }
    ]
  }
];

// Export to window object for vanilla JS usage
window.mathematiciansData = mathematiciansData;
