"use client";

import { LinkedInImport, useLinkedInReturn } from "@/components/profile/linkedin-import";
import { importIsUseful, parseResumeText } from "@/lib/parse-resume";
import { readDocumentText } from "@/lib/read-document";
import type { Profile } from "@/lib/profile";
import { useEffect, useId, useState } from "react";

type Mode = "resume" | "linkedin";

const summaryOf = (profile: Profile) => {
  const roles = profile.experience.map((item) => [item.role, item.company].filter(Boolean).join(", ")).filter(Boolean);
  return { roles, skillCount: profile.skills.length };
};

const filledMessage = (profile: Profile) => {
  const parts = [
    profile.fullName,
    profile.experience.length ? `${profile.experience.length} roles` : "",
    profile.education.length ? `${profile.education.length} ${profile.education.length === 1 ? "school" : "schools"}` : "",
    profile.skills.length ? `${profile.skills.length} skills` : "",
  ].filter(Boolean);
  return parts.length ? `The form now uses this file: ${parts.join(", ")}.` : "The form now uses this file.";
};

export const ImportDetails = ({ onApply }: { onApply: (profile: Profile) => void }) => {
  const titleId = useId();
  const [mode, setMode] = useState<Mode | null>(null);
  const [draft, setDraft] = useState<Profile | null>(null);
  const [status, setStatus] = useState("");
  const [reading, setReading] = useState(false);
  const linkedInNotice = useLinkedInReturn(onApply);

  useEffect(() => {
    if (linkedInNotice) setMode("linkedin");
  }, [linkedInNotice]);

  const handleOpen = (next: Mode) => {
    setMode(next);
    setDraft(null);
    setStatus("");
  };

  const handleClose = () => {
    setMode(null);
    setDraft(null);
    setStatus("");
  };

  const handleParsed = (next: Profile) => {
    if (!importIsUseful(next)) {
      setDraft(null);
      setStatus("Nothing usable was found. Check that the file has selectable text, or paste the About and Experience sections.");
      return;
    }
    onApply(next);
    setDraft(next);
    setStatus(filledMessage(next));
  };

  const handleResumeFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setReading(true);
    setStatus("");
    try {
      const text = await readDocumentText(file);
      if (text.trim().length < 40) {
        setDraft(null);
        setStatus("That file has almost no text. A scanned resume is a picture, so the words cannot be copied out of it.");
        return;
      }
      handleParsed(parseResumeText(text));
    } catch (error) {
      setDraft(null);
      setStatus(error instanceof Error ? error.message : "Could not read that file.");
    } finally {
      setReading(false);
    }
  };

  const preview = draft ? summaryOf(draft) : null;

  return (
    <div className="no-print">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => handleOpen("resume")} aria-expanded={mode === "resume"} className="inline-flex items-center rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          Upload resume
        </button>
        <button type="button" onClick={() => handleOpen("linkedin")} aria-expanded={mode === "linkedin"} className="inline-flex items-center rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          Import from LinkedIn
        </button>
      </div>
      {mode ? (
        <section className="mt-3 rounded-2xl border border-line bg-card p-4" aria-labelledby={titleId}>
          <div className="flex items-start justify-between gap-3">
            <h2 id={titleId} className="text-lg font-bold tracking-tight text-ink">
              {mode === "resume" ? "Upload a resume you already have" : "Import from LinkedIn"}
            </h2>
            <button type="button" className="text-sm font-semibold text-moss hover:text-ink" onClick={handleClose}>
              Close
            </button>
          </div>
          {mode === "linkedin" ? (
            <LinkedInImport onApply={onApply} notice={linkedInNotice} />
          ) : (
            <>
              <p className="mt-2 text-sm leading-6 text-moss">PDF, DOCX, or TXT. The file is read in this browser and is not uploaded.</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center rounded-lg border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink">
                  {reading ? "Reading…" : "Choose file"}
                  <input
                    type="file"
                    className="sr-only"
                    accept=".pdf,.docx,.txt,application/pdf,text/plain"
                    disabled={reading}
                    aria-label="Resume file"
                    onChange={handleResumeFile}
                  />
                </label>
              </div>
              {status ? <p className="mt-3 text-sm text-moss">{status}</p> : null}
            </>
          )}
          {draft && preview ? (
            <div className="mt-4 rounded-xl bg-paper p-3">
              <p className="text-sm font-semibold text-ink">{draft.fullName || "Name not found"}</p>
              {draft.headline ? <p className="text-sm text-moss">{draft.headline}</p> : null}
              <ul className="mt-2 grid gap-1 text-sm text-moss">
                {preview.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
                {preview.skillCount ? <li>{preview.skillCount} skills</li> : null}
                {draft.education.slice(0, 2).map((item) => (
                  <li key={item.id}>{[item.degree, item.school].filter(Boolean).join(", ")}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs leading-5 text-moss">These details are already in the form. Check the name, roles, and dates.</p>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
};
