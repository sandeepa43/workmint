import { ResumeStart } from "@/components/resume/resume-start";
import { FAQSection, HowToSection, JsonLd } from "@/components/seo/blocks";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, howToSchema, webAppSchema } from "@/lib/schema";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: guides.resume.title,
  description: guides.resume.description,
  path: guides.resume.path,
});

const Page = () => (
  <>
    <JsonLd data={webAppSchema(guides.resume.title, guides.resume.description, guides.resume.path)} />
    <JsonLd data={breadcrumbSchema([...guides.resume.crumbs])} />
    <JsonLd data={faqSchema([...guides.resume.faqs])} />
    <JsonLd data={howToSchema(guides.resume.howTitle, guides.resume.description, [...guides.resume.steps])} />
    <Suspense fallback={<p className="px-6 py-16 text-center text-moss">Opening the resume builder…</p>}>
      <ResumeStart />
    </Suspense>
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
      <HowToSection title={guides.resume.howTitle} steps={[...guides.resume.steps]} />
      <FAQSection faqs={[...guides.resume.faqs]} />
    </div>
  </>
);

export default Page;
