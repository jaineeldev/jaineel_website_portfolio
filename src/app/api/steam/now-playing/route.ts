import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SUMMARY_ENDPOINT = "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/";
const OWNED_ENDPOINT = "https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/";

/** Every visitor's tab polls every 2 minutes; one answer is shared for a minute, so traffic doesn't multiply Steam calls. */
const RESULT_TTL_MS = 60_000;

type Player = { gameextrainfo?: string; gameid?: string };
type SummaryResponse = { response?: { players?: Player[] } };

/** The game played most recently, and when it was last played (Unix seconds). */
type Last = { game: string; at: number };
type Result = { isPlaying: true; game: string } | { isPlaying: false; reason: string; last?: Last };

/** The last-played game changes rarely and the owned-games list is the heavier call, so it is kept longer. */
const LAST_TTL_MS = 10 * 60_000;
let cachedLast: { last: Last | null; at: number } | null = null;

// Module state lives as long as the worker isolate, which on Cloudflare serves many requests in a row.
let cachedResult: { result: Result; at: number } | null = null;
let inFlight: Promise<Result> | null = null;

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

/**
 * The most recently played game, from the owned-games list (it carries each game's last-played time).
 * Like the live game, it needs "Game details" to be public. Any failure just means no last-played line.
 */
async function fetchLast(key: string, id: string): Promise<Last | null> {
  if (cachedLast && Date.now() - cachedLast.at < LAST_TTL_MS) return cachedLast.last;
  let last: Last | null = null;
  try {
    const query = new URLSearchParams({ key, steamid: id, include_appinfo: "1", include_played_free_games: "1" });
    const res = await fetch(`${OWNED_ENDPOINT}?${query}`, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { response?: { games?: { name?: string; rtime_last_played?: number }[] } };
      for (const g of data.response?.games ?? []) {
        const at = g.rtime_last_played ?? 0;
        if (g.name && at > 0 && (!last || at > last.at)) last = { game: g.name, at };
      }
    } else {
      console.warn(`Steam owned-games request failed (HTTP ${res.status}).`);
    }
  } catch (err) {
    // The name only: the error's own text can carry the request address, and with it the key.
    console.warn("Steam owned-games request threw:", err instanceof Error ? err.name : "unknown");
  }
  cachedLast = { last, at: Date.now() };
  return last;
}

async function fetchNowPlaying(): Promise<Result> {
  const env = workerEnv();
  const key = readEnv("STEAM_API_KEY", env);
  const id = readEnv("STEAM_ID", env);
  if (!key || !id) {
    const missing = [!key && "STEAM_API_KEY", !id && "STEAM_ID"].filter(Boolean).join(", ");
    // Names only, never values, and only in the log.
    console.warn(`Steam is not configured: missing ${missing}. Worker sees: ${Object.keys(env).sort().join(", ") || "nothing"}.`);
    return { isPlaying: false, reason: "not-configured" };
  }

  // Steam only takes the key as a query parameter. It is never logged, and never leaves this server.
  const url = `${SUMMARY_ENDPOINT}?${new URLSearchParams({ key, steamids: id })}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    console.warn(`Steam player summary request failed (HTTP ${res.status}).`);
    return { isPlaying: false, reason: res.status === 401 || res.status === 403 ? "key-rejected" : "api-error" };
  }

  const data = (await res.json()) as SummaryResponse;
  const player = data.response?.players?.[0];
  if (!player) return { isPlaying: false, reason: "no-such-player" };

  // Steam only names the game while "Game details" on the profile are public. If they aren't, this looks the same as
  // not playing anything.
  const game = player.gameextrainfo?.trim();
  if (!game) {
    const last = await fetchLast(key, id);
    return last ? { isPlaying: false, reason: "nothing-playing", last } : { isPlaying: false, reason: "nothing-playing" };
  }
  return { isPlaying: true, game };
}

/** The cached answer while it's fresh; otherwise one shared request, however many visitors ask at once. */
async function nowPlaying(): Promise<Result> {
  if (cachedResult && Date.now() - cachedResult.at < RESULT_TTL_MS) return cachedResult.result;
  inFlight ??= fetchNowPlaying()
    .catch((err): Result => {
      // The name only: the error's own text can carry the request address, and with it the key.
      console.warn("Steam request threw:", err instanceof Error ? err.name : "unknown");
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
