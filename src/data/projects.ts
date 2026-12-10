export type ProjectStatus = "Live" | "Completed" | "Ongoing";

export interface ProjectMetric {
  label: string;
  detail: string;
}

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  date: string;
  status: ProjectStatus;
  thumbnail: string;
  summary: string;
  metricBadge: string;
  overview: string;
  metrics: ProjectMetric[];
  archNodes: [string, string, string, string];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const DEFAULT_GITHUB_URL = "https://github.com/11abrar11";

export const PROJECTS: ProjectData[] = [
  {
    id: "studiospark",
    title: "StudioSpark",
    category: "Serverless AI Creative Studio",
    date: "Dec 2026",
    status: "Live",
    thumbnail: "/projects/studiospark.jpg",
    summary:
      "Serverless AI YouTube Creative Studio turning a creator brief into 5 titles, SEO metadata, and 3 AI thumbnails with canvas editing & ZIP export at zero GPU cost.",
    metricBadge: "Zero GPU / Server Cost",
    overview:
      "Built a full-featured serverless AI YouTube Creative Studio running on Netlify Functions, Google Gemini, and Cloudflare Workers AI. From a single creator brief, StudioSpark generates 5 click-worthy titles, descriptions, hashtags, SEO keywords, pinned comments, and 3 custom AI thumbnails with interactive HTML5 canvas editing and client-side ZIP export, backed by localStorage and IndexedDB.",
    metrics: [
      { label: "Output Package", detail: "5 titles, SEO kit & 3 AI thumbnails" },
      { label: "Infrastructure", detail: "Zero GPU or always-on server cost" },
      { label: "Workspace", detail: "In-browser canvas editor + ZIP export" },
    ],
    archNodes: [
      "Creator Brief UI",
      "Netlify Functions",
      "Gemini + CF Workers AI",
      "Canvas + ZIP Export",
    ],
    tech: [
      "TypeScript",
      "Netlify Functions",
      "Google Gemini",
      "Cloudflare Workers AI",
      "IndexedDB",
      "HTML5 Canvas",
    ],
    liveUrl: "https://studiospark.netlify.app",
  },
  {
    id: "ai-voice-agent",
    title: "AI Voice Agent",
    category: "Real-Time Conversational Voice System",
    date: "Jul – Aug 2026",
    status: "Completed",
    thumbnail: "/projects/ai-voice-agent.jpg",
    summary:
      "Sub-2s conversational phone AI cutting LLM prompt tokens by 70% (5,000 → 1,500) with OTP verification and idempotent Neon PostgreSQL lead upserts.",
    metricBadge: "70% Token Reduction · <2s Latency",
    overview:
      "Engineered a real-time inbound/outbound conversational phone system integrating Twilio WebSockets, Groq Whisper speech-to-text, Groq Llama reasoning, Qdrant semantic retrieval, and ElevenLabs neural TTS inside FastAPI and Docker. Refactored oversized prompts from 5,000 down to 1,500 tokens, added OTP email/phone verification, and implemented idempotent Neon upserts to prevent duplicate leads.",
    metrics: [
      { label: "Prompt Efficiency", detail: "70% reduction (5,000 → 1,500 tokens)" },
      { label: "Latency", detail: "<2s conversational (3–4s backend-assisted)" },
      { label: "Data Integrity", detail: "OTP verification + idempotent Neon upserts" },
    ],
    archNodes: [
      "Twilio WebSockets",
      "Groq Whisper STT",
      "Groq Llama + Qdrant",
      "ElevenLabs + Neon DB",
    ],
    tech: [
      "FastAPI",
      "Neon (PostgreSQL)",
      "Qdrant",
      "Groq Llama",
      "Groq Whisper",
      "ElevenLabs",
      "Twilio",
      "WebSockets",
      "Docker",
    ],
  },
  {
    id: "whatsapp-ai-assistant",
    title: "WhatsApp AI Business Assistant",
    category: "Enterprise RAG on Messaging Rails",
    date: "Jun – Jul 2026",
    status: "Completed",
    thumbnail: "/projects/whatsapp-ai-assistant.jpg",
    summary:
      "Production WhatsApp automation agent running hybrid semantic + keyword RAG over 7 company docs with 4 automated workflows and <2s reply latency.",
    metricBadge: "<2s Reply · 4 Workflows",
    overview:
      "Built an automated WhatsApp business assistant using Baileys, Python, FastAPI, PostgreSQL, Qdrant, Google Gemini Embeddings, and Groq LLMs. Combined semantic vector search with keyword retrieval across 7 indexed company documents to power 4 automated business workflows—achieving sub-2-second response latency validated across 10+ test conversations with 5 users.",
    metrics: [
      { label: "Hybrid RAG", detail: "Semantic + keyword search over 7 docs" },
      { label: "Response Time", detail: "<2s end-to-end reply latency" },
      { label: "Validation", detail: "4 workflows tested across 10+ conversations (5 users)" },
    ],
    archNodes: [
      "Baileys WhatsApp",
      "FastAPI Service",
      "Gemini + Qdrant RAG",
      "Groq LLM + Postgres",
    ],
    tech: [
      "Baileys",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Qdrant",
      "Google Gemini",
      "Groq",
    ],
  },
  {
    id: "pp5-workflow-portal",
    title: "PP5 Creative Production & Workflow Management Portal",
    category: "Multi-Tenant Agency Operations Platform",
    date: "Sep 2026 – Present",
    status: "Ongoing",
    thumbnail: "/projects/pp5-workflow-portal.jpg",
    summary:
      "Multi-tenant agency platform with 8 organizational roles, RBAC + Row-Level Security (RLS), request lifecycles, QA reviews, R2 file workflows, and time tracking.",
    metricBadge: "8 Roles · RBAC + RLS",
    overview:
      "Architecting and building PP5 Media Solutions' internal and client-facing production platform across Next.js, TypeScript, Python, FastAPI, PostgreSQL, Supabase Auth, Cloudflare R2, Docker, and Alembic. Implements strict tenant isolation via RBAC and PostgreSQL Row-Level Security (RLS) across 8 organizational roles, structured request lifecycles, QA review gates, R2 asset storage, and time tracking.",
    metrics: [
      { label: "Access Control", detail: "8 organizational roles with RBAC + RLS" },
      { label: "Core Modules", detail: "Request lifecycles, QA reviews & time tracking" },
      { label: "Storage & Infra", detail: "Cloudflare R2 + Docker + Alembic migrations" },
    ],
    archNodes: [
      "Next.js + TS UI",
      "Supabase Auth (RLS)",
      "FastAPI + Alembic",
      "PostgreSQL + CF R2",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Cloudflare R2",
      "Docker",
      "Alembic",
    ],
  },
  {
    id: "pp5-client-acquisition",
    title: "PP5 International Client Acquisition Automation",
    category: "Outbound Outreach Engine",
    date: "Oct 2026",
    status: "Completed",
    thumbnail: "/projects/pp5-client-acquisition.jpg",
    summary:
      "Python & Streamlit SMTP outreach pipeline processing CSV prospect lists into personalized HTML emails with email-keyed duplicate prevention.",
    metricBadge: "Email-Keyed Deduplication",
    overview:
      "Developed an international client outreach automation tool at PP5 Media Solutions using Python, Streamlit, and SMTP. Ingests structured CSV prospect pipelines, formats clean HTML outreach emails, and enforces email-keyed duplicate detection to prevent repeated sends across campaigns.",
    metrics: [
      { label: "Pipeline", detail: "CSV prospect ingestion → HTML SMTP dispatch" },
      { label: "Safety Guard", detail: "Email-keyed duplicate send prevention" },
      { label: "Operator UI", detail: "Interactive Streamlit campaign dashboard" },
    ],
    archNodes: [
      "CSV Prospect Feed",
      "Duplicate Filter",
      "Streamlit Console",
      "HTML SMTP Engine",
    ],
    tech: ["Python", "Streamlit", "SMTP", "CSV Pipelines", "HTML Email"],
  },
  {
    id: "pp5-bridge-mcp",
    title: "PP5 Bridge – Research-to-Outreach Automation",
    category: "MCP Prospecting Workflow",
    date: "Nov 2026",
    status: "Completed",
    thumbnail: "/projects/pp5-bridge-mcp.jpg",
    summary:
      "Local Model Context Protocol (MCP) workflow connecting ChatGPT and Gemini prospect research directly into the Streamlit outreach pipeline.",
    metricBadge: "Local MCP Integration",
    overview:
      "Built a local Model Context Protocol (MCP) bridge eliminating manual copy-paste between AI prospect research sessions (ChatGPT / Google Gemini) and PP5's Streamlit outbound email tool, validating and formatting prospect records directly into the campaign pipeline.",
    metrics: [
      { label: "Protocol", detail: "Custom local MCP tool server" },
      { label: "AI Clients", detail: "Bridges ChatGPT & Gemini prospect research" },
      { label: "Outcome", detail: "Zero manual export to Streamlit outreach app" },
    ],
    archNodes: [
      "ChatGPT / Gemini",
      "Local MCP Server",
      "Schema Validator",
      "Streamlit Outreach",
    ],
    tech: ["MCP", "Python", "Streamlit", "Google Gemini", "ChatGPT"],
  },
  {
    id: "pp5-website",
    title: "PP5 Media Solutions Website",
    category: "Production Agency Web Presence",
    date: "Jul 2026",
    status: "Live",
    thumbnail: "/projects/pp5-website.jpg",
    summary:
      "Built and deployed the official agency website with Next.js, TypeScript, EmailJS, and Netlify—indexed on Google and Brave Search.",
    metricBadge: "Google & Brave Indexed",
    overview:
      "Designed, developed, and shipped the production website for PP5 Media Solutions using Next.js, TypeScript, EmailJS contact workflows, and Netlify hosting with technical SEO metadata indexed on both Google and Brave Search.",
    metrics: [
      { label: "Search Presence", detail: "Indexed on Google & Brave Search" },
      { label: "Lead Capture", detail: "Client-side EmailJS inquiry pipeline" },
      { label: "Deployment", detail: "Production hosted on Netlify" },
    ],
    archNodes: [
      "Next.js App Router",
      "TypeScript UI",
      "EmailJS Inquiries",
      "Netlify + SEO",
    ],
    tech: ["Next.js", "TypeScript", "EmailJS", "Netlify", "SEO"],
  },
  {
    id: "personal-portfolio",
    title: "Personal Engineering Portfolio",
    category: "Interactive 7-Section Showcase",
    date: "Jun 2026",
    status: "Live",
    thumbnail: "/projects/personal-portfolio.jpg",
    summary:
      "High-craft 60fps portfolio combining Next.js 16, GSAP ScrollTrigger, Framer Motion, Lenis smooth scroll, and a live Gemini 3.5 Flash Lite AI Interview.",
    metricBadge: "60fps GSAP + Gemini 3.5",
    overview:
      "Engineered mohammedabrarhussain.com from scratch using Next.js, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, Framer Motion, Lenis smooth scroll, and a server-side Gemini 3.5 Flash Lite Route Handler grounded on verified engineering specs.",
    metrics: [
      { label: "Architecture", detail: "7-section alternating color rhythm" },
      { label: "AI Backend", detail: "Multi-turn Gemini 3.5 Flash Lite Route Handler" },
      { label: "Motion Engine", detail: "Lenis + GSAP ScrollTrigger at 60fps" },
    ],
    archNodes: [
      "Next.js 16 + TS",
      "Lenis + GSAP Sync",
      "Framer Motion UI",
      "Gemini 3.5 Route",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "Google Gemini",
    ],
    liveUrl: "https://www.mohammedabrarhussain.com",
  },
  {
    id: "chatgpt-chrome-extension",
    title: "ChatGPT Conversation Chrome Extension",
    category: "Browser Productivity Extension",
    date: "Nov 2026",
    status: "Completed",
    thumbnail: "/projects/chatgpt-chrome-extension.jpg",
    summary:
      "AI-assisted Chrome extension built to streamline navigation, organization, and repetitive workflows inside long ChatGPT conversations.",
    metricBadge: "Browser Workflow Tool",
    overview:
      "Built a lightweight Chrome extension streamlining ChatGPT conversation workflows—helping navigate long threads and organize multi-turn prompt sessions directly inside the browser.",
    metrics: [
      { label: "Runtime", detail: "Manifest V3 browser extension" },
      { label: "Purpose", detail: "Faster ChatGPT thread & prompt navigation" },
      { label: "Build Style", detail: "AI-assisted rapid iteration & testing" },
    ],
    archNodes: [
      "ChatGPT DOM",
      "Content Script",
      "Extension Popup",
      "Chrome Storage",
    ],
    tech: ["TypeScript", "JavaScript", "Chrome Extension API", "HTML/CSS"],
  },
  {
    id: "startup-success-prediction",
    title: "Startup Success Prediction",
    category: "Supervised ML & Team Capstone",
    date: "Apr – May 2026",
    status: "Completed",
    thumbnail: "/projects/startup-success-prediction.jpg",
    summary:
      "Led a 5-intern team at Prinston Smart Engineers modeling ~900 U.S. Kaggle startup records across XGBoost, Random Forest, and SVM with Streamlit.",
    metricBadge: "5-Intern Team · ~900 Records",
    overview:
      "Team lead for a 5-intern Data Science internship project at Prinston Smart Engineers. Built Python data cleaning and feature preprocessing pipelines over ~900 U.S. startup records from Kaggle, benchmarked XGBoost, Random Forest, and SVM classifiers, and co-developed an interactive Streamlit prediction app.",
    metrics: [
      { label: "Leadership", detail: "Led 5-intern engineering team" },
      { label: "Dataset", detail: "~900 U.S. Kaggle startup records" },
      { label: "Models", detail: "XGBoost, Random Forest & SVM in Streamlit" },
    ],
    archNodes: [
      "Kaggle CSV (~900)",
      "Python Pipeline",
      "XGBoost / RF / SVM",
      "Streamlit App",
    ],
    tech: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "SVM",
      "Streamlit",
    ],
  },
  {
    id: "traffic-signal-dqn",
    title: "Intelligent Traffic Signal Control Simulator",
    category: "Deep Reinforcement Learning",
    date: "Dec 2025 – Jan 2026",
    status: "Completed",
    thumbnail: "/projects/traffic-signal-dqn.jpg",
    summary:
      "PyTorch Deep Q-Network (DQN) traffic controller benchmarked against rule-based timing in SUMO/TraCI with emergency-vehicle prioritization.",
    metricBadge: "PyTorch DQN + SUMO/TraCI",
    overview:
      "Designed and simulated an adaptive traffic signal controller using PyTorch Deep Q-Networks (DQN) integrated with SUMO and TraCI. Benchmarked learned signal policies against fixed rule-based controllers inside a Streamlit visualization dashboard featuring emergency-vehicle preemption.",
    metrics: [
      { label: "RL Policy", detail: "PyTorch DQN vs. rule-based baseline" },
      { label: "Simulation", detail: "Live traffic microsimulation in SUMO/TraCI" },
      { label: "Safety Feature", detail: "Emergency-vehicle priority handling" },
    ],
    archNodes: [
      "SUMO Road Network",
      "TraCI Telemetry",
      "PyTorch DQN Agent",
      "Streamlit Monitor",
    ],
    tech: ["Python", "PyTorch", "DQN", "SUMO", "TraCI", "Streamlit"],
  },
  {
    id: "online-course-prediction",
    title: "Online Course Prediction",
    category: "Containerized ML Inference Service",
    date: "Nov 2025",
    status: "Completed",
    thumbnail: "/projects/online-course-prediction.jpg",
    summary:
      "Supervised ML classification service (XGBoost & SVM) wrapped in a FastAPI inference.py endpoint and packaged cleanly in Docker.",
    metricBadge: "FastAPI + Docker Inference",
    overview:
      "Built and containerized an end-to-end supervised machine learning service predicting online course completion outcomes. Trained and compared XGBoost and SVM models, exposed predictions via a dedicated FastAPI inference.py service, and packaged the runtime in Docker.",
    metrics: [
      { label: "Models", detail: "Supervised XGBoost & SVM classifiers" },
      { label: "Serving", detail: "Typed FastAPI inference.py API" },
      { label: "Packaging", detail: "Reproducible Docker container" },
    ],
    archNodes: [
      "Course Features",
      "XGBoost / SVM",
      "FastAPI inference.py",
      "Docker Container",
    ],
    tech: ["Python", "XGBoost", "SVM", "Scikit-learn", "FastAPI", "Docker"],
  },
];
