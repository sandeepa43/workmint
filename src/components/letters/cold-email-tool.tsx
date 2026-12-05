"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, Field, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { buildColdEmail, coldKinds, isColdKind } from "@/lib/letters";
import { copyText } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export const ColdEmailTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const cold = useDraftsStore((state) => state.cold);
  const setCold = useDraftsStore((state) => state.setCold);
  const params = useSearchParams();
  const [copied, setCopied] = useState(false);
  const generated = useMemo(() => buildColdEmail(profile, cold), [profile, cold]);
  const subject = cold.dirty ? cold.subject : generated.subject;
  const body = cold.dirty ? cold.body : generated.body;

  useEffect(() => {
    if (!hydrated) return;
    const kind = params.get("kind");
    if (isColdKind(kind)) setCold({ ...useDraftsStore.getState().cold, kind, dirty: false });
  }, [hydrated, params, setCold]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved draft…</p>;

  const handleCopy = async () => {
    await copyText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <ToolShell guide={guides.cold}>
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4">
          <fieldset>
            <legend className="text-sm font-medium">Who is this for?</legend>
            <div className="mt-2 grid gap-2">
              {coldKinds.map((kind) => (
                <button
                  key={kind.id}
                  type="button"
                  aria-pressed={cold.kind === kind.id}
                  onClick={() => setCold({ ...cold, kind: kind.id, dirty: false, subject: "", body: "" })}
                  className={
                    cold.kind === kind.id
                      ? "rounded-2xl border border-ink bg-ink px-3 py-2 text-left text-paper"
                      : "rounded-2xl border border-line bg-card px-3 py-2 text-left"
                  }
                >
                  <span className="block text-sm font-medium">{kind.label}</span>
                  <span className={cold.kind === kind.id ? "block text-xs text-[#d5e4dc]" : "block text-xs text-moss"}>{kind.detail}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Their name" htmlFor="cold-name">
              <TextInput id="cold-name" value={cold.recipient} onChange={(event) => setCold({ ...cold, recipient: event.target.value })} />
            </Field>
            <Field label="Company" htmlFor="cold-company">
              <TextInput id="cold-company" value={cold.company} onChange={(event) => setCold({ ...cold, company: event.target.value })} />
            </Field>
          </div>
          <Field label={cold.kind === "freelance" ? "What you can help with" : "Role"} htmlFor="cold-role">
            <TextInput id="cold-role" value={cold.role} onChange={(event) => setCold({ ...cold, role: event.target.value })} />
          </Field>
          <Field label="A line only you would write" htmlFor="cold-detail" hint="Optional. A detail about their product, a talk, or why you wrote today.">
            <TextArea id="cold-detail" value={cold.detail} onChange={(event) => setCold({ ...cold, detail: event.target.value })} />
          </Field>
        </div>
        <div className="rounded-3xl border border-line bg-card p-5">
          <Field label="Subject" htmlFor="cold-subject">
            <TextInput
              id="cold-subject"
              value={subject}
              onChange={(event) => setCold({ ...cold, dirty: true, subject: event.target.value, body })}
            />
          </Field>
          <div className="mt-3">
            <Field label="Email" htmlFor="cold-body">
              <TextArea
                id="cold-body"
                className="min-h-80 font-display text-base leading-7"
                value={body}
                onChange={(event) => setCold({ ...cold, dirty: true, subject, body: event.target.value })}
              />
            </Field>
          </div>
          <div className="mt-3 flex gap-2">
            <Button onClick={handleCopy}>{copied ? "Copied" : "Copy email"}</Button>
            <Button variant="secondary" onClick={() => setCold({ ...cold, dirty: false, subject: "", body: "" })}>
              Rewrite
            </Button>
          </div>
        </div>
      </div>
      <SavedNote />
    </ToolShell>
  );
};
