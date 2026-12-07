import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { resumeTemplatePages } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Resume builder", href: "/resume-builder" },
  { name: "Templates", href: "/resume-builder/templates" },
];

export const metadata = pageMetadata({
  title: "Free resume templates",
  description: "ATS-friendly, modern, professional, and one-page resume templates. All single column, all real text, and free to download as a PDF.",
  path: "/resume-builder/templates",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Templates"
      title="Resume templates that stay in one column"
      lede="Each page uses one of the three layouts in the builder. The words do not change when you switch. Pick the one that fits the length of the career, then edit it."
      advertise
    >
      <ul className="grid gap-4">
        {resumeTemplatePages.map((page) => (
          <li key={page.slug}>
            <Link href={`/resume-builder/templates/${page.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-mint/40">
              <h2 className="text-2xl font-bold tracking-tight text-ink">{page.title}</h2>
              <p className="mt-2 text-sm leading-6 text-moss">{page.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <NextLinks links={[{ href: "/resume-builder", label: "Open the resume builder" }, { href: "/resume-builder/examples", label: "See examples" }]} />
    </ArticleLayout>
  </>
);

export default Page;
