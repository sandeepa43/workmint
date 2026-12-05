import type { Profile } from "@/lib/profile";
import { contactParts } from "@/lib/profile";
import { escapeHtml } from "@/lib/utils";

export const signatureLayouts = [
  { id: "simple", label: "Simple", detail: "Name, role, then contact on separate lines." },
  { id: "bar", label: "Bar", detail: "A mint rule on the left. Still plain text in the cells." },
  { id: "compact", label: "Compact", detail: "Two lines, for people who reply a lot." },
] as const;

export type SignatureLayout = (typeof signatureLayouts)[number]["id"];

export const signaturePlain = (profile: Profile) => {
  const lines = [
    profile.fullName.trim(),
    profile.headline.trim(),
    ...contactParts(profile),
  ].filter(Boolean);
  return lines.join("\n");
};

export const signatureHtml = (profile: Profile, layout: SignatureLayout) => {
  const name = escapeHtml(profile.fullName.trim() || "Your name");
  const headline = escapeHtml(profile.headline.trim());
  const contacts = contactParts(profile).map((part) => escapeHtml(part));
  const contactHtml = contacts.map((part) => `<div style="font-size:13px;line-height:1.5;color:#3e5349;">${part}</div>`).join("");

  if (layout === "compact") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Georgia,serif;color:#14241e;"><tr><td style="font-size:15px;font-weight:700;">${name}${headline ? ` <span style="font-weight:400;color:#3e5349;">· ${headline}</span>` : ""}</td></tr><tr><td style="padding-top:4px;font-family:Arial,sans-serif;font-size:13px;color:#3e5349;">${contacts.join(" · ")}</td></tr></table>`;
  }

  if (layout === "bar") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;color:#14241e;"><tr><td style="border-left:3px solid #0e7a60;padding-left:12px;"><div style="font-family:Georgia,serif;font-size:18px;font-weight:700;">${name}</div>${headline ? `<div style="font-size:13px;color:#0e7a60;padding-top:2px;">${headline}</div>` : ""}${contactHtml}</td></tr></table>`;
  }

  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;color:#14241e;"><tr><td><div style="font-family:Georgia,serif;font-size:18px;font-weight:700;">${name}</div>${headline ? `<div style="font-size:13px;color:#3e5349;padding-top:2px;">${headline}</div>` : ""}<div style="height:8px;line-height:8px;">&nbsp;</div>${contactHtml}</td></tr></table>`;
};
