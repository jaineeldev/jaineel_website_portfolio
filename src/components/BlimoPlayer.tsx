"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BLIMO_CLIPS } from "@/content/home";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Real recordings of the Blimo app, four of them. It plays while it's on screen and can be paused (a moving video
 * needs a way to stop it). As it arrives it opens out from a slightly narrower frame, unless reduced motion is asked
 * for, in which case it is still and starts paused (reduced motion: no opening-out, and the video waits for play).
 */
export default function BlimoPlayer() {
  const frame = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [clip, setClip] = useState(BLIMO_CLIPS[0].id);
  // null until the visitor presses Pause or Play; until then, reduced motion decides.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [seen, setSeen] = useState(false);
  const still = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const held = choice ?? still;

  const current = BLIMO_CLIPS.find((c) => c.id === clip) ?? BLIMO_CLIPS[0];

  // Play only while it's on screen.
  useEffect(() => {
    const el = film.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    if (seen && !held) el.play().catch(() => {});
    else el.pause();
  }, [seen, held, clip]);

  // Opens out to full width as it arrives.
  useEffect(() => {
    const el = frame.current;
    if (!el || still) {
      if (el) el.style.transform = "";
      return;
    }
    let raf = 0;
    const widen = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight * 0.75)));
      el.style.transform = `scale(${(0.86 + 0.14 * t).toFixed(4)})`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(widen);
    };
    widen();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [still]);

  function choose(id: typeof clip) {
    setClip(id);
    setChoice(false);
  }

  return (
    <>
      <div className="player" ref={frame}>
        <video
          ref={film}
          muted
          loop
          playsInline
          preload="metadata"
          src={`/blimo/${clip}-dark.mp4`}
          poster={`/blimo/${clip}-dark.webp`}
          aria-label="A recording of the real Blimo app"
        />
        <div className="moves" role="group" aria-label="Choose a recording">
          {BLIMO_CLIPS.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === clip} onClick={() => choose(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div className="says-row">
        <p className="says" aria-live="polite">
          {current.say}
        </p>
        <button type="button" className="hmode" onClick={() => setChoice(!held)}>
          {held ? "Play video" : "Pause video"}
        </button>
      </div>
    </>
  );
}
