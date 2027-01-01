"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Buddy from "@/components/Buddy";
import ProductBar from "@/components/ProductBar";
import StatusBadge from "@/components/StatusBadge";
import ThemeToggle from "@/components/ThemeToggle";
import { rise } from "@/lib/rise";
import type { Release } from "./page";

// The marketing page for Blimo (product.css): its job is to get people to download it. The promise and the download
// first, the real app straight after, a few facts as proof, each feature as a big row of real recording, the questions
// people ask before installing, then the download again.

const EASE = [0.16, 1, 0.3, 1] as const;
const PAGE_URL = "https://jaineel.dev/blimo";
const GITHUB = "https://github.com/jaineeldev/blimo_app";

/**
 * A looping clip of the real app, recorded at twice the size it's shown (sharp on high-DPI screens),
 * once on each theme's background so it sits on the page with no frame around it.
 * Files: /blimo/<file>-<dark|light>.mp4, with a .webp of the frame it starts on as its poster.
 * `show` is the widest it's drawn (up to twice its size, still sharp); `start` is a lively moment to
 * begin on, rather than the loop's quiet start.
 */
type Clip = { file: string; width: number; height: number; show: number; start: number; alt: string };

const HERO_CLIP: Clip = {
  file: "buddies",
  width: 960,
  height: 175,
  show: 1280,
  start: 1,
  alt: "Nine different buddies breathing and blinking, with Sora in the middle. Sora falls in love, then the others take turns to wink, tilt their heads, get dizzy and look confused.",
};

const FEATURES: { title: string; headline: string; body: string[]; clip: Clip }[] = [
  {
    title: "Moods",
    headline: "A mood for everything.",
    body: [
      "It has twenty-one moods, from happy and sleepy to shy, proud and dizzy, and it slides from one to the next.",
      "Leave your computer for two minutes and it gets bored. Leave it for five and it dozes off. It wakes up when you come back.",
    ],
    clip: { file: "moods", width: 800, height: 322, show: 960, start: 0, alt: "Sora, the default buddy, in all twenty-one moods, each one breathing and blinking." },
  },
  {
    title: "Play",
    headline: "Pick it up, shake it, give it a belly rub.",
    body: [
      "Press on it and it squishes. Pick it up and it swings along behind your cursor. Shake it and it gets dizzy.",
      "Stroke your cursor back and forth over it for a belly rub and it melts. Now and then it has something to say.",
    ],
    clip: {
      file: "reactions",
      width: 480,
      height: 340,
      show: 640,
      start: 5,
      alt: "A cursor pets Sora, gives it a belly rub until it falls in love, picks it up so it swings along behind, then shakes it until it's dizzy.",
    },
  },
  {
    title: "Focus",
    headline: "It gets to work when you do.",
    body: [
      "Start a focus timer and it gets out a little laptop and works beside you, with the time left right underneath. It keeps quiet until you're done, then asks if you'd like a break.",
      "It can also remind you to drink some water, have a stretch or go to bed. Reminders are off until you turn them on.",
    ],
    clip: {
      file: "focus",
      width: 440,
      height: 350,
      show: 600,
      start: 2,
      alt: "Sora gets out a little laptop and starts typing, with a 25-minute countdown underneath, sped through here. When time's up it smiles and says That's 25 minutes! Time for a breather? The cursor clicks Take 5 and a 5-minute break starts counting down.",
    },
  },
  {
    title: "Music",
    headline: "It bops along to your music.",
    body: [
      "When music plays, it bops along with little notes floating up. Turn on bop to the beat and it listens for the tempo, so every bop lands in time.",
      "Turn on show what's playing and hovering over it shows the song. Spotify, your browser and most players all count.",
    ],
    clip: {
      file: "music",
      width: 440,
      height: 360,
      show: 600,
      start: 5.5,
      alt: "A little now-playing card switches to playing. Sora smiles, says Ooh, I like this one, and bops along with gold music notes floating up. The cursor hovers over it and two pills appear underneath: the computer's stats, and the song, Veridis Quo by Daft Punk.",
    },
  },
  {
    title: "Movie night",
    headline: "Popcorn out when a video plays.",
    body: [
      "When a video plays, it grabs a bucket of popcorn and watches with you, gasping at the good bits.",
      "When a game or video goes full screen, it steps out of the way until you're done.",
      "Music and movie night are on Windows for now.",
    ],
    clip: {
      file: "watching",
      width: 440,
      height: 300,
      show: 600,
      start: 3,
      alt: "Sora watches a night sky in a video window, eating from a striped bucket of popcorn. A shooting star crosses the screen and Sora gasps, Ooh, what happens next?",
    },
  },
  {
    title: "Your PC",
    headline: "It feels how hard your computer is working.",
    body: [
      "Hover over it to see how hard your computer is working: the processor, the memory and, on Windows, the graphics card.",
      "When your computer works flat out for a while it gets stressed, and when the memory is nearly full it feels stuffed. It relaxes when things calm down.",
    ],
    clip: {
      file: "stats",
      width: 440,
      height: 330,
      show: 600,
      start: 6,
      alt: "The cursor hovers over Sora and a pill underneath shows CPU, RAM and GPU. The CPU jumps to 97% and Sora looks stressed, saying Your computer's working really hard! Then the memory fills to 94% and it puffs up, stuffed, before relaxing when things calm down.",
    },
  },
  {
    title: "Peeking",
    headline: "Push it past the edge and it peeks out.",
    body: [
      "Push it past the edge of your screen and it tucks in halfway, leaning out to peek at you.",
      "It only goes where you put it. It never wanders off on its own.",
    ],
    clip: {
      file: "peek",
      width: 440,
      height: 330,
      show: 600,
      start: 3.5,
      alt: "Sora is dragged past the edge of a screen, tucks in halfway, says Peekaboo and follows the cursor with its eyes.",
    },
  },
  {
    title: "Customise",
    headline: "Make it yours, then share it.",
    body: [
      "Right-click it for its panel: a short list of how it's set up, with a page each for its look, mood, size and more. Six of the shapes are hand-drawn characters.",
      "Share yours as a short code. A friend pastes it into their Blimo and gets the same buddy.",
      "Everything saves on your PC, and it stays exactly where you put it.",
    ],
    clip: {
      file: "customise",
      width: 556,
      height: 596,
      show: 600,
      start: 6,
      alt: "Sora's panel opens on a short list of how it's set up. On the Look page Sora becomes a pink pastel kitty with square eyes, the list then reads Kitty, pink, squares, and Share copies Sora's code before it goes back to its own look.",
    },
  },
];

