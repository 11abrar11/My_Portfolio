"use client";

import { useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Footer } from "@/components/Footer/Footer";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current || !containerRef.current) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom bottom",
            scrub: 0.45,
          },
        });

        tl.fromTo(
          containerRef.current,
          { opacity: 0.25, y: 36, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" },
          0
        );

        if (headerRef.current && formWrapRef.current) {
          tl.fromTo(
            [headerRef.current, formWrapRef.current],
            { opacity: 0.45, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              stagger: 0.12,
              ease: "power2.out",
            },
            0.12
          );
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // Mobile-only (< 1024px) smooth ticket reveal without overriding desktop sticky stage
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        if (!containerRef.current) return;
        gsap.fromTo(
          containerRef.current,
          { opacity: 0.2, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Mouse tracking for 3D ticket tilting effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !containerRef.current ||
      window.matchMedia("(pointer: coarse), (hover: none)").matches
    ) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "319478de-0a84-458c-b4f5-b74eccae60dd");
    formData.append("subject", "New Submission from Portfolio Website");
    formData.append("from_name", "Portfolio Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success === true) {
        form.reset();
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          data.message ||
            "Message could not be sent right now. Please email 11abrarhussain11@gmail.com directly."
        );
      }
    } catch {
      setErrorMessage(
        "Network error while sending your message. Please try again or email 11abrarhussain11@gmail.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-section">
      {/* Desktop CSS sticky stage so the final section pauses and holds cleanly with the footer */}
      <div className="contact-stage">
        <div
          ref={containerRef}
          className="contact-container"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="contact-ticket"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <div className="contact-ticket-inner">
              {/* Left Header Side */}
              <div ref={headerRef} className="contact-funky-header">
              <span className="contact-eyebrow">07 / Let&apos;s Connect</span>
              <h2 className="contact-funky-title">
                SAY
                <br />
                HELLO!
              </h2>
              <div className="contact-funky-divider" />
              <p className="contact-funky-sub">
                Open to AI Engineering, Full-Stack Software, and LLM Systems roles. Drop a message below.
              </p>

              <div className="contact-socials">
                <a
                  href="mailto:11abrarhussain11@gmail.com"
                  className="funky-social-link"
                >
                  11abrarhussain11@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-abrar-hussain-45550832a"
                  target="_blank"
                  rel="noreferrer"
                  className="funky-social-link"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/11abrar11"
                  target="_blank"
                  rel="noreferrer"
                  className="funky-social-link"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Form Side */}
            <div ref={formWrapRef} className="contact-funky-form-wrap">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="contact-success-funky"
                >
                  <CheckCircle2
                    size={72}
                    strokeWidth={2.5}
                    className="text-[#38bdf8] mb-4 drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                  />
                  <h3>BOOM!</h3>
                  <p>Message sent. Talk soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-funky-form">
                  <div className="funky-input-group">
                    <label htmlFor="name">NAME</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="funky-input-group">
                    <label htmlFor="email">EMAIL</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="funky-input-group">
                    <label htmlFor="message">MESSAGE</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      placeholder="What are we building?"
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="contact-error-banner" role="alert">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="funky-submit-btn"
                  >
                    <span>{isSubmitting ? "SENDING..." : "SEND IT"}</span>
                    {!isSubmitting && <ArrowRight size={22} strokeWidth={2.75} />}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
      </div>
    </section>
  );
}
