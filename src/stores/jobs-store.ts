import { createId } from "@/lib/utils";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "@/stores/storage";

export const jobStages = [
  { id: "saved", label: "Saved" },
  { id: "applied", label: "Applied" },
  { id: "interview", label: "Interview" },
  { id: "offer", label: "Offer" },
  { id: "rejected", label: "Rejected" },
] as const;

export type JobStage = (typeof jobStages)[number]["id"];

export type JobApplication = {
  id: string;
  company: string;
  role: string;
  url: string;
  location: string;
  stage: JobStage;
  salary: string;
  appliedOn: string;
  nextStep: string;
  notes: string;
};

type JobsState = {
  jobs: JobApplication[];
  addJob: (job: Omit<JobApplication, "id">) => void;
  updateJob: (id: string, partial: Partial<JobApplication>) => void;
  removeJob: (id: string) => void;
};

export const useJobsStore = create<JobsState>()(
  persist(
    (set) => ({
      jobs: [],
      addJob: (job) => set((state) => ({ jobs: [{ ...job, id: createId() }, ...state.jobs] })),
      updateJob: (id, partial) =>
        set((state) => ({
          jobs: state.jobs.map((job) => (job.id === id ? { ...job, ...partial } : job)),
        })),
      removeJob: (id) => set((state) => ({ jobs: state.jobs.filter((job) => job.id !== id) })),
    }),
    { name: "workmint-jobs", storage: browserStorage, skipHydration: true, version: 1 },
  ),
);
