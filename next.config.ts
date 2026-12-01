import type { NextConfig } from "next";

const gamePrefixes = ["/simple", "/cool", "/world/game/simple", "/world/game/cool"];
const softwarePrefixes = ["/world/web/simple", "/world/web/cool"];

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  async redirects() {
    const redirects = [
      ["/writing", "/blog"],
      ["/writing/:slug", "/blog/:slug"],
      ["/software/nebularealtime", "/software/nebula-realtime"],
      ...gamePrefixes.flatMap((prefix) => [
        [prefix, prefix.endsWith("/cool") ? "/games/cool" : "/games"],
        [`${prefix}/about`, "/about"],
        [`${prefix}/contact`, "/contact"],
        [`${prefix}/blog`, "/blog"],
        [`${prefix}/blog/:slug`, "/blog/:slug"],
        [`${prefix}/games`, "/games#archive"],
        [`${prefix}/games/:slug`, "/games/:slug"],
        [`${prefix}/projects`, "/games#archive"],
        [`${prefix}/projects/:slug`, "/games/:slug"],
      ]),
      ...softwarePrefixes.flatMap((prefix) => [
        [prefix, prefix.endsWith("/cool") ? "/software/cool" : "/software"],
        [`${prefix}/about`, "/about"],
        [`${prefix}/contact`, "/contact"],
        [`${prefix}/projects`, "/software#archive"],
        [`${prefix}/projects/nebularealtime`, "/software/nebula-realtime"],
        [`${prefix}/projects/:slug`, "/software/:slug"],
      ]),
    ];

    return redirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
