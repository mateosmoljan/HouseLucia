import { NextResponse } from "next/server";
import { clearSessionCookie, sameOrigin } from "@/lib/cms/auth";
import { requireHost } from "@/lib/cms/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Zahtjev je odbijen." }, { status: 403 });
  }
  const denied = requireHost(request);
  if (denied && denied.status === 403) return denied;
  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", clearSessionCookie());
  return response;
}