const QUESTIONS: [string, string][] = [
  [
    "Is it safe?",
    "Yes. It needs no admin rights and no special permissions. It reads where your mouse is and how long since you last used your keyboard or mouse, never what you type. It can tell when music or a video is playing, from Windows' own media info. It only listens to the music if you turn on bop to the beat, and only reads the song's name if you turn on show what's playing, and nothing it hears or reads is kept or sent. It doesn't touch your camera, microphone, location or files, and it only uses your clipboard to put your buddy's code there when you press Copy code. The only thing it connects to is GitHub, to check for updates. The code is open source, so anyone can check.",
  ],
  [
    "Why does Windows warn me when I install it?",
    "Windows shows “Windows protected your PC” for apps that aren't code-signed, and signing costs money every year. Click More info, then Run anyway. You only see it once, because after that it updates itself.",
  ],
  ["Will it slow my computer down?", "No. It sits quietly between moments. On my PC it uses about 2% of the processor while idle."],
  [
    "How do I close or hide it?",
    "Right-click your buddy and press Quit at the bottom of its panel. To hide it for a bit, press Ctrl+Alt+B (Option+Command+B on a Mac), and press it again to bring it back.",
  ],
  ["How do I uninstall it?", "Like any other app. On Windows, open Settings, then Apps, find Blimo and uninstall it. On a Mac, drag it from Applications to the Bin."],
  [
    "Is there a Mac version?",
    "Yes, since 1.2. It isn't signed by Apple yet, so the first time you open it, macOS stops it: open System Settings, then Privacy & Security, and click Open Anyway. On a Mac it lives in the menu bar and tells you when there's a new version rather than updating itself. Music and movie night are Windows only for now. The Mac version is new, so if anything looks off, let me know on GitHub.",
  ],
];

type Theme = "dark" | "light";
const readTheme = (): Theme => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
const watchTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
/** The site's theme, following the toggle. The server renders the dark default. */
function useTheme(): Theme {
  return useSyncExternalStore(watchTheme, readTheme, () => "dark");
}

/** A clip for the current theme. It plays only while on screen; with reduced motion it rests on its first frame. */
function Loop({ clip, eager = false }: { clip: Clip; eager?: boolean }) {
  const theme = useTheme();
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion, theme]);

  const src = `/blimo/${clip.file}-${theme}`;
  return (
    <video
      key={theme}
      ref={ref}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      poster={`${src}.webp`}
      onLoadedMetadata={(e) => {
        if (clip.start && e.currentTarget.currentTime < 0.01) e.currentTarget.currentTime = clip.start;
      }}
      width={clip.width}
      height={clip.height}
      role="img"
      aria-label={clip.alt}
      className="block h-auto w-full"
      style={{ maxWidth: `${clip.show / 16}rem` }}
    >
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}

function Cross({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden
    >
      <path d="M3.5 3.5l7 7" />
      <path d="M10.5 3.5l-7 7" />
    </svg>
  );
}

