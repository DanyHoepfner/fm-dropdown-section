import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true }, // you can remove this too if you want image optimization
  trailingSlash: true, // optional, Vercel handles routing fine without it
};

export default nextConfig;
