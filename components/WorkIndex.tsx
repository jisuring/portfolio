"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";

// 프로젝트 목록. 마우스를 올리거나 키보드로 이동하면 오른쪽에 대표 이미지가 바뀝니다.
export default function WorkIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <div className="work">
      <ol className="work-list">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}/`}
              className="work-row"
              data-active={i === active || undefined}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="work-year">{p.year}</span>
              <span className="work-title">{p.title}</span>
              <span className="work-meta">{p.role}</span>
              <span className="work-summary">{p.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
      <figure className="work-preview" aria-hidden="true">
        {current && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.cover} src={current.cover} alt="" />
            <figcaption>
              {current.client}, {current.year}
            </figcaption>
          </>
        )}
      </figure>
    </div>
  );
}
