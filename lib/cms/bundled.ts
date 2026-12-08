import en from "@/messages/en.json";
import de from "@/messages/de.json";
import hr from "@/messages/hr.json";
import it from "@/messages/it.json";

export const contentLocales = ["hr", "en", "it", "de"] as const;
export type ContentLocale = (typeof contentLocales)[number];
export type SiteMessages = typeof en;

const bundles: Record<ContentLocale, SiteMessages> = { en, de, hr, it };

export function normalizeContentLocale(locale: string): ContentLocale {
  return (contentLocales as readonly string[]).includes(locale)
    ? (locale as ContentLocale)
    : "en";
}

export function bundledMessages(locale: string): SiteMessages {
  return bundles[normalizeContentLocale(locale)];
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function sameValue(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right)) return false;
    if (left.length !== right.length) return false;
    return left.every((item, index) => sameValue(item, right[index]));
  }
  if (isPlainObject(left) && isPlainObject(right)) {
    const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
    for (const key of Array.from(keys)) {
      if (!sameValue(left[key], right[key])) return false;
    }
    return true;
  }
  return false;
}

/** Merge an override onto the static document. Unchanged branches keep their original reference. */
export function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined) return base;
  if (Array.isArray(base) && Array.isArray(override)) {
    return (sameValue(base, override) ? base : override) as T;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const out: Record<string, unknown> = { ...base };
    let changed = false;
    for (const key of Object.keys(override)) {
      const next = deepMerge(base[key], override[key]);
      if (next !== base[key]) changed = true;
      out[key] = next;
    }
    return (changed ? out : base) as T;
  }
  return (sameValue(base, override) ? base : override) as T;
}

export function setAtPath(source: unknown, path: string[], value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(source)) {
    const copy = source.slice();
    const index = Number(head);
    copy[index] = setAtPath(source[index], rest, value);
    return copy;
  }
  const record = isPlainObject(source) ? source : {};
  return {
    ...record,
    [head]: setAtPath(record[head], rest, value),
  };
}

export function editedSlice<T extends SiteMessages, K extends keyof SiteMessages>(
  language: string,
  source: T | undefined,
  key: K
): T | null {
  if (!source) return null;
  if (source[key] === bundledMessages(language)[key]) return null;
  return source;
}

export function getAtPath(source: unknown, path: string[]): unknown {
  let current = source;
  for (const key of path) {
    if (Array.isArray(current)) current = current[Number(key)];
    else if (isPlainObject(current)) current = current[key];
    else return undefined;
  }
  return current;
}
