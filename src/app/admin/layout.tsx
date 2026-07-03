import Link from "next/link";
import { requirePageAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requirePageAdmin();

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-900">Administracija</h1>
      <nav className="mt-5 flex flex-wrap gap-5 border-b border-stone-200 pb-3">
        <Link href="/admin" className="text-stone-600 hover:text-brand-700">
          Zahtevi na čekanju
        </Link>
        <Link href="/admin/members" className="text-stone-600 hover:text-brand-700">
          Članovi
        </Link>
        <Link href="/admin/announcements/new" className="text-stone-600 hover:text-brand-700">
          Objavi obaveštenje
        </Link>
        <Link href="/admin/moderation" className="text-stone-600 hover:text-brand-700">
          Moderacija
        </Link>
      </nav>
      <div className="mt-7">{children}</div>
    </div>
  );
}
