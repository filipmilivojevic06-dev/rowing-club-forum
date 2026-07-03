import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/actions/auth";

export default async function NavBar() {
  const user = await getCurrentUser();

  return (
    <header className="bg-brand-700 shadow-sm">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-xl font-semibold tracking-wide text-white">
          <Image src="/crest.png" alt="" width={1254} height={1254} className="h-10 w-10 rounded-full" priority />
          Crvena Zvezda Veslanje
        </Link>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
          {user && user.status === "APPROVED" && (
            <>
              <Link href="/forum" className="text-brand-100 hover:text-white">
                Forum
              </Link>
              <Link href="/announcements" className="text-brand-100 hover:text-white">
                Obaveštenja
              </Link>
              <Link href="/lost-found" className="text-brand-100 hover:text-white">
                Izgubljeno i nađeno
              </Link>
              {user.role === "ADMIN" && (
                <Link href="/admin" className="text-brand-100 hover:text-white">
                  Administracija
                </Link>
              )}
            </>
          )}

          {user ? (
            <form action={logoutAction} className="flex items-center gap-2">
              <span className="hidden text-brand-200 sm:inline">
                Zdravo, {user.name.split(" ")[0]}
              </span>
              <button
                type="submit"
                className="rounded-full border border-white/40 px-4 py-1.5 text-white hover:bg-white/10"
              >
                Odjava
              </button>
            </form>
          ) : (
            <>
              <Link href="/login" className="text-brand-100 hover:text-white">
                Prijava
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-white px-4 py-1.5 font-medium text-brand-700 shadow-sm hover:bg-brand-50"
              >
                Registracija
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
