/**
 * Everything the site says lives here. Edit this file to update the site;
 * no component needs to change for copy, links or dates.
 *
 * House style: headings, titles, buttons and labels in Title Case;
 * descriptions and body copy in sentence case.
 */

export const site = {
  name: "Arindham Srinivasan",
  short: "Arindham",
  role: "Data & AI Consultant",
  org: "Thorogood Associates",
  orgUrl: "https://www.thorogood.com/",
  location: "India",
  email: "arinsrini28@gmail.com",
  resume: "Arindham-Srinivasan-Resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/arindhamsrinivasan/",
    linkedinExperience: "https://www.linkedin.com/in/arindhamsrinivasan/details/experience/",
    linkedinCerts: "https://www.linkedin.com/in/arindhamsrinivasan/details/certifications/",
    github: "https://github.com/ArinSrini",
    x: "https://x.com/MaarghaBandhu",
    scholar: "https://scholar.google.com/citations?user=fdA72MQAAAAJ&hl=en",
  },
  /** Formspree form id (e.g. "xyzabcd"). Leave empty to fall back to an email draft. */
  formspreeId: import.meta.env.VITE_FORMSPREE_ID ?? "",
  /** Recommender quotes stay hidden until you have each person's OK to publish them. */
  showTestimonials: false,
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "career", label: "Career" },
  { id: "life", label: "Life" },
  { id: "contact", label: "Contact" },
] as const;

/* Hero particle clusters: the embedding space the portrait condenses out of. */
export const clusters = [
  "Retrieval",
  "Agents",
  "Embeddings",
  "Evaluation",
  "GraphRAG",
  "NLP",
  "Optimization",
  "RecSys",
];

/* ----------------------------------------------------------------- Stack */
/* Only tools I have shipped real work with, at intermediate level or above. */

export type StackItem = { name: string; logos: string[] };
export const stack: { row: StackItem[] }[] = [
  {
    row: [
      { name: "Python", logos: ["python"] },
      { name: "LangChain", logos: ["langchain"] },
      { name: "LangGraph", logos: ["langgraph"] },
      { name: "Databricks", logos: ["databricks"] },
      { name: "Microsoft Azure", logos: ["azure"] },
      { name: "Azure Data Factory", logos: ["adf"] },
      { name: "Power BI", logos: ["powerbi"] },
      { name: "MySQL", logos: ["mysql"] },
      { name: "PyTorch", logos: ["pytorch"] },
      { name: "scikit-learn", logos: ["sklearn"] },
      { name: "Jupyter", logos: ["jupyter"] },
    ],
  },
  {
    row: [
      { name: "React", logos: ["react"] },
      { name: "Angular", logos: ["angular"] },
      { name: "JavaScript", logos: ["javascript"] },
      { name: "HTML & CSS", logos: ["html5", "css3"] },
      { name: "Node.js", logos: ["node"] },
      { name: "Flask", logos: ["flask"] },
      { name: "FastAPI", logos: ["fastapi"] },
      { name: "Flutter", logos: ["flutter"] },
      { name: "Android", logos: ["android"] },
      { name: "Kotlin", logos: ["kotlin"] },
      { name: "Java", logos: ["java"] },
      { name: "C++", logos: ["cpp"] },
      { name: "Git", logos: ["git"] },
      { name: "Figma", logos: ["figma"] },
    ],
  },
];

/* -------------------------------------------------------------- Pathways */

export type PathNode = {
  when: string;
  title: string;
  body: string;
  /** Marks work done at Thorogood: shows the Thorogood pill next to the title. */
  org?: "thorogood";
  href?: string;
  linkLabel?: string;
};
export type Thread = {
  id: string;
  title: string;
  /** Large type on the folder cover. */
  cover: string;
  blurb: string;
  points: [string, string, string];
  motif: "agents" | "research" | "product" | "data" | "security" | "teaching";
  nodes: PathNode[];
};

