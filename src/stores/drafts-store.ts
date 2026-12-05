import type { BioLength, ColdKind, CoverTone } from "@/lib/letters";
import type { PortfolioTheme } from "@/lib/portfolio";
import type { ResumeTemplateId } from "@/lib/resume";
import { defaultSalaryInput, type SalaryInput } from "@/lib/salary";
import type { SignatureLayout } from "@/lib/signature";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "@/stores/storage";

export type CoverDraft = {
  role: string;
  company: string;
  manager: string;
  jobText: string;
  tone: CoverTone;
  body: string;
  dirty: boolean;
};

export type ColdDraft = {
  kind: ColdKind;
  recipient: string;
  company: string;
  role: string;
  detail: string;
  subject: string;
  body: string;
  dirty: boolean;
};

export type ResignDraft = {
  manager: string;
  company: string;
  lastDay: string;
  note: string;
  body: string;
  dirty: boolean;
};

export type BioDraft = {
  length: BioLength;
  body: string;
  dirty: boolean;
};

export type InterviewNote = { notes: string; rating: number };

type DraftState = {
  resumeTemplate: ResumeTemplateId;
  setResumeTemplate: (template: ResumeTemplateId) => void;
  portfolioTheme: PortfolioTheme;
  setPortfolioTheme: (theme: PortfolioTheme) => void;
  signatureLayout: SignatureLayout;
  setSignatureLayout: (layout: SignatureLayout) => void;
  cover: CoverDraft;
  setCover: (cover: CoverDraft) => void;
  cold: ColdDraft;
  setCold: (cold: ColdDraft) => void;
  resign: ResignDraft;
  setResign: (resign: ResignDraft) => void;
  bio: BioDraft;
  setBio: (bio: BioDraft) => void;
  salary: SalaryInput;
  setSalary: (salary: SalaryInput) => void;
  interviewNotes: Record<string, InterviewNote>;
  setInterviewNote: (id: string, note: InterviewNote) => void;
};

export const useDraftsStore = create<DraftState>()(
  persist(
    (set) => ({
      resumeTemplate: "classic",
      setResumeTemplate: (resumeTemplate) => set({ resumeTemplate }),
      portfolioTheme: "paper",
      setPortfolioTheme: (portfolioTheme) => set({ portfolioTheme }),
      signatureLayout: "bar",
      setSignatureLayout: (signatureLayout) => set({ signatureLayout }),
      cover: { role: "", company: "", manager: "", jobText: "", tone: "direct", body: "", dirty: false },
      setCover: (cover) => set({ cover }),
      cold: {
        kind: "recruiter",
        recipient: "",
        company: "",
        role: "",
        detail: "",
        subject: "",
        body: "",
        dirty: false,
      },
      setCold: (cold) => set({ cold }),
      resign: { manager: "", company: "", lastDay: "", note: "", body: "", dirty: false },
      setResign: (resign) => set({ resign }),
      bio: { length: "linkedin", body: "", dirty: false },
      setBio: (bio) => set({ bio }),
      salary: defaultSalaryInput,
      setSalary: (salary) => set({ salary }),
      interviewNotes: {},
      setInterviewNote: (id, note) =>
        set((state) => ({ interviewNotes: { ...state.interviewNotes, [id]: note } })),
    }),
    { name: "workmint-drafts", storage: browserStorage, skipHydration: true, version: 1 },
  ),
);
