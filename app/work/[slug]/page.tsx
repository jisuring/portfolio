import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="project wrap">
      <Link href="/#work" className="back">
        전체 작업으로
      </Link>

      <header className="project-head">
        <h1>{p.title}</h1>
        <p className="project-summary">{p.summary}</p>
        <dl className="project-facts">
          <div>
            <dt>연도</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt>클라이언트</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt>역할</dt>
            <dd>{p.role}</dd>
          </div>
          {p.link && (
            <div>
              <dt>링크</dt>
              <dd>
                <a href={p.link.href} target="_blank" rel="noreferrer">
                  {p.link.label}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="project-cover" src={p.cover} alt={`${p.title} 대표 이미지`} />

      <div className="project-body">
        {p.sections.map((s) => (
          <section key={s.heading} className="project-section">
            <h2>{s.heading}</h2>
            <div>
              <p>{s.body}</p>
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.image} alt="" />
              )}
            </div>
          </section>
        ))}
      </div>

      {projects.length > 1 && (
        <nav className="project-next" aria-label="다음 프로젝트">
          <span className="muted">다음 프로젝트</span>
          <Link href={`/work/${next.slug}/`}>{next.title}</Link>
        </nav>
      )}
    </article>
  );
}
