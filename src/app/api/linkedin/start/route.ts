import { connection } from "next/server";
import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

const safeNext = (value: string | null) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/resume-builder");

export const GET = async (request: Request) => {
  await connection();
  const url = new URL(request.url);
  const next = safeNext(url.searchParams.get("next"));
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL(`${next}?linkedin=setup`, url.origin));
  }
  const state = randomBytes(16).toString("hex");
  const redirectUri = `${url.origin}/api/linkedin/callback`;
  const auth = new URL("https://www.linkedin.com/oauth/v2/authorization");
  auth.searchParams.set("response_type", "code");
  auth.searchParams.set("client_id", clientId);
  auth.searchParams.set("redirect_uri", redirectUri);
  auth.searchParams.set("state", state);
  auth.searchParams.set("scope", "openid profile email");
  const response = NextResponse.redirect(auth);
  response.cookies.set("linkedin_oauth", JSON.stringify({ state, next }), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return response;
};
