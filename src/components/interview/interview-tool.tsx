"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, TextArea } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { interviewQuestions, interviewTracks, notesFor, type InterviewTrack } from "@/lib/interview";
import { useDraftsStore } from "@/stores/drafts-store";
import { useEffect, useState } from "react";

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
};

export const InterviewTool = () => {
  const hydrated = useHydratedStores();
  const notes = useDraftsStore((state) => state.interviewNotes);
  const setInterviewNote = useDraftsStore((state) => state.setInterviewNote);
  const [track, setTrack] = useState<InterviewTrack | "all">("all");
  const [activeId, setActiveId] = useState(interviewQuestions[0]?.id ?? "");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your notes…</p>;

  const visible = interviewQuestions.filter((question) => track === "all" || question.track === track);
  const active = interviewQuestions.find((question) => question.id === activeId) ?? visible[0];
  const note = active ? notes[active.id] ?? { notes: "", rating: 0 } : { notes: "", rating: 0 };

  const handleSelect = (id: string) => {
    setActiveId(id);
    setRunning(false);
    setSeconds(0);
  };

  return (
    <ToolShell guide={guides.interview}>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Question sets">
        <button type="button" aria-pressed={track === "all"} onClick={() => setTrack("all")} className={track === "all" ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line bg-card px-3 py-1.5 text-sm"}>
          All
        </button>
        {interviewTracks.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={track === item.id}
            onClick={() => setTrack(item.id)}
            className={track === item.id ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line bg-card px-3 py-1.5 text-sm"}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <ul className="grid max-h-[70vh] gap-2 overflow-auto">
          {visible.map((question) => (
            <li key={question.id}>
              <button
                type="button"
                onClick={() => handleSelect(question.id)}
                aria-current={active?.id === question.id ? "true" : undefined}
                className={
                  active?.id === question.id
                    ? "w-full rounded-2xl border border-ink bg-ink px-3 py-3 text-left text-sm text-paper"
                    : "w-full rounded-2xl border border-line bg-card px-3 py-3 text-left text-sm"
                }
              >
                {question.prompt}
              </button>
            </li>
          ))}
        </ul>
        {active ? (
          <div className="rounded-3xl border border-line bg-card p-5">
            <p className="text-xs tracking-[0.14em] text-mint uppercase">{interviewTracks.find((item) => item.id === active.track)?.label}</p>
            <h2 className="mt-2 font-display text-3xl leading-tight">{active.prompt}</h2>
            <p className="mt-3 text-sm leading-6 text-moss">{active.why}</p>
            <ul className="mt-3 list-disc pl-5 text-sm leading-6 text-moss">
              {active.cues.map((cue) => (
                <li key={cue}>{cue}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="font-display text-3xl tabular-nums" aria-live="polite">
                {formatTime(seconds)}
              </p>
              <Button onClick={() => setRunning((value) => !value)}>{running ? "Pause" : "Start timer"}</Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
              >
                Reset
              </Button>
              <p className="text-xs text-moss">Two minutes is enough for a first pass.</p>
            </div>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-sm font-medium">Your notes</p>
                <Button variant="ghost" onClick={() => setInterviewNote(active.id, { ...note, notes: notesFor(active) })}>
                  Insert STAR prompts
                </Button>
              </div>
              <TextArea
                aria-label="Answer notes"
                className="min-h-48"
                value={note.notes}
                onChange={(event) => setInterviewNote(active.id, { ...note, notes: event.target.value })}
              />
            </div>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">How ready does this answer feel?</legend>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    aria-pressed={note.rating === rating}
                    aria-label={`Rating ${rating}`}
                    onClick={() => setInterviewNote(active.id, { ...note, rating })}
                    className={note.rating === rating ? "h-9 w-9 rounded-full bg-mint text-sm text-white" : "h-9 w-9 rounded-full border border-line text-sm"}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}
      </div>
      <div className="mt-4">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
