import type { Profile } from "@/lib/profile";
import { contactParts, dateRange } from "@/lib/profile";

export const coverTones = [
  { id: "direct", label: "Direct", detail: "Short sentences and one proof point." },
  { id: "warm", label: "Warm", detail: "Same facts, with a little more courtesy." },
  { id: "brief", label: "Brief", detail: "A note that fits on half a page." },
] as const;

export type CoverTone = (typeof coverTones)[number]["id"];

export type CoverInput = {
  role: string;
  company: string;
  manager: string;
  jobText: string;
  tone: CoverTone;
};

const firstSentence = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const end = trimmed.search(/[.!?](\s|$)/);
  return end === -1 ? trimmed : trimmed.slice(0, end + 1);
};

const matchedSkills = (profile: Profile, jobText: string) => {
  const haystack = jobText.toLowerCase();
  if (!haystack.trim()) return profile.skills.slice(0, 3);
  const found = profile.skills.filter((skill) => haystack.includes(skill.toLowerCase()));
  return (found.length ? found : profile.skills).slice(0, 3);
};

export const buildCoverLetter = (profile: Profile, input: CoverInput) => {
  const name = profile.fullName.trim() || "Your name";
  const role = input.role.trim() || "the open role";
  const company = input.company.trim();
  const greeting = input.manager.trim() ? `Dear ${input.manager.trim()},` : "Dear hiring manager,";
  const latest = profile.experience[0];
  const skills = matchedSkills(profile, input.jobText);
  const proof = latest ? firstSentence(latest.bullets.find(Boolean) ?? "") : "";
  const where = company ? ` at ${company}` : "";
  const skillLine = skills.length ? skills.join(", ") : profile.headline || "the work described";
  const recent = latest
    ? `I currently work as ${latest.role || "an individual contributor"}${latest.company ? ` at ${latest.company}` : ""}.`
    : profile.summary.trim();

  const opening =
    input.tone === "warm"
      ? `I am writing to apply for the ${role} role${where}. ${recent}`
      : `I am applying for the ${role} role${where}. ${recent}`;

  const middle = proof
    ? `${proof} The overlap I can see with this role is ${skillLine}.`
    : `The overlap I can see with this role is ${skillLine}.`;

  const close =
    input.tone === "warm"
      ? `I would be glad to talk about how this maps onto the work your team is doing. Thank you for considering the application.`
      : input.tone === "brief"
        ? `I can share a resume and a short example of recent work. Thank you for your time.`
        : `I would like to talk about how this maps onto the work. Thank you for reading.`;

  const paragraphs = input.tone === "brief" ? [greeting, `${opening} ${middle}`, close] : [greeting, opening, middle, close];
  const signoff = ["Sincerely,", name, contactParts(profile).slice(0, 3).join(" · ")].filter(Boolean);
  return [...paragraphs, signoff.join("\n")].join("\n\n");
};

export const coldKinds = [
  { id: "recruiter", label: "Recruiter", detail: "Someone who hires for a role you want." },
  { id: "hiring-manager", label: "Hiring manager", detail: "The person who would manage you." },
  { id: "follow-up", label: "Follow-up", detail: "One bump after you have already applied." },
  { id: "freelance", label: "Client pitch", detail: "A small offer of freelance work." },
  { id: "referral", label: "Referral", detail: "Ask someone you know for an introduction." },
] as const;

export type ColdKind = (typeof coldKinds)[number]["id"];

export type ColdInput = {
  kind: ColdKind;
  recipient: string;
  company: string;
  role: string;
  detail: string;
};

export const isColdKind = (value: string | null): value is ColdKind =>
  coldKinds.some((kind) => kind.id === value);

