"use client";

import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button, Field, TextArea, TextInput } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { jobStages, useJobsStore, type JobStage } from "@/stores/jobs-store";
import { useState } from "react";

const emptyForm = {
  company: "",
  role: "",
  url: "",
  location: "",
  stage: "saved" as JobStage,
  salary: "",
  appliedOn: "",
  nextStep: "",
  notes: "",
};

export const JobTracker = () => {
  const hydrated = useHydratedStores();
  const jobs = useJobsStore((state) => state.jobs);
  const addJob = useJobsStore((state) => state.addJob);
  const updateJob = useJobsStore((state) => state.updateJob);
  const removeJob = useJobsStore((state) => state.removeJob);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<JobStage | "all">("all");
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your applications…</p>;

  const visible = jobs.filter((job) => filter === "all" || job.stage === filter);

  const handleAdd = () => {
    if (!form.company.trim() || !form.role.trim()) {
      setError("Add a company and a role.");
      return;
    }
    addJob(form);
    setForm(emptyForm);
    setError("");
  };

  return (
    <ToolShell guide={guides.jobs}>
      <ul className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {jobStages.map((stage) => (
          <li key={stage.id} className="rounded-2xl border border-line bg-card px-3 py-3">
            <p className="text-xs text-moss">{stage.label}</p>
            <p className="font-display text-3xl">{jobs.filter((job) => job.stage === stage.id).length}</p>
          </li>
        ))}
      </ul>
      <div className="rounded-3xl border border-line bg-card p-4">
        <h2 className="font-display text-2xl">Add an application</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Company" htmlFor="job-company">
            <TextInput id="job-company" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
          </Field>
          <Field label="Role" htmlFor="job-role">
            <TextInput id="job-role" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
          </Field>
          <Field label="Location" htmlFor="job-location">
            <TextInput id="job-location" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </Field>
          <Field label="Link" htmlFor="job-url">
            <TextInput id="job-url" value={form.url} onChange={(event) => setForm({ ...form, url: event.target.value })} />
          </Field>
          <Field label="Salary, if you know it" htmlFor="job-salary">
            <TextInput id="job-salary" value={form.salary} onChange={(event) => setForm({ ...form, salary: event.target.value })} />
          </Field>
          <Field label="Date applied" htmlFor="job-date">
            <TextInput id="job-date" type="date" value={form.appliedOn} onChange={(event) => setForm({ ...form, appliedOn: event.target.value })} />
          </Field>
          <Field label="Stage" htmlFor="job-stage">
            <select id="job-stage" className="w-full rounded-lg border border-line bg-card px-3 py-2 text-sm" value={form.stage} onChange={(event) => setForm({ ...form, stage: event.target.value as JobStage })}>
              {jobStages.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Next step" htmlFor="job-next">
            <TextInput id="job-next" value={form.nextStep} placeholder="Send the portfolio on Friday" onChange={(event) => setForm({ ...form, nextStep: event.target.value })} />
          </Field>
        </div>
        <div className="mt-3">
          <Field label="Notes" htmlFor="job-notes">
            <TextArea id="job-notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
          </Field>
        </div>
        {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
        <Button className="mt-3" onClick={handleAdd}>
          Save application
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={filter === "all" ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line px-3 py-1.5 text-sm"}>
          All
        </button>
        {jobStages.map((stage) => (
          <button key={stage.id} type="button" aria-pressed={filter === stage.id} onClick={() => setFilter(stage.id)} className={filter === stage.id ? "rounded-full bg-ink px-3 py-1.5 text-sm text-paper" : "rounded-full border border-line px-3 py-1.5 text-sm"}>
            {stage.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line px-4 py-8 text-sm text-moss">
          Nothing in this list yet. Add a role you are considering, even if you have not applied.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {visible.map((job) => (
            <li key={job.id} className="rounded-3xl border border-line bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl">{job.role}</h3>
                  <p className="text-sm text-moss">
                    {job.company}
                    {job.location ? ` · ${job.location}` : ""}
                    {job.salary ? ` · ${job.salary}` : ""}
                  </p>
                </div>
                <label className="text-sm">
                  <span className="sr-only">Stage for {job.company}</span>
                  <select
                    aria-label={`Stage for ${job.role} at ${job.company}`}
                    className="rounded-full border border-line bg-paper px-3 py-1.5"
                    value={job.stage}
                    onChange={(event) => updateJob(job.id, { stage: event.target.value as JobStage })}
                  >
                    {jobStages.map((stage) => (
                      <option key={stage.id} value={stage.id}>
                        {stage.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Field label="Next step" htmlFor={`next-${job.id}`}>
                  <TextInput id={`next-${job.id}`} value={job.nextStep} onChange={(event) => updateJob(job.id, { nextStep: event.target.value })} />
                </Field>
                <Field label="Link" htmlFor={`url-${job.id}`}>
                  <TextInput id={`url-${job.id}`} value={job.url} onChange={(event) => updateJob(job.id, { url: event.target.value })} />
                </Field>
              </div>
              <div className="mt-3">
                <Field label="Notes" htmlFor={`notes-${job.id}`}>
                  <TextArea id={`notes-${job.id}`} value={job.notes} onChange={(event) => updateJob(job.id, { notes: event.target.value })} />
                </Field>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-moss">{job.appliedOn ? `Applied ${job.appliedOn}` : "No application date"}</p>
                {pendingDelete === job.id ? (
                  <div className="flex gap-2">
                    <Button variant="danger" onClick={() => removeJob(job.id)}>
                      Confirm remove
                    </Button>
                    <Button variant="ghost" onClick={() => setPendingDelete(null)}>
                      Keep
                    </Button>
                  </div>
                ) : (
                  <Button variant="ghost" onClick={() => setPendingDelete(job.id)}>
                    Remove
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4">
        <SavedNote />
      </div>
    </ToolShell>
  );
};
