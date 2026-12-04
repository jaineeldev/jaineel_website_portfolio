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
 * A small controller where the equaliser sits in the Spotify row. Active while a game is running (full colour, the
 * face buttons taking turns to light), inactive for "Last played" (dimmed and still).
 */
function Pad({ active }: { active: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 16" className={`pad${active ? " on" : ""}`}>
      <path
        d="M7 2.5h10a4.6 4.6 0 0 1 4.5 3.7l1 5.2a2.3 2.3 0 0 1-3.9 2L16.3 11H7.7l-2.3 2.4a2.3 2.3 0 0 1-3.9-2l1-5.2A4.6 4.6 0 0 1 7 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M6.6 5.4v3.4M4.9 7.1h3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle className="b1" cx="16.4" cy="6" r="1.05" fill="currentColor" />
      <circle className="b2" cx="18.6" cy="8.2" r="1.05" fill="currentColor" />
    </svg>
  );
}

/**
 * The Steam line: "Playing Game" while a game is running, otherwise "Last played Game · 3 days ago". Both need the
 * profile's game details to be public; with nothing to say the row stays empty.
 * The second row of the hero's presence grid, under the Spotify one, and reserved the same way.
 * Checked every two minutes: a game session is long, so a quicker check would only cost Steam calls.
 */
export default function GamePlaying() {
  const answer = usePolledJson<Answer>("/api/steam/now-playing", 120_000);
  const playing = answer && answer.isPlaying ? answer : null;
  const last = answer && !answer.isPlaying ? (answer.last ?? null) : null;
  const shown = playing ?? last;

  return (
    <p className="now" aria-hidden={shown ? undefined : true}>
      {shown && (
        <span key={`${playing ? "p" : "l"}-${shown.game}`} className="now-in">
          <Pad active={!!playing} />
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
