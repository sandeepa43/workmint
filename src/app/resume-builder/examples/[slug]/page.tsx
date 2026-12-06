import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { ResumeDocument } from "@/components/resume/templates";
import { resumeExampleBySlug, resumeExamples } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => resumeExamples.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const page = resumeExampleBySlug(slug);
  if (!page) return { title: "Resume example" };
  return pageMetadata({ title: page.title, description: page.description, path: `/resume-builder/examples/${page.slug}` });
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const page = resumeExampleBySlug(slug);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Resume builder", href: "/resume-builder" },
    { name: "Examples", href: "/resume-builder/examples" },
    { name: page.profile.headline, href: `/resume-builder/examples/${page.slug}` },
  ];
  const others = resumeExamples.filter((item) => item.slug !== page.slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ArticleLayout crumbs={crumbs} kicker="Resume example" title={page.title} lede={page.description} advertise>
        <p className="leading-7 text-moss">{page.why}</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-paper-deep p-4">
          <ResumeDocument profile={page.profile} template={page.template} />
        </div>
        <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">What to copy</h2>
        <div className="mt-3">
          <Notes items={page.notes} />
        </div>
        <NextLinks
          links={[
            { href: "/resume-builder", label: "Build a resume" },
            { href: "/ats-checker", label: "Check it against a job" },
            ...others.map((item) => ({ href: `/resume-builder/examples/${item.slug}`, label: item.profile.headline })),
          ]}
        />
      </ArticleLayout>
    </>
  );
};

export default Page;
