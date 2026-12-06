import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { coverExamples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Cover letter", href: "/cover-letter-generator" },
  { name: "Examples", href: "/cover-letter-generator/examples" },
];

export const metadata = pageMetadata({
  title: "Cover letter examples",
  description: "Cover letter examples for a frontend developer with experience, and for a fresher who does not have a job title yet.",
  path: "/cover-letter-generator/examples",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Examples"
      title="Cover letters that do not repeat the resume"
      lede="Two situations, two letters. One is for someone who has shipped a product. One is for someone whose proof is an internship and a project."
      advertise
    >
      <ul className="grid gap-4">
        {coverExamples.map((page) => (
          <li key={page.slug}>
            <Link href={`/cover-letter-generator/examples/${page.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-mint/40">
              <h2 className="text-2xl font-bold tracking-tight text-ink">{page.title}</h2>
              <p className="mt-2 text-sm leading-6 text-moss">{page.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <NextLinks links={[{ href: "/cover-letter-generator", label: "Write your own" }]} />
    </ArticleLayout>
  </>
);

export default Page;
