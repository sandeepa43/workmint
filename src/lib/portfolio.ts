import type { Profile } from "@/lib/profile";
import { contactParts, dateRange } from "@/lib/profile";
import { escapeHtml } from "@/lib/utils";

export const portfolioThemes = [
  { id: "paper", label: "Paper", detail: "Warm page, ink text, mint links." },
  { id: "ink", label: "Ink", detail: "A dark page for a quieter portfolio." },
  { id: "mint", label: "Mint", detail: "A pale green field with a strong name." },
] as const;

export type PortfolioTheme = (typeof portfolioThemes)[number]["id"];

const themeVars: Record<PortfolioTheme, string> = {
  paper: "--bg:#f3efe4;--card:#fffdf8;--ink:#14241e;--muted:#3e5349;--line:#ddd3c2;--accent:#0e7a60;",
  ink: "--bg:#12211c;--card:#1b3129;--ink:#f3efe4;--muted:#c9ddd4;--line:#2c463c;--accent:#8fd9c4;",
  mint: "--bg:#e5f6ef;--card:#f7fffb;--ink:#10241c;--muted:#34584b;--line:#b7ddd0;--accent:#0b6b54;",
};

const list = (items: string[]) =>
  items.filter(Boolean).map((item) => `<li>${escapeHtml(item)}</li>`).join("");

export const buildPortfolioHtml = (profile: Profile, theme: PortfolioTheme) => {
  const name = escapeHtml(profile.fullName.trim() || "Your name");
  const headline = escapeHtml(profile.headline.trim());
  const contacts = contactParts(profile)
    .map((part) => `<span>${escapeHtml(part)}</span>`)
    .join("");
  const experience = profile.experience
    .map((item) => {
      const title = escapeHtml([item.role, item.company].filter(Boolean).join(", "));
      const meta = escapeHtml(
        [item.location, dateRange(item.start, item.end, item.current)].filter(Boolean).join(" · "),
      );
      const bullets = list(item.bullets);
      return `<article><h3>${title || "Role"}</h3><p class="meta">${meta}</p>${bullets ? `<ul>${bullets}</ul>` : ""}</article>`;
    })
    .join("");
  const projects = profile.projects
    .map((item) => {
      const title = escapeHtml(item.name.trim() || "Project");
      const body = escapeHtml(item.description.trim());
      const url = item.url.trim();
      const link = url ? `<p><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></p>` : "";
      return `<article><h3>${title}</h3>${body ? `<p>${body}</p>` : ""}${link}</article>`;
    })
    .join("");
  const education = profile.education
    .map((item) => {
      const title = escapeHtml([item.degree, item.school].filter(Boolean).join(", "));
      const meta = escapeHtml([dateRange(item.start, item.end, false), item.details].filter(Boolean).join(" · "));
      return `<article><h3>${title}</h3>${meta ? `<p class="meta">${meta}</p>` : ""}</article>`;
    })
    .join("");
  const skills = profile.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name}${headline ? ` — ${headline}` : ""}</title>
  <style>
    :root { ${themeVars[theme]} }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--ink); font-family: Georgia, "Iowan Old Style", serif; }
    main { max-width: 760px; margin: 0 auto; padding: 64px 24px 96px; }
    header h1 { font-size: 56px; line-height: 0.95; margin: 0; font-weight: 560; }
    header .role { margin: 12px 0 0; font-family: "Avenir Next", "Segoe UI", sans-serif; color: var(--accent); font-size: 18px; }
    .contacts { display: flex; flex-wrap: wrap; gap: 8px 16px; margin-top: 18px; font-family: "Avenir Next", "Segoe UI", sans-serif; font-size: 14px; color: var(--muted); }
    section { margin-top: 40px; }
    h2 { font-family: "Avenir Next", "Segoe UI", sans-serif; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin: 0 0 12px; }
    h3 { margin: 0; font-size: 22px; }
    p { line-height: 1.6; }
    .meta, li { font-family: "Avenir Next", "Segoe UI", sans-serif; }
    .meta { color: var(--muted); margin: 4px 0 0; font-size: 14px; }
    article { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 18px 18px 8px; margin: 0 0 12px; }
    ul { padding-left: 18px; }
    li { margin: 8px 0; line-height: 1.5; }
    .skills { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; list-style: none; }
    .skills li { margin: 0; border: 1px solid var(--line); background: var(--card); border-radius: 999px; padding: 6px 10px; font-size: 14px; }
    a { color: var(--accent); }
    footer { margin-top: 48px; font-family: "Avenir Next", "Segoe UI", sans-serif; font-size: 12px; color: var(--muted); }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>${name}</h1>
      ${headline ? `<p class="role">${headline}</p>` : ""}
      <div class="contacts">${contacts}</div>
    </header>
    ${profile.summary.trim() ? `<section><h2>About</h2><p>${escapeHtml(profile.summary.trim())}</p></section>` : ""}
    ${experience ? `<section><h2>Experience</h2>${experience}</section>` : ""}
    ${projects ? `<section><h2>Projects</h2>${projects}</section>` : ""}
    ${skills ? `<section><h2>Skills</h2><ul class="skills">${skills}</ul></section>` : ""}
    ${education ? `<section><h2>Education</h2>${education}</section>` : ""}
    <footer>Made as a single HTML file. Edit the text, then host it anywhere.</footer>
  </main>
</body>
</html>`;
};
