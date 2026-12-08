import { put } from "@vercel/blob";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { NextResponse } from "next/server";
import { mediaPathname } from "@/lib/cms/gallery-save.mjs";
import { requireHost } from "@/lib/cms/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 12_000_000;

async function storeFile(id: string, extension: "webp" | "avif", data: Buffer, contentType: string) {
  const pathname = mediaPathname(id, extension);
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) {
    const blob = await put(pathname, data, {
      access: "public",
      contentType,
      addRandomSuffix: false,
      token,
    });
    if (!blob.url) throw new Error("blob-upload");
    return blob.url;
  }
  if (process.env.VERCEL) throw new Error("blob-missing");
  const dir = path.join(process.cwd(), "public", "cms-uploads");
  fs.mkdirSync(dir, { recursive: true });
  const filename = `${id}.${extension}`;
  fs.writeFileSync(path.join(dir, filename), data);
  return `/cms-uploads/${filename}`;
}

export async function POST(request: Request) {
  const denied = requireHost(request);
  if (denied) return denied;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Odaberite fotografiju." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Fotografija je veća od 12 MB." }, { status: 400 });
  }

  try {
    const input = sharp(Buffer.from(await file.arrayBuffer()), { failOn: "none" }).rotate();
    const meta = await input.metadata();
    if (!meta.width || !meta.height) {
      return NextResponse.json({ error: "Datoteka nije fotografija." }, { status: 400 });
    }
    const resized = input.resize({
      width: 2000,
      height: 2000,
      fit: "inside",
      withoutEnlargement: true,
    });
    const webp = await resized.clone().webp({ quality: 82 }).toBuffer();
    const avif = await resized.clone().avif({ quality: 50 }).toBuffer();
    const saved = await sharp(webp).metadata();
    const id = randomUUID();
    const src = await storeFile(id, "webp", webp, "image/webp");
    const avifSrc = await storeFile(id, "avif", avif, "image/avif");
    return NextResponse.json({
      src,
      avifSrc,
      width: saved.width || meta.width,
      height: saved.height || meta.height,
    });
  } catch (error) {
    const missing = error instanceof Error && error.message === "blob-missing";
    return NextResponse.json(
      {
        error: missing
          ? "Spremanje slika još ne radi. Spojite spremište slika u projektu."
          : "Obrada fotografije nije uspjela.",
      },
      { status: missing ? 503 : 500 }
    );
  }
}
