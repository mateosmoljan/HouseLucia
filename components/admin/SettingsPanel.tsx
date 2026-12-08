"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

type Status = {
  database: boolean;
  databaseReachable: boolean;
  blob: boolean;
  auth: boolean;
  passwordHash: boolean;
  sessionSecret: boolean;
};

export default function SettingsPanel() {
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    fetch("/api/admin/status")
      .then((response) => response.json())
      .then(setStatus)
      .catch(() => setStatus(null));
  }, []);

  async function seed() {
    if (!window.confirm("Ovo prepisuje spremljene izmjene izvornim tekstovima i popisom fotografija. Nastaviti?")) {
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/admin/seed", { method: "POST" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(body.error || "Uvoz nije uspio.");
        return;
      }
      toast.success("Izvorni sadržaj je uvezen. Javna stranica izgleda isto dok nešto ne izmijenite.");
    } finally {
      setPending(false);
    }
  }

  const rows = [
    ["Lozinka", status?.passwordHash ? "postavljena" : "nedostaje"],
    ["Tajna sesije", status?.sessionSecret ? "postavljena" : "nedostaje"],
    ["Baza", status?.databaseReachable ? "spojena" : "nije spojena"],
    ["Slike", status?.blob ? "spremanje radi" : "spremanje još ne radi"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Postavke</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Lozinka se ne mijenja ovdje. Nova lozinka upisuje se u tajne postavke projekta.
        </p>
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white">
        {rows.map(([label, value]) => (
          <div key={label} className="flex min-h-11 items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3 last:border-0">
            <p className="text-sm font-medium">{label}</p>
            <span className="text-sm text-zinc-600">{value}</span>
          </div>
        ))}
      </div>
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm leading-6 text-zinc-700">
        <h2 className="font-semibold text-zinc-900">Kako spojiti spremanje</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          <li>U projektu spojite besplatnu bazu. Ovdje tada piše: Baza: spojena.</li>
          <li>Na istom mjestu spojite spremište slika. Ovdje tada piše: Slike: spremanje radi.</li>
          <li>U tajne postavke upišite lozinku domaćina i tajnu sesije, pa ponovno objavite pregled.</li>
          <li>Prijavite se i ovdje kliknite Uvezi izvorni sadržaj.</li>
        </ol>
      </section>
      <button
        type="button"
        onClick={seed}
        disabled={pending || !status?.databaseReachable}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#755B3E] px-4 text-sm font-semibold text-white disabled:opacity-50 sm:w-auto"
      >
        {pending ? "Uvoz…" : "Uvezi izvorni sadržaj"}
      </button>
    </div>
  );
}
