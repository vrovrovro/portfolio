import type { NextConfig } from "next";

const config: NextConfig = {
  // The screenshots are already sized and compressed.
  images: { unoptimized: true },
};

export default config;
