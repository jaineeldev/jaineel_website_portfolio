"use client";

import { usePolledJson } from "@/lib/usePolledJson";

type Answer = { isPlaying: true; title: string; artist: string } | { isPlaying: false };

/**
 * The Spotify line: "Listening to Title · Artist", only while something is playing. It is one row of the hero's
 * presence grid (see home.css), and the row is always there, so nothing moves when a track starts or stops.
 */
export default function NowPlaying() {
  const answer = usePolledJson<Answer>("/api/spotify/now-playing", 60_000);
  const playing = answer && answer.isPlaying ? answer : null;

  return (
    <p className="now" aria-hidden={playing ? undefined : true}>
      {playing && (
        // Keyed, so a new track settles in instead of swapping silently.
        <span key={`${playing.title}-${playing.artist}`} className="now-in">
          <span aria-hidden className="eq">
            <i />
            <i />
            <i />
          </span>
          <span className="nl">Listening to</span>
          <span className="nt">
            <b>{playing.title}</b>
            <i aria-hidden>·</i>
            {playing.artist}
          </span>
        </span>
      )}
    </p>
  );
}
