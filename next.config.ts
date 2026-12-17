import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle: the Docker image ships only .next/standalone.
  output: "standalone",
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // next dev writes its own agent-rules block into AGENTS.md otherwise.
  agentRules: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
