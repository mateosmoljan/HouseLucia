import { NextResponse } from "next/server";
import { contentLocales } from "@/lib/cms/bundled";
import { assembleBase } from "@/lib/cms/content";
import { databaseConfigured, writeDoc } from "@/lib/cms/db";
import { requireHost } from "@/lib/cms/guard";
import { staticMediaCatalog, withSizes } from "@/lib/cms/media";
import { revalidatePublicSite } from "@/lib/cms/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const denied = requireHost(request);
  if (denied) return denied;
  if (!databaseConfigured()) {
    return NextResponse.json(
      { error: "Baza nije spojena. Povežite Neon i postavite DATABASE_URL." },
      { status: 503 }
    );
  }
  try {
    for (const locale of contentLocales) {
      await writeDoc(`messages:${locale}`, assembleBase(locale));
    }
    await writeDoc("media", await withSizes(staticMediaCatalog()));
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Uvoz nije uspio." }, { status: 500 });
  }
}
