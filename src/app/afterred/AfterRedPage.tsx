"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

// Built on the same pieces as the Blimo page, so the two product pages feel like one site.
// afterred-check works today; everything about the desktop app is still the plan. Keep the two apart as the code lands.

const EASE = [0.16, 1, 0.3, 1] as const;
const GITHUB = "https://github.com/jaineeldev/afterred";
const STORY_FORM = `${GITHUB}/issues/new?template=ci-failure-story.yml`;
const CLI = `${GITHUB}/tree/main/cli#readme`;

// Real output from afterred-check on vitejs/vite (30 Nov 2026), with lines shortened to fit.
const TERMINAL = `$ node src/cli.ts vitejs/vite

17 of 30 failed runs (57%) failed with
an error that also happened on another
commit.

KEEPS COMING BACK
 1  FAIL hmr.spec.ts > acceptExports > …
    Error: Timeout waiting for browser logs
    seen before · 7 commits · 7 runs
    last 26 minutes ago · first 3 days ago
    Build&Test: node-26, windows-latest`;
const NAME = "AfterRed";

const HIDDEN = { opacity: 0, y: 14, filter: "blur(4px)" };
const SHOWN = { opacity: 1, y: 0, filter: "blur(0px)" };

const opening = (delay: number) => ({
  initial: HIDDEN,
  animate: SHOWN,
  transition: { duration: 0.9, ease: EASE, delay },
});
const onScroll = (delay = 0) => ({
  initial: HIDDEN,
  whileInView: SHOWN,
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const PRIMARY =
  "group inline-flex items-center gap-3 border border-transparent bg-fg px-6 py-3.5 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-bg transition duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/30 hover:brightness-110";
const SECONDARY =
  "inline-flex items-center gap-3 border border-border px-6 py-3.5 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-fg-muted transition-colors duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[var(--cta-hover-bg)] hover:text-fg";
const SECTION = "px-7 py-16 sm:px-10 sm:py-20 md:px-14 md:py-28";
const COLUMN = "mx-auto w-full max-w-[93.75rem]";
const PAGE_SCALE = "html{font-size:clamp(16px,0.8333vw,22px)}";
const TITLE = "font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-fg";
const TITLE_SIZE = { fontSize: "clamp(1.75rem, 4vw, 3.75rem)" };
const BODY = "text-[0.96875rem] leading-[1.55] text-fg-muted sm:text-[1.0625rem] sm:leading-[1.5]";
const CAPTION = "mt-3 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-fg-dim";

/** A piece of the concept mockup, in a frame. `show` is the widest it's drawn, in px. */
type Shot = { src: string; width: number; height: number; show: number; alt: string };

const HERO_SHOT: Shot = {
  src: "/afterred/workspace.webp",
  width: 2400,
  height: 1800,
  show: 1280,
  alt: "The AfterRed run workspace: a verdict card saying Probably not your change at the top, a failed run's job timeline and highlighted log below it, and findings about what changed since the last passing run on the right.",
};

const FEATURES: { title: string; body: string[]; shot: Shot }[] = [
  {
    title: "A straight answer first",
    body: [
      "Before any logs, AfterRed will tell you what it thinks: probably your change, probably flaky, or a known problem that keeps coming back.",
      "The evidence sits right under it, so you can check its working. It says “probably” because these are patterns, not proof.",
    ],
    shot: {
      src: "/afterred/verdict.webp",
      width: 1720,
      height: 496,
      show: 860,
      alt: "A verdict card: Probably not your change. This exact failure has happened 7 times in the last 30 days on 6 different commits and passed on re-run 5 times. One thing did change in this commit, a Prisma version bump, so if it still fails after a re-run, start there.",
    },
  },
  {
    title: "Compared with the last green run",
    body: [
      "When a run fails, AfterRed will find the last run that passed on the same workflow, branch and event, and tell you why it picked that one. If the guess is wrong, you change it.",
      "Then it lines the two up: which job failed, and how much slower it ran this time.",
    ],
    shot: {
      src: "/afterred/compare.webp",
      width: 2400,
      height: 564,
      show: 1100,
      alt: "The top of the run workspace: Compared with #1838, main, passed, the nearest green ancestor on the same workflow and event, above a job timeline where test (integration) is red and 1 minute 43 seconds slower.",
    },
  },
  {
    title: "What changed, and how sure",
    body: [
      "Commits, lockfile and dependency versions, job durations and the runner image, each one a finding with its evidence.",
      "Every finding says how sure it is: Confirmed, Possible factor, Historical pattern or Unknown. No guesses dressed up as answers.",
    ],
    shot: {
      src: "/afterred/findings.webp",
      width: 648,
      height: 1310,
      show: 380,
      alt: "Four findings: a historical pattern (the same error in 7 runs this month), a possible factor (the lockfile changed), a confirmed one (the job took 1 minute 43 seconds longer) and an unknown (the baseline's cache result).",
    },
  },
  {
    title: "Seen it before?",
    body: [
      "AfterRed fingerprints every failure, ignoring the parts that change between runs, like timestamps and IDs. So it can tell a new failure from the flaky test that's failed seven times this month. This part already works, in afterred-check.",
      "Each failure gets its own page, a bit like an issue in Sentry: every time it happened, whether a re-run fixed it, and what those runs have in common.",
    ],
    shot: {
      src: "/afterred/failure.webp",
      width: 2400,
      height: 1800,
      show: 1100,
      alt: "The failure history page for ECONNRESET in checkout, creates order: seen 7 times, passed on re-run 5 of 6, first seen 31 October, a 30-day strip of the days it failed, a table of every run it failed in, and what every occurrence has in common.",
    },
  },
  {
    title: "Straight to the error",
    body: [
      "No scrolling past hundreds of lines of setup. The log opens on the line that failed, with the error picked out.",
      "Logs you've looked at stay on your computer, so they're still there after GitHub deletes them.",
    ],
    shot: {
      src: "/afterred/log.webp",
      width: 1719,
      height: 565,
      show: 900,
      alt: "A log viewer opened at line 9,214 of 18,422, with Error: read ECONNRESET and the line after it highlighted.",
    },
  },
  {
    title: "Read-only, on your computer",
    body: [
      "It will sign in through GitHub with read-only access to Actions and code, so it can't change anything. Your token stays in your operating system's secure storage.",
      "There's no account and no server. Your runs, logs and history live on your machine, and nothing is sent anywhere else.",
    ],
    shot: {
      src: "/afterred/signin.webp",
      width: 960,
      height: 832,
      show: 520,
      alt: "The Connect GitHub card: open github.com/login/device, enter a one-time code, and approve read access to Actions and code.",
    },
  },
];

const QUESTIONS: [string, string][] = [
  [
    "Is it like Sentry?",
    "In spirit. Sentry groups errors from your live app and tells you which are new and which keep coming back. AfterRed will do the same for your CI failures, on your own computer.",
  ],
  [
    "Can I use it yet?",
    "Part of it. afterred-check, a small command-line tool, works today: point it at any GitHub repo and it lists the failures that keep coming back. The desktop app's design and roadmap are done, and its public alpha is planned for June 2027. Watch the repo on GitHub to hear when it's out.",
  ],
  [
    "Does it replace GitHub Actions?",
    "No. GitHub Actions still runs your workflows, and pull requests work the same as always. AfterRed runs afterwards, on your computer, and explains the result.",
  ],
  [
    "Is my code safe?",
    "It will only ask GitHub for read-only access to Actions, code and metadata, so it can't push, merge or change settings. The token stays in your operating system's secure storage, and there's no telemetry.",
  ],
  ["What will it cost?", "Nothing. It will be open source under Apache-2.0, with no paid tier planned."],
  ["What about GitLab or Jenkins?", "Version 1 is GitHub Actions only. Doing one CI provider properly comes first."],
  [
    "How can I help?",
    "Tell me about a CI failure you've had to investigate, especially one you'd seen before. Real stories decide what gets built first.",
  ],
];

/** The AfterRed mark: two runs that passed, then the one that failed. The rings follow the text colour. */
function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="2.2 10.8 29 10.4" fill="none" aria-hidden>
      <circle cx="6" cy="16" r="3.2" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="15.2" cy="16" r="3.2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M9.4 16H11.8M18.6 16H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="26" cy="16" r="4.6" className="fill-[#EF4444] [:root[data-theme=light]_&]:fill-[#DC2626]" />
    </svg>
  );
}

function ArrowRight({ className = "" }: { className?: string }) {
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
      <path d="M2.5 7h9" />
      <path d="M7.5 3l4 4-4 4" />
    </svg>
  );
}

