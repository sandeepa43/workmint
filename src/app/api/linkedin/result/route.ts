import { takeLinkedInHandoff } from "@/lib/linkedin-handoff";
import { connection } from "next/server";
import { NextResponse } from "next/server";

export const GET = async (request: Request) => {
  await connection();
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const entry = takeLinkedInHandoff(id);
  if (!entry) return NextResponse.json({ error: "expired" }, { status: 404 });
  return NextResponse.json({ profile: entry.profile, note: entry.note });
};
