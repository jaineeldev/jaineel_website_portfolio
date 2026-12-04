"use client";

import { useEffect } from "react";

/**
 * The home page's opening, once per session (about 1.7s): a huge J and K stand up the screen in the name's typeface,
 * then the two halves part, one up and one down, to show the hero underneath.
 * All of it is CSS (globals.css, "Preloader"), so there is no state to get stuck. The effect marks the session as
 * seen, so a refresh skips it (the <head> script in layout.tsx reads that mark), and once everything has settled it
 * flags the page so coming back to the home page by link doesn't replay it.
 */
export default function Preloader() {
  useEffect(() => {
    try {
      sessionStorage.setItem("jk_preloader_seen", "1");
    } catch {}
    // Late enough that every hero animation has finished, so dropping --pre to 0 changes nothing on screen.
    window.setTimeout(() => document.documentElement.classList.add("jk-skip-preload"), 4000);
  }, []);

  return (
    <div aria-hidden className="jk-preloader">
      <div className="jk-half">
        <span className="jk-letter">J</span>
      </div>
      <div className="jk-half">
        <span className="jk-letter">K</span>
      </div>
    </div>
  );
}