export const threads: Thread[] = [
  {
    id: "agents",
    title: "Agentic AI & Retrieval",
    cover: "Agentic AI",
    blurb: "From a first cloud-AI certificate to an agent platform used across regions.",
    points: ["Vector search and GraphRAG", "Multi-agent orchestration", "Automated reporting at scale"],
    motif: "agents",
    nodes: [
      {
        when: "2023",
        title: "Microsoft Azure AI Fundamentals",
        body: "First formal step into applied AI on the cloud.",
        href: site.links.linkedinCerts,
        linkLabel: "Certificate",
      },
      {
        when: "Dec 2024",
        title: "Joined Thorogood Associates",
        body: "Started as a Data & AI intern on an enterprise programme for a global FMCG client.",
        org: "thorogood",
        href: site.links.linkedinExperience,
        linkLabel: "LinkedIn",
      },
      {
        when: "2025",
        title: "Databricks Certified Generative AI Engineer Associate",
        body: "Earned while building the platform’s data and retrieval foundations.",
        href: site.links.linkedinCerts,
        linkLabel: "Certificate",
      },
      {
        when: "2026",
        title: "Vector-Embedding Layer for Supply-Chain Knowledge",
        body: "Designed and built semantic retrieval across fragmented, multi-regional supply-chain sources.",
        org: "thorogood",
      },
      {
        when: "2026",
        title: "Multi-Agent Orchestration With Traceable Steps",
        body: "Complex questions are decomposed, run by specialised agents in parallel, then consolidated, with each agent’s contribution kept separate so a failure traces back to its step.",
        org: "thorogood",
        href: "#work",
        linkLabel: "Case Study",
      },
      {
        when: "2026",
        title: "GraphRAG Across Business Sources",
        body: "A knowledge-graph layer that connects related facts across sources the vector index treats as unrelated.",
        org: "thorogood",
      },
      {
        when: "2026",
        title: "Automated Knowledge Discovery and Reporting",
        body: "Autonomous workflows chain decomposition, retrieval, synthesis and report generation, cutting the time to a business-ready report by 73% for stakeholders worldwide.",
        org: "thorogood",
      },
      {
        when: "Dec 2026",
        title: "VeriGraph, Graph-RAG That Proves Its Answers",
        body: "An open-source agentic Graph-RAG where an NLI verifier checks every sentence against its evidence, re-queries what it can’t prove, and refuses when nothing holds. It caught 23 of 24 planted false claims.",
        href: "https://github.com/ArinSrini/VeriGraph",
        linkLabel: "Repo",
      },
    ],
  },
  {
    id: "research",
    title: "Research",
    cover: "Research",
    blurb: "Three papers that taught one lesson: a result is only as good as the conditions it was measured under.",
    points: ["Three peer-reviewed papers", "Recommenders, optimizers, autonomy", "Reliability of AI systems"],
    motif: "research",
    nodes: [
      {
        when: "Sep 2024",
        title: "Autonomous Manoeuvring of Combat Vehicles",
        body: "Conceived and led. Real-time decisions under high-variance uncertainty. Accepted at ICEM 2024 (ESTCON), Malaysia.",
        href: "#research",
        linkLabel: "Details",
      },
      {
        when: "Feb 2025",
        title: "Benchmarking Three Metaheuristic Optimizers",
        body: "Black-winged Kite, Ant Lion and Grey Wolf compared on convergence speed, accuracy and robustness. Presented at IEEE.",
        href: "https://doi.org/10.1109/IEEECONF64992.2025.10962946",
        linkLabel: "DOI",
      },
      {
        when: "May 2025",
        title: "Comparing Filtering Techniques for Movie Recommendation",
        body: "First author and presenter. A hybrid recommender that improves accuracy and novelty under cold-start and sparse data. IEEE ICSCSS 2025.",
        href: "https://doi.org/10.1109/ICSCSS64956.2025.11501030",
        linkLabel: "DOI",
      },
      {
        when: "2024",
        title: "Reproducing and Stress-Testing InstructIR",
        body: "An ECCV 2024 image-restoration model, run on real phone photos with compound damage and multi-turn instructions.",
        href: "https://github.com/ArinSrini/High-Quality-Image-Restoration-Following-Human-Instructions",
        linkLabel: "Code",
      },
      {
        when: "2026",
        title: "Reliable AI Over Enterprise Data",
        body: "How systems notice missing evidence, reconcile sources that disagree, and say how sure they are.",
        href: "#questions",
        linkLabel: "Open Questions",
      },
    ],
  },
  {
    id: "product",
    title: "Product Engineering",
    cover: "Product Engineering",
    blurb: "Shipping things people use every day, from canteen queues to restaurant counters.",
    points: ["Campus app, built with friends", "Restaurant billing that’s faster", "Live recommender on the web"],
    motif: "product",
    nodes: [
      {
        when: "2023–26",
        title: "Remote Bites, Queue-Less Campus Ordering",
        body: "Order from class and skip the canteen queue. Designed and partly built in 2023, completed in 2026 as diner and kitchen apps on one shared API, with printing and campus-store services alongside.",
        href: "https://github.com/ArinSrini/Remote-Bites",
        linkLabel: "Repo",
      },
      {
        when: "Oct 2023",
        title: "Predictive Maintenance at Bosch",
        body: "Oil-pressure forecasting and blower anomaly detection for a Digital Twin plant-monitoring dashboard.",
        href: site.links.linkedinExperience,
        linkLabel: "LinkedIn",
      },
      {
        when: "Jan 2024",
        title: "Restaurant Billing Workflows at TVS Electronics",
        body: "Re-engineered the TVS-E Meal billing flow; restaurant staff now take 28% fewer steps.",
        href: site.links.linkedinExperience,
        linkLabel: "LinkedIn",
      },
      {
        when: "2024",
        title: "SmartCine, a Conversational Movie Recommender",
        body: "Indian and world cinema, built on the ICSCSS paper and live on the web.",
        href: "https://arinsrini.github.io/SmartCine/",
        linkLabel: "Live Site",
      },
      {
        when: "2026",
        title: "This Website",
        body: "Designed and built from scratch: React, three.js, and a portrait drawn in particles from a photo.",
        href: "https://github.com/ArinSrini",
        linkLabel: "GitHub",
      },
    ],
  },
  {
    id: "data",
    title: "Data & Analytics",
    cover: "Data & Analytics",
    blurb: "The unglamorous foundation every trustworthy answer sits on.",
    points: ["A shared Databricks foundation", "Enterprise BI consolidation", "Power BI models and DAX"],
    motif: "data",
    nodes: [
      {
        when: "2023",
        title: "HackerRank Advanced SQL",
        body: "Advanced certification in SQL.",
        href: site.links.linkedinCerts,
        linkLabel: "Certificate",
      },
      {
        when: "2025",
        title: "Unified Databricks Data Foundation",
        body: "Centralised retail and consumer-survey data on Databricks so every downstream model and report reads the same truth.",
        org: "thorogood",
      },
      {
        when: "2025",
        title: "Enterprise BI Consolidation and KPI Standardisation",
        body: "Reduced reporting from 53 dashboard pages to 23 (57% fewer) while standardising KPIs across supply chain, cost-to-serve and business forecasting.",
        org: "thorogood",
      },
      {
        when: "2025",
        title: "Power BI Data Models and DAX Measures",
        body: "Interactive dashboards with regional drill-down and consistent KPI tracking for data-driven decisions.",
        org: "thorogood",
      },
    ],
  },
  {
    id: "security",
    title: "Security & Systems",
    cover: "Security & Systems",
    blurb: "Asking what a system assumes, and what happens when that assumption breaks.",
    points: ["Homomorphic encryption", "On-chain verification", "Networking fundamentals"],
    motif: "security",
    nodes: [
      {
        when: "2023",
        title: "Cisco Introduction to Packet Tracer",
        body: "Network simulation and the fundamentals underneath every distributed system.",
        href: site.links.linkedinCerts,
        linkLabel: "Certificate",
      },
      {
        when: "VIT",
        title: "Top Grade in Information Security Management",
        body: "Among the strongest in the class, more interested in when a mechanism fails than in how it works.",
      },
      {
        when: "2024",
        title: "Voice Scrambler With Homomorphic Encryption",
        body: "End-to-end encrypted voice with BFV (Microsoft SEAL): a relay can amplify and mix calls it cannot hear.",
        href: "https://github.com/ArinSrini/Voice-Scrambler-for-Secure-Communication",
        linkLabel: "Repo",
      },
      {
        when: "2024",
        title: "Certificate Validation on Ethereum",
        body: "Issue and verify academic certificates on-chain, so a forged one simply doesn’t check out.",
        href: "https://github.com/shriman-007/Blockchain-based-certificate-validation-system",
        linkLabel: "Repo",
      },
    ],
  },
  {
    id: "teaching",
    title: "Teaching & Mentoring",
    cover: "Teaching & Mentoring",
    blurb: "Explaining a thing well is how I find out whether I understand it.",
    points: ["Student ambassador", "Training new graduates", "Mentoring engineers"],
    motif: "teaching",
    nodes: [
      {
        when: "2023",
        title: "Microsoft Learn Student Ambassador",
        body: "Alpha ambassador, running sessions for fellow students.",
        href: site.links.linkedinCerts,
        linkLabel: "LinkedIn",
      },
      {
        when: "VIT",
        title: "Teaching the Class",
        body: "Faculty asked me to walk classmates through algorithms like 0/1 knapsack.",
      },
      {
        when: "2025",
        title: "Training New Graduates",
        body: "Wrote the web-app training material for incoming graduates and ran sessions on it and on AI-assisted coding.",
        org: "thorogood",
      },
      {
        when: "2026",
        title: "Mentoring Engineers",
        body: "Onboarding juniors, reviewing their work, and explaining the reasoning behind the feedback.",
        org: "thorogood",
      },
    ],
  },
];

