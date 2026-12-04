"use client";

import { ago } from "@/lib/ago";
import { usePolledJson } from "@/lib/usePolledJson";

type Track = { title: string; artist: string };
type Answer =
  | ({ isPlaying: true } & Track)
  | { isPlaying: false; last?: Track & { at: number } };

/**
 * The Spotify line: "Listening to Title · Artist" while something is playing, otherwise "Last listened to Title ·
 * Artist · 2 hours ago" (the equaliser stops and dims, like the Steam row's controller). Last listened needs the
 * token's user-read-recently-played scope; without it the row just stays empty when nothing is playing.
 * One row of the hero's presence grid (see home.css), always there, so nothing moves when a track starts or stops.
 */
export default function NowPlaying() {
  const answer = usePolledJson<Answer>("/api/spotify/now-playing", 60_000);
  const playing = answer && answer.isPlaying ? answer : null;
  const last = answer && !answer.isPlaying ? (answer.last ?? null) : null;
  const shown = playing ?? last;

  return (
    <p className="now" aria-hidden={shown ? undefined : true}>
      {shown && (
        // Keyed, so a new track settles in instead of swapping silently.
        <span key={`${playing ? "p" : "l"}-${shown.title}-${shown.artist}`} className="now-in">
          <span aria-hidden className={`eq${playing ? "" : " off"}`}>
            <i />
            <i />
            <i />
          </span>
          <span className="nl">{playing ? "Listening to" : "Last listened to"}</span>
          <span className="nt">
            <span className="nw">
              <b>{shown.title}</b>
              <i aria-hidden>·</i>
              {shown.artist}
            </span>
            {last && (
              <span className="when">
                <i aria-hidden>·</i>
                {ago(last.at)}
              </span>
            )}
          </span>
        </span>
      )}
    </p>
  );
}
