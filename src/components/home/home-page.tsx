"use client";

import { AdSlot } from "@/components/ads/ad-slot";
import { filterTools, tools, type Tool } from "@/lib/tools";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Lane = "all" | "career" | "outreach" | "freelancing" | "finance";

const lanes: Array<{ id: Lane; label: string }> = [
  { id: "all", label: "All tools" },
  { id: "career", label: "Career" },
  { id: "outreach", label: "Outreach" },
  { id: "freelancing", label: "Freelancing" },
  { id: "finance", label: "Finance" },
];

const spotlight: Array<{ href: string; open?: string; lane: Exclude<Lane, "all">; tag: string; title: string; blurb: string }> = [
  { href: "/resume-builder", open: "/resume-builder/start", lane: "career", tag: "Career", title: "Resume builder", blurb: "Choose a template, then download a PDF." },
  { href: "/cover-letter-generator", lane: "career", tag: "Career", title: "Cover letter", blurb: "Make your next application personal." },
  { href: "/cold-email-templates", lane: "outreach", tag: "Outreach", title: "Cold email templates", blurb: "Start meaningful conversations." },
  { href: "/invoice-generator", lane: "freelancing", tag: "Freelance", title: "Invoice generator", blurb: "Get paid with professional invoices." },
  { href: "/ats-checker", lane: "career", tag: "Career", title: "ATS checker", blurb: "Understand how your resume matches." },
  { href: "/salary-calculator", lane: "finance", tag: "Finance", title: "Salary calculator", blurb: "Know what your next offer is worth." },
];

const extraLanes: Record<string, { lane: Exclude<Lane, "all">; tag: string }> = {
  "/portfolio-builder": { lane: "career", tag: "Career" },
  "/interview-prep": { lane: "career", tag: "Career" },
  "/job-tracker": { lane: "career", tag: "Career" },
  "/bio-generator": { lane: "career", tag: "Career" },
  "/resignation-letter": { lane: "career", tag: "Career" },
  "/email-signature": { lane: "outreach", tag: "Outreach" },
};

type Card = { href: string; match: string; name: string; blurb: string; lane: Exclude<Lane, "all">; tag: string };

const cards: Card[] = [
  ...spotlight.flatMap((item) => {
    const tool = tools.find((entry) => entry.href === item.href);
    if (!tool) return [];
    return [{ href: item.open ?? tool.href, match: tool.href, name: item.title, blurb: item.blurb, lane: item.lane, tag: item.tag }];
  }),
  ...tools.flatMap((tool) => {
    const extra = extraLanes[tool.href];
    if (!extra) return [];
    return [{ href: tool.href, match: tool.href, name: tool.name, blurb: tool.outcome, lane: extra.lane, tag: extra.tag }];
  }),
];

const matchesQuery = (card: Card, query: string) => {
  if (!query.trim()) return true;
  const found = filterTools(query).some((entry: Tool) => entry.href === card.match);
  if (found) return true;
  return `${card.name} ${card.blurb} ${card.tag}`.toLowerCase().includes(query.trim().toLowerCase());
};

export const HomePage = () => {
  const [query, setQuery] = useState("");
  const [lane, setLane] = useState<Lane>("all");
  const [showAll, setShowAll] = useState(false);
  const router = useRouter();

  const visible = useMemo(() => {
    const searched = cards.filter((card) => matchesQuery(card, query));
    const lanefiltered = lane === "all" ? searched : searched.filter((card) => card.lane === lane);
    if (!query.trim() && lane === "all" && !showAll) return lanefiltered.slice(0, 6);
    return lanefiltered;
  }, [lane, query, showAll]);

  const handleQuery = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    if (event.target.value.trim()) setShowAll(true);
  };

  const handleExplore = () => {
    const first = visible[0];
    if (query.trim() && visible.length === 1 && first) {
      router.push(first.href);
      return;
    }
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") handleExplore();
  };

  const handleLane = (next: Lane) => {
    setLane(next);
    setShowAll(next !== "all");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
      <section className="rounded-[28px] bg-mint-soft px-5 py-10 sm:px-10 sm:py-14">
        <p className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">The professional toolkit</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-6xl">
          Your next big move starts here.
        </h1>
        <p className="mt-4 text-base text-moss sm:text-lg">Create, apply, connect and grow — all in one place.</p>
        <Link href="/resume-builder/start" className="mt-6 inline-flex rounded-lg bg-mint px-5 py-3 text-sm font-semibold text-white hover:bg-mint-deep">
          Build a resume
        </Link>
        <div className="mt-6 flex max-w-2xl flex-col gap-2 sm:flex-row">
          <label htmlFor="tool-search" className="sr-only">
            Search for a tool, template or resource
          </label>
          <input
            id="tool-search"
            value={query}
            onChange={handleQuery}
            onKeyDown={handleKeyDown}
            placeholder="Search for a tool, template or resource..."
            className="w-full rounded-lg border border-white bg-card px-4 py-3 text-sm text-ink outline-none placeholder:text-moss focus:border-mint"
          />
          <button
            type="button"
            onClick={handleExplore}
            className="shrink-0 rounded-lg bg-mint px-5 py-3 text-sm font-semibold text-white hover:bg-mint-deep"
          >
            Explore tools
          </button>
        </div>
        <p className="mt-4 text-sm text-moss">Free to start · No sign-up required for basic tools</p>
      </section>

      <section id="tools" className="scroll-mt-24 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">Find the right tool for your next step</h2>
            <p className="mt-2 text-sm text-moss">Practical tools for every stage of your professional journey.</p>
          </div>
          <Link href="/tools" className="text-sm font-semibold text-mint hover:text-mint-deep">
            View all tools →
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-5" role="tablist" aria-label="Tool categories">
          {lanes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={lane === item.id}
              onClick={() => handleLane(item.id)}
              className={lane === item.id ? "text-sm font-semibold text-mint" : "text-sm font-medium text-moss hover:text-ink"}
            >
              {item.label}
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-line bg-card px-4 py-8 text-sm text-moss">
            Nothing matches that. Try resume, invoice, salary, or email.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((card, index) => (
              <li key={card.href}>
                <Link href={card.href} className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:border-mint/40">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-moss uppercase">
                    {String(index + 1).padStart(2, "0")} / {card.tag}
                  </p>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">{card.name}</h3>
                  <p className="mt-1 flex-1 text-sm text-moss">{card.blurb}</p>
                  <span className="mt-5 text-sm font-semibold text-mint">Open tool →</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <AdSlot />

      <section className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-foam px-5 py-6 sm:flex-row sm:items-center sm:px-8">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">One profile. Endless possibilities.</h2>
          <p className="mt-1 text-sm text-moss">Save your details and reuse them across your documents.</p>
        </div>
        <Link href="/profile" className="shrink-0 rounded-lg bg-mint px-4 py-2.5 text-sm font-semibold text-white hover:bg-mint-deep">
          Create free profile
        </Link>
      </section>
    </div>
  );
};
