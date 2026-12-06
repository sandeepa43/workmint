import { site } from "@/lib/site";
import type { Metadata } from "next";

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

export const pageMetadata = ({
  title,
  description,
  path,
  index = true,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  type?: "website" | "article";
}): Metadata => ({
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: {
    title,
    description,
    type,
    url: absoluteUrl(path),
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: index ? { index: true, follow: true } : { index: false, follow: false },
});
