import path from "node:path";
import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: path.join(__dirname),
  basePath: isGithubPages ? "/Portfolio" : "",
  assetPrefix: isGithubPages ? "/Portfolio/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
