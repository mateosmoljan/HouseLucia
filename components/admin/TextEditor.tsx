"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { contentLocales, getAtPath, isPlainObject, setAtPath, type ContentLocale } from "@/lib/cms/bundled";
import { seoKeyByPage, textPages } from "@/lib/cms/sections";
import { useAdminDirty } from "@/components/admin/AdminShell";

type Bundle = Record<ContentLocale, Record<string, unknown>>;

const labels: Record<string, string> = {
  title: "Naslov",
  description: "Opis",
  crumb: "Naziv u putanji",
  heading: "Naslov",
  question: "Pitanje",
  answer: "Odgovor",
  des: "Tekst",
  subtitle: "Podnaslov",
  button: "Gumb",
  name: "Ime",
  email: "E-mail",
  phone: "Telefon",
  message: "Poruka",
  period: "Razdoblje",
  price: "Cijena",
  persons: "Osobe",
  stay: "Minimalni boravak",
  skip: "Preskoči na sadržaj",
  home: "Početna",
  label: "Natpis",
  href: "Poveznica",
};

function fieldLabel(path: string[]) {
  const key = path[path.length - 1] || "";
  if (labels[key]) return labels[key];
  return key.replace(/_/g, " ").replace(/([a-zA-Z])(\d+)/g, "$1 $2");
}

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
        <div className="flex flex-wrap gap-2">
          <a
            href={page.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium"
          >
            Pogledaj stranicu
          </a>
          <button
            type="button"
            onClick={save}
            disabled={pending || !dirty}
            className="rounded-lg bg-[#755B3E] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {pending ? "Spremanje…" : "Spremi"}
          </button>
        </div>
      </div>
      {!database && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Baza još nije spojena. Tekstove možete pregledati, a spremanje će raditi nakon povezivanja Neona.
        </p>
      )}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {textPages.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPageId(item.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
              item.id === page.id ? "bg-[#755B3E] text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {"note" in page && page.note && <p className="text-sm text-zinc-500">{page.note}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg bg-white p-1 ring-1 ring-zinc-200 lg:hidden">
          {contentLocales.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => setLang(locale)}
              className={`rounded-md px-3 py-1 text-sm font-medium ${lang === locale ? "bg-[#755B3E] text-white" : ""}`}
            >
              {locale.toUpperCase()}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Pretraži polja"
          className="min-w-[12rem] flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
        />
      </div>
      <div className="hidden grid-cols-[160px_1fr_1fr_1fr_1fr] gap-2 px-4 text-xs font-semibold uppercase tracking-wide text-zinc-500 lg:grid">
        <span>Polje</span>
        {contentLocales.map((locale) => (
          <span key={locale}>{locale}</span>
        ))}
      </div>
      {groups.map((group) => (
        <details key={group.key} open className="rounded-2xl border border-zinc-200 bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">{group.key}</summary>
          <div className="divide-y divide-zinc-100 px-4 pb-3">
            {group.paths
              .filter((path) => {
                if (!query.trim()) return true;
                const needle = query.toLowerCase();
                const joined = path.join(" ").toLowerCase();
                return contentLocales.some((locale) => {
                  const value = String(getAtPath(locales[locale], path) ?? "").toLowerCase();
                  return joined.includes(needle) || value.includes(needle);
                });
              })
              .map((path) => {
                const sample = getAtPath(locales.hr, path);
                const numeric = typeof sample === "number";
                const long = String(sample ?? "").length > 90;
                return (
                  <div key={path.join(".")} className="grid gap-2 py-3 lg:grid-cols-[160px_1fr_1fr_1fr_1fr]">
                    <p className="text-xs font-medium text-zinc-500 lg:pt-2">{fieldLabel(path)}</p>
                    {contentLocales.map((locale) => (
                      <textarea
                        key={locale}
                        value={String(getAtPath(locales[locale], path) ?? "")}
                        rows={long ? 4 : 2}
                        onChange={(event) => update(locale, path, event.target.value, numeric)}
                        className={`w-full rounded-lg border border-zinc-200 px-2 py-1.5 text-sm ${
                          locale === lang ? "block" : "hidden lg:block"
                        }`}
                      />
                    ))}
                  </div>
                );
              })}
          </div>
        </details>
      ))}
    </div>
  );
}
