import { NextResponse } from "next/server";
import {
  authConfigured,
  clearLoginFailures,
  clientIp,
  createSessionToken,
  loginBlocked,
  recordLoginFailure,
  sameOrigin,
  sessionCookie,
  verifyHost,
} from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Zahtjev je odbijen." }, { status: 403 });
  }
  if (!authConfigured()) {
    return NextResponse.json(
      { error: "Prijava nije konfigurirana. Postavite HOST_EMAIL, HOST_PASSWORD_HASH i SESSION_SECRET." },
      { status: 503 }
    );
  }

  const ip = clientIp(request);
  if (await loginBlocked(ip)) {
    return NextResponse.json(
      { error: "Previše neuspjelih pokušaja. Pokušajte ponovno za 15 minuta." },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;
  const result = await verifyHost(body?.email ?? "", body?.password ?? "");
  if (result !== "ok") {
    await recordLoginFailure(ip);
    return NextResponse.json({ error: "E-mail ili lozinka nisu ispravni." }, { status: 401 });
  }

  await clearLoginFailures(ip);
  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", sessionCookie(createSessionToken(body!.email!.trim())));
  return response;
}
