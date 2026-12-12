import { cases, type CaseStudy } from "./cases";
import { projectCases } from "./projectCases";

export interface StackItem {
  name: string;
  /** Lower-case text to look for in a case study's `stack`, when the tool is written differently there. */
  match?: string;
}

export interface StackLayer {
  id: string;
  title: string;
  note: string;
  items: StackItem[];
}

const t = (name: string, match?: string): StackItem => ({ name, match });

/**
 * The stack drawn as the layers of a system, from what a caller touches down to what watches it all.
 * Rule: a tool is listed here only if it is in the `stack` of a case study (cases.ts or projectCases.ts).
 * Tools with no case study behind them go in `alsoUsed`.
 */
export const stackLayers: StackLayer[] = [
  {
    id: "api",
    title: "Interface & APIs",
    note: "What callers and other teams touch",
    items: [t("Python"), t("FastAPI"), t("Django"), t("TypeScript"), t("Node.js"), t("React")],
  },
  {
    id: "agents",
    title: "Agents & retrieval",
    note: "Planning, tools and finding the right text",
    items: [t("LangGraph"), t("LangChain"), t("MCP"), t("Tool calling"), t("Hybrid search"), t("Reranking", "rerank"), t("OCR")],
  },
  {
    id: "models",
    title: "Models",
    note: "Trained, tuned or called",
    items: [t("XGBoost"), t("Feature engineering"), t("ML pipelines"), t("Azure OpenAI"), t("Claude"), t("Gemini")],
  },
  {
    id: "data",
    title: "Data & storage",
    note: "Records, documents, vectors and queues",
    items: [t("PostgreSQL"), t("MongoDB"), t("Redis"), t("Qdrant"), t("SQLite FTS5"), t("S3"), t("Schema-per-tenant")],
  },
  {
    id: "platform",
    title: "Platform & delivery",
    note: "Where it runs and how it ships",
    items: [t("Docker"), t("Azure"), t("Terraform")],
  },
  {
    id: "observe",
    title: "Observability & evaluation",
    note: "Watches every layer above",
    items: [t("Langfuse", "langfuse"), t("LLM tracing"), t("Prompt management"), t("LLM evaluation"), t("Ragas"), t("MLflow"), t("Prometheus"), t("Grafana"), t("LangSmith")],
  },
];

/** Tools I have used that none of the case studies show. */
export const alsoUsed = ["PyTorch", "TensorFlow", "LlamaIndex", "Kubernetes", "GitHub Actions", "Airflow", "DVC", "C++", "JavaScript", "Linux"];

/** Every system with a case study: production work first, then personal projects. */
export const systems: CaseStudy[] = [...cases, ...projectCases];

export const usedIn = (item: StackItem): CaseStudy[] =>
  systems.filter((c) => c.stack.some((s) => (item.match ? s.toLowerCase().includes(item.match) : s.toLowerCase() === item.name.toLowerCase())));

/** The six tools that appear in the most case studies. Computed, so it cannot drift from the evidence. */
export const coreStack: string[] = stackLayers
  .flatMap((l) => l.items)
  .map((i) => ({ name: i.name, n: usedIn(i).length }))
  .sort((a, b) => b.n - a.n)
  .slice(0, 6)
  .map((x) => x.name);
