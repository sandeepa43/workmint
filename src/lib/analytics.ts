const events = new Set([
  "tool_opened",
  "template_selected",
  "resume_created",
  "resume_downloaded",
  "cover_letter_generated",
  "invoice_downloaded",
  "related_tool_clicked",
]);

const blocked = ["name", "email", "phone", "resume", "letter", "invoice", "body", "summary", "text"];

type Detail = Record<string, string | number | boolean>;

export const track = (name: string, detail: Detail = {}) => {
  if (typeof window === "undefined" || !events.has(name)) return;
  const safe: Detail = {};
  for (const [key, value] of Object.entries(detail)) {
    if (blocked.some((word) => key.toLowerCase().includes(word))) continue;
    if (typeof value === "string" && value.length > 80) continue;
    safe[key] = value;
  }
  const payload = { event: name, ...safe };
  const store = (window as Window & { workmintEvents?: unknown[] }).workmintEvents ?? [];
  store.push(payload);
  (window as Window & { workmintEvents?: unknown[] }).workmintEvents = store;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (process.env.NEXT_PUBLIC_GA_ID && gtag) gtag("event", name, safe);
};
