import { createId } from "@/lib/utils";
import { emptyProfile, profileSchema, type Profile } from "@/lib/profile";

const DATE_TOKEN = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?\\s*\\d{4}|\\d{4}|present|current";
const DATE_RANGE = new RegExp(`(${DATE_TOKEN})\\s*(?:-|–|—|to)\\s*(${DATE_TOKEN})`, "i");

const ROLE = /\b(engineer|developer|designer|manager|intern|lead|consultant|analyst|founder|director|specialist|associate|officer|coordinator|executive|architect|scientist|recruiter|writer|accountant|head|principal|producer|editor|teacher|professor|researcher|consultant)\b/i;

const SECTIONS: Array<{ id: "summary" | "experience" | "education" | "skills" | "projects" | "ignore"; pattern: RegExp }> = [
  { id: "summary", pattern: /^(professional\s+)?(summary|profile|about(\s+me)?|objective)\b/i },
  { id: "experience", pattern: /^(work\s+)?(experience|employment|history|work\s+history|professional\s+experience)\b/i },
  { id: "education", pattern: /^(education|academics?)\b/i },
  { id: "skills", pattern: /^(technical\s+|core\s+|key\s+)?(skills|competenc(?:y|ies)|expertise)\b/i },
  { id: "projects", pattern: /^(personal\s+|selected\s+)?projects?\b/i },
  { id: "ignore", pattern: /^(certifications?|licenses?|awards?|languages?|references?|interests?|publications?|volunteer(?:ing)?)\b/i },
];

const NOISE = /^(contact info|message|follow|more|show all|see more|top skills|page \d+ of \d+|www\.linkedin\.com.*|linkedin)$/i;

const clip = (value: string, max: number) => value.trim().replace(/\s+/g, " ").slice(0, max);

const linesOf = (value: string) =>
  value
    .replace(/\u00a0/g, " ")
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter((line) => line && !NOISE.test(line) && line !== "·" && line !== "•");

const isBullet = (line: string) => /^(?:[-–—*•●▪]|\d+[.)])\s+/.test(line);

const bulletText = (line: string) => line.replace(/^(?:[-–—*•●▪]|\d+[.)])\s+/, "").trim();

const sectionId = (line: string) => {
  const bare = line.replace(/:$/, "").trim();
  if (bare.length > 40) return null;
  return SECTIONS.find((section) => section.pattern.test(bare))?.id ?? null;
};

const cleanDate = (value: string) => {
  const text = value.trim();
  if (!text || /present|current/i.test(text)) return "";
  return clip(text, 40);
};

