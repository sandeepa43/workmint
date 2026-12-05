import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/cold-email-generator", destination: "/cold-email-templates", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/templates/resume", destination: "/resume-builder/templates", permanent: true },
      { source: "/templates/invoice", destination: "/invoice-generator/templates", permanent: true },
      { source: "/templates/cold-email", destination: "/cold-email-templates", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
