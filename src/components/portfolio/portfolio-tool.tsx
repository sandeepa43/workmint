"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { buildPortfolioHtml, portfolioThemes, type PortfolioTheme } from "@/lib/portfolio";
import { downloadText, slugify } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import Link from "next/link";
import { useMemo } from "react";

export const PortfolioTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const theme = useDraftsStore((state) => state.portfolioTheme);
  const setPortfolioTheme = useDraftsStore((state) => state.setPortfolioTheme);
  const html = useMemo(() => buildPortfolioHtml(profile, theme), [profile, theme]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your portfolio…</p>;

  const handleDownload = () => {
    downloadText(`${slugify(profile.fullName || "portfolio")}.html`, html, "text/html");
  };

  return (
    <ToolShell guide={guides.portfolio}>
      <p className="mb-4 text-sm text-moss">
        Edit the underlying facts on <Link href="/profile" className="underline">your profile</Link>. The preview is the file you will download.
      </p>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {portfolioThemes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={theme === item.id}
            onClick={() => setPortfolioTheme(item.id as PortfolioTheme)}
            className={theme === item.id ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"}
          >
            {item.label}
          </button>
        ))}
        <Button onClick={handleDownload}>Download HTML</Button>
      </div>
      <p className="mb-3 text-sm text-moss">{portfolioThemes.find((item) => item.id === theme)?.detail}</p>
      <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_20px_40px_rgba(20,36,30,0.06)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e7b3a8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f0d48a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#b7e0cf]" />
          <span className="ml-2 text-xs text-moss">{slugify(profile.fullName || "portfolio")}.html</span>
        </div>
        <iframe title="Portfolio preview" srcDoc={html} className="h-[760px] w-full bg-white" />
      </div>
      <div className="mt-4">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