function Frame({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  return (
    <figure className="mx-auto w-full" style={{ maxWidth: `${shot.show / 16}rem` }}>
      <div className="overflow-hidden border border-border bg-raise">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={`(min-width: 768px) ${shot.show}px, 100vw`}
          priority={priority}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className={CAPTION}>Concept mockup, sample data</figcaption>
    </figure>
  );
}

function Actions({ centred = false }: { centred?: boolean }) {
  return (
    <div className={`flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 ${centred ? "md:justify-center" : ""}`}>
      <a href={CLI} target="_blank" rel="noopener noreferrer" className={PRIMARY}>
        <span>Try afterred-check</span>
        <ArrowRight className="transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
      </a>
      <a href={STORY_FORM} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
        <span>Share a CI failure</span>
      </a>
    </div>
  );
}

function Details() {
  return (
    <p className="mt-6 font-mono text-[0.65625rem] uppercase tracking-[0.22em] text-fg-dim">
      afterred-check works today · Desktop alpha planned for June 2027 · Free and open source
    </p>
  );
}

export default function AfterRedPage() {
  const letterDelay = (i: number) => 0.2 + i * 0.04;
  const markDelay = letterDelay(NAME.length) + 0.15;

  return (
    <main className="relative flex min-h-svh flex-col overflow-x-clip bg-bg">
      <style>{PAGE_SCALE}</style>
      <motion.header {...opening(0.05)} className="px-7 pt-6 sm:px-10 sm:pt-8 md:px-14 md:pt-10">
        <div className={`${COLUMN} flex items-center justify-between`}>
          <Link
            href="/"
            className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-fg transition-colors duration-300 hover:text-accent"
            aria-label="Back to jaineel.dev"
          >
            JK.
          </Link>
          <div className="flex items-center gap-7 sm:gap-8">
            <Link
              href="/#work"
              className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-fg-muted transition-colors duration-300 hover:text-accent"
            >
              Work
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </motion.header>

      <section className="px-7 pb-16 pt-20 sm:px-10 sm:pb-20 sm:pt-24 md:px-14 md:pb-28 md:pt-28">
        <div className={`${COLUMN} md:text-center`}>
          {/* The name arrives a letter at a time, like Blimo's, and the mark lands last as its full stop. */}
          <div className="flex items-end gap-[0.12em] md:justify-center" style={{ fontSize: "clamp(2.75rem, 10vw, 9.5rem)" }}>
            <h1 aria-label={NAME} className="font-display font-extrabold leading-[0.9] tracking-[-0.045em] text-fg">
              {NAME.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="inline-block"
                  initial={{ opacity: 0, y: "0.25em", filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, ease: EASE, delay: letterDelay(i) }}
                >
                  {letter}
                </motion.span>
              ))}
            </h1>
            <motion.div
              className="mb-[0.14em] shrink-0 text-fg"
              initial={{ opacity: 0, scale: 0.4, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: EASE, delay: markDelay }}
            >
              <Mark className="h-[0.36em] w-auto" />
            </motion.div>
          </div>

          <motion.p
            {...opening(markDelay + 0.1)}
            className="mt-6 max-w-[42ch] font-display text-[1.05rem] font-medium leading-[1.18] tracking-[-0.018em] text-fg-muted sm:mt-8 sm:max-w-[36ch] md:mx-auto md:text-balance sm:text-[clamp(1.25rem,2.6vw,2rem)]"
          >
            Your CI failed. Was it your change, or the flaky test again?
          </motion.p>
          <motion.p {...opening(markDelay + 0.18)} className={`mt-5 max-w-[46ch] md:mx-auto md:text-balance ${BODY}`}>
            Think Sentry, but for CI failures. AfterRed will compare the failed run with the last one that passed, show what changed,
            and recognise failures it&apos;s seen before, so you get an answer instead of a wall of logs.
          </motion.p>

          <motion.div {...opening(markDelay + 0.25)} className="mt-12 sm:mt-16">
            <Actions centred />
            <Details />
            <p className={`mt-4 max-w-[46ch] md:mx-auto ${BODY}`}>
              The desktop app isn&apos;t built yet, but its first piece works: afterred-check lists the failures in any repo that keep
              coming back.
            </p>
          </motion.div>

          <motion.div {...opening(markDelay + 0.4)} className="mt-16 sm:mt-24">
            <Frame shot={HERO_SHOT} priority />
          </motion.div>
        </div>
      </section>

      <section className={SECTION}>
        <div className={`grid ${COLUMN} grid-cols-1 items-center gap-y-10 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-x-16`}>
          <div>
            <motion.h2 {...onScroll()} className={TITLE} style={TITLE_SIZE}>
              Already working: afterred-check
            </motion.h2>
            <motion.p {...onScroll(0.07)} className={`mt-6 max-w-[48ch] ${BODY}`}>
              The first piece of AfterRed runs today. Point it at any GitHub repo and it reads the recent failed runs, matches the
              ones that are the same problem, and lists the failures that keep coming back.
            </motion.p>
            <motion.p {...onScroll(0.14)} className={`mt-6 max-w-[48ch] ${BODY}`}>
              I tested it on 8 big open-source projects, including Vite, Next.js and Prisma. In about 6 out of 10 failed runs, the
              error had already happened on a different commit.
            </motion.p>
            <motion.div {...onScroll(0.21)} className="mt-8">
              <a href={CLI} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                <span>Try it on your repo</span>
              </a>
            </motion.div>
          </div>
          <motion.figure {...onScroll(0.14)} className="min-w-0">
            <pre className="overflow-x-auto border border-border bg-raise p-5 font-mono text-[0.75rem] leading-[1.7] text-fg-muted sm:p-7 sm:text-[0.8125rem]">
              {TERMINAL}
            </pre>
            <figcaption className={CAPTION}>Real output, vitejs/vite, 30 Nov 2026</figcaption>
          </motion.figure>
        </div>
      </section>

      {FEATURES.map((feature, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={feature.title} className={SECTION}>
            <div
              className={`grid ${COLUMN} grid-cols-1 items-center gap-y-10 md:gap-x-16 ${
                flip ? "md:grid-cols-[1fr_minmax(0,26rem)]" : "md:grid-cols-[minmax(0,26rem)_1fr]"
              }`}
            >
              <div className={flip ? "md:order-2" : undefined}>
                <motion.h2 {...onScroll()} className={TITLE} style={TITLE_SIZE}>
                  {feature.title}
                </motion.h2>
                {feature.body.map((line, j) => (
                  <motion.p key={line} {...onScroll(0.07 * (j + 1))} className={`mt-6 max-w-[48ch] ${BODY}`}>
                    {line}
                  </motion.p>
                ))}
              </div>
              <motion.div {...onScroll(0.14)} className={flip ? "md:order-1" : undefined}>
                <Frame shot={feature.shot} />
              </motion.div>
            </div>
          </section>
        );
      })}

      <section className={SECTION}>
        <div className={COLUMN}>
          <motion.h2 {...onScroll()} className={TITLE} style={TITLE_SIZE}>
            Questions
          </motion.h2>
          <dl className="mt-10 grid grid-cols-1 gap-9 sm:mt-14 sm:gap-10 md:grid-cols-2 md:gap-x-16 xl:grid-cols-3">
            {QUESTIONS.map(([question, answer], i) => (
              <motion.div key={question} {...onScroll(0.05 * i)}>
                <dt className="font-display text-[clamp(1.125rem,1.7vw,1.4rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-fg">
                  {question}
                </dt>
                <dd className={`mt-3 ${BODY}`}>{answer}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative px-7 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20 md:px-14 md:pb-14 md:pt-28">
        <div className={`${COLUMN} md:text-center`}>
          <motion.h2
            initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.9, ease: EASE }}
            className="font-display font-extrabold leading-[0.98] tracking-[-0.035em] text-fg"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
          >
            Built in public, from the first line.
          </motion.h2>
          <motion.div {...onScroll(0.3)} className="mt-10 sm:mt-12">
            <Actions centred />
            <Details />
          </motion.div>
          <motion.p {...onScroll(0.4)} className={`mt-10 max-w-[52ch] md:mx-auto md:text-balance ${BODY}`}>
            Apart from afterred-check, everything on this page is the plan, not a finished app. It will change as developers tell
            me what they need.
          </motion.p>

          <motion.div
            {...onScroll(0.45)}
            className="mt-20 flex flex-col gap-4 sm:mt-28 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <Link
              href="/"
              className="group inline-flex items-baseline gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-fg-muted transition-colors duration-300 hover:text-accent"
            >
              <span>Back to jaineel.dev</span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <span className="font-mono text-[0.65625rem] uppercase tracking-[0.22em] text-fg-dim">
              © {new Date().getFullYear()} Jaineel Khatri
            </span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