/* --------------------------------------------------------------- Flagship */

export const flagship = {
  title: "Supply-Chain Intelligence, Built as a Team of Agents",
  context: "Thorogood Associates · Global FMCG Client · 2025–Present",
  summary:
    "Supply-chain knowledge was spread across regional systems, reports and surveys. Finding an answer meant cross-referencing by hand. I designed the platform that does it: one question in, a sourced report out.",
  points: [
    "Designed the vector-embedding layer and the multi-agent orchestration on a shared Databricks foundation.",
    "Agents run in parallel but their contributions stay separate, so any wrong answer traces back to the step that caused it.",
    "A GraphRAG layer links facts across sources that plain vector search treats as unrelated.",
    "Load-balanced to stay responsive for hundreds of users across regions.",
  ],
  results: [{ value: "73%", label: "less time from question to business-ready report" }],
  stack: ["Databricks", "Vector Search", "GraphRAG", "LLM Agents", "Azure"],
};

/* ------------------------------------------------------------------ Work */

export type Project = {
  id: string;
  name: string;
  line: string;
  tags: string[];
  year: string;
  visual: "cine" | "voice" | "restore" | "optim" | "bites" | "fighter" | "chain" | "veri";
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "smartcine",
    name: "SmartCine",
    line: "Conversational movie recommender: hybrid collaborative filtering, semantic and plot search, DPP re-ranking for variety.",
    tags: ["Recommender Systems", "NLP", "Python"],
    year: "2024",
    visual: "cine",
    links: [
      { label: "Live Site", href: "https://arinsrini.github.io/SmartCine/" },
      { label: "Repo", href: "https://github.com/ArinSrini/SmartCine" },
      { label: "Paper", href: "https://doi.org/10.1109/ICSCSS64956.2025.11501030" },
    ],
  },
  {
    id: "bwka",
    name: "BWKA vs ALO vs GWO",
    line: "Reproducible comparison of three nature-inspired optimizers on twelve benchmark functions, with extended experiments.",
    tags: ["Optimization", "Research Code"],
    year: "2025",
    visual: "optim",
    links: [
      { label: "Repo", href: "https://github.com/ArinSrini/BWKA-ALO-GWO-Comparative-Analysis" },
      { label: "Paper", href: "https://doi.org/10.1109/IEEECONF64992.2025.10962946" },
    ],
  },
  {
    id: "verigraph",
    name: "VeriGraph",
    line: "Agentic Graph-RAG that proves every sentence before showing it. It struck 23 of 24 planted false claims, and refuses rather than guesses.",
    tags: ["LangGraph", "Graph-RAG", "NLI", "Next.js"],
    year: "2026",
    visual: "veri",
    links: [{ label: "Repo", href: "https://github.com/ArinSrini/VeriGraph" }],
  },
  {
    id: "bites",
    name: "Remote Bites",
    line: "Queue-less campus food ordering: order from class, leave when the app says, collect as it's plated. It never oversells the last samosa.",
    tags: ["React Native", "NestJS", "Redis", "Postgres"],
    year: "2026",
    visual: "bites",
    links: [{ label: "Repo", href: "https://github.com/ArinSrini/Remote-Bites" }],
  },
  {
    id: "voice",
    name: "Voice Scrambler",
    line: "End-to-end encrypted voice with BFV homomorphic encryption. An untrusted relay can amplify and mix calls it cannot hear.",
    tags: ["Cryptography", "Microsoft SEAL", "React"],
    year: "2024",
    visual: "voice",
    links: [{ label: "Repo", href: "https://github.com/ArinSrini/Voice-Scrambler-for-Secure-Communication" }],
  },
  {
    id: "instructir",
    name: "Instruction-Guided Image Restoration",
    line: "Reproducing and stress-testing InstructIR (ECCV 2024) on real phone photos: compound degradations, multi-turn instructions.",
    tags: ["Computer Vision", "PyTorch", "Evaluation"],
    year: "2024",
    visual: "restore",
    links: [{ label: "Repo", href: "https://github.com/ArinSrini/High-Quality-Image-Restoration-Following-Human-Instructions" }],
  },
  {
    id: "street",
    name: "Street Dominators",
    line: "Two-player PyGame fighting game, built over one weekend at Bay Area Hacks 2023.",
    tags: ["Game Dev", "Python"],
    year: "2023",
    visual: "fighter",
    links: [{ label: "Repo", href: "https://github.com/Navi2329/STREET-DOMINATORS" }],
  },
  {
    id: "cert",
    name: "Certificates on Ethereum",
    line: "Issue and verify academic certificates on-chain, so a forged one simply doesn’t check out.",
    tags: ["Blockchain", "Solidity", "Python"],
    year: "2024",
    visual: "chain",
    links: [{ label: "Repo", href: "https://github.com/shriman-007/Blockchain-based-certificate-validation-system" }],
  },
];

