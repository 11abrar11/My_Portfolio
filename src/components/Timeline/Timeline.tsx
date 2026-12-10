"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, Briefcase, GraduationCap } from "lucide-react";
import {
  EDUCATION_LIST,
  VERIFIED_CREDENTIALS,
  WORK_EXPERIENCE,
} from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackFillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current || !stageRef.current || !trackFillRef.current) return;

        gsap.set(trackFillRef.current, { scaleY: 0, transformOrigin: "top" });

        const tween = gsap.to(trackFillRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      // Mobile-only (< 1024px): keep vertical track progress + staggered reveals smooth without altering desktop
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        if (trackWrapRef.current && trackFillRef.current) {
          gsap.set(trackFillRef.current, { scaleY: 0, transformOrigin: "top" });
          gsap.to(trackFillRef.current, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackWrapRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.35,
            },
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>(
          ".exp-card, .exp-edu-card, .exp-cred-card",
          sectionRef.current
        );
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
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
    <section ref={sectionRef} id="experience" className="exp-section">
      <div ref={stageRef} className="exp-stage">
        <div className="exp-container">
          <div className="exp-header">
            <div>
              <span className="exp-label">
                05 / Experience, Education &amp; Credentials
              </span>
              <h2 className="exp-title">Track Record</h2>
            </div>
            <p className="exp-subtitle">
              Applied AI &amp; full-stack internships backed by a B.Tech CSE foundation and verified industry credentials.
            </p>
          </div>

          <div className="exp-two-col">
            {/* Left Column: Work Experience with GSAP-drawn 1px track */}
            <div className="exp-col">
              <div className="exp-col-heading">
                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                <h3>Work Experience</h3>
              </div>

              <div ref={trackWrapRef} className="exp-track-wrap">
                <div className="exp-track-base" aria-hidden="true" />
                <div
                  ref={trackFillRef}
                  className="exp-track-fill"
                  aria-hidden="true"
                />

                <div className="exp-cards-stack">
                  {WORK_EXPERIENCE.map((job) => (
                    <article key={job.id} className="exp-card">
                      <span className="exp-track-node" aria-hidden="true" />
                      <div className="exp-card-top">
                        <span className="exp-period">{job.period}</span>
                        <div className="exp-company-badge" title={job.company}>
                          <Image
                            src={job.logoSrc}
                            alt={job.logoAlt}
                            width={108}
                            height={36}
                            className={`exp-company-logo ${
                              job.badgeSuffix ? "is-compact" : "is-full"
                            }`}
                          />
                          {job.badgeSuffix ? (
                            <span className="exp-company-suffix">{job.badgeSuffix}</span>
                          ) : (
                            <span className="sr-only">{job.company}</span>
                          )}
                        </div>
                      </div>
                      <h4 className="exp-role">{job.role}</h4>

                      <ul className="exp-highlights">
                        {job.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <div className="exp-stack-pills">
                        {job.stack.map((tech) => (
                          <span key={tech} className="exp-stack-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Education + 3-Card Verified Credentials Row */}
            <div className="exp-col">
              <div className="exp-col-heading">
                <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                <h3>Education</h3>
              </div>

              <div className="exp-edu-stack">
                {EDUCATION_LIST.map((edu) => (
                  <article key={edu.id} className="exp-edu-card">
                    <div className="exp-edu-logo-wrap">
                      <Image
                        src={edu.logoSrc}
                        alt={edu.logoAlt}
                        width={44}
                        height={44}
                        className="exp-edu-logo"
                      />
                    </div>
                    <div className="exp-edu-content">
                      <div className="exp-edu-top">
                        <span className="exp-period">{edu.period}</span>
                        <span className="exp-metric-pill">{edu.metric}</span>
                      </div>
                      <h4 className="exp-edu-degree">{edu.degree}</h4>
                      <p className="exp-edu-inst">{edu.institution}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="exp-col-heading exp-cred-heading">
                <Award className="w-3.5 h-3.5 text-blue-600" />
                <h3>Verified Credentials</h3>
              </div>

              <div className="exp-cred-grid">
                {VERIFIED_CREDENTIALS.map((cred) => {
                  const cardContent = (
                    <>
                      <div className="exp-cred-top">
                        <div className="exp-cred-logo-wrap">
                          <Image
                            src={cred.logoSrc}
                            alt={cred.logoAlt}
                            width={48}
                            height={24}
                            className={`exp-cred-logo ${
                              cred.issuer === "IBM" ? "is-wide" : "is-square"
                            }`}
                          />
                        </div>
                        <span className="exp-cred-issuer-wrap">
                          <span className="exp-cred-issuer">{cred.issuer}</span>
                          {cred.verifyUrl && (
                            <ArrowUpRight className="exp-cred-arrow" aria-hidden="true" />
                          )}
                        </span>
                      </div>

                      <h4 className="exp-cred-title">{cred.title}</h4>

                      <div className="exp-cred-badge">
                        <span className="exp-cred-badge-label">
                          {cred.detailLabel}
                        </span>
                        <span className="exp-cred-badge-value">
                          {cred.detailValue}
                        </span>
                      </div>
                    </>
                  );

                  if (cred.verifyUrl) {
                    return (
                      <a
                        key={cred.id}
                        href={cred.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verify ${cred.title} on Coursera (opens in a new tab)`}
                        className="exp-cred-card is-link"
                      >
                        {cardContent}
                      </a>
                    );
                  }

                  return (
                    <article key={cred.id} className="exp-cred-card">
                      {cardContent}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
