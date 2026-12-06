import { JsonLd } from "@/components/seo/blocks";
import { HomePage } from "@/components/home/home-page";
import { pageMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Free career tools for resumes, letters, and invoices",
  description: "Build an ATS-friendly resume, a cover letter, a cold email, and an invoice in the browser. Free, no account, and the documents stay on your device.",
  path: "/",
});

const Page = () => (
  <>
    <JsonLd data={websiteSchema()} />
    <JsonLd data={organizationSchema()} />
    <HomePage />
  </>
);

export default Page;
