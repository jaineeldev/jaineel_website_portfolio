import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactEnd from "@/components/ContactEnd";
import ProjectBar from "@/components/ProjectBar";
import ProjectImage from "@/components/ProjectImage";
import StatusBadge from "@/components/StatusBadge";
import { getProject, projects, type ProjectSection } from "@/content/projects";
import { latestBlimoRelease } from "@/lib/blimo";
import { rise } from "@/lib/rise";
import "@/app/home.css";
import "@/app/project.css";

export const revalidate = 3600;
// Unknown slugs are turned away by notFound() below. Not `dynamicParams = false`: on Cloudflare (OpenNext, no
// incremental cache) that makes every project page a 404, because the prerendered copies can't be looked up.

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.lead,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} · Jaineel Khatri`, description: project.lead, type: "article" },
  };
}

/** One section as a row: its label on the left, the writing on the right. */
function Section({ section }: { section: ProjectSection }) {
  return (
    <section className="psec" aria-label={section.label}>
      <h2>{section.label}</h2>
      <div className="pbody">
        {"lead" in section && section.lead && <p className="say">{section.lead}</p>}
        {"text" in section && section.text && <p className="txt">{section.text}</p>}
        {"items" in section && (
          <ul className="plist">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {"releases" in section && (
          <ul className="plist rel">
            {section.releases.map((r) => (
              <li key={r.text}>
                <span>{r.text}</span>
                <span className="when">{r.date}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const release = project.slug === "blimo" ? await latestBlimoRelease() : null;
  const logo = project.logo;
  const meta = release ? ["Live", `v${release.version}`, release.month].filter(Boolean).join(" · ") : project.meta;
  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];

  return (
    <>
      <ProjectBar />
      <main className="proj" id="top">
        <div className="wrap rise" style={rise(1)}>
          <Link href="/#work" className="back">
            <span aria-hidden>←</span> Work
          </Link>

          <h1>
            {logo && (
              <span aria-hidden className="flex-none">
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  className={logo.srcLight ? "themed-dark" : ""}
                />
                {logo.srcLight && (
                  <Image src={logo.srcLight} alt="" width={logo.width} height={logo.height} unoptimized className="themed-light" />
                )}
              </span>
            )}
            {project.name}
          </h1>
          <p className="pmeta">
            <StatusBadge status={meta} />
          </p>

          <div className="phead">
            <div className="plede">
              <p>{project.lead}</p>
              {project.links && (
                <div className="plinks">
                  {project.links.map((l, i) => {
                    const cls = i === 0 ? "btn main" : "btn";
                    return l.href.startsWith("http") ? (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {l.label} <span aria-hidden>↗</span>
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} className={cls}>
                        {l.label} <span aria-hidden>→</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            <dl className="facts">
              {project.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {project.image && <ProjectImage image={project.image} />}
        </div>

        <div className="wrap psecs">
          {project.sections.map((s) => (
            <Section key={s.label} section={s} />
          ))}
        </div>

        <div className="wrap">
          <nav className="pnext" aria-label="Next project">
            <Link href={`/work/${next.slug}`}>
              <small>Next project</small>
              <b>
                {next.name} <span className="arr">→</span>
              </b>
            </Link>
          </nav>
        </div>

        <div className="lower">
          <ContactEnd />
        </div>
      </main>
    </>
  );
}
