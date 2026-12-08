"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(body.error || "Prijava nije uspjela.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <img src="/assets/images/logo.png" alt="House Lucia" className="h-12 w-12 object-contain" />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Prijava</h1>
        <p className="mt-1 text-sm text-zinc-500">Samo za domaćina. Nema javne registracije.</p>
        <label className="mt-6 block text-sm font-medium" htmlFor="email">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-base"
        />
        <label className="mt-4 block text-sm font-medium" htmlFor="password">
          Lozinka
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-base"
        />
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-lg bg-[#755B3E] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {pending ? "Prijava…" : "Prijavi se"}
        </button>
      </form>
    </main>
  );
}
