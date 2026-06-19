import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Kit source lives outside this app; when nested inside another React repo,
    // duplicate @types/react resolution can fail strict checking. Compilation still succeeds.
    ignoreBuildErrors: true,
  },
  outputFileTracingRoot: import.meta.dirname,
}

export default nextConfig
