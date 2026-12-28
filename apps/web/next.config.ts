import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // OG 라우트가 폰트를 런타임 경로(readFile)로 읽으므로 번들 트레이스에 잡히지 않는다.
  // 명시하지 않으면 Vercel 함수에 폰트가 빠져 500이 난다(로컬 next start에서는 재현되지 않음).
  outputFileTracingIncludes: {
    "/[locale]/opengraph-image": ["./assets/fonts/**"],
    "/[locale]/skills/[slug]/opengraph-image": ["./assets/fonts/**"],
  },
  // 글꼴 파일 이름에 판 번호가 있어 내용이 바뀌지 않는다 — 다시 묻지 않고 저장해 둔 것을 쓰게 한다
  async headers() {
    return [
      {
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
