import type { NextConfig } from "next";

const isGithubPages = process.env.BUILD_TARGET === "gh-pages";
const repoName = process.env.REPO_NAME || "tuttogusto-v2";

const nextConfig: NextConfig = {
  ...(isGithubPages ? { output: "export", basePath: `/${repoName}`, trailingSlash: true } : {}),
  images: isGithubPages
    ? { unoptimized: true }
    : {
        formats: ["image/avif", "image/webp"],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
      },
  reactCompiler: true,
};

export default nextConfig;
