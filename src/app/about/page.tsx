import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export const metadata = pageMetadata({
  title: "About WorkMint",
  description: "WorkMint is a free toolkit for resumes, applications, invoices, and the other paperwork of a working life. Documents stay in the browser.",
  path: "/about",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <JsonLd data={organizationSchema()} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="About"
      title="A toolkit, not a marketplace"
      lede="WorkMint is a set of free tools for getting work and getting paid. One profile can feed a resume, a letter, an invoice, and a short email."
    >
      <div className="grid gap-4 leading-7 text-moss">
        <p>
          The tools run in your browser. A resume you type is not uploaded to a WorkMint account, because there is no account. Export the profile JSON if you want a backup, and download PDFs through the print dialog.
        </p>
        <p>
          The salary calculator is written for Indian CTC offers and says so. Invoices can be INR, USD, EUR, or GBP. Guides are specific on purpose: a fresher resume is not a senior resume with the dates deleted.
        </p>
        <p>
          Letters are filled from a visible template. They are not sent to an outside model. The ATS checker scores keyword overlap. It does not predict an interview, and the page says that.
        </p>
      </div>
      <NextLinks links={[{ href: "/tools", label: "Browse the tools" }, { href: "/privacy-policy", label: "Privacy" }, { href: "/contact", label: "Contact" }]} />
    </ArticleLayout>
  </>
);

export default Page;
