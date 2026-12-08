"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { contentLocales, getAtPath, isPlainObject, setAtPath, type ContentLocale } from "@/lib/cms/bundled";
import { fieldCopy, groupTitle } from "@/lib/cms/field-labels";
import { seoKeyByPage, textPages } from "@/lib/cms/sections";
import { useAdminDirty } from "@/components/admin/AdminShell";

type Bundle = Record<ContentLocale, Record<string, unknown>>;

function leaves(value: unknown, path: string[], output: string[][]) {
  if (typeof value === "string" || typeof value === "number") {
    output.push(path);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => leaves(item, [...path, String(index)], output));
    return;
  }
  if (isPlainObject(value)) {
    Object.keys(value).forEach((key) => leaves(value[key], [...path, key], output));
  }
}

export default function TextEditor() {
  const { setDirty } = useAdminDirty();
  const [pageId, setPageId] = useState<string>(textPages[0].id);
  const [lang, setLang] = useState<ContentLocale>("hr");
  const [locales, setLocales] = useState<Bundle | null>(null);
  const [saved, setSaved] = useState("");
  const [query, setQuery] = useState("");
  const [database, setDatabase] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    fetch("/api/admin/texts")
      .then((response) => response.json())
      .then((body) => {
        setLocales(body.locales);
        setSaved(JSON.stringify(body.locales));
        setDatabase(Boolean(body.database));
      })
      .catch(() => toast.error("Tekstovi se nisu učitali."));
  }, []);

  const dirty = Boolean(locales && JSON.stringify(locales) !== saved);
  useEffect(() => setDirty(dirty), [dirty, setDirty]);

  useEffect(() => {
    const onLeave = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const page = textPages.find((item) => item.id === pageId) ?? textPages[0];
  const seoKey = seoKeyByPage[page.id];

  const groups = useMemo(() => {
    if (!locales) return [];
    const source = locales.hr;
    const keys = seoKey ? ["Seo", ...page.keys.filter((key) => key !== "Seo")] : [...page.keys];
    return keys.map((key) => {
      const value = key === "Seo" && seoKey ? (source.Seo as Record<string, unknown>)?.[seoKey] : source[key];
      const base = key === "Seo" && seoKey ? ["Seo", seoKey] : [key];
      const paths: string[][] = [];
      leaves(value, base, paths);
      return { key, paths };
    });
  }, [locales, page.keys, seoKey]);

  function update(locale: ContentLocale, path: string[], raw: string, numeric: boolean) {
    setLocales((current) => {
      if (!current) return current;
      const value = numeric && raw !== "" ? Number(raw) : raw;
      return { ...current, [locale]: setAtPath(current[locale], path, value) as Record<string, unknown> };
    });
  }

  async function save() {
    if (!locales) return;
    setPending(true);
    try {
      const response = await fetch("/api/admin/texts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locales }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(body.error || "Spremanje nije uspjelo.");
        return;
      }
      setSaved(JSON.stringify(locales));
      toast.success("Spremljeno. Stranica se osvježava za nekoliko sekundi.");
    } finally {
      setPending(false);
    }
  }

  if (!locales) return <p className="text-sm text-zinc-500">Učitavanje tekstova…</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tekstovi</h1>
          <p className="mt-1 text-sm text-zinc-500">Četiri jezika jedan pored drugoga. Na telefonu odaberite jezik.</p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <a
            href={page.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium"
          >
            Pogledaj stranicu
          </a>
          <button
            type="button"
            onClick={save}
            disabled={pending || !dirty}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#755B3E] px-4 text-sm font-semibold text-white disabled:opacity-50"
          >
            {pending ? "Spremanje…" : "Spremi"}
          </button>
        </div>
      </div>
      {!database && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Baza nije spojena. Tekstove možete pregledati, a spremanje će raditi kad baza bude spojena.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {textPages.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPageId(item.id)}
            className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm ${
              item.id === page.id ? "bg-[#755B3E] text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {"note" in page && page.note && <p className="text-sm text-zinc-500">{page.note}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <div className="grid w-full grid-cols-4 gap-1 rounded-lg bg-white p-1 ring-1 ring-zinc-200 lg:hidden" aria-label="Jezik teksta">
          {contentLocales.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => setLang(locale)}
              className={`inline-flex min-h-11 items-center justify-center rounded-md text-sm font-medium ${
                lang === locale ? "bg-[#755B3E] text-white" : ""
              }`}
            >
              {locale === "hr" ? "HR" : locale === "en" ? "EN" : locale === "it" ? "IT" : "DE"}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Pretraži polja"
          className="min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 text-base"
        />
      </div>
      {groups.map((group) => (
        <details key={group.key} open className="rounded-2xl border border-zinc-200 bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">{groupTitle(group.key)}</summary>
          <div className="divide-y divide-zinc-100 px-4 pb-3">
            {group.paths
              .filter((path) => {
                if (!query.trim()) return true;
                const needle = query.toLowerCase();
                const copy = fieldCopy(path);
                return contentLocales.some((locale) => {
                  const value = String(getAtPath(locales[locale], path) ?? "").toLowerCase();
                  return copy.label.toLowerCase().includes(needle) || value.includes(needle);
                });
              })
              .map((path) => {
                const sample = getAtPath(locales.hr, path);
                const numeric = typeof sample === "number";
                const long = String(sample ?? "").length > 90;
                const copy = fieldCopy(path);
                return (
                  <div key={path.join(".")} className="py-4">
                    <p className="text-sm font-medium text-zinc-900">{copy.label}</p>
                    {copy.hint && <p className="mt-0.5 text-xs text-zinc-500">{copy.hint}</p>}
                    <div className="mt-2 grid gap-2 lg:grid-cols-4">
                      {contentLocales.map((locale) => (
                        <label key={locale} className={locale === lang ? "block" : "hidden lg:block"}>
                          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                            {locale}
                          </span>
                          <textarea
                            value={String(getAtPath(locales[locale], path) ?? "")}
                            rows={long ? 4 : 2}
                            onChange={(event) => update(locale, path, event.target.value, numeric)}
                            className="min-h-11 w-full max-w-full rounded-lg border border-zinc-200 px-2 py-1.5 text-base"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </details>
      ))}
    </div>
  );
}
