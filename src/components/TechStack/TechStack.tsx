"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Box,
  BrainCircuit,
  Cpu,
  Database,
  GitBranch,
  GitFork,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  MessageSquare,
  Network,
  Route,
  Server,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";
import { FallbackIconKind, TECH_CATEGORIES, TechSkill } from "@/data/tech-stack";

gsap.registerPlugin(ScrollTrigger);

function renderFallbackIcon(kind?: FallbackIconKind) {
  const cls = "w-4 h-4 text-slate-200";
  switch (kind) {
    case "sql":
    case "neon":
      return <Database className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "api":
      return <Webhook className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "ws":
      return <Activity className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "alembic":
      return <GitBranch className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "ai":
    case "antigravity":
    case "aistudio":
      return <Sparkles className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "llm":
    case "dqn":
      return <BrainCircuit className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "rag":
      return <Layers className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "mcp":
      return <Workflow className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "groq":
      return <Cpu className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "twilio":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="9.2" cy="9.2" r="1.5" fill="currentColor" />
          <circle cx="14.8" cy="9.2" r="1.5" fill="currentColor" />
          <circle cx="9.2" cy="14.8" r="1.5" fill="currentColor" />
          <circle cx="14.8" cy="14.8" r="1.5" fill="currentColor" />
        </svg>
      );
    case "baileys":
      return <MessageSquare className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "rbac":
      return <KeyRound className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "rls":
      return <Lock className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "storage":
      return <HardDrive className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "xgboost":
    case "tree":
      return <GitFork className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "svm":
      return <Network className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "traffic":
      return <Route className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "compose":
      return <Box className={cls} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Server className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function TechIcon({ skill }: { skill: TechSkill }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (skill.iconKind) {
    return renderFallbackIcon(skill.iconKind);
  }

  if (!skill.logoUrl || imgFailed) {
    return <Terminal className="w-4 h-4 text-slate-200" aria-hidden="true" />;
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={skill.logoUrl}
      alt=""
      width={16}
      height={16}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className="tech-chip-img"
    />
  );
}

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const topCategories = TECH_CATEGORIES.slice(0, 2);
  const bottomCategories = TECH_CATEGORIES.slice(2, 5);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Mobile-only card entrance choreography; desktop >= 1024px untouched
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".tech-group-card", sectionRef.current);
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 22, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.52,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="tech-stack" className="tech-section">
      <div className="tech-stage">
        <div className="tech-container">
          <div className="tech-header">
            <span className="tech-label">04 / Core Toolkit &amp; Architecture</span>
            <h2 className="tech-title">Engineering Tech Stack</h2>
          </div>

          <div className="tech-bento">
            <div className="tech-bento-top">
              {topCategories.map((cat) => (
                <div key={cat.id} className="tech-group-card">
                  <div className="tech-group-head">
                    <span className="tech-group-num">{cat.index}</span>
                    <h3 className="tech-group-name">{cat.title}</h3>
                    <span className="tech-group-count">{cat.items.length}</span>
                  </div>

                  <div className="tech-chip-list">
                    {cat.items.map((skill) => (
                      <div key={skill.name} className="tech-chip">
                        <span className="tech-chip-icon">
                          <TechIcon skill={skill} />
                        </span>
                        <span className="tech-chip-label">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="tech-bento-bottom">
              {bottomCategories.map((cat) => (
                <div key={cat.id} className="tech-group-card">
                  <div className="tech-group-head">
                    <span className="tech-group-num">{cat.index}</span>
                    <h3 className="tech-group-name">{cat.title}</h3>
                    <span className="tech-group-count">{cat.items.length}</span>
                  </div>

                  <div className="tech-chip-list">
                    {cat.items.map((skill) => (
                      <div key={skill.name} className="tech-chip">
                        <span className="tech-chip-icon">
                          <TechIcon skill={skill} />
                        </span>
                        <span className="tech-chip-label">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
