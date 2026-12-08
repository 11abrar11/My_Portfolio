export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  tag: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    tag: "Discovery",
    description:
      "Clarify the problem statement, user context, constraints, and real bottlenecks before writing code.",
  },
  {
    step: "02",
    title: "PRD",
    tag: "Product Specs",
    description:
      "Define product scope, target roles, core workflows, and clear acceptance criteria.",
  },
  {
    step: "03",
    title: "TRD",
    tag: "Tech Stack",
    description:
      "Translate requirements into system architecture, service boundaries, data flows, and runtime choices.",
  },
  {
    step: "04",
    title: "App Flow & User Journeys",
    tag: "User Flows",
    description:
      "Map end-to-end user paths, state transitions, error paths, and edge cases.",
  },
  {
    step: "05",
    title: "UI/UX Spec",
    tag: "UI & Specs",
    description:
      "Shape clean interfaces, information hierarchy, component states, and responsive behavior.",
  },
  {
    step: "06",
    title: "Security & Auth",
    tag: "Auth & RLS",
    description:
      "Plan authentication, role-based access control (RBAC), Row-Level Security (RLS), and data isolation.",
  },
  {
    step: "07",
    title: "Database Schema",
    tag: "PostgreSQL & Vector",
    description:
      "Design relational tables, vector collections, indexes, constraints, and migrations upfront.",
  },
  {
    step: "08",
    title: "Implementation Plan",
    tag: "Sprint Plan",
    description:
      "Break work into small, verifiable milestones so each layer can be built and tested cleanly.",
  },
  {
    step: "09",
    title: "AI-Assisted Build",
    tag: "Gemini & Next.js",
    description:
      "Use AI coding workflows (including Gemini Spark) alongside disciplined engineering to ship fast without losing structure.",
  },
  {
    step: "10",
    title: "Test, Refine & Deploy",
    tag: "QA & Deploy",
    description:
      "Validate edge cases, fix regressions, optimize latency/costs, and deploy cleanly to production.",
  },
];
