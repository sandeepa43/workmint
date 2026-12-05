import { indexablePaths } from "@/lib/paths";
import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

const Sitemap = (): MetadataRoute.Sitemap =>
  indexablePaths().map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

export default Sitemap;
