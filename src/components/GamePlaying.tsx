"use client";

import { usePolledJson } from "@/lib/usePolledJson";

type Answer =
  | { isPlaying: true; game: string }
  | { isPlaying: false; last?: { game: string; at: number } };

/** "3 days ago", from Unix seconds. Computed in the browser, so it is never part of the server render. */
function ago(at: number): string {
  const minutes = Math.max(0, Math.round((Date.now() / 1000 - at) / 60));
  if (minutes < 2) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  if (days < 14) return `${days} ${days === 1 ? "day" : "days"} ago`;
  const weeks = Math.round(days / 7);
  if (days < 60) return `${weeks} weeks ago`;
  const months = Math.round(days / 30);
  return `${months} months ago`;
}

/**
 * The Steam line: "Playing Game" while a game is running, otherwise "Last played Game · 3 days ago". Both need the
 * profile's game details to be public; with nothing to say the row stays empty.
 * The second row of the hero's presence grid, under the Spotify one, and reserved the same way.
 */
export default function GamePlaying() {
  const answer = usePolledJson<Answer>("/api/steam/now-playing");
  const playing = answer && answer.isPlaying ? answer : null;
  const last = answer && !answer.isPlaying ? (answer.last ?? null) : null;
  const shown = playing ?? last;

  return (
    <p className="now" aria-hidden={shown ? undefined : true}>
      {shown && (
        <span key={`${playing ? "p" : "l"}-${shown.game}`} className="now-in">
          {/* A dash where the equaliser sits above, so the two labels line up. */}
          <span aria-hidden className="gl" />
          <span className="nl">{playing ? "Playing" : "Last played"}</span>
          <span className="nt">
            <b>{shown.game}</b>
            {last && (
              <>
                <i aria-hidden>·</i>
                {ago(last.at)}
              </>
            )}
          </span>
        </span>
      )}
    </p>
  );
}