/* -------------------------------------------------------------- Research */

export type Publication = {
  title: string;
  venue: string;
  year: string;
  authors: string;
  role: string;
  summary: string;
  links: { label: string; href: string }[];
};

export const publications: Publication[] = [
  {
    title: "Enhancing Movie Recommendations: A Comparative Study of Filtering Techniques",
    venue: "IEEE ICSCSS 2025 · Coimbatore",
    year: "2025",
    authors: "Srinivasan Arindham, Narayanan Anirudh, Dr. Christopher Columbus C",
    role: "First Author · Presenter",
    summary:
      "Compares collaborative, popularity-based and random filtering for movie recommendation. Films are represented from enriched metadata (genres, cast, crew, keywords) using CountVectorizer and cosine similarity, inside a hybrid framework with external API integration. Across a broad set of metrics, the hybrid approach improves accuracy and novelty while easing cold-start and data-sparsity problems.",
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/ICSCSS64956.2025.11501030" },
      { label: "Code", href: "https://github.com/ArinSrini/SmartCine" },
      { label: "Live Site", href: "https://arinsrini.github.io/SmartCine/" },
    ],
  },
  {
    title:
      "Comparative Analysis of the Black-winged Kite Algorithm (BWKA) with Ant Lion Optimizer and Grey Wolf Optimizer using Benchmark Functions for Global Optimization",
    venue: "IEEE AI-Driven Smart Healthcare for Society 5.0 · Kolkata",
    year: "2025",
    authors: "Dr. Narayanan Ganesh, Aravind Shankar R, Srinivasan Arindham, Arvind Venkat Ramanan",
    role: "Led Analysis · Presenter",
    summary:
      "Metaheuristics find good solutions to large, nonlinear problems where conventional methods struggle. This paper benchmarks the Black-winged Kite Algorithm against the Ant Lion and Grey Wolf optimizers on convergence speed, solution accuracy and robustness, mapping the strengths and limits of each for real-world optimisation and laying groundwork for future BWKA research.",
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/IEEECONF64992.2025.10962946" },
      { label: "Code", href: "https://github.com/ArinSrini/BWKA-ALO-GWO-Comparative-Analysis" },
    ],
  },
  {
    title: "Improving Modern Warfare using Autonomous Manoeuvring of Combat Vehicles",
    venue: "ICEM 2024 · ESTCON 2024 · Sabah, Malaysia",
    year: "2024",
    authors: "Srinivasan Arindham, Dr. Narayanan Ganesh, Arvind Sriram, Arvind Venkat Ramanan",
    role: "Conceived & Led · Accepted",
    summary:
      "Studies architectures for the autonomous manoeuvring of combat vehicles, focused on how a system should commit to an action in real time when its environment carries high-variance uncertainty.",
    links: [],
  },
];

