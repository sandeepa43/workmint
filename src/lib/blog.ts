export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "ats-friendly-resume",
    title: "How to write a resume an ATS can actually read",
    description: "What an applicant tracking system parses, what it ignores, and how to write a resume that stays useful to a person.",
    date: "2026-11-04",
    minutes: 7,
    blocks: [
      {
        type: "p",
        text: "An applicant tracking system is a parser with a search box behind it. A recruiter types a skill, a title, or a city, and the software looks for those words in the text of your file. It is not a judge of your potential, and a high keyword score is not an interview.",
      },
      {
        type: "h2",
        text: "Give the parser a simple document",
      },
      {
        type: "p",
        text: "Use one column. Put your name and contact details in text, not in a header image. Use headings a person would say out loud: Summary, Experience, Education, Skills. Skip tables, text boxes, and skill bars. Icons next to your phone number look tidy and often vanish when the file is parsed.",
      },
      {
        type: "p",
        text: "Export a PDF that still contains text. If you can select a sentence in the PDF with your cursor, the parser probably can too. A screenshot of a resume is a picture. Pictures do not have keywords.",
      },
      {
        type: "h2",
        text: "Use the job description without stuffing it",
      },
      {
        type: "p",
        text: "Read the responsibilities and the requirements. Pull the words that name tools, domains, and outcomes. If you have done the thing, use their noun once in a real sentence. If you have not done the thing, leave it out. A line that says “team player with synergy in blockchain” helps nobody, including the search box.",
      },
      {
        type: "ul",
        items: [
          "Mirror the job title when it is honest. “Frontend engineer” and “UI engineer” are not the same search.",
          "Put skills in a list and again inside a bullet where you used them.",
          "Keep numbers: a team size, a load time, a revenue line, a count of users.",
          "Drop older bullets that do not help this application. Length is not proof.",
        ],
      },
      {
        type: "h2",
        text: "Write for the person who opens the file",
      },
      {
        type: "p",
        text: "The parser gets you into a pile. A person decides. Lead each bullet with a verb and a result. “Responsible for dashboards” says you were nearby. “Rebuilt the billing dashboard so the heaviest page loads in under two seconds” says what changed.",
      },
      {
        type: "p",
        text: "WorkMint’s resume builder keeps the layout in a single column for this reason, and the ATS checker only scores overlap with a description you paste. Use both, then read the page aloud. If a sentence would embarrass you in an interview, cut it.",
      },
    ],
  },
  {
    slug: "freelance-invoice-india",
    title: "What to put on a freelance invoice in India",
    description: "The fields a client needs in order to pay you, and the tax lines you should only add when they are real.",
    date: "2026-11-08",
    minutes: 6,
    blocks: [
      {
        type: "p",
        text: "An invoice is a request to be paid, not a design object. The client’s accounts person should be able to pay it without writing back to ask who you are, what you did, or where the money goes.",
      },
      {
        type: "h2",
        text: "The fields that prevent a reply",
      },
      {
        type: "ul",
        items: [
          "Your name and the name they expect to see on the bank account.",
          "Your email and the city you work from.",
          "The client’s legal name and address.",
          "An invoice number you will not reuse. INV-001 is fine until you send INV-001 again.",
          "The issue date and the date you expect to be paid.",
          "Line items with a quantity, a rate, and a description a stranger understands.",
          "The total, in the currency you agreed.",
          "How to pay: UPI, account number and IFSC, or a payment link.",
        ],
      },
      {
        type: "h2",
        text: "Tax, without inventing it",
      },
      {
        type: "p",
        text: "If you are registered for GST, show your GSTIN and the tax you are actually charging. A same-state client usually sees CGST and SGST. A client in another state usually sees IGST. If you are not registered, do not add a GST line because it looks official. Registration depends on your turnover, what you sell, and your state. Check the current rule on the GST portal or with a chartered accountant before you charge tax.",
      },
      {
        type: "p",
        text: "A quotation uses the same shape as an invoice, with a date the price is valid until. Send that before the work if the scope is easy to misunderstand. Send the invoice when the work matches what you quoted.",
      },
      {
        type: "h2",
        text: "Keep a copy",
      },
      {
        type: "p",
        text: "Download the PDF and file it with the name of the client and the number. WorkMint builds the PDF in your browser and does not store the invoice on a server. That is good for privacy and useless as a backup. The file on your disk is the record.",
      },
    ],
  },
  {
    slug: "cold-email-that-sounds-human",
    title: "Cold emails that sound like a person",
    description: "A short structure for writing to recruiters, hiring managers, and clients without performing enthusiasm.",
    date: "2026-11-12",
    minutes: 6,
    blocks: [
      {
        type: "p",
        text: "Most cold emails fail because they are about the sender’s dreams and not about a specific reason to reply. The person on the other side can spare about fifteen seconds. Use them.",
      },
      {
        type: "h2",
        text: "Four parts, then stop",
      },
      {
        type: "ul",
        items: [
          "A subject that says who you are and what the email is about. “Frontend engineer — Asha Menon” is enough. “Quick question” is not.",
          "One sentence on why this person, this team, or this role.",
          "One proof point from work you have done. A number helps. A paragraph of biography does not.",
          "A small ask. Send a resume. Offer a 20 minute call. Ask for an introduction. Do not ask for all three.",
        ],
      },
      {
        type: "p",
        text: "Leave out “I hope this email finds you well”, “I am passionate”, and “I would be a great fit for your dynamic team”. Those lines are how a reader learns the email was not written for them.",
      },
      {
        type: "h2",
        text: "Follow up once",
      },
      {
        type: "p",
        text: "If you applied, wait about a week and send one note that refers to the application. Repeat the role and add nothing needy. If they do not reply, stop. A third email does not create a job. It creates a reason to remember you as persistent in the wrong direction.",
      },
      {
        type: "p",
        text: "The cold email tool on WorkMint drafts this shape from your profile. Read it, replace anything that is not true, and send it from your own mail. A template is a starting point, not a voice.",
      },
    ],
  },
  {
    slug: "how-to-read-a-ctc-offer",
    title: "How to read a CTC offer",
    description: "Why cost to company is not the money that reaches your account, and what to compare before you accept.",
    date: "2026-11-18",
    minutes: 7,
    blocks: [
      {
        type: "p",
        text: "CTC means cost to company. It is what the employer spends, not what you can transfer to rent. Two offers with the same CTC can land as very different salaries on the first of the month.",
      },
      {
        type: "h2",
        text: "Split the offer into pieces",
      },
      {
        type: "ul",
        items: [
          "Basic pay. Other allowances are often calculated from this.",
          "HRA. Useful, and taxable unless you claim an exemption you are actually eligible for.",
          "Special allowance, or whatever is left. This is usually taxed.",
          "Employer provident fund. It is part of CTC and it is not spendable this month. Your own PF contribution is deducted again from pay.",
          "Variable pay, joining bonus, and gratuity. Ask what is guaranteed.",
          "Professional tax and income tax. Both leave before the money reaches you.",
        ],
      },
      {
        type: "h2",
        text: "Ask one rude, useful question",
      },
      {
        type: "p",
        text: "Ask for the monthly in-hand figure and for the salary structure behind it. Ask which part is variable and what happened to that variable last year. A bonus that depends on a rating and a company target is not salary until it is paid.",
      },
      {
        type: "p",
        text: "Under the new tax regime for tax year 2026–27, income tax on taxable income up to ₹12 lakh is rebated for a resident individual, and salaried people also get a ₹75,000 standard deduction. That is why you will hear that about ₹12.75 lakh of salary can be tax free. CTC is higher than that salary figure once employer PF sits inside it. Do not do this arithmetic from a headline number.",
      },
      {
        type: "h2",
        text: "Use a calculator, then a human",
      },
      {
        type: "p",
        text: "WorkMint’s salary calculator is an estimate. It shows a breakdown so you can see the assumption, and it is not advice from a chartered accountant. If an offer is large, odd, or full of components you do not recognise, ask someone who files returns for a living before you resign.",
      },
    ],
  },
  {
    slug: "career-gap-on-a-resume",
    title: "How to explain a career gap on a resume",
    description: "Where a gap belongs, what to write, and what to leave off the page.",
    date: "2026-11-20",
    minutes: 5,
    blocks: [
      { type: "p", text: "A gap is a period you did not hold the job the reader is imagining. It is not a moral event. The resume has to make the next role easy to understand. It does not have to narrate the years." },
      { type: "h2", text: "Put the dates in the open" },
      { type: "p", text: "Write the start and end of each role. Stretching a date to hide a year is the thing a reference check catches. A visible gap is easier to explain than a date that is not true." },
      { type: "h2", text: "One line, if the gap did work the reader can use" },
      { type: "ul", items: [
        "A course with a finished artefact: name the artefact, not the platform.",
        "Caregiving or health: “Career break, 2023–2024” is enough. The interview is where you decide how much to say.",
        "Freelance months: treat them as a role if you had clients. Do not invent a consultancy for two invoices.",
      ] },
      { type: "h2", text: "Do not fill the gap with adjectives" },
      { type: "p", text: "“Took time to explore opportunities and upskill” tells the reader nothing they can ask about. If you built something, name it in Projects. If you did not, leave the dates honest and spend the bullets on the work you did have." },
      { type: "p", text: "The resume builder will not invent a job to close the space. If a role is missing, the page should show the missing role." },
    ],
  },
  {
    slug: "negotiate-a-salary-offer",
    title: "How to negotiate a salary offer",
    description: "Compare in-hand pay, ask one specific question, and do not negotiate against a number you have not seen.",
    date: "2026-11-22",
    minutes: 6,
    blocks: [
      { type: "p", text: "An offer is a structure, not a single number. Two packages with the same CTC can put different amounts in your account once provident fund, variable pay, and tax are placed differently." },
      { type: "h2", text: "Read the annexure before you reply" },
      { type: "p", text: "Ask for basic pay, HRA, employer PF, variable pay, and the joining bonus if there is one. Put the CTC into the salary calculator so you can see an estimate. Then ask the company for the monthly in-hand figure and check it against yours." },
      { type: "h2", text: "Ask for a change you can name" },
      { type: "ul", items: [
        "A higher fixed component, if the variable share is doing the work of the headline.",
        "A signing amount with a date, if the base will not move.",
        "A review date, if they will not change the number and you still want the job.",
      ] },
      { type: "p", text: "“I was expecting more” is not a request. “Can you move ₹1.5 lakh from variable into fixed?” is a request. Use a number you can explain from the structure, not from a screenshot of a forum." },
      { type: "h2", text: "Practice the sentence out loud" },
      { type: "p", text: "The negotiation questions in interview prep are there so the first time you say the number is not on the call. Write the sentence down. If it depends on a calculator result, keep the assumptions next to it." },
    ],
  },
  {
    slug: "follow-up-email-after-an-interview",
    title: "Follow-up email after an interview",
    description: "A short note that names the conversation, one thing you would do in the role, and nothing else.",
    date: "2026-11-24",
    minutes: 4,
    blocks: [
      { type: "p", text: "Send it the same day or the next morning. The point is to be easy to remember, not to restart the interview in writing." },
      { type: "h2", text: "Use this shape" },
      { type: "ul", items: [
        "Subject: the role and the word thank you. “Frontend interview — thank you” is enough.",
        "One sentence on a specific topic you discussed. If you cannot remember one, you are writing a template and they will notice.",
        "One sentence on a piece of work that matches that topic.",
        "Stop. Do not attach a second resume unless they asked for something you did not bring.",
      ] },
      { type: "h2", text: "When to write again" },
      { type: "p", text: "If they gave you a date, wait until that date has passed. If they did not, one follow-up a week later is plenty. Put the date in the job tracker so you are not guessing from your inbox." },
      { type: "p", text: "The cold email tool can hold the draft. Replace the sample facts before you copy it. A thank-you note that still says Northwind is worse than no note." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const postLinks: Record<string, Array<{ href: string; label: string }>> = {
  "ats-friendly-resume": [
    { href: "/resume-builder", label: "Resume builder" },
    { href: "/ats-checker", label: "ATS checker" },
    { href: "/resume-builder/examples/frontend-developer", label: "Frontend example" },
  ],
  "freelance-invoice-india": [
    { href: "/invoice-generator", label: "Invoice generator" },
    { href: "/invoice-generator/gst-invoice", label: "GST invoice" },
    { href: "/invoice-generator/templates/web-developer", label: "Web developer template" },
  ],
  "cold-email-that-sounds-human": [
    { href: "/cold-email-templates", label: "Cold email templates" },
    { href: "/cold-email-templates/recruiter-outreach", label: "Email a recruiter" },
    { href: "/cover-letter-generator", label: "Cover letter" },
  ],
  "how-to-read-a-ctc-offer": [
    { href: "/salary-calculator", label: "In-hand salary calculator" },
    { href: "/blog/negotiate-a-salary-offer", label: "Negotiate the offer" },
  ],
  "career-gap-on-a-resume": [
    { href: "/resume-builder", label: "Resume builder" },
    { href: "/resume-builder/examples/fresher", label: "Fresher example" },
  ],
  "negotiate-a-salary-offer": [
    { href: "/salary-calculator", label: "Salary calculator" },
    { href: "/interview-prep", label: "Negotiation questions" },
  ],
  "follow-up-email-after-an-interview": [
    { href: "/cold-email-templates", label: "Cold email templates" },
    { href: "/job-tracker", label: "Job tracker" },
  ],
};
