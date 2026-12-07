import type { Crumb, Faq, Step } from "@/lib/schema";

export type GuideLink = { href: string; label: string };

export type ToolGuide = {
  path: string;
  title: string;
  description: string;
  kicker: string;
  lede: string;
  crumbs: Crumb[];
  steps: Step[];
  faqs: Faq[];
  related: string[];
  links: GuideLink[];
  index: boolean;
  howTitle: string;
};

const home = { name: "Home", href: "/" };
const tools = { name: "Tools", href: "/tools" };

const trail = (group: Crumb, name: string, path: string): Crumb[] => [home, group, { name, href: path }];

const career = { name: "Career tools", href: "/tools" };
const outreach = { name: "Outreach", href: "/tools" };
const freelance = { name: "Freelancing", href: "/tools" };
const finance = { name: "Finance", href: "/tools" };

export const guides = {
  resume: {
    path: "/resume-builder",
    title: "Free resume builder online",
    description: "Free resume builder and online resume creator. Choose a template and download a PDF. No signup and no watermark.",
    kicker: "Career tools",
    lede: "Choose a template, then download a PDF. No signup. The file is text, so a parser can read it.",
    crumbs: trail(career, "Resume builder", "/resume-builder"),
    howTitle: "How to create an ATS-friendly resume",
    links: [
      { href: "/resume-builder/templates", label: "Resume templates" },
      { href: "/resume-builder/templates/one-page", label: "One page resume" },
      { href: "/resume-builder/examples", label: "Resume examples" },
      { href: "/blog/ats-friendly-resume", label: "How an ATS reads a resume" },
    ],
    steps: [
      { name: "Write the contact line as text", text: "Name, city, email, and phone belong in the document, not in a picture or a running header." },
      { name: "Say what you do in two or three lines", text: "Years, craft, and the kind of work you want. A stranger should know whether to keep reading." },
      { name: "Lead each bullet with a result", text: "A verb, the thing you changed, and a number if you have one. Drop duties that could describe anyone in the role." },
      { name: "Download a text PDF", text: "Pick Classic, Modern, or Compact, then use Download PDF and choose Save as PDF. If you can select a sentence, the file is not a screenshot." },
    ],
    faqs: [
      { question: "What is an ATS-friendly resume?", answer: "A resume an applicant tracking system can parse as text. Kitlume uses one column, ordinary headings, and no tables, icons, or skill bars." },
      { question: "Can I download my resume for free?", answer: "Yes. The PDF comes from your browser’s print dialog. This version has no account, no watermark, and no charge after you finish." },
      { question: "Is this a free online resume builder?", answer: "Yes. You pick a template on this page, fill in the resume, and download a PDF. There is no account and no watermark." },
      { question: "Will this score get me an interview?", answer: "No. The builder makes a readable file. The ATS checker only measures overlap with a job description you paste. A person still decides." },
      { question: "Can I upload a resume I already have?", answer: "Yes. Upload a PDF, DOCX, or TXT file, or import a LinkedIn profile export. Both are read in the browser. A scanned image has no text to copy." },
    ],
    related: ["/ats-checker", "/cover-letter-generator", "/cold-email-templates"],
    index: true,
  },
  cover: {
    path: "/cover-letter-generator",
    title: "Free cover letter generator",
    description: "Draft a cover letter for a job application, including examples for a fresher and for someone with experience. Edit every sentence. No signup.",
    kicker: "Career tools",
    lede: "A letter should prove you can do this job, not announce that you are excited. Start from your profile, then rewrite anything that does not sound like you.",
    crumbs: trail(career, "Cover letter", "/cover-letter-generator"),
    howTitle: "How to write a cover letter that is specific",
    links: [
      { href: "/cover-letter-generator/examples", label: "Cover letter examples" },
      { href: "/resume-builder", label: "Resume builder" },
    ],
    steps: [
      { name: "Name the role and the company", text: "If you cannot say why this team, do not send the letter yet. A swapped company name is obvious." },
      { name: "Use one proof point", text: "Pull a bullet from your profile that matches the job. One result is stronger than a list of traits." },
      { name: "Match the tone to the reader", text: "Direct, warm, or brief. Then read it aloud. Cut any sentence you would not say in the interview." },
      { name: "Pair it with the resume", text: "The letter is not a second resume. Send the file from the resume builder, and keep the letter to the page." },
    ],
    faqs: [
      { question: "Do I need a cover letter?", answer: "Only when the application asks, or when a person will actually read it. A letter that repeats the resume wastes the reader’s time." },
      { question: "Is the draft written by a remote model?", answer: "No. Kitlume fills a visible template from the facts you entered. You can edit every line." },
      { question: "Can I use this without an account?", answer: "Yes. The draft stays in this browser until you copy it or save a PDF." },
    ],
    related: ["/resume-builder", "/cold-email-templates", "/ats-checker"],
    index: true,
  },
  ats: {
    path: "/ats-checker",
    title: "Free ATS resume checker",
    description: "Upload a resume and see which sections, contact details, and keywords a parser can find. The score is not an interview prediction.",
    kicker: "Career tools",
    lede: "Upload a PDF or DOCX. The checker reads the text and scores sections, contact details, and numbers in your lines. Add a job description when you want keyword overlap.",
    crumbs: trail(career, "ATS checker", "/ats-checker"),
    howTitle: "How to read the score",
    links: [{ href: "/blog/ats-friendly-resume", label: "What an ATS actually parses" }],
    steps: [
      { name: "Upload the resume", text: "PDF, DOCX, or TXT. You can also use the profile saved in this browser." },
      { name: "Read the groups", text: "Content, sections, and contact details are checked from the text. A missing heading is a parsing problem." },
      { name: "Add a job description if you want overlap", text: "The responsibilities and requirements matter more than the company boilerplate." },
      { name: "Add missing words only when they are true", text: "If you have used the tool, put it in a bullet. If you have not, leave the keyword off." },
    ],
    faqs: [
      { question: "Is this the same software a company uses?", answer: "No. Companies use different parsers. This check is keyword overlap plus a few structural tests, run in your browser." },
      { question: "Why did a skill I have show as missing?", answer: "The checker looks for the job’s wording. “React.js” does not always match “React”. Use the phrase the posting uses, if it is honest." },
      { question: "Do you store the job description?", answer: "No. The comparison stays on this page. It is not sent to Kitlume." },
    ],
    related: ["/resume-builder", "/cover-letter-generator", "/job-tracker"],
    index: true,
  },
  invoice: {
    path: "/invoice-generator",
    title: "Free invoice generator online",
    description: "Free invoice generator and invoice creator. Make a professional invoice online and download a PDF. No signup and no watermark.",
    kicker: "Freelancing",
    lede: "A free invoice creator. Fill in the invoice below, then download a PDF. Nothing is uploaded.",
    crumbs: trail(freelance, "Invoice generator", "/invoice-generator"),
    howTitle: "How to send an invoice a client can pay",
    links: [
      { href: "/invoice-generator/freelance-invoice", label: "Freelance invoice" },
      { href: "/invoice-generator/gst-invoice", label: "GST invoice" },
      { href: "/invoice-generator/templates", label: "Invoice templates" },
    ],
    steps: [
      { name: "Identify both sides", text: "Your name, the client’s legal name, and a way to pay. A logo is optional. A bank or UPI detail is not." },
      { name: "Describe the work in their words", text: "“Design system audit, March” is payable. “Consulting” makes accounts write back." },
      { name: "Add tax only if it is real", text: "Zero, 5%, or 18%. Split CGST and SGST when that is the supply. Leave tax off an export or an unregistered engagement." },
      { name: "Put a due date on it", text: "A number of days from the invoice date, written as a date. Then save the PDF and send that file, not a screenshot." },
    ],
    faqs: [
      { question: "Is this a GST filing tool?", answer: "No. It prints an invoice or a quotation. It does not file returns and it does not decide whether you must register." },
      { question: "Can I invoice a client outside India?", answer: "Yes. Switch the currency to USD, EUR, or GBP and leave Indian tax off unless your situation requires it." },
      { question: "Will the PDF have a watermark?", answer: "No. The basic invoice is yours." },
      { question: "Is this a free invoice creator?", answer: "Yes. You create the invoice on this page and download a PDF. There is no account, and the PDF has no watermark." },
    ],
    related: ["/salary-calculator", "/cold-email-templates", "/portfolio-builder"],
    index: true,
  },
  cold: {
    path: "/cold-email-templates",
    title: "Cold email templates for jobs and clients",
    description: "Write a short email to a recruiter, a referral, or a freelance client. One proof point and one ask.",
    kicker: "Outreach",
    lede: "A cold email is a request for a conversation, not a biography. Use a template, then replace the facts so it could only have come from you.",
    crumbs: trail(outreach, "Cold email", "/cold-email-templates"),
    howTitle: "How to send a cold email a person can answer",
    links: [
      { href: "/cold-email-templates/recruiter-outreach", label: "Email a recruiter" },
      { href: "/cold-email-templates/job-referral", label: "Ask for a referral" },
      { href: "/cold-email-templates/freelance-client", label: "Write to a client" },
    ],
    steps: [
      { name: "Write a subject a stranger understands", text: "Role, or the reason you are writing. “Hello” and “Quick question” teach them nothing." },
      { name: "Say why them, in one sentence", text: "A job post, a talk, a product you use. If you cannot name it, you are not ready to send." },
      { name: "Offer one proof point", text: "A result from your profile. Not a list of adjectives." },
      { name: "Ask for one thing", text: "A 15-minute call, a referral, or a reply about a project. Then stop." },
    ],
    faqs: [
      { question: "How long should it be?", answer: "Short enough to read on a phone. If it needs a scroll, cut the second story." },
      { question: "Should I attach my resume?", answer: "Attach it when a recruiter asked for applications, or when the email is about a specific role. Do not attach a resume to a freelance pitch." },
      { question: "Are these generated by an outside model?", answer: "No. The draft is a template filled from your profile. Edit it before you copy it." },
    ],
    related: ["/cover-letter-generator", "/resume-builder", "/email-signature"],
    index: true,
  },
  salary: {
    path: "/salary-calculator",
    title: "In-hand salary calculator for India",
    description: "Estimate monthly in-hand pay from an Indian CTC, or a freelance hourly rate from the income you need. Not tax advice.",
    kicker: "Finance",
    lede: "CTC is not the amount that reaches your account. This estimate breaks basic pay, HRA, provident fund, professional tax, and income tax so you can see the assumptions.",
    crumbs: trail(finance, "Salary calculator", "/salary-calculator"),
    howTitle: "How to read an offer with this calculator",
    links: [{ href: "/blog/how-to-read-a-ctc-offer", label: "How to read a CTC offer" }],
    steps: [
      { name: "Start from annual CTC", text: "Use the offer’s cost-to-company figure, not the number someone said in a call." },
      { name: "Set basic pay and HRA", text: "If the letter does not specify, the defaults are a common structure, not your contract. Replace them when you have the annexure." },
      { name: "Choose the tax regime you will actually use", text: "The new regime is the default here. Old-regime deductions apply only if you claim them." },
      { name: "Compare in-hand, not CTC", text: "Two offers with the same CTC can differ once employer PF, variable pay, and tax sit in different places." },
    ],
    faqs: [
      { question: "Is this my exact salary?", answer: "No. It is an estimate for a resident individual’s salary structure. It omits surcharge marginal relief, gratuity, and variable pay. Confirm a large offer with a chartered accountant." },
      { question: "Which tax year is this?", answer: "Tax year 2026–27, using the new-regime slabs that continued from the Finance Act 2025. Rules change. Do not file from this page." },
      { question: "Can freelancers use it?", answer: "Use the freelance tab to turn a target income and your costs into an hourly rate. That is pricing, not a tax computation." },
    ],
    related: ["/invoice-generator", "/interview-prep", "/resume-builder"],
    index: true,
  },
  portfolio: {
    path: "/portfolio-builder",
    title: "One-page portfolio from your profile",
    description: "Turn your experience into a single HTML page you can download and host anywhere. No account.",
    kicker: "Career tools",
    lede: "A portfolio page should show the work, not a login wall. Download the HTML and put it on any static host.",
    crumbs: trail(career, "Portfolio", "/portfolio-builder"),
    howTitle: "How to publish the page",
    links: [],
    steps: [
      { name: "Fill the profile first", text: "Projects and roles come from the same profile as the resume. Fix the facts there." },
      { name: "Pick a theme", text: "Paper, ink, or mint. The file does not depend on Kitlume staying online." },
      { name: "Download the HTML", text: "Host it on GitHub Pages, Netlify, Cloudflare, or your own domain." },
    ],
    faqs: [
      { question: "Does Kitlume host the site?", answer: "No. You download a file. There is no Kitlume subdomain attached to it." },
      { question: "Will the page include my phone number?", answer: "Only if it is on your profile. Remove anything you do not want on a public page before you download." },
    ],
    related: ["/resume-builder", "/bio-generator", "/email-signature"],
    index: true,
  },
  interview: {
    path: "/interview-prep",
    title: "Interview questions and salary negotiation practice",
    description: "Practice behavioral, software, product, freelance, and salary negotiation questions with a timer and notes stored on this device.",
    kicker: "Career tools",
    lede: "Rehearse out loud. The notes stay in this browser. This is a question bank, not a simulated interviewer.",
    crumbs: trail(career, "Interview prep", "/interview-prep"),
    howTitle: "How to use a practice question",
    links: [{ href: "/blog/negotiate-a-salary-offer", label: "How to negotiate an offer" }],
    steps: [
      { name: "Pick the track that matches the conversation", text: "Behavioral, software, product, freelance, or negotiation. Do not rehearse a system-design answer for a referral chat." },
      { name: "Time a first pass", text: "Two minutes is enough to learn whether you have a story or a slogan." },
      { name: "Write the story in STAR", text: "Situation, task, action, result. The result is the part people skip." },
    ],
    faqs: [
      { question: "Is this an AI mock interview?", answer: "No. You get questions, a timer, and a place to write. Nothing is scored by a model." },
      { question: "Are my notes uploaded?", answer: "No. They stay in local storage on this device." },
    ],
    related: ["/salary-calculator", "/job-tracker", "/resume-builder"],
    index: true,
  },
  jobs: {
    path: "/job-tracker",
    title: "Job application tracker in your browser",
    description: "Keep roles, stages, and next steps on this device. A list, not another account.",
    kicker: "Career tools",
    lede: "After you send a resume, write down where it went. The list never leaves this browser.",
    crumbs: trail(career, "Job tracker", "/job-tracker"),
    howTitle: "How to track an application",
    links: [],
    steps: [
      { name: "Add the company and the role", text: "Those two fields are the record. A link to the posting helps when the tab is gone." },
      { name: "Move the stage when something happens", text: "Saved, applied, interview, offer, or rejected. Update it the day it changes." },
      { name: "Write the next action", text: "A follow-up date is more useful than a feeling about the company." },
    ],
    faqs: [
      { question: "Can I open this list on my phone later?", answer: "Only on this browser. Export is not a cloud sync. If you need the list elsewhere, copy it out." },
      { question: "Is the tracker indexed with my applications?", answer: "No. Your rows are not pages. Google only sees this empty tool, not the roles you add." },
    ],
    related: ["/resume-builder", "/cover-letter-generator", "/cold-email-templates"],
    index: true,
  },
  signature: {
    path: "/email-signature",
    title: "Professional email signature generator",
    description: "Build an email signature from your profile and copy HTML you can paste into a mail app.",
    kicker: "Outreach",
    lede: "A signature is contact details, not a banner. Copy the HTML, then paste it into Gmail or Outlook.",
    crumbs: trail(outreach, "Email signature", "/email-signature"),
    howTitle: "How to install the signature",
    links: [],
    steps: [
      { name: "Check the profile", text: "Name, title, and the links you want in public go here. Leave the phone off if you do not want it in every email." },
      { name: "Pick a layout", text: "Simple, bar, or compact. Mail apps often drop colour and keep the words." },
      { name: "Paste into the mail settings", text: "Use the HTML copy. A screenshot of a signature is not a signature." },
    ],
    faqs: [
      { question: "Why did the colour disappear?", answer: "Some mail clients strip styles. The plain-text version underneath is the fallback." },
    ],
    related: ["/cold-email-templates", "/bio-generator", "/portfolio-builder"],
    index: true,
  },
  bio: {
    path: "/bio-generator",
    title: "Professional bio and LinkedIn About generator",
    description: "Write a one-line headline, a LinkedIn About, and a short site intro from the same profile.",
    kicker: "Career tools",
    lede: "Three lengths, one set of facts. Use the line under your name, the About on LinkedIn, and the intro on your site.",
    crumbs: trail(career, "Professional bio", "/bio-generator"),
    howTitle: "How to choose a length",
    links: [],
    steps: [
      { name: "Fix the headline on your profile", text: "The bio repeats it. If the headline is vague, the bio will be too." },
      { name: "Pick the place it will live", text: "A signature needs a line. LinkedIn can hold a short About. A homepage intro sits between them." },
      { name: "Delete anything you cannot defend", text: "The draft is ordinary sentences from your profile. Edit before you paste." },
    ],
    faqs: [
      { question: "Is this a LinkedIn rewriter?", answer: "It drafts from your profile. It does not log in to LinkedIn or post for you." },
    ],
    related: ["/portfolio-builder", "/email-signature", "/resume-builder"],
    index: true,
  },
  resignation: {
    path: "/resignation-letter",
    title: "Resignation letter generator",
    description: "Write a short resignation that names the role, the last day, and a handover. Edit it before you send it.",
    kicker: "Career tools",
    lede: "Leave a record that is accurate and calm. The letter is not the place to litigate the job.",
    crumbs: trail(career, "Resignation letter", "/resignation-letter"),
    howTitle: "How to resign in writing",
    links: [],
    steps: [
      { name: "Name the role and the last day", text: "Use the date in your contract, not a mood. If notice is negotiable, say what you are proposing." },
      { name: "Offer a handover", text: "One sentence on what you will document is enough. Do not promise work you will not do." },
      { name: "Send it to the person who employs you", text: "Manager and HR, according to your company. Keep a copy." },
    ],
    faqs: [
      { question: "Does this calculate my notice period?", answer: "No. You type the last day. The letter does not know your contract." },
    ],
    related: ["/job-tracker", "/cover-letter-generator", "/salary-calculator"],
    index: true,
  },
  profile: {
    path: "/profile",
    title: "Your professional profile",
    description: "A private profile stored in this browser. It is not a public page.",
    kicker: "Workspace",
    lede: "Enter this once. The resume, letters, portfolio, bio, and signature read it from this browser.",
    crumbs: trail(tools, "Workspace", "/profile"),
    howTitle: "How the profile is stored",
    links: [],
    steps: [
      { name: "Add the facts other tools repeat", text: "Name, contact, roles, education, and skills. Empty fields stay empty in the documents." },
      { name: "Export a JSON backup", text: "Clearing site data deletes the profile. The export is the copy you can keep." },
    ],
    faqs: [
      { question: "Can other people open my profile?", answer: "No. There is no account and no public URL for your document. This page is marked so search engines should not index it." },
    ],
    related: ["/resume-builder", "/cover-letter-generator", "/invoice-generator"],
    index: false,
  },
} as const satisfies Record<string, ToolGuide>;

export const guideList = Object.values(guides);