const looksLikePlace = (line: string) => {
  if (!line || line.length > 60 || /[.!?]$/.test(line) || isBullet(line) || ROLE.test(line)) return false;
  if (/\b(university|college|institute|school|bachelor|master|b\.?\s?tech|m\.?\s?tech|phd|science|engineering|diploma)\b/i.test(line)) return false;
  if (/^(remote|hybrid|on-?site)$/i.test(line)) return true;
  if (!line.includes(",")) return false;
  const words = line.split(/[\s,]+/).filter(Boolean);
  return words.length <= 6 && words.every((word) => /^[A-Za-z.'’-]+$/.test(word));
};

const isPlaceTail = (value: string) => /^(remote|hybrid|on-?site)$/i.test(value) || /^[A-Z][A-Za-z.'’-]+$/.test(value) || looksLikePlace(value);

const detachLocation = (company: string, location: string) => {
  if (location || !company) return { company, location };
  const parts = company.split(/\s+[—–|]\s+|\s+-\s+/);
  if (parts.length < 2) return { company, location: "" };
  const tail = parts[parts.length - 1]?.trim() ?? "";
  const head = parts.slice(0, -1).join(" ").trim();
  if (!head || !tail || !isPlaceTail(tail)) return { company, location: "" };
  return { company: head, location: tail };
};

const splitHeader = (headerLines: string[]) => {
  const lines = headerLines.map((line) => line.trim()).filter(Boolean).slice(0, 3);
  const location = lines.find(looksLikePlace) ?? "";
  const identity = lines.filter((line) => line !== location);
  if (!identity.length) return { role: "", company: "", location };
  const first = identity[0] ?? "";
  const second = identity[1] ?? "";
  const commaAt = first.indexOf(",");
  if (commaAt > 0) {
    const left = first.slice(0, commaAt).trim();
    const right = first.slice(commaAt + 1).trim();
    if (left && right) {
      const placed = detachLocation(right, location);
      if (ROLE.test(right) && !ROLE.test(left) && !placed.location) return { role: right, company: left, location };
      return { role: left, company: placed.company, location: placed.location };
    }
  }
  const pieces = first.split(/\s+(?:at|@)\s+|\s+[—–|]\s+|\s+-\s+/);
  if (pieces.length >= 2 && pieces[0] && pieces[1]) {
    const left = pieces[0].trim();
    const right = pieces.slice(1).join(" ").trim();
    const placed = detachLocation(right, location);
    if (placed.location) return { role: left, company: placed.company, location: placed.location };
    if (/^(remote|hybrid|on-?site)$/i.test(right)) return { role: left, company: "", location: location || right };
    if (ROLE.test(right) && !ROLE.test(left)) return { role: right, company: left, location };
    return { role: left, company: right, location };
  }
  if (second) {
    if (ROLE.test(second) && !ROLE.test(first)) return { role: second, company: first, location };
    if (ROLE.test(first) && !ROLE.test(second)) return { role: first, company: second, location };
    return { role: second, company: first, location };
  }
  return { role: first, company: "", location };
};

const headerStart = (lines: string[], dateIndex: number, bound: number) => {
  let start = dateIndex;
  let count = 0;
  for (let cursor = dateIndex - 1; cursor >= bound && count < 3; cursor -= 1) {
    const line = lines[cursor]?.trim() ?? "";
    if (!line || isBullet(line) || /^[a-z]/.test(line)) break;
    if (count >= 1 && (line.length > 90 || /[.!?]$/.test(line))) break;
    start = cursor;
    count += 1;
  }
  return start;
};

const toBullets = (body: string[]) => {
  const merged: string[] = [];
  for (const line of body) {
    const text = line.trim();
    if (!text || looksLikePlace(text)) continue;
    if (isBullet(text) || !merged.length) {
      merged.push(isBullet(text) ? bulletText(text) : text);
      continue;
    }
    const previous = merged[merged.length - 1] ?? "";
    const continuation = /^[a-z(“"'(]/.test(text) || (!/[.!?]$/.test(previous) && !DATE_RANGE.test(text) && !ROLE.test(text));
    if (continuation) merged[merged.length - 1] = `${previous} ${text}`;
    else merged.push(text);
  }
  const bullets = merged.map((line) => clip(line, 400)).filter((line) => line.length > 1);
  if (bullets.length <= 1 && (bullets[0]?.length ?? 0) > 220) {
    return bullets[0]
      .split(/(?<=[.])\s+/)
      .map((line) => clip(line, 400))
      .filter(Boolean)
      .slice(0, 6);
  }
  return bullets.slice(0, 8);
};

const dateOnLine = (line: string) => {
  const match = line.match(DATE_RANGE);
  if (!match || match.index === undefined) return null;
  const before = line.slice(0, match.index).replace(/[\s|•·,–—-]+$/g, "").trim();
  const after = line.slice(match.index + match[0].length).replace(/^[\s|•·,–—-]+/g, "").trim();
  return { before, after, start: match[1] ?? "", end: match[2] ?? "" };
};

type DatedEntry = { headers: string[]; start: string; end: string; body: string[] };

const datedEntries = (lines: string[]): DatedEntry[] => {
  const dates = lines.map(dateOnLine);
  const dateIndexes = dates.flatMap((date, index) => (date ? [index] : []));
  return dateIndexes.map((dateIndex, position) => {
    const bound = position === 0 ? 0 : (dateIndexes[position - 1] ?? -1) + 1;
    const start = headerStart(lines, dateIndex, bound);
    const nextIndex = dateIndexes[position + 1];
    const nextStart = nextIndex === undefined ? lines.length : headerStart(lines, nextIndex, dateIndex + 1);
    const date = dates[dateIndex];
    const inline = [date?.before, date?.after].filter((part): part is string => Boolean(part));
    let headers = [...lines.slice(start, dateIndex), ...inline].filter(Boolean);
    let body = lines.slice(dateIndex + 1, nextStart).filter((line) => line.trim());
    if (!headers.length) {
      const titleAt = body.findIndex((line) => !isBullet(line) && line.length <= 120);
      if (titleAt >= 0) {
        headers = [body[titleAt] ?? ""].filter(Boolean);
        body = body.filter((_, index) => index !== titleAt);
      }
    }
    return { headers, start: date?.start ?? "", end: date?.end ?? "", body };
  });
};

const parseExperience = (lines: string[]) => {
  const entries = datedEntries(lines);
  if (!entries.length) return experienceFromBlock(lines);
  return entries.flatMap((entry) => {
    const place = entry.body.find(looksLikePlace) ?? "";
    const body = entry.body.filter((line) => line !== place);
    const header = splitHeader(entry.headers);
    if (!header.role && !header.company) return [];
    return [
      {
        role: clip(header.role, 120),
        company: clip(header.company, 120),
        location: clip(header.location || place, 120),
        start: cleanDate(entry.start),
        end: /present|current/i.test(entry.end) ? "" : cleanDate(entry.end),
        current: /present|current/i.test(entry.end),
        bullets: toBullets(body),
      },
    ];
  });
};

const DEGREE = /\b(b\.?\s?tech|m\.?\s?tech|b\.?\s?sc|m\.?\s?sc|bachelor|masters?|ph\.?\s?d|mba|diploma)\b/i;
const SCHOOL = /\b(university|college|institute|school|academy)\b/i;

const parseEducation = (lines: string[]) => {
  const entries = datedEntries(lines);
  if (!entries.length) return educationFromBlock(lines);
  return entries.flatMap((entry) => {
    const place = entry.body.find(looksLikePlace) ?? "";
    let body = entry.body.filter((line) => line !== place);
    const header = splitHeader(entry.headers);
    let school = header.company || header.role;
    let degree = header.company ? header.role : "";
    const schoolLine = body.find((line) => SCHOOL.test(bulletText(line)));
    if (schoolLine && DEGREE.test(school) && !SCHOOL.test(school)) {
      degree = school;
      school = bulletText(schoolLine);
      body = body.filter((line) => line !== schoolLine);
    }
    if (!school && !degree) return [];
    return [
      {
        school: clip(school, 160),
        degree: clip(degree, 160),
        start: cleanDate(entry.start),
        end: /present|current/i.test(entry.end) ? "" : cleanDate(entry.end),
        details: clip([place, ...body.map(bulletText)].filter(Boolean).join(" "), 400),
      },
    ];
  });
};

const experienceFromBlock = (lines: string[]) => {
  if (!lines.length) return [];
  const header = splitHeader(lines.slice(0, 2));
  return header.role || header.company
    ? [{ ...header, location: clip(header.location, 120), start: "", end: "", current: false, bullets: toBullets(lines.slice(header.location ? 3 : 2)) }]
    : [];
};

const educationFromBlock = (lines: string[]) => {
  if (!lines.length) return [];
  return [{ school: clip(lines[0] ?? "", 160), degree: clip(lines[1] ?? "", 160), start: "", end: "", details: clip(lines.slice(2).join(" "), 400) }];
};

const parseSkills = (lines: string[]) => {
  const chunks: string[] = [];
  for (const line of lines) {
    if (/^\([^)]+\)$/.test(line) && chunks.length) chunks[chunks.length - 1] += ` ${line}`;
    else chunks.push(line);
  }
  const skills = chunks
    .flatMap((line) => line.split(/[,|•·]/))
    .map((skill) => clip(bulletText(skill), 60))
    .filter((skill) => skill.length > 1 && skill.length <= 60 && !sectionId(skill));
  return [...new Map(skills.map((skill) => [skill.toLowerCase(), skill])).values()].slice(0, 40);
};

const parseProjects = (lines: string[]) => {
  const blocks: string[][] = [];
  let current: string[] = [];
  for (const line of lines) {
    if (!line.trim()) {
      if (current.length) blocks.push(current);
      current = [];
      continue;
    }
    current.push(line);
  }
  if (current.length) blocks.push(current);
  const groups = blocks.length ? blocks : [lines];
  return groups
    .map((group) => {
      const [first, ...rest] = group;
      if (!first) return null;
      const named = first.split(/\s+[—–:|]\s+/);
      const name = named[0] ?? first;
      const description = [named.slice(1).join(" "), ...rest].filter(Boolean).join(" ");
      return { name: clip(name, 120), url: "", description: clip(description, 500) };
    })
    .filter((item): item is { name: string; url: string; description: string } => Boolean(item?.name))
    .slice(0, 8);
};

const firstEmail = (text: string) => text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] ?? "";

const firstPhone = (text: string) => {
  const spaced = text.match(/(?:\+\d{1,3}[\s.-]?)?(?:\(?\d{2,5}\)?[\s.-]?)?\d{3,5}[\s.-]\d{3,5}(?:[\s.-]\d{2,5})?/g) ?? [];
  const spacedHit = spaced.find((match) => {
    const digits = match.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  });
  if (spacedHit) return spacedHit.trim();
  return text.match(/(?:\+\d{1,3}[\s.-]*)?\d{10,12}/)?.[0]?.trim() ?? "";
};

const firstLinkedIn = (text: string) =>
  text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?/i)?.[0]?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "") ?? "";

const HOST_SKIP = /linkedin\.com|github\.com|gitlab\.com|twitter\.com|x\.com|facebook\.com|instagram\.com/i;

const firstWebsite = (text: string) => {
  const withoutEmails = text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, " ");
  const matches = withoutEmails.match(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s|]*)?/gi) ?? [];
  const site = matches.find((match) => !HOST_SKIP.test(match)) ?? matches.find((match) => !/linkedin\.com/i.test(match));
  return site?.replace(/^https?:\/\//, "").replace(/\/+$/, "").replace(/[.,]$/, "") ?? "";
};

