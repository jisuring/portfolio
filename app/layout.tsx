import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.intro,
  openGraph: { title: site.title, description: site.intro, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <header className="site-header wrap">
          <Link href="/" className="wordmark">
            {site.name}
          </Link>
          <nav aria-label="주요 메뉴">
            <Link href="/#work">작업</Link>
            <Link href="/#about">소개</Link>
            <Link href="/#guestbook">방명록</Link>
            <Link href="/#contact">연락하기</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer wrap">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="footer-links">
            {site.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </span>
        </footer>
      </body>
    </html>
  );
}
