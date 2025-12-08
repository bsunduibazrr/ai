import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  env: {
    NEXT_PUBLIC_TOKEN: process.env.NEXT_PUBLIC_TOKEN || "",
    GEMINI_KEY: process.env.GEMINI_KEY || "",
  },
};

export default nextConfig;
