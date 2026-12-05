import type { Crumb, Faq, Step } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";

export const JsonLd = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="no-print">
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-moss">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <li key={`${item.href}-${item.name}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {last ? (
              <span className="text-ink">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-mint">
                {item.name}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export const HowToSection = ({ title, steps }: { title: string; steps: Step[] }) => {
  if (!steps.length) return null;
  return (
    <section className="no-print mt-14">
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">{title}</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.name} className="rounded-2xl border border-line bg-card p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-mint uppercase">Step {index + 1}</p>
            <h3 className="mt-2 font-semibold text-ink">{step.name}</h3>
            <p className="mt-1 text-sm leading-6 text-moss">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export const FAQSection = ({ faqs }: { faqs: Faq[] }) => {
  if (!faqs.length) return null;
  return (
    <section className="no-print mt-12">
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">Frequently asked questions</h2>
      <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card px-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-3">
            <summary className="cursor-pointer font-semibold text-ink">{faq.question}</summary>
            <p className="mt-2 text-sm leading-6 text-moss">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export const AdSlot = ({ placement }: { placement: "below-tool" | "between-sections" }) => {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED !== "true") return null;
  return (
    <aside
      className="no-print mt-10 min-h-28 rounded-2xl border border-dashed border-line bg-card"
      data-ad-placement={placement}
      aria-label="Advertisement"
    />
  );
};

export const Notes = ({ items }: { items: readonly string[] }) => (
  <ul className="list-disc space-y-2 pl-5 text-moss">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const NextLinks = ({ links }: { links: Array<{ href: string; label: string }> }) => (
  <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
    {links.map((link) => (
      <li key={link.href}>
        <Link href={link.href} className="text-mint hover:text-mint-deep">
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
);

export const ArticleLayout = ({
  crumbs,
  kicker,
  title,
  lede,
  children,
}: {
  crumbs: Crumb[];
  kicker?: string;
  title: string;
  lede: string;
  children: ReactNode;
}) => (
  <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
    <Breadcrumbs items={crumbs} />
    {kicker ? <p className="mt-6 text-sm font-medium text-mint">{kicker}</p> : null}
    <h1 className="mt-2 font-display text-4xl leading-tight font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
    <p className="mt-4 text-lg leading-8 text-moss">{lede}</p>
    <div className="mt-8">{children}</div>
  </article>
);
