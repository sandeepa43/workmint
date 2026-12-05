"use client";

import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { analyseResume, sampleJob, sampleResume, type AtsGroupId, type AtsReport } from "@/lib/ats";
import { useHydratedStores } from "@/components/use-hydrated";
import { profilePlainText } from "@/lib/profile";
import { readDocumentText } from "@/lib/read-document";
import { useProfileStore } from "@/stores/profile-store";
import { useEffect, useMemo, useState } from "react";

const scanSteps = ["Reading the file", "Checking sections", "Checking experience", "Checking skills"];

type Phase = "upload" | "scanning" | "report";

const ScoreGauge = ({ score }: { score: number }) => {
  const radius = 56;
  const length = Math.PI * radius;
  const filled = (Math.max(0, Math.min(100, score)) / 100) * length;
  return (
    <svg viewBox="0 0 140 86" className="mx-auto h-24 w-40" role="img" aria-label={`Score ${score} out of 100`}>
      <path d="M14 72 A 56 56 0 0 1 126 72" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" className="text-line" />
      <path
        d="M14 72 A 56 56 0 0 1 126 72"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${length}`}
        className={score >= 70 ? "text-mint" : "text-gold"}
      />
    </svg>
  );
};

export const AtsTool = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [phase, setPhase] = useState<Phase>("upload");
  const [scanIndex, setScanIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const [groupId, setGroupId] = useState<AtsGroupId>("content");
  const report = useMemo(() => analyseResume(phase === "report" ? resume : "", phase === "report" ? job : ""), [resume, job, phase]);

  useEffect(() => {
    if (phase !== "scanning") return;
    const timer = window.setTimeout(() => {
      if (scanIndex >= scanSteps.length - 1) setPhase("report");
      else setScanIndex((current) => current + 1);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [phase, scanIndex]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening the checker…</p>;

  const begin = (nextResume: string, nextJob = job) => {
    setResume(nextResume);
    setJob(nextJob);
    setError("");
    setGroupId("content");
    setScanIndex(0);
    setPhase("scanning");
  };

  const handleFile = async (file: File) => {
    setReading(true);
    setError("");
    try {
      const text = await readDocumentText(file);
      if (text.trim().length < 40) {
        setError("That file has almost no text. A scanned image has no words to check.");
        return;
      }
      begin(text);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read that file.");
    } finally {
      setReading(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  return (
    <ToolShell guide={guides.ats}>
      {phase === "upload" ? (
        <UploadStep
          dragging={dragging}
          reading={reading}
          error={error}
          job={job}
          onJob={setJob}
          onDrop={handleDrop}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onFile={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) void handleFile(file);
          }}
          onProfile={() => begin(profilePlainText(profile))}
          onSample={() => begin(sampleResume, sampleJob)}
        />
      ) : null}
      {phase === "scanning" ? <ScanningStep index={scanIndex} /> : null}
      {phase === "report" ? (
        <ReportStep
          report={report}
          job={job}
          groupId={groupId}
          onGroup={setGroupId}
          onJob={(value) => setJob(value)}
          onReset={() => {
            setPhase("upload");
            setError("");
          }}
        />
      ) : null}
    </ToolShell>
  );
};

const UploadStep = ({
  dragging,
  reading,
  error,
  job,
  onJob,
  onDrop,
  onDragOver,
  onDragLeave,
  onFile,
  onProfile,
  onSample,
}: {
  dragging: boolean;
  reading: boolean;
  error: string;
  job: string;
  onJob: (value: string) => void;
  onDrop: (event: React.DragEvent<HTMLLabelElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLLabelElement>) => void;
  onDragLeave: () => void;
  onFile: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onProfile: () => void;
  onSample: () => void;
}) => (
  <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.8fr)]">
    <div>
      <label
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={
          dragging
            ? "block cursor-pointer rounded-3xl border border-dashed border-mint bg-mint-soft px-6 py-16 text-center"
            : "block cursor-pointer rounded-3xl border border-dashed border-line bg-card px-6 py-16 text-center"
        }
      >
        <p className="text-sm text-moss">Drop your resume here or choose a file.</p>
        <p className="mt-1 text-xs text-moss">PDF, DOCX, or TXT. Read in this browser.</p>
        <span className="mt-5 inline-flex rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-white">{reading ? "Reading…" : "Upload your resume"}</span>
        <input type="file" accept=".pdf,.docx,.txt,application/pdf,text/plain" className="sr-only" aria-label="Upload resume" disabled={reading} onChange={onFile} />
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onProfile} className="rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          Use my profile
        </button>
        <button type="button" onClick={onSample} className="rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          Try the sample
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-ink">{error}</p> : null}
      <label htmlFor="ats-job" className="mt-6 block text-sm font-medium text-ink">
        Job description, if you want a tailoring score
      </label>
      <textarea
        id="ats-job"
        value={job}
        onChange={(event) => onJob(event.target.value)}
        rows={5}
        placeholder="Paste the responsibilities and requirements"
        className="mt-1.5 w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink outline-none focus:border-mint"
      />
    </div>
    <aside className="rounded-3xl border border-line bg-card p-5">
      <p className="text-xs font-semibold tracking-[0.14em] text-mint uppercase">What gets checked</p>
      <ul className="mt-4 grid gap-3 text-sm text-ink">
        <li>Content, including numbers in your lines</li>
        <li>Sections a parser expects</li>
        <li>Email, phone, and length</li>
        <li>Overlap with a job description, when you paste one</li>
      </ul>
      <p className="mt-4 text-xs leading-5 text-moss">The file stays in this browser. The score is not an interview prediction.</p>
    </aside>
  </div>
);

const ScanningStep = ({ index }: { index: number }) => (
  <div className="mx-auto grid max-w-3xl gap-6 rounded-3xl border border-line bg-card p-6 sm:grid-cols-[180px_1fr] sm:p-8">
    <div className="text-center">
      <ScoreGauge score={0} />
      <p className="text-sm font-semibold text-ink">Your score</p>
    </div>
    <ol className="grid gap-4" aria-live="polite">
      {scanSteps.map((step, stepIndex) => {
        const done = stepIndex <= index;
        return (
          <li key={step} className="flex items-center gap-3 text-sm font-medium text-ink">
            <span className={done ? "flex size-6 items-center justify-center rounded-full bg-mint text-xs text-white" : "flex size-6 items-center justify-center rounded-full bg-line text-xs text-moss"}>
              {done ? "✓" : stepIndex + 1}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  </div>
);

const ReportStep = ({
  report,
  job,
  groupId,
  onGroup,
  onJob,
  onReset,
}: {
  report: AtsReport;
  job: string;
  groupId: AtsGroupId;
  onGroup: (id: AtsGroupId) => void;
  onJob: (value: string) => void;
  onReset: () => void;
}) => {
  const group = report.groups.find((item) => item.id === groupId) ?? report.groups[0];
  if (!group) return null;
  const issues = group.checks.filter((check) => !check.ok).length;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="rounded-3xl border border-line bg-card p-5">
        <p className="text-center text-sm font-semibold text-ink">Your score</p>
        <ScoreGauge score={report.score} />
        <p className="text-center font-display text-4xl font-extrabold text-ink">{report.score}/100</p>
        <p className="mt-1 text-center text-xs text-moss">{report.words} words in the resume</p>
        <ul className="mt-5 grid gap-1">
          {report.groups.map((item) => {
            const selected = item.id === group.id;
            const itemIssues = item.checks.filter((check) => !check.ok).length;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onGroup(item.id)}
                  className={selected ? "flex w-full items-center justify-between rounded-xl bg-mint-soft px-3 py-2 text-left text-sm" : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-paper"}
                >
                  <span className="font-semibold text-ink">{item.label}</span>
                  <span className="text-xs text-moss">{item.score === null ? "Add a job" : itemIssues ? `${itemIssues} to review` : `${item.score}%`}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={onReset} className="mt-4 text-sm font-semibold text-mint hover:text-mint-deep">
          Check another file
        </button>
      </aside>
      <section className="rounded-3xl border border-line bg-card p-5 sm:p-6" aria-live="polite">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">{group.label}</h2>
          <p className="text-sm text-moss">{group.score === null ? "Waiting for a job" : issues ? `${issues} to review` : "Looks solid"}</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-moss">{group.summary}</p>
        {group.id === "content" ? (
          <div className="mt-5">
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-mint" style={{ width: `${report.parseRate}%` }} />
            </div>
            <p className="mt-2 text-sm text-ink">{report.parseRate}% of the usual sections are in the text.</p>
          </div>
        ) : null}
        <ul className="mt-5 grid gap-3">
          {group.checks.map((check) => (
            <li key={check.label} className="rounded-2xl border border-line px-4 py-3">
              <p className="text-sm font-semibold text-ink">
                <span className={check.ok ? "text-mint" : "text-gold"}>{check.ok ? "Pass" : "Review"}</span>
                <span> · {check.label}</span>
              </p>
              <p className="mt-1 text-sm leading-6 text-moss">{check.detail}</p>
            </li>
          ))}
        </ul>
        {group.id === "tailoring" ? (
          <div className="mt-5">
            <label htmlFor="ats-job-report" className="text-sm font-medium text-ink">
              Job description
            </label>
            <textarea
              id="ats-job-report"
              value={job}
              onChange={(event) => onJob(event.target.value)}
              rows={5}
              placeholder="Paste the responsibilities and requirements"
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-mint"
            />
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-ink">Found in the resume</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {report.matched.length === 0 ? <li className="text-sm text-moss">None yet.</li> : null}
                  {report.matched.map((term) => (
                    <li key={term.label} className="rounded-full bg-mint-soft px-2.5 py-1 text-xs">
                      {term.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ink">Missing from the resume</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {report.missing.length === 0 ? <li className="text-sm text-moss">None from this description.</li> : null}
                  {report.missing.map((term) => (
                    <li key={term.label} className="rounded-full bg-gold-soft px-2.5 py-1 text-xs">
                      {term.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : null}
        <p className="mt-5 text-xs leading-5 text-moss">{report.note}</p>
      </section>
    </div>
  );
};
