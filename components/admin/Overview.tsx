"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Status = {
  database: boolean;
  databaseReachable: boolean;
  blob: boolean;
  auth: boolean;
  documents: { id: string; updatedAt: string }[];
};

const pages = [
  ["Početna", "/hr"],
  ["Kuća", "/hr/house-lucia"],
  ["Cijene", "/hr/pricelist"],
  ["Galerija", "/hr/photogallery"],
  ["Lokacija", "/hr/surroundings"],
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
    ["Baza", status?.databaseReachable ? "spojena" : "nije spojena"],
    ["Slike", status?.blob ? "spremanje radi" : "spremanje još ne radi"],
    ["Prijava", status?.auth ? "radi" : "nije spremna"],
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
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#755B3E] px-4 text-sm font-semibold text-white sm:w-auto"
        >
          Pogledaj stranicu
        </a>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {cards.map(([label, value], index) => (
          <div
            key={label}
            className={`min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 ${
              index === cards.length - 1 ? "col-span-2 lg:col-span-1" : ""
            }`}
          >
            <p className="break-words text-base font-semibold leading-snug">
              {label}: {value}
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-4 py-3 text-sm font-semibold">Javne stranice</div>
        <ul>
          {pages.map(([label, href]) => (
            <li key={href} className="flex min-h-11 items-center justify-between gap-3 border-b border-zinc-100 px-4 py-2 last:border-0">
              <span className="text-sm">{label}</span>
              <a href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium text-[#755B3E]">
                Otvori
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/admin/tekstovi" className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 font-medium sm:w-auto">
          Uredi tekstove
        </Link>
        <Link href="/admin/slike" className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 font-medium sm:w-auto">
          Uredi slike
        </Link>
      </div>
    </div>
  );
}
