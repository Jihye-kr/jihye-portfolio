import type { NextConfig } from "next";

const SITE = "https://jihye-frontend.vercel.app";
const OLD_HOST = "portofolio-self-kappa-97.vercel.app";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 예전 주소로 들어온 사람을 새 주소의 첫 화면으로 보낸다
      { source: "/:path*", has: [{ type: "host", value: OLD_HOST }], destination: SITE, permanent: true },
      // 예전 사이트의 페이지 주소
      { source: "/:locale(ko|en)/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
