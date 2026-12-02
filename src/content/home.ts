/**
 * Copy that belongs to the home page's longer sections (Work, Security work, What I work with, Experience and study).
 * Project names, statuses, stacks and links come from projects.ts, so there is one place to change them.
 * Only claims the code, the live site or the release notes back up:
 *  - Blimo's rows: blimo_app/electron (main.ts denies new windows and navigation; the preload exposes named calls).
 *  - AfterRed's rows and result: afterred/cli (README "How it works", fingerprint.ts) and its CLAUDE.md "Real output".
 *  - Velo's and Hawthorne's rows restate their sections in projects.ts.
 *  - The skills and the bartending lines are the résumé's own (scripts/resume/make-v2.mjs).
 */

export type Underneath = { what: string; why: string };

export type Clip = { id: "reactions" | "music" | "peek" | "customise"; label: string; say: string };

/** The four recordings Blimo's player offers. Files: public/blimo/<id>-dark.mp4 and .webp. */
export const BLIMO_CLIPS: Clip[] = [
  {
    id: "reactions",
    label: "Play with it",
    say: "Press on it and it squishes. Pick it up and it swings behind your cursor. Shake it and it gets dizzy.",
  },
  {
    id: "music",
    label: "Put music on",
    say: "It bops along when music plays. Music reactions are on Windows for now.",
  },
  {
    id: "peek",
    label: "Push it off screen",
    say: "Push it past the edge of your screen and it tucks in halfway to peek at you.",
  },
  {
    id: "customise",
    label: "Make it yours",
    say: "Change how it looks, then share it with a friend as a short code.",
  },
];

export const BLIMO = {
  pitch: "A free desktop pet for Windows and Mac. Its face is made from its name.",
  stack: "Electron · React · TypeScript",
  // GitHub's counts as of 1 December 2026: 9 releases from 9 October to 26 November, 72 installer downloads.
  numbers: "9 releases in seven weeks · 60+ installer downloads on GitHub, some of them Windows auto-updates",
  underneath: [
    {
      what: "A see-through window must not swallow clicks",
      why: "It ignores the mouse until the cursor is over the buddy or its settings panel.",
    },
    {
      what: "The page shouldn’t reach more than it needs",
      why: "It only gets a list of named calls from a preload script. Navigation and new windows are blocked.",
    },
    {
      what: "A new feature shouldn’t change anyone’s buddy",
      why: "Each trait is hashed from the name on its own, so adding one leaves the others alone.",
    },
    {
      what: "What isn’t done",
      why: "There are no automated tests yet. I designed the architecture, and AI coding assistants helped write the code.",
    },
  ] satisfies Underneath[],
};

export const AFTERRED = {
  pitch:
    "Finds the GitHub Actions failures that keep coming back. The command-line check works today. The desktop app isn’t built yet.",
  stack: "TypeScript command-line tool",
  // Real output of afterred-check on vitejs/vite, 30 November 2026 (afterred/CLAUDE.md, "Real output").
  result: "17 of 30 failed runs failed with an error that also happened on another commit.",
  resultNote: "Real result for Vite, 30 November 2026",
  underneath: [
    {
      what: "The same error looks different each run",
      why: "Times, ports, temporary folders, commit hashes and line numbers are stripped out before it’s fingerprinted.",
    },
    { what: "A repeat isn’t proof", why: "The check says what it found is a pattern, not proof." },
    {
      what: "CI logs shouldn’t travel",
      why: "It runs on your computer. Its cache keeps only the extracted error lines, not whole logs.",
    },
  ] satisfies Underneath[],
};

export const VELO = {
  pitch: "Client workflow for freelance developers: proposals, approvals, milestones, invoices and a client portal.",
  stack: "Next.js · TypeScript · Supabase · Postgres",
  underneath: [
    {
      what: "A client’s share link shouldn’t be guessable",
      why: "Tokens are 64 random characters. A badly formed one and an unknown one get the same not-found page.",
    },
    {
      what: "Two clicks mustn’t create two projects",
      why: "Only a proposal still marked as sent can be claimed, and approval creates everything in one transaction.",
    },
    {
      what: "A trade-off I made",
      why: "If the rate limiter’s service goes down, requests are let through and the error is logged. Blocking them would lock every visitor out.",
    },
  ] satisfies Underneath[],
};

export const HAWTHORNE = {
  pitch:
    "The website for a real Brisbane convenience store, in production since 2025 and still the store’s main online presence.",
  stack: "React · Vite · Tailwind · Vercel",
  underneath: [
    { what: "People need to know if it’s open", why: "The site shows an open or closed status with today’s hours." },
    {
      what: "The next step should be one tap",
      why: "Visitors can call the store, get directions or read its Google reviews.",
    },
  ] satisfies Underneath[],
};

/** The security rows link to their /work pages (slugs in projects.ts). `when` is the line at the right. */
export const SECURITY_ROWS: { slug: string; name: string; when: string; text: string }[] = [
  {
    slug: "irtx",
    name: "Incident Response Exercise",
    when: "Cert IV group project, 2026",
    text: "I led the red team in a six-person exercise that tested an incident response plan. The blue team caught two of three attacks.",
  },
  {
    slug: "cloud-security-plan",
    name: "Cloud Security Plan",
    when: "Cert IV assessment",
    text: "A security upgrade plan for a fictional coffee franchise’s single-server AWS ordering site, within a AU$200,000 budget.",
  },
  {
    slug: "fingerprint",
    name: "System Fingerprint Tool",
    when: "Cert IV assessment, 2025",
    text: "A Python tool that collects host details and scans all 65,535 local TCP ports with 200 threads.",
  },
];

/** Same groups, same words as the résumé's skills section. */
export const SKILLS: [label: string, items: string][] = [
  ["Languages", "TypeScript, JavaScript, Python, SQL, Bash, C (learning)"],
  ["Frontend", "React, Next.js, Tailwind CSS, Vite, Framer Motion, Electron"],
  ["Backend and data", "Node.js, PostgreSQL, Supabase, REST APIs, Stripe webhooks, Upstash Redis"],
  ["Cloud and tools", "Git, Vercel, Cloudflare Workers, AWS (EC2, VPC, CloudFormation), Linux, Windows"],
  ["Security", "Secure-by-default design, rate limiting, webhook verification, Wireshark, Nmap, vulnerability assessment"],
];

export const BACKGROUND: { what: string; when?: string; note?: string }[] = [
  {
    what: "Bartender, Pig N Whistle",
    when: "Apr 2022 to now",
    note: "Over four years in a high-volume venue: staying calm under pressure, resolving conflict and handling cash accurately. Trusted with RSA and liquor licensing compliance, making quick judgement calls and refusing service when needed.",
  },
  { what: "Bachelor of Information Technology, QUT", when: "Starting 2027", note: "Computer Science major planned." },
  { what: "Certificate IV in Cyber Security, TAFE Queensland", when: "2025 to 2026" },
  { what: "Queensland Certificate of Education", when: "2021" },
  { what: "Certificate III in Aviation (Remote Pilot)" },
];
