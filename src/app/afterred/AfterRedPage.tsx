import Image from "next/image";
import Link from "next/link";
import ProductBar from "@/components/ProductBar";
import StatusBadge from "@/components/StatusBadge";
import ThemeToggle from "@/components/ThemeToggle";
import { rise } from "@/lib/rise";

// The marketing page for AfterRed (product.css). The desktop app isn't out, so the page's job is to get people to try
// the part that works (afterred-check), watch the repo and share a CI failure. The promise and those buttons first,
// the mockup, proof from real runs, the working tool with its real output, then the planned app, feature by feature.
// afterred-check works today; everything about the desktop app is still the plan. Keep the two apart as the code lands.

const GITHUB = "https://github.com/jaineeldev/afterred";
const STORY_FORM = `${GITHUB}/issues/new?template=ci-failure-story.yml`;
const CLI = `${GITHUB}/tree/main/cli#readme`;

// Real output: afterred-check's web page for one failed Vite pull request run (made on 1 Jan 2027, the run is from 4 Dec 2026).
// Made from assets/afterred-check-explain-*.png in the afterred repo, cut off above the footer. Its list of commits is
// hidden, because it names people.
const EXPLAIN_ALT =
  "afterred-check's page for Vite run #33938: Probably not your change. Eight amber dots and a red one show the same Windows hmr.spec.ts timeout on 8 earlier commits, then this run; it went away on a re-run once. Below it, the last passed run, #33937, two hours earlier, with 1 commit and 2 files in the pull request since then, and the one possible factor: GitHub updated the Windows runner image. main was the same in both runs.";

const NEW_ALT =
  "afterred-check's page for Vite run #34897: New failure. The error wasn't found on any earlier commit, going back to 24 December, and it points at runner.spec.ts line 79, a line this pull request changed. The line of code is shown under the lint error. It's compared with run #34807, the last passed run on main, 7 days earlier.";

// The mockup shots come from the afterred repo's private/app-plan/app-screens.html (1 Jan 2027): screen 10 for the
// workspace and the verdict, 11 for compare and findings, 09 for the failure, 14 for the log, 02 for the sign-in.

/** A piece of the concept mockup, in a frame. `show` is the widest it's drawn, in px. */
type Shot = { src: string; width: number; height: number; show: number; alt: string };

const HERO_SHOT: Shot = {
  src: "/afterred/workspace.webp",
  width: 2400,
  height: 1491,
  show: 1280,
  alt: "A failed run in AfterRed. It says Probably not your change: this exact error failed on 5 earlier commits, and each of them passed when it was re-run. Below are the lines that failed, and on the right the last run that passed, with 3 commits and 5 files between them.",
};

