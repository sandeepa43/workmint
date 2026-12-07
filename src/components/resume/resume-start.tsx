"use client";

import { LinkedInImport, useLinkedInReturn } from "@/components/profile/linkedin-import";
import { ResumeDocument } from "@/components/resume/templates";
import { useHydratedStores } from "@/components/use-hydrated";
import { importIsUseful, parseResumeText } from "@/lib/parse-resume";
import { emptyProfile, type Profile } from "@/lib/profile";
import { isResumeTemplate, resumeTemplates, type ResumeTemplateId } from "@/lib/resume";
import { readDocumentText } from "@/lib/read-document";
import { useDraftsStore } from "@/stores/drafts-store";
import { useProfileStore } from "@/stores/profile-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type StepId = "template" | "existing" | "upload" | "role" | "linkedin";

const progressSteps: Array<{ id: StepId; label: string }> = [
  { id: "template", label: "Template" },
  { id: "existing", label: "Resume" },
  { id: "role", label: "Role" },
  { id: "linkedin", label: "LinkedIn" },
];

const progressIndex = (step: StepId) => {
  if (step === "upload") return 1;
  return progressSteps.findIndex((item) => item.id === step);
};

const Choice = ({
  children,
  onClick,
  tone,
}: {
  children: string;
  onClick: () => void;
  tone: "mint" | "ink";
}) => (
  <button
    type="button"
    onClick={onClick}
    className={
      tone === "mint"
        ? "rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-white hover:bg-mint-deep"
        : "rounded-lg bg-ink px-6 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
    }
  >
    {children}
  </button>
);

