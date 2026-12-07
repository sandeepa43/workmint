export type Tool = {
  href: string;
  name: string;
  outcome: string;
  description: string;
  category: string;
  keywords: string;
  featured: boolean;
};

export const tools: Tool[] = [
  {
    href: "/resume-builder",
    name: "Resume Builder",
    outcome: "Create ATS-friendly resumes",
    description: "Free resume builder and online resume creator. Choose a template and download a PDF with no watermark.",
    category: "Resume & career",
    keywords: "resume builder free free resume builder resume creator online cv maker ats template fresher",
    featured: true,
  },
  {
    href: "/cover-letter-generator",
    name: "Cover Letter",
    outcome: "Personalised job applications",
    description: "A draft built from your profile, the role, and the company. Edit every sentence before you send it.",
    category: "Job applications",
    keywords: "application letter job",
    featured: true,
  },
  {
    href: "/ats-checker",
    name: "ATS Checker",
    outcome: "Analyse your resume",
    description: "Compare your resume text with a job description and see which keywords and sections are missing.",
    category: "Resume & career",
    keywords: "applicant tracking keyword matcher job description",
    featured: true,
  },
  {
    href: "/invoice-generator",
    name: "Invoice Generator",
    outcome: "Professional invoices",
    description: "Free invoice generator and invoice creator. Line items, tax, and a PDF with no watermark.",
    category: "Freelancing",
    keywords: "free invoice generator invoice creator online maker bill quotation gst freelancer receipt",
    featured: true,
  },
  {
    href: "/cold-email-templates",
    name: "Cold Email",
    outcome: "Reach recruiters and clients",
    description: "Short outreach drafts for recruiters, hiring managers, follow-ups, referrals, and freelance pitches.",
    category: "Job applications",
    keywords: "recruiter outreach follow up template",
    featured: true,
  },
  {
    href: "/salary-calculator",
    name: "Salary Calculator",
    outcome: "Understand your earnings",
    description: "Turn an Indian CTC into monthly in-hand pay, or price a freelance hour from the income you need.",
    category: "Financial utilities",
    keywords: "ctc in-hand take home hourly rate tax pf hra",
    featured: true,
  },
  {
    href: "/portfolio-builder",
    name: "Portfolio Builder",
    outcome: "Showcase your experience",
    description: "A one-page site generated from your profile. Download the HTML and host it wherever you like.",
    category: "Personal branding",
    keywords: "personal website case study",
    featured: true,
  },
  {
    href: "/interview-prep",
    name: "Interview Prep",
    outcome: "Prepare for your next role",
    description: "Practice questions, a timer, and space to draft STAR answers. Includes a salary negotiation set.",
    category: "Interview preparation",
    keywords: "mock behavioral questions negotiation",
    featured: true,
  },
  {
    href: "/job-tracker",
    name: "Job Tracker",
    outcome: "Manage your applications",
    description: "Save roles, stages, and next steps on this device. A simple list, not another spreadsheet.",
    category: "Productivity",
    keywords: "application tracker kanban pipeline",
    featured: true,
  },
  {
    href: "/email-signature",
    name: "Email Signature",
    outcome: "A signature you can paste",
    description: "Three layouts built from your profile. Copy HTML that mail clients can read.",
    category: "Personal branding",
    keywords: "gmail outlook sign off",
    featured: false,
  },
  {
    href: "/bio-generator",
    name: "Professional Bio",
    outcome: "Introduce yourself",
    description: "A one-line headline, a LinkedIn About, and a short website intro written from your profile.",
    category: "Personal branding",
    keywords: "linkedin about summary",
    featured: false,
  },
  {
    href: "/resignation-letter",
    name: "Resignation Letter",
    outcome: "Leave on good terms",
    description: "A short, gracious resignation you can edit. It uses your role, your manager, and your last day.",
    category: "Job applications",
    keywords: "notice period resign quit",
    featured: false,
  },
];

export const filterTools = (query: string) => {
  const needle = query.trim().toLowerCase();
  if (!needle) return tools;
  return tools.filter((tool) =>
    `${tool.name} ${tool.outcome} ${tool.description} ${tool.category} ${tool.keywords}`
      .toLowerCase()
      .includes(needle),
  );
};

export const toolsByCategory = () => {
  const groups = new Map<string, Tool[]>();
  for (const tool of tools) {
    const list = groups.get(tool.category) ?? [];
    list.push(tool);
    groups.set(tool.category, list);
  }
  return [...groups.entries()];
};

export const toolByHref = (href: string) => tools.find((tool) => tool.href === href);