const FEATURES: { title: string; body: string[]; shot: Shot }[] = [
  {
    title: "A straight answer first",
    body: [
      "Before any logs, AfterRed will tell you what it thinks: it's probably not your change, because it's seen this before, or this one looks new.",
      "The evidence sits right under it, so you can check its working. It says “probably” because these are patterns, not proof.",
    ],
    shot: {
      src: "/afterred/verdict.webp",
      width: 1500,
      height: 536,
      show: 750,
      alt: "Probably not your change. This exact error failed on 5 earlier commits, on main and one other branch, and each of them passed when it was re-run. 7 times since 31 October, 5 earlier commits, 5 passed on re-run.",
    },
  },
  {
    title: "Compared with the last green run",
    body: [
      "When a run fails, AfterRed will find the last run that passed on the same workflow, branch and event, and tell you why it picked that one. If the guess is wrong, you change it.",
      "Then it shows what's between the two: how many commits, how many files and how much time. That already works in afterred-check; picking a different run to compare with is still to come.",
    ],
    shot: {
      src: "/afterred/compare.webp",
      width: 1640,
      height: 348,
      show: 820,
      alt: "The last run that passed, #1838, joined by a dashed line to this failed run, #1842, with 3 commits, 5 files and 1 day between them. Below, why it was picked: it's the newest passed CI run on main from a push. A button offers to compare with another run.",
    },
  },
  {
    title: "What changed, and how sure",
    body: [
      "Commits, dependency versions, lockfiles, workflow files and the runner image, each one a finding with its evidence.",
      "Every finding says how sure it is: Confirmed, Possible factor, Historical pattern or Unknown. No guesses dressed up as answers.",
      "afterred-check already finds all of these. The app will put them on one screen, next to the failure.",
    ],
    shot: {
      src: "/afterred/findings.webp",
      width: 1400,
      height: 742,
      show: 700,
      alt: "Four findings: two possible factors (Prisma went from 6.1.0 to 6.2.0, and 3 files changed in the failing test's folder), one confirmed (the runner image is the same as in the passed run) and one unknown (why the local server dropped the connection, because the log has nothing from it).",
    },
  },
  {
    title: "Seen it before?",
    body: [
      "AfterRed fingerprints every failure, ignoring the parts that change between runs, like timestamps and IDs. So it can tell a new failure from the flaky test that's failed seven times already. This part already works, in afterred-check.",
      "Each failure gets its own page, a bit like an issue in Sentry: every time it happened, on which branch, and whether it passed when it was re-run.",
    ],
    shot: {
      src: "/afterred/failure.webp",
      width: 1400,
      height: 1248,
      show: 700,
      alt: "One error's history, ECONNRESET in checkout, creates order: all 5 attempted re-runs passed. It happened 7 times on 6 commits and 2 branches since 31 October, in 158 runs of its job. A timeline with a row for each branch shows each failure among the runs that passed, above a list of every time it happened.",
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
      width: 1636,
      height: 864,
      show: 818,
      alt: "A log opened at line 1,285 of 1,331, with the FetchError highlighted. A note under it says the same error happened on 5 earlier commits, and each passed when it was re-run.",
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
      width: 1980,
      height: 1320,
      show: 820,
      alt: "The Connect GitHub screen: a one-time code to enter at github.com/login/device. Beside it, the read-only access it asks for: Actions, Contents and Metadata. It can't change your code or see your password.",
    },
  },
];

/** Features whose core already runs in afterred-check (src/explain.ts and fingerprint.ts in the afterred repo). */
const PARTLY_WORKS = new Set(["Compared with the last green run", "What changed, and how sure", "Seen it before?"]);

