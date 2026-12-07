import Image from "next/image";
import Link from "next/link";
import BlimoPlayer from "@/components/BlimoPlayer";
import StatusBadge from "@/components/StatusBadge";
import { AFTERRED, BLIMO, HAWTHORNE, VELO, type Underneath } from "@/content/home";
import { getProject } from "@/content/projects";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

/** A link from the project's own list in projects.ts, by label. A missing one is a mistake worth failing the build on. */
function linkTo(slug: string, label: string): string {
  const href = getProject(slug)?.links?.find((l) => l.label === label)?.href;
  if (!href) throw new Error(`projects.ts: ${slug} has no link labelled "${label}"`);
  return href;
}

function Rows({ rows }: { rows: Underneath[] }) {
  return (
    <div className="below">
      <h4>Underneath</h4>
      <dl>
        {rows.map((r) => (
          <div key={r.what}>
            <dt>{r.what}</dt>
            <dd>{r.why}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Title({ name, status, stack }: { name: string; status: string; stack?: string }) {
  return (
    <div className="title">
      <h3>{name}</h3>
      <StatusBadge status={status} />
      {stack && <span className="stack">{stack}</span>}
    </div>
  );
}

/**
 * Work, in full: Blimo first with the real app to try, then AfterRed, Velo and Hawthorne, each with what sits
 * underneath it. Statuses and links come from projects.ts; Blimo's version comes from the latest release.
 */
export default function Work({ blimoVersion }: { blimoVersion?: string }) {
  return (
    <section id="work" aria-labelledby="work-h">
      <h2 className="sr-only" id="work-h">
        Work
      </h2>

      <article className="project lead" id="blimo">
        <div className="wrap">
          <Title name="Blimo" status={blimoVersion ? `Live · v${blimoVersion}` : "Live"} stack={BLIMO.stack} />
          <div className="pitch">
            <p>{BLIMO.pitch}</p>
            <div className="actions">
              <Link className="btn main" href="/blimo">
                Download Blimo
              </Link>
              <a className="btn" href={linkTo("blimo", "Source")} {...EXTERNAL}>
                Source
              </a>
              <Link className="btn" href="/work/blimo">
                Full write-up
              </Link>
            </div>
          </div>
          <BlimoPlayer />
          <p className="stack numbers">{BLIMO.numbers}</p>
          <Rows rows={BLIMO.underneath} />
        </div>
      </article>

      <article className="project" id="afterred">
        <div className="wrap">
          <div className="split">
            <div className="copy">
              <Title name="AfterRed" status="In development" />
              <p>{AFTERRED.pitch}</p>
              <span className="stack">{AFTERRED.stack}</span>
              <div className="actions">
                <a className="btn" href={linkTo("afterred", "Try afterred-check")} {...EXTERNAL}>
                  Run the check
                </a>
                <Link className="btn" href="/work/afterred">
                  Full write-up
                </Link>
              </div>
            </div>
            {/* A real capture: afterred-check's --html report on Vite's failed runs (27–30 Nov 2026). The desktop app isn't built. */}
            <div className="shot">
              <Image
                className="themed-dark"
                src="/afterred/report-top-dark.webp"
                width={1920}
                height={1460}
                alt="The afterred-check report for vitejs/vite: 16 of 25 failed runs (64%) failed with an error that also happened on another commit. Top item: a Windows HMR test that timed out on 11 commits and passed with no code change once."
              />
              <Image
                className="themed-light"
                src="/afterred/report-top-light.webp"
                width={1920}
                height={1460}
                alt="The afterred-check report for vitejs/vite: 16 of 25 failed runs (64%) failed with an error that also happened on another commit. Top item: a Windows HMR test that timed out on 11 commits and passed with no code change once."
              />
            </div>
          </div>
          <Rows rows={AFTERRED.underneath} />
        </div>
      </article>

      <article className="project" id="velo">
        <div className="wrap">
          <div className="split">
            <div className="copy">
              <Title name="Velo" status="Not taking sign-ups" />
              <p>{VELO.pitch}</p>
              <span className="stack">{VELO.stack}</span>
              <div className="actions">
                <a className="btn" href={linkTo("velo", "Source")} {...EXTERNAL}>
                  Source
                </a>
                <Link className="btn" href="/work/velo">
                  Full write-up
                </Link>
              </div>
            </div>
            <div className="shot">
              <Image src="/projects/velo.webp" width={1280} height={800} alt="The Velo marketing site" />
            </div>
          </div>
          <Rows rows={VELO.underneath} />
        </div>
      </article>

      <article className="project" id="hawthorne">
        <div className="wrap">
          <div className="split">
            <div className="copy">
              <Title name="Hawthorne Corner Store" status="Live" />
              <p>{HAWTHORNE.pitch}</p>
              <span className="stack">{HAWTHORNE.stack}</span>
              <div className="actions">
                <a className="btn" href={linkTo("hawthorne", "Live site")} {...EXTERNAL}>
                  Visit the live site
                </a>
                <Link className="btn" href="/work/hawthorne">
                  Full write-up
                </Link>
              </div>
            </div>
            <div className="shot">
              <Image
                src="/projects/hawthorne.webp"
                width={1280}
                height={800}
                alt="The Hawthorne Corner Store website, showing the shopfront and today’s opening hours"
              />
            </div>
          </div>
          <Rows rows={HAWTHORNE.underneath} />
        </div>
      </article>
    </section>
  );
}
