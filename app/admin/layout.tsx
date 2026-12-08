import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "../[locale]/globals.css";
import "./admin.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Upravljanje | House Lucia",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr">
      <body className={`${inter.className} admin-shell min-h-screen bg-zinc-100 text-zinc-900 antialiased`}>
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
