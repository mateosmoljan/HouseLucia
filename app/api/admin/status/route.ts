import { NextResponse } from "next/server";
import { authConfigured } from "@/lib/cms/auth";
import { databaseConfigured, listDocMeta } from "@/lib/cms/db";
import { requireHostRead } from "@/lib/cms/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = requireHostRead();
  if (denied) return denied;
  const docs = await listDocMeta();
  return NextResponse.json({
    database: databaseConfigured(),
    databaseReachable: databaseConfigured() ? docs.length >= 0 && (await probe()) : false,
    blob: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    auth: authConfigured(),
    passwordHash: Boolean(process.env.HOST_PASSWORD_HASH),
    sessionSecret: Boolean(process.env.SESSION_SECRET),
    documents: docs.map((doc) => ({
      id: doc.id,
      updatedAt: doc.updated_at,
    })),
  });
}

async function probe() {
  const { ensureSchema } = await import("@/lib/cms/db");
  return ensureSchema();
}
