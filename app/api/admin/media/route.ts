import { NextResponse } from "next/server";
import { writeDoc } from "@/lib/cms/db";
import { databaseConfigured } from "@/lib/cms/db";
import { requireHost, requireHostRead } from "@/lib/cms/guard";
import { withoutBrokenItems } from "@/lib/cms/gallery-save.mjs";
import { editorMedia, mediaCollections, staticMediaCatalog, withSizes, type MediaCollectionId, type MediaDocument } from "@/lib/cms/media";
import { revalidatePublicSite } from "@/lib/cms/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = requireHostRead();
  if (denied) return denied;
  const media = await editorMedia();
  const defaults = await withSizes(staticMediaCatalog());
  return NextResponse.json({ ...media, defaults: defaults.collections, collectionsMeta: mediaCollections });
}

export async function PUT(request: Request) {
  const denied = requireHost(request);
  if (denied) return denied;
  if (!databaseConfigured()) {
    return NextResponse.json(
      { error: "Baza nije spojena." },
      { status: 503 }
    );
  }
  const body = (await request.json().catch(() => null)) as MediaDocument | null;
  if (!body?.collections) {
    return NextResponse.json({ error: "Nedostaju fotografije." }, { status: 400 });
  }
  const collections = {} as MediaDocument["collections"];
  for (const key of Object.keys(body.collections) as MediaCollectionId[]) {
    const collection = body.collections[key];
    if (!collection?.items) continue;
    collections[key] = { ...collection, items: withoutBrokenItems(collection.items) };
  }
  try {
    await writeDoc("media", { collections });
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Spremanje fotografija nije uspjelo." }, { status: 500 });
  }
}
