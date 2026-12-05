const stopWords = new Set(
  "a an the and or of to for in on with at from by as is are was were be been being this that these those it its your you we our they their i me my he she his her not no yes if then than into over under about across per via using use used including include such other more most less own can will just also than within without up out do did done have has had but so very really able ability work working team teams role roles company companies".split(
    " ",
  ),
);

const lexicon = new Set(
  "react typescript javascript node python java sql aws figma excel salesforce seo html css graphql docker kubernetes agile scrum jira sales marketing accountant gst sap git ui ux analytics tableau pandas numpy nlp llm saas crm hubspot canva testing jest cypress playwright redux mongodb redis vue angular svelte django flask rust php laravel postgres postgresql nextjs nodejs reactjs accessibility wcag figma".split(
    " ",
  ),
);

const phrases = [
  "machine learning",
  "product management",
  "user research",
  "design system",
  "design systems",
  "customer success",
  "account management",
  "business development",
  "digital marketing",
  "content writing",
  "data analysis",
  "project management",
  "stakeholder management",
  "react native",
  "node.js",
  "next.js",
  "tailwind css",
  "system design",
  "rest api",
  "front end",
  "front-end",
  "full stack",
  "full-stack",
];

const aliases: Record<string, string[]> = {
  "react.js": ["react", "reactjs"],
  reactjs: ["react", "react.js"],
  "node.js": ["nodejs"],
  nodejs: ["node.js"],
  "next.js": ["nextjs"],
  nextjs: ["next.js"],
  postgresql: ["postgres"],
  postgres: ["postgresql"],
  "tailwind css": ["tailwind"],
  tailwind: ["tailwind css"],
};

export type AtsCheck = { label: string; ok: boolean; detail: string };
export type AtsTerm = { label: string; weight: number };
export type AtsGroupId = "content" | "sections" | "essentials" | "tailoring";

export type AtsGroup = {
  id: AtsGroupId;
  label: string;
  score: number | null;
  summary: string;
  checks: AtsCheck[];
};

export type AtsReport = {
  score: number;
  words: number;
  parseRate: number;
  matched: AtsTerm[];
  missing: AtsTerm[];
  groups: AtsGroup[];
  note: string;
};

const groupScore = (checks: AtsCheck[]) => (checks.length ? Math.round((checks.filter((check) => check.ok).length / checks.length) * 100) : 0);

