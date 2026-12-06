import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { coldPageBySlug, coldPages } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => coldPages.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const page = coldPageBySlug(slug);
  if (!page) return { title: "Cold email" };
  return pageMetadata({ title: page.title, description: page.description, path: `/cold-email-templates/${page.slug}` });
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const page = coldPageBySlug(slug);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Cold email", href: "/cold-email-templates" },
    { name: page.title, href: `/cold-email-templates/${page.slug}` },
  ];
  const others = coldPages.filter((item) => item.slug !== page.slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ArticleLayout crumbs={crumbs} kicker="Cold email" title={page.title} lede={page.description} advertise>
        <p className="text-sm font-semibold text-ink">Subject</p>
        <p className="mt-1 text-moss">{page.subject}</p>
        <pre className="mt-4 overflow-auto rounded-2xl border border-line bg-card p-5 font-sans text-sm leading-7 whitespace-pre-wrap text-ink">{page.body}</pre>
        <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">What makes it answerable</h2>
        <div className="mt-3">
          <Notes items={page.notes} />
        </div>
        <NextLinks
          links={[
            { href: `/cold-email-templates?kind=${page.kind}`, label: "Edit this in the tool" },
            ...others.map((item) => ({ href: `/cold-email-templates/${item.slug}`, label: item.title })),
          ]}
        />
      </ArticleLayout>
    </>
  );
};

export default Page;
