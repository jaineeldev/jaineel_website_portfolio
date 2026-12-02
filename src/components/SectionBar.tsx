"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const RESUME = "/resume/Jaineel_Khatri_Resume.pdf";

/**
 * A slim bar with the section links and the theme switch. It slides in once the hero has scrolled away and out
 * again when you return, so the full-viewport opening stays clean. Hidden with `visibility`, so its links can't be
 * tabbed to while it's off screen.
 */
export default function SectionBar() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setOn(!entry.isIntersecting), { threshold: 0.12 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`hbar${on ? " on" : ""}`}>
      <div className="wrap hbar-in">
        <strong>
          <a href="#top" className="hul">
            Jaineel Khatri
          </a>
        </strong>
        <nav aria-label="Sections">
          <a className="hul" href="#work">
            Work
          </a>
          <a className="hul wide" href="#security">
            Security
          </a>
          <a className="hul wide" href="#about">
            About
          </a>
          <a className="hul narrow" href={RESUME} target="_blank" rel="noopener noreferrer">
            Résumé <span className="harr">↗</span>
          </a>
          <a className="hul" href="#contact">
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
