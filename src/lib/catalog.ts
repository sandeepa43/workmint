import type { Profile } from "@/lib/profile";
import type { ResumeTemplateId } from "@/lib/resume";

export type ResumeTemplatePage = {
  slug: string;
  template: ResumeTemplateId;
  title: string;
  description: string;
  when: string;
  avoid: string;
};

export const resumeTemplatePages: ResumeTemplatePage[] = [
  {
    slug: "ats-friendly",
    template: "classic",
    title: "ATS-friendly resume template",
    description: "A single-column resume with a centered header and headings a parser can read. No tables, icons, or skill bars.",
    when: "Use this when you do not know which system will open the file. It is the safest of the three.",
    avoid: "Do not add a photo, a chart, or a second column in another tool and paste it over this layout.",
  },
  {
    slug: "modern",
    template: "modern",
    title: "Modern resume template",
    description: "A single-column resume with a stronger header rule. Still real text, still one column.",
    when: "Use this when a person will see the PDF and you want a clearer header without giving the parser a table.",
    avoid: "Do not treat the rule as decoration for icons. The words have to carry the page.",
  },
  {
    slug: "professional",
    template: "compact",
    title: "Professional resume template",
    description: "A denser single-column resume for a longer career that should stay on one or two pages.",
    when: "Use this when you have more than two relevant roles and the classic layout is pushing a weak bullet onto page two.",
    avoid: "Do not keep every job since college just because the type is smaller. Cut the roles that do not support this application.",
  },
  {
    slug: "one-page",
    template: "classic",
    title: "One page resume template",
    description: "Keep a resume to one page by cutting weak lines. Classic is the layout. Compact is the fallback when a second relevant role still will not fit.",
    when: "Use this when you are a fresher, a student, or you have one role that matters. A one-page resume is an editing choice, not a fourth design.",
    avoid: "Do not shrink the type into an image to force the page. If two relevant roles remain after you cut, switch to Compact instead of hiding the second one.",
  },
];

const base = (profile: Omit<Profile, never>): Profile => profile;

export type ResumeExample = {
  slug: string;
  title: string;
  description: string;
  template: ResumeTemplateId;
  profile: Profile;
  why: string;
  notes: string[];
};

