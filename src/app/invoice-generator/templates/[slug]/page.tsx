import { ArticleLayout, JsonLd, NextLinks, Notes } from "@/components/seo/blocks";
import { invoiceTemplateBySlug, invoiceTemplatePages } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => invoiceTemplatePages.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const page = invoiceTemplateBySlug(slug);
  if (!page) return { title: "Invoice template" };
  return pageMetadata({ title: page.title, description: page.description, path: `/invoice-generator/templates/${page.slug}` });
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const page = invoiceTemplateBySlug(slug);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Invoice generator", href: "/invoice-generator" },
    { name: "Templates", href: "/invoice-generator/templates" },
    { name: page.title, href: `/invoice-generator/templates/${page.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ArticleLayout crumbs={crumbs} kicker="Invoice template" title={page.title} lede={page.description} advertise>
        <p className="leading-7 text-moss">{page.scene}</p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Sample line items</caption>
            <thead className="bg-paper-deep text-moss">
              <tr>
                <th className="px-4 py-2 font-medium">Description</th>
                <th className="px-4 py-2 font-medium">Qty</th>
                <th className="px-4 py-2 font-medium">Rate</th>
              </tr>
            </thead>
            <tbody>
              {page.lines.map((line) => (
                <tr key={line.description} className="border-t border-line">
                  <td className="px-4 py-3 text-ink">{line.description}</td>
                  <td className="px-4 py-3">{line.qty}</td>
                  <td className="px-4 py-3">{line.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-moss">Currency: {page.currency}. Tax: {page.tax}</p>
        <div className="mt-6">
          <Notes items={page.notes} />
        </div>
        <NextLinks
          links={[
            { href: "/invoice-generator", label: "Create this invoice" },
            { href: "/invoice-generator/gst-invoice", label: "GST notes" },
            { href: "/salary-calculator", label: "Price the hour first" },
          ]}
        />
      </ArticleLayout>
    </>
  );
};

export default Page;