const QUESTIONS: [string, string][] = [
  [
    "Is it like Sentry?",
    "In spirit. Sentry groups errors from your live app and tells you which are new and which keep coming back. AfterRed will do the same for your CI failures, on your own computer.",
  ],
  [
    "Can I use it yet?",
    "Part of it. afterred-check, a small command-line tool, works today: point it at any GitHub repo and it lists the failures that keep coming back, or give it one failed run and it compares it with the last one that passed. The desktop app's design and roadmap are done, and its public alpha is planned for June 2027. Watch the repo on GitHub to hear when it's out.",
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

/** A piece of the concept mockup in a hairline frame, never wider than `show`, and labelled as a mockup. */
function Frame({ shot, priority = false, className = "" }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <figure className={`media ${className}`} style={{ maxWidth: shot.show, marginInline: "auto" }}>
      <div className="pin">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={`(min-width: 820px) ${Math.min(shot.show, 1120)}px, 100vw`}
          priority={priority}
        />
      </div>
      <figcaption>Concept mockup, sample data</figcaption>
    </figure>
  );
}

function Actions() {
  return (
    <div className="ctas">
      <a href={CLI} target="_blank" rel="noopener noreferrer" className="btn main">
        Try afterred-check{" "}
        <span className="arw-u" aria-hidden>
          ↗
        </span>
      </a>
      <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn">
        Watch on GitHub{" "}
        <span className="arw-u" aria-hidden>
          ↗
        </span>
      </a>
    </div>
  );
}

function Trust() {
  return (
    <p className="trust">
      <span>afterred-check works today</span>
      <span>Desktop alpha planned for June 2027</span>
      <span>Free and open source</span>
    </p>
  );
}

// Each one is said on this page: the test runs in "Already working", the access and the price in the questions.
const PROOF: [string, string][] = [
  ["6 in 10", "Failed runs where the error had already happened on another commit"],
  ["8", "Big open-source repos tested, including Vite, Next.js and Prisma"],
  ["Read-only", "The only GitHub access it will ask for"],
  ["Free", "Open source, no paid tier planned"],
];

export default function AfterRedPage() {
  return (
    <div className="prod">
      <ProductBar
        name="AfterRed"
        mark={<Mark />}
        links={[
          { href: "#works-today", label: "Works today" },
          { href: "#features", label: "The app" },
          { href: "#questions", label: "Questions" },
        ]}
        cta={{ href: CLI, label: "Try it", external: true }}
      />

      <main id="top">
        <section className="wrap intro" aria-labelledby="ar-h">
          <p className="tag rise" style={rise(0)}>
            <StatusBadge status="In development · afterred-check works today" />
          </p>
          <h1 id="ar-h" className="rise" style={rise(1)}>
            Was it your change, or the flaky test again?
          </h1>
          <p className="sub rise" style={rise(2)}>
            Think Sentry, but for CI failures. AfterRed will compare the failed run with the last one that passed, show what changed,
            and recognise failures it&apos;s seen before, so you get an answer instead of a wall of logs.
          </p>
          <div className="get rise" style={rise(3)}>
            <Actions />
            <Trust />
          </div>
          <Frame shot={HERO_SHOT} priority className="show rise" />

          <div className="proof rise" style={rise(5)}>
            {PROOF.map(([big, label]) => (
              <div key={label}>
                <b>{big}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap feats" aria-label="What AfterRed does">
          <article className="feat" id="works-today">
            <div className="copy">
              <p className="label">Works today</p>
              <h2>afterred-check finds the failures that keep coming back.</h2>
              <p>
                The first piece of AfterRed runs today. Point it at any GitHub repo and it reads the recent failed runs, matches the
                ones that are the same problem, and lists the failures that keep coming back.
              </p>
              <p>
                I tested it on 8 big open-source projects, including Vite, Next.js and Prisma. In about 6 out of 10 failed runs, the
                error had already happened on a different commit.
              </p>
              <div className="ctas">
                <a href={CLI} target="_blank" rel="noopener noreferrer" className="btn main">
                  Try it on your repo{" "}
                  <span className="arw-u" aria-hidden>
                    ↗
                  </span>
                </a>
              </div>
            </div>
            <figure className="media">
              <div className="pin">
                <Image
                  className="themed-dark"
                  src="/afterred/report-top-dark.webp"
                  width={1920}
                  height={1460}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt="The afterred-check report for vitejs/vite: 16 of 25 failed runs (64%) failed with an error that also happened on another commit. A bar splits them into 10 possibly flaky, 6 that keep coming back and 9 on one commit only. The top item is a Windows HMR test that timed out on 11 commits and passed with no code change once, with its error and a chart of failures per day."
                />
                <Image
                  className="themed-light"
                  src="/afterred/report-top-light.webp"
                  width={1920}
                  height={1460}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt="The afterred-check report for vitejs/vite: 16 of 25 failed runs (64%) failed with an error that also happened on another commit. A bar splits them into 10 possibly flaky, 6 that keep coming back and 9 on one commit only. The top item is a Windows HMR test that timed out on 11 commits and passed with no code change once, with its error and a chart of failures per day."
                />
              </div>
              <figcaption>Real output, its web report, vitejs/vite, 27–30 Nov 2026</figcaption>
            </figure>
          </article>

          <article className="feat">
            <div className="copy">
              <p className="label">Works today</p>
              <h2>Ask about one failed run.</h2>
              <p>
                Paste the link to a failed run and afterred-check answers first, like probably not your change, then shows why:
                whether the error happened on earlier commits, which earlier run passed, and what changed since then.
              </p>
              <p>
                It lists what changed in between, each labelled by how sure it is: dependency versions, lockfiles, workflow files,
                and whether GitHub updated the runner image the job ran on. For a pull request, it lists the
                pull request&apos;s own changes, and anything new on main separately, because GitHub tests the two merged together.
              </p>
            </div>
            <figure className="media">
              <div className="pin">
                <Image
                  className="themed-dark"
                  src="/afterred/explain-dark.webp"
                  width={1920}
                  height={2256}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt={EXPLAIN_ALT}
                />
                <Image
                  className="themed-light"
                  src="/afterred/explain-light.webp"
                  width={1920}
                  height={2256}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt={EXPLAIN_ALT}
                />
              </div>
              <figcaption>Real output, its page for one vitejs/vite pull request run, Dec 2026</figcaption>
            </figure>
          </article>

          <article className="feat">
            <div className="copy">
              <p className="label">Works today</p>
              <h2>If it&apos;s new, see where to look.</h2>
              <p>
                Some failures are new. If the error names a line the pull request changed, afterred-check says so first and shows
                you that line.
              </p>
              <p>
                The file and line have to match exactly, or it doesn&apos;t point at a line. It&apos;s a place to start, not proof of
                the cause.
              </p>
            </div>
            <figure className="media">
              <div className="pin">
                <Image
                  className="themed-dark"
                  src="/afterred/new-dark.webp"
                  width={1920}
                  height={1862}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt={NEW_ALT}
                />
                <Image
                  className="themed-light"
                  src="/afterred/new-light.webp"
                  width={1920}
                  height={1862}
                  sizes="(min-width: 820px) 640px, 100vw"
                  alt={NEW_ALT}
                />
              </div>
              <figcaption>Real output, a vitejs/vite pull request run, 1 Jan 2027</figcaption>
            </figure>
          </article>

          {FEATURES.map((feature, i) => (
            <article key={feature.title} className="feat" id={i === 0 ? "features" : undefined}>
              <div className="copy">
                {/* Fingerprinting, the baseline and "what changed" already run in afterred-check; the rest is the desktop app's plan. */}
                <p className="label">{PARTLY_WORKS.has(feature.title) ? "Part of it works today" : "In the desktop app, planned"}</p>
                <h2>{feature.title}</h2>
                {feature.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <Frame shot={feature.shot} />
            </article>
          ))}
        </section>

        <section className="wrap" id="questions" aria-labelledby="ar-q">
          <div className="faq">
            <h2 id="ar-q">Questions</h2>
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

        <section className="close" aria-labelledby="ar-end">
          <div className="wrap">
            <h2 id="ar-end">Built in public, from the first line.</h2>
            <div className="get">
              <div className="ctas">
                <a href={CLI} target="_blank" rel="noopener noreferrer" className="btn main">
                  Try afterred-check{" "}
                  <span className="arw-u" aria-hidden>
                    ↗
                  </span>
                </a>
                <a href={STORY_FORM} target="_blank" rel="noopener noreferrer" className="btn">
                  Share a CI failure{" "}
                  <span className="arw-u" aria-hidden>
                    ↗
                  </span>
                </a>
              </div>
              <Trust />
            </div>
            <p className="aside">
              Apart from what afterred-check does today, everything on this page is the plan, not a finished app. It will change as developers tell
              me what they need. Real CI failure stories decide what gets built first.
            </p>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div className="pfoot">
          <span>
            Made by <Link href="/">Jaineel Khatri</Link>
          </span>
          <nav aria-label="More about AfterRed">
            <Link href="/work/afterred">How it&apos;s going</Link>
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
