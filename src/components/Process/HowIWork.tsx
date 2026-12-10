"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";

gsap.registerPlugin(ScrollTrigger);

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function HowIWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const serpentineSvgRef = useRef<SVGSVGElement>(null);
  const serpentineTrackRef = useRef<SVGPathElement>(null);
  const serpentineGlowRef = useRef<SVGPathElement>(null);
  const serpentineHeadRef = useRef<SVGPathElement>(null);

  const stepNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepBodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const inlineWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inlineFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inlineHeadRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current || !flowRef.current) return;

        const nodes = stepNodeRefs.current;
        const bodies = stepBodyRefs.current;
        const numbers = numberRefs.current;
        let serpentineLength = 0;
        let isDisposed = false;

        const syncSerpentineGeometry = () => {
          const flow = flowRef.current;
          const svg = serpentineSvgRef.current;
          const track = serpentineTrackRef.current;
          const glow = serpentineGlowRef.current;
          const head = serpentineHeadRef.current;
          const node5 = nodes[4];
          const node6 = nodes[5];
          const num5 = numbers[4];
          const num6 = numbers[5];

          if (
            !flow ||
            !svg ||
            !track ||
            !glow ||
            !head ||
            !node5 ||
            !node6 ||
            !num5 ||
            !num6
          )
            return;

          const flowRect = flow.getBoundingClientRect();
          if (flowRect.width === 0 || flowRect.height === 0) return;

          const w = Math.round(flowRect.width);
          const h = Math.round(flowRect.height);

          const rNode5 = node5.getBoundingClientRect();
          const rNode6 = node6.getBoundingClientRect();
          const rNum5 = num5.getBoundingClientRect();
          const rNum6 = num6.getBoundingClientRect();
          const rRow1 = row1Ref.current?.getBoundingClientRect() ?? rNode5;
          const rRow2 = row2Ref.current?.getBoundingClientRect() ?? rNode6;

          const x1 = rNum5.right - flowRect.left + 12;
          const y1 = rNum5.top + rNum5.height / 2 - flowRect.top;
          const x2 = rNum6.left - flowRect.left - 10;
          const y2 = rNum6.top + rNum6.height / 2 - flowRect.top;

          const gxR = Math.min(w - 6, rNode5.right - flowRect.left + 20);
          const gxL = Math.max(6, rNode6.left - flowRect.left - 22);
          // Center horizontal return bar halfway between Row 1's tallest bottom and Row 2's top
          const midY = (rRow1.bottom + rRow2.top) / 2 - flowRect.top;
          const r = 10;

          const pathD = [
            `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
            `L ${(gxR - r).toFixed(1)} ${y1.toFixed(1)}`,
            `Q ${gxR.toFixed(1)} ${y1.toFixed(1)} ${gxR.toFixed(1)} ${(y1 + r).toFixed(1)}`,
            `L ${gxR.toFixed(1)} ${(midY - r).toFixed(1)}`,
            `Q ${gxR.toFixed(1)} ${midY.toFixed(1)} ${(gxR - r).toFixed(1)} ${midY.toFixed(1)}`,
            `L ${(gxL + r).toFixed(1)} ${midY.toFixed(1)}`,
            `Q ${gxL.toFixed(1)} ${midY.toFixed(1)} ${gxL.toFixed(1)} ${(midY + r).toFixed(1)}`,
            `L ${gxL.toFixed(1)} ${(y2 - r).toFixed(1)}`,
            `Q ${gxL.toFixed(1)} ${y2.toFixed(1)} ${(gxL + r).toFixed(1)} ${y2.toFixed(1)}`,
            `L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          ].join(" ");

          const headD = `M ${(x2 - 5.5).toFixed(1)} ${(y2 - 4.5).toFixed(1)} L ${x2.toFixed(
            1
          )} ${y2.toFixed(1)} L ${(x2 - 5.5).toFixed(1)} ${(y2 + 4.5).toFixed(1)}`;

          svg.setAttribute("width", String(w));
          svg.setAttribute("height", String(h));
          svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
          track.setAttribute("d", pathD);
          glow.setAttribute("d", pathD);
          head.setAttribute("d", headD);

          serpentineLength = glow.getTotalLength();
          gsap.set(glow, {
            strokeDasharray: serpentineLength,
          });
        };

        const updateVisualState = (floatStep: number) => {
          // Step 01 is always visible at rest; Steps 02..10 start invisible (opacity: 0)
          if (nodes[0]) {
            gsap.set(nodes[0], { opacity: 1 });
          }

          for (let k = 0; k < 9; k++) {
            // Segment k spans floatStep in [k, k + 1]:
            //   0.00 -> 0.68 : Arrow k draws and glows toward Step k+2
            //   0.60 -> 1.00 : Step k+2 fades in; only body lifts so number/arrow rows stay level
            const seg = clamp01(floatStep - k);
            const arrowP = clamp01(seg / 0.68);
            const stepAlpha = clamp01((seg - 0.6) / 0.4);
            const headAlpha = clamp01((arrowP - 0.55) / 0.35);

            const targetNode = nodes[k + 1];
            const targetBody = bodies[k + 1];
            if (targetNode) {
              gsap.set(targetNode, { opacity: stepAlpha });
            }
            if (targetBody) {
              gsap.set(targetBody, { y: (1 - stepAlpha) * 10 });
            }

            if (k === 4) {
              const track = serpentineTrackRef.current;
              const glow = serpentineGlowRef.current;
              const head = serpentineHeadRef.current;

              if (track) {
                gsap.set(track, { opacity: seg > 0.01 ? 0.38 : 0 });
              }
              if (glow && serpentineLength > 0) {
                gsap.set(glow, {
                  opacity: arrowP > 0.01 ? 1 : 0,
                  strokeDashoffset: serpentineLength * (1 - arrowP),
                });
              }
              if (head) {
                gsap.set(head, { opacity: headAlpha });
              }
              continue;
            }

            const wrap = inlineWrapRefs.current[k];
            const fill = inlineFillRefs.current[k];
            const head = inlineHeadRefs.current[k];

            if (wrap) {
              gsap.set(wrap, { opacity: clamp01(seg / 0.1) });
            }
            if (fill) {
              gsap.set(fill, { scaleX: arrowP });
            }
            if (head) {
              gsap.set(head, { opacity: 0.2 + headAlpha * 0.8 });
            }
          }
        };

        syncSerpentineGeometry();
        const proxy = { step: 0 };
        updateVisualState(0);

        if (typeof document !== "undefined" && document.fonts?.ready) {
          void document.fonts.ready.then(() => {
            if (isDisposed) return;
            syncSerpentineGeometry();
            updateVisualState(proxy.step);
          });
        }

        const resizeObserver = new ResizeObserver(() => {
          syncSerpentineGeometry();
          updateVisualState(proxy.step);
        });
        resizeObserver.observe(flowRef.current);

        const tween = gsap.to(proxy, {
          step: PROCESS_STEPS.length - 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
          },
          onUpdate: () => {
            updateVisualState(proxy.step);
          },
        });

        return () => {
          isDisposed = true;
          resizeObserver.disconnect();
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      // Mobile-only (< 1024px): keep 01 visible and light up glowing arrows + cards smoothly on scroll
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(
          ".process-mobile-item",
          sectionRef.current
        );

        items.forEach((item, idx) => {
          const card = item.querySelector<HTMLElement>(".process-step-col");
          const prevArrow =
            idx > 0
              ? items[idx - 1].querySelector<HTMLElement>(".process-mobile-arrow")
              : null;

          if (!card || idx === 0) return;

          gsap.set(card, { opacity: 0, y: 18 });
          if (prevArrow) {
            gsap.set(prevArrow, { opacity: 0.2, scaleY: 0.5, transformOrigin: "top center" });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          });

          if (prevArrow) {
            tl.to(prevArrow, {
              opacity: 1,
              scaleY: 1,
              duration: 0.28,
              ease: "power2.out",
            });
          }

          tl.to(
            card,
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
            },
            prevArrow ? "-=0.08" : 0
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const row1 = PROCESS_STEPS.slice(0, 5);
  const row2 = PROCESS_STEPS.slice(5, 10);

  return (
    <section ref={sectionRef} id="process" className="process-section">
      {/* Desktop CSS sticky 100vh stage (NO GSAP pin conflicts) */}
      <div className="process-stage">
        <div className="process-warm-glow" aria-hidden="true" />
        <div className="process-grid-bg" aria-hidden="true" />

        <div className="process-inner">
          <div className="process-header">
            <span className="process-label">METHODOLOGY • 10-STEP LIFECYCLE</span>
            <h2 className="process-title">
              <span className="process-title-num">06 /</span> HOW I WORK
            </h2>
            <p className="process-subtitle">
              Documentation-driven engineering lifecycle from initial discovery to live deployment.
            </p>
          </div>

          {/* Desktop 2-Row Architectural Serpentine Flow */}
          <div ref={flowRef} className="process-desktop-flow">
            {/* Serpentine wrap SVG overlay (right of 05 -> left of 06) */}
            <svg
              ref={serpentineSvgRef}
              className="process-serpentine-overlay"
              aria-hidden="true"
            >
              <path ref={serpentineTrackRef} d="" className="process-arrow-track" />
              <path ref={serpentineGlowRef} d="" className="process-arrow-glow" />
              <path ref={serpentineHeadRef} d="" className="process-arrow-head" />
            </svg>

            {/* Row 1: 01 -> 05 */}
            <div ref={row1Ref} className="process-row">
              {row1.map((item, idx) => (
                <div
                  key={item.step}
                  ref={(el) => {
                    stepNodeRefs.current[idx] = el;
                  }}
                  className={`process-step-col ${idx === 0 ? "is-first" : "is-hidden-step"}`}
                >
                  <div className="process-num-row">
                    <span
                      ref={(el) => {
                        numberRefs.current[idx] = el;
                      }}
                      className="process-step-num"
                    >
                      {item.step}
                    </span>

                    {idx < row1.length - 1 && (
                      <div
                        ref={(el) => {
                          inlineWrapRefs.current[idx] = el;
                        }}
                        className="process-inline-arrow"
                        aria-hidden="true"
                      >
                        <div className="process-inline-track">
                          <div
                            ref={(el) => {
                              inlineFillRefs.current[idx] = el;
                            }}
                            className="process-inline-fill"
                          />
                        </div>
                        <span
                          ref={(el) => {
                            inlineHeadRefs.current[idx] = el;
                          }}
                          className="process-inline-head"
                        >
                          <svg viewBox="0 0 8 12" className="w-2 h-3 overflow-visible">
                            <path
                              d="M 1.5 1.5 L 6.5 6 L 1.5 10.5"
                              fill="none"
                              stroke="#d9b97e"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    ref={(el) => {
                      stepBodyRefs.current[idx] = el;
                    }}
                    className="process-step-body"
                  >
                    <h3 className="process-step-title">{item.title}</h3>
                    <p className="process-step-desc">{item.description}</p>
                    <span className="process-step-tag">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2: 06 -> 10 */}
            <div ref={row2Ref} className="process-row">
              {row2.map((item, idx) => {
                const globalIdx = idx + 5;
                return (
                  <div
                    key={item.step}
                    ref={(el) => {
                      stepNodeRefs.current[globalIdx] = el;
                    }}
                    className="process-step-col is-hidden-step"
                  >
                    <div className="process-num-row">
                      <span
                        ref={(el) => {
                          numberRefs.current[globalIdx] = el;
                        }}
                        className="process-step-num"
                      >
                        {item.step}
                      </span>

                      {idx < row2.length - 1 && (
                        <div
                          ref={(el) => {
                            inlineWrapRefs.current[globalIdx] = el;
                          }}
                          className="process-inline-arrow"
                          aria-hidden="true"
                        >
                          <div className="process-inline-track">
                            <div
                              ref={(el) => {
                                inlineFillRefs.current[globalIdx] = el;
                              }}
                              className="process-inline-fill"
                            />
                          </div>
                          <span
                            ref={(el) => {
                              inlineHeadRefs.current[globalIdx] = el;
                            }}
                            className="process-inline-head"
                          >
                            <svg viewBox="0 0 8 12" className="w-2 h-3 overflow-visible">
                              <path
                                d="M 1.5 1.5 L 6.5 6 L 1.5 10.5"
                                fill="none"
                                stroke="#d9b97e"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      )}
                    </div>

                    <div
                      ref={(el) => {
                        stepBodyRefs.current[globalIdx] = el;
                      }}
                      className="process-step-body"
                    >
                      <h3 className="process-step-title">{item.title}</h3>
                      <p className="process-step-desc">{item.description}</p>
                      <span className="process-step-tag">{item.tag}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile (< 1024px): Clean Unpinned Vertical Flow */}
          <div className="process-mobile-flow">
            {PROCESS_STEPS.map((item, idx) => (
              <div key={item.step} className="process-mobile-item">
                <div className="process-step-col w-full">
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="process-step-num">{item.step}</span>
                    <span className="process-step-tag">{item.tag}</span>
                  </div>
                  <h3 className="process-step-title">{item.title}</h3>
                  <p className="process-step-desc">{item.description}</p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="process-mobile-arrow" aria-hidden="true">
                    <span className="process-mobile-arrow-line" />
                    <ArrowRight className="w-3.5 h-3.5 rotate-90 text-[#d9b97e] -mt-1" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
