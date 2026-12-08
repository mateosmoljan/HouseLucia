import { neon } from "@neondatabase/serverless";
import { Pool } from "pg";

type SqlRows = Record<string, unknown>[];

export type DbResult<T> =
  | { ok: true; rows: T[] }
  | { ok: false; reason: "missing" | "error" };

let pool: Pool | null = null;
let schemaPromise: Promise<boolean> | null = null;

function isLocal(url: string) {
  return /localhost|127\.0\.0\.1/.test(url);
}

function withTimeout<T>(promise: Promise<T>, ms = 2500): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("cms-timeout")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

async function runQuery(url: string, text: string, params: unknown[]): Promise<SqlRows> {
  if (isLocal(url)) {
    if (!pool) {
      pool = new Pool({ connectionString: url, max: 3 });
    }
    const result = await pool.query(text, params);
    return result.rows as SqlRows;
  }
  const sql = neon(url);
  const rows = await sql.query(text, params);
  return rows as SqlRows;
}

export function databaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export async function dbQuery<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<DbResult<T>> {
  const url = process.env.DATABASE_URL;
  if (!url) return { ok: false, reason: "missing" };
  try {
    const rows = await withTimeout(runQuery(url, text, params));
    return { ok: true, rows: rows as T[] };
  } catch (error) {
    console.error("[cms] database request failed");
    return { ok: false, reason: "error" };
  }
}

export async function ensureSchema(): Promise<boolean> {
  if (!databaseConfigured()) return false;
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const documents = await dbQuery(`CREATE TABLE IF NOT EXISTS cms_documents (
        id text PRIMARY KEY,
        data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      )`);
      const attempts = await dbQuery(`CREATE TABLE IF NOT EXISTS login_attempts (
        ip text PRIMARY KEY,
        attempts integer NOT NULL,
        reset_at timestamptz NOT NULL
      )`);
      const ok = documents.ok && attempts.ok;
      if (!ok) schemaPromise = null;
      return ok;
    })();
  }
  return schemaPromise;
}

export async function readDoc<T>(id: string): Promise<T | null> {
  if (!(await ensureSchema())) return null;
  const result = await dbQuery<{ data: T }>(
    "SELECT data FROM cms_documents WHERE id = $1",
    [id]
  );
  if (!result.ok) throw new Error("cms-read");
  return result.rows[0]?.data ?? null;
}

export async function writeDoc(id: string, data: unknown) {
  if (!(await ensureSchema())) throw new Error("cms-unconfigured");
  const result = await dbQuery(
    `INSERT INTO cms_documents (id, data, updated_at)
     VALUES ($1, $2::jsonb, now())
     ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [id, JSON.stringify(data)]
  );
  if (!result.ok) throw new Error("cms-write");
}

export async function listDocMeta() {
  if (!(await ensureSchema())) return [];
  const result = await dbQuery<{ id: string; updated_at: string }>(
    "SELECT id, updated_at FROM cms_documents ORDER BY updated_at DESC"
  );
  if (!result.ok) return [];
  return result.rows;
}
