import { z } from "zod";

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  bullets: string[];
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  start: string;
  end: string;
  details: string;
};

export type Project = {
  id: string;
  name: string;
  url: string;
  description: string;
};

export type Profile = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
};

const text = (max: number) => z.string().max(max);

export const profileSchema = z.object({
  fullName: text(120),
  headline: text(160),
  email: text(160),
  phone: text(40),
  location: text(120),
  website: text(200),
  linkedin: text(200),
  summary: text(1200),
  skills: z.array(text(60)).max(40),
  experience: z
    .array(
      z.object({
        id: text(80),
        role: text(120),
        company: text(120),
        location: text(120),
        start: text(40),
        end: text(40),
        current: z.boolean(),
        bullets: z.array(text(400)).max(10),
      }),
    )
    .max(12),
  education: z
    .array(
      z.object({
        id: text(80),
        school: text(160),
        degree: text(160),
        start: text(40),
        end: text(40),
        details: text(400),
      }),
    )
    .max(8),
  projects: z
    .array(
      z.object({
        id: text(80),
        name: text(120),
        url: text(200),
        description: text(500),
      }),
    )
    .max(8),
});

export const emptyProfile = (): Profile => ({
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedin: "",
  summary: "",
  skills: [],
  experience: [],
  education: [],
  projects: [],
});

export const demoProfile: Profile = {
  fullName: "Asha Menon",
  headline: "Frontend engineer",
  email: "asha.menon@email.com",
  phone: "+91 98450 11220",
  location: "Bengaluru, India",
  website: "ashamenon.dev",
  linkedin: "linkedin.com/in/ashamenon",
  summary:
    "Frontend engineer who ships accessible React and Next.js products. Six years building design systems, editor interfaces, and customer dashboards used by teams in India and the US.",
  skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Accessibility", "Node.js", "PostgreSQL", "Figma"],
  experience: [
    {
      id: "exp-northwind",
      role: "Frontend engineer",
      company: "Northwind Labs",
      location: "Bengaluru",
      start: "2023",
      end: "",
      current: true,
      bullets: [
        "Led the design system used by 14 product squads, cutting new-screen build time from two weeks to four days.",
        "Rebuilt the billing dashboard in Next.js so the heaviest page loads in under two seconds on a mid-range Android phone.",
        "Added accessibility checks to CI and cleared 40 WCAG issues before a public-sector launch.",
      ],
    },
    {
      id: "exp-paperlane",
      role: "UI engineer",
      company: "Paperlane",
      location: "Remote",
      start: "2020",
      end: "2023",
      current: false,
      bullets: [
        "Built the invoice and estimate editor used by 8,000 freelancers.",
        "Partnered with design on a type system that stayed readable in English and Hindi layouts.",
        "Reduced the editor route bundle by 38% by splitting the PDF preview from the form.",
      ],
    },
  ],
  education: [
    {
      id: "edu-pes",
      school: "PES University",
      degree: "B.Tech, Computer Science",
      start: "2016",
      end: "2020",
      details: "",
    },
  ],
  projects: [
    {
      id: "proj-ledger",
      name: "Ledger UI",
      url: "https://example.com/ledger-ui",
      description: "Open-source form components for invoices, estimates, and receipts.",
    },
  ],
};

export const contactParts = (profile: Profile) =>
  [profile.email, profile.phone, profile.location, profile.website, profile.linkedin]
    .map((part) => part.trim())
    .filter(Boolean);

export const dateRange = (start: string, end: string, current: boolean) =>
  [start, current ? "Present" : end].filter(Boolean).join(" – ");

export const profilePlainText = (profile: Profile) => {
  const experience = profile.experience
    .map((item) =>
      [
        item.role,
        item.company,
        item.location,
        dateRange(item.start, item.end, item.current),
        ...item.bullets,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n");
  const education = profile.education
    .map((item) => [item.degree, item.school, item.details].filter(Boolean).join(", "))
    .join("\n");
  const projects = profile.projects
    .map((item) => [item.name, item.description, item.url].filter(Boolean).join(" "))
    .join("\n");
  return [
    profile.fullName,
    profile.headline,
    contactParts(profile).join(" "),
    profile.summary,
    "Skills",
    profile.skills.join(", "),
    "Experience",
    experience,
    "Education",
    education,
    "Projects",
    projects,
  ]
    .filter(Boolean)
    .join("\n");
};

export const isProfileEmpty = (profile: Profile) =>
  !profile.fullName.trim() &&
  !profile.summary.trim() &&
  profile.skills.length === 0 &&
  profile.experience.length === 0;
