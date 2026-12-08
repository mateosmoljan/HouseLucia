import { NextResponse } from "next/server";
import { contentLocales } from "@/lib/cms/bundled";
import { assembleBase, loadLocaleContent, saveLocaleContent } from "@/lib/cms/content";
import { databaseConfigured } from "@/lib/cms/db";
import { requireHost, requireHostRead } from "@/lib/cms/guard";
import { revalidatePublicSite } from "@/lib/cms/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = requireHostRead();
  if (denied) return denied;
  return readTexts();
}

async function readTexts() {
  const locales: Record<string, unknown> = {};
  const defaults: Record<string, unknown> = {};
  for (const locale of contentLocales) {
    locales[locale] = await loadLocaleContent(locale);
    defaults[locale] = assembleBase(locale);
  }
  return NextResponse.json({
    locales,
    defaults,
    database: databaseConfigured(),
  });
}

export async function PUT(request: Request) {
  const denied = requireHost(request);
  if (denied) return denied;
  if (!databaseConfigured()) {
    return NextResponse.json(
      { error: "Baza nije spojena. Povežite Neon i postavite DATABASE_URL." },
      { status: 503 }
    );
  }
  const body = (await request.json().catch(() => null)) as { locales?: Record<string, unknown> } | null;
  if (!body?.locales) {
    return NextResponse.json({ error: "Nedostaje sadržaj." }, { status: 400 });
  }
  try {
    for (const locale of contentLocales) {
      if (!body.locales[locale] || typeof body.locales[locale] !== "object") {
        return NextResponse.json({ error: "Nedostaje jedan od jezika." }, { status: 400 });
      }
      await saveLocaleContent(locale, body.locales[locale]);
    }
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Spremanje u bazu nije uspjelo." }, { status: 500 });
  }
}
