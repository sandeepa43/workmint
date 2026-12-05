"use client";

import { PreviewFrame } from "@/components/preview-frame";
import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, Field, PrintBar, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { buildCoverLetter, coverTones, type CoverTone } from "@/lib/letters";
import { copyText } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import Link from "next/link";
import { useMemo, useState } from "react";

export const CoverLetterTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const cover = useDraftsStore((state) => state.cover);
  const setCover = useDraftsStore((state) => state.setCover);
  const [copied, setCopied] = useState(false);
  const generated = useMemo(() => buildCoverLetter(profile, cover), [profile, cover]);
  const body = cover.dirty ? cover.body : generated;

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved draft…</p>;

  const handleCopy = async () => {
    await copyText(body);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <ToolShell guide={guides.cover}>
      <p className="no-print mb-4 text-sm text-moss">
        Using {profile.fullName || "your profile"}. <Link href="/profile" className="underline">Edit the profile</Link> if the facts are wrong.
      </p>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="no-print grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Role" htmlFor="cover-role">
              <TextInput id="cover-role" value={cover.role} placeholder="Frontend engineer" onChange={(event) => setCover({ ...cover, role: event.target.value })} />
            </Field>
            <Field label="Company" htmlFor="cover-company">
              <TextInput id="cover-company" value={cover.company} placeholder="Northwind" onChange={(event) => setCover({ ...cover, company: event.target.value })} />
            </Field>
            <Field label="Hiring manager" htmlFor="cover-manager" hint="Leave blank if you do not have a name.">
              <TextInput id="cover-manager" value={cover.manager} onChange={(event) => setCover({ ...cover, manager: event.target.value })} />
            </Field>
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Tone</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {coverTones.map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  aria-pressed={cover.tone === tone.id}
                  onClick={() => setCover({ ...cover, tone: tone.id as CoverTone })}
                  className={cover.tone === tone.id ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line bg-card px-3 py-1.5 text-sm"}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          </fieldset>
          <Field label="Job description" htmlFor="cover-job" hint="Optional. Skills that appear here and on your profile get a sentence.">
            <TextArea id="cover-job" value={cover.jobText} onChange={(event) => setCover({ ...cover, jobText: event.target.value })} />
          </Field>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setCover({ ...cover, dirty: false, body: "" })}>
              Rewrite from profile
            </Button>
            <Button variant="secondary" onClick={handleCopy}>
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
        <div>
          <PrintBar />
          <PreviewFrame>
            <article className="print-sheet min-h-[297mm] bg-white p-[16mm] font-display text-[12pt] leading-7 text-ink print:min-h-0">
              <pre className="hidden font-display text-[12pt] leading-7 whitespace-pre-wrap print:block">{body}</pre>
              <textarea
                aria-label="Cover letter"
                value={body}
                onChange={(event) => setCover({ ...cover, dirty: true, body: event.target.value })}
                className="min-h-[240mm] w-full resize-none bg-transparent font-display text-[12pt] leading-7 outline-none print:hidden"
              />
            </article>
          </PreviewFrame>
        </div>
      </div>
      <SavedNote />
    </ToolShell>
  );
};
