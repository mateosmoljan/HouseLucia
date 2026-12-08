"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Status = {
  database: boolean;
  databaseReachable: boolean;
  blob: boolean;
  auth: boolean;
  hostEmail: string;
  documents: { id: string; updatedAt: string }[];
};

const pages = [
  ["Početna", "/hr"],
  ["Vila", "/hr/house-lucia"],
  ["Cjenik", "/hr/pricelist"],
  ["Galerija", "/hr/photogallery"],
  ["Okolica", "/hr/surroundings"],
  ["Događaji", "/hr/events"],
  ["Kontakt", "/hr/contact"],
];

export default function Overview() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    fetch("/api/admin/status")
      .then((response) => response.json())
      .then(setStatus)
      .catch(() => setStatus(null));
  }, []);

  const cards = [
    ["Baza", status?.databaseReachable ? "Spojena" : status?.database ? "Nedostupna" : "Nije postavljena"],
    ["Blob", status?.blob ? "Spojen" : "Nije postavljen"],
    ["Prijava", status?.auth ? "Spremna" : "Nedostaju varijable"],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Pregled</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Tekstovi i fotografije žive u bazi. Javna stranica ostaje na ugrađenom sadržaju ako baza nije dostupna.
          </p>
        </div>
        <a
          href="/hr"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-[#755B3E] px-4 py-2 text-sm font-semibold text-white"
        >
          Pogledaj stranicu
        </a>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-zinc-200 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{label}</p>
            <p className="mt-2 text-lg font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-4 py-3 text-sm font-semibold">Javne stranice</div>
        <ul>
          {pages.map(([label, href]) => (
            <li key={href} className="flex items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3 last:border-0">
              <span className="text-sm">{label}</span>
              <a href={href} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#755B3E]">
                Otvori
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/admin/tekstovi" className="rounded-lg border border-zinc-300 bg-white px-4 py-2 font-medium">
          Uredi tekstove
        </Link>
        <Link href="/admin/slike" className="rounded-lg border border-zinc-300 bg-white px-4 py-2 font-medium">
          Uredi slike
        </Link>
      </div>
      {status?.hostEmail && (
        <p className="text-xs text-zinc-500">Domaćin: {status.hostEmail}</p>
      )}
    </div>
  );
}
