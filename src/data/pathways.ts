export type PathwayTag = "genai" | "ml" | "systems";

export interface Pathway {
  id: string;
  title: string;
  blurb: string;
  stats: string[];
  stack: string[];
  tags: PathwayTag[];
  /** Screenshot under /public. Projects without one render a generated visual. */
  image?: string;
  visual?: "rag";
  alt?: string;
  live?: string;
  repo: string;
}

/**
 * Learning pathways: free, open-source roadmaps I follow and publish so other engineers can learn a field end to end.
 * These are NOT personal projects (see projects.ts). To add one, append an object here:
 * the rail and the count pick it up. Put the newest first.
 */
export const pathways: Pathway[] = [
  {
    id: "data-engineering",
    title: "Data Engineering Lab",
    blurb:
      "Wire an app database, CDC, Kafka, Flink, Spark, a lake and a warehouse on a canvas, push millions of rows a day through them, and see the freshness, the bill on three clouds and what breaks. Click any component for its best use, alternatives and trade-offs, then take a challenge with a budget.",
    stats: ["15 lessons", "13 components", "12 SQL exercises"],
    stack: ["React", "TypeScript", "Kafka · Flink · Spark"],
    tags: ["systems"],
    image: "/assets/img/projects/data-engineering-lab.webp",
    alt: "Data Engineering Lab sandbox showing a live order-tracking pipeline from the app database through CDC, Kafka and Flink to Redis, with its freshness, cost and a trade-off review",
    live: "https://kushalranaai.github.io/data-engineering-lab/",
    repo: "https://github.com/KushalranaAI/data-engineering-lab",
  },
  {
    id: "backend",
    title: "Backend from First Principles",
    blurb:
      "How servers actually work, from one HTTP request to a service you could run in production. Each idea starts with an everyday comparison and an animation you can step through, and every lesson adds a step to one project, a bookmarks API.",
    stats: ["28 lessons", "147 animations", "AI tutor"],
    stack: ["React", "TypeScript", "Node.js · Postgres · Redis"],
    tags: ["systems"],
    image: "/assets/img/projects/backend-first-principles.webp",
    alt: "Backend from First Principles home page with an animated map of one request travelling from the client through the edge, API, cache and Postgres",
    live: "https://kushalranaai.github.io/backend-from-first-principle/",
    repo: "https://github.com/KushalranaAI/backend-from-first-principle",
  },
  {
    id: "ai-path",
    title: "AI Engineer Path",
    blurb:
      "From writing software to shipping AI in production. A Studio sandbox comes with 20 ready-made real-world designs, from a bank loan desk to UPI fraud triage, that you can simulate and change.",
    stats: ["17 levels", "22 guided projects", "20 Studio designs"],
    stack: ["React", "TypeScript", "Agents · RAG · inference"],
    tags: ["genai"],
    image: "/assets/img/projects/ai-engineer-path.webp",
    alt: "AI Engineer Path Studio showing a UPI fraud triage design with its simulated latency, cost and correctness results",
    live: "https://kushalranaai.github.io/AI-engineering/",
    repo: "https://github.com/KushalranaAI/AI-engineering",
  },
  {
    id: "rag",
    title: "All-in-One RAG Tutorials",
    blurb:
      "30 days from a first embedding to multi-agent systems on MCP: hybrid search, reranking, evals, Graph RAG and guardrails, plus a Studio with 15 real-world RAG workflows to simulate.",
    stats: ["30 days", "15 projects", "15 Studio workflows"],
    stack: ["Claude API", "MCP", "Multi-agent", "FastAPI"],
    tags: ["genai"],
    image: "/assets/img/projects/rag-30-days.webp",
    alt: "RAG in 30 Days home page with an animated retrieval pipeline diagram: documents, chunking, vector and keyword search, then Claude",
    live: "https://kushalranaai.github.io/All-in-One-RAG_tutorials/",
    repo: "https://github.com/KushalranaAI/All-in-One-RAG_tutorials",
  },
  {
    id: "llm",
    title: "LLM Engineering 1 → 100",
    blurb:
      "How LLMs work and how they are built, from a single neuron to a GPT you train and align yourself. Every topic has an everyday example, the maths and a live simulation.",
    stats: ["7 modules", "272 topics", "36 simulations"],
    stack: ["Next.js", "TypeScript", "Transformers · RAG · agents"],
    tags: ["genai"],
    image: "/assets/img/projects/llm-1-to-100.webp",
    alt: "LLM Engineering 1 to 100 lesson page with an animated everyday example explaining batching",
    live: "https://kushalranaai.github.io/Learn_llm/",
    repo: "https://github.com/KushalranaAI/Learn_llm",
  },
  {
    id: "system-learn",
    title: "System Learn",
    blurb:
      "Wire load balancers, caches, queues and databases on a canvas, push traffic, break things and watch p99 latency and cost react.",
    stats: ["19 modules", "129 lessons", "21 simulations"],
    stack: ["TypeScript", "React", "Kafka · Raft · sagas"],
    tags: ["systems"],
    image: "/assets/img/projects/system-learn.webp",
    alt: "System Learn home page with a live load-balancer diagram",
    live: "https://kushalranaai.github.io/system_learn/",
    repo: "https://github.com/KushalranaAI/system_learn",
  },
  {
    id: "ml",
    title: "Machine Learning 1 → 100",
    blurb:
      "Classical ML derived from the maths and built from scratch: a NumPy library tested against scikit-learn, plus a C++17 port.",
    stats: ["58 lessons", "16 visualisers", "98.4% MNIST CNN"],
    stack: ["NumPy", "C++17", "Next.js", "From scratch"],
    tags: ["ml"],
    image: "/assets/img/projects/ml-1-to-100.webp",
    alt: "Machine Learning 1 to 100 interactive lab showing a matrix transformation",
    live: "https://kushalranaai.github.io/machine-learning-1-to-100/",
    repo: "https://github.com/KushalranaAI/machine-learning-1-to-100",
  },
  {
    id: "python",
    title: "Python Projects",
    blurb:
      "20 end-to-end builds, from a guessing game to an interpreter and a search engine, each with a Flask UI, tests and a guide.",
    stats: ["20 projects", "Flask UIs", "pytest"],
    stack: ["Python", "OOP", "Flask", "pytest"],
    tags: ["systems"],
    image: "/assets/img/projects/python-projects.webp",
    alt: "Python Projects learning hub home page",
    repo: "https://github.com/KushalranaAI/Python-Projects",
  },
  {
    id: "oop",
    title: "OOP in Python, C++ & JavaScript",
    blurb:
      "How objects really work in three languages, with step-through memory traces and a method-lookup explorer (MRO, vtables, prototypes).",
    stats: ["3 languages", "5 projects", "Memory traces"],
    stack: ["Python", "C++20", "JavaScript", "Flask"],
    tags: ["systems"],
    image: "/assets/img/projects/oop.webp",
    alt: "OOP course showing a step-through memory trace of object creation",
    live: "https://kushalranaai.github.io/OOP-All-In-One/",
    repo: "https://github.com/KushalranaAI/OOP-All-In-One",
  },
];

/**
 * The order to take the pathways in, as stops on one route from foundations to AI engineering.
 * `id` matches a pathway above. A new pathway needs a stop here to appear on the map.
 */
export const route: { id: string; stop: string; phase: string }[] = [
  { id: "python", stop: "Python", phase: "Foundations" },
  { id: "oop", stop: "OOP", phase: "Foundations" },
  { id: "backend", stop: "Backend", phase: "Systems" },
  { id: "system-learn", stop: "System design", phase: "Systems" },
  { id: "data-engineering", stop: "Data engineering", phase: "Systems" },
  { id: "ml", stop: "Machine learning", phase: "AI" },
  { id: "llm", stop: "LLMs", phase: "AI" },
  { id: "rag", stop: "RAG", phase: "AI" },
  { id: "ai-path", stop: "AI engineering", phase: "AI" },
];
