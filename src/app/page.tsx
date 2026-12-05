import { JsonLd } from "@/components/seo/blocks";
import { HomePage } from "@/components/home/home-page";
import { pageMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your next big move starts here",
  description: site.description,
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
