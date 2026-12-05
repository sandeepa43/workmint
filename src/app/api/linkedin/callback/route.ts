import { profileFromLinkedInToken } from "@/lib/linkedin-connect";
import { saveLinkedInHandoff } from "@/lib/linkedin-handoff";
import { connection } from "next/server";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async (request: Request) => {
  await connection();
  const url = new URL(request.url);
  const jar = await cookies();
  const raw = jar.get("linkedin_oauth")?.value;
  let next = "/resume-builder";
  let expected = "";
  try {
    const saved = JSON.parse(raw ?? "") as { state?: string; next?: string };
    if (saved.next?.startsWith("/") && !saved.next.startsWith("//")) next = saved.next;
    expected = saved.state ?? "";
  } catch {
    expected = "";
  }
  const finish = (flag: string) => {
    const response = NextResponse.redirect(new URL(`${next}?linkedin=${flag}`, url.origin));
    response.cookies.set("linkedin_oauth", "", { httpOnly: true, path: "/", maxAge: 0 });
    return response;
  };
  const error = url.searchParams.get("error");
  if (error === "user_cancelled_authorize" || error === "user_cancelled_login") return finish("denied");
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  if (!code || !state || state !== expected || !clientId || !clientSecret) return finish("error");
  try {
    const redirectUri = `${url.origin}/api/linkedin/callback`;
    const tokenResponse = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
      }),
      cache: "no-store",
    });
    if (!tokenResponse.ok) return finish("error");
    const token = (await tokenResponse.json()) as { access_token?: string };
    if (!token.access_token) return finish("error");
    const result = await profileFromLinkedInToken(token.access_token);
    const id = randomBytes(24).toString("hex");
    saveLinkedInHandoff(id, result.profile, result.note);
    return finish(id);
  } catch {
    return finish("error");
  }
};
