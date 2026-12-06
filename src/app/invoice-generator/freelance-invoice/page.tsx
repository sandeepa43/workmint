import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Invoice generator", href: "/invoice-generator" },
  { name: "Freelance invoice", href: "/invoice-generator/freelance-invoice" },
];

export const metadata = pageMetadata({
  title: "Free freelance invoice generator",
  description: "What a freelance invoice needs so a client can pay you: who did the work, what shipped, the amount, and a due date.",
  path: "/invoice-generator/freelance-invoice",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Freelancing"
      title="A freelance invoice is a request to be paid"
      lede="The client’s accounts person should be able to pay it without writing back to ask who you are or what the line means."
      advertise
    >
      <Notes
        items={[
          "Your name and a way to pay. A logo does not replace a bank or UPI detail.",
          "The client’s legal name, not a nickname from chat.",
          "A description that matches the work you already agreed: “Marketing site, handed over 12 March”, not “consulting”.",
          "A due date written as a date.",
          "Tax only when you charge it. An international client is often a currency change, not an excuse to add GST.",
        ]}
      />
      <p className="mt-6 leading-7 text-moss">
        Kitlume can print this in INR, USD, EUR, or GBP. The PDF has no watermark. It does not file anything, and it does not tell you whether you should be registered.
      </p>
      <NextLinks
        links={[
          { href: "/invoice-generator", label: "Create an invoice" },
          { href: "/invoice-generator/gst-invoice", label: "When to add GST" },
          { href: "/invoice-generator/templates/web-developer", label: "Web developer template" },
          { href: "/blog/freelance-invoice-india", label: "Invoice fields for India" },
        ]}
      />
    </ArticleLayout>
  </>
);

export default Page;