export const buildColdEmail = (profile: Profile, input: ColdInput) => {
  const name = profile.fullName.trim() || "Your name";
  const hello = input.recipient.trim() ? `Hello ${input.recipient.trim()},` : "Hello,";
  const role = input.role.trim() || profile.headline.trim() || "a role that matches my work";
  const company = input.company.trim() || "your team";
  const latest = profile.experience[0];
  const proof = latest ? firstSentence(latest.bullets.find(Boolean) ?? "") : firstSentence(profile.summary);
  const skills = profile.skills.slice(0, 3).join(", ");
  const detail = input.detail.trim();
  const contact = contactParts(profile).slice(0, 2).join(" · ");
  const sign = [name, contact].filter(Boolean).join("\n");

  if (input.kind === "follow-up") {
    return {
      subject: `Following up on ${role}${input.company.trim() ? ` at ${input.company.trim()}` : ""}`,
      body: [
        hello,
        `I applied for the ${role} role at ${company} and wanted to send one short follow-up.`,
        proof ? `A recent piece of the work: ${proof}` : `I work with ${skills || "the skills listed on my resume"}.`,
        detail ? detail : "If the role is still open I would be glad to share a resume. If it is closed, no need to reply.",
        "Thank you,",
        sign,
      ].join("\n\n"),
    };
  }

  if (input.kind === "freelance") {
    return {
      subject: `${profile.headline.trim() || "Freelance help"} for ${company}`,
      body: [
        hello,
        `I am ${name}, a ${profile.headline.trim() || "freelancer"} based in ${profile.location.trim() || "my home city"}. I am writing because I can help ${company} with ${role}.`,
        proof ? `Relevant work: ${proof}` : `I typically help with ${skills || "the kind of work you described"}.`,
        detail ? detail : "If useful, I can send a one-page outline and a fixed price for a first piece of work.",
        "Thank you,",
        sign,
      ].join("\n\n"),
    };
  }

  if (input.kind === "referral") {
    return {
      subject: `Introduction for ${role} at ${company}`,
      body: [
        hello,
        `I hope you are well. I am looking at the ${role} role at ${company} and I thought of you.`,
        proof ? `A little context on my recent work: ${proof}` : `My background is ${profile.headline.trim() || skills || "in this field"}.`,
        detail
          ? detail
          : "If you know the hiring manager and are comfortable making an introduction, I would be grateful. If not, I completely understand.",
        "Thank you,",
        sign,
      ].join("\n\n"),
    };
  }

  if (input.kind === "hiring-manager") {
    return {
      subject: `${role} — ${name}`,
      body: [
        hello,
        `I am writing to you directly about the ${role} role at ${company}. ${latest ? `I am a ${latest.role} at ${latest.company}.` : profile.summary}`,
        proof ? proof : `Day to day I use ${skills || "the tools this role asks for"}.`,
        detail ? detail : "I would value 20 minutes to hear what the team is actually trying to ship this quarter.",
        "Thank you for your time,",
        sign,
      ].join("\n\n"),
    };
  }

  return {
    subject: `${role} — ${name}`,
    body: [
      hello,
      `I am ${name}${profile.location.trim() ? `, based in ${profile.location.trim()}` : ""}. I am exploring ${role} roles and ${company} is one of the teams I would like to work with.`,
      skills ? `I work with ${skills}.` : "",
      proof ? `A recent outcome: ${proof}` : "",
      detail ? detail : "If you are hiring for this, I would be glad to send a resume. Either way, thank you for your time.",
      sign,
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
};

export type ResignInput = {
  manager: string;
  company: string;
  lastDay: string;
  note: string;
};

export const buildResignation = (profile: Profile, input: ResignInput) => {
  const name = profile.fullName.trim() || "Your name";
  const role = profile.experience[0]?.role || profile.headline.trim() || "my role";
  const company = input.company.trim() || profile.experience[0]?.company || "the company";
  const greeting = input.manager.trim() ? `Dear ${input.manager.trim()},` : "Dear manager,";
  const lastDay = input.lastDay.trim() || "the date we agree";
  const extra = input.note.trim();
  return [
    greeting,
    `I am writing to resign from my role as ${role} at ${company}. My last working day will be ${lastDay}.`,
    extra
      ? extra
      : "I am grateful for the time I have spent with the team. I will use the notice period to hand over my current work cleanly.",
    "Thank you,",
    name,
  ].join("\n\n");
};

export const bioLengths = [
  { id: "line", label: "One line", detail: "A headline for a resume, signature, or speaker intro." },
  { id: "linkedin", label: "LinkedIn About", detail: "A short About section, under about 120 words." },
  { id: "site", label: "Website intro", detail: "The first paragraph of a portfolio." },
] as const;

export type BioLength = (typeof bioLengths)[number]["id"];

export const buildBio = (profile: Profile, length: BioLength) => {
  const name = profile.fullName.trim() || "This person";
  const headline = profile.headline.trim() || "a working professional";
  const place = profile.location.trim();
  const latest = profile.experience[0];
  const skills = profile.skills.slice(0, 4);
  const proof = latest?.bullets.find(Boolean)?.trim();
  const line = [headline, place].filter(Boolean).join(" in ");

  if (length === "line") {
    return `${name} is ${line || headline}${latest?.company ? `, currently at ${latest.company}` : ""}.`;
  }

  if (length === "site") {
    return [
      `${name} is ${line || headline}.`,
      profile.summary.trim() ||
        `${latest ? `Recent work includes ${latest.role} at ${latest.company}.` : ""} ${skills.length ? `The toolkit is ${skills.join(", ")}.` : ""}`.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  const about = [
    `${name} — ${line || headline}.`,
    profile.summary.trim(),
    latest
      ? `Currently ${latest.role}${latest.company ? ` at ${latest.company}` : ""}${latest.start ? ` (${dateRange(latest.start, latest.end, latest.current)})` : ""}.`
      : "",
    proof ? proof : "",
    skills.length ? `Tools and skills: ${skills.join(", ")}.` : "",
  ].filter(Boolean);
  return about.join("\n\n");
};
