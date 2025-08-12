import type { NextConfig } from "next";

const repo = "my-repo"; // change to your repo name

const nextConfig: NextConfig = {
  output: "export", // enables static export
  images: { unoptimized: true }, // GH Pages can't run image optimizer
  basePath:
    process.env.NODE_ENV === "production"
      ? "/frontend-mentor-dropdown-section"
      : "",
  assetPrefix:
    process.env.NODE_ENV === "production"
      ? "/frontend-mentor-dropdown-section/"
      : "",
  trailingSlash: true,
};

export default nextConfig;