export const resumeExamples: ResumeExample[] = [
  {
    slug: "frontend-developer",
    title: "Frontend developer resume example",
    description: "A frontend and React developer resume in TypeScript. It names the interface, the constraint, and the result, for someone who already has the job title.",
    template: "modern",
    why: "Frontend postings search for the library and the outcome. This example puts React and TypeScript in the skills line and again inside a bullet where they were used. It does not list every CSS property.",
    notes: [
      "The headline matches the search a recruiter types. “UI enthusiast” does not.",
      "Each bullet belongs to a product a person could ask about.",
      "Accessibility is a result, not a badge under the name.",
    ],
    profile: base({
      fullName: "Meera Iyer",
      headline: "Frontend developer",
      email: "meera.iyer@email.com",
      phone: "+91 98450 22011",
      location: "Bengaluru, India",
      website: "meeraiyer.dev",
      linkedin: "linkedin.com/in/meeraiyer",
      summary:
        "Frontend developer with five years in React and TypeScript. Ships design systems and customer-facing Next.js apps used by teams in India and Europe.",
      skills: ["TypeScript", "React", "Next.js", "Accessibility", "CSS", "Testing Library"],
      experience: [
        {
          id: "meera-north",
          role: "Frontend developer",
          company: "Northwind Labs",
          location: "Bengaluru",
          start: "2022",
          end: "",
          current: true,
          bullets: [
            "Rebuilt the billing settings flow in Next.js so the heaviest screen loads in under two seconds on a mid-range Android phone.",
            "Published a React component set used by 11 squads, with keyboard behaviour documented next to each component.",
            "Added accessibility checks to CI and cleared the issues that blocked a public-sector launch.",
          ],
        },
        {
          id: "meera-paper",
          role: "UI developer",
          company: "Paperlane",
          location: "Remote",
          start: "2019",
          end: "2022",
          current: false,
          bullets: [
            "Built the estimate editor used by freelance studios, including empty, error, and loading states.",
            "Cut the editor route’s JavaScript by splitting the PDF preview from the form.",
          ],
        },
      ],
      education: [
        { id: "meera-edu", school: "PES University", degree: "B.Tech, Computer Science", start: "2015", end: "2019", details: "" },
      ],
      projects: [
        { id: "meera-proj", name: "Form kit", url: "", description: "Small React form components with labels wired to errors." },
      ],
    }),
  },
  {
    slug: "software-engineer",
    title: "Software engineer resume example",
    description: "A software engineer resume that shows services, data, and the user-facing result. Not a list of every language on the laptop.",
    template: "classic",
    why: "“Software engineer” is a broad search. This example picks a domain, payments, and shows both the API and the failure the team stopped. The skills line is short on purpose.",
    notes: [
      "Languages appear where they did the work, not in a wall of logos.",
      "The second role is shorter because it is older and less relevant.",
      "The summary says what kind of systems, not that the person is passionate.",
    ],
    profile: base({
      fullName: "Arjun Shah",
      headline: "Software engineer",
      email: "arjun.shah@email.com",
      phone: "+91 98111 44020",
      location: "Pune, India",
      website: "",
      linkedin: "linkedin.com/in/arjunshah",
      summary:
        "Software engineer focused on payments and internal tools. Six years designing APIs and the operational screens that sit on top of them.",
      skills: ["TypeScript", "Node.js", "PostgreSQL", "React", "AWS"],
      experience: [
        {
          id: "arjun-pay",
          role: "Software engineer",
          company: "Fieldnote",
          location: "Pune",
          start: "2021",
          end: "",
          current: true,
          bullets: [
            "Designed the refund API used by support, with idempotency keys so a double-click cannot pay a customer twice.",
            "Moved settlement reports from a nightly script to a query the finance team runs itself.",
            "Cut page-load time on the merchant dashboard by removing a waterfall of four sequential requests.",
          ],
        },
        {
          id: "arjun-old",
          role: "Associate software engineer",
          company: "Harbor",
          location: "Pune",
          start: "2018",
          end: "2021",
          current: false,
          bullets: ["Owned the CSV importer for onboarding, including the row-level errors customers could fix without a ticket."],
        },
      ],
      education: [
        { id: "arjun-edu", school: "COEP", degree: "B.Tech, Information Technology", start: "2014", end: "2018", details: "" },
      ],
      projects: [],
    }),
  },
  {
    slug: "fresher",
    title: "Resume format for freshers and students",
    description: "A fresher resume that uses a project and an internship instead of invented job history. One page, specific tools, no objective statement.",
    template: "classic",
    why: "A first resume fails when it pretends to be a senior one. This example leads with a project that has a user, then an internship, then education. It does not say “seeking a challenging role”.",
    notes: [
      "The project names the stack and what a classmate or user could do with it.",
      "Coursework is absent. A project replaces it.",
      "The skills line matches the project. Nothing is listed “for exposure”.",
    ],
    profile: base({
      fullName: "Neha Kapoor",
      headline: "Frontend developer, fresher",
      email: "neha.kapoor@email.com",
      phone: "+91 99000 11880",
      location: "Jaipur, India",
      website: "",
      linkedin: "linkedin.com/in/nehakapoor",
      summary:
        "Computer science graduate who builds small React apps and writes about the bugs in them. Looking for a frontend role where code review is part of the week.",
      skills: ["JavaScript", "React", "HTML", "CSS", "Git"],
      experience: [
        {
          id: "neha-intern",
          role: "Frontend intern",
          company: "Scribe Studio",
          location: "Jaipur",
          start: "2026",
          end: "2026",
          current: false,
          bullets: [
            "Fixed form errors on the booking page so invalid dates explain themselves instead of failing after submit.",
            "Wrote the empty state for a new dashboard the team had shipped blank.",
          ],
        },
      ],
      education: [
        {
          id: "neha-edu",
          school: "MNIT Jaipur",
          degree: "B.Tech, Computer Science",
          start: "2022",
          end: "2026",
          details: "",
        },
      ],
      projects: [
        {
          id: "neha-proj",
          name: "Hostel mess menu",
          url: "",
          description: "A React page where the mess committee publishes the week’s menu. Students can flag a wrong item. 400 people opened it during the trial week.",
        },
      ],
    }),
  },
];

export type CoverExample = {
  slug: string;
  title: string;
  description: string;
  letter: string;
  notes: string[];
};

export const coverExamples: CoverExample[] = [
  {
    slug: "frontend-developer",
    title: "Cover letter for a frontend developer with experience",
    description: "A short letter that names the product, one interface the candidate shipped, and the role. It does not repeat the resume.",
    notes: [
      "The first sentence is the role and the reason, not a greeting about passion.",
      "One project is enough. The resume holds the rest.",
      "The ask is an interview, not a declaration of being a team player.",
    ],
    letter: `Dear Priya Shah,

I am applying for the frontend developer role on the billing team. I have spent the last three years in React and TypeScript, most recently rebuilding a settings flow so the heaviest screen loads in under two seconds on a mid-range phone.

Your posting mentions design-system work and accessibility in the same sentence. That is the work I want. At Northwind I published the form components eleven squads now use, and I added the CI checks that caught the issues before a public-sector launch.

I have attached a one-page resume. I can walk through the billing flow, including what I would not repeat, whenever it is useful.

Meera Iyer`,
  },
  {
    slug: "fresher",
    title: "Cover letter for a fresher without a job title yet",
    description: "A letter for a first application. It uses an internship and a project, and it does not invent years of experience.",
    notes: [
      "It says fresher by the facts, not by an apology.",
      "The project has a user count because that is more concrete than a GPA.",
      "It does not claim seniority the resume cannot support.",
    ],
    letter: `Dear hiring manager,

I am applying for the junior frontend role. I finished a B.Tech in computer science this year and spent three months as a frontend intern at Scribe Studio, where I fixed the booking form so invalid dates explain themselves.

The project I would show you is a mess menu for my hostel, built in React. About 400 students opened it during the trial week, mostly to tell the committee the Tuesday listing was wrong. I would like a team where that kind of small, specific interface is the job.

Neha Kapoor`,
  },
];

