# portfolio

Jiseon의 포트폴리오 사이트입니다. Next.js로 만들었고, 정적 파일로 내보내서 어디에나 올릴 수 있습니다.

## 내용 고치기

코드를 몰라도 아래 두 파일만 고치면 됩니다.

- `content/site.ts`: 이름, 한 줄 소개, 자기소개, 다루는 도구, 이메일, 링크
- `content/projects.ts`: 프로젝트 목록과 상세 내용

프로젝트 이미지는 `public/work/` 폴더에 넣고 `cover: "/work/파일이름.jpg"` 처럼 적어 주세요.
지금 들어 있는 네 개의 프로젝트와 회색 이미지는 예시입니다.

색과 간격은 `app/globals.css` 맨 위의 디자인 토큰에서 바꿀 수 있습니다.

## 방명록 설정하기

방명록 글은 Supabase(무료 데이터베이스)에 저장됩니다. 연결하기 전에는 방명록 자리에 "준비하고 있어요" 문구가 보입니다.

1. supabase.com 에 가입하고 New project로 프로젝트를 만듭니다. 지역은 Seoul을 고르면 됩니다.
2. 왼쪽 메뉴 SQL Editor를 열고, 이 저장소의 `supabase/guestbook.sql` 내용을 전부 붙여 넣은 뒤 Run을 누릅니다.
3. Project Settings > API Keys 에서 아래 두 값을 복사합니다.
   - Project URL (예: `https://abcd1234.supabase.co`)
   - publishable 키 (또는 anon 키). **secret / service_role 키는 쓰면 안 됩니다.**
4. 두 값을 넣는 방법은 둘 중 하나를 고르세요.
   - Vercel을 쓴다면: Vercel 프로젝트 > Settings > Environment Variables 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_KEY` 로 추가하고 다시 배포
   - 또는 `content/site.ts`의 `guestbook` 부분에 직접 붙여 넣기 (지금은 이 방법으로 연결되어 있습니다)

### 올라온 글 공개하기

새 글은 승인 전 상태로 저장되어 바로 보이지 않습니다.
Supabase 대시보드 > Table Editor > `guestbook` 에서 글을 확인하고, `approved` 칸을 `true`로 바꾸면 방명록에 나타납니다.
지우고 싶은 글은 같은 화면에서 행을 삭제하면 됩니다.

스팸을 줄이기 위해 이름은 30자, 글은 500자까지 쓸 수 있고, 같은 브라우저에서는 30초에 한 번만 남길 수 있습니다.

## 내 컴퓨터에서 실행하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 열면 됩니다.

## 배포하기

가장 쉬운 방법은 Vercel입니다.

1. vercel.com 에 깃허브 계정으로 로그인
2. Add New, Project에서 이 저장소를 선택하고 Deploy
3. 이후에는 깃허브에 올릴 때마다 자동으로 반영됩니다

`npm run build`를 실행하면 `out/` 폴더에 정적 파일이 만들어지므로 Netlify나 다른 호스팅에도 올릴 수 있습니다.

## 폴더 구조

```
app/
  layout.tsx          머리말, 꼬리말, 폰트
  page.tsx            첫 화면 (소개, 작업 목록, 자기소개, 연락처)
  work/[slug]/page.tsx  프로젝트 상세 페이지
  globals.css         전체 스타일
components/
  WorkIndex.tsx       작업 목록과 미리보기 이미지
content/
  site.ts             기본 정보
  projects.ts         프로젝트 데이터
public/work/          프로젝트 이미지
```
