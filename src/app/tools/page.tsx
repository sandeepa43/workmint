import { ArticleLayout, JsonLd } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { toolsByCategory } from "@/lib/tools";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools" },
];

export const metadata = pageMetadata({
  title: "Free professional tools",
  description: "Every Kitlume tool: resumes, cover letters, invoices, cold emails, salary estimates, and the pages around them.",
  path: "/tools",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout
      crumbs={crumbs}
      kicker="Tools"
      title="All the tools"
      lede="Each tool is a public page with its own job. Saved documents stay in your browser and are not separate URLs."
      advertise
    >
      <div className="grid gap-8">
        {toolsByCategory().map(([category, items]) => (
          <section key={category}>
            <h2 className="text-sm font-semibold tracking-[0.14em] text-mint uppercase">{category}</h2>
            <ul className="mt-3 grid gap-3">
              {items.map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} className="block rounded-2xl border border-line bg-card p-4 hover:border-mint/40">
                    <span className="font-semibold text-ink">{tool.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-moss">{tool.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ArticleLayout>
  </>
);

export default Page;
