"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, TextArea } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { bioLengths, buildBio, type BioLength } from "@/lib/letters";
import { copyText } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import Link from "next/link";
import { useMemo, useState } from "react";

export const BioTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const bio = useDraftsStore((state) => state.bio);
  const setBio = useDraftsStore((state) => state.setBio);
  const [copied, setCopied] = useState(false);
  const generated = useMemo(() => buildBio(profile, bio.length), [profile, bio.length]);
  const body = bio.dirty ? bio.body : generated;

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved draft…</p>;

  const handleCopy = async () => {
    await copyText(body);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <ToolShell guide={guides.bio}>
      <p className="no-print mb-4 text-sm text-moss">
        Facts come from <Link href="/profile" className="underline">your profile</Link>. If a sentence is wrong, fix the profile or edit the text here.
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {bioLengths.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={bio.length === item.id}
            onClick={() => setBio({ ...bio, length: item.id as BioLength, dirty: false, body: "" })}
            className={bio.length === item.id ? "rounded-full bg-ink px-4 py-2 text-sm text-paper" : "rounded-full border border-line bg-card px-4 py-2 text-sm"}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mb-3 text-sm text-moss">{bioLengths.find((item) => item.id === bio.length)?.detail}</p>
      <TextArea
        aria-label="Bio"
        className="min-h-64 font-display text-lg leading-8"
        value={body}
        onChange={(event) => setBio({ ...bio, dirty: true, body: event.target.value })}
      />
      <div className="mt-3 flex gap-2">
        <Button onClick={handleCopy}>{copied ? "Copied" : "Copy bio"}</Button>
        <Button variant="secondary" onClick={() => setBio({ ...bio, dirty: false, body: "" })}>
          Rewrite
        </Button>
      </div>
      <div className="mt-6">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
