import { site } from "@/content/site";
import { projects } from "@/content/projects";
import WorkIndex from "@/components/WorkIndex";
import Guestbook from "@/components/Guestbook";

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <p className="hero-role">{site.role}</p>
        <h1 className="hero-statement">{site.intro}</h1>
      </section>

      <section id="work" className="section wrap" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">작업</h2>
          <p className="muted">{projects.length}개 프로젝트</p>
        </div>
        <WorkIndex projects={projects} />
      </section>

      <section id="about" className="section wrap about" aria-labelledby="about-title">
        <h2 id="about-title">소개</h2>
        <div className="about-body">
          {site.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="about-skills">
          <h3>다루는 도구</h3>
          <ul>
            {site.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="guestbook" className="section wrap guestbook-section" aria-labelledby="guestbook-title">
        <h2 id="guestbook-title">방명록</h2>
        <Guestbook />
      </section>

      <section id="contact" className="section wrap contact" aria-labelledby="contact-title">
        <h2 id="contact-title">연락하기</h2>
        <p className="muted">함께할 일이 있다면 메일로 알려 주세요.</p>
        <a className="contact-mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </section>
    </>
  );
}