const noChange = () => () => {};
/** A Mac (not an iPad, which says it's one too), so its download goes first. Windows until the page knows. */
function useOnMac(): boolean {
  return useSyncExternalStore(
    noChange,
    () => /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints < 2,
    () => false,
  );
}

type Platform = "windows" | "mac";

/** A platform's download: where it is, its file's name (when the link is to the file itself) and its size. */
function downloadOf(release: Release, platform: Platform) {
  const { download, sizeMb } = platform === "mac" && release.mac ? release.mac : release;
  const file = download.match(/[^/]+\.(?:exe|dmg)$/)?.[0] ?? null;
  return { download, file, sizeMb };
}

// Three steps from the download to a buddy saying hello. `file` is the installer's name, if it's known.
const STEPS: Record<Platform, (file: string | null) => string[]> = {
  windows: (file) => [
    `Open ${file ?? "the Setup.exe file"} from your downloads.`,
    "If Windows shows “Windows protected your PC”, click More info, then Run anyway. That's only because the installer isn't signed yet.",
    "Follow the installer, and your new buddy wakes up and says hello. From then on, it keeps itself up to date.",
  ],
  mac: (file) => [
    `Open ${file ?? "the .dmg file"} from your downloads and drag Blimo into Applications.`,
    "Open Blimo from Applications. The first time, macOS stops it, because it isn't signed by Apple yet.",
    "Open System Settings, then Privacy & Security, scroll down and click Open Anyway. You only do this once. Your buddy lives in the menu bar.",
  ],
};

/**
 * How to install, for the computer just downloaded for, while the download gets going. A real modal
 * dialog, like the Work section's: focus stays inside, and Esc or a click outside closes it.
 */
function InstallDialog({ platform, release, onClose }: { platform: Platform | null; release: Release; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  // Kept while it animates away, so it doesn't go blank on the way out.
  const [shown, setShown] = useState<Platform>("windows");
  if (platform && platform !== shown) setShown(platform);
  const { download, file, sizeMb } = downloadOf(release, shown);

  useEffect(() => {
    const dialog = ref.current;
    if (!platform || !dialog || dialog.open) return;
    dialog.showModal();
    closeRef.current?.focus();
  }, [platform]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // Esc: play the closing animation first, then close for real once it's done.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 text-left text-fg backdrop:bg-transparent open:flex open:items-center open:justify-center"
    >
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
        {platform && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--scrim)]"
          />
        )}
        {platform && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 14, scale: 0.985, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, scale: 0.99, filter: "blur(2px)", transition: { duration: 0.2, ease: EASE } }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative w-[min(32rem,calc(100vw-2.5rem))] border border-border-strong bg-bg"
          >
            <div className="flex items-start justify-between gap-6 px-6 pb-7 pt-6 sm:px-8 sm:pt-7">
              <div className="min-w-0">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-fg-dim">
                  {[release.version && `Blimo v${release.version}`, sizeMb && `${sizeMb} MB`].filter(Boolean).join(" · ")}
                </span>
                <h3
                  id={titleId}
                  className="mt-4 font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-fg"
                  style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
                >
                  {shown === "mac" ? "Installing on a Mac" : "Installing on Windows"}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.55] text-fg-muted sm:text-[15px]">Your download has started.</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mr-2 -mt-1 p-2 text-fg-dim outline-none transition-colors duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-fg focus-visible:text-accent"
              >
                <Cross />
              </button>
            </div>

            <ol>
              {STEPS[shown](file).map((step, i) => (
                <li key={step} className="flex gap-5 border-t border-border px-6 py-5 sm:px-8">
                  <span className="pt-[0.2em] font-mono text-[10.5px] tracking-[0.16em] text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[14px] leading-[1.55] text-fg-muted sm:text-[15px]">{step}</span>
                </li>
              ))}
            </ol>

            <p className="border-t border-border px-6 py-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-fg-dim sm:px-8">
              Didn&apos;t start?{" "}
              <a href={download} className="text-fg-muted underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline">
                Download again
              </a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

