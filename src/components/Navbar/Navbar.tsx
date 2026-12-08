"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "interview", label: "Interview" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "hero")}
          className="navbar-brand"
        >
          <span className="navbar-logo-text">Abrar.</span>
        </a>

        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={24} color="#fff" />
          ) : (
            <Menu size={24} color="#fff" />
          )}
        </button>

        <div className={`navbar-links ${menuOpen ? "mobile-open" : ""}`}>
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleScrollTo(e, id)}
              className={`navbar-link ${activeSection === id ? "active" : ""}`}
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "contact")}
            className="navbar-cta-mobile"
          >
            Get in Touch
          </a>
        </div>

        <a
          href="#contact"
          onClick={(e) => handleScrollTo(e, "contact")}
          className="navbar-cta"
        >
          Get in Touch
        </a>
      </div>
    </nav>
  );
}
