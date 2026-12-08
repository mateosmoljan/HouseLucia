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
    ["Lozinka domaćina", "HOST_PASSWORD_HASH", status?.passwordHash ? "Postavljeno" : "Nedostaje"],
    ["Tajna sesije", "SESSION_SECRET", status?.sessionSecret ? "Postavljeno" : "Nedostaje"],
    ["Baza podataka", "DATABASE_URL", status?.database ? "Postavljeno" : "Nedostaje"],
    ["Spremište fotografija", "BLOB_READ_WRITE_TOKEN", status?.blob ? "Postavljeno" : "Nedostaje"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Postavke</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Lozinka se ne mijenja ovdje. Nova lozinka ide u varijablu lozinke na Vercelu.
        </p>
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white">
        {rows.map(([label, name, value]) => (
          <div key={name} className="flex items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3 last:border-0">
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="font-mono text-[10px] text-zinc-400">{name}</p>
            </div>
            <span className="text-sm text-zinc-600">{value}</span>
          </div>
        ))}
      </div>
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm leading-6 text-zinc-700">
        <h2 className="font-semibold text-zinc-900">Što vlasnik klikne na Vercelu</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          <li>Otvori projekt house-lucia, pa Storage.</li>
          <li>Create Database, odaberi Neon, plan Free, i poveži ga s projektom. To postavlja DATABASE_URL.</li>
          <li>U Storage odaberi Blob, Create Store, i poveži ga s projektom. To postavlja BLOB_READ_WRITE_TOKEN.</li>
          <li>
            Settings, Environment Variables: dodaj HOST_PASSWORD_HASH i SESSION_SECRET za Production i Preview. Prijava je samo lozinkom.
            Hash lozinke: <code>node scripts/hash-host-password.mjs</code>
          </li>
          <li>Redeploy preview. Zatim se prijavi na /admin i ovdje klikni Uvezi izvorni sadržaj.</li>
        </ol>
      </section>
      <button
        type="button"
        onClick={seed}
        disabled={pending || !status?.databaseReachable}
        className="rounded-lg bg-[#755B3E] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {pending ? "Uvoz…" : "Uvezi izvorni sadržaj"}
      </button>
    </div>
  );
}
