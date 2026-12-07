import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { resumeExamples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Resume builder", href: "/resume-builder" },
  { name: "Examples", href: "/resume-builder/examples" },
];

export const metadata = pageMetadata({
  title: "Resume examples by role",
  description: "Resume examples for a frontend developer, a software engineer, and a fresher or student. Each one is a different career, not a swapped job title.",
  path: "/resume-builder/examples",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Examples"
      title="Resume examples with the reasoning attached"
      lede="These are fictional people with specific work. Copy the structure, not the biography. A page that only changes the job title is not an example."
      advertise
    >
      <ul className="grid gap-4">
        {resumeExamples.map((page) => (
          <li key={page.slug}>
            <Link href={`/resume-builder/examples/${page.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-mint/40">
              <h2 className="text-2xl font-bold tracking-tight text-ink">{page.title}</h2>
              <p className="mt-2 text-sm leading-6 text-moss">{page.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <NextLinks links={[{ href: "/resume-builder", label: "Build your own" }, { href: "/resume-builder/templates", label: "Choose a template" }]} />
    </ArticleLayout>
  </>
);

export default Page;
