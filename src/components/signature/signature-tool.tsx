"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { signatureHtml, signatureLayouts, signaturePlain, type SignatureLayout } from "@/lib/signature";
import { copyHtml } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import Link from "next/link";
import { useState } from "react";

export const SignatureTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const layout = useDraftsStore((state) => state.signatureLayout);
  const setSignatureLayout = useDraftsStore((state) => state.setSignatureLayout);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your signature…</p>;

  const html = signatureHtml(profile, layout);
  const plain = signaturePlain(profile);

  const handleCopy = async () => {
    try {
      await copyHtml(html, plain);
      setCopied(true);
      setError("");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError("The browser blocked rich copy. The plain text is below if you need to select it.");
    }
  };

  return (
    <ToolShell guide={guides.signature}>
      <p className="mb-4 text-sm text-moss">
        Name and contact come from <Link href="/profile" className="underline">your profile</Link>.
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {signatureLayouts.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={layout === item.id}
            onClick={() => setSignatureLayout(item.id as SignatureLayout)}
            className={layout === item.id ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mb-4 text-sm text-moss">{signatureLayouts.find((item) => item.id === layout)?.detail}</p>
      <div className="rounded-3xl border border-line bg-card p-5">
        <p className="text-xs tracking-[0.14em] text-moss uppercase">Preview</p>
        <div className="mt-4 rounded-2xl bg-white p-4" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={handleCopy}>{copied ? "Copied" : "Copy signature"}</Button>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
      </div>
      <pre className="mt-4 overflow-auto rounded-2xl bg-ink p-4 text-xs leading-5 text-paper">{plain}</pre>
      <div className="mt-4">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
