export const resumeTemplateIds = ["classic", "modern", "compact"] as const;

export type ResumeTemplateId = (typeof resumeTemplateIds)[number];

export const resumeTemplates: Array<{ id: ResumeTemplateId; name: string; detail: string }> = [
  {
    id: "classic",
    name: "Classic",
    detail: "Centered header and standard headings. The safest layout for an applicant tracking system.",
  },
  {
    id: "modern",
    name: "Modern",
    detail: "A mint rule and tighter type. Still one column of real text, with no icons or tables.",
  },
  {
    id: "compact",
    name: "Compact",
    detail: "Smaller type for a longer career that should stay readable on one or two pages.",
  },
];

export const isResumeTemplate = (value: string | null): value is ResumeTemplateId =>
  resumeTemplateIds.includes(value as ResumeTemplateId);
