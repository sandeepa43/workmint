import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { ResumeDocument } from "@/components/resume/templates";
import { resumeTemplateBySlug, resumeTemplatePages } from "@/lib/catalog";
import { demoProfile } from "@/lib/profile";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => resumeTemplatePages.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const page = resumeTemplateBySlug(slug);
  if (!page) return { title: "Resume template" };
  return pageMetadata({ title: page.title, description: page.description, path: `/resume-builder/templates/${page.slug}` });
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const page = resumeTemplateBySlug(slug);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Resume builder", href: "/resume-builder" },
    { name: "Templates", href: "/resume-builder/templates" },
    { name: page.title, href: `/resume-builder/templates/${page.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ArticleLayout crumbs={crumbs} kicker="Resume template" title={page.title} lede={page.description} advertise>
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper-deep p-4">
          <ResumeDocument profile={demoProfile} template={page.template} />
        </div>
        <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">When to use it</h2>
        <p className="mt-3 leading-7 text-moss">{page.when}</p>
        <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">What to leave out</h2>
        <p className="mt-3 leading-7 text-moss">{page.avoid}</p>
        <Notes items={["The sample is Asha Menon’s profile, so you can see the layout. Replace it with yours in the builder."]} />
        <NextLinks
          links={[
            { href: `/resume-builder?template=${page.template}`, label: "Use this template" },
            { href: "/resume-builder/examples", label: "Profession examples" },
            { href: "/ats-checker", label: "Check it against a job" },
          ]}
        />
      </ArticleLayout>
    </>
  );
};

export default Page;
