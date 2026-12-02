import Link from "next/link";
import { BACKGROUND, SECURITY_ROWS, SKILLS } from "@/content/home";

/** Security work: three Cert IV pieces, each linking to its own page. */
export function SecurityWork() {
  return (
    <section className="wrap sect" id="security" aria-labelledby="security-h">
      <h2 id="security-h">Security work</h2>
      <ul className="rows">
        {SECURITY_ROWS.map((r) => (
          <li key={r.slug}>
            <b>
              <Link href={`/work/${r.slug}`}>{r.name}</Link>
            </b>
            <span className="when">{r.when}</span>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What I work with: the résumé's skills, in its groups. */
export function WhatIWorkWith() {
  return (
    <section className="wrap sect" id="about" aria-labelledby="about-h">
      <h2 id="about-h">What I work with</h2>
      <dl className="facts">
        {SKILLS.map(([label, items]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Experience and study: work first, then study, newest first. */
export function Background() {
  return (
    <section className="wrap sect" aria-labelledby="background-h">
      <h2 id="background-h">Experience and study</h2>
      <ul className="rows">
        {BACKGROUND.map((r) => (
          <li key={r.what}>
            <b>{r.what}</b>
            {r.when && <span className="when">{r.when}</span>}
            {r.note && <p>{r.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
