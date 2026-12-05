import { createId } from "@/lib/utils";
import { emptyProfile, profileSchema, type Profile } from "@/lib/profile";

const parseCsv = (input: string) => {
  const text = input.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else quoted = false;
      } else cell += char;
      continue;
    }
    if (char === '"') {
      quoted = true;
      continue;
    }
    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += char;
  }
  row.push(cell);
  if (row.some((value) => value.trim())) rows.push(row);
  return rows;
};

const recordsOf = (csv: string) => {
  const [header, ...rows] = parseCsv(csv);
  if (!header) return [];
  const keys = header.map((key) => key.trim().toLowerCase());
  return rows.map((row) => Object.fromEntries(keys.map((key, index) => [key, row[index]?.trim() ?? ""])));
};

const field = (record: Record<string, string>, names: string[]) => {
  for (const name of names) {
    const value = record[name];
    if (value) return value;
  }
  return "";
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const yearish = (value: string) => {
  const iso = value.match(/\b(\d{4})[-/.](\d{1,2})\b/);
  if (iso) {
    const month = MONTHS[Number(iso[2]) - 1];
    return (month ? `${month} ${iso[1]}` : iso[1]).slice(0, 40);
  }
  const match = value.match(/((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}|\d{4})/i);
  return (match?.[1] ?? "").slice(0, 40);
};

const csvNamed = (files: Record<string, string>, base: string) => {
  const entries = Object.entries(files);
  const exact = entries.find(([path]) => path.split("/").pop()?.toLowerCase() === `${base}.csv`);
  if (exact) return exact[1];
  const partial = entries.find(([path]) => {
    const name = path.split("/").pop()?.toLowerCase() ?? "";
    return name.endsWith(".csv") && name.includes(base);
  });
  return partial?.[1] ?? "";
};

const bulletsFrom = (value: string) =>
  value
    .split(/\r?\n|•|●/)
    .map((line) => line.replace(/^[-–—*]\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 8)
    .map((line) => line.slice(0, 400));

export const parseLinkedInFiles = (files: Record<string, string>): Profile => {
  const profile = emptyProfile();
  const person = recordsOf(csvNamed(files, "profile"))[0];
  if (person) {
    profile.fullName = [field(person, ["first name"]), field(person, ["last name"])].filter(Boolean).join(" ").slice(0, 120);
    profile.headline = field(person, ["headline"]).slice(0, 160);
    profile.summary = field(person, ["summary", "about"]).slice(0, 1200);
    profile.location = field(person, ["geo location", "location", "address"]).slice(0, 120);
    const websites = field(person, ["websites", "website"]);
    profile.website = websites.split("::")[0]?.replace(/^https?:\/\//, "").slice(0, 200) ?? "";
  }
  const email = recordsOf(csvNamed(files, "email")).find((record) => field(record, ["email address", "email"]));
  profile.email = field(email ?? {}, ["email address", "email"]).slice(0, 160);
  const phone = recordsOf(csvNamed(files, "phone"))[0];
  profile.phone = field(phone ?? {}, ["number", "phone number", "phone"]).slice(0, 40);

  profile.experience = recordsOf(csvNamed(files, "positions")).slice(0, 12).map((record) => {
    const end = field(record, ["finished on", "end date", "finished"]);
    const ongoing = !end.trim() || /present/i.test(end);
    return {
      id: createId(),
      role: field(record, ["title", "position"]).slice(0, 120),
      company: field(record, ["company name", "company", "organization"]).slice(0, 120),
      location: field(record, ["location"]).slice(0, 120),
      start: yearish(field(record, ["started on", "start date", "started"])),
      end: ongoing ? "" : yearish(end),
      current: ongoing,
      bullets: bulletsFrom(field(record, ["description"])),
    };
  }).filter((item) => item.role || item.company);

  profile.education = recordsOf(csvNamed(files, "education")).slice(0, 8).map((record) => ({
    id: createId(),
    school: field(record, ["school name", "school", "institution"]).slice(0, 160),
    degree: field(record, ["degree name", "degree"]).slice(0, 160),
    start: yearish(field(record, ["start date", "started on"])),
    end: yearish(field(record, ["end date", "finished on"])),
    details: field(record, ["notes", "activities"]).slice(0, 400),
  })).filter((item) => item.school || item.degree);

  profile.skills = recordsOf(csvNamed(files, "skills"))
    .map((record) => field(record, ["name", "skill"]))
    .filter(Boolean)
    .slice(0, 40)
    .map((skill) => skill.slice(0, 60));

  profile.projects = recordsOf(csvNamed(files, "projects")).slice(0, 8).map((record) => ({
    id: createId(),
    name: field(record, ["title", "name"]).slice(0, 120),
    url: field(record, ["url"]).slice(0, 200),
    description: field(record, ["description"]).slice(0, 500),
  })).filter((item) => item.name);

  const parsed = profileSchema.safeParse(profile);
  return parsed.success ? parsed.data : emptyProfile();
};
