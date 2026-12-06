import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Terms", href: "/terms" },
];

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "Kitlume is free to use. You keep the documents you create. Calculators are estimates, not filings.",
  path: "/terms",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Terms"
      title="Use the tools. Keep the documents."
      lede="Kitlume is a free website of professional tools. These terms cover kitlume.in."
    >
      <div className="grid gap-4 leading-7 text-moss">
        <p>You can use the tools without an account. The resumes, letters, invoices, and notes you create stay in this browser. You keep them. Kitlume does not claim them.</p>
        <p>
          The salary calculator and any tax line on an invoice are estimates. They are not a tax filing, a payroll calculation, or professional advice. Check the numbers before you send them to an employer or a client.
        </p>
        <p>
          When advertising is turned on, a display ad can appear on public guides and examples. It does not appear inside the resume, letter, or invoice editors, and it is not added to a downloaded PDF. The text you type is not sent to the advertising network.
        </p>
        <p>Do not use the site to break the law, to impersonate someone, or to send a document you know is false. The tools fill drafts from what you enter. You are responsible for what you send.</p>
        <p>The tools are provided as they are. A page can change, and a feature can be removed. Clearing this site’s data in the browser deletes the saved profile.</p>
      </div>
      <NextLinks links={[{ href: "/privacy-policy", label: "Privacy" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }]} />
    </ArticleLayout>
  </>
);

export default Page;