export type ColdPage = {
  slug: string;
  kind: string;
  title: string;
  description: string;
  subject: string;
  body: string;
  notes: string[];
};

export const coldPages: ColdPage[] = [
  {
    slug: "recruiter-outreach",
    kind: "recruiter",
    title: "Cold email to a recruiter for a job",
    description: "A short note that names the role, one proof point, and a single ask. Written for a recruiter who did not request the email.",
    subject: "Frontend developer — billing interfaces",
    notes: [
      "The subject is the role, not “Opportunity” or “Hello”.",
      "One result. The resume can follow if they answer.",
      "Do not attach three versions of the same file.",
    ],
    body: `Hello Aditi,

I saw the frontend role you posted for the billing team. I rebuilt a settings flow in Next.js that had been taking four seconds to open on a mid-range phone. It now opens in under two, and the form components are the ones the rest of the squads use.

If you are still looking, I can send a one-page resume. If the role is filled, I will not follow up.

Meera Iyer
Bengaluru`,
  },
  {
    slug: "job-referral",
    kind: "referral",
    title: "Email asking for a job referral",
    description: "A referral request that makes it easy to say no, and easy to forward if the answer is yes.",
    subject: "Referral for the frontend role on your team",
    notes: [
      "It says how you know them. A cold referral to a stranger is a different email.",
      "The forwardable part is two sentences, not an autobiography.",
      "It offers the resume instead of assuming they will hunt for it.",
    ],
    body: `Hello Rahul,

We spoke after your accessibility talk in March. Your team has a frontend role open. If you are comfortable referring me, here is the part worth forwarding:

I am a frontend developer. I rebuilt a billing settings flow in Next.js so it opens in under two seconds, and I published the React form components eleven squads use.

If a referral is awkward, ignore this. I can apply through the site either way.

Meera Iyer`,
  },
  {
    slug: "freelance-client",
    kind: "freelance",
    title: "Cold email to a freelance client",
    description: "A project email that names their product, the problem you noticed, and a bounded offer. No resume attached.",
    subject: "The signup form on Northwind’s pricing page",
    notes: [
      "It points at a real screen. “I love your brand” is not a reason to hire.",
      "The offer is a small audit, not an open-ended retainer.",
      "A resume is the wrong attachment. A link to a relevant page is enough.",
    ],
    body: `Hello,

I tried to start a trial on your pricing page. The form accepts an empty company name and only explains that after submit. I fix this kind of interface for early teams.

I can send a short audit of that form, with the three changes I would make first, if that is useful. If you already have someone on it, ignore this.

Meera Iyer
Frontend developer`,
  },
];

export type InvoiceTemplatePage = {
  slug: string;
  title: string;
  description: string;
  scene: string;
  lines: Array<{ description: string; qty: string; rate: string }>;
  currency: string;
  tax: string;
  notes: string[];
};

export const invoiceTemplatePages: InvoiceTemplatePage[] = [
  {
    slug: "web-developer",
    title: "Freelance web developer invoice template",
    description: "An invoice for a defined build: what shipped, how many days, and when it is due. Currency is your choice.",
    scene: "Use this after a fixed piece of work, not as a vague monthly bill. The description should match the message you already sent the client.",
    currency: "USD or INR",
    tax: "Leave tax at zero unless you are registered and this supply is taxable.",
    lines: [
      { description: "Marketing site, five templates, handed over 12 March", qty: "1", rate: "1,800" },
      { description: "One round of revisions after stakeholder review", qty: "1", rate: "400" },
    ],
    notes: [
      "Name the deliverable and the date. “Web development” is not a line item.",
      "Put the due date on the invoice, not only in the email.",
      "If the client is outside India and you are not charging GST, do not invent a tax line to look official.",
    ],
  },
  {
    slug: "consulting",
    title: "Consulting invoice template",
    description: "An invoice for days of advisory work, with the dates written in the description so accounts can see what the days were.",
    scene: "Use this when you sold time rather than a finished artefact. The line should say which week and which question.",
    currency: "INR",
    tax: "Add GST only if you are registered. This template does not decide that for you.",
    lines: [
      { description: "Product critique, 4 and 5 March, checkout flow", qty: "2", rate: "25,000" },
    ],
    notes: [
      "A day rate without dates invites a dispute about which days.",
      "Expenses belong on their own line if the contract says you will bill them.",
      "A quotation is the same layout before the work. Switch the document type in the generator.",
    ],
  },
];

export const resumeTemplateBySlug = (slug: string) => resumeTemplatePages.find((page) => page.slug === slug);
export const resumeExampleBySlug = (slug: string) => resumeExamples.find((page) => page.slug === slug);
export const coverExampleBySlug = (slug: string) => coverExamples.find((page) => page.slug === slug);
export const coldPageBySlug = (slug: string) => coldPages.find((page) => page.slug === slug);
export const invoiceTemplateBySlug = (slug: string) => invoiceTemplatePages.find((page) => page.slug === slug);
