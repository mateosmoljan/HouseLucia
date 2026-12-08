import { NextResponse } from "next/server";
import { getSession, sameOrigin } from "@/lib/cms/auth";

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export function requireHostRead() {
  if (!getSession()) {
    return jsonError("Prijava je istekla. Prijavite se ponovno.", 401);
  }
  return null;
}

export function requireHost(request: Request) {
  if (!sameOrigin(request)) {
    return jsonError("Zahtjev je odbijen.", 403);
  }
  if (!getSession()) {
    return jsonError("Prijava je istekla. Prijavite se ponovno.", 401);
  }
  return null;
}
