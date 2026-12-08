"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useState } from "react";
import { Images, LayoutDashboard, LogOut, Menu, Settings, Type, X } from "lucide-react";
import { toast } from "sonner";

const links = [
  { href: "/admin", label: "Pregled", icon: LayoutDashboard },
  { href: "/admin/tekstovi", label: "Tekstovi", icon: Type },
  { href: "/admin/slike", label: "Slike", icon: Images },
  { href: "/admin/postavke", label: "Postavke", icon: Settings },
];

const DirtyContext = createContext({
  dirty: false,
  setDirty: (_value: boolean) => {},
});

export function useAdminDirty() {
  return useContext(DirtyContext);
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);

  function guard(href: string) {
    if (dirty && !window.confirm("Imate nespremljene izmjene. Napustiti stranicu?")) return;
    setOpen(false);
    router.push(href);
  }

  async function logout() {
    if (dirty && !window.confirm("Imate nespremljene izmjene. Odjaviti se?")) return;
    await fetch("/api/admin/logout", { method: "POST" });
    toast.success("Odjavljeni ste.");
    router.replace("/admin/login");
    router.refresh();
  }

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-4 py-5">
        <img src="/assets/images/logo.png" alt="" className="h-9 w-9 object-contain" />
        <div>
          <p className="text-sm font-semibold">House Lucia</p>
          <p className="text-xs text-zinc-500">Upravljanje sadržajem</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;
          return (
            <button
              key={link.href}
              type="button"
              onClick={() => guard(link.href)}
              className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium ${
                active ? "bg-[#755B3E] text-white" : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              <Icon size={18} />
              {link.label}
            </button>
          );
        })}
      </nav>
      <div className="space-y-2 border-t border-zinc-200 p-3">
        <a
          href="/hr"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#755B3E] hover:bg-zinc-100"
        >
          Pogledaj stranicu
        </a>
        <button
          type="button"
          onClick={logout}
          className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm text-zinc-700 hover:bg-zinc-100"
        >
          <LogOut size={16} />
          Odjava
        </button>
      </div>
    </div>
  );

  return (
    <DirtyContext.Provider value={{ dirty, setDirty }}>
      <div className="min-h-screen max-w-full overflow-x-clip lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden border-r border-zinc-200 bg-white lg:block">{nav}</aside>
        <div className="min-w-0 max-w-full">
          <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-white px-3 py-2 lg:hidden">
            <button
              type="button"
              aria-label="Izbornik"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
            >
              <Menu size={22} />
            </button>
            <p className="min-w-0 flex-1 text-sm font-semibold leading-tight">Upravljanje</p>
            <Link
              href="/hr"
              target="_blank"
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium leading-tight text-[#755B3E]"
            >
              Pogledaj stranicu
            </Link>
          </header>
          {open && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <button className="absolute inset-0 bg-black/40" aria-label="Zatvori" onClick={() => setOpen(false)} />
              <div className="relative h-full w-72 max-w-[85vw] bg-white shadow-xl">
                <button
                  type="button"
                  className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-lg"
                  aria-label="Zatvori izbornik"
                  onClick={() => setOpen(false)}
                >
                  <X size={18} />
                </button>
                {nav}
              </div>
            </div>
          )}
          <div className="mx-auto w-full min-w-0 max-w-6xl px-3 py-4 sm:px-6 sm:py-6">{children}</div>
        </div>
      </div>
    </DirtyContext.Provider>
  );
}
