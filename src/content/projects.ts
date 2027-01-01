export type ProjectKind = "Software" | "Website" | "Security";

export type ProjectSection =
  | { label: string; lead?: string; text?: string }
  | { label: string; items: string[] }
  | { label: string; releases: { text: string; date: string }[] };

export type ProjectImage = {
  src: string;
  /** A light-mode version, when the capture has one. */
  srcLight?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Wider than a phone can show legibly: scrolls sideways at full size instead of shrinking. */
  scroll?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  /** On the home list, e.g. "Live". Blimo's version is added from the latest release. */
  status: string;
  /** Under the project's title, e.g. "Live · Since 2025". */
  meta: string;
  /** One line on the home list. */
  summary: string;
  tags: string[];
  /** The opening sentence of the project's own page. */
  lead: string;
  image?: ProjectImage;
  /** A small cut of the capture for the home list (see scripts/make-thumbs.mjs). Only where a real capture exists, or the project's own logo. */
  thumb?: { src: string; srcLight?: string };
  /** The project's own logo mark, shown before its name on its page. Decorative: the name beside it says it. */
  logo?: { src: string; srcLight?: string; width: number; height: number };
  facts: [label: string, value: string][];
  links?: { label: string; href: string }[];
  sections: ProjectSection[];
};

/**
 * In the order they appear on the home page: strongest first within each group (software, then security; see page.tsx).
 * Only claims the code, the live site or the release notes back up. See the project repos before changing any.
 */
