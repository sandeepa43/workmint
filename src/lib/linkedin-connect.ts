import { parseLinkedInFiles } from "@/lib/parse-linkedin";
import { emptyProfile, profileSchema, type Profile } from "@/lib/profile";

type SnapshotRow = Record<string, string>;

const fileForDomain: Record<string, string> = {
  PROFILE: "Profile.csv",
  POSITIONS: "Positions.csv",
  EDUCATION: "Education.csv",
  SKILLS: "Skills.csv",
  PROJECTS: "Projects.csv",
  EMAIL_ADDRESSES: "Email Addresses.csv",
  PHONE_NUMBERS: "PhoneNumbers.csv",
};

const csvEscape = (value: string) => `"${value.replace(/"/g, '""')}"`;

const toCsv = (rows: SnapshotRow[]) => {
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  if (!headers.length) return "";
  const lines = rows.map((row) => headers.map((header) => csvEscape(String(row[header] ?? ""))).join(","));
  return [headers.join(","), ...lines].join("\n");
};

const rowsFrom = (payload: unknown) => {
  if (!payload || typeof payload !== "object") return [];
  const elements = (payload as { elements?: unknown }).elements;
  if (!Array.isArray(elements)) return [];
  const rows: SnapshotRow[] = [];
  for (const element of elements) {
    if (!element || typeof element !== "object") continue;
    const snapshot = (element as { snapshotData?: unknown }).snapshotData;
    const list = Array.isArray(snapshot) ? snapshot : snapshot && typeof snapshot === "object" ? [snapshot] : [];
    for (const row of list) {
      if (!row || typeof row !== "object") continue;
      const record: SnapshotRow = {};
      for (const [key, value] of Object.entries(row)) record[key] = value == null ? "" : String(value);
      rows.push(record);
    }
  }
  return rows;
};

const snapshotDomain = async (token: string, domain: string) => {
  const rows: SnapshotRow[] = [];
  for (let start = 0; start < 4; start += 1) {
    const url = `https://api.linkedin.com/rest/memberSnapshotData?q=criteria&domain=${domain}&start=${start}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, "Linkedin-Version": "202312" },
      cache: "no-store",
    });
    if (response.status === 401 || response.status === 403) return { allowed: false, rows };
    if (!response.ok) break;
    const page = rowsFrom(await response.json());
    if (!page.length) break;
    rows.push(...page);
  }
  return { allowed: true, rows };
};

const profileFromUser = (user: Record<string, unknown>) => {
  const profile = emptyProfile();
  const name = typeof user.name === "string" ? user.name : [user.given_name, user.family_name].filter((part) => typeof part === "string").join(" ");
  profile.fullName = name.slice(0, 120);
  profile.email = typeof user.email === "string" ? user.email.slice(0, 160) : "";
  if (typeof user.headline === "string") profile.headline = user.headline.slice(0, 160);
  return profile;
};

export const profileFromLinkedInToken = async (token: string) => {
  const userResponse = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!userResponse.ok) throw new Error("LinkedIn did not return the signed-in profile.");
  const user = (await userResponse.json()) as Record<string, unknown>;
  const base = profileFromUser(user);
  const files: Record<string, string> = {};
  for (const domain of Object.keys(fileForDomain)) {
    const result = await snapshotDomain(token, domain);
    if (!result.allowed) break;
    const csv = toCsv(result.rows);
    const name = fileForDomain[domain];
    if (csv && name) files[name] = csv;
  }
  const imported = Object.keys(files).length ? parseLinkedInFiles(files) : emptyProfile();
  const merged: Profile = {
    ...imported,
    fullName: imported.fullName || base.fullName,
    email: imported.email || base.email,
    headline: imported.headline || base.headline,
  };
  const parsed = profileSchema.safeParse(merged);
  const profile = parsed.success ? parsed.data : base;
  const note = profile.experience.length
    ? `Signed in with LinkedIn. Added ${profile.fullName || "your profile"}${profile.experience.length ? `, ${profile.experience.length} roles` : ""}.`
    : `Signed in as ${profile.fullName || "your LinkedIn account"}. LinkedIn shared your name and email. Jobs and schools come back on this connection only for members in the EU, EEA, or Switzerland.`;
  return { profile, note };
};
