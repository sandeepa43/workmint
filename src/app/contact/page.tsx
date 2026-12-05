import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

export const metadata = pageMetadata({
  title: "Contact",
  description: "WorkMint does not collect messages or documents. There is no account inbox.",
  path: "/contact",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Contact"
      title="There is no inbox for your resume"
      lede="WorkMint does not take uploaded documents, so there is nowhere to send one. A contact form would imply that a person on the other side can see the file. They cannot."
    >
      <div className="grid gap-4 leading-7 text-moss">
        <p>If a sentence in a draft is wrong, edit it. The facts come from the profile saved on this device.</p>
        <p>If a calculator result looks off, read the assumptions on the salary page. It is an estimate, not a filing.</p>
        <p>Privacy, including what this version does not track, is written on the privacy page.</p>
      </div>
      <NextLinks links={[{ href: "/privacy-policy", label: "Privacy and terms" }, { href: "/about", label: "About WorkMint" }]} />
    </ArticleLayout>
  </>
);

export default Page;
