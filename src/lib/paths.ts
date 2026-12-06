import { posts } from "@/lib/blog";
import { coldPages, coverExamples, invoiceTemplatePages, resumeExamples, resumeTemplatePages } from "@/lib/catalog";
import { tools } from "@/lib/tools";

export const indexablePaths = () => {
  const paths = [
    "/",
    "/tools",
    "/templates",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    ...tools.map((tool) => tool.href),
    ...posts.map((post) => `/blog/${post.slug}`),
    "/resume-builder/templates",
    ...resumeTemplatePages.map((page) => `/resume-builder/templates/${page.slug}`),
    "/resume-builder/examples",
    ...resumeExamples.map((page) => `/resume-builder/examples/${page.slug}`),
    "/cover-letter-generator/examples",
    ...coverExamples.map((page) => `/cover-letter-generator/examples/${page.slug}`),
    "/invoice-generator/freelance-invoice",
    "/invoice-generator/gst-invoice",
    "/invoice-generator/templates",
    ...invoiceTemplatePages.map((page) => `/invoice-generator/templates/${page.slug}`),
    ...coldPages.map((page) => `/cold-email-templates/${page.slug}`),
  ];
  return [...new Set(paths)];
};