// Both downloads, yours first and filled in, each opening the steps for that computer as it starts. On
// a phone an installer is no use, so the main button there copies the page's link instead.
function Get({ release }: { release: Release }) {
  const [copied, setCopied] = useState(false);
  const [installing, setInstalling] = useState<Platform | null>(null);
  const onMac = useOnMac();
  // Windows alone until a release has a Mac version.
  const platforms: Platform[] = !release.mac ? ["windows"] : onMac ? ["mac", "windows"] : ["windows", "mac"];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PAGE_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard access: the note under the button says where to go instead.
    }
  };
  const first = downloadOf(release, platforms[0]);
  const trust = [
    "Free and open source",
    release.version && `v${release.version}`,
    "Windows 10 and 11",
    release.mac && "macOS",
    first.sizeMb && `${first.sizeMb} MB`,
  ].filter(Boolean);
  return (
    <div className="get">
      <div className="ctas">
        {platforms.map((platform, i) => (
          <a
            key={platform}
            href={downloadOf(release, platform).download}
            // The link itself starts the download; the steps open alongside it.
            onClick={() => setInstalling(platform)}
            className={`${i === 0 ? "btn main" : "btn"} only-desk`}
          >
            {platform === "mac" ? "Download for Mac" : "Download for Windows"}{" "}
            <span className="arw-d" aria-hidden>
              ↓
            </span>
          </a>
        ))}
        <button type="button" onClick={copy} className="btn main only-phone" aria-live="polite">
          {copied ? "Link copied" : "Copy link for your computer"}
        </button>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn">
          View on GitHub{" "}
          <span className="arw-u" aria-hidden>
            ↗
          </span>
        </a>
      </div>
      <p className="trust">
        {trust.map((t) => (
          <span key={String(t)}>{t}</span>
        ))}
      </p>
      <p className="note only-phone">Blimo runs on Windows and Mac. Open jaineel.dev/blimo on your computer to get it.</p>
      <InstallDialog platform={installing} release={release} onClose={() => setInstalling(null)} />
    </div>
  );
}

// Each one is said somewhere on this page or in the app's repo: the moods and shapes in the features, the idle
// processor use and the admin rights in the questions.
const PROOF: [string, string][] = [
  ["21", "Moods, from happy to dizzy"],
  ["6", "Hand-drawn characters to pick from"],
  ["~2%", "Processor use while idle, on my PC"],
  ["0", "Admin rights or special permissions"],
];

export default function BlimoPage({ release }: { release: Release }) {
  return (
    <div className="prod">
      <ProductBar
        name="Blimo"
        mark={<Buddy className="h-[26px] w-[26px]" />}
        links={[
          { href: "#features", label: "Features" },
          { href: "#questions", label: "Questions" },
        ]}
        cta={{ href: "#download", label: "Download" }}
      />

      <main id="top">
        <section className="wrap intro" aria-labelledby="blimo-h">
          <p className="tag rise" style={rise(0)}>
            <StatusBadge status={release.version ? `Live · v${release.version}` : "Live"} />
          </p>
          <div className="pitch">
            <div>
              <h1 id="blimo-h" className="rise" style={rise(1)}>
                A tiny creature that lives on your desktop.
              </h1>
              <p className="sub rise" style={rise(2)}>
                Give it a name and it grows a face of its own. It watches your cursor, reacts when you play with it and bops to your
                music.
              </p>
              <div className="rise" style={rise(3)}>
                <Get release={release} />
              </div>
            </div>
            {/* The real thing, live: the same Sora as the app, its eyes on your cursor. Click it and it squints. */}
            <figure className="mascot rise" style={rise(2)}>
              <Buddy className="aspect-square w-full cursor-pointer" />
              <figcaption>This is Sora. It&apos;s watching your cursor.</figcaption>
            </figure>
          </div>
          <div className="media show rise" style={rise(4)}>
            <Loop clip={HERO_CLIP} eager />
          </div>

          <div className="proof rise" style={rise(5)}>
            {PROOF.map(([big, label]) => (
              <div key={label}>
                <b>{big}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap feats" id="features" aria-label="Features">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="feat">
              <div className="copy">
                <p className="label">{feature.title}</p>
                <h2>{feature.headline}</h2>
                {feature.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="media">
                <Loop clip={feature.clip} />
              </div>
            </article>
          ))}
        </section>

        <section className="wrap" id="questions" aria-labelledby="blimo-q">
          <div className="faq">
            <h2 id="blimo-q">Before you install</h2>
            <dl>
              {QUESTIONS.map(([question, answer]) => (
                <div key={question}>
                  <dt>{question}</dt>
                  <dd>{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="close" id="download" aria-labelledby="blimo-get">
          <div className="wrap">
            <h2 id="blimo-get">{release.mac ? "Free for Windows and Mac." : "Free for Windows."}</h2>
            <Get release={release} />
            <p className="aside">I built Blimo (first called DesktopBuddy) with help from AI, and I&apos;m still adding to it.</p>
          </div>
          {/* Sora, tucked in behind the edge of the page and peeking out, the way it does past the edge of a screen. */}
          <div className="peek">
            <Buddy className="aspect-square w-full cursor-pointer" />
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div className="pfoot">
          <span>
            Made by <Link href="/">Jaineel Khatri</Link>
          </span>
          <nav aria-label="More about Blimo">
            <Link href="/work/blimo">How I built it</Link>
            <a href={`${GITHUB}/releases`} target="_blank" rel="noopener noreferrer">
              Releases
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </footer>
    </div>
  );
}
