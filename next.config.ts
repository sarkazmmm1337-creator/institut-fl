import type { NextConfig } from "next";

// На GitHub Pages сайт живёт в подпапке (/institut-fl) — её передаёт workflow через PAGES_BASE.
const base = process.env.PAGES_BASE || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: base,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base || "/", NEXT_PUBLIC_BASE_PATH: base },
};

export default nextConfig;
