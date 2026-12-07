"use client";

import { Breadcrumbs, FAQSection, HowToSection, JsonLd } from "@/components/seo/blocks";
import { track } from "@/lib/analytics";
import type { ToolGuide } from "@/lib/guides";
import { breadcrumbSchema, faqSchema, howToSchema, webAppSchema } from "@/lib/schema";
import { toolByHref } from "@/lib/tools";
import Link from "next/link";
import { useEffect } from "react";
import type { ReactNode } from "react";

export const ToolShell = ({
  guide,
  title,
  compact = false,
  children,
}: {
  guide: ToolGuide;
  title?: string;
  compact?: boolean;
  children: ReactNode;
}) => {
  const heading = title ?? guide.title;

  useEffect(() => {
    if (!guide.index) return;
    track("tool_opened", { tool: guide.path });
  }, [guide.index, guide.path]);

  const schema = guide.index
    ? [
        webAppSchema(heading, guide.description, guide.path),
        breadcrumbSchema([...guide.crumbs]),
        guide.faqs.length ? faqSchema([...guide.faqs]) : null,
        guide.steps.length ? howToSchema(guide.howTitle, guide.description, [...guide.steps]) : null,
      ].filter(Boolean)
    : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      {schema.map((entry) => (
        <JsonLd key={(entry as { "@type": string })["@type"]} data={entry} />
      ))}
      <Breadcrumbs items={[...guide.crumbs]} />
      <header className="no-print mt-6 max-w-3xl">
        {compact ? null : <p className="text-sm font-medium text-mint">{guide.kicker}</p>}
        <h1 className="mt-2 font-display text-4xl leading-tight font-extrabold tracking-tight text-ink sm:text-5xl">{heading}</h1>
        <p className={compact ? "mt-2 text-base text-moss sm:text-lg" : "mt-3 text-lg leading-8 text-moss"}>{guide.lede}</p>
        {guide.links.length ? (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            {guide.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-mint hover:text-mint-deep">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </header>
      <div className="mt-8">{children}</div>
      <HowToSection title={guide.howTitle} steps={[...guide.steps]} />
      <FAQSection faqs={[...guide.faqs]} />
      <RelatedTools hrefs={[...guide.related]} />
    </div>
  );
};

export const RelatedTools = ({ hrefs }: { hrefs: string[] }) => {
  const items = hrefs.flatMap((href) => {
    const tool = toolByHref(href);
    return tool ? [tool] : [];
  });
  if (!items.length) return null;
  return (
    <aside className="no-print mt-12 border-t border-line pt-6">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">Related free tools</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {items.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block h-full rounded-2xl border border-line bg-card p-4 hover:border-mint/40"
              onClick={() => track("related_tool_clicked", { tool: tool.href })}
            >
              <span className="font-medium text-ink">{tool.name}</span>
              <span className="mt-1 block text-sm text-moss">{tool.outcome}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export const SavedNote = () => (
  <p className="no-print text-sm text-moss">Saved on this device. Clearing browser data for this site removes it.</p>
);