const tokenize = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9][a-z0-9+.#-]*/g) ?? [])
    .map((word) => word.replace(/[.#-]+$/g, ""))
    .filter((word) => word.length > 1 && !stopWords.has(word));

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const includesTerm = (haystack: string, term: string) => {
  const candidates = [term, ...(aliases[term] ?? [])];
  return candidates.some((candidate) => {
    if (candidate.includes(" ") || candidate.includes(".")) return haystack.includes(candidate);
    const pattern = new RegExp(`(^|[^a-z0-9+.#])${escapeRegExp(candidate)}([^a-z0-9+.#]|$)`, "i");
    return pattern.test(haystack);
  });
};

const repeatedOpeners = (resumeText: string) => {
  const lines = resumeText
    .split(/\n/)
    .map((line) => line.replace(/^[-•*–]\s*/, "").trim())
    .filter((line) => line.length > 25);
  const counts = new Map<string, number>();
  for (const line of lines) {
    const opener = line.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "") ?? "";
    if (opener.length < 3 || stopWords.has(opener)) continue;
    counts.set(opener, (counts.get(opener) ?? 0) + 1);
  }
  return [...counts.entries()].filter(([, count]) => count >= 3).sort((a, b) => b[1] - a[1]);
};

export const analyseResume = (resume: string, job: string): AtsReport => {
  const resumeText = resume.trim();
  const jobText = job.trim();
  const words = resumeText ? resumeText.split(/\s+/).filter(Boolean).length : 0;
  const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(resumeText);
  const hasPhone = /(\+?\d[\d\s().-]{8,}\d)/.test(resumeText);
  const hasExperience = /\b(experience|work history|employment)\b/i.test(resumeText);
  const hasEducation = /\beducation\b/i.test(resumeText);
  const hasSkills = /\bskills?\b/i.test(resumeText);
  const hasSummary = /\b(summary|profile|about)\b/i.test(resumeText);
  const signals = [hasEmail, hasPhone, hasSummary, hasExperience, hasEducation, hasSkills];
  const parseRate = Math.round((signals.filter(Boolean).length / signals.length) * 100);
  const longLines = resumeText
    .split(/\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 25 && !/^(summary|experience|education|skills|projects|profile|about)\b/i.test(line));
  const numbered = longLines.filter((line) => /\d/.test(line)).length;
  const impact = longLines.length ? Math.round((numbered / longLines.length) * 100) : 0;
  const repeats = repeatedOpeners(resumeText);
  const pronounHits = resumeText.match(/\b(I|me|my)\b/g)?.length ?? 0;

  const contentChecks: AtsCheck[] = [
    {
      label: "Parse rate",
      ok: parseRate >= 80,
      detail: `${parseRate}% of the usual sections are present as text: contact, summary, experience, education, and skills.`,
    },
    {
      label: "Quantifying impact",
      ok: impact >= 30,
      detail: longLines.length
        ? `${impact}% of the longer lines include a number. A year, a team size, or a result is enough.`
        : "Add bullets with a result and a number where you have one.",
    },
    {
      label: "Repetition",
      ok: repeats.length === 0,
      detail: repeats.length
        ? `“${repeats[0]?.[0]}” opens ${repeats[0]?.[1]} lines. Vary the first word when the work was different.`
        : "The lines do not all start with the same word.",
    },
  ];

  const sectionChecks: AtsCheck[] = [
    { label: "Summary", ok: hasSummary, detail: "A Summary, Profile, or About heading tells a parser where the introduction is." },
    { label: "Experience", ok: hasExperience, detail: "Use a heading that says Experience, Work history, or Employment." },
    { label: "Education", ok: hasEducation, detail: "A heading that says Education is easier to parse than a school name on its own." },
    { label: "Skills", ok: hasSkills, detail: "List skills as words under a Skills heading." },
  ];

  const essentialChecks: AtsCheck[] = [
    { label: "Email address", ok: hasEmail, detail: "Put a plain email near the top." },
    { label: "Phone number", ok: hasPhone, detail: "A phone number in the contact line is enough." },
    {
      label: "Length",
      ok: words >= 180 && words <= 900,
      detail:
        words < 180
          ? "Under about 180 words is thin for most roles. Add outcomes, not adjectives."
          : words > 900
            ? "Over about 900 words is a long first read. Cut older lines that do not match this role."
            : "Roughly 180 to 900 words is a useful range for one or two pages.",
    },
    {
      label: "Written without first person",
      ok: pronounHits < 6,
      detail: "Resumes usually drop I, me, and my. Save that voice for the cover letter.",
    },
  ];

  const weights = new Map<string, number>();
  const tokens = tokenize(jobText);
  for (const token of tokens) {
    weights.set(token, (weights.get(token) ?? 0) + 1);
  }
  for (let index = 0; index < tokens.length - 1; index += 1) {
    const phrase = `${tokens[index]} ${tokens[index + 1]}`;
    weights.set(phrase, (weights.get(phrase) ?? 0) + 2);
  }
  const jobLower = jobText.toLowerCase();
  for (const phrase of phrases) {
    if (jobLower.includes(phrase)) weights.set(phrase, (weights.get(phrase) ?? 0) + 3);
  }

  const important = [...weights.entries()]
    .filter(([term, weight]) => {
      if (term.includes(" ")) {
        if (phrases.includes(term)) return true;
        const parts = term.split(" ");
        if (parts.every((part) => lexicon.has(part))) return true;
        return weight >= 4;
      }
      if (lexicon.has(term)) return true;
      return weight >= 2 && term.length > 3;
    })
    .sort((a, b) => b[1] - a[1])
    .slice(0, 28);

  const resumeLower = resumeText.toLowerCase();
  const matched: AtsTerm[] = [];
  const missing: AtsTerm[] = [];
  let total = 0;
  let hit = 0;
  for (const [label, weight] of important) {
    total += weight;
    if (includesTerm(resumeLower, label)) {
      hit += weight;
      matched.push({ label, weight });
    } else {
      missing.push({ label, weight });
    }
  }

  const keywordScore = total === 0 ? 0 : Math.round((hit / total) * 100);
  const tailoringChecks: AtsCheck[] = jobText
    ? [
        {
          label: "Keyword overlap",
          ok: keywordScore >= 50,
          detail:
            total === 0
              ? "The description did not yield specific terms. Paste the responsibilities and requirements."
              : `${keywordScore}% of the specific terms in the job text also appear in the resume. Add a term only when you have done the work.`,
        },
      ]
    : [];

  const groups: AtsGroup[] = [
    {
      id: "content",
      label: "Content",
      score: groupScore(contentChecks),
      summary: "Sections a parser can find, numbers in the lines, and repeated openers.",
      checks: contentChecks,
    },
    {
      id: "sections",
      label: "Sections",
      score: groupScore(sectionChecks),
      summary: "Ordinary headings, in the text itself.",
      checks: sectionChecks,
    },
    {
      id: "essentials",
      label: "ATS essentials",
      score: groupScore(essentialChecks),
      summary: "Contact details, length, and a voice a resume usually uses.",
      checks: essentialChecks,
    },
    {
      id: "tailoring",
      label: "Tailoring",
      score: jobText ? keywordScore : null,
      summary: jobText ? "Overlap with the job text you pasted." : "Add a job description to compare wording.",
      checks: tailoringChecks,
    },
  ];

  const scored = groups.filter((group) => group.score !== null);
  const score = scored.length ? Math.round(scored.reduce((sum, group) => sum + (group.score ?? 0), 0) / scored.length) : 0;
  return {
    score,
    words,
    parseRate,
    matched: matched.slice(0, 14),
    missing: missing.slice(0, 14),
    groups,
    note: words < 40
      ? "Almost no text was found. A scanned image has no words to check."
      : "This score is from the text in the file. It is not the software a company runs, and it is not an interview prediction.",
  };
};

export const sampleResume = `Asha Menon
Frontend engineer
asha.menon@email.com · +91 98450 11220 · Bengaluru

Summary
Frontend engineer with six years building React and Next.js products.

Skills
TypeScript, React, Next.js, Tailwind CSS, Accessibility, Node.js

Experience
Frontend engineer, Northwind Labs, Bengaluru, 2023 to present
Led a design system used by 14 squads.
Rebuilt a billing dashboard that loads in under 2 seconds.

Education
B.Tech, Computer Science, PES University, 2020`;

export const sampleJob = `We are hiring a frontend engineer who has shipped production React and Next.js applications.
Requirements: TypeScript, accessibility, design systems, and experience working with designers.
You will own a customer dashboard, improve performance, and review pull requests.
Nice to have: Node.js, testing, and WCAG.`;
