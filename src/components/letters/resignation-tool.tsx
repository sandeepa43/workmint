"use client";

import { PreviewFrame } from "@/components/preview-frame";
import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, Field, PrintBar, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { buildResignation } from "@/lib/letters";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import { useMemo } from "react";

export const ResignationTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const resign = useDraftsStore((state) => state.resign);
  const setResign = useDraftsStore((state) => state.setResign);
  const generated = useMemo(() => buildResignation(profile, resign), [profile, resign]);
  const body = resign.dirty ? resign.body : generated;

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved draft…</p>;

  return (
    <ToolShell guide={guides.resignation}>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="no-print grid gap-4">
          <Field label="Manager" htmlFor="resign-manager">
            <TextInput id="resign-manager" value={resign.manager} onChange={(event) => setResign({ ...resign, manager: event.target.value })} />
          </Field>
          <Field label="Company" htmlFor="resign-company">
            <TextInput id="resign-company" value={resign.company} placeholder={profile.experience[0]?.company} onChange={(event) => setResign({ ...resign, company: event.target.value })} />
          </Field>
          <Field label="Last working day" htmlFor="resign-day">
            <TextInput id="resign-day" value={resign.lastDay} placeholder="30 December 2026" onChange={(event) => setResign({ ...resign, lastDay: event.target.value })} />
          </Field>
          <Field label="A sentence of your own" htmlFor="resign-note" hint="Optional. Leave this blank for a plain thank-you and a handover.">
            <TextArea id="resign-note" value={resign.note} onChange={(event) => setResign({ ...resign, note: event.target.value })} />
          </Field>
          <Button variant="secondary" onClick={() => setResign({ ...resign, dirty: false, body: "" })}>
            Rewrite
          </Button>
        </div>
        <div>
          <PrintBar />
          <PreviewFrame>
            <article className="print-sheet min-h-[297mm] bg-white p-[16mm] print:min-h-0">
              <pre className="hidden font-display text-[13pt] leading-8 whitespace-pre-wrap print:block">{body}</pre>
              <textarea
                aria-label="Resignation letter"
                value={body}
                onChange={(event) => setResign({ ...resign, dirty: true, body: event.target.value })}
                className="min-h-[200mm] w-full resize-none bg-transparent font-display text-[13pt] leading-8 outline-none print:hidden"
              />
            </article>
          </PreviewFrame>
        </div>
      </div>
      <SavedNote />
    </ToolShell>
  );
};
