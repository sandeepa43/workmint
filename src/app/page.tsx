import { JsonLd } from "@/components/seo/blocks";
import { HomePage } from "@/components/home/home-page";
import { pageMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Free ATS resume builder and career tools",
  description: "Create a resume, cover letter, invoice, and cold email in the browser. Free, no signup, and the documents stay on your device.",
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
