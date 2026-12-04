"use client";

import { useRef, useState } from "react";

const EMAIL = "jaineelk.dev@gmail.com";
// The software-focused résumé (built by scripts/resume/make-v2.mjs). The security-focused one is
// /resume/Jaineel_Khatri_Resume_Security.pdf.
const RESUME = "/resume/Jaineel_Khatri_Resume.pdf";
const SPONSOR = "https://github.com/sponsors/jaineeldev";

/** The closing section: the line, the address with a copy button, then the résumé and profile links. */
export default function ContactEnd() {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard refused: select the address so a plain Ctrl+C works.
      const el = emailRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="wrap end" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Available for part-time software and IT roles.</h2>
      <a ref={emailRef} className="email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="actions">
        <button className="btn main" type="button" onClick={copy} aria-live="polite">
          {copied ? "Copied" : "Copy email"}
        </button>
        <a className="btn" href={RESUME} target="_blank" rel="noopener noreferrer">
          Résumé
        </a>
        <a className="btn" href="https://github.com/jaineeldev" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a className="btn" href="https://linkedin.com/in/jaineel-khatri" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="btn sponsor" href={SPONSOR} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden viewBox="0 0 16 16" width="15" height="15">
            <path
              d="M8 14s-5.5-3.4-5.5-7.4A3.1 3.1 0 0 1 8 4.4a3.1 3.1 0 0 1 5.5 2.2C13.5 10.6 8 14 8 14Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          Sponsor
        </a>
      </div>
      <p className="sponsor-note">Blimo and AfterRed are free and open source. Sponsoring on GitHub keeps them going.</p>
      <div className="colophon">
        <span>Jaineel Khatri, Brisbane</span>
        <a href="#top">Back to the top</a>
      </div>
    </section>
  );
}
