import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { NextResponse } from "next/server";
import { requireHost } from "@/lib/cms/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 12_000_000;

async function storeFile(filename: string, data: Buffer, contentType: string) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) {
    const response = await fetch(
      `https://vercel.com/api/blob/?pathname=${encodeURIComponent(filename)}`,
      {
        method: "PUT",
        headers: {
          authorization: `Bearer ${token}`,
          "x-api-version": "7",
          "x-content-type": contentType,
          "x-vercel-blob-access": "public",
          "x-add-random-suffix": "0",
          "content-length": String(data.length),
        },
        body: new Uint8Array(data),
      }
    );
    if (!response.ok) throw new Error("blob-upload");
    const payload = (await response.json()) as { url?: string };
    if (!payload.url) throw new Error("blob-upload");
    return payload.url;
  }
  if (process.env.VERCEL) {
    throw new Error("blob-missing");
  }
  const dir = path.join(process.cwd(), "public", "cms-uploads");
  fs.mkdirSync(dir, { recursive: true });
  const base = path.basename(filename);
  fs.writeFileSync(path.join(dir, base), data);
  return `/cms-uploads/${base}`;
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
    const src = await storeFile(`house-lucia/${id}.webp`, webp, "image/webp");
    const avifSrc = await storeFile(`house-lucia/${id}.avif`, avif, "image/avif");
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
          ? "Vercel Blob nije spojen. U projektu otvorite Storage, stvorite Blob spremište i povežite ga."
          : "Obrada fotografije nije uspjela.",
      },
      { status: missing ? 503 : 500 }
    );
  }
}
