import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { coverExampleBySlug, coverExamples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => coverExamples.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const page = coverExampleBySlug(slug);
  if (!page) return { title: "Cover letter example" };
  return pageMetadata({ title: page.title, description: page.description, path: `/cover-letter-generator/examples/${page.slug}` });
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const page = coverExampleBySlug(slug);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Cover letter", href: "/cover-letter-generator" },
    { name: "Examples", href: "/cover-letter-generator/examples" },
    { name: page.title, href: `/cover-letter-generator/examples/${page.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ArticleLayout crumbs={crumbs} kicker="Cover letter example" title={page.title} lede={page.description} advertise>
        <pre className="overflow-auto rounded-2xl border border-line bg-card p-5 font-sans text-sm leading-7 whitespace-pre-wrap text-ink">{page.letter}</pre>
        <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">Why it is written this way</h2>
        <div className="mt-3">
          <Notes items={page.notes} />
        </div>
        <NextLinks
          links={[
            { href: "/cover-letter-generator", label: "Draft yours from your profile" },
            { href: "/resume-builder", label: "Resume builder" },
          ]}
        />
      </ArticleLayout>
    </>
  );
};

export default Page;
