"use client";

import { Button } from "@/components/ui";
import { importIsUseful, mergeProfiles, parseResumeText } from "@/lib/parse-resume";
import { parseLinkedInFiles } from "@/lib/parse-linkedin";
import type { Profile } from "@/lib/profile";
import { readDocumentText, readZipText } from "@/lib/read-document";
import { useProfileStore } from "@/stores/profile-store";
import { useEffect, useRef, useState } from "react";

const addedMessage = (profile: Profile) => {
  const parts = [
    profile.fullName,
    profile.experience.length ? `${profile.experience.length} ${profile.experience.length === 1 ? "role" : "roles"}` : "",
    profile.education.length ? `${profile.education.length} ${profile.education.length === 1 ? "school" : "schools"}` : "",
    profile.skills.length ? `${profile.skills.length} skills` : "",
  ].filter(Boolean);
  return parts.length ? `Added from this file: ${parts.join(", ")}.` : "Added from this file.";
};

const applyIncoming = (incoming: Profile, onApply: (profile: Profile) => void) => {
  const { profile, customized } = useProfileStore.getState();
  onApply(customized ? mergeProfiles(profile, incoming, "combine") : incoming);
};

export const useLinkedInReturn = (onApply: (profile: Profile) => void) => {
  const [notice, setNotice] = useState("");
  const onApplyRef = useRef(onApply);
  onApplyRef.current = onApply;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const flag = params.get("linkedin");
    if (!flag) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("linkedin");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    if (flag === "setup") {
      setNotice("Add LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in workmint/.env.local, register http://localhost:3000/api/linkedin/callback on the LinkedIn app, then restart the dev server.");
      return;
    }
    if (flag === "denied") {
      setNotice("LinkedIn sign-in was cancelled.");
      return;
    }
    if (flag === "error") {
      setNotice("LinkedIn did not complete sign-in. Try again.");
      return;
    }
    void fetch(`/api/linkedin/result?id=${encodeURIComponent(flag)}`)
      .then(async (response) => {
        if (!response.ok) {
          setNotice("That sign-in expired. Continue with LinkedIn again.");
          return;
        }
        const data = (await response.json()) as { profile: Profile; note: string };
        applyIncoming(data.profile, onApplyRef.current);
        setNotice(data.note);
      })
      .catch(() => setNotice("Could not finish LinkedIn sign-in."));
  }, []);

  return notice;
};

export const LinkedInImport = ({ onApply, notice }: { onApply: (profile: Profile) => void; notice?: string }) => {
  const [paste, setPaste] = useState("");
  const [status, setStatus] = useState("");
  const [reading, setReading] = useState(false);
  const [nextPath, setNextPath] = useState("/resume-builder");

  useEffect(() => {
    setNextPath(window.location.pathname);
  }, []);

  const applyParsed = (incoming: Profile) => {
    if (!importIsUseful(incoming)) {
      setStatus("Nothing usable was found in that file.");
      return;
    }
    applyIncoming(incoming, onApply);
    setStatus(addedMessage(incoming));
  };

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setReading(true);
    setStatus("");
    try {
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (extension === "zip") {
        applyParsed(parseLinkedInFiles(await readZipText(file)));
        return;
      }
      if (extension === "csv") {
        applyParsed(parseLinkedInFiles({ [file.name]: await file.text() }));
        return;
      }
      const text = await readDocumentText(file);
      if (text.trim().length < 40) {
        setStatus("That file has almost no text. A scanned image has no words to copy.");
        return;
      }
      applyParsed(parseResumeText(text));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not read that file.");
    } finally {
      setReading(false);
    }
  };

  const handlePaste = () => {
    const trimmed = paste.trim();
    if (/^https?:\/\/(www\.)?linkedin\.com\/\S+$/i.test(trimmed)) {
      setStatus("A profile link has no jobs in it. Continue with LinkedIn, or paste the About and Experience text.");
      return;
    }
    applyParsed(parseResumeText(trimmed));
  };

  return (
    <div>
      <p className="mt-2 text-sm leading-6 text-moss">Opens LinkedIn so you can approve access, the same way Google sign-in does. Your name and email come back onto this page.</p>
      <a
        href={`/api/linkedin/start?next=${encodeURIComponent(nextPath)}`}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004182]"
      >
        <span className="flex size-5 items-center justify-center rounded-sm bg-white text-xs font-bold text-[#0A66C2]" aria-hidden="true">
          in
        </span>
        Continue with LinkedIn
      </a>
      {notice ? <p className="mt-3 text-sm leading-6 text-ink">{notice}</p> : null}
      <div className="mt-5 border-t border-line pt-4">
        <p className="text-sm text-moss">Or drop a profile zip or PDF.</p>
        <label className="mt-2 inline-flex cursor-pointer items-center rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          {reading ? "Reading…" : "Choose file"}
          <input
            type="file"
            className="sr-only"
            accept=".zip,.pdf,.csv,.txt,application/pdf,text/plain,text/csv,application/zip"
            disabled={reading}
            aria-label="LinkedIn export file"
            onChange={handleFile}
          />
        </label>
        <label htmlFor="linkedin-paste" className="mt-4 block text-sm font-medium text-ink">
          Or paste About, Experience, and Education
        </label>
        <textarea
          id="linkedin-paste"
          value={paste}
          onChange={(event) => setPaste(event.target.value)}
          rows={4}
          placeholder="Paste the sections from your profile"
          className="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-mint"
        />
        {paste.trim() ? (
          <Button className="mt-2" variant="secondary" onClick={handlePaste} disabled={reading}>
            Read pasted text
          </Button>
        ) : null}
        {status ? <p className="mt-3 text-sm text-moss">{status}</p> : null}
      </div>
    </div>
  );
};
