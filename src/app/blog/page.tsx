import { AdSlot } from "@/components/ads/ad-slot";
import { Breadcrumbs, JsonLd } from "@/components/seo/blocks";
import { posts } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Resources", href: "/blog" },
];

export const metadata = pageMetadata({
  title: "Career guides",
  description: "Practical notes on resumes, invoices, cold emails, salary offers, and follow-ups. Each one links to the tool it belongs with.",
  path: "/blog",
});

const Page = () => (
  <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <Breadcrumbs items={crumbs} />
    <h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight text-ink">Notes for the work around the work.</h1>
    <p className="mt-4 text-lg leading-8 text-moss">Short pages you can use while the tool is open. Each one is about a situation, not a keyword with the nouns swapped.</p>
    <ul className="mt-8 grid gap-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="block rounded-3xl border border-line bg-card p-5 hover:border-mint/40">
            <p className="text-xs text-moss">
              {post.date} · {post.minutes} min
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-moss">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
    <AdSlot />
  </div>
);

export default Page;
