import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: false,
    // 노션 프록시 이미지(/api/notion-image?...) 및 기존 로컬 정적 이미지 허용
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/api/notion-image" },
    ],
    // 노션에 외부 이미지 링크를 넣는 경우를 대비한 HTTPS 도메인 허용
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
