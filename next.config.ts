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
      { source: "/cv-maker", destination: "/resume-builder", permanent: true },
      { source: "/resume-maker", destination: "/resume-builder", permanent: true },
      { source: "/free-resume-builder", destination: "/resume-builder", permanent: true },
      { source: "/resume-creator", destination: "/resume-builder", permanent: true },
      { source: "/online-resume-builder", destination: "/resume-builder", permanent: true },
      { source: "/resume-builder-free", destination: "/resume-builder", permanent: true },
      { source: "/resume-builder/start", destination: "/resume-builder", permanent: true },
      { source: "/resume-templates", destination: "/resume-builder/templates", permanent: true },
      { source: "/resume-templates/:slug", destination: "/resume-builder/templates/:slug", permanent: true },
      { source: "/resume-examples", destination: "/resume-builder/examples", permanent: true },
      { source: "/resume-examples/:slug", destination: "/resume-builder/examples/:slug", permanent: true },
      { source: "/cover-letter-examples", destination: "/cover-letter-generator/examples", permanent: true },
      { source: "/cover-letter-examples/:slug", destination: "/cover-letter-generator/examples/:slug", permanent: true },
      { source: "/free-invoice-generator", destination: "/invoice-generator", permanent: true },
      { source: "/invoice-creator", destination: "/invoice-generator", permanent: true },
      { source: "/invoice-maker", destination: "/invoice-generator", permanent: true },
      { source: "/invoice-templates", destination: "/invoice-generator/templates", permanent: true },
      { source: "/invoice-templates/freelancer", destination: "/invoice-generator/freelance-invoice", permanent: true },
      { source: "/invoice-templates/gst", destination: "/invoice-generator/gst-invoice", permanent: true },
      { source: "/invoice-templates/:slug", destination: "/invoice-generator/templates/:slug", permanent: true },
      { source: "/email-templates", destination: "/cold-email-templates", permanent: true },
      { source: "/email-templates/job-application", destination: "/cold-email-templates/recruiter-outreach", permanent: true },
      { source: "/email-templates/job-referral", destination: "/cold-email-templates/job-referral", permanent: true },
      { source: "/ats-resume-checker", destination: "/ats-checker", permanent: true },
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
