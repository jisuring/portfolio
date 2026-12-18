/** @type {import('next').NextConfig} */
const nextConfig = {
  // 정적 파일로 내보내서 Vercel, Netlify, GitHub Pages 어디에나 올릴 수 있게 합니다.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