export const questions = [
  { tag: "Missing Evidence", q: "How can a system tell that relevant evidence is missing from what it retrieved?" },
  { tag: "Conflicting Sources", q: "How should it reconcile sources that disagree, or are structured differently?" },
  { tag: "Calibrated Uncertainty", q: "How should it communicate uncertainty, and how do we evaluate that it did reliably?" },
];

/* ---------------------------------------------------------------- Career */

export type Role = {
  org: string;
  orgId?: "thorogood";
  orgUrl?: string;
  title: string;
  when: string;
  where: string;
  points: string[];
  awards?: { name: string; when: string }[];
};

export const roles: Role[] = [
  {
    org: "Thorogood Associates",
    orgId: "thorogood",
    orgUrl: "https://www.thorogood.com/",
    title: "Data & AI Consultant",
    when: "Jul 2025 – Present",
    where: "Bengaluru",
    points: [
      "Architected an agentic supply-chain intelligence platform: LLM reasoning, vector embeddings and semantic search over fragmented multi-regional data.",
      "Built autonomous workflows (decompose, retrieve, synthesise, report) that cut knowledge-discovery and reporting time by 73%.",
      "Led enterprise BI consolidation with standardised KPIs, Power BI data models and DAX measures.",
      "Key technical contact for the client; mentor to junior engineers; trainer for incoming graduates.",
    ],
    awards: [
      { name: "Star Award", when: "Aug 2025" },
      { name: "Star Award", when: "Oct 2025" },
      { name: "Star Award", when: "Mar 2026" },
      { name: "Passion Award", when: "Nov 2026" },
    ],
  },
  {
    org: "Thorogood Associates",
    orgId: "thorogood",
    orgUrl: "https://www.thorogood.com/",
    title: "Data & AI Consultant Intern",
    when: "Dec 2024 – Jun 2025",
    where: "Bengaluru",
    points: [
      "Centralised retail and consumer-survey data on a shared Databricks foundation, the base the AI platform was later built on.",
    ],
    awards: [{ name: "Star Award", when: "May 2025" }],
  },
  {
    org: "TVS Electronics",
    orgUrl: "https://www.tvselectronics.in/",
    title: "Product Development Intern",
    when: "Jan – Jul 2024",
    where: "Chennai",
    points: [
      "Six months on TVS-E Meal, an integrated food billing and payment product.",
      "Simplified core billing workflows; staff take 28% fewer steps during service.",
    ],
  },
  {
    org: "Bosch Global Software Technologies",
    orgUrl: "https://www.bosch-softwaretechnologies.com/en/",
    title: "Digital Twin Intern",
    when: "Oct – Dec 2023",
    where: "Bengaluru",
    points: [
      "Forecasting oil pressure from timestamped sensor data for a Digital Twin maintenance platform.",
      "Anomaly detection for blowers, to cut unplanned plant downtime.",
    ],
  },
];

