import type { NextConfig } from "next";

// Static export: `npm run build` writes plain files to ./out, which any host
// can serve (Vercel, Cloudflare Pages, or an ordinary web server).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
