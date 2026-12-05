import { strFromU8, unzipSync } from "fflate";

const textExtensions = new Set(["txt", "md", "csv"]);

type PdfTextItem = {
  str: string;
  x: number;
  y: number;
  width: number;
};

const extensionOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";

const repairPdfSpacing = (value: string) =>
  value
    .replace(/\b[A-Za-z]*[a-z]{2,}[A-Z][A-Za-z]*[a-z]{2,}[A-Z][A-Za-z]*\b/g, (word) => word.replace(/([a-z]{2,})([A-Z])/g, "$1 $2"))
    .replace(/([A-Za-z]{3,})(\d{4})\b/g, "$1 $2")
    .replace(/([A-Za-z])\(/g, "$1 (")
    .replace(/\s+([),.;:])/g, "$1")
    .replace(/([(\[])\s+/g, "$1")
    .replace(/[ \t]+/g, " ")
    .trim();

export const textFromPdfItems = (pages: PdfTextItem[][]) =>
  pages
    .map((page) => {
      const sorted = page.filter((item) => item.str.trim()).sort((a, b) => b.y - a.y || a.x - b.x);
      const lines: PdfTextItem[][] = [];
      for (const item of sorted) {
        const anchor = lines[lines.length - 1]?.[0];
        if (anchor && Math.abs(anchor.y - item.y) <= 4) lines[lines.length - 1]?.push(item);
        else lines.push([item]);
      }
      return lines
        .map((line) => {
          const ordered = [...line].sort((a, b) => a.x - b.x);
          let text = "";
          let end = -Infinity;
          for (const item of ordered) {
            if (text && item.x - end > 1.2) text += " ";
            text += item.str;
            end = item.x + (Number.isFinite(item.width) ? item.width : 0);
          }
          return repairPdfSpacing(text);
        })
        .filter(Boolean)
        .join("\n");
    })
    .filter(Boolean)
    .join("\n\n");

export const readDocumentText = async (file: File) => {
  const extension = extensionOf(file.name);
  const buffer = await file.arrayBuffer();
  if (textExtensions.has(extension) || file.type.startsWith("text/")) return new TextDecoder().decode(buffer);
  if (extension === "docx") {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ arrayBuffer: buffer });
    return result.value;
  }
  if (extension === "pdf" || file.type === "application/pdf") {
    const { extractText, extractTextItems } = await import("unpdf");
    const bytes = new Uint8Array(buffer);
    const laidOut = await extractTextItems(bytes);
    const text = textFromPdfItems(laidOut.items);
    if (text.trim()) return text;
    const result = await extractText(bytes, { mergePages: true });
    return result.text;
  }
  throw new Error("Use a PDF, DOCX, or TXT file. A scanned image has no text to read.");
};

export const readZipText = async (file: File) => {
  const buffer = new Uint8Array(await file.arrayBuffer());
  const entries = unzipSync(buffer);
  const files: Record<string, string> = {};
  for (const [path, bytes] of Object.entries(entries)) {
    if (path.endsWith("/") || path.startsWith("__MACOSX")) continue;
    const extension = extensionOf(path);
    if (extension !== "csv" && extension !== "txt") continue;
    files[path] = strFromU8(bytes);
  }
  return files;
};