const Progress = ({ step }: { step: StepId }) => {
  const current = progressIndex(step);
  if (current < 0) return null;
  return (
    <ol className="flex items-center justify-center gap-0" aria-label="Progress">
      {progressSteps.map((item, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={item.id} className="flex items-center">
            {index > 0 ? <span className={index <= current ? "h-0.5 w-8 bg-mint sm:w-12" : "h-0.5 w-8 bg-line sm:w-12"} aria-hidden="true" /> : null}
            <span
              className={
                done || active
                  ? "flex size-7 items-center justify-center rounded-full bg-mint text-xs font-semibold text-white"
                  : "flex size-7 items-center justify-center rounded-full bg-line text-xs font-semibold text-moss"
              }
              aria-current={active ? "step" : undefined}
            >
              <span className="sr-only">{item.label}</span>
              {done ? "✓" : index + 1}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

export const ResumeStart = () => {
  const hydrated = useHydratedStores();
  const router = useRouter();
  const params = useSearchParams();
  const profile = useProfileStore((state) => state.profile);
  const customized = useProfileStore((state) => state.customized);
  const setProfile = useProfileStore((state) => state.setProfile);
  const startBlank = useProfileStore((state) => state.startBlank);
  const template = useDraftsStore((state) => state.resumeTemplate);
  const setResumeTemplate = useDraftsStore((state) => state.setResumeTemplate);
  const [step, setStep] = useState<StepId>("template");
  const [role, setRole] = useState("");
  const [uploaded, setUploaded] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [reading, setReading] = useState(false);
  const [status, setStatus] = useState("");
  const [dragging, setDragging] = useState(false);
  const linkedInNotice = useLinkedInReturn((next) => {
    setProfile(next);
    setUploaded(true);
  });

  useEffect(() => {
    if (linkedInNotice) setStep("linkedin");
  }, [linkedInNotice]);

  useEffect(() => {
    if (!hydrated) return;
    const next = params.get("template");
    if (isResumeTemplate(next)) setResumeTemplate(next);
  }, [hydrated, params, setResumeTemplate]);

  const baseProfile = () => {
    if (uploaded) return profile;
    if (fresh || !customized) return emptyProfile();
    return profile;
  };

  const openEditor = (nextProfile: Profile, nextTemplate: ResumeTemplateId) => {
    const headline = nextProfile.headline.trim() || role.trim();
    setProfile({ ...nextProfile, headline });
    setResumeTemplate(nextTemplate);
    router.push("/resume-builder/edit");
  };

  const handleBack = () => {
    if (step === "upload") setStep("existing");
    else if (step === "existing") setStep("template");
    else if (step === "role") setStep(uploaded ? "upload" : "existing");
    else if (step === "linkedin") setStep("role");
  };

  const handleNoResume = () => {
    startBlank();
    setUploaded(false);
    setFresh(true);
    setStep("role");
  };

  const handleReadFile = async (file: File) => {
    setReading(true);
    setStatus("");
    try {
      const text = await readDocumentText(file);
      if (text.trim().length < 40) {
        setStatus("That file has almost no text. A scanned resume is a picture, so the words cannot be copied out of it.");
        return;
      }
      const parsed = parseResumeText(text);
      if (!importIsUseful(parsed)) {
        setStatus("Nothing usable was found. Try a PDF or DOCX with selectable text.");
        return;
      }
      setProfile(parsed);
      setUploaded(true);
      if (!role && parsed.headline) setRole(parsed.headline);
      const jobs = parsed.experience.length;
      setStatus(`Read ${parsed.fullName || "your resume"}${jobs ? `, ${jobs} roles` : ""}.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not read that file.");
    } finally {
      setReading(false);
    }
  };

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void handleReadFile(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void handleReadFile(file);
  };

  const layoutSample: Profile = {
    ...emptyProfile(),
    fullName: "Your name",
    headline: role.trim() || "The role you want",
    email: "you@email.com",
    location: "Your city",
    summary: "Two or three lines on what you do and who it is for.",
    skills: ["Skill one", "Skill two", "Skill three"],
    experience: [
      {
        id: "sample-role",
        role: role.trim() || "Role",
        company: "Company",
        location: "",
        start: "2024",
        end: "",
        current: true,
        bullets: ["A result, with a number if you have one."],
      },
    ],
    education: [{ id: "sample-school", school: "School", degree: "Degree", start: "2020", end: "2024", details: "" }],
  };
  const previewProfile = profile.fullName.trim() ? profile : layoutSample;

  if (!hydrated) return <p className="px-6 py-16 text-center text-moss">Opening the resume builder…</p>;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        {step === "template" ? (
          <span />
        ) : (
          <button type="button" onClick={handleBack} className="rounded-lg px-2 py-1 text-sm font-semibold text-moss hover:text-ink" aria-label="Back">
            ←
          </button>
        )}
        <Progress step={step} />
        <span className="w-8" />
      </div>

      {step === "existing" ? (
        <section className="mx-auto mt-16 max-w-xl text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Do you have a resume to start from?</h1>
          <div className="mt-8 flex justify-center gap-3">
            <Choice tone="mint" onClick={() => setStep("upload")}>
              Yes
            </Choice>
            <Choice tone="ink" onClick={handleNoResume}>
              No
            </Choice>
          </div>
        </section>
      ) : null}

      {step === "upload" ? (
        <section className="mx-auto mt-12 w-full max-w-xl text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">Upload it for a quick start.</h1>
          <label
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={
              dragging
                ? "mt-8 block cursor-pointer rounded-2xl border border-dashed border-mint bg-mint-soft px-6 py-12"
                : "mt-8 block cursor-pointer rounded-2xl border border-dashed border-line bg-card px-6 py-12"
            }
          >
            <p className="text-sm text-moss">Drop a PDF or DOCX here, or choose a file.</p>
            <span className="mt-4 inline-flex rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-white">
              {reading ? "Reading…" : "Upload resume"}
            </span>
            <input type="file" accept=".pdf,.docx,.txt,application/pdf" className="sr-only" onChange={handleFile} disabled={reading} aria-label="Upload resume" />
          </label>
          <p className="mt-3 text-xs text-moss">Read in this browser. A scanned image has no text to copy.</p>
          {status ? <p className="mt-4 text-sm text-ink">{status}</p> : null}
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setStep("role")}
              disabled={reading}
              className="rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-white hover:bg-mint-deep disabled:opacity-50"
            >
              {uploaded ? "Continue" : "Skip for now"}
            </button>
          </div>
        </section>
      ) : null}

      {step === "role" ? (
        <section className="mx-auto mt-16 w-full max-w-xl text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">What role are you aiming for?</h1>
          <p className="mt-2 text-sm text-moss">This becomes the line under your name if that line is empty.</p>
          <form
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              setStep("linkedin");
            }}
          >
            <label htmlFor="target-role" className="sr-only">
              Target role
            </label>
            <input
              id="target-role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="Frontend engineer, product designer…"
              className="w-full rounded-lg border border-line bg-card px-4 py-3 text-sm text-ink outline-none focus:border-mint"
            />
            <button type="submit" className="rounded-lg bg-mint px-5 py-3 text-sm font-semibold text-white hover:bg-mint-deep">
              Next
            </button>
          </form>
          <button type="button" onClick={() => setStep("linkedin")} className="mt-4 text-sm font-semibold text-moss hover:text-ink">
            Skip this step
          </button>
        </section>
      ) : null}

      {step === "template" ? (
        <section className="mt-10">
          <h1 className="text-center font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Free resume builder</h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base text-moss sm:text-lg">Choose a template, then download a PDF. Classic, Modern, and Compact are all here. No signup.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {resumeTemplates.map((item) => {
              const selected = template === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setResumeTemplate(item.id)}
                    className={selected ? "w-full rounded-2xl border-2 border-mint bg-card p-3 text-left" : "w-full rounded-2xl border border-line bg-card p-3 text-left hover:border-mint/50"}
                  >
                    <span className="relative block h-72 overflow-hidden rounded-xl border border-line bg-white">
                      <span className="pointer-events-none absolute top-0 left-0 w-[294%] origin-top-left scale-[0.34]">
                        <ResumeDocument profile={previewProfile} template={item.id} />
                      </span>
                    </span>
                    <span className="mt-3 block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="mt-1 block text-xs leading-5 text-moss">{item.detail}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 text-center">
            <button type="button" onClick={() => setStep("existing")} className="rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-white hover:bg-mint-deep">
              Use this template
            </button>
          </div>
        </section>
      ) : null}

      {step === "linkedin" ? (
        <section className="mx-auto mt-12 w-full max-w-xl text-left">
          <h1 className="text-center font-display text-3xl font-extrabold tracking-tight text-ink">Add details from LinkedIn?</h1>
          <LinkedInImport
            notice={linkedInNotice}
            onApply={(next) => {
              setProfile(next);
              setUploaded(true);
            }}
          />
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={() => openEditor(baseProfile(), template)} className="rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-white hover:bg-mint-deep">
              Continue
            </button>
          </div>
          <div className="mt-4 text-center">
            <button type="button" onClick={() => openEditor(baseProfile(), template)} className="text-sm font-semibold text-moss hover:text-ink">
              Skip this step
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
};
