/**
 * AI Interview — Suggested prompts and verified opening introduction.
 */

export interface SuggestedPrompt {
  id: string;
  question: string;
  category: "technical" | "process" | "project" | "career";
}

export const INTRO_GREETING =
  `Hi, I'm **Abrar AI** — trained on Mohammed Abrar Hussain's verified engineering work across **PP5 Media Solutions**, **Prinston Smart Engineers**, and **12 core engineering projects**.\n\nAsk me anything about my architecture decisions (from **StudioSpark** and the **AI Voice Agent** to the **PP5 Portal**), my 10-step PRD-to-deployment workflow, or what roles I'm targeting.`;

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: "voice-agent-70-percent",
    question: "How did you cut Voice Agent prompts by 70%?",
    category: "technical",
  },
  {
    id: "prd-to-deployment",
    question: "Walk me through your PRD-to-deployment workflow",
    category: "process",
  },
  {
    id: "studiospark-and-pp5",
    question: "Tell me about StudioSpark and PP5 Portal",
    category: "project",
  },
  {
    id: "target-roles",
    question: "What roles are you targeting after B.Tech CSE?",
    category: "career",
  },
];
