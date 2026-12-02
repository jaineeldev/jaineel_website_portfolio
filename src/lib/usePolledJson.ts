"use client";

import { useEffect, useState } from "react";

/**
 * The answer from one of the "now playing" routes, fetched on load and every `everyMs` after.
 * `null` until the first answer, and again on any failure, so a broken route reads as "nothing playing".
 * A hidden tab doesn't poll: nobody is looking at it, so it isn't worth a request upstream.
 */
export function usePolledJson<T>(url: string, everyMs = 30_000): T | null {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (document.hidden) return;
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) {
          if (!cancelled) setData(null);
          return;
        }
        const json = (await res.json()) as T;
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setData(null);
      }
    }

    load();
    const id = window.setInterval(load, everyMs);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [url, everyMs]);

  return data;
}
