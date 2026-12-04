import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENT_ENDPOINT = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

/** Every visitor's tab polls once a minute; one answer is shared for 30s, so traffic doesn't multiply Spotify calls. */
const RESULT_TTL_MS = 30_000;
/** Refresh the access token this long before Spotify says it expires. */
const TOKEN_MARGIN_MS = 60_000;
/** The last track changes far less often than the current one, so it's asked for at most every 3 minutes. */
const LAST_TTL_MS = 3 * 60_000;

type TokenResponse = { access_token?: string; expires_in?: number };
type Artist = { name: string };
type Track = { name: string; artists: Artist[] };
type NowPlayingResponse = { is_playing?: boolean; item?: Track | null };
type RecentResponse = { items?: { track?: Track | null; played_at?: string }[] };

/** The last track listened to; at is Unix seconds, so the browser can say "2 hours ago". */
type Last = { title: string; artist: string; at: number };
type Result =
  | { isPlaying: true; title: string; artist: string }
  | { isPlaying: false; reason: string; last?: Last };

// Module state lives as long as the worker isolate, which on Cloudflare serves many requests in a row.
let cachedToken: { token: string; expiresAt: number } | null = null;
let cachedResult: { result: Result; at: number } | null = null;
let inFlight: Promise<Result> | null = null;
let cachedLast: { last: Last | null; at: number } | null = null;

/** What the Cloudflare runtime itself exposes: secrets and variables set on the worker, by name. */
function workerEnv(): Record<string, unknown> {
  try {
    return getCloudflareContext().env as unknown as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** process.env first (local dev, and hosts that fill it), then the worker bindings Cloudflare passes in. */
function readEnv(name: string, env: Record<string, unknown>): string | undefined {
  const value = process.env[name] ?? env[name];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

/** A token, or a short reason label. Details for debugging go to the server log only, never into the response. */
async function getAccessToken(): Promise<{ token: string } | { reason: string }> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) return { token: cachedToken.token };

  const env = workerEnv();
  const id = readEnv("SPOTIFY_CLIENT_ID", env);
  const secret = readEnv("SPOTIFY_CLIENT_SECRET", env);
  const refresh = readEnv("SPOTIFY_REFRESH_TOKEN", env);
  if (!id || !secret || !refresh) {
    const missing = [!id && "SPOTIFY_CLIENT_ID", !secret && "SPOTIFY_CLIENT_SECRET", !refresh && "SPOTIFY_REFRESH_TOKEN"]
      .filter(Boolean)
      .join(", ");
    // Names only, never values, and only in the log: tells a typo or the wrong worker apart from nothing set.
    console.warn(`Spotify is not configured: missing ${missing}. Worker sees: ${Object.keys(env).sort().join(", ") || "nothing"}.`);
    return { reason: "not-configured" };
  }

  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
    cache: "no-store",
  });
  if (!res.ok) {
    // Say so in the server log, so a revoked or expired token (they last 180 days) isn't mistaken for silence.
    console.warn(`Spotify token request failed (HTTP ${res.status}). Run scripts/spotify-refresh-token.mjs for a new one.`);
    return { reason: "token-rejected" };
  }
  const data = (await res.json()) as TokenResponse;
  if (!data.access_token) return { reason: "no-access-token" };

  const lifetimeMs = (data.expires_in ?? 3600) * 1000;
  cachedToken = { token: data.access_token, expiresAt: Date.now() + Math.max(lifetimeMs - TOKEN_MARGIN_MS, 0) };
  return { token: data.access_token };
}

const artistsOf = (track: Track) => track.artists.map((a) => a.name).join(", ");

/**
 * The most recent track in the listening history, or null. Needs the user-read-recently-played scope; a token made
 * before that scope was added gets 401 or 403 here, which only means no "Last listened to" line, never an error.
 */
async function fetchLast(token: string): Promise<Last | null> {
  if (cachedLast && Date.now() - cachedLast.at < LAST_TTL_MS) return cachedLast.last;
  let last: Last | null = null;
  try {
    const res = await fetch(RECENT_ENDPOINT, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (res.ok) {
      const item = ((await res.json()) as RecentResponse).items?.[0];
      const at = item?.played_at ? Math.round(Date.parse(item.played_at) / 1000) : NaN;
      if (item?.track && Number.isFinite(at)) last = { title: item.track.name, artist: artistsOf(item.track), at };
    } else if (res.status === 401 || res.status === 403) {
      console.warn(
        `Spotify recently-played refused (HTTP ${res.status}): the token may lack user-read-recently-played. Run scripts/spotify-refresh-token.mjs for a new one.`,
      );
    } else {
      console.warn(`Spotify recently-played request failed (HTTP ${res.status}).`);
    }
  } catch (err) {
    console.warn("Spotify recently-played request threw:", err);
  }
  cachedLast = { last, at: Date.now() };
  return last;
}

async function fetchNowPlaying(): Promise<Result> {
  const access = await getAccessToken();
  if (!("token" in access)) return { isPlaying: false, reason: access.reason };

  const res = await fetch(NOW_PLAYING_ENDPOINT, {
    headers: { Authorization: `Bearer ${access.token}` },
    cache: "no-store",
  });

  if (res.status === 401) cachedToken = null; // Revoked early: get a new one next time.
  if (res.status >= 400) {
    console.warn(`Spotify currently-playing request failed (HTTP ${res.status}).`);
    return { isPlaying: false, reason: "api-error" };
  }

  const data = res.status === 204 ? null : ((await res.json()) as NowPlayingResponse);
  const item = data?.item;
  if (data?.is_playing && item) return { isPlaying: true, title: item.name, artist: artistsOf(item) };

  // Nothing playing, or paused: fall back to the last track in the listening history.
  const last = await fetchLast(access.token);
  const reason = data ? "paused" : "nothing-playing";
  return last ? { isPlaying: false, reason, last } : { isPlaying: false, reason };
}

/** The cached answer while it's fresh; otherwise one shared request, however many visitors ask at once. */
async function nowPlaying(): Promise<Result> {
  if (cachedResult && Date.now() - cachedResult.at < RESULT_TTL_MS) return cachedResult.result;
  inFlight ??= fetchNowPlaying()
    .catch((err): Result => {
      console.warn("Spotify request threw:", err);
      return { isPlaying: false, reason: "unreachable" };
    })
    .then((result) => {
      cachedResult = { result, at: Date.now() };
      return result;
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

export async function GET() {
  return NextResponse.json(await nowPlaying(), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