export const education = [
  {
    school: "Vellore Institute of Technology",
    degree: "B.Tech, Computer Science and Engineering",
    when: "2021 – 2025",
    where: "Chennai",
    score: "9.17 / 10 CGPA",
    notes: [
      "Top Grades in Artificial Intelligence, Machine Learning, Design & Analysis of Algorithms and much more",
      "Microsoft Student Ambassador",
      "Microsoft Innovations Club",
    ],
  },
  {
    school: "Padma Seshadri Bala Bhavan",
    degree: "CBSE, Science with Biology",
    when: "2013 – 2021",
    where: "Chennai",
    score: "AISSCE - 94.6%",
    notes: [],
  },
];

export const certifications = [
  { name: "Databricks Certified Generative AI Engineer Associate", year: "2025" },
  { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", year: "2023" },
  { name: "HackerRank SQL (Advanced)", year: "2023" },
  { name: "Cisco: Introduction to Packet Tracer", year: "2023" },
  { name: "IIT Bombay Spoken Tutorial: Python and C", year: "2022" },
];

/* Hidden unless site.showTestimonials is true. */
export const testimonials = [
  {
    quote:
      "He considers architectural trade-offs, evaluates alternative approaches and takes responsibility for delivering effective solutions.",
    who: "Dhamodaran Babu",
    role: "Lead, Offshore Engineering · Thorogood Associates",
  },
  {
    quote: "Knowing that a model’s score is a claim to be checked, not a conclusion.",
    who: "Dr. Christopher Columbus C",
    role: "Professor · VIT Chennai",
  },
  {
    quote: "His questions were less about how a security mechanism works, more about the assumptions under which it fails.",
    who: "Dr. Narayanan Ganesh",
    role: "Professor · VIT Chennai",
  },
];

/* ------------------------------------------------------------------ Life */

export const sports = [
  {
    id: "cricket",
    name: "Cricket",
    line: "I walk and breathe cricket. If there’s a stat, data point, or win-probability model behind a match, I probably already know it.",
    viz: "wagon",
  },
  {
    id: "football",
    name: "Football",
    line: "Chelsea, blue since forever. Weekend plans bend around kick-off.",
    viz: "passes",
  },
  {
    id: "tennis",
    name: "Tennis",
    line: "Slam nights are non-negotiable.",
    viz: "court",
  },
  {
    id: "f1",
    name: "Formula 1",
    line: "Sunday afternoons belong to sector times.",
    viz: "track",
  },
] as const;

export type Place = { name: string; region: string; lat: number; lng: number; home?: boolean };
export const places: Place[] = [
  { name: "Chennai", region: "Home", lat: 13.08, lng: 80.27, home: true },
  { name: "Delhi", region: "India", lat: 28.61, lng: 77.21 },
  { name: "Bengaluru", region: "India", lat: 12.97, lng: 77.59 },
  { name: "Switzerland", region: "Europe", lat: 46.8, lng: 8.23 },
  { name: "Paris", region: "France", lat: 48.86, lng: 2.35 },
  { name: "Italy", region: "Europe", lat: 41.9, lng: 12.5 },
  { name: "Singapore", region: "Asia", lat: 1.35, lng: 103.82 },
  { name: "Dubai", region: "UAE", lat: 25.2, lng: 55.27 },
  { name: "Malaysia", region: "Asia", lat: 3.14, lng: 101.69 },
];