export const projects: Project[] = [
  {
    slug: "blimo",
    name: "Blimo",
    kind: "Software",
    status: "Live",
    meta: "Live · Oct 2026",
    summary: "A desktop pet for Windows and Mac with 21 moods and a face generated from its name.",
    tags: ["Electron", "TypeScript", "React"],
    lead: "A desktop pet for Windows and Mac whose face is generated from its name, so the same name always gives the same buddy.",
    image: {
      src: "/blimo/moods-dark.webp",
      srcLight: "/blimo/moods-light.webp",
      width: 1600,
      height: 644,
      alt: "All 21 Blimo moods",
      caption: "The 21 moods, from the app.",
      scroll: true,
    },
    thumb: { src: "/work/thumbs/blimo-dark.webp", srcLight: "/work/thumbs/blimo-light.webp" },
    facts: [
      ["Platform", "Windows 10 and 11, macOS (Apple Silicon and Intel)"],
      ["Stack", "Electron, React, TypeScript, Framer Motion"],
      ["Moods", "21"],
      ["Cost", "Free"],
      // GitHub's counts: 9 releases from 9 Oct to 26 Nov 2026, 72 installer downloads by 1 Dec (some are Windows
      // auto-updates). "60+" stays true as the count grows.
      ["Shipped", "9 releases in the first seven weeks"],
      ["Downloads", "60+ on GitHub"],
    ],
    links: [
      { label: "Download and details", href: "/blimo" },
      { label: "Source", href: "https://github.com/jaineeldev/blimo_app" },
    ],
    sections: [
      {
        label: "What it is",
        lead: "A small creature that sits on top of your windows, follows your cursor and reacts to being petted, carried, shaken or left alone.",
        text: "Twenty-one moods and a customise panel. Only the buddy itself catches mouse clicks.",
      },
      {
        label: "A decision I’d defend",
        lead: "Electron, because the app needs a transparent, click-through, always-on-top window.",
        text: "That window type is the product. The cost is installer size, and I took it on knowing it.",
      },
      {
        label: "How it fits together",
        items: [
          "The Electron main process handles everything the operating system owns: the window, the cursor, staying on top, idle time, updates and the tray icon.",
          "A preload script gives the page a list of named calls, such as dragStart and setClickThrough, so the interface asks the main process for things and doesn’t do them itself.",
          "The React page draws the buddy and keeps its state in a Zustand store. Settings are saved between restarts, with a version number so they can change later.",
          "Music, video, full-screen and GPU detection run in a separate small C# program that the app starts and talks to over standard input and output. It only runs while a feature that needs it is on, and it restarts after a crash, up to five times in a row.",
        ],
      },
      {
        label: "A second decision I’d defend",
        lead: "A face from the name, with one hash per trait.",
        text: "The same name always makes the same buddy. Each trait, such as the shape or the eyes, is hashed from the name and its own key, instead of being drawn in turn from one random sequence. So adding a new trait later never changes anyone’s existing buddy.",
      },
      {
        label: "Problems the design had to solve",
        items: [
          "Click-through. The window is transparent and ignores the mouse, so clicks reach the desktop behind it. Electron still forwards mouse moves, and the page checks what is under the cursor and only switches clicks on over the buddy or the settings panel.",
          "Seeing the mouse outside the window. A page only sees the mouse over its own window, so the main process reads the cursor about 60 times a second and sends it across. That is how the eyes follow it anywhere on screen.",
          "Staying on top on Windows. Electron’s default level tucks the window under the taskbar, and games and video players can cover it. Blimo uses a higher level and re-applies it every second.",
        ],
      },
      {
        label: "Not there yet",
        text: "There are no automated tests yet.",
      },
      {
        label: "Shipping and privacy",
        items: [
          "The Windows installer updates itself from GitHub Releases and needs no admin rights.",
          "Neither build is code-signed. Windows shows “Windows protected your PC” once. macOS needs Open Anyway in Privacy & Security.",
          "On Mac it lives in the menu bar and tells you about updates instead of installing them.",
          "It reads cursor position and idle time, never keystroke content, and contacts GitHub only to check for updates.",
          "Music and movie reactions are Windows-only for now.",
        ],
      },
      {
        label: "How it was built",
        text: "I designed the architecture. AI coding assistants helped write the code, and it’s still being added to.",
      },
      {
        label: "Releases",
        releases: [
          { text: "v1.4.0 · Focus timer with breaks, and gentle reminders", date: "Jan 2027" },
          { text: "v1.3.0 · A new settings panel, and share your buddy with a code", date: "26 Nov" },
          { text: "v1.2.1 · Mac fixes: goes anywhere on screen, drags first time, opens without a “damaged” warning", date: "10 Nov" },
          { text: "v1.2.0 · macOS support, Apple Silicon and Intel", date: "25 Oct" },
          { text: "v1.1.0 · Reacts to music, videos and full-screen activity", date: "18 Oct" },
          { text: "v1.0.1 · Stays on top, Quiet mode, Start with Windows, new icon", date: "14 Oct" },
          { text: "v1.0.0 · First full release", date: "12 Oct" },
          { text: "v0.3.0 · Early access", date: "11 Oct" },
          { text: "v0.2.0 · Early access", date: "10 Oct" },
          { text: "v0.1.0 · First build", date: "9 Oct" },
        ],
      },
    ],
  },
  {
    slug: "afterred",
    name: "AfterRed",
    kind: "Software",
    // afterred-check (the command-line tool) works; the desktop app is still a plan. Keep the two apart as the code lands.
    status: "In development",
    meta: "In development · afterred-check works today · Desktop alpha planned for June 2027",
    summary: "Tells you whether a failed GitHub Actions run was your change, or the flaky test again.",
    tags: ["Electron", "TypeScript", "SQLite"],
    lead: "Your CI failed. Was it your change, or the flaky test again? AfterRed is a free, open-source desktop app that will answer that. Think Sentry, but for CI failures: it compares a failed run with the last one that passed, shows what changed, and recognises failures it’s seen before.",
    // A real capture: afterred-check's --html report (the repo's README image). The concept mockups stay on /afterred.
    image: {
      src: "/afterred/report-top-dark.webp",
      srcLight: "/afterred/report-top-light.webp",
      width: 1920,
      height: 1460,
      alt: "The afterred-check report for vitejs/vite: 16 of 25 failed runs (64%) failed with an error that also happened on another commit. A bar splits them into 10 possibly flaky, 6 that keep coming back and 9 on one commit only. The top item is a Windows HMR test that timed out on 11 commits and passed with no code change once, with its error and a chart of failures per day.",
      caption: "Real output: afterred-check’s web report on Vite’s failed runs, 27 to 30 November 2026. The desktop app isn’t built yet.",
    },
    // The logo, not a capture: there's no desktop app to capture yet.
    thumb: { src: "/work/thumbs/afterred-dark.webp", srcLight: "/work/thumbs/afterred-light.webp" },
    logo: { src: "/afterred/mark-dark.svg", srcLight: "/afterred/mark-light.svg", width: 87, height: 31 },
    facts: [
      ["Status", "afterred-check works; desktop app planned"],
      ["Built so far", "afterred-check: finds repeat failures, and explains one failed run"],
      ["First test", "6 in 10 failed runs were a repeat"],
      ["Planned stack", "Electron, React, TypeScript, SQLite"],
      ["Licence", "Apache-2.0, free"],
      ["Public alpha", "Planned for June 2027"],
    ],
    links: [
      { label: "Project page", href: "/afterred" },
      { label: "Try afterred-check", href: "https://github.com/jaineeldev/afterred/tree/main/cli#readme" },
      { label: "Repo", href: "https://github.com/jaineeldev/afterred" },
      { label: "Share a CI failure", href: "https://github.com/jaineeldev/afterred/issues/new?template=ci-failure-story.yml" },
    ],
    sections: [
      {
        label: "The problem",
        lead: "Getting the error out of a failed CI run is usually the quick part. Working out what it means is the slow part.",
        text: "Is it new, is it the flaky test again, or did something change since the last green run? GitHub shows one run at a time and deletes logs after its retention period, so the history you’d need is often gone.",
      },
      {
        label: "What it will do",
        items: [
          "Pick the last passing run on the same workflow, branch and event, say why it chose it, and let you change it.",
          "Show what changed in between: commits, lockfile and dependency versions, job durations and the runner image.",
          "Label every finding by how sure it is: Confirmed, Possible factor, Historical pattern or Unknown.",
          "Recognise failures it has seen before, and keep logs on your machine after GitHub deletes them.",
        ],
      },
      {
        label: "A decision I’d defend",
        lead: "Local-first and read-only.",
        text: "There’s no account and no server, so nothing holds your GitHub token or logs except your own computer. It signs in through a GitHub App with read-only access, so it can’t change your code. The cost is that version 1 has no shared team view.",
      },
      {
        label: "A second decision I’d defend",
        lead: "No AI in the core.",
        text: "Every finding comes from rules you can check, and shows the evidence behind it. A tool that guesses about why your build failed has to be right every time to be trusted; one that shows its working only has to be honest.",
      },
      {
        label: "The hard part",
        items: [
          "Recognising the same failure twice. Error text changes between runs (timestamps, IDs, temp paths, even which operating system ran it), so it’s normalised before it’s fingerprinted. That part now works on real logs.",
          "Choosing the right baseline. The nearest earlier passing run on the same workflow, branch and event, explained, with a manual override for when that guess is wrong. afterred-check already picks it and lists what changed since; the first real test showed a branch updated from main can drag in hundreds of unrelated commits, so it now says so and treats them as weak clues.",
        ],
      },
      {
        label: "What the first test found",
        lead: "Most red runs are an old problem coming back.",
        text: "I took the last 25 failed runs from each of 8 big open-source projects, including Vite, Next.js, Prisma and Node.js, and matched their failures. In about 6 out of 10 failed runs (117 of 195), the error had already happened on a different commit.",
      },
      {
        label: "Where it stands",
        text: "afterred-check, a command-line tool, works today. Point it at any GitHub repo and it lists the failures that keep coming back, or give it one failed run and it says whether the error happened before, which earlier run passed, and what changed since: commits, dependency versions, lockfiles, workflow files and the runner image. For a pull request it lists the pull request's own changes and anything new on main separately, and it can save the answer as a web page. The name, logo, interface mockups and roadmap for the desktop app are done, and the app build starts in 2027.",
      },
    ],
  },
  {
    slug: "hawthorne",
    name: "Hawthorne Corner Store",
    kind: "Website",
    status: "Live",
    meta: "Live · Since 2025",
    summary: "The website for a Brisbane convenience store, in production since 2025.",
    tags: ["React", "Vite", "Tailwind"],
    lead: "The website for a Brisbane convenience store, built for an actual owner and actual foot traffic.",
    image: {
      src: "/projects/hawthorne.webp",
      width: 1280,
      height: 800,
      alt: "The Hawthorne Corner Store website",
      caption: "The live site.",
    },
    thumb: { src: "/work/thumbs/hawthorne.webp" },
    facts: [
      ["Stack", "React, Vite, Tailwind, Vercel"],
      ["Status", "In production since 2025"],
      ["Client", "A local store, real customers"],
    ],
    links: [{ label: "Live site", href: "https://hawthornecornerstore.com.au" }],
    sections: [
      {
        label: "What it does",
        items: [
          "Opening hours with an open or closed status",
          "Click to call, directions and Google reviews",
          "What is in stock, and in-store services such as dry cleaning drop-off and SodaStream gas exchange",
        ],
      },
      {
        label: "Where it stands",
        text: "In production since 2025 and still the store’s primary online presence.",
      },
    ],
  },
  {
    slug: "velo",
    name: "Velo",
    kind: "Software",
    status: "", // no badge
    meta: "2026",
    summary: "Client workflow for Australian freelance devs and agencies.",
    tags: ["Next.js", "Supabase", "Postgres"],
    lead: "Client workflow for Australian freelance devs and agencies: proposals, approvals, milestones, invoicing, PDF export and a client portal in one flow.",
    image: {
      src: "/projects/velo.webp",
      width: 1280,
      height: 800,
      alt: "The Velo marketing site",
      caption: "The Velo marketing site.",
    },
    thumb: { src: "/work/thumbs/velo.webp" },
    facts: [
      ["Stack", "Next.js, TypeScript, Supabase (auth and Postgres), Resend, Stripe"],
      ["Status", "Built, not taking sign-ups"],
    ],
    links: [
      { label: "Marketing site", href: "https://project-velo.vercel.app/" },
      { label: "Source", href: "https://github.com/jaineeldev/project-velo" },
    ],
    sections: [
      {
        label: "What it covers",
        items: ["Proposals and client approvals", "Milestones", "Invoicing and PDF export", "A client portal"],
      },
      {
        label: "A decision I’d defend",
        lead: "Share links that are safe to hand out.",
        text: "A proposal reaches a client as a link with a 64-character random token. A malformed token and an unknown one get the same not-found page, so a guess teaches an attacker nothing. Share pages are never cached, and they are rate limited to 30 requests a minute per IP address, which cuts off anyone trying to guess tokens.",
      },
      {
        label: "Only one approval can win",
        text: "Approving a proposal creates the project, its milestones and the deposit invoice in a single transaction, so a failure halfway can’t leave a project with no invoice. The proposal is claimed first, with an update that only matches one still marked as sent, so a double click or two open tabs can’t create two projects.",
      },
      {
        label: "A trade-off",
        lead: "The rate limiter fails open.",
        text: "It uses Upstash Redis when that is set up, and a counter in memory while developing. If Upstash is down, requests are let through and the error is logged. Failing closed would lock every visitor out during an outage.",
      },
      {
        label: "Where it stands",
        text: "The core workflow is built: proposals, client approval, milestones, invoices and PDF export. The site stays up as a showcase, but it isn’t taking sign-ups or waitlist entries.",
      },
    ],
  },
  {
    slug: "irtx",
    name: "Incident Response Exercise",
    kind: "Security",
    status: "Complete",
    meta: "Complete · Aug 2026 · Cert IV group project",
    summary: "Led the red team in a six-person exercise that tested an incident response plan. The blue team caught two of three attacks.",
    tags: ["Red team", "Metasploit", "Incident response"],
    lead: "A six-person incident response exercise for a fictional company, RightPoint, run as three red-versus-blue pairs on an isolated lab network. I led the red team and wrote the playbook for the phishing attack.",
    facts: [
      ["Role", "Red team lead"],
      ["Team", "Six: three red, three blue, with the teacher observing as a purple team"],
      ["Attacks", "Phishing with a reverse TCP payload, a vsftpd 2.3.4 backdoor, a denial of service"],
      ["Lab", "Isolated Kali Linux, Metasploitable 2 and Ubuntu machines"],
      ["Live run", "28 August 2026, inside a two-hour window"],
      ["Measured against", "NIST SP 800-61"],
    ],
    sections: [
      {
        label: "My attack",
        items: [
          "A single phishing email, relayed through the blue team’s mail server, linking to a Linux reverse TCP payload built with msfvenom and served from Kali.",
          "A blue team member playing the target had to click the link, download the file and run it. That opened a Meterpreter session on my listener.",
          "Proof of access was two harmless commands, getuid and sysinfo. The session was closed straight after.",
          "Each step went into an attack log with the message ID, payload hash and timestamps, so the blue team’s logs could be matched against mine afterwards.",
        ],
      },
      {
        label: "A decision I’d defend",
        lead: "No evasion. The payload stayed plain, with no encoders.",
        text: "The exercise measured whether the blue team could detect and respond, not whether I could slip past them. The rules in my playbook also limited us to one attempt, no persistence, no lateral movement and no data theft without approval, and kept every action inside the lab.",
      },
      {
        label: "What happened",
        items: [
          "The blue team caught two of the three attacks. The vsftpd backdoor was spotted within a minute, from traffic on port 6200 and a root shell started by the vsftpd process.",
          "My phishing payload ran at 08:30 and was identified at 08:42. It was contained at 08:58.",
          "The denial of service was not detected.",
          "The blue team caught post-exploitation behaviour, such as the command-and-control connection and the backdoor shells. It did not catch the delivery: the phishing email, or the exploit traffic aimed at the FTP service.",
          "Observers noted the blue team spent more time reading raw logs than using its alerting dashboards.",
        ],
      },
      {
        label: "What I’d change",
        items: [
          "Test the lab before the live run. Static IP addresses made the network fragile, and fixing it cost about 15 minutes of a two-hour window.",
          "Keep the playbooks and the real lab configuration in step, so nobody re-checks basic connectivity on the day.",
          "Pair any firewall change made for an attack with a written teardown step, so cleanup isn’t left to memory.",
          "Practise the communication plan properly. Skipping it in rehearsal forced a full reset of the practice run.",
          "Put more weight on people. One urgent-sounding pretext was enough to get the payload run.",
        ],
      },
      {
        label: "Where it came from",
        text: "A Cert IV in Cybersecurity group assessment. I authored the red team playbook and the reporting templates, and contributed to the project charter and the closure reports. The classmates and the teacher aren’t named here.",
      },
    ],
  },
  {
    slug: "cloud-security-plan",
    name: "Cloud Security Plan",
    kind: "Security",
    status: "Complete",
    meta: "Complete · Cert IV assessment",
    summary: "A security upgrade plan for a fictional coffee franchise’s single-server AWS ordering site, within a AU$200,000 budget.",
    tags: ["AWS", "CloudFormation", "Security design"],
    lead: "A cloud security plan for Rossco’s Coffee, a fictional five-store franchise running its online ordering site on one AWS server: what was wrong, what to build instead, how to move over without downtime, and what to do when something breaks.",
    facts: [
      ["Scenario", "A fictional franchise with five stores and over 800 customers"],
      ["Budget", "AU$200,000"],
      ["Platform", "AWS, deployed with CloudFormation"],
      ["Covers", "Evaluation, upgrade plan, testing and migration, monitoring, cloud incident response"],
      ["Framework", "NIST four-phase incident response model"],
    ],
    sections: [
      {
        label: "What I found",
        items: [
          "One small EC2 instance ran the website, the application and the database. A single point of failure.",
          "Web and SSH access were open to the whole internet, and the site used plain HTTP, so logins and payment details travelled unencrypted.",
          "The database root password was hard-coded in the CloudFormation user-data script.",
          "One shared IAM user, no multi-factor authentication and no least-privilege roles, so nobody was accountable for what was done.",
          "No web application firewall, load balancer, backups, disaster recovery or data loss prevention.",
        ],
      },
      {
        label: "What I proposed",
        items: [
          "Web servers in an Auto Scaling Group across two Availability Zones, behind a load balancer that ends HTTPS.",
          "A web application firewall on the load balancer, aimed at the fake orders the business was seeing, plus a network firewall.",
          "The database in a private subnet, encrypted at rest and in transit, with a standby in the other zone.",
          "Individual IAM roles with multi-factor authentication, and CloudTrail recording every action.",
        ],
      },
      {
        label: "A decision I’d defend",
        lead: "Managed AWS services, in one region.",
        text: "Rossco’s has no security team and a fixed budget, so every control uses a managed service instead of custom tooling. I ruled out a second region as not worth the cost for five stores. Two Availability Zones cover the likelier failure, one instance or one zone going down.",
      },
      {
        label: "Moving over safely",
        text: "A blue-green move inside AWS. The old environment keeps serving customers until the new one has passed testing, and traffic can be switched back if it doesn’t. Development, staging and production use the same CloudFormation templates, so the security settings match at every stage.",
      },
      {
        label: "Where it came from",
        text: "Built for an assessment in my Cert IV in Cybersecurity, against a case study business.",
      },
    ],
  },
  {
    slug: "fingerprint",
    name: "System Fingerprint Tool",
    kind: "Security",
    status: "Complete",
    meta: "Complete · 2025 · Cert IV assessment",
    summary: "Collects host details and scans all 65,535 TCP ports with 200 threads into a CSV inventory.",
    tags: ["Python", "Tkinter"],
    lead: "A Python GUI that collects a computer’s fingerprint, scans every local TCP port with 200 threads, and appends the results to a CSV inventory.",
    image: {
      src: "/work/system-fingerprint-tool.webp",
      width: 980,
      height: 546,
      alt: "The System Fingerprint Tool window",
      caption: "The desktop app.",
    },
    thumb: { src: "/work/thumbs/fingerprint.webp" },
    facts: [
      ["Stack", "Python, Tkinter"],
      ["Items", "Eight, seven optional"],
      ["Scans", "All 65,535 TCP ports, local machine"],
      ["Output", "CSV, one new row per save"],
    ],
    links: [{ label: "Source", href: "https://github.com/jaineeldev/system-fingerprint-tool" }],
    sections: [
      {
        label: "What it collects",
        items: [
          "Computer name, IP address and MAC address",
          "Processor model and operating system",
          "System time and internet speed",
          "Active TCP ports",
        ],
      },
      {
        label: "How it works",
        text: "Tick the items you want, run the collection, then Save / Append to add a new row to the inventory CSV. The port scan splits 1 to 65,535 across 200 threads with a 0.15 second timeout per port. The computer name is always included.",
      },
      {
        label: "Where it came from",
        text: "Built for an assessment in my Cert IV in Cybersecurity, so some of its limits come from the assessment’s rules rather than my own tuning.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
