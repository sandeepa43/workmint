import { ArticleLayout, JsonLd } from "@/components/seo/blocks";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { toolsByCategory } from "@/lib/tools";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Templates", href: "/templates" },
];

export const metadata = pageMetadata({
  title: "Resume, invoice, and email templates",
  description: "Starting points for a resume, a freelance invoice, and a cold email. Each one opens a real tool.",
  path: "/templates",
});

const Page = () => (
  <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <ArticleLayout crumbs={crumbs} kicker="Templates" title="Starting points, not a pile of duplicates." lede="Each template opens a real tool. The pages explain when to use them." advertise>
    <ul className="grid gap-4 md:grid-cols-3">
      {[
        { href: "/resume-builder/templates", title: "Resumes", body: "ATS-friendly, modern, and professional. All single column." },
        { href: "/invoice-generator/templates", title: "Invoices", body: "A web build and a consulting day, with tax only if you charge it." },
        { href: "/cold-email-templates", title: "Cold emails", body: "Recruiter, referral, and freelance client." },
      ].map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="block h-full rounded-3xl border border-line bg-card p-5 hover:border-ink">
            <h2 className="font-display text-3xl">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-moss">{item.body}</p>
          </Link>
        </li>
      ))}
    </ul>
    <div className="mt-12">
      <h2 className="font-display text-3xl">Every tool</h2>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        {toolsByCategory().map(([category, items]) => (
          <section key={category}>
            <h3 className="text-xs font-medium tracking-[0.14em] text-mint uppercase">{category}</h3>
            <ul className="mt-2 grid gap-1">
              {items.map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} className="text-sm text-moss hover:text-ink">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      </div>
    </ArticleLayout>
  </>
);

export default Page;
