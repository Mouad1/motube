import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // better-sqlite3 est un module natif Node.js — le passer en external
  serverExternalPackages: ["better-sqlite3"],
  // Turbopack (Next.js 16 default)
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
