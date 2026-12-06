import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Invoice generator", href: "/invoice-generator" },
  { name: "GST invoice", href: "/invoice-generator/gst-invoice" },
];

export const metadata = pageMetadata({
  title: "GST invoice layout for freelancers",
  description: "How to show GST on a freelance invoice when you are registered: one tax line, or CGST and SGST. Not a filing tool.",
  path: "/invoice-generator/gst-invoice",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Freelancing"
      title="Add GST only when you actually charge it"
      lede="A tax line is not decoration. If you are not registered, or this supply is not taxable, leave the rate at zero."
      advertise
    >
      <Notes
        items={[
          "Put your GSTIN on the invoice when you have one. Do not borrow a format from a company that is registered if you are not.",
          "Use one tax line, labeled IGST, for a supply that is integrated. Use the split when you charge CGST and SGST.",
          "The generator labels the split. It does not know your place of supply. You do.",
          "A quotation can use the same tax treatment before the work starts. Switch the document type rather than relabeling an invoice by hand.",
        ]}
      />
      <p className="mt-6 leading-7 text-moss">
        This page will not tell you the turnover at which registration applies. That rule changes, and a calculator on a marketing site is the wrong place to learn it. If you are unsure, ask the person who files your returns before you send the PDF.
      </p>
      <NextLinks
        links={[
          { href: "/invoice-generator?type=invoice", label: "Open the invoice generator" },
          { href: "/invoice-generator/freelance-invoice", label: "Freelance invoice without assuming tax" },
          { href: "/blog/freelance-invoice-india", label: "What to put on the invoice" },
        ]}
      />
    </ArticleLayout>
  </>
);

export default Page;
