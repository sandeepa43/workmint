import { ArticleLayout, JsonLd, NextLinks } from "@/components/seo/blocks";
import { invoiceTemplatePages } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Invoice generator", href: "/invoice-generator" },
  { name: "Templates", href: "/invoice-generator/templates" },
];

export const metadata = pageMetadata({
  title: "Freelance invoice templates",
  description: "Invoice templates for a web developer and for consulting days. Each one says what the line item should contain.",
  path: "/invoice-generator/templates",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Templates"
      title="Invoice templates for different kinds of work"
      lede="A build and a day of advice are not the same line item. Pick the template that matches what you sold."
      advertise
    >
      <ul className="grid gap-4">
        {invoiceTemplatePages.map((page) => (
          <li key={page.slug}>
            <Link href={`/invoice-generator/templates/${page.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-mint/40">
              <h2 className="text-2xl font-bold tracking-tight text-ink">{page.title}</h2>
              <p className="mt-2 text-sm leading-6 text-moss">{page.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <NextLinks links={[{ href: "/invoice-generator", label: "Open the generator" }]} />
    </ArticleLayout>
  </>
);

export default Page;
