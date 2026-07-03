import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (user) {
    if (user.status !== "APPROVED") redirect("/pending");
    redirect(user.role === "ADMIN" ? "/admin" : "/forum");
  }

  return (
    <div className="mx-auto max-w-2xl text-center">
      <Image src="/crest.png" alt="Crvena Zvezda Veslanje grb" width={1254} height={1254} className="mx-auto h-36 w-36 rounded-full shadow-sm" priority />
      <h1 className="mt-6 text-4xl font-bold text-stone-900">
        Crvena Zvezda Veslanje
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-stone-600">
        Privatni prostor samo za članove kluba. Registrujte nalog, sačekajte
        odobrenje administratora, a zatim iznosite ideje, diskutujte o pitanjima
        kluba i glasajte na anketama anonimno — svaki član ima jednak i pravičan glas.
      </p>
      <div className="mt-9 flex justify-center gap-4">
        <Link
          href="/register"
          className="rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800"
        >
          Registracija
        </Link>
        <Link
          href="/login"
          className="rounded-full border border-brand-200 px-6 py-3 text-base font-medium text-brand-700 hover:bg-brand-50"
        >
          Prijava
        </Link>
      </div>
    </div>
  );
}
