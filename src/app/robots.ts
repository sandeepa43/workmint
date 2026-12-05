import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

const Robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
  sitemap: `${site.url}/sitemap.xml`,
});

export default Robots;
