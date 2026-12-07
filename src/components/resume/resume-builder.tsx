"use client";

import { ImportDetails } from "@/components/profile/import-details";
import { ProfileFields } from "@/components/profile/profile-fields";
import { PreviewFrame } from "@/components/preview-frame";
import { ResumeDocument } from "@/components/resume/templates";
import { SavedNote, ToolShell } from "@/components/tool-shell";
import { track } from "@/lib/analytics";
import { guides } from "@/lib/guides";
import { Button, PrintBar } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { profilePlainText } from "@/lib/profile";
import { isResumeTemplate, resumeTemplates } from "@/lib/resume";
import { wordCount } from "@/lib/utils";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export const ResumeBuilder = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const customized = useProfileStore((state) => state.customized);
  const setProfile = useProfileStore((state) => state.setProfile);
  const startBlank = useProfileStore((state) => state.startBlank);
  const loadDemo = useProfileStore((state) => state.loadDemo);
  const template = useDraftsStore((state) => state.resumeTemplate);
  const setResumeTemplate = useDraftsStore((state) => state.setResumeTemplate);
  const params = useSearchParams();

  useEffect(() => {
    if (!hydrated) return;
    const next = params.get("template");
    if (isResumeTemplate(next)) setResumeTemplate(next);
  }, [hydrated, params, setResumeTemplate]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your saved profile…</p>;

  const count = wordCount(profilePlainText(profile));

  return (
    <ToolShell guide={guides.resume}>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3">
        <p className="text-sm text-moss">
          {customized
            ? "This profile is saved in this browser."
            : "You are looking at sample details for Asha Menon, so the page is not empty. Replace them with yours."}
        </p>
        <div className="flex gap-2">
          <Link href="/resume-builder/start" className="inline-flex items-center rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
            New resume
          </Link>
          {customized ? (
            <Button variant="secondary" onClick={loadDemo}>
              Load sample
            </Button>
          ) : (
            <Button variant="secondary" onClick={startBlank}>
              Start blank
            </Button>
          )}
        </div>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
        <div className="no-print">
          <fieldset>
            <legend className="text-sm font-medium text-ink">Template</legend>
            <div className="mt-2 grid gap-2">
              {resumeTemplates.map((item) => (
                <label key={item.id} className="flex cursor-pointer gap-3 rounded-2xl border border-line bg-card p-3 has-[:checked]:border-mint">
                  <input
                    type="radio"
                    name="template"
                    className="mt-1"
                    checked={template === item.id}
                    onChange={() => {
                      setResumeTemplate(item.id);
                      track("template_selected", { template: item.id });
                    }}
                  />
                  <span>
                    <span className="block text-sm font-medium">{item.name}</span>
                    <span className="mt-0.5 block text-xs leading-5 text-moss">{item.detail}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-6">
            <ImportDetails onApply={setProfile} />
          </div>
          <div className="mt-8">
            <ProfileFields profile={profile} onChange={setProfile} />
          </div>
        </div>
        <div id="preview" className="lg:sticky lg:top-20">
          <PrintBar event="resume_downloaded" />
          <p className="no-print mb-2 text-xs text-moss">{count} words on the page. Aim for a page a person can finish.</p>
          <PreviewFrame>
            <ResumeDocument profile={profile} template={template} />
          </PreviewFrame>
        </div>
      </div>
      <SavedNote />
    </ToolShell>
  );
};
