export interface Role {
  id: string;
  company: string;
  title: string;
  date: string;
  place: string;
  summary: string;
  points: string[];
  /** Case studies (cases.ts ids) shipped in this role, as the points above describe them. */
  shipped?: string[];
  /** Runs alongside the full-time roles, so it sits under the career track instead of on it. */
  partTime?: boolean;
  link?: { label: string; href: string };
}

export const roles: Role[] = [
  {
    id: "hudson",
    company: "Hudson Data",
    title: "AI Engineer",
    date: "Dec 2026 – Present",
    place: "Gurugram (remote)",
    summary: "Full-time AI engineering, with a focus on knowledge engineering.",
    points: [],
  },
  {
    id: "toptal",
    company: "Toptal",
    title: "AI/ML Engineer",
    date: "Nov 2026 – Present",
    place: "Worldwide (remote)",
    summary: "Accepted into Toptal's top 3% network of freelance talent. Available for remote AI/ML and GenAI projects.",
    points: [],
    partTime: true,
    link: { label: "Toptal profile", href: "https://www.toptal.com/developers/resume/kushal-rana1" },
  },
  {
    id: "sde2",
    company: "Aviara Labs",
    title: "Software Development Engineer II",
    date: "Apr 2026 – Dec 2026",
    place: "Noida",
    summary:
      "Owned the AI architecture across the company's platforms: revenue ML, the COVA agent layer and Aviara Eye.",
    points: [
      "Solo-built and ran a multi-tenant hotel revenue platform, from requirements and client management to deployment. It is live in 80+ hotels; the client reports RevPAR up 12% and occupancy up 9% year on year.",
      "Architected production RAG and multi-agent workflows with tenant isolation and permission-aware retrieval.",
      "Established LLM tracing and prompt management across all generative AI apps.",
    ],
    shipped: ["rms", "cova", "eye"],
  },
  {
    id: "sde1",
    company: "Aviara Labs",
    title: "Software Development Engineer I",
    date: "Aug 2024 – Apr 2026",
    place: "Noida",
    summary: "Grew from shipping features to owning AI components, backend services and production architecture.",
    points: [
      "Shipped ML and deep learning models, document processing, retrieval and generative AI features.",
      "Built NTPC's agentic RAG system, now live in production, with source-cited answers over 1,000+ documents.",
      "Built backend services, data pipelines, database schemas and APIs used across production platforms.",
      "Made development reproducible with Docker, Git, Azure, MLflow, DVC and CI/CD.",
    ],
    shipped: ["ntpc"],
  },
  {
    id: "rapid",
    company: "Rapid Autobots",
    title: "Associate AI Developer",
    date: "Jan 2024 – Jul 2024",
    place: "Kerala (remote)",
    summary: "Built a conversational AI platform for a drop-shipping e-commerce business.",
    points: [
      "Contextual AI workflows over product, order and customer data with OpenAI, LangChain and FastAPI.",
      "Backend integrations and automated reporting, containerised with Docker.",
    ],
  },
];
