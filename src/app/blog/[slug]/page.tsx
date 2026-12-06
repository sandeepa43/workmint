import { AdSlot } from "@/components/ads/ad-slot";
import { Breadcrumbs, JsonLd } from "@/components/seo/blocks";
import { getPost, postLinks, posts, type Block } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const instant = false;

export const generateStaticParams = () => posts.map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Guide" };
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
};

const BlockView = ({ block }: { block: Block }) => {
  if (block.type === "h2") return <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">{block.text}</h2>;
  if (block.type === "ul") {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-moss">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="mt-4 text-base leading-7 text-moss">{block.text}</p>;
};

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Resources", href: "/blog" },
    { name: post.title, href: path },
  ];
  const links = postLinks[post.slug] ?? [];

  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={articleSchema(post.title, post.description, path, post.date)} />
      <Breadcrumbs items={crumbs} />
      <p className="mt-6 text-sm text-moss">
        {post.date} · {post.minutes} min · Kitlume
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight font-extrabold tracking-tight text-ink sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-lg leading-8 text-moss">{post.description}</p>
      {post.blocks.map((block, index) => (
        <BlockView key={`${post.slug}-${index}`} block={block} />
      ))}
      {links.length ? (
        <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-mint hover:text-mint-deep">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <AdSlot />
    </article>
  );
};

export default Page;
