export type TechGroupId =
  | "languages-web"
  | "ai-llms-rag"
  | "db-storage-auth"
  | "ml-data"
  | "devops-ides";

export type FallbackIconKind =
  | "sql"
  | "api"
  | "ws"
  | "alembic"
  | "ai"
  | "llm"
  | "rag"
  | "mcp"
  | "groq"
  | "twilio"
  | "baileys"
  | "neon"
  | "rbac"
  | "rls"
  | "storage"
  | "dqn"
  | "xgboost"
  | "tree"
  | "svm"
  | "traffic"
  | "compose"
  | "antigravity"
  | "aistudio";

export interface TechSkill {
  name: string;
  logoUrl?: string;
  iconKind?: FallbackIconKind;
}

export interface TechCategoryGroup {
  id: TechGroupId;
  index: string;
  title: string;
  items: TechSkill[];
}

export const TECH_CATEGORIES: TechCategoryGroup[] = [
  {
    id: "languages-web",
    index: "01",
    title: "Languages & Core Web",
    items: [
      { name: "Python", logoUrl: "https://cdn.simpleicons.org/python/E2E8F0" },
      { name: "TypeScript", logoUrl: "https://cdn.simpleicons.org/typescript/E2E8F0" },
      { name: "SQL", iconKind: "sql" },
      { name: "HTML", logoUrl: "https://cdn.simpleicons.org/html5/E2E8F0" },
      { name: "CSS", logoUrl: "https://cdn.simpleicons.org/css/E2E8F0" },
      { name: "Next.js", logoUrl: "https://cdn.simpleicons.org/nextdotjs/E2E8F0" },
      { name: "FastAPI", logoUrl: "https://cdn.simpleicons.org/fastapi/E2E8F0" },
      { name: "REST APIs", iconKind: "api" },
      { name: "WebSockets", iconKind: "ws" },
      { name: "Streamlit", logoUrl: "https://cdn.simpleicons.org/streamlit/E2E8F0" },
      {
        name: "Netlify Serverless Functions",
        logoUrl: "https://cdn.simpleicons.org/netlify/E2E8F0",
      },
      { name: "Alembic", iconKind: "alembic" },
    ],
  },
  {
    id: "ai-llms-rag",
    index: "02",
    title: "AI, LLMs & Retrieval",
    items: [
      { name: "Generative AI", iconKind: "ai" },
      { name: "Large Language Models (LLMs)", iconKind: "llm" },
      { name: "Retrieval-Augmented Generation (RAG)", iconKind: "rag" },
      { name: "Qdrant", logoUrl: "https://cdn.simpleicons.org/qdrant/E2E8F0" },
      { name: "LangChain", logoUrl: "https://cdn.simpleicons.org/langchain/E2E8F0" },
      { name: "LangGraph", logoUrl: "https://cdn.simpleicons.org/langgraph/E2E8F0" },
      { name: "Model Context Protocol (MCP)", iconKind: "mcp" },
      {
        name: "Google Gemini",
        logoUrl: "https://cdn.simpleicons.org/googlegemini/E2E8F0",
      },
      { name: "Gemini Spark", iconKind: "ai" },
      { name: "Groq (Llama & Whisper)", iconKind: "groq" },
      {
        name: "Cloudflare Workers AI",
        logoUrl: "https://cdn.simpleicons.org/cloudflare/E2E8F0",
      },
      { name: "ElevenLabs", logoUrl: "https://cdn.simpleicons.org/elevenlabs/E2E8F0" },
      { name: "Twilio", iconKind: "twilio" },
      { name: "Baileys", iconKind: "baileys" },
    ],
  },
  {
    id: "db-storage-auth",
    index: "03",
    title: "Databases, Storage & Auth",
    items: [
      { name: "PostgreSQL", logoUrl: "https://cdn.simpleicons.org/postgresql/E2E8F0" },
      { name: "Neon (Serverless PostgreSQL)", iconKind: "neon" },
      { name: "Supabase Auth", logoUrl: "https://cdn.simpleicons.org/supabase/E2E8F0" },
      { name: "Role-Based Access Control (RBAC)", iconKind: "rbac" },
      { name: "Row-Level Security (RLS)", iconKind: "rls" },
      {
        name: "Cloudflare R2",
        logoUrl: "https://cdn.simpleicons.org/cloudflare/E2E8F0",
      },
      { name: "localStorage", iconKind: "storage" },
      { name: "IndexedDB", iconKind: "storage" },
    ],
  },
  {
    id: "ml-data",
    index: "04",
    title: "Machine Learning & Data",
    items: [
      { name: "PyTorch", logoUrl: "https://cdn.simpleicons.org/pytorch/E2E8F0" },
      { name: "Deep Q-Networks (DQN)", iconKind: "dqn" },
      {
        name: "Scikit-learn",
        logoUrl: "https://cdn.simpleicons.org/scikitlearn/E2E8F0",
      },
      { name: "XGBoost", iconKind: "xgboost" },
      { name: "Random Forest", iconKind: "tree" },
      { name: "Support Vector Machines (SVM)", iconKind: "svm" },
      { name: "Pandas", logoUrl: "https://cdn.simpleicons.org/pandas/E2E8F0" },
      { name: "NumPy", logoUrl: "https://cdn.simpleicons.org/numpy/E2E8F0" },
      { name: "SUMO", iconKind: "traffic" },
      { name: "TraCI", iconKind: "traffic" },
    ],
  },
  {
    id: "devops-ides",
    index: "05",
    title: "DevOps, Tooling & AI IDEs",
    items: [
      { name: "Docker", logoUrl: "https://cdn.simpleicons.org/docker/E2E8F0" },
      { name: "Docker Compose", iconKind: "compose" },
      { name: "Git", logoUrl: "https://cdn.simpleicons.org/git/E2E8F0" },
      { name: "GitHub", logoUrl: "https://cdn.simpleicons.org/github/E2E8F0" },
      { name: "Linux (Pop!_OS)", logoUrl: "https://cdn.simpleicons.org/linux/E2E8F0" },
      {
        name: "Android Studio (APK builds)",
        logoUrl: "https://cdn.simpleicons.org/androidstudio/E2E8F0",
      },
      { name: "Google Antigravity", iconKind: "antigravity" },
      { name: "Cursor", logoUrl: "https://cdn.simpleicons.org/cursor/E2E8F0" },
      { name: "Windsurf", logoUrl: "https://cdn.simpleicons.org/windsurf/E2E8F0" },
      { name: "Replit", logoUrl: "https://cdn.simpleicons.org/replit/E2E8F0" },
      { name: "Google AI Studio", iconKind: "aistudio" },
    ],
  },
];