const NOT_A_NAME = /^(senior|junior|staff|principal|lead|frontend|backend|fullstack|full-stack|software|web|summary|skills|experience|education|profile|objective|resume)$/i;

const looksLikeName = (line: string) => {
  if (sectionId(line) || /[@|]/.test(line) || DATE_RANGE.test(line) || ROLE.test(line)) return false;
  const words = line.split(/\s+/);
  if (words.length < 2 || words.length > 5 || line.length > 60) return false;
  return words.every((word) => /^[A-Za-z][A-Za-z.'’-]*$/.test(word));
};

const looksLikeSingleName = (line: string) => {
  if (sectionId(line) || ROLE.test(line) || NOT_A_NAME.test(line) || /[@|]/.test(line)) return false;
  return /^[A-Z][A-Za-z.'’-]{1,39}$/.test(line);
};

const isRoleLine = (line: string) => ROLE.test(line) && line.length <= 80 && !line.includes("@") && !/[.!?]/.test(line) && !DATE_RANGE.test(line) && !isBullet(line);

const isContactLine = (line: string) => /@|linkedin\.com|github\.com|gitlab\.com/i.test(line) || Boolean(firstPhone(line)) || (line.match(/\|/g)?.length ?? 0) >= 2;

const chooseIdentity = (preamble: string[]) => {
  const roleLine = preamble.find(isRoleLine) ?? "";
  const single = preamble.find((line) => looksLikeSingleName(line)) ?? "";
  const multi = preamble.find(looksLikeName) ?? "";
  const singleComesFirst = Boolean(single) && (!roleLine || preamble.indexOf(single) < preamble.indexOf(roleLine)) && (!multi || preamble.indexOf(single) <= preamble.indexOf(multi));
  if (singleComesFirst) return { fullName: single, headlineHint: roleLine };
  if (multi) return { fullName: multi, headlineHint: roleLine && roleLine !== multi ? roleLine : "" };
  if (single) return { fullName: single, headlineHint: roleLine };
  return { fullName: "", headlineHint: roleLine };
};

const repairSpacing = (value: string) =>
  value
    .replace(/\b[A-Za-z]*[a-z]{2,}[A-Z][A-Za-z]*[a-z]{2,}[A-Z][A-Za-z]*\b/g, (word) => word.replace(/([a-z]{2,})([A-Z])/g, "$1 $2"))
    .replace(/([A-Za-z]{3,})(\d{4})\b/g, "$1 $2");

const isLooseContact = (line: string) =>
  /@|linkedin\.com|github\.com/i.test(line) || /^(?:https?:\/\/)?(?:www\.)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/\S*)?$/i.test(line.trim());

const joinContinuations = (lines: string[]) => {
  const merged: string[] = [];
  for (const line of lines) {
    const previous = merged[merged.length - 1] ?? "";
    const continuation = Boolean(previous) && /^[a-z]/.test(line) && !/[.!?]$/.test(previous) && !isLooseContact(line) && !isLooseContact(previous);
    if (continuation) merged[merged.length - 1] += ` ${line}`;
    else merged.push(line);
  }
  return merged;
};

export const parseResumeText = (raw: string): Profile => {
  const lines = joinContinuations(linesOf(repairSpacing(raw)));
  const sections = new Map<string, string[]>();
  let current = "preamble";
  for (const line of lines) {
    const next = sectionId(line);
    if (next) {
      current = next;
      sections.set(current, sections.get(current) ?? []);
      continue;
    }
    const bucket = sections.get(current) ?? [];
    bucket.push(line);
    sections.set(current, bucket);
  }

  const preamble = sections.get("preamble") ?? [];
  const fullText = lines.join("\n");
  const profile = emptyProfile();
  const identity = chooseIdentity(preamble);
  profile.fullName = clip(identity.fullName, 120);
  const used = new Set([profile.fullName, identity.headlineHint]);
  profile.email = clip(firstEmail(fullText), 160);
  profile.phone = clip(firstPhone(fullText), 40);
  profile.linkedin = clip(firstLinkedIn(fullText), 200);
  profile.website = clip(firstWebsite(preamble.join(" ") || fullText), 200);
  const headline =
    identity.headlineHint ||
    preamble.find((line) => !used.has(line) && !isContactLine(line) && !looksLikePlace(line) && !isBullet(line) && line.length <= 80) ||
    "";
  profile.headline = clip(headline, 160);
  if (headline) used.add(headline);
  profile.location = clip(preamble.find((line) => !used.has(line) && looksLikePlace(line)) ?? "", 120);
  profile.summary = clip((sections.get("summary") ?? []).join(" "), 1200);
  profile.skills = parseSkills(sections.get("skills") ?? []);
  profile.experience = parseExperience(sections.get("experience") ?? []).map((item) => ({ id: createId(), ...item }));
  profile.education = parseEducation(sections.get("education") ?? []).map((item) => ({ id: createId(), ...item }));
  profile.projects = parseProjects(sections.get("projects") ?? []).map((item) => ({ id: createId(), ...item }));

  const parsed = profileSchema.safeParse(profile);
  if (!parsed.success) return emptyProfile();
  return parsed.data;
};

export const importIsUseful = (profile: Profile) =>
  Boolean(profile.fullName.trim() || profile.summary.trim() || profile.experience.length || profile.skills.length || profile.education.length);

const sameText = (left: string, right: string) => left.trim().toLowerCase() === right.trim().toLowerCase();

export const mergeProfiles = (current: Profile, incoming: Profile, mode: "replace" | "fill" | "combine"): Profile => {
  if (mode === "replace") return incoming;
  const skills = [...current.skills];
  for (const skill of incoming.skills) {
    if (!skills.some((item) => sameText(item, skill))) skills.push(skill);
  }
  const experience =
    mode === "combine"
      ? [...current.experience, ...incoming.experience.filter((item) => !current.experience.some((existing) => sameText(existing.role, item.role) && sameText(existing.company, item.company)))].slice(0, 12)
      : current.experience.length
        ? current.experience
        : incoming.experience;
  const education =
    mode === "combine"
      ? [...current.education, ...incoming.education.filter((item) => !current.education.some((existing) => sameText(existing.school, item.school) && sameText(existing.degree, item.degree)))].slice(0, 8)
      : current.education.length
        ? current.education
        : incoming.education;
  const projects =
    mode === "combine"
      ? [...current.projects, ...incoming.projects.filter((item) => !current.projects.some((existing) => sameText(existing.name, item.name)))].slice(0, 8)
      : current.projects.length
        ? current.projects
        : incoming.projects;
  const next = {
    ...current,
    fullName: current.fullName.trim() || incoming.fullName,
    headline: current.headline.trim() || incoming.headline,
    email: current.email.trim() || incoming.email,
    phone: current.phone.trim() || incoming.phone,
    location: current.location.trim() || incoming.location,
    website: current.website.trim() || incoming.website,
    linkedin: current.linkedin.trim() || incoming.linkedin,
    summary: current.summary.trim() || incoming.summary,
    skills: skills.slice(0, 40),
    experience,
    education,
    projects,
  };
  const parsed = profileSchema.safeParse(next);
  return parsed.success ? parsed.data : current;
};
